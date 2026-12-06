// 멀티로봇(TP-0179): 지형 위에 로봇 1–4대를 더 놓는다. 각자 GT 지도 위 Guidance 경로를 MPPI로 따라가며
// 보행자, 자기 로봇(ego), 서로를 움직이는 장애물로 피한다. 고르는 것은 둘이다(리서치 B.19).
//  - 예측: '등속'은 다른 로봇이 지금 속도로 곧게 간다고 본다(보행자와 같다). '계획 공유'는 각 로봇이 직전 주기에
//    낸 MPPI 계획(공칭 궤적)을 받아 그 위치로 예측한다. 한 주기(0.1 s) 늦게 받는다.
//  - 측방 규칙: 마주 오거나 가로지르는 로봇과 상대 속도 기준으로 같은 쪽(오른쪽)으로 비킨다. LRCA(arXiv:2611.39744)의
//    '두 로봇이 같은 쪽으로 비킨다'는 합의를 고정 규칙으로 단순화한 MPPI 비용 항이다(control.js의 side). ego를 포함한 모든 로봇이 쓴다.
//  - 우선순위(계획 공유에서만): 앞 순위 로봇의 계획만 믿고 뒤 순위는 등속으로 본다. ego를 맨 앞(1) 또는 맨 뒤(2)에 둔다.
// 다른 로봇은 GT 지도를 안다(인식을 흉내 내지 않는다). 에피소드는 ego의 종료로 끝나고, 팀 상태는 따로 센다.
// Python 시뮬레이터에는 없는 Playground 기능이다.
import { TRAV } from "./travmap.js";
import { PLANNERS, costToGo, extractRoute } from "./planner.js";
import { MPPI, clampAccel, clampTwist, stepPose, sampleMap } from "./control.js";

// radius: 로봇 하나의 반경(AntBot 차체 0.7 × 0.5 m를 감싸는 원에 가깝게). 두 로봇의 중심이 2 × radius 안이면 충돌이다.
// K: 다른 로봇의 MPPI 샘플 수(ego의 K와 둘 중 작은 값). wSide: 측방 규칙의 가중. cruise: 출발 지연을 잡을 때 쓰는 순항 속도 가정.
export const FLEET = { radius: 0.35, K: 128, maxN: 4, wSide: 4.0, maxTime: 60, goalTol: 0.3, cruise: 0.9 };
export const FLEET_PREDICT = {
  cv: { label: "등속 예측", note: "다른 로봇이 지금 속도로 곧게 간다고 본다(보행자와 같은 예측)." },
  share: { label: "계획 공유", note: "다른 로봇이 직전 주기(0.1 s 전)에 낸 MPPI 계획 4 s를 받아 그 위치로 예측한다." },
};
export const FLEET_COLORS = ["#7cc7ff", "#c69cff", "#7ee08a", "#ff9f6b"];

export function worldVel(pose, twist) {
  const c = Math.cos(pose[2]), s = Math.sin(pose[2]);
  return [c * twist[0] - s * twist[1], s * twist[0] + c * twist[1]];
}

// 직전 주기 계획 -> 지금부터 (t+1)·dt 뒤의 위치, t = 0..T-1. nominal[0]은 직전 주기의 자세라 nominal[t+2]가 맞는 시각이다.
function shareTraj(nominal, T) {
  const out = new Array(T), n = nominal.length;
  for (let t = 0; t < T; t++) out[t] = nominal[Math.min(t + 2, n - 1)];
  return out;
}

// ------------------------------------------------------------------ 배치
// ego의 GT Dijkstra 경로 위 비율 f의 점과 그 점의 단위 접선 [x, y, tx, ty]
function routeAt(route) {
  const arc = [0];
  for (let i = 1; i < route.length; i++) arc.push(arc[i - 1] + Math.hypot(route[i][0] - route[i - 1][0], route[i][1] - route[i - 1][1]));
  const L = arc[arc.length - 1];
  const at = (f) => {
    const a = Math.min(Math.max(f, 0), 1) * L;
    let i = 1; while (i < arc.length - 1 && arc[i] < a) i++;
    const seg = Math.max(arc[i] - arc[i - 1], 1e-9), tx = (route[i][0] - route[i - 1][0]) / seg, ty = (route[i][1] - route[i - 1][1]) / seg;
    return [route[i - 1][0] + (a - arc[i - 1]) * tx, route[i - 1][1] + (a - arc[i - 1]) * ty, tx, ty];
  };
  return { at, L };
}

// 로봇을 놓을 수 있는 점: 지도 안(가장자리 0.4 m 여유)이고 차체 둘레 다섯 점이 모두 치명이 아니다.
function freeAt(gt, x, y) {
  const g = gt.grid, Wm = (g.W - 1) * g.res, Hm = (g.H - 1) * g.res, m = [0, 0, 0, 0], r = FLEET.radius;
  if (x < 0.4 || y < 0.4 || x > Wm - 0.4 || y > Hm - 0.4) return false;
  for (const [dx, dy] of [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]]) if (sampleMap(gt, x + dx, y + dy, m)[0] >= 0.5) return false;
  return true;
}
// 경로 점 (ax, ay)에서 방향 (nx, ny)로 거리 d마다 놓아 본다. 놓을 수 있고 ego 경로 전체에서 clear 넘게 떨어진 첫 점을 쓴다
// (다른 로봇이 ego 경로 위에 서 있으면 Guidance가 로봇을 모르므로 ego가 영영 막힌다). 없으면 null.
function settle(gt, route, ax, ay, nx, ny, dists, clear = 1.4) {
  const far = (x, y) => route.every(([rx, ry]) => Math.hypot(rx - x, ry - y) >= clear);
  for (const d of dists) {
    const x = ax + nx * d, y = ay + ny * d;
    if (freeAt(gt, x, y) && far(x, y)) return [x, y];
  }
  return null;
}
const SPREAD = [2.6, 3.0, 2.2, 3.4, 1.8, 3.8];

// n대의 출발·목표·출발 지연. 난수를 쓰지 않는다(같은 지형이면 같은 배치).
//  1: 마주 오기 — ego 목표 근처에서 ego 출발점 쪽으로.  2·3: 경로 중간(0.5, 0.3)을 가로지르기 — ego가 그곳에 닿을 즈음 만나게 늦게 출발한다.
//  4: 옆줄 마주 오기 — 경로 0.8 지점의 왼쪽 0.7 m에서 0.1 지점의 왼쪽 0.7 m로.
// 가로지르기는 f를 ±0.25까지 옮기고 반대쪽에서도 찾아본다. 그래도 둘 곳이 없으면 그 자리는 다른 옆줄 마주 오기로 채운다.
// 출발점끼리는 1.0 m, 목표끼리(자기 로봇 목표 포함)는 2.2 m 넘게 떨어진다. 끝내 놓을 곳이 없을 때만 로봇이 빠지고, 그 수는 Fleet.dropped에 남는다.
export function fleetSpecs(world, n) {
  const gt = world.gt, g = world.terrain.grid, start = world.terrain.start, goal = world.goal;
  const got = extractRoute(costToGo(gt, goal), g, start, goal);
  const route = got.ok ? got.route : [start.slice(0, 2), goal];
  const { at, L } = routeAt(route), v = FLEET.cruise, specs = [], starts = [], goals = [goal.slice(0, 2)];
  // 출발점은 다른 출발·목표에서 1.0 m, 목표는 다른 목표(자기 로봇의 목표 포함)에서 2.2 m 넘게 둔다.
  // 목표가 가까우면 먼저 도착해 선 로봇 때문에 뒤 로봇이 자기 목표에 들어가지 못한다(검토 2차).
  const far = (p, list, d) => list.every((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) >= d);
  const okStart = (p) => far(p, starts, 1.0) && far(p, goals.slice(1), 1.0);   // 출발 때 자기 로봇의 목표는 비어 있다
  const okGoal = (p) => far(p, goals, 2.2) && far(p, starts, 1.0);
  // 경로 비율 f 지점의 왼쪽(side > 0) 또는 오른쪽 거리 |side|에 출발점을, toF 지점의 같은 쪽에 목표를 둔다.
  // side = 0이면 경로 위 그 점이다(마주 오기의 출발·목표는 ego의 목표·출발 근처라 경로 위여도 된다).
  const onSide = (f, side) => {
    const [px, py, tx, ty] = at(f);
    if (!side) return settle(gt, [], px, py, 0, 0, [0], 0) || [px, py];
    const sg = Math.sign(side), d0 = Math.abs(side);
    return settle(gt, [], px, py, -ty * sg, tx * sg, [d0, d0 + 0.3, d0 - 0.3, d0 + 0.6].filter((d) => d > 0), 0);
  };
  const place = (kind, f, side, toF, toSide) => {
    const s = onSide(f, side), e = onSide(toF, toSide);
    if (!s || !e || !okStart(s) || !okGoal(e)) return null;
    return { kind, start: [s[0], s[1], Math.atan2(e[1] - s[1], e[0] - s[0])], goal: e, delay: 0 };
  };
  // 가로지르기: 경로 비율 f 지점의 한쪽에서 반대쪽으로. 출발·목표 모두 ego 경로에서 1.4 m 넘게 떨어진 곳에 둔다.
  const crossing = (f0, side) => {
    for (const sd of [side, -side]) for (const df of [0, 0.05, -0.05, 0.1, -0.1, 0.15, -0.15, 0.2, -0.2, 0.25, -0.25]) {
      const f = f0 + df, [px, py, tx, ty] = at(f);
      const s = settle(gt, route, px, py, -ty * sd, tx * sd, SPREAD), e = settle(gt, route, px, py, ty * sd, -tx * sd, SPREAD);
      if (!s || !e || !okStart(s) || !okGoal(e)) continue;
      const wait = Math.max(0, (f * L) / v - Math.hypot(s[0] - px, s[1] - py) / v);
      return { kind: "cross", start: [s[0], s[1], Math.atan2(e[1] - s[1], e[0] - s[0])], goal: e, delay: Math.round(wait * 10) / 10 };
    }
    return null;
  };
  const slots = [() => place("headon", 0.96, 0, 0.04, 0), () => crossing(0.5, 1), () => crossing(0.3, -1), () => place("lane", 0.8, 0.7, 0.1, 0.7)];
  const spare = [];   // 남는 자리: 다른 옆줄 마주 오기(경로 비율 0.85–0.55, 좌우 0.7–1.8 m)
  for (const f of [0.85, 0.75, 0.65, 0.55, 0.45]) for (const sd of [-0.7, 0.7, -1.2, 1.2, -1.8, 1.8, -2.4, 2.4]) for (const toF of [0.1, 0.2, 0.3, 0.4]) spare.push(() => place("lane", f, sd, toF, sd));
  for (const f of [0.7, 0.4, 0.2, 0.8]) for (const sd of [1, -1]) spare.push(() => crossing(f, sd));   // 그래도 없으면 다른 곳을 가로지른다
  for (let i = 0; i < Math.min(n, FLEET.maxN); i++) {
    let sp = slots[i]();
    for (const f of spare) { if (sp) break; sp = f(); }
    if (!sp) continue;
    starts.push(sp.start); goals.push(sp.goal); specs.push(sp);
  }
  return specs;
}

// ------------------------------------------------------------------ 팀
export class Fleet {
  constructor(world) {
    const o = world.opts;
    // rngOffset(배치 전용, 주소에 없음): Python run_benchmark의 --rng-offset처럼 지형은 두고 MPPI 난수만 바꾼다.
    const off = o.rngOffset || 0;
    this.requested = Math.min(o.fleetN || 0, FLEET.maxN);
    this.robots = fleetSpecs(world, this.requested).map((s, i) => ({
      i, kind: s.kind, color: FLEET_COLORS[i], start: s.start, goal: s.goal, delay: s.delay,
      pose: s.start.slice(), twist: [0, 0, 0], plan: null, nominal: null, trail: [s.start.slice(0, 2)],
      mppi: new MPPI({ ...o.mppi, K: Math.min(o.mppi.K, FLEET.K) }, o.seed * 97 + 1009 * (i + 1) + off),
      mem: { seed: o.seed * 7919 + 13 + 101 * (i + 1) + off }, k: 0,
      status: s.delay > 0 ? "waiting" : "running", failCode: "", failure: "", t: 0,
    }));
    this.dropped = this.requested - this.robots.length;   // 놓을 곳이 없어 빠진 수(보통 0)
    this.minClear = Infinity;   // 로봇 쌍(ego 포함)의 최소 여유 = 중심 거리 − 2 × 반경
    this.collisions = 0;        // 로봇끼리 부딪힌 쌍의 수(ego 포함)
    this.hit = new Set();
  }

  // 이번 스텝의 판단에 쓸 모든 로봇의 상태. who = -1은 ego, 0..은 플릿 번호. nominal은 직전 주기의 MPPI 계획이다.
  snapshot(world) {
    const out = [{ who: -1, pose: world.pose.slice(), twist: world.twist.slice(), nominal: world.ctrl?.nominal || null, moving: world.status === "running" }];
    for (const r of this.robots) out.push({ who: r.i, pose: r.pose.slice(), twist: r.twist.slice(), nominal: r.nominal, moving: r.status === "running" });
    return out;
  }

  // who가 MPPI 비용에 넣을 다른 로봇들. 반경 r은 두 로봇 반경의 합이고, robot 표시가 측방 규칙을 켠다.
  // priority(계획 공유에서만): 1이면 ego, 로봇 1, 2, … 순, 2면 로봇 1, 2, …, ego 순이다(ego가 마지막). 자기보다 앞 순위인
  // 로봇의 계획만 믿고, 뒤 순위 로봇은 등속으로 본다. 둘 다 상대의 계획을 믿고 기다리는 대칭을 깬다.
  // grow: 다른 로봇의 반경도 보행자처럼 앞을 보는 1 s마다 0.15 m씩 키울지(기본 끔). 끄면 계획·자세 그대로의 두 반경 합만 피한다.
  obstacles(snap, who, T, share, priority = 0, grow = false) {
    const rank = (w) => (w === -1 ? (priority === 2 ? 1e9 : -1) : w);
    const out = [];
    for (const s of snap) {
      if (s.who === who) continue;
      const [vx, vy] = s.moving ? worldVel(s.pose, s.twist) : [0, 0];
      const ob = { x: s.pose[0], y: s.pose[1], vx, vy, r: 2 * FLEET.radius, robot: true };
      if (!grow) ob.noGrow = true;
      const trust = !priority || rank(s.who) < rank(who);
      if (share && trust && s.moving && s.nominal && s.nominal.length > 2) ob.traj = shareTraj(s.nominal, T);
      out.push(ob);
    }
    return out;
  }

  // 플릿 로봇의 명령을 정한다(ego와 같은 시각의 상태 snap과 보행자 peds로). 움직이는 것은 move()다.
  decide(world, snap, peds) {
    const o = world.opts, share = o.fleetPredict === "share", side = o.fleetSide ? FLEET.wSide : 0;
    for (const r of this.robots) {
      r.u = [0, 0, 0];
      if (r.status === "waiting" && world.t + 1e-9 >= r.delay) r.status = "running";
      if (r.status !== "running") { r.nominal = null; continue; }
      if (r.k % 10 === 0 || !r.plan) r.plan = PLANNERS.guidance.plan(world.gt, r.pose, r.goal, r.mem);
      r.mppi.cfg = { ...r.mppi.cfg, ...o.mppi, K: Math.min(o.mppi.K, FLEET.K), w: { ...r.mppi.cfg.w, ...(o.mppi?.w || {}) }, side, lag: 0, lagStand: 0 };
      if (r.mppi.U.length !== r.mppi.cfg.T * 3) r.mppi.reset();
      const obs = peds.concat(this.obstacles(snap, r.i, r.mppi.cfg.T, share, +o.fleetPriority || 0, !!o.fleetGrow));
      const c = r.mppi.control({ pose: r.pose, twist: r.twist, path: r.plan.path, goal: r.goal, map: world.gt, peds: obs });
      r.u = c.u; r.nominal = c.nominal;
    }
  }

  move(world, dt) {
    const m = [0, 0, 0, 0];
    for (const r of this.robots) {
      if (r.status !== "running") { r.twist = [0, 0, 0]; continue; }
      const u = clampAccel(clampTwist(r.u), r.twist, dt);
      r.pose = stepPose(r.pose[0], r.pose[1], r.pose[2], u, dt); r.twist = u; r.k++; r.t += dt;
      r.trail.push([r.pose[0], r.pose[1]]);
      if (sampleMap(world.gt, r.pose[0], r.pose[1], m)[0] >= TRAV.lethal) this.fail(r, "lethal", "치명 셀 진입");
      else if (Math.hypot(r.pose[0] - r.goal[0], r.pose[1] - r.goal[1]) < FLEET.goalTol) { r.status = "reached"; r.twist = [0, 0, 0]; }
      else if (r.t >= FLEET.maxTime) this.fail(r, "timeout", "시간 초과");
    }
  }

  fail(r, code, text) { r.status = "failed"; r.failCode = code; r.failure = text; r.twist = [0, 0, 0]; }

  // 움직인 뒤의 충돌 판정. 한 쌍은 처음 닿을 때 한 번만 센다. ego가 다른 로봇과 닿으면 -> 그 로봇 번호, 아니면 -1.
  collide(world) {
    const D = 2 * FLEET.radius, all = [{ who: -1, x: world.pose[0], y: world.pose[1] }, ...this.robots.map((r) => ({ who: r.i, x: r.pose[0], y: r.pose[1] }))];
    let egoHit = -1;
    for (let a = 0; a < all.length; a++) for (let b = a + 1; b < all.length; b++) {
      const d = Math.hypot(all[a].x - all[b].x, all[a].y - all[b].y);
      this.minClear = Math.min(this.minClear, d - D);
      if (d >= D) continue;
      const key = `${all[a].who},${all[b].who}`;
      if (!this.hit.has(key)) { this.hit.add(key); this.collisions++; }
      for (const w of [all[a].who, all[b].who]) { const r = this.robots[w]; if (r && r.status !== "failed") this.fail(r, "collision", "로봇 충돌"); }
      if (all[a].who === -1) egoHit = all[b].who;
    }
    for (const r of this.robots) {
      if (r.status === "failed") continue;
      for (const p of world.peds) if (Math.hypot(p.x - r.pose[0], p.y - r.pose[1]) < p.r) { this.fail(r, "collision", "보행자 충돌"); break; }
    }
    return egoHit;
  }

  summary() {
    const n = this.robots.length, reached = this.robots.filter((r) => r.status === "reached").length;
    const failed = this.robots.filter((r) => r.status === "failed").length;
    return { n, reached, failed, running: n - reached - failed };
  }
}
