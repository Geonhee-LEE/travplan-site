<!-- doc: Planner | 2 -->
# Planner — 경로·궤적을 만드는 쪽 (§B)

**Planner는 로봇 상태, TravMap, 목표를 받아 경로나 시간 인덱스 궤적을 낸다.** 제어 명령은 내지 않는다.
탭은 **네 묶음**이다. ==방법(어떻게 계획하나) 다섯, 현황(누가 무엇을 내놨나) 다섯, 종합 둘, 작업 기록 하나다.==

2026-10-01에 방법과 현황으로 처음 묶었다. 그 전에는 방법·도메인·관심사·계보 네 축이 섞여 있어서 자율주행 내용만 세 탭(E2E 주행 · 역사·상용화 · 로봇별 오픈소스)에 흩어져 있었다.
2026-10-26에는 문서의 약 70 %가 몰려 있던 「다리·바퀴 로봇과 계보」 탭을 넷으로 나누고, 분야 비교와 최근 연구 비교를 종합으로 묶었다. 절 번호는 그대로다.

탭마다 맨 위에 **읽는 법**(한눈에 볼 표, travplan에 주는 의미가 있는 곳)을 둔다. 첫 절의 첫 문장이 탭 전체의 결론이 아니면, 그 앞에 탭의 결론을 한 문장으로 둔다.
표의 '출처 확인일'은 본문에 적힌 확인 날짜다. '표기 없음'인 탭은 출처를 다시 확인할 차례가 먼저 온다.

**■ 방법 — 어떻게 계획하나**

| 탭 | 다루는 것 | 절 | travplan과의 관계 | 출처 확인일 |
|---|---|---|---|---|
| travplan과 고전 기준선 | travplan Planner의 현재 구조, 그리고 그래프 탐색·로컬 플래너·궤적 최적화 | B.1, B.10 | `GuidancePlanner`(Dijkstra)가 기준선이자 subgoal 공급원 | 표기 없음 |
| 학습 로컬 Planner | 로봇 주변만 보고 가까운 경로를 내는 학습 모듈(waypoint 회귀, diffusion 궤적, RL 직접 매핑, 비용 지도로 학습) | B.2–B.4, B.4b, B.7 | `LearnedPlanner`(Planner B)의 계보 | TAME-Nav만(2026-10-13) |
| 생성형 궤적 | 시간 인덱스 궤적 여러 개를 생성 모델에서 샘플한다(Diffuser에서 Diffusion Planner까지, 후속 연구, Planner D) | B.8.0, B.8 | **Planner D**(flow matching)의 직계 설계 | 표기 없음 |
| Foundation·VLA·언어 | 시각 내비 기반 모델, VLA, 도시 보행 내비, 시연 로그 학습 | B.6, B.6b–B.6d | Planner 위의 **목표 선택 층** | 표기 없음 |
| 위험 인지·로컬 내비 | 지형 위험 그래프, 보이지 않는 지형 상상, CVaR 여유 | B.9 | 위험 비용 설계 | 표기 없음 |

**■ 현황 — 누가 무엇을 내놨나**

| 탭 | 다루는 것 | 절 | travplan과의 관계 | 출처 확인일 |
|---|---|---|---|---|
| 자율주행 자동차 | ==한자리에 모았다== — 공개 스택(Autoware·Apollo), 종단간(E2E), 연구 역사와 2026 상용화 | B.12.1, B.11, B.13 | 후보 생성·검증·선택 구조, 폐루프 평가 지표, 규칙 안전 층 | 상용화만(2026-09) |
| 로봇별 공개 스택 | 사족·휴머노이드·바퀴 로봇의 공개 Planner와, 네 로봇에서 가져올 것 | B.12, B.12.2–B.12.5 | 스워브 모듈 모델, ROS 2 통합 | 별 수·라이선스(2026-09) |
| ETH RSL 계보 | 높이 지도에서 계단을 오르는 배달로봇(RIVR)까지, 한 연구실을 travplan의 층별로 | B.14 | 인식 도구의 출처, Planner D 선택기의 실패 확률 머리, 진행 방향 step 비용 | 2026-10-06 |
| NVIDIA·DeepMind·취리히·RAI | B.16 머리말(조직 표, 계보 그림, 연표)과 네 조직의 사족·휴머노이드 계보 | B.16, B.16.1–B.16.4 | 학습 절차, plant 보정, 두 층 구조 | 2026-10-07 |
| 다른 연구실·휴머노이드 주행 | 다른 연구실의 사족·휴머노이드, B.16 전체에서 가져올 순서, 휴머노이드 주행(내비 층이 넘기는 것, 출력의 투영) | B.16.5–B.16.8 | 학습 절차, Planner→Controller 경계 | 2026-10-07, B.16.8은 2026-10-21–26 |

**■ 종합과 작업 기록**

| 탭 | 다루는 것 | 절 | travplan과의 관계 | 출처 확인일 |
|---|---|---|---|---|
| 분야별 지형 | 레이싱카·모바일 로봇·도로 자율주행·사족·휴머노이드에서 쓰는 방식과 대세, 인증·원격 지원, 한국 | B.18 | travplan의 두 층이 어느 분야의 대세를 따르나 | 표기 없음 |
| 최근 연구 비교 | 2025–2026 학습 로컬 Planner·생성형 궤적·위험 인지 계획의 비교표, 공통점과 차이점 | B.17 | Planner D 다음 시도 순서 | 표기 없음 |
| 작업 기록 | travplan이 고치고 잰 Planner 결과(TP-0137, 0078, 0066, 0039·0074, 0138, 0143) | B.15 | — | — |

<details markdown="1">
<summary>자세히: 절 번호로 탭 찾기(표 14행)</summary>

절 번호는 탭 순서와 다르다. 다른 문서가 번호로 가리키므로 번호는 바꾸지 않는다(WRITING.md §4).

| 절 | 탭 |
|---|---|
| B.1, B.10 | travplan과 고전 기준선 |
| B.2–B.4, B.4b, B.7 | 학습 로컬 Planner |
| B.5 | Controller·안전 문서의 MPPI 탭 |
| B.6, B.6b–B.6d | Foundation·VLA·언어 |
| B.8.0–B.8.3 | 생성형 궤적 |
| B.9 | 위험 인지·로컬 내비 |
| B.11, B.12.1, B.13 | 자율주행 자동차 |
| B.12, B.12.2–B.12.5 | 로봇별 공개 스택 |
| B.14 | ETH RSL 계보 |
| B.15 | 작업 기록 |
| B.16, B.16.1–B.16.4 | NVIDIA·DeepMind·취리히·RAI |
| B.16.5–B.16.8 | 다른 연구실·휴머노이드 주행 |
| B.17 | 최근 연구 비교 |
| B.18 | 분야별 지형 |

</details>

**계보 한눈에 보기.** 각 이름의 설명은 해당 탭에 있다.

| 연도 | 고전·최적화 | 로봇별 공개 스택 | 학습 로컬 Planner | 생성형 궤적 | foundation model·VLA | E2E 주행 |
|---|---|---|---|---|---|---|
| 1959–1997 | Dijkstra, A*, DWA | — | — | — | — | — |
| 2008–2018 | Hybrid A*, TEB | ROS navigation, OMPL, 휴머노이드 발자국 계획, ORCA, Apollo EM planner, TOWR | — | — | — | — |
| 2019–2022 | Nav2 | CrowdNav, Crocoddyl, EPSILON, FAR, TARE, PUTN | — | Diffuser | GNM | — |
| 2023 | — | PDM-Closed, ArtPlanner, DRL-VO | iPlanner | Diffusion Policy, MPD | ViNT, NoMaD | UniAD, VAD |
| 2024 | Smac Planner | X-Mobility, HOVER | ViPlanner | π0, DiffusionDrive | OpenVLA, NaVILA, Uni-NaVid, CityWalker | SparseDrive, NAVSIM, Hydra-MDP, DriveVLM, EMMA |
| 2025 | — | CaRL, Alpamayo, COMPASS, ASAP, Gallant, HEAD | NavDP, Skill-Nav, S2E, LoGoPlanner, LogoNav, CARE | Diffusion Planner, GoalFlow, ReinFlow | UrbanVLA | — |
| 2026 | Occlusion-Aware Stability-Oriented Planning | Click-and-Traverse, Alpamayo 1.5 | AgniNav, CORE, MILER, X-NavDP, Beyond Imitation, TAME-Nav, FocusNav, LP-NavOA | PC-Diffuser, FeaXDrive, MISTY, JPPD, GRACE, FIBER | Can VFMs Navigate?, Slow Brain Fast Planner | — |

**공개 코드와 모델.** GitHub 별 순이다(2026-10-26). HF 다운로드는 대표 가중치의 최근 30일 값이다(2026-10-26).

| 분야 | 이름 | 코드(★) | HF 다운로드 | 라이선스 | travplan에서 |
|---|---|---|---|---|---|
| VLA | [openpi (π0)](https://github.com/Physical-Intelligence/openpi) | 14.4k | 0.01M (pi0_base) | 코드 Apache-2.0, 가중치 Gemma 약관 | flow matching 규칙이 Planner D와 같다 |
| VLA | [OpenVLA](https://github.com/openvla/openvla) | 7.2k | 0.15M (7B) | MIT | 참고 |
| 스택 | [Nav2](https://github.com/ros-navigation/navigation2) | 4.9k | — | 패키지별 혼합 | ROS 2 통합 시 기준 스택 |
| E2E | [UniAD](https://github.com/OpenDriveLab/UniAD) | 4.8k | — | Apache-2.0 | 참고 |
| 생성형 | [Diffusion Policy](https://github.com/real-stanford/diffusion_policy) | 4.7k | — | MIT | 행동 열 생성의 원형 |
| 생성형 | [DiffusionDrive](https://github.com/hustvl/DiffusionDrive) | 1.5k | — | MIT | anchor 시작 아이디어(B.8.2) |
| E2E | [VAD](https://github.com/hustvl/VAD) | 1.4k | — | Apache-2.0 | 참고 |
| 로컬 | [TEB](https://github.com/rst-tu-dortmund/teb_local_planner) | 1.4k | — | BSD-3-Clause | 고전 비교 대상 |
| 기반 모델 | [visualnav-transformer (GNM, ViNT, NoMaD)](https://github.com/robodhruv/visualnav-transformer) | 1.3k | — | MIT | 탐색 참고(B.6) |
| 생성형 | [Diffuser](https://github.com/jannerm/diffuser) | 1.3k | — | MIT | 참고 |
| 기반 모델 | [InternNav](https://github.com/InternRobotics/InternNav) | 1.1k | — | MIT | 내비 기반 모델을 만드는 공개 플랫폼 |
| E2E | [NAVSIM](https://github.com/autonomousvision/navsim) | 1.1k | — | Apache-2.0 | 평가 지표 참고 |
| 생성형 | [Diffusion Planner](https://github.com/ZhengYinan-AIR/Diffusion-Planner) | 1.1k | — | 표기 없음 | Planner D 출발점(B.8) |
| E2E | [SparseDrive](https://github.com/swc-17/SparseDrive) | 1.0k | — | MIT | 참고 |
| VLA | [NaVILA](https://github.com/AnjieCheng/NaVILA) | 0.7k | 0.01M 미만 | Apache-2.0 | 두 층 구조 참고 |
| 학습 로컬 | [ViPlanner](https://github.com/leggedrobotics/viplanner) | 0.7k | — | BSD-3-Clause | LearnedPlanner 손실의 원형 |
| 생성형 | [GoalFlow](https://github.com/YvanYin/GoalFlow) | 0.4k | — | Apache-2.0 | Planner D와 같은 구조 |
| E2E | [Hydra-MDP](https://github.com/NVlabs/Hydra-MDP) | 0.4k | — | 표기 없음 | 점수 증류 참고 |
| 학습 로컬 | [iPlanner](https://github.com/leggedrobotics/iPlanner) | 0.4k | — | MIT | LearnedPlanner 손실의 원형 |
| VLA | [Uni-NaVid](https://github.com/jzhzhang/Uni-NaVid) | 0.4k | — | MIT | 참고 |
| 생성형 | [MPD](https://github.com/joaoamcarvalho/mpd-public) | 0.3k | — | MIT | 비용 guidance 참고 |
| 도시 내비 | [CityWalker](https://github.com/ai4ce/CityWalker) | 0.2k | — | Apache-2.0 | 보도 영상 라벨링 참고 |

로봇 종류별 공개 스택(Autoware, Apollo, openpilot, OCS2, Nav2, Choreo 등)의 별 수와 라이선스는 B.12(「로봇별 공개 스택」 탭, 2026-09 기준)에 따로 모았다.

**travplan의 위치.** ==travplan Planner는 "고전 전역 경로 + 학습 로컬 궤적 생성 + 규칙 점수 선택"의 세 층이다.== GuidancePlanner가 TravMap
위 Dijkstra로 subgoal과 cost-to-go를 주고(B.10), Planner D가 flow matching으로 후보 궤적을 만들고(B.8.3), 규칙 점수가 하나를 고른다.
LearnedPlanner는 iPlanner 계열의 자기지도 손실로 학습한 waypoint Planner다(B.4b). VLA와 VLM은 이 세 층 위에서 목표를 정하는 층으로
쓰고(B.6b), E2E 주행에서는 평가와 선택 설계를 가져온다(B.11). 네 종류 로봇의 공개 스택에서 가져올 것은 B.12.5에 정리했다.

## B. 학습 기반 Planner

---

<!-- tab: travplan과 고전 기준선 -->

**이 탭은 travplan Planner의 지금 구조(B.1)와, 학습 Planner를 잴 고전 기준선(B.10)이다.** 기준선의 중심은 GuidancePlanner(TravMap 위 Dijkstra)다.

**읽는 법.** 고전 계획 일곱 가지는 B.10 첫 표에 있다. 궤적 다발 최적화 MPOT를 Planner D의 교사로 쓰는 판은 B.10.1이다.

### B.1 travplan의 현재 구조

travplan은 2026-09-25부터 Planner와 Controller를 나눴다. **Planner는 학습 기반으로 개발하고, MPPI는 Planner의 경로나
궤적을 받아 실행하는 Controller로 둔다.**

```
Planner (개발 대상)                                              Controller (유지보수만)
  LearnedPlanner   로봇 중심 크롭 + subgoal → WaypointNet → waypoint 8개 ─┐
  GuidancePlanner  Dijkstra 경로 (비학습 기준선)                           ├─▶ MPPIController / TrackerController ─▶ body twist
  Planner D        flow matching 시간 인덱스 궤적 (§B.8.3)                 ─┘
```

조사를 시작할 때는 세 트랙이었다. A는 MPPI3D(계획과 제어를 함께), B는 LearnedPlanner, C는 HybridPlanner(B의 경로를
MPPI 샘플링의 prior로 쓰는 방식)였다. 아래 절들은 이 가운데 학습 Planner를 대체하거나 강화할 후보(§B.2–B.4, §B.4b, §B.6,
§B.8, §B.9)다. 비교 기준인 고전 계획은 §B.10, 로봇 종류별 공개 스택은 §B.12, 자율주행 E2E 계획은 §B.11에 있다. §B.5(MPPI 샘플링 개선)는 Controller·안전 문서의
MPPI 탭에 있다.

### B.10 고전 기준선: 그래프 탐색, 로컬 플래너, 궤적 최적화

**학습 Planner는 고전 기준선을 이겨야 의미가 있다.** travplan의 비학습 기준선은 `GuidancePlanner`다. TravMap 비용 위에서 Dijkstra로
목표까지의 경로를 구하고, 3 seed 운동학 벤치마크에서 guidance+mppi 스택이 12/12를 기록했다. 고전 계획은 세 층으로 나뉜다. 전역
경로를 찾는 그래프 탐색, 몇 초 앞의 속도를 고르는 로컬 플래너, 경로를 매끄럽고 실행 가능한 궤적으로 다듬는 최적화다. ROS 2의
Nav2가 이 세 층을 한 스택으로 묶는다.

| 연도 | 이름 | 층 | 핵심 | 구현 |
|---|---|---|---|---|
| 1959 | Dijkstra | 전역 | 누적 비용이 가장 작은 칸부터 확정하는 최단 경로 | travplan `GuidancePlanner` |
| 1968 | A* | 전역 | 남은 비용의 추정(휴리스틱)으로 탐색 순서를 정한다 | Nav2 Smac(2D) |
| 1997 | DWA | 로컬 | 가속 한계 안의 속도 창에서 목적함수가 가장 큰 속도를 고른다 | Nav2 DWB |
| 2008–2010 | Hybrid A* | 전역 | 칸마다 연속 자세를 저장하는 A*, 차량 기구학을 지키는 경로 | Nav2 Smac Hybrid-A* |
| 2012–2017 | TEB | 로컬 | 시간 간격을 가진 궤적을 희소 그래프 최적화로 다듬고, 여러 위상의 후보를 함께 최적화 | [teb_local_planner](https://github.com/rst-tu-dortmund/teb_local_planner) 1.4k |
| 2020 | Nav2 | 스택 | behavior tree로 전역 계획, 로컬 제어, 복구를 조율하는 ROS 2 내비 스택 | [ros-navigation/navigation2](https://github.com/ros-navigation/navigation2) 4.7k |
| 2024 | Smac Planner | 전역 | 비용 인식 A\*, Hybrid-A\*, State Lattice를 한 프레임워크로 | Nav2 기본 계획기 |

**Dijkstra와 A* — 격자 위 최단 경로**([Dijkstra 1959](https://doi.org/10.1007/BF01386390); [Hart, Nilsson, Raphael 1968](https://doi.org/10.1109/TSSC.1968.300136)). Dijkstra는 누적 비용이 가장 작은 칸부터 확정해
나간다. 간선 비용이 음이 아니면 최단 경로를 보장한다. A*는 누적 비용에 목표까지 남은 비용의 추정을 더한 값 순서로 칸을 연다.
추정이 실제 비용을 넘지 않으면 최적성을 유지하면서 훨씬 적은 칸만 연다. travplan의 `GuidancePlanner`는 목표에서 출발하는 Dijkstra로
모든 칸의 cost-to-go를 한 번에 구한다. 학습 Planner(LearnedPlanner, Planner D)는 이 cost-to-go 경로 위 4 m 앞의 점을 subgoal로 받는다.

**Hybrid A* — 격자 탐색에 차량 기구학을 넣었다**(Dolgov 등, 2008 워크숍, [IJRR 2010](https://doi.org/10.1177/0278364909359210), Stanford). DARPA Urban Challenge 차량 Junior의
주차장 계획에서 나왔다. 격자 칸마다 연속 자세 $(x, y, \theta)$를 저장하고, 조향 원호로 이웃을 확장한다. 그래서 결과 경로가 차량이
실제로 따라갈 수 있다. 장애물을 무시한 비홀로노믹 거리와 장애물을 고려한 2D 최단 거리 가운데 큰 값을 휴리스틱으로 쓰고, 탐색
중간에 목표까지 Reeds-Shepp 곡선을 바로 이어 보는 해석적 확장으로 속도를 높였다. Nav2의 Smac Planner(2024)가 비용 인식 판을
기본 계획기로 제공한다.

**DWA — 다음 순간의 속도를 고른다**(Fox, Burgard, Thrun, [IEEE RAM 1997](https://doi.org/10.1109/100.580977)). 로봇이 짧은 시간 안에 낼 수 있는 속도 창(dynamic window)만
탐색한다. 창 안의 각 $(v, \omega)$가 그리는 원호를 따라, 목표 방향, 장애물까지 거리, 속도의 가중합을 평가해 가장 좋은 것을 고른다.
장애물 앞에서 멈출 수 없는 속도는 처음부터 뺀다. 계산이 매우 가볍고, Nav2의 DWB가 이 계열이다.

**TEB — 시간이 붙은 궤적을 최적화한다**(Rösmann 등, 2012–2017, [RAS 2017](https://doi.org/10.1016/j.robot.2016.11.007), TU Dortmund,
[코드](https://github.com/rst-tu-dortmund/teb_local_planner)). 궤적을 자세 열과 그 사이 시간 간격 $\Delta T$로
표현하고, 속도·가속도 한계, 장애물 거리, 기구학 제약을 벌점으로, 전체 시간을 목적함수로 둔 희소 그래프 최적화(g2o)로 푼다.
장애물의 왼쪽과 오른쪽처럼 위상이 다른 후보 궤적 여러 개를 병렬로 최적화해 가장 좋은 것을 고른다. 홀로노믹 로봇의 옆 방향
속도도 다룬다.

**Nav2 — ROS 2 내비게이션 스택**([arXiv:2003.00368](https://arxiv.org/abs/2003.00368), IROS 2020,
[코드](https://github.com/ros-navigation/navigation2)). ROS Navigation의 후속으로,
behavior tree가 전역 계획, 로컬 제어, 복구 행동을 조율하고 ROS 2의 lifecycle 관리 위에서 돈다. 대학 캠퍼스에서 학생들 사이를
마라톤 거리만큼 주행하는 실험으로 검증했다. 이후 비용 인식 Hybrid-A*와 State Lattice를 담은 Smac Planner
([arXiv:2401.13078](https://arxiv.org/abs/2401.13078))가 기본 계획기가 됐고, MPPI Controller와 Regulated Pure Pursuit도 기본으로
들어 있다. 유지보수자들이 쓴 개관([arXiv:2307.15236](https://arxiv.org/abs/2307.15236))이 각 알고리즘을 비교한다.

![Smac Planner Fig. 1](https://arxiv.org/html/2401.13078v2/FrontFig.png)
*그림 — Smac Planner (Fig. 1): Smac Planner로 Nav2를 쓰는 산업용·수상 로봇들. 원형이 아닌 큰 몸체와 기구학 제약이 있는 로봇에 맞춘 계획기다. 출처: [arXiv:2401.13078](https://arxiv.org/abs/2401.13078)*

<details markdown="1">
<summary>자세히: A*, Hybrid A*, DWA의 수식과 GuidancePlanner의 간선 비용</summary>

**A*.** 칸 $n$의 우선순위는 시작부터의 누적 비용 $g(n)$과 목표까지의 추정 $h(n)$의 합이다. $h$가 실제 남은 비용 $h^*(n)$을 넘지
않으면(admissible) 처음 꺼낸 목표 경로가 최적이다. $h = 0$이면 Dijkstra와 같다.

$$ f(n) = g(n) + h(n), \qquad h(n) \le h^*(n) $$

**Hybrid A*의 휴리스틱.** 장애물을 무시하고 기구학만 지킨 거리(Reeds-Shepp 길이)와, 기구학을 무시하고 장애물만 본 2D 최단 거리의
큰 값을 쓴다. 둘 다 실제 비용을 넘지 않으므로 큰 값도 admissible이다.

$$ h(x, y, \theta) = \max\big(h_{\text{nonholo}}(x, y, \theta),\ h_{\text{holo}}(x, y)\big) $$

**DWA의 목적함수.** 가능한 속도 $V_s$, 장애물 앞에서 멈출 수 있는 속도 $V_a$, 현재 속도에서 가속 한계로 도달할 수 있는 창 $V_d$의
교집합에서 고른다. heading은 목표 방향과의 정렬, dist는 원호 위 가장 가까운 장애물까지 거리, vel은 전진 속도다.

$$ (v, \omega)^* = \arg\max_{(v, \omega) \in V_s \cap V_a \cap V_d} \sigma\big(\alpha\,\mathrm{heading}(v, \omega) + \beta\,\mathrm{dist}(v, \omega) + \gamma\,\mathrm{vel}(v, \omega)\big) $$

**GuidancePlanner의 간선 비용.** 8방향 격자에서 칸 $i$와 $j$ 사이 간선의 비용은 거리 $\ell_{ij}$에 두 칸 가중치의 평균을 곱한
값이다. 칸 가중치는 TravMap 비용과 σ로 정하고(`GuidanceConfig`의 기본값 $w_c = 4$, $w_\sigma = 0.5$), 비용이 0.95 이상인 치명 셀은
그래프에서 뺀다.

$$ w_{ij} = \ell_{ij} \cdot \tfrac12 (c'_i + c'_j), \qquad c'_i = 1 + w_c\, \mathrm{cost}_i + w_\sigma\, \sigma_i $$

목표에서 Dijkstra를 한 번 돌리면 모든 칸의 cost-to-go가 나온다. 경로는 로봇 칸에서 선행 칸을 따라가 얻는다.

**travplan에 주는 것.** cost-to-go 지도는 경로 하나보다 쓸모가 많다. Planner D는 후보 궤적의 끝점에서 이 값을 읽어 진행도 점수로
쓴다(B.8.3). 스워브 로봇은 옆으로도 움직일 수 있어, 자동차용 Hybrid A*의 원호 확장은 기구학을 너무 좁게 본다. 몸체 방향이 중요한
좁은 통로가 문제가 되면, 로봇별 운동 원시(control set)를 받는 Smac의 State Lattice가 다음 후보다.

</details>

**travplan에 주는 의미.** ==학습 Planner의 성능은 언제나 GuidancePlanner(TravMap 위 Dijkstra)와 같은 벤치마크에서 비교한다.==
고전 기준선은 느리게 변하는 전역 구조(어느 연석 경사로로 갈지)를 싸게 풀고, 학습 Planner는 그 위에서 시간과 동적 장애물을
다룬다. Nav2의 전역 계획기와 MPPI Controller 조합은 travplan의 GuidancePlanner와 `MPPIController` 조합과 같은 구조다. 그래서
제품에서 Nav2와 섞어 쓸 때도 경계가 분명하다.

#### B.10.1 궤적 다발을 한꺼번에 미는 최적화: MPOT

**MPOT**(*Accelerating Motion Planning via Optimal Transport*, [arXiv:2309.15970](https://arxiv.org/abs/2309.15970),
NeurIPS 2023, TU Darmstadt)는 위 표의 "궤적 최적화" 층에 들어가지만 **기울기를 쓰지 않는다.** waypoint마다
무작위로 회전시킨 다포체의 꼭짓점 방향으로 비용을 찍어 보고, 그 비용 행렬에 엔트로피 정규화 최적 수송을 한 번
풀어 **방향 가중치**를 얻는다(**Sinkhorn Step**). 이름에 OT가 있지만 ==수송은 시작점과 목표점 사이가 아니라
**waypoint와 탐색 방향 사이**== 다. 수식과 흔한 오독은 배경 0.2b에 모았다.

| 환경 | 시간 | 성공률 | 비교 |
|---|---|---|---|
| point-mass(2D 밀집 장애물) | **0.4 s** | **99.2%** | 기울기 기반 기준선(CHOMP·GPMP2)보다 빠르고 성공률도 높다. RRT\*·I-RRT\*는 성공률 100%지만 43 s가 걸린다 |
| Panda(7-DoF) | 0.8 s | 71.6% | 병렬로 민 계획 가운데 성공 60.2%(논문의 GOOD) |
| TIAGo++(mobile manipulation) | 1.49 s | 55% | GPMP2 40.11 s / 40%, RRT\*는 1000 s 예산에도 실패 |

**Controller 자리에는 원형 그대로 쓸 수 없다.** 원형은 제어열 대신 상태 waypoint를 직접 밀고 동역학·가속 한계를
비용으로만 넣어 `Controller` 프로토콜이 요구하는 twist를 내지 않으며, 가장 빠른 숫자 0.4 s가 제어 주기 0.1 s의 4배,
계획 게이트 10 ms의 40배다. ==다만 제어열 판은 만들 수 있다== — Controller 문서 E.11이 입자를 제어열로, OT의 점을
twist 매듭점으로 바꾼 판을 세워 멈춘 장면에서 같은 예산의 MPPI와 맞대 봤고, 넘지 못했다(TP-0130). 분류와 비교표는
배경 0.2b, 실측은 E.11이다.

==**쓸 자리는 Planner D의 교사다.**== `scripts/train_planner_d.py`는 상태마다 `GlobalGuidance` + `MPPIController`로
**4초 제어열 하나**를 만들어 라벨로 쓴다 — 단일 모드 교사다. MPOT는 **여러 궤적을 한 배치로** 밀어 서로 다른
위상(장애물 왼쪽·오른쪽)의 답을 한 번에 내고, 논문이 스스로 밝히는 용도도 *"a strong oracle for collecting
datasets ... capturing homotopy classes"*다. ==오프라인 수집은 0.4 s를 신경 쓰지 않는다.==
코드는 [anindex/mpot](https://github.com/anindex/mpot) ★71 **MIT**(PyTorch)와
[anindex/ssax](https://github.com/anindex/ssax) ★50 **MIT**(JAX)다. 다만 **지형 비용이 TravMap에서 와야 하므로**
비용·probe 평가를 travplan 쪽으로 바꿔 끼워야 한다. ==그 일을 TP-0136이 Playground에서 했다== —
Sinkhorn Step을 **Planner 자리**에 놓고 probe 비용을 TravMap 칸 가중치로 바꿔 끼운 판이 Controller 문서
작업 기록 **E.14**에 있다(저장소 파이썬이 아니라 브라우저 JS 재구성이다).

---

<!-- tab: 학습 로컬 Planner -->

**이 탭은 로봇 주변만 보고 가까운 경로를 내는 학습 Planner의 네 계열이다.** travplan에 바로 이어지는 것은 비용 지도 자기지도(LearnedPlanner 손실의 원형)와, diffusion 궤적과 그 폐루프 RL 후학습(Planner D와 TP-0066)이다.

**읽는 법.** B.2는 waypoint 회귀, B.3은 diffusion 궤적과 RL 후학습, B.4는 인식에서 속도 명령까지 가는 RL, B.4b는 비용 지도 자기지도다. B.7은 이 계열들과 Controller 쪽 참고 연구를 한 표(12행)로 비교하고, 마지막 열에 travplan에서의 위치를 적었다.

### B.2 waypoint를 직접 회귀하는 방식

LearnedPlanner처럼 관측에서 waypoint나 그에 준하는 중간 표현을 한 번에 내는 계열이다. 빠르고 가볍지만, 한 가지 답만
내므로 갈림길에서 약하다.

**AgniNav**([arXiv:2606.10903](https://arxiv.org/abs/2606.10903)) — 단안 이미지와 로봇 몸체 치수 네 개(앞·뒤 길이, 반폭,
높이)로 **1D 가상 레이저 스캔**을 예측하고, 이를 고전 로컬 플래너에 넘긴다. 한 모델을 여러 몸체에 그대로 쓴다. Turtlebot2,
Go2, K1 실물에서 Jetson Orin FP16 30 Hz로 돌렸다. 임베디드 실측이 있는 드문 사례다.

![AgniNav Fig. 1](https://arxiv.org/html/2606.10903v1/fig/fig1_v4.png)
*그림 — AgniNav (Fig. 1): 단안 이미지 → 1D 가상 레이저 스캔(로봇 높이 조건) → 풋프린트 기반 고전 로컬 플래너. 출처: [arXiv:2606.10903](https://arxiv.org/abs/2606.10903)*

![AgniNav 오버행 비교](https://arxiv.org/html/2606.10903v1/fig/hunging_contrast2.png)
*그림 — AgniNav: ==몸체 높이를 조건으로 주면 같은 장면에서 다른 스캔이 나온다== — 낮은 로봇은 매달린 장애물 아래로 지나가고 높은 로봇은 막힌다. travplan의 오버행 한계와 `clearance` 채널(A.2b.6) 논의에 직접 닿는다. 출처: [arXiv:2606.10903](https://arxiv.org/abs/2606.10903)*

![AgniNav 사례](https://arxiv.org/html/2606.10903v1/fig/cases.png)
*그림 — AgniNav: Turtlebot2·Go2·K1 실물 사례. 한 모델을 몸체 치수만 바꿔 세 로봇에 쓴다. 출처: [arXiv:2606.10903](https://arxiv.org/abs/2606.10903)*

<details markdown="1">
<summary>자세히: AgniNav의 방법과 수식</summary>

**몸체를 네 숫자로 요약한다.** 로봇마다 모델을 다시 학습하지 않으려고, 충돌에 관련된 몸체 정보만 네 값으로 둔다. 인식은 높이만, 계획은 나머지를 쓴다.

$$ c_e = [H_{\max},\ L_1,\ L_2,\ W/2], \qquad \hat S_t = f_\theta(I_t, H_{\max}), \qquad a_t = \pi\big(R_t,\ L_1, L_2, W/2,\ \kappa_e\big) $$

$H_{\max}$는 보호해야 할 높이(그보다 높은 장애물은 무시), $L_1, L_2$는 앞·뒤 여유 길이, $W/2$는 반폭, $\kappa_e$는 속도·각속도·가속 한계다.

**라벨: 열(column) 최솟값 가상 스캔.** 깊이 영상에서 광학 중심 한 줄만 보면 그 높이 밖의 장애물을 놓친다. 그래서 영상의 **각 열 전체**에서 높이
$H_{\max}$ 아래에 있는 가장 가까운 점을 골라 1D 스캔 라벨 $S^*_t = \{(x_i^*, z_i^*)\}$을 만든다. 쌍을 이룬 RGB–깊이 데이터만 있으면 되고, 로봇별
데이터는 필요 없다.

**구조와 계획.** ViT 백본 + ScanFormer 디코더가 RGB와 $H_{\max}$를 받아 한 번에 스캔을 낸다. 계획은 이 스캔과 몸체 치수를 상태로 받는 MDP로
정의한 RL 정책이다(성공 보상, 충돌 벌점, 진행 보상).

**travplan에 주는 것.** LiDAR 없이 카메라만 쓸 때 TravMap 대신 쓸 수 있는 가장 가벼운 중간 표현이다. 다만 1D 스캔이라 턱·경사 같은 높이 정보는
잃는다.

</details>

**Skill-Nav**([arXiv:2506.21853](https://arxiv.org/abs/2506.21853)) — 상위 플래너(LLM이나 경로 계획기)가 waypoint를 주면, 하위
RL 보행 정책이 지형에 맞춰 기술을 바꿔 가며 따라간다. waypoint를 계획과 제어 사이의 인터페이스로 쓰는 계층형이다. 코드 공개
여부는 확인하지 못했다.

![Skill-Nav Fig. 1](https://arxiv.org/html/2506.21853v3/p1-overview.png)
*그림 — Skill-Nav (Fig. 1): 상위 플래너가 waypoint를 주고 하위 RL 보행 정책이 지형에 맞춰 따라간다. 출처: [arXiv:2506.21853](https://arxiv.org/abs/2506.21853)*

<details markdown="1">
<summary>자세히: Skill-Nav의 방법과 수식</summary>

**계층.** 상위 플래너(LLM이나 기존 경로 계획기)가 waypoint를 내고, 하위 보행 정책이 PPO로 학습한 waypoint 추종 정책이다. 속도 명령 대신 **목표
위치**를 명령으로 주면 정책이 점프·오르기·회피 같은 기술을 스스로 고를 여지가 커진다.

**teacher–student**(배경 0.12). 교사 정책의 상태는 proprioception $p_t$, 추정 속도 $\hat v_t$, waypoint 명령 $w_t$, 특권 정보 인코딩 $e_t$, 지형 스캔 점
$m_t$다. 학생은 $e_t$와 $m_t$를 과거 proprioception과 깊이 영상으로 복원한다.

$$ s_t = [\,p_t,\ \hat v_t,\ w_t,\ e_t,\ m_t\,] $$

**travplan에 주는 것.** waypoint를 계획과 제어 사이의 인터페이스로 쓰는 것은 travplan의 `PlanResult.path`와 같다.

</details>

### B.3 diffusion으로 궤적 분포를 만드는 방식

한 경로만 회귀하지 않고, **궤적의 분포**를 배워 노이즈를 걷어내며 여러 후보를 만든 뒤 critic이 고른다. 갈림길처럼 답이 여럿인
상황에 강하다.

```python
# 개념 pseudocode (NavDP 계열)
trajectory = sample_gaussian_noise()
for t in reversed(range(num_diffusion_steps)):
    trajectory = denoise_step(trajectory, obs, goal, t)   # 학습된 denoiser
candidates = [trajectory for _ in range(K)]               # 후보 K개
best = max(candidates, key=lambda tau: critic(tau, obs))  # critic이 고른다
```

**NavDP**([arXiv:2505.08712](https://arxiv.org/abs/2505.08712), ICRA 2026, [코드](https://github.com/InternRobotics/NavDP)) — 이
계열에서 가장 강력한 사례다. RGB-D를 입력으로 궤적 후보를 생성하고, 시뮬레이션의 특권 정보(ESDF)로 학습한 critic이 안전성을
채점한다. 3,000개 장면에서 모은 1,000 km 이상의 시뮬레이션 주행으로만 학습해 실제 로봇 여러 종류에 추가 학습 없이 옮겼다(v3
초록 기준). Jetson 지연은 보고하지 않았다. 학습 Planner와 입출력 계약이 같고 여러 답을 낼 수 있어, **Planner D의 직접 참고
대상**이다. 특히 critic은 Planner D의 비학습 선택기를 대체할 후보다.

![NavDP Fig. 1](https://arxiv.org/html/2505.08712v3/ICRA26_teasor_compressed.png)
*그림 — NavDP (Fig. 1): 시뮬 데이터로만 학습해 여러 로봇에 그대로 옮겨 쓴다. 궤적 후보 생성 + critic 채점. 출처: [arXiv:2505.08712](https://arxiv.org/abs/2505.08712)*

<details markdown="1">
<summary>자세히: NavDP의 방법과 수식</summary>

**데이터 엔진(시뮬 전용).** 3,000개 이상 장면(3D-Front, HSSD 등)의 메시를 0.05 m voxel로 바꿔 ESDF를 만든다. 로봇은 반경 0.25 m 원통, 카메라 높이는
0.25–1.25 m, 피치 −30–0°, 시야는 D435i(69°×42°)와 Zed 2(110°×70°) 두 설정으로 무작위화한다. 임의의 시작·목표에서 A* 경로를 구하고, 각 waypoint를
ESDF가 커지는 쪽으로 밀어낸 뒤 cubic spline으로 매끄럽게 해 시연 궤적을 만든다. BlenderProc로 RGB-D를 렌더링한다.

**구조.** RGB 이력 $N = 8$프레임은 사전학습 DepthAnything 인코더(프레임당 256 토큰), 깊이 한 장은 처음부터 학습하는 ViT(256 토큰, 0.1–5 m만 사용)로
인코딩하고, 학습 질의로 $N \times 16$개 토큰으로 압축한다. 목표는 상대 좌표 $(x_g, y_g)$다. 하나의 transformer가 궤적 생성(행동 헤드)과 궤적 평가
(critic 헤드)를 함께 한다.

**행동 손실(확산, 배경 0.5).** 목표가 있는 경우와 없는 경우를 반씩 섞어 학습한다($\alpha = \beta = 0.5$, 10스텝, waypoint $M = 24$개).

$$ \mathcal{L}_{\text{act}} = \alpha\, \mathbb{E}\big\lVert \epsilon_k - \epsilon_\theta(\tau + \epsilon_{k+1}, k, d_t, I_{t-N:t}) \big\rVert^2 + \beta\, \mathbb{E}\big\lVert \epsilon_k - \epsilon_\theta(\tau + \epsilon_{k+1}, k, g_t, d_t, I_{t-N:t}) \big\rVert^2 $$

**critic 라벨(특권 정보).** 시연 궤적을 흔들어 만든 대조 샘플 $\hat\tau$마다, waypoint의 ESDF 값 $d^m$으로 "장애물에서 멀어지는 정도"와 "안전 거리
$d_{\text{safe}} = 0.5$ m 안에 들어간 비율"을 합쳐 점수를 매긴다. 실제 로봇에는 ESDF가 없지만, critic은 영상만 보고 이 점수를 맞히도록 배운다.

$$ V(\hat\tau) = \gamma \sum_{m=0}^{M} \big(d^{m+1}_{\hat\tau} - d^m_{\hat\tau}\big) + \lambda\, \frac{1}{M} \sum_{m=0}^{M} \mathbb{I}\big(d^m_{\hat\tau} < d_{\text{safe}}\big) $$

**결과.** 시뮬 PointGoal 성공률 67.2%(ViPlanner 60.9%), 실물 Turtlebot 9/10, Go2 7/10, G1 7/10. 학습은 A100 32장으로 24시간.

**travplan에 주는 것.** Planner D의 비학습 선택기를 이 critic처럼 학습시킬 수 있다. travplan은 시뮬에서 TravMap 정답 비용과 치명 셀을 알므로 라벨을
바로 만들 수 있다.

</details>

#### X-NavDP: 같은 상태의 후보끼리 Q를 정규화해 확산 내비 정책을 RL로 후학습한다

**X-NavDP**([arXiv:2607.28560](https://arxiv.org/abs/2607.28560), 2026-07, Shanghai AI Lab·Fudan·Sun Yat-sen,
[프로젝트](https://yty-sky.github.io/x-navdp-project-page/), 코드는 NavDP 저장소의 `baselines/x-navdp`)는 NavDP를 IsaacLab 폐루프 RL로 후학습해 보지 않은 장면 40개의 성공률을
61.20%에서 84.28%로 올렸다. 시연만으로는 배우지 못하는 막다른 길 탈출과 긴 장애물 우회가 RL에서 생겼다. 실물의 어려운 경우는 10%에서 65%가 됐다고 초록에 적었다.

확산 정책은 우도를 계산하기 어렵다. 그래서 우도에 기대는 정책 기울기(DPPO 계열)는 불안정하다. X-NavDP는 우도 대신 **재가중 score matching**을 쓴다.
같은 상태에서 후보 64개를 뽑고, twin critic이 배운 Q 값을 그 그룹 안에서 정규화한다. 정규화한 값이 양수인 상위 k개만 지수 가중치로 score matching
손실에 넣는다. 3초 추종 구간 하나가 RL 전이 하나이고, 할인율은 0.99다. 10 denoise 스텝 가운데 마지막 6개만 미세 조정한다.
탐색은 같은 정책의 목표 조건 궤적과 목표 없는 궤적을 섞고, waypoint 좌표의 부호를 무작위로 뒤집어 옆·뒤·우회 행동을 만든다.
로봇 임베딩은 두 곳에 들어간다. 디코더 앞에서는 행동 토큰마다 더하고, 디코더 뒤에서는 FiLM으로 은닉 특징을 조절한다. 이렇게 Dingo(바퀴), Go2, G1 셋을 한 모델로 다룬다. 배포에서는 MPC가 waypoint를 속도 명령으로 바꾼다.

**travplan에 주는 것.** TP-0066의 RL 후학습은 한 계획 시점의 후보 16개를 4초 개루프로 GT 지도에서 한 번 채점했다. TP-0138은 이 보상이
경사로를 지나친 뒤 되돌아가는 몇 초짜리 재탐색을 보상하지 못한다고 진단했다. X-NavDP의 Q critic은 할인된 다단계 보상을 배우므로 그 구멍을 메우는
가장 직접적인 후보다. 그룹 정규화와 상위 k개만 남기는 규칙은 TP-0066의 그룹 상대 이점 가중치와 거의 같다. 그래서 바꿀 곳은 후보 점수의 출처 하나다.
개루프 GT 채점을 폐루프 전이로 배운 Q로 바꾼다. 다만 23점이 모두 Q critic 덕은 아니다. 그룹 정규화만으로 9점(그룹 없는 DPMD 71.57%에서 80.48%)이 더해졌다. 같은 보상으로 비교한 절제에서 DPPO(33.98%)가 모방만 한 모델(53.50%)보다 낮았다는 점도 함께 적어 둔다.

![X-NavDP Fig. 2](https://arxiv.org/html/2607.28560v2/pipeline_final2.png)
*그림 — X-NavDP (Fig. 2): NavDP 백본에 로봇 임베딩 FiLM을 넣고, 구조적 섭동으로 탐색하며, 같은 상태 그룹 안에서 Q 점수를 정규화해 여러 몸체를 함께 RL로 후학습한다. 출처: [arXiv:2607.28560](https://arxiv.org/abs/2607.28560)*

![X-NavDP Fig. 3](https://arxiv.org/html/2607.28560v2/figures/compare_vis2.jpg)
*그림 — X-NavDP (Fig. 3): NavDP에는 없던 회복, 우회, 더 안전한 행동이 후학습 뒤에 나타난다. 출처: [arXiv:2607.28560](https://arxiv.org/abs/2607.28560)*

<details markdown="1">
<summary>자세히: X-NavDP의 방법과 수식</summary>

**무엇을 하나.** 확산 정책의 score를 조건부 가우시안 score로 회귀하되, 표본마다 Q로 가중한다(DPMD 방식, 배경 0.5). 다른 점은 Q를 미니배치 전체가 아니라
**같은 상태에서 뽑은 후보 그룹 안에서** 정규화한다는 것이다. 상태마다 Q의 크기가 크게 달라 미니배치 정규화로는 가중치가 한쪽 상태에 몰리기 때문이다.

$$ \tilde Q_j = \mathrm{clip}\Big(\frac{c\,(Q(s, a_j) - \bar Q_G(s))}{\sigma_G(s) + \epsilon},\ -h,\ h\Big), \qquad \mathcal L(\theta) = \mathbb E_{s,\ j \in \mathrm{top}k,\ \tilde Q_j > 0}\Big[\, e^{\tilde Q_j / \lambda}\, \big\lVert s_\theta(a_j^t, t \mid s) - \nabla \log q(a_j^t \mid a_j^0) \big\rVert^2 \Big] $$

$c$는 정규화한 이점의 크기를 정하고, $h$는 그 상한이며, $\epsilon$은 퇴화한 그룹을 막는 작은 수다. top-k는 5이고, 온도 $\lambda$는 학습한다(부록 B.2). 부록 B.2는 자르는 범위를 $[-3, 3]$으로 적고 "미니배치 분산으로 정규화한다"고 써서, 본문의 같은 상태 그룹 정규화와 어긋난다. 어느 쪽이 맞는지는 코드로 확인해야 한다. Q는 twin critic의 최솟값을 쓰고, 목표망 갱신률은 0.005다. 보상은 여섯 항이다.
매 시뮬 스텝 생존 벌점 −0.025, 장애물을 아는 경로 진행 0.075, 도착 2.0, 충돌 2.0(벌점), 정지 0.2(벌점), 휴머노이드 안정 −0.4.
IsaacLab에서 GRScenes-100의 56개 장면(가정 47, 상업 9)을 448개 병렬 환경으로 약 12시간 후학습했다.

**결과.** 시뮬 보지 않은 장면 40개에서 SR/SPL은 iPlanner 33.84/32.60, ViPlanner 43.87/42.84, NavDP 61.20/58.95, X-NavDP 84.28/77.19다.
24개 장면 절제의 SR은 모방만 53.50, DPPO 33.98, DSRL 13.65, 그룹 없는 DPMD 71.57, X-NavDP 80.48이다. 실물은 세 로봇이 세 장소에서 10번씩 달렸다.
NavDP는 0–40%, X-NavDP는 50–80%다.

**travplan에 주는 것.** Planner D는 flow matching이라 score 대신 속도장을 회귀한다. 같은 가중치를 flow matching 손실 앞에 곱하면 된다(TP-0066의 AWR 가중치 자리).
critic은 TravMap 크롭과 후보를 받아 3–4초 뒤의 할인 보상을 예측하는 작은 망이면 된다. 학습 시간은 재지 않았다. X-NavDP의 12시간은 IsaacLab 448개 환경의 값이라 travplan 운동학 시뮬에 그대로 옮길 수 없다. 위험도 셋 있다. 후보가 16개뿐이면 그중 최댓값 쪽 Q가 과대평가되기 쉽다(X-NavDP는 64개와 twin critic의 최솟값으로 이를 누른다). critic 학습 자료를 따로 모아야 한다. plant 지연을 켜면 같은 후보라도 전이가 달라지므로 plant마다 critic을 다시 배워야 할 수 있다.

</details>

#### Beyond Imitation: 인코더를 얼리고 DiT 뒤쪽 층만 에피소드 보상 GRPO로 미세 조정한다

**Beyond Imitation**([arXiv:2603.12868](https://arxiv.org/abs/2603.12868), 2026-03, NTU·NUS·A\*STAR)은 NavDP를 critic 없는 GRPO로 미세 조정해
보지 않은 장면의 성공률을 0.520에서 0.587로, SPL을 0.490에서 0.537로 올렸다. 같은 조건의 DPPO는 0.527이었다. 실물 Go2에서는 20번 중 10번에서 14번으로 늘었다.
코드 공개는 확인하지 못했다.

NavDP(173.59M)에서 시각 인코더 둘과 DiT 앞 11층을 얼리고, 뒤 5층과 행동 머리(11.83M, 6.8%)만 학습한다. 관측마다 궤적 후보 16개를 뽑아 GRPO 그룹으로 쓴다.
PPO식 클리핑을 쓰고, 중요도 비는 마지막 7 denoise 스텝에서 계산하며, KL 벌점은 0이다. 보상은 에피소드 결과를 그대로 쓴다.
성공 +10, 진행 +3, 충돌 −5, 팽창 충돌 −1, 거리 −0.1, 부드러움 −0.1, 지그재그 −0.05다. Isaac Sim의 InternScenes-Home 장면에서 Dingo로 8 반복(반복당 130 에피소드)을 돌렸다.

**travplan에 주는 것.** X-NavDP와 출발점(NavDP)이 같아 RL 신호를 비교하기 좋다. 에피소드 보상 GRPO는 성공률을 6.7점, 학습한 Q는 23점 올렸다.
다만 장면과 평가 집합이 달라 두 숫자를 직접 견줄 수는 없다. Planner D는 작은 망이라 층을 얼릴 이유는 작다. 가져올 것은 충돌 근처를 따로 벌하는 "팽창 충돌" 항이다.
travplan 보상의 치명 항은 치명 셀을 밟았을 때만 걸린다. 치명 셀과 보행자에서 한 칸 떨어진 띠에 작은 벌점을 두면 아슬아슬한 경우를 줄일 수 있다. 예를 들어 TP-0138 2단계는 보행자 최소 여유가 0.11 m까지 줄었다.
충돌 횟수가 줄었다는 초록의 주장은 본문에 수치가 없어 확인하지 못했다.

![Beyond Imitation Fig. 1](https://arxiv.org/html/2603.12868v1/framework.png)
*그림 — Beyond Imitation (Fig. 1): 사전학습한 NavDP에서 시각 인코더와 앞쪽 DiT 층을 얼리고, 뒤쪽 층과 행동 머리만 GRPO로 미세 조정한다. 출처: [arXiv:2603.12868](https://arxiv.org/abs/2603.12868)*

#### ReinFlow: flow 정책에 학습하는 잡음을 넣어 가능도를 정확히 계산한다

**ReinFlow**([arXiv:2505.22094](https://arxiv.org/abs/2505.22094), NeurIPS 2025)는 flow matching 정책을 온라인 정책 기울기로 미세 조정한다.
결정적인 flow 적분의 스텝마다 학습하는 잡음을 더해 이산 Markov 과정으로 바꾸므로, 가능도를 정확히 계산할 수 있다. 상세는 강화학습 문서 R.13에 있다.

**travplan에 주는 것.** Planner D는 확산이 아니라 flow matching이다. 그래서 X-NavDP의 재가중 score matching보다 ReinFlow가 Planner D의 손실과 그대로 맞는다.
X-NavDP의 Q critic과 ReinFlow의 정책 기울기는 서로 바꿔 끼울 수 있다. Q critic으로 다단계 보상을 만들고, 그 이점으로 ReinFlow의 정확한 가능도 기울기를 주는 조합이 Planner D에 가장 가깝다.

#### PlanNudge: 확산 Planner는 얼리고, 속도와 곡률을 조금 미는 작은 정책만 RL로 배운다

**PlanNudge는 사전학습한 확산 Planner를 얼리고, 그 계획의 속도와 곡률을 조금 바꾸는 2차원 조정(nudge)만 off-policy RL로 배운다**
([arXiv:2611.29123](https://arxiv.org/abs/2611.29123), 2026-11, Oxford·Motional·NTU·TU Delft, Wang 등, [프로젝트](https://zerlinwang.github.io/plannudge/)). 학회는 확인하지 못했다. 코드는 프로젝트 페이지에 "곧 공개"로만 적혀 있다.
==폐루프 실패의 상당수는 계획 전체를 바꾸지 않고 속도와 곡률의 작은 조정으로 막을 수 있다.==

**동작 방식.** 얼린 Planner는 자율주행의 Diffusion Planner(B.8.1)이고, DDIM 5스텝으로 8 s 계획을 낸다. nudge 정책은 MLP 하나다. 입력은 얼린 장면 인코더의 풀링 특징, 자차 상태, 계획의 앞 2 s다.
출력은 속도 조정과 곡률 조정 두 값이다. 속도 조정은 남은 계획 전체의 속도를 최대 1.0 m/s 옮기고, 곡률 조정은 앞쪽 구간을 최대 0.05 1/m 굽힌다. nudge가 0이면 원래 계획이 그대로 나온다.
출력층은 0으로 초기화하고, 큰 nudge에는 벌점을 준다. 학습은 TD3에 REDQ식 critic 앙상블(10개)을 쓴다. 보상은 nuPlan 닫힌 루프 점수에, 충돌까지 시간과 횡 여유와 도로 경계까지 시간이 줄 때의 작은 벌점을 더한 것이다.
수집 에피소드의 절반에는 몇 초 동안 밀거나 세우는 "속도 사건"을 넣는다. 앞차가 떠났는데 계속 기다리는 멈춤이 반응 교통 실패의 약 4분의 1이라, 그 멈춤을 푸는 동작을 critic이 배우게 하려는 것이다.

**결과.** nuPlan 여섯 설정 모두에서 이전 최고 RL 미세조정(PlannerRFT)과 같거나 높고, 환경 스텝은 약 6분의 1이다. PlanNudge 행은 여섯 번 학습한 평균이다.

| 방법 | Val14 비반응 | Val14 반응 | Test14-hard 비반응 | Test14-hard 반응 | RL 환경 스텝 |
|---|---|---|---|---|---|
| Diffusion Planner(얼림, DDIM) | 90.00 | 83.22 | 75.74 | 68.93 | 없음 |
| 기록 데이터로 개루프 미세조정 | 90.09 | 84.35 | 76.39 | 70.42 | 없음 |
| PlannerRFT | 89.96 | 84.46 | 77.16 | 72.21 | 4,000만 |
| PlanNudge | 91.07 | 85.00 | 77.16 | 73.44 | 620만 |

가장 큰 이득은 Test14-hard 반응 설정의 +4.51점이다. 저자의 자체 시뮬레이터에서 속도 사건을 빼면 이 설정의 이득이 +4.55점에서 +3.25점으로 줄고, 풀린 멈춤은 29 %에서 9 %로 준다.
평가는 시뮬레이션뿐이다. 저자는 nudge가 작고 묶여 있으므로 큰 수정이 필요한 계획은 고치지 못한다고 밝혔다.

**travplan에 주는 의미.** Planner D의 RL 후학습은 TP-0066 1단계를 넘지 못했다. TP-0138에서는 더 돌려도 curb_ramp 레벨 3이 늘지 않았고, TP-0143의 DAgger도 단독 성적을 올리지 못했다(B.15.5, B.15.6).
지금까지의 시도는 모두 생성 망 자체를 고쳤다. PlanNudge는 생성 망을 그대로 두고 그 뒤에 작은 정책을 얹으므로, TP-0066의 Planner D 체크포인트를 잃지 않고 시험할 수 있다.
다만 travplan의 남은 실패 가운데 하나는 작은 조정으로 고칠 종류가 아니다. 경사로를 지나쳐 돌아오지 못하는 실패(TP-0143)는 계획을 크게 바꿔야 하고, 이것은 저자가 밝힌 한계 그대로다.
반대로 plant 레벨 3의 시간 초과와 목표 앞 맴돌기(TP-0140)는 속도 쪽 실패다. 속도 사건으로 멈춤을 푼 결과가 이쪽에 맞는다. 시험한다면 nudge를 Planner D 궤적의 속도 배율과 곡률 오프셋 둘로 두고, 판정은 2층 짝 비교로 한다.

![PlanNudge Fig. 3](https://arxiv.org/html/2611.29123v1/method_v4.png)
*그림 — PlanNudge (Fig. 3): 얼린 Planner의 계획을 nudge 정책이 받아 2차원 조정을 내고, 계획 변환을 거친 궤적을 시뮬레이터에서 실행한다. 출처: [arXiv:2611.29123](https://arxiv.org/abs/2611.29123)*

#### LoGoPlanner: 위치 추정 모듈 없이 기하 백본이 자세와 장면을 함께 낸다

**LoGoPlanner**([arXiv:2512.19629](https://arxiv.org/abs/2512.19629), 2025-12, Shanghai AI Lab 등,
[프로젝트](https://steinate.github.io/logoplanner.github.io/), 코드는 NavDP 저장소의 `baselines/logoplanner`)는 RGB-D 영상에서 미터 스케일 자세와 장면 점군을 함께 추정하고, 그 기하를 조건으로
diffusion 머리가 행동 묶음을 낸다. 실물 20번씩의 성공은 TurtleBot 17, Go2 14, G1 10번이다. 같은 조건의 ViPlanner는 10, 9, 0번이다.

VGGT 계열 영상 기하 모델에 깊이 영상을 가벼운 ViT로 넣어 스케일 prior를 주입하고, 미터 스케일 출력으로 미세 조정한다. 지난 관측으로 장면을 재구성해
장애물 회피에 쓰고, 상태·기하·목표 query로 만든 계획 문맥에서 (Δx, Δy, Δθ) 묶음을 denoise한다. 학습은 시뮬로 만든 InternData-N1의 20만 궤적, 약 1천만 영상이다.
로봇 높이를 0.25–1.25 m, 카메라 pitch를 0–30°로 무작위화했다. 시뮬 가정 장면의 SR/SPL은 57.3/52.4이고, 위치 정답을 준 ViPlanner는 45.0/43.2다.
초록의 "27.3%"는 이 SR의 상대 향상이다.

**travplan에 주는 것.** Planner D는 TravMap 크롭을 추정 자세 기준으로 잘라 받으므로, 위치 오차는 곧 지도 어긋남이다. TP-0146에서 반 칸 어긋남 하나가 L1 수치를 바꾼 것과 같은 종류다.
LoGoPlanner는 이 문제를 학습 안으로 넣었지만, travplan은 기하를 TravMap으로 드러내 두는 쪽을 유지한다. 치명 셀 검사와 Guidance 폴백이 명시적 지도에 기대기 때문이다.
가져올 것은 학습 데이터 무작위화의 발상이다. Planner D 학습 때 크롭 자세에 위치·방향 잡음을 넣으면, 실물의 위치 추정 오차에 덜 민감해진다.

![LoGoPlanner Fig. 2](https://arxiv.org/html/2512.19629v2/graph.png)
*그림 — LoGoPlanner (Fig. 2): ViT 패치에 깊이 스케일 prior를 넣어 영상 기하 모델을 미터 스케일로 맞추고, query 기반 계획 문맥이 diffusion 행동 머리로 이어진다. 출처: [arXiv:2512.19629](https://arxiv.org/abs/2512.19629)*

#### BEV-Diffusion: 카메라 두 프레임에서 BEV traversability, 불확실성, 경로를 한 망으로 낸다

**BEV-Diffusion은 RGB 두 프레임으로 BEV traversability 지도와 그 불확실성과 경로를 한 망에서 함께 배우고, 경로를 지도가 믿을 만한 곳까지만 낸다**
([arXiv:2611.24155](https://arxiv.org/abs/2611.24155), 2026-11, Skoltech, Zhura·Tsetserukou 등). 학회와 코드 공개는 확인하지 못했다.
==경로를 지도가 불확실해지는 곳에서 자르면 더 자주 멈추지만, 개입은 줄어든다.==

**동작 방식.** 얼린 DINOv2 ViT-B/14가 0.1 s 간격의 두 프레임을 인코딩하고, 마지막 여섯 블록의 어댑터만 학습한다. 평지 가정으로 특징을 극좌표 BEV(64×128 칸)에 옮기고, 프레임 사이를 Bayes log-odds로 합친다.
학습 라벨은 학습 때만 쓰는 LiDAR 20회 누적에서 만든다. 턱 높이와 경사, CLIPSeg 의미 가중(아스팔트 1.0, 잔디 0.7), IMU 안정성, 거칠기를 곱한다.
라벨 차가 0.15를 넘는 칸 쌍에는 순위 손실을 걸어 traversability를 이진이 아닌 등급으로 유지한다. 4층 Transformer denoiser(2,600만 파라미터)가 극좌표 waypoint 50개를 DDIM 5스텝으로 만든다.
그 뒤 traversability와 불확실성의 기울기로 waypoint를 다듬고, 신뢰도가 0.5 아래로 떨어지는 곳에서 경로를 자른다.
배치 때는 자기 운동으로 옮기는 BEV 기억이 시야를 벗어난 장애물을 남긴다. 기억은 denoiser에 들어가지 않는다. 대신 직전 경로를 자기 운동만큼 옮기고 확산 시간 35 %까지 잡음을 얹어, 거기서 생성을 시작한다(warm start).

**결과.** 처음 보는 안뜰에서 41 kg 바퀴 4족(Agibot D1 Max)이 목표 없이 120 m를 달렸다(여섯 세션, 넷은 해 진 뒤). 개입 없이 달린 경로의 비율은 96 %이고, 기준선(BEVFormer + A\*, BEVFormer + 확산, TG-Diff)은 75–88 %다.
기준선은 5–7 m 앞까지 계획하고, 그 경로의 42–100 %가 이 모델이 불확실하다고 칠한 곳을 지난다. 이 모델의 경로는 1.5–2.8 m에서 끝난다. 그래서 한 장면에서는 앞이 비어 있는 프레임의 17 %에서 멈췄다(기준선 0–2 %).
계획 한 번은 RTX 5090에서 42 ms(약 20 Hz)다. BEV 머리(학습 파라미터의 약 3 %)만 2.3분 다시 학습해 작은 4족(Dogzilla S2)으로 옮겼다. 실내 미로에서는 시야 밖 장애물의 62–66 %를 기억했고, 기준선은 많아야 3 %였다.
저자는 평지 역투영 때문에 대체로 평평한 지형에만 쓸 수 있다고 밝혔다.

**travplan에 주는 의미.** travplan은 카메라에서 기하를 추정하지 않고 TravMap을 쓰므로 인식 부분은 가져올 것이 적다. 평지 역투영은 연석과 포트홀의 높이 차를 표현하지 못한다.
가져올 것은 둘이다. 첫째는 불확실한 곳에서 궤적을 자르는 규칙이다. Planner D는 지금 지평 끝까지 궤적을 내고, 미관측 칸은 `--unknown-near`와 그림자 상한으로 막는다.
σ 채널이 높아지는 첫 스텝에서 궤적을 자르고 그 뒤는 Controller가 감속해 멈추게 하는 판을 비교할 수 있다. 대가는 이 논문이 보인 잦은 멈춤이고, travplan plant의 병목도 시간 초과다. 그래서 판정은 치명과 시간 초과를 함께 보는 2층 짝 비교로 한다.
둘째는 직전 경로에서 생성을 시작하는 warm start다. Flow matching + 경로 추종 MPC([arXiv:2610.29377](https://arxiv.org/abs/2610.29377))도 MPC 해에서 생성을 다시 시작했다. 두 연구가 같은 처방을 냈으므로, `PlanRequest`에 직전 궤적을 넣는 시험의 우선순위가 올라간다.

![BEV-Diffusion Fig. 2](https://arxiv.org/html/2611.24155v1/horizondiffusion_architecture_v4.png)
*그림 — BEV-Diffusion (Fig. 2): 얼린 DINOv2 인코더, 극좌표 BEV 머리, Transformer denoiser로 이루어진 한 망이 지도와 불확실성과 경로를 함께 낸다. 출처: [arXiv:2611.24155](https://arxiv.org/abs/2611.24155)*

![BEV-Diffusion Fig. 3](https://arxiv.org/html/2611.24155v1/images/wheeled_overlay_s2.png)
*그림 — BEV-Diffusion (Fig. 3): 낮의 Scene 2. 기준선의 경로는 불확실한 영역과 장애물로 들어가고, 이 모델의 경로만 피해 간다. 출처: [arXiv:2611.24155](https://arxiv.org/abs/2611.24155)*

#### DifiNav: 깊이 영상에서 거리장을 예측해 확산 Planner의 공간 표현으로 쓴다

**DifiNav**([arXiv:2612.04982](https://arxiv.org/abs/2612.04982), 2026-12, 전북대학교)는 깊이 4프레임으로 로봇 중심 BEV 기억(8 × 8 m, 64 × 64 칸)을 만들고, 거기서 국소 ESDF와 그 기울기를 예측해 BEV에 다시 합친다.
그 위에서 조건부 확산 Planner가 B-스플라인 궤적을 낸다. Isaac Sim의 InternVLA-N1 System-1 벤치마크(2,000 에피소드)에서 어려운 어수선 장면 SR/SPL이 89.0/84.6으로, NavDP(84.4/81.1)보다 높다.
실물 실험은 없고, 코드 공개는 확인하지 못했다.

**동작 방식.** 1D U-Net 확산 정책이 제어점 8개의 3차 B-스플라인 후보를 16개 뽑는다(DPM-Solver++ 10스텝, 웜 스타트면 5스텝). 후보는 SanD-Planner의 ESDF critic이 고른다.
학습 때만 미리 계산한 정답 3D ESDF 위에서 충돌 에너지 손실(여유 0.1 m)을 더한다. 계획은 RTX 6000 Ada에서 120 ms(8.33 Hz)다. 학습 자료는 A* 전문가 궤적의 Isaac Sim 454 에피소드다.
절제(Hard, SR/SPL, 표 II)는 기준 82.4/78.2, 시간 이력을 더해 83.2/79.5, BEV를 더해 86.8/81.4, 충돌 손실을 더해 89.0/84.6이다. 후보 가운데 안전한 것의 비율(SCR)은 Hard에서 SanD-Planner 68.94 %, DifiNav 78.82 %다(표 III).

**travplan에 주는 의미.** DifiNav가 깊이에서 배워 만드는 거리장은 travplan에서는 TravMap이 이미 준다. 그래서 가져올 것은 표현이 아니라 마지막 두 요소다.
- **학습 때만 쓰는 충돌 손실.** 정답 ESDF 위의 충돌 에너지 손실이 성공률을 2.2점 더 올렸다. Planner D의 flow matching 손실에는 지도 위 벌점이 없다. 학습 때는 정답 TravMap이 있으므로, 생성한 궤적을 굴려 치명 칸 근처에 벌점을 거는 보조 손실을 같은 방식으로 시험할 수 있다.
  TP-0143의 cost 안내 샘플링(`planner_dg`)은 3/30으로 무너졌지만, 그것은 추론 중의 안내였다. 이것은 학습 손실이라 추론 경로를 바꾸지 않는다.
- **후보 안전 비율을 지표로.** Planner D는 새 후보 가운데 치명인 것의 비율(`lethal_share`)을 이미 계산해 폴백(`planner_df`)을 정한다. SCR은 그 값의 반대다.
  Planner D의 학습 변경을 성공률과 함께 이 비율로 비교하면, 성공률이 같아도 후보의 질이 나아졌는지를 볼 수 있다.

![DifiNav Fig. 1](https://arxiv.org/html/2612.04982v1/overview1.png)
*그림 — DifiNav (Fig. 1): 연속 깊이 프레임, 상대 자세, 목표에서 BEV 기억과 국소 ESDF를 만들고, 확산 Planner가 궤적 후보를 낸다. 출처: [arXiv:2612.04982](https://arxiv.org/abs/2612.04982)*

### B.4 인식에서 속도 명령까지 RL로 곧장 가는 방식

**MILER**([arXiv:2609.20747](https://arxiv.org/abs/2609.20747))와 **CORE Planner**([arXiv:2606.29222](https://arxiv.org/abs/2606.29222), [코드](https://github.com/BBD00/core_planner))는
인식 결과를 속도 명령으로 곧장 바꾼다. MILER는 Jetson AGX Orin으로 실차 17.3 km를 달렸고, CORE는 소형 UGV에서 검증했다. 임베디드
배포가 검증된 장점이 있지만, 명시적인 궤적이나 비용을 거치지 않아 travplan이 비용 항으로 얻는 해석 가능성을 잃는다. 그래서 채택은
보류한다. 다만 MILER의 **"시뮬과 실제가 같은 중간 표현(시맨틱 BEV)을 보게 해서 sim-to-real을 푼다"**는 발상은 TravMap을 공통 표현으로
쓰는 travplan 설계와 같아서 D.0에서 따로 다룬다.

![MILER Fig. 2](https://arxiv.org/html/2609.20747v1/figures/OffroadRL_Overview.png)
*그림 — MILER (Fig. 2): 학습 때는 중간 표현 시뮬레이터, 배포 때는 BEVFusion으로 같은 중간 표현을 만들어 sim-to-real. 출처: [arXiv:2609.20747](https://arxiv.org/abs/2609.20747)*

![CORE Planner Fig. 3](https://arxiv.org/html/2606.29222v1/network.png)
*그림 — CORE Planner (Fig. 3): LiDAR로 visibility graph를 점진적으로 만들고 transformer가 다음 노드를 고르는 구조. 출처: [arXiv:2606.29222](https://arxiv.org/abs/2606.29222)*

<details markdown="1">
<summary>자세히: MILER의 방법과 수식</summary>

**중간 표현(MLR) 시뮬레이터.** 사실적인 렌더링 대신 시맨틱 BEV만 만드는 GPU 시뮬레이터에서 학습한다. 클래스는 주행 가능(포장·자갈), 반주행 가능
(잔디), 주행 불가(장애물·정지 차량), 모름의 넷이다. 지도는 Minecraft처럼 여러 층의 Perlin 노이즈로 절차 생성한다. "3D 환경 → 센서 데이터 → 시맨틱"
투영을 학습 때 통째로 건너뛰는 것이 핵심이다.

**상태와 행동.** 상태는 60 m × 60 m, 0.25 m 해상도의 원-핫 BEV(목표 waypoint 채널 포함), 차량 상태(속도·가속·조향·조향 속도), 이전 행동, 목표 속도,
1 m 간격 waypoint 80개, 남은 경로 길이다. 행동은 **jerk와 조향 가속**(두 번 적분돼 자세에 반영)이고, 5 × 5 이산 분포로 둔다. PPO로 학습하며 보상은
커리큘럼으로 점점 엄격하게 바꾼다.

**배포(sim-to-real).** Jetson AGX Orin에서 TensorRT로 1.9 ms. 실제 BEV는 BEVFusion(카메라 + LiDAR)으로 만든다. 실차와 같은 자세에서 시작하는 **가상
차량**을 두고, 실제 BEV를 가상 차량 좌표로 옮겨(회전 흔적을 없애려 원형 crop) 정책이 가상 차량을 몰게 한 뒤, 가상 궤적을 실차가 추종하게 한다.

$$ \mathrm{BEV}_t^R = \mathrm{BEVFusion}\big(\mathrm{PointCloud}_t^R,\ \mathrm{CameraImages}_t^R\big) $$

**travplan에 주는 것.** travplan도 TravMap이라는 중간 표현을 공유한다. 시뮬과 실제가 같은 TravMap을 보게 하면, Planner D를 운동학 시뮬에서만 학습해도
옮길 수 있다는 근거다.

</details>

<details markdown="1">
<summary>자세히: CORE Planner의 방법과 수식</summary>

**문제: 탐색 교착 진동.** 미지 환경에서 다음 waypoint를 **현재 믿음 지도만으로** 고르면, 새 관측이 들어올 때마다 최적 후보가 바뀌어 두 점 사이를 오가는
현상(Navigation Deadlock Oscillation)이 생긴다. 고전 정식화는 다음과 같다($B$: 믿음 지도).

$$ p^\star(t) = \arg\min_{p \in \mathcal{P}(t)} \mathrm{Cost}\big(p;\ S(t-1),\ B(t-1)\big) $$

**방법.** LiDAR로 visibility graph를 점진적으로 만들고(밀집 격자 대신 희소 그래프), 그래프를 가지치기한 뒤 transformer가 **과거 행동을 담은 문맥 메모리**와
함께 다음 노드를 고른다. 순차 의사결정으로 바꿔 과거를 기억하게 함으로써 진동을 줄인다. 이미지 기반 환경에서만 학습해 추가 학습 없이 실물로 옮겼다.

**travplan에 주는 것.** Planner가 매 주기 독립적으로 계획하면 같은 진동이 생길 수 있다(curb_ramp의 "갔다가 되돌아오기"). 재계획 간 일관성 장치의 참고다.

</details>

#### TAME-Nav: 특권 교사를 시간 Soft-MoE 학생으로 증류한 LiDAR 로컬 내비 정책

**TAME-Nav**([arXiv:2610.12877](https://arxiv.org/abs/2610.12877), 2026-10, SJTU·Eastern Institute of Technology Ningbo(EIT)·PolyU·USTC, [프로젝트](https://tame-nav.github.io/),
코드는 "공개 예정")는 2D LiDAR 41빔과 상대 목표만 보고 몸체 속도 $[v_x, v_y, \omega_z]$를 50 Hz로 내는 RL 정책 하나다.
==이 정책 하나로 장애물 회피, 좁은 통로 통과, 오목한 함정 탈출을 함께 한다.==
SEA-Nav·NavRL·DRL-DCLP를 같은 학습 지도 600개와 같은 예산으로 다시 학습해 비교했다. 처음 보는 지도 600개에서 성공률이 78.2 %로, 가장 강한 기준선(SEA-Nav, 52.6 %)보다 25.6 %p 높았다.
Unitree Go2 실물에서는 함정 탈출과 돌발 장애물이 있는 좁은 통로를 10회씩 모두 성공했다. 접촉은 20회 중 한 번이었다.

방법의 뼈대는 셋이다.
- **교사.** 깨끗한 관측 이력에 동적 장애물 **궤적(track)**을 더해 잠재를 만든다. 궤적은 미래를 보지 않고, 가려지면 마지막 속도로 외삽한다.
- **학생.** 지연·잡음을 넣은 관측 10프레임을 받는다. 1D CNN과 GRU를 지나 전문가 8개의 Soft-MoE가 잠재를 만들고, 학생은 이 잠재를 교사의 것에 맞춘다.
- **공유 Actor와 CBF.** 두 잠재는 같은 Actor에 들어간다. Actor가 낸 명목 속도를 미분 가능한 LiDAR CBF(SEA-Nav에서 가져왔다)가 고친다.

학습은 관절 동역학 없이 명령→응답 모델로 로봇을 움직이는 GPU 2D 시뮬레이터에서 한다. 실물에서는 따로 학습한 보행 제어기가 같은 속도 명령을 따른다.

![TAME-Nav Fig. 1](https://arxiv.org/html/2610.12877v1/framework2.png)
*그림 — TAME-Nav (Fig. 1): 위가 교사(깨끗한 10프레임 이력 MLP + 동적 궤적 자기·교차 attention), 아래가 학생(LiDAR 1D CNN + 상태 MLP → GRU → 전문가 8개 Soft-MoE). 둘이 Actor를 공유하고 LiDAR CBF가 속도를 고친다. 롤아웃은 교사 75 %, 학생 25 %. 출처: [arXiv:2610.12877](https://arxiv.org/abs/2610.12877)*

![TAME-Nav Fig. 7](https://arxiv.org/html/2610.12877v1/real_exp1.png)
*그림 — TAME-Nav (Fig. 7): 실물 함정 탈출. 오목한 벽이 목표를 막는다. ==TAME-Nav(노란 선)만 목표 반대쪽으로 크게 돌아 나왔고==, 기준선들은 벽 안쪽에서 진동하다 부딪히거나 갇혔다. 출처: [arXiv:2610.12877](https://arxiv.org/abs/2610.12877)*

![TAME-Nav Fig. 3](assets/figs/tame_fig3.webp)
*그림 — TAME-Nav (Fig. 3): 처음 보는 지도 600개, 장면 계열 여섯 개의 성공률. 모든 기준선을 같은 지도(OM)에서 다시 학습했다. 차이는 밀집 장애물과 오목 함정에서 가장 크고(35 %p 이상), 좁은 통로에서는 거의 없다. 출처: [arXiv:2610.12877](https://arxiv.org/abs/2610.12877)*

<details markdown="1">
<summary>자세히: TAME-Nav의 방법·수식·결과와 한계</summary>

**문제 정의(POMDP).** 관측은 LiDAR, 몸체 좌표의 목표, 운동 상태, 직전 명령이다. 정책은 $H = 10$프레임 이력 $h_t$를 받아 몸체 속도를 낸다.

$$ o_t = \big[\,o^{\text{lidar}}_t,\ o^{\text{goal}}_t,\ o^{\text{motion}}_t,\ u_{t-1}\,\big], \qquad u_t \sim \pi_\theta(\cdot \mid h_t), \qquad u_t = [v_{x,t},\ v_{y,t},\ \omega_{z,t}]^\top $$

학생의 한 프레임 $\tilde o^S_t \in \mathbb R^{55}$는 LiDAR 41개와 나머지 14개(목표, 선속도, 각속도, 직전 명령, 투영 중력)다.
LiDAR는 10 Hz라 이력 창은 스캔이 올 때마다 한 칸씩 밀린다(0.9 s). 그 사이에는 최신 스캔과 목표를 붙잡아 두고, 마지막 칸의 고유수용 상태와 직전 명령만 50 Hz로 갱신한다.

**교사 ① 시간 문맥.** 깨끗한 이력 $\bar H^T_t \in \mathbb R^{10 \times 55}$를 펼쳐 MLP(550→512→256→128→16)에 넣는다.

**교사 ② 동적 궤적.** 시뮬레이터가 인과적으로 유지하는 궤적 가운데 가까운 5개를 쓴다. 궤적 하나는 8차원이다.

$$ b^i_t = \big[\,(p^i_{t,\text{rel}})^\top,\ (v^{i,B}_{t,\text{obs}})^\top,\ \rho^i_t,\ \sigma^i_t,\ f^i_{t,\text{miss}},\ m^i_{t,\text{vis}}\,\big]^\top \in \mathbb R^8 $$

로봇 기준 상대 위치·속도, 외접 반경, 나이에 따른 휴리스틱 불확실성, 정규화된 관측 나이, 보임 여부다. 가려진 궤적은 마지막 속도로 외삽하다 만료한다.
==미래 상태는 보지 않는다.== 교사가 학생이 끝내 알 수 없는 것을 쓰면 흉내 낼 수 없는 행동을 배운다는 지적(Student-Informed Teacher)을 의식한 설계다.
공유 MLP(8→32→64) → 두 머리 자기 attention → 로봇 질의(55→64)로 두 머리 교차 attention을 지나 $z^{T,\text{dyn}}_t \in \mathbb R^{16}$이 된다. 궤적이 없으면 0이다.

**교사 ③ 융합.** 시간 잠재에는 stop-gradient를 걸고, 동적 잠재는 학습 스칼라 $g_{\text{dyn}}$(초기값 1)으로 더한다.

$$ z^T_t = \mathrm{Norm}_2\big(\mathrm{sg}(z^{T,\text{temp}}_t) + g_{\text{dyn}}\, z^{T,\text{dyn}}_t\big) $$

시간 인코더는 Actor 기울기를 받지 않고 가치 손실로만 배운다. 동적 인코더와 $g_{\text{dyn}}$은 정책 기울기를 받는다.

**학생 ① 시간 부호화.** 프레임마다 LiDAR는 3층 1D CNN(41→256), 나머지는 2층 MLP(14→64)를 거쳐 합친다($f_k \in \mathbb R^{320}$). 이것을 1층 GRU에 넣는다.

$$ h^S_t = \mathrm{GRU}(f_1, \dots, f_{10}) \in \mathbb R^{256} $$

**학생 ② Soft-MoE.** $h^S_t$에 최신 항법 문맥 $\chi^S_t \in \mathbb R^{11}$(목표, 선·각속도, 직전 명령)을 붙여 $x^S_t \in \mathbb R^{267}$을 만든다.
전문가 8개(267→256→128→16)의 출력을 라우터(267→128→64→8, softmax)의 가중치로 섞는다.

$$ w_t = \mathrm{softmax}\big(G^S(x^S_t)\big), \qquad z^S_t = \mathrm{Norm}_2\Big(\sum_{i=1}^{8} w_{t,i}\, E_i(x^S_t)\Big) \in \mathbb R^{16} $$

이름은 Soft-MoE지만 슬롯을 섞는 Puigcerver 외(2024)의 Soft MoE가 아니다. 모든 전문가를 softmax 가중치로 더하는 **밀집 게이팅**이다(논문도 Jacobs 외 1991을 인용한다).
그래서 계산을 아끼는 효과는 없다. 표현을 여러 갈래로 나눠 둘 뿐이다.

**학생 ③ 잠재 증류.** 학생이 몬 롤아웃의 상태에서 교사 잠재를 고정 목표로 둔다. 균형 항은 미니배치 평균 라우팅이 고른 분포에서 벗어나는 것을 벌한다.

$$ \mathcal L_S = \frac{1}{16\,|\mathcal D_S|} \sum_{t \in \mathcal D_S} \big\lVert z^S_t - \mathrm{sg}(z^T_t) \big\rVert_2^2 + \lambda_{\text{bal}}\, \mathcal L_{\text{bal}} $$

학생 인코더는 이 손실로만 배우고 PPO 기울기는 받지 않는다. 롤아웃은 병렬 환경의 75 %를 교사, 25 %를 학생이 몬다.
학생이 직접 몬 상태에서 배우므로 DAgger와 같은 효과가 난다(배경 0.12).

**Actor와 CBF.** 두 갈래 $b \in \{T, S\}$가 같은 Actor를 쓴다. 머리 둘이 명목 속도와 CBF 계수 $\alpha^b_t = \mathrm{softplus}(\cdot) > 0$을 낸다.
SEA-Nav의 미분 가능한 LiDAR CBF가 병진 속도만 고치고 yaw 각속도는 그대로 둔다. 고친 평균이 가우시안 정책의 평균이다.

$$ \mu^{b,\text{cbf}}_t = P_{\text{CBF}}\big(\mu^{b,\text{nom}}_t;\ o^{b,\text{lidar}}_t,\ \alpha^b_t\big), \qquad \pi_\theta(u_t \mid o^b_t, z^b_t) = \mathcal N\big(\mu^{b,\text{cbf}}_t,\ \mathrm{diag}(\sigma^2)\big) $$

**특권 Critic.** 학습 때만 쓰는 Critic은 동적 장애물 5개의 정답 상태 인코딩 $d^V_t \in \mathbb R^{32}$와,
목표 조건 soft-min 장으로 구한 정적 cost-to-go 스칼라 $c^{\text{stat}}_t$를 더 받는다(입력 104차원).

$$ V_\psi(s_t) = \phi_V\big[\,\bar o^T_t;\ c^{\text{stat}}_t;\ z^{T,\text{temp}}_t;\ d^V_t\,\big] $$

cost-to-go는 보상 성형과 가치 추정에만 쓰고 Actor에는 넣지 않는다. 장면 이름, 전역 지도, 기준 경로도 Actor 입력에서 뺐다.

**시뮬레이터와 장면.** GPU 벡터화한 2D 시뮬레이터다. 명령→응답 모델이 자세와 속도를 갱신한다. 발자국 충돌(막힘·미끄러짐), 속도·가속 한계, 동적 장애물, LiDAR·오도메트리를 흉내 낸다.
장면 계열은 여섯이고 계열마다 지도 100개다: 밀집 장애물, 여러 방향의 동적 교차, 오목 함정, 불규칙한 좁은 통로, 가려진 동적 상호작용, 복합 실내(문 통과 포함).
지도마다 미리 검증한 시작–목표 쌍을 둔다(발자국 여유, 팽창 후 연결성, 동적 궤적이 벽·끝점을 침범하지 않는지).

![TAME-Nav Fig. 2](https://arxiv.org/html/2610.12877v1/figures/training_maps.png)
*그림 — TAME-Nav (Fig. 2): 학습 장면 계열 여섯 개의 예. 계열마다 지도 100개를 절차 생성했다. 출처: [arXiv:2610.12877](https://arxiv.org/abs/2610.12877)*

**비대칭 무작위화.** 관측 잡음은 학생에게만 넣고 교사와 Critic은 깨끗한 값을 본다. 실행 섭동은 두 갈래 모두에 넣는다. 값은 다음과 같다.

| 항목 | 범위 | 누구에게 |
|---|---|---|
| LiDAR | 10 Hz, 추가 지연 0–20 ms, 거리 잡음 σ 1–2 cm, 빔 탈락 0–3 %, 스캔 통째 탈락 ≤ 0.3 %(직전 스캔 유지) | 학생 |
| 오도메트리 | 지연 0–40 ms, 외부 파라미터 섭동, 느린 자세 표류 | 학생 |
| 전진 응답 | 지연 0–40 ms, 시정수 0.08–0.16 s, 이득 0.80–0.95 | 둘 다 |
| 저속 | 출발 데드존 0.22–0.28 m/s, 비선형 저속 감쇠 | 둘 다 |

계통 파라미터는 에피소드마다, 센서 잡음과 탈락은 센서 갱신마다 뽑는다. 직전 명령 관측에는 제한·필터를 거친 최종 명령을 넣는다.

**평가 지표.** 성공률(SR)과 충돌률(CR)에, BARN 챌린지 점수를 고친 것을 더했다(원래 식은 아래 계보 토글 ⑥). $T^*_i = L^*_i / v_{\max}$는 팽창한 정적 격자의 최단 경로를 $v_{\max} = 2.0$ m/s로 달린 시간이다.

$$ \text{Score} = \frac{1}{N} \sum_{i=1}^{N} S_i\, \frac{T^*_i}{\mathrm{clip}(T_i,\ 2T^*_i,\ 8T^*_i)} $$

실패는 0점이다. 분모의 하한이 $2T^*_i$이므로 만점은 0.5다. 원래 BARN은 하한이 $4T^*_i$라 만점이 0.25다.

**결과.**

| 시험 | TAME-Nav | 가장 강한 기준선 | 비고 |
|---|---|---|---|
| 처음 보는 지도 600개 | SR 78.17 %, CR 14.58 %, Score 0.355 | SEA-Nav(OM) SR 52.58 %, CR 18.92 % | 기준선은 같은 지도에서 다시 학습 |
| 순차 복합(64지도 × 8위상 = 512회) | SR 81.64 %, CR 18.16 %, Score 0.407 | SEA-Nav(OM) SR 66.80 %, CR 33.01 % | 밀집·문·막다른 곳·가려진 교차를 한 통로에 |
| 다중 방(64지도, 512회) | SR 75.20 %, CR 13.48 %, Score 0.345 | NavRL(OM) SR 67.58 %, CR 15.62 % | 방 4–5개, 문 폭 1.10–1.45 m, 제한 60 s |
| 실물 함정 탈출(10회) | 10/10, 접촉 0.1회/회 | NavRL(OM) 5/10 | SEA-Nav(OM)는 부딪히지 않았지만 갇혔다 |
| 실물 좁은 통로 + 돌발 장애물(10회) | 10/10, 접촉 0 | SEA-Nav(OM)·NavRL(OM) 9/10, 0.7회/회 | |

실물은 Unitree Go2, Livox MID-360, 탑재 Jetson Orin이다. 원래 NavRL은 공중→지상으로 옮긴 인터페이스 탓에 복합 시험과 실물에서 거의 0이다. 저자도 그래서 직접 비교의 근거로 삼지 않는다.

**라우팅.** 장면 계열마다 평균 라우팅 가중치를 보면 전문가 E3가 밀집·동적 교차·오목 함정·복합 실내에서 가장 크다. 좁은 통로는 E2, 가려진 상호작용은 E7을 가장 많이 쓴다.
계열과 전문가가 1:1로 대응하지는 않는다. ==밀집과 오목 함정은 라우팅 모양이 거의 같다.==

![TAME-Nav Fig. 4](assets/figs/tame_fig4.webp)
*그림 — TAME-Nav (Fig. 4): 장면 계열별 평균 라우팅 가중치(고르게 섞으면 12.5 %). 테두리 칸이 행의 최댓값이다. 출처: [arXiv:2610.12877](https://arxiv.org/abs/2610.12877)*

**절제.** 같은 600지도에서 하나씩 뺐다. 교사 궤적을 빼면 SR이 6.75 %p, 시간 이력을 현재 프레임 10장 복사로 바꾸면 5.59 %p, MoE를 매개변수 수가 같은 MLP 하나로 바꾸면 4.25 %p 떨어졌다.
좁은 통로에서는 넷이 거의 같았다.

![TAME-Nav Fig. 9](assets/figs/tame_fig9.webp)
*그림 — TAME-Nav (Fig. 9): 절제 결과. 교사 궤적을 뺀 판(w/o T-tracks)이 가장 많이 떨어진다. 차이는 동적 교차·가려진 상호작용·복합 실내에 몰려 있다. 출처: [arXiv:2610.12877](https://arxiv.org/abs/2610.12877)*

![TAME-Nav Fig. 8](https://arxiv.org/html/2610.12877v1/real_exp2.png)
*그림 — TAME-Nav (Fig. 8): 실물 좁은 통로. 통로 중간과 목표 근처에서 장애물이 갑자기 들어온다. 출처: [arXiv:2610.12877](https://arxiv.org/abs/2610.12877)*

**정직하게 읽어야 할 것.**
- ==학습 seed 수와 분산을 적지 않았다.== 시뮬 결과는 정책 하나의 결정적 평균 행동으로 낸 수다. 절제의 4–7 %p 차이가 학습 seed 사이의 흔들림보다 큰지 알 수 없다. travplan 기준으로는 2층 짝 비교(CLAUDE.md)를 하기 전의 수치다.
- 기준선 셋은 저자가 자기 지도에서 다시 학습했다. "같은 상호작용 단계"로 맞췄다지만 보상과 하이퍼파라미터는 원저자 것을 그대로 썼다. DRL-DCLP는 같은 연구실(EIT, Wei Zhang)의 이전 작업이다.
- 실물은 방법마다 10회, 장면 두 개다. 접촉 판정(한 번은 허용)도 저자가 정했다.
- 평지 2D 세계다. LiDAR는 41빔 평면 스캔이고 높이·경사·턱이 없다. 지형 traversability는 다루지 않는다.
- 2026-10-13 기준으로 코드는 공개되지 않았다(프로젝트 페이지 "Coming soon").

**travplan에 주는 것.**
1. **자리.** 입력은 국소 관측과 상대 목표, 출력은 몸체 twist다. travplan 분류로는 Planner가 아니라 **학습 Controller**에 해당한다(Controller 문서 E.12의 TinyPolicy와 같은 자리).
   B.4의 "해석 가능성을 잃는다"는 걱정은 CBF 층이 일부 덜어 준다. 명목 명령을 안전 집합으로 투영하는 구조는 Controller 문서 C.4와 같다.
2. **plant 지연을 학습에 넣는 법.** travplan의 스워브 plant는 1차 지연 0.2 s 하나로 고정돼 있다(`travplan/robot/plant.py`). 그래서 TP-0149에서 MPPI가 무너졌고, TP-0150에서는 지연을 rollout에 넣어 고쳤다.
   TAME-Nav는 지연 0–40 ms, 시정수 0.08–0.16 s, 이득 0.80–0.95, 데드존을 **에피소드마다 뽑아** 정책이 견디게 했다. 학습 Controller를 plant 조건에서 쓰려면 이 범위표가 출발점이다.
3. **보행자 교사.** 보행자 조건(TP-0154)에서 학습 Controller를 만든다면, 시뮬은 보행자의 참 상태를 안다. 교사에게 궤적을, 학생에게 belief 지도만 주는 증류가 그대로 맞는다.
   이때 교사가 미래를 보지 않게 하는 것(인과 궤적, 외삽 후 만료)이 핵심이다.
4. **cost-to-go는 Critic에만.** GuidancePlanner의 Dijkstra 장은 Actor 입력으로 넣으면 배포 때도 있어야 하는 의존이 된다. TAME-Nav처럼 가치 추정과 보상 성형에만 쓰면 의존 없이 학습 신호만 얻는다.
   Planner D의 RL 후학습(TP-0066·0138)에 그대로 걸 수 있는 설계다.
5. **시간 정규화 점수.** BARN 점수는 성공과 도달 시간을 한 수로 묶는다. travplan 벤치마크는 성공률과 도달 시각을 따로 적는다. 짝 비교의 보조 지표로 더할 만하다.

</details>

<details markdown="1">
<summary>자세히: TAME-Nav의 계보와 관련 연구(SEA-Nav CBF 수식, 연구 28편)</summary>

**한 줄로.** TAME-Nav에는 세 갈래가 모인다.
- 특권 정보를 쓰는 교사–학생 증류(Asymmetric AC → Learning by Cheating → 다리 로봇의 특권 교사 → CTS)
- 학습 정책 안에 넣은 CBF 방패(SEA-Nav)
- 같은 연구실(EIT Wei Zhang)의 LiDAR DRL 로컬 플래너 계열(DRL-DCLP → DRL-NSUO → DCLP++)

TAME-Nav가 새로 보탠 것은 둘이다. 교사에게 미래를 보지 않는 동적 궤적을 주는 것, 학생에 밀집 게이팅 MoE를 넣은 것이다.

**① 특권 정보와 교사–학생**

| 연구 | 발표 | 무엇을 했나 | 코드 |
|---|---|---|---|
| Asymmetric Actor Critic(Pinto 외, OpenAI) | RSS 2018, [arXiv:1710.06542](https://arxiv.org/abs/1710.06542) | Critic은 전체 상태, Actor는 영상만 본다. TAME-Nav의 특권 Critic이 이 꼴이다 | — |
| Learning by Cheating(Chen·Zhou·Koltun·Krähenbühl) | CoRL 2019, [arXiv:1912.12294](https://arxiv.org/abs/1912.12294) | 특권 주행 에이전트를 먼저 학습하고 영상 에이전트로 증류한다 | — |
| Hoeller 외(ETH RSL) | RA-L 6(3) 2021, [arXiv:2103.04351](https://arxiv.org/abs/2103.04351) | 동적 환경용 상태 표현을 따로 배우고 그 위에서 RL 내비 정책을 학습해 ANYmal에 올렸다 | — |
| DiPCAN(Monaci 외, NAVER LABS Europe) | [RSS 2022](https://roboticsproceedings.org/rss18/p045.html) | 보행자 위치를 아는 교사를 좁은 시야 카메라 학생으로 증류. 군중 내비의 특권 증류 원형이다 | — |
| CTS(Wang 외) | 2024, [arXiv:2405.10830](https://arxiv.org/abs/2405.10830) | 교사와 학생을 **동시에** 학습한다. 두 단계 학습보다 속도 추종 오차가 최대 20 % 작다. TAME-Nav의 "교사 75 %·학생 25 % 롤아웃"이 이 방식이다 | — |
| Student-Informed Teacher Training(Messikommer 외, UZH RPG) | ICLR 2025, [arXiv:2412.09149](https://arxiv.org/abs/2412.09149) | 교사–학생 행동 차이를 교사 보상에 벌점으로 넣어, 학생이 흉내 낼 수 없는 교사 행동을 막는다 | [uzh-rpg/sitt](https://github.com/uzh-rpg/sitt) (GPL-3.0) |
| GPTS-Nav(Zheng 외) | RA-L 2026 | 그래프 구조 특권 정보로 LiDAR 내비 학생을 이끈다. **TAME-Nav 참고문헌으로만 확인했다**(arXiv·코드 못 찾음) | — |

**② 학습 정책과 안전 층**

| 연구 | 발표 | 무엇을 했나 | 코드 |
|---|---|---|---|
| DRL-VO(Xie·Dames, Temple) | T-RO 39(4) 2023, [arXiv:2301.06512](https://arxiv.org/abs/2301.06512) | LiDAR 이력과 보행자 운동 지도를 받고, 속도 장애물(VO) 기반 보상으로 학습. 보행자 최대 55명 | [TempleRAIL/drl_vo_nav](https://github.com/TempleRAIL/drl_vo_nav) (GPL-3.0) |
| ABS(He 외, CMU LeCAR) | RSS 2024, [arXiv:2401.17583](https://arxiv.org/abs/2401.17583) | 민첩 정책과 회복 정책을 도달–회피 가치망이 바꿔 준다. 광선 거리 입력 | [LeCAR-Lab/ABS](https://github.com/LeCAR-Lab/ABS) (라이선스 없음) |
| NavRL(Xu 외, CMU) | RA-L 10(4) 2025, [arXiv:2409.15634](https://arxiv.org/abs/2409.15634) | PPO + 속도 장애물 안전 방패. **드론용**이다. TAME-Nav는 이것을 지상 기준선으로 옮겨 썼다 | [Zhefan-Xu/NavRL](https://github.com/Zhefan-Xu/NavRL) (MIT) |
| NavRL++ | 2026-05, [arXiv:2605.15559](https://arxiv.org/abs/2605.15559) | 섭동을 아는 미세조정과 transformer 시간 정책. 드론과 다리 로봇에 zero-shot | — |
| REASAN(Yuan 외) | 2025-12, [arXiv:2512.09537](https://arxiv.org/abs/2512.09537) | 모듈 넷의 RL과 transformer 점군 추정기. SEA-Nav의 기준선 | [ASIG-X/REASAN](https://github.com/ASIG-X/REASAN) (라이선스 없음) |
| **SEA-Nav**(Chen 외, 칭화대) | 2026-03, [arXiv:2603.09460](https://arxiv.org/abs/2603.09460) | 미분 가능한 LSE-CBF 방패를 학습 루프 안에 두고, 충돌 직전 상태로 되감는 재생과 행동 정규화를 더했다. RTX 4090 한 장에서 약 1시간 학습. Go2 실물 혼잡한 방 100 % | [11chens/SEA-Nav-Code](https://github.com/11chens/SEA-Nav-Code) (라이선스 없음) |
| DODGER(Park 외) | 2026-09, [arXiv:2609.38873](https://arxiv.org/abs/2609.38873) | CBF로 거른 기준과 위반량을 **학습 때만** 신호로 쓰고 실행 때는 필터가 없다. SEA-Nav와 반대 선택. LiDAR 휴머노이드 | [psh0823/dodger](https://github.com/psh0823/dodger) (Apache-2.0) |
| RAY-TOLD(Han) | 2026-04, [arXiv:2604.27450](https://arxiv.org/abs/2604.27450) | LiDAR 광선 잠재 동역학 + 학습 정책 prior를 MPPI에 넣는다. MPPI만 쓸 때보다 충돌이 적다 | — |

**SEA-Nav의 미분 가능한 LiDAR CBF**(TAME-Nav가 그대로 가져온 층). 빔 41개($[-2\pi/3, 2\pi/3]$)마다 장벽을 두고 log-sum-exp로 부드러운 최솟값을 만든다.

$$ h_i(x) = \rho_i - d_{\text{safe}}, \qquad h(x) = -\frac{1}{k} \ln \sum_i e^{-k\, h_i(x)} \qquad (d_{\text{safe}} = 0.20\ \text{m},\ k = 10) $$

몸통을 평면 적분기 $\dot p = u$로 보면 CBF 조건은 $\langle \nabla h, u \rangle + \alpha h \ge 0$이다. 빔 $i$의 단위 방향을 $n_i$라 하면 $\nabla h_i = -n_i$이다.
LSE의 기울기는 $\nabla h = \sum_i w_i (-n_i)$, $w_i = \mathrm{softmax}_i(-k h_i)$다. 가까운 빔일수록 큰 가중치로 명령을 밀어낸다. 이 합은 논문에 적힌 식이 아니고 위 정의에서 유도한 것이다.
제약 하나짜리 최소 노름 QP $\min \lVert u - \bar u \rVert^2$의 닫힌 해에 감쇠 $\varepsilon_d = 1.0$을 더했다.

$$ u_s = \bar u + \max\Big\{0,\ -\frac{\langle \nabla h, \bar u \rangle + \alpha h}{\lVert \nabla h \rVert^2 + \varepsilon_d}\Big\}\, \nabla h $$

평면 속도 $(v_x, v_y)$만 고치고 $\omega_z$는 통과시킨다. $\alpha$는 정책의 별도 머리가 softplus로 낸다.
논문은 이를 "트인 곳에서는 과감하게, 좁은 곳에서는 조심스럽게"로 해석한다. 방패가 학습 루프 안에 있어 PPO가 Actor·Critic·방패를 함께 학습한다.
PPO 로그 확률을 $\bar u$에서 재는지 $u_s$에서 재는지는 논문에 없다. TAME-Nav는 고친 평균을 가우시안의 평균으로 둔다(위 토글의 식).
충돌 재생은 약 2 s(100스텝) 버퍼를 둔다. 충돌하면 확률 0.8로 충돌 100–149스텝 전 상태에서 다시 시작한다.

**③ 같은 연구실(EIT Ningbo, Wei Zhang)의 LiDAR DRL 로컬 플래너**

| 연구 | 발표 | 무엇을 했나 |
|---|---|---|
| DRL-DCLP(Zhang 외) | RA-L 10(4) 2025 | 몸체 치수를 설정 가능한 표현과 커리큘럼으로, 다시 학습하지 않고 크기·운동 제약이 다른 로봇에 쓴다. TAME-Nav의 기준선이다. TAME-Nav는 이 논문이 쓴 BARN 점수를 가져왔다고 적었다. arXiv·코드는 못 찾았다 |
| DRL-NSUO(Tan 외) | 2025-03, [arXiv:2503.01127](https://arxiv.org/abs/2503.01127) | LiDAR 변화율을 동적 인식으로 쓴다. BARN SR 94.0 %(0.5 m/s), 91.0 %(1.0 m/s) |
| DCLP++(Wang 외) | 2026-09, [arXiv:2609.08711](https://arxiv.org/abs/2609.08711) | 센서 거리 대신 발자국 여유를 상대 운동 특징으로 쓴다. 움직이는 장애물 20개 과제 100개에서 SR 42 % → 70 % |
| CeDR-Nav(Wang 외) | 2026-10, [arXiv:2610.13007](https://arxiv.org/abs/2610.13007) | 오프라인 시연을 다른 몸체로 다시 써서 지도 없는 내비를 학습한다. DRL-DCLP보다 SR +13.8 %p. TAME-Nav와 같은 날 공개 |
| SaferPath(Lingjie Zhang 외, TAME-Nav 1저자) | ICRA 2026, [arXiv:2603.01898](https://arxiv.org/abs/2603.01898) | 시각에서 주행 가능 영역 지도를 만들고, 안내 궤적을 MP-SVES(모델 예측 Stein 변분 진화 전략)로 다듬어 MPC로 추종한다. ViNT·NoMaD보다 낫다고 보고 |

==이 연구실은 1년 남짓 동안 같은 문제(2D LiDAR 로컬 내비)를 표현(DCLP, DCLP++), 인식(NSUO), 데이터(CeDR), 구조(TAME)로 바꿔 가며 풀고 있다.==
그래서 기준선 선택과 BARN 변형 점수는 이 계열 안에서 비교하기에는 일관되지만, 다른 연구와 맞대기에는 조심해야 한다.

**④ 전문가 혼합(MoE) — 이름에 속지 않는다**

| 연구 | 발표 | 게이팅 | 코드 |
|---|---|---|---|
| Jacobs·Jordan·Nowlan·Hinton | Neural Computation 1991 | 입력 하나에 softmax 가중치로 모든 전문가를 섞는다(밀집). TAME-Nav가 인용한 유일한 MoE다 | — |
| Soft MoE(Puigcerver 외, Google DeepMind) | ICLR 2024, [arXiv:2308.00951](https://arxiv.org/abs/2308.00951) | **토큰 열**을 학습 슬롯으로 섞어 보내고(dispatch) 다시 섞어 받는다(combine). 계산이 슬롯 수에 비례한다 | [google-research/vmoe](https://github.com/google-research/vmoe) (Apache-2.0) |
| MoE-Loco(Huang 외, 칭화대) | 2025-03, [arXiv:2503.08564](https://arxiv.org/abs/2503.08564) | 밀집 게이팅. 다중 과제 보행 RL의 기울기 충돌을 줄인다 | [hrh6666/MoE-Loco](https://github.com/hrh6666/MoE-Loco) (MIT) |
| MoE-CTS(Wu 외, Lan 그룹) | RSS 2026, [arXiv:2602.00678](https://arxiv.org/abs/2602.00678) | 밀집 게이팅 MoE 학생 + CTS. sim-to-real 예측 도구 RoboGauge, Go2 4 m/s. Controller 문서 F.6 오픈소스 표에 있다 | [wty-yy/go2_rl_gym](https://github.com/wty-yy/go2_rl_gym) (MIT) |

TAME-Nav의 "Soft-MoE"는 ==Puigcerver의 Soft MoE가 아니라 1991년식 밀집 softmax 게이팅==이다. 토큰도 슬롯도 없고 전문가 8개가 매번 다 돈다.
다리 로봇 RL의 MoE(MoE-Loco, MoE-CTS)도 모두 이 꼴이다. 효과는 계산 절약이 아니라 표현을 갈래로 나누는 데서 온다. 절제에서 MoE를 같은 크기 MLP로 바꾸면 4.25 %p가 빠졌다.

**⑤ 함정 탈출과 다리 로봇 내비(2025–2026)**

| 연구 | 발표 | 무엇을 했나 | 코드 |
|---|---|---|---|
| Omni-Perception(Wang 외) | 2025-05, [arXiv:2505.19214](https://arxiv.org/abs/2505.19214) | 원시 LiDAR 점군에서 위험을 읽는 PD-RiskNet. Isaac Gym·Genesis·MuJoCo용 LiDAR 시뮬 도구 포함 | [aCodeDog/OmniPerception](https://github.com/aCodeDog/OmniPerception) (라이선스 없음) |
| GUIDE(Wang 외) | 2026-06, [arXiv:2606.10832](https://arxiv.org/abs/2606.10832) | 공간 기준점 예측과 깊이 이력을 쓰는 끝에서 끝까지 RL. 목표를 바꿔 주지 않아도 막다른 곳을 빠져나온다 | [프로젝트](https://guide-navigation.github.io) |
| Local-Minimum Escaper(Gu) | 2026-09, [arXiv:2609.38928](https://arxiv.org/abs/2609.38928) | 계층형 하위 목표 생성으로 국소 최솟값을 벗어난다. 차동 구동·4족 | — |
| 잠재 상상 예측 학습(Zhu) | 2026-07, [arXiv:2607.17574](https://arxiv.org/abs/2607.17574) | LSTM-SRU 내비 정책 + JEPA식 보조 예측기(추론 때 뺀다). Go2 zero-shot | — |

같은 문제를 다룬 이 문서의 다른 절: SRU(B.14.3, 지도 없이 막다른 곳 되돌아 나오기), 경로 조건 RL 로컬 플래너와 DreamFlow(B.9), RoM-Nav(B.9, B.12.3).

**⑥ 평가 지표 BARN**

BARN([arXiv:2008.13315](https://arxiv.org/abs/2008.13315), SSRR 2020)은 난이도 순으로 놓은 환경 300개다. ICRA 2022 BARN 챌린지([arXiv:2208.10473](https://arxiv.org/abs/2208.10473))의 점수는 다음과 같다.

$$ s_i = \mathbb 1_{\text{success}}\, \frac{OT_i}{\mathrm{clip}(AT_i,\ 4\,OT_i,\ 8\,OT_i)} $$

만점은 0.25다. ==TAME-Nav는 하한을 $2T^*$로 낮춰 만점이 0.5다.== 그래서 TAME-Nav의 점수를 BARN 리더보드 숫자와 바로 비교할 수 없다.

</details>

### B.4b 비용 지도로 직접 학습하는 Planner: iPlanner와 ViPlanner

**travplan의 LearnedPlanner(Planner B)는 이 계열이다.** 전문가 시연 없이, 예측한 경로가 비용 지도 위에서 얼마나 싼지를 손실로 삼아
네트워크를 학습한다. 비용 지도를 경로 점에서 미분 가능하게 읽으면, 비용의 기울기가 경로 점을 거쳐 네트워크까지 흐른다. ETH RSL은
이것을 명령형 학습(imperative learning)이라 불렀다.

| 연도 | 이름 | 입력 | 비용 지도 | 결과 | 코드(★) |
|---|---|---|---|---|---|
| 2023 | iPlanner | 깊이 영상 + 목표 | 복원한 ESDF를 가우시안으로 부드럽게 | 고전 파이프라인보다 약 4배 빠름, SPL 26–87% 향상 | [leggedrobotics/iPlanner](https://github.com/leggedrobotics/iPlanner) 0.4k |
| 2024 | ViPlanner | 깊이 + 의미 분할 영상 + 목표 | 30개 의미 클래스의 traversability 비용 | 기하만 쓸 때보다 traversability 비용 38.02% 감소 | [leggedrobotics/viplanner](https://github.com/leggedrobotics/viplanner) 0.7k |
| 2026 | travplan LearnedPlanner | TravMap 크롭 + subgoal | TravMap cost와 σ | 3 seed 벤치마크 learned+mppi 8/12 | `travplan/planners/learned/loss.py` |

**iPlanner — 비용의 기울기로 경로를 배운다**([arXiv:2302.11434](https://arxiv.org/abs/2302.11434), RSS 2023, ETH RSL,
[코드](https://github.com/leggedrobotics/iPlanner)). 깊이 영상 한 장과
목표를 받아 key point 몇 개로 된 경로를 낸다. 라벨 경로 대신, 경로를 미분 가능한 비용 지도 위에서 평가한 값을 손실로 쓴다. 네트워크
갱신(위 단계)과 비용 기반 궤적 최적화(아래 단계)를 묶은 이층 최적화(BLO)로 학습하고, 비용의 기울기가 궤적 최적화를 거쳐 네트워크까지
역전파된다. 궤적마다 충돌 확률도 함께 예측하는 "fear loss"를 두어, 장애물 비용을 과하게 키우지 않고도 국소 최소에서 빠져나오게 했다.
고전 파이프라인보다 약 4배 빠르게 계획했고, 위치 추정 잡음에 강했으며, 보지 못한 환경에서 학습 기준선보다 SPL을 26–87% 높였다.

![iPlanner Fig. 2](https://arxiv.org/html/2302.11434v3/viplanner_diagram.png)
*그림 — iPlanner (Fig. 2): 깊이와 목표로 key point 경로와 충돌 확률을 예측하고, 궤적 비용과 fear loss를 역전파해 인식·계획 네트워크를 함께 학습하는 이층 최적화. 출처: [arXiv:2302.11434](https://arxiv.org/abs/2302.11434)*

**ViPlanner — 의미까지 비용으로 넣는다**([arXiv:2310.00982](https://arxiv.org/abs/2310.00982), ICRA 2024, ETH RSL,
[코드](https://github.com/leggedrobotics/viplanner)). 기하만 보면 계단은
막혀 보이고, 풀밭과 도로는 구별되지 않는다. ViPlanner는 깊이 영상과 의미 분할 영상을 따로 인코딩해 목표와 합치고, 30개 의미 클래스에
비용을 매긴 의미 비용 지도로 iPlanner식 학습을 한다. 보도, 횡단보도, 바닥, 계단이 가장 싸고, 자갈·모래·눈, 풀·흙, 도로 순으로
비싸지며, 사람, 차, 벽, 기둥은 장애물이다. 클래스는 one-hot 대신 traversability가 비슷할수록 가까운 RGB 색으로 표현했다. CARLA
도시와 Matterport 실내 같은 시뮬레이션 데이터만으로 학습해 실제 4족 로봇에 zero-shot으로 옮겼고, 기하만 쓰는 방법보다
traversability 비용을 38.02% 줄였다.

![ViPlanner Fig. 2](https://arxiv.org/html/2310.00982v3/network_overview_training_v3_white_space_comp.png)
*그림 — ViPlanner (Fig. 2): 깊이 영상, 의미 영상, 목표를 받아 대략적인 경로와 충돌 확률을 내고, 네트워크 가중치와 최종 경로를 이층 최적화로 함께 다듬는다. 출처: [arXiv:2310.00982](https://arxiv.org/abs/2310.00982)*

<details markdown="1">
<summary>자세히: 명령형 학습의 손실과 travplan plan_loss</summary>

**이층 최적화.** 위 단계는 네트워크 $f_\theta$를 과제 손실 $\mathcal F$로 갱신하고, 아래 단계는 네트워크가 낸 경로를 비용 $\mathcal C$로
최적화한다.

$$ \min_\theta\ \mathcal F(f_\theta, \boldsymbol\tau^*) \quad \text{s.t.} \quad \boldsymbol\tau^* = \arg\min_{\boldsymbol\tau} \mathcal C(f_\theta, \boldsymbol\tau) $$

**궤적 비용.** 장애물 비용 $\mathcal C^O$는 경로 점 $\mathbf p_i$에서 읽은 비용 지도 값의 합이다. 목표 비용 $\mathcal C^G$는 경로 끝과
목표 사이 거리이고, 운동 비용 $\mathcal C^M$은 key point 사이 구간 길이가 고르지 않을수록 커진다.

$$ \mathcal C(\boldsymbol\tau) = \alpha \sum_i \mathcal H(\mathbf p_i) + \beta\, \mathcal C^G(\boldsymbol\tau) + \gamma\, \mathcal C^M(\boldsymbol\tau) $$

**fear loss.** 경로가 장애물과 부딪히는지를 라벨로, 예측한 충돌 확률 $\mu$에 이진 교차 엔트로피를 건다. 배포 때는 $\mu$가 임계값보다
낮은 경로만 실행한다. 최종 손실은 $\mathcal F = \mathcal C + \mathcal L_{\text{fear}}$다.

**travplan `plan_loss`.** LearnedPlanner는 waypoint 8개를 촘촘히 보간한 점에서 TravMap(흐린 비용, 원래 비용, σ)을 `grid_sample`로
읽는다. 쌍선형 보간이라 점의 위치에 대해 미분 가능하다. 손실은 여섯 항의 가중합이다.

$$ \mathcal L = 3\,\overline{c}_{\text{blur}} + 12\,\overline{\mathrm{relu}(c - 0.5)^2} + 0.5\,\overline{\sigma} + \lVert \mathbf w_8 - \mathbf g \rVert + 2\,\overline{\lVert \Delta^2 \mathbf w \rVert^2} + 0.05\, L $$

순서대로 평균 비용, 치명 영역 벌점, 불확실성, 목표 거리, 2차 차분(매끄러움), 경로 길이다. iPlanner와 비교하면 아래 단계의 궤적
최적화와 fear 헤드가 없고, 대신 σ 항이 있다.

**travplan에 주는 것.** LearnedPlanner가 실패한 경우는 경로가 치명 셀을 지나 MPPI가 진입을 거부하고 멈춘 경우였다(`docs/ARCHITECTURE.md`
§4). iPlanner의 fear 헤드는 바로 이 경우를 겨냥한다. 충돌 확률이 높은 경로를 Planner 스스로 버리게 하면 GuidancePlanner로
넘기는 폴백 조건도 명확해진다. ViPlanner의 의미 비용은 TravMap에 의미 채널을 더할 때(A.11의 분할 모델) 그대로 쓸 수 있는 설계다.

</details>

#### 실행 응답 예측기를 거쳐 미분한다: 명령이 실제로 어떻게 실행될지 알고 배우는 내비 정책

**Learning Visual Navigation Policies through Differentiable Motion Prediction**([arXiv:2612.04842](https://arxiv.org/abs/2612.04842), 2026-12, Sichuan Changhong·NTU·Zhejiang University Huzhou Institute·UESTC·Sichuan University)은
4족 로봇의 속도 명령 정책을, 명령이 만들어 낼 자세를 예측하는 얼린 예측기를 거쳐 미분해 학습한다. iPlanner가 경로 점을 비용 지도로 미분했다면, 이 연구는 그 사이에 "보행 제어기가 이 명령에 어떻게 반응하나"를 끼웠다.
코드 공개는 확인하지 못했다.

**동작 방식.** 정책은 깊이 8프레임, 2D 국소 목표, 최근 명령 10쌍, 고유 감각 이력의 16차원 잠재를 받아 앞으로의 (전진 속도, 요 각속도) 명령열을 낸다. 예측기는 해석적 SE(2) 적분에 학습 잔차를 더한 것이고, 정책 학습 동안 얼려 둔다.
예측한 자세 위에서 궤적, 발자국 여유, 끝점, 명령 손실을 계산해 정책으로 역전파한다. 배포 모델은 5.39M 파라미터이고 Jetson Orin NX에서 한 번에 12.00 ms다.
폐루프 정책 학습에는 시뮬에서 학습한 현재 상태 예측기를 썼다. 이 예측기는 시뮬 일반 움직임의 10 s 위치 오차를 해석 모델 63.24 cm에서 9.08 cm로 줄였다(약 −86 %, 표 2).
실물 데이터로 fine-tuning한 예측기는 Go2 실측 기록의 5 s 위치 오차를 63.84 cm에서 36.84 cm로 줄였다(−42.3 %, 표 4). 이것은 폐루프 시험과 다른 예측기다.
Isaac Lab 폐루프(Go2, 0.5 m/s 상한, Cluttered-Easy·Hard 각 750 에피소드)의 목표 도달은 쉬운 장면에서 해석 모델과 학습 예측기가 둘 다 97.60 %였고(표 5), 어려운 장면에서 92.93 %에서 95.20 %로 올랐다.
어려운 장면의 충돌은 41번에서 31번으로, 끝점 오차는 6.5 cm 줄었다. 실물 주행은 그림에 실은 네 번이다.

**travplan에 주는 의미.** ==시뮬 예측 오차를 86 % 줄인 예측기로 학습하자, 어려운 장면에서 도달은 17번 늘고(+2.27점) 충돌은 10번 줄었다(41 → 31).==
예측이 나아지면 도달과 충돌이 함께 나아졌고, 쉬운 장면에서는 도달이 그대로였다. travplan에서는 rollout에 plant 지연을 넣자 레벨 3 도달이 221에서 239/360으로 오르고 치명이 55에서 4로 줄었다(TP-0150).
어느 쪽이 더 크게 움직일지는 미리 알 수 없다. 그래서 travplan은 모델을 고칠 때마다 도달과 치명을 함께 폐루프 짝 비교로 본다.
학습 방법으로는 Planner D의 손실이 계획의 실행 결과를 보지 못하는 문제(경사로를 지나친 Planner D, TP-0078)에 맞는다. Planner D의 손실은 MPPI 교사를 흉내 내는 flow matching이라 실행 결과로 가는 미분 경로가 없다.
이 연구처럼 `LagSlipSwerveModel`을 미분 가능하게 굴려 Planner D 출력의 실행 결과에 TravMap cost를 거는 보조 손실을 둘 수 있다.
다만 travplan의 치명 cost는 문턱이라 기울기가 거의 0이다. 위 `plan_loss`처럼 흐린 cost($c_{\text{blur}}$)를 써야 한다.

![Differentiable Motion Prediction Fig. 1](https://arxiv.org/html/2612.04842v1/navigation_teaser_compact_rev4_noborder.png)
*그림 — Differentiable Motion Prediction (Fig. 1): 깊이와 고유 감각 이력에서 속도 명령을 내고, 실행 응답 예측기를 거쳐 미분해 학습하는 4족 내비 정책. 출처: [arXiv:2612.04842](https://arxiv.org/abs/2612.04842)*

### B.7 비교

| 계열 | 대표 | 입력 → 출력 | 장점 | 단점 | travplan에서의 위치 |
|---|---|---|---|---|---|
| waypoint 직접 회귀 | AgniNav | 이미지 + 몸체 치수 → 1D 스캔·waypoint | **Jetson 실측 30 Hz**, 여러 몸체 | 답이 하나(갈림길에 약함) | LearnedPlanner 개선 |
| 비용 지도 자기지도 | iPlanner, ViPlanner | 깊이(+의미) + 목표 → key point 경로 | 라벨 불필요, 시뮬 학습만으로 실물 | 비용 지도 품질에 묶임 | **LearnedPlanner 손실의 원형**(B.4b) |
| diffusion 궤적 | NavDP | RGB-D → 궤적 분포 + critic | 여러 답, sim-to-real 검증 | Jetson 지연 미보고 | **Planner D 직접 참고** |
| diffusion 궤적 + 폐루프 RL 후학습 | X-NavDP, Beyond Imitation | 사전학습 NavDP → Q 가중 score matching 또는 GRPO | 시연에 없던 탈출·우회, 실물 개선 | 시뮬 RL 비용(IsaacLab 12시간) | **Planner D RL 후학습(TP-0066)의 다음 판** |
| 위치 추정 내장 diffusion | LoGoPlanner | RGB-D 영상 → 자세·장면·행동 묶음 | 위치 추정 모듈이 필요 없다 | 기하가 잠재라 검사하기 어렵다 | 구조는 쓰지 않고 크롭 자세 잡음 증강만 |
| RL 직접 매핑 | MILER, CORE | 인식 → 속도 명령 | **임베디드 실배포** | 해석 가능성 손실 | 보류 |
| RL 직접 매핑 + 특권 증류 + CBF | TAME-Nav | 2D LiDAR 이력 + 목표 → 몸체 twist | 함정 탈출, CBF로 명령 보정, 시뮬 600지도 SR 78 % | seed·분산 미보고, 평지 2D, 코드 미공개 | 학습 Controller 참고(plant 무작위화·보행자 교사) |
| 학습 prior + MPPI 비용 항 | ProxPI | Planner 경로 → 근접 비용 | 최적화기 유지, prior가 틀려도 복구 | — | Controller 참고(`ReferenceCost`가 이미 유사) |
| 학습 워밍스타트 | Self-Supervised MPC Init | 상태 → 초기해 | 샘플링 MPC 안전 +100% 보고 | 시뮬레이션만 | Controller 참고 |
| 제어 도함수 한계 보장 | π-MPPI | 샘플 → QP 투영 → 평균 | jerk 한계를 구조적으로 보장 | 샘플마다 QP, 시뮬레이션만 | Controller 참고 |
| MPPI 샘플링 개선 | SMPPI | 제어 변화율 샘플링 | 구조적 매끄러움 | — | `SmoothMPPIController`로 반영 |
| foundation model | ViNT / NoMaD | 이미지 + 목표 → waypoint·diffusion | 성숙, 실배포, 목표 없는 탐색 | 미세조정 비용 | Planner D·탐색 참고 |

---

<!-- tab: 생성형 궤적 -->

**이 탭은 궤적 전체를 생성 모델에서 샘플하는 계열이고, travplan의 Planner D(B.8.3)가 여기에 속한다.**

**읽는 법.** B.8.0은 Diffuser에서 GoalFlow까지의 계보이고, 첫 표(8행)에 한눈에 있다. B.8–B.8.2는 Diffusion Planner와, 기구학·안전·속도를 보강한 후속 연구(B.8.2 표, 11행)다. travplan에 주는 의미는 B.8.3에 모았다.

### B.8.0 생성형 궤적의 계보: Diffuser에서 GoalFlow까지

**"계획을 생성 모델에서 샘플한다"는 발상은 2022년 Diffuser에서 시작해 로봇 정책, 운동 계획, 자율주행으로 퍼졌다.** 공통점은 셋이다.
궤적 전체를 한 번에 생성하고, 여러 모드를 표현하며, 비용이나 목표로 생성을 유도한다. 2025년부터는 적분 스텝을 1–2개로 줄이는
쪽(truncated diffusion, flow matching, 한 스텝 증류)이 주류다. travplan Planner D(B.8.3)는 이 계보의 flow matching 갈래에 있다.

이 표의 논문들은 diffusion 표기와 flow matching 표기를 섞어 쓴다. 두 표기를 옮기는 환율과 규약 지뢰는 **배경 0.6b**에 모아 뒀다.

| 연도 | 이름 | 분야 | 바꾼 것 | 코드(★) |
|---|---|---|---|---|
| 2022 | Diffuser | 오프라인 RL 계획 | 궤적 전체를 확산으로 생성, 보상 기울기 guidance와 inpainting | [jannerm/diffuser](https://github.com/jannerm/diffuser) 1.3k |
| 2023 | Diffusion Policy | 로봇 조작 | 관측 조건 행동 열 확산, receding horizon 실행 | [real-stanford/diffusion_policy](https://github.com/real-stanford/diffusion_policy) 4.6k |
| 2023 | MPD | 운동 계획 | 확산 prior와 비용 likelihood의 사후 분포에서 샘플 | [joaoamcarvalho/mpd-public](https://github.com/joaoamcarvalho/mpd-public) 0.3k |
| 2024 | π0 | VLA | VLM에 flow matching 행동 전문가(B.6b) | [Physical-Intelligence/openpi](https://github.com/Physical-Intelligence/openpi) 14.0k |
| 2024 | DiffusionDrive | E2E 주행 | anchor에서 시작하는 truncated diffusion 2스텝(B.8.2) | [hustvl/DiffusionDrive](https://github.com/hustvl/DiffusionDrive) 1.5k |
| 2025 | Diffusion Planner | 자율주행 | 예측과 계획을 함께 생성, 재학습 없는 guidance(B.8) | [ZhengYinan-AIR/Diffusion-Planner](https://github.com/ZhengYinan-AIR/Diffusion-Planner) 1.1k |
| 2025 | GoalFlow | E2E 주행 | 목표점을 먼저 고르고 flow matching 한 스텝 | [YvanYin/GoalFlow](https://github.com/YvanYin/GoalFlow) 0.4k |
| 2025 | **Flow Planner** | 자율주행(nuPlan) | 궤적을 잘게 토큰화하고 시공간 융합 + CFG. ==nuPlan Val14 **90.43**(refinement 없이)== | [DiffusionAD/Flow-Planner](https://github.com/DiffusionAD/Flow-Planner) 0.3k, **MIT** |
| 2026 | Diffusion ReRoll | 계획·조작·실물 내비 | 지평 일부를 다시 잡음으로 되돌려 앞뒤가 서로 고친다. LIBERO-10에서 Diffusion Policy보다 상대 56.5 % 높다 | 공개 코드 확인 못 함([프로젝트](https://seonsoo-p1.github.io/DiffusionReRoll/)) |
| 2026 | Flow matching + 경로 추종 MPC | 모바일 로봇(시뮬) | 생성 경로를 MPC가 제약 아래 따라가고, 재계획은 MPC 해에서 적분 2스텝으로 시작한다(B.8.2) | — |
| 2026 | Flow matching 1스텝 연구 | 큰 VLA | 같은 체크포인트의 짝 비교, 시뮬 36칸 중 23칸 동등. 작은 모델은 예외(B.8.2) | [데이터](https://huggingface.co/datasets/lucanunz/flowsteps) |

**학습 로컬 Planner 탭과 무엇이 다른가.** 두 탭은 기준이 다르다. 학습 로컬 Planner는 **역할**(로봇 주변만 보고 가까운 경로를 내는 학습 모듈)로
묶었고, 생성형 궤적은 **방법**(생성 모델에서 궤적을 샘플한다)으로 묶었다. 그래서 로컬 내비에 diffusion을 쓴 연구는 학습 로컬 Planner 탭에 있고,
이 탭은 로컬 내비 밖의 조작, 운동 계획, 자율주행까지 계보로 다룬다. 실무에서 갈리는 점은 둘이다.

| | 학습 로컬 Planner(회귀 계열) | 생성형 궤적 |
|---|---|---|
| 답의 수 | 대개 하나. 갈림길에서 두 답의 평균이 장애물로 들어가기 쉽다 | 여러 개를 샘플하고 비용이나 목표로 고른다 |
| 시간 | 대개 시간 없는 waypoint 열(경로). 속도와 타이밍은 Controller가 정한다 | 대개 시간 인덱스 궤적. 속도와 멈춤도 계획에 들어간다 |
| travplan | `LearnedPlanner`: waypoint 8개, 시간 없음 | Planner D: 4초 × 10 Hz, `PlanResult.times` |

**시간은 인덱스로 들어간다.** 생성 모델은 시각을 따로 출력하지 않는다. 출력 텐서의 k번째 원소가 "k·dt초 뒤"를 뜻하도록 학습 데이터에서
약속한다. Diffusion Planner는 8초 × 10 Hz(80스텝) 상태열을, Diffusion Policy는 제어 주기 간격의 행동열을 낸다. 속도는 점 사이 간격으로 표현되고,
같은 자리에 머무는 점들은 정지다. 그래서 경로는 같고 타이밍만 다른 "보행자 앞에서 멈췄다 지나가기"를 계획할 수 있다. Planner D는 한 단계 더
나가 위치 대신 제어 변화율 열을 생성하고 dt로 적분해 `SwerveModel`로 굴린다(B.8.3). 시간축이 명시적이고, 속도·가속 한계를 지키는 궤적이 나온다.

시간이 있느냐는 생성형이냐가 아니라 **출력 표현을 어떻게 정했느냐**의 문제다. 회귀 모델도 시간 인덱스 궤적을 낼 수 있고, 생성 모델도 경로점만
낼 수 있다. 이 분야에서 시간 인덱스 궤적이 표준이 된 것은 nuPlan과 NAVSIM이 시간이 붙은 미래 궤적으로 평가하기 때문이다.

**Diffuser — 계획 자체를 생성한다**([arXiv:2205.09991](https://arxiv.org/abs/2205.09991), ICML 2022, MIT·UC Berkeley,
[코드](https://github.com/jannerm/diffuser)). 모델 기반 RL은
학습한 동역학 모델을 고전 궤적 최적화기에 넘기는데, 최적화기가 학습 모델의 오차를 파고든다. Diffuser는 궤적 최적화를 모델 안으로 접어,
모델에서 샘플하는 것과 계획하는 것이 거의 같아지게 했다. 상태와 행동으로 된 궤적 전체를 확산으로 잡음에서 조금씩 다듬고, 보상의 기울기로
샘플을 유도(guidance)하며, 시작과 목표 상태를 고정하는 inpainting으로 목표 도달 계획을 만든다. 시간 합성곱이라 잡음 제거 한 번은 이웃
시간만 보지만, 이것을 여러 번 반복하면 국소 일관성이 전역 일관성으로 커진다.

![Diffuser Fig. 2](https://arxiv.org/html/2205.09991v2/diffuser_schematic.png)
*그림 — Diffuser (Fig. 2): 상태·행동 쌍으로 된 2차원 배열을 반복해 잡음 제거한다. 한 번의 잡음 제거는 좁은 수용 영역만 보지만 반복하면 계획 전체가 일관된다. 선택적인 guide 함수가 계획을 목적으로 끈다. 출처: [arXiv:2205.09991](https://arxiv.org/abs/2205.09991)*

**Diffusion Policy — 행동 열을 확산으로 낸다**([arXiv:2303.04137](https://arxiv.org/abs/2303.04137), RSS 2023, Columbia·TRI·MIT,
[코드](https://github.com/real-stanford/diffusion_policy)). 로봇의
시각-운동 정책을 관측 조건 잡음 제거 확산으로 표현했다. 최근 관측 $T_o$스텝을 받아 행동 $T_p$스텝을 예측하고, 그중 $T_a$스텝만 실행한 뒤
다시 계획한다(receding horizon). 여러 모드의 행동 분포를 자연스럽게 다루고, 고차원 행동에서도 학습이 안정적이다. 로봇 조작 벤치마크 4개의
여러 과제에서 기존 최고 방법보다 평균 46.9% 좋았다.

![Diffusion Policy Fig. 2](https://arxiv.org/html/2303.04137v5/policy_input_output.png)
*그림 — Diffusion Policy (Fig. 2): 최근 관측 몇 스텝을 받아 행동 열을 낸다. CNN 판은 관측 특징을 FiLM으로 모든 합성곱 층에 넣고, 잡음에서 시작해 예측한 잡음을 여러 번 빼서 행동 열을 얻는다. 출처: [arXiv:2303.04137](https://arxiv.org/abs/2303.04137)*

**Diffusion ReRoll — 이미 다듬은 구간을 다시 잡음으로 되돌린다**([arXiv:2607.19919](https://arxiv.org/abs/2607.19919), CoRL 2026 Spotlight,
국방과학연구소, [프로젝트](https://seonsoo-p1.github.io/DiffusionReRoll/)). Diffuser와 Diffusion Policy는 지평 전체를 같은 잡음 수준에서 한 방향으로만
다듬는다. 그래서 초반 스텝에서 정한 큰 모양이 틀려도 끝까지 간다. 앞에서부터 차례로 다듬는 인과 방식(Diffusion Forcing 계열)은 앞 구간을 먼저
확정하므로, 틀린 앞 구간을 뒤 구간이 고칠 수 없다. ReRoll은 토큰마다 잡음 수준을 따로 두고 비스듬한 "파도"로 다듬는다. 한 구간이 정해 둔
수준(약 0.5 K)까지 내려오면 그 구간만 최대 잡음으로 되돌리고(ReRoll 사건), 나머지 지평을 문맥으로 다시 다듬는다. 이렇게 앞뒤 구간이 서로를 고친다.
잡음 제거기는 전체 attention Transformer다.

==같은 샘플러가 계획, 정책, 영상-행동 예측에 모두 듣는다.== OGBench 미로의 guidance 재계획에서 Diffusion Forcing보다 평균 성공률이 상대 21 % 높았고(AntMaze Giant는 49.1 → 86.4 %),
목표 inpainting에서 Diffuser보다 상대 23 % 높았다(AntMaze Giant는 33.2 → 80.9 %). LIBERO-10 공식 리셋 규약에서는 관측·예측·실행 길이 다섯 조합
평균이 Diffusion Policy 40.1 %, ReRoll 62.7 %였다. 실물에서는 Clearpath Jackal이 RGB 한 장(320×240)으로 장애물 코스를 돈다. 시연은 40분이고,
5 Hz로 waypoint 16개를 내고, 학습한 역동역학 MLP가 앞 8개를 선속도·각속도 명령으로 바꾼다. 처음 보는 물체·바닥·조명을 섞은 평가 코스에서 두 방향 평균 성공률이 Diffusion Policy 0 %,
Diffusion Forcing 22.2 %, ReRoll 72.2 %였다(프로젝트 페이지, 방법당 seed 3). 추론은 로봇 위 RTX 3060이다.

![Diffusion ReRoll Fig. 1](https://arxiv.org/html/2607.19919v2/Fig1_0529_Sequence.png)
*그림 — Diffusion ReRoll (Fig. 1): 위는 잡음 제거 스텝(세로)과 시퀀스 시각(가로)별 잡음 수준이다. 전체 시퀀스 확산은 초반 오류를 그대로 가져가고, 인과 방식은 틀린 앞 구간을 잠근다. ReRoll은 구간 일부를 다시 잡음으로 돌려(흰 상자) 계획을 고칠 여지를 남긴다. 출처: [arXiv:2607.19919](https://arxiv.org/abs/2607.19919)*

**MPD — 확산 prior에 비용을 곱해 사후 분포에서 샘플한다**([arXiv:2308.01557](https://arxiv.org/abs/2308.01557), 2023, TU Darmstadt,
[코드](https://github.com/joaoamcarvalho/mpd-public)).
운동 계획을 추론 문제로 본다. 성공한 과거 계획들로 궤적의 확산 prior를 학습하고, 새 문제의 충돌·매끄러움 비용을 likelihood로 곱한
사후 분포에서 역확산으로 바로 샘플한다. 시작과 끝 상태는 고정한다. 평면 로봇과 7자유도 팔에서, 보지 못한 장애물 환경에서도
확산 prior가 고차원 궤적 분포를 잘 담는다는 것을 보였다.

**GoalFlow — 목표점을 먼저 고르고, flow matching으로 궤적을 만든다**([arXiv:2503.05689](https://arxiv.org/abs/2503.05689), CVPR 2025, [코드](https://github.com/YvanYin/GoalFlow)).
확산으로 만든 다봉 궤적은 퍼짐이 커서 고르기 어렵고, guidance가 장면과 어긋나면 품질이 떨어진다. GoalFlow는 조밀한 목표점 어휘에서
정답 끝점과의 거리 점수와 주행 가능 영역 점수로 목표점 하나를 고른다. 그 목표점과 BEV 특징을 조건으로 flow matching이 궤적 후보들을
내고, 마지막에 점수기가 최적 궤적을 고른다. NAVSIM에서 PDMS 90.3으로 다른 방법을 크게 앞섰고, 잡음 제거 한 스텝으로도 성능이 좋았다.

![GoalFlow Fig. 2](https://arxiv.org/html/2503.05689v6/main_fig.png)
*그림 — GoalFlow (Fig. 2): 인식 모듈이 BEV 특징을 만들고, 목표점 모듈이 어휘에서 최적 목표점을 고르고, 계획 모듈이 가우시안에서 궤적 후보들을 생성한다. 마지막에 점수기가 하나를 고른다. 출처: [arXiv:2503.05689](https://arxiv.org/abs/2503.05689)*

<details markdown="1">
<summary>자세히: 생성형 계획의 guidance와 목표 고정</summary>

**Diffuser의 guided 샘플링.** 역확산 한 스텝의 평균 $\mu$를 목적 $\mathcal J$의 기울기 방향으로 옮기고, 매 스텝 계획의 첫 상태를 현재
상태 $\mathbf s$로 덮어쓴다(inpainting). 계획의 첫 행동만 실행하고 다음 관측에서 다시 계획한다(배경 0.5).

$$ \boldsymbol\tau^{i-1} \sim \mathcal N\big(\mu + \alpha\, \Sigma\, \nabla \mathcal J(\mu),\ \Sigma^i\big), \qquad \boldsymbol\tau^{i-1}_{\mathbf s_0} \leftarrow \mathbf s $$

**MPD의 사후 분포.** 과제 조건 $\mathcal O$(충돌 없음, 매끄러움)의 likelihood를 비용의 지수로 두면, 사후 분포의 score는 확산 prior의
score에 비용 기울기를 더한 것이다.

$$ p(\boldsymbol\tau \mid \mathcal O) \propto p(\mathcal O \mid \boldsymbol\tau)\, p(\boldsymbol\tau), \qquad p(\mathcal O \mid \boldsymbol\tau) \propto \exp\Big(-\sum_i \lambda_i\, c_i(\boldsymbol\tau)\Big) $$

**GoalFlow의 목표점 점수.** 목표점 $g_i$마다 정답 끝점 $g^{\text{gt}}$와의 거리를 softmax로 바꾼 거리 점수와, 그 자리에 자차 상자를
놓았을 때 네 모서리가 모두 주행 가능 영역 안인지(0 또는 1)를 예측한다. 두 점수의 가중 로그 합이 가장 큰 목표점을 쓴다.

$$ \delta^{\text{dis}}_i = \frac{\exp(-\lVert g_i - g^{\text{gt}} \rVert_2)}{\sum_j \exp(-\lVert g_j - g^{\text{gt}} \rVert_2)}, \qquad \hat\delta^{\text{final}}_i = w_1 \log \hat\delta^{\text{dis}}_i + w_2 \log \hat\delta^{\text{dac}}_i $$

**Diffusion ReRoll의 다시 잡음 넣기.** 토큰 $t$의 잡음 수준 $k_t$는 일정표 행렬 $S \in \{0,\dots,K\}^{M\times T}$의 $m$번째 행이 정한다.
$K$는 최대 잡음 수준, $M$은 잡음 제거 행(갱신) 수, $T$는 지평의 토큰 수다.
아래로 내려갈 때는 DDIM($\eta = 0$)으로, 위로 되돌릴 때는 지금 상태 $x^k$에 새 잡음을 섞는다. $\bar\alpha_k$는 누적 잡음 일정이다.
학습은 토큰마다 무작위로 기운 잡음 수준(linear chunk)을 주고 Min-SNR 가중($\gamma = 2.5$)으로 한다.
아래 왼쪽 식은 위로 되돌리는 다시 잡음 넣기($\ell > k$)이고, 오른쪽 식은 학습 때 쓰는 chunk의 잡음 수준이다.
$j$는 chunk 안 토큰 번호, $s_c$는 chunk $c$의 시작 수준, $\alpha_c$는 기울기로 $U(0.5\,s_{\text{dns}}, 2.5\,s_{\text{dns}})$에서 뽑는다. $s_{\text{dns}} = T / n_{\text{dns}}$는 토큰 하나가 $K$에서 0까지 $n_{\text{dns}}$번에 내려가는 파도의 기울기다.

$$ x^{\ell} = \sqrt{\bar\alpha_\ell / \bar\alpha_k}\; x^{k} + \sqrt{1 - \bar\alpha_\ell / \bar\alpha_k}\; \epsilon \quad (\ell > k), \qquad k_j = \mathrm{clip}_{[0,K]}\big(\lfloor s_c + \alpha_c\, j \rfloor\big) $$

계산량은 기준 방법과 비슷하게 맞췄다. LIBERO 관측 2·예측 32·실행 16에서 ReRoll 사건 여섯 번은 순차 갱신 53번이고, Diffusion Policy는 DDIM 50번이다(A5000 지연 약 225 ms 대 204 ms).
여기에 인과 파이프라인을 쓰면 38번, 사건을 세 번으로 줄이면 23번, 창 재사용까지 더하면 11번으로 준다. 실물 내비는 사건이 세 번이고 갱신은 20번으로 Diffusion Policy와 같았다.
저자들도 과제마다 학습 잡음 분포와 배포 일정표를 맞춰야 하고, 언제 고치기가 듣는지에 대한 이론은 없다고 적었다.

**travplan에서 ReRoll은.** 우리가 보기에 ReRoll이 겨냥한 실패는 Planner D에도 생길 수 있다. 4초 궤적의 앞부분이 한쪽 갈림길로 정해지면 뒷부분이 막다른 곳이어도
한 샘플 안에서는 고치지 못한다. 다만 Planner D는 후보 16개를 뽑아 비용으로 고르므로, 이 문제를 "한 샘플 안에서 고치기"보다 "여러 샘플 중 고르기"로 다룬다.
ReRoll을 쓰려면 제어 변화율 열 40스텝에 토큰별 잡음 수준과 Transformer 잡음 제거기가 필요하고, flow matching 10스텝(`FlowPolicy`)보다
갱신이 늘어 계획 시간 목표(10 ms)를 넘기 쉽다. 그래서 바로 가져올 것은 아니고, 후보를 늘려도 갈림길 실패가 남을 때 시험할 후보다.

**travplan에 주는 것.** Planner D는 GoalFlow와 구조가 같다. 목표점은 GuidancePlanner 경로 위 4 m 앞의 subgoal이고(B.10), flow matching이
후보 16개를 내고, 점수기는 TravMap 비용 적분, 치명 셀 벌점, 끝점의 cost-to-go로 하나를 고른다(B.8.3). 차이는 목표점을 고정 규칙으로
정한다는 것이다. 막다른 곳에서는 subgoal 후보 여러 개를 점수로 고르는 GoalFlow식 확장이 가능하다. Diffuser와 MPD의 비용 기울기
guidance는 Planner D의 `guide_scale` 옵션과 같다.

</details>

### B.8 시간·주변 에이전트·기구학을 함께 고려하는 생성형 궤적 Planner

출발점은 TIER IV의 [Autoware Diffusion Planner 영상](https://www.youtube.com/watch?v=Ug9Pv2fOdmg)이다
([PR #10957](https://github.com/autowarefoundation/autoware_universe/pull/10957), 2025-07 머지). 원 논문은 Zheng et al.,
[*Diffusion-Based Planning for Autonomous Driving with Flexible Guidance*](https://arxiv.org/abs/2501.15564)(ICLR 2025,
[코드](https://github.com/ZhengYinan-AIR/Diffusion-Planner))다. 이 Planner가 보여 준 네 가지 성질을 travplan에도 가져오고 싶었다.

이 절은 diffusion 표기로 쓰여 있고 Planner D(B.8.3)는 flow matching 표기를 쓴다. 두 쪽을 옮기는 환율과 규약은 **배경 0.6b**다.

1. **시간이 붙은 궤적** — "어디로"뿐 아니라 "언제 어디에"를 계획한다.
2. **주변 에이전트와 함께** — 앞차나 보행자의 움직임을 계획에 반영한다.
3. **목적지까지 잇지 않는 계획** — 앞의 몇 초만 계획하고 매 주기 다시 계획한다(receding horizon).
4. **기구학적으로 실행 가능한 출력** — 로봇이 실제로 따라갈 수 있는 궤적만 낸다.

![Diffusion Planner Fig. 1](https://arxiv.org/html/2501.15564v2/architecture.png)
*그림 — Diffusion Planner (Fig. 1): 이웃 차량·차선·경로를 인코딩하고, ego와 이웃의 미래 궤적을 한 번에 denoise하는 DiT 구조. 출처: [arXiv:2501.15564](https://arxiv.org/abs/2501.15564)*

<details markdown="1">
<summary>자세히: Diffusion Planner의 방법과 수식</summary>

**문제 설정.** 계획을 "미래 궤적 생성"으로 다시 정의한다. 조건 $C$(현재 상태, 과거 이력, 차선, 경로)가 주어지면 자기 차량과 이웃
$M$대의 미래를 **한 텐서로** 생성한다. 이웃의 미래를 예측하는 것과 자기 계획이 같은 분포에서 나오므로 서로의 상호작용이 반영된다.

$$ x = \big[x_{\text{ego}},\ x_{\text{nbr}_1},\ \dots,\ x_{\text{nbr}_M}\big], \qquad x \sim p_\theta(x \mid C) $$

**구조.** DiT 블록 3개(hidden 192). 노이즈 섞인 미래 궤적에 각 차량의 현재 상태를 이어 붙여 시작점을 고정하고, 차량끼리는 self-attention,
과거 이력·차선은 MLP-Mixer로 인코딩해 cross-attention으로 넣는다. 경로(route) 정보는 확산 시각 임베딩에 더해 adaLN으로 모든 블록을
조절한다. 자기 차량의 속도·가속 정보는 일부러 뺀다(폐루프 성능이 좋아진다고 보고).

**학습과 추론.** 배경 0.5의 확산 모델이고, 추론은 DPM-Solver++ 10스텝으로 8초 × 10 Hz 궤적을 A6000에서 약 20 Hz로 낸다. 학습 데이터에는
현재 상태에 작은 섭동을 주고 5차 다항식으로 정답 2초 지점까지 이어 붙여, 조금 벗어난 상태에서 돌아오는 법을 배우게 한다.

**Guidance(재학습 없이 행동 바꾸기).** 목표 분포를 $p_0(x) \propto q_0(x)\, e^{-\mathcal{E}(x)}$로 두고, 에너지 기울기를 예측한 깨끗한 궤적에서
계산한다(DPS). 충돌 에너지는 이웃과의 부호 거리 $D$로 정의한다($\Psi(x) = e^x - x$, $r$: 기울기가 생기는 최대 거리).

$$ \mathcal{E}_{\text{collision}} = \frac{1}{\omega_c} \cdot \frac{\sum_{M,\tau} \mathbb{1}_{D_M^\tau > 0}\, \Psi\!\big(\omega_c \max(1 - D_M^\tau / r,\ 0)\big)}{\sum_{M,\tau} \mathbb{1}_{D_M^\tau > 0} + \mathrm{eps}} $$

같은 방식으로 목표 속도 유지, 승차감(종방향 jerk 한계 초과분), 주행 가능 영역 이탈 에너지를 더해 조합할 수 있다.

**travplan에 주는 것.** Planner D의 비용 유도(`planner_dg`)가 이 DPS guidance를 flow matching에 옮긴 것이다. 이웃과의 공동 생성은 Planner D의
2단계 후보다.

</details>

#### B.8.1 Diffusion Planner는 네 가지를 어떻게 만드나

| 성질 | Diffusion Planner의 방법 | travplan |
|---|---|---|
| 시간이 붙은 궤적 | **8초 × 10 Hz = 80 스텝**의 (x, y, cos ψ, sin ψ)를 내고 20 Hz로 재계획 | Planner D가 4초 × 10 Hz 궤적(`PlanResult.times`)을 낸다 |
| 주변 에이전트 | 가까운 **이웃 10대의 미래 궤적을 자기 궤적과 한 텐서로 함께 denoise**(예측과 계획을 동시에). "앞차가 양보할 것" 같은 상호작용이 계획에 들어간다 | `DynamicObstacles` 등속 예측을 Controller `RiskCost`가 채점(예측 → 계획 한 방향) |
| 목적지 비연결 | 목표점 대신 **경로(차선 시퀀스)**를 조건으로 넣고 8초 앞까지만 생성. v1.0부터 경로 끝 처리를 학습 | `GlobalGuidance` subgoal을 조건으로 받는다 |
| 기구학 | 네트워크가 보장하지는 않는다. quintic 보간으로 학습 증강을 만들고, 출력을 **LQR 추종기**에 넘기며, 선택적 후처리가 후보를 채점 | Planner D는 `SwerveModel`로 굴려 **만들 때부터 실행 가능** |
| 실행 중 제약 추가 | **classifier guidance** — 재학습 없이 충돌·차선 이탈·목표 속도·승차감 에너지의 기울기를 denoise 도중 주입 | `planner_dg`가 TravMap 비용 기울기로 같은 일을 한다 |

그 밖의 수치: DiT 3블록, hidden 192, DPM-Solver++ 10 스텝, A6000에서 0.05초. nuPlan Test14-hard(비반응)에서 75.99로
PDM-Closed(65.08)보다 높고, 후처리를 붙이면 78.87이다. **Haomo 배달 차량(폭 1.03 m, 자전거도로, 보행자 상호작용 잦음)의 실제
주행 200시간 데이터에서 92.08**을 기록했다. travplan 도메인에 가장 가까운 검증이다. Autoware 쪽 v4.0(2026-03)은 **Real-Time
Chunking**(직전 예측의 앞 N 스텝을 재사용)으로 재계획 사이의 궤적 연속성을 확보했다.

#### B.8.2 후속 연구: 기구학·안전·속도를 어떻게 보강하나

**읽기 전에.** 이 표에는 diffusion과 flow matching이 섞여 있고 "몇 스텝이냐"가 거의 모든 행의 자랑거리다.
표기 사이의 환율과 규약은 **배경 0.6b**, 스텝 수를 줄이는 세 길(적분기·시작점 당기기·증류)과 증류가 치르는
다양성 비용은 **배경 0.7b**에 있다.

| 논문 | 핵심 | 기구학 처리 | 비고 |
|---|---|---|---|
| [**Flow Planner**](https://arxiv.org/abs/2510.11083) (NeurIPS 2025) | 궤적을 **잘게 토큰화**하고 시공간 융합 + classifier-free guidance | 토큰 단위라 긴 지평에서도 모양이 뭉개지지 않는다 | ==nuPlan Val14 **90.43**(후처리 refinement 없이), InterPlan 61.82==. [코드](https://github.com/DiffusionAD/Flow-Planner) ★0.3k **MIT** — 이 표에서 travplan이 라이선스상 가져다 쓸 수 있는 몇 안 되는 것 |
| [PC-Diffuser](https://arxiv.org/abs/2603.10330) (2026-03) | denoise 루프 안에 **capsule CBF 안전 필터** | 각 denoise 단계의 waypoint를 LQR로 추종해 자전거 모델로 굴린다 → 실행 가능 | "waypoint diffusion + 모델 rollout" 인터페이스를 명시적으로 주장, [코드](https://github.com/Eugene29/PC-Diffuser) |
| [FeaXDrive](https://arxiv.org/abs/2604.12656) (2026-04) | 곡률 정규화 학습 + 주행 가능 영역 guidance + **GRPO 후학습** | 학습 단계의 곡률 제약 | NAVSIM, [코드](https://github.com/BaoyunWang/FeaXDrive) |
| [GuideFlow](https://arxiv.org/abs/2511.18729) (CVPR 2026) | flow matching + EBM으로 제약을 생성 과정에 직접 강제 | 제약 guidance | mode collapse 완화, [코드](https://github.com/liulin815/GuideFlow) |
| [Adaptive-step Flow Matching](https://arxiv.org/abs/2602.10285) (2026-02) | 분산 추정으로 적분 스텝 수를 상황별로 선택 | **볼록 QP 후처리** | RTX 3070 20 Hz, [프로젝트](https://flow-matching-self-driving.github.io/) |
| [MISTY](https://arxiv.org/abs/2604.21489) (2026-04) | 반복 denoise 대신 **단일 스텝** | — | **10.1 ms / 99 FPS**, Test14-hard 80.32 |
| [DiffusionDrive](https://arxiv.org/abs/2411.15139) (CVPR 2025) | **anchor에서 시작하는 truncated diffusion**(모드 anchor 20개, 2 스텝) | — | RTX 4090 45 FPS, [코드](https://github.com/hustvl/diffusiondrive) |
| [JPPD](https://arxiv.org/abs/2606.20686) (2026-06) | **보도 배달로봇·보행자 공유 공간**의 예측·계획 공동 diffusion + 미분 가능 안전 포텐셜 guidance | 첫 waypoint만 속도 한계 안으로 제약, 나머지는 spline 지지점 | **Isaac Sim + ROS + 메카넘 실물**, CPU 32 ms / 12.8 Hz, 충돌률 0.9%(ORCA 11.2%). 코드는 게재 후 공개 예정 |
| [GRACE](https://arxiv.org/abs/2607.21661) (2026-07) | reverse 스텝마다 guidance 평균을 **MPPI 한 번으로 추정** → 기울기 없는 비용 guidance | 비용에 실행 가능성을 넣으면 된다 | 7자유도 팔 실험, 미분 불가능한 충돌 검사 비용도 사용 |
| [CoDiG](https://arxiv.org/abs/2505.13131) (2025-05, ETH·MPI) | denoise SDE에 **barrier 함수의 기울기 항**을 더해 제약을 지키는 쪽으로 샘플을 민다 | 제약 항에 넣으면 된다 | 1:28 경주차 실물, 시연 100개(증강 1만)로 학습. 4090에서 warm start 50 step이면 **2.5 Hz**, 전체 1000 step이면 0.25 Hz |
| [최적화 guidance](https://arxiv.org/abs/2606.24208) (2026-06, ETH·EPFL) | 역방향 스텝의 **노이즈 섭동을 최적화 변수로 치환** → 재학습 없이 hard 제약·soft 벌점 | 임베디먼트 제약을 직접 건다 | 파지 +20%p, 시각운동 조작 +23%p. 기울기 안내는 79.3 → 84 ms인데 제약 solver를 쓰면 **46–69배** |

![PC-Diffuser Fig. 1](https://arxiv.org/html/2603.10330v2/PC-Diffuser_overview.png)
*그림 — PC-Diffuser (Fig. 1): denoise 루프 안에서 궤적을 추종·안전 필터링해 실행 가능하고 안전한 궤적으로 만든다. 출처: [arXiv:2603.10330](https://arxiv.org/abs/2603.10330)*

![FeaXDrive Fig. 1](https://arxiv.org/html/2604.12656v2/frame.png)
*그림 — FeaXDrive (Fig. 1): 노이즈 중심이 아닌 궤적 중심 diffusion. 곡률·주행 가능 영역을 궤적 공간에서 직접 다룬다. 출처: [arXiv:2604.12656](https://arxiv.org/abs/2604.12656)*

![GuideFlow Fig. 1](https://arxiv.org/html/2511.18729v3/motivationv3.png)
*그림 — GuideFlow (Fig. 1): 모방 E2E 플래너 / 기존 생성형 / GuideFlow(제약을 생성 과정에 직접 강제) 비교. 출처: [arXiv:2511.18729](https://arxiv.org/abs/2511.18729)*

![Adaptive Time Step Flow Matching Fig. 1](https://arxiv.org/html/2602.10285v2/block_diagram.png)
*그림 — Adaptive Time Step Flow Matching (Fig. 1): 과거 움직임·지도·목표 자세를 인코딩해 flow matching으로 궤적 생성, step 수를 상황별로 조절. 출처: [arXiv:2602.10285](https://arxiv.org/abs/2602.10285)*

![MISTY Fig. 1](https://arxiv.org/html/2604.21489v1/framework.png)
*그림 — MISTY (Fig. 1): 벡터 인코더 + MLP-Mixer 단일 step 디코더. 반복 denoise 없이 한 번에 궤적을 낸다. 출처: [arXiv:2604.21489](https://arxiv.org/abs/2604.21489)*

![DiffusionDrive Fig. 1](https://arxiv.org/html/2411.15139v3/paradigm_comp.png)
*그림 — DiffusionDrive (Fig. 1): E2E 패러다임 비교: 단일 회귀 / 어휘 샘플링 / 일반 diffusion / anchor truncated diffusion(제안). 출처: [arXiv:2411.15139](https://arxiv.org/abs/2411.15139)*

![JPPD Fig. 1](https://arxiv.org/html/2606.20686v1/Figure1.png)
*그림 — JPPD (Fig. 1): 예측 후 계획(위, 장애물 미래 고정) vs 공동 생성(아래, 로봇 계획이 보행자 예측에 반영). 출처: [arXiv:2606.20686](https://arxiv.org/abs/2606.20686)*

![GRACE Fig. 1](https://arxiv.org/html/2607.21661v1/fig1.png)
*그림 — GRACE (Fig. 1): diffusion prior가 갈 방향을 고르고, gradient 없는 MPPI guidance가 안전을 맡는다. 출처: [arXiv:2607.21661](https://arxiv.org/abs/2607.21661)*

![Optimization-Guided Diffusion Fig. 1](https://arxiv.org/html/2606.24208v1/overview.png)
*그림 — 최적화 guidance (Fig. 1): 역방향 확산의 무작위 섭동을 최적화 해로 바꿔, 학습한 prior 가까이 머물면서 물리적으로 실행 가능한 행동으로 옮긴다. 출처: [arXiv:2606.24208](https://arxiv.org/abs/2606.24208)*

<details markdown="1">
<summary>자세히: PC-Diffuser의 방법과 수식</summary>

**문제.** diffusion Planner는 waypoint만 내므로, 차량 동역학 아래에서 안전을 **인증**할 제어 입력이 없다. 사후 필터를 한 번 씌우면
생성 분포에서 크게 벗어난다.

**① capsule CBF.** 차량을 중심점이 아니라 앞뒤를 잇는 선분(캡슐)으로 보고, 두 선분 사이 최소 거리로 barrier를 만든다. 중심점 거리보다
덜 보수적이라 교차로·좁은 차선에서 유리하다.

$$ d_{\text{cap}}(S_1, S_2) = \min_{s, r \in [0,1]} \lVert S_1(s) - S_2(r) \rVert, \qquad h^j(x) = d_{\text{cap}}\big(S_{\text{ego}}(x),\ S_j(x^j)\big) - d_{\text{safe}} $$

**② 실행 가능성.** denoise 스텝마다 예측한 깨끗한 궤적 $\hat\tau_0^{(t)}$을 선형화 LQR로 추종해, 자전거 모델(상태 $(x, y, \theta, \delta, v)$, 입력
$(\dot\delta, a)$)을 만족하는 명목 제어 $u_{\text{nom}}$을 만든다.

**③ 경로 일관 보정.** 조향은 추종값 $\delta_{\text{nom}}$에 고정하고 **가속만** 고친다. 경로 모양은 그대로 두고 속도만 늦춰 피하게 하므로,
학습한 행동에서 덜 벗어난다.

$$ a_k^\star = \arg\min_{a \in \mathcal{U}_a} \lVert a - a_{\text{nom},k} \rVert^2 \quad \text{s.t.}\quad \nabla h^j(x_k)^\top\big(f(x_k) + g(x_k)[a,\ \delta_{\text{nom},k}]^\top\big) \ge -\alpha\big(h^j(x_k)\big)\ \ \forall j $$

보정한 궤적을 다시 확산 과정에 넣어 다음 스텝을 진행하므로, 모델이 보정에 "함께 적응"한다. 배경은 0.4(CBF)와 0.5(확산).

**travplan에 주는 것.** Planner D는 제어 공간에서 생성해 이미 실행 가능하므로 ②는 필요 없다. ①·③은 Controller 뒤에 붙일 안전 필터(§C)를
설계할 때 "경로는 유지하고 속도만 줄인다"는 원칙으로 참고한다.

</details>

<details markdown="1">
<summary>자세히: FeaXDrive의 방법과 수식</summary>

**핵심 전환: 노이즈가 아니라 궤적을 예측한다.** 표준 확산은 $\hat\epsilon = f_\theta(x_t, t, c)$로 노이즈를 맞히지만, FeaXDrive는 깨끗한 궤적을
바로 예측한다. 그러면 실행 가능성을 다루는 모든 장치를 **궤적 공간에서** 걸 수 있다.

$$ \hat x_0^{(t)} = f_\theta(x_t, t, c) $$

**① 적응형 곡률 정규화(학습).** 예측 궤적의 위치 열을 가벼운 1D 합성곱으로 매끄럽게 한 뒤 호 길이 기준으로 곡률을 계산하고, 속도에 따라
달라지는 곡률 상한을 넘는 만큼 벌한다. 날카로운 꺾임과 속도에 맞지 않는 급회전을 줄인다.

**② 주행 가능 영역 guidance(추론).** 역방향 스텝마다 예측 궤적을 도로 기하 사전 $\mathcal{M}$으로 보정한 뒤 다음 스텝을 진행한다.

$$ \tilde x_0^{(t)} = \mathcal{C}\big(\hat x_0^{(t)};\ \mathcal{M}\big), \qquad x_{t-1} = G\big(x_t,\ \tilde x_0^{(t)},\ t\big) $$

**③ 실행 가능성을 아는 GRPO(후학습).** 한 장면에서 후보 $G$개를 뽑고, 과제 점수와 실행 가능성 선호를 더한 보상을 매긴다. 정책은 보상의
**그룹 내 상대값**으로 갱신한다(오른쪽은 GRPO의 표준 정의다).

$$ R(x_0, c) = R_{\text{task}}(x_0, c) + \lambda_{\text{fea}} R_{\text{fea}}(x_0, c), \qquad \hat A_g = \frac{r_g - \operatorname{mean}(r)}{\operatorname{std}(r)} $$

**travplan에 주는 것.** ②는 Planner D 비용 유도의 도로 기하 버전이다. ③은 운동학 시뮬 벤치마크 점수로 Planner D를 미세조정하는 방법(모방
학습 다음 단계)의 참고가 된다.

</details>

<details markdown="1">
<summary>자세히: GuideFlow의 방법과 수식</summary>

**출발점.** rectified flow(배경 0.6)는 직선 경로라 빠르지만 **mode-seeking**이라 가장 흔한 주행 패턴으로 몰리기 쉽다. GuideFlow는 flow
matching에 제약을 **생성 과정 안에서** 거는 세 장치를 더한다.

**① 속도장 보정(CVF).** 제약을 만족하는 참조 궤적 $x_1^c$(anchor 집합이나 점수기로 고른 것)의 방향 $v_t^c = x_1^c - x_0$을 기준으로, 원래 속도장
$v_t$의 방향을 크기는 거의 바꾸지 않고 틀어 준다($\lambda = 0.1$).

$$ v_t^\star = v_t - \frac{2\lambda\, (v_t \cdot v_t^c)}{\lVert v_t^c \rVert^2}\, v_t^c $$

**② 흐름 상태 치환(CF).** 적분 도중 $k_c = 50$ (전체 $K = 100$) 지점에서 상태를 제약 만족 anchor로 바꾸고 나머지를 적분한다. DiffusionDrive가
학습 때 쓰는 truncation을 추론에서만 쓰는 셈이다.

$$ x^{(k_c)} = x_1^c, \qquad x^{(k+1)} = x^{(k)} + v_\theta(x^{(k)}, t_k)\,\Delta t, \quad k = k_c, \dots, K $$

**③ EBM 정제(RFE).** 제약 만족도 $\jmath(\cdot)$(도로 준수, 충돌)로 에너지를 정의하고, 생성 끝점의 에너지가 정답보다 높아지지 않게 학습한다.

$$ E_\theta(x_t) = \big\lVert \jmath(f_{t>1}(x_t)) - \jmath(x_t) \big\rVert^2, \qquad \mathcal{L}_{\text{RFE}} = E_\theta(x^{(1)}) - E_\theta(x_1) $$

그 밖에 anchor(256개, farthest point sampling)·목표점·명령·보상(공격성 점수)을 classifier-free guidance 조건으로 넣어 스타일을 바꾼다.

**travplan에 주는 것.** Planner D와 같은 rectified flow다. ①·②는 재학습 없이 "치명 셀을 피하는 참조 방향"으로 샘플을 끌어오는 방법이라,
Planner D의 비용 유도와 anchor 다양화를 결합할 때 직접 쓸 수 있다.

</details>

<details markdown="1">
<summary>자세히: Adaptive-step Flow Matching의 방법과 수식</summary>

**입력과 출력.** 과거 1초(0.1초 간격 10스텝)의 자기 차량과 가까운 5대(10 m 이내)의 상태, 폴리라인 지도, 그리고 **8초 뒤 원하는 자세**
$s_e^g$를 조건으로, 자기 계획과 주변 예측을 함께 80스텝 생성한다. 인코더는 Motion Transformer의 것을 그대로 쓴다.

**핵심: 불확실한 곳에서만 촘촘히 적분한다.** 속도장 $v_\theta$와 함께 가벼운 네트워크 $\sigma_\phi$가 흐름의 국소 불확실성을 추정한다. 학습 데이터가
많은 상황에서는 $\sigma_\phi$가 작아 큰 스텝으로, 드문 상황에서는 작은 스텝으로 적분한다. 그래서 필요한 계산량(NFE)이 상황마다 달라진다.

$$ \frac{dz_t}{dt} = v_\theta(z_t, t \mid c), \qquad \Delta t \propto \frac{1}{\sigma_\phi(z_t, t \mid c)} $$

**후처리.** 생성한 궤적을 볼록 QP로 다듬어 동역학 제약과 승차감을 맞춘다. RTX 3070에서 20 Hz.

**travplan에 주는 것.** Planner D는 늘 10스텝을 쓴다. 쉬운 장면은 더 적게, 어려운 장면(좁은 통로)은 더 많이 쓰면 `planner_dg`의 지연(65–151 ms)을
평균적으로 줄일 수 있다.

</details>

<details markdown="1">
<summary>자세히: MISTY의 방법과 수식</summary>

**목표.** 반복 적분 없이 **한 번의 forward**로 다양한 궤적을 낸다. "drifting model" 이론을 빌려, 분포를 옮기는 일을 추론이 아니라 **학습 중
네트워크 갱신**으로 끝낸다.

**구조.** VectorNet식 sub-graph 인코더로 지도·주변 차량 토큰을 만들고, 노이즈 토큰 $\epsilon$과 이어 붙여 MLP-Mixer 디코더에 넣는다. 확산 시각
대신 연속 매개변수 $\alpha$를 adaLN 조건으로 쓴다. 출력은 PCA 기저의 계수로, 미리 구한 주성분으로 궤적을 복원한다.

$$ y = \mathrm{Mixer}(x \mid \alpha, F_{\text{context}}), \qquad \mathcal{T} = W_{\text{pca}}\, y + \mu_{\text{pca}} $$

**잠재 공간 drifting 손실.** 궤적을 변위 $\Delta p_t = p_t - p_{t-1}$로 바꿔 VAE 인코더로 32차원 잠재 $z = \mu + \epsilon \odot \sigma$에 넣는다. 그 공간에서
생성한 후보(음성)는 **실행 가능하고 충돌 없는 대안 궤적**(양성)과 16개 운동학 클래스 대표(무조건 목표)에 끌리고, 서로에게서는 밀려나도록 학습한다.
그래서 학습 데이터에 드문 추월 같은 행동도 나온다.

**결과.** nuPlan Test14-hard 80.32(비반응), 82.21(반응). 10.1 ms, 99 FPS.

**travplan에 주는 것.** Orin에서 Planner D를 빠르게 돌릴 때 "여러 스텝 적분"을 없애는 방향이다. 다만 학습에 대안 궤적 집합과 준수 검사기가 필요하다.

</details>

<details markdown="1">
<summary>자세히: DiffusionDrive의 방법과 수식</summary>

**발견.** Transfuser의 회귀 헤드를 확산 정책으로 바꾸고 노이즈 20개를 20스텝 denoise해 보니, 서로 다른 노이즈가 **거의 같은 궤적으로
수렴**했다(mode collapse). 다양성 점수 $\mathcal{D} = 1 - \text{mIoU}$로 정량화했다.

**truncated diffusion.** 학습 궤적을 K-means로 묶은 anchor $\{a_k\}_{k=1}^{20}$에 전체 1000스텝 중 앞 50스텝만큼의 노이즈를 섞는다(배경 0.7).

$$ \tau_k^{i} = \sqrt{\bar\alpha^{i}}\, a_k + \sqrt{1 - \bar\alpha^{i}}\, \epsilon, \qquad i \in [1, T_{\text{trunc}}],\ T_{\text{trunc}} = 50 \ll T = 1000 $$

**학습.** 디코더가 anchor마다 정제 궤적 $\hat\tau_k$와 점수 $\hat s_k$를 낸다. 정답에 가장 가까운 anchor만 양성($y_k = 1$)으로 L1 재구성 손실을
받고, 점수는 이진 교차 엔트로피로 배운다.

$$ \mathcal{L} = \sum_{k=1}^{N_{\text{anchor}}} \Big[ y_k\, \mathcal{L}_{\text{rec}}(\hat\tau_k, \tau_{\text{gt}}) + \lambda\, \mathrm{BCE}(\hat s_k, y_k) \Big] $$

**추론.** anchor 주변 가우시안에서 시작해 **2스텝**만 denoise하고 점수 1위를 고른다(20스텝 대비 PDMS도 1점 오름). 디코더는 BEV·원근 특징과 주변
차량·지도 질의에 deformable attention하는 층을 쌓은 cascade 구조이고, 스텝 간 매개변수를 공유한다. 추론 때 샘플 수는 학습과 달리 바꿀 수 있다.
NAVSIM PDMS 88.1, RTX 4090에서 45 FPS.

**travplan에 주는 것.** Planner D가 curb_ramp에서 급회전 후보를 못 만드는 문제의 가장 직접적인 처방이다. 시연 궤적(제어 변화율 열)을 K-means로
묶어 anchor를 만들고, 거기서 짧게 생성하면 된다.

</details>

<details markdown="1">
<summary>자세히: JPPD의 방법과 수식</summary>

**설정.** 공유 공간(보도, 광장, 횡단보도 앞)의 로봇과 주변 참가자 $N$명. 로봇 미래 $\tau^r \in \mathbb{R}^{K \times 2}$와 참가자 미래 $\tau^{o,i}$를 한 텐서로
묶어 **하나의 분포에서** 뽑는다. 조건은 현재 상태, 목표, 관측 이력, 지도, 마스크다.

$$ Y = \big[\tau^r, \tau^{o,1}, \dots, \tau^{o,N}\big] \in \mathbb{R}^{(N+1) \times K \times 2}, \qquad c_t = (x_t, g, \mathcal{H}_t, \mathcal{M}, m) $$

**생성: conditional flow matching**(배경 0.6). $Y_\rho = (1-\rho) Z + \rho\, Y_0$, 목표 속도 $Y_0 - Z$. 네트워크는 (에이전트, 시각) 토큰에 인과 attention을
거는 CDiT로, 로봇과 참가자 미래가 **양방향으로** 영향을 주고받는다. 첫 로봇 waypoint는 속도 한계 안으로 제약하고, 나머지는 저수준 제어기의 spline
지지점으로 해석한다.

**학습된 안전 포텐셜 guidance(DSPG).** 작은 네트워크 $\phi_\psi$가 (위치, 시각)의 점유 확률 $P_\psi$를 배운다(참가자 발자국을 부풀린 곳이 양성). 생성
샘플의 안전 비용은 학습 점유 확률과 명시적 거리 여유를 softplus로 합친 것이다.

$$ U_{\text{safe}}(Y) = \sum_k \mathrm{softplus}\big(\alpha (P_\psi(x_k, k) - p_{\max})\big) + \sum_{k, i} \mathrm{softplus}\big(\alpha (r_r + r_i + \delta - \lVert x_k - o_k^{(i)} \rVert)\big) $$

$$ \tilde v_{\theta,\psi}(Y, \rho, c_t) = v_\theta(Y, \rho, c_t) - \lambda_{\text{safe}}(\rho)\, \nabla_Y U_{\text{safe}}(Y) $$

$\lambda_{\text{safe}}(\rho)$는 끝으로 갈수록 커진다. 초반에는 다양성을 지키고 후반에 안전을 맞춘다.

**학습 손실과 선택.** 흐름 손실에 점유 분류, 안전 비용, 목표로 단조 접근하게 하는 CLF 항을 더한다. 추론은 $M$개 공동 미래를 뽑아 목표 거리, 길이,
곡률, 안전 비용, **참가자 예측의 흩어짐(불확실성)**을 가중합해 고르고, 첫 구간만 실행한 뒤 다시 계획한다.

$$ \mathcal{L}_{\text{CLF}} = \sum_k \max\big(0,\ V_{k+1} - V_k + \eta_V V_k\big),\ \ V_k = \lVert x_{t+k} - g \rVert^2, \qquad J(\tau^r) = w_g d_g + w_l L + w_s S + w_r R + w_u U $$

**travplan에 주는 것.** 도메인과 구조가 Planner D와 가장 가깝다. "끝으로 갈수록 커지는 guidance 가중치"는 `planner_dg`의 고정 $s = 1.0$을 바꿀
후보이고, "예측 흩어짐으로 보수성 조절"은 선택기 개선 후보다.

</details>

<details markdown="1">
<summary>자세히: GRACE의 방법과 수식</summary>

**관찰: 확산과 MPPI는 같은 "score 올라가기"다.** 확산의 역방향 평균은 score 방향으로 한 걸음 가는 것과 같고, MPPI의 최적 분포도 비용의 볼츠만
분포와 가우시안의 곱이다(배경 0.2, 0.5).

$$ \mu_\theta(U^{(i)}, i) \approx U^{(i)} + \beta^{(i)}\, s_\theta(U^{(i)}, i), \qquad q^\star(V) \propto e^{-J(V)/\lambda}\, \mathcal{N}(V;\ \tilde U, \Sigma) $$

**비용 조건 사후분포.** 배포 때의 목적을 "사건 $\mathcal{C}$"로 두고 우도를 $p(\mathcal{C} \mid U) \propto e^{-J(U)/\lambda}$로 잡으면, 역방향 한 스텝의 목표 분포가
MPPI 최적 분포와 **같은 곱 형태**가 된다.

$$ \pi_i(U^{(i-1)} \mid U^{(i)}, \mathcal{C}) = \frac{e^{-J(U^{(i-1)})/\lambda}\ \mathcal{N}\big(U^{(i-1)};\ \mu^{(i)}, \Sigma^{(i)}\big)}{Z_i} $$

**MPPI 한 번으로 평균 추정.** 이 사후분포를 공분산 $\Sigma^{(i)}$가 고정된 가우시안으로 KL 투영하면 평균만 맞추면 되고, 그 평균은 확산 평균
$\mu^{(i)}$ 주변에서 굴린 샘플의 비용 가중 평균(MPPI 한 번)으로 추정된다. 비용 $J$를 **미분할 필요가 없으므로** 충돌 여부 같은 이진 비용도 쓸 수 있다.

$$ U_g^{\star(i-1)} = \mathbb{E}_{\rho_i}\big[U^{(i-1)}\big] \approx \sum_k w_k\, U_k^{(i-1)}, \qquad w_k \propto e^{-J(U_k^{(i-1)})/\lambda} $$

**travplan에 주는 것.** `planner_dg`는 TravMap 비용의 **기울기**를 쓰는데, 치명 셀처럼 불연속한 비용에서는 기울기가 거의 없다(그래서 부드러운
대리 비용을 따로 둔다). GRACE 방식이면 travplan MPPI의 비용 항을 그대로 써서 Planner D 샘플을 유도할 수 있다. 단, 스텝마다 rollout이 필요해 지연이 커진다.

</details>

<details markdown="1">
<summary>자세히: 제약을 확산 안에서 거는 두 방식 — 기울기로 밀기와 노이즈 치환</summary>

**① CoDiG — barrier를 조건 분포로 본다.** 제약을 만족하는 궤적의 분포를 원래 분포에 지수 barrier를 곱한 것으로 정의한다. $V$는 제약
위반량이고, $\mathcal{C}$는 그 장면의 제약(장애물 배치)이다.

$$ p_t(x_t \mid \mathcal{C}) = \frac{1}{Z_t}\, p_t(x_t)\, e^{-\gamma_t V(x_t;\, \mathcal{C})} $$

로그를 미분하면 score에 항 하나가 더해질 뿐이라, 역방향 SDE 한 줄만 고치면 된다. 학습은 건드리지 않는다.

$$ dx_t = \beta(t)\Big[-x_t - (1+\eta)\big(\nabla_x \log p_t(x_t) - \gamma_t \nabla_x V(x_t;\, \mathcal{C})\big)\Big] dt + \eta\sqrt{2\beta(t)}\, d\tilde{w}_t $$

경주 실험의 $V$는 주행 가능 영역을 벗어난 만큼의 지시 함수 항과, 명목 시간 최적 해 근처에 머물게 하는 부드러운 항을 합친 것이다.
가중치 $\gamma_t$는 sigmoid로 스케줄해 **노이즈가 작아지는 후반에 커진다**. JPPD의 $\lambda_{\text{safe}}(\rho)$와 같은 처방이다.

**② 최적화 guidance — 난수를 변수로 바꾼다.** DDIM 한 스텝의 섭동 $\sigma_k \delta_k$에서 $\delta_k$를 난수가 아니라 최적화 변수로 둔다.
$\lVert \delta_k \rVert^2$ 항이 "학습한 prior에서 멀어지지 말라"는 뜻이고, 실행 가능성은 종단 집합 $\mathcal{X}_{\text{target}}$의 hard 제약과
스텝별 벌점 $\beta_k J(x_k)$로 건다. 역시 재학습이 없다.

$$ \min_{x_K,\ \{\delta_k\}} \ \tfrac{1}{2}\sum_k \lVert \delta_k \rVert^2 + \sum_k \beta_k J(x_k) \quad \text{s.t.}\quad x_{k-1} = \mu_\theta(x_k, k) + \sigma_k \delta_k,\ \ x_0 \in \mathcal{X}_{\text{target}},\ \ x_K \in \mathcal{X}_{\text{init}} $$

**비용 차이가 결론을 가른다.** 기울기로 미는 쪽은 DDIM 79.3 ms 대비 84 ms로 사실상 공짜다. 제약을 진짜로 푸는 쪽은 Theseus 3.63 s,
IPOPT 5.47 s로 **46–69배**가 된다. CoDiG도 warm start 없이는 4090에서 0.25 Hz다. ==travplan Planner D는 3.4 ms에 계획한다.== 이
계열에서 가져올 수 있는 것은 기울기 안내뿐이고, 최적화 치환은 지금 예산 밖이다.

**travplan에 주는 것.** Planner D는 제어 공간에서 생성하므로 **기구학은 이미 지킨다**(아래 (c)). 지키지 못하는 것은 **지도 제약**이다.
치명 셀(cost ≥ 0.95), 가림이 만든 그림자 벽(TP-0047·TP-0067), 보행자가 그것이다. `planner_dg`는 TravMap 비용의 기울기를 쓰지만 그것은
부드러운 대리 비용이지 제약이 아니다. CoDiG식이면 $V$에 치명 셀 침범량을 넣고 $\gamma_t$를 sigmoid로 올리는 것으로 끝나고, 추가 비용은
스텝마다 지도 조회 한 번이다. 다만 치명 셀은 계단처럼 불연속이라 기울기가 거의 없다. 부풀린 거리장을 $V$로 쓰거나, GRACE처럼 기울기
없이 샘플 가중 평균으로 가거나 둘 중 하나를 골라야 한다.

</details>

**기구학을 보장하는 방법은 세 갈래다.**
- **(a) 학습 때 정규화한다**(FeaXDrive). 보장은 없다.
- **(b) 생성 뒤 추종기나 최적화로 고친다**(Diffusion Planner의 LQR, QP 후처리, PC-Diffuser). 생성한 궤적과 실제로 실행되는 궤적이
  어긋날 수 있다.
- **(c) 제어 공간에서 생성하고 모델로 굴린다.** 만들 때부터 실행 가능하다. 대신 오차가 누적돼 학습이 불안정할 수 있다는 지적이
  있다(PC-Diffuser). **travplan Planner D는 (c)를 택했다.**

**기구학과 제약은 다른 문제다.** (a)–(c)는 모두 "동역학적으로 실행 가능한가"에 대한 답이다. 지도·장애물 제약은 별개이고, 이쪽은 생성
과정 안에 barrier를 넣는 방식(CoDiG, GuideFlow, JPPD의 DSPG)과 스텝마다 해를 고쳐 넣는 방식(PC-Diffuser, 최적화 guidance)으로 갈린다.
==travplan Planner D는 (c)로 기구학을 해결했지만, 지도 제약은 아직 비용으로만 다룬다.== Controller·안전 문서 E.5·E.6은 같은 질문을
제어기 쪽에서 본 것이다.

#### Flow matching + 경로 추종 MPC: 생성 경로를 MPC가 고쳐 따라가고, 그 해에서 다시 생성한다

**이 연구는 flow matching 계획기가 낸 경로를 경로 추종 MPC(MPPFC, model predictive path-following control)가 제약을 지키며 따라가게 하고, 다시 계획할 때는 잡음이 아니라 MPC 해에서 생성을 시작한다**
([arXiv:2610.29377](https://arxiv.org/abs/2610.29377), 2026-10, TU Darmstadt, Holzmann 등). 학회와 코드 공개는 확인하지 못했다.
==MPC 해에 잡음을 얹어 시작하면 적분 2스텝으로 쓸 만한 경로가 나온다.==

**동작 방식.** 사람 시연 약 1800개로 shortcut model(한 번에 멀리 가는 flow matching 변형)을 학습한다. 경로를 여러 개 뽑아 아는 장애물과 부딪히지 않는 것을 고른다. MPPFC 여러 개를 지평만 다르게 병렬로 풀고, 풀리는 것 가운데 지평이 가장 짧은 해를 실행한다.
새 장애물은 MPC의 hard 제약으로 바로 넣는다. 로봇이 피한 장애물 둘레를 벗어나면 재계획하는데(P3), 이때 MPC 해에 잡음을 얹은 중간 상태($\bar\lambda = 0.75$)에서 생성을 시작한다.

**결과.** MuJoCo에서 유니사이클 모델 로봇으로 모르는 정적 장애물 배치 네 개(C1–C4)를 조건마다 10번 돌렸다. 실물은 없다. 표본 기반 MPC는 입력이 거칠어 CasADi 기울기 기반으로 바꿨다고 적었다.
최대 지평 3.8 s(병렬 15개)에서는 모든 조합이 100 %이고 P2의 C4만 90 %다. 1.8 s(병렬 5개)에서는 풀리지 않는 경우가 생긴다. 사건 기반 재계획 P3는 2.2 s와 3.8 s에서 모두 100 %이고 계획기 호출도 더 적다. 계산 시간은 본문에서 확인하지 못했다.

**travplan에 주는 의미.** 구조가 `planner_d+mpc`와 같아 비교 항목으로 바로 쓸 수 있다. 가져올 것은 재계획의 시작점이다. Planner D는 지금 매번 잡음에서 Euler 10스텝을 돈다. 계획 시간은 4.1 ms로 병목이 아니므로 목적은 속도가 아니라 경로의 연속성이다.
Controller가 지금 따라가는 궤적에서 시작하면 재계획마다 경로가 뒤집히는 일을 줄일 수 있다. 지금 `PlanRequest`에는 이전 궤적이 없으므로, 시험하려면 공유 타입에 필드를 하나 더해야 한다. 근거는 동적 장애물과 지형이 없는 시뮬레이션이라, 판정은 2층 짝 비교로만 할 수 있다.

![Flow matching + MPC Fig. 1](https://arxiv.org/html/2610.29377v1/scheme_1.png)
*그림 — Flow matching + 경로 추종 MPC (Fig. 1): 생성 모델이 경로를 여럿 내면 충돌 없는 하나를 골라 지평이 다른 MPC 여러 개에 준다. 풀리는 것 가운데 지평이 가장 짧은 해를 실행한다. 출처: [arXiv:2610.29377](https://arxiv.org/abs/2610.29377)*

#### Flow matching 1스텝 연구: 큰 VLA는 Euler 1스텝으로 줄여도 성공률이 거의 같다

**이 연구는 flow matching VLA(vision-language-action) 여섯을 같은 체크포인트로 Euler 1스텝과 원래 스텝 수에서 짝지어 비교했고, 시뮬레이션 36칸 가운데 23칸이 통계적으로 같았다**
([arXiv:2610.30735](https://arxiv.org/abs/2610.30735), CoRL 2026 채택, Araya Inc., Sujit·Nunziante 등, [프로젝트](https://onestepflow.github.io), [데이터](https://huggingface.co/datasets/lucanunz/flowsteps)). 평가 코드 공개는 확인하지 못했다.

**동작 방식.** 재학습 없이 추론 스텝만 바꾼다. 대상은 4.5억에서 47억 파라미터까지의 여섯 모델이다(SmolVLA, FLOWER, X-VLA, π0.5, LAP, XR-0). 시뮬레이션 벤치마크 넷과 Franka 실물 과제 넷(과제당 100회)을 돌렸다. 판정은 동등성 검정(TOST)과 실물의 McNemar로 한다.

**결과.** 시뮬레이션 36칸은 동등 23, 여러 스텝이 나음 4, 1스텝이 나음 2, 판정 불가 7이다. 실물 합산 차이는 많아야 3.7점이지만, 실물 예산으로는 미리 정한 동등성을 확인하지 못했다고 저자가 밝혔다. 지연은 1.6–4.8배 줄었다.
예외가 중요하다. 작은 두 모델(FLOWER, SmolVLA)은 긴 과제에서 차이가 남는다. FLOWER의 차이는 저자가 조기 종료한 체크포인트 탓으로 본다("checkpoint selection, not scale"). 학습 초기에는 두 방식의 차이가 더 크다(FLOWER는 여러 스텝이 낫고, X-VLA는 오히려 나쁘다). 차이는 미세 조정이 길어질수록 줄어든다. 1스텝은 궤적의 엔트로피도 줄여 더 적은 전략으로 모인다.

**travplan에 주는 의미.** 이 결론을 Planner D로 옮기면 안 된다. Planner D는 Playground로 옮길 만큼 작은 망이고, 논문의 예외인 작은 모델 쪽이다. TP-0157에서도 조인트 플래너의 Euler 4스텝 크기는 64스텝의 80–81 %로 재었다. 배경 문서의 "Euler 1스텝은 회귀와 같아 모드를 섞는다"도 이 논문의 엔트로피 감소와 맞는다.
가져올 것은 절차다. 같은 체크포인트에서 `sample_steps`만 바꿔 `scripts/paired_success.py`로 짝 비교하면 학습 없이 답이 나온다. 계획 시간이 병목은 아니므로 급하지 않다.

#### B.8.3 travplan의 Planner D: 학습 기반 시간 인덱스 궤적 생성기

==**Planner D는 Diffusion Planner처럼 완결된 시간 인덱스 궤적을 내는 학습 Planner다.**== MPPI에 후보를 넣는 구조가 아니다. Controller는
그 궤적을 시각별로 따라가면서(`ReferenceCost`의 시간 모드) 지형과 보행자에 대한 로컬 안전만 맡는다.
스텝 수를 `FlowPolicy` 10, `JointFlowPolicy` 4로 둔 근거와 더 줄일 때 잃는 것은 **배경 0.7b**에 있다.

```
TravMap 크롭 + route subgoal + 현재 속도      (선택: DynamicObstacles 이력, TP-0018)
        ▼
 Planner D (planners/learned/, 학습)
   flow matching 정책이 제어 변화율 열 a[40,3]을 K=16개 생성
        (선택, 2단계: 이웃 보행자 미래 [M,T,2]를 함께 생성)
   적분 u = cumsum(a·dt) → SwerveModel.rollout → 실행 가능한 궤적 16개      ← (c) 방식
   TravMap 비용 + 남은 cost-to-go로 하나를 고른다 (planner_dg: 생성 중 비용 기울기로 유도)
        ▼  PlanResult(path [41,3], times [41])   ← 4초 시간 인덱스 궤적, 목표까지 잇지 않음
 MPPIController (control/, 유지보수만): 시각별 추종 + Traversability·Risk·Attitude로 로컬 안전
        ▼  body twist
```

**이 설계를 고른 이유.**
- **기구학** — 비동축 스워브의 속도·가속 한계는 이미 `SwerveModel`에 있다. 제어 공간에서 생성해 굴리면 LQR이나 QP 후처리 없이 실행
  가능한 궤적이 나온다. (c)의 누적 오차는 Controller의 폐루프 추종이 흡수한다.
- **시간과 에이전트** — 출력에 `times`가 있어 "보행자 앞에서 멈췄다 지나가기" 같은 행동을 계획할 수 있다. Controller의 `RiskCost`가
  같은 시간축으로 `DynamicObstacles`를 채점하므로, 계획이 틀려도 로컬에서 막는다.
- **목적지 비연결** — 조건은 route subgoal뿐이고 4초만 생성한다. 궤적이 목표에서 끝나지 않으면 Controller는 끝점에서 감속하지 않는다
  (`GoalApproachCost`).
- **여러 답** — 갈림길(보행자 왼쪽/오른쪽)은 Planner가 16개 후보 가운데 하나를 고르며 정한다. Controller의 가우시안 노이즈에 맡기지 않는다.
- **학습 데이터** — 사람 데이터 없이 운동학 시뮬에서 만든다. 평가 seed(0–2)를 뺀 256개 지형에서 Dijkstra 경로 주변 상태를 뽑고, 그 상태에서
  `GuidancePlanner + MPPIController`가 최적화한 4초 제어열을 시연으로 쓴다(32,768개, 수집 3분).
  ==다만 교사가 상태마다 답 **하나**를 준다 — 단일 모드 교사다.== 생성 Planner의 존재 이유가 여러 모드이므로
  여기에 구조적 공백이 있다. 한 상태에서 서로 다른 위상의 답을 한 번에 내는 오프라인 오라클(MPOT, B.10.1)이
  그 자리의 후보다(미착수).
- **평가** — `run_benchmark.py --stacks planner_d+mppi planner_d+tracker`로 같은 Controller 위에서 Planner만 바꿔 비교한다. `+tracker`는
  Controller의 보정 없이 Planner 자체 품질을 본다.

**결과(4 시나리오 × 3 seed, `results/tp0025_v2/bench.log`).**

| 스택 | 성공 | 성공 시 도달시간 | jerk | 계획 시간 |
|---|---|---|---|---|
| guidance+mppi (비학습 기준선) | 12/12 | 16.0 s | 4.4 | — |
| learned+mppi (기존 학습 Planner) | 8/12 | 22.8 s | 3.3 | 0.5 ms |
| **planner_d+mppi** | **12/12** | **15.9 s** | 3.9 | 3.4 ms |
| planner_d+tracker | 6/12 | 16.9 s | 4.5 | 3.4 ms |
| (이전) planner_d+mppi / planner_dg+mppi | 8/12 / 9/12 | 17.7 s / — | 2.0 / — | 3 / 65–151 ms |

==1차 결과의 실패(8/12)는 Planner 품질이 아니라 Controller의 시간 참조 추종 방식 때문이었다.== 실패는 curb_ramp와 bumps_potholes의
시간 초과였고, 원인을 좁혀 가며 확인했다.

1. **DAgger**(`scripts/dagger_planner_d.py`): Planner D가 실제로 간 상태에 시연 라벨을 붙여 4라운드 재학습했다. 학습 지도에서 curb_ramp
   성공은 9/24 → 22/24로 올랐지만 bumps_potholes는 0/24 그대로였다.
2. **멈춘 지점 분석**: 믿음 지도(belief map)에서 요철 띠는 비용 0.7–0.9이고 0.6 아래의 틈이 없다. 어디로든 0.7 이상을 지나야 한다.
   Planner는 그 띠를 건너는 궤적(4초에 4.5 m)을 계속 냈다. 그러나 MPPI의 시간 참조 비용은 스텝별 추종 오차뿐이라, "멈춤"(참조 비용 약 5)과
   "건넘"(지형 비용 약 4)이 비슷해져 제자리에 머물렀다. 경로 참조에는 "남은 거리 × 4" 진행 항이 있어 Guidance는 건넜다.
3. **수정**: `ReferenceCost` 시간 모드에 지평 끝 오차 × `w_progress`를 더해 경로 모드와 대칭으로 만들었다. 이것만으로 planner_d+mppi가
   12/12가 됐다(DAgger 체크포인트도 12/12). 경로 참조 스택 결과는 바뀌지 않았다.
4. **직전 계획 유지**(`keep_previous`): 직전에 고른 궤적을 한 스텝 밀어 후보에 넣는다. MPPI의 warm start와 같은 발상이다. 진행 항 없이도
   curb_ramp를 3/3으로 만들어, 매 스텝 재선택으로 참조가 흔들리는 문제를 줄인다.

jerk가 2.0에서 3.9로 오른 것은 이제 요철 띠를 실제로 건너기 때문이다(기준선 4.4). 비용 유도 샘플링은 더 이상 필요 없어 계획 시간은 3.4 ms로
유지된다. 기준선과 같은 12/12라 벤치마크가 포화됐으므로, 다음은 seed 확대와 동적 장애물·미관측 영역 평가다(TP-0027).

**쓰지 않는 것.** 자동차용 벡터 지도(Lanelet2) 인코더는 쓰지 않는다. 보도에는 HD map이 없으므로 TravMap 래스터가 그 자리를 대신한다.
이웃 보행자와의 공동 생성은 2단계로 미룬다. 먼저 등속 예측과 `RiskCost`로 충분한지 확인한 뒤 판단한다.

---

<!-- tab: Foundation·VLA·언어 -->

**이 탭은 Planner 위에서 목표와 중간 행동을 정하는 층이다.** 시각 내비 기반 모델과 VLA는 Planner를 대체하지 않고 그 위에 얹는다(B.6b).

**읽는 법.** B.6은 시각 내비 기반 모델(ViNT·NoMaD·GNM), B.6b는 VLA와 도시 보행 내비, B.6c는 시연 투어와 위상 그래프다. B.6d는 보도 원격조종 로그로 배우는 MIMIC과, 그 뒤에 더한 카드 셋(S2E, Slow Brain Fast Planner, LogoNav)이다.
VLA 여덟 편은 B.6b 첫 표에 있다. 문제 설정이 travplan과 가장 가까운 것은 B.6d의 MIMIC이다.

### B.6 foundation model과 의미 기반 내비게이션

**ViNT / NoMaD / GNM**([ViNT arXiv:2306.14846](https://arxiv.org/abs/2306.14846), [NoMaD arXiv:2310.07896](https://arxiv.org/abs/2310.07896),
[GNM arXiv:2210.03370](https://arxiv.org/abs/2210.03370), [코드](https://github.com/robodhruv/visualnav-transformer), 1,300★ 이상) — 이 분야에서
가장 성숙하고 여러 로봇에 실제로 배포됐다. 공유 transformer 인코더가 이미지 이력과 목표(목표 이미지, 또는 없음)를 받아 waypoint 열(ViNT)이나
diffusion 정책(NoMaD)을 낸다. **NoMaD는 목표를 가리는(goal masking) 학습으로 목표가 없을 때 스스로 탐색한다.** travplan의 알려진 한계인
"센서 범위 밖 미관측 영역 탐색"에 쓸 수 있는 발상이다.

![NoMaD Fig. 4](https://arxiv.org/html/2310.07896v1/qualitative_rollout.png)
*그림 — NoMaD (Fig. 4): 실내·실외 탐색 주행. 한 시점에서 여러 방향의 미래 행동 샘플을 그린다(목표 마스킹 diffusion). 출처: [arXiv:2310.07896](https://arxiv.org/abs/2310.07896)*

<details markdown="1">
<summary>자세히: ViNT와 NoMaD의 방법과 수식</summary>

**ViNT 백본.** 현재와 과거 RGB $o_{t-P:t}$ 각각을 EfficientNet-B0 $\psi(o_i)$로, 현재 영상과 목표 영상을 함께 목표 융합 인코더 $\phi(o_t, o_g)$로 토큰화하고,
transformer $f$가 문맥 $c_t$를 만든다. 장거리 탐색은 위상 기억 $\mathcal{M}$(ViKiNG 방식)과 상위 플래너가 맡는다.

**NoMaD의 목표 마스킹.** 이진 마스크 $m$으로 목표 토큰을 attention에서 가릴 수 있게 한다. 학습 때 $m \sim \mathrm{Bernoulli}(p_m = 0.5)$로 반은 목표 도달,
반은 목표 없는 탐색으로 배운다. 테스트 때는 원하는 행동에 맞춰 $m$을 정한다.

$$ c_t = f\big(\psi(o_i),\ \phi(o_t, o_g),\ m\big) $$

**확산 정책.** 이 문맥을 조건으로 미래 행동 $a_{t:t+H}$를 확산 모델(배경 0.5)로 생성한다. 목표가 없으면 충돌 없는 여러 방향의 행동이 샘플로 나와, 탐색에
필요한 다양성이 자연히 생긴다.

**travplan에 주는 것.** Planner D의 조건에서 route subgoal을 가끔 빼고 학습하면 "목표 없이도 안전하게 앞을 탐색하는" 모드를 한 모델에 넣을 수 있다.
센서 범위 밖 탐색 한계에 대한 가벼운 대응이다.

</details>

**NaviTrace**([데이터셋](https://huggingface.co/datasets/leggedrobotics/navitrace), [평가 코드](https://github.com/leggedrobotics/navitrace_evaluation)) — 1인칭 이미지, 언어 지시, 로봇 형태를 받아 2D 경로를 내는
벤치마크로, 보도 지형과 사회 규범 상황을 포함한다. 학습 Planner를 평가하거나 다시 학습할 때 바로 쓸 수 있다.
같은 RSL의 WayTrace(B.14.3)는 이 데이터를 궤적 예측기 학습에 넣고, 사람이 그린 시험 세트에서 NaviTrace 점수 83.2를 냈다(CityWalker 57.0, WayTrace가 예측한 목표점을 받은 값).

**Robostral Navigate**([논문](https://huggingface.co/papers/2607.20785)) — 8B VLM(0.5 Hz)과 121M diffusion(10 Hz)을 묶었다. 임베디드 지연을
보고하지 않았고 홍보성이 짙어 보수적으로 본다.

**CLUE**([arXiv:2605.19206](https://arxiv.org/abs/2605.19206), KAIST Urban Robotics Lab) — 처음 보는 물체를 찾아가는 zero-shot object-goal
내비게이션이다. 오프라인 LLM의 상식으로 "목표 물체가 특정 방 종류와 얼마나 강하게 묶여 있는가"를 추정한다. 침대처럼 방과 강하게 묶인 물체는
방 단서를, 약하게 묶인 물체는 주변 물체 단서를 더 믿도록 가중한 **통합 시맨틱 가치 지도**로 탐색한다(Jackal UGV 실험). 배달로봇의 "건물 입구나
특정 가게 찾기" 같은 의미 기반 목표에 해당하며, travplan의 기하 기반 Planner보다 한 층 위의 문제다.

![CLUE Fig. 2](https://arxiv.org/html/2605.19206v1/overview_map_final.png)
*그림 — CLUE (Fig. 2): 목표 물체의 성격에 맞춰 방 단서와 물체 단서를 가중해 통합 시맨틱 가치 지도를 만들고 탐색한다. 출처: [arXiv:2605.19206](https://arxiv.org/abs/2605.19206)*

<details markdown="1">
<summary>자세히: CLUE의 방법과 수식</summary>

**지도.** 점군을 바닥에 투영한 기하 지도 $\mathcal{M}_{\text{geo}}$(탐색됨·미탐색·점유, 경계의 frontier)와, 칸마다 "목표가 여기 있을 가능성"을 담은 시맨틱 가치
지도 $\mathcal{M}_{\text{sem}}$를 함께 쓴다(VLFM과 같은 틀).

**점수.** 목표 점수 $v_{\text{target}}$은 BLIP-2로 현재 시야와 목표 이름의 코사인 유사도다. 여기에 방 단서 점수와 물체 단서 점수를 더하는데, 가중치를
**목표가 방 종류와 얼마나 묶여 있는가**(오프라인 LLM이 미리 추정)로 정한다. 침대처럼 방과 강하게 묶인 물체는 방 단서를, 그렇지 않은 물체는 주변 물체
단서를 더 믿는다. LLM은 실행 전에 한 번만 질의하므로 실행 중 지연이 없다.

**탐색.** 가치가 높은 frontier로 가고, 목표 후보는 여러 시점에서 다시 확인한다.

**travplan에 주는 것.** travplan Planner 위에 올라가는 "어디로 갈지"를 정하는 층의 참고다. 기하 계획과는 층위가 다르다.

</details>

#### LiteNWM: NoMaD의 후보를 잠재 world model로 굴려 보고 고른다

**LiteNWM**([arXiv:2610.12368](https://arxiv.org/abs/2610.12368), 2026-10, Nanjing University·Imperial College London·Sony AI·BUPT)은 얼린 NoMaD가 낸 후보 궤적 16개의 결과를 잠재 공간에서 예측해 하나를 고른다.
영상 목표 내비 실물 30회(장면 셋 × 10회)에서 성공률이 NoMaD 43.3 %에서 83.3 %로 올랐다. 코드 공개는 확인하지 못했다.

**동작 방식.** 얼린 DINOv3 인코더와 작은 어댑터가 최근 4프레임과 목표 영상을 상태마다 한 번만 인코딩한다. 행동 조건 예측기가 후보마다 4스텝 뒤까지의 잠재를 한꺼번에 예측하고,
채점기가 후보별 결과 변화(ATE, FDE 등)를 예측한다. 예측기와 채점기는 셋씩의 앙상블이다. CEM으로 한 번 다듬은 뒤, 학습한 수락 게이트를 넘는 도전자가 없으면 직전 궤적을 그대로 쓴다.
후보마다 픽셀 영상을 생성해 채점하던 NWM보다 상태당 계산이 RTX 5090에서 16.86배(NWM-S 대비) 빠르다.
실물 장면별 성공률은 열린 실내 70 → 90 %, 어수선한 실내 40 → 90 %, 실외 마당 20 → 70 %다(표 V). 대신 Go2 EDU의 Jetson Orin에서 계획 한 번이 평균 2.228 s(P95 3.883 s)로, NoMaD(0.651 s)의 세 배를 넘는다(표 XI).

**travplan에 주는 의미.** B.17의 "후보를 여럿 내고 따로 고른다"에서 고르는 쪽을 학습한 world model로 채운 판이다.
travplan은 TravMap 위의 cost와 치명 검사로 후보를 채점하므로 미래를 상상할 모델이 필요 없다. 그래서 world model 자체는 가져오지 않는다.
가져올 것은 수락 게이트다. Planner D도 직전 계획을 한 칸 밀어 후보에 넣지만(`keep_previous`), 점수가 조금만 낮아도 새 후보로 바꾼다(`argmin`).
"도전자는 직전 계획보다 문턱 이상 나아야 바꾼다"는 규칙은 계획이 주기마다 다른 모드로 흔들리는 것을 줄인다. 이 흔들림이 travplan에서 실제로 문제인지는 재지 않았다.
계획 한 번에 2.2 s가 걸리는 모델은 Controller 주기(0.1 s)는 물론 Planner D의 계획 주기에도 맞지 않는다. 쓴다면 B.6b의 결론대로 위층이다.

![LiteNWM Fig. 1](https://arxiv.org/html/2610.12368v2/fig1.png)
*그림 — LiteNWM (Fig. 1): 행동 조건 잠재 미래를 예측해 후보 궤적을 채점하는 구조와 주요 결과. 출처: [arXiv:2610.12368](https://arxiv.org/abs/2610.12368)*

### B.6b VLA와 도시 보행 내비: 언어·영상 기반 모델이 행동까지 낸다

**2024년부터 시각 내비 기반 모델은 두 방향으로 커졌다.** 하나는 인터넷 규모 VLM을 로봇 행동 출력까지 학습시킨 VLA(vision-language-action)다.
다른 하나는 웹 영상에서 행동 라벨을 뽑아 도시 보행을 배우는 것이다. 2026년의 실제 환경 평가는 이 모델들의 기하 이해가 아직 약하다는
것을 보였다.

| 연도 | 이름 | 입력과 출력 | 규모·데이터 | 코드(★), 가중치 |
|---|---|---|---|---|
| 2024 | OpenVLA | 영상 + 지시 → 차원마다 256구간으로 나눈 행동 토큰 | 7B, 실제 로봇 시연 97만 개 | [openvla/openvla](https://github.com/openvla/openvla) 7.1k, [openvla-7b](https://huggingface.co/openvla/openvla-7b) HF 0.44M(MIT) |
| 2024 | π0 | 영상 + 지시 + 관절 상태 → 50스텝 행동 묶음(flow matching) | 3.3B, 로봇 7종·1만 시간 이상 | [Physical-Intelligence/openpi](https://github.com/Physical-Intelligence/openpi) 14.0k, [pi0_base](https://huggingface.co/lerobot/pi0_base) HF 0.04M(Gemma 약관) |
| 2024 | NaVILA | 영상 + 지시 → 언어로 된 중간 행동 → 보행 RL 정책 | 4족·휴머노이드 3종 배포 | [AnjieCheng/NaVILA](https://github.com/AnjieCheng/NaVILA) 0.7k |
| 2024 | Uni-NaVid | 영상 + 지시 → 다음 행동 4개 | 네 과제 360만 샘플, 5 Hz | [jzhzhang/Uni-NaVid](https://github.com/jzhzhang/Uni-NaVid) 0.4k |
| 2024 | CityWalker | 영상 + 과거 궤적 + 목표 → waypoint | 도시 보행 영상 2,000시간 이상 | [ai4ce/CityWalker](https://github.com/ai4ce/CityWalker) 0.2k |
| 2025 | MolmoAct | 영상 + 지시 → 깊이 토큰 → 영상 위 궤적 선 → 행동 토큰 | 7B 두 가지, 사전학습 2,630만 표본 + 자체 궤적 10,689개 | [allenai/molmoact](https://github.com/allenai/molmoact) 0.4k(Apache-2.0), 가중치·데이터 공개 |
| 2025 | VAMOS | 영상 + 목표 좌표 문장 → 영상 위 2D 경로 후보. 로봇별 affordance 모델이 후보를 고른다 | PaliGemma 2 3B, 공개 자료 3종 + Spot 29.8시간 | [vamos-vla/vamos](https://github.com/vamos-vla/vamos) 0.1k(추론·배포만, 라이선스 표기 없음) |
| 2026 | π0.7 · Pi API 베타 | 영상 + 지시 + 메타데이터·부분 목표 영상 → 행동 묶음. 미세조정과 추론을 API로 | 비공개(협력 사례 20건) | 가중치 없음, API 대기자 명단 |
| 2026 | Can VFMs Navigate? | GNM, ViNT, NoMaD, NaviBridger, CrossFormer 실측 평가 | 로봇 2종, 실내외 환경 5곳 | 공개 예정 |
| 2026 | TacitVLA | 영상 + 지시(+ 장부) → 행동 묶음. 추론 문장은 학습 목표로만 쓰고 행동은 기다리지 않는다 | 2.5–3.9B, 조작 3종 + 주행, 폐루프는 시뮬만 | 공개 없음 |
| 2026 | VLA 이동 내비 벤치마크 | 조작용 VLA 넷과 ACT를 RGB(+깊이·LiDAR) → 선·각속도로 미세 조정 | Gazebo 다섯 범주, 실물은 정성 3회 | 확인하지 못했다 |
| 2026 | HumiAct | 영상 + 하위 과제 문장 → 전신 동작 묶음(GR00T 구조) → BeyondMimic 추종기 | Isaac Lab 15경로, 33자유도 휴머노이드 실물 | 확인하지 못했다 |
| 2026 | GR00T 2 | 영상 + 지시 → 미래 영상과 행동 묶음을 함께 denoise(world action model) | 사람 영상 40만 시간 + 로봇 2.35만 시간, Turbo 2B | 코드 12월 공개 예정(연구 페이지), 가중치 미확인 |

**OpenVLA — 공개된 7B VLA**([arXiv:2406.09246](https://arxiv.org/abs/2406.09246), 2024, Stanford 등,
[코드](https://github.com/openvla/openvla)). Llama 2 언어 모델에 DINOv2와
SigLIP 특징을 합친 영상 인코더를 붙이고, 실제 로봇 시연 97만 개로 학습했다. 로봇 행동의 각 차원을 학습 데이터의 1–99 백분위 구간에서
256구간으로 나눠 언어 토큰처럼 예측한다. 29개 과제에서 닫힌 모델 RT-2-X(55B)보다 파라미터가 7배 적으면서 절대 성공률이 16.5% 높았다.
새 환경 미세조정에서는 처음부터 학습한 Diffusion Policy보다 20.4% 높았다. LoRA로 소비자 GPU에서 미세조정하고, 양자화로 성능 손실 없이
서비스할 수 있다.

**π0 — VLM에 flow matching 행동 전문가를 붙였다**([arXiv:2410.24164](https://arxiv.org/abs/2410.24164), RSS 2025, Physical Intelligence,
[코드](https://github.com/Physical-Intelligence/openpi)).
사전학습 VLM(PaliGemma 3B)이 영상과 지시를 처리하고, 새로 붙인 3억 파라미터 행동 전문가가 flow matching으로 앞으로 50스텝의 연속 행동
묶음을 낸다. 로봇 7종, 과제 68개, 1만 시간이 넘는 데이터로 사전학습한 뒤 빨래 개기, 상자 조립 같은 정교한 과제에 미세조정했다. 최대
50 Hz로 로봇을 제어하고, 추론은 Euler 10스텝이다. 코드는 Apache-2.0이지만 가중치는 PaliGemma의 Gemma 약관을 따른다.

![π0 Fig. 3](https://arxiv.org/html/2410.24164v4/overview.png)
*그림 — π0 (Fig. 3): 자체 조작 데이터와 공개 데이터를 섞어 사전학습하고, 큰 VLM backbone과 작은 행동 전문가로 된 flow matching VLA가 여러 로봇의 행동을 낸다. 출처: [arXiv:2410.24164](https://arxiv.org/abs/2410.24164)*

**Pi API 베타 — π 모델을 미세조정과 추론까지 남이 대신 돌려 주는 서비스가 됐다**([블로그](https://www.pi.website/blog/api-beta), 2026-10-13, Physical Intelligence).
==π 계열은 이제 논문과 공개 가중치를 넘어 유료 API로 나온다.== 사용자는 시연 데이터를 올리고, Pi가 관리하는 계산 자원에서 미세조정을 돌리고, 미세조정한 모델을 Pi가 호스팅하는 게이트웨이로 불러 로봇을 움직인다.
API 뒤의 모델은 이름을 밝히지 않고 "최신 모델"이라고만 적었다. 2026-04에 낸 π0.7([arXiv:2604.15483](https://arxiv.org/abs/2604.15483))이 가장 최근 공개 모델이다.
글은 협력 사례 20건(이름을 밝힌 회사 18곳, 이름 없는 낙농 협력사, 해커톤 팀)의 영상과 짧은 설명으로 채웠다. 성공률 표, 기준선 비교, 가격, API 문서는 없다. 참여는 대기자 명단으로 받는다.

![Pi API 협력사 몽타주](https://website.pi-asset.com/api/hero/3770f8f844c7b69e/montage.jpg)
*그림 — Pi API 베타: 협력사 배포 영상의 몽타주. 가운데는 Actor의 무인 휠로더(Utah), 둘레는 딸기 수확, 주방, 공장 조립, 창고 포장, 휴머노이드 영상이다. 출처: [Physical Intelligence 블로그 "Frontier Models for Every Robot"](https://www.pi.website/blog/api-beta)(2026-10-13)*

<details markdown="1">
<summary>자세히: Pi API가 주는 것과 협력사 사례, π 계열 연표, travplan에 주는 것</summary>

**API가 하는 일.** 블로그가 적은 흐름은 네 단계다.
1. 시연 데이터를 올린다.
2. Pi의 계산 자원에서 π 모델을 미세조정한다.
3. 미세조정한 모델을 호스팅 추론으로 불러 자기 로봇에서 돌린다.
4. 평가에서 나온 실패를 보고 다음에 모을 데이터를 정한다.

==Pi가 협력사들에게서 본 공통 과정이 바로 이 고리였다고 한다.== 과제마다 막힌 곳은 달랐다. 뒤집힌 옷, 국자에 남지 않는 재료, 엉뚱한 자리에 놓인 부품이 그 예다. 하지만 고치는 방법은 같았다. 시연을 모으고, 학습하고, 로봇에서 시험하고, 실패를 보고 다음 데이터를 정했다.
그래서 API는 모델을 파는 것이 아니라 이 고리를 사용자가 혼자 돌리게 하는 도구로 설명된다.
2026-02 글 "The Physical Intelligence Layer"가 같은 구상을 먼저 밝혔다. 언어 앱을 만들 때 기반 모델을 직접 학습하지 않고 API를 부르듯, 로봇도 그렇게 만들 수 있어야 한다는 것이다.

**협력사 사례(회사 설명, 영상).** 앞의 여섯 곳은 Pi와 함께 만든 사례이고, 나머지는 조기 접근 회사가 API로 스스로 만든 사례다.

| 회사(지역) | 로봇과 과제 | API로 한 것(블로그 서술) |
|---|---|---|
| Actor(Utah) | 무인 휠로더가 흙을 퍼 덤프트럭에 싣는다 | 실제 상업 배포, 운전석 무인 |
| Dairy partner(California) | 자율 트랙터가 소를 피해 사료를 민다 | 몇 시간 동안 사람 개입 없이 작업 |
| Weave(San Francisco) | 세탁물 개기 | 2026-02 글: Weave 데이터를 사전학습에 넣자 놓친 집기 42 %, 개입 50 % 감소 |
| Ultra(Brooklyn) | 전자상거래 주문 포장 | 2026-02 글: π0.6으로 한 교대 근무 동안 자율 96.4 %. 이번 글: 밤새 스스로 재학습. 느린 구간을 너무 잘라 데이터가 약 12시간으로 줄자 프롬프트로 조종하기 어려운 모델이 됐다 |
| Chef Robotics | 양팔 버거 조립 | 전날 모은 양팔 시연 33개로 다음 날 로봇에서 실행 |
| Argon Robotics | 식기 꽂기 | 접근 35시간 만에 미세조정, 다음 날 배포 모델 교체 |
| Deft(Fremont) | 바퀴 휴머노이드의 부품 공급 | 6일 동안 밤마다 재학습해 성공률을 두 배 넘게 올림 |
| Foundry | 엔진 조립의 정밀 배치 | 시연 약 500개, 다음 날 공장에서 시험 |
| Frontier Machines | 포장 | 1주 만에 Pi 연구자가 만든 정책과 같은 성능, 고객 현장 배포 |
| General Instinct | 서버 조립 | 3일. 공개 모델 미세조정과 같은 성능을 데이터 5 %로 |
| Omakase(Tokyo) | 의료용 휴머노이드 D1의 차 따르기 | 시연 97개로 10/10. 다른 D1에도 로봇별 카메라 보정 없이 동작 |
| Actor 해커톤 | 소형 굴삭기 흙 옮기기 | 개발자 45명, 주말. 카메라 3대 + 조이스틱 값(관절 각도 없음) 약 1시간 데이터 |
| robot.com(San Francisco) | 휴머노이드가 보도 배달로봇에 주문을 싣는다 | 호스팅 추론으로 실행 |
| Yondu(Los Angeles) | 창고 집기 | 자체 소프트웨어가 창고를 주행하고 통을 확인한 뒤 π 모델을 불러 집는다. 원격 조종자가 필요할 때 교정 |

이 밖에 AgRobotics(딸기 수확), CloudChef(주방 배식), Almond(자기 부품 버 제거, 4일), Dream Machines(부품 개봉, 약 18시간), Formic(로봇 3종), Intuition.dev(의류, 5시간 안에 학습·배포)가 있다.

![robot.com 휴머노이드와 보도 배달로봇](https://website.pi-asset.com/api/robotdotcom/2b83cf0af61f/robotdotcom.jpg)
*그림 — Pi API 베타의 robot.com 사례: 휴머노이드가 π 모델(호스팅 추론)로 주문 봉투를 들어 오른쪽의 보도 배달로봇에 싣는다. 배달로봇의 주행은 π 모델이 하지 않는다. 출처: [Physical Intelligence 블로그](https://www.pi.website/blog/api-beta)*

**읽는 법.**
- ==모든 수치가 회사 서술이다.== 시행 수, 분산, 같은 데이터로 학습한 기준선이 없다. "성공률을 두 배 넘게"처럼 출발점을 밝히지 않은 수치도 있다.
- 영상은 대부분 배속(2–30배, Frontier Machines는 약 500–860배)이다. 블로그도 배속을 영상마다 적었다.
- 대부분의 사례가 클라우드 호스팅 추론으로 돌았고, 블로그 스스로 "일부는 네트워크 연결 문제"를 개선점으로 적었다.
- 사람 개입을 허용한 사례가 섞여 있다(Yondu의 원격 교정, Ultra의 개입 팀). Skild S1(B.16.5)처럼 개입 없는 성공률과 다른 지표다.
- 외부 평가와 재현은 2026-10-15 기준으로 찾지 못했다.

**π 계열 연표(Physical Intelligence 블로그와 arXiv).** API 뒤의 모델은 이 계열의 최신판이다.

| 시점 | 이름 | 무엇이 새로웠나 | 공개 |
|---|---|---|---|
| 2024-10 | π0([arXiv:2410.24164](https://arxiv.org/abs/2410.24164)) | VLM + flow matching 행동 전문가, 50스텝 행동 묶음(이 절 위) | 2025-02 openpi로 코드·가중치 |
| 2025-01 | FAST([arXiv:2501.09747](https://arxiv.org/abs/2501.09747)) | DCT로 압축한 행동 토큰. 자기회귀 학습이 5배 빠르다 | π0-FAST 가중치 |
| 2025-02 | Hi Robot([arXiv:2502.19417](https://arxiv.org/abs/2502.19417)) | 상위 VLM이 하위 명령 문장을 내고, π0가 실행한다. 사람이 중간에 말로 끼어든다 | 논문 |
| 2025-04 | π0.5([arXiv:2504.16054](https://arxiv.org/abs/2504.16054)) | 처음 보는 집에서 이동 조작기가 부엌·침실 정리 | 2025-09 openpi로 가중치 |
| 2025-05 | Knowledge Insulation([arXiv:2505.23705](https://arxiv.org/abs/2505.23705)) | 행동 전문가의 기울기가 VLM을 망가뜨리지 않게 막는다 | 논문 |
| 2025-06 | RTC([arXiv:2506.07339](https://arxiv.org/abs/2506.07339)) | 추론 중에도 이전 묶음을 실행하며 다음 묶음을 이어 붙인다(아래) | 논문 |
| 2025-11 | π\*0.6 / Recap([arXiv:2511.14759](https://arxiv.org/abs/2511.14759)) | 시연, 사람 교정, 자율 경험을 advantage 조건으로 학습. 어려운 과제 처리량 두 배 이상 | 모델 카드 |
| 2026-03 | MEM([arXiv:2603.03596](https://arxiv.org/abs/2603.03596)) | 짧은 기억은 영상, 긴 기억은 글로. 15분 과제 | 논문 |
| 2026-04 | RL Token([arXiv:2604.23073](https://arxiv.org/abs/2604.23073)) | VLA가 내는 압축 토큰 위에 작은 actor-critic을 몇 시간 온라인 RL. 정밀 구간 최대 3배 빠름 | 논문 |
| 2026-04 | π0.7([arXiv:2604.15483](https://arxiv.org/abs/2604.15483)) | 프롬프트에 언어뿐 아니라 품질·속도 메타데이터, 관절/말단 제어 방식, 부분 목표 영상까지 넣는다. 처음 보는 로봇(양팔 UR5e)에서 빨래 개기 | 논문 |
| 2026-10 | Pi API 베타 | 위 모델을 미세조정·호스팅 추론 서비스로 | 대기자 명단 |

==공개 가중치는 π0.5에서 멈췄다.== openpi([Physical-Intelligence/openpi](https://github.com/Physical-Intelligence/openpi), ★14.2k, 코드 Apache-2.0)는 π0, π0-FAST, π0.5의 기본 체크포인트를 낸다. π0.6, π\*0.6, π0.7은 가중치가 없고, API로만 쓸 수 있다.

**그림으로 보는 계열의 세 갈래.** 연표의 변화는 세 그림으로 요약된다. π0.5는 한 망이 하위 과제 문장과 연속 행동을 함께 내게 했고, π\*0.6은 그 위에 가치 함수가 매긴 advantage를 조건으로 붙였고, π0.7은 조건을 문장·부분 목표 영상·메타데이터로 넓혔다.

![π0.5 Fig. 3](https://arxiv.org/html/2504.16054v1/Figure_3.png)
*그림 — π0.5 (Fig. 3): 왼쪽은 사전학습이다. SigLIP(400M) + Gemma(2.6B) VLM이 웹·로봇 데이터에서 하위 과제 문장, 이산 행동 토큰(FAST), 캡션, 경계 상자를 예측한다. 오른쪽은 후학습과 추론이다. 같은 VLA가 "clean the bedroom" 같은 상위 지시에서 "pick up the pillow" 같은 하위 명령을 먼저 내고, 300M 행동 전문가가 잡음에서 연속 행동을 만든다. 출처: [arXiv:2504.16054](https://arxiv.org/abs/2504.16054)*

![π*0.6 Fig. 3](https://arxiv.org/html/2511.14759v2/figures/model_architecture.png)
*그림 — π\*0.6 / Recap (Fig. 3): 위는 VLA다(SigLIP 400M + Gemma 4B, 행동 전문가 860M). 아래의 작은 가치 함수(SigLIP + Gemma 270M)가 $A(o,a) = r_{t:N} + V(o_{t+N}) - V(o_t)$를 계산하고, 문턱 $\epsilon$으로 이진화한 "좋은 행동인가" 표시가 VLA의 프롬프트 옆 조건으로 들어간다. 배포 때는 "좋음"을 넣어 부른다. 출처: [arXiv:2511.14759](https://arxiv.org/abs/2511.14759)*

**π0.7이 데이터를 넓힌 방법.** 프롬프트가 "무엇을"뿐 아니라 "어떻게"까지 담는다. 실패가 섞인 자율 데이터도 "품질 낮음, 느림"이라는 메타데이터를 붙이면 학습에 넣을 수 있다. 배포 때는 "품질 높음, 빠름"을 요청한다.
Recap으로 RL 학습한 과제별 전문가 정책들의 경험을 이 방식으로 π0.7 하나에 증류해, 세탁, 에스프레소, 상자 조립에서 전문가와 같거나 높은 처리량을 냈다고 한다.
해커톤의 조이스틱 행동과 π0.7의 "제어 방식 라벨"은 행동 공간이 관절 각도에 묶이지 않는다는 뜻이다.

![π0.7 Fig. 1](https://arxiv.org/html/2604.15483v2/fig1.png)
*그림 — π0.7 (Fig. 1): 가운데가 학습과 추론의 프롬프트다. 학습 때는 시연·자율 데이터에 언어 지시, 부분 목표 영상, 에피소드 메타데이터(품질 별점, 길이)를 붙이고, 웹 데이터와 사람 1인칭 영상도 섞는다. 추론 때는 상위 정책이 지시를, world model이 부분 목표 영상을 만들고, 사용자가 원하는 메타데이터(최고 품질, 짧은 길이)를 넣는다. 아래는 에스프레소·옷 개기(전문가 수준), 쓰레기 봉투·에어프라이어(미세조정 없음), 다른 로봇으로 옮긴 빨래 개기다. 출처: [arXiv:2604.15483](https://arxiv.org/abs/2604.15483)*

**RTC가 말하는 지연 수치.** Pi가 RTC 글에 적은 원격 추론 지연(유선 LAN)은 이동 로봇 139 ms(모델 97, 네트워크 21, 영상 크기 조정 11, 기타 10), 고정 로봇 109 ms다.
동기 실행(묶음을 다 실행하고 멈춰 다음 추론을 기다림)은 지연이 늘수록 처리량이 떨어졌다. RTC는 +200 ms 지연을 넣어도 처리량이 그대로였다. 행동 묶음은 50개, 1초 분량이다.
RTC는 추론 지연 동안 어차피 실행될 앞부분을 이전 묶음 값으로 고정하고 나머지를 인페인팅으로 채운다. 수식과 training-time 판은 인식 문서 A.8(TANGO)에 있다.

![RTC Fig. 3](assets/figs/piapi_rtc_fig3.webp)
*그림 — RTC (Fig. 3): 추론이 $a_{-1}$ 실행 뒤에 시작하고 지연이 $d = 4$스텝이면, 새 묶음은 $a_3$까지 쓰인 뒤에야 나온다. 그래서 $a_{0:3}$은 이전 묶음 값으로 고정한다(유도 가중 1). $a_{4:10}$은 이전 값을 참고하되 바뀔 수 있고(가중이 지수로 줄어듦), $a_{11:15}$는 새로 만든다. 맨 왼쪽 빗금은 지난 추론 뒤에 이미 실행한 $s$스텝이다. 출처: [arXiv:2506.07339](https://arxiv.org/abs/2506.07339)*

**로봇 기반 모델을 내놓는 방식(2026-10-16 확인).** Pi API는 "가중치를 주지 않고 미세조정과 추론을 대신 돌린다"는 쪽이다. 같은 일을 하는 다른 곳들은 공개 가중치와 제한 접근으로 갈린다.

| 제공처·모델 | 접근 방식 | 미세조정 | 추론 위치 | 라이선스 | 최신판(시점) |
|---|---|---|---|---|---|
| Physical Intelligence, Pi API | 대기자 명단 베타 | Pi의 계산 자원에서(API) | Pi 호스팅 게이트웨이(클라우드) | 상용 약관(공개 문서 없음) | 이름 미공개 "최신 모델"(2026-10) |
| Physical Intelligence, [openpi](https://github.com/Physical-Intelligence/openpi) | 공개 코드·가중치(★14.2k) | 직접. LoRA는 GPU 22.5 GB 이상, 전체는 70 GB 이상 | 로봇 옆 GPU(추론 8 GB 이상). websocket 정책 서버로 원격도 가능 | 코드 Apache-2.0, 가중치는 Gemma 약관 | π0.5 기본·DROID·LIBERO 체크포인트(2025-09) |
| NVIDIA, [Isaac GR00T](https://github.com/NVIDIA/Isaac-GR00T) | 공개 코드·가중치(★8.2k) | 직접(`launch_finetune.py`) | 로컬. ONNX·TensorRT 내보내기로 데스크톱 GPU와 엣지 | 코드 Apache-2.0, 가중치 NVIDIA Open Model License(README는 "상업 사용 가능"이라 적는다) | GR00T N1.7 GA(릴리스 태그 2026-04-18) |
| Hugging Face, SmolVLA([LeRobot](https://github.com/huggingface/lerobot)) | 공개 코드·가중치(LeRobot ★28.2k) | 직접(`lerobot-train`), GPU 한 장 | 소비자 하드웨어(모델 카드) | Apache-2.0 | `smolvla_base` 0.5B(2025-06) |
| Stanford 등, [OpenVLA](https://github.com/openvla/openvla) | 공개 코드·가중치(★7.2k) | 직접. LoRA, 소비자 GPU(이 절 위 카드) | 로컬 | 코드 MIT, 가중치는 Llama 2 약관 | OpenVLA 7B(2024-06), 후속 OFT(2025-02) |
| Google DeepMind, Gemini Robotics On-Device 2 | 신뢰 시험자(trusted tester) 신청 | 1판은 시연 50–100개로 적응한다고 했다(2025-06 글). 2판은 모델 카드에 없음 | 로봇 위. "데이터 네트워크와 무관하게" 돈다(1판 글) | 공개 안 됨 | 모델 카드 2026-07-30 |
| Google DeepMind, Gemini Robotics-ER 2 | Gemini API, Google AI Studio(보도 기준) | 확인하지 못했다 | 클라우드 API | Gemini API 약관 | 2026-07-30(보도 기준) |
| Skild AI, S1 | 회사 발표만(B.16.5의 Skild 카드) | 시연 영상 한 편을 맥락에 넣는다(회사 주장) | 확인하지 못했다 | 공개 안 됨 | 2026-08 |

**표를 읽는 법.**
- ==행동을 내는 VLA 가운데 호스팅 미세조정과 호스팅 추론을 함께 파는 곳은 2026-10-16 기준으로 Pi API뿐이다.== Gemini의 클라우드 API(ER 2)는 행동이 아니라 상위 계획과 공간 추론을 낸다. Gemini의 행동 모델은 반대로 로봇 위에서 돌린다.
- 공개 가중치 쪽은 "추론은 로봇 옆 GPU에서"가 기본이다. openpi도 원격 정책 서버를 지원하지만, 그 서버는 사용자가 띄운다.
- 라이선스는 코드와 가중치가 다를 수 있다. openpi와 OpenVLA는 백본(Gemma, Llama 2) 약관을 함께 따른다. GR00T N1.7은 코드가 Apache-2.0이고 가중치는 NVIDIA Open Model License를 따른다.
- 성능은 같은 과제에서 비교된 적이 없다. Pi API 쪽 수치는 회사 서술뿐이다.

**원격 추론 지연을 travplan의 주기와 나란히.** RTC 글의 값은 Pi API가 아니라, 로봇 PC와 RTX 4090 워크스테이션을 유선 이더넷 LAN으로 이은 측정이다. 클라우드 호스팅 지연은 이보다 작지 않다고 보고 하한으로 읽는다.

| 항목 | 시간 | 출처 |
|---|---|---|
| RTC 실험의 LAN 원격 추론 지연(이동 로봇) | 139 ms(모델 97, 네트워크 21, 영상 크기 조정 11, 기타 10) | RTC 글 |
| RTC 실험의 LAN 원격 추론 지연(고정 로봇) | 109 ms | RTC 글 |
| travplan Controller 주기, 벤치마크의 재계획 주기 | 100 ms(`dt = 0.1`, `replan_every = 1`) | `control/mppi/mppi.py`, `sim/kinematic_sim.py` |
| Planner D 계획 시간 | 3.4 ms | `results/tp0025_v2/bench.log` |
| 스워브 plant 지연 | 0.2 s(1차 지연) | TP-0149·TP-0150 |
| Planner D·MPPI 지평 | 4 s(40스텝) | `planners/learned/flow_model.py` |

**travplan에 주는 것.**
1. **VLA는 주행 스택을 대신하지 않았다.** 보도 배달로봇이 나오는 robot.com 사례에서도 π 모델은 휴머노이드의 싣기만 맡았다. Yondu도 창고 주행은 자체 소프트웨어가 하고 π는 집기만 맡았다.
   B.6b의 결론(VLA는 Planner 위 층 또는 옆 과제)과 같다. 운전석 무인 휠로더와 사료 트랙터는 이동이 섞인 사례지만 영상뿐이라 주행 성능을 판단할 수 없다.
2. **호스팅 추론은 Controller 고리 안에 둘 수 없다.** 위 지연 표에서 LAN 원격 지연 한 번도 Controller 한 주기보다 길고, 클라우드는 이보다 짧지 않다. plant 지연 0.2 s를 모른 MPPI가 레벨 3에서 치명 55회로 무너진 것(TP-0149)과 같은 크기의 문제다. 그런 정책을 쓰려면 RTC처럼 이미 확정된 앞부분을 알고 계획해야 한다. 지연을 rollout에 넣은 `mppi_plant_lag`(TP-0150, 치명 4회)와 같은 생각이다.
   ==Planner 층이라면 이야기가 다르다.== 0.14 s는 4 s 지평의 3.5 %다. 재계획을 1 s 간격으로 늦추고, 원격 결과가 오는 동안 직전 계획의 앞 0.2 s를 고정해 이어 붙이면 클라우드 Planner도 구조상 가능하다. 다만 지금 Planner D는 3.4 ms에 로컬에서 돌아 그럴 이유가 없고, 네트워크가 끊기는 보도에서는 Gemini On-Device처럼 로봇 위 추론이 맞다.
3. **반복 고리는 같고, 판정 기준은 travplan 쪽이 더 엄격하다.** "모으고, 학습하고, 시험하고, 실패로 다음 데이터를 정한다"는 travplan의 비평가 루프와 같은 꼴이다. 다만 Pi의 사례 수치는 한 번의 시연 횟수다. travplan의 2층 짝 비교(잡음 바닥과 비교)를 거치면 "성공률 두 배" 같은 주장은 그대로 쓸 수 없다.
4. **기반 데이터가 미세조정보다 크게 듣는다.** Weave 데이터를 사전학습에 넣자 같은 미세조정에서 개입이 절반으로 줄었다. 우리가 고칠 수 없는 닫힌 기반 모델에 의존하면 이 효과를 직접 얻을 수 없다. 재현 가능한 연구 기준선은 공개 가중치(π0.5, openpi)를 쓴다.

</details>

**NaVILA — 언어로 된 중간 행동으로 다리 로봇을 움직인다**([arXiv:2412.04453](https://arxiv.org/abs/2412.04453), RSS 2025, UC San Diego·USC·NVIDIA,
[코드](https://github.com/AnjieCheng/NaVILA)).
VLA가 관절 명령까지 곧장 내면 로봇마다 다시 학습해야 한다. NaVILA는 VLA가 "앞으로 75 cm"처럼 공간 정보를 담은 중간 행동을 **언어로**
내게 하고, 영상 기반 보행 RL 정책이 그것을 실행한다. 사람이 찍은 투어 영상을 연속 환경의 내비 데이터로 바꿔 학습에 섞었다. 기존 VLN
벤치마크에서 성공률을 17% 넘게 높였고, Isaac Sim으로 만든 VLN-CE-Isaac 벤치마크를 새로 냈다. Unitree Go2, Unitree H1, Booster T1에
배포했고, 실제 환경 지시 25개에서 성공률 88%였다.

![NaVILA Fig. 2](https://arxiv.org/html/2412.04453v2/v1.png)
*그림 — NaVILA (Fig. 2): VLA가 단일 시점 영상에서 자연어로 된 중간 행동을 내고, 저수준 보행 정책이 그것을 관절 움직임으로 바꾸는 두 층 구조. 출처: [arXiv:2412.04453](https://arxiv.org/abs/2412.04453)*

**Uni-NaVid — 내비 과제 넷을 영상 VLA 하나로**([arXiv:2412.06224](https://arxiv.org/abs/2412.06224), 2024, [코드](https://github.com/jzhzhang/Uni-NaVid)). 지시 따르기(VLN), 물체
찾기(ObjectNav), 질문 답하기(EQA), 사람 따라가기의 입출력 형식을 맞춰 한 모델로 학습했다. 단일 시점 RGB 영상과 지시만 받아 다음 행동
4개를 토큰으로 낸다. 긴 영상은 비슷한 시각 토큰을 시간과 공간으로 합치는 온라인 토큰 병합으로 줄여 5 Hz로 추론한다. 네 과제의 내비
데이터 360만 개로 학습해 여러 벤치마크에서 최고 성능을 냈고, 실제 환경에서 zero-shot으로 동작했다.

**CityWalker — 웹 도시 보행 영상으로 배운다**([arXiv:2411.17820](https://arxiv.org/abs/2411.17820), CVPR 2025, NYU,
[코드](https://github.com/ai4ce/CityWalker)). 라스트마일 배달로봇처럼
지도 없이 보도를 다니는 로봇에는 원격조종 데이터가 적고 다양하지 않다. CityWalker는 웹에서 모은 도시 보행 영상 2,000시간 이상에서 시각
오도메트리(DPVO)로 프레임 사이 이동을 뽑아 행동 라벨로 쓴다. 영상마다 축척이 다른 문제는 궤적의 평균 보폭으로 행동을 정규화해 풀었다.
고정한 영상 인코더와 학습하는 좌표 인코더가 과거 관측, 과거 궤적, 목표 위치를 받고, transformer가 waypoint와 도착 여부를 낸다. 소량의
원격조종 데이터로 미세조정한 뒤 Unitree Go1 실제 주행에서 성공률 77.3%로, 미세조정한 ViNT(57.1%)와 zero-shot NoMaD(42.9%)를 앞섰다.

![CityWalker Fig. 2](https://arxiv.org/html/2411.17820v3/2pipeline.png)
*그림 — CityWalker (Fig. 2): 인터넷 영상에서 시각 오도메트리로 프레임 사이 자세를 얻고, 과거 관측·궤적·목표로 행동과 도착 여부를 예측한다. 학습 때는 미래 프레임 토큰이 transformer를 지도한다. 출처: [arXiv:2411.17820](https://arxiv.org/abs/2411.17820)*

**MolmoAct — 깊이를 보고, 궤적을 그린 뒤, 행동을 낸다**([arXiv:2508.07917](https://arxiv.org/abs/2508.07917), 2025-08, Allen Institute for AI(Ai2)·University of Washington,
[코드](https://github.com/allenai/molmoact)).
==행동을 바로 내지 않고, 공간을 이해하는 중간 단계 둘을 토큰으로 먼저 낸다.== 저자들은 이것을 행동 추론 모델(Action Reasoning Model)이라 부른다.
1. **깊이 인식 토큰.** Depth Anything V2의 깊이 지도를 VQ-VAE로 바꿔, 영상 한 장당 이산 토큰 100개로 낸다.
2. **시각 추론 궤적.** 영상 위에 그리는 1–5점짜리 2D 선으로, 손끝이 갈 길이다. 사람이 이 선을 고쳐 그리면 행동이 따라 바뀐다.
3. **행동 토큰.** 차원마다 256구간으로 나눈 이산 토큰이다(OpenVLA와 같은 방식).

- **모델과 학습.** Molmo VLM 위에 쌓은 7B 두 가지다(SigLIP2 + Qwen2.5-7B, OpenCLIP + OLMo2-7B). Open X-Embodiment 일부를 포함한 2,630만 표본으로 사전학습하고(H100 256장, 9,728 GPU시간),
  자체 데이터 10,689 궤적(가정 과제 73개, 탁자 과제 20개)으로 중간 학습한다. 배포할 과제마다 원격조종 시연 30–50개로 LoRA 미세조정한다.
- **결과.** SimplerEnv(Google 로봇, 시각 일치) zero-shot 70.5 %로 π0·GR00T N1.5보다 높고, LIBERO 평균 86.6 %다.
  실제 Franka에서는 π0-FAST보다 과제 진행이 한 팔 +10 %, 두 팔 +22.7 %, 분포 밖 조건(지시 바꿔 말하기, 위치 변화, 방해물, 새 물체)에서 +23.3 % 높다.
  궤적 선으로 조종하면 75 % 성공해, 언어로 조종할 때보다 33 % 높다.
- **공개.** 가중치, 학습 코드, 데이터를 모두 공개했다(코드 Apache-2.0).

**travplan에 주는 것.** 조작 모델이라 그대로 쓰지는 않는다. 다만 깊이, 궤적, 행동을 차례로 내는 분해는 travplan이 TravMap, Planner 궤적, Controller 명령으로 나눈 것을 한 모델 안에서 한 것이다.
중간 궤적을 사람이 고쳐 행동을 바꾸는 조종은, 보도에서 원격 운영자가 Planner D의 후보를 고르거나 고쳐 주는 방식의 근거가 된다. VAMOS(아래)도 영상 위 경로를 중간 표현으로 쓴다.

![MolmoAct Fig. 1](https://arxiv.org/html/2508.07917v4/fig1_overview.png)
*그림 — MolmoAct (Fig. 1): 영상과 지시를 받아 깊이 인식 토큰과 영상 위 궤적 선을 먼저 내고("공간에서 추론"), 그다음 로봇 행동을 낸다. 오른쪽 아래처럼 사용자가 선을 그려 행동을 조종할 수 있다. 출처: [arXiv:2508.07917](https://arxiv.org/abs/2508.07917)*

**VAMOS — 범용 Planner가 후보를 내고, 로봇별 능력 모델이 고른다**([arXiv:2510.20818](https://arxiv.org/abs/2510.20818), 2025-10, University of Washington·미 육군연구소,
[프로젝트](https://vamos-vla.github.io/), [코드](https://github.com/vamos-vla/vamos)).
==어디로 갈지(의미 계획)와 이 로봇이 갈 수 있는지(몸체 판단)를 두 모델로 나눴다.==
- **위층.** PaliGemma 2 3B를 LoRA로 미세조정한 VLM이다. 단안 RGB 한 장과 목표 좌표 문장을 받아 영상 위 2D waypoint 열을 낸다.
  학습 자료는 SCAND·CODa·TartanDrive 2와 Spot 자료를 합한 29.8시간이다(로봇 3종).
- **아래층.** 로봇마다 따로 두는 affordance 함수다. 높이 지도, 지점, 방향(45° 간격 8개)을 받아 그 로봇의 저수준 정책이 지나갈 확률을 낸다.
  Isaac Lab의 10 m × 10 m 지형 1,000개(계단, 둔덕, 경사로)에서 정책을 굴려, 성공 여부를 라벨로 썼다.
- **고르기와 실행.** VLM의 후보를 높이 지도에 올리고, 경로 위 affordance의 최솟값으로 점수를 매긴다. 가장 높은 것을 고르거나 softmax로 뽑는다.
  실행은 Spot의 내장 보행 제어기와, 바퀴 로봇 Hound의 pure pursuit가 맡는다.
- **결과.** 실제 코스 6곳(실내 3, 실외 3) × 5회에서 성공률 90 %다. ViPlanner 67 %, 모듈식 스택 53 %, NoMaD 27 %, NaVILA 10 %보다 높다.
  - 계단과 경사로가 갈리는 곳에서는 몸체 판단이 길을 바꾼다. 판단이 없으면 두 로봇 모두 계단을 4번, 경사로를 6번 골랐고 Hound는 60 %만 성공했다.
    판단을 켜면 Spot은 짧은 계단을 8번, Hound는 경사로를 9번 골라 Hound가 90 %가 됐다(10회씩).
  - 장애물(드럼통) 시험에서는 판단을 켜면 20 %가 60 %가 된다(10회). 논문이 말하는 "3배"다.
- **한계.** 학습 자료가 정적이라 움직이는 장애물에 약하고, 가려진 모퉁이에서 돌기를 지나치거나 덜 한다.
  VLM은 노트북 RTX 3080에서 1 Hz(배터리로는 0.5 Hz)이고, affordance 함수는 Jetson Orin AGX에서 돈다.
- **공개.** 코드는 추론·배포(VLM, ROS 패키지)뿐이고 라이선스 표기가 없다. 그래서 설계만 참고한다.

![VAMOS Fig. 1](https://arxiv.org/html/2510.20818v1/media/vamos_fig1.jpg)
*그림 — VAMOS (Fig. 1): 로봇 3종의 자료로 학습한 VLM Planner가 경로를 내고, 높이 표본에서 "이 로봇이 할 수 있는 곳"을 매기는 affordance 모델이 고른다. "나무 왼쪽으로"처럼 언어로 경로를 조종할 수도 있다. 출처: [arXiv:2510.20818](https://arxiv.org/abs/2510.20818)*

![VAMOS Fig. 2](https://arxiv.org/html/2510.20818v1/media/vamos_fig2_narrow.jpg)
*그림 — VAMOS (Fig. 2): 영상과 목표 좌표 문장을 받은 VLM이 영상 위 2D 경로 후보를 내고, 로봇마다 다른 affordance 모듈이 후보를 고른다. 같은 장면에서 Spot은 계단을, 바퀴 로봇은 경사로를 택한다. 출처: [arXiv:2510.20818](https://arxiv.org/abs/2510.20818)*

<details markdown="1">
<summary>자세히: VAMOS의 affordance 함수와 경로 고르기</summary>

**affordance 함수.** 로봇마다 $F_\pi(M, x, y, a) \in [0, 1]$을 둔다. $M$은 로봇 주변 높이 지도, $(x, y) \in [0, 1]^2$는 지도 안의 정규화한 지점, $a$는 0°부터 315°까지 45° 간격의 방향이다.
값은 저수준 정책 $\pi$가 그 지점을 그 방향으로 지나갈 확률이다. 라벨은 Isaac Lab 지형 1,000개에서 정책을 굴린 성공·실패이고, 이진 교차 엔트로피로 학습한다.
몸체마다 정책이 다르므로 $F$도 다르다.

**경로 고르기.** VLM이 낸 후보 $\tau_1, \dots, \tau_K$를 높이 지도 좌표로 옮긴다. 후보는 온도 0.1로 뽑는다. 경로 점수는 경로 위 affordance의 최솟값이다.

$$ F(\tau_k) = \min_{(x_i, y_i, a_i) \in \tau_k} F_\pi(M, x_i, y_i, a_i) $$

가장 높은 것을 고르거나, 온도 $\beta$의 softmax $p_k \propto \exp(F(\tau_k) / \beta)$로 뽑는다. 가장 위험한 한 점이 경로 전체를 대표하므로, 한 곳이라도 못 가는 경로는 버려진다.

**travplan과 겹치는 자리.**
- 최솟값 점수는 travplan의 "경로 위 한 칸이라도 치명이면 실패" 판정과 같은 꼴이다(MPPI의 치명 판정, Planner D 표본의 치명 검사).
- 다른 점은 점수의 출처다. travplan의 cost는 경사·단차·거칠기로 손으로 정한 기하 값이라, 어떤 Controller와 plant가 따라가는지 모른다. VAMOS의 점수는 실제 저수준 정책을 굴린 결과다.
- 방향 조건도 다르다. travplan의 cost는 칸마다 하나라 방향을 모른다. 스워브 plant에는 모듈 조향 한계(±56.2°)가 있고 경사를 가로지르는지 오르는지에 따라 미끄럼이 다르므로, 방향을 넣을 이유가 있다.

</details>

**travplan에 주는 것.** ==Planner의 후보를 "이 로봇과 이 Controller로 갈 수 있는가"로 고르는 층이다.==
- TP-0150–0152에서 plant가 갈 수 있는 곳을 바꿨다. 레벨 3 경사로는 plant 로봇이 `mppi_plant_lag`로 90번 중 1번만 지나간다(설계 한계). 그런데 TravMap cost는 이것을 모른다.
  VAMOS처럼 plant + Controller를 굴린 성공 여부로 affordance를 배우면, Planner(Planner D 표본 선택, Guidance 경로)가 처음부터 그 경사로를 피할 수 있다.
- 예측 모델 계층(TP-0125 메쉬 시뮬레이터, TP-0126 학습 FDM)의 라벨을 정하는 방법이기도 하다. "저수준 정책이 성공했는가"라는 이진 라벨만으로 장애물 시험의 성공률이 3배가 됐다.
- VLM 부분(1 Hz)은 이 절의 결론대로 위층에만 쓴다.

**Can Vision Foundation Models Navigate? — 성공률 뒤에 숨은 충돌**([arXiv:2603.25937](https://arxiv.org/abs/2603.25937), 2026-03). GNM, ViNT,
NoMaD, NaviBridger, CrossFormer를 로봇 2종과 실내외 환경 5곳에서 zero-shot으로 평가했다. 성공률에 더해 경로 지표, 목표 인식 점수,
영상 교란(모션 블러, 햇빛 번짐)에 대한 강건성을 쟀다. 세 가지 체계적 한계가 드러났다. diffusion과 transformer 모델도 충돌이 잦아 기하
이해가 약하다. 비슷하게 생긴 다른 장소를 구별하지 못해 반복적인 환경에서 목표를 잘못 짚는다. 분포가 바뀌면 성능이 떨어진다.

<details markdown="1">
<summary>자세히: VLA의 행동 표현, 이산 토큰과 flow matching</summary>

**이산 토큰(OpenVLA).** 행동의 각 차원을 학습 데이터 1–99 백분위 사이에서 균등한 256구간으로 나누고, 구간 번호를 언어 토큰으로 예측한다.
min–max 대신 백분위를 써서 이상치 행동이 구간을 넓히는 것을 막았다. 언어 모델을 거의 그대로 쓸 수 있지만, 연속 행동의 정밀도는 구간
폭에 묶인다.

**flow matching(π0).** 앞으로 $H = 50$스텝의 행동 묶음 $\mathbf A_t = [\mathbf a_t, \dots, \mathbf a_{t+H-1}]$을 관측 $\mathbf o_t$ 조건으로 생성한다.
잡음 $\epsilon$과 행동 사이를 직선으로 잇는 경로 위 점 $\mathbf A^\tau_t = \tau \mathbf A_t + (1 - \tau)\epsilon$에서 속도장 $\mathbf A_t - \epsilon$을 맞힌다(배경 0.6).

$$ L^\tau(\theta) = \mathbb E\, \big\lVert \mathbf v_\theta(\mathbf A^\tau_t, \mathbf o_t) - (\mathbf A_t - \epsilon) \big\rVert^2 $$

학습 때 $\tau$는 잡음이 큰 쪽을 강조하는 베타 분포에서 뽑는다. 추론은 잡음에서 시작해 Euler 적분 $\mathbf A^{\tau + \delta}_t = \mathbf A^\tau_t + \delta\, \mathbf v_\theta(\mathbf A^\tau_t, \mathbf o_t)$을 $\delta = 0.1$로 10번 한다.
관측 부분의 attention key와 value는 한 번만 계산해 캐시하고, 스텝마다 행동 토큰만 다시 계산한다.

**언어로 된 중간 행동(NaVILA).** VLA는 "앞으로 75 cm"처럼 거리와 방향을 담은 문장을 낸다. 몸체에 맞는 보행 정책이 그것을 실행하므로,
같은 VLA를 Go2, H1, Booster T1에 그대로 썼다.

**travplan에 주는 것.** Planner D는 π0와 같은 flow matching 규칙(속도장 $\mathbf x_1 - \mathbf x_0$, Euler 10스텝)을 쓴다. 차이는 조건이다.
π0는 VLM 토큰을, Planner D는 TravMap 크롭, subgoal, 현재 속도를 조건으로 받는다. π0의 50스텝 행동 묶음은 Planner D의 4초(40스텝) 제어
변화율 열에 해당한다. 잡음이 큰 $\tau$를 강조하는 샘플링은 Planner D 학습에 바로 시험할 수 있는 요령이다.

</details>

**TacitVLA — 추론 문장은 학습 목표로만 쓰고, 행동은 그 문장을 기다리지 않는다**([arXiv:2610.17540](https://arxiv.org/abs/2610.17540), 2026-10, NVIDIA·NYU·UC Berkeley·JHU·Stanford, [프로젝트](https://tacitvla.github.io/), 코드 공개 없음).
행동 전에 장면 설명이나 계획을 문장으로 쓰는 추론 VLA는 성능이 좋지만, 행동이 그 문장의 자기회귀 생성을 기다려야 한다. 이 논문의 LIBERO와 주행 정책에서는 이 생성이 호출당 지연의 53–70 %였다.
==TacitVLA는 행동 전문가가 추론 문장을 보지 못하게 attention 칸 하나만 가린다. 그래도 문장을 보는 모델과 성공률이 같고, 지연은 추론 없는 모델과 같다.==
추론의 이득이 "생성된 문장을 읽어서"가 아니라 "문장을 맞히도록 학습해 backbone 표현이 좋아져서" 온다는 뜻이다.
조작 벤치마크 셋(RoboMME, RMBench, LIBERO)과 자율주행 폐루프(PhysicalAI-AV, AlpaSim)에서 같은 결론을 냈다. 모두 시뮬레이션이고 실물 로봇 실험은 없다.

![TacitVLA 개념도](https://tacitvla.github.io/static/images/concept.webp)
*그림 — TacitVLA (Fig. 1 왼쪽): 시각-언어 backbone이 추론 문장 $r_t$를 내고 flow matching 행동 전문가가 행동 묶음 $a_t$를 낸다. Explicit Reasoning은 행동 전문가가 $r_t$를 보고, TacitVLA는 그 칸을 가린다(초록 ×). 기억 과제에서는 $r_t$가 다음 호출의 장부 $M_{t+1}$에 들어간다. 출처: [arXiv:2610.17540](https://arxiv.org/abs/2610.17540)*

<details markdown="1">
<summary>자세히: TacitVLA의 마스크·지연 식·결과와 한계, 장부·주행 예시, 추론 VLA 관련 연구 표, travplan에 주는 것</summary>

**구조.** 최근 추론 VLA가 쓰는 꼴(π0.5, Alpamayo-R1)을 그대로 쓴다. 시각-언어 backbone과 flow matching 행동 전문가가 무게는 따로 두고 attention 하나를 나눠 쓴다(Mixture-of-Transformers). 둘을 함께 학습한다.

$$ \mathcal L = \mathcal L_\text{flow-matching}(a_t) + \lambda\, \mathcal L_\text{cross-entropy}(r_t, \tilde a_t) \tag{1} $$

$r_t$는 추론 문장이고, $\tilde a_t$는 같은 행동 묶음을 토큰으로 바꾼 보조 목표다(조작은 FAST+, 주행은 궤적 토큰). 행동은 flow matching 쪽만 낸다(π0.5와 같은 방식). $\lambda$는 0.001–1.0이다.

**세 정책은 attention 마스크 칸 하나만 다르다.** 학습 순서, 데이터, 프롬프트, 최적화기를 모두 고정했다.

| 정책 | 행동 전문가가 보는 것 | 배포 때 |
|---|---|---|
| No Reasoning | 맥락 $c_t$ (추론 문장 없이 학습) | 문장 생성 없음 |
| Explicit Reasoning | $c_t$와 $r_t$: $\pi(a_t \mid c_t, r_t)$ | $r_t$를 다 생성한 뒤 행동 |
| TacitVLA | $c_t$만: $\pi(a_t \mid c_t)$ | 기억 과제가 아니면 생성 안 함. 기억 과제면 실행 중에 생성 |

TacitVLA와 No Reasoning을 비교하면 "추론 지도가 표현을 바꾼 효과"가 나온다. TacitVLA와 Explicit을 비교하면 "생성된 문장을 읽는 효과"가 나온다.
배포 때 Explicit의 $r_t$도 $c_t$에서만 생성되므로, 문장을 읽는 경로는 정보가 아니라 계산만 더한다.

![TacitVLA Fig. 2](assets/figs/tacit_fig2.webp)
*그림 — TacitVLA (Fig. 2): (a) 학습 순서. backbone은 추론 문장과 토큰화한 행동을 cross-entropy로, 행동 전문가는 행동 묶음을 flow matching으로 배운다. (b) attention 마스크. 두 정책은 행동 행이 $r_t$ 열을 보느냐 하나만 다르다. (c) 배포. 기억 과제에서 TacitVLA는 행동을 먼저 내고 장부 문장은 실행하는 동안 만든다. 출처: [arXiv:2610.17540](https://arxiv.org/abs/2610.17540)*

**지연 식.** $T_\text{action}$은 영상 인코딩, 프롬프트 prefill, 잡음 제거를 합한 시간이다. $T_\text{reason}$은 문장 생성 시간이고, $T_\text{exec}$는 받은 행동 묶음을 다 실행하는 데 걸리는 실행 창이다.
호출당 지연은 No Reasoning이 $T_\text{action}$, Explicit이 $T_\text{action} + T_\text{reason}$이다. 기억 과제에서 TacitVLA는 다음과 같다.

$$ T_\text{action} + \max(0,\ T_\text{reason} - T_\text{exec}) \tag{4} $$

==문장 생성이 실행 창 안에 끝나면 지연이 늘지 않는다.== 실험에서는 모든 호출에서 창 안에 끝났다. 생성에는 창의 최대 23 %가 들었다.

**결과**(성공률 %, 평가 seed 3개의 평균 ± 표준편차, H100 한 장에서 잰 지연).

| 벤치마크(종류) | No Reasoning | Explicit | TacitVLA | 지연 ms(No / Explicit / Tacit) |
|---|---|---|---|---|
| RoboMME Counting만 학습(기억) | 79.0 ± 1.0 | 86.7 ± 2.0 | **89.5 ± 1.3** | 127 / 220 / 127(16과제 정책으로 잰 값) |
| RoboMME 16과제 전체(기억) | 46.5 ± 0.9 | 45.8 ± 1.5 | **48.1 ± 1.0** | — |
| RMBench 4과제 평균(기억) | 60.4 ± 1.5 | 77.0 ± 1.9 | **77.5 ± 1.1** | 162–170 / 236–294 / 169–171 |
| LIBERO 표준(비기억) | 98.5 ± 0.3 | 98.1 ± 0.4 | 98.6 ± 0.3 | 147 / 495 / 147 |
| LIBERO-Plus 교란(비기억) | 67.6 ± 0.4 | **73.5 ± 0.3** | 72.9 ± 0.3 | 147 / 497 / 147 |
| AlpaSim 폐루프 장면 점수(주행) | 46.4 ± 2.2 | 52.3 ± 1.4 | **52.5 ± 0.3** | 127 / 269 / 127 |

- 이전 공개 최고와 비교하면 RoboMME 전체 48.1(이전 44.5), Counting 82.7(이전 66.8), RMBench 77.5(이전 WLA-0 56.5)다.
- AlpaSim 52.5는 Alpamayo-R1(10B, 카메라 4대)의 55.0에 2.5점 모자란다. TacitVLA는 3.9B에 앞 카메라 2대다.
- LIBERO-Plus에서 추론 지도의 이득이 가장 큰 교란은 로봇 초기 자세 변화였다(+10.2점).
- 주행 정책은 가속도와 곡률을 내고, unicycle 모델로 적분해 6.4 s 궤적을 만든다. AlpaSim은 100 ms마다 다시 계획한다.

![TacitVLA Fig. 1 오른쪽](assets/figs/tacit_fig1r.webp)
*그림 — TacitVLA (Fig. 1 오른쪽): 가로축은 호출당 지연(ms), 세로축은 성공률(%)이다. 회색은 No Reasoning, 파랑은 Explicit Reasoning, 초록은 TacitVLA다. 위는 RoboMME Counting 과제, 아래는 LIBERO-Plus다. 초록 점은 회색 점과 같은 가로 위치(같은 지연)에서 파랑 점의 높이(같은 성공률)까지 올라가 있다. 출처: [arXiv:2610.17540](https://arxiv.org/abs/2610.17540)*

![TacitVLA Fig. 3](assets/figs/tacit_fig3.webp)
*그림 — TacitVLA (Fig. 3): 벤치마크별 호출당 지연. 회색은 No Reasoning, 파랑과 노랑은 Explicit Reasoning의 행동 경로와 문장 생성, 초록은 TacitVLA다. Explicit은 1.4–3.4배 늦고, TacitVLA는 모든 곳에서 No Reasoning과 같다. 출처: [arXiv:2610.17540](https://arxiv.org/abs/2610.17540)*

**읽는 법.**
- **기억 과제의 큰 이득은 장부에서 온다.** RMBench Press Button은 No Reasoning 7.7, TacitVLA 74.3이다. 몇 번 눌렀는지가 장부에만 있기 때문이다. 다른 세 과제는 세 정책이 1점 안이다.
  즉 RMBench에서 "추론 지도가 표현을 바꾼 효과"와 "장부를 가진 효과"가 섞여 있다. 논문도 기억 과제의 No Reasoning이 둘을 함께 잰다고 적었다.

![TacitVLA Fig. 5](assets/figs/tacit_fig5.webp)
*그림 — TacitVLA (Fig. 5 위쪽): RMBench Press Button에서 TacitVLA가 만든 장부다. 지시는 "탁자의 왼쪽 숫자만큼 왼쪽 버튼을, 오른쪽 숫자만큼 가운데 버튼을 누른 뒤 오른쪽 버튼으로 확정하라"다. 칸마다 아래 글이 그 호출에서 장부에 더한 문장이다. 윗줄(1, 3)은 '왼쪽 1번, 가운데 1·2·3번, 확정'으로 성공했다. 아랫줄(3, 4)은 장부에 가운데 버튼 세 번째 항목이 빠져 있고, call 9와 call 46에서 확정 버튼을 거듭 누르지만 눌림이 인식되지 않아 실패했다(원문은 이 실패를 실행 오류로 분류한다). 누른 횟수가 화면에는 남지 않고 장부에만 있다는 것이 보인다. 출처: [arXiv:2610.17540](https://arxiv.org/abs/2610.17540)*
- **표현 효과만 보이는 곳은 비기억 과제다.** LIBERO-Plus(+5.3)와 AlpaSim(+6.1)이다. LIBERO 표준은 98 %대로 포화돼 차이가 없다.
- **RoboMME의 $\lambda$는 정책마다 세 값 중 가장 좋은 것으로 보고했다.** 별도 검증 셋으로 고른 것이 아니다. 대신 여섯 설정 모두에서 TacitVLA가 No Reasoning보다 높았다(Table 11).
- **안전 지표는 한쪽으로 기울지 않는다.** AlpaSim의 자기 과실 충돌은 Explicit 5.5 ± 0.5, TacitVLA 6.7 ± 0.3, No Reasoning 6.9 ± 1.6이다. 장면 점수는 같아도 TacitVLA의 과실 충돌이 Explicit보다 1.2점 많다.
- **127 ms는 AlpaSim의 계획 주기 100 ms보다 길다.** 이 논문의 지연은 H100 한 장, bf16, CUDA graph 기준이다.
- 주행은 비공개 데이터(추론 라벨이 붙은 380만 사건)로 학습했다. 코드와 가중치는 공개하지 않았다.
- **배포 때 생성하지 않는 문장도 해석에 쓸 수 있다.** TacitVLA는 행동이 문장을 기다리지 않을 뿐, 같은 backbone으로 문장을 따로 생성할 수 있다. 아래 그림은 그렇게 뽑은 주행 문장이다.

![TacitVLA Fig. 8](assets/figs/tacit_fig8.webp)
*그림 — TacitVLA (Fig. 8 위쪽): PhysicalAI-AV 공개 분할의 폐루프 두 장면에서 TacitVLA가 호출마다 낸 인과 사슬 문장이다. 윗줄(성공)은 고속도로에서 느린 트럭을 앞질러 차로를 바꾸고 앞차와 거리를 둔다. 아랫줄(실패)은 주차 차량으로 좁아진 시내 도로에서 차로를 바꾸고, 횡단 차량에 속도를 줄이고, 정지 뒤 우회전한다. 마지막 칸은 직진 적신호에 속도를 줄인다는 문장이다. 출처: [arXiv:2610.17540](https://arxiv.org/abs/2610.17540)*

**관련 연구: 추론 문장을 어디에 두는가.** 추론 VLA는 세 갈래로 나뉜다. 행동 전에 문장을 생성하고 행동이 그것을 읽는 갈래, 그 지연을 줄이는 갈래, 문장을 학습 목표로만 쓰는 갈래다. TacitVLA는 셋째 갈래다.
아래 표의 내용은 각 논문의 초록과 TacitVLA 2절에서 확인했다. 지연 수치는 논문마다 GPU와 기준이 달라 서로 비교할 수 없다.

| 연구 | 추론 문장을 어떻게 쓰나 | 배포 때 행동이 문장을 기다리나 | 보고한 속도·지연 | 공개 |
|---|---|---|---|---|
| ECoT([arXiv:2407.08693](https://arxiv.org/abs/2407.08693), CoRL 2024) | 계획, 부분 과제, 동작, 물체 상자, 말단 위치를 차례로 쓴 뒤 행동 | 예 | ECoT-Lite가 잰 값으로 추론 정책 0.3–0.5 Hz, 같은 구조의 추론 없는 정책 3–4 Hz(같은 GPU) | 프로젝트 페이지 |
| π0.5([arXiv:2504.16054](https://arxiv.org/abs/2504.16054), CoRL 2025) | 부분 과제 문장을 먼저 예측하고 행동 전문가가 그것을 본다 | 예. TacitVLA는 부분 과제 추론을 끄고 돌린 π0.5를 셋째 갈래의 예로 든다(문장을 보도록 학습한 체크포인트에서 끔) | 확인하지 못했다 | openpi(B.6b의 π0 카드) |
| Alpamayo-R1([arXiv:2511.00088](https://arxiv.org/abs/2511.00088)) | 주행 인과 사슬(Chain of Causation) 문장 뒤 diffusion 궤적 디코더 | 예 | 차량 시험 99 ms | 가중치·추론 코드(B.12.1) |
| DeepThinkVLA([arXiv:2511.15669](https://arxiv.org/abs/2511.15669), COLM 2026) | 문장과 행동을 서로 다른 디코딩으로 내고 결과 기반 최적화 | 예 | TacitVLA 인용으로 추론 없는 구조와의 차이를 1.4배로 줄임 | [코드](https://github.com/OpenBMB/DeepThinkVLA). TacitVLA의 LIBERO 추론 라벨이 이 논문 것이다 |
| WLA([arXiv:2606.05979](https://arxiv.org/abs/2606.05979)) | 부분 과제 문장, 부분 목표 영상, 행동을 함께 예측. 부분 과제가 장부가 된다 | 예(TacitVLA 표현으로 "행동이 장부를 기다린다") | 확인하지 못했다 | RMBench 이전 최고 56.5 % |
| OneTwoVLA([arXiv:2505.11917](https://arxiv.org/abs/2505.11917), ICLR 2026) | 중요한 순간에만 명시적으로 추론하고, 그 밖에는 가장 최근 추론을 조건으로 행동 | 추론할 때만 | 확인하지 못했다 | 확인하지 못했다 |
| Fast ECoT([arXiv:2506.07639](https://arxiv.org/abs/2506.07639), ICRA 2026) | 재학습 없이 고수준 추론을 캐시해 재사용하고, 단계를 병렬로 생성하고, 비동기 스케줄러로 행동과 분리 | 일부. 낡은 추론을 쓸 수 있다 | 초록 기준 지연 최대 7.5 % 감소 | 확인하지 못했다 |
| ThinkAct([arXiv:2507.16815](https://arxiv.org/abs/2507.16815), NeurIPS 2025), Fast-ThinkAct([arXiv:2601.09708](https://arxiv.org/abs/2601.09708), CVPR 2026) | 추론 계획을 시각 계획 잠재로 압축해 행동 모델에 준다. Fast-ThinkAct는 교사에서 증류한 짧은 잠재 추론을 쓴다 | 잠재를 기다린다 | Fast-ThinkAct는 최신 추론 VLA보다 지연 최대 89.3 % 감소 | 프로젝트 페이지 |
| 두 시스템: HiRT([arXiv:2410.05273](https://arxiv.org/abs/2410.05273), CoRL 2024), Fast-in-Slow([arXiv:2506.01953](https://arxiv.org/abs/2506.01953)), Helix | VLM을 낮은 주기로 돌리고 빠른 제어기가 그 출력을 조건으로 쓴다 | 아니오. 대신 앞 관측에서 나온 출력을 쓴다 | 제어기 주기가 따로 있다 | Helix는 회사 발표 |
| ECoT-Lite([arXiv:2505.08243](https://arxiv.org/abs/2505.08243), CoRL 2025) | 추론 사전학습과 추론 dropout 레시피 | 아니오(레시피에 따라) | 표준 로봇 추론보다 3배 빠름, LIBERO-90 최고 | 확인하지 못했다 |
| VLA-OS([arXiv:2506.17561](https://arxiv.org/abs/2506.17561), NeurIPS 2025) | 계획 표현과 방식을 같은 구조에서 바꿔 가며 비교한 계열. 암묵 계획 변형이 셋째 갈래다 | 변형에 따라 | 확인하지 못했다 | 확인하지 못했다 |
| ZR-0([arXiv:2606.30552](https://arxiv.org/abs/2606.30552)) | 조밀한 ECoT 감독. ==행동 전문가가 프롬프트 특징만 보게 하는 attention 마스크==로 배포 때 ECoT 생성을 건너뛴다 | 아니오 | 확인하지 못했다 | [코드·체크포인트](https://github.com/RUCKBReasoning/ZR-0) |
| ERVLA([arXiv:2606.03784](https://arxiv.org/abs/2606.03784)) | 추론 dropout으로 CoT를 표현을 만드는 감독으로만 쓴다 | 아니오 | LIBERO-Plus 86.9 %(TacitVLA와 설정이 다르다) | [프로젝트](https://taoshuaiz.github.io/ERVLA/)(코드·데이터·체크포인트) |
| Fast-WAM([arXiv:2603.16666](https://arxiv.org/abs/2603.16666)) | 추론 문장 대신 미래 영상. 영상 공동 학습은 두고 시험 때 미래 생성은 뺀다 | 아니오 | 190 ms, 생성하는 WAM보다 4배 넘게 빠름 | 프로젝트 페이지 |
| MemoryVLA([arXiv:2508.19236](https://arxiv.org/abs/2508.19236), ICLR 2026) | 문장 대신 지각·인지 잠재 토큰을 기억 은행에 쌓는다 | 해당 없음(문장 없음) | 확인하지 못했다 | 프로젝트 페이지 |

**표를 읽는 법.**
- ==TacitVLA의 마스크는 새 발명이 아니다.== ZR-0도 행동 전문가가 추론 토큰을 보지 못하게 가려 같은 효과를 냈다. ECoT-Lite와 ERVLA도 추론을 학습 목표로만 쓴다.
  TacitVLA가 더한 것은 통제다. 학습 순서, 데이터, 프롬프트, 최적화기를 고정하고 마스크 칸 하나만 바꿨다. 원문은 앞선 연구가 명시 추론 짝과 비교하지 않았거나(ZR-0), 행동 디코딩(ERVLA)이나 데이터 혼합(ECoT-Lite)을 함께 바꿨다고 적는다.
- **두 결론이 조금 갈린다.** ECoT-Lite는 문장 생성 학습이 표현을 좋게 하고, 문장을 읽는 것은 그 표현을 행동에 쓰는 데 돕는다고 적었다. TacitVLA는 읽는 경로 없이도 같은 성공률을 냈다. 원문은 이 차이의 원인을 따로 분석하지 않았다.
- **기억은 셋째 갈래에서 처음 다뤘다.** 장부(WLA)나 최근 추론(OneTwoVLA)을 기억으로 쓰는 정책은 행동이 문장을 기다린다. TacitVLA는 장부 형식은 그대로 두고 생성 시점만 실행 창으로 옮겼다(식 4).
- **추론 문장 말고 미래 영상에서도 같은 결론이 나왔다.** Fast-WAM은 미래 영상 예측의 이득이 시험 때 생성이 아니라 학습 때 표현에서 온다고 보였다. 다른 보조 목표에서도 같은 결론이 날 수 있다는 근거이고, 아래 1번 실험의 근거이기도 하다.
- 이어서 행동을 실행하는 동안 다음 묶음을 만드는 RTC(인식 문서 A.8)는 TacitVLA의 식 (4)와 같은 실행 창을 쓴다. RTC는 행동 묶음을, TacitVLA는 장부 문장을 그 창 안에서 만든다.

**travplan에 주는 것.**
1. **Planner D에 보조 목표를 더하는 값싼 실험이 생긴다.** Planner D(`travplan/planners/learned/flow_model.py`)는 flow matching 손실 하나로만 학습한다. TacitVLA의 결론은 "배포 때 쓰지 않는 보조 목표도 encoder 표현을 바꿔 성공률을 올린다"이다.
   TravMap 크롭 encoder에 보조 머리를 달아 치명 셀 마스크나 step 지도를 맞히게 하면, 추론 비용(3.4 ms)은 그대로 두고 표현만 바꿀 수 있다. 판정은 2층 짝 비교로 한다.
2. **식 (4)는 Planner와 Controller의 시간 분담과 같은 꼴이다.** Controller가 받은 궤적을 실행하는 동안 Planner가 다음 계획을 만들면, 계획 시간이 실행 창을 넘는 만큼만 지연이 된다.
   느린 의미 층(VLM이 정하는 목표, B.6b 결론)을 붙일 때도 이 식으로 예산을 잡는다.
3. **추론 문장을 남기는 기억은 보도 내비에도 쓸 수 있다.** "이미 지나친 교차로", "막혀 있던 연석 경사로" 같은 기록은 지금 관측에 없는 정보다. RMBench Press Button처럼 기록 없이는 풀 수 없는 과제를 travplan 시나리오로 만들 수 있는지가 먼저다.
4. **안전 지표는 따로 본다.** 장면 점수가 같아도 과실 충돌이 늘 수 있다. travplan 규칙(치명 실패가 하나라도 늘면 기본값으로 채택하지 않음)이 이런 경우를 걸러 낸다.

</details>

**travplan에 주는 의미.** ==VLA는 Planner를 대체하지 않고, Planner 위에서 목표와 중간 행동을 정하는 층으로 쓴다.== 실제 평가에서 시각
내비 기반 모델은 충돌이 잦았다. NaVILA도 VLA와 보행 정책을 두 층으로 나눴다. Uni-NaVid의 5 Hz는 travplan 시뮬과 Controller의 제어 주기(0.1 s)보다 느리다. 그래서
travplan에서는 VLM·VLA가 "어느 보도로, 어디까지"를 정하고, Planner D와 Controller가 기하와 시간을 맡는다(A.10의 PIVOT 구조와 같다).
CityWalker의 웹 영상 라벨링은 보도 장면 데이터를 싸게 얻는 방법이라, Planner 학습 데이터를 실제 보도 분포로 넓힐 때 참고한다.
이 분담이 옳다는 것을 수치로 보인 것이 B.6c다. VAMOS도 위층 VLM과 아래층 몸체 판단을 나눠 실제 코스에서 90 %를 냈다(NaVILA 10 %).

#### UrbanVLA: 길 안내 앱의 경로점을 영상과 맞춰 보며 궤적을 낸다

**UrbanVLA**([arXiv:2510.23576](https://arxiv.org/abs/2510.23576), 2025-10, Peking University·Galbot 등,
ICRA 2026(저자 저장소 표기), [프로젝트](https://pku-epic.github.io/UrbanVLA-Web/), [코드](https://github.com/GalaxyGeneralRobotics/UrbanVLA))는 소비자 길 안내 앱의 경로점을 조건으로 받아 도시 보도를 수백 미터 가는 VLA다.
지도 경로점은 실제 보도와 기하적으로 어긋난다. 이 모델은 그 어긋남을 영상과 맞춰 보며 궤적을 낸다.

입력은 앞 40 m 경로를 2 m 간격으로 다시 뽑은 20점과 "30 m 뒤 우회전" 같은 회전 안내문, 그리고 앞·좌·우·뒤 카메라 넷의 최근 영상이다.
내비 기반 모델 NavFoM에서 출발해 DINOv2·SigLIP 인코더, Qwen2 언어 모델, MLP 행동 머리로 궤적을 낸다. 학습은 두 단계다.
첫 단계는 지도 학습이다. MetaUrban 시뮬의 PPO 전문가 궤적과 웹 영상(Sekai)을 쓴다. 궤적에 잡음을 넣고 다시 뽑아 "어긋난 경로 지시"를 만드는 HTL(heuristic trajectory lifting)이 핵심이다.
둘째 단계는 오프라인 RL(IQL)이다. 시뮬 2,400 에피소드(약 40시간)와 베이징 원격조종 약 8시간을 섞고, 보상은 완주 0.5, 충돌 −1, 경로 이탈 −1이다.
MetaUrban PointNav 시험 성공률은 94%(LiDAR PPO 66%)다. RL 단계는 SocialNav 보지 않은 장면 성공률을 82%에서 88%로 올렸다.
HTL은 시뮬과 실물에서 반대로 움직였다. 시뮬 SocialNav 시험 성공률은 HTL을 넣으면 93%에서 89%로 내려갔고, 실물 60 m C자 보도 경로의 완주율은 42%에서 100%로 올랐다(10번).
초록은 "SocialNav에서 강한 기준선보다 55% 이상 높다"고 적었다. 표에서 SocialNav 시험의 최고 기준선은 IQL 36%이고 UrbanVLA는 91%라, 맞는 해석은 상대 비율이 아니라 55점 차이다. Go2에서 원격 RTX 4090으로 2 Hz로 돌렸고, 궤적은 기존 로컬 Planner가 실행했다.

**travplan에 주는 것.** 배달로봇의 전역 경로도 소비자 지도에서 온다. travplan Planner D는 Guidance 경로의 subgoal을 조건으로 받는데, 지금 그 경로는 같은 좌표계의 belief 지도에서 나온다(`travplan/eval/runner.py`의 `guidance.compute(belief_p, ...)`). 그래서 지도 정합이나 위치 오차로 인한 어긋남이 없다.
HTL처럼 학습 때 경로에 잡음을 넣고 다시 뽑는 것은 B.9 Path-conditioned RL의 "일부러 나쁜 경로로 학습"과 같은 처방이다. 실물로 가기 전에 Planner D의 route 조건에 이 증강을 넣는다.
2 Hz VLA는 Controller 주기(0.1 s)보다 훨씬 느리므로, 위 결론대로 VLA는 위층에만 둔다.

![UrbanVLA Fig. 1](https://arxiv.org/html/2510.23576v2/UrbanVLA-Pipeline.png)
*그림 — UrbanVLA (Fig. 1): 시뮬과 웹 영상으로 지도 학습한 뒤, 시뮬과 실물을 섞은 자료로 오프라인 RL 미세 조정을 하는 두 단계 파이프라인. 출처: [arXiv:2510.23576](https://arxiv.org/abs/2510.23576)*

#### WayTrace: 웹 지도 길 안내를 한 마디 명령으로 바꾸고, 영상 위에 그린 길을 RL 정책이 따라간다

**WayTrace는 웹 지도의 길 안내를 VLM이 한 마디 명령으로 바꾸고, 학습한 예측기가 그 길을 카메라 영상 위에 그리면, RL 정책이 그 길을 따라간다**([arXiv:2611.05129](https://arxiv.org/abs/2611.05129), 2026-11, ETH RSL). 카드는 ETH RSL 계보의 B.14.3에 있다.
UrbanVLA(위)가 경로점 잡음을 학습으로 견딘다면, WayTrace는 경로를 좌표로 주지 않는 쪽이다.

#### 조작용 VLA 넷과 ACT를 이동 내비에 미세 조정했다: 영상만으로는 안전 과제를 거의 못 푼다

**VLA 이동 내비 벤치마크**([arXiv:2611.38808](https://arxiv.org/abs/2611.38808), 2026-11, Nokia Bell Labs)는 조작용으로 만든 VLA 넷(GR00T N1.6, π0.5, OpenVLA-OFT, SmolVLA)과 ACT를
같은 이동 내비 자료로 미세 조정해 비교했다. ==결론은 "적응은 되지만 일반화는 좁다"이고, 가장 나은 GR00T N1.6도 LiDAR가 있어야 안전 과제를 절반 넘게 풀었다.== 코드와 자료의 공개는 확인하지 못했다.

**동작 방식.** Gazebo(ROS 2 Humble)에 다섯 범주(C1–C5)의 과제를 만들었다. 기본 움직임, 조합한 내비, 센서를 일부 끈 안전 제약 내비 등이고, 분포 안(ID)과 분포 밖(OOD) 변화를 따로 잰다.
입력은 1인칭 RGB, 13차원 주행 거리계, 언어 지시이고, 깊이와 2D LiDAR를 선택으로 더한다. 출력은 선속도와 각속도이고, 20 Hz 폐루프로 돈다.
안전 제약 범주(C5)의 ID 성공률은 GR00T가 RGB 8 %, RGB-깊이 30 %, RGB-깊이-LiDAR 58 %다. π0.5는 깊이를 더하면 15 %에서 30 %로 올랐다가 LiDAR까지 더하면 8 %로 떨어졌고, OpenVLA-OFT는 세 설정 모두 0 %였다.
장면·카메라·시작 자세 같은 시각 변화에서는 GR00T가 대략 70 % 위를 지켰다. 학습에 없던 숫자 명령은 어느 모델도 일반화하지 못했고, 학습한 궤적보다 긴 거리를 시키면 GR00T의 오차가 커졌다.
실물은 Kelo Robile 기반 로봇에서 GR00T 정책으로 목표 내비 세 번을 정성적으로만 보였다.

**travplan에 주는 의미.** B.6b의 결론(VLA는 Planner 위층)을 VLA 쪽에서 직접 잰 결과다. RGB만으로 8–15 %라는 것은 기하를 명시적 표현(TravMap)으로 두는 travplan의 결정과 같은 쪽이다.
숫자 명령을 일반화하지 못한다는 결과로 보면, NaVILA식 "앞으로 75 cm" 같은 중간 행동도 그대로 믿기 어렵다. 이 벤치마크는 NaVILA 같은 VLN 모델을 시험하지 않았으므로, 이것은 travplan의 추론이다. VLA를 위층에 두더라도 거리와 좌표는 아래층(Guidance, Planner D)이 TravMap 위에서 다시 정해야 한다.
센서 조합을 바꾸면 모델 순위가 뒤집혔다(GR00T는 LiDAR로 오르고 π0.5는 LiDAR로 내렸다). 그래서 위층 VLA를 고를 때도 travplan의 실제 센서 구성(전면 LiDAR 1 + 카메라 5, TP-0060)으로 재야 한다.
수치는 모두 Gazebo의 것이고, 실물 정량 결과는 없다.

![VLA 이동 내비 벤치마크 Fig. 1](https://arxiv.org/html/2611.38808v1/fig1.png)
*그림 — VLA 이동 내비 벤치마크 (Fig. 1): 과제 범주의 예와 분포 밖 변화의 종류. 출처: [arXiv:2611.38808](https://arxiv.org/abs/2611.38808)*

#### HumiAct: 휴머노이드의 이동과 조작을 VLA 하나가 전신 동작 묶음으로 낸다

**HumiAct**([arXiv:2611.37799](https://arxiv.org/abs/2611.37799), 2026-11, USTC·Honor·Beihang University·USTB)는 세 층이다. LLM Planner가 지시를 하위 과제 문장으로 나누고, GR00T 구조(flow matching 행동 transformer)의 공유 VLA가
몸 관절·뿌리 방향·머리·손의 전신 동작 묶음을 내고, BeyondMimic 추종기가 그 참조를 50 Hz로 따라간다. 코드 공개는 확인하지 못했다.

**결과.** Isaac Lab 시뮬에서 직접 내비 15경로의 성공률이 86.7 %로 GR00T(66.7 %)보다 높다. LLM이 계획한 장애물 경로 15개에서도 53.3 % 대 33.3 %로 높지만, 충돌 비율도 46.7 % 대 26.7 %로 함께 높다(표 2).
이동과 상호작용을 잇는 32회에서 끝까지 해낸 것은 5회(15.6 %)이고, GR00T는 2회다. 학습 때만 쓰는 V-JEPA 2 교사로 영상 특징을 증류해, 추론 비용 없이 다섯 가지 영상 교란의 평균 성공률이 84.0 %(GR00T 77.3 %)다.
실물(33자유도 휴머노이드)은 기본 동작마다 세 번씩이다.

**travplan에 주는 의미.** 층 나누기가 travplan과 같다. 느린 언어 Planner, 동작 묶음을 내는 학습 정책, 빠른 추종기가 각각 Planner 위층, Planner, Controller에 해당한다.
결과를 읽는 법도 travplan의 게이트와 같아야 한다. 15경로에서 20점은 세 경로이고, 성공이 늘 때 충돌도 늘었다. 성공률 하나로는 채택을 정할 수 없고, 치명·충돌을 함께 짝 비교해야 한다(CLAUDE.md 2층 게이트).

![HumiAct Fig. 2](https://arxiv.org/html/2611.37799v1/HumiAct_Fig2.png)
*그림 — HumiAct (Fig. 2): LLM Planner의 하위 과제, 공유 VLA의 전신 동작 묶음, 동작 추종기로 이어지는 구조. 출처: [arXiv:2611.37799](https://arxiv.org/abs/2611.37799)*

#### 2026-11의 두 발표: world action model GR00T 2와 Gemini Robotics 2.5

**GR00T 2는 미래 영상과 로봇 행동을 diffusion transformer 하나로 함께 denoise하는 "world action model"이다**(NVIDIA, 2026-11-09 CoRL 발표, [NVIDIA 블로그](https://blogs.nvidia.com/blog/robotics-simulation-advancements-corl/), [연구 페이지](https://research.nvidia.com/labs/gear/gr00t-2/)).
행동 묶음을 실행하고 다시 예측하기를 되풀이하며, 로봇별 작은 머리가 출력을 모터 명령으로 바꾼다. 학습 자료는 1인칭 사람 영상 402,730시간, UMI 손잡이 시연 10,184시간, 로봇 원격조종 23,500시간이다.
대상 로봇에서 본 적 없는 50과제(22자유도 손 둘의 양팔 로봇)에서 zero-shot 평균 성공률 40 %(50과제 중 40과제에서 한 번 이상 성공), 과제당 시연 1개로 71 %, 5개로 95 %다. 공개 벤치마크가 아니라 NVIDIA 자체 시험이다.
2B 판 GR00T 2 Turbo는 RTX 5090에서 예측 한 번에 38 ms, Unitree G1의 Jetson AGX Thor에서 124 ms가 걸리고, 그 아래에서 SONIC 전신 제어기가 50 Hz로 돈다.
연구 페이지는 "코드 12월 공개"라고 적었다. 2026-12-06 현재 가중치 공개 여부와 라이선스는 확인하지 못했다. 같은 발표에서 함께 소개한 Isaac Lab 3.0(정식판 v3.0.0은 2026-10-20 릴리스)은 Newton과 PhysX를 한 과제 API로 묶었다. Isaac Sim은 선택 사항이 됐고, 쓸 때는 Isaac Sim 6.2 기준이다([릴리스](https://github.com/isaac-sim/IsaacLab/releases/tag/v3.0.0)).

**Gemini Robotics 2.5는 7월의 2판에 이은 Google DeepMind의 VLA다**(2026-11-10, [블로그](https://deepmind.google/blog/gemini-robotics-2-5-accelerates-real-world-physical-intelligence/)).
200과제에서 이전 기준보다 과제 종류에 따라 성공률이 30–100 % 높고 완료가 20–30 % 빠르다고 적었다. 공개 벤치마크는 아니다.
추론 시점 안내로 장애물 주변의 안전한 완료가 33 %, 사람 주변이 43 % 늘었다고 했고, 로봇 지시 탈옥 시험 ASIMOV-Jailbreak를 공개했다. Mercedes-Benz 공장의 부품 키팅에서 Apollo 2 휴머노이드가 96 %를 냈다.
배포는 파트너에게 진행 중이다. 안전 안내가 복잡한 환경에서 움직이는 데 도움이 된다고 적었지만, 내비 수치는 없다.

**travplan에 주는 의미.** 두 발표 모두 조작 중심이고 내비 수치가 없다. 읽을 흐름은 둘이다.
첫째, VLA의 행동 머리가 "미래 영상까지 예측하는 world model"로 옮겨 가고 있다. 위 LiteNWM이 후보의 결과를 상상해 고르는 일을 별도 모델로 했다면, GR00T 2는 그것을 정책 안에 넣었다.
둘째, 휴머노이드에서도 124 ms의 VLA 아래에 50 Hz 전신 제어기를 둔다. "VLA는 위층, 빠른 추종은 아래층"이라는 B.6b의 결론이 산업 발표에서도 그대로다.
travplan P1은 Isaac Sim 6.0과 ROS 2를 전제로 한다. Isaac Lab 3.0의 Isaac Sim 경로로 옮기려면 Isaac Sim 6.2로 올려야 한다.

### B.6c 시연 투어와 위상 그래프: 멀티모달 지시를 좌표 없이 푼다

**Mobility VLA — 긴 문맥 VLM은 목표 프레임만 고르고, 기하는 위상 그래프가 맡는다**([arXiv:2407.07775](https://arxiv.org/abs/2407.07775),
CoRL 2024, Google DeepMind, 코드 공개 없음). 앞 절의 VLA들이 영상과 지시에서 행동을 곧장 낸다면, 이 연구는 반대로 간다.
==같은 VLM이라도 waypoint를 직접 내게 하면 성공률이 0%이고, 목표 프레임 번호만 내게 한 뒤 나머지를 위상 그래프에 맡기면 90%다.==

**푸는 문제.** MINT(multimodal instruction navigation with demonstration tours)는 사람이 한 번 걸어 다니며 찍은 시연 투어 영상을 환경
사전 지식으로 주고, 문장과 사진을 섞은 지시를 따르게 한다. "이거 어디에 돌려놓아야 해?"라고 물으며 플라스틱 통을 들어 보이는 식이다.
목표를 좌표로 주지 않으므로, 지도 좌표를 받는 기존 내비게이션 인터페이스로는 표현할 수 없다.

**동작 방식.** 두 층으로 나눈다. 고수준은 Gemini 1.5 Pro다. 문맥 100만 토큰에 투어 영상 전체(약 16분, 1 Hz로 948 프레임)와 지시를 한꺼번에
넣고, 목표가 있는 **프레임 번호**를 내게 한다. 저수준은 투어에서 미리 만든 위상 그래프다. 프레임마다 COLMAP으로 6자유도 자세를 추정해
정점으로 놓고, 한 정점에서 2 m 안이면서 방향 차이가 90° 안인 정점으로 방향 간선을 잇는다. 현재 위치에서 목표 프레임까지 그래프 최단
경로를 찾고, 다음 정점으로 가는 상대 자세 $(\Delta x, \Delta y, \Delta\theta)$를 로봇 중심 좌표로 낸다.

![Mobility VLA Fig. 1](https://arxiv.org/html/2407.07775v1/mb_framework_0626_v7.png)
*그림 — Mobility VLA (Fig. 1): 시연 투어 영상과 멀티모달 지시를 긴 문맥 VLM에 넣어 목표 프레임을 고르고, structure-from-motion으로 만든 위상 지도가 그 프레임까지의 행동을 낸다. 출처: [arXiv:2407.07775](https://arxiv.org/abs/2407.07775)*

**결과.** 836 m² 사무실에서 지시 57개를 시험했다. 목표 찾기 성공률은 추론이 필요 없는 지시 80%, 추론이 필요한 지시 80%, 작은 물체 40%,
멀티모달 지시 85%였다. 목표를 옳게 찾으면 도달은 네 부류 모두 100%였다. 논문이 보고한 종단 성공률은 실제 사무실 86%, 시뮬레이션 90%로,
기준선보다 각각 26%와 60% 높다.

<details markdown="1">
<summary>자세히: 계층을 없앴을 때 무슨 일이 일어나나</summary>

**속도 차이도 크다.** VLM이 waypoint를 직접 낼 때는 스텝마다 25.90 ± 8.36초가 걸린다. 목표 프레임 번호만 내고 위상 그래프가
waypoint를 맡으면 스텝당 0.19 ± 0.047초다. 고수준 질의는 목표가 바뀔 때만 하고(질의당 10–30초), 나머지 스텝은 그래프만 돈다.

**왜 그런가.** VLM은 "저 복도 끝 프린터 옆"이라는 의미는 알지만, 그것을 몇 미터 앞 몇 도라는 양으로 바꾸지 못한다. 반면 위상 그래프는
COLMAP 자세에서 나온 기하라 거리와 방향이 정확하다. 두 능력은 같은 모델에서 나오지 않는다.

**모델 선택.** 문맥이 짧은 VLM으로는 투어 영상 948 프레임을 한꺼번에 볼 수 없다. 논문은 100만 토큰 문맥을 가진 Gemini 1.5 Pro만
쓸 만한 성공률을 냈다고 적었다.

**travplan에 주는 것.** travplan은 이미 Planner와 Controller를 나눴다. 이 실험은 그 위층에서도 같은 경계가 필요하다는 증거다.
의미를 다루는 모델에 기하까지 맡기면 두 가지를 다 잃는다.

</details>

**travplan에 주는 의미.** 배달로봇은 같은 보도 구간을 반복해서 다닌다. 한 번 성공한 주행을 투어로 삼으면 위상 그래프를 따로 만들지 않고
얻는다. 다만 이 층은 Planner D를 대체하지 않는다. 위상 그래프의 간선은 "그때 지나갈 수 있었다"만 말하고, 연석·포트홀·경사는 말하지 않는다.
공사나 주차된 차로 길이 막히면 그래프는 그대로인데 지형이 다르다. 그래서 travplan에서는 위상 그래프가 subgoal을 주고, TravMap과 Planner D가
그 구간을 실제로 지나갈 수 있는지 판단하는 분담이 맞다. 스텝당 0.19초는 Controller 주기 0.1초보다 느려서, subgoal 갱신 주기로만 쓴다.

### B.6d 보도 자율주행을 시연 로그로 배운다: MIMIC

**MIMIC — 배달로봇 원격조종 로그에서 보도 자율주행 정책을 배운다**([arXiv:2603.22527](https://arxiv.org/abs/2603.22527), 2026-03,
UCLA(He·Ma·Wu·Zhou) + **Coco Robotics**(Squicciarini)). B.6b의 CityWalker가 웹 영상으로 도시 보행을 배웠다면, 이 연구는 **실제 배달로봇
함대의 원격조종 로그**로 배운다. travplan과 같은 문제, 같은 몸체, 같은 지형이다. ==보도 micromobility를 정면으로 다룬 학습 Planner 가운데
실물 배포 지표까지 보고한 것은 지금 이것이 가장 가깝다.==

**데이터.** CoS(Coco-on-SideWalks)는 궤적 3,040개(학습 2,740, 검증 200, 시험 100), 어안 RGB 영상 약 50시간(20 Hz)이다. 미국 여러 도시에서
Coco의 바퀴 로봇 여러 대로 모았다. 입력은 어안 영상 256 × 256, GPS에서 온 위치·방향, 로봇 상태 로그(속도·각속도), 로봇 좌표계의 목표다.

**두 가지 기여.** 하나는 **다중 규모 모방**이다. 예측 지평을 $T/8$, $T/4$, $T/2$, $T$ 넷으로 나눠 층마다 지도한다($T$ = 5 Hz에서 40프레임, 즉 8초).
지평마다 K-means로 미리 만든 앵커 궤적 64개를 구조적 prior로 둔다. 짧은 지평은 보행자와의 즉각적 상호작용을, 긴 지평은 목표 지향 의도를
담당한다. 한 지평만 쓰면 모델이 지름길을 배우는 것을 막는 장치다. 다른 하나는 **교정 행동 확장**이다. 원격조종 로그에는 실수와 회복이
거의 없으므로, 정책이 자기 실수에서 돌아오는 법을 배울 수 없다. 그래서 로그를 흔들어 만든다. ViPE로 깊이를 추정해 자기 중심 점군을
복원하고, 사인 곡선 형태의 횡·종 이탈을 넣은 뒤 점군을 재투영해 그 이탈에서 본 관측을 합성한다. 그리고 각 이탈에 회복 행동을 짝지어
지도 신호로 쓴다. 센서 증강으로는 Light-A-Video 재조명 모델로 배경을 전경보다 강하게 밝기 변화시켜, 기하는 유지하면서 겉모습만 다양화한다.

**결과.** 열린 루프에서 minADE 0.071로 두 번째인 CityWalker(0.180)보다 60.6% 낮다. 실물 400 m 주행에서 목표 도달 90%(미세조정 기준선 70%),
보행자 회피 76%(29%), **사람 개입 4회 대 11회**다. 배포 실패 지표를 400 m당 개입 횟수로 잡은 점이 travplan의 성공률 지표와 다르다.

<details markdown="1">
<summary>자세히: 왜 지평을 넷으로 나누고, 왜 로그를 흔드는가</summary>

**앵커와 층별 지도.** 지평 $h \in \{T/8, T/4, T/2, T\}$마다 데이터 통계에서 K-means로 앵커 궤적 $\{\mathbf a^h_i\}_{i=1}^{64}$을 뽑는다. 모델은
지평마다 앵커에 대한 분포와 잔차를 내고, 출력은 가우시안 혼합으로 다중 모드를 담는다. 시각 backbone은 DINOv3-S이고, 입력은 5 Hz로 뽑은
과거 16프레임이다.

**교정 행동 확장.** 모방 학습의 고전적 문제는 분포 이동이다. 정책이 조금 벗어나면 그 상태는 학습 데이터에 없다. DAgger는 전문가를 다시
불러 해결하지만 실물 함대에서는 비싸다. 이 연구는 전문가 대신 **기하**를 쓴다. 관측을 점군으로 올려 두면 가상의 이탈 위치에서 본 영상을
합성할 수 있고, 원래 궤적으로 돌아오는 행동이 곧 정답이 된다. 실수 데이터를 사람 없이 만드는 방법이다.

**travplan에 주는 것.** travplan Planner D도 같은 분포 이동 문제를 갖는다. Guidance + MPPI 시연으로만 학습했고, 난이도 레벨 3과 L1 belief에서
무너진다(TP-0050, TP-0055). 그런데 travplan은 유리한 조건이 하나 있다. **관측이 영상이 아니라 TravMap이라 이탈 위치에서 본 관측을 합성하는
일이 훨씬 싸다.** 점군 재투영도 재조명도 필요 없다. 지도에서 크롭 위치를 옮기면 끝이다. TP-0055의 DAgger 대신 이 방식을 쓰면 전문가를
다시 부르지 않아도 된다.

</details>

**travplan에 주는 의미.** 세 가지를 가져올 수 있다. 첫째, **교정 행동 확장을 TravMap 크롭으로 옮기는 것**이다. 위 토글에 적은 대로 travplan은
관측 합성이 싸므로, 이탈 궤적과 회복 행동 쌍을 시연 데이터에 더하는 일이 거의 공짜다. TP-0055(L1 belief 재학습)와 TP-0050(레벨 3 실패)에
바로 쓸 수 있다. 둘째, **여러 지평을 함께 지도하는 것**이다. Planner D는 4초 지평 하나를 쓴다. 0.5초·1초·2초·4초를 층으로 나누고 지평마다
앵커를 두면, 보행자 회피 같은 짧은 반응과 우회 같은 긴 의도가 섞이지 않는다. Joint Planner의 보행자 단독 회피가 약한 문제(TP-0051)와
관련이 있다. 셋째, **평가 지표**다. 400 m당 개입 횟수는 실물 운용에서 의미가 분명하다. travplan의 TP-0038(100 m당 실패 지표)과 같은 방향이고,
이쪽이 먼저 숫자를 냈다.

다만 입력이 다르다. MIMIC은 어안 RGB로 배우고 높이를 명시하지 않는다. 연석 높이나 포트홀 깊이를 비용으로 다루지 않으므로, travplan의
2.5D 표현을 대체하지 않는다. 겹치는 곳은 표현이 아니라 **학습 방법과 평가**다.

#### S2E: 영상으로 사전학습한 내비 모델에 RL 잔차 attention을 더한다

**S2E**("From Seeing to Experiencing", [arXiv:2507.22028](https://arxiv.org/abs/2507.22028), ICLR 2026(저자 저장소 표기), UCLA(He·Ma·Wu·Zhou)·Coco Robotics(Squicciarini),
[프로젝트](https://vail-ucla.github.io/S2E), [코드](https://github.com/VAIL-UCLA/S2E))는 MIMIC과 같은 연구진이 영상 사전학습과 시뮬 RL을 잇는 방법이다.
수치는 v2(2026-06-10) 기준이다. v1과는 자료 규모와 결과가 다르다. 약 100시간 자료로 학습했고, 3DGS로 재구성한 실제 장면 벤치마크(NavBench-GS)의
장애물과 보행자 장면에서 성공률 0.51을 냈다. 2,000시간으로 학습한 CityWalker는 0.37이다.

입력은 RGB 몇 프레임과 목표점이다. 행동은 **앵커 유도 분포 정합**으로 낸다. 자료 전체에 K-means를 돌려 얻은 앵커가 가우시안 혼합의 모드가 되고,
앵커마다 점수와 속도 배율을 배운다. v2의 앵커 수는 확인하지 못했다(v1은 로봇 앞쪽에 고르게 둔 8개였다). 사전학습 자료는 SCAND, X-Mobility, COMPASS, MBRA 등이다.
RL은 PPO이고 시뮬 환경은 URBAN-SIM과 Vid2Sim에서 가져왔다. v1 기준으로는 EfficientNet-B0와 4층 transformer(약 89.4M), 256개 환경, L40S 한 장 약 15시간이다.
RL이 사전학습 지식을 덮지 않도록 **잔차 attention 모듈(RAM)**을 둔다. 사전학습한 cross-attention 블록은 얼리고, 그 복사본을 0으로 초기화한 선형층 둘로 감싸 이 경로만 학습한다.
실물 성공률은 바퀴 로봇 0.51(CityWalker 0.28, 모방만 한 S2E-BC 0.32), Go2 0.55(CityWalker 0.31, S2E-BC 0.34)다. 빈 장면의 시뮬 성공률은 0.82(CityWalker 0.66)다.

**travplan에 주는 것.** RAM은 RL 후학습이 모방 지식을 지우지 않게 하는 구조적 방법이다. TP-0138의 2단계는 curb_ramp 레벨 3 지형만으로 학습했고,
벤치마크가 24/24에서 22/24로 떨어졌다. travplan은 지금 모방 손실을 섞어(λ = 0.5) 이 위험을 막는다. 0으로 초기화한 잔차 경로만 RL로 학습하면, 학습을 시작할 때의 출력이 모방 정책과 정확히 같다.
그래서 학습 뒤 레벨 0 성적이 바뀌면 그 차이는 모두 잔차가 만든 것이다. 레벨 0 스모크 게이트는 학습을 마친 뒤에야 의미가 있다. 앵커 GMM은 DiffusionDrive와 MIMIC의 앵커와 같은 계열이다.

![S2E Fig. 3](https://arxiv.org/html/2507.22028v2/Figs/corl-pipeline-latest.png)
*그림 — S2E (Fig. 3): 앵커 query와 잔차 attention 블록, 그리고 사전학습과 RL 단계에서 각각 학습하는 부분. 출처: [arXiv:2507.22028](https://arxiv.org/abs/2507.22028)*

#### Slow Brain, Fast Planner: 늦게 오는 VLM 답을 Planner 점수에 섞는다

**Slow Brain, Fast Planner**([arXiv:2606.20458](https://arxiv.org/abs/2606.20458), 2026-06, Amazon FAR·UCLA)는 배달로봇의 빠른 학습 Planner가 후보를 내고,
클라우드 VLM이 몇 초 늦게 그중 하나를 고르는 구조다. 늦은 답을 그대로 따르면 실물 개입이 100 m당 3.49회에서 8.15회로 늘었다.
점수에 섞으면 0.87회로 줄었다. 코드 공개는 확인하지 못했다.

Planner는 S2E 계열의 앵커 Planner다. RGB 5프레임과 목표를 받아 앵커 query 64개마다 점수, 4초 20 waypoint 폴리라인, 속도 배율을 5 Hz로 낸다.
점수 상위 18개를 영상 위에 그려 VLM(실물은 Gemini 2.5 Flash Lite, 4G 클라우드)에 보낸다. 질의는 1 Hz로 응답을 기다리지 않고 흘려보낸다.
실측 왕복 지연은 중앙값 2.7초다. 늦게 온 VLM 궤적은 움직임을 보정해 현재 좌표로 옮기고, 지평을 아는 유사도로 지금 후보와 맞춘다.
Score Fusion은 이 유사도를 Planner 점수에 더한다. Probability Fusion은 두 softmax를 오래된 정도에 따라 섞는다. 오래된 정도의 가중은 지수 감쇠(시상수 5초)이고, 5초가 넘으면 보수적 폴백으로 간다.
waypoint는 pure pursuit가 추종한다. 실물은 4륜 차동 배달로봇이 캠퍼스 보도 5경로를 달렸다. 100 m당 개입은 Planner만 3.49, Score Fusion 1.31, Probability Fusion 0.87회다.
시뮬에서 Score Fusion은 VLM 지연 5초까지 성공률 80% 이상을 지켰다. 그대로 따르기(Hold)는 4초에서 0에 가까워졌다.

**travplan에 주는 것.** 구조가 `planner_df`와 같다. 빠른 학습 Planner가 후보를 내고, 느린 판정자가 고르고, 폴백이 있다. 다른 것은 판정자의 일이다.
여기서는 안전이 아니라 의미(교차로에서 어느 길로)를 판정한다. 가져올 것은 늦은 신호를 다루는 규칙이다. 늦은 판정을 현재 좌표로 옮기고, 오래된 정도로 가중하고, 시간 한계를 넘으면 폴백한다.
위 B.6b 결론대로 VLM을 Planner 위층에 붙일 때 그대로 쓴다. 100 m당 개입 지표는 TP-0038(100 m당 실패)과 같은 방향이다.

![Slow Brain, Fast Planner Fig. 1](https://arxiv.org/html/2606.20458v1/teaser.png)
*그림 — Slow Brain, Fast Planner (Fig. 1): 빠른 Planner가 동역학적으로 가능한 후보를 만들고, 느린 VLM이 그중 하나를 고른다. 출처: [arXiv:2606.20458](https://arxiv.org/abs/2606.20458)*

![Slow Brain, Fast Planner Fig. 3](https://arxiv.org/html/2606.20458v1/corl_method.png)
*그림 — Slow Brain, Fast Planner (Fig. 3): 지연된 VLM 궤적을 움직임 보정으로 현재 좌표에 옮긴 뒤, 지평을 아는 유사도로 지금 후보와 맞춘다. 출처: [arXiv:2606.20458](https://arxiv.org/abs/2606.20458)*

#### LogoNav (MBRA): 질 낮은 보도 원격조종 로그의 행동을 모델로 다시 매긴다

**LogoNav**("Learning to Drive Anywhere with Model-Based Reannotation", [arXiv:2505.05592](https://arxiv.org/abs/2505.05592), RA-L 2025, Hirose·Levine·Shah 등)는
크라우드소싱 원격조종 자료와 영상처럼 수동으로 모은 자료의 행동을, 짧은 지평의 학습 모델 전문가(MBRA)로 다시 매기거나 새로 만든다.
그렇게 고친 자료로 영상 목표나 GPS waypoint를 조건으로 받는 장거리 정책 LogoNav를 학습했다. 보지 않은 실내외 환경에서 300 m 넘게 갔고, 사족 로봇을 포함한 로봇 여러 대로 3개 대륙 6개 도시에서 평가했다.

**travplan에 주는 것.** MIMIC과 같은 질문(실물 로그를 어떻게 시연으로 쓰나)에 다른 답을 냈다. MIMIC은 이탈 상태를 기하로 합성하고, LogoNav는 행동 라벨을 모델로 고친다.
travplan이 실물 배달 로그를 Planner D 학습에 쓸 때는 사람 조종의 흔들림이 그대로 시연이 된다. 그 로그의 행동을 Guidance + MPPI 같은 모델 전문가로 다시 매기는 것이 같은 처방이다. 코드 공개는 확인하지 못했다.

---

<!-- tab: 위험 인지·로컬 내비 -->

**이 탭은 학습 Planner를 키울 때 비교 기준으로 삼거나 기법을 빌려 올 위험 인지 계획이다.** 전역 그래프, 보이지 않는 지형 상상, 정책 전환 감시, CVaR 위험처럼 층위가 서로 다르다.

**읽는 법.** B.9 첫 도식이 연구의 층위를 잡는다. 열한 편의 층위와 travplan 적용은 B.9 끝 표에 있다.

### B.9 위험 인지 경로 계획과 로컬 내비게이션

이 절은 학습 Planner를 키울 때 **비교 기준으로 삼거나 기법을 빌려 올** 연구를 모았다. 층위가 서로 다르므로 먼저 위치를 잡는다.

```
전역 경로 (비학습 기준선)                      로컬 궤적 (학습, 개발 대상)
GuidancePlanner(Dijkstra) ── 비교 ──▶ TRG-planner     Planner D(flow matching) ── 참고 ──▶ DreamFlow (관측 밖 상상)
                                      (위험 가중 그래프)                            ├──▶ NMoMa (primitive에서 시작)
                                                                                    ├──▶ Path-conditioned RL (틀린 경로에 강건)
                                                                                    └──▶ 행성 로버 AO-RRT + SCP (CVaR 위험)
Planner/Controller 분리 전체의 참고: RoM-Nav (축소 모델 → 고정 보행 제어기 위의 내비 정책)
                                     ViNL (따로 학습한 내비·보행 정책을 속도 명령으로 연결)
                                     ABS (빠른 정책 + 학습한 도달-회피 가치 감시 + 회복 정책)
```

**TRG-planner — 지형 위험을 가중한 그래프 위의 전역 경로**([arXiv:2501.01806](https://arxiv.org/abs/2501.01806), RA-L 2025, IROS 2025 oral,
KAIST Urban Robotics Lab, [코드](https://github.com/wasahaiah/TRG-planner) ★31 — ==⚠️ **Apache-2.0 + Commons Clause**로 **판매가 금지**된다==(아래 참조)). 노드에는 지형의 안정성과 도달 가능성을, 간선에는 상대적 통과 위험을 담은 **Traversal Risk Graph**를 wavefront 방식으로
넓혀 가며 만들고 계층적으로 관리한다. 그래프 최적화로 안전하면서 짧은 경로를 찾는다. ICRA 2023 Quadruped Robot Challenge 우승 팀의 전역
플래너였다. ==**가져올 것은 규모가 아니라 방향 의존성이다**(2026-10-02 정정).== 처음에는 이것을 travplan
`GuidancePlanner`를 "넓은 환경으로 키울 때의 대안"으로 적었는데, ==논문의 동기는 규모가 아니다.==
저자들이 드는 예는 *경사면을 정면으로 들어가면 안정적이고 옆으로 들어가면 불안정하다*는 것이고,
간선 가중치가 그것을 담는다 — 띠를 PCA로 타원 평면에 맞춰 종·횡 고유벡터를 중력과 내적한
$w_{ij} = \gamma R_{\text{lon}} + (1-\gamma) R_{\text{lat}}$, $R_{\text{dir}} = -e_{\text{dir}} \cdot g$다.
==같은 땅이 **지나가는 방향에 따라 다른 값**을 갖는다.==

travplan의 `GlobalGuidance`는 `cell_w = 1 + 4·cost + 0.5·σ`라는 **칸당 스칼라**라서 어느 방향으로 지나든
같다. 그런데 `GRAD_X`/`GRAD_Y`가 `TravMap`에 이미 있고 플래너는 한 번도 읽지 않는다.
`compute_features`가 slope·step·rough를 footprint로 max-pool할 때 방향을 **일부러 버리기** 때문이다.
그리고 `slope_crossfall` 시나리오(*"직선 횡단이 경사·roll 한계를 넘는 둔덕, 완만한 우회로가 있다"*)가
글자 그대로 TRG의 둔덕 실험이다 — 지금 travplan은 **우회만 할 수 있고, 안전한 진입 방향을 고를 수는 없다.**

**⚠️ 다만 그대로 가져오면 안 된다.** 논문 결론이 이 방향 의존 위험은 *"specifically tailored to
non-holonomic robots"*라고 적는다. 차체의 종축이 간선 방향에 놓인다고 가정하는 것인데,
==travplan의 스워브는 **holonomic**이라 진행 방향과 차체 yaw가 분리된다==(`robot/swerve.py`:
*"Swerve (holonomic) kinematics"*, 횡속 $|v_y| \le 0.6$ m/s). 그대로 쓰면 "로봇이 늘 가는 쪽을 본다"를
암묵 가정하게 되고, 제대로 하려면 노드 상태에 yaw를 실어야 하는데 TRG는 그러지 않는다.
그리고 측정상 네 벤치마크 시나리오 × 3 seed에서 `guidance+mppi` **주행 중** 차체 $|\text{roll}|$ 최댓값이 **0.0951 rad**
(5.45°, `curb_ramp` seed 1)이다. `AttitudeCost`의 soft 0.08은 ==**이미 넘지만 hard 0.25에는 한참 못 미친다**==
— 벌점은 붙되 금지선에서 멀다. 재현: `results/tp0025_v2/metrics.csv`의 guidance+mppi 12런에서
`max_roll_deg` 최댓값(5.4469°)을 라디안으로 바꾼 값이다. TP 번호를 달아 따로 잰 측정이 아니라 기록 재집계다.

**규모 쪽은 오히려 반대다.** TRG의 희소 그래프는 50×50 m를 0.05 m로 덮으면 $10^6$칸이기 때문에 있는
것이다. travplan의 시나리오는 16×8 m(약 5.2만 칸)이고 L1 지도는 11 m 사각(220×220)이라 ==**격자 Dijkstra는
이 크기에서 병목이 아니다**==(`results/tp0025_v2/bench.log`에서 guidance+mppi의 `plan` 칸이 0.0 ms로 찍힌다.
⚠️ 흔히 인용되는 3.4 ms는 **Planner D의 계획 시간**이고 Dijkstra의 것이 아니다). 반면 TRG의
==**그래프 초기화 4.01 s**==는 자릿수가 다르다 — ⚠️ 다만 그 값은 논문 Table 3의 **50×50×6.9 m 산악 환경**
수치이므로 16×8 m 예산에 그대로 옮길 수는 없다. 게다가 travplan의 Dijkstra는
목표에서부터 풀어서 **도달 불가 칸이 `dist=inf`로 공짜로 떨어진다** — TRG가 노드 유효성으로 하는 일이
이미 되어 있다.

**⚠️ 코드 라이선스 — 상용 제품에 못 넣는다.** 저자들 프로젝트 페이지와 README가 가리키는
`url-kaist/TRG-planner`는 ==**404**==다. 닿는 사본은 개인 계정의 `wasahaiah/TRG-planner`뿐이고(★31,
마지막 push 2025-03-14), 그 `LICENSE`가 Dongkyu Lee 본인의 저작권으로 **Apache-2.0 + Commons Clause**다 —
*"the License does not grant to you, the right to **Sell** the Software … 'Sell' does not include use of
the Software for non-profit or research-based projects."* ==travplan은 상용 배달로봇이므로
**연구·비교는 되고 제품 탑재는 안 된다.**== 1저자는 2025-04부터 스핀오프 **URobotics Corp.**의 CTO·공동창업자다.

![TRG-planner Fig. 2](https://arxiv.org/html/2501.01806v1/TRG_framework_v7_compressed.png)
*그림 — TRG-planner (Fig. 2): 지형 기하로 Traversal Risk Graph를 만들고, 위험 가중 그래프 위에서 안전하고 짧은 경로를 찾는 전체 구조. 출처: [arXiv:2501.01806](https://arxiv.org/abs/2501.01806)*

<details markdown="1">
<summary>자세히: TRG-planner의 방법과 수식</summary>

**그래프.** 3D 공간을 무방향 그래프 $G = (V, E)$로 요약한다. 노드 $v_i = (p_i, s_i, E_i)$는 로봇 몸체에 내접하는 원(반경 $r_{\text{robot}}$) 영역이고, 상태
$s_i$는 **기하 안정성**과 **도달 가능성**으로 정한다. 안정성은 원 안의 높이가 중앙값에서 크게 벗어나지 않는가, 도달 가능성은 연결된 간선이 있는가다.

$$ g(c_i) = \mathbb{1}\big\{\forall (x_k, y_k) \in c_i:\ |h(x_k, y_k) - h_{\text{mid}}| < \text{임계}\big\}, \qquad r(E_i) = \mathbb{1}\{n(E_i) > 0\} $$

간선 가중치 $w_{ij}$는 두 노드 사이 영역을 PCA로 평면(타원) 근사해 얻은 **상대적 통과 위험**이다.

**구성과 관리.** PRM처럼 샘플링하되, 로봇 현재 위치에서 반경 $r_{\text{exp}}$ 원 위로 바깥쪽으로 넓혀 가며(wavefront) 노드를 더한다. 로봇이 실제로 갈 수
있는 곳만 그래프에 들어가 빠르다. 전역 그래프와 로봇 주변의 지역 노드를 계층적으로 관리하고, 미지 영역과 맞닿은 노드는 frontier로 표시한다.

**위험을 아는 A\*.** 간선 비용에 거리와 위험을 함께 넣는다. 안전 계수 $\Gamma$가 클수록 더 안전하고 긴 경로를 고른다.

$$ C(v_{i+1}) = C(v_i) + d_{i+1,i}\,\big(\Gamma\, w_{i+1,i} + 1\big), \qquad J(v_{i+1}) = C(v_{i+1}) + \lVert p_{i+1} - p_{\text{goal}} \rVert $$

**travplan에 주는 것.** `GuidancePlanner`의 간선 = 길이 × (1 + 4·cost + 0.5·σ)와 같은 형태이고, 격자 대신 **도달 가능한 곳만 담은 희소 그래프**를 쓴다는
점이 다르다. 넓은 환경에서 Dijkstra 격자가 무거워질 때의 대안이다.

</details>

**DreamFlow — 보이지 않는 지형을 상상하는 로컬 내비**([arXiv:2603.02976](https://arxiv.org/abs/2603.02976), ICRA 2026,
[프로젝트](https://ziwon-park.github.io/dreamflow/), KAIST Urban Robotics Lab). DRL 로컬 정책에, **conditional flow matching으로 예측한 "센서 밖"
지형의 잠재 표현**을 함께 넣는다. 센서가 보는 좁은 높이 지도의 잠재에서 더 넓은 공간의 잠재로 옮겨 가는 흐름을 배우고, 정책은 두 잠재를
함께 받아 막다른 곳(local minimum)을 미리 피한다. Go2와 Mid-360 LiDAR 두 대로 실험했고, 시뮬레이션 Maze(Hard) 83.1%, Hallway 89.8% 성공을
보였다. **travplan의 알려진 한계인 "센서 범위 밖 미관측 영역 탐색"을 정면으로 다룬 연구**이고, Planner D와 같은 flow matching을 인식 쪽(보이지 않는
곳 예측)에 쓴 사례다. curb_ramp에서 램프가 센서 밖에 있을 때 로봇이 되돌아오는 문제에 바로 해당한다.

![DreamFlow Fig. 2](https://arxiv.org/html/2603.02976v2/framework_fix_red.png)
*그림 — DreamFlow (Fig. 2): 보이는 높이 지도(파란 점)를 잠재로 인코딩하고, flow matching이 보이지 않는 넓은 영역의 잠재를 예측해 정책에 함께 넣는다. 출처: [arXiv:2603.02976](https://arxiv.org/abs/2603.02976)*

<details markdown="1">
<summary>자세히: DreamFlow의 방법과 수식</summary>

**구조: 비대칭 actor–critic.** DRL 내비 정책(PPO)이 body 속도 명령을 내고, 사전학습 보행 정책이 이를 실행한다. **actor**는 로봇이 실제로 보는 좁은 높이
지도 $o_t^e \in \mathbb{R}^{H \times W}$를, **critic**은 센서 범위 밖까지 담은 넓은 특권 높이 지도 $o_t^E \in \mathbb{R}^{H' \times W'}$($H < H'$, $W < W'$)를 본다.

**잠재에서 잠재로 옮기는 flow matching**(배경 0.6). 보통의 flow matching은 가우시안 노이즈에서 시작하지만, DreamFlow는 **지역 잠재 $z^e_t$에서 출발해 넓은
잠재 $z^E_t$에 도착하는** 흐름을 배운다. 한 지역 관측에 여러 넓은 환경이 대응할 수 있으므로 로봇 상태·목표 문맥 $c_t$를 조건으로 넣는다.

$$ \frac{dz}{d\tau} = v_\theta(\tau, c_t, z), \qquad z_0 = z^e_t,\ \ z_1 = z^E_t, \qquad \mathcal{L} = \mathbb{E}\big\lVert v_\theta(\tau, c_t, z_\tau) - (z_1 - z_0) \big\rVert^2 $$

학습 데이터는 사전학습한 두 높이 지도 인코더($\mathcal{H}^e$, $\mathcal{H}^E$)로 모은 (지역 잠재, 넓은 잠재) 쌍이다. 배포 때 actor는 지역 잠재와 **상상한 넓은
잠재**를 함께 받아 막다른 곳을 미리 피한다.

**결과.** 시뮬 Maze(Easy) 99.6%, Maze(Hard) 83.1%, Hallway 89.8%. Go2 + Mid-360 두 대로 좁은 통로·혼잡 환경을 충돌 없이 통과했다.

**travplan에 주는 것.** Planner D의 조건(TravMap 크롭)에 "크롭 밖을 상상한 잠재"를 더하는 방식으로 옮길 수 있다. 학습 때는 운동학 시뮬의 정답 지형이 넓은
지도 역할을 한다. curb_ramp처럼 해법이 센서 밖에 있는 경우를 겨냥한다.

</details>

**NMoMa — primitive에서 시작하는 truncated diffusion**([arXiv:2604.04166](https://arxiv.org/abs/2604.04166),
[프로젝트](https://nmoma.github.io/nmoma/), [코드](https://github.com/nmoma/nmoma)). 차동 구동 모바일 매니퓰레이터의 궤적을 만든다. 순수 가우시안
노이즈가 아니라 **고른 motion primitive 쪽으로 치우친 분포에서 시작하는 truncated diffusion**으로 효율과 다양성을 함께 높이고, 궤적 최적화로
동역학 실행 가능성을 맞춘다. DiffusionDrive의 anchor와 같은 발상을 기구학 제약이 있는 로봇에 적용한 것으로, Planner D가 curb_ramp의 급회전을
못 만드는 문제에 대한 **"시작점을 여러 방향으로 깔아 두기"** 근거다.

![NMoMa Fig. 1](https://arxiv.org/html/2604.04166v1/head.png)
*그림 — NMoMa (Fig. 1): 노이즈(a)와 선택한 primitive(b)에서 denoise한 경로들(c)을 궤적 최적화로 다듬는 배포 과정. 출처: [arXiv:2604.04166](https://arxiv.org/abs/2604.04166)*

<details markdown="1">
<summary>자세히: NMoMa의 방법과 수식</summary>

**과제 인코딩.** 차동 구동 모바일 매니퓰레이터(DDMoMa)의 시작·목표 상태 $s = [x, y, \theta, q^\top]^\top \in SE(2) \times \mathbb{R}^{N_m}$를 **미분 가능한 순기구학**으로
3D 키포인트 열(관절 좌표, 베이스 중심 등)로 바꾼다. 점군은 시작→목표 방향이 x축이 되도록 회전해 정규화한다. 점군과 키포인트를 따로 인코딩한 뒤 attention으로 합친다.

$$ \theta_d = \operatorname{atan2}(y_g - y_s,\ x_g - x_s), \qquad P_t = (P_s - [p_s, 0])\, R_e(\theta_d) $$

**primitive 기반 truncated diffusion(PTDM).** 경로 $\tau = [\mathfrak{s}_1, \dots, \mathfrak{s}_{N_\tau}]$, $\mathfrak{s}_i = [x_i, y_i, \cos\theta_i, \sin\theta_i, q_i^\top]^\top$를, 순수 노이즈가 아니라
**고른 motion primitive에 노이즈를 섞은 분포**에서 시작해 denoise한다(배경 0.7). primitive는 과제 잠재 특징으로 고른다. 치우친 시작점 덕분에 스텝이 줄고
mode collapse가 줄어든다.

$$ p_\psi(\tau^{t-1} \mid \tau^t, c), \qquad \tau^{T_{\text{trunc}}} \sim \text{noisy primitive},\qquad c = (P_e, s_s, s_g) $$

**후처리.** 생성한 경로를 모델 기반 궤적 최적화로 다듬어 동역학 실행 가능성과 과제 최적성을 맞춘다. 기준선 TopAY 대비 성공률·다양성이 높고 실행 시간은
비슷하다.

**travplan에 주는 것.** DiffusionDrive의 anchor보다 **기구학 제약이 있는 로봇**에 가까운 사례다. 스워브의 전형 동작(직진, 제자리 회전, 게걸음, 급회전)을
primitive로 두고 Planner D를 거기서 시작하게 하면 급회전 실패를 겨냥할 수 있다.

</details>

**RoM-Nav — 축소 모델에서 먼저 배우고, 고정된 보행 제어기 위에서 다듬는다**("Learning Safe Humanoid Navigation from Reduced Order Models",
[arXiv:2609.19272](https://arxiv.org/abs/2609.19272), 2026-09, Compton, Olkin, Bena, Ames — Caltech·Amazon SAF, ICRA 2027 심사 중,
[프로젝트](https://wdc3iii.github.io/rom-nav/), [소스](https://github.com/wdc3iii/rom-nav), [영상](https://www.youtube.com/watch?v=l_YT4iP0W8Q)). 다층 건물을 오르내리는 휴머노이드 내비다. 한 번에 RL로 학습하면 계단 같은 복잡한 상호작용
때문에 규모를 키우지 못한다. 그래서 둘로 나눈다.
1. heading이 있는 단순 적분기(**축소 모델**)로 3D LiDAR를 보며 다층 지형을 내비하는 정책을 먼저 빠르게 학습한다. 점유 칸으로 들어가는 명령은
   경계를 따라 미끄러지게 투영해 상호작용을 단순화한다.
2. 그 정책을 KL 항으로 교사 삼아, **고정된 보행 정책(frozen locomotion controller)을 루프에 둔 실제 휴머노이드** 위 정책을 kickstart한다.

인식은 LiDAR·깊이 CNN 인코더를 denoising VAE(바닥·장애물·계단·램프 분할 헤드 포함)로 미리 학습해 고정한다. 출력은 5 Hz 평면 속도 명령이고,
분포 밖 장애물에는 **Poisson 안전 필터**를 씌운다. Unitree G1에서 수직 10 m, 경로 100 m 이상의 지도 없는 다층 내비를 보였다.

travplan과 구조가 가장 직접적으로 겹친다. **내비 정책(Planner)과 고정된 저수준 제어기(Controller)의 분리**가 같고, **축소 모델에서 먼저 학습해
실제 동역학으로 옮기는 경로**가 Planner D를 운동학 시뮬에서 학습해 Isaac Sim으로 옮기는 계획과 같다. **분포 밖 장애물용 안전 필터**는 §C·§E의 안전
필터 계층에 해당한다.

![RoM-Nav architecture](https://raw.githubusercontent.com/wdc3iii/rom-nav/main/media/figures/architecture.webp)
*그림 — RoM-Nav (Fig. 2): LiDAR·깊이를 사전학습 CNN 인코더와 attention으로 처리해 GRU → MLP로 속도 명령을 낸다. 축소 모델 정책을 먼저 학습하고, KL + PPO로 휴머노이드(고정 보행 제어기 포함) 정책을 kickstart한다. 출처: [arXiv:2609.19272](https://arxiv.org/abs/2609.19272)*

**영상.** G1이 지도 없이 계단과 층을 오르내리며 내비하는 실물 시연은 [YouTube](https://www.youtube.com/watch?v=l_YT4iP0W8Q)에 있다.

<details markdown="1">
<summary>자세히: RoM-Nav의 방법과 수식</summary>

**배포 형태.** Unitree G1 + Mid-360 LiDAR + 아래를 보는 ZED Mini. 내비 정책은 5 Hz로 평면 속도 명령(앞 1 m/s, 옆 0.25 m/s, 회전 1 rad/s 한계)을 내고, 50 Hz
**고정 보행 정책**이 실행한다. 지도는 쓰지 않는다.

**1단계: 축소 모델(RoM).** heading이 있는 단순 적분기가 같은 3D 지형에서 뽑은 0.2 m 층별 점유 격자와 충돌한다. 점유 칸으로 들어가는 명령은 경계를 따라
미끄러지게 투영해, 복잡한 발-지형 상호작용을 없앤다. 그래서 H100 한 장으로 12시간이면 강한 내비 정책을 얻는다.

**2단계: kickstart**(배경 0.12). RoM 정책을 교사로, 실제 휴머노이드(보행 정책 고정)에서 PPO와 KL을 함께 최적화한다. $\lambda$는 처음 100 반복 동안 1이고
1100 반복까지 0.05로 줄인 뒤 유지한다(총 2000 반복, 32시간).

$$ \mathcal{L} = \mathcal{L}_{\text{PPO}} + \lambda\, \mathcal{L}_{\text{KL}}\big(\pi,\ \pi^R\big) $$

**인식.** LiDAR range 영상과 깊이 영상을 각각 CNN으로 인코딩하는데, RL 중에 배우지 않고 **denoising VAE로 미리 학습해 고정**한다. 재구성 헤드(깊이,
XYZ, 유효 마스크)와 분할 헤드(바닥·장애물·계단·램프)를 달고, 0–80% 픽셀 탈락과 머리 가림 마스크로 무작위화한다. 사전학습이 없으면 성공률이 크게
떨어지고, 고정과 미세조정은 성능이 같지만 미세조정이 반복당 15% 느리다.

**학습 분포.** 스폰의 30%는 계단·램프 입구 근처(보행 중간 자세), 목표는 측지 거리 30 m 이내로 제한하고 층을 넘나드는 목표를 늘린다. 둘 중 하나만 빼도
층간 목표 성공률이 약 30%p 떨어진다.

**결과(시뮬, 1024 초기 조건).** SR@45 s: 단일 단계 62.2%, RoM 그대로 이식 74.2%, **RoM-Nav 82.3%**(RoM 상한 84.1%). 개선은 거의 모두 층간 목표에서
나오고, 넘어짐이 16.3%에서 8.3%로 줄었다.

**Poisson 안전 필터.** 점군을 0.05 m 점유 격자로 만들고(바닥 제거, 로봇 반경으로 팽창) **Poisson 방정식을 풀어 점유로부터 곧바로 CBF $h$를 합성**한다. 학습한
가치 함수나 장애물 검출기가 필요 없다. 정책 명령은 닫힌 형태 QP로 안전 집합에 투영한다(배경 0.4).

$$ v_{\text{safe}} = \arg\inf_v \lVert v - v_{\text{des}} \rVert^2 \quad \text{s.t.}\quad \frac{dh}{dp}\Big|_p\, v \ge -\alpha\, h(p),\qquad \alpha = 0.75 $$

실물에서 분포 밖 장애물 2/10 → 0/10, 적대적(가는 매달린 관) 4/10 → 0/10 충돌로 줄었고, 성공률은 그대로이며 도착 시간은 늘었다.

**travplan에 주는 것.** 구조가 가장 직접적으로 겹친다. 운동학 시뮬 = 축소 모델, Isaac Sim = 실제 동역학으로 보면, Planner D를 운동학 시뮬에서 학습하고 Isaac에서
KL kickstart로 다듬는 경로가 그대로 나온다. Poisson 안전 필터는 TravMap 치명 셀에서 CBF를 만드는 방법으로 쓸 수 있다. 이 필터의 원 논문과 후속 연구는 Controller·안전 문서 C.4에 있다.

</details>

**ViNL — 내비 정책과 보행 정책을 따로 학습해 속도 명령으로 잇는다**([arXiv:2210.14791](https://arxiv.org/abs/2210.14791), ICRA 2023,
Georgia Tech·Meta, [코드](https://github.com/SimarKareer/ViNL) ★0.1k). RoM-Nav보다 먼저 "단순한 모델 위의 내비 정책 + 따로 학습한 보행 정책"
구조를 보인 연구다. 사족 로봇(AlienGo)이 처음 보는 아파트에서 목표로 가면서 신발, 장난감, 전선 같은 작은 물체를 밟지 않고 넘는다.

두 정책은 서로 다른 시뮬레이터에서 따로 학습한다. 내비 정책은 Habitat의 실내 장면(HM3D, Gibson)에서 운동학 모델로 학습하고, 위로 15° 든 깊이
영상과 자기 움직임을 받아 2 Hz로 선속도와 각속도를 낸다. 보행 정책은 Isaac Gym에서 험지 보행, 장애물 회피 미세조정, 시각 정책 증류의 세
단계로 학습하고, 아래로 30° 숙인 깊이 영상을 받아 50 Hz로 관절을 움직인다. 둘을 함께 학습하지 않고 속도 명령으로만 이어 바로 배치한다.
장애물이 있는 PointGoal 내비에서 성공률 73.6%로, 특권 지형 지도를 쓴 이전 연구보다 32.8%p 높았다.

**travplan에 주는 의미.** 속도 명령 하나로 경계를 나누면 두 정책을 따로 학습해도 된다는 가장 단순한 증거다. travplan은 이 경계를 시간 인덱스
궤적으로 두고 Controller를 비학습 MPPI로 두었다. RoM-Nav는 ViNL에 "실제 동역학 위에서 한 번 더 다듬기(kickstart)"를 더해, 따로 학습한 두 층의
어긋남을 줄였다.

**ABS(Agile But Safe) — 빠른 정책을 학습한 도달-회피 가치가 감시하고, 위험하면 회복 정책으로 바꾼다**([arXiv:2401.17583](https://arxiv.org/abs/2401.17583),
RSS 2024, CMU LeCAR Lab, [코드](https://github.com/LeCAR-Lab/ABS) ★0.6k, [프로젝트](https://agile-but-safe.github.io)). 사족 로봇이 장애물 사이를
3 m/s 넘게 달리면서도 부딪히지 않게 하는 학습 내비다. 안전 필터의 "감시 + 개입" 구조(Controller·안전 문서 C.4)를 모두 학습으로 만들었다.

세 부분으로 되어 있다. 빠른 정책은 목표로 달리며 장애물을 피하도록 RL로 학습한다. 감시기는 빠른 정책에 조건을 건 도달-회피(reach-avoid)
가치 네트워크로, 시뮬에서 빠른 정책이 만든 궤적 데이터로 학습한다. 가치가 위험 쪽으로 넘어가면 회복 정책으로 바꾼다. 회복 정책은 속도
명령을 추종하고, 그 명령은 가치 네트워크를 목적 함수로 삼아 고른다. 외부 인식은 깊이 영상에서 예측한 광선 거리 11개뿐이다. 시뮬에서 성공률
79.1%, 충돌률 5.7%, 성공 에피소드의 최고 속도 평균 3.48 m/s였고, Unitree Go1 실물은 실내외에서 10번 중 9–10번 성공했다.

**travplan에 주는 의미.** Planner D를 폐루프 RL로 후학습하면(TP-0066) 같은 문제가 생긴다. 빠르지만 가끔 위험한 정책을 언제 믿을지 정해야 한다.
ABS처럼 정책 조건 도달-회피 가치를 함께 학습하면, 값이 나쁠 때 GuidancePlanner 경로와 MPPI로 넘기는 폴백 규칙을 학습된 기준으로 세울 수 있다.
그 규칙의 손으로 짠 첫 판이 TP-0078이다. 감시기는 학습한 가치 대신 새 표본의 치명 비율이고, curb_ramp 레벨 3에서 20/30을 29/30으로 올렸다(작업 기록 B.15.2).
광선 11개 같은 저차원 인식은 sim-to-real 차이를 줄이는 방법으로도 참고한다.

**Path-conditioned RL local planning — 틀린 전역 경로에도 버티는 로컬 플래너**([arXiv:2603.13888](https://arxiv.org/abs/2603.13888), ETH RSL, Hutter).
전역 경로를 waypoint로 쪼개 따라가는 계층형 파이프라인은 전역 경로가 부정확하면 무너진다. 이 연구는 RL 로컬 정책에 **참조 경로를 관측으로만 주고,
경로를 따라가라는 보상 없이 목표 도달 보상만으로** 학습한다. 정책은 좋은 경로는 기회 삼아 쓰고, 틀리거나 없는 경로에서는 기준선 수준을 유지한다.
travplan의 학습 Planner는 Dijkstra subgoal을 입력으로 받는데, **미관측 영역이나 부정확한 지도 때문에 그 경로가 틀려도 버티도록 학습하는 방법**의
직접 근거다. Planner D의 route 조건에도 그대로 적용할 수 있다.

![Path-conditioned RL Fig. 1](https://arxiv.org/html/2603.13888v2/figures/intro_fig.png)
*그림 — Path-conditioned RL local planning (Fig. 1): 깊이(a)와 proprioception에 참조 경로(b)를 문맥으로 더해, 경로가 좋으면 활용하고 나쁘면 무시하는 로컬 플래너. 출처: [arXiv:2603.13888](https://arxiv.org/abs/2603.13888)*

<details markdown="1">
<summary>자세히: Path-conditioned RL local planning의 방법과 수식</summary>

**문제.** 깊이 카메라 한 대로 미지 3D 환경에서 상대 목표 $p_t$까지 가는 POMDP다. 관측은 깊이 영상, 상대 목표, proprioception, 그리고 **참조 경로 전체**다.

$$ o_t = \{I_t,\ p_t,\ o_t^{\text{prop}},\ \tilde P_t\}, \qquad P_t = \{p_i\}_{i=1}^{N},\ p_i \in \mathbb{R}^3 $$

**경로 인코딩.** waypoint마다 방향(단위 벡터)과 로그 거리를 담은 4차원 표현으로 바꾼다. 가까운 곳과 먼 곳을 같은 스케일로 다룰 수 있다.

$$ d_i = \lVert p_i \rVert_2, \qquad \tilde p_i = \Big[\ \frac{p_i}{\max(d_i, \epsilon)},\ \ \frac{\log(1 + d_i)}{c}\ \Big] \in \mathbb{R}^4 $$

**일부러 나쁜 경로로 학습한다.** 최적 경로(PRM 위 A\*)만 쓰지 않고, 우회점 $p$로 끌리는 편향 휴리스틱의 Greedy Best-First Search로 **실행 가능하지만 최적이
아닌 경로**를 섞는다. waypoint에 노이즈도 더해 일부는 충돌까지 한다.

$$ h = \beta\, d_g + (1 - \beta)\, d_p, \qquad \beta \in [0, 1] $$

**보상에 경로 추종 항이 없다.** 과제(목표 도달), 부드러움, 위험 벌점, 지름길 항만 쓴다. 그래서 정책은 경로를 "따라야 할 것"이 아니라 "쓸 만하면 쓰는 힌트"로
배운다.

$$ r_t = \alpha_1 r_t^{\text{task}} + \alpha_2 r_t^{\text{reg}} + \alpha_3 r_t^{\text{pen}} + \alpha_4 r_t^{\text{shortcut}} $$

**travplan에 주는 것.** Planner D 학습 때 조건으로 주는 route subgoal에 같은 방법을 쓸 수 있다. 시연은 정답 지도로 만들되, 조건 경로는 믿음 지도(미관측 포함)의
Dijkstra 경로나 흔든 경로로 주면, 경로가 틀린 곳(미관측 영역)에서 버티는 법을 배운다.

</details>

**행성 로버의 위험 인지 kinodynamic 계획**([arXiv:2608.11175](https://arxiv.org/abs/2608.11175)). 학습한 지형 역학(바퀴와 지면)과 인식이 만드는
불확실성을 **CVaR**로 정량화한다. AO-RRT로 동역학적으로 가능한 위험 인지 궤적을 먼저 찾고, 이를 초기해로 순차 볼록 계획(SCP)을 푼다. 위험을
약 97% 줄였다고 보고한다. "샘플링으로 찾고 최적화로 다듬기"와 CVaR 위험은 travplan의 Planner D(샘플 → 선택)와 Controller `RiskCost`(CVaR)에 각각
대응한다.

![Planetary risk-aware Fig. 2b](https://arxiv.org/html/2608.11175v1/AORRT_EXP_IMGS/AORRT-risk.png)
*그림 — Planetary risk-aware kinodynamic planning: 위험 인지 비용을 넣은 AO-RRT 결과. 위험 비용이 없을 때보다 불확실한 지형을 피해 간다. 출처: [arXiv:2608.11175](https://arxiv.org/abs/2608.11175)*

<details markdown="1">
<summary>자세히: 행성 로버 위험 인지 kinodynamic 계획의 방법과 수식</summary>

**불확실한 동역학.** 속도 명령형 로버 모델에 모델 밖 잔차 $d$를 두고, 이를 Lipschitz 신경망 $\Phi(v)\,u$로 학습한다. 잔차 예측 오차는 conformal prediction
(배경 0.13)으로 95% 수준의 범위 집합 $\mathcal{M}$을 만든다.

$$ \dot x = f(x, u, t) + d(x, u), \qquad d(v, u) \approx \Phi(v)\, u $$

**위험 지도.** 장애물 $i$의 경계 불확실성 $\sigma_i$와 부호 거리 $d_i(x)$로 가우시안 위험을 만들고, 장애물들을 독립 실패 모드로 보아 합친다.

$$ r_i(x) = \exp\!\big(-d_i(x)^2 / 2\sigma_i^2\big), \qquad \mathrm{RiskMap}(x) = 1 - \prod_{i}\big(1 - r_i(x)\big) $$

**CVaR 여유**(배경 0.3). 표준 정규의 CVaR 배수 $\kappa(\alpha)$만큼 부호 거리를 안쪽으로 당겨, AO-RRT의 부드러운 위험 벌점으로 쓴다.

$$ F_i(x) = \mathrm{sdf}_i(x) - \kappa(\alpha)\,\sigma_i,\quad \kappa(\alpha) = \frac{\phi\big(\Phi^{-1}(1 - \alpha)\big)}{\alpha}, \qquad \mathrm{RiskSDF}(x) = \min_i F_i(x) $$

**두 단계 계획.** AO-RRT가 상태 $[x, y, \theta, v_x, \omega]$ 트리로 동역학적으로 가능하고 점근 최적인 위험 인지 궤적을 찾고, 이를 초기해로 순차 볼록 계획(SCP)이
비선형 최적화를 푼다. 위험을 약 97% 줄였다(시뮬과 Leo 로버 실물).

**travplan에 주는 것.** "$\sigma$만큼 장애물을 부풀린 CVaR 여유"는 travplan `RiskCost`(cost + β·σ의 꼬리 평균)와 같은 발상을 거리 공간에서 한 것이다. Planner D
선택기에 위험 항을 넣을 때 참고한다.

</details>

#### Feasibility-Guided Planning: 보행 정책마다 "이 지형을 따라갈 수 있나"를 배워 Dijkstra 비용으로 쓴다

**Feasibility-Guided Planning**([arXiv:2602.07932](https://arxiv.org/abs/2602.07932), 2026-02, ICRA 2026(arXiv 주석), National Taiwan University·Inventec)은 지형별 보행 정책 넷의 속도 추종 정도를
높이 지도에서 예측하고, 그 역수를 간선 비용으로 Dijkstra를 돌린다. 한 정책으로는 0%인 혼합 지형을 시뮬 98.60%, 실물 혼합 지형 70%(Unitree A1, 20번)로 지났다. 코드 공개는 확인하지 못했다.

계단, 틈, 좁은 다리, 골짜기의 네 지형마다 PPO 보행 정책을 따로 학습한다. 정책마다 Feasibility-Net이 로봇 둘레 높이 지도 조각과 속도 명령 벡터를 받아 0–1 점수를 낸다.
라벨은 정책 학습 rollout의 속도 추종 보상을 그대로 쓴다. 따로 라벨을 만들 필요가 없다. VAE의 재구성 오차로 학습 분포 밖 지형에서는 점수의 신뢰를 낮춘다.
높이 지도 조각을 45° 간격 8방향으로 돌려 8채널 텐서를 만들고, 정책끼리는 칸과 방향마다 최댓값으로 합친다. 비용이 방향과 정책에 따라 달라 A\*의 허용성이 깨지므로 Dijkstra를 쓴다.
경로의 구간마다 점수가 가장 높은 정책을 고른다. 계단 정책이 학습되며 좋아지면 같은 지형의 경로가 26.75 m에서 9.73 m로 짧아진다. Planner가 Controller의 능력을 따라간다.

**travplan에 주는 것.** 핵심은 라벨이 "그 Controller가 실제로 따라간 정도"라는 점이다. travplan `GuidancePlanner`의 간선은 TravMap cost로 정한 식이다.
plant 레벨 3의 시간 초과(TP-0151)는 cost가 낮아도 plant와 `mppi_plant_lag`가 따라가지 못하는 칸이 있다는 뜻이다. TP-0151은 2026-10-04 사용자 결정으로 plant 로봇의 설계 한계로 보고 닫았다.
다시 연다면, 벤치마크 rollout의 추종 오차로 칸·방향별 실행 가능성을 배워 Guidance 간선에 곱하는 것이 후보다. 그러면 경사로처럼 "기하로는 갈 수 있지만 이 로봇은 못 가는" 곳을 Planner가 미리 피하거나 다른 길을 고른다.
다만 라벨이 순환한다. travplan의 추종 오차는 Planner가 낸 경로에 따라 달라지므로, 그 라벨로 Planner 비용을 배우면 Planner의 영향이 라벨에 섞인다.
Feasibility-Net은 정책마다 따로 배우고 경로가 아니라 속도 명령을 입력으로 받아 이 순환을 피했다. travplan도 칸·방향·명령 속도를 입력으로 두고, 정해진 직선 명령을 따라가게 하는 rollout으로 라벨을 모아야 Planner의 영향을 떼어 낼 수 있다.
8방향 텐서는 Guidance의 8-연결 격자와 같은 모양이다.
VAMOS(B.6b)의 affordance 함수도 같은 8방향을 썼다. 두 연구 모두 몸체 판단을 Planner 비용으로 옮겼다.

![Feasibility-Guided Planning Fig. 1](https://arxiv.org/html/2602.07932v1/Figures/teaser.png)
*그림 — Feasibility-Guided Planning (Fig. 1): 정책별 실행 가능성 지도로 혼합 지형에서 경로를 고르고, 구간마다 보행 정책을 바꾼다. 출처: [arXiv:2602.07932](https://arxiv.org/abs/2602.07932)*

![Feasibility-Guided Planning Fig. 4](https://arxiv.org/html/2602.07932v1/Figures/policy_selection.png)
*그림 — Feasibility-Guided Planning (Fig. 4): 정책별 텐서를 칸·방향마다 최댓값으로 합쳐 하나의 비용을 만들고, 경로를 따라 정책을 배정한다. 출처: [arXiv:2602.07932](https://arxiv.org/abs/2602.07932)*

#### Occlusion-Aware Stability-Oriented Planning: 가림 분산을 차체 자세까지 전파해 CEM 벌점으로 쓴다

**Occlusion-Aware Stability-Oriented Planning**([arXiv:2609.39105](https://arxiv.org/abs/2609.39105), 2026-09, University of Tartu·IIIT Hyderabad·CTU Prague)은
가림 때문에 생긴 지형 맞춤 분산을 차체 자세(roll·pitch)와 바퀴 접촉까지 전파해 CEM 벌점으로 쓴다. Gazebo 6지형에서 실패율이 18.9%이고, 불확실성 항을 빼면 34.4%다.
시뮬은 LiDAR(최대 10 m)와 깊이 카메라(최대 5 m)로 지형을 맞췄다. 실물은 Husky·Jackal로 실외 여섯 곳에서 했고, 논문에 둘, 보조 영상에 넷을 실었다.
방법과 분산 계산의 상세는 인식 문서 A.2b.7에 있다.

**travplan에 주는 것.** Planner 쪽 함의는 위험 항이 칸이 아니라 자세 단위일 수 있다는 것 하나뿐이다. 절제는 불확실성 항의 유무만 비교했다.
칸 σ와 자세 분산 중 무엇이 나은지는 이 논문이 답하지 않는다. TP-0054에서 매퍼 분산은 σ로 쓸 수 없고, cost 민감도 σ는 폐루프를 바꾸지 못했다.
L0 가림의 포트홀 실패는 그림자 상한과 깊이 prior로 이미 40/40이 됐다(TP-0044·0047). 그래서 자세 분산을 시도할 이유는 L0가 아니라 L1 레벨 3의 남은 치명 에피소드에서 찾아야 한다.

![Occlusion-Aware Stability-Oriented Planning Fig. 1](https://arxiv.org/html/2609.39105v1/teaser2.png)
*그림 — Occlusion-Aware Stability-Oriented Planning (Fig. 1): 바퀴 로봇이 불확실성이 큰 사각 지대와 지날 수 없는 장애물을 함께 피해야 하는 장면. 출처: [arXiv:2609.39105](https://arxiv.org/abs/2609.39105)*

#### CARE: 사전학습 시각 내비 정책의 궤적을 척력장으로 밀어내는 부착형 안전 층

**CARE**([arXiv:2506.03834](https://arxiv.org/abs/2506.03834), CoRL 2025(PMLR 305), Kim·Sycara·Nam 등, [프로젝트](https://airlab-sogang.github.io/CARE/))는
RGB만 쓰는 사전학습 내비 정책에 재학습 없이 붙이는 충돌 회피 층이다. RGB에서 추정한 깊이로 척력 벡터를 계산해, 정책이 낸 로컬 궤적을 장애물에서 밀어낸다.
여러 실물 로봇의 목표 도달 과제에서 충돌을 최대 100% 줄였고, 탐색 과제에서 충돌 없이 간 거리가 최대 10.7배 늘었다(초록 기준).

**travplan에 주는 것.** 학습 Planner 출력 뒤에 비학습 안전 층을 두는 구조는 travplan의 Guidance 폴백, MPPI 치명 비용과 같은 자리다. travplan은 이미 TravMap으로 기하를 명시하므로 깊이 추정은 필요 없다.
가져올 것은 "후보를 버리지 않고 밀어서 고친다"는 점이다. 지금 `planner_df`는 치명 비율이 높으면 Guidance로 바꾼다. 치명 셀 근처의 후보를 cost 기울기로 조금 밀어 살리는 판을 폴백 앞에 둘 수 있다.
다만 TP-0143에서 cost 안내 샘플링(`planner_dg`)은 3/30으로 무너졌다. 미는 힘은 생성 중이 아니라 생성 뒤 한 번만 걸어야 한다.

#### DRIP: 보행자를 추적하지 않고, 후보 궤적마다 최소 간격의 분포를 예측해 위험을 매긴다

**DRIP는 LiDAR 점유 격자 이력만 받아 미래 점유를 예측하고, 후보 제어열마다 로봇과 장애물의 최소 간격 분포를 내서 충돌 위험으로 바꾼다**
([arXiv:2610.40050](https://arxiv.org/abs/2610.40050), 2026-10, IIIT Hyderabad·University of Tartu·Inria, Pulicken 등, [프로젝트](https://dont-risk-it-planner.github.io), [코드](https://github.com/dont-risk-it-planner/drip)). 학회는 확인하지 못했다. 저장소에 라이선스 파일은 없다.
==보행자 45명에서 성공률 85 %이고, LiDAR에 0.05 m 잡음을 넣어도 86 %로 유지한다.==

**동작 방식.** 자세로 맞춘 BEV 점유 격자 이력을 공유 CNN과 시공간 Transformer로 묶어 장면 표현 하나를 만든다. 한 갈래는 미래 점유 20스텝을 예측한다. 다른 갈래는 후보 궤적을 질의로 받아 스텝별 간격의 평균과 분산을 낸다. 위험은 안전 여유 위반의 분포가 위반 없는 경우에서 얼마나 먼지를 MMD(maximum mean discrepancy)로 잰다.
학습에서 분산은 안전, 불안전 궤적 라벨로 직접 지도한다. 점유 예측의 정확도가 아니라 궤적 선택에 영향을 주는 간격의 분산을 맞추는 것이 핵심이다. 벽 같은 정적 장애물은 다음 스텝 예측과의 겹침 비용으로 따로 막는다.

**결과.** PEDSIM의 Lobby에서 TurtleBot2로 쟀다. 학습 데이터는 합성 약 50만 개와 실제 약 75만 개(HuRoN, SCAND)다. DRL-VO는 보행자 상태를 특권으로 받는다. 잡음 판은 DRL-VO를 뺐다.

| 플래너 | 35명 성공 (100회) | 45명 성공 (100회) | 45명 시간 | 45명 + 잡음 성공 (50회) | 45명 + 잡음 시간 |
|---|---|---|---|---|---|
| DWA | 79 % | 74 % | 14.7 s | 52 % | 28.8 s |
| TEB | 71 % | 76 % | 12.5 s | 20 % | 46.5 s |
| DRL-VO | 74 % | 82 % | 11.5 s | 없음 | 없음 |
| SCOPE | 80 % | 78 % | 15.2 s | 64 % | 27.0 s |
| DRIP | 87 % | 85 % | 13.0 s | 86 % | 13.4 s |

초록은 충돌이 줄었다고 쓰지만 표에는 성공률만 있어 충돌 수는 확인하지 못했다. 45명에서 특권 DRL-VO와의 차이는 100회 중 3회다. 판단 주기는 RTX 3060 노트북에서 약 70 ms다. 실물은 Pioneer 3-DX와 스마트 휠체어로 실내 15–35 m를 20회 돌려 17회 성공했다. 실외와 고르지 않은 지형은 다루지 않았다.

**travplan에 주는 의미.** 병목과 직접 닿는 것은 위험의 모양이다. TP-0160에서 충돌 8건 직전에는 MPPI 표본 전부가 보행자 hard 벌점에 걸렸고, 벌점이 상수가 되자 MPPI가 참조를 따라 전진했다. 후보마다 연속 값인 간격 분포를 쓰면 전부 위험한 장면에서도 후보 사이의 차이가 남는다.
등급화 벌점 `mppi_plant_lag_pg`(충돌 8에서 4)도 같은 문제를 다른 방식으로 푼다. 그래서 이 학습 모델을 들이기 전에 비학습 판인 연속 최소 간격 항과 먼저 짝 비교한다. 표현은 평면 점유이므로 지형 cost를 대신하지 않고, travplan에 넣는다면 Planner가 아니라 Controller의 `CostTerm` 자리다.

![DRIP Fig. 2](https://arxiv.org/html/2610.40050v1/arch_updated.png)
*그림 — DRIP (Fig. 2): 점유 격자 이력과 자기 속도를 묶은 장면 표현에서 미래 점유와 후보 궤적별 간격 분포를 함께 예측한다. 그 분포가 궤적의 MMD 위험이 된다. 출처: [arXiv:2610.40050](https://arxiv.org/abs/2610.40050)*

#### Passage-Conditioned Navigation: 충돌이 없어도 진입 자세가 틀리면 계단에서 넘어진다

**Passage-Conditioned Navigation**([arXiv:2611.25788](https://arxiv.org/abs/2611.25788), 2026-11, Columbia University·Tsinghua University)은 바퀴-다리 로봇이 계단·턱을 넘기 직전 0.7 m의 "진입 관문"에서
옆 어긋남(0.10 m)과 방향(10°)을 검사한다. 벗어나면 제자리에서 돌거나 0.3 m 물러나 다시 접근한다. 학습도 로봇 모델도 쓰지 않는 규칙이다.
실물로는 턱 셋이 있는 270.9 m 실외 경로를 대회 날 여섯 번 돌았고, 2026 Global Open-source AI Challenge 전지형 순찰 과제에서 제출 2,999건 중 3위였다. 내비·평가 코드와 벤치마크를 논문의 보조 자료로 공개했다.

**동작 방식.** 시연 주행 한 번에서 계단·턱을 넘은 사건마다 넘은 위치와 방향, 걸음새 구간, 속도 상한, 접근 창을 저장한다. 실행 때는 LiDAR 국소 격자로 장애물을 피하며 저장한 경로를 따라가다가, 사건 앞에서 관문을 검사한다.
운동학 시뮬에서 턱 0.76 m 앞에 옆 어긋남(0–0.4 m)과 방향 어긋남(0–30°)을 넣었을 때, 넘는 순간 두 한계를 모두 지킨 비율은 일반 추종 22.4 %, 접근 창 47.6 %, 관문 100 %다(표 2). 위치 추정 잡음을 넣으면 24.1, 46.0, 88.6 %다(표 3).
대가는 시간이다. 어긋난 곳에서 턱을 넘기까지의 평균 시간이 4.2 s에서 11.3 s로 늘었다.
접촉 시뮬에서 옆으로 밀린 계단 오르기 180번은 정렬하면 넘어짐이 0번, 저장한 방향을 무시하면 9번이었다(p = 0.004). 높이 0.32 m 돌망태 턱은 관문 안에서 들어간 225번 중 5.3 %, 밖에서 들어간 2,700번 중 12.3 %가 넘어졌다.
비교는 모두 자체 절제이고, 다른 내비 방법과는 비교하지 않았다.

**travplan에 주는 의미.** ==plant 레벨 3 경사로의 시간 초과(TP-0151)와 같은 종류의 실패다.== 레벨 3 경사로는 중심이 지날 띠가 0.2 m라, 칸 cost가 낮은 경로라도 진입 자세가 어긋나면 지나가지 못한다.
2026-10-04 사용자 결정으로 이 실패는 plant 로봇의 설계 한계로 보고 닫았다. 다시 연다면 이 논문의 처방이 가장 싸다. 경사로 진입점 앞에서 옆 어긋남과 방향을 검사하고, 벗어나면 물러나 다시 접근하는 규칙을 Controller 위에 둔다.
학습이 필요 없고, 판정 기준이 "이 경로를 지날 수 있나"가 아니라 "이 자세로 들어가면 지나가나"로 바뀐다. 위 Feasibility-Guided Planning이 방향별 실행 가능성을 지도 전체에 넣는다면, 이 논문은 같은 정보를 진입점 하나의 규칙으로 줄였다.
다만 관문은 어긋난 곳에서 턱을 넘기까지의 평균 시간을 4.2 s에서 11.3 s로 늘렸다. 시간 초과가 병목인 travplan에서는 이 대가가 작지 않으므로, 도달과 시간 초과를 함께 짝 비교해야 한다.

![Passage-Conditioned Navigation Fig. 1](https://arxiv.org/html/2611.25788v1/overview_hero.png)
*그림 — Passage-Conditioned Navigation (Fig. 1): 경로 재생은 계단·턱 앞에서 진입 자세를 맞추지 못하고, 기존 처방은 로봇 모델이나 많은 시행이 필요하다는 문제 제기. 출처: [arXiv:2611.25788](https://arxiv.org/abs/2611.25788)*

| 연구 | 층위 | 핵심 | travplan 적용 |
|---|---|---|---|
| TRG-planner | 전역 경로(비학습) | 위험 가중 그래프, 계층 관리, 대규모 실시간 | `GuidancePlanner` 대안·비교 기준 |
| DreamFlow | 로컬 내비(DRL + flow matching) | 관측 밖 지형 잠재를 상상 | **미관측 영역 탐색 한계 대응**, Planner D 확장 |
| NMoMa | 궤적 생성(diffusion) | primitive로 치우친 truncated diffusion + 최적화 | Planner D 급회전 실패 대응 |
| RoM-Nav | 내비 정책 + 고정 보행 제어기 | 축소 모델 학습 → 실제 동역학 kickstart, Poisson 안전 필터 | **Planner/Controller 분리와 같은 구조**, 운동학 시뮬 → Isaac 이전 경로 |
| ViNL | 내비 정책 + 보행 정책(따로 학습) | 운동학 내비 정책과 시각 보행 정책을 속도 명령으로 zero-shot 연결 | 층 경계를 명령 하나로 나누는 최소 구조, RoM-Nav의 출발점 |
| ABS | 빠른 정책 + 감시 + 회복 정책 | 정책 조건 도달-회피 가치로 정책 전환, 광선 11개 인식 | **RL 후학습한 Planner D의 폴백 규칙**(TP-0066). 치명 비율로 감시하는 첫 판은 TP-0078 |
| Path-conditioned RL | 로컬 정책(RL) | 경로를 관측으로만, 추종 보상 없이 | **Guidance가 틀려도 버티는 학습 Planner** |
| 행성 로버 AO-RRT + SCP | 궤적 계획(비학습) | CVaR 위험, 샘플링 → 최적화 | Planner D 선택기의 위험 항, `RiskCost` |
| Feasibility-Guided Planning | 전역 경로(학습 비용 + Dijkstra) | 정책마다 높이 지도 → 추종 보상 회귀, 8방향 텐서, VAE 분포 밖 가중 | Guidance 간선에 Controller 실행 가능성을 곱한다(TP-0151을 다시 열 경우) |
| Occlusion-Aware Stability-Oriented Planning | 궤적 계획(CEM, 비학습) | 지형 맞춤 불확실성 → 자세·접촉 분산 벌점 | 위험 항을 자세 단위로 두는 후보(상세는 인식 A.2b.7) |
| CARE | 학습 Planner 뒤 안전 층(비학습) | 추정 깊이 척력장으로 궤적을 밀어낸다 | 폴백 전에 치명 근처 후보를 밀어 고치는 판 |
| DRIP | 로컬 계획(학습, 표본 후보 평가) | LiDAR 점유 이력에서 후보 궤적별 최소 간격 분포를 예측, MMD 위험 | 보행자 벌점 포화(TP-0160) 대안의 근거, 먼저 비학습 연속 간격 항과 비교 |
| Passage-Conditioned Navigation | 경로 추종 위 진입 규칙(비학습) | 계단·턱 앞 0.7 m 관문에서 옆 어긋남·방향 검사, 벗어나면 물러나 재접근 | 경사로 진입 관문(TP-0151을 다시 열 경우) |

---

<!-- tab: 자율주행 자동차 -->

**자동차 Planner는 규칙 풀스택에서 "후보 생성, 검증, 선택"으로 모였다.** travplan의 Planner D가 후보를 내고 점수가 고르는 구조와 같은 방향이다.

**읽는 법.** B.12.1은 공개 스택, B.11은 E2E 주행, B.13은 연구 역사와 2026 상용화다. 한눈에 볼 표는 B.12.1 첫 표(공개 스택 14개), B.11 표(E2E 7편), B.13.1 표(연구 역사)다.
B.12.1은 번호로는 B.12(「로봇별 공개 스택」 탭)에 속하지만, 자동차 내용을 한자리에 모으려고 이 탭에 둔다.

### B.12.1 자율주행 자동차: 규칙 스택에서 "후보 생성, 검증, 선택"으로

> 네 로봇을 가로질러 비교한 표는 「로봇별 공개 스택」 탭의 **B.12** 머리말에 있다.

**자동차 오픈소스는 규칙 기반 풀스택(Autoware, Apollo)에서, 벤치마크 위의 학습 Planner(nuPlan, CARLA)로, 다시 둘을 섞는 구조로 왔다.**
지금의 Autoware는 생성형 Planner와 규칙 기반 Planner가 함께 후보 궤적을 내고, 규칙 검증기와 순위기가 하나를 고르는 새 계획 구조를 넣고 있다.

| 이름 | 종류 | 계획 방식 | 라이선스 | 코드(★), 문서 |
|---|---|---|---|---|
| Autoware | ROS 2 풀스택 | Lanelet2 경로, behavior path·velocity 모듈, motion velocity 모듈, 주차는 Hybrid A\* | Apache-2.0 | [autoware](https://github.com/autowarefoundation/autoware) 12.1k, [planning 코드](https://github.com/autowarefoundation/autoware_universe/tree/main/planning) |
| Apollo | 풀스택 | Frenet 좌표의 DP + 스플라인 QP(EM planner), lattice, open space | Apache-2.0 | [ApolloAuto/apollo](https://github.com/ApolloAuto/apollo) 26.8k, [planning 코드](https://github.com/ApolloAuto/apollo/tree/master/modules/planning) |
| openpilot | 양산 운전자 보조(300종 넘는 차량) | E2E 주행 모델 + 횡방향 제어기 + acados 종방향 MPC | MIT | [commaai/openpilot](https://github.com/commaai/openpilot) 63.7k |
| nuPlan devkit | 벤치마크 | 반응형 에이전트가 있는 폐루프 계획 평가 | Apache-2.0 | [motional/nuplan-devkit](https://github.com/motional/nuplan-devkit) 1.0k |
| tuplan_garage (PDM) | 규칙 기반 Planner | IDM 제안 15개를 시뮬레이션하고 점수로 선택 | Apache-2.0 | [autonomousvision/tuplan_garage](https://github.com/autonomousvision/tuplan_garage) 0.7k |
| PlanTF, PLUTO | 학습 Planner | transformer 모방 학습, 대조 학습과 증강 | 표기 없음 | [jchengai/planTF](https://github.com/jchengai/planTF) 0.4k, [jchengai/pluto](https://github.com/jchengai/pluto) 0.6k |
| PlanT | 학습 Planner(CARLA) | 객체 단위 입력의 transformer | MIT | [autonomousvision/plant](https://github.com/autonomousvision/plant) 0.3k |
| TransFuser | E2E(CARLA, NAVSIM 기준선) | 카메라·LiDAR transformer 융합 | MIT | [autonomousvision/transfuser](https://github.com/autonomousvision/transfuser) 1.6k |
| CaRL | RL Planner(CARLA, nuPlan) | 경로 완주 하나를 보상으로 쓰는 대규모 PPO | MIT + 민간 용도 조항 | [autonomousvision/CaRL](https://github.com/autonomousvision/CaRL) 0.2k |
| EPSILON | 규칙·최적화 Planner | POMDP 행동 계획 + 시공간 의미 회랑 최적화 | MIT | [HKUST-Aerial-Robotics/EPSILON](https://github.com/HKUST-Aerial-Robotics/EPSILON) 0.8k |
| Alpamayo 1, 1.5 | 추론 VLA | Cosmos-Reason VLM + flow matching 궤적 디코더 | 코드 Apache-2.0, 가중치 OpenMDW-1.1 | [NVlabs/alpamayo](https://github.com/NVlabs/alpamayo) 2.0k, [alpamayo1.5](https://github.com/NVlabs/alpamayo1.5) 0.4k |
| Waymax, GPUDrive | 학습·평가 시뮬 | JAX 가속 시뮬, GPU 다중 에이전트 시뮬 | 비상업, MIT | [waymo-research/waymax](https://github.com/waymo-research/waymax) 1.1k, [Emerge-Lab/gpudrive](https://github.com/Emerge-Lab/gpudrive) 0.6k |
| Bench2Drive | 폐루프 벤치마크 | CARLA 44개 상호작용 시나리오 | CC BY-NC-ND 4.0 | [Thinklab-SJTU/Bench2Drive](https://github.com/Thinklab-SJTU/Bench2Drive) 1.9k |
| PythonRobotics | 교육용 코드 | A\*, Frenet 최적 궤적, state lattice, MPC 예제 | MIT | [AtsushiSakai/PythonRobotics](https://github.com/AtsushiSakai/PythonRobotics) 30.6k |

**Autoware — 규칙 모듈을 쌓은 ROS 2 풀스택, 이제는 생성형 후보를 고른다**([autoware](https://github.com/autowarefoundation/autoware),
[planning 코드](https://github.com/autowarefoundation/autoware_universe/tree/main/planning), Apache-2.0, ★12.1k). 경로는 Lanelet2 지도 위에서
정한다. behavior path planner가 차선 변경, 정적·동적 장애물 회피, 출발과 주차 같은 모듈로 경로 모양을 만든다. behavior velocity planner는
횡단보도, 보도(walkway), 신호, 교차로, 과속 방지턱, 가림 지점 같은 모듈로 속도를 제한한다. motion velocity planner는 장애물 정지, 감속, 돌발
진입 대비를 맡는다. 차선이 없는 주차장은 freespace planner(Hybrid A\*, RRT\*)가 맡는다. 지금 main에는 새 계획 구조도 들어 있다. Diffusion
Planner(B.8, 2025-07 통합)와 최소 규칙 기반 Planner가 후보 궤적을 낸다. 검증기가 속도·가속도·조향률 한계, 도로 경계 이탈, 신호 위반 후보를
걸러 낸다. 순위기는 안전, 후보 출처, 품질(편안함, 진행, 일관성) 벌점으로 점수를 매기고, 선택기가 하나를 내보낸다.

**Apollo — Frenet 좌표에서 DP로 결정하고 QP로 다듬는다**([arXiv:1807.08048](https://arxiv.org/abs/1807.08048), 2018, Baidu,
[planning 코드](https://github.com/ApolloAuto/apollo/tree/master/modules/planning), Apache-2.0, ★26.8k). 차선마다 기준선을 Frenet 좌표로 두고,
경로(SL 평면)와 속도(ST 평면)를 번갈아 푼다. 먼저 장애물을 좌표계에 투영한다(E단계). 다음으로 동적 계획(DP)이 격자 위에서 거친 해를 찾아
"옆으로 비킬지, 양보할지" 같은 결정을 내리고, 그 결정으로 생긴 볼록 영역 안에서 스플라인 QP가 궤적을 매끄럽게 다듬는다(M단계). 차선별
최적 궤적을 병렬로 만든 뒤 비교해 차선 변경을 고른다. 2018년 5월까지 Apollo 차량 수십 대가 이 Planner로 3,380시간, 약 68,000 km를 폐루프로
달렸다. planning 모듈에는 이 밖에 lattice planner와 주차용 open space planner(TDR-OBCA, [arXiv:2009.11345](https://arxiv.org/abs/2009.11345))가 있다.

<details markdown="1">
<summary>자세히: Apollo EM planner의 경로·속도 최적화</summary>

**경로 QP.** Frenet 좌표에서 경로는 기준선 길이 $s$에 대한 횡방향 오프셋 $l = f(s)$다. DP가 낸 경로 $g(s)$를 안내선으로 두고, 기울기(방향),
2차 도함수(곡률), 3차 도함수(곡률 변화율)의 제곱과 안내선에서 벗어난 정도를 함께 줄인다.

$$ C_s(f) = w_1 \int (f')^2\, ds + w_2 \int (f'')^2\, ds + w_3 \int (f''')^2\, ds + w_4 \int \big(f(s) - g(s)\big)^2\, ds $$

제약은 각 기준점 $s_i$에서 $l$이 허용 범위 $[l_{\text{low},i}, l_{\text{high},i}]$ 안에 있는 것이다. 차량 방향 때문에 모서리가 범위를 벗어나지 않도록
차 앞뒤에 반원을 붙여 선형 제약으로 만든다.

**속도 DP와 QP.** 경로가 정해지면 장애물을 ST 평면에 투영하고, 시간 격자 위 구간 선형 속도 $S(t)$를 DP로 찾는다. 속도, 가속도, jerk는 차분으로
근사한다. DP는 기준 속도와의 차이, 가속도와 jerk, 장애물과의 거리 비용을 합한 목적을 최소화하고, 장애물마다 "앞서 갈지, 뒤따를지" 결정을 낸다.
그 결정이 만든 통로 안에서 스플라인 QP가 속도를 매끄럽게 한다.

**travplan에 주는 것.** "DP로 이산 결정, QP로 연속 최적화"의 두 단계는 비볼록 문제를 푸는 표준 방법이다. travplan의 GuidancePlanner(격자
Dijkstra)가 전역에서 "어느 연석 경사로로 갈지"를 정하고 Planner D가 연속 궤적을 내는 것도 같은 분업이다.

</details>

**openpilot — 양산 운전자 보조에서 도는 E2E 주행 모델**([arXiv:2504.19077](https://arxiv.org/abs/2504.19077), 2025, comma.ai,
[코드](https://github.com/commaai/openpilot), MIT, ★63.7k). 300종이 넘는 차량의 운전자 보조 시스템을 업그레이드한다. 카메라 영상을 받는 주행 모델의
출력을 차종별 횡방향 제어기(토크, 조향각 등)와 acados로 푸는 종방향 MPC가 받아 차량 명령으로 바꾼다. 2025년 논문은 손으로 짠 주행 규칙
없이, 실제 주행 데이터로 만든 on-policy 시뮬레이터(재투영 시뮬레이션, 또는 학습한 world model) 안에서 주행 정책을 학습해 실제 운전자 보조
시스템에 배포했다. 학습한 world model 안에서 정책을 학습하는 방식이 양산 제품까지 간 드문 사례다.

**PDM-Closed — 규칙 기반 제안과 점수 선택이 학습 Planner를 이겼다**([arXiv:2306.07962](https://arxiv.org/abs/2306.07962), CoRL 2023, Tübingen,
[tuplan_garage](https://github.com/autonomousvision/tuplan_garage), Apache-2.0, ★0.7k). nuPlan 2023 계획 챌린지 우승 Planner다. 차선 그래프
탐색으로 중심선을 고르고, 주변 에이전트는 8초 동안 등속으로 예측한다. IDM(차간 거리 유지 운전자 모델)을 목표 속도 5가지와 횡방향 오프셋
3가지로 돌려 제안 궤적 15개를 만든다. 각 제안을 LQR 추종과 자전거 모델로 4초 시뮬레이션하고, nuPlan 지표를 닮은 점수(규칙 준수, 진행,
편안함)로 가장 좋은 것을 고른다. 2초 안에 충돌이 예상되면 비상 제동으로 바꾼다. 논문은 학습 Planner가 장기 예측(ego-forecasting)에는 강하지만
폐루프 계획에서는 오차를 스스로 키워 도로를 벗어난다는 것을 보였다.

![PDM Fig. 1](https://arxiv.org/html/2306.07962v2/fig_1_v9.png)
*그림 — PDM (Fig. 1): 규칙 기반 IDM은 사람과 다른 차선을 골라 열린 루프 점수는 낮지만 도로에 머문다. 학습한 PDM-Open은 사람의 차선을 따라가다 0.5초 시뮬레이션 뒤부터 자기 오차를 키워 도로를 벗어난다. 출처: [arXiv:2306.07962](https://arxiv.org/abs/2306.07962)*

<details markdown="1">
<summary>자세히: IDM과 PDM-Closed의 제안·선택</summary>

**IDM.** 앞차와의 간격 $s$, 속도 차 $\Delta v$, 목표 속도 $v_0$로 가속도를 정한다. 원하는 간격 $s^*$는 정지 간격 $s_0$, 시간 간격 $T$, 제동 여유로
이루어진다.

$$ \dot v = a_{\max} \Big[ 1 - \Big(\frac{v}{v_0}\Big)^{\delta} - \Big(\frac{s^*(v, \Delta v)}{s}\Big)^2 \Big], \qquad s^* = s_0 + vT + \frac{v\, \Delta v}{2\sqrt{a_{\max} b}} $$

**제안.** 목표 속도 $v_0 \in \{0.2, 0.4, 0.6, 0.8, 1.0\} \times$ 제한 속도와 중심선 횡방향 오프셋 $\{-1, 0, +1\}$ m를 조합해 $N = 15$개를 만든다.

**선택.** 각 제안 $\tau_i$를 LQR과 자전거 모델로 굴린 $\hat\tau_i$에 점수를 매기고 가장 큰 것을 고른다. 점수는 NAVSIM의 PDMS(B.11)처럼 충돌
없음·주행 가능 영역을 곱하는 벌점으로, 진행·충돌까지 시간·편안함을 가중 평균으로 둔 형태다.

$$ \tau^* = \arg\max_{i \in \{1, \dots, 15\}} \mathrm{score}(\hat\tau_i) $$

**travplan에 주는 것.** 이 구조는 Planner D와 거의 같다. Planner D도 후보 16개를 만들고, 스워브 모델로 굴리고, 규칙 점수(TravMap 비용 적분,
치명 셀 벌점, cost-to-go)로 하나를 고른다. 차이는 후보를 만드는 쪽뿐이다. PDM은 IDM 규칙으로, Planner D는 학습한 flow matching으로 만든다.
그래서 "GuidancePlanner 경로 + 규칙으로 만든 속도·오프셋 후보 + 같은 점수기"를 비학습 Planner D로 두면, 학습 생성기가 실제로 얼마를 더하는지
잴 수 있다.

</details>

**PlanT, PlanTF, PLUTO, CaRL — 학습 Planner는 규칙을 없앤 것이 아니라 규칙의 자리를 옮겼다**(PlanT [arXiv:2210.14222](https://arxiv.org/abs/2210.14222), CoRL 2022;
PlanTF [arXiv:2309.10443](https://arxiv.org/abs/2309.10443), ICRA 2024; PLUTO [arXiv:2404.14327](https://arxiv.org/abs/2404.14327), 2024;
CaRL [arXiv:2504.17838](https://arxiv.org/abs/2504.17838), CoRL 2025). 2022–2025년의 네 편은 "학습 Planner가 규칙 기반 Planner를 대체할 수 있는가"에
차례로 답했다. 답은 "대체했지만 규칙은 다른 자리에 남았다"이다. PlanT에서 규칙은 모방할 **교사**였고, PlanTF에서는 지름길을 막는 **학습 설계**,
PLUTO에서는 후보를 고르는 **채점기**, CaRL에서는 **보상과 종료 조건**이 됐다. 비교 기준은 두 규칙 Planner다. CARLA의 expert는 다른 차의 실제 행동까지
아는 특권 정보로 미래를 계산한다. nuPlan의 PDM-Closed(위 단락, B.13.1)는 IDM 후보 15개를 시뮬레이션해 규칙 점수로 고른다.

![규칙의 자리 이동](assets/figs/rule_migration.webp)
*그림 — Planner 구성 요소별 규칙과 학습: 학습 신호, 후보 생성, 후보 선택, 안전 규칙이 들어간 자리를 방법마다 칠했다(회색 규칙, 파랑 학습, 주황 학습 + 규칙). 출처: travplan `scripts/make_doc_figures.py`, 각 논문*

![규칙 대비 점수](assets/figs/rule_vs_learned_scores.webp)
*그림 — 논문이 보고한 폐루프 점수: 왼쪽은 nuPlan Val14(비반응, x축 80부터), 오른쪽은 CARLA Longest6. PDM-Closed, PlanTF, PLUTO는 PLUTO 논문 표, CaRL은 CaRL 논문 값이다(CaRL 논문의 PDM-Closed는 CaRL보다 1.5점 높다). 출처: travplan `scripts/make_doc_figures.py`*

| 연도 | 방법 | 규칙의 자리 | 규칙 기반 대비 |
|---|---|---|---|
| 2022 | PlanT | 데이터를 만드는 교사 | CARLA에서 교사를 넘음(81.4 대 76.9, 정답 인식 전제) |
| 2023 | PlanTF | 입력과 증강 설계(지름길 차단) | nuPlan 긴 꼬리(Test14-hard 비반응)에서만 넘음 |
| 2024 | PLUTO | 후보 채점기 + 충돌 손실 | nuPlan Val14에서 처음 넘음(93.21 대 93.08). 채점기를 빼면 89.04 |
| 2025 | CaRL | 보상과 종료 조건 | 후처리 없이 91.3. PDM-Closed보다 1.5점 낮음 |

**PlanT — 객체 목록을 읽는 transformer가 규칙 교사를 흉내 낸다**(CoRL 2022, Tübingen, [코드](https://github.com/autonomousvision/plant), MIT).
장면을 격자 영상 대신 **객체 토큰**으로 넣는다. 토큰마다 6개 속성 $\{z, x, y, \varphi, w, h\}$를 둔다. 차량 토큰은 30 m 안의 차량이고 $z$는 속도다.
경로 토큰은 앞쪽 경로 점을 Ramer-Douglas-Peucker로 줄여 만든 구간이고, $z$는 순서, 폭은 차선 폭이다. BERT식 인코더가 학습 가능한 `[CLS]` 토큰으로
장면을 모으고, GRU 디코더가 ego waypoint를 낸다. PID가 그 waypoint를 따라간다. 보조 과제로 다른 차량의 미래 속성을 예측해, 인코더가 미래에
필요한 정보를 담게 한다. 학습 데이터는 규칙 expert가 모은 228k 프레임이다.

Longest6 Driving Score는 PlanT 81.4, expert 76.9였다. 다른 차의 행동을 모르는 학습 Planner가 그것을 아는 교사를 넘었다. 행동 정보 없이 등속을
가정한 규칙 Planner는 38.0이었다. 픽셀 입력 Planner보다 추론이 5.3배 빨랐고, attention으로 결정에 쓴 차량을 보여 준다. 다만 인식은 시뮬레이터
정답이다. 카메라와 LiDAR 인식 모듈을 붙이면 57.7로 떨어진다.

![PlanT attention](https://raw.githubusercontent.com/autonomousvision/plant/main/gfx/plant_teaser.gif)
*그림 — PlanT (README): 주행 중 각 차량에 준 attention. 빨간 차량일수록 결정에 크게 쓰였다. 출처: [autonomousvision/plant](https://github.com/autonomousvision/plant)*

**PlanTF — 모방 Planner가 규칙에 지는 이유는 지름길 학습이다**(ICRA 2024, [코드](https://github.com/jchengai/planTF), 라이선스 표기 없음).
차량, 지도 polyline, ego 상태를 따로 인코딩하고 transformer로 합쳐 ego 궤적과 주변 차량 궤적을 함께 낸다. 규칙 후처리나 폴백은 없다. 이 논문의
발견은 **지름길 학습(shortcut learning)**이다. 현재 속도, 가속도, 조향각을 넣으면 모델은 장면 대신 "지금 하던 대로"를 외운다. 그래서 열린 루프
점수는 좋은데 폐루프에서 오차가 쌓인다. 위치와 방향만 넣은 모델이 폐루프에서 오히려 나았다.

해결책은 둘이다. **State Dropout Encoder**는 학습 중 운동 상태 임베딩을 무작위로 가려, 상태 없이도 장면에서 답을 찾게 한다. **상태 교란 증강**은
조금 어긋난 시작 상태에서 회복하는 법을 가르친다. 교란 뒤 좌표를 다시 정규화하지 않으면 학습과 시험의 분포가 어긋나 효과가 없다. nuPlan
Test14-hard(비반응)에서 72.7로 PDM-Closed(65.9)를 넘었다. 반응형 교통(61.7 대 75.8)과 Val14(84.8 대 93)에서는 규칙이 앞섰다.

![PlanTF state dropout](https://arxiv.org/html/2309.10443v1/state_attn_dropout.png)
*그림 — PlanTF State Dropout Encoder: ego 상태를 선형층으로 임베딩한 뒤 일부를 가리고(state dropout), 학습 query가 cross attention으로 모은다. 출처: [arXiv:2309.10443](https://arxiv.org/abs/2309.10443)*

**PLUTO — 후보를 여럿 만들고 규칙 채점기와 함께 골라 처음으로 규칙을 넘었다**(2024, [코드](https://github.com/jchengai/pluto), 라이선스 표기 없음).
DETR식 query 디코더다. 횡방향 query는 반경 120 m 안의 참조선(차선 중심선)에서, 종방향 query는 학습 가능한 12개에서 온다. 둘을 짝지어 참조선 수 × 12개의
후보 궤적을 한 번에 낸다. 궤적은 8초 × 10 Hz이고 채널은 위치, 방향, 속도이며, 후보마다 신뢰도가 붙는다. attention을 횡방향과 종방향으로 나눠 계산량을
줄였다. 참조선이 없는 주차장 같은 곳을 위해 참조선 없는 궤적 하나를 더 낸다.

학습에는 규칙을 두 가지 방식으로 넣었다. 하나는 **미분 가능한 충돌 손실**이다. 차량을 원 3개로 덮고, 부호 거리장(ESDF)을 쌍선형 보간해 장애물
안으로 들어간 만큼 hinge 손실을 준다. 다른 하나는 **대조 모방 학습**이다. 상태 교란과 무관한 차량 제거는 행동이 그대로여야 하는 긍정 예시다.
앞차 제거·삽입, 상호작용 차량 제거, 신호 반전은 행동이 바뀌어야 하는 부정 예시다. 추론에서는 신뢰도 상위 20개를 LQR과 자전거 모델로 시뮬레이션하고,
충돌·TTC·주행 가능 영역·편안함·진행·교통 규칙으로 규칙 점수를 매겨 $\pi = \pi_{\text{rule}} + 0.3\,\pi_{\text{learned}}$가 가장 큰 후보를 고른다.
Val14(비반응)에서 93.21로 PDM-Closed(93.08)를 처음 넘었다. 채점기를 빼면 89.04다. 이긴 차이(+0.13)보다 채점기의 몫(+3.5)이 크다.

![PLUTO architecture](https://arxiv.org/html/2404.14327v1/architecture.png)
*그림 — PLUTO (Fig. 2): 장면 토큰을 transformer로 인코딩하고, 참조선에서 온 횡방향 query와 학습 종방향 query를 짝지어 횡·종 self-attention과 장면 cross-attention을 거쳐 궤적과 점수를 낸다. 출처: [arXiv:2404.14327](https://arxiv.org/abs/2404.14327)*

<details markdown="1">
<summary>자세히: PLUTO의 충돌 손실과 대조 학습</summary>

**충돌 손실.** 차량을 반지름 $R_c$인 원 $N_c = 3$개로 덮는다. 시각 $t$에 원 중심 $i$에서 ESDF 값 $d_i^t$를 쌍선형 보간으로 읽고, 여유 $\epsilon$을 둔
hinge로 벌한다. 궤적을 영상으로 그리지 않아서 배치 전체를 한 번에 계산한다.

$$ \mathcal L_{\text{aux}} = \frac{1}{T_f} \sum_{t=1}^{T_f} \sum_{i=1}^{N_c} \max\!\big(0,\; R_c + \epsilon - d_i^t\big) $$

**대조 학습.** 원래 장면의 잠재 $z$, 긍정 증강 $z^+$, 부정 증강 $z^-$를 인코더와 투영 MLP로 만들고 triplet 대조 손실로 $z$를 $z^+$ 쪽으로 당기고
$z^-$에서 민다. 전체 손실은 모방, 예측, 충돌, 대조 손실을 가중치 1로 더한다. 대조 학습은 Val14에서 +0.97점을 보탰다.

**travplan에 주는 것.** Planner D의 선택기는 PLUTO의 채점기와 같은 자리다. 부정 예시 증강(치명 셀 삽입, 보행자 삽입)은 Planner D 시연 데이터에
그대로 쓸 수 있다.
</details>

**CaRL — 규칙을 보상에 넣고 단순한 보상으로 강화학습을 키웠다**(CoRL 2025, Tübingen, [코드](https://github.com/autonomousvision/CaRL), MIT + 민간 용도 조항).
입력은 BEV 의미 격자(256 × 256 × 10: 도로, 경로, 차선, 차량, 보행자)와 속도 같은 측정값이다. 2M 파라미터 CNN이 조향과 가·감속을 Beta 분포로 직접 낸다.
가치 함수는 남은 시간과 남은 경로 같은 특권 정보를 더 받는다. 보상은 한 줄이다.

$$ r_t = \mathrm{RC}_t \cdot \prod_k p_{k,t} - T $$

$\mathrm{RC}_t$는 그 스텝의 경로 완주 증가분이다. 충돌과 신호 위반은 에피소드를 끝내고 벌점 $T = 1$을 준다. 과속과 불편함은 그 프레임의 보상에
곱하는 감점 $p \in [0, 1)$이다. 얻을 수 있는 보상이 완주 100으로 유한해서 보상 꼼수가 없다. 속도·방향·위치 항을 더한 복잡한 보상(Roach)은
mini-batch를 256에서 1024로 키우면 Driving Score가 34에서 2로 무너졌다. 초록불에서 기다리는 것 같은 국소해에 빠진다. 단순 보상은 21에서 38로 올랐다.
그래서 PPO를 8×A100 노드 하나에서 CARLA 3억, nuPlan 5억–10억 샘플까지 키웠다. 규칙 후처리 없이 nuPlan Val14에서 91.3(비반응), 90.6(반응)이었고
추론은 14 ms였다. PDM-Closed보다 1.5점 낮고, CARLA longest6 v2에서는 규칙 기반 PDM-Lite(73)보다 낮은 64였다.

![CaRL observation](https://arxiv.org/html/2504.17838v2/gfx/AC_PPO_025_04_longest6_15_0478.png)
*그림 — CaRL (주행 화면): 왼쪽은 정책이 받는 BEV 입력(도로, 차선, 경로, 차량), 오른쪽 위는 가치 함수만 받는 특권 입력(남은 시간, 막힘, 남은 경로), 오른쪽 아래는 조향과 가·감속의 Beta 분포다. 출처: [arXiv:2504.17838](https://arxiv.org/abs/2504.17838)*

**travplan에 주는 의미.** 네 편은 travplan Planner의 세 부분에 하나씩 대응한다. 학습 데이터는 PlanT형이다. Guidance + MPPI라는 규칙·최적화 교사를
흉내 내므로 교사를 넘기 어렵다. 선택은 PLUTO형이다. Planner D의 12/12 가운데 생성기와 선택기의 몫을 나눠 재야 한다(아래 단락의 비학습 후보 기준선).
Planner D는 현재 속도를 조건으로 받으므로 PlanTF의 지름길 문제를 점검할 만하다. 폐루프 RL 후학습(TP-0066)의 보상은 CaRL처럼 "진행 × 곱하는 감점,
치명 셀과 충돌은 종료"로 단순하게 둔다. PlanTF와 PLUTO 코드는 라이선스 표기가 없어 연구 참고용이다.

**Alpamayo — 공개된 자율주행 추론 VLA**([arXiv:2511.00088](https://arxiv.org/abs/2511.00088), 2025, NVIDIA,
[Alpamayo 1](https://github.com/NVlabs/alpamayo), [Alpamayo 1.5](https://github.com/NVlabs/alpamayo1.5), 코드 Apache-2.0, 가중치 OpenMDW-1.1).
여러 카메라 영상과 자차 움직임을 VLM(Cosmos-Reason)이 받아 사고 연쇄와 이산 궤적 토큰을 내고, flow matching 행동 디코더가 이를 기구학적으로
가능한 연속 waypoint로 바꾼다. 주행 결정과 인과로 이어진 추론 데이터(Chain of Causation)로 지도 학습한 뒤 RL로 추론과 행동의 일관성을 높였다.
어려운 경우에서 궤적만 내는 기준선보다 계획 정확도가 최대 12% 높았고 폐루프 근접 조우가 35% 줄었으며, 실차에서 99 ms 지연으로 돌았다.
2026-03에 나온 1.5판(10B)은 H100 기준 샘플 하나 추론에 VRAM 약 24 GB가 든다.

![Alpamayo-R1 Fig. 1](https://arxiv.org/html/2511.00088v2/main_arch_1.png)
*그림 — Alpamayo-R1 (Fig. 1): 여러 카메라 영상과 자차 움직임에서 VLM이 추론과 이산 궤적 토큰을 내고, flow matching 행동 전문가가 연속 waypoint로 바꾼다. 출처: [arXiv:2511.00088](https://arxiv.org/abs/2511.00088)*

**travplan에 주는 의미.** ==자동차 스택도 Planner D처럼 후보를 여러 개 만들고, 규칙으로 거르고, 점수로 하나를 고르는 쪽으로 모였다.== Autoware의
새 구조(생성형과 규칙 기반 후보, 검증기, 순위기)와 PDM-Closed가 그 예다. travplan에 바로 가져올 것은 둘이다. 하나는 규칙으로 후보를 만드는 비학습
Planner D로 학습 생성기의 기여를 재는 것이다. 다른 하나는 Autoware식 검증기다. 선택 전에 스워브 한계와 치명 셀을 어기는 후보를 명시적으로 걸러
내고, 모두 걸러지면 GuidancePlanner 경로로 넘어간다. 차선, 신호, 교차로 모듈은 보도 로봇에는 대부분 필요 없지만, Autoware의 횡단보도와 보도
모듈은 보도 로봇이 차도를 건널 때의 규칙 참고가 된다.

### B.11 E2E 자율주행: 인식에서 계획까지 한 네트워크로

**자율주행 E2E 연구는 "모든 인식 과제를 계획을 위해 배치한다"(UniAD, 2023)에서 출발했다.** 이후 표현을 벡터와 희소 형태로 가볍게
하고(VAD, SparseDrive), 평가를 폐루프에 가깝게 바꾸고(NAVSIM), 규칙 기반 점수를 학습에 증류하는(Hydra-MDP) 쪽으로 왔다. 2024년부터는
VLM을 계획에 넣는 흐름(DriveVLM, EMMA)이 더해졌다. travplan은 자동차가 아니지만, 후보 궤적을 점수로 고르는 설계와 평가 지표는
그대로 가져올 수 있다. 생성형 E2E 계획(DiffusionDrive, GoalFlow)은 생성형 궤적 탭(B.8.0, B.8.2)에 있다.

| 연도 | 이름 | 바꾼 것 | 결과 | 코드(★) |
|---|---|---|---|---|
| 2023 | UniAD | 추적·지도·예측·occupancy·계획을 query로 잇는 계획 중심 설계 | nuScenes 모든 과제 최고, CVPR 2023 최우수 논문 | [OpenDriveLab/UniAD](https://github.com/OpenDriveLab/UniAD) 4.8k |
| 2023 | VAD | 장면을 완전히 벡터로 표현하고 벡터 제약으로 계획 | 충돌률 29.0% 감소, 2.5배 빠름 | [hustvl/VAD](https://github.com/hustvl/VAD) 1.4k |
| 2024 | SparseDrive | 희소 표현, 예측과 계획 병렬, 충돌 인식 재채점 | 모든 과제에서 이전 최고보다 좋고 더 빠름 | [swc-17/SparseDrive](https://github.com/swc-17/SparseDrive) 1.0k |
| 2024 | NAVSIM | 비반응 시뮬레이션 지표(PDMS) | CVPR 2024 챌린지 143팀 463개 제출 | [autonomousvision/navsim](https://github.com/autonomousvision/navsim) 1.1k |
| 2024 | Hydra-MDP | 궤적 어휘와 규칙 기반 교사 점수 증류 | NAVSIM 챌린지 1위 | [NVlabs/Hydra-MDP](https://github.com/NVlabs/Hydra-MDP) 0.4k |
| 2024 | DriveVLM | VLM의 장면 이해와 기존 스택의 결합(Dual) | 양산차 배포 | — |
| 2024 | EMMA | 다중모달 LLM 위에서 모든 출력을 텍스트로 | nuScenes 운동 계획 최고 | — |

**UniAD — 모든 과제를 계획을 위해**([arXiv:2212.10156](https://arxiv.org/abs/2212.10156), CVPR 2023 최우수 논문, OpenDriveLab 등,
[코드](https://github.com/OpenDriveLab/UniAD)). 기존
시스템은 인식, 예측, 계획을 따로 두거나 한 네트워크에 헤드만 여럿 달았다. 그래서 오차가 쌓이고 과제끼리 협력하지 못했다. UniAD는 추적,
온라인 지도, 운동 예측, occupancy 예측, 계획을 한 네트워크에 넣고, 과제 사이를 query로 이어 앞 단계 모두가 계획에 기여하게 했다. 모든
인식·예측 모듈은 transformer decoder 구조이고, 마지막의 attention 기반 Planner가 앞 단계에서 얻은 지식으로 자차 waypoint를 낸다. nuScenes에서
모든 과제의 이전 최고를 크게 앞섰다.

![UniAD Fig. 2](https://arxiv.org/html/2212.10156v2/pipeline3_new.png)
*그림 — UniAD (Fig. 2): 인식과 예측 모듈이 task query로 이어지고, 마지막 attention 기반 Planner가 앞 단계의 지식으로 자차 waypoint를 예측하는 계획 중심 파이프라인. 출처: [arXiv:2212.10156](https://arxiv.org/abs/2212.10156)*

**VAD — 장면을 벡터로 표현하면 빠르고 안전하다**([arXiv:2303.12077](https://arxiv.org/abs/2303.12077), ICCV 2023, HUST 등,
[코드](https://github.com/hustvl/VAD)). 조밀한 래스터
표현(occupancy, 의미 지도) 대신 에이전트의 움직임과 지도 요소를 벡터로 표현한다. 이 벡터를 인스턴스 단위의 명시적 계획 제약으로 쓴다.
자차와 다른 에이전트 사이의 종·횡 안전거리, 차선 경계를 넘지 않기, 가장 가까운 차선 방향 따르기가 그것이다. 래스터 표현과 손으로 만든
후처리를 없애, VAD-Base는 평균 충돌률을 29.0% 줄이면서 2.5배 빨랐다. VAD-Tiny는 비슷한 계획 성능으로 최대 9.3배 빨랐다.

**SparseDrive — BEV 없이 희소 표현으로**([arXiv:2405.19620](https://arxiv.org/abs/2405.19620), 2024, [코드](https://github.com/swc-17/SparseDrive)). 무거운 BEV 특징 대신 검출, 추적,
온라인 지도를 대칭 구조의 희소 인식 모듈로 통일했다. 예측과 계획이 매우 비슷한 문제라는 점에 착안해 둘을 병렬로 둔다. 계획을 다봉
문제로 보아 여러 후보를 내고, 충돌을 고려한 재채점으로 합리적이고 안전한 궤적을 고른다. 모든 과제에서 이전 최고를 크게 앞서면서 학습과
추론이 훨씬 효율적이었다.

**NAVSIM — 열린 루프와 닫힌 루프 사이의 평가**([arXiv:2406.15349](https://arxiv.org/abs/2406.15349), NeurIPS 2024 Datasets and Benchmarks,
[코드](https://github.com/autonomousvision/navsim)).
실제 데이터의 열린 루프 평가(변위 오차)는 쉽지만 폐루프 성능을 반영하지 못한다. 시뮬레이터 폐루프 평가는 비싸고 실제와 차이가 크다.
NAVSIM은 테스트 장면의 BEV 추상화를 4초 동안 펼쳐 진행도, 충돌까지 시간 같은 시뮬레이션 지표를 계산하되, 평가하는 정책과 환경이 서로
영향을 주지 않는 비반응 방식으로 둔다. 이 점수(PDMS)가 변위 오차보다 폐루프 결과와 잘 맞는다. CVPR 2024 챌린지에 143팀이 463개를
제출했고, TransFuser 같은 단순한 방법이 UniAD 같은 대형 E2E 모델과 맞먹는다는 것이 드러났다.

![NAVSIM Fig. 1](https://arxiv.org/html/2406.15349v2/fig_teaser_v6.png)
*그림 — NAVSIM (Fig. 1): 평균 변위 오차는 사람 주행 기록과 다르면 안전한 궤적도 벌한다. NAVSIM은 충돌과 지도 준수를 보는 시뮬레이션 기반 지표로 평가한다. 출처: [arXiv:2406.15349](https://arxiv.org/abs/2406.15349)*

**Hydra-MDP — 규칙 기반 점수를 학습에 증류한다**([arXiv:2406.06978](https://arxiv.org/abs/2406.06978), CVPR 2024 E2E 주행 챌린지 1위, NVIDIA 등,
[코드](https://github.com/NVlabs/Hydra-MDP)).
nuPlan 궤적 70만 개를 K-means로 묶어 궤적 어휘(4,096개나 8,192개)를 만든다. 어휘의 각 궤적에 대해 사람 시연과의 유사도(모방 점수)와 규칙
기반 지표(충돌 없음, 주행 가능 영역, 충돌까지 시간, 편안함, 진행도) 점수를 여러 헤드가 예측한다. 규칙 기반 점수의 정답은 학습 데이터 전체에서
어휘 궤적을 오프라인 시뮬레이션해 만든다. 추론 때는 점수들의 가중 로그 합이 가장 좋은 궤적을 고른다. 미분할 수 없는 후처리 없이, 환경이
계획에 주는 영향을 네트워크가 직접 배운다.

![Hydra-MDP Fig. 2](https://arxiv.org/html/2406.06978v4/arch_pic.png)
*그림 — Hydra-MDP (Fig. 2): 영상과 LiDAR에서 환경 토큰을 만들고, 궤적 어휘 query가 여러 예측 헤드(모방 점수와 규칙별 점수)를 거쳐 궤적마다 점수를 낸다. 출처: [arXiv:2406.06978](https://arxiv.org/abs/2406.06978)*

**DriveVLM과 EMMA — VLM을 주행 계획에 넣는다**([DriveVLM arXiv:2402.12289](https://arxiv.org/abs/2402.12289), 2024;
[EMMA arXiv:2410.23262](https://arxiv.org/abs/2410.23262), TMLR, Waymo). DriveVLM은 VLM이 장면 설명, 장면 분석, 계층적 계획을 사고 연쇄로
내게 했다. VLM의 약한 공간 추론과 큰 계산량을 보완하려고 기존 주행 파이프라인과 결합한 DriveVLM-Dual을 만들어 양산차에 배포했다. EMMA는
Gemini 같은 다중모달 LLM 위에서 카메라 영상을 받아 계획 궤적, 3D 물체, 도로 그래프를 모두 **텍스트로** 낸다. 내비 지시와 자차 상태 같은
입력도 텍스트로 넣는다. nuScenes 운동 계획에서 최고 성능을 냈고, 세 과제를 함께 학습하면 세 과제 모두 좋아졌다.

<details markdown="1">
<summary>자세히: NAVSIM의 PDMS와 Hydra-MDP의 점수 증류</summary>

**PDMS.** 하위 점수는 모두 $[0, 1]$이다. 충돌 없음(NC)과 주행 가능 영역 준수(DAC)는 곱하는 벌점이라, 하나라도 0이면 그 장면의 점수가
0이다(정지 물체와의 충돌은 0.5). 진행도(EP), 충돌까지 시간(TTC), 편안함(C)은 가중 평균으로 합치고, 가중치는 5, 5, 2다.

$$ \mathrm{PDMS} = \Big( \prod_{m \in \{\mathrm{NC},\, \mathrm{DAC}\}} s_m \Big) \times \frac{5\, s_{\mathrm{EP}} + 5\, s_{\mathrm{TTC}} + 2\, s_{\mathrm C}}{12} $$

진행도는 규칙 기반 Planner(PDM-Closed)가 낼 수 있는 안전한 진행의 상한 대비 비율이다. TTC는 4초 안에 등속 가정의 충돌까지 시간이 임계값
아래로 떨어지면 0이다. 편안함은 가속도와 jerk를 임계값과 비교한다.

**Hydra-MDP의 점수 증류.** 어휘 궤적 $i$와 지표 $m$마다 오프라인 시뮬레이션 점수 $\hat S^m_i$를 정답으로, 예측 $S^m_i$에 이진 교차 엔트로피를 건다.

$$ \mathcal L_{\text{kd}} = -\sum_{m, i} \Big[ \hat S^m_i \log S^m_i + \big(1 - \hat S^m_i\big) \log\big(1 - S^m_i\big) \Big] $$

추론 때는 모방 점수와 규칙 점수의 가중 로그 합으로 비용을 만들고, 가장 작은 궤적을 고른다. 격자 탐색으로 찾은 가중치는 모방 점수가
0.01–0.1, 규칙 점수가 0.1–10 범위였다. 규칙 점수를 모방보다 우선해야 한다는 뜻이다.

$$ \tilde f(T_i) = -\Big( w_1 \log S^{\text{im}}_i + w_2 \log S^{\text{NC}}_i + w_3 \log S^{\text{DAC}}_i + w_4 \log\big(5 S^{\text{TTC}}_i + 2 S^{\text{C}}_i + 5 S^{\text{EP}}_i\big) \Big) $$

**travplan에 주는 것.** travplan 벤치마크는 성공률과 실패 종류(치명 셀, 전복, 보행자 충돌, 시간 초과)를 따로 센다. PDMS처럼 "치명 셀
진입, 전복, 충돌은 곱하는 벌점, 진행도·jerk·보행자 여유는 가중 평균"으로 한 점수를 더하면 seed 수가 적어도 스택을 비교하기 쉽다. Planner D의 후보 선택은
손으로 정한 규칙 점수(비용 적분, 치명 셀 벌점, cost-to-go)다. Hydra-MDP처럼 후보마다 그 점수를 예측하도록 증류하면, TravMap에 없는 영상
특징도 선택에 쓸 수 있다.

</details>

**travplan에 주는 의미.** ==E2E 주행의 결론은 "하나를 회귀하지 말고, 후보를 만들고 규칙과 학습 점수로 고른다"이다.== SparseDrive의
재채점, Hydra-MDP의 증류, GoalFlow의 점수기가 모두 이 구조이고, Planner D도 같다. 자동차 E2E 모델 자체는 멀티카메라 리그와 도로 지도를
전제해 보도 로봇에 옮기기 어렵다. 가져올 것은 평가(PDMS식 점수)와 선택(점수 증류) 설계다.

### B.13 자율주행 Planner: 연구 역사, 상용화, 지금의 관심 주제

**자율주행 Planner는 세 번 바뀌었다.** 2004–2017년은 규칙과 최적화의 시대였다. 2018–2022년은 학습 예측 위에 규칙 계획을 얹었다.
2023년부터는 인식에서 계획까지 한 네트워크로 학습하는 E2E가 주류가 됐다. 2025–2026년의 관심은 "모방 다음"이다. 시뮬레이션과 world
model 안의 강화학습으로 다듬고(후학습), 폐루프로 평가하고, 규모를 키우고, 규칙 기반 안전 층으로 감싼다. 상용 무인 서비스는 모듈형 +
대규모 학습 쪽(Waymo, Baidu)이 먼저 규모를 냈고, 단일 E2E 네트워크 쪽(Tesla, Wayve)이 뒤따르고 있다.

**한눈에 보기**

- **흐름**: 규칙·최적화(2005–2017) → 학습 예측 + 규칙 계획(2018–2022) → E2E(2023–) → 후학습(RL)·추론·world model(2025–).
- **상용화**: 모듈형 + 대규모 학습(Waymo 주당 50만 회, Baidu 본토 100% 무인)이 앞서고, 단일 E2E(Tesla, Wayve)가 뒤따른다. 모두 학습 계획 위에 규칙 안전 층을 둔다.
- **현대차그룹**: Motional은 E2E + 규칙 하이브리드로 2026년 말 라스베이거스 무인을 노리고, 42dot의 카메라 중심 E2E(Atria AI)는 NVIDIA 트랙 뒤인 2029년 양산이 목표다.
- **지금의 관심**: 3DGS·시뮬 안의 RL 후학습(RAD 충돌 1/3), 폐루프 평가(NAVSIM v2), 스케일링 법칙, 추론 VLA 논쟁(Alpamayo-R1 대 NoRD).
- **travplan**: Planner D를 폐루프 RL로 후학습한다(TP-0066).

![자율주행 Planner 연표](assets/figs/av_planner_timeline.webp)
*그림 — 자율주행 Planner의 연구(위)와 상용화(아래) 흐름. 출처: travplan `scripts/make_doc_figures.py`*

**영상.** Tesla가 ICCV 2025에서 E2E FSD와 신경 world simulator를 설명한 기조 강연([X 게시물](https://x.com/aelluswamy/status/1981644831790379245)),
3DGS 현장 복제로 휴머노이드 정책을 학습하는 NVIDIA 영상([YouTube](https://www.youtube.com/watch?v=1XtBPY4i780), 리서치 A.8.1)이 이 탭의 흐름을 보여 준다.

기술 상세는 다른 탭에 있다. E2E 모델(UniAD, VAD, NAVSIM, Hydra-MDP, EMMA)은 B.11, 오픈소스 스택(Autoware, Apollo, CaRL, Alpamayo)은
B.12.1, 생성형 궤적(Diffusion Planner, DiffusionDrive, GoalFlow)은 B.8이다. 이 탭은 그 위의 흐름과 산업을 본다.

#### B.13.1 연구 역사

| 연도 | 이정표 | 바꾼 것 |
|---|---|---|
| 2005–2007 | DARPA Grand·Urban Challenge(Stanley, Boss) | 임무·행동·운동의 3층 계획, 행동은 상태 기계, 운동은 lattice 탐색 |
| 2016 | NVIDIA PilotNet | 카메라 영상에서 조향각을 CNN 하나로 회귀(첫 E2E 시연) |
| 2018 | Apollo EM planner | Frenet 좌표에서 DP로 경로를 고르고 스플라인 QP로 다듬는 양산형 구조 |
| 2018 | ChauffeurNet(Waymo) | 3,000만 예시로도 순수 모방은 부족했다. 전문가 주행을 흔들어 충돌·이탈 상황을 합성하고 벌점 손실을 더함 |
| 2021 | nuPlan(Motional) | 반응형 에이전트가 있는 폐루프 계획 벤치마크. 같은 회사가 2019년 nuScenes를 공개했다 |
| 2023 | PDM(“Parting with Misconceptions”) | 규칙 기반 IDM 후보 선택이 nuPlan 1위, 열린 루프 지표가 오해를 부른다는 반성 |
| 2023 | UniAD, VAD | 인식·예측·계획을 계획 중심으로 한 네트워크에(B.11) |
| 2023–2024 | Tesla FSD v12 | 양산 차량에 단일 E2E 네트워크 배포 |
| 2024 | NAVSIM, Hydra-MDP, EMMA | 비반응 시뮬 지표, 규칙 점수 증류, 다중모달 LLM 주행(B.11) |
| 2025 | Diffusion Planner, DiffusionDrive, GoalFlow | 생성형 궤적(B.8) |
| 2025 | RAD, CaRL | 3DGS·시뮬 안의 대규모 강화학습 |
| 2025 | Waymo 스케일링 법칙 | 50만 시간 데이터에서 계산량에 대한 거듭제곱 법칙, 폐루프 지표도 개선 |
| 2025 | Alpamayo-R1, NAVSIM v2 | 인과 추론 VLA, 3DGS 의사 시뮬레이션 평가 |
| 2026 | NoRD, DriveZero, 후학습 서베이 | 추론 주석 없는 VLA, 사람 궤적 없는 E2E, 후학습의 정리 |

**ChauffeurNet — 모방만으로는 부족하다는 첫 산업 증거**([arXiv:1812.03079](https://arxiv.org/abs/1812.03079), 2018, Waymo). 3,000만 개
주행 예시로 행동 복제를 해도 복잡한 상황을 다루지 못했다. 저자들은 전문가 궤적에 교란을 넣어 충돌과 도로 이탈 직전 상황을 합성하고,
모방 손실에 충돌·이탈 벌점과 진행 보상을 더했다. 이 "모방 + 합성한 실패 + 벌점" 구조가 이후 학습 Planner의 기본형이 됐다.

**PDM — 규칙 기반 후보 선택이 학습 Planner를 이겼다**([arXiv:2306.07962](https://arxiv.org/abs/2306.07962), CoRL 2023). nuPlan에서 IDM
후보 15개를 시뮬레이션해 점수로 고르는 단순한 규칙 Planner가 1위를 했다. 열린 루프 지표(정답 궤적과의 거리)로 좋은 모델이 폐루프에서는
나쁠 수 있음을 보였다. 이 반성이 NAVSIM의 PDMS와 Hydra-MDP의 규칙 점수 증류로 이어졌다(B.11).

#### B.13.2 상용화 (2026-09 기준)

| 회사 | Planner 구조 | 센서 | 규모 | 출처 |
|---|---|---|---|---|
| Waymo | 모듈형 + 대규모 학습(연구: EMMA, 스케일링 법칙) | LiDAR + 카메라 + 레이더 | 차량 4,000대 이상, 주당 유료 50만 회 이상, 14개 도시, 연말 주당 100만 회 목표 | [TechCrunch](https://techcrunch.com/2026/03/27/waymo-skyrocketing-ridership-in-one-chart/), [Automotive World](https://www.automotiveworld.com/news/waymos-metric-for-2026-success-one-million-weekly-rides/) |
| Baidu Apollo Go | 모듈형 + 학습 | LiDAR + 카메라 + 레이더 | 2025-02부터 중국 본토 모든 도시 100% 무인, 2026년 1분기 무인 운행 320만 회, 누적 2,200만 회 이상 | [Baidu 6-K](https://www.sec.gov/Archives/edgar/data/1329099/000119312526110843/d34060dex991.pdf) |
| Pony.ai, WeRide | 모듈형 + 학습 | LiDAR + 카메라 + 레이더 | Pony 1,700대 이상(2026년 3,000대 목표), WeRide 중국 약 1,000대와 아부다비 무인 | [Yahoo Finance](https://finance.yahoo.com/news/chinas-av-push-bidu-pony-124400879.html) |
| Tesla | 단일 E2E 네트워크(제어에서 영상까지 기울기가 흐름), 신경 world simulator로 평가 | 카메라만 | 오스틴·댈러스·휴스턴 무인 로보택시, 고객 차량 무감독 FSD는 2026년 4분기 목표 | [Teslarati(ICCV 2025)](https://www.teslarati.com/tesla-vp-explains-why-end-to-end-ai-future-self-driving/), [Electrek](https://electrek.co/2026/04/22/tesla-elon-musk-unsupervised-fsd-consumer-cars-q4-delay-again/) |
| Wayve | 단일 E2E 네트워크(AV2.0, 지도 없음) | 카메라 6 + 레이더 | 2026-09 Uber와 런던 로보택시, 2027년 Nissan ProPILOT(L2+) 양산 | [Wayve](https://wayve.ai/press/wayve-nissan-uber-robotaxi-collaboration/), [Nissan](https://wayve.ai/press/nissan-wayve-sign-definitive-agreements/) |
| Mobileye | Compound AI + RSS + Primary–Guardian–Fallback | VW ID.Buzz: 카메라 13, LiDAR 9, 레이더 5 | 2026년 미국 로스앤젤레스부터 VW·Uber 로보택시 | [Mobileye CES 2026](https://www.mobileye.com/blog/takeaways-from-the-mobileye-press-conference-with-ceo-prof-amnon-shashua-at-ces-2026/), [New Atlas](https://newatlas.com/automotive/volkswagen-moia-id-buzz/) |
| NVIDIA | 플랫폼(Alpamayo 추론 VLA 공개, B.12.1) | — | 완성차·로보택시 회사에 공급 | [NVlabs/alpamayo](https://github.com/NVlabs/alpamayo) |
| Motional(현대차그룹) | 대형 주행 모델 하나로 합친 E2E + 규칙 기반 소프트웨어(2024년부터 전환) | LiDAR + 카메라 + 레이더 + 초음파(IONIQ 5 로보택시) | 2026-03 라스베이거스 Uber 시범(운전석 감독자 탑승), 2026년 말 무인 L4 목표 | [TechCrunch](https://techcrunch.com/2026/01/11/motional-puts-ai-at-center-of-robotaxi-reboot-as-it-targets-2026-for-driverless-service/), [현대차그룹](https://www.hyundaimotorgroup.com/en/story/motional-robotaxi-las-vegas-pilot-service) |
| 현대차그룹(42dot·AVP) | 두 트랙: NVIDIA 플랫폼 기반 양산 ADAS와 자체 E2E인 Atria AI, VLA 병행 개발 | Atria 시험차(IONIQ 6): 카메라 8 + 레이더 1, LiDAR 없음. 양산 센서는 NVIDIA DRIVE Hyperion 10으로 표준화 | NVIDIA 기반 L2+ 2028 상반기·L2++ 2028 하반기, Atria L2++ 2029 하반기. Waymo에 IONIQ 5 공급(2026년 4분기 인도 시작) | [현대차그룹(2026-09-13)](https://www.hyundai.com/worldwide/en/newsroom/detail/0000001273), [Tarantas](https://tarantas.news/en/posts/id7159-hyundai-tests-end-to-end-autonomy-at-42dot-with-ioniq-6), [WardsAuto](https://www.wardsauto.com/news/hyundai-to-begin-delivering-robotaxis-to-waymo-in-q4/829226/) |

**두 갈래가 있다.** 하나는 모듈형 스택에 학습을 깊게 넣고, 규칙과 여러 센서로 안전을 검증하는 쪽이다(Waymo, Baidu, Pony, WeRide,
Mobileye). 다른 하나는 영상에서 제어까지 한 네트워크로 배우고, 데이터 규모와 world simulator 평가로 신뢰를 쌓는 쪽이다(Tesla, Wayve).
완전 무인 유료 서비스의 규모는 지금 첫째 갈래가 크다. Waymo는 2024-05 주당 5만 회에서 2년이 안 돼 10배가 됐다.

**현대차그룹은 세 길을 한꺼번에 간다.** 로보택시는 자회사 Motional이 맡고, Waymo에는 차량을 공급하고, 양산차 ADAS는 42dot과 AVP(첨단차량플랫폼)
본부가 만든다. 세 길의 Planner 구조가 서로 다르다.

- **Motional — 모듈형에서 E2E로 다시 시작했다.** 2020년 Hyundai·Aptiv 합작(40억 달러)으로 출발했다. 2024-05 Aptiv가 빠지고 현대차가 10억 달러를
  더 넣었으며, 인력 약 40%를 줄이고 상용 운행을 멈췄다. 그 뒤 규칙 기반 스택과 개별 학습 모델을 트랜스포머 기반 대형 주행 모델 하나로 합쳤다.
  새 도시에는 스택을 다시 짜지 않고 데이터를 모아 학습한다. 규칙 기반 소프트웨어는 버리지 않고 E2E와 함께 둔다(하이브리드). 2026-03 라스베이거스에서
  Uber 앱으로 시범 운행을 시작했고, 2026년 말 감독자를 빼는 것이 목표다. nuScenes(2019)와 nuPlan(2021)을 공개한 회사이기도 하다.
- **42dot·AVP — 카메라 중심 E2E와 NVIDIA 플랫폼을 함께 쓴다.** 자체 E2E인 Atria AI는 센서 입력에서 주행 명령까지 한 네트워크로 낸다.
  2025-12 시험차는 IONIQ 6에 카메라 8대와 레이더 1대를 달았고 LiDAR는 없었다. 2026-09-13 발표에서 일정을 두 트랙으로 나눴다. NVIDIA 플랫폼 기반
  L2+와 L2++를 2028년에 먼저 내고, Atria AI 기반 L2++는 2029년 하반기에 낸다. VLA는 E2E와 병행해 개발하며, 시뮬레이션 검증 단계이고 실차 시험은
  2026년 말부터 2027년 초까지다. 2026년 말에는 Atria AI를 실은 SDV 페이스카를 광주에서 L4 실증에 쓴다.
- **데이터 플라이휠이 공통 기반이다.** 전용 데이터 수집차 약 40대가 상시 달린다. 어려운 사례 채굴(hard example mining), 지속 학습 파이프라인,
  3DGS로 어려운 장면을 복원하는 가상 검증, 한국·미국 팀의 24시간 개발 주기를 묶었다. 현대·기아·42dot·Motional의 데이터 형식을 하나로 맞춘다.

공개 연구 결과는 적다. 42dot의 E2E Planner 논문이나 공개 모델은 확인하지 못했다. 공개 자산 가운데 travplan에 직접 쓸 수 있는 것은 Motional의
nuPlan 폐루프 평가 설계다(B.12.1).

**Mobileye의 Primary–Guardian–Fallback.** 주 시스템과 대체 시스템이 각자 궤적을 내고, 감시 시스템이 둘 가운데 무엇을 따를지 정한다.
여기에 수학적 안전 규칙(RSS)이 더해진다. 학습 Planner를 규칙 기반 층이 감싸는 구조는 Autoware의 새 계획 구조(B.12.1), Hydra-MDP의 규칙
점수(B.11)와 같은 발상이다.

**Tesla의 신경 world simulator.** ICCV 2025 기조 강연에서 Tesla는 현재 상태와 다음 행동으로 미래 영상을 합성하는 world simulator로 새
주행 모델을 평가한다고 밝혔다. 같은 시뮬레이터로 Optimus 영상도 만든다고 했다. 폐루프 평가를 실제 도로 대신 학습한 시뮬레이터에서
하는 흐름이다(A.6의 world model과 같은 계열).

#### B.13.3 지금의 관심 주제 (2025–2026)

**1. 모방 다음은 후학습이다.** 모방 학습은 작은 실행 오차가 쌓이고, 회복 행동이 데이터에 드물다. 그래서 시뮬레이션, 3DGS, world model
안의 강화학습과 선호 최적화로 다듬는다([후학습 서베이 arXiv:2607.08072](https://arxiv.org/abs/2607.08072), 2026-07).

- **RAD**([arXiv:2502.13144](https://arxiv.org/abs/2502.13144), NeurIPS 2025, Horizon Robotics·HUST): 실제 도로를 3DGS로 복원한 사진 같은
  환경에서 대규모 강화학습을 하고, 모방 손실을 정규화로 둔다. 같은 폐루프 평가에서 충돌률이 모방만 한 정책의 1/3이 됐다.
- **DriveZero**([arXiv:2609.06055](https://arxiv.org/abs/2609.06055), 2026-09): 주행 로그를 상호작용 시뮬레이션으로 바꿔 PPO 교사를 학습하고,
  목표 조건 학습으로 로그에 없는 다양한 주행 의도를 만든다. 사람 궤적 감독 없이 nuPlan 평균 93.57점으로 로그 재생 전문가를 넘었고,
  NAVSIM v1·v2와 HUGSIM에서도 최고였다.
- **GRPO 계열**: LLM의 그룹 상대 정책 최적화를 주행 VLA에 쓴다. NoRD는 난이도 편향을 고친 Dr. GRPO를 제안했다(아래 4번).

**2. 폐루프 평가 격차를 줄인다.** 열린 루프 점수와 실제 폐루프 성능이 어긋난다는 것이 PDM(2023) 이후의 공통 인식이다. NAVSIM v2는
3DGS로 미리 그린 합성 관측에서 두 번째 평가를 해, 계획이 조금 어긋난 상태에서의 회복력까지 점수에 넣는다. 전통 폐루프 시뮬레이션과
상관이 강하면서 계산은 1/6이다([autonomousvision/navsim](https://github.com/autonomousvision/navsim), CoRL 2025). CVPR 2025 챌린지의 주 평가였다.

**3. 규모의 법칙을 잰다.** Waymo는 50만 시간 주행 데이터로 운동 예측과 계획의 스케일링 법칙을 쟀다([arXiv:2506.08228](https://arxiv.org/abs/2506.08228)).
성능은 계산량의 거듭제곱으로 좋아졌고, 폐루프 지표도 함께 좋아졌다. 계산 예산이 커질 때 최적 모델 크기는 데이터보다 1.5배 빠르게 키워야
했다. 작은 모델에서 여러 번 샘플해 군집하면 어느 지점까지는 큰 모델만큼 좋았다.

**4. 추론을 넣을 것인가.** Alpamayo-R1([arXiv:2511.00088](https://arxiv.org/abs/2511.00088), NVIDIA)은 행동 전에 "인과 사슬" 추론을 낸다. 궤적만
내는 기준선보다 어려운 경우의 계획 정확도가 12% 높았고, 폐루프에서 도로 이탈이 35%, 근접 조우가 25% 줄었다. 10B 모델이 99 ms로 돈다.
반대로 NoRD([arXiv:2602.21172](https://arxiv.org/abs/2602.21172), CVPR 2026)는 추론 주석 없이, 데이터 60% 미만과 토큰 1/3로 Waymo와 NAVSIM에서
경쟁력 있는 성능을 냈다. 추론이 성능에 필요한지, 설명과 검증에 필요한지는 아직 열린 질문이다.

**5. world model로 데이터와 평가를 만든다.** Tesla의 신경 world simulator, Wayve의 생성 world model, NVIDIA Cosmos 계열이 드문 상황을 합성하고
새 모델을 평가한다(A.6).

**6. 학습 Planner를 규칙 안전 층이 감싼다.** Mobileye PGF, RSS, Autoware의 규칙 검증기, Hydra-MDP의 규칙 점수가 같은 방향이다. 상용 무인
서비스는 모두 학습 계획 위에 설명 가능한 안전 규칙을 둔다.

**travplan에 주는 의미.** ==travplan의 "학습 Planner가 후보를 내고, 규칙 기반 Controller와 점수가 고른다"는 구조는 상용 흐름과 같은 방향이다.==
다음 단계도 같다.

1. **Planner D를 폐루프 강화학습으로 후학습한다.** 지금은 Guidance + MPPI 시연의 모방뿐이다. RAD·DriveZero처럼 운동학 시뮬(빠름)과
   3DGS 현장 복제(A.8.1, S.4.2) 안에서 PPO나 GRPO로 다듬으면, L1 belief에서의 분포 밖 실패(TP-0055)와 보행자 회피(TP-0051)를 직접 겨냥할 수 있다.
2. **평가는 폐루프로 한다.** travplan 벤치마크는 이미 폐루프다. 여기에 NAVSIM v2처럼 "조금 어긋난 시작 상태"에서의 회복력을 더하면 좋다.
3. **데이터를 키울 때는 모델도 키운다.** 시연 3만 2,768개로 학습한 Planner D는 작다. 스케일링 법칙은 데이터와 모델을 함께 키우라고 한다.
4. **추론 VLA는 당장 필요하지 않다.** NoRD의 결과처럼 추론 없이도 성능이 나고, travplan의 계산 예산(Orin, 리서치 H.4)에는 무겁다.

#### B.13.4 2026-10–12의 새 연구: 후보를 바꾸는 규칙, 실행 가능성, 학습 절차

도로 자율주행 Planner의 새 연구 셋은 모두 모델 구조가 아닌 곳을 고쳤다. 추론 때 지금 계획을 바꿀지 정하는 규칙(DriveTTO), 학습 손실에 넣는 실행 가능성(PACR), 학습 절차(DriveMLP)다.
==셋 모두 travplan의 Planner D에 대응하는 자리가 있다. 바꿀지 정하는 규칙은 이전 계획 유지와 argmin 선택에, 실행 가능성은 plant의 지연·미끄럼에, 학습 절차는 RL 후학습의 보상에 대응한다.==

| 연구 (연·발표) | 고친 곳 | 핵심 결과 | 코드 | travplan의 자리 |
|---|---|---|---|---|
| DriveTTO (2026-11, 프리프린트) | 추론 때 탐색과 교체 규칙 | Navtest의 0점 사례 51.35 %를 되돌림, 0점 비율 1.63 → 1.13 % | [Rtwotwo/DriveTTO](https://github.com/Rtwotwo/DriveTTO) | 이전 계획을 바꾸는 조건 |
| PACR (2026-12, 프리프린트) | 학습 손실(실행 가능성) | 물리 위반 최대 −56 %, NAVSIM-v2 EPDMS +1.5–2.4 | 프로젝트 페이지 | plant 지연·미끄럼을 아는 Planner D 학습 |
| DriveMLP (2026-10, CoRL 2026) | 학습 절차(폐루프 전문가 거리 보상) | nuPlan Val14 Reactive 86.51, 추론 15배 넘게 빠름 | [alessandro-canevaro/DriveMLP](https://github.com/alessandro-canevaro/DriveMLP) | RL 후학습의 보상 |
| CrashDojo (2026-11, 프리프린트) | 평가: 사고 기록으로 상대 차를 움직이는 폐루프 검사 | 5개 Planner, nuScenes·nuPlan 각 100장면(초록 기준) | [HaoyunT/CrashDojo](https://github.com/HaoyunT/CrashDojo) | 보행자 사건 장면 생성 |
| ActWorld-JEPA (GitHub, 2026-10) | 행동 조건 JEPA world model과 잠재 계획 | NAVSIM v1·v2, nuScenes 배포(저장소 설명 기준) | [adept-thu/ActWorld-JEPA](https://github.com/adept-thu/ActWorld-JEPA) | — |

#### DriveTTO: 두 scorer가 모두 낫다고 할 때만 지금 계획을 바꾼다

**DriveTTO는 학습된 Planner를 고정한 채 추론 때 후보 주변을 탐색하고, 고정된 scorer 둘이 모두 개선이라고 할 때만 지금 계획을 바꾼다**
([arXiv:2611.29205](https://arxiv.org/abs/2611.29205), 2026-11, 난징대학교·북경대학교·EABOT). 코드는 [Rtwotwo/DriveTTO](https://github.com/Rtwotwo/DriveTTO)(Apache-2.0)에 있다.

**동작 방식.** 원래 Planner의 후보로 탐색 영역을 잡고, 완성된 경로의 점수를 보며 끝점 근처를 점점 좁혀 다시 샘플한다. 그 결과를 기준으로 후보 은행 쪽으로 섞은 것과 제어 입력을 흔든 것을 만들고, 시각마다 둘을 섞은 것도 후보에 넣는다.
교체 규칙이 핵심이다. 다른 Planner 둘의 scorer가 모두 '지금 계획보다 낫다'고 할 때만 바꾸고, 아니면 지금 계획을 둔다.
저자의 진단이 이 규칙의 이유다. 후보 풀을 넓히면 풀 안의 최고 점수는 오르지만, scorer 하나로 고른 결과는 오히려 나빠졌다. 한 정지 장면에서는 끝점 요청을 옆으로 5 cm 바꾸자 PDMS가 100에서 0이 되었다.
Navtest에서 원래 Planner가 0점을 낸 사례의 평균 51.35 %를 0점 밖으로 되돌렸고, 새로 생긴 실패를 넣어도 0점 비율은 1.63 %에서 1.13 %로 줄었다. Navtest 95.54 PDMS / 92.30 EPDMS, Navhard 57.10 EPDMS다.
대가는 시간이다. 전체 구성은 Navtest에서 인코딩과 탐색에 중앙값 1.31 s가 걸린다. 구성을 고를 때 평가 장면을 썼다고 저자가 적었다.

**travplan에 주는 의미.** Planner D의 선택은 새 샘플 16개와 이전 계획 하나를 한 점수로 비교해 argmin을 쓴다(`keep_previous`, 여유 없음). DriveTTO의 진단은 이 구조에 바로 걸린다. 후보를 늘려도 고르는 점수가 불완전하면 결과가 나빠질 수 있다.
옮길 것은 탐색이 아니라 교체 규칙이다. B.6의 LiteNWM 수용 게이트와 같은 방향이다. '이전 계획을 바꾸려면 두 기준(예: 경로 점수와 치명 비율)이 모두 개선이라고 해야 한다'는 규칙은 학습 없이 시험할 수 있다. 시도하지 않았다.
1.31 s는 travplan의 계획 주기(1 s)에 맞지 않으므로 탐색 부분은 가져오지 않는다.

![DriveTTO Fig. 2](https://arxiv.org/html/2611.29205v1/fig_overview_wide.png)
*그림 — DriveTTO (Fig. 2): 끝점 탐색이 국소 다듬기의 시작 경로를 내고, 제안·제어 두 갈래와 그 융합을 고정 scorer 둘이 지금 계획과 견준다. 출처: [arXiv:2611.29205](https://arxiv.org/abs/2611.29205)*

#### PACR: 실행할 수 없는 구간에만 학습 벌점을 건다

**PACR은 E2E 주행 Planner가 낸 궤적의 가속·저크·조향 요구를 차량·노면 한계로 나눈 비율 ρ로 바꾸고, ρ > 1인 구간에만 학습 벌점을 건다. 학습에만 쓰므로 추론 비용이 없다**
([arXiv:2612.03194](https://arxiv.org/abs/2612.03194), 2026-12, 마카오대학교·Afari Intelligent Drive). [프로젝트 페이지](https://lensfa-lzd.github.io/PACR/)가 있다. 코드 공개는 확인하지 못했다.

**동작 방식.** 웨이포인트를 3차 스플라인으로 잇고 미분해 가속, 저크, 조향각, 조향 속도의 요구를 만든다. 차량 한계와 노면 마찰로 정한 공급 경계로 나누면 채널마다 비율 ρ가 되고, 경계는 모두 ρ = 1이다.
ρ ≤ 1인 구간은 건드리지 않는다. 모든 요구를 줄이는 비선택 정규화보다 덜 보수적인 이유다.
Bench2Drive를 차량 넷(Micro, Passenger, Performance, Van)과 노면 다섯으로 늘린 880 폐루프 에피소드에서 물리 위반 비율(PVR)을 최대 56 % 줄였고, Van·맑음에서 Driving Score가 8.1 오르고 성공률이 2.3배가 됐다. 기준 Planner(DiffAD)는 Van과 저마찰 노면에서 PVR이 약 99 %였다.
NAVSIM-v2 navhard에서 MeanFuser는 EPDMS 39.79 → 41.26, PVR 23.9 → 18.1 %, DrivoR는 EPDMS 46.91 → 49.30, PVR 43.9 → 35.3 %였다.

**travplan에 주는 의미.** 평면 가속 한계는 travplan에서 이미 지켜진다. Planner D는 후보를 swerve 모델로 rollout하면서 가속을 한계(1.0, 0.8, 2.0)로 자르므로(`SwerveModel.rollout`의 `clamp_accel`), 그 ρ는 1을 넘지 않는다.
PACR과 같은 자리는 rollout 모델에 없는 것이다. plant의 지연과 미끄럼이 그렇다. plant 레벨 3의 치명이 MPPI가 지연을 몰라 늘어난 것처럼(TP-0149·0150), Planner D의 궤적도 plant가 따라가지 못하는 구간을 담을 수 있다.
옮긴다면 ρ를 '평면 한계 대비 가속'이 아니라 'plant가 실제로 낸 움직임과 계획의 차이'로 정의해야 한다. 그 차이를 먼저 재는 것이 첫 단계다. 재지 않았다.

![PACR Fig. 1](https://arxiv.org/html/2612.03194v1/figures/teaser.png)
*그림 — PACR (Fig. 1): 같은 회전 궤적을 승용차는 따라가지만 다른 차량·노면에서는 한계를 넘는다. PACR은 한계를 넘는 구간에만 벌점을 건다. 출처: [arXiv:2612.03194](https://arxiv.org/abs/2612.03194)*

#### DriveMLP: 모델보다 학습 절차가 성적을 냈다

**DriveMLP는 약 230만 파라미터 MLP를, 로그 전문가 궤적과의 거리를 보상으로 쓰는 RL(EGRL)로 폐루프 학습해 nuPlan Val14 Reactive 86.51점을 냈다. 이전 최고 IL Planner(Flow Planner)보다 3.2점 높고 추론은 15배 넘게 빠르다**
([arXiv:2610.29676](https://arxiv.org/abs/2610.29676), 2026-10, Mercedes-Benz AG R&D·튀빙겐대학교·KIT·뮌헨공과대학교(TUM)·프라이부르크대학교, CoRL 2026). 코드는 [alessandro-canevaro/DriveMLP](https://github.com/alessandro-canevaro/DriveMLP)다.

**동작 방식.** 다른 차량은 로그를 그대로 재생하는 비반응 시뮬에서 ego만 정책으로 굴린다. 보상은 ego와 로그 전문가 궤적의 거리로 만든 지수형 보상이고, nuPlan에서는 PPO로 최적화한다. 규칙 기반 보상도, 적대적 보상 학습도 쓰지 않는다.
같은 MLP 구조로 BC, AIRL, BC-RL과 견준 통제 실험에서, 이득의 큰 부분이 모델이 아니라 학습 절차에서 왔다. Highway-Env에서 AIRL은 수렴에 세 배의 학습 스텝이 들었다.
한계는 둘이다. 성적이 전문가 시연의 질에 묶이고, 비반응이라도 ego의 동역학 모델이 있는 시뮬이 필요하다.

**travplan에 주는 의미.** Planner D는 Guidance 경로를 모방해 배운 뒤 RL 후학습(TP-0066)과 DAgger(TP-0143)를 거쳤다. TP-0066은 한 계획 시점의 후보 16개를 4초 개루프로 GT 지도에서 채점했다(진행, cost, 치명, 부드러움).
EGRL의 보상은 'Guidance 경로와의 거리'로 바로 옮겨지고, travplan의 운동학 시뮬이 비반응 시뮬 역할을 한다. 다른 점은 폐루프다. 정책을 굴린 결과가 경로에서 얼마나 벗어나는지가 보상이 된다.
B.15.5의 결론(보상이 몇 초짜리 재탐색을 보지 못한다)과 맞물리는 시도다. 시도하지 않았다.

![DriveMLP Fig. 2](https://arxiv.org/html/2610.29676v1/NR_sim_wl.png)
*그림 — DriveMLP (Fig. 2): 비반응 시뮬. 청록은 로그의 전문가 궤적, 회색은 로그대로 움직이는 다른 차량이다. 출처: [arXiv:2610.29676](https://arxiv.org/abs/2610.29676)*

---

<!-- tab: 로봇별 공개 스택 -->

**읽는 법.** 네 로봇을 층별로 비교한 표는 B.12 머리말에 있다. 자동차(B.12.1)는 「자율주행 자동차」 탭에 있다.
사족(B.12.2), 휴머노이드(B.12.3), 바퀴 로봇(B.12.4)은 첫머리마다 공개 스택 표가 있다. 스워브 보도 로봇인 travplan과 가장 가까운 것은 B.12.4이고, travplan이 가져올 것은 B.12.5 표(10행)에 모았다.

### B.12 로봇별 오픈소스 Planner: 자율주행 자동차, 사족보행, 휴머노이드, 바퀴 로봇

**네 종류 로봇의 오픈소스 Planner는 모두 "전역 경로, 로컬 계획, 추종 제어"의 세 층이다.** 로봇마다 다른 것은 로컬 계획이 무엇을 지키느냐다.
자동차는 교통 규칙과 차량 기구학을, 사족보행은 발 디딜 곳과 몸통 충돌을, 휴머노이드는 발자국 순서와 전신 균형을, 바퀴 로봇은 비용 지도와
구동 방식(차동, 전방향, 스워브)을 지킨다. travplan의 스워브 보도 로봇은 바퀴 로봇 층위에 있다. 그래도 2.5D 지형 비용은 다리 로봇 스택에서,
후보 생성과 규칙 선택은 자율주행 스택에서 가장 많이 배울 수 있다. 별 수, 라이선스, 최근 커밋은 2026-09 기준이다. 인식 쪽 공개 코드(지형 지도,
traversability 필터)는 인식 문서 A.2b와 A.7에 있다. 사족보행과 휴머노이드의 학습 연구를 조직별 계보로 묶은 것은 B.16에 있다.

| 층 | 자율주행 자동차 | 사족보행 | 휴머노이드 | 바퀴 로봇 | travplan |
|---|---|---|---|---|---|
| 전역 경로 | Lanelet2 차선 경로(Autoware), Apollo routing | FAR, GBPlanner, TARE | IHMC 발자국 계획, HPP | Nav2 NavFn·Smac, FAR, PUTN | `GuidancePlanner` |
| 로컬 계획 | behavior·motion 모듈, EM planner, PDM, Diffusion Planner | ArtPlanner, ViPlanner, iPlanner | Click-and-Traverse, Gallant, HEAD | Nav2 MPPI·DWB·RPP, TEB | Planner D, LearnedPlanner |
| 추종·제어 | 종방향 MPC(openpilot), 횡방향 제어기 | OCS2 MPC + WBC, RL 보행 정책 | Crocoddyl, TSID, HOVER, RL 보행 정책 | ros2_controllers, ffw_swerve_drive_controller, Choreo 궤적 추종 | `MPPIController`, `TrackerController` |
| 평가 | nuPlan, NAVSIM, Bench2Drive, Waymax | DARPA SubT 현장 | 실물 시연 위주 | CrowdNav 시뮬, 보도 시뮬레이터(시뮬레이션 문서 S.2) | `scripts/run_benchmark.py` |

> 자율주행 자동차(**B.12.1**)는 「자율주행 자동차」 탭으로 옮겼다 — 같은 도메인의 E2E(B.11)·역사·상용화(B.13)와
> 한자리에 두기 위해서다. 아래 표의 자동차 열은 그대로 둔다.

#### B.12.2 사족보행: 발이 닿고 몸통이 지나가는 곳을 찾는다

**사족보행 오픈소스 Planner의 핵심은 높이 지도 위에서 "몸통이 충돌하지 않고 발이 닿는" 자세를 찾는 2.5D 계획이다.** 경로는 높이 지도 위의
샘플링·그래프 계획(ArtPlanner, FAR, GBPlanner)이 내고, 걸음은 MPC(OCS2, TOWR)나 RL 보행 정책(legged_gym 계열)이 만든다. ViPlanner와 NaVILA처럼
경로 Planner 아래에 RL 보행 정책을 두는 구성이 많아졌다.

| 이름 | 층 | 방식 | 검증 로봇 | 라이선스 | 코드(★) |
|---|---|---|---|---|---|
| ArtPlanner | 로컬 경로 | 도달 가능성 자세 검증 + 학습 발판 점수 + 학습 이동 비용 | ANYmal(DARPA SubT 우승) | BSD-3-Clause | [leggedrobotics/art_planner](https://github.com/leggedrobotics/art_planner) 0.3k |
| GBPlanner | 탐사·경로 | 지하 환경의 그래프 기반 탐사 계획 | ANYmal, 드론 | BSD-3-Clause | [ntnu-arl/gbplanner_ros](https://github.com/ntnu-arl/gbplanner_ros) 0.9k |
| FAR Planner, TARE | 경로, 탐사 | 가시성 그래프 경로, 계층형 탐사 | 바퀴 차량, Go2 | BSD(package.xml) | [far_planner](https://github.com/MichaelFYang/far_planner) 1.0k, [tare_planner](https://github.com/caochao39/tare_planner) 0.7k |
| autonomy_stack_go2 | 풀스택 | SLAM, 지형 분석, 충돌 회피, FAR 경로 | Unitree Go2 | 표기 없음 | [jizhang-cmu/autonomy_stack_go2](https://github.com/jizhang-cmu/autonomy_stack_go2) 0.5k |
| ViPlanner, iPlanner | 학습 로컬 경로 | 비용 지도 자기지도(B.4b) | ANYmal | BSD-3-Clause, MIT | [viplanner](https://github.com/leggedrobotics/viplanner) 0.7k, [iPlanner](https://github.com/leggedrobotics/iPlanner) 0.4k |
| OCS2, legged_control | 전신 MPC | 전환 시스템 최적 제어(SLQ, iLQR, SQP), NMPC + WBC | ANYmal, Unitree | BSD-3-Clause | [leggedrobotics/ocs2](https://github.com/leggedrobotics/ocs2) 1.5k, [legged_control](https://github.com/qiayuanl/legged_control) 1.8k |
| TOWR | 궤적 최적화 | 접촉 위상 길이까지 변수로 두고 걸음새와 궤적을 함께 | 여러 다리 로봇 | BSD-3-Clause | [ethz-adrl/towr](https://github.com/ethz-adrl/towr) 1.1k |
| CHAMP | 보행 제어 + 내비 | MIT Cheetah I 계층 제어기 + ROS 내비 스택 | 여러 로봇 URDF(Anymal, Mini Cheetah, Spot 등) | BSD-3-Clause | [chvmp/champ](https://github.com/chvmp/champ) 2.3k |
| legged_gym, walk-these-ways, parkour | RL 보행 정책 | 대규모 병렬 RL, 여러 걸음새를 한 정책에, 비전 파쿠르 | ANYmal, Go1, A1 | BSD-3 계열, MIT, MIT | [legged_gym](https://github.com/leggedrobotics/legged_gym) 3.1k, [walk-these-ways](https://github.com/Improbable-AI/walk-these-ways) 1.5k, [parkour](https://github.com/ZiwenZhuang/parkour) 1.1k |

**ArtPlanner — DARPA SubT 결승에서 한 번도 실패하지 않은 다리 로봇 Planner**([arXiv:2303.01420](https://arxiv.org/abs/2303.01420), Field Robotics 2023,
ETH RSL, [코드](https://github.com/leggedrobotics/art_planner), BSD-3-Clause). 다리 로봇은 장애물을 넘어설 수 있어서 "갈 수 있는 곳"을 바퀴 로봇처럼
정의할 수 없다. ArtPlanner는 몸통 부피가 어디에도 닿지 않고, 다리의 도달 부피가 발 디딜 만한 지면에 닿는 자세만 유효하다고 본다. 발 디딜 만한
곳은 사람이 라벨한 20개 샘플로 학습한 작은 CNN의 발판 점수로 정한다(벽은 제외). 그래프는 자세만 검사하며 게으르게 샘플링하고, 간선 비용은
시뮬레이션으로 학습한 신경망이 높이 지도 조각과 목표 상대 자세에서 예측한 이동 시간과 실패 확률로 매긴다. 실패 확률이 임계값을 넘는 간선을
지운 뒤 A\*로 경로를 찾는다. 팀 CERBERUS의 DARPA SubT 결승 우승에서 ArtPlanner는 ANYmal 네 대를 합쳐 90분 동안 켜져 있었고, 그동안 계획·보행 실패가 없었다(B.14.3).

![ArtPlanner Fig. 1](https://arxiv.org/html/2303.01420v1/fig/teaser.jpg)
*그림 — ArtPlanner (Fig. 1): 동굴 통로를 걷는 ANYmal C 한 대다. 원문 캡션은 이 Planner가 결승 Prize Round의 한 시간 임무 동안 네 대를 모두 안전하게 안내했다고 적는다. 출처: [arXiv:2303.01420](https://arxiv.org/abs/2303.01420)*

<details markdown="1">
<summary>자세히: ArtPlanner의 자세 검증과 학습 이동 비용</summary>

**자세 검증.** 로봇을 몸통 부피 $B_{\text{torso}}$와 다리 도달 부피 $B_{\text{leg},j}$로 나눈다. 높이 지도 전체를 몸통 충돌 세계 $\mathcal W$로, 발판 점수가
낮은 곳을 뺀 것을 도달 세계 $\mathcal W_{\text{foot}}$로 둔다. 자세 $x$가 유효하려면 두 조건을 모두 만족해야 한다.

$$ B_{\text{torso}}(x) \cap \mathcal W = \emptyset, \qquad B_{\text{leg},j}(x) \cap \mathcal W_{\text{foot}} \neq \emptyset \ \ \forall j $$

**학습 이동 비용.** 신경망이 높이 지도 조각, 현재 방향, 목표의 상대 2D 자세에서 이동 시간 $c_t$, 에너지 $c_e$, 실패 확률 $c_r$을 예측한다. 간선
비용은 가중합이고, 결승에서는 실패를 가장 크게 벌했다($w_t = 1$, $w_e = 0$, $w_r = 5$). $c_r$이 임계값을 넘는 간선은 그래프에서 지운다.

$$ c = w_t\, c_t + w_e\, c_e + w_r\, c_r $$

**travplan에 주는 것.** 이동 비용을 "시뮬레이션에서 여러 번 굴려 본 시간과 실패 확률"로 학습하는 것은 TravNet 자기지도 라벨(TP-0010)과 같은
발상이다. 차이는 칸 하나가 아니라 두 자세 사이의 이동을 라벨로 삼는다는 것이다. 실패 확률로 간선을 지우는 규칙은 travplan의 치명 셀과 같고,
시간과 위험을 따로 예측해 가중합하는 방식은 TravMap의 cost와 σ를 합치는 방식에 참고가 된다.

</details>

**CMU 탐사·내비 스택 — FAR, TARE, 개발 환경, Go2 스택**([FAR arXiv:2110.09460](https://arxiv.org/abs/2110.09460), IROS 2022;
[TARE](https://doi.org/10.15607/RSS.2021.XVII.018), RSS 2021; [개발 환경 arXiv:2110.14573](https://arxiv.org/abs/2110.14573), ICRA 2022, CMU,
[사이트](https://www.cmu-exploration.com/)). 세 층으로 나뉜다. 아래 층은 상태 추정과 운동 제어이고, 가운데 층(개발 환경)은 지형 traversability
분석, 충돌 회피 로컬 Planner, waypoint 추종이며, 위 층이 FAR(경로)와 TARE(탐사)다. FAR는 장애물 가장자리 점으로 다각형을 만들어 가시성 그래프를
동적으로 갱신하고, 새로 보인 장애물에 가려진 간선은 지운다. 미지 환경에서 A\*와 D\* Lite보다 이동 시간을 12–47%, RRT\*, BIT\*, SPARS보다 24–35%
줄였다. CMU-OSU 팀이 DARPA SubT에 쓴 스택이고, 같은 구성을 Unitree Go2로 옮긴 [autonomy_stack_go2](https://github.com/jizhang-cmu/autonomy_stack_go2)가
있다. 원래 플랫폼은 바퀴 차량이다.

![CMU 개발 환경 Fig. 1](https://arxiv.org/html/2110.14573v1/figures/opening_figure.png)
*그림 — CMU 탐사 개발 환경 (Fig. 1): 저장소들이 세 층 내비 시스템의 가운데 층과 위 층을 이룬다. 아래 층(상태 추정, 운동 제어)에 연결하면 실물에서, 환경 모델과 함께 쓰면 시뮬레이션에서 돈다. 출처: [arXiv:2110.14573](https://arxiv.org/abs/2110.14573)*

**모델 기반 보행 계획 — OCS2, legged_control, TOWR, CHAMP**([OCS2](https://github.com/leggedrobotics/ocs2), BSD-3-Clause, ROS 2 가지 있음;
[TOWR](https://doi.org/10.1109/LRA.2018.2798285), RA-L 2018). OCS2는 접촉 순서가 바뀌는 전환 시스템의 최적 제어 도구로, 연속 시간 DDP(SLQ),
iLQR, 다중 사격 SQP, 내부점법 풀이기를 갖췄고 다리 로봇을 포함한 실시간 MPC 예제를 제공한다. legged_control은 OCS2 위에 NMPC, 전신 제어(WBC),
상태 추정을 묶어 Unitree A1에 올렸다(지금은 유지보수가 끝났다). TOWR는 발의 움직임과 힘을 구간 다항식으로, 접촉 위상의 길이까지 최적화 변수로 두어 걸음새와
궤적을 한 번에 푼다. CHAMP는 MIT Cheetah I의 계층 제어기를 구현하고 ROS 내비 스택과 연결해, 여러 저가 사족 로봇에서 자율 내비를 돌린다.

**RL 보행 정책 — legged_gym, walk-these-ways, parkour**([legged_gym arXiv:2109.11978](https://arxiv.org/abs/2109.11978);
[walk-these-ways arXiv:2212.03238](https://arxiv.org/abs/2212.03238), CoRL 2022; [parkour arXiv:2309.05665](https://arxiv.org/abs/2309.05665), CoRL 2023).
경로 Planner 아래의 보행 층은 이제 대부분 RL 정책이다. legged_gym은 GPU 병렬 시뮬레이션으로 몇 분 만에 보행을 학습하는 틀이고, walk-these-ways는
걸음새, 발 높이, 자세, 속도를 명령으로 바꿀 수 있는 한 정책을, parkour는 깊이 카메라로 높은 장애물 오르기, 틈 뛰어넘기, 낮은 장벽 밑 기기를
고르는 한 정책을 공개했다. 인식 기반
보행과 계층형 내비의 자세한 비교는 인식 문서 A.7.1에 있다.

**travplan에 주는 의미.** ==다리 로봇 Planner는 비용 지도가 아니라 "자세가 유효한가"와 "이동이 실패할 확률"로 경로를 고른다.== travplan은 바퀴
로봇이지만 2.5D 지형을 다룬다는 점에서 이 계열과 가장 가깝다. ArtPlanner의 학습 이동 비용은 TravNet 라벨 설계의 참고가 되고, CMU 스택의 세 층
구성(지형 분석과 로컬 Planner, 그 위의 경로와 탐사)은 travplan이 "센서 범위 밖 미관측 영역 탐색"이라는 알려진 한계를 풀 때 쓸 수 있는 공개
구현이다.

#### B.12.3 휴머노이드: 발자국 계획에서 학습 전신 정책으로

**휴머노이드 Planner는 오래 "발자국 계획 + 전신 최적 제어"였고, 2024년 이후 "학습 내비 정책 + RL 전신 정책"으로 빠르게 옮겨 가고 있다.**
발자국 그래프 탐색(humanoid_navigation, IHMC, AIST)과 다접촉 최적 제어(Crocoddyl, TSID, HPP)는 검증된 도구다. 새 연구(Gallant,
Click-and-Traverse, HEAD)는 인식에서 전신 동작까지를 학습 정책으로 잇는다. 실외 장거리 내비를 검증한 공개 휴머노이드 스택은 아직 드물다.

| 이름 | 층 | 방식 | 라이선스 | 코드(★) |
|---|---|---|---|---|
| humanoid_navigation | 발자국 계획 | 이산 발자국 집합 위의 anytime 탐색(Humanoids 2012) | 표기 없음(ROS 1) | [ahornung/humanoid_navigation](https://github.com/ahornung/humanoid_navigation) 46 |
| IHMC Open Robotics Software | 발자국 계획 + 전신 제어 | 평면 영역에 발자국을 맞추는 A\*, 운동량 기반 전신 제어(Atlas, Valkyrie, Nadia) | Apache-2.0 | [ihmcrobotics/ihmc-open-robotics-software](https://github.com/ihmcrobotics/ihmc-open-robotics-software) 0.3k |
| BaselineFootstepPlanner | 발자국 계획 | 그래프 탐색 기준선(AIST) | BSD-2-Clause | [isri-aist/BaselineFootstepPlanner](https://github.com/isri-aist/BaselineFootstepPlanner) 27 |
| HPP | 경로 계획 | 제약 있는 운동 계획(LAAS) | BSD-2-Clause | [humanoid-path-planner/hpp-core](https://github.com/humanoid-path-planner/hpp-core) 49 |
| Crocoddyl | 다접촉 최적 제어 | 실행 가능성 중심 DDP(FDDP) | BSD-3-Clause | [loco-3d/crocoddyl](https://github.com/loco-3d/crocoddyl) 1.3k |
| Pinocchio, TSID, Aligator | 동역학, 역동역학, 궤적 최적화 | 강체 동역학과 미분, 작업 공간 역동역학, 제약 궤적 최적화 | BSD-2-Clause | [pinocchio](https://github.com/stack-of-tasks/pinocchio) 3.8k, [tsid](https://github.com/stack-of-tasks/tsid) 0.3k, [aligator](https://github.com/Simple-Robotics/aligator) 0.3k |
| MuJoCo MPC | 예측 제어 | iLQG, 경사 하강, Predictive Sampling | Apache-2.0 | [google-deepmind/mujoco_mpc](https://github.com/google-deepmind/mujoco_mpc) 1.7k |
| Drake | 최적화·검증 | 수리 계획, 다물체 동역학 | BSD-3-Clause | [RobotLocomotion/drake](https://github.com/RobotLocomotion/drake) 4.2k |
| unitree_rl_gym, humanoid-gym, booster_gym | RL 보행 정책 | Isaac Gym 병렬 RL, MuJoCo sim-to-sim 검증 | BSD-3-Clause, 표기 없음, Apache-2.0 | [unitree_rl_gym](https://github.com/unitreerobotics/unitree_rl_gym) 3.6k, [humanoid-gym](https://github.com/roboterax/humanoid-gym) 2.1k, [booster_gym](https://github.com/BoosterRobotics/booster_gym) 0.3k |
| HOVER, ASAP | 전신 제어 | 여러 명령 모드를 한 정책으로 증류, 실물 데이터로 잔차 행동 모델 | Apache-2.0, MIT | [NVlabs/HOVER](https://github.com/NVlabs/HOVER) 0.8k, [LeCAR-Lab/ASAP](https://github.com/LeCAR-Lab/ASAP) 2.1k |
| Gallant | 로컬 내비 | LiDAR 복셀 격자 + z축 묶음 2D CNN 정책 | 표기 없음 | [InternRobotics/Gallant](https://github.com/InternRobotics/Gallant) 98 |
| Click-and-Traverse | 로컬 내비 | 휴머노이드 퍼텐셜장(HumanoidPF) + RL | Apache-2.0 | [GalaxyGeneralRobotics/Click-and-Traverse](https://github.com/GalaxyGeneralRobotics/Click-and-Traverse) 0.2k |
| HEAD | 내비·도달 | 사람 데이터로 배운 상위 정책 + 세 점 추종 전신 정책 | 표기 없음 | [Stanford-TML/HEAD_release](https://github.com/Stanford-TML/HEAD_release) 38 |
| RoM-Nav | 로컬 내비(다층) | 축소 모델 정책을 고정 보행 제어기 위 정책으로 kickstart, Poisson 안전 필터(B.9) | 표기 없음 | [wdc3iii/rom-nav](https://github.com/wdc3iii/rom-nav) 0 |
| Isaac GR00T | VLA | VLM(System 2) + 확산 transformer(System 1) | 코드 Apache-2.0, 가중치 NVIDIA Open Model License | [NVIDIA/Isaac-GR00T](https://github.com/NVIDIA/Isaac-GR00T) 8.1k |

**발자국 계획 — 휴머노이드의 고전 Planner**([Hornung 등, Humanoids 2012](https://doi.org/10.1109/HUMANOIDS.2012.6651592);
[IHMC 코드](https://github.com/ihmcrobotics/ihmc-open-robotics-software), Apache-2.0). 두 발 로봇은 발을 어디에 둘지가 곧 경로다. 발자국 계획은
왼발·오른발이 번갈아 가는 발자국 상태를 노드로, 한 걸음으로 갈 수 있는 이산 발자국 집합을 간선으로 둔 그래프를 탐색한다. ROS 1의
humanoid_navigation은 이 그래프를 anytime 탐색으로 풀어, 빨리 찾은 해를 시간이 허락하는 만큼 다듬으면서 최적 대비 비율을 보장했다. IHMC 스택은
인식한 평면 영역에 발자국을 맞추고(snap) 조금씩 옮겨(wiggle) 안전한 발판에 두는 A\* 발자국 Planner와 운동량 기반 전신 제어기를 함께 공개했고,
Atlas, Valkyrie, Nadia에 쓰였다.

**Crocoddyl — 접촉 순서가 정해진 다접촉 최적 제어**([arXiv:1909.04947](https://arxiv.org/abs/1909.04947), ICRA 2020, LAAS·Edinburgh 등,
[코드](https://github.com/loco-3d/crocoddyl), BSD-3-Clause). 발자국과 접촉 순서가 정해지면, 그 순서를 지키는 전신 궤적과 제어 정책을 DDP로 푼다.
희소한 해석적 미분과 문제 구조를 활용해 빠르다. 새 풀이기 FDDP는 초기 반복에서 실행 불가능한 궤적(구간 사이의 틈)을 허용해, 다중 사격법처럼
넓게 탐색하면서도 변수를 늘리지 않는다. 점프나 앞구르기 같은 동작을 몇 밀리초 안에 계산했다.

<details markdown="1">
<summary>자세히: 발자국 그래프 탐색과 DDP의 역방향 패스</summary>

**발자국 그래프.** 상태는 발 위치와 방향, 어느 발인지다: $s = (x, y, \theta, \text{side})$. 한 걸음으로 갈 수 있는 상대 발자국 집합 $\mathcal F$로 이웃을
만들고, 걸음 비용과 목표까지의 휴리스틱으로 탐색한다. anytime 탐색(ARA\* 계열)은 휴리스틱에 가중치 $\varepsilon \ge 1$을 곱해 빨리 해를 찾고,
$\varepsilon$을 줄여 가며 다듬는다. 해의 비용은 최적의 $\varepsilon$배를 넘지 않는다.

$$ f(s) = g(s) + \varepsilon\, h(s), \qquad \mathrm{cost}(\text{해}) \le \varepsilon \cdot \mathrm{cost}^* $$

**DDP.** 동역학 $x_{k+1} = f(x_k, u_k)$와 비용 $\ell$이 있을 때, 역방향 패스에서 가치 함수의 2차 근사를 뒤에서부터 전파한다.

$$ Q_u = \ell_u + f_u^\top V'_x, \qquad Q_{uu} = \ell_{uu} + f_u^\top V'_{xx} f_u, \qquad Q_{ux} = \ell_{ux} + f_u^\top V'_{xx} f_x $$

$$ \delta u_k = k_k + K_k\, \delta x_k, \qquad k_k = -Q_{uu}^{-1} Q_u, \qquad K_k = -Q_{uu}^{-1} Q_{ux} $$

FDDP는 여기서 구간 사이 틈 $\bar f_{k+1} = f(x_k, u_k) - x_{k+1}$을 0으로 강제하지 않고, 역방향 패스에 반영해 점점 닫는다.

**travplan에 주는 것.** travplan의 GuidancePlanner(격자 Dijkstra)는 발자국 대신 칸을 노드로 둔 같은 종류의 그래프 탐색이다. 스워브 로봇의
"모듈 뒤집기"처럼 이산 상태가 섞인 계획이 필요해지면, 발자국 그래프처럼 이산 상태를 노드에 넣는 방식이 참고가 된다.

</details>

**Click-and-Traverse와 Gallant — 인식에서 전신 동작까지 한 정책으로**(Click-and-Traverse [arXiv:2601.16035](https://arxiv.org/abs/2601.16035), 2026,
[코드](https://github.com/GalaxyGeneralRobotics/Click-and-Traverse), Apache-2.0; Gallant [arXiv:2511.14625](https://arxiv.org/abs/2511.14625), 2025,
[코드](https://github.com/InternRobotics/Gallant)). Click-and-Traverse는 바닥의 물건 넘기, 낮은 장애물 밑으로 숙이기, 좁은 틈 비집기처럼 어지러운
실내에서 부딪히지 않고 지나가는 전신 동작을 RL로 배운다. 핵심은 고전 퍼텐셜장을 몸 부위마다 질의하는 표현(HumanoidPF)이다. 목표 쪽 인력과
장애물 쪽 척력의 기울기를 부위별 "충돌 없는 이동 방향"으로 정책에 넣고, 같은 장으로 충돌 회피 보상도 만든다. 이 표현은 sim-to-real 격차가
거의 없었고, 사용자가 한 번 클릭한 목표로 실물 휴머노이드를 움직였다. Gallant는 LiDAR 점을 복셀 격자로 바꿔 z축으로 묶은 2D CNN에 넣는 한
정책으로, 바닥 장애물뿐 아니라 옆과 위의 장애물, 여러 층 구조, 좁은 통로를 지나고 계단 오르기에서 100%에 가까운 성공률을 냈다.

![Click-and-Traverse Fig. 2](https://arxiv.org/html/2601.16035v2/pipeline8.png)
*그림 — Click-and-Traverse (Fig. 2): 왼쪽은 HumanoidPF의 구성과 인식 입력·충돌 회피 보상으로서의 쓰임, 오른쪽은 실제 3D 실내 장면 조각과 합성 장애물을 섞은 장면 생성과 배포 파이프라인. 출처: [arXiv:2601.16035](https://arxiv.org/abs/2601.16035)*

<details markdown="1">
<summary>자세히: HumanoidPF의 인력·척력 퍼텐셜</summary>

**인력.** 장애물을 피해 가는 3D 최단 경로 길이(geodesic 거리)로 정의한다. 유클리드 거리보다 장애물 모양을 반영한다.

$$ U_{\text{att}}(\mathbf x) = \eta\, \lVert \mathbf x - \mathbf g \rVert_{\text{geo}} $$

**척력.** 부호 거리 $d(\mathbf x)$가 영향 범위 $d_0$ 안일 때만 커진다.

$$ U_{\text{rep}}(\mathbf x) = \tfrac12\, \xi \Big(\frac{1}{d(\mathbf x)} - \frac{1}{d_0}\Big)^2 \ \ (d \le d_0), \qquad \mathbf F = -\nabla \big(U_{\text{att}} + U_{\text{rep}}\big) $$

$\mathbf F$를 몸 부위 $k$의 위치 $\mathbf x_k$에서 질의해 부위별 방향 벡터를 얻는다. 좌우 대칭인 장애물 앞에서 부위들의 방향이 서로 상쇄되지 않도록,
골반 같은 뿌리 부위에 높은 우선순위를 주고, 장애물에 빠르게 다가가는 부위의 가중치를 키운다.

**travplan에 주는 것.** travplan의 cost-to-go 지도(GuidancePlanner)는 인력 퍼텐셜의 격자판이다. 여기에 치명 셀까지의 거리로 척력을 더하면,
Planner D의 조건 입력이나 선택 점수에 "어느 쪽으로 비켜야 하는가"를 방향 정보로 줄 수 있다.

</details>

**HEAD — 상위 내비 정책과 하위 전신 정책을 나눴다**([arXiv:2508.03068](https://arxiv.org/abs/2508.03068), CoRL 2025, Stanford,
[코드](https://github.com/Stanford-TML/HEAD_release)). 상위 정책은 목표까지 눈(카메라)과 두 손의 위치·방향 목표를 낮은 주기로 내고, 하위 전신 정책이
높은 주기로 그 세 점을 따라간다. 하위 정책은 대규모 사람 모션 캡처로, 상위 내비 모듈은 사람이 Aria 안경을 쓰고 모은 1인칭 영상으로 학습했다.
시각 인식과 물리 동작을 떼어 놓아 새 장면으로 넓히기 쉽다.

![HEAD Fig. 2](https://arxiv.org/html/2508.03068v2/images/overview.png)
*그림 — HEAD (Fig. 2): 내비와 도달 모듈로 된 상위 정책이 낮은 주기로 손·눈 목표를 내고, 전신 제어기가 높은 주기로 그 목표를 추종한다. 출처: [arXiv:2508.03068](https://arxiv.org/abs/2508.03068)*

**travplan에 주는 의미.** ==휴머노이드 스택도 "경로를 정하는 층"과 "몸을 움직이는 층"을 나누고, 그 경계를 몇 개의 목표점으로 둔다.== HEAD의 세 점,
HOVER의 명령 모드, NaVILA의 언어 중간 행동(B.6b)이 모두 그 경계다. travplan의 Planner와 Controller 경계(시간 인덱스 궤적)도 같은 역할이다.
Click-and-Traverse의 부위별 퍼텐셜장은 cost-to-go 지도에 척력을 더하는 간단한 확장으로 가져올 수 있다.
같은 연구진의 후속 PASSAGE(B.16.6)는 HumanoidPF를 정책 입력에서 빼고, 사람 동작으로 학습하는 flow 계획기의 학습 손실로만 썼다.

#### B.12.4 바퀴 로봇: Nav2가 표준이고, 스워브는 계획기까지 지원된다

**바퀴 로봇 오픈소스의 표준은 Nav2다.** 스워브 같은 전방향 구동은 계획기(Smac lattice의 omni 운동 원시, MPPI의 Omni 모델)까지 지원된다.
구동기 층의 스워브 제어기는 ros2_controllers 공식 패키지로는 아직 없고, ROBOTIS AI Worker의 `ffw_swerve_drive_controller` 같은 공개 구현을 쓴다. 험지(PUTN), 군중(CrowdNav, DRL-VO, ORCA), 학습 E2E(X-Mobility, COMPASS)는 Nav2 밖의
연구 코드로 있다. 스워브 궤적을 모듈 힘 한계까지 넣어 최적화하는 가장 성숙한 공개 도구는 로봇 경진대회(FRC)용 Choreo다.

| 이름 | 층 | 방식 | 구동 방식 | 라이선스 | 코드(★) |
|---|---|---|---|---|---|
| Nav2 | 풀스택 | NavFn, Smac(2D, Hybrid-A\*, State Lattice), Theta\*, DWB, RPP, MPPI, Graceful, route server, docking | 차동, Ackermann, 전방향 | 패키지별 혼합 | [ros-navigation/navigation2](https://github.com/ros-navigation/navigation2) 4.7k |
| ROS 1 navigation, Move Base Flex | 풀스택 | costmap + 전역·로컬 Planner 플러그인 | 차동, 전방향 | BSD | [ros-planning/navigation](https://github.com/ros-planning/navigation) 2.7k(보관됨), [move_base_flex](https://github.com/naturerobots/move_base_flex) 0.5k |
| BotBrain | 운용 풀스택 | Nav2(Smac 2D + MPPI)와 RTAB-Map 시각 SLAM을 다리 로봇에 얹고, 명령 우선순위 중재와 웹 UI를 더함 | 다리(Go2, G1), 바퀴 다리(Go2-W, Tita). MPPI 운동 모델은 DiffDrive | MIT | [botbotrobotics/BotBrain](https://github.com/botbotrobotics/BotBrain) 0.4k |
| dddmr_navigation | 풀스택(3D) | LeGO-LOAM 매핑, MCL 3DL, 점군 marking·clearing, 지면 점군 위 그래프 A\*, 로컬 planner | 사족(Go2), 네 바퀴 조향(Zinger), Ackermann(Saye) | BSD-3-Clause | [dfl-rlab/dddmr_navigation](https://github.com/dfl-rlab/dddmr_navigation) 0.6k |
| ros2_controllers | 구동 제어 | 차동, 메카넘, 옴니휠, 조향 계열 제어기, 스워브 기구학 문서 | 스워브 제어기는 PR 단계 | Apache-2.0 | [ros-controls/ros2_controllers](https://github.com/ros-controls/ros2_controllers) 0.8k |
| ffw_swerve_drive_controller | 스워브 구동 제어 | 모듈 위치·각도 오프셋, 조향 범위와 조향 각속도 한계, 180° 반전(감속, 조향, 가속) | 스워브 | Apache-2.0 | [ROBOTIS-GIT/ai_worker](https://github.com/ROBOTIS-GIT/ai_worker/tree/main/ffw_swerve_drive_controller) 0.2k |
| OMPL, SBPL | 계획 라이브러리 | 샘플링 기반(RRT\*, PRM\*, BIT\* 등), 탐색 기반(ARA\*, lattice) | 모든 로봇 | BSD-3-Clause, 표기 없음 | [ompl/ompl](https://github.com/ompl/ompl) 2.2k, [sbpl/sbpl](https://github.com/sbpl/sbpl) 0.4k |
| FAR, TARE, CMU 개발 환경 | 경로, 탐사, 로컬 | 가시성 그래프, 계층 탐사, 지형 분석 + 로컬 Planner | 바퀴 차량 | BSD(package.xml) | [far_planner](https://github.com/MichaelFYang/far_planner) 1.0k, [개발 환경](https://github.com/HongbiaoZ/autonomous_exploration_development_environment) 1.0k |
| PUTN | 험지 경로 | 평면 맞춤 RRT\* + GPR + NMPC | 4륜(Scout 2.0) | GPL-3.0 | [jianzhuozhuTHU/putn](https://github.com/jianzhuozhuTHU/putn) 0.4k |
| Choreo(TrajoptLib) | 스워브 궤적 최적화 | 모듈 힘, 바퀴 속도, 마찰 한계 안의 최소 시간 궤적 | 스워브, 차동 | BSD-3-Clause | [SleipnirGroup/Choreo](https://github.com/SleipnirGroup/Choreo) 0.2k |
| PathPlanner | 전방향 경로 | Bézier 경로, 회전과 진행 방향 분리, AD\* 경로 탐색 | 전방향(스워브 등) | MIT | [mjansen4857/pathplanner](https://github.com/mjansen4857/pathplanner) 0.5k |
| TidyBot++ | 구동 하드웨어·기구학 | powered caster 4개, 2차원 조향축 오프셋, PCV 정식화, 휴대폰 원격조종 | 비동축 스워브(전방향) | MIT | [jimmyyhwu/tidybot2](https://github.com/jimmyyhwu/tidybot2) 0.6k |
| CrowdNav, DRL-VO, RVO2 | 군중 회피 | 주의 기반 RL, 속도 장애물 보상 RL, ORCA | 차동 | MIT, GPL-3.0, Apache-2.0 | [CrowdNav](https://github.com/vita-epfl/CrowdNav) 0.7k, [drl_vo_nav](https://github.com/TempleRAIL/drl_vo_nav) 0.3k, [RVO2](https://github.com/snape/RVO2) 1.0k |
| X-Mobility, COMPASS | 학습 E2E | world model + 행동 정책, 잔차 RL로 몸체 적응 | 차동(Nova Carter) 외 | Apache-2.0 | [NVlabs/X-MOBILITY](https://github.com/NVlabs/X-MOBILITY) 0.2k, [NVlabs/COMPASS](https://github.com/NVlabs/COMPASS) 0.1k |
| Open-RMF | 군집 관리 | 여러 로봇의 교통 관리와 작업 배정 | — | Apache-2.0 | [open-rmf/rmf](https://github.com/open-rmf/rmf) 0.4k |

**Nav2와 스워브 — 계획기는 전방향을 알고, 구동기는 아직이다**([Nav2 코드](https://github.com/ros-navigation/navigation2)). Nav2의 MPPI Controller는
운동 모델로 차동(DiffDrive), Ackermann, 전방향(Omni)을 고를 수 있다. Smac State Lattice의 운동 원시 생성기는 `omni` 모델에서 전진 궤적, 제자리
회전, 옆으로 미끄러지는 이동을 함께 만든다. 구동기 층의 ros2_controllers에는 메카넘과 옴니휠 제어기가 있고 스워브 기구학은 문서로 들어갔지만
(2025-06, PR #1712), 스워브 제어기 패키지는 2025-05부터 PR #1694로 검토 중이다. 공개된 대안으로 ROBOTIS AI Worker의
`ffw_swerve_drive_controller`가 있다. 모듈마다 위치·각도 오프셋, 조향 범위, 바퀴 속도 한계, 조향 각속도 한계를 두고, 바퀴 회전 방향을
바꿀 때는 감속, 조향, 가속의 세 단계를 거친다. travplan 로봇의 모듈 IK가 이 제어기에 있고(`robot/swerve.py` 주석), L0 스워브 모듈 모델(TP-0034)이
그 Python 이식본을 참고한다(PRD R-F-010). 추종기로는 Regulated Pure Pursuit
([arXiv:2305.20026](https://arxiv.org/abs/2305.20026))가 곡률과 장애물 근접도로 선속도를 줄이는 방식으로 서비스 로봇에 널리 쓰인다.

**BotBrain — Nav2 기본 구성을 다리·바퀴 다리 로봇에 얹는 운용 스택**([botbotrobotics/BotBrain](https://github.com/botbotrobotics/BotBrain),
2026-01 공개, BotBot, MIT, ★0.4k, [소개 영상](https://youtu.be/L7nLiKkLVP4)). 계획 알고리즘 연구가 아니라, 표준 ROS 2 Humble 구성요소를 여러 다리
로봇에 빨리 붙이는 제품형 통합이다. 하드웨어(3D 프린트 케이스), 로봇 쪽 ROS 2 작업 공간, 웹 UI(Next.js 15)의 세 부분으로 되어 있다.

동작은 다음과 같다. Jetson(Nano, Orin Nano)과 RealSense D435i 두 대(앞·뒤)를 케이스에 넣어 로봇 등에 얹는다. 위치 추정은 RTAB-Map 시각 SLAM이
맡는다. 경로는 Nav2의 SmacPlanner2D가 내고, 추종은 Nav2 MPPI Controller가 한다. Go2 설정은 40스텝 × 0.05 s(2 s 앞), 샘플 1,500개, 앞으로 최대
0.8 m/s다. 옆 방향 한계(0.5 m/s)를 적어 두었지만 운동 모델이 DiffDrive라서 옆걸음은 샘플하지 않는다. 위 문단의 Omni 모델을 쓰지 않은 것이다. 장애물은 앞·뒤 깊이 점군을
`pointcloud_to_laserscan`으로 2D 스캔(높이 0.1–2.0 m, 3 m 이내)으로 바꿔 2D costmap에 표시한다. 속도 명령은 `twist_mux`가 우선순위로 고른다.
실물 조이스틱(100)이 가장 높고, 웹 가상 조이스틱(99), 자율 내비(10), LLM 자연어 명령(ROSA, 5)이 뒤를 잇는다. dead-man 스위치가 모든 명령을
잠근다. 웹 UI는 waypoint 임무, 지도 저장·전환, Jetson 상태 감시, 여러 로봇 동시 관리를 제공한다. YOLO 물체 인식은 준비 중이다.

**travplan에 주는 의미.** BotBrain의 2D 스캔 costmap은 10 cm보다 낮은 턱과 포트홀(음의 장애물)을 보지 못한다. travplan의 TravMap이 메우는 틈이 바로 이것이다.
가져올 것은 두 가지다. 하나는 명령 중재 구조다. P1 ROS 2 통합에서 사람 조종, Planner·Controller 출력, 비상 정지를 `twist_mux`식 우선순위와
dead-man 잠금으로 묶으면 된다. 다른 하나는 비교 기준이다. "Nav2 Smac + MPPI + 2D costmap" 구성은 보도 로봇의 흔한 출발점이므로, Isaac 폐루프에서
travplan 스택과 나란히 돌리면 2.5D 표현의 이득을 보여 줄 수 있다.

**dddmr_navigation — Nav2가 못 하는 3D를 겨냥한 풀스택**([dfl-rlab/dddmr_navigation](https://github.com/dfl-rlab/dddmr_navigation),
BSD-3-Clause, ★0.6k, 2026-09 활동). 2D costmap으로는 다루지 못하는 다층 바닥, 입체 구조, 3D 점군 위의 marking·clearing을 목표로 한다.
패키지 14개로 매핑부터 제어까지 덮는다. 배포는 Docker이고 기본 이미지가 **ROS 2 Humble**이다(24.04 변형도 있다).

| 층 | 패키지 | 하는 일 |
|---|---|---|
| 매핑 | `dddmr_lego_loam`, `dddmr_pg_map_server` | LeGO-LOAM으로 점군 지도를 만들고, pose graph 지도를 서비스한다 |
| 위치 추정 | `dddmr_mcl_3dl`, `dddmr_odom_3d` | 3D 점군 MCL. 지면 법선(`knn_num_of_ground_normals`)을 정렬에 쓴다 |
| 인식 | `dddmr_perception_3d` | 정적 지면 그래프 + 센서 동적 그래프, marking·clearing |
| 계획 | `dddmr_global_planner`, `dddmr_local_planner` | 지면 점군 그래프 A\*, 플러그인 궤적 생성기 + critic |
| 조정 | `dddmr_p2p_move_base`, `dddmr_explore_and_search` | 내비 상태 기계, 탐사 |
| 의미 | `dddmr_semantic_segmentation`, `dddmr_trt` | TensorRT 추론으로 점군에 의미 라벨 |

**인식이 무엇을 드는가.** 두 그래프를 겹친다. **정적 그래프**는 지도에서 온 **지면 점군**(`mapground` 토픽)으로 만든다. 지면 점을
`radius_of_ground_connection`(기본 1.0 m) 안에서 서로 이어 간선을 만들고, 점마다 경계 근접 벌점을 미리 구워 넣는다
(`intensity_search_radius` 1.0 m, `intensity_search_punish_weight` 0.1). **동적 그래프**는 센서 점군을 클러스터로 묶어 중심점을 KDTree에
넣고(`cluster_kdtree_marking`), 시선이 비어 있는 곳을 ray casting으로 지운다. 깊이 카메라는 절두체 안팎을 따로 판정한다
(`depth_camera_layer`, `frustum_utils`). 층은 정적·속도 제한·진입 금지 셋으로 쌓는다.

![dddmr_navigation 구성도](https://raw.githubusercontent.com/dfl-rlab/dddmr_documentation_materials/main/dddmr_navigation/navigation_diagram.png)
*그림 — dddmr_navigation (구성도): 매핑, 위치 추정, 3D 점군 인식, 전역·로컬 계획이 이어지는 스택 구조. 출처: [dfl-rlab/dddmr_documentation_materials](https://github.com/dfl-rlab/dddmr_documentation_materials)*

**계획.** 전역은 지면 그래프 위의 A\*다(`a_star_on_pre_graph.cpp`). 로컬은 플러그인 구조로, 궤적 생성기가 후보를 내고 critic이 점수를
매긴다. 생성기는 차동(`dd_simple_trajectory_generator`), 조향(Ackermann), 전방향을 지원하고 `MOTOR`와 `STEERING` 중 하나를 선언해
`Twist`와 `Ackermann` 출력을 가른다. 충돌 검사는 2D 투영이 아니라 **3D 직육면체 안의 점군 확인**으로 한다. v2.0.0의 `expertScoring()`은
MPPI식 채점을 받는 자리다.

<details markdown="1">
<summary>자세히: dddmr의 A\* 비용과 travplan 비용의 차이</summary>

**간선 비용.** 노드 $n$에서 $n'$로 확장할 때의 비용은 네 항의 합이다. $d(n,n')$는 두 지면 점 사이 거리, $d_{\text{lethal}}$은 치명까지의
거리, $r_{\text{in}}$은 로봇 내접 반지름, $\theta$는 직전 간선과의 방향 변화, $p(n)$은 정적 층이 미리 구워 둔 경계 근접 벌점이다.

$$ g(n') = g(n) + d(n, n') + e^{-\lambda\,(d_{\text{lethal}}(n') - r_{\text{in}})} + w_\theta\, \theta + p(n) $$

휴리스틱 $h$는 목표까지의 유클리드 거리다. 치명 판정은 딱딱한 제약으로 들어간다. $d_{\text{lethal}}(n') < r_{\text{in}}$이면 그 노드는
확장하지 않는다.

**무엇이 없는가.** ==네 항 어디에도 높이 방향 정보가 없다. 경사도, 턱 높이, 거칠기가 비용에 들어가지 않는다.== 지면인지 아닌지는
`mapground` 점군에 들어 있는지로 정해지고, 그 분리는 지도를 만들 때 오프라인으로 끝난다. 소스에서 slope, step, roughness에 해당하는
계산을 찾지 못했다. 지면 법선은 쓰이지만 `dddmr_mcl_3dl`의 위치 정렬용이고 비용이 아니다.

**travplan의 비용.** `GeometricTraversability`는 매 스텝 belief 지도에서 세 가지를 재고 그중 최댓값을 쓴다(B.12.4의 PUTN 토글과 같은 식).

$$ \mathrm{cost} = \max\big(\mathrm{ramp}(\mathrm{slope}/\mathrm{slope}_{\max}),\ \mathrm{ramp}(\mathrm{step}/\mathrm{step}_{\max}),\ \mathrm{ramp}(\mathrm{rough}/\mathrm{rough}_{\max})\big) $$

**그래서 무엇이 갈리는가.** 세 가지다. 첫째, **넘어갈 수 있는 낙차와 없는 낙차를 구분하지 못한다.** 0.07 m 턱과 0.24 m 연석이 둘 다
지면 점군에 있으면 둘 다 같은 비용이다. travplan은 `max_step_m`(0.08 m)을 기준으로 가른다. 둘째, **지도에 없는 것을 보지 못한다.**
지면 분리가 오프라인이므로, 새로 생긴 포트홀은 점이 아예 없어 그래프에 구멍으로 남거나 그냥 이어진다. travplan은 매 스텝 belief에서
계산하고 미관측을 σ로 들고 간다. 셋째, **불확실성 채널이 없다.** 가림으로 못 본 곳과 평평하다고 관측한 곳이 같다. TP-0044·TP-0047의
그림자 상한과 깊이 prior가 다루는 문제가 여기서는 표현되지 않는다.

**공정하게 볼 점.** 반대로 dddmr이 travplan보다 나은 부분도 분명하다. 다층 구조에서 위아래 통로를 구분하는 것은 2.5D 격자로는
안 되고 3D 그래프라야 한다. 오버행도 마찬가지다. travplan의 알려진 한계("오버행 미표현")가 바로 그것이다. 그리고 매핑·위치 추정·탐사까지
갖춘 운용 스택인 반면 travplan은 표현과 계획만 다룬다.

</details>

**travplan에 주는 의미.** 두 가지 쓰임이 있고, 둘 다 아직 선택지다. 하나는 **비교 기준선**이다. 3D 점군을 직접 쓰고 지면 위에서
계획하므로 BotBrain의 2D 스캔 costmap보다 훨씬 강한 상대다. 그런데도 위 토글의 세 가지가 갈리므로, 같은 지형에서 나란히 돌리면
"2.5D traversability가 무엇을 더 사는가"를 숫자로 보일 수 있다. 특히 **0.07 m와 0.24 m를 가르는 실험**은 travplan의 논지를 그대로
겨냥한다(TP-0067의 내림 턱 시나리오를 그대로 쓸 수 있다). 다른 하나는 **ROS 2 폐루프 리그**다. 기본 Docker가 Humble이라 Isaac Sim과
Jazzy가 없는 장비에서도 돈다(시뮬레이션 문서 S.9). 다만 이 저장소의 세계는 다층 실내와 입체 구조이고, travplan 시나리오는
`sim/terrain.py`에서 Isaac USD로 나간다. 쓰려면 heightfield를 Gazebo 지형으로 내보내는 일이 먼저다. PRD는 Gazebo를 주력 엔진으로
쓰지 않기로 했다(`docs/prd-p2.md` 하지 않는 것).

**Choreo — 스워브 모듈 한계를 넣은 최소 시간 궤적 최적화**([코드](https://github.com/SleipnirGroup/Choreo), [문서](https://choreo.autos/), BSD-3-Clause).
FIRST Robotics Competition 팀을 위한 도구지만, 공개된 스워브 궤적 최적화기 가운데 모델이 가장 구체적이다. 로봇 질량, 관성 모멘트, 바퀴 반지름,
바퀴 최대 각속도, 최대 토크, 마찰 계수, 모듈 위치를 받는다. 경유점, 속도 제약, 금지 영역(원, 다각형)을 지키면서 전체 시간을 최소화하는 비선형
계획 문제를 만들고, 자체 NLP 풀이기(Sleipnir)의 내부점법으로 푼다. 로봇 쪽 라이브러리(ChoreoLib)가 그 궤적을 추종한다. 조향 속도 한계와 비동축
오프셋은 모델에 없다.

![Choreo](https://raw.githubusercontent.com/SleipnirGroup/Choreo/main/docs/media/readmeScreenshot.png)
*그림 — Choreo (README 화면): 경유점과 금지 영역을 놓고 최소 시간 스워브 궤적을 만드는 편집기 화면. 출처: [SleipnirGroup/Choreo](https://github.com/SleipnirGroup/Choreo)*

<details markdown="1">
<summary>자세히: TrajoptLib의 스워브 궤적 최적화</summary>

**결정 변수와 목적.** 구간마다 시간 간격 $\Delta t_k$, 자세 $(x, y, \theta)$, 속도, 가속도, 모듈 힘 $\mathbf F_{i,k}$를 변수로 두고 전체 시간을 최소화한다.

$$ \min \sum_k \Delta t_k $$

**운동학.** 등가속도 적분으로 이웃 점을 잇는다.

$$ \mathbf p_{k+1} = \mathbf p_k + \mathbf v_k \Delta t_k + \tfrac12 \mathbf a_k \Delta t_k^2, \qquad \mathbf v_{k+1} = \mathbf v_k + \mathbf a_k \Delta t_k, \qquad \omega_{k+1} = \omega_k + \alpha_k \Delta t_k $$

**모듈 제약.** 모듈 $i$ 위치에서의 바퀴 속도는 최대 속도 $v_{\max} = \omega_{\text{wheel,max}}\, r$를 넘지 않는다. 모듈 힘은 모터 토크 한계와 마찰
한계 중 작은 쪽을 넘지 않는다. 마찰 한계는 무게를 모듈 $N$개가 나눠 진다고 본다.

$$ \lVert \mathbf v_{i,k} \rVert \le v_{\max}, \qquad \lVert \mathbf F_{i,k} \rVert \le F_{\max} = \min\Big(\frac{\tau_{\max}}{r},\ \mu \frac{m g}{N}\Big) $$

**뉴턴–오일러.** 모듈 힘의 합이 차체 가속도를, 모듈 힘이 만드는 토크의 합이 각가속도를 만든다.

$$ \sum_i \mathbf F_{i,k} = m\, \mathbf a_k, \qquad \sum_i \mathbf r_i \times \mathbf F_{i,k} = I\, \alpha_k $$

**travplan에 주는 것.** travplan `SwerveModel`은 차체 속도·가속도의 축별 한계만 둔다. L0 스워브 모듈 모델(TP-0034)은 먼저
`ffw_swerve_drive_controller`의 조향 각속도 한계와 180° 반전 규칙을 옮긴다. 그다음 단계가 이 절의 모듈 힘 제약이다. 축별 가속 한계 대신
모듈 힘을 "토크 한계와 마찰 한계 중 작은 쪽"으로 묶으면, 한쪽 모듈이 미끄러질 때의 가속 한계가 자연히 나온다. 비동축 스워브는 조향축
오프셋이 만드는 접지점 이동을 여기에 더해야 한다(TP-0035에서 받을 파라미터).

</details>

**TidyBot++ — travplan과 같은 비동축 스워브를 쓰는 공개 하드웨어**([arXiv:2412.10447](https://arxiv.org/abs/2412.10447), CoRL 2024,
Stanford·Princeton, [코드](https://github.com/jimmyyhwu/tidybot2) MIT, ★0.6k). 앞 문단의 Choreo는 모듈 힘까지 모델링하지만 조향축
오프셋이 없다. ==TidyBot++는 그 오프셋을 설계의 중심에 둔 powered caster 구동을 CAD·부품표·코드까지 공개했다.==
실내 모바일 조작 연구용이라 계획 알고리즘은 없다. 가져올 것은 기구학과 하드웨어 수치다.

바퀴 네 개가 각각 조향 모터와 구동 모터를 가진다. 조향축에는 절대 엔코더가 있어 켤 때 원점 잡기를 하지 않는다. 오프셋은 2차원이다.
세로 오프셋 $b_x$에 더해 가로 오프셋 $b_y$(약 14 mm)가 있는데, 맞춤 부품 수를 줄이려다 생긴 것이라고 논문이 밝혔다. 기구학은
powered-caster vehicle(PCV) 정식화를 따른다([Holmberg·Khatib, IJRR 2000](https://doi.org/10.1177/02783640022067977)). 메카넘 바퀴는
진동이 크고 문턱을 잘 넘지 못해 뺐다. 크기는 54 × 50 cm, 기저 무게 34 kg, 팔까지 46 kg, 최고 속도 1 m/s, 적재 60 kg,
연속 원격조종 8시간이다. 부품비는 5,400–6,000 달러다. 오도메트리 드리프트는 1 m당 1 cm 미만이다.

![TidyBot++ caster](https://arxiv.org/html/2412.10447v1/caster.png)
*그림 — TidyBot++ (Fig. 4): caster 모듈의 등각도와 평면도. 세로·가로 조향축 오프셋, 바퀴 반지름, 조향 관절과 구동 관절, 차체 원점에서 본 모듈 위치를 표시했다. 출처: [arXiv:2412.10447](https://arxiv.org/abs/2412.10447)*

전방향 구동이 실제로 이득인지를 같은 정책 학습으로 쟀다. 조리대 닦기 과제에서 전방향 기저는 9/10, 차동 구동으로 제한한 기저는 4/10이었다.
경로도 짧았다. 회당 평균 이동 거리가 2.03 m(27.4초) 대 4.03 m(65.2초)다. 실외는 "의도한 사용처가 아니다"라고 적었지만, 옮겨 다니는 동안
울퉁불퉁한 보도, 강판, 6.5°까지의 경사, 과속방지턱을 넘었다.

<details markdown="1">
<summary>자세히: 비동축 스워브(PCV)의 기구학과 동축 스워브와의 차이</summary>

**무엇이 다른가.** 동축 스워브는 조향축과 바퀴 접지점이 같은 수직선 위에 있다($b = 0$). 비동축 스워브는 접지점이 조향축에서 $b$만큼
떨어져 있다. 이 하나가 운동학을 바꾼다. 시뮬레이션 문서 S.5.3의 오프셋 $e$와 같은 양인데, 거기서는 조향 중 차체를 끄는 외란으로
보고 여기서는 전방향 운동을 만드는 원인으로 본다.

**접지점 속도.** 차체 twist를 $(v_x, v_y, \omega)$, 모듈 $i$의 조향축 위치를 $\mathbf p_i$, 조향각을 $\varphi_i$라 하자. 접지점은
조향축에서 조향 방향으로 $b$만큼 떨어진 $\mathbf c_i = \mathbf p_i + b\,[\cos\varphi_i,\ \sin\varphi_i]^\top$이고, 그 점의 속도는 강체 운동으로 정해진다.

$$ \mathbf v_{c_i} = \begin{bmatrix} v_x \\ v_y \end{bmatrix} + \omega\, \mathbf k \times \mathbf c_i $$

**두 관절로 나눠 받기.** 바퀴는 구르는 방향 $\hat{\mathbf u}_i$로만 속도를 낼 수 있고, 그것과 수직인 방향 $\hat{\mathbf n}_i$의 속도는 조향이 받는다.
바퀴 반지름을 $r$, 구동 관절 속도를 $\dot\rho_i$, 조향 관절 속도를 $\dot\varphi_i$라 하면 다음과 같다.

$$ r\,\dot\rho_i = \mathbf v_{c_i} \cdot \hat{\mathbf u}_i, \qquad b\,\dot\varphi_i = \mathbf v_{c_i} \cdot \hat{\mathbf n}_i $$

**$b = 0$이면 무슨 일이 생기나.** 두 번째 식의 좌변이 사라진다. 조향 각속도로 흡수할 수 없으니 $\mathbf v_{c_i} \cdot \hat{\mathbf n}_i = 0$이라는
비홀로노믹 구속이 남는다. 그래서 동축 스워브는 원하는 방향으로 가기 전에 제자리에서 모듈을 먼저 돌려야 하고, 정지 상태에서 조향각이
정해지지 않는 특이점이 생긴다. 오프셋이 있으면 이 구속이 사라져 세 자유도를 동시에 낼 수 있다. 대신 조향 각속도가 차체 속도에 비례해
커지므로, 조향 각속도 한계가 곧 차체 가속 한계가 된다.

**travplan에 주는 것.** travplan `SwerveModel`은 차체 속도와 가속도의 축별 한계만 둔다. 위 두 식이 없어서, 옆으로 빠르게 움직일 때
조향 각속도 한계에 걸리는 상황을 표현하지 못한다. L0 스워브 모듈 모델(TP-0034)은 `ffw_swerve_drive_controller`의 조향 각속도 한계와
180° 반전 규칙을 먼저 옮기기로 했는데, 그 제어기는 $b = 0$을 가정한다. travplan 로봇이 비동축이면 위 식으로 바꿔야 하고, 필요한 값은
모듈 위치와 오프셋 $b$다(TP-0035에서 받는다).

</details>

**travplan에 주는 의미.** 하드웨어 수치는 그대로 쓸 수 없다. 오프셋 14 mm, 경사 6.5°, 최고 속도 1 m/s는 실내 기준이고, travplan은 연석
0.24 m와 경사로 11.3°를 다룬다. 가져올 것은 세 가지다. 첫째, PCV 기구학이다. Choreo에 없던 조향축 오프셋 모델이 여기 있다(TP-0034).
둘째, 전방향 구동의 이득을 재는 방법이다. 같은 정책을 차동 구동으로 제한해 비교한 9/10 대 4/10은 travplan이 스워브를 쓰는 근거를
같은 방식으로 보일 수 있다는 뜻이다. 셋째, MIT 라이선스라 코드를 읽고 옮길 수 있다.

**PUTN — 점군 평면 맞춤으로 험지를 평가한다**([arXiv:2203.04541](https://arxiv.org/abs/2203.04541), IROS 2022, Tsinghua,
[코드](https://github.com/jianzhuozhuTHU/putn), GPL-3.0). 전역 계획에서 RRT\*가 샘플한 점마다 주변 점군에 평면을 맞추고, 경사, 평탄도(평면
잔차), 희소도(점 밀도)로 traversability 지수를 매긴다. 평면들이 이어진 "지나갈 수 있는 띠"를 따라 성긴 경로를 만들고, 가우시안 과정 회귀로 촘촘한
경로의 traversability와 불확실성을 채운다. 로컬 계획은 traversability와 불확실성을 비용에, 실시간 점군 장애물을 제약에 넣은 NMPC가 맡는다. 4륜
Scout 2.0으로 가파른 경사, 다리, 숲, 아치 다리에서 실험했다.

![PUTN Fig. 2](https://arxiv.org/html/2203.04541v2/framework.png)
*그림 — PUTN (Fig. 2): LiDAR 점군으로 SLAM 지도를 만들고, 평면 맞춤 RRT\*로 성긴 전역 경로를, GPR로 촘촘한 경로를 만든 뒤 NMPC가 제어 입력을 낸다. 출처: [arXiv:2203.04541](https://arxiv.org/abs/2203.04541)*

<details markdown="1">
<summary>자세히: PUTN의 traversability 지수와 travplan 비용의 차이</summary>

**PUTN.** 경사 $s$, 평탄도 $f$, 희소도 $\lambda$를 각자의 임계값으로 나눈 뒤 가중합한다. 가중치의 합은 1이고, $\tau = 1$이면 완전히 지나갈 수 없다.

$$ \tau = \alpha_1 \frac{s}{s_{\text{crit}}} + \alpha_2 \frac{f}{f_{\text{crit}}} + \alpha_3 \frac{\lambda}{\lambda_{\text{crit}}}, \qquad \alpha_1 + \alpha_2 + \alpha_3 = 1 $$

**travplan.** `GeometricTraversability`는 경사, 턱, 거칠기를 각자의 한계로 나눈 값 가운데 **가장 큰 것**을 비용으로 쓴다.

$$ \mathrm{cost} = \max\big(\mathrm{ramp}(\mathrm{slope} / \mathrm{slope}_{\max}),\ \mathrm{ramp}(\mathrm{step} / \mathrm{step}_{\max}),\ \mathrm{ramp}(\mathrm{rough} / \mathrm{rough}_{\max})\big) $$

가중합은 평평하면 경사를 조금 봐준다. 최댓값은 한 가지만 나빠도 비용이 높다. 보도 로봇은 턱 하나로도 넘어지므로 최댓값이 더 안전하다.
대신 PUTN처럼 GPR로 불확실성을 함께 내는 것은 TravMap의 σ 채널을 경로 전체로 보간할 때 참고가 된다.

</details>

**군중 속 주행 — CrowdNav, DRL-VO, ORCA**(CrowdNav [arXiv:1809.08835](https://arxiv.org/abs/1809.08835), ICRA 2019; DRL-VO
[arXiv:2301.06512](https://arxiv.org/abs/2301.06512), T-RO 2023; ORCA [ISRR 2009](https://doi.org/10.1007/978-3-642-19457-3_1)). ORCA는 서로 피한다고
가정하고 각자의 속도를 선형 계획으로 고르는 고전 방법으로, 시뮬레이터의 보행자 모델로도 널리 쓰인다(시뮬레이션 문서 S.3). CrowdNav는 사람과
로봇, 사람과 사람 사이의 상호작용을 self-attention으로 모아 군중 속 가치 함수를 RL로 배운다. DRL-VO는 LiDAR 이력, 주변 보행자 운동, subgoal을
받아 조향과 속도를 내는 정책을 속도 장애물 기반 보상으로 학습해, 최대 55명의 3D 시뮬레이션과 재학습 없는 실물 실험에서 성공률과 속도의 균형이
좋았다.

**X-Mobility와 COMPASS — 한 로봇에서 배워 여러 몸체로 넓힌다**([X-Mobility arXiv:2410.17491](https://arxiv.org/abs/2410.17491), 2024;
[COMPASS arXiv:2502.16372](https://arxiv.org/abs/2502.16372), 2025, NVIDIA, 코드 Apache-2.0). X-Mobility는 잠재 상태 공간의 자기회귀 world model과
행동 정책을 분리해, 전문가가 없는 무작위 행동 데이터로는 세계 동역학을, 전문가 데이터로는 정책을 배운다. Isaac Sim의 Nova Carter(차동) 데이터로
학습했고, 시뮬레이션에서 지게차(Ackermann), Go2, G1에도 올렸으며, Jetson AGX Orin에서 실행 시간을 쟀다. COMPASS는 X-Mobility를 기본 정책으로
두고 몸체마다 잔차 RL로 고친 뒤, 몸체 임베딩을 조건으로 받는 한 정책으로 증류한다. 처음 보는 몸체에서 모방 학습 정책보다 성공률이 약 5배 높았고,
Jetson Orin을 단 Carter와 G1 실물에 zero-shot으로 옮겼다.

![COMPASS Fig. 1](https://arxiv.org/html/2502.16372v3/figs/compass_hero.jpg)
*그림 — COMPASS (Fig. 1): 한 이동 로봇의 교사 정책으로 모방 학습한 기본 정책과 world model을, 잔차 RL로 여러 몸체에 맞추고, 몸체별 전문 정책을 한 정책으로 증류한다. 출처: [arXiv:2502.16372](https://arxiv.org/abs/2502.16372)*

**travplan에 주는 의미.** ==스워브 보도 로봇에 필요한 부품은 한 스택에 없고 공개 코드 여러 곳에 흩어져 있다.== 계획 인터페이스는 Nav2, 모듈 조향 규칙은
ROBOTIS 제어기, 모듈 힘 모델은 Choreo, 비동축 조향축 오프셋 기구학은 TidyBot++, 험지 평가는 PUTN이 가장 가깝다.
ROS 2 통합(P1) 때는 travplan Planner를 Nav2의 계획기 플러그인 경계에, Controller를 MPPI의 Omni 모델 자리에 맞추면 Nav2의
나머지(behavior tree, 복구, 도킹)를 그대로 쓸 수 있다. 스워브 구동기는 ros2_controllers 공식 패키지가 없어 `ffw_swerve_drive_controller`를 쓴다. 군중 회피 코드는 대부분
차동 구동을 가정한다. travplan의 `DynamicObstacles` 비용 층과 같은 조건에서 비교하려면 A.12의 예측 기준선을 먼저 맞춘다.

#### B.12.5 네 로봇에서 travplan이 가져올 것

**네 로봇의 공개 스택은 층의 경계와 후보 선택 방식에서 같은 답을 낸다.** 로봇마다 가장 가져올 만한 것을 travplan 위치와 함께 정리했다.

| 로봇 | 가져올 것 | 공개 코드 | travplan 반영 위치 |
|---|---|---|---|
| 자율주행 자동차 | 후보 생성, 검증기, 순위기로 고르는 구조 | Autoware 새 계획 구조, tuplan_garage(PDM) | Planner D 선택기, 비학습 Planner D 기준선 |
| 자율주행 자동차 | 곱하는 벌점과 가중 평균을 섞은 평가 | NAVSIM, nuPlan devkit | `run_benchmark.py` 지표(B.11) |
| 사족보행 | 이동 시간과 실패 확률을 학습한 간선 비용 | ArtPlanner | TravNet 라벨(TP-0010, TP-0022) |
| 사족보행 | 지형 분석, 로컬 Planner, 경로·탐사의 세 층 | CMU 스택, autonomy_stack_go2 | 미관측 영역 탐색(알려진 한계) |
| 휴머노이드 | 몇 개의 목표점으로 된 Planner–Controller 경계 | HEAD, HOVER | 시간 인덱스 궤적 경계 유지 |
| 휴머노이드 | 부위별 퍼텐셜장 | Click-and-Traverse | cost-to-go에 척력 추가 |
| 바퀴 로봇 | 전방향 운동 모델과 계획기 플러그인 | Nav2 MPPI Omni, Smac omni lattice | ROS 2 통합(P1) |
| 바퀴 로봇 | 조향 각속도 한계, 180° 반전 규칙, 모듈 힘 한계 | ffw_swerve_drive_controller, Choreo(TrajoptLib) | 스워브 모듈 모델(TP-0034, TP-0035) |
| 바퀴 로봇 | 비동축 조향축 오프셋을 넣은 전방향 기구학 | TidyBot++(PCV 정식화) | 스워브 모듈 모델(TP-0034, TP-0035) |
| 바퀴 로봇 | 사람 조종, 자율 주행, 비상 정지의 명령 우선순위 중재와 dead-man 잠금 | BotBrain(`twist_mux`) | ROS 2 통합(P1) |

보도 배달로봇 전용으로 널리 쓰이는 오픈소스 스택은 없다(2026-09, GitHub 별 50개 이상 기준). 그래서 travplan은 위 네 계열에서 부품을 가져와
조합하는 쪽이 현실적이다. 라이선스가 표기되지 않은 저장소(PlanTF, PLUTO, CMU의 Go2 스택, humanoid-gym, Gallant, HEAD)는 코드를 읽고 설계를
참고하는 데까지만 쓴다.

<!-- tab: ETH RSL 계보 -->

**읽는 법.** RSL 연구를 travplan의 층(인식·Planner·Controller·시뮬레이션)에 맞춘 표(18행)는 B.14 머리말에, 연표는 그 아래 토글에 있다.
travplan이 가져올 순서 일곱은 B.14.6이다. RSL 밖의 사족·휴머노이드 계보(B.16)는 다음 두 탭에 있다.

### B.14 ETH RSL(Marco Hutter)의 계보: 높이 지도에서 배달로봇까지

**travplan이 쓰는 인식 도구와 비교 대상 상당수가 한 연구실에서 나왔다.** ETH Zürich의 Robotic Systems Lab(RSL)이고, Marco Hutter 교수가 이끈다.
이 계보는 2014년의 로봇 중심 높이 지도에서 출발했다. 그 뒤 사족 보행 강화학습(RL, reinforcement learning)과 바퀴 달린 다리 로봇을 거쳐 도시 배송 시험까지 왔다.
==그 끝의 스핀오프 RIVR(구 Swiss-Mile)가 계단을 오르는 배달로봇으로 시범 배송까지 갔고, 2026-03-19 Amazon에 인수됐다.==
travplan과 문제 설정이 가장 가까운 산업 사례다. 이 절은 RSL 연구를 travplan의 층(인식·Planner·Controller·시뮬레이션)에 맞춰 계보 하나로 묶는다.
층마다의 깊은 설명은 제자리에 둔다. 인식 도구의 연표는 인식 문서 A.7.2에, 하위 제어와 커리큘럼은 Controller 문서 F.1에 있다.
이 절은 그 사이를 잇고, 아직 다룬 곳이 없던 논문은 카드와 상세 토글로 새로 쓴다.
B.14.1은 토대(2014–2021)이고, B.14.2는 인식 보행과 추종이다. B.14.3은 내비게이션과 Planner, B.14.4는 바퀴·다리 로봇과 상용화를 다룬다.
B.14.5는 사람들이고, B.14.6은 travplan이 가져올 순서다. RSL 밖의 취리히 연구(ETH의 다른 연구실·Disney Research·Flexion)와 다른 조직의 사족·휴머노이드 계보는 B.16에 있다.

| 층 | RSL 연구 | 핵심 | 다룬 곳 |
|---|---|---|---|
| 인식 | 로봇 중심 elevation mapping (CLAWAR 2014, RA-L 2018) | 칸별 높이 칼만 융합, 자세 흐름을 칸의 수평 불확실성으로 옮김 | B.14.1, A.2b |
| 인식 | elevation_mapping_cupy (IROS 2022), traversability_estimation | GPU 높이 지도, 가시성 정리와 상한 층, 기하 필터 비용 | A.2b, A.7.2, travplan L1 인식 |
| 인식 | WVN(Wild Visual Navigation, RSS 2023) | 고정 DINO 특징 위의 현장 자기지도 traversability | B.14.3, A.7, TP-0010 |
| 보행 | actuator net (Science Robotics 2019) | 실물 데이터로 학습한 구동기 모델과 혼합 시뮬레이터 | B.14.1, MPC 문서 M.1.3 |
| 보행 | 험지 blind 보행 (Science Robotics 2020) | 특권 교사, TCN(temporal convolutional network) 학생, 적응 지형 커리큘럼 | B.14.1, A.7 |
| 인식 + 보행 | Miki 2022 (Science Robotics) | 높이 샘플과 proprioception을 합치는 belief encoder | B.14.2, A.7.1 |
| 보행 + Planner | ANYmal Parkour (Science Robotics 2024) | 내비게이션 정책이 기술 하나와 국소 목표(위치·방향·시간)를 고른다 | B.14.2, A.7.1 |
| Controller | DTC(Deep Tracking Control, Science Robotics 2024) | 궤적 최적화가 낸 발 디딤을 RL 정책이 밟는다 | B.14.2 |
| Controller | 바퀴 ANYmal: Keep Rollin'(RA-L 2019)부터 Multi-AMP(ICRA 2023)까지 | 토크 제어 바퀴, ZMP(zero-moment point) 계획과 전신 제어기에서 전신 MPC를 거쳐 RL로 | B.14.4 |
| Planner | ArtPlanner (Field Robotics 2023) | 도달 가능성 자세 검증과 학습 이동 비용, 2021 DARPA SubT 결승 | B.14.3, B.12.2 |
| Planner | ViPlanner (ICRA 2024) | 깊이와 의미 분할에서 비용 지도 손실로 학습한 로컬 경로 | B.14.3, B.4b |
| Planner + Controller | 바퀴·다리 도시 내비 (Science Robotics 2024) | 전역 그래프, 학습 내비 정책, 학습 보행 정책의 3층 | B.14.4 |
| Planner + Controller | FDM(forward dynamics model, RSS 2025) | 명령 위의 속도 보정과 실패 확률을 내는 학습 전방 동역학, MPPI | B.14.3 |
| Planner | SRU(spatially-enhanced recurrent unit, IJRR 2026) | 원소별 곱으로 자기 운동 정합을 배우는 순환 기억 | B.14.3 |
| Planner | Path-conditioned RL (IROS 2026) | 전역 경로를 따를 선이 아니라 문맥으로 받는 RL 로컬 정책 | B.14.3, B.9 |
| Planner | WayTrace (arXiv 2026-11) | 웹 지도 길 안내를 VLM이 말 명령으로 바꾸고, 명령마다 영상 위 궤적을 그려 SRU 정책이 따른다 | B.14.3, B.6 |
| 시뮬레이션 | legged_gym (CoRL 2021), Isaac Lab | GPU 병렬 RL, 게임식 지형 커리큘럼 | B.14.1, S.1.1(Isaac Lab), S.5.1, Controller F.1·F.6, B.12.2 |
| 상용화 | RIVR(구 Swiss-Mile) | 바퀴·다리 배달로봇, 2026-03 Amazon 인수 | B.14.4 |

![ETH RSL 계보](assets/figs/rsl_lineage.webp)
*그림 — ETH RSL 계보: 이 절의 연구를 층별 띠 다섯 개에 연도순으로 놓았다. 가로축은 연도이고, 상자가 겹치지 않게 조금씩 옮겼다. 상자 안 괄호는 발표처이고(SubT 상자만 팀 이름), 상용화 띠는 법인 설립·개명·인수 시점이다. 화살표는 뒤 연구가 앞 연구를 직접 이어 쓴 관계이고, 상용화 띠의 화살표는 연구진과 기술이 회사로 이어진 관계다. 출처: travplan `scripts/make_doc_figures.py`의 `fig_rsl_lineage`*

<details markdown="1">
<summary>자세히: RSL 연표(2014–2026)</summary>

| 연도 | 연구·사건 |
|---|---|
| 2014 | 로봇 중심 elevation mapping(CLAWAR 2014, ETH Autonomous Systems Lab 소속, Hutter 공저) |
| 2016 | ANYbotics 설립(ETH 스핀오프, Fankhauser·Hutter 공동 창업) |
| 2018 | 불확실한 자세의 확률 지형 지도(RA-L 2018), 스케이트 보행(IROS 2018, 수동 바퀴와 스케이트), 첫 구동 바퀴(직접 구동, 최대 4 N·m) |
| 2019 | actuator net(Science Robotics, 01), Keep Rollin'(RA-L), 감속기를 넣은 32 N·m 바퀴, 바퀴 ANYmal의 DARPA SubT(Subterranean Challenge) 터널 서킷 출전 |
| 2020 | 험지 blind 보행(Science Robotics), Rolling in the Deep(RA-L), DARPA SubT 어반 서킷에서 ANYmal-B 두 대의 보행 실패 0 |
| 2021 | legged_gym(CoRL 2021), 전신 MPC(IROS 2021), Bjelonic 박사 논문, DARPA SubT 결승 우승(Prize Round 09-23, CERBERUS 팀, ANYmal C 네 대와 ArtPlanner), IEEE Spectrum의 Swiss-Mile 소개(12) |
| 2022 | Miki 인식 보행(Science Robotics, 01), elevation_mapping_cupy(IROS 2022), CERBERUS 팀 논문(Science Robotics, 05), 오프라인 라이브러리와 온라인 MPC(IJRR), Multi-AMP(arXiv, 03) |
| 2023 | ArtPlanner(Field Robotics), Swiss-Mile Robotics AG 설립(04), WVN(RSS 2023), Multi-AMP(ICRA 2023), ANYmal Parkour(arXiv, 06), DTC(arXiv, 09), ViPlanner(arXiv, 10), Hutter의 The AI Institute(지금 RAI Institute) 취리히 책임자 발표(12) |
| 2024 | DTC(Science Robotics, 01-17), ANYmal Parkour(Science Robotics, 03-13), 바퀴·다리 도시 내비(Science Robotics, 04-24), ViPlanner(ICRA 2024), Swiss-Mile 2,200만 달러 시드(08), Flexion Robotics AG 등기(12, Rudin·Hoeller 등 다섯이 공동 창업) |
| 2025 | RIVR로 개명(01), FDM(RSS 2025), 오스틴 Veho 시범(05), SRU(arXiv, 06; IJRR 온라인, 12), WVN 확장판(Autonomous Robots, 07), 취리히 Just Eat 시범(08) |
| 2026 | Path-conditioned RL(arXiv, 03; IROS 2026), RIVR TWO 공개(03), Amazon의 RIVR 인수 확인(03-19), SRU(IJRR 45(11)), WayTrace(arXiv, 11) |

</details>

#### B.14.1 토대 (2014–2021)

**RSL의 뒤 연구는 네 가지 토대 위에 있다.** 로봇 중심 높이 지도, 실물 데이터로 학습한 구동기 모델, 특권 교사에서 학생으로의 증류, GPU 병렬 학습 환경이다.
넷 모두 travplan의 한 층과 바로 닿는다. 높이 지도는 L1 인식의 코어로, 구동기 모델은 plant 지연과 GP(Gaussian process) 잔차로 이어진다.
증류는 Planner D의 DAgger(dataset aggregation)로, 병렬 학습 환경은 지형 레벨 커리큘럼으로 이어진다.

**로봇 중심 elevation mapping — 지도를 로봇에 붙이고, 자세가 흐른 만큼 칸의 수평 불확실성을 키운다**([RA-L 2018](https://doi.org/10.3929/ethz-b-000272110), Fankhauser·Bloesch·Hutter, IEEE RA-L 3(4) 2018; 원형 [CLAWAR 2014](https://doi.org/10.3929/ethz-a-010173654), Fankhauser·Bloesch·Gehring·Hutter·Siegwart; [코드 ANYbotics/elevation_mapping](https://github.com/ANYbotics/elevation_mapping)).
travplan L1의 코어인 elevation_mapping_cupy(A.2b, A.7.2)는 이 계보의 칸별 칼만 갱신을 이어받아 GPU로 새로 만든 후속이다.
이 논문의 로봇은 관절 기구학과 IMU(inertial measurement unit)만으로 자세를 추정하고, 지도는 거리 센서 측정으로 만든다.
이 추정에서 위치와 yaw는 관측되지 않아 시간이 갈수록 흐른다. 그래서 지도를 로봇 좌표에 붙이고, 흐름을 지도 쪽 불확실성으로 옮긴다.

칸마다 높이와 그 불확실성을 둔다. 갱신은 두 갈래다.
측정 갱신은 점 하나를 그 칸의 높이 측정으로 바꿔 1차원 칼만 필터로 합친다(식은 A.2b 토글).
지도가 로봇에 붙어 있어서 위치와 yaw의 불확실성은 측정 쪽에서 빠진다. 그 몫은 운동 갱신이 맡는다.
로봇이 움직일 때마다 그 사이의 위치·yaw 불확실성을 모든 칸의 공간 공분산에 더한다.
융합 단계는 지도가 필요할 때만 돈다. 칸마다 이웃 칸을 공분산 타원 안에서 가중해 평균 높이와 95% 신뢰 구간의 상한·하한을 낸다.
그래서 평평한 곳은 자세가 흘러도 구간이 좁게 남고, 턱 가장자리만 넓어진다. StarlETH 실물 실험에서 참 지형은 이 구간 안에 들었다.

**travplan에 주는 의미.** 가장 직접 닿는 것은 자세 드리프트가 아니라 반 칸 수평 분산이다.
이 논문은 측정을 받은 칸에도 격자 이산화 몫의 수평 분산 $(d/2)^2$를 두고, 융합에서 이웃 높이의 퍼짐을 거쳐 높이 구간으로 바꾼다.
인식 문서 A.13.13(TP-0054)이 L1 매퍼의 잡음 모델에 없다고 찾은 항이 바로 이것이다.
5 cm 칸 하나가 턱의 위아래를 섞는 모서리에서 생기는 오차이고, 시뮬 자세가 정확해도 남는다.
가시성 검사와 자세 드리프트에서 가져올 것은 아래 토글 끝에 있다.

![Probabilistic Terrain Mapping Fig. 1](https://raw.githubusercontent.com/ANYbotics/elevation_mapping/master/elevation_mapping_demos/doc/elevation_map.jpg)
*그림 — Probabilistic Terrain Mapping (Fig. 1): 전방 스테레오 카메라로 만든 로봇 중심 지도 위에서 렌더링한 ANYmal이 계단을 오른다. 색은 칸마다 하한과 상한 사이의 신뢰 구간이다(0–25 cm). 시야 안의 앞쪽은 좁고, 지나온 뒤쪽과 계단 모서리는 넓다. 출처: [Fankhauser 외, RA-L 2018](https://doi.org/10.3929/ethz-b-000272110), 이미지 파일은 [ANYbotics/elevation_mapping](https://github.com/ANYbotics/elevation_mapping)*

<details markdown="1">
<summary>자세히: 로봇 중심 elevation mapping의 방법과 수식</summary>

**풀려는 문제.** 기존 지형 지도는 외부 기준(GPS, 시각 특징, 스캔 정합)으로 자세를 정확히 안다고 가정했다. 이런 기준은 조명과 특징 수, 신호에 좌우된다.
이 논문은 자세를 고유감각 오도메트리(관절 기구학과 IMU)만으로 추정하고, 지도는 거리 센서 측정으로 만든다. 이때 위치와 yaw는 관측되지 않아 흐른다.
흐른 자세를 세계 좌표 지도에 그대로 쓰면 지도가 흐려지거나 어긋난다. 지도에서 자세 추정으로 되먹이는 보정은 일부러 두지 않았다.
지도 오류가 상태 추정과 제어로 번지지 않게 하려는 것이다.

**좌표계.** 지도 좌표 $M$은 로봇에 붙는다. $z$축은 중력 방향에 맞추고, yaw는 로봇의 yaw를 따라간다. 이렇게 두면 불확실성이 두 갱신으로 나뉜다.

**측정 갱신.** 측정점을 지도 좌표의 높이 $p$로 바꾸고, 그 분산을 1차 오차 전파로 구한다.
1차 오차 전파는 입력의 공분산 $\Sigma$를 야코비안 $J$로 옮겨 $J\Sigma J^\top$로 근사하는 방법이다. 변환을 그 점 근처에서 선형으로 본다는 가정이 들어 있다.

$$ \sigma_p^2 = J_S\, \Sigma_S\, J_S^\top + J_\Phi\, \Sigma_{\Phi,IS}\, J_\Phi^\top $$

$\Sigma_S$는 센서 잡음 모델이다. 구현에 RealSense, Kinect, Hokuyo, Velodyne 모델이 들어 있다. $\Sigma_{\Phi,IS}$는 센서 자세 회전의 공분산이다.
높이만 뽑는 투영 때문에 yaw는 이 식에 영향을 주지 않는다. 센서 위치의 불확실성도 지도 좌표의 정의상 빠진다.
그래서 측정 분산에는 센서 잡음과 roll·pitch 불확실성만 들어간다. 높이 융합은 A.2b 토글의 1차원 칼만 식과 같다. 한 칸에 높이가 다른 점이 여럿 떨어지면(벽) Mahalanobis 거리로 높은 쪽을 융합하고, 추정보다 많이 낮은 측정은 버린다.

**운동 갱신.** 측정에서 빠진 위치·yaw 불확실성이 여기서 들어간다. 2018년 판은 칸마다 $3\times3$ 공간 공분산 $\Sigma_{P_i}$를 둔다.
측정을 받은 칸은 격자 한 변 $d$로 수평 분산을 초기화한다. 칸 안 어디에 점이 떨어졌는지 모른다는 격자 이산화의 몫이다.

$$ \Sigma_{P_i} = \mathrm{diag}\big(\tfrac{d^2}{4},\ \tfrac{d^2}{4},\ \sigma_{h_i}^2\big), \qquad \Sigma_{P_i,k+1} = \Sigma_{P_i,k} + J_r\, \Sigma_r\, J_r^\top + J_\Phi\, \Sigma_\Phi\, J_\Phi^\top $$

둘째 식은 로봇이 $k$에서 $k+1$로 움직일 때 모든 칸에 더하는 항이다. $\Sigma_r$은 그 사이 상대 이동의 위치 공분산이고, $\Sigma_\Phi$는 상대 yaw의 분산이다.
부록이 상태 추정기의 절대 공분산에서 이 상대 공분산을 유도한다. 회전 야코비안에는 로봇에서 그 칸까지의 위치 벡터가 들어간다.
그래서 같은 yaw 불확실성이 먼 칸일수록 큰 수평 불확실성이 된다. 평균 높이는 바꾸지 않는다.
2014년 판은 공분산 대신 칸마다 분산 셋($\sigma_x^2$, $\sigma_y^2$, $\sigma_h^2$)만 두었다.

**융합.** 지도가 필요할 때 필요한 부분만 돈다. 2014년 판은 이웃 칸 $n$이 사실 이 칸에 있을 확률로 가중해 평균과 분산을 낸다.

$$ \hat h = \frac{\sum_n w_n \hat h_n}{\sum_n w_n}, \qquad \hat\sigma_h^2 = \frac{\sum_n w_n\,(\hat\sigma_{h,n}^2 + \hat h_n^2)}{\sum_n w_n} - \hat h^2 $$

가중치 $w_n$은 수평 표준편차를 쓴 정규 누적분포를 칸 한 변 구간에서 잰 값이다($x$와 $y$ 방향의 곱).
둘째 식은 혼합 분포의 분산이다. 전체 분산의 법칙에 따라 이웃 분산의 가중 평균에 이웃 평균의 퍼짐이 더해진다.
그래서 $\hat h_n^2$ 항이 핵심이다. 이웃 칸의 높이가 서로 다르면(턱 가장자리) 그 퍼짐만큼 분산이 커진다.
평지에서는 이웃 높이가 같아서 수평 불확실성이 커져도 분산이 거의 늘지 않는다.
2018년 판은 이 근사를 바꿨다. 칸마다 $2\sigma$ 신뢰 타원 안의 이웃으로 가중 경험 누적분포 $D(z)$를 만들고, 그 95% 구간의 양 끝을 하한 $h_{\min}$과 상한 $h_{\max}$로 읽는다.
봉우리가 여럿인 분포도 담는다.

**움직이는 물체(2018).** 두 장치를 더했다. 첫째, 현재 추정보다 낮은 새 측정이 Mahalanobis 문턱을 넘으면 그 칸 분산에 상수 $\bar\sigma^2$를 더한다.
치운 물체 자리가 빨리 새 높이로 간다. 대신 지형 모서리의 불확실성이 커진다.
둘째, 측정점(높이 $p + 3\sigma_p$)에서 센서까지 광선을 그어 칸마다 가질 수 있는 최대 높이 $h^{\mathrm{vis}}$를 만든다.
$\hat h - 3\sigma_h > h^{\mathrm{vis}}$인 칸은 광선이 뚫고 지나간 것이므로 지운다. 계산이 무거워 더 낮은 주기(논문의 예는 1 Hz)로 따로 돈다.

**결과.**
- 2014년 판(StarlETH): 아래를 보는 PrimeSense Carmine 1.09, 높이 7–150 mm 장애물, 약 0.05 m/s 수동 보행이다. 지도는 2.5 × 2.5 m에 1 cm 칸이고, 20 Hz로 갱신했다.
  지도 전체 융합은 약 0.3 s(Intel Core i3 2.6 GHz)라서 필요한 부분만 융합한다. 앞쪽은 모서리가 또렷하고, 뒤쪽은 불확실성과 함께 뭉개진다.
- 2018년 판 시뮬레이션: 지도를 흔들어 표본으로 만든 참 신뢰 구간과 추정 구간이 맞았다(Fig. 5). 넓은 평지는 구간이 좁고, 물체 모서리는 넓다.
- 2018년 판 실물: StarlETH에 Carmine 1.08을 달고 20 Hz, 1 cm 칸으로 돌렸다. 참 자세는 모션 캡처로, 참 지형은 측량용 레이저 스캐너(Leica Nova MS50)로 쟀다.
  다시 보지 못한 곳은 자세가 흐르며 추정이 참 지형에서 멀어졌다. 그래도 참 지형은 신뢰 구간 안에 남았다(Fig. 7).
- 비교(Fig. 8): 2014년 판은 구간을 곳에 따라 넘치게 또는 모자라게 잡았고, 모서리에 튀어나온 인공물을 남겼다.
  수평 불확실성을 무시하고 높이 분산만 키운 방법(Kleiner·Dornhege 2007)은 평지에서 넘치고 구조물에서 모자랐다.

**판과 코드.** 2014년 판은 ETH Autonomous Systems Lab(Siegwart) 소속으로 나왔고, 2018년 판은 RSL에서 나왔다.
CPU 구현이 ROS 패키지로 공개됐고(BSD-3, ★1.9k), 지금 README는 더 이상 관리하지 않는다고 적는다.

**한계.** 저자가 밝힌 것: 다리 로봇이 제자리걸음을 오래 하면 발밑 지도의 불확실성이 계속 커져 지형 인지 제어가 어려워진다.
저자들은 아래를 보는 깊이 센서, 더 정확한 위치 추정, 발 디딤을 지도와 맞춰 위치 추정에 되먹이는 일을 진행 중이라고 적었다.
우리가 보기에: 칸별 공간 공분산과 이웃 융합은 GPU 후속(elevation_mapping_cupy)으로 오면서 빠졌다.
그 판은 유효한 칸마다 일정 분산을 더하고(`update_variance`), 높이 드리프트만 평균 오차로 보정한다.
travplan L1(TP-0053)은 시뮬 자세가 정확해 그 보정마저 끈다(`emap_mapper.py`의 `enable_drift_compensation=False`).
칸마다 높이가 하나라 오버행을 그리지 못하는 2.5D의 한계는 그대로다.

**travplan에 주는 것.** 본문의 반 칸 수평 분산에 셋을 더한다.
첫째, 그 항을 σ 후보로 쓰는 법이다. A.13.13의 같은 측정에서 매퍼의 높이 분산은 틀린 비용 칸을 잘 가려내지 못했고, cost 민감도로 만든 σ가 나았다.
ROC(receiver operating characteristic) 곡선 아래 넓이(AUROC)로 0.67 대 0.886이다. 2014년 판의 융합식은 공분산을 따로 들고 다니지 않아도 쓸 수 있다.
수평 표준편차를 반 칸($d/2$)으로만 두고 이웃을 가중해도 턱 가장자리 칸의 높이 분산이 저절로 커진다. A.13.13이 매퍼에 없다고 찾은 모서리 항이 이것이다.
그래서 TP-0054의 민감도 σ와 비교할 또 하나의 해석적 σ(이웃 높이의 퍼짐) 후보로 쓸 수 있다. 시뮬 자세가 정확한 지금도 이 항은 0이 아니다.
둘째, 2018년 판의 가시성 검사는 GPU 후속의 가시성 정리와 상한 층으로 이어졌다.
travplan L1은 이것을 켜 두고(`enable_visibility_cleanup=True`), 그림자 상한을 켜면(`--shadow-ceiling`) 매퍼 상한이 그 상한이 된다.
깊이 prior와 함께 켜면 L1 성공 수가 guidance 39/40, Planner D 38/40이다(TP-0098 뒤, 인식 문서 A.13.13).
L0의 그림자 상한(TP-0044)은 같은 제약을 시뮬레이터 쪽에서 계산한 것이다.
셋째, 자세가 흐르는 조건에서는 다시 보지 못한 칸의 수평 불확실성을 이동 거리와 yaw 드리프트에 맞춰 키운다.
실물이 그렇고, S.6.1이 제안한 자기 위치 잡음·드리프트 무작위화(TP-0032)를 L0에 넣어도 그렇다.
높이 σ를 거리에 비례해 고르게 키우면 안 된다. 그러면 논문이 Fig. 8에서 보인 Kleiner 방식의 과대·과소 추정이 그대로 생긴다.

</details>

**Actuator net과 혼합 시뮬레이터 — 시뮬레이션에서만 학습한 정책이 실물 ANYmal에서 기존 모델 기반 제어기를 넘었다**([arXiv:1901.08652](https://arxiv.org/abs/1901.08652), Hwangbo·Lee·Dosovitskiy·Bellicoso·Tsounis·Koltun·Hutter, Science Robotics 4(26) 2019).
Lee 2020과 Rudin 2021은 이 논문의 학습 액추에이터 모델 방식을 이어 쓴다. Lee는 로봇마다 다시 학습했고, Rudin은 LSTM(long short-term memory)으로 바꿨다.
시뮬레이션에서 배우려면 관절 구동기가 걸림돌이었다. ANYmal의 관절 12개는 SEA(series elastic actuator, 직렬 탄성 구동기)다.
그 해석 모델은 파라미터가 100개 가까이 되면서도 지연을 다 담지 못했다.

방법은 네 단계다(그림은 MPC 문서 M.1.3의 Fig. 1). 첫째, CAD로 강체 모델을 만들고 관성 오차에 대비해 무작위 모델 30개를 둔다.
둘째, 관절마다 위치 오차와 속도의 짧은 이력에서 토크를 내는 작은 신경망(actuator net)을 실물 데이터로 학습한다.
셋째, 강체 시뮬레이션에 actuator net을 끼운 혼합 시뮬레이터에서 정책을 TRPO(trust region policy optimization)로 학습한다.
넷째, 정책을 실물에 그대로 올린다. 정책은 몸체 속도 명령(전진, 횡, yaw rate)을 받아 관절 목표 위치를 낸다.
무작위 명령 추종 오차는 선속도 0.143 m/s, yaw rate 0.174 rad/s였다. 같은 로봇의 기존 최고 제어기(flying trot)는 0.231 m/s, 0.278 rad/s였다.

**travplan에 주는 의미.** travplan이 가져올 것은 정책보다 시뮬레이터 쪽 교훈이고, 가장 큰 것은 지연이다.
==이상 모델과 해석 모델로 학습한 정책은 실물에서 한 걸음도 걷지 못했고, 저자들은 지연을 제대로 담지 못한 탓으로 본다.==
travplan도 스워브에서 같은 방향의 결과를 쟀다. 권장 L1과 스워브 plant의 레벨 3 360회에서, 지연을 모르는 MPPI(model predictive path integral, 배경 0.2) rollout은 치명 실패 55회를 냈다.
rollout에 지연을 넣자 4회가 됐다(TP-0150). 데이터 수집법과 인터페이스에서 가져올 것은 아래 토글 끝에 있다.

![Learning agile and dynamic motor skills Fig. 4](https://arxiv.org/html/1901.08652v1/img/Fig4.png)
*그림 — Learning agile and dynamic motor skills (Fig. 4): 실물 ANYmal이 학습한 복구 정책으로 몸을 바로 세우는 여섯 장면이다. 무작위 자세에서 시작해 오른쪽 앞발로 땅을 짚고 다리 질량을 옮긴다. 첫 충격 뒤에는 운동량으로 구르며 무릎을 접고, 몸통이 바로 놓인 자세로 끝난다. 전체가 3초 안에 끝난다. 출처: [arXiv:1901.08652](https://arxiv.org/abs/1901.08652)*

![Learning agile and dynamic motor skills Fig. 2](https://arxiv.org/html/1901.08652v1/img/Fig2.png)
*그림 — Learning agile and dynamic motor skills (Fig. 2): (A) 1.0 m/s 명령에서 학습 정책이 스스로 찾은 걸음새(다리별 접지 구간), (B) 실물과 시뮬레이션의 속도 추종, (C–E) 기존 최고 모델 기반 제어기(Bellicoso 외)의 flying trot·dynamic walk와 비교한 속도 오차, 기계 출력, 평균 토크다. 학습 정책은 모든 속도에서 오차와 토크가 가장 작다. 출처: [arXiv:1901.08652](https://arxiv.org/abs/1901.08652)*

<details markdown="1">
<summary>자세히: Actuator net 논문의 방법과 수식</summary>

수치는 arXiv v1(2019-01-24)에서 읽었다. Science Robotics 출판본과는 대조하지 못했다.

**풀려는 문제.** 다리 로봇 제어는 대개 모듈식이다. 단순화한 동역학으로 발 디딤을 정하고, 발 궤적을 만들고, PID로 따라간다.
모듈마다 근사가 맞는 좁은 영역에 묶이므로 가속이 느리고 몸 자세가 고정된다.
당시 보행 제어기는 모듈마다 손으로 조정했고, 새 로봇이나 새 동작마다 몇 달이 걸렸다. 궤적 최적화는 접촉 시점을 미리 정하거나 접촉을 매끄럽게 근사해야 하고, 실행 중 계산이 무겁다.
RL은 이 설계를 자동으로 하지만 실물에서는 몇 주에서 몇 달의 상호작용이 필요하다. 실물에서 RL을 돌리기에는 느리고 위험했다.
시뮬레이션에서 배우면 현실 격차가 문제다.
직접 구동 모터를 쓰는 Minitaur는 해석 액추에이터 모델로 격차를 메웠다. ANYmal의 SEA는 그렇게 되지 않는다.

**SEA가 어려운 이유.** 관절 하나 안에 제어 루프가 겹겹이 있다. 위치 명령이 PD로 목표 토크가 되고, PID가 목표 전류를 만들고, FOC(field-oriented control)가 전압을 낸다.
그 토크가 감속기를 지나 스프링을 비틀어야 관절 토크가 된다. 내부 상태 대부분은 잴 수 없다.
이 구조의 해석 모델(Gehring 외)은 파라미터가 100개 가까이 되고, ANYmal용으로 만드는 데 적어도 3주가 걸린다.

**① 강체 모델.** 관성은 CAD에서 가져오고, 배선과 전장 때문에 최대 약 20% 오차를 예상했다.
그래서 무게중심과 관절 위치를 ±2 cm, 링크 질량을 ±15% 흔든 모델 30개로 학습한다.
접촉은 쿨롱 마찰 원뿔을 지키는 hard contact 솔버가 푼다. 뒤에 RaiSim이 되는 per-contact iteration 방식(Hwangbo 외 2018)이고, 4족 로봇 하나에 초당 약 90만 스텝이다.

**② Actuator net.** 입력은 관절 위치 오차(목표 빼기 현재)와 관절 속도의 현재·0.01 s 전·0.02 s 전 값이다. 출력은 관절 토크다.
은닉층 3개(층마다 32유닛)의 MLP이고 활성 함수는 softsign이다. 관절끼리 독립이라 가정하고 관절 12개 각각에 적용하며, 12개를 다 도는 데 12.2 µs다(tanh면 31.6 µs).
데이터는 발끝을 사인 궤적(진폭 5–10 cm, 주파수 1–25 Hz)으로 움직이고 사람이 로봇을 밀어 모았다.
같은 구동기 12개에서 한꺼번에 모아 4분이 안 걸렸고, 400 Hz로 100만 샘플을 넘겼다.
검증 오차는 평균 0.740 N·m로 토크 측정 분해능(0.2 N·m)에 가깝다. 지연 0과 무한 대역폭을 가정한 이상 모델은 3.55 N·m였다.
학습 정책으로 걸은 시험 데이터에서는 0.966 대 5.74 N·m였다. 이력 길이는 모든 통신 지연과 기계 응답 시간의 합보다 충분히 길게 잡고, 검증 오차로 맞춘다.

**③ 정책.** 관측은 아홉 성분이다. 중력 방향·몸체 높이·선속도·각속도·관절 위치·관절 속도·관절 상태 이력·직전 행동·명령이다.
몸체 높이는 다리 기구학으로 추정하고, 복구 과제에서는 뺀다. 이력(0.01 s·0.02 s 전)이 없으면 보행을 배우지 못했다. 저자들은 이력이 접촉 감지 역할을 한다고 본다.
관측에서 속도를 빼면 학습 자체가 실패했다. 정책은 은닉 256·128의 tanh MLP이고, 추론은 CPU 한 스레드에서 25 µs다.
저자들은 ReLU처럼 값이 막히지 않는 활성 함수가 처음 보는 상태에서 큰 행동을 내 실물 성능을 떨어뜨린다고 설명한다. 비교 수치는 없다.
출력은 관절 목표 위치이고, 낮은 이득 PD가 토크로 바꾼다.

$$ \tau = k_p\,(\phi^{*} - \phi) - k_d\,\dot\phi, \qquad k_p = 50\ \mathrm{N\,m/rad}, \quad k_d = 0.1\ \mathrm{N\,m\,s/rad} $$

토크를 바로 내는 정책보다 학습이 쉽다. 처음부터 서 있는 제어기로 시작하기 때문이다.

**④ 학습 요령 둘.** 첫째, 비용 커리큘럼이다. 관절 토크와 속도 벌점을 처음부터 크게 주면 가만히 서 있기가 좋은 국소 최적이 된다.
그래서 목표 항(속도 추종, 복구에서는 자세)을 뺀 모든 벌점에 계수 $k_c$를 곱하고, 반복 $j$마다 1로 올린다.
진행률은 여기서 $k_{\text{adv}}$로 적는다. 원문은 $k_d$로 적어 위 PD 이득과 기호가 겹친다.

$$ k_{c,j+1} = (k_{c,j})^{k_{\text{adv}}}, \qquad k_{c,0} = 0.3, \quad k_{\text{adv}} = 0.997 $$

둘째, 추종 오차를 유계 커널로 바꾼다. 유클리드 노름을 쓰면 학습 초반 오차가 커서 일찍 넘어져 끝내는 쪽이 이득이 된다.

$$ K(x) = -\frac{1}{e^{x} + 2 + e^{-x}} \in [-0.25,\ 0) $$

할인율은 보행 0.9988, 복구 0.993이다. 반감기 $n_{1/2} = \ln 0.5 / \ln\gamma$를 시간으로 바꾸면 각각 5.77 s와 4.93 s다.
에피소드는 6 s이고, 관절 한계를 넘거나 몸통이 땅에 닿으면 끝난다. 관절 속도 관측에는 $U(-0.5, 0.5)$ rad/s의 강한 잡음을 넣었다.
실물은 위치를 수치 미분해 속도를 얻기 때문이다. 혼합 시뮬레이터는 초당 약 50만 스텝이 돌았다.
보행 학습은 시뮬레이션 시간 9일치(PC 한 대에서 실제 4시간), 복구는 79일치(11시간)였다. TRPO는 기본 하이퍼파라미터를 그대로 썼다.

**결과(실물).**
- 명령 추종: 무작위 명령 30 s(전이 15번)에서 오차가 선속도 0.143 m/s, yaw rate 0.174 rad/s였다. 기존 최고 제어기(Bellicoso 외, flying trot)는 0.231 m/s, 0.278 rad/s였다.
  두 평균으로 계산하면 약 62%와 60% 크다. 논문 본문은 선속도 쪽을 95%로 적어 수치가 어긋난다.
- 효율: 평균 토크 8.23 대 11.7 N·m, 기계 출력 78.1 대 97.3 W였다. 속도별로 토크가 23–36% 적었고, 무릎을 10–15° 더 편 자세로 걸었다.
  기계 출력은 dynamic lateral walk와 비슷했고, flying trot보다만 1.2–2.5배 효율적이었다.
- 걸음새: 걸음새를 정해 주지 않았는데 trot이 나왔고, 1.0 m/s에서는 체공이 있는 flying trot이 됐다. 평균 속도 오차는 실물 2.2%로 시뮬레이션보다 1.1% 높았다.
- 고속: 1.6 m/s 명령에 시뮬레이션 1.58 m/s, 실물 1.5 m/s였다. 실물 값은 이전 기록 1.2 m/s보다 25% 빠르고, 그 1.2 m/s도 그 전 기록보다 50% 빨랐다.
- 복구: 충돌체 41개짜리 모델로 학습했다. 실물을 무작위 자세 9가지(거의 뒤집힌 자세, 자기 다리 위에 얹힌 자세 포함)에 두고 모두 일으켰다.
  첫 시도에 성공했고, 관절 속도 제약을 풀어 성공률을 100%로 올렸다.
- 내구: 같은 정책이 3개월 넘게 수정 없이 돌았다. 그사이 로봇 무게가 약 2.0 kg 바뀌었고, 스프링이 3배 단단한 새 구동기로 바뀌었다.
- 절제: 같은 학습을 지연 0의 이상 액추에이터나 1주 넘게 맞춘 해석 모델로 하면, 정책은 실물에서 한 걸음도 걷지 못하고 사지가 격하게 떨렸다.

![Learning agile and dynamic motor skills Fig. 3](https://arxiv.org/html/1901.08652v1/img/Fig3.png)
*그림 — Learning agile and dynamic motor skills (Fig. 3): 고속 정책의 실물 기록이다. (A) 1.6 m/s 명령에서의 전진 속도, (B) 관절 속도, (C) 관절 토크(엉덩이 벌림 HAA, 엉덩이 굽힘 HFE, 무릎 굽힘 KFE), (D) 걸음새. 관절 속도 한계(12 rad/s)와 토크 한계(40 N·m)까지 쓴다. 출처: [arXiv:1901.08652](https://arxiv.org/abs/1901.08652)*

**한계.** 저자가 밝힌 것: 한 번 학습한 망 하나는 한 가지 행동만 한다. 여러 과제를 하려면 계층 구조가 필요하다고 봤다.
과제마다 비용 함수와 초기 상태 분포를 사람이 짠다(보행 약 2일, 복구 약 1주). 새 로봇에는 CAD 강체 모델과 구동기 데이터가 다시 필요하다.
유압처럼 구동기끼리 결합된 경우에는 관절별 독립 가정이 깨질 수 있다.
우리가 보기에: 실험은 평지 실험실이다. 평지에서만 학습해(지형 커리큘럼 없음, 관절 이력 0.02 s) 험지는 Lee 2020의 몫이 됐다.
Lee 2020도 지형을 보지 않고, 긴 고유감각 이력과 특권 교사, 지형 커리큘럼으로 험지를 걸었다.
명령 범위도 기존 제어기의 능력에 맞춰 좁게 잡았다. Table S1의 범위는 전진 ±1.0 m/s, 횡 ±0.4 m/s, 회전 ±1.2 rad/s다.

**travplan에 주는 것.** 지연의 크기는 plant 실험에서도 보인다. plant에 1차 지연(τ = 0.2 s)을 넣자 1초 드리프트 평균이 7.6 mm에서 56 mm로 뛰었다(`docs/design-gp-dynamics.md`).
지연 말고도 넷이 있다. 첫째, 데이터 수집법이다. 이 논문은 1–25 Hz 사인 궤적으로 넓은 주파수를 덮었다. 덮지 않으면 학습한 모델이 학습 중에도 부자연스러운 진동을 만들었다.
travplan은 GP 잔차(TP-0068)에서 같은 문제의 진폭 쪽을 겪고, 가진 주행으로 twist 범위를 넓혔다(MPC 문서 M.3.12).
그 가진은 2초 구간과 매끄러운 잡음이라 주파수가 낮다. 실물 기록에는 제어 주기(0.1 s)에 가까운 빠른 명령 변화도 섞는다.
둘째, 인터페이스가 같다. 이 정책이 받는 몸체 속도 명령이 travplan Controller가 내는 body twist다.
스워브는 그 아래를 모듈 역기구학이 풀므로(Controller 문서 F.3), 배울 것은 관절 정책이 아니라 명령 twist에서 실현 twist까지의 사상이다(TP-0124).
셋째, 비용 커리큘럼이다. TP-0066처럼 치명 벌점이 큰 보상으로 RL을 돌리다 진행이 멈추면, 목표 항을 뺀 벌점 계수를 0.3에서 1로 올리는 이 일정이 첫 처방이다.
넷째, 이력 길이 규칙이다. 1차 지연 plant라면 직전 실현 twist가 지연 상태는 담는다(GP 입력의 `prev`).
다만 travplan plant는 모듈 조향각도 상태로 가진다(조향 속도 한계 5 rad/s). 그래서 직전 twist 하나로는 조향각까지 담지 못한다.
TP-0068은 GP 입력에 모듈각을 넣겠다고 적었지만, 지금 입력 목록에는 없다. 모듈각을 넣거나 명령 이력을 늘린다.
실물 구동기는 지연이 여러 단이므로 이력을 그 합보다 길게 잡는다.

</details>

**험지 blind 보행 — 특권 교사와 TCN 학생으로, 단단한 시뮬레이션 지형에서만 배우고 진흙·눈·수풀을 걸었다**([arXiv:2010.11251](https://arxiv.org/abs/2010.11251), Lee·Hwangbo·Wellhausen·Koltun·Hutter, Science Robotics 5(47) 2020, [프로젝트](https://leggedrobotics.github.io/rl-blindloco/), [학습된 정책·환경](https://github.com/leggedrobotics/learning_quadrupedal_locomotion_over_challenging_terrain_supplementary)).
Hwangbo 2019의 학습 액추에이터 망 방식(같은 입력 구성)을 로봇마다 다시 학습해 쓰면서 세 가지를 더했다.
특권 정보를 보는 교사, 관절·IMU 이력만 보는 TCN(temporal convolutional network) 학생, 통과율 0.5–0.9인 지형을 입자 필터로 따라가는 커리큘럼이다.
travplan Planner D의 DAgger는 학생이 굴린 상태에 교사 라벨을 붙이는 부분만 같다. 교사와 학생이 같은 GT 지도를 보므로 특권 교사에서 관측이 제한된 학생으로 줄이는 비대칭은 없다.
그 비대칭은 TP-0066 RL 후학습(정책은 belief, 보상은 GT)에 있고, DAgger에 넣는 일은 TP-0055다. 방법·수식·절제는 인식 문서 A.7 토글에 있다.

![Learning quadrupedal locomotion over challenging terrain Fig. 2](https://arxiv.org/html/2010.11251v1/figure2.png)
*그림 — Learning quadrupedal locomotion over challenging terrain (Fig. 2): 학습한 고유감각 제어기를 그대로 올린 현장 장면이다. (A) 눈 덮인 경사, (B) 돌무더기, (C) 개울, (D–F) 숲의 젖은 이끼·진흙·수풀, (G) DARPA SubT 어반 서킷의 계단 하강(단 높이 18 cm, 경사 약 45°). 출처: [arXiv:2010.11251](https://arxiv.org/abs/2010.11251)*

<details markdown="1">
<summary>자세히: 험지 blind 보행에서 A.7에 없는 실험 세부와 공개 자료</summary>

A.7 토글(방법·수식·절제·내부 표현)에 없는 것만 적는다.

- **두 세대.** ANYmal-B(Fig. 2 D–G)와 ANYmal-C(Fig. 2 A–C와 Fig. 3)는 기구학·관성·구동기가 다르다.
  시뮬레이션의 구동기는 Hwangbo 2019 방식으로 로봇마다 학습한 액추에이터 망이고, 시뮬레이터는 RaiSim이다.
- **숲 비교.** 기존 모델 기반 기준선은 평평하고 트인 곳만 지났고, 흩어진 가지·수풀·진흙에서 자주 실패했다. 이 제어기는 한 번도 실패하지 않았다.
  A.7의 속도·COT(cost of transport) 표(Table 1)는 기준선이 걸은 구간만 쟀다. 기준선이 실패하면 사람이 안정된 자세로 다시 세웠고, 그 실패는 수치에 들어가지 않는다.
- **DARPA SubT 어반 서킷.** ANYmal-B 두 대로 60분 임무 네 번을 도는 동안 보행 제어기가 한 번도 넘어지지 않았다. 논문이 말한 것은 이 실패율 0이고, 임무 성적은 아니다.
  한 로봇이 내려간 계단은 단 높이 18 cm, 경사 약 45°다(Fig. 2G).
- **턱 실험 절차.** 10 s 동안 턱으로 직진시키고, 앞다리와 뒷다리가 모두 넘으면 성공으로 센다. 높이마다 10회다. 기준선은 0.2 m/s와 0.6 m/s(기준선의 최대 속도)로 명령했다.
- **반사의 범위.** 발이 걸리면 앞발 높이가 평지 최대 12.9·13.6 cm(LF·RF)에서 22.5·18.5 cm까지 오른다.
  앞발이 턱 위에 있을 때 뒷발도 13.5·9.06 cm(LH·RH)에서 16.6·15.9 cm로 높아진다. 스윙 중 정강이 가운데가 걸려도 반응한다(Fig. 3C).
  발 접촉 이벤트로 반사를 거는 상태 기계는 이 경우를 놓친다.
- **공개 자료.** 보충 저장소에 ANYmal-C용 학습된 정책 두 벌(c010, c100)과 RaiSim 환경이 있다. MIT 라이선스이고(로봇 모델 파일은 ANYbotics 라이선스), 2020-10 뒤로 갱신이 없다.
- **사람.** 1저자 Joonho Lee는 B.14.4의 바퀴·다리 도시 내비(2024) 1저자이고, 공저자 Lorenz Wellhausen은 RIVR 공동 창업자다.
  Hwangbo는 이 논문에 KAIST 소속을 함께 적었다.

**travplan에 주는 것.** A.7 토글이 제안한 통과율 커리큘럼은 아직 들어오지 않았다. Planner D의 DAgger와 RL 후학습은 지금도 지도마다 레벨을 균등하게 뽑는다(`--levels`, TP-0075·TP-0066).
이 논문의 절제에서 균등 표집으로 학습한 교사는 더 낮은 보상에서 멈췄다(Fig. 5H–J). 못 넘는 지형을 자주 뽑아 일찍 실패하고, 그만큼 학습 신호를 덜 받기 때문이다.

</details>

**Learning to Walk in Minutes — GPU 한 장에서 로봇 수천 대를 함께 굴려 험지 보행을 20분에 배운다**([arXiv:2109.11978](https://arxiv.org/abs/2109.11978), Rudin·Hoeller·Reist·Hutter, CoRL 2021(PMLR 164, 2022-01 발행), [프로젝트](https://leggedrobotics.github.io/legged_gym/), [코드 legged_gym](https://github.com/leggedrobotics/legged_gym)).
시뮬레이션부터 PPO(proximal policy optimization) 갱신까지 전부 GPU에서 돈다. 시뮬레이터는 Isaac Lab의 전신인 NVIDIA Isaac Gym이다.
평지 보행은 4분, 경사·계단·장애물 보행은 20분 안에 학습했다(RTX A6000 한 장). 같은 계열의 이전 학습 시간은 12–120시간이었다.
많은 후속 공개 구현이 이 환경 코드(legged_gym)와 PPO 구현(rsl_rl) 위에서 시작했다.

병렬화는 RL 설정 세 곳을 바꿨다. 배치 구성(로봇 수와 로봇당 스텝 수), 시간 초과 처리, 지형 커리큘럼이다. 앞의 둘은 아래 토글에 있다.
게임식 커리큘럼은 지형 다섯 종(평지·경사·거친 면·계단·장애물)을 8 m 칸으로 깔고 줄마다 어렵게 만든다.
칸 밖으로 걸어 나간 로봇은 다음 리셋에 한 단계 올라간다. 명령 속도가 요구한 거리의 절반도 못 간 로봇은 내려간다.
맨 위를 푼 로봇은 무작위 단계로 돌려보내 망각을 막는다. 로봇 수천 대의 분포가 곧 정책 실력의 분포다.
실물 ANYmal C는 LiDAR로 만든 elevation map에서 지형 높이를 읽었고, 속도 명령을 0.6 m/s로 낮춰 계단과 장애물을 넘었다.

**travplan에 주는 의미.** travplan의 지형 레벨(TP-0039)이 이 커리큘럼의 축소판이다. 시나리오 넷에 레벨이 0–3이다.
그런데 Planner D의 DAgger와 RL 후학습은 지도마다 레벨을 균등하게 뽑는다(`--levels`).
어려운 레벨에 학습을 모으는 일은 손으로 했다(TP-0138의 `--scenarios curb_ramp --levels 3`). 게임식 규칙은 그 손 작업을 몇 줄로 대신한다.
지도 슬롯마다 레벨을 두고, 목표에 닿으면 올리고, 경로의 절반도 못 가면 내린다. 레벨 3을 푼 슬롯은 무작위 레벨로 돌린다.
기대할 것은 표집 효율과 망각 방지까지다. 그 이유와 실물 지도 격차는 아래 토글 끝에 있다.

![Learning to Walk in Minutes Fig. 1](https://arxiv.org/html/2109.11978v3/figures/first_image_5.png)
*그림 — Learning to Walk in Minutes (Fig. 1): 시뮬레이션 한 장면에서 ANYmal 수천 대가 계단 피라미드와 장애물 칸 위를 함께 걷는다. 모든 지형 칸을 메시 하나에 나란히 깔았다. 출처: [arXiv:2109.11978](https://arxiv.org/abs/2109.11978)*

![Learning to Walk in Minutes Fig. 7b](https://arxiv.org/html/2109.11978v3/figures/deployment_obstacles.png)
*그림 — Learning to Walk in Minutes (Fig. 7b): 20분 안에 학습한 정책을 실물 ANYmal C에 그대로 올려 나무 블록 더미를 넘는다. 지형 높이는 LiDAR로 만든 elevation map에서 읽는다. 출처: [arXiv:2109.11978](https://arxiv.org/abs/2109.11978)*

<details markdown="1">
<summary>자세히: Learning to Walk in Minutes의 방법과 수식</summary>

**풀려는 문제.** 4족 보행 RL은 시뮬레이션에서도 학습에 몇 시간에서 며칠이 걸렸다(Lee 2020 12시간, Miki 2022 120시간).
RL은 보상과 하이퍼파라미터를 여러 번 돌려 맞춰야 하므로 학습 시간이 곧 개발 속도다.
기존 시뮬레이터(MuJoCo, Bullet, RaiSim)는 CPU에서 돌아 병렬 수가 코어 수에 묶였다. CPU에서 모은 데이터는 갱신 때마다 GPU로 옮겨야 하고, PCIe 전송은 GPU 계산보다 최대 50배 느릴 수 있다.
이 논문은 수집과 갱신을 모두 GPU에 두고, 그 규모에서 on-policy RL의 설정을 어떻게 바꿔야 하는지 잰다.
학습이 분 단위가 되자 설정을 여러 번 바꿔 돌릴 수 있었고, 저자들은 그렇게 꼭 필요한 요소만 남겼다.
이 코드 위에서 시작한 후속 공개 구현으로는 walk-these-ways와 Robot Parkour Learning(B.12.2), Extreme Parkour(Controller 문서 F.6.2), DreamWaQ 비공식 구현들(Controller 문서 F.6.1)이 있다.

**한 장면, 한 메시.** 로봇 수천 대가 한 시뮬레이션에 있으므로 리셋마다 지형을 바꿀 수 없다.
그래서 모든 지형 종류와 레벨을 메시 하나에 나란히 깔고, 레벨을 바꿀 때는 로봇을 메시 위에서 옮긴다.
높이장(heightfield)은 수직면을 표현하지 못한다. 그래서 낮은 해상도 높이장을 삼각형 메시로 바꾸고 가파른 면을 수직으로 고쳤다.
충돌체는 발, 정강이, 무릎, 몸통만 남겼다. 로봇끼리의 접촉은 무시해도 검출은 되므로 로봇이 흩어질수록 빨라진다. 학습 처음과 끝의 시뮬레이션 시간이 두 배 차이 났다.

**배치와 지평.** 배치 크기는 로봇 수와 로봇당 스텝 수의 곱이다.

$$ B = n_{\text{robots}} \cdot n_{\text{steps}} $$

로봇을 늘리고 $B$를 유지하면 로봇당 스텝이 줄어든다. GAE(generalized advantage estimation)는 여러 스텝의 보상이 있어야 이득을 잘 추정한다(인식 A.8의 '배경: 이득 추정' 토글).
그래서 25스텝(0.5 s) 아래에서는 학습이 최적해로 수렴하지 못했다. 반대로 로봇이 너무 적으면 표본이 서로 닮아 독립 가정에서 멀어진다(Fig. 4).
배치를 고정하고 로봇 수를 늘리면 학습 시간은 4,000대 근처까지 거의 선형으로 준다.
이 실험(Fig. 4)은 커리큘럼을 끄고 계단·장애물 높이를 낮춘 단순화 과제에서 했다.
로봇 2,048–4,096대에 배치 약 10만–20만이 성능과 학습 시간의 균형점이라는 결론도 그 과제의 것이다.
최종 설정은 로봇 4,096대 × 24스텝 = 98,304다. 미니배치는 24,576(4,096 × 6)이고 epoch은 5다.
원문 본문의 25스텝 하한과 원문 표의 24스텝은 한 스텝 어긋난다. 미니배치를 보통보다 훨씬 크게(수만) 잡자 학습이 안정됐다.

**시간 초과 부트스트랩.** 로봇은 넘어지면 리셋되고, 넘어지지 않아도 20 s가 지나면 리셋된다. 넘어짐은 critic이 상태에서 예측할 수 있다.
시간 초과는 관측에 시간이 없으니 예측할 수 없다. 둘을 같은 종료로 다루면 critic이 틀린 가치를 배운다.
그래서 실패로 끝날 때만 미래 가치를 0으로 두고, 시간 초과로 끊길 때는 critic의 예측을 이어 붙인다.

$$ y_t = r_t + \gamma\,(1 - d_t)\,V(s_{t+1}), \qquad d_t = 1 \ \text{(실패 종료일 때만)} $$

저자들은 Gym 인터페이스가 두 종료를 구분하지 않고, Stable-Baselines 같은 흔한 구현이 이것을 무시한다고 지적한다.
공개 구현(rsl_rl v1.0.2 `ppo.py` 107–109행)은 시간 초과 스텝의 보상에 $\gamma V(s_t)$를 더하는 근사로 넣는다. 다음 상태는 이미 리셋돼 없기 때문이다.
이것으로 critic 손실이 줄고 총보상이 약 10–20% 올랐다(부록 A.2, Fig. 10).

**PPO 설정.** 클립 0.2, 엔트로피 계수 0.01, 할인 0.99, GAE λ 0.95다. 학습률은 KL 발산으로 조절한다.
KL이 목표(0.01)의 두 배를 넘으면 학습률을 1.5로 나눈다(하한 $10^{-5}$). 목표의 절반보다 작으면 1.5배 한다(상한 $10^{-2}$).

**게임식 커리큘럼.** 지형은 평지·경사·거친 면·계단·이산 장애물의 다섯 종이고, 각 칸은 8 m 정사각형이다.
Fig. 2의 예는 요철 0.1 m 거친 면, 25° 경사, 폭 0.3 m·높이 0.2 m 계단, 높이 ±0.2 m 장애물이다. 경사와 계단은 피라미드로 쌓아 어느 방향으로도 지나갈 수 있다.
계단과 장애물의 턱은 레벨에 따라 5 cm에서 20 cm로, 경사는 0°에서 25°로 오른다. 로봇은 칸 가운데서 출발하고, 에피소드 동안 고정된 무작위 방향·속도 명령을 받는다.
리셋 때 레벨 $\ell$을 아래처럼 바꾼다(공개 코드 `legged_robot.py`의 `_update_terrain_curriculum`).

$$ \ell \leftarrow \ell + \mathbb{1}\big[\delta > L/2\big] - \mathbb{1}\big[\delta < \tfrac12 \lVert v^{*}_{xy} \rVert\, T\big] $$

$\delta$는 출발점에서 간 거리이고 $L$은 칸 한 변(8 m)이다. $v^{*}_{xy}$는 명령 속도, $T$는 에피소드 길이(20 s)다.
칸 밖으로 나가면 올리고, 명령이 요구한 거리의 절반도 못 가면 내린다. 둘이 겹치면 내리지 않는다. 맨 위 레벨을 푼 로봇은 무작위 레벨로 보낸다.
Lee 2020의 입자 필터와 달리 지형을 다시 만들지 않는다.
지형 종류마다 따로 조절되고, 로봇들이 모든 지형의 맨 위까지 고르게 퍼지면 학습이 끝났다고 본다.
갱신 500회에 경사와 계단 내리기를 풀었고, 1,000회에 모든 지형의 맨 위에 닿았다. 학습은 1,500회까지 돌렸다.

공개 코드의 기본값은 논문과 다르다. 옮길 때 알아야 한다. 레벨은 10줄, 지형은 20열이고, 출발 레벨은 최대 5다. 난이도는 줄 번호를 10으로 나눈 $d$다.
계단 높이는 $0.05 + 0.18d$ m(최대 약 0.21 m)이고, 이산 장애물은 $0.05 + 0.2d$ m다. 경사 기울기는 $0.4d$이고 최대 0.36(약 20°)이다.
명령은 10 s마다 다시 뽑으므로(heading 모드) '요구 거리의 절반' 판정은 마지막 명령으로 계산된다. 밀기 간격은 코드가 15 s, 논문이 10 s다.

![Learning to Walk in Minutes Fig. 3 top](https://arxiv.org/html/2109.11978v3/figures/curriculum_400.png)
*그림 — Learning to Walk in Minutes (Fig. 3, 위): 정책 갱신 500회 뒤 로봇 4,000대의 분포다. 로봇은 앞줄(쉬운 레벨)에서 출발하며, 지형 열마다 올라간 정도가 다르다. 논문은 이때 경사와 계단 내리기는 풀었고 계단 오르기와 장애물은 더 학습이 필요했다고 적는다. 출처: [arXiv:2109.11978](https://arxiv.org/abs/2109.11978)*

![Learning to Walk in Minutes Fig. 3 bottom](https://arxiv.org/html/2109.11978v3/figures/curriculum_1000.png)
*그림 — Learning to Walk in Minutes (Fig. 3, 아래): 갱신 1,000회 뒤에는 모든 지형에서 로봇이 가장 어려운 레벨에 닿았다. 맨 위를 푼 로봇이 무작위 레벨로 돌아가므로 지도 전체에 퍼져 있다. 출처: [arXiv:2109.11978](https://arxiv.org/abs/2109.11978)*

**관측·행동·보상.** 관측은 고유감각, 명령 속도, 지형 높이다. 고유감각은 몸체 선·각속도, 중력 방향, 관절 위치·속도, 직전 행동이다.
지형 높이는 몸체 둘레 격자의 108점이고, 지면에서 몸체까지의 거리로 준다. 공개 코드의 기본 격자는 1.6 m × 1.0 m에 17 × 11 = 187점이다.
행동은 관절 목표 위치이고 PD가 토크로 바꾼다. 보상은 아홉 항의 가중합이고, 모든 가중치에 시간 간격 $dt$를 곱한다. 주 항은 속도 추종이다.

$$ r_{\text{track}} = \phi(v^{*}_{xy} - v_{xy}) + 0.5\,\phi(\omega^{*}_{z} - \omega_{z}), \qquad \phi(x) = \exp\big(-\lVert x \rVert^2 / 0.25\big) $$

나머지는 벌점 여럿과 보상 하나다. 벌점 항은 수직 속도, 롤·피치 각속도, 관절 가속과 속도, 토크다. 행동 변화율과 충돌(무릎·정강이 접촉과 수직면에 닿은 발)에도 벌점을 준다.
보상은 발 체공 시간이고, 0.5 s보다 긴 걸음을 북돋는다. 몸통이 닿으면 충돌이 아니라 사고로 보고 리셋한다.
걸음새를 정하는 항은 보상에도 행동에도 없다. 그래도 정책은 늘 trot으로 수렴했다. 다만 다리를 끌거나 몸 높이가 이상한 결과가 자주 나와 가중치를 조정해야 했다.

**sim-to-real 장치.** 마찰계수를 로봇마다 $U(0.5, 1.25)$에서 뽑는다. 10 s마다 몸체 속도를 x·y 방향으로 최대 ±1 m/s 바꿔 민다.
관측에는 실측에 맞춘 균등 잡음을 넣는다(지형 높이 ±0.1 m). SEA는 Hwangbo 2019처럼 학습한 액추에이터 망으로 흉내 낸다.
다만 과거 측정을 이어 붙인 MLP 대신 현재 측정만 받는 LSTM을 썼다. 정책은 50 Hz이고 시뮬레이션 간격은 0.005 s(정책 한 스텝에 4번)다.
간격을 더 키우지 못한 이유는 물리가 아니라 액추에이터 망의 불안정이었다.

**결과.**
- 시뮬레이션(Fig. 5, 전진 0.75 m/s 명령): 계단은 학습한 최고 높이 0.2 m까지 성공률이 거의 100%다. 그래프에서 읽으면 0.25 m에서는 오르기 약 15%, 내리기 약 28%로 떨어진다.
  이산 장애물은 0.2 m에서 약 77%, 0.3 m에서 약 60%로 꾸준히 내려간다. 이웃 블록이 위아래로 엇갈려 실제 턱은 표시 높이의 두 배까지다.
  경사는 본문이 25°를 넘으면 오르지 못한다고 적는다. 그래프에서 오르기는 약 27°에서 87%, 31°에서 37%, 35°에서 5%다. 내려가기는 45°에서도 약 60%다.
- 다른 로봇(Fig. 6): 팔을 단 ANYmal C(무게 약 20% 증가)와 ANYmal B는 보상과 하이퍼파라미터를 그대로 두고 다시 학습해 비슷한 성능을 냈다.
  Unitree A1은 액추에이터 모델을 빼고 PD 이득과 토크 벌점을 낮췄다. 2족 Cassie는 한 발로 서는 보상을 더해야 걸었다.
- 자원: 험지에서 로봇 4,096대에 VRAM 9 GB(렌더링을 끄면 6 GB)를 쓴다. i9-11900K와 RTX A6000에서 갱신 1,500회가 20분 미만이었다.
- 실물(ANYmal C, Fig. 7): 지도가 불완전해 고속에서 견고성이 떨어졌다. 속도 명령을 0.6 m/s로 낮춰 계단 오르내리기와 장애물을 넘었다.

**한계.** 저자가 밝힌 것: 목표는 가장 강건한 정책이 아니라 학습 시간이다. 실물 지도와 상태 추정의 결함에는 Miki 2022의 교사–학생 구조가 답이고, 둘을 합치는 것을 다음 과제로 꼽았다.
걸음새를 자유롭게 두는 대신 다리 끌기 같은 인공물이 생겨 보상 조정이 필요했다.
우리가 보기에: 병렬의 이득은 시뮬레이터가 GPU에서 돌 때만 온다. 커리큘럼의 진행 판정은 명령 속도가 정해진 보행에 맞춘 것이다.
목표가 정해진 내비게이션에서는 경로를 따라 줄인 거리로 바꿔야 한다.

**travplan에 주는 것.** 본문의 레벨 규칙은 PRD R-F-009와 같은 방향이다. PRD도 같은 레벨을 Planner D 학습 커리큘럼에 쓸 수 있다고 적었다.
기대를 표집 효율과 망각 방지로 묶는 이유는 둘이다. TP-0138은 curb_ramp 레벨 3에 학습을 몰아도 단독 26/30을 넘지 못했다.
TP-0143은 경사로를 지나친 상태에서 시작한 DAgger로도 늘지 않았고, 남은 가설을 관측 범위와 지평으로 좁혔다.
여기에 넷을 더한다. 첫째, 실물 지도의 격차가 같은 꼴이다. 이 논문은 시뮬레이션 높이와 실물 elevation map의 차이 때문에 속도를 낮췄다.
travplan Planner D는 L0에서 39–40/40이고, L1 belief에서 35/40이다(TP-0098 뒤). 매퍼 상한과 깊이 prior를 켜면 38/40이다.
travplan에서는 상한과 깊이 prior가 격차를 대부분 메운다. 이 논문은 속도를 낮춰 물러섰고, Miki 2022(B.14.2)는 잡음을 넣은 교사–학생 증류로 풀었다.
둘째, 학습 진행 지표다. legged_gym은 평균 지형 레벨을 학습 곡선으로 남긴다.
Planner D 학습에서도 슬롯 평균 레벨을 남기면 12/12처럼 포화된 성공률 대신 진행을 볼 수 있다.
셋째, 시간 초과 부트스트랩이다. TP-0066은 critic 없이 후보 묶음의 상대 이점(GRPO식)을 쓰므로 지금은 해당하지 않는다.
critic을 쓰는 PPO로 가면, 학습 중 시간 제한으로 자른 에피소드는 critic 예측으로 부트스트랩하고 치명 칸 진입 같은 실패만 종료로 둔다.
TP-0039의 시간 초과는 평가에서 갇힌 실패로 센 것이라 이와 별개다. 다만 지금 실패의 전부가 그 유형이라는 점은 진행 보상 설계에 주는 정보다.
넷째, rollout 병목이다. TP-0066의 한 라운드는 rollout이 208–245 s, 미세 조정이 5–6 s다.
rollout 하나(curb_ramp 레벨 3의 guidance+mppi 121스텝)를 프로파일했다(2026-10-06). 시간의 약 3/4은 매 스텝 belief TravMap을 CPU에서 다시 만드는 일이고, 약 1/5은 MPPI다.
물리 시뮬레이션은 7%다. 이 논문이 없앤 병목(CPU 수집, GPU 전송)과 같은 꼴이다.
그래서 첫 처방은 `TravMapBuilder`의 `device` 옵션(TP-0084)과 rollout의 GPU 일괄 처리이고, Isaac Lab으로 옮기는 일은 그 뒤다.

</details>

#### B.14.2 인식 보행과 추종 (2022–2024)

**2022년부터 RSL의 보행 정책은 지도를 보기 시작했고, 위 층이 무엇을 넘겨줄지가 주제가 됐다.** Miki 2022는 지도를 얼마나 믿을지를 정책이 정하게 했다.
DTC는 궤적 최적화가 고른 발 디딤을 정책이 밟게 했고, ANYmal Parkour는 내비게이션 정책이 기술과 국소 목표를 고르게 했다.
셋 모두 travplan의 Planner와 Controller 경계와 같은 질문을 다룬다. 위 층이 아래 층에 넘기는 것은 이 소절 끝의 표에 모았다.

**Robust Perceptive Locomotion — 보행 정책이 지도를 얼마나 믿을지 스스로 정한다**([arXiv:2201.08117](https://arxiv.org/abs/2201.08117), Miki·Lee·Hwangbo·Wellhausen·Koltun·Hutter, Science Robotics 7(62) 2022).
ANYmal C의 보행 정책은 발 주변 높이 208개와 proprioception을 GRU(gated recurrent unit) belief encoder에 넣는다.
게이트가 지도 신호를 얼마나 통과시킬지 배워서, 눈·수풀·드리프트로 지도가 틀리는 곳에서는 proprioception 쪽으로 물러난다.
학습은 참값을 보는 교사를 PPO로 만든 뒤, 실물 로봇에서 얻을 수 있는 입력(잡음 섞은 높이 샘플과 proprioception)만 보는 학생에게 증류하는 두 단계다.
여러 계절의 알프스·숲·지하·도시 배치에서 넘어진 적이 없다. 이 정책의 빠른 걸음을 따라가려고 만든 GPU 높이 지도가 elevation_mapping_cupy로 공개됐고, travplan L1이 그 코어를 쓴다.
방법·수식·잡음 모델은 인식 문서 A.7.1에, 교사–학생 증류는 배경 0.12에 있다.

![Robust Perceptive Locomotion Fig. 1](https://arxiv.org/html/2201.08117v1/figures/terrains.png)
*그림 — Robust Perceptive Locomotion (Fig. 1): 여러 계절에 걸친 현장 시험이다. A–J는 자연(산길·꽃 덤불·숲 비탈·돌길·풀 덮인 계단·잔해·눈)이고, I에서는 원숭이가 짐 상자에 올라탔다. K–N은 갱도와 동굴(자갈·물웅덩이·어둠)이다. O–R은 도시(철제 계단·안개 낀 계단·넓은 계단·눈 덮인 계단)다. 원문은 이 배치들에서 넘어진 적이 없다고 적는다. 출처: [arXiv:2201.08117](https://arxiv.org/abs/2201.08117)*

<details markdown="1">
<summary>자세히: Robust Perceptive Locomotion에서 A.7.1에 없는 것</summary>

- **계단을 아무 방향으로 걷는다.** 원문은 Spot이 계단 전용 모드를 켜고 몸을 계단에 맞춰야 한다고 비교한다(Spot 사용 설명서 2.0판 33쪽 인용).
  이 정책은 모드 전환 없이 옆으로, 비스듬히, 계단 위에서 돌며 걷는다. 눈 덮인 계단에서는 깊이 센서가 반사로 실패하거나 눈 표면을 읽고, 다리는 그 아래로 빠진다.
  여기서도 실패가 없었다.
- **Etzel 산행의 세부.** 2.2 km 산길(고도 상승 120 m)을 78분에 걸었다. 산행 서비스 Komoot의 안내 시간은 76분이고, Komoot는 이 길을 '어려움'으로 매겼다.
  정상까지 31분으로 표지판 안내(35분)보다 빨랐고, 하산은 47분이었다. 빠진 발 덮개를 다시 끼우고 배터리를 바꾼 것 말고는 사람 도움이 없었고, 넘어지지 않고 완주했다.
  로봇 위의 초목은 때때로 지도에 심한 허상을 만들었다.
- **장애물 코스(지형 인지의 기여 평가).** 높이 20 cm의 경사판과 발판, 높이 17 cm·깊이 29 cm 계단, 높이 20 cm 블록 더미를 고정 경로로 이었다.
  pure pursuit가 그 경로를 추종하며 속도 명령을 냈다. proprioception 기준선은 세 장애물 모두에서 막혀 사람이 들어 밀어야 했다.
- **턱 시험 방식.** 12–36.5 cm 나무 턱마다 10회 시도하고, 5초 안에 넘으면 성공이다. 30.5 cm까지의 주된 실패는 넘어짐이 아니라 턱을 옆으로 피한 것이다.
- **시뮬레이션 비교(S2, 그림 S1).** 0.7 m/s 고정 명령으로 10초 동안 4 m를 가면 성공이다. 성공률은 300회 시행으로 냈고, 격자 턱과 계단 각각 41 × 41 지형 매개변수 조합에서 기준선보다 훨씬 넓은 범위를 넘었다.
- **후속 비교.** DTC(이 소절)는 이 정책을 RL 기준선 baseline-rl-1로 썼다. 0.1 m 갭과 1.0 m 빔에서 이 정책은 실패했다.
  반대로 눈을 가린 0.18 m 계단 두 단은 이 정책도 넘었다. NMPC 계획기와 묶은 DTC는 이 정책보다 50% 높은 0.48 m 상자를 올랐다.
- **GPU 높이 지도.** Methods는 빠른 지형 지도를 위해 GPU elevation mapping(칸별 칼만 갱신·드리프트 보정·광선 추적)을 따로 만들었고, 빠른 처리 속도를 지키는 데 결정적이었다고 적는다.
  같은 1저자가 이것을 elevation_mapping_cupy(IROS 2022, 인식 A.7.2)로 공개했다.
- **코드.** 보행 정책 코드는 leggedrobotics 조직의 공개 저장소에서 찾지 못했다(2026-10-06 확인). 같은 조직의 cerberus_anymal_locomotion은 SubT 가상 대회용 Lee 2020 정책이다.

**travplan에 주는 것.** travplan의 층으로 옮기면 이 정책은 Controller가 아니라 그 아래 plant 자리다. 장애물 코스 실험에서 고정 경로를 따라 속도 명령을 낸 것은 pure pursuit였고, 정책은 그 명령을 걸음으로 바꿨다.
travplan의 `TrackerController`가 스워브 plant에 body twist를 넘기는 구조와 같다. 지도 없는 대조군은 travplan도 쟀다(TP-0129, Controller 문서 E.12).
파이썬 평가에서 지도와 경로 없이 학습한 같은 정책은 스워브가 10/12에서 3/12로, 사족이 10/12에서 8/12로 떨어졌다. Playground에서는 스워브가 8/12에서 0/12, 사족이 12/12에서 8/12다.
다만 travplan의 사족은 다리 동역학 없이 턱 한계만 0.20 m로 둔 운동학 모델이라, 지도 없이도 15 cm 연석을 넘는다. 바퀴는 한계가 0.08 m라 같은 연석이 치명이다.
지도가 비싼 쪽은 기동력이 낮은 쪽이다(E.12). TravMap을 Planner와 Controller의 공통 표현으로 둔 설계와 같은 방향의 결과다.

</details>

**DTC(Deep Tracking Control) — 궤적 최적화가 발 디딤을 정하고 RL 정책이 그 발 디딤을 밟는다**([arXiv:2309.15462](https://arxiv.org/abs/2309.15462), Jenelten·He·Farshidian·Hutter, Science Robotics 9(86) 2024, [실험 데이터](https://doi.org/10.5061/dryad.b5mkkwhkq)).
다리 로봇 제어의 두 전통에 한 층씩 맡긴다. 모델 기반 궤적 최적화(TO, trajectory optimization)가 발을 어디에 디딜지 계산한다.
시뮬레이션에서 학습한 신경망 정책은 그 발 디딤을 추종하며 관절 목표를 낸다. 최적화는 디딜 곳이 드문 갭·징검돌에서 정확하고, 학습 정책은 미끄럽거나 무르거나 지도가 틀린 곳에서 버틴다.
실물 ANYmal은 0.6 m 갭 넷을 연달아 건넜다(4회 모두 성공). 인식에 보이지 않는 함정 바닥에서 최적화 단독 제어기는 넘어졌고, DTC는 회복해 지나갔다.
Controller 문서 E.8의 DTC(deterministic training conditional)는 희소 GP 근사로, 이름만 같은 다른 것이다.

최적화기는 TAMOLS다. 발 디딤과 몸통 자세를 함께 푸는 TO이고, 같은 1저자의 이전 연구다(T-RO 2022).
학습 때는 시뮬레이터의 참값 지도로 풀고, 다리가 착지할 때마다 새 해를 낸다. 정책은 그 해의 일부만 관측으로 받는다.
네 발의 목표 발 디딤 xy, 착지 순간의 관절각, 다리별 접촉 상태와 위상의 남은 시간이다. 최적화된 몸통 궤적은 critic만 본다.
배포 때는 최적화기가 별도 스레드에서 약 400 Hz로 다시 풀고, 정책은 50 Hz로 최신 해를 읽는다.

**travplan에 주는 의미.** 계획을 넘기고 추종하는 경계는 travplan의 Planner와 Controller 사이와 같고, 학습을 둔 쪽은 반대다.
DTC는 최적화를 위에, 학습을 아래에 두었다. travplan은 학습 Planner D를 위에, MPPI와 NMPC(nonlinear model predictive control) Controller를 아래에 둔다.
DTC에서 바로 가져올 것은 학습 Controller를 키울 때의 학습 절차다. ==학습 중에 계획을 매 스텝 다시 풀면, 정책은 대충 따라가도 보상을 받는다.==
travplan 벤치마크는 Planner를 매 스텝(0.1 s) 다시 부르므로, 학습 Controller를 이 루프에서 키우면 같은 함정에 빠진다.
층 배치의 근거를 travplan 결과와 맞댄 것과 관측 설계는 아래 토글 끝에 있다.

![DTC Fig. 1](https://arxiv.org/html/2309.15462v2/intro.png)
*그림 — DTC (Fig. 1): 실내외에서 걷는 ANYmal이다. 왼쪽 아래 주황 테두리(Precision)는 나무 상자 징검돌과 좁은 다리처럼 디딜 곳이 드문 곳이고, 오른쪽 위 주황 테두리(Robustness)는 미끄러운 판, 기울어지는 덮개판, 매트로 덮은 구멍처럼 불확실성이 큰 곳이다. 콘크리트 잔해·계단·모래 비탈도 지난다. 출처: [arXiv:2309.15462](https://arxiv.org/abs/2309.15462)*

![DTC Fig. 3](https://arxiv.org/html/2309.15462v2/accuracy.png)
*그림 — DTC (Fig. 3): (A) 좁은 탁자 위 제자리 회전과 팔레트로 내려오기. (B) 다리별·전진 명령별 발 디딤 추종 오차로, 실선이 평균이고 점선이 최대다. (C) 계획기를 baseline-to-2(NMPC)로 바꿨을 때의 오차. (D) baseline-to-2와 함께 0.48 m 상자를 오른다. 출처: [arXiv:2309.15462](https://arxiv.org/abs/2309.15462)*

<details markdown="1">
<summary>자세히: DTC의 방법과 수식</summary>

**풀려는 문제.** 다리 로봇 제어는 두 전통으로 갈린다. TO는 로봇 모델과 지형으로 앞을 내다보고 발 디딤을 정확히 고른다.
하지만 사실상 열린 루프라서 모델 가정이 깨지면 무너진다. 완벽한 상태 추정, 가림 없는 시야, 알려진 접촉 상태, 미끄럼 없음이 그런 가정이다.
가정이 깨질 때마다 손으로 짠 상태 기계가 필요했다. RL은 시뮬레이션의 무작위 경험으로 강건한 폐루프 정책을 얻는다.
그런데 디딜 곳이 드문 갭·징검돌에서는 보상이 희소해 탐색이 막힌다. 그런 지형은 한 시나리오나 비슷한 지형 몇 종에 맞춘 전용 정책만 풀었다.
DTC는 최적화 해를 전문가 시연이 아니라 기준(reference)으로 쓴다. 정책이 최적화기의 의도를 매 순간 관측으로 보면서 추종하게 한다.

**계보.** 상위가 낮은 주기로 발 디딤을 내고 하위가 높은 주기로 따르는 계층은 DeepLoco(Peng 2017)에서 왔다. DTC는 그 상위 신경망을 TO로 바꿨다.
비대칭 actor-critic은 Brakel 2022를 따른다. Miki 2022의 교사–학생 증류와 게이트 GRU는 쓰지 않았다. 정책의 이력은 직전 행동뿐인 MLP다.
저자들은 이 단순한 구조로 교사–학생 학습과 비슷한 강건성을 얻었다고 비교한다.
학습 환경은 legged_gym(B.14.1)과 거의 같다. 시간 기반 보상과 위치 기반 목표 추종은 Rudin 2022(IROS)에서 왔고, 이 소절의 ANYmal Parkour도 같은 뿌리에서 나왔다.

**구조(원문 그림 8).** 학습 루프에서 최적화기는 시뮬레이션과 나란히 돌며 다리 착지마다 새 해 $x'(s)$를 낸다. 정책 $\pi(a \mid o)$는 50 Hz로 관절 위치 목표를 내고, PD 제어기가 이를 따른다.
보상은 최적화 해와 실제 상태의 차이 $x'(s) \ominus x(s')$에 대해 단조 감소하는 함수다.
원문은 이 정책을 최적화기를 기준 모델로 둔 학습형 모델 기준 적응 제어기(MRAC, model reference adaptive control)로 볼 수 있다고 적는다.
배포 루프에서는 최적화기가 별도 스레드에서 가장 빠르게 돈다. 정책은 매 스텝 최신 해를 받아 $\Delta t = 0.02$ s 앞의 값을 읽는다.

**기준 동작(TAMOLS).** TAMOLS([arXiv:2206.14049](https://arxiv.org/abs/2206.14049))는 높이 지도 위에서 몸통 자세와 발 디딤을 함께 최적화한다.
지형 분할이나 발 디딤 사전 계산이 필요 없고, 초기값이 달라도 해가 안정적이다. 국소 최적을 피하려고 점진(graduated) 최적화를 쓰고, 온라인에서 10 ms 안에 푼다.
저자들은 세 가지를 더했다. CPU 병렬화, pybind11 파이썬 인터페이스, 그리고 측정 접촉 상태가 늘 계획 접촉 상태와 같다는 가정이다.
마지막 가정 덕에 최적화기가 접촉 추정에서 독립한다. 저자들은 접촉 추정을 모델 기반 제어기에서 가장 취약한 모듈로 꼽는다.
지도는 시뮬레이터에서 0.04 × 0.04 m² 격자로 바로 뽑는다. 걸음새는 학습과 배포 모두 고정 trot(주기 0.93 s, 스윙 0.465 s)다.
더 정교한 NMPC(baseline-to-2)를 학습 루프에 넣으면 학습 시간이 약 8배가 될 것으로 저자들은 추정했다.

**관측(표 2).** 정책이 보는 것은 최적화 해의 일부다. 몸통 기준 궤적은 일부러 정책에서 뺐다. 지도 오차에 덜 민감하고 계획기에 독립하게 하려는 선택이다.
높이 스캔은 발의 현재 위치와 목표 발 디딤을 잇는 선 위에서만 뽑는다. 저자들이 든 이점은 셋이다.
스윙 다리에 필요한 곳만 촘촘히 본다. 가림·반사·드리프트로 가장 불확실한 나머지 지도는 보지 않는다. 표류를 발마다 다르게 넣기 쉽다.
착지 관절각은 계획 몸통 자세에서 해석적 IK(inverse kinematics, 역기구학)로 구한다. 발 위치는 지지 다리가 측정값, 스윙 다리가 목표 발 디딤이다. 스윙 궤적은 쓰지 않는다.
그래서 critic만 보는 몸통 계획도 착지 관절각을 거쳐 정책에 들어간다.

| 받는 쪽 | 관측 | 차원 | 잡음 |
|---|---|---|---|
| 정책 | 몸통 twist, 중력 벡터, 관절 위치, 관절 속도, 직전 행동 | 6, 3, 12, 12, 12 | 없음, ±0.05, ±0.01, ±1.5, 없음 |
| 정책 | 목표 발 디딤 xy | 8 | ±0.05 |
| 정책 | 착지 순간 관절각 | 12 | 표류에 비례 |
| 정책 | 접촉 상태, 위상 남은 시간, 기준 twist | 4, 4, 3 | 없음 |
| 정책 | 높이 스캔(발에서 목표 발 디딤까지) | 40 | 근사 Laplace + 발별 표류 |
| critic만 | 최적화된 몸통 위치·자세·속도·가속도(한 스텝 앞) | 3, 4, 12 | 없음 |
| critic만 | 일관성 보상, 몸통 외력, 발 외력, 마찰 계수, 높이 표류 | 1, 6, 12, 4, 4 | 없음 |

정책 관측은 모두 116차원, critic 전용은 46차원이다. 정책과 critic은 은닉층 512 × 3의 MLP다. 정책은 가우시안이고, 표준편차는 관측과 무관한 학습 파라미터다.

**보상(표 3).** 몸통 추종은 지수형이고, 위치·자세·선속도·각속도·선가속도·각가속도 여섯 항이 각각 가중 1이다.

$$ r_{B_n} = \exp\big(-\sigma_{B_n} \lVert \mathbf b^{*(n)}(t+\Delta t) \ominus \mathbf b^{(n)}(t) \rVert^2\big), \qquad n = 0, 1, 2 $$

$n$은 미분 차수이고, 자세의 차는 쿼터니언 차다. 원문은 지수형이 추종을 단계로 나눈다고 설명한다. 오차가 큰 구간은 기울기에 거의 기여하지 않는다.
그래서 처음에는 궤적 앞부분을 맞추고, 그다음 가운데, 마지막에 끝부분을 맞춘다. 발 디딤 추종은 로그형이고 가중 6이다.

$$ r_{p_i} = -\ln\big(\lVert \mathbf p_i^* - \mathbf p_i \rVert^2 + \epsilon\big), \qquad \epsilon = 10^{-5} $$

이 보상은 발마다 걸음 주기에 한 번만 준다. 그 다리가 접촉해야 할 때이고, 접촉력 크기가 1을 넘을 때다. 매 스텝 주면 지지 발을 땅에 끌어 오차를 줄이는 동작이 나오기 때문이다.

**작은 예.** 로그형은 오차가 작아질수록 더 가팔라진다. 발 디딤 오차가 10 cm면 로그 항이 4.6, 1 cm면 9.1, 1 mm면 11.4다.
가중 6을 곱하면 10 cm에서 1 cm로 줄일 때 27, 1 cm에서 1 mm로 줄일 때 14가 오른다.
지수형 몸통 위치 항($\sigma = 1200$)은 오차 1 cm에서 0.89, 3 cm에서 0.34이고, 10 cm에서는 사실상 0이다. 발 디딤은 밀리미터까지 계속 당기고, 몸통은 수 cm 안에서만 맞추는 구조다.

**일관성 보상(가중 20).** 보행 RL은 어려운 지형 앞에서 머뭇거리는 국소 최적에 잘 빠진다. 대부분이 실패하는 동안, 움직이지 않는 소수가 평균 보상을 더 받기 때문이다.
DTC는 연속한 두 최적화 해가 비슷할수록 보상을 준다. 해가 비슷하면 직전 행동이 계획대로 움직였다는 뜻이다.

$$ r_c = -\sum_{j} \delta t\, \lVert \mathbf b_a^*(\delta t\, j + t_{0,a}) \ominus \mathbf b_b^*(\delta t\, j + t_{0,b}) \rVert - w_p \lVert \mathbf p_a^* - \mathbf p_b^* \rVert $$

$a$는 최신 해, $b$는 직전 해다. 합은 두 해의 시간 구간이 겹치는 곳에서 $\delta t = 0.01$ s 간격으로 한다. 정규화 항은 넷이다.
발 일률 $-\sum_i \lvert \mathbf v_i^\top \mathbf f_i \rvert$는 발 끌기와 끝단 충돌을 막는다. 관절 일률 $-\sum_i (\dot{\mathbf q}_i^\top \boldsymbol\tau_i)^2$는 쓸데없는 스윙 동작을 막는다.
나머지는 행동 변화율과 관절 가속도 벌점이다. 에피소드는 몸통이 지형에 닿을 때만 끝난다.

**게으른 추종 막기.** 학습 때 최적화를 정책 주기마다 다시 풀면 나쁜 국소 최적에 빠졌다. 정책이 기준을 못 따라가도 최적화기가 현재 상태에서 다시 풀어 추종 문제를 쉽게 만들어 준다.
그래서 대충 따라가도 보상을 받는다. 저자들은 다리 착지 때(0.465 s마다)만 다시 풀었고, 계산도 23분의 1로 줄었다.
넘어짐·밀기·명령 변경 뒤에는 해가 무효이므로 바로 다시 푼다. 넘어짐은 평균 18 s마다, 밀기는 10 s 뒤, 명령 변경은 에피소드당 세 번 일어난다.
정책이 여러 갱신 간격을 겪으므로 배포 때의 400 Hz 갱신에도 일반화한다.

**잡음과 표류.** 높이 잡음은 근사 Laplace 분포다. 상한 $h_{n,\max} \sim \mathcal U(0, 0.2)$ m를 먼저 뽑고, 그 안에서 균일하게 뽑는다.
표류도 같은 방식으로 지도 전체에 하나, 발마다 하나씩 뽑아 더하고 8 s마다 다시 뽑는다. 최적화기는 마찰·외력·지도의 참값으로 푼다.
그러면 정책이 착지 관절각을 보고 높이 스캔의 표류를 되돌리는 법을 배울 위험이 있다. 실물에서는 최적화기도 같은 표류 지도를 보므로 이 보정이 깨진다.
그래서 착지 관절각에 표류에 비례한 잡음 $q_n \sim 2\,\mathcal U(-h_d, h_d)$를 넣었다. 그 밖의 무작위화는 이렇다.
10 s 뒤 몸통 속도에 $\mathcal U(-1, 1)$ m/s를 더해 민다. 마찰 계수는 다리마다 $\mathcal U(0.1, 1.2)$다. 몸통 외력 렌치는 $\mathcal U(-15, 15)$, 발 외력은 $\mathcal U(-2, 2)$ N이다.

**지형과 학습 규모.** 지형은 12종이다. 계단·경사와 갭·피라미드·거친 경사·징검돌·무작위 자세 물체·기운 상자·고리·구덩이·빔·떠 있는 물체·팔레트다.
레벨 10단계의 지형 커리큘럼을 쓴다(Rudin 2021 방식). 지형 조각은 8 × 8 m² 1200개로 총 76,800 m²다.
로봇 4096대를 PPO로 9만 epoch 학습했다. 시뮬레이션 간격은 5 ms, 정책 간격은 20 ms다.
하루(6000 epoch)면 배포할 만했다. 사흘(2만 epoch)이면 최고 성능의 90%에 이르고, 2주(9만 epoch)에 수렴했다.
그동안 약 23년(8295일) 분량의 최적화 궤적을 만들었다. 처리량은 초당 시뮬레이션 27초로, baseline-rl-1 학습(초당 46초)보다 1.7배 낮다.

**배포.** 정책은 미세조정 없이 50 Hz로 돈다. 최적화기는 trot에서 TAMOLS가 약 400 Hz, baseline-to-2가 약 100 Hz다.
최적화와 정책 추론은 Intel Core i7-8850H 한 대에서 하고, elevation mapping(A.7.2의 elevation_mapping_cupy)은 온보드 Jetson에서 돈다.
로봇은 ANYmal C 두 대와 D 한 대다. 원문은 이 로봇들에 서로 다른 정책을 학습했다고만 적는다.
C는 RealSense D435 네 대, D는 같은 깊이 카메라 여덟 대를 단다. C 한 대는 깊이 카메라 대신 Bpearl 돔 LiDAR 두 대를 달았고, 조명에 강해 실외 실험에 주로 썼다.

**결과(실물, 반복 횟수는 원문 그대로).** 기준선은 다섯이다. 넷은 이 논문 이전의 대표 제어기이고, 하나는 시뮬레이션 비교용으로 새로 학습했다.

| 이름 | 무엇 |
|---|---|
| baseline-to-1 | TAMOLS 단독 제어(모델 기반) |
| baseline-to-2 | 전신 기구학을 보는 NMPC, Grandia 외 T-RO 2023([arXiv:2208.08373](https://arxiv.org/abs/2208.08373)), 코드는 OCS2의 `ocs2_perceptive_anymal` |
| baseline-rl-1 | Miki 2022의 교사–학생 정책(이 소절의 Robust Perceptive Locomotion 카드, 인식 A.7.1) |
| baseline-rl-2 | Rudin 2021의 RL 정책(B.14.1) |
| baseline-rl-3 | baseline-rl-2와 같은 관측·구조를 DTC 학습 환경에서 다시 학습(시뮬레이션 비교만) |

- 덮개판: 높이 0.37 m 상자 위에 0.78 × 1.19 m² 판을 반쯤 내밀어 두었다. 무게중심이 모서리를 넘자 판이 앞으로 기울었다.
  지도와 오도메트리의 차이가 0.4 m까지 났지만 균형을 잡았다(3회, 결과 같음).
- 미끄럽고 구르고 무른 물체: 젖은 화이트보드, 폼 상자, 굴러가는 카트 위로 무작위 속도 명령을 약 45초씩 줬다. 5회 모두 넘어지지 않았다. 학습에는 움직이거나 변형되는 장애물이 없었다.
- 인식 없이 계단: 높이 0.18 m·폭 0.29 m 계단 두 단을 오르내렸다(속도 ±0.5·±0.75·±1.0 m/s, 3회). 발이 디딤판에 걸리면 학습된 스윙 반사로 다리를 다시 들었고, 모든 시도가 성공했다.
  같은 계단은 눈을 가린 baseline-rl-1도 넘었다.
- 정밀도: 0.94 × 0.44 m² 좁은 탁자 위에서 제자리 360° 회전 뒤 팔레트로 내려왔다. 평지 발 디딤 추종 오차는 본문 기준 평균 2.3 cm(표준편차 0.48 cm)다.
  그림 3B에서는 다리별·속도별 평균이 약 0.4–7.6 cm로 흩어지고, 최대를 뜻하는 점선은 약 10 cm까지 간다.
  본문은 디딤 동안 발과 발 디딤의 최소 수평 거리로, 그림은 평면 오차의 노름으로 정의해 두 값이 다를 수 있다. 2.3 cm를 매 걸음의 상한으로 읽지 않는다.
- 계획기 교체: TAMOLS와 함께 넘는 높이는 약 0.40 m다. 무릎 충돌 위험 때문에 더 높으면 머뭇거린다.
  계획기를 baseline-to-2로 바꾸고 학습 때와 같은 trot를 쓰게 하자 재학습 없이 0.48 m 상자를 올랐다(5회). baseline-rl-1보다 50%, baseline-rl-2의 보고치보다 380% 높다.
  이때 평지 추종 오차는 평균 0.03 m다.
- 모델 기반 대비: 시뮬레이션 장애물 코스를 1 m/s로 왕복했고, baseline-to-1보다 20% 빨랐다.
  인식에 보이지 않는 함정 바닥에서 baseline-to-1은 계획과 실제가 어긋나 휴리스틱 회복을 시도하다 넘어졌다.
  DTC는 인식과 기준을 무시하고 proprioception만으로 버텨 지나갔다(세 제어기 각 5회, 결과 일관).
- RL 대비: baseline-rl-1은 0.1 m 갭(0.2 m/s)을 건너지 못했고, 1.0 m 빔도 쓰지 못했다. DTC는 같은 갭을 10회 모두 건넜다. 0.6 m 갭 넷 연속과 1.8 m 빔도 각 4회 모두 성공했다.
- 징검돌: 0.2 × 0.2 m² 돌이 놓인 2.0 m 구간을 10회 지났다. 높이가 다른 돌이 섞인 구간은 4회 모두 성공했다.
  흔들리는 나무 블록으로 이은 발판 세 곳(a·b·c)을 a·b·a·b·c·a 순서로 돌 때는 한 번 헛디뎠지만 넘어지지 않았다.

**시뮬레이션 ablation(원문 그림 7).** 그림 7은 SVG로만 공개돼 이 문서에 싣지 않는다. 아래 값은 SVG의 경로 좌표를 눈금으로 환산한 것이다.
- 최적화 갱신률: 1 Hz에서 50 Hz로 올리면 실패율은 63.6%에서 59.1%로 바뀐다(−4.5%p, 상대 −7.11%). 성공률은 33.6%에서 35.1%로 바뀐다(+1.4%p, 상대 +4.25%).
  멈춤은 2.8%에서 5.9%가 된다. 원문의 7.11%와 4.25%는 상대 변화이고, 줄어든 실패의 대부분은 멈춤으로 갔다.
  조건은 가장 어려운 레벨, 훈련의 두 배 밀기, 최적화기에 마찰·외력 참값을 주지 않음이다.
- 기준선 비교: 조건은 가장 어려운 레벨, 0.8–0.95 m/s, 잡음·표류 없음이다. 120개 지형 전체의 성공률은 DTC 69.9%, baseline-rl-3 56.8%, baseline-rl-2 13.2%다.
  차이는 희소 지형(징검돌·팔레트·빔·갭)에서 났다. DTC는 66.5–93.1%, baseline-rl-3은 1.9–25.1%다. 촘촘한 지형(계단·구덩이·거친 경사·고리)에서는 둘이 비슷했다(약 81–98%).
- 지도 표류(0–0.5 m): 추종 오차는 표류에 거의 선형으로 늘었다. 거친 지형의 성공률은 표류 0.1 m까지 그대로였고 그 뒤 선형으로 줄었다. 평지에서는 영향이 없었다.
- 착지 관절각 관측: 넣으면 수렴이 빠르고, 발 디딤 보상과 평균 지형 레벨이 모두 높았다. 정책이 IK를 스스로 배우지 않아도 되기 때문이다.

![DTC Fig. 2](https://arxiv.org/html/2309.15462v2/robustness.png)
*그림 — DTC (Fig. 2): 강건성 실험이다. (A) 상자 위의 덮개판이 기울어도 균형을 잡는다. 아래 줄은 로봇이 본 높이 지도다. (B) 미끄럽고 구르고 무른 물체 위를 걷는다. (C) 눈을 가린 채 계단을 오르고, 주황 선은 걸린 발을 다시 드는 스윙 반사다. 출처: [arXiv:2309.15462](https://arxiv.org/abs/2309.15462)*

![DTC Fig. 4](https://arxiv.org/html/2309.15462v2/baseline_mpc.png)
*그림 — DTC (Fig. 4): (A) 시뮬레이션 장애물 코스를 1 m/s로 지나는 DTC. (B) 매트로 덮은 구멍을 밟은 baseline-to-1(TAMOLS 단독)은 계획과 실제가 어긋나 넘어진다. (C) 같은 함정에 다리가 빠져도 DTC는 다시 딛고 지나간다. 출처: [arXiv:2309.15462](https://arxiv.org/abs/2309.15462)*

![DTC Fig. 5](https://arxiv.org/html/2309.15462v2/baseline_rl.png)
*그림 — DTC (Fig. 5): (A) baseline-rl-1(Miki 2022)은 작은 갭에서 앞다리는 헛디딘 뒤 회복하지만 뒷다리가 빠져 멈춘다. (B) 같은 기준선이 짧은 빔 위에서 비틀거린다. (C) DTC가 큰 갭 넷을 연달아 건넌다. (D) DTC가 긴 빔을 건넌다. 출처: [arXiv:2309.15462](https://arxiv.org/abs/2309.15462)*

**한계.** 저자가 밝힌 것:
- TAMOLS는 단순한 기구학 제약만 봐서, 함께 넘는 높이가 약 0.40 m에서 멈춘다. 더 높은 장애물은 계획기를 바꿔야 한다.
- 두 계획기에 붙은 것은 같은 trot 걸음새였고 발 디딤 패턴이 비슷했기 때문이다. 계획기가 학습 때 없던 발 디딤 패턴을 내면 추종이 나빠질 것으로 본다.
- 같은 계열의 통합 RL보다 표본 효율이 좋지 않았다. 저자들은 발 디딤 정확도가 본질적으로 배우기 어렵다고 본다.
- 걸음새가 고정 trot라 정책이 접촉 일정을 바꾸지 못한다. 정책이 접촉 일정이나 계획기 비용을 제안하는 것은 앞으로 할 일로 남겼다.
- 학습 때 최적화를 드물게 갱신해서, 빠른 외란·동적 장애물·가림에 반응이 느릴 수 있다. 배포 때 최대 속도로 다시 푸는 것으로 메운다.

우리가 보기에:
- 실물 결과는 장면마다 3–10회 반복한 성공 횟수이고, 흔들리는 징검돌은 횟수를 밝히지 않았다. 기준선과 같은 횟수로 맞붙인 것은 함정 바닥(각 5회)뿐이다.
- 공식 학습 코드와 TAMOLS 코드는 공개되지 않았다(leggedrobotics 조직 공개 저장소, 2026-10-06 확인). baseline-to-2의 코드는 OCS2(BSD-3, B.12.2)에 있다.
  Dryad에는 실험 데이터와 그림용 Matlab 코드만 있다(CC0, 약 179 MB).
  비공식 구현 [priest-yang/Deep-Tracking-Control](https://github.com/priest-yang/Deep-Tracking-Control)은 Lite3용이고 라이선스 표기가 없다. 최적화 대신 점수식 발 디딤 선택을 써서 이 논문의 핵심을 재현하지 않는다.
- 바퀴 로봇에는 발 디딤이 없다. 스워브에서 드문 유효 해에 해당하는 것은 좁은 통로다(레벨 3 경사로는 폭 1.1 m, plant 실험의 중심 통로 0.2 m, TP-0151).
  옮길 것은 방법 자체가 아니라 인터페이스 설계와 학습 절차다.

**travplan에 주는 것.** 먼저 층 배치의 근거를 travplan 결과와 맞댄다. travplan은 MPPI와 NMPC 두 갈래를 함께 개발한다(2026-09-30 결정).
DTC가 내세운 근거는 둘이다. 유효한 해가 드문 곳은 최적화가 더 잘 찾고, 모델이 틀리는 곳은 학습 정책이 더 잘 버틴다.
travplan에도 비슷한 모습이 있다. curb_ramp 레벨 3에서 RL 후학습한 Planner D 단독은 26/30, Guidance 단독은 29/30이다.
Guidance 경로를 후보로 넣으면 30/30이다(B.15.3, 폴백이 이긴 계획 42%). 다만 30 에피소드에서 몇 개 차이라 잡음 바닥(B.15.2) 안팎이다.
모델 불일치는 travplan이 두 길로 다룬다. rollout 모델에 지연을 넣고(TP-0150), 명목 모델 위 잔차를 GP로 배운다(TP-0068).
계획 가운데 무엇을 보여 줄지도 같은 질문이다. DTC는 몸통 궤적을 관측에서 빼고 발 디딤·착지 관절각·접촉 일정만 보여 줬다.
두 계획기가 같은 trot에서 비슷한 발 디딤 패턴을 냈다는 점과 함께, 저자들은 이것으로 학습 때 보지 못한 NMPC 계획기와도 재학습 없이 0.48 m 상자를 오른 것을 설명한다.
Playground의 학습 Controller(`TinyPolicy`, TP-0128)도 궤적이 아니라 경로 앞 네 점(0.5·1·2·3 m)을 본다.

학습 Controller를 계획기와 함께 학습할 때 DTC가 피한 함정이 둘이다.
- 게으른 추종. travplan 벤치마크는 Planner를 매 스텝(0.1 s) 다시 부른다(`SimConfig.replan_every = 1`). 학습 Controller를 이 루프에서 학습하면 기준이 늘 현재 상태에서 다시 시작해 추종이 쉬워진다.
  DTC의 처방은 학습 때 계획 갱신을 일정한 사건(착지)마다로 묶고, 배포 때만 최대 속도로 갱신하는 것이다.
  다만 배포 때 빠른 재계획의 이득은 작다. 갱신률을 1 Hz에서 50 Hz로 올려도 성공률은 1.4%p 올랐다.
  Planner D 선택기의 `keep_previous`는 계획 선택에서 계획끼리의 일관성을 지킨다. DTC의 일관성 보상은 계획이 바뀌지 않게 움직인 행동에 보상을 줘서 머뭇거림을 깨는 학습 장치다. 목적은 겹치지만 장치는 다르다.
- 참값 누수. `TinyPolicy`(TP-0128)는 지금 참값 지도에서 한 번 구한 Dijkstra 경로로 학습하고, Playground에서는 belief 지도에서 계획한 경로로 돈다(`--eval-belief`가 이 차이를 잰다).
  학습 때 지도 입력에만 belief 잡음을 넣으면, 정책이 참값에서 나온 경로를 보고 지도 오차를 되돌리는 법을 배울 수 있다. 배포에서는 경로도 같은 belief 지도에서 나오므로 이 보정이 깨진다.
  DTC처럼 경로 입력에도 같은 크기의 교란을 넣거나, 경로를 교란된 지도에서 다시 구해야 한다.

무엇을 넘길지에 대한 travplan 쪽 관찰도 하나 있다. Guidance 폴백의 첫 설계는 경로를 시간 인덱스 궤적으로 바꿔 넘겼고, 로봇은 경사로 아래에서 30 s 머물다 시간 초과됐다.
같은 경로를 시간 없이 경로 모드로 넘기자 MPPI가 팽창한 cost 지도의 한 칸(5 cm) 폭 자유 통로를 지났다(B.15.2). 시간 참조 항이 원인이라는 것은 추정이고, 항별로 재지는 않았다.

</details>

**ANYmal Parkour — 내비게이션 정책이 기술 다섯 개 가운데 하나와 국소 목표를 고른다**([arXiv:2306.14874](https://arxiv.org/abs/2306.14874), Hoeller·Rudin·Sako·Hutter, Science Robotics 9(88) 2024, [프로젝트](https://sites.google.com/leggedrobotics.com/agile-navigation)).
B.12.2의 Robot Parkour Learning(Zhuang 외)과는 다른 논문이다. 신경망 8개를 시뮬레이션에서만 학습해 실물 ANYmal D에 올렸고, 로봇은 점프·오르기·웅크리기가 섞인 연속 장애물을 최고 2 m/s로 지났다.
인식 모듈이 점군에서 가려진 장애물까지 3D로 복원하고, 5 Hz 내비게이션 정책이 기술 하나와 국소 목표(위치·방향·도달 시간)를 50 Hz 기술 정책에 넘긴다.
내비게이션 정책은 실제 기술 정책을 굴리며 학습해서 기술의 한계를 안다. 상자가 너무 높으면 직진 대신 돌아간다. 방법·보상 식·수치는 인식 문서 A.7.1 토글에 있다.

![ANYmal Parkour Fig. 1](https://arxiv.org/html/2306.14874v1/images/collage_nr.jpg)
*그림 — ANYmal Parkour (Fig. 1): ANYmal D가 탁자 밑을 웅크려 지나고, 팔레트 상자 사이를 뛰어 건너고, 상자를 기어오르거나 내려온다. 필요하면 무릎과 정강이로도 짚는다. 실내 장면에는 노란 안전 줄이 보이고, 맨 아래 세 장은 물가 잔디밭에서 한 실외 시험이다. 출처: [arXiv:2306.14874](https://arxiv.org/abs/2306.14874)*

<details markdown="1">
<summary>자세히: ANYmal Parkour에서 A.7.1에 없는 것</summary>

- **목표를 멀리 찍어 빨리 간다(II-B, IV-B3).** 손으로 짠 궤적은 장애물 가운데 같은 요지에 목표를 두어 느렸다. 학습한 내비게이션 정책은 목표를 더 멀리 두어 속도를 올렸고, 좁은 통로에서는 정밀한 발 디딤을 위해 목표를 조심스럽게 놓았다.
  손으로 짠 궤적은 지형을 바꿀 때마다 새로 짜야 해서 확장되지 않는다.
- **오를 때 더 일찍 돌아가는 이유(II-B, 그림 5).** 저자들은 상위 학습 때 넣은 외란이 오르기 기술에 더 크게 작용했기 때문으로 본다. 실물 시험은 상자 높이 0.75 m와 1.15 m에서 했다.
- **정적 장면만 학습했는데 바뀌는 장면에 대응했다(II).** 상자에서 떨어진 뒤 일어나 코스를 마쳤고, 바닥에서 크게 미끄러진 뒤에도 탁자를 지났다. 실행 중에 장애물을 끌어내도 곧바로 경로를 바꿨다.
  저자들은 모듈마다 반응이 빠르고, 믿음과 측정이 어긋나면 인식 모듈이 출력을 바로 고치기 때문이라고 본다. 기술 전환은 실물에서 매끄러워 눈에 띄지 않았다.
- **기술의 한계(II-A, 그림 4F, IV-B2).** 걷기 기술은 40° 짧은 비탈, 0.25 m 계단, 평지 2 m/s를 냈다. 다섯 기술 모두 학습 최대 난이도의 90%까지는 잘했다.
  그 위에서는 통로가 로봇 키보다 낮아지는 웅크리기가 가장 빨리 무너졌고, 걷기만 학습 범위 밖까지 유지됐다.
  학습 지형은 걷기가 계단 60%·비탈 20%·무작위 장애물 20%이고, 나머지 기술은 자기 장애물 80%·거친 지형 20%다.
- **실행 구성과 지연(II, II-C, S2, S6).** 깊이 카메라 여섯 대는 앞 둘, 뒤 둘, 좌우 하나씩이다. 보행과 내비게이션 정책은 온보드 컴퓨터의 한 노드에서 동기로 돌고, 인식은 Jetson Orin에서 비동기로 돈다.
  학습은 인식 지연을 0으로 가정했다. 실물에서는 RealSense 점군 지연(최대 250 ms)을 깊이 영상 직접 수신으로 25 ms까지 줄였다.
  그 뒤로는 비동기 인식의 지연이 성능에 영향을 주지 않았다고 원문은 적는다. 이 카메라 배치는 로봇 바로 아래가 사각이다. 센서 배치 문서 H.1이 다루는 근거리 사각과 같은 문제다.
- **출력 ablation의 지형 C(표 S6).** 시간 출력을 빼면 91.6%, 방향 출력을 빼면 94.6%, 둘 다 빼면 94.0%다(전체 97.6%). 지형 A·B 수치는 A.7.1에 있다.
- **계보.** 기술 정책의 학습 설정은 Rudin 2022(IROS)의 위치 기반 명령과 거의 같다. DTC와 한 뿌리다.
- **코드와 판본.** 공개 코드는 없다(leggedrobotics 조직 공개 저장소, 2026-10-06 확인). 프로젝트 페이지에 기술별 영상과 실물 영상이 있다. A.7.1과 이 토글의 수치는 arXiv v1(심사 중 판본)에서 읽었다.

**travplan에 주는 것.** B.15.5는 Planner D 후학습이 curb_ramp 레벨 3에서 멈춘 원인 후보로, 한 계획 시점의 후보(4 s 개루프 rollout)를 한 번씩 채점하는 보상을 봤다.
B.15.6에서는 경사로를 지나친 상태부터 시작한 DAgger로도 단독 도달이 늘지 않았다(23/30). 그래서 남은 가설은 관측 범위와 지평이다(TP-0145).
Parkour의 내비게이션 정책은 반대 형태의 보상을 쓴다. 보상은 남은 시간이 0이 되는 마지막 스텝에만 있고, 그때 목표 0.4 m 안이면 큰 보상을 받는다.
제시간에만 닿으면 돌아가는 길도 손해가 없다. 대가는 느린 수렴이다. 저자들은 목표를 처음엔 가깝게 두고 점점 멀리 옮기는 커리큘럼이 없으면 큰 장애물 앞에서 막혔다고 적었다.
이 마지막 스텝 보상(A.7.1에서 제안)은 TP-0145 재학습과 함께 볼 후보다. 소목표를 놓는 법도 다르다.
travplan의 Guidance 소목표는 경로 4 m 앞에 고정이고, Planner D 관측에서 3 m로 잘린다. 학습한 정책은 목표를 더 멀리 찍어 속도를 내고, 좁은 통로에서는 조심스럽게 찍었다.

</details>

**위 층이 넘기는 것.** 세 연구와 travplan이 위 층에서 아래 층으로 넘기는 것을 나란히 두면 이렇다.
마지막 행의 Watch Your Step(2026, B.16.3)은 DTC와 같은 발 디딤을 넘기지만, 밟을 목표가 아니라 정책이 지도를 읽을 위치로 쓴다.

| 연구 | 위 층이 넘기는 것 | 갱신 | 아래 층의 출력 |
|---|---|---|---|
| Miki 2022 | 몸통 속도 명령(장애물 코스 실험에서는 pure pursuit가 고정 경로를 따라 냄) | 정책 50 Hz | 관절 목표 |
| ANYmal Parkour | 기술 번호 하나와 국소 목표의 위치·방향·도달 시간 | 내비게이션 5 Hz, 기술 50 Hz | 관절 목표 |
| DTC | 목표 발 디딤 xy 넷, 착지 관절각, 접촉 상태, 위상 남은 시간, 기준 twist(몸통 궤적은 critic만) | 최적화 약 400 Hz(학습 때는 착지마다), 정책 50 Hz | 관절 목표 |
| travplan 벤치마크 | 경로 또는 시간 인덱스 궤적(`PlanResult.path`, `times`) | 매 스텝(0.1 s) | body twist(MPPI·NMPC·tracker) |
| travplan `TinyPolicy` | 경로 앞 네 점(0.5·1·2·3 m)과 남은 경로 길이 | 학습 때 경로 고정 | body twist |
| Watch Your Step(B.16.3) | 목표가 아니라 관측의 위치. 고유감각만 보는 FPM이 예측한 발 디딤 둘의 좌표와 그 둘레 7 × 7 높이(위 층은 속도 명령) | FPM과 정책 모두 50 Hz, FPM은 500 iteration마다 다시 학습 | 관절 목표 |

#### B.14.3 내비게이션과 Planner (2021–2026)

**RSL의 Planner 연구는 손으로 짠 비용을 로봇 자신의 경험으로 바꾸는 쪽으로 움직였다.** ArtPlanner는 이동 비용을 학습했고, WVN은 주행 경험에서 traversability를 배웠다.
ViPlanner는 비용 지도로 경로를 배웠고, FDM은 로봇이 실제로 어떻게 움직이고 언제 실패하는지를 배웠다.
SRU와 Path-conditioned RL은 지도 없는 학습 로컬 정책에 기억과 경로 문맥을 더했다. travplan의 TravNet, GP 잔차, Planner D가 각각 이 흐름의 한 자리에 있다.
WayTrace는 그 SRU 정책 위에 웹 지도와 VLM을 얹어, 도시의 도보 경로를 말 명령과 영상 위 궤적으로 따라가게 했다.

**ArtPlanner와 CERBERUS — 2021 DARPA SubT 결승에서 ANYmal C 네 대를 모두 안내한 로컬 Planner**([arXiv:2303.01420](https://arxiv.org/abs/2303.01420), Wellhausen·Hutter, Field Robotics 3, 2023, [코드](https://github.com/leggedrobotics/art_planner); 팀 개요 [arXiv:2207.04914](https://arxiv.org/abs/2207.04914), Tranzatto 외, Field Robotics 4, 2024; [CERBERUS 팀 논문](https://doi.org/10.1126/scirobotics.abp9742), Science Robotics 7(66) 2022).
ArtPlanner는 2021-09-23 DARPA SubT 결승 Prize Round에서 CERBERUS 팀의 ANYmal C 네 대를 모두 안내한 로컬 Planner다.
CERBERUS와 CSIRO Data61이 똑같이 23점을 얻었고, 마지막 점수를 더 일찍 보고한 쪽이 이기는 동점 규칙으로 CERBERUS가 우승했다(상금 200만 달러).
위층 탐사 Planner(GBPlanner2)는 좁은 틈을 지나도록 낙관적으로, ArtPlanner는 로봇 중심 높이 지도 위에서 보수적으로 튜닝했다.
ArtPlanner는 네 대를 합쳐 90분(로봇이 움직인 시간의 88.94%) 켜져 있었고, 그동안 계획 실패와 보행 실패가 없었다.
자세 검증과 간선 비용의 식은 B.12.2에, 가려진 칸을 virtual surface로 쓰는 규칙은 인식 문서 A.2b.7에 있다.

![CERBERUS 개요 Fig. 1](https://arxiv.org/html/2207.04914v1/pictures/cerberus_fr_2022_intro_fig_v8.png)
*그림 — CERBERUS 개요 (Fig. 1): DARPA SubT에 나간 CERBERUS 팀의 로봇들이다. 윗줄은 동굴과 지하철역 같은 지하 환경을 걷는 ANYmal C다. 아랫줄은 비행 로봇 RMF-Owl, Alpha Aerial Scout, Kolibri와 통신 중계용 유선 바퀴 로봇이다. 출처: [arXiv:2207.04914](https://arxiv.org/abs/2207.04914)*

<details markdown="1">
<summary>자세히: ArtPlanner의 결승 수치, 실패 사례, travplan에 주는 것</summary>

**결승 Prize Round.** 60분 동안 유물 40개를 찾는 경기였고, 보고는 45번까지 할 수 있었다. 종류가 맞고 위치가 5 m 안이면 1점이다.
23점은 모두 ANYmal C 네 대가 보낸 보고와 영상에서 나왔다. ANYmal C SubT는 탑재물을 포함해 55 kg이고, 계속 걸으면 80분을 간다.
네 대가 걸은 거리는 합 1,738 m다(CERBERUS 개요 Table 3). 가장 멀리 간 로봇이 687 m, 가장 짧게 간 로봇이 240 m다.
보행 속도는 Tunnel 회로 0.3 m/s와 Urban 회로 0.45 m/s를 거쳐 결승에서 0.7 m/s가 됐다. 1 m/s 넘게 걸을 수 있었지만 일부러 묶었다. 결승 동안 네 대 모두 한 번도 넘어지지 않았다.
'계획·보행 실패 0'은 ArtPlanner 범위의 말이다. ANYmal 1은 동적 장애물 때문에 남은 시간 내내 갇혔다.
전역 재배치 경로가 막히자 감시 모듈이 되돌아가기를 걸었고, 그 구간에는 통신이 없어 감독자가 멈추지 못했다. 저자들은 전역 재배치와 귀환이 동적 장애물을 고려하지 않았다고 적었다.

**구성.** 결승의 모든 런에서 네 대 모두에 배포됐다. 높이 지도는 로봇 중심 8 m × 8 m, 4 cm 해상도다.
위층 GBPlanner2는 20 cm 복셀 지도에서 정보 이득을 좇는다. ArtPlanner는 그 탐사 경로의 자세를 가장 먼 것부터 거꾸로 시도하며 0.5 Hz로 다시 계획한다.
지도가 바뀔 때마다 그래프를 새로 만든다. 노드 수, 간선 수, 샘플링 시간 가운데 하나가 상한에 닿으면 모든 간선의 이동 비용을 GPU에서 한 번에 추론한다.
위험이 문턱을 넘는 간선을 지운 뒤 A\*를 한 번 돈다. 그래서 계획 시간에 상한이 생겼다.
대가로 확률적 완전성(경로가 있으면 표본을 늘릴수록 찾을 확률이 1로 간다는 보장)을 포기했다. 추종은 pure pursuit PID, 보행은 Miki 2022의 단일 제어기다.

**계산 예산.** 새 경로를 2 s마다 내는 것이 목표였다. 실시간 한계는 최고 속도 0.9 m/s로 4 m 떨어진 지도 가장자리에 닿는 시간인 4.44 s다(운용 속도는 0.7 m/s였다).
샘플링 상한 2 s에 지도 처리와 비용 추론이 더해져, 결승 데이터 재생에서 최대 계획 시간은 4.65 s였다. 목표 시간 안에 든 계획은 75%이고, 실시간 한계를 넘은 것은 0.21 s 초과 한 번이다.
그래프를 유지하며 질의 때 간선을 검사하는 IROS 2021판은 질의 시간 중앙값이 빨랐다. 다만 그 중앙값은 샘플링 시간을 뺀 값이고, 더하면 ArtPlanner와 비슷하다.
이 판은 26.53 s 이상치를 냈고, 다른 기록에서는 더 긴 것도 있었다.

**결승 데이터 재생 비교(Table 1).** 결승 기록을 다시 틀어 같은 탐사 경로를 모든 방법에 넣었다. 충돌은 경로를 낸 시점의 지도로 검사했고, 몸통 상자는 10 cm 줄였다.
심한 충돌은 자세의 3분의 1 넘게 부딪친 경로다. 위험 문턱은 모두 0.5다.

| 방법 | 충돌 경로 | 심한 충돌 | 이동 위험 평균 | 이동 위험 95백분위 |
|---|---|---|---|---|
| ArtPlanner (결승 실주행) | 4.50% | 0.05% | 0.03 | 0.17 |
| ArtPlanner (재생) | 6.26% | 0.34% | 0.03 | 0.16 |
| 학습 비용 없음 (IROS 2021판) | 5.24% | 0.16% | 0.08 | 0.49 |
| 학습 비용만 쓴 Planner (Yang 2021) | 25.44% | 0.86% | 0.06 | 0.32 |
| 탐사 경로 그대로 | 10.93% | 2.44% | 0.12 | 0.74 |
| 탐사 경로 + 비용 최적화 | 37.17% | 1.70% | 0.05 | 0.24 |

이동 위험 열은 ArtPlanner가 최적화한 바로 그 비용망으로 쟀으므로 독립 지표가 아니다. 독립 지표인 충돌 경로 비율은 재생에서 학습 비용 없는 판보다 낮지 않았다(6.26% 대 5.24%).
학습 비용만 쓴 두 방법은 충돌 경로 비율이 높고, 그에 비해 심한 충돌은 적다. 저자들은 비용망 학습에서 원인을 찾는다. 목표에 닿기만 하면 환경을 스쳐도 실패로 세지 않았다.

**결승에서 생긴 일.**

- 동굴 큰 홀의 바위 경사로에서 도달 가능성 검사는 유효한 자세를 찾아 이었다. 위험 가지치기가 그 간선을 지웠다(Fig. 9). 저자들은 그러지 않았다면 로봇이 경사로를 오르려 했을 것으로 본다.
- 갈 수 있는 지형 위의 탐사 경로를 따르지 않은 곳은 지하철역으로 이어지는 계단 한 곳이다. 검증된 옛 비용망 가중치가 계단 위험을 높게 냈다. 계단을 잘 다루는 새 가중치는 시험이 덜 돼 쓰지 않았다.
- 처음 경로는 비계 기둥 오른쪽이었다. 로봇이 움직이기 시작할 때 새 경로가 왼쪽으로 바뀌었고, 로봇은 기둥에 너무 붙었다. 경로 발행부터 추종 시작까지의 지연은 최대 500 ms였다.
  가까워진 기둥은 높이 지도에서 사라졌다. 다음 경로는 다시 오른쪽으로 가서 로봇을 기둥에 걸었고, 그 뒤 경로는 모두 기둥을 관통했다. 로봇은 약 20초 뒤 옆으로 밀려 풀렸다.
  저자들은 원인으로 지연, 높이 지도 문제, 샘플링 계획의 매끄럽지 못함 셋을 든다. 보행 제어기가 강건해서 계속 갈 수 있었다고도 적었다.
- 낮은 천장에서 돌아온 LiDAR 점이 높이 지도에 가짜 벽을 세워 동굴 구간이 느려졌다. 멈추지는 않았다.
- Urban 구간에서 ANYmal 4는 공사용 고깔 두 개 사이의 좁은 틈을 만났다. ArtPlanner는 통과를 막았지만 위층에 알리지 못했고, 탐사 Planner가 같은 틈으로 여러 번 계획해 임무가 느려졌다.

![CERBERUS 개요 Fig. 12](https://arxiv.org/html/2207.04914v1/art_planner.png)
*그림 — CERBERUS 개요 (Fig. 12): Prize Round 동굴 구간에서 ArtPlanner가 본 지도다. 왼쪽은 자세 검증이다. 파란 몸통 상자는 어디에도 닿지 않아야 하고 빨간 다리 상자는 지면에 닿아야 하며, 검은 칸은 발을 디딜 수 없는 곳이다. 오른쪽은 학습 이동 비용(밝을수록 낮음)과 그 위에서 고른 경로다. 출처: [arXiv:2207.04914](https://arxiv.org/abs/2207.04914)*

![CERBERUS 개요 Fig. 31](https://arxiv.org/html/2207.04914v1/issues_cones.png)
*그림 — CERBERUS 개요 (Fig. 31): Urban 구간의 고깔 사건이다. 노란 화살표의 탐사 경로는 고깔 두 개 사이를 지나고, 초록 내비게이션 Planner 경로는 고깔 앞에서 멈춘다. 출처: [arXiv:2207.04914](https://arxiv.org/abs/2207.04914)*

![ArtPlanner Fig. 13](https://arxiv.org/html/2303.01420v1/path_follower.png)
*그림 — ArtPlanner (Fig. 13): 비계 기둥 사건이다. 위는 온보드 영상과, 경로를 계산한 시점(초록)과 추종을 시작한 시점(빨강)의 경로 차이다. 아래는 0–30 s의 시계열 여섯 칸으로, 경로가 기둥 양쪽을 오가다 기둥을 관통하게 된다. 출처: [arXiv:2303.01420](https://arxiv.org/abs/2303.01420)*

**한계.** 저자가 밝힌 것: 그래프를 매번 새로 만들어 확률적 완전성이 없다. 결승의 주된 문제는 2.5D 표현과 추종기의 상호작용이었다.
다음 방향으로 3D 표현, traversability를 아는 탐사 Planner(3D 이동 비용망), RL 셋을 꼽았다. 둘째는 탐사 Planner가 로봇이 못 따라갈 경로를 내는 일을 막으려는 것이다.
공개 코드는 BSD-3이고 ROS Noetic에서 시험했으며, 2023-08 이후 갱신이 없다.

**travplan에 주는 것.** 넷이다.
- 위층은 낙관적으로, 아래층은 보수적으로 나눈 구성이다. 고깔 사건은 그 사이에 되먹임이 없을 때 생긴다. travplan의 GuidancePlanner도 치명 띠에 붙은 한 칸 틈으로 경로를 내 Controller 여유와 부딪쳤다.
  TP-0118은 Dijkstra 가중치에 치명 거리 힌지를 더해 위층을 덜 낙관적으로 만들었다(선택 스택 `guidance_c`, 기본값은 그대로).
- 평가의 순환이다. Planner D 선택기에 실패 확률 머리를 붙일 때(이 소절의 FDM)는 그 머리가 아니라 차체 기준 `chassis_feasibility`(인식 문서 A.13.5)나 도달 수로 재야 한다.
- 발판 점수다. 공개 art_planner는 발판 점수 CNN을 따로 싣지 않고, elevation_mapping_cupy의 traversability 층을 문턱 0.15로 읽어 발 디딜 영역을 제한한다.
  이 층이 TP-0082에서 뜯어 본 120개 가중치 필터(Wellhausen·Hutter IROS 2021)다(인식 문서 A.13.5).
  travplan은 같은 가중치로 다시 세웠고(`representation/rsl_filter.py`), 실제 장면에서 배포본과 1.2e-07까지 일치한다. 비트 단위로 같지는 않다.
  결승 당시 가중치가 저장소 파일과 같은지는 확인하지 못했다.
- 기둥 사건이다. 지연, 근거리 사각, 재계획마다 지나갈 쪽이 뒤집히는 샘플링 계획이 겹친 실패다. travplan은 TP-0065에서 전면 스테레오 깊이로 LiDAR 근거리 사각을 메웠다.
  운동학 시뮬에는 층 사이 지연이 없고, 그 무작위화는 TP-0032로 남아 있다. 구동기 지연은 SwervePlant(τ 0.2 s)로 이미 있다.
  그 조건에서 지연을 아는 rollout(TP-0150)이 권장 L1 레벨 3의 치명을 55건에서 4건으로 줄였다(MPC 문서 M.3.22).
  표본을 매 주기 다시 뽑아 고르는 Planner D 선택기에는 재계획 사이 일관성이 필요하다. 직전 계획을 후보로 남기는 `keep_previous`가 그 장치다.

</details>

**WVN(Wild Visual Navigation) — 사람이 몇 분 몰아 준 주행에서 갈 수 있는 지형을 현장에서 배운다**([arXiv:2305.08510](https://arxiv.org/abs/2305.08510), Frey·Mattamala·Chebrolu·Cadena·Fallon·Hutter, RSS 2023, [코드](https://github.com/leggedrobotics/wild_visual_navigation); 확장판 [arXiv:2404.07110](https://arxiv.org/abs/2404.07110), Autonomous Robots 2025).
ETH Zürich와 Oxford가 함께 낸 연구다. 높은 풀과 덤불은 높이 지도에서 단단한 장애물처럼 솟는다. WVN은 카메라 영상으로 이 착시를 푼다.
고정한 DINO-ViT 특징 위의 작은 MLP를 주행하면서 학습하고, 명령 속도와 추정 속도의 차이를 라벨로 쓴다.
옥스퍼드 University Parks에서는 2분이 안 되는 시연 뒤 학습을 끄고 자갈 보도를 세 번(0.55 km, 0.5 km, 1.4 km) 따라갔다. 방법과 수식, 확장판의 결과는 인식 문서 A.7에 있다.

![WVN RSS 2023 Fig. 11](https://arxiv.org/html/2305.08510v2/images/park-footpath.jpg)
*그림 — WVN RSS 2023 (Fig. 11): 공원 자갈 보도를 2분이 안 되는 시연으로 배운 뒤 학습을 끄고 세 번(0.55 km, 0.5 km, 1.4 km) 따라간 궤적이다. 원은 교차로에서 방향을 잡아 준 작은 개입이고, 별은 진흙 풀밭을 길로 오인해 생긴 큰 개입이다. 오른쪽 사진은 성공 구간과 두 종류의 개입 장면이다. 출처: [arXiv:2305.08510](https://arxiv.org/abs/2305.08510)*

<details markdown="1">
<summary>자세히: WVN RSS 2023판의 수치와 travplan에 주는 것</summary>

- **보도 따라가기.** 전역 경로가 없었다. 목표는 로봇 앞 SDF(signed distance field)에서 장애물과 가장 먼 점을 계속 다시 고르는 'smart carrot'이었다.
  길 위에 머무는 행동은 시연으로 배운 시각 traversability에서만 나왔다. 보도 경계가 기하로는 구분되지 않는 곳이 많았다.
- **둘째 주행의 개입.** 둘째 주행은 낯섦을 덜 벌하고(재구성 신뢰도 배율 $k_\sigma$ 2에서 3) 허용 오탐률을 올린(FPR, false positive rate 0.15에서 0.3) 설정이었다.
  그래서 길과 닮은 진흙 풀밭을 길로 받아들였고, 큰 개입이 다섯 번 났다. 기본 설정으로 돈 셋째 주행(1.4 km)에서도 진흙 자리에서 큰 개입이 두 번 있었다.
  학습 스레드는 시연 뒤 껐으므로 주행 중 자기지도 신호는 바뀌지 않았다.
- **오프라인 정확도.** 평가는 원격 조종한 ANYmal C로 모은 세 환경(Hilly·Forest·Grass)에서 했다. 사람이 칠한 이진 라벨 기준 픽셀 정확도는 차례로 81.05%, 82.45%, 78.21%다(seed 5개의 Table III 값).
  무작위 초기화에서 200스텝 안에 좋은 성능에 닿았다. 영상 한 장이 학습 표본 100개(SLIC 조각)를 주기 때문이라고 저자들은 본다.
- **평가 라벨에 따라 순위가 뒤집힌다.** 사람 라벨로 재면 WVN이 가장 높다. 자기지도 라벨로 재면 '지나가지 않은 곳은 모두 못 감'으로 배운 방법들이 WVN보다 높다(Hilly 87.51·88.32 대 78.58).
  저자도 그 방법이 자기 라벨에는 잘 맞지만 실제 traversability를 반영하지 못한다고 적었다.
- **환경 간 전이.** 한 환경에서 배운 모델을 다른 환경에서 재면 대체로 떨어졌다. Grass로 배워 Forest에서 재면 73.22%로, Forest로 배운 모델(82.45%)보다 9.23%p 낮다(Table VI).
  반대로 Hilly로 배운 모델은 Grass에서 82.14%로 Grass 모델(78.21%)보다 높았다. 저자들은 같은 날 몇 km 안의 환경 사이에서도 성능이 떨어지므로 현장 적응이 필요하다고 본다.
- **백본과 속도.** 자기지도로 사전학습한 DINO-ViT와 DINO판 ResNet-50이, ImageNet으로 학습한 ResNet-50과 EfficientNet-B4보다 세 환경 모두에서 나았다(Table V).
  DINO-ViT는 파라미터 2,100만 개이고 Jetson Orin 추론은 17.0 ms다. 최적화하지 않은 Python 코드로 Orin에서 2.5 Hz로 돌았다.
- **코드.** MIT 라이선스이고, ANYmal과 바퀴 로봇 Jackal의 ROS 1 통합, Jackal 시뮬레이션 빠른 시작, elevation_mapping_cupy 통합이 들어 있다.

**travplan에 주는 것.** travplan의 TravNet 자기지도 학습(TP-0010, TP-0022, `representation/self_supervised.py`)은 WVN에서 밟은 칸만 라벨로 쓰는 발상을 가져왔다.
나머지는 다르다. 입력은 영상 특징이 아니라 기하 특징 넷(slope·step·rough·known)이다. 라벨은 자세·수직 가속도 proxy이고, 학습은 운동학 시뮬에서 오프라인으로 한다.
지나가지 않은 칸도 다르게 다룬다. travplan은 그 칸을 손실에서 빼고, WVN은 낯선 만큼 '못 감' 쪽으로 당긴다. 그 낯섦이 들어갈 자리는 `TravMap.SIGMA`다.
바퀴 로봇에서는 모듈 명령 속도와 오도메트리의 차이(슬립)가 WVN의 속도 오차 자리이고, Isaac 마찰 패치 실험(TP-0059)이 이 라벨을 쓸 곳이다.
보도 따라가기는 보도 배달의 문제를 그대로 보여 준다. 보도와 높이가 같은 잔디밭이나 흙길은 TravMap의 기하 채널로 가를 수 없고, 시각 채널(인식 문서 A.11)이 있어야 한다.
Jackal 통합이 그 시험의 가장 가까운 출발점이다. 진흙 개입의 교훈은 학습 요소가 낯선 곳의 cost를 낮추게 두면 겉모습이 비슷한 위험을 편하다고 읽는다는 것이다.
TP-0057에서 TravNet 잔차를 cost를 올리는 쪽으로만 허용한 것도 같은 판단이다. 환경을 바꾸면 9.23%p까지 떨어진다는 결과는 TravNet을 지형마다 다시 맞춰야 한다는 근거다.
순위 역전은 TravNet을 자기 proxy 라벨로 채점하지 않아야 한다는 근거다. 인식 A.13.5의 GT 순환과 같은 구조다.

</details>

**ViPlanner — 깊이와 의미 분할 영상으로 로컬 경로를 내고, 시뮬레이션만으로 배운 Planner가 취리히의 횡단보도를 건넜다**([arXiv:2310.00982](https://arxiv.org/abs/2310.00982), Roth·Nubert·Yang·Mittal·Hutter, ICRA 2024, [코드](https://github.com/leggedrobotics/viplanner), [프로젝트](https://leggedrobotics.github.io/viplanner.github.io/)).
iPlanner의 명령형 학습을 의미 비용 지도로 넓힌 Planner다(B.4b). 기하만 보면 계단은 벽이고, 보도와 도로는 같은 평면이다.
의미를 더하면 두 문제를 다룰 수 있고, 실물에서는 횡단보도와 계단 두 장면으로 정성적으로 보였다. 의미 분할망 Mask2Former는 취리히 실영상으로 미세 조정했다.
시뮬레이션에서 의미를 더하면 의미 비용은 줄었지만 목표 도달도 함께 줄었다(CARLA 95.91%에서 87.75%). 손실과 비용표는 B.4b 토글에 있다.

![ViPlanner Fig. 1](https://raw.githubusercontent.com/leggedrobotics/viplanner/main/assets/crosswalk.jpg)
*그림 — ViPlanner (Fig. 1): 취리히 도심에서 ANYmal이 횡단보도를 건너 보도를 따라간 실험이다. 왼쪽은 지나간 궤적, 계획 시점 A–D, 사람이 준 waypoint(파란 점)다. 오른쪽 윗줄은 각 시점의 ANYmal 사진이다. 가운데 줄은 의미 영상 위의 ViPlanner 경로이고, 아래 줄은 같은 시점 깊이 영상 위의 iPlanner 경로다. 출처: [ViPlanner 저장소](https://github.com/leggedrobotics/viplanner), [arXiv:2310.00982](https://arxiv.org/abs/2310.00982)*

<details markdown="1">
<summary>자세히: ViPlanner가 iPlanner 손실에서 바꾼 것과 시뮬레이션 수치</summary>

**구조와 학습.** 깊이 영상과 의미 영상을 ResNet-18 두 개로 따로 인코딩하고, 목표 임베딩과 이어 붙인다. 출력은 key point 경로와 그 경로의 충돌 확률이다.
충돌 확률이 0.5 이상인 경로는 실행하지 않는다. 의미 비용 지도는 학습 손실에만 쓰고, 배포 때 Planner는 영상만 본다.
학습 데이터는 Omniverse로 불러온 Matterport3D 실내 11곳, CARLA 도시 1곳(400 m × 400 m), 창고 3곳에서 뽑은 출발·목표 쌍 약 8만 개다. RTX 3090 한 장으로 약 6시간 학습했다.
실물 ANYmal에서는 Mask2Former가 약 3 Hz로 의미 영상을 내고, Planner는 Jetson Orin AGX에서 10 Hz로 돈다.

**손실에서 바꾼 셋.** 과제 손실은 iPlanner처럼 궤적 항과 충돌 확률 항(이진 교차 엔트로피)의 합이다(B.4b 토글). 궤적 항은 비용·목표·운동·높이 네 항의 가중합이다. 운동 항만 iPlanner와 같다.
비용 항은 경로 점 $\mathbf p_i$와 함께, 경로 법선 $\mathbf n_i$ 방향으로 로봇 폭 $w^R$만큼 떨어진 두 점에서도 비용 지도 $\tilde m$을 읽는다.

$$ \mathcal T^{\mathcal T} = \frac{1}{3n}\sum_{i=1}^{n}\Big[\tilde m(\mathbf p_i) + \tilde m(\mathbf p_i + w^R \mathbf n_i) + \tilde m(\mathbf p_i - w^R \mathbf n_i)\Big] $$

목표 항은 먼 목표의 영향을 줄이려고 로그를 씌운다. $\mathbf p_n$은 경로의 끝점, $\mathbf p^G$는 목표다.

$$ \mathcal T^{\mathcal G} = \log\big(\lVert \mathbf p_n - \mathbf p^G \rVert_2 + 1\big) $$

높이 항은 경로 점의 높이 $z_i$가 지면 $\tilde h$ 위 몸통 높이 $h^R$에 머물게 한다. 장애물을 위나 아래로 넘는 경로를 막는다.

$$ \mathcal T^{\mathcal H} = \frac{1}{n}\sum_{i=1}^{n}\big\lvert z_i - \tilde h(\mathbf p_i) - h^R \big\rvert $$

**비용 지도 다듬기.** 칸마다 메시의 의미 클래스로 비용(0–2)을 매기고, 가우시안 필터로 분류 오류를 지운다.
비용이 평평한 넓은 영역에도 기울기가 생기도록 가장 가까운 클래스 경계 쪽으로 부호 거리 기울기를 넣는다. 가장 싼 영역에서는 그 기울기를 뒤집어 경로를 복도 가운데로 민다.
마지막으로 가우시안 필터를 한 번 더 건다.

**시뮬레이션 비교(Table II).** 환경마다 무작위 출발·목표 쌍 500개를 썼고, 목표 0.5 m 안이면 도달이다. 의미 비용은 의미 비용 지도로 잰 경로 비용이다.

| 지표 | iPlanner | ViPlanner 기하만 | ViPlanner 기하+의미 |
|---|---|---|---|
| Matterport3D 도달 | 55.37% | 71.05% | 71.60% |
| CARLA 도달 | 79.59% | 95.91% | 87.75% |
| 창고 도달 | 86.56% | 88.72% | 85.58% |
| CARLA 의미 비용 | 1.17 | 1.06 | 0.69 |
| 창고 의미 비용 | 1.793 | 1.641 | 0.96 |

기하만 배운 판은 두 비용 지도 모두에서 iPlanner보다 손실이 낮고, Matterport3D와 CARLA 도달이 평균 16%p 높다. 저자는 손실 감소를 로봇 폭 항과 비용 지도 다듬기 덕으로 본다.
의미를 넣은 판은 의미 비용이 기하만 배운 판보다 평균 38.2% 낮다(CARLA 34.9%, 창고 41.5%). 논문의 38.02%는 비교 대상을 적지 않았는데, 이 비교의 평균(38.2%)과 가장 가깝다.
의미를 넣으면 도로와 작업 구역을 비싸게 보아 경로가 보수적이 되고, 충돌 확률이 문턱을 넘는 경로가 늘어 도달이 준다는 것이 저자 설명이다.

**실물.** 계단 장면(Fig. 5)에서 같은 영상에 대한 iPlanner의 첫 두 예측은 충돌 확률이 약 0.98로 문턱을 넘었다. 그대로 썼다면 로봇이 섰을 것이다. ViPlanner는 계단을 올랐다.

**한계.** 저자는 손으로 정한 클래스 비용을 없애는 것, 분할 오류에 대한 민감도를 재는 것, 장애물을 잊지 않도록 기억을 넣는 것을 다음 과제로 꼽았다.
우리가 보기에는 둘이 더 있다. 의미 비용 감소는 학습 손실을 만든 바로 그 지도로 쟀다. 실물 증거는 횡단보도와 계단 두 장면의 정성 결과다.

**travplan에 주는 것.** 보도 배달로봇에 가장 직접 닿는 것은 비용표다(B.4b). 보도와 횡단보도가 가장 싸고, 도로는 비싸지만 장애물은 아니다.
높이가 같은 보도와 도로를 TravMap의 기하 채널은 가르지 못하므로, 의미 채널을 더할 때(인식 문서 A.11) 이 표가 첫 초안이 된다.
CARLA와 창고에서는 의미를 넣자 비용과 함께 도달도 줄었다. 의미 채널을 넣는 변경은 도달 수와 GT cost를 함께 재야 한다.
의미 비용 감소는 학습 손실을 정의한 그 지도로 잰 값이라, travplan의 GT cost가 기하 추정기 자신이라는 순환(인식 문서 A.13.5)과 같은 구조다. 독립 성능으로 읽지 않는다.
LearnedPlanner의 `plan_loss`는 목표 거리를 로그 없이 쓰고, 로봇 폭은 손실이 아니라 지도에서 넣는다. TravMap 특징을 반폭 0.30 m만큼 팽창하기 때문이다(`representation/features.py`).
경로를 넓은 영역 가운데로 미는 비용 다듬기는 Guidance의 Dijkstra 가중치에 치명 거리 힌지를 더한 TP-0118과 목적이 같다.

</details>

**학습 전방 동역학 모델(FDM) — 높이 스캔과 최근 움직임을 보고, 이 명령열을 내면 5초 동안 어디로 가고 언제 실패할지를 예측해 MPPI에 넣는다**([arXiv:2504.19322](https://arxiv.org/abs/2504.19322), Roth·Frey·Cadena·Hutter, RSS 2025, [프로젝트](https://leggedrobotics.github.io/fdm.github.io/), [코드](https://github.com/leggedrobotics/fdm), BSD-3-Clause).
ViPlanner를 쓴 Pascal Roth가 1저자다. MPPI(배경 0.2)의 비용을 경사·턱·거칠기로 손으로 짜는 대신, 로봇과 그 보행 정책이 실제로 어떻게 움직이고 언제 실패하는지를 데이터로 배운다.
그러면 MPPI에 남는 보상은 목표까지의 거리와 실패 위험 두 항이다.

입력은 셋이다. 첫째는 로봇 둘레의 높이 스캔 한 장이다. 둘째는 0.05 s 간격 10스텝(0.5 s)의 자세와 proprioception 이력이다. 셋째는 앞으로 보낼 속도 명령 10개(0.5 s 간격으로 5 s)다.
머리는 둘이다. 하나는 명령과 실제 속도의 차이를 내고, 다른 하나는 스텝별 실패 확률을 낸다. 자세는 명령에 그 차이를 더한 속도를 적분해 얻는다.
시뮬 네 종류 환경에서 5 s 뒤 위치 오차는 2D LiDAR를 쓰는 앞선 FDM(Kim 2022, MPC 문서 M.1.3)보다 41%, 등속 가정보다 71% 작았다.
계단과 경사로가 있는 3D 환경의 MPPI 성공률은 73.8%로, Kim 2022 FDM(48.8%)과 손으로 짠 높이 지도 traversability(33.1%)를 앞섰다.

**travplan에 주는 의미.** ==FDM도 명령한 twist와 실제 twist의 차이를 배우는 잔차 모델이라, travplan의 GP 잔차(TP-0068)와 같은 자리를 채운다.==
명목 모델도 거의 같다. 명령한 twist가 그대로 실현된다고 보고 적분한다. travplan의 `SwerveModel`은 여기에 속도·가속 한계를 더했을 뿐이다.
처음 쓸 곳은 MPPI rollout이 아니라 Planner D 선택기다. FDM은 0.5 s 간격으로 5 s를 본다. Orin에서 명령열 2,048개를 한 번 추론하는 데 40.6 ms가 걸렸고, 탑재 계획은 7 Hz로 돈다.
travplan MPPI는 0.1 s마다 768개를 4 s 굴린다(배경 0.2). Planner D는 후보 16개만 채점하므로 부담이 작다.
학습 FDM 계획(TP-0126)에 더할 장치, 실패 라벨, GP 잔차와의 차이는 아래 토글 끝에 있다.

![FDM Fig. 1](https://media.githubusercontent.com/media/leggedrobotics/fdm/main/docs/overview.png)
*그림 — FDM (Fig. 1): (A) 옥상 테라스의 ANYmal과 후보 명령열 10개. 색은 보상이고(빨강 낮음, 파랑 높음), 목표에 가장 가까우면서 충돌하지 않는 경로가 가장 높다. 오른쪽 위는 실내외를 잇는 주행 경로와 waypoint이고, 그 아래는 FDM이 앞 자세와 위험을 예측하면 MPPI가 보상 최대 명령을 고르는 흐름이다. (B–E) 실내 실험실·복도와 옥상 정원에서의 계획 장면(초록이 고른 궤적). 출처: [GitHub leggedrobotics/fdm](https://github.com/leggedrobotics/fdm)*

![FDM Fig. 2](https://arxiv.org/html/2504.19322v2/overview_comp.png)
*그림 — FDM 학습 (Fig. 2): 시뮬(무작위 시간 상관 명령과 FDM 기반 계획기 명령)과 실물에서 모은 궤적을 재생 버퍼에 넣고 표본을 뽑는다. 상태·proprioception 이력은 GRU가, 높이 스캔은 합성곱 인코더가 읽는다. 명령 인코딩을 받는 예측 GRU의 출력에서 두 머리가 속도 보정(적분해 위치와 방향)과 실패 확률을 낸다. 출처: [arXiv:2504.19322](https://arxiv.org/abs/2504.19322)*

<details markdown="1">
<summary>자세히: FDM의 방법과 수식, 그리고 GP 잔차와의 차이</summary>

**풀려는 문제.** 샘플링 계획은 후보 명령열을 굴려 볼 동역학 모델과, 결과를 매길 비용이 필요하다.
보통 모델은 명령대로 움직인다는 단순 모델이고, 비용은 높이 지도에서 경사와 턱을 손으로 매긴 traversability다. 이 비용은 환경마다 다시 맞춰야 한다.
논문 그림 11이 그 예다. 높이 기반 휴리스틱(Wellhausen·Hutter)은 오를 수 있는 계단과 너무 가파른 경사로에 비슷한 점수를 준다.
앞선 학습 FDM(Kim 2022)은 2D LiDAR만 봐서 계단과 벽을 가르지 못했다. FDM은 높이 스캔과 proprioception 이력을 보고, 로봇과 그 보행 정책이 실제로 어떻게 움직이고 언제 실패하는지를 배운다.

**입력과 출력(표 I).** 높이 스캔 $h_t$, 상태·proprioception 이력 $s_{t-9:t}$, 명령열 $a_{t:t+9}$에서 앞 10스텝의 SE(2) 자세 $\tilde p$와 실패 확률 $\tilde r$을 낸다.

$$ (\tilde p_{t+1:t+10},\ \tilde r_{t+1:t+10}) = f_\theta(h_t,\ s_{t-9:t},\ a_{t:t+9}) $$

- 명령: 전진·횡·회전 속도 $a \in \mathbb R^3$ 10개, 0.5 s 간격.
- 이력: 0.05 s 간격 10스텝의 자세와 proprioception 일곱 가지다. 명령·중력 방향·몸체 선속도와 각속도·관절 위치와 속도·직전 관절 행동 둘이다.
  시뮬 표본에는 균등 잡음을 더한다(선속도 ±0.1, 각속도 ±0.2, 관절 속도 ±1.5 등).
- 높이 스캔 한 장: ±0.1 균등 잡음을 더하고, 빠진 조각을 만들고, 깊이 카메라에서 직선으로 보이지 않는 칸을 가린다.
  크기는 본문에 없다. 공개 코드 기본값은 0.1 m 해상도의 4.5 m × 5.9 m이고 로봇 앞으로 1.75 m 치우쳐 있다(`env_cfg_height.py`).

**잔차 구조.** 망은 자세를 바로 내지 않는다. 스텝마다 명령과 실제 속도의 차 $\Delta\tilde a_k$를 내고, 명령에 더한 속도를 등속으로 적분한다.
$\oplus$는 몸체 속도를 한 스텝 적분해 SE(2) 자세에 붙이는 연산이다.

$$ \hat a_k = a_k + \Delta\tilde a_k, \qquad \tilde p_{k+1} = \tilde p_k \oplus \hat a_k\, \Delta t_p, \qquad \Delta t_p = 0.5\ \mathrm{s} $$

**구조(부록 C, ANYmal 기준).** 이력 GRU는 2층, 은닉 64다. 높이 스캔 CNN은 합성곱 4층(채널 32·64·128·256)이다. 명령 MLP는 3차원을 16차원으로 바꾼다.
이력 GRU의 마지막 출력과 높이 CNN 특징을 이은 문맥 벡터를 매 스텝 명령 인코딩에 붙여 예측 GRU(2층·은닉 128)에 넣는다(부록 C의 입력 596차원과 공개 코드).
본문 §V-B는 이 문맥을 '초기 은닉 상태'라고 적어 부록과 어긋난다.
예측 GRU의 10스텝 잠재를 이어 붙인 1,280차원을 두 머리가 읽는다. 속도 보정 머리는 30개(10스텝 × 3)를 내고, 실패 머리는 10개에 시그모이드를 씌운다. 모두 116만 파라미터다.
공개 코드에는 논문에 없는 마찰 예측 머리(문맥 4차원)도 있다.

**손실.** 자세는 MSE(mean squared error)이고, 방향은 sin과 cos로 바꿔 잰다. 실패는 BCE(binary cross-entropy)다. 실패한 궤적의 정답 자세는 실패 순간에서 멈춘다.
실패를 예측한 스텝(위험이 $\delta_{risk}$보다 큼)에서는 예측 자세가 움직이지 않도록 정지 손실을 더한다.
공개 코드의 다단계 모델에는 예측 실패 확률이 문턱을 넘으면 보정 속도를 명령의 반대로 덮어 그 뒤 자세를 멈추는 `zero_collision_actions`도 있다. 정지 손실의 구조적 대안이다.

$$ \mathcal L = \epsilon_{pose}\,\mathcal L_{pose} + \epsilon_{risk}\,\mathcal L_{risk} + \epsilon_{stop}\,\mathcal L_{stop} $$

**데이터.** Isaac Lab 병렬 환경 1만 개에서 15라운드 동안 라운드마다 8만 샘플을 모은다. 모두 120만 샘플이다(우리 계산). 갱신은 8 에피소드씩, 배치 2,048, AdamW로 한다.
초반 명령은 선형·정규 시간 상관 무작위 열이다(부록 B). 후반에는 학습 중인 FDM으로 MPPI를 돌려 무작위 목표로 가는 명령도 섞는다. 계획기가 실제로 내는 명령 분포에 맞추기 위해서다.
지형은 넷으로 나뉜다(그림 10). 계단·경사로·벽·문이 섞인 타일 44%, 구조물 22%, 기둥 12%, 계단이 있는 미로 22%다.
위험한 조작이 일부러 들어가, 평가 데이터의 실패 비율은 50–60%다. 평지만 0.042%다.
실물은 Boxi 센서를 단 ANYmal을 사람이 몰아 포장로, 눈, 숲에서 모았다(GrandTour). 정답 자세는 RTK(real-time kinematic) GNSS 수신기 둘, IMU, 토털 스테이션을 Holistic Fusion으로 합쳐 얻었다.
시뮬로 학습한 모델에 이 실물 기록을 섞어 작은 학습률로 다듬는다.
실물 데이터에는 충돌이 없다. 학습은 RTX 4090 한 장으로 약 8시간이다. 실물 미세조정 데이터는 README 링크로 받을 수 있다.

**MPPI.** 이전 해에 가우시안 잡음을 더해 후보를 만들고, 보상으로 가중해 갱신한다.

$$ w_i = \frac{\exp\big((\mathcal R_i - \mathcal R_{\max})/\gamma\big)}{\sum_j \exp\big((\mathcal R_j - \mathcal R_{\max})/\gamma\big)}, \qquad \bar a \leftarrow \bar a + \sum_i w_i\, \delta a_i $$

$k$번 반복한 뒤 실행하는 것은 가중 평균이 아니라 보상이 가장 높은 후보다(그림 3). 보상은 두 항이다.

$$ \mathcal R = \lambda_{pose}\,\mathcal R_{pose} + \lambda_{risk}\,\mathcal R_{risk} $$

$\mathcal R_{pose}$는 끝 자세와 목표의 거리다. 거리가 $\delta_{pose}$ 안이면 거리 항에 $\lambda_{pull}$을 곱한다(식 14, 값은 논문에 없다).
공개 코드는 목표 0.3 m 안에서 끝 비용(위치 20과 방향 10의 가중합)을 ROS 설정 10, 시뮬 설정 기본 100으로 나눠, 목표 근처에서 끝나는 후보를 끌어당긴다.
$\mathcal R_{risk}$는 어느 스텝이든 실패 확률이 문턱 $\delta_{risk}$를 넘는 후보에 벌점 $\lambda_{risk}$를 준다. 실패 머리가 놓친 경우에 대비해 가장 가까운 후보 $q$개의 벌점도 더한다.
실험은 $q = 3$이다(부록 F). 공개 코드는 이웃을 xy 궤적 사이의 유클리드 거리로 고르고, 이웃 벌점을 그 거리로 나눠 더한다. 실물 ROS 계획기는 $q = 2$로 고정돼 있다.
논문은 보상과 비용의 부호 규약을 적지 않았다. 실물 ROS 설정은 후보 2,048개에 반복 1회다. 켜는 항은 목표 위치·방향 항, 목표 근처 보상, 고위험 벌점(100)뿐이다.
논문은 시뮬 실험의 후보 수를 적지 않았다. 설정 기본값은 512개이고, Kim 2022 기준선을 '절반(256)'으로 줄였다는 부록 F와 맞는다.

**결과 1: 예측(표 II).** 환경마다 5만 표본이고, 값은 마지막 스텝(5 s)의 위치 오차 평균(m)이다.

| 환경 | 등속 가정 | Kim 2022 | FDM | Kim 2022 F1 | FDM F1 | FDM 정확도 |
|---|---|---|---|---|---|---|
| 평지 | 0.32 | 0.45 | 0.13 | 0.17 | 0.10 | 98.3% |
| 2D | 1.33 | 0.37 | 0.28 | 0.86 | 0.90 | 89.1% |
| 2D-3D | 1.08 | 0.45 | 0.30 | 0.78 | 0.85 | 89.2% |
| 3D | 0.99 | 0.44 | 0.28 | 0.80 | 0.85 | 90.6% |

환경 평균으로 Kim 2022보다 41.28%, 등속 가정보다 70.57% 작다. Kim 2022는 재현율이 더 높고 정밀도가 낮다. 2D만 보니 계단과 벽을 함께 위험으로 본다.
평지의 실패는 드물어 FDM의 재현율이 9.8%에 그친다. 저자들은 그 실패를 시뮬 불안정 탓으로 본다.
입력 절제(표 V)에서는 높이 스캔을 빼면 위치 오차가 평균 110% 늘고 F1이 0.13 준다. proprioception을 빼도 둘 다 나빠진다. 과거 상태를 빼면 위치는 같고 F1만 최대 0.06 준다.
다만 표 V의 기준 행(평지 F1 0.37, 2D 정확도 91.43%)은 표 II와 달라, 절제는 다른 모델이나 평가로 잰 것이다. 그 수치는 그 실험 안에서만 비교한다.

**결과 2: 계획(표 III).**

| 지표 | FDM + MPPI | Kim 2022 + MPPI | 높이 휴리스틱 + MPPI |
|---|---|---|---|
| 2D 성공률 | 88.3% | 78.3% | 82.5% |
| 3D 성공률 | 73.8% | 48.8% | 33.1% |
| 3D 성공 경로 길이, 시간 | 3.93 m, 8.68 s | 7.20 m, 18.60 s | 4.41 m, 13.99 s |

Kim 2022는 3D에서 학습하면 충돌 예측을 믿을 수 없어 2D에서만 학습했다. MPPI 설정은 기준선마다 따로 맞췄다. Kim 2022는 후보를 256개로 줄이고 위험 가중을 10분의 1로 낮췄다.
2D·3D 평균 성공률은 81.0% 대 63.5%로, 초록의 27% 향상과 맞는다(우리 계산). 논문은 시행 수를 적지 않았다.
세 방법의 성공률이 모두 맞는 가장 작은 시행 수는 2D 120회, 3D 160회다(우리 역산). 이 시행 수라면 2D의 세 값은 서로 약 2 표준오차 안이라, 방법이 실제로 갈리는 곳은 3D다.
위험 항을 빼면(표 VI) 성공률은 2D 85.9%, 3D 69.2%로 조금 낮다. 다만 차이가 1 표준오차 안팎이라 약한 증거다.
경로 시간은 분명히 짧아진다(2D 7.73 s 대 9.23 s, 3D 5.74 s 대 8.68 s).

**결과 3: 로봇별 예측과 실물.** 로봇마다 따로 학습한 FDM은 같은 명령에 다른 궤적을 낸다(그림 7). 대상은 ANYmal, 바퀴 달린 ANYmal(AoW), 그리고 험지 정책과 토크를 아끼는 조용한 정책을 쓰는 Barry다.
AoW는 움직임 범위가 넓어 높이 스캔을 키웠고, 같은 명령에 가장 멀리 간다. 시뮬로만 학습한 모델도 실물에서 등속 가정보다 낫다.
실물 데이터로 다듬으면 평균 위치 오차가 숲 34.38%, 눈 30.55%, 포장로 30.30% 더 준다(그림 8). 실물 계획은 정성 시연(그림 1)뿐이고 성공률은 없다.

![FDM Fig. 9](https://arxiv.org/html/2504.19322v2/sim_plan_rewards_comp.png)
*그림 — FDM 계획 보상 (Fig. 9): 시뮬 다섯 장면(기둥, 오를 수 없는 경사로, 오를 수 없는 계단, 경사로와 벽, 계단과 벽)에서 후보 궤적의 전체 보상(위), 목표 보상(가운데), 위험 보상(아래). 빨강이 낮고 파랑이 높다. 위험 보상이 기둥과 오를 수 없는 경사로·계단으로 가는 후보를 낮추고, 오를 수 있는 계단은 남긴다. 출처: [arXiv:2504.19322](https://arxiv.org/abs/2504.19322)*

![FDM Fig. 7](https://arxiv.org/html/2504.19322v2/platform_comparison_comp.png)
*그림 — FDM 로봇별 예측 (Fig. 7): 같은 명령열을 로봇마다 따로 학습한 FDM에 넣은 예측이다. 왼쪽부터 ANYmal, 바퀴 달린 ANYmal(AoW), Barry의 강건 정책과 조용한 정책이고, 위 줄은 계단 앞 장면(a, b)을 확대한 것이다. AoW의 예측 궤적이 가장 멀리 간다. 출처: [arXiv:2504.19322](https://arxiv.org/abs/2504.19322)*

![FDM Fig. 8](https://arxiv.org/html/2504.19322v2/fine_tune_combined_violin_plot_with_img_comp.png)
*그림 — FDM 실물 평가 (Fig. 8): 도시, 숲, 눈에서 모은 ANYmal 주행 기록으로 잰 위치 오차(Step 4는 연한색, Step 9는 진한색). 각 칸 왼쪽부터 실물로 다듬은 모델, 시뮬로만 학습한 모델, 등속 가정이다. 시뮬 모델도 등속 가정보다 오차가 작고, 다듬으면 더 줄어든다. 출처: [arXiv:2504.19322](https://arxiv.org/abs/2504.19322)*

**한계.** 저자가 밝힌 것: 기하 도메인에 묶인다. FDM과 그 계획은 보행 정책의 능력을 넘지 못한다.
학습 범위 밖의 새 기하·지면(나선 계단·동굴·터널·얼음·깊은 진흙)에서는 예측이 틀릴 수 있다. 시뮬의 실패가 실물의 실패와 같지 않고, 실물 데이터에는 충돌 시연이 없다.
명령 범위와 시간 상관 같은 명령 분포는 여전히 손으로 맞춘다. MPPI 파라미터가 학습 설정보다 민감하다(부록 H). 사회 규범, 빠른 물체, 여러 사람은 시험하지 않았다.
불확실성은 다음 과제로 앙상블을 들었다.
우리가 보기에: 0.5 s 간격 예측이라 0.1 s 단위 제어에는 거칠다. 공개 코드의 기본 보행 정책은 논문이 쓴 Miki 2022 정책이 아니다(비공개).
최신 Isaac Lab에서는 로봇이 땅에 가라앉아 학습이 흔들린다고 README가 경고한다. 공개 코드는 계획할 때 계획 모드를 켜라고 안내하고, 그 모드는 횡 속도를 ±0.1 m/s로 좁힌다(`fdm/__init__.py`).
저자도 표본 공간을 비용 튜닝을 줄이는 핵심 설계로 꼽았다(부록 H). 전방향으로 움직이는 스워브에서는 이 손쉬운 길이 막힌다.

**travplan에 주는 것.** 본문의 명목 가정(명령한 twist가 그대로 실현된다)이 얼마나 비싼지는 TP-0150이 보였다.
MPPI rollout이 plant의 지연을 모르자 레벨 3 치명이 55였고, 1차 지연을 손으로 넣자 4가 됐다. FDM은 그런 지연과 미끄럼을 높이 스캔과 이력에서 배운다.
가져올 것은 둘이다. 첫째, 학습 FDM 계획(TP-0126)에 이 논문의 장치를 더한다. TP-0126은 Kim 2022의 구조(관측 인코더와 명령 LSTM)를 따르되 입력을 고도 패치로 잡았다.
더 가져올 것은 좌표 대신 속도 보정을 내고 적분하는 잔차 출력, 실패 뒤 자세를 멈추게 하는 정지 손실, 가까운 후보끼리 위험을 나눠 갖는 채점이다. 잔차 출력은 TP-0126이 MPC에 쓰려는 기구학 잔차와도 바로 맞는다.
둘째, 실패 라벨은 시뮬 판정에서 공짜로 나온다. 판정은 셋이다. 로봇 중심 GT cost 0.95 이상(지도 밖은 cost 1), roll 0.30 rad·pitch 0.35 rad 초과, 보행자 충돌이다. 코드는 `sim/kinematic_sim.py`와 `eval/runner.py`다.

**GP 잔차(TP-0068)와 같은 것, 다른 것.** GP 방식은 $x_{k+1} = f(x_k, u_k) + g(x_k, u_k)$에서 잔차 $g$의 평균과 분산을 내고, 분산으로 제약을 조인다(Controller 문서 E.5).
FDM도 명목 적분 위의 잔차다. 다른 점은 셋이다. 첫째, 조건이다.
travplan GP는 한 스텝 입력(명령·직전 twist·경사·거칠기)을 본다(`docs/design-gp-dynamics.md`). FDM은 높이 스캔 한 장과 0.5 s 이력을 보고 10스텝을 한꺼번에 낸다.
둘째, 불확실성의 뜻이다. GP는 잔차의 분산을 내고, FDM은 실패 사건의 확률을 낸다. 분산은 모델이 모른다는 뜻이고, 실패 확률은 모델이 알고 위험하다는 뜻이다.
가림으로 못 본 칸(TP-0047)은 앞쪽이고, 본 포트홀 가장자리는 뒤쪽이다. travplan에는 둘 다 필요하다.
셋째, 쓰는 자리다. GP 평균은 MPPI rollout에(TP-0120), 분산은 확률 제약에(TP-0076) 들어간다. FDM의 실패 확률은 후보 채점에 들어간다.

</details>

**SRU — 자기 운동을 입력으로 받아도 LSTM·GRU는 과거에 본 것을 지금 좌표로 옮기지 못하고, 원소별 곱 하나가 그것을 고친다**([arXiv:2506.05997](https://arxiv.org/abs/2506.05997), 원제 "Spatially-Enhanced Recurrent Memory for Long-Range Mapless Navigation via End-to-End Reinforcement Learning", Yang·Frivik·Hoeller·Wang·Cadena·Hutter, IJRR 45(11), 2026(온라인 2025-12), [프로젝트](https://michaelfyang.github.io/sru-project-website/), [코드](https://github.com/leggedrobotics/sru-pytorch-spatial-learning), [영상](https://www.youtube.com/watch?v=iG41e0yQIjg)).
iPlanner(B.4b)를 쓴 Fan Yang이 1저자다. 앞을 보는 스테레오 깊이 카메라 하나와 상대 목표만으로, 지도 없이 막다른 길을 되돌아 나오는 내비게이션 정책을 강화학습으로 끝에서 끝까지 배웠다.

먼저 작은 과제로 순환망의 약점을 보였다. 로봇이 움직이며 본 랜드마크를 마지막 로봇 좌표로 옮겨 말해야 하는 과제다.
LSTM·GRU·S4·Mamba는 모두 라벨은 맞혔지만 좌표는 옮기지 못했다(Fig. 1b).
SRU(spatially-enhanced recurrent unit)는 LSTM이나 GRU 후보 상태의 tanh 안에, 입력의 아핀 사상 $s_t$를 원소별로 곱한다. 동차 변환이 곱의 꼴이라는 데서 착안했다.
시뮬 미로·기둥·계단·구덩이 120개 환경 4,800 에피소드에서 성공률은 LSTM 63.5%, GRU 61.0%에서 SRU 78.9%로 올랐다.
실물은 RIVR의 보행 정책을 올린 Unitree B2W다. 실물 데이터로 다듬지 않고도 사무실의 막다른 곳 둘을 되돌아 나왔다.

**travplan에 주는 의미.** SRU의 공간 기억 실험이 지지하는 것은 '정합을 일반 순환망에 맡기지 말라'다. travplan은 그 정합을 오도메트리로 명시적으로 한다.
L1 매퍼는 로봇 중심 지도를 갱신마다 세계 고정 격자에 붙여 넣고(`perception/emap_mapper.py`), Planner D는 그 지도에서 로봇 방향으로 돌린 6.4 m 크롭을 받는다(`planners/learned/obs.py`).
다만 논문의 주 결과는 반대 방향이다. B.14.4 도시 내비의 명시 지도 방식(EMHP, explicit mapping and historical path)을 같은 조건으로 다시 학습해 맞대면, SRU 암묵 기억이 60.4% 대 78.3%로 이겼다.
그 기준선의 약점은 지도 자체가 아니라 고정 길이 위치 기록(약 20 m)과 국소 지도였다. travplan처럼 세계 고정 격자에 쌓는 지도와 맞댄 실험은 없다.
그래서 이 논문은 travplan의 지도 선택을 지지하지도 반박하지도 않는다. 기억이 필요해질 자리는 아래 토글 끝에 있다.

![SRU Fig. 1b](https://arxiv.org/html/2506.05997v2/figures/spatial_losses_revised.png)
*그림 — SRU 공간 기억 과제 (Fig. 1b): 랜드마크 좌표를 마지막 로봇 좌표로 옮겨 기억하는 손실(MSE). GRU, LSTM, S4, Mamba는 학습 끝까지 약 5–9에 머물고, SRU 셋(SRU-GRU, SRU-LSTM, SRU-Ours)은 0 가까이 내려간다. 라벨 순서를 기억하는 시간 과제(Fig. 1a)는 모든 망이 푼다. 출처: [arXiv:2506.05997](https://arxiv.org/abs/2506.05997)*

![SRU Fig. 17a](https://arxiv.org/html/2506.05997v2/traj_lee_an.png)
*그림 — SRU 실물 시험 (Fig. 17a): 지나갈 길 몇 곳을 막아 둔 사무실에서 Unitree B2W가 SRU 정책으로 출발점에서 목표까지 간 궤적(주황). A, B, C 순서로 지나며 막다른 곳 둘을 만나고 되돌아 나와 목표에 닿았다. A 구역의 막이는 처음에 두었다가 주행 중에 치웠다. 아래 사진은 각 구역의 로봇이다. 같은 조건의 LSTM 정책은 B와 C 사이를 맴돌았다(Fig. 17b). 출처: [arXiv:2506.05997](https://arxiv.org/abs/2506.05997)*

<details markdown="1">
<summary>자세히: SRU의 방법과 수식, 실험 결과</summary>

**풀려는 문제.** 끝에서 끝 강화학습 내비게이션은 지도를 따로 만들지 않고, 순환망의 은닉 상태에 과거 관측을 합친다.
고전 파이프라인은 같은 일을 동차 변환으로 한다. 과거 관측을 지금 로봇 좌표로 옮겨(정합) 한 지도에 쌓는다. 질문은 순환망이 이 정합을 스스로 배우느냐다.
저자들은 시간 기억(무엇을 어떤 순서로 봤나)과 공간 기억(본 것이 지금 어디 있나)을 나눠 쟀다. 일반 순환망은 앞의 것만 했다.

**공간·시간 기억 과제(부록 A).** 매 스텝 입력은 셋이다. 지금 로봇 좌표로 본 랜드마크 좌표 $l^i_t$, 이진 라벨 $c^i$, 직전 자세에서 지금 자세로의 변환 $M^{t-1}_t$다.
마지막 스텝에서 은닉 상태만으로 모든 랜드마크를 마지막 좌표로 옮겨 회귀하고(MSE), 라벨을 순서대로 맞힌다(BCE).
자기 운동은 이동 ±2 m, 회전 ±π에서, 랜드마크는 ±5 m에서 무작위로 뽑는다. NAdam으로 1,000 에폭을 학습했다. 라벨은 모든 망이 맞혔다.
좌표 손실은 학습 끝에 S4와 Mamba가 약 8.5, LSTM이 약 6, GRU가 약 5.2에 머물렀다. SRU 셋은 전체의 약 3분의 2 지점에서 0 가까이 내려갔다(그림 1b를 읽은 값).
나선 경로 예(그림 2)에서 LSTM은 먼저 본 랜드마크일수록 크게 틀렸고, S4와 Mamba는 더 나빴다.

**SRU.** LSTM의 후보 $g_t$ 계산에서 tanh 안에 입력의 아핀 사상 $s_t$를 원소별로 곱한다. 나머지 게이트는 그대로다.

$$ s_t = W_{xs}\, x_t + b_s, \qquad g_t = \tanh\big(s_t \odot (W_{xg}\, x_t + W_{hg}\, h_{t-1} + b_g)\big) $$

GRU판(SRU-GRU)은 후보 $\tilde h_t$의 tanh 안에 같은 곱을 넣는다. 최종판(SRU-Ours)은 SRU-LSTM에 게이트 포화를 줄이는 정제 게이트(Gu 외 2020)를 더했다.

$$ r_t = i_t \odot \big(1 - (1 - f_t)^2\big) + (1 - i_t) \odot f_t^2, \qquad c_t = r_t \odot c_{t-1} + (1 - r_t) \odot g_t $$

저자가 든 착안은 둘이다. 동차 변환 $p' = Rp + t$가 곱의 꼴이라는 점, 그리고 원소별 곱(star operation)이 망의 표현력을 키운다는 최근 결과다.
우리는 이것을 덧셈과 게이트만으로는 자기 운동과 기억한 좌표를 곱하는 상호작용을 만들기 어렵다는 뜻으로 해석한다.
실제 내비게이션 망에서는 proprioception(선속도·각속도·중력 방향·직전 행동)이 $M^{t-1}_t$ 대신 자기 운동을 알려 준다.

**내비게이션 망(그림 3).**
- 깊이 인코더: RegNet과 FPN(feature pyramid network)을 TartanAir 합성 깊이로 VAE(variational autoencoder) 자기 복원 사전학습하고 고정한다.
  모서리, 채움, 반올림 잡음을 넣는 병렬 스테레오 잡음 모형을 사전학습과 강화학습에 모두 쓴다.
- attention: self-attention이 특징 지도의 칸끼리 문맥을 섞는다. 이어서 cross-attention이 로봇 상태와 상대 목표를 질의로 써서 2D 특징 지도를 벡터 하나로 줄인다.
  이 벡터에 proprioception과 목표를 이어 SRU에 넣는다.
- 출력: 시간 일관 dropout을 단 MLP가 선속도와 각속도 명령을 5 Hz로 낸다.
- 관측: 깊이 카메라(수평 105°·수직 78°·최대 10 m), proprioception, 상대 목표다. 목표는 단위 방향과 거리의 로그로 바꿔 넣는다.
- 보행 정책: 논문은 시뮬 보행 제어기(50 Hz)로 Lee 2024(B.14.4)를 인용한다. 다만 표 1은 다른 로봇 모델에서 돌았고, 공개 시뮬은 로봇별 사전학습 보행 정책(AoW-D의 blind 정책, B2W 정책)을 따로 싣는다.

**학습.** Isaac Lab에서 PPO로 학습한다. critic만 360° 높이 스캔과 잡음 없는 관측을 보는 비대칭 actor-critic이다. 커리큘럼과 교사 증류는 쓰지 않았다.
actor 관측에는 속도와 목표의 잡음, 0–600 ms 지연을 무작위로 넣었다. 보상은 세 항이다.

$$ r_t = \alpha_1 r^{task}_t - \alpha_2 r^{reg}_t - \alpha_3 r^{pen}_t, \qquad r^{task}_t = \frac{\mathbb 1\big(t > T_{max} - T_r\ \lor\ \mathrm{random} < \delta_{check}\big)}{1 + \lVert p_t / \sigma \rVert_2} $$

과제 보상은 에피소드 마지막 $T_r$ = 2 s 동안에만 목표 거리로 준다($T_{max}$ = 60 s). 진행을 끝까지 미루는 꼼수를 막으려고, 작은 확률 $\delta_{check}$로 중간에도 확인한다.
정규화 항은 관성 필터한 행동과의 차이와 관절 가속을 벌하고, 벌점 항은 충돌과 기울기 초과를 벌한다. 정규화 기법도 둘 더 썼다.
DML(deep mutual learning)은 두 정책을 함께 PPO로 학습하며 KL로 서로를 증류한다. 시간 일관 dropout은 한 rollout 동안 같은 마스크를 쓰고, 학습 때도 그 마스크를 쓴다.
공간 기억은 시간 기억보다 늦게 배워진다(그림 1). 그래서 정규화 없이는 쉬운 시간 단서에 먼저 수렴한다는 것이 저자들의 설명이다.

**결과.** 시뮬 120개 환경, 4,800 에피소드의 성공률이다(표 1).

| 순환 유닛 | 미로 | 기둥 | 계단 | 구덩이 | 전체 |
|---|---|---|---|---|---|
| GRU | 68.1% | 73.6% | 35.7% | 66.7% | 61.0% |
| LSTM | 70.3% | 78.2% | 33.1% | 72.7% | 63.5% |
| SRU-GRU | 73.1% | 78.8% | 74.1% | 74.8% | 75.2% |
| SRU-LSTM | 75.9% | 76.7% | 79.3% | 74.1% | 76.5% |
| SRU-Ours | 76.0% | 81.0% | 82.8% | 75.6% | 78.9% |

- 초록의 23.5%는 SRU-Ours 하나의 향상이 아니다. SRU 세 변형의 평균 76.87%를 LSTM·GRU 평균 62.25%로 나눈 값 1.2348과 맞는다(우리 역산).
  원문 본문의 21.8%도 SRU-GRU·SRU-LSTM 평균을 같은 기준으로 나눈 값과 맞는다. SRU-Ours 단독은 LSTM 대비 24.3%, GRU 대비 29.3%다.
- 기준선 비교(표 2, 바퀴 달린 ANYmal 모델): 과거 프레임 4장을 쌓아 transformer로 읽는 GTRL이 38.2%, EMHP가 60.4%다.
  GTRL의 프레임 쌓기를 SRU로 바꾼 GTRL*는 66.3%, SRU 정책은 78.3%다. EMHP만 360° 높이 스캔을 받는다.
- 거리별(그림 10): 에피소드 60 s에서 EMHP는 30–40 m 약 76%에서 40–50 m 약 49%로 떨어진다. SRU는 20–50 m 구간에서 80%를 넘는다.
  120 s로 늘리면 EMHP의 40–50 m는 약 60%에 그치고, SRU는 120 m 가까이까지 약 70%를 지킨다(그림을 읽은 값). EMHP는 위치 기록이 약 20 m라 30 m 복도를 지나지 못하고 맴돌았다(그림 9).
  Lee 2024 본문은 위치 기록을 최대 10 m(0.5 m 간격 20점)로 적는다. 다시 학습할 때 설정을 바꾼 것인지는 확인하지 못했다.
- 절제: attention이 없으면 50.5%, GTRL식 attention이면 68.4%, 두 단계 attention이면 78.9%다(표 3).
  DML이 없으면 LSTM 61.8%, SRU 65.7%로 차이가 작다. DML이 있으면 63.5% 대 78.9%로 벌어진다(표 4). 시간 일관 dropout은 77.2%를 78.9%로 올렸다(표 5).
- 장면(그림 7): 구덩이 환경에서 LSTM 정책은 돌다가 시야 밖으로 나간 구덩이를 잊었다. travplan에서는 belief 지도가 그 기억을 맡는다.
- 시뮬과 실물의 차이: 실물 깊이의 특징과 시뮬 특징 분포 사이 Mahalanobis 거리 중앙값이 RL 영상으로만 학습한 인코더 1.15, 합성 대규모 사전학습 0.82, 잡음 모형까지 더하면 0.69다(그림 16).
- 실물(그림 17, 18): Unitree B2W에 ZED X 스테레오와 Jetson AGX Orin을 달았다. 상대 목표는 LiDAR-관성 오도메트리(DLIO)가 준다.
  사무실에서 SRU 정책은 막다른 곳 둘을 확인하고 목표에 닿았고, LSTM 정책은 막다른 곳 사이를 맴돌았다. 대학 본관 홀, 옥외 테라스, 숲에서는 목표마다 기억을 지우고 갔다가 돌아왔다.
  숲에서는 70 m 넘는 목표까지 100 m 넘게 갔다. 학습 때 시작과 목표 사이는 최대 30 m였다.

![SRU Fig. 3](https://arxiv.org/html/2506.05997v2/figures/attention_network_v2.png)
*그림 — SRU 내비게이션 망 (Fig. 3): 왼쪽은 깊이 영상으로 미리 학습해 고정한 인코더(RegNet과 FPN)다. 오른쪽에서 특징 지도에 self-attention을 걸고, 로봇 상태와 상대 목표를 질의로 cross-attention을 걸어 벡터 하나로 줄인 뒤 proprioception과 목표를 이어 SRU에 넣는다. SRU의 은닉 상태를 시간 일관 dropout을 단 MLP가 속도 명령으로 바꾼다. 출처: [arXiv:2506.05997](https://arxiv.org/abs/2506.05997)*

![SRU Fig. 10](https://arxiv.org/html/2506.05997v2/figures/success_rates_by_distance_revised.png)
*그림 — SRU 대 EMHP (Fig. 10): 이동 거리 구간별 성공률. EMHP(바퀴·다리 도시 내비의 위치 기록 방식)는 에피소드 60 s에서 40 m를 넘으면 크게 떨어지고, 120 s로 늘려도 40–50 m에서 약 60%다. SRU는 60 s에서 20–50 m 구간이 80%를 넘고, 120 s에서는 120 m 가까이까지 약 70%를 지킨다. 출처: [arXiv:2506.05997](https://arxiv.org/abs/2506.05997)*

**한계.** 저자가 밝힌 것: 순환 기억은 지수적으로 흐려진다. 여기서 장거리는 감지 반경(약 10 m)을 넘는 국소 탐색이다.
킬로미터나 몇 시간 단위의 내비게이션에는 전역 지도 같은 장치가 더 필요할 것이다. 은닉 상태에 무엇이 남는지는 모른다. SRU는 간단하고 실용적인 답일 뿐 유일하거나 최적인 답은 아니다.
우리가 보기에: 성공률은 모두 시뮬이고, 실물은 궤적 그림뿐이라 시행 수가 없다. 지도 없이 가도 상대 목표는 LiDAR-관성 오도메트리에서 오고, 루프 결합이 없어 궤적이 흐른다.
GRU는 학습이 불안정해 성공한 실행만 넣었고, 유닛마다 평균 수익이 가장 높은 모델을 골랐다.
공개 시뮬(`sru-navigation-sim`)은 논문과 설정이 다르다. 미로 생성에 커리큘럼을 쓰고 MDPO 과제를 먼저 내세운다. 논문은 커리큘럼 없이 PPO로 학습했다고 적었으므로, 재현할 때는 설정을 논문 쪽으로 맞춘다.

**travplan에 주는 것.** 기억이 필요해질 자리는 둘이다. 하나는 L1 belief로 Planner D를 다시 배울 때(TP-0055) 지도 잡음을 시간으로 거르는 것이다.
다른 하나는 알려진 한계인 센서 범위 밖 미관측 영역 탐색이다.
그때 순환 유닛은 SRU식으로 두고, 공개된 랜드마크 정합 과제(`sru-pytorch-spatial-learning`, MIT)를 폐루프 학습 전의 단위 시험으로 쓴다.
지도 없는 대조군(TP-0129, Controller 문서 E.12)과는 질문이 다르다. 그 정책은 지형 입력을 0으로 두고 목표 직선만 받았고, 스워브는 브라우저 평가에서 0/12였다.
SRU는 깊이로 보고 기억으로 쌓는다. 순환 기억을 붙일 때 바로 쓸 수 있는 것은 셋이다.
첫째는 공간 기억이 시간 기억보다 늦게 배워진다는 관찰과 그 대책(DML·시간 일관 dropout)이다. 둘째는 마지막 2 s에만 주는 과제 보상이고, 셋째는 critic만 높이 스캔을 보는 비대칭 구조다.

</details>

**Path-conditioned RL — 전역 경로 전체를 따라야 할 선이 아니라 참고할 문맥으로 받는 RL 로컬 정책**([arXiv:2603.13888](https://arxiv.org/abs/2603.13888), Haro·Richter·Yang·Cadena·Hutter, IROS 2026(프로젝트 페이지 기준), [코드](https://github.com/leggedrobotics/sru-path-aware-rl), [프로젝트](https://leggedrobotics.github.io/rl-path-following/)).
바로 앞 SRU 정책에 경로 인코더(파라미터 12,960개)를 더했고, 보상에는 경로 추종 항이 없다. 대신 최적 경로와 일부러 돌아가는 경로, 흔든 경로를 섞어 학습한다.
최적 경로를 받으면 SPL(success weighted by path length)이 0.7463에서 0.8165로 오르고, 나쁜 경로를 받으면 경로 없는 SRU와 같은 성적을 냈다.
실물은 발끝에 바퀴가 달린 Unitree B2W로, 처음 보는 대학 건물에서 약 93 m와 91 m를 갔다. 경로 인코딩과 보상의 식은 B.9 토글에 있다.

![Path-conditioned RL Fig. 6](https://arxiv.org/html/2603.13888v2/figures/real_world_test.png)
*그림 — Path-conditioned RL (Fig. 6): 발끝에 바퀴가 달린 Unitree B2W가 처음 보는 대학 건물에서 간 두 궤적(진한 빨강, 약 93 m와 91 m)이다. 파란 점열은 waypoint가 달린 참조 경로이고, 빨간 점선 화살표는 길이는 비슷하지만 계단이 더 많거나 막다른 다른 길이다. 사진 A–F는 궤적 위 지점에서 찍은 로봇이다. 출처: [arXiv:2603.13888](https://arxiv.org/abs/2603.13888)*

<details markdown="1">
<summary>자세히: Path-conditioned RL의 학습 설정, 절제 실험, travplan에 주는 것</summary>

![Path-conditioned RL Fig. 3b](https://arxiv.org/html/2603.13888v2/figures/test_hm_13.png)
*그림 — Path-conditioned RL (Fig. 3b): 50 m × 50 m 미로에서 최적이 아닌 참조 경로(파랑)를 준 장면이다. 경로를 받은 정책(진한 빨강, 100회)은 경로를 따라가다 왼쪽 위의 우회를 대각선으로 질러 간다. 경로 없는 SRU 기준선(초록)은 목표 쪽으로 곧장 가다 막다른 곳을 헤맨다. 출처: [arXiv:2603.13888](https://arxiv.org/abs/2603.13888)*

**구조.** 참조 경로는 waypoint 15개다. 점마다 방향 단위벡터와 정규화한 로그 거리로 4차원을 만든다.
self-attention과 학습 query의 cross-attention이 이를 요약하고, 그 결과를 SRU 출력 뒤에 붙인다. 경로 인코더의 파라미터는 12,960개로, actor 전체 176만 개의 1%가 안 된다.

**입력과 학습.** proprioception은 선속도, 각속도, 투영 중력, 직전 행동이고 각각 3차원이다. 깊이 영상은 40 × 64이고, 시야는 수평 105°와 수직 78°, 거리는 10 m까지다.
다 펴서 이으면 정책 입력은 값 2,636개다. 내비 정책이 5 Hz로 속도 명령을 내고, 따로 학습한 보행 정책이 50 Hz로 실행한다.
학습은 비대칭 actor-critic PPO이고, SRU 논문의 정규화 두 가지(시간 일관 dropout, DML)를 쓴다. 커리큘럼은 없고, 입력에 도메인 무작위화를 건다.
학습 경로는 PRM(probabilistic roadmap) 위 A\*의 최적 경로와, 우회점으로 끌리는 휴리스틱의 GBFS(greedy best-first search)가 만든 최적이 아닌 경로를 섞는다. waypoint마다 최대 1 m의 잡음도 더한다.
Isaac Lab에서 RTX 4090 한 장으로 39.5시간 동안 시뮬레이션 로봇 1,046대를 병렬로 굴려 학습했다. 학습 지형은 30 m × 30 m이고 에피소드는 최대 60 s다.
평가에서는 50 m × 50 m와 120 s로 늘렸고, 지형 75개에서 2,250 에피소드를 돌렸다.

**지름길 보상.** 한 스텝 동안 경로 위 진행률 $\Delta p$(%)가 문턱 $\epsilon$을 넘으면 그만큼 보상한다. 참조 경로의 불필요한 우회를 건너뛰는 행동을 직접 강화한다.

$$ r_t^{\text{shortcut}} = \Delta p \cdot \mathbf 1(\Delta p > \epsilon) $$

**평가 지표.** SR(success rate)은 성공률이다. SPL은 에피소드마다 성공 여부 $S_i$에 최적 경로 길이 $L_i$와 실제 길이 $l_i$의 비를 곱해 평균한다.

$$ \mathrm{SPL} = \frac{1}{N}\sum_{i=1}^{N} S_i \,\frac{L_i}{\max(l_i, L_i)} $$

**주 결과(Table I).** 경로 없는 SRU의 SR은 0.8320, SPL은 0.7463이다. 최적 경로를 주면 SR 0.8658, SPL 0.8165다.
잡음이 최대 2 m이고 최적보다 1.25–3.33배 긴 나쁜 경로를 주면 SR 0.8276, SPL 0.7427로 SRU와 같은 수준이다. 원문 본문의 'SPL 7.02% 증가'는 절대 차 0.0702다.

**학습 절차 절제(Table III).** 모두 나쁜 경로로 평가했고, 칸은 최적 경로 길이 구간별 SR이다.

| 학습 설정 | 0–10 m | 30–40 m | 60–70 m |
|---|---|---|---|
| 최적 경로만 (경로 추종형) | 0.6333 | 0.2472 | 0.0455 |
| 나쁜 경로, 잡음과 지름길 보상 없음 | 0.5393 | 0.4075 | 0.2778 |
| 나쁜 경로와 지름길 보상, 잡음 없음 | 0.2941 | 0.2423 | 0.1818 |
| 나쁜 경로와 잡음, 지름길 보상 없음 | 0.9231 | 0.8184 | 0.5417 |
| 전체 (나쁜 경로, 잡음, 지름길 보상) | 0.8947 | 0.8243 | 0.6957 |

잡음 없이 배운 세 정책은 모두 잡음 있는 경로에서 무너졌다. 지름길 보상이 없으면 짧은 구간은 조금 낫지만, 60–70 m 구간은 0.5417로 떨어진다.

**입력을 지우면(Fig. 5, 정성 결과).** 경로를 0으로 지우면 SRU처럼 탐색해서 목표에 닿는다. 깊이를 0으로 지우면 waypoint를 따라가고, 성공은 주로 짧고 덜 흔든 경로에서 나왔다.
Fig. 3(c)에서는 참조 경로가 막혀 있어도 정책이 더 탐색해 목표에 닿았다.

**실물.** 참조 경로는 거리 최소가 아니라 계단을 줄이도록 골랐다. 정책은 길이가 비슷하지만 계단이 많은 복도로 들어가지 않았다. 경로가 국소 관측이 못 보는 선호를 전달한 것이다.

**한계.** 저자가 밝힌 것은 둘이다. waypoint 수가 15개로 고정돼 수백 m 경로의 굽이를 다 담지 못한다.
경로를 얼마나 믿을지가 학습 경로 분포에 묶여 있고, 추론 때 좋은 경로와 나쁜 경로를 구별하지 못한다. 우리가 보기에는 실물 결과가 실내 두 궤적뿐이고 정량 비교가 없다.
코드는 서브모듈 셋을 묶은 메타 저장소이고, 메타 저장소에는 라이선스 표기가 없다.

**travplan에 주는 것.** Planner D는 Guidance 경로에서 4 m 앞의 점 하나만 소목표로 받고, 관측에서는 그 방향 3 m에서 자른다(`planners/guidance.py`, `planners/learned/obs.py`).
curb_ramp 레벨 3에서 경사로를 지나친 Planner D가 돌아오지 못하는 실패는 학습 데이터와 표본 수를 늘려도 남았다(TP-0143, B.15.6).
남은 가설은 관측과 지평이 좁다는 것이고, 둘을 넓혀 처음부터 다시 배우는 TP-0145는 사용자 결정을 기다린다. 이 논문은 다른 후보를 준다.
경로 전체를 작은 인코더로 넣으면 관측 밖으로 나간 경사로도 경로의 굽이로 남는다. 경로가 막혀 있어도 탐색해 닿은 결과는 미관측 칸 위의 Guidance 경로가 틀린 경우와 같다.
계단을 피하는 실물 결과처럼, 경사로 선호나 연석 회피 같은 선호도 경로로 전할 수 있다.
다만 belief 지도 위의 Guidance는 미관측 영역에서 틀릴 수 있다. 그래서 학습 절차까지 함께 가져와야 한다.
학습 경로에 최적 A\*, GBFS 우회, waypoint 잡음 1 m를 섞고, 지름길 보상을 둔다. 최적 경로만으로 배운 정책은 나쁜 경로를 받자 60–70 m 구간 성공률이 0.0455까지 떨어졌다.
지금의 TP-0078 폴백은 같은 Guidance 경로를 선택기의 후보 하나로만 쓴다.

</details>

**WayTrace — 웹 지도의 길 안내를 한 동작짜리 말 명령으로 바꾸고, 명령마다 카메라 영상 위에 길을 그려 RL 정책이 따르게 한다**([arXiv:2611.05129](https://arxiv.org/abs/2611.05129), Patel·Frey·Roth·Hutter·Cadena, 2026-11 프리프린트(IEEE 투고), [프로젝트](https://way-trace.github.io/)).
WVN의 Jonas Frey와 ViPlanner·FDM의 Pascal Roth가 공저자이고, 맨 아래 실행 층은 바로 앞 SRU의 점 목표 내비 정책이다.
풀려는 문제는 웹 지도가 주는 도보 경로를 도시에서 끝까지 따라가는 것이다. 경로도 GNSS 위치도 기하로 추종할 만큼 정확하지 않다.
그래서 경로를 한 동작짜리 명령(atomic command)의 열로 바꾼다. "교차로에서 왼쪽으로 돌아라", "오른쪽 벤치까지 걸어가라"처럼 지금 보이는 동작 하나만 말하고, 위치나 거리는 넣지 않는다.
층은 넷이다. 웹 지도가 경로와 길 안내를 미션마다 한 번 준다. 원격 서버의 기성 VLM(오케스트레이터)이 2초마다 지금 따를 명령을 고른다.
로봇에 올린 궤적 예측기가 그 명령의 길을 지금 영상 위의 점 열 개로 그린다. 깊이로 3D에 올린 길에서 4.5 m 앞 점(carrot)을 RL 정책이 5 Hz로 따른다.
GNSS는 경로의 몇 번째 단계인지만 고르고, 기하에는 쓰지 않는다.
시뮬레이션으로 만든 취리히 구시가의 미션 10개(4.68 km)에서 성공률은 83.3%였고, 비교한 기존 방법 여섯은 20% 이하였다.
GNSS 오차를 7 m RMS까지 흘려도 63%로 천천히 줄었다. 점 목표 기준선은 25% 아래로 떨어졌고, 횡단보도나 보도를 약 열 배 자주 벗어났다.
실물은 Unitree B2W로 취리히의 네 미션 2.35 km를 갔다. 도심 세 미션(248–426 m)은 개입 없이 마쳤고, 1.37 km 미션은 운영자가 명령을 두 번 바꿔 줬다.

**travplan에 주는 의미.** ==WayTrace는 "어느 길로 갈지"와 "그 길을 어떻게 지날지"를 말 명령 하나로 갈랐다. travplan은 둘 다 TravMap 위의 기하로 푼다.==
아래쪽 인터페이스는 같다. travplan의 Planner D는 Guidance 경로 4 m 앞의 점을 소목표로 받고(`planners/guidance.py`의 `lookahead_m`), WayTrace의 RL 정책은 4.5 m 앞 carrot을 받는다.
다른 것은 그 길의 출처다. WayTrace의 길은 영상의 의미(보도, 횡단보도, 갈림길)에서 나오고, travplan의 길은 경사·턱·거칠기 비용에서 나온다.
travplan의 지형 시나리오에는 도로와 횡단보도가 없어서, "보도를 벗어나지 않는다"는 규칙은 아직 재지 않는다. WayTrace의 횡단보도·도로 위반율은 실외 코스 지표(TP-0043)에 넣을 후보다.

![WayTrace Fig. 2](https://arxiv.org/html/2611.05129v1/fig_overview.png)
*그림 — WayTrace (Fig. 2): 실물 Snipes 미션의 한 결정에서 기록한 입력과 출력. (A) 웹 지도가 미션마다 한 번 경로와 길 안내를 주고, GNSS는 다음 단계와 그 거리만 고른다. (B) 원격 서버의 오케스트레이터 VLM이 2초마다 길 안내, 진행 방향을 위로 둔 위성 사진, 지난 15 m의 카메라 영상을 읽고 다음 명령을 답한다. (C) 로봇의 궤적 예측기가 그 명령, 1.8 m 간격의 과거 영상 다섯 장, 지금 영상, 오도메트리로 그린 지나온 길을 받아 목표점과 영상 위 점 열 개의 궤적을 낸다. (D) 스테레오 깊이로 궤적을 3D에 올리고, RL 내비 정책이 그 길의 4.5 m 앞 carrot을 따른다. 세 고리는 비동기로 돌고, 새 명령이나 궤적을 계산하는 동안 로봇은 앞의 길을 계속 간다. 출처: [arXiv:2611.05129](https://arxiv.org/abs/2611.05129)*

<details markdown="1">
<summary>자세히: WayTrace의 네 층과 학습 데이터, 실험 결과, 한계, travplan에 주는 것</summary>

**오케스트레이터.** 기성 VLM Qwen3.8-Flash-Next(FP8)를 미세 조정 없이 쓴다. H100 네 장의 원격 서버에서 한 결정에 약 1.3 s가 걸린다.
입력은 목적지, 경로 위치 20 m 안의 길 안내와 거리, 진행 방향을 위로 둔 폭 50 m 위성 사진(경로와 지나온 길을 그림), 지난 15 m의 카메라 영상 최대 다섯 장, 지금 명령이다.
답은 지금 명령을 유지하거나 새 명령 하나로 바꾸는 것이다. GNSS 위치는 다음 경로 단계와 그 대략의 거리를 고르는 데만 쓴다.
상용 모델과 바꿔 보면, 치명적 결정의 비율은 Qwen3.8-Flash-Next 5.1%, Gemini 3.8 Flash와 GPT-6 Sol 각 3.2%였다. 상용 모델은 한 번 부르는 데 3–5배 오래 걸렸다.

**궤적 예측기.** RynnBrain-9B에 LoRA(rank 64)를 달아 1.19M 표본으로 한 epoch 학습했다. 두 단계 모델의 학습에 GH200 16장으로 약 700 GPU 시간이 들었다.
입력은 1.8 m 간격의 과거 영상 다섯 장, 지금 영상, 지나온 길을 ±16 m 위에서 내려다본 448 × 448 지도, 명령이다. 출력은 목표점(명령한 길이 시야를 벗어나거나 가려지는 점)과 영상 좌표의 점 열 개다.
논문의 두 단계 모델은 목표점을 먼저 글자로 쓰고 궤적을 쓴다. 로봇에서는 이것을 MLP 머리(4096 → 1024 → 20)로 궤적을 한 번에 회귀하는 단일 호출 모델로 바꿨고, 같은 자료에서 뽑은 250k 표본으로 학습했다.
단일 호출 모델은 Jetson AGX Thor에서 FP8로 요청당 약 1.5 s이고, 사람 라벨 시험 세트(Human-Test)의 NaviTrace 점수 83.2로 두 단계 모델과 같은 수준이다.

**학습 데이터(1,190,594 표본).**
- 재구성한 보행(288k): Mapillary의 182개 도시 51,907개 영상열에서 갈림길·회전·직진 구간을 고른다. VGGT-Ω로 재구성하고 GNSS로 축척을 맞춘 뒤, 실제로 걸은 앞길을 모든 프레임에 투영한다. VLM이 명령을 쓰고, 다른 VLM이 앞뒤가 맞지 않는 에피소드를 거른다.
- 의도 조건 궤적(863k): 사람이 그린 궤적으로 단일 영상 교사를 학습한다. VLM이 한 영상에 명령 여럿을 쓰면 교사가 명령마다 궤적을 그리고, 재구성으로 뒤 프레임에 옮긴다. 걷지 않은 갈림길과 랜드마크로 가는 길이 여기서 나온다.
- 사람 라벨과 NaviTrace(B.6) 약 3,950개를 열 번 반복해 넣는다.
- 의도 조건 표본을 더할수록 Human-Test 점수가 79.3에서 83.3으로 꾸준히 올랐다(Fig. 8).

**실행 층.** 새 궤적은 1.5–3 s마다 나오고, 그사이 로봇은 움직이고 사람이 길에 들어올 수 있다. 궤적 예측기는 길을 고를 뿐 로봇 폭의 여유는 보지 않아서, 궤적이 기둥이나 세워 둔 자전거 옆을 스칠 수 있다.
그래서 궤적을 개루프로 따르지 않는다. 점마다 5 × 5 창의 중앙 깊이(0.3–25 m)로 3D에 올린다. 깊이가 없으면 바닥 평면과의 교점을 쓴다.
점 둘레 15 × 15 화소에 평면을 맞춰, 잔차가 0.12 m를 넘거나 법선이 40° 넘게 기울거나 바닥 높이와 0.4 m(거리 1 m마다 0.03 m 더) 넘게 다르면 버린다.
오도메트리 좌표에 고정한 길에서 관측된 걸을 수 있는 앞부분만 남기고, 4.5 m 앞 carrot을 SRU 내비 정책(Yang 외, IJRR 2026)의 점 목표로 준다.
정책은 깊이 영상과 로봇 속도로 장애물을 피하며 5 Hz로 속도를 낸다. 새 궤적은 명령이 바뀌거나, 3 m를 가거나, 궤적의 40%를 지나거나, 5 s가 지나면 요청한다.
실물에서는 이 RL 정책만 실물 로봇용으로 다시 학습했고, 나머지 모델·프롬프트·변수는 시뮬과 같다. 최고 속도는 1.3 m/s로 막았다.

**시뮬레이션 벤치마크.** 스위스 연방 지리 자료, OpenStreetMap, 거리 영상으로 취리히 구시가 0.91 km²를 Isaac Sim 5.0에 재구성했다(횡단보도 123곳). 로봇은 시뮬 B2W다.
미션은 10개(152–864 m, 합 4.68 km)이고, 갈림길 회전 14, 갈래 2, 도로 건너기 14를 담는다. 방법마다 미션당 세 번(seed 3) 돌렸다.

**결과 1: 완전한 GNSS에서의 성공률(Table I).**

| 방법 | 길 안내 | 아래 층 | 성공률 |
|---|---|---|---|
| CityWalker | GNSS waypoint | 공개 정책 | 20.0% |
| VAMOS | GNSS waypoint | 공개 정책 | 13.3% |
| OmniVLA | GNSS waypoint | 공개 정책 | 0.0% |
| TIC-VLA | 조정한 오라클 명령 | 공개 정책 | 6.7% |
| Foresight | 조정한 오라클 명령 | 경로 → RL 정책 | 3.3% |
| VENTURA | 조정한 오라클 명령 | 경로 → RL 정책 | 6.7% |
| **WayTrace** | 오케스트레이터 VLM | 궤적 → RL 정책 | **83.3%** |

- 점 목표 방법은 주로 보도의 장애물 앞에서 멈추거나 넘어져 실패했다. 가장 흔한 실패 자리는 강둑이었다.
- 언어 조건 방법들은 WayTrace의 오케스트레이터로는 한 미션도 마치지 못해, 정해진 자리에서 명령을 주는 오라클을 방법마다 조정해 줬다. 그래도 7% 이하였다.
- WayTrace의 오케스트레이터를 같은 오라클로 바꾸면 83.3%에서 90.0%로 올랐다. 나머지 실패는 궤적 예측기와 실행 층의 몫이다.

**결과 2: GNSS 잡음(Fig. 5, 부록 표).** 같은 아래 층(WayTrace의 들어올림과 RL 정책)에 CityWalker와 VAMOS를 얹어 비교했다. 아래는 완전한 GNSS의 값이다.

| 방법 | 성공률 | 횡단보도 위반 | 도로 위반 |
|---|---|---|---|
| CityWalker + RL 정책 | 36.7% | 54.8% | 7.58% |
| VAMOS + RL 정책 | 63.3% | 31.8% | 1.84% |
| WayTrace | 83.3% | 2.2% | 0.82% |

- 두 기준선은 거의 멈추거나 넘어지지 않았지만, GNSS waypoint는 횡단보도가 어디인지 알려 주지 않아 횡단보도 밖에서 도로를 건넜다.
- 2·5·7 m RMS의 흐르는 GNSS 오차를 넣으면 두 기준선은 7 m에서 23.3%와 10.0%로 떨어졌다. 밀린 waypoint를 따라 연석·강둑에서 넘어지거나, 목적지 앞뒤에서 멈췄다.
- WayTrace는 83.3%에서 63.3%로 줄었고, 모든 잡음 수준에서 횡단보도 위반 6% 미만, 도로 위반 1% 미만이었다.

**결과 3: 개루프 궤적 예측(Table III).** Human-Test(332장에 사람이 그린 궤적 953개)에서 NaviTrace 점수는 WayTrace 83.2, CityWalker 57.0, VAMOS 56.6(두 값은 WayTrace가 예측한 목표점을 받았다), Foresight 50.5, VENTURA 45.2, TIC-VLA 22.6이다.
회전 방향을 맞힌 비율은 WayTrace 97.9%였다. TIC-VLA, Foresight, VENTURA는 회전의 4분의 1에서 3분의 1을 반대쪽으로 골랐다.
과거 영상의 효과는 폐루프에서 컸다. 명령 하나짜리 에피소드 50개(seed 3)에서 과거 영상이 있으면 94.7%, 지금 영상만 보면 74.7%였다. 차이는 회전을 마친 뒤에도 계속 도는 실패에서 나왔다.

**결과 4: 실물(Table II).** 모두 취리히이고, 경로는 웹 지도에서 받았다.

| 미션 | 구간 | 길이 | 평균 속도 | 명령 수 | 개입 | 자율 비율 |
|---|---|---|---|---|---|---|
| Starbucks | 도심, 계단, 횡단보도, 트램 선로, 공사장 | 426 m | 1.12 m/s | 26 | 0 | 100% |
| Snipes | 도심, 붐비는 거리, 공사장, 횡단보도 | 248 m | 1.01 m/s | 13 | 0 | 100% |
| Dieci | 도심, 보행교, 트램 건널목, 붐비는 거리 | 312 m | 1.11 m/s | 19 | 0 | 100% |
| Mendokoro | 시골길, 캠퍼스 도로, 들길, 숲길, 광장, 경사로 | 1,368 m | 1.19 m/s | 21 | 2 | 97.2% |

- Starbucks 미션에서 한 트램 건널목은 운영자가 트램을 확인하려고 로봇을 잠시 세웠다. 명령과 길은 바꾸지 않아 개입으로 세지 않았다.
- 위치 추정이 경로에서 12.7 m까지 벗어난 채 횡단보도에 다가간 장면에서도, 로봇은 카메라 영상의 문맥으로 얼룩말 무늬 위를 건넜다.
- Mendokoro의 개입 두 번은 모두 운영자가 명령을 다른 말 명령으로 바꾼 것이다(원격 조종 아님). 회전을 마친 뒤에도 오케스트레이터가 직진 명령으로 돌아오지 않았다.

![WayTrace Fig. 6](https://arxiv.org/html/2611.05129v1/fig_realworld.png)
*그림 — WayTrace (Fig. 6): 취리히의 실물 미션 셋. 왼쪽은 계획 경로, 실제로 간 길, 오케스트레이터가 새 명령을 낸 자리, 운영자가 명령을 바꾼 자리다. 오른쪽은 미션마다 세 순간의 로봇 카메라 영상, 예측한 궤적(작은 그림), 실행한 명령이다. 출처: [arXiv:2611.05129](https://arxiv.org/abs/2611.05129)*

**한계.** 저자가 밝힌 것:
- 오케스트레이터가 실패의 큰 몫이다. 회전을 너무 이르거나 늦게 내고, 좁거나 아직 보이지 않는 길에서 다른 갈림길을 고르고, 회전 뒤 직진으로 돌아오지 않는다. 영상보다 글로 받은 다음 동작까지의 거리를 더 믿는 경향이 있는데, 그 거리가 GNSS 오차를 물려받는다.
- 명령은 그 영상을 찍고 약 3 s 뒤에 효력이 생겨 좁은 입구를 놓칠 수 있다. 궤적 예측기는 약 9 m의 과거와 앞 카메라만 본다.
- 트램이나 빨간불 같은 안전 반응은 아직 못 한다. 지연이 줄면 1.3 m/s 상한도 올릴 수 있다고 봤다.
- 시뮬에는 차량과 보행자가 없고, 지표는 보행 규칙 준수만 재고 교통과의 상호작용은 재지 않는다. 실물 미션은 기준선 없는 정성 시연이다.
- 원격 서버 연결과 웹 지도의 품질에 기댄다. GNSS가 오래 끊기면 다음 동작까지의 거리가 낡는다.

우리가 보기에:
- 원문은 시뮬 환경, 벤치마크, 데이터, 모델, 코드의 공개를 약속했지만(Sec. I), 프로젝트 페이지와 arXiv에 아직 링크가 없다. 궤적 예측기 데모는 "곧 공개"로 적혀 있다(2026-12-10 확인).
- 실물 표는 미션마다 한 줄이고, 같은 경로를 몇 번 갔는지와 실패한 시도는 적지 않았다.
- 기준선은 모두 다른 로봇과 자료로 학습된 공개 모델이다. 같은 RL 아래 층을 얹은 비교(결과 2)가 경로 예측끼리의 더 공정한 비교다.

**travplan에 주는 것.**
- 경로 출처와 실행의 분리. travplan의 Guidance 경로는 belief TravMap 위 Dijkstra라 기하 비용만 본다. 보도·횡단보도 같은 의미는 TravMap 8채널에 없다.
  ViPlanner(위)가 의미를 비용표로 넣었다면, WayTrace는 의미를 길 자체로 넣었다. 실물 보도로 갈 때 Guidance 위에 둘 수 있는 층이다.
- 위치 오차에 대한 태도. GNSS로 다음 단계만 고르고 기하는 영상에서 얻으니 7 m RMS에서도 63%를 지켰다.
  travplan의 자세 오차(TP-0032, `LatencyConfig`)는 지도에 대한 백색 잡음과 random-walk 표류이고, 목적지와 전역 경로가 수 m 어긋나는 경우는 아직 없다. 실외로 가면 이 오차를 따로 넣어 재야 한다.
- 평가 지표. "목적지에 닿았나"와 따로 "횡단보도·도로로 벗어났나"를 세었고, 점 목표 기준선은 완전한 GNSS에서도 횡단보도의 32–55%에서 벗어났다.
  성공률만으로는 이 차이가 보이지 않는다. TP-0043의 실외 코스 지표에 보도 이탈 횟수를 넣을 근거다.
- 비동기 계층과 지연. 오케스트레이터는 2 s, 궤적 예측기는 1.5–3 s마다 답하고, 아래 RL 정책은 5 Hz로 앞 길을 계속 따른다. travplan의 느린 Planner와 빠른 Controller의 나눔과 같다.
  명령은 약 3 s 늦게 효력이 생기므로, 지연을 아는 rollout(TP-0150)처럼 실행 층이 그 지연을 메워야 한다.

</details>

**ROAM — VLM이 매긴 의미 위험을 높이 지도의 층으로 넣고, RL 내비 정책과 보행 정책이 그 층을 함께 본다**([arXiv:2611.25215](https://arxiv.org/abs/2611.25215),
Science Robotics, Miki·Schmid·Patel·Tuna·Richter·Nubert·Lee·Müller·Hutter, [프로젝트](https://roam-hiking.github.io), [코드](https://github.com/leggedrobotics/roam)).
arXiv에는 2026-11-18에 처음 올라왔다. 게재본의 발행일과 코드 저장소의 내용은 확인하지 못했다. 현장 실험은 2024년 여름에 했다.
==VLM은 경로를 내지 않고 무엇이 위험한지만 말하고, 그 말을 지도 층으로 바꾸면 RL 정책이 그대로 쓸 수 있다.==

**동작 방식.** 약 10 s마다 앞뒤 카메라 영상을 클라우드 VLM(gpt-4-vision-preview)에 보낸다. VLM은 보이는 물체와 지형의 이름에 위험, 밟을 수 있음, 선호 영역 값을 붙인 목록을 돌려준다.
개방 어휘 분할 모델이 이 이름들로 영상을 6 Hz로 칠하고, 픽셀값은 이름별 확률로 가중한 값이 된다. 이 위험 영상을 2.5D 높이 지도(20 Hz)에 위험, 밟을 수 있음, 선호 층으로 투영한다.
RL 로컬 내비 정책(10 Hz)은 높이 지도와 위험·선호 층을 관측으로 받아 속도 명령을 낸다. RL 보행 정책(50 Hz)은 밟을 수 있음 층을 보고 발 디딤을 고른다. 로봇은 ANYmal D다.

**결과.** 체르마트 10.1 km 하이킹(고도 차 1,220 m)에서 시간 기준 자율 비율은 96.7 %였고, 공사 구간에서 개입이 두 번 있었다. Seealpsee 2.38 km에서는 97.5 %였다.
저자는 두 하이킹의 개입 다섯 번 가운데 넷을 분할 오류, 하나를 물리 요인으로 분류했다. VLM의 의미 판단이나 RL 정책이 주된 원인인 개입은 없었다.
바닥에 누운 마네킹 실험(조건당 10회)에서는 고정 자세일 때 매번 피해 목표에 닿았다. 자세를 무작위로 바꾸면 30 %에서 다리 같은 얇은 부분을 살짝 쳤다. 현장 실험은 방법마다 한 번씩이라 기준선 비교는 정성적이다.

**travplan에 주는 의미.** ROAM의 구조는 TravMap에 채널을 더하는 것과 같다. 위험을 경로로 바꾸는 일은 VLM이 아니라 지도를 보는 정책이 한다. 그래서 VLM이 10 s에 한 번 답해도 내비는 10 Hz로 돈다.
travplan에 옮기면 VLM 의미 위험은 TravMap cost에 더하는 항이 되고, 보도와 잔디 같은 선호 층은 Guidance의 비용표가 된다(위 ViPlanner의 비용표와 같은 자리).
개입의 주원인이 분할 오류였다는 결과가 중요하다. 의미 층은 기하 층을 덮어쓰지 않고 더하기만 해야 하고, 치명 셀 판정은 기하로만 한다. 그래야 분할이 틀려도 포트홀로 들어가지 않는다.
같은 연구실의 WayTrace(위)도 VLM을 위층에, 학습한 RL 내비 정책을 아래층에 두는 같은 짜임이다.

![ROAM Fig. 1](https://arxiv.org/html/2611.25215v1/fig1-overview.png)
*그림 — ROAM (Fig. 1): 카메라 영상에서 VLM과 개방 어휘 분할을 거쳐 위험 층을 높이 지도에 얹고, RL 내비 정책과 보행 정책이 그 지도를 본다. 출처: [arXiv:2611.25215](https://arxiv.org/abs/2611.25215)*

#### B.14.4 바퀴·다리 로봇과 상용화 (2018–2026)

**바퀴 달린 ANYmal 연구는 Controller 세 가지를 거쳐 모의 배송 임무까지 갔다**(Marko Bjelonic 박사 논문 [Diss. ETH 27527](https://doi.org/10.3929/ethz-b-000515694), 2021; [Science Robotics 2024](https://arxiv.org/abs/2405.01792)).
RSL은 2017년 ANYmal에 수동 바퀴를, 2018년 구동 바퀴를 달았다. 구동 바퀴를 단 뒤의 Controller는 세 가지다. ZMP(zero-moment point) 계획기와 전신 제어기가 먼저다. 다음은 몸통과 바퀴를 한 번에 푸는 MPC(model predictive control)이고, 마지막은 강화학습 정책이다.
앞의 것을 버린 것이 아니라 쌓았다. 전신 MPC 아래에서도 Keep Rollin'의 전신 제어기가 토크를 냈고, IJRR 2022도 MPC 아래에 400 Hz 역동역학을 둔다.
연구진은 2023-04 Swiss-Mile Robotics AG를 세웠고, 이 회사(지금 RIVR)는 감독 아래 시범 배송까지 갔다(이 소절 끝의 RIVR 카드).
표의 수치는 각 논문의 실물 실험 값이다. COT(cost of transport)는 무게와 이동 거리로 나눈 기계 일이다.

| 연도 | 논문 | 더한 것 | 대표 수치 |
|---|---|---|---|
| 2018 | Skating (IROS 2018) | 수동 바퀴와 스케이트로 미끄러지는 보행, 가상 모델 제어기(VMC) | COT 최대 80% 감소 |
| 2019 | Keep Rollin' (RA-L 2019) | 토크 제어 바퀴, 구름 구속을 넣은 전신 제어기 | 최고 4 m/s, 트롯 대비 COT 83% 감소 |
| 2020 | Rolling in the Deep (RA-L 2020) | 걸으면서 구르기, 바퀴·몸통 궤적 분해 최적화 | DARPA SubT 광산에서 100 m 넘게 주행 |
| 2021 | 전신 MPC (IROS 2021) | 몸통과 바퀴를 한 MPC로, 걸음 순서 자동 생성 | 0.8 s 앞 예측 오차 약 71% 감소 |
| 2022 | 오프라인 라이브러리 + 온라인 MPC (IJRR 2022) | 오프라인 궤적을 MPC 비용으로 추종 | 실물 성공 동작 89개 |
| 2023 | Multi-AMP (ICRA 2023) | 궤적 최적화 동작을 RL의 스타일 prior로 | 네 바퀴 자세와 두 바퀴로 선 자세 전환 |
| 2024 | 도시 내비 (Science Robotics 2024) | 학습 보행과 학습 내비, km 단위 자율 임무 | 이동 중 평균 1.68 m/s, 총 8.3 km |

**travplan에 주는 의미.** RSL이 MPC에서 RL로 옮긴 이유를 그대로 가져오면 안 된다. Science Robotics 2024는 이전 MPC가 그 논문 그림 6의 환경에서 동작하지 못한다고 한 문장으로 적는다.
그 환경은 기어가기가 필요한 높은 턱, 실외 계단과 급경사, 60 cm 낙차, 바퀴가 모두 뜨는 약 40 cm 블록이다. 비교 실험은 없다. 같은 MPC는 2021년에 0.175 m 계단과 0.20 m 턱을 넘었다.
travplan 스워브는 이런 접촉 전환을 겪지 않는다. 0.08 m를 넘는 턱은 넘는 대상이 아니라 피하는 대상이다(max_step 0.08 m).
그래서 이 계보는 MPPI와 NMPC를 함께 개발한다는 결정(2026-09-30)을 뒤집는 근거가 아니다. 대신 단계마다 바퀴 로봇에 옮길 부품이 하나씩 나온다.
2021년 논문은 기구학으로 투영한 모듈 식을 예측 모델에 넣는 법을 보였다. 2022년 논문은 Planner 궤적을 Controller 비용으로 넣는 법을, 2024년 논문은 하위 정책의 능력을 아는 상위 정책을 학습하는 법을 보였다.

<details markdown="1">
<summary>자세히: 바퀴 ANYmal의 하드웨어 세대</summary>

2018년 첫 구동 바퀴는 직접 구동 4 N·m라 혼합 보행에는 토크가 모자랐고, 2019년 판은 감속기를 넣어 32 N·m가 됐다(DARPA SubT 출전).
마지막 판은 바퀴를 키우고 모터를 허브 안에 넣었다. ANYmal 자체도 세대가 바뀌어(35–50 kg), 2018–2019년 사진의 검정·파랑 로봇이 2020년 이후 빨강으로 바뀐다.
법인 뒤 회사가 쓴 플랫폼(Unitree B2, 자체 설계 RIVR TWO)은 RIVR 카드에 있다.

</details>

**Keep Rollin' — 다리 끝 바퀴를 토크 제어하고, 구름 구속을 전신 제어기에 넣었다**([arXiv:1809.03557](https://arxiv.org/abs/1809.03557), Bjelonic·Bellicoso·de Viragh·Sako·Tresoldi·Jenelten·Hutter, IEEE RA-L 4(2) 2019, [영상](https://youtu.be/nGLUsyx9Vvc)).
ANYmal 다리 끝에 조향 없는 토크 제어 바퀴 넷을 달고, 걷기와 구르기를 같은 계획기와 제어기로 다뤘다.
당시 바퀴·다리 로봇(Momaro·Centauro·DRC-HUBO+)은 대부분 바퀴를 기구학 속도 명령으로 굴렸고, 걷기는 느린 정적 동작이었다.
이 논문은 바퀴의 구름 방향 자유도를 운동 계획과 전신 제어에 함께 넣었다. 그래서 같은 로봇이 평지는 구르고, 턱은 걸어 오르거나 굴러 내려간다.

계획과 제어는 두 층이다. 위층 운동 최적화기는 무게중심(COM, center of mass) 궤적을 5차 스플라인으로 두고 SQP(sequential quadratic programming)로 푼다.
안정 조건은 ZMP가 지지 다각형 안에 있는 것이다. 구를 때는 접지점이 움직이므로 지지 다각형의 변을 시간에 따라 보간한다.
아래층 계층형 전신 제어기(WBC, whole-body controller)는 우선순위가 다른 QP(quadratic program)를 차례로 푼다.
1순위는 운동방정식, 토크 한계와 마찰 원뿔, 비홀로노믹 구름 구속이다. 궤적 추종은 2순위다.
평지 최고 속도는 4 m/s로, 이전 ANYmal 기록 1.5 m/s를 넘었다. 2 m/s 주행의 COT는 0.1로 트롯보다 83% 낮았다.

**travplan에 주는 의미.** 턱을 다루는 자리가 travplan과 반대다. Keep Rollin'은 지형을 보지 않고 토크 제어로 턱을 흡수한다.
travplan 스워브에는 그런 다리가 없으므로 Controller가 턱을 흡수할 수 없다. 그래서 0.08 m를 넘는 턱은 TravMap의 step 채널과 Planner·MPPI 비용 단계에서 피해야 한다.
WBC의 우선순위 구조와 구름 구속에서 가져올 것은 아래 토글 끝에 있다.

![Keep Rollin' Fig. 1](https://arxiv.org/html/1809.03557v2/anymal_on_wheels_final.png)
*그림 — Keep Rollin' (Fig. 1): 조향 없는 토크 제어 바퀴 넷을 단 ANYmal. 다리 관절 12개와 바퀴 관절 4개가 모두 토크 제어된다. 오른쪽 아래는 바퀴 확대다. 출처: [arXiv:1809.03557](https://arxiv.org/abs/1809.03557)*

![Keep Rollin' Fig. 7](https://arxiv.org/html/1809.03557v2/result_figure.png)
*그림 — Keep Rollin' (Fig. 7): 길 건너기와 계단 실험. 왼쪽 위는 1 m/s로 턱을 굴러 내려가기, 오른쪽 위는 다른 턱 걸어 오르기, 왼쪽 아래는 몸통 yaw로 곡선 주행, 오른쪽 아래는 실내 계단을 1 m/s로 굴러 내려가기다. 출처: [arXiv:1809.03557](https://arxiv.org/abs/1809.03557)*

<details markdown="1">
<summary>자세히: Keep Rollin'의 방법과 수식</summary>

**풀려는 문제.** 당시 바퀴·다리 로봇은 대부분 바퀴를 기구학 속도 명령으로 굴렸고, 걷기는 느린 정적 동작이었다(원문 I-A).
저자들은 바퀴를 토크 제어하고 전신 동역학에 넣어야 미끄럼 없는 조건(마찰 제약)을 지키고 모르는 턱에 강건해진다고 본다. 목표는 같은 계획기와 제어기로 동적으로 걷고 구르는 것이다.

**모델.** 바퀴를 끝단으로 가진 부유 기저 로봇이다. 다리 관절 12개와 바퀴 관절 4개, 모두 16개가 토크 제어된다(원문 그림 1). 운동방정식은 다리 로봇과 같다.

$$ M(q)\,\dot u + h(q,u) = S^\top \tau + J_S^\top \lambda $$

차이는 접지점이다. 점 발은 접지점 가속도가 0이다. 바퀴에 붙은 접지점은 구르는 동안 구심 가속도를 가진다.
평면에서 그 크기는 $r_0(\dot\chi + \dot\theta)^2$이다. $r_0$는 바퀴 반지름, $\theta$는 바퀴 관절각, $\chi$는 바퀴 프레임의 pitch다(원문 식 3).
WBC는 이 값을 구름 구속의 우변에 넣는다(원문 식 9). 추종 과제에는 바퀴 관절각에 의존하지 않는 '다리 고정 접지점'을 써서 바퀴 회전과 분리한다.

**계획.** 접촉 스케줄러가 걸음새 라이브러리에서 들고 내리는 시각을 정한다. 구르기는 들기 사건이 없는 걸음새로 표현된다.
발 디딤 최적화기는 걸을 때 발 위치를 QP로 고르고, 역진자 모델로 균형 보정을 더한다.
구를 때는 지평 $\tau$ 동안 몸통 기준 속도 $v^{ref}_B$와 yaw 속도가 일정하다고 보고, 시간 적분한 Rodrigues 식으로 미래 접지점을 구한다(원문 식 6). yaw 속도가 0에 가까우면 식은 다음으로 줄어든다.

$$ p_{\tau,i} = p_{0,i} + \tau\, v^{ref}_B $$

운동 최적화기는 COM 궤적을 5차 스플라인 계수로 두고 SQP로 푼다. 비용은 COM 가속도, 직전 해와의 차이, 상위 기준 궤적 추종이다(원문 표 I).
안정 조건은 ZMP 부등식이다. 중력·관성 렌치는 $f^{gi} = m(g - \ddot p_{COM})$와 $m^{gi} = m\, p_{COM} \times (g - \ddot p_{COM})$다.
이것으로 ZMP를 구하고, 지지 다각형 변마다 직선 계수 $(p, q, r)$로 부등식을 건다. 각운동량 변화는 0으로 둔다.

$$ p_{ZMP} = \frac{n \times m^{gi}}{n^\top f^{gi}}, \qquad p\, x_{ZMP} + q\, y_{ZMP} + r \ge 0 $$

구를 때는 지금 다각형의 변 계수와 지평 끝 다각형의 변 계수를 시간에 따라 선형 보간한다(원문 식 7). 지평 동안 변의 수가 바뀌지 않는다고 가정하므로 스플라인 하나로 충분하다.

**전신 제어기.** 과제마다 등식과 부등식을 두고, 위 순위의 해 집합 안에서만 아래 순위를 최적화하는 QP 연쇄다(원문 식 8, 표 II).
1순위는 부유 기저 운동방정식, 토크 한계와 마찰 원뿔, 비홀로노믹 구름 구속이다. 2순위는 COM 선·각운동 추종, 스윙 다리 추종, 스윙 바퀴 회전 감쇠, 접지 다리의 구름 방향 추종이다.
3순위는 미끄럼을 줄이는 접촉력 최소화다. 최적 가속도와 접촉력에서 역동역학으로 토크를 낸다(원문 식 13).
지형은 보지 않고, 최근 접지점에 평면을 맞춰 지면 법선을 추정한다. WBC는 400 Hz, 운동 최적화는 걸음새에 따라 100–200 Hz로 돈다.

**결과.** 모두 실물 ANYmal에 조이스틱으로 속도를 명령했고, 계산은 로봇 안 PC(i7-5600U 2코어)에서 했다.

- 평지 최고 4 m/s로 당시 ANYmal 최고 기록 1.5 m/s를 넘었다(원문 V-D).
- 2 m/s 주행에서 COT 0.1, 기계 동력 63.64 W였다. 트롯보다 83%, 수동 바퀴 스케이팅보다 17% 낮다(원문 V-D).
- 다리 길이의 약 30% 높이 경사 둔덕 둘을 0.7 m/s로 지형 인식 없이 넘었다. COM 높이를 유지했고 어떤 바퀴도 마찰 제약을 어기지 않았다(원문 그림 4, V-B).
- 길 건너기 실험에서 1 m/s로 턱을 굴러 내려가고 다른 턱을 걸어 올랐다(원문 V-C). 저자들은 이 실험을 화물 배송 같은 실제 과제를 위한 것으로 적는다. 계단도 1 m/s로 굴러 내려갔다(원문 그림 7).

![Keep Rollin' Fig. 3](https://arxiv.org/html/1809.03557v2/Approach.png)
*그림 — Keep Rollin' (Fig. 3): 접촉 스케줄러가 걸음새를 정하고, 발 디딤 최적화기가 지지 다각형 열을 낸다. 운동 최적화기가 COM 궤적을 풀고 전신 제어기가 토크를 낸다. 출처: [arXiv:1809.03557](https://arxiv.org/abs/1809.03557)*

**한계.** 저자가 밝힌 것은 둘이다. 걷기와 구르기를 동시에 하는 혼합 보행을 다음 과제로 남겼다.
긴 지평의 인식 기반 계획은 바퀴·다리 로봇과 다리 로봇 모두에서 풀리지 않은 문제라고 적었다(원문 VI). 후속 논문은 이 로봇이 장애물 앞에서 멈추고 걷기 모드로 바꿔야 했다고 적는다(Rolling in the Deep I-A).
우리가 보기에 둘이 더 있다. ZMP 조건은 접촉이 한 평면에 있다고 가정한다. 후속 전신 MPC 논문은 ZMP 모델로는 찾지 못하는 동작을 실측으로 보인다(그 논문 그림 5).
바퀴에 조향이 없어 작은 곡률은 몸통 yaw로, 큰 곡률은 걸음으로만 돈다(원문 V-A).

**travplan에 주는 것.** 본문의 턱 이야기는 travplan 결과와 방향이 같다. Controller 문서 E.12(TP-0129)의 '지도는 바퀴에게만 필수다'가 그 결과다.
바퀴-다리 M20 정책도 평지에서는 다리를 거의 고정하고 계단에서만 다리를 썼다(Controller 문서 F.6.1, TP-0155).
길 건너기 실험에서 로봇은 지형 인식 없이 턱을 굴러 내려갔다. 저자들은 바퀴를 토크 제어하고 전신 동역학에 넣은 덕에 모르는 턱에 강건하다고 본다.
스워브가 내림 턱을 굴러 내려갈 수 있는지는 차체 바닥 높이와 바퀴 반지름이 정한다. 그 판정은 `chassis_feasibility`(TP-0082)로 재고, 방향별 step 비용의 내림 문턱으로 쓴다(이 소절 도시 내비 토글의 구현 메모).
그 밖에 둘을 가져온다. 첫째, WBC의 엄격한 우선순위는 TP-0071과 같은 구조다. 물리 조건을 맨 위에 두고, 추종 오차는 그 해 안에서만 줄인다.
NMPC가 치명 셀을 hard 제약으로 옮긴 것과 같은 발상이다. MPPI는 비용의 합이라 제약을 큰 상수 벌점으로 흉내 낸다(TP-0076의 확률 제약 `CostTerm`).
둘째, 구름 구속이다. 접지점 속도 가운데 구름 방향에 수직인 성분이 0이라는 식은 동축 스워브(오프셋 $b = 0$)라면 그대로 같다.
travplan의 비동축 스워브에서는 이 구속이 조향 각속도 식으로 바뀐다(B.12.4). 옮길 것은 구속 자체가 아니라, 기구학으로 투영한 모듈 식을 예측 모델에 넣는 방법이다.

</details>

**Rolling in the Deep — 바퀴 궤적과 몸통 궤적을 나눠 풀어, 걸으면서 구른다**([arXiv:1909.07193](https://arxiv.org/abs/1909.07193), Bjelonic·Sankar·Bellicoso·Vallery·Hutter, IEEE RA-L 5(2) 2020, [영상](https://youtu.be/ukY0vyM-yfY)).
Keep Rollin'의 로봇은 장애물 앞에서 멈추고 걷기 모드로 바꿔야 했다. 이 논문은 다리를 들고 내리는 동안에도 바퀴가 계속 구르는 혼합 보행(hybrid locomotion)을 실시간으로 계획한다.
핵심은 고차원 문제를 바퀴 궤적 최적화와 몸통 궤적 최적화로 나눠 각각 밀리초 단위로 푸는 것이다. 이 로봇은 2019년 DARPA SubT 터널 서킷에 CERBERUS 팀으로 나갔다.

세 단계가 병렬 스레드로 돈다. 먼저 바퀴마다 QP 하나가 바퀴 궤적을 낸다. 접지 구간에서는 구름 방향 속도만 2차 다항식으로 두고, 나머지 방향 속도는 0으로 둔다.
그래서 옆 미끄럼 없음이 매개변수화 자체로 지켜진다. 다음으로 몸통 궤적 최적화가 바퀴 궤적에서 만든 지지 다각형으로 ZMP 부등식을 건다.
마지막으로 Keep Rollin'의 전신 제어기가 토크를 낸다. 다리 길이 20% 높이의 턱을 지형 인식 없이 멈추지 않고 넘었다.
SubT 광산에서는 바퀴에 체인을 감은 둘째 주행이 100 m 넘게 갔고, 속도는 지도 갱신 주기에 묶였다.

**travplan에 주는 의미.** 속도의 상한이 인식에서 왔다. 광산에서 로봇은 더 빨리 갈 수 있었지만 지도 갱신이 따라오지 못했다.
Science Robotics 2024도 같은 관찰을 적는다. 하드웨어 한계는 약 6.3 m/s이지만, 지도 지연과 좁은 지도 때문에 자율 주행에서는 내지 못했다.
travplan L1 인식 루프(TP-0053)를 평가할 때는 지도 갱신 주기와 범위를 `SwerveLimits`의 최고 속도 1.5 m/s와 함께 재야 한다.
구속을 매개변수화로 지키는 발상은 아래 토글 끝에 있다.

![Rolling in the Deep Fig. 1](https://arxiv.org/html/1909.07193v3/best_picture_3.png)
*그림 — Rolling in the Deep (Fig. 1): 나무 판자 넘기(위), 자갈 노면(가운데 왼쪽), 진흙용 체인을 감은 바퀴(가운데 오른쪽), DARPA SubT 터널 서킷 광산 주행(아래). 출처: [arXiv:1909.07193](https://arxiv.org/abs/1909.07193)*

![Rolling in the Deep Fig. 2](https://arxiv.org/html/1909.07193v3/motion_planner_overview.png)
*그림 — Rolling in the Deep (Fig. 2): 바퀴 궤적 최적화(QP)가 바퀴 궤적을 내면 몸통 궤적 최적화가 그것으로 ZMP 조건을 세운다. 추종 제어기가 토크를 낸다. 셋은 병렬로 돈다. 출처: [arXiv:1909.07193](https://arxiv.org/abs/1909.07193)*

<details markdown="1">
<summary>자세히: Rolling in the Deep의 방법과 수식</summary>

**풀려는 문제.** 바퀴·다리 로봇의 걷기와 구르기를 동시에, 로봇 안에서 실시간으로 계획하는 것이다.
선행 연구는 다리를 서스펜션으로만 쓰거나, 시뮬레이션에서만 보이거나, 비선형 계획이 너무 느려 receding horizon으로 돌릴 수 없었다(원문 I-A).
같은 연구실의 단일 최적화 판(de Viragh 외 2019)은 갱신이 50 Hz로 떨어졌고 실물에서 혼합 보행을 보이지 못했다.

**바퀴 궤적 최적화.** 바퀴마다 따로 푸는 QP다. 한 스트라이드를 스플라인 넷으로 나눈다. 접지 구간 둘, 공중 구간 둘이다(원문 그림 3).
공중 구간은 5차 스플라인이다. 접지 구간은 바퀴 프레임에서 구름 방향 속도만 2차 다항식으로 둔다.

$$ \dot r(t) = \big[\, \alpha_0 + \alpha_1 t + \alpha_2 t^2,\ 0,\ 0 \,\big]^\top $$

기준 yaw 속도가 지평 동안 일정하다고 보면 이 속도를 해석적으로 적분할 수 있다. 그래서 위치도 계수에 대해 선형이고 문제는 QP로 남는다(원문 식 4).
비용은 여섯 항이다. 가속도 최소화와 직전 해와의 차이, 접지 중 기준 속도 추종과 기본 다리 위치와의 차이, 공중 구간의 착지점 투영과 스윙 높이다.
제약은 초기 상태, 스플라인 연속, 상자 모양의 기구학 한계다(원문 식 5). 착지점 투영에는 역진자 피드백을 더한다.
$v_{BH}$는 몸통에 대한 엉덩이 속도, $h$는 엉덩이 높이, $g$는 중력 가속도다(원문 식 11).

$$ r_{inv} = k_{inv}\,(v_{BH,ref} - v_{BH})\sqrt{h/g} $$

**몸통 궤적 최적화.** COM 위치와 몸통 Euler 각을 5차 스플라인으로 두는 비선형 문제다. 바퀴 궤적이 들어가는 곳은 ZMP 부등식 하나다.
다리 로봇과 달리 접지 중에도 접지점이 움직이므로, 지지 다각형의 변 계수가 시각 $t_k$마다 바뀐다(원문 식 15).

$$ \big[\, p(t_k)\ \ q(t_k)\ \ 0 \,\big]\, r_{ZMP}(t_k) + r(t_k) \ge 0, \qquad t_k \in [0, t_f] $$

**구현.** 바퀴 QP·몸통 최적화·전신 제어기·상태 추정기가 2코어 PC(i7-7500U) 하나의 병렬 스레드로 돈다. 각 최적화는 앞 단계의 마지막 해를 읽는다.
자율 기능(인식과 지도, 위치 추정, 경로 계획과 물체 검출)은 다른 PC 셋이 맡는다. 비용 가중치는 손으로 맞췄고, 보인 모든 동작에 한 세트를 썼다(원문 V-A).
후속 전신 MPC 논문(IV-D)은 반대로 분해형이 걸음새마다 비용 항을 다시 맞춰야 한다고 적는다. 두 논문이 같은 계획기를 두고 엇갈린다.

**결과.** 계산 시간은 걸음새마다 다르다(원문 표 I). 모델 준비 시간을 포함하고, 바퀴 QP는 바퀴 하나의 값이다.

| 걸음새 | 지평 | 바퀴 QP | 몸통 최적화 |
|---|---|---|---|
| 구르기 | 1.7 s | 0.14 ms | 6.93 ms |
| 혼합 걷기 | 2.0 s | 0.81 ms | 14.83 ms |
| 혼합 페이스 | 0.95 s | 0.42 ms | 1.88 ms |
| 혼합 트롯 | 0.85 s | 0.47 ms | 2.4 ms |
| 혼합 달리기 트롯(공중 구간 있음) | 0.64 s | 0.58 ms | 5.77 ms |

- 다리 길이 20% 높이의 턱을 지형 인식 없이, 멈추거나 걷기로 바꾸지 않고 넘었다(원문 V-C, 그림 4).
- 2 m/s 혼합 트롯의 COT는 0.2, 기계 동력은 156 W였다. 같은 속도 순수 구르기의 두 배다. 다리 트롯보다 42%, 스케이팅보다 9% 낮다(원문 V-D).
  후속 전신 MPC 논문(IV-D)은 순수 구르기 COT 약 0.1을 'hybrid trotting보다 두 배 높다'고 적어 이 비교와 반대다. 여기서는 이 논문의 V-D를 따랐다.
- DARPA SubT 터널 서킷(피츠버그 근처 NIOSH 광산)에서 두 번 달렸다. 첫 주행은 70 m를 큰 문제 없이 가며 물체 하나의 위치를 맞게 보고했고, 끝에 진흙에서 바퀴가 미끄러져 넘어졌다.
  첫 미끄럼은 역진자 발 디딤 보정으로 버텼다. 바퀴에 체인을 감은 둘째 주행은 혼합 트롯으로 100 m 넘게 자율 탐사했다.
  평균 0.5 m/s로 다리형 ANYmal의 두 배를 넘었고, 속도는 지도 갱신 주기가 묶었다(원문 V-E).

![Rolling in the Deep Fig. 3](https://arxiv.org/html/1909.07193v3/trajectories.png)
*그림 — Rolling in the Deep (Fig. 3): 한 스트라이드의 바퀴 궤적을 스플라인 넷으로 나눈다. 들기, 최고 높이, 착지, 지평 끝 시각은 걸음새가 정한다. 출처: [arXiv:1909.07193](https://arxiv.org/abs/1909.07193)*

**한계.** 저자가 밝힌 것: 걸음새와 걸음 시각을 미리 정해야 하고, 구르기와 혼합 보행 사이 전환도 사람이 바꿨다. 걸음 시각 최적화와 자동 전환을 다음 과제로 적었다(원문 V-B, VI).
바퀴와 몸통을 나눠 풀면 균형을 맞출 휴리스틱(역진자)이 더 필요하다는 것도 저자가 적었다(원문 III-C5).
우리가 보기에: 후속 전신 MPC는 이 분해형이 빠를 때 예측이 어긋난다고 실측으로 보인다.

**travplan에 주는 것.** 본문의 속도 상한에는 근거가 하나 더 있다. Science Robotics 2024는 내비 정책을 탑재 elevation mapping의 갱신 주기(10 Hz)에 맞췄다.
2 m/s 비교 실험에서는 지도 범위를 3.5 m로 묶었다. 지도를 키우면 갱신이 늦어졌기 때문이다.
여기에 둘을 더한다. 첫째, 구속을 매개변수화로 지키는 발상이다. 바퀴 QP는 옆 미끄럼 없음이라는 등식 구속을 매개변수화로 지키고, 기구학 한계는 QP 부등식으로 건다.
Planner D는 제어 변화율을 적분하고 `SwerveModel.rollout`의 클램프로 차체 속도·가속 한계를 지킨다(B.8.3). 발상은 같지만, travplan 모델에는 모듈 구속이 아직 없다(B.12.4).
둘째, 분해의 대가는 travplan의 Planner와 Controller 분리에도 있다. Planner D와 MPPI는 같은 `SwerveModel`의 한계로 궤적을 만든다.
그런데 실제 plant는 그 가속을 다 내지 못한다(TP-0150, 믿은 가속 1.0 m/s² 대 실제 약 0.33 m/s²). 두 층이 같은 모델을 쓰는 것만으로는 부족하고, 그 모델이 아래 층을 맞게 담아야 한다.

</details>

**바퀴·다리 전신 MPC — 몸통과 바퀴를 한 MPC로 풀고, 걸음 순서는 다리의 기구학 여유로 정한다**([arXiv:2010.06322](https://arxiv.org/abs/2010.06322), Bjelonic·Grandia·Harley·Galliard·Zimmermann·Hutter, IROS 2021, [영상](https://youtu.be/_rPvKlvyw2w)).
Rolling in the Deep처럼 바퀴와 몸통을 나눠 풀면 둘을 맞추는 휴리스틱이 필요하고, 빠를 때 예측이 어긋난다. 이 논문은 둘을 한 최적화로 묶은 단일 과제 MPC를 실물에 올렸다.
걸음 순서도 미리 정하지 않고, 다리가 기구학 한계에 가까워질 때만 든다. 그래서 평지에서는 거의 구르기만 하고, 회전이 클수록 걸음이 늘어난다(순수 구르기·한 다리씩·트롯). 걸음 순서 생성은 지형을 보지 않는다.

모델은 단일 강체 동역학(SRBD, single rigid body dynamics)에 다리 기구학을 더한 kinodynamic 모델이다.
바퀴는 상태에 넣지 않고 관절이 잠긴 채 움직이는 접지점으로 본다. 그래서 바퀴 넷을 더해도 계산 시간이 다리 로봇 MPC와 같다.
풀이기는 연속 시간 DDP(differential dynamic programming) 계열인 SLQ(sequential linear quadratic)다.
결과는 분해형보다 확실히 좋았다. 0.8 s 앞 COM 위치 예측 오차가 0.214 m에서 0.061 m로 약 71% 줄었다. 안정적으로 낼 수 있는 최고 속도는 1.5 m/s에서 2.5 m/s로 올랐다.
갱신 주기가 100–200 Hz에서 20–50 Hz로 낮아졌는데도 그렇다.

**travplan에 주는 의미.** 예측 오차라는 지표를 그대로 쓸 수 있다. 일정한 명령에서 $T$초 전에 예측한 위치와 지금 측정한 위치의 거리다.
TP-0124는 기구학, 동역학, 학습 rollout 모델을 같은 벤치마크에서 비교하려 한다. 이 지표가 그 비교의 축이 된다.
TP-0150에서 MPPI rollout이 가속 1.0 m/s²를 믿고 실제는 약 0.33 m/s²였던 어긋남도 이 지표에 바로 드러난다.
모델 정확도의 값과 구름 구속을 넣는 법은 아래 토글 끝에 있다.

![바퀴·다리 전신 MPC Fig. 1](https://arxiv.org/html/2010.06322v2/final_first_page_edited.jpg)
*그림 — 바퀴·다리 전신 MPC (Fig. 1): 풀밭과 언덕을 최고 2 m/s로 달리며 걸음 순서를 스스로 찾는다(위). 0.20 m 턱과 0.175 m 계단을 지형 인식 없이 넘는다(가운데). 페이스 걸음과 앞다리 0.28 m 점프(아래). 출처: [arXiv:2010.06322](https://arxiv.org/abs/2010.06322)*

![바퀴·다리 전신 MPC Fig. 4](https://arxiv.org/html/2010.06322v2/Prediction.png)
*그림 — 바퀴·다리 전신 MPC (Fig. 4): 평지 혼합 트롯에서 0.8 s 앞 COM 위치 예측 오차를 선속도와 yaw 속도에 따라 그린 면이다. 위는 이 MPC(0.061 ± 0.044 m), 아래는 분해형(0.214 ± 0.061 m)이다. 출처: [arXiv:2010.06322](https://arxiv.org/abs/2010.06322)*

<details markdown="1">
<summary>자세히: 바퀴·다리 전신 MPC의 방법과 수식</summary>

**풀려는 문제.** 혼합 보행에는 두 결정이 있다. 연속 결정은 몸통과 바퀴의 궤적이고, 이산 결정은 들고 내리는 순서다.
분해형(바퀴 궤적과 몸통 궤적을 차례로 푸는 방식)은 둘을 맞출 휴리스틱이 필요하고, ZMP 같은 단순 모델은 동적 동작을 담지 못한다.
걸음 순서를 손으로 짜기도 어렵다. 바퀴·다리 로봇에는 본뜰 동물이 없기 때문이다(원문 I).

**MPC 문제.** 마지막 측정 상태 $x_0$에서 지평 $T$의 최적 제어를 풀고, 새 해가 나올 때까지 그 피드백 정책을 쓴다.

$$ \min_{u(\cdot)}\ \phi(x(T)) + \int_0^T l(x(t), u(t), t)\, dt \quad \text{s.t.}\ \ \dot x = f(x, u, t),\ \ x(0) = x_0,\ \ g_1(x,u,t) = 0,\ \ g_2(x,t) = 0,\ \ h(x,u,t) \ge 0 $$

상태-입력 등식은 Lagrangian 방법, 상태 등식은 벌점법, 부등식은 완화 장벽 함수(relaxed barrier)로 다룬다.
풀이기는 Farshidian 외의 SLQ에 Grandia 외의 피드백 정책을 붙인 것이다(원문 II). 비용은 기준 상태와 기준 입력에서 벗어난 정도의 2차식이다(원문 식 3).
몸통 기준 궤적은 조이스틱이나 내비게이션 계획기가 준 속도 명령을 적분해 만든다.

**모델.** 상태는 $x = (\theta, p, \omega, v, q_j) \in \mathbb{R}^{24}$이고 입력은 $u = (\lambda_E, u_j) \in \mathbb{R}^{24}$다. 관절 12개, 다리 4개다.
동역학은 SRBD에 관절 속도 적분을 더한 것이다. 관성은 기준 자세에서 잰 값으로 고정한다(원문 식 4).

$$ \dot\omega = I^{-1}\Big(-\omega \times I\omega + \sum_i r_{E_i}(q_j) \times \lambda_{E_i}\Big), \qquad \dot v = g(\theta) + \frac{1}{m}\sum_i \lambda_{E_i}, \qquad \dot q_j = u_j $$

접지점 $r_{E_i}(q_j)$가 관절각의 함수라서 순기구학으로 구름 방향을 정확히 얻는다. 기구학이 없는 SRBD와 다른 점이다.
바퀴 모델을 통째로 넣으면 다리마다 상태와 입력이 둘씩 늘고, SLQ 역방향 패스 비용은 차원의 세제곱으로 커진다.
그래서 바퀴를 관절이 잠긴 움직이는 접지점으로 두고, 바퀴 명령은 접지점 속도와 바퀴 반지름으로 바꾼다(원문 III-A1).

**구름 구속.** 접지한 다리 $i$에는 다음을 건다. 구름 방향 성분 $\pi_{\parallel}(v_{E_i})$는 자유다(원문 식 5).

$$ \lambda_{E_i} \in \mathcal C(n, \mu_C), \qquad \pi_{\perp}(v_{E_i}) = 0, \qquad v_{E_i} \cdot n = 0 $$

공중 다리는 접촉력이 0이고, 지면 법선 방향 속도가 미리 정한 스윙 궤적 $c(t)$를 따른다(원문 식 6).

**걸음 순서 생성.** 다리 $i$의 기구학 효용 $u_i(t) \in [0, 1]$을 구름 방향과 옆 방향의 반지름이 다른 타원으로 정의한다.
$\tilde r_{E_i}$는 몸통 기준 궤적을 따라 예측한 접지점이 기구학상 기본 위치에서 벗어난 양이다(원문 식 7).

$$ u_i(t) = 1 - \sqrt{\Big(\frac{\pi_{\parallel}(\tilde r_{E_i}(t))}{\lambda_{\parallel}}\Big)^2 + \Big(\frac{\pi_{\perp}(\tilde r_{E_i}(t))}{\lambda_{\perp}}\Big)^2} $$

절차는 셋이다. 지평 동안 모든 다리의 효용을 계산한다. 효용이 문턱 $\bar u$ 아래로 처음 떨어지는 시각에, 효용이 가장 낮은 다리부터 길이가 정해진 스윙을 넣는다.
이웃 다리가 들려 있으면 스윙을 미룬다. 그래서 나오는 걸음새는 순수 구르기, 한 다리씩 드는 정적 걸음, 트롯 셋으로 제한된다(원문 III-B).

**예측 오차.** 실물에서 receding horizon 계획기를 비교하려고 제안한 지표다. 일정한 속도 명령 아래에서 $T$초 전에 최적화한 종단 COM 위치와 지금 측정한 COM 위치의 거리다(원문 식 8).

$$ \Delta p_{pred} = \lVert p^*_{-T}(T) - p_{meas} \rVert $$

**결과.** 계산은 로봇 안 PC(i7-8850H 6코어)에서 했다.

- 평지 혼합 트롯, $T$ = 0.8 s에서 예측 오차가 0.061 ± 0.044 m였다. 분해형은 0.214 ± 0.061 m였다. 약 71% 개선이고, 차이는 빠른 선속도와 큰 yaw 속도에서 커졌다(원문 그림 4).
- 분해형과의 비교(원문 표 I): 갱신은 20–50 Hz 대 100–200 Hz, 안정 최고 속도는 2.5 m/s 대 1.5 m/s다. 몸통은 6차원 대 3차원, 발 디딤은 3차원 대 2차원으로 최적화한다.
  접촉력, 평평하지 않은 지형, 걸음 시각 적응은 이 MPC만 다룬다.
- 2 m/s와 −2 m/s 사이를 급히 오가는 동작에서 분해형 모델로 계산한 ZMP가 지지 다각형 밖으로 나갔다. ZMP 모델로는 이 동작을 찾을 수 없다는 뜻이다(원문 그림 5, 6).
- 지형 인식 없이 0.20 m 턱(다리 길이의 32%)과 단 높이 0.175 m 계단을 넘었다. 풀밭과 급경사에서 최고 2 m/s로 달렸고, 앞다리로 0.28 m를 뛰었다(원문 그림 1).
- 걸음 순서 생성기는 걸음 수를 줄여 COT를 최대 85% 낮췄다. 순수 구르기의 COT는 2 m/s에서 약 0.1이다(원문 IV-D, 그림 7).
- 저자들은 분해형이 걸음새마다 비용 항을 다시 맞춰야 해서 이런 걸음 순서 생성기와 함께 쓸 수 없다고 적는다(원문 IV-D).

![바퀴·다리 전신 MPC Fig. 3](https://arxiv.org/html/2010.06322v2/rolling_constraint.png)
*그림 — 바퀴·다리 전신 MPC (Fig. 3): 바퀴를 관절이 잠긴 움직이는 접지점으로 본 구름 구속. 법선 속도와 구름 방향 수직 속도는 0, 구름 방향 속도는 자유, 접촉력은 마찰 원뿔 안이다. 출처: [arXiv:2010.06322](https://arxiv.org/abs/2010.06322)*

![바퀴·다리 전신 MPC Fig. 7](https://arxiv.org/html/2010.06322v2/GaitTimingsPic.png)
*그림 — 바퀴·다리 전신 MPC (Fig. 7): 원문 그림의 사진 부분이다. 걸음 순서 생성기가 고른 세 걸음새로, 파란 상자는 순수 구르기, 초록은 한 다리씩 드는 정적 걸음, 빨강은 트롯이다. 출처: [arXiv:2010.06322](https://arxiv.org/abs/2010.06322)*

**한계.** 저자가 밝힌 것: 걸음 순서 생성이 지형을 보지 않는다. 효용 함수에 외수용 센서의 지형 정보를 넣는 것을 다음 과제로 적었다(원문 V).
후속 IJRR 논문은 1초 지평이 장애물 위에서 불필요한 걸음을 낸다고 적는다.
우리가 보기에: 효용 타원의 반지름과 문턱은 손으로 정한다. 뒤이은 Science Robotics 2024는 이 MPC가 거친 지형에서 강건하지 않다고 보고 학습 정책으로 옮겼다. 다만 비교 실험은 없다.

**travplan에 주는 것.** 본문의 예측 오차를 절차로 적으면 이렇다. 예측 오차 $\Delta p_{pred}$는 운동학 시뮬에서도 바로 잴 수 있다. plant 조건에서 일정 명령을 주고, MPPI rollout의 $T$초 앞 예측과 실제 위치를 맞대면 된다.
rollout 모델(명목·지연 rollout·GP 평균)마다 이 값을 재면 폐루프 성공 수보다 먼저 모델의 차이가 보인다(TP-0124).
여기에 둘을 더한다. 첫째, 모델 정확도의 값이다. travplan도 갱신 주기는 그대로 두고 rollout 모델에 지연만 넣었다.
그러자 권장 L1과 plant 레벨 3의 치명이 55에서 4로 줄었다(MPC 문서 M.3.22). 갱신 주기와 맞바꾼 실험은 아니다.
둘째, 구름 구속을 상태 추가 없이 모델에 넣는 법이다. travplan NMPC(TP-0070)의 상태는 차체 6개뿐이고 모듈 구속이 없다.
모듈의 조향 속도 한계(B.12.4)가 병목이 되면, 이 논문처럼 기구학으로 투영한 경로 제약으로 넣을 수 있다.

</details>

**오프라인 모션 라이브러리와 온라인 MPC — 오프라인 궤적을 제약이 아니라 MPC 비용으로 넣는다**([IJRR 41(9–10) 2022](https://doi.org/10.1177/02783649221102473), Bjelonic·Grandia·Geilinger·Harley·Medeiros·Pajovic·Jelavic·Coros·Hutter, [오픈 액세스 PDF](https://doi.org/10.3929/ethz-b-000551315), [영상](https://youtu.be/39rRhTqcQc0)).
긴 지평의 복잡한 동작은 오프라인 궤적 최적화(TO)로 만들고, 실물에서는 위 전신 MPC가 1초 앞을 보며 그 궤적을 비용으로 따라간다.
궤적을 hard 제약이나 초기값으로 넣으면 문제가 풀리지 않을 수 있어서, 비용으로 넣어 동역학이 맞지 않거나 끊긴 궤적도 받는다.
실물에서 동작 89개가 성공했고, 0.20 m 턱을 1.5 m/s로 넘고 탁자 밑으로 숙여 지나가고 약 1초에 180° 돌았다.
travplan의 Planner와 Controller 사이 계약이 이 구조다. Planner D의 시간 인덱스 궤적은 `ReferenceCost` 시간 모드로 MPPI 비용에 들어간다(B.8.3).

![오프라인 모션 라이브러리와 온라인 MPC Fig. 1](assets/figs/rsl_ijrr2022_fig1.webp)
*그림 — 오프라인 모션 라이브러리와 온라인 MPC (Fig. 1): 0.20 m 턱 넘기(위), 탁자 밑 숙이기(가운데), 약 1초의 180° 회전(아래). 점선은 오프라인 궤적 최적화의 전신 궤적이고, 실선은 MPC의 온라인 해다. 출처: [Bjelonic 외, IJRR 41(9–10) 2022](https://doi.org/10.1177/02783649221102473), CC BY 4.0. 파일은 [ETH Research Collection의 PDF](https://doi.org/10.3929/ethz-b-000551315) 그림을 WebP로 옮긴 것이다*

<details markdown="1">
<summary>자세히: 오프라인 모션 라이브러리와 온라인 MPC의 수치</summary>

- **계층과 주기.** 오프라인 궤적은 노트북에서 만들어 로봇에 저장한다. 로봇 안 PC(i7-8850H 6코어)에서 MPC가 1초 지평으로 20–50 Hz에 돈다. 역동역학과 상태 추정은 400 Hz다(원문 3.3·7.1).
- **비용으로 넣는 이유.** 궤적을 hard 제약이나 초기값으로 넣으면 문제가 풀리지 않을 수 있다(원문 3.1). 비용으로 넣으면 연속이 아니거나 동역학이 맞지 않는 궤적도 받는다(원문 5.1.1).
  한 점만 추종하는 단순 추종기는 큰 추종 오차를 다루지 못한다(원문 R2).
- **생성기 셋.** 대화형 TO는 중심 동역학(centroidal dynamics) 모델을 쓰고, 설계자가 시각별 목표를 고치며 결과를 바로 본다.
  지형 인식 TO는 Winkler 외(2018)의 위상 기반 매개변수화에 바퀴를 더한 SRBD 모델로, 2.5D 높이 지도 위에서 걸음 시각까지 최적화한다.
  샘플링 방법은 Jelavic 외(2021)를 옮긴 것으로, RRT로 자세를 뽑은 뒤 비선형 최적화로 정적 안정 궤적을 만든다(원문 4.2–4.4).
- **동작 수.** 지형 인식 TO 30개, 대화형 TO 53개, 샘플링 방법 6개가 실물에서 성공했다. 실패한 16개는 대부분 토크 한계였다(2 m/s 넘는 턱 넘기, 너무 빠른 회전).
  그 가운데 12개는 오차 없는 시각화와 ODE 시뮬레이션의 두 단계 검증으로 미리 알아낼 수 있었다. 성공한 동작은 MPC 매개변수를 하나도 다시 맞추지 않았다(원문 R3).
- **단순 추종기와의 비교.** 한 시점의 목표만 보는 단순 추종기(Bjelonic 2019)는 모델에 없던 경사에서 넘어졌고, MPC는 회복했다(원문 R2·그림 11).
- **이어 붙이기.** 전환은 셋이다. 바로 잇기, 1초 대기, 1초 트롯 재배치다. 실행 전에 각 전환으로 MPC를 한 번 돌려 비용이 가장 낮은 것을 고른다(원문 6).
  숙이기, 90° 회전, 숙이기를 이은 약 8초 동작과 1초 궤적 11개를 이은 11초 춤을 실행했다. 평지에서는 25초 춤도 성능 저하 없이 돌았다.
  장애물 위에서는 상태 추정 드리프트 때문에 5초 궤적까지 썼다(원문 R4).
- **바퀴의 몫.** 같은 턱에서 다리형 ANYmal은 다리마다 다섯 걸음, 바퀴형은 한 걸음이었다(원문 R5).
- **선행 MPC의 한계.** 1초 앞만 보는 전신 MPC(2021)는 장애물 위에서 불필요한 걸음을 냈다. 오프라인 궤적을 비용에 넣어 전체 지평의 최적성을 더했다(원문 7.2 끝).

**travplan에 주는 것.** 이 논문은 비용으로 넣기와 지평을 두고 앞을 보기가 실물에서 맞다는 근거다.
travplan 벤치마크의 tracker 대 MPPI 차이(B.8.3)는 주로 지도를 보는지에서 오므로 이 근거로 쓰지 않는다. 한 점 추종과 지평 추종의 차이는 travplan에서 따로 재지 않았다.
가져올 절차는 둘이다. 하나는 궤적을 이어 붙이기 전에 전환 후보마다 MPC 비용을 한 번 계산해 가장 싼 전환을 고르는 것이다.
Planner D가 Guidance 폴백(TP-0078)으로 갈아탈 때 같은 채점을 쓸 수 있다. 다른 하나는 실물 전에 시각화와 물리 시뮬레이션으로 거르는 두 단계 검증이다.

</details>

**Multi-AMP — 궤적 최적화와 기존 정책의 동작을 스타일 prior로 삼아, 바퀴 로봇이 두 바퀴로 서게 했다**([arXiv:2203.14912](https://arxiv.org/abs/2203.14912), Vollenweider·Bjelonic·Klemm·Rudin·Lee·Hutter, ICRA 2023, [영상](https://youtu.be/kEdr0ARq48A)).
AMP(adversarial motion prior)는 판별기가 정책의 상태 전이가 동작 데이터와 닮았는지를 점수로 내고, 그 점수를 스타일 보상으로 쓰는 모방 학습이다.
Multi-AMP는 스타일마다 판별기를 하나씩 두고, 정책 입력의 one-hot 선택자로 스타일을 바꾼다. 숙이기 동작 데이터는 IJRR 2022의 궤적 최적화 결과를 MPC로 추종한 기록이다.
실물 바퀴·다리 로봇이 네 바퀴 자세와 두 바퀴로 선 자세를 오갔고, 저자들은 이것을 실물에서 처음 보인 사족·인간형 전환으로 적는다. 실험 로봇 몸통에는 Swiss-Mile 표식이 붙어 있다.

![Multi-AMP Fig. 1](https://arxiv.org/html/2203.14912v1/first_page.jpg)
*그림 — Multi-AMP (Fig. 1): 바퀴·다리 로봇의 서기와 앉기 타임랩스(위), 두 바퀴로 선 채 장애물 넘기(가운데), 두 바퀴로 선 채 실내 이동(아래). 출처: [arXiv:2203.14912](https://arxiv.org/abs/2203.14912)*

<details markdown="1">
<summary>자세히: Multi-AMP의 보상과 학습 설정</summary>

**보상.** 전체 보상은 과제 보상과 스타일 보상의 합 $r_t = r^{task}_t + r^{style}_t$다. 스타일 $i$의 판별기 $D^i$는 연속한 두 상태의 서술자 $\phi(s_t), \phi(s_{t+1})$를 받는다.
동작 데이터에는 +1, 정책에는 −1을 내도록 최소제곱 손실과 기울기 벌점으로 학습한다(원문 식 1). 스타일 보상은 판별기 출력에서 정한다(원문 식 2).

$$ r^{style}_t = -\log\Big(1 - \frac{1}{1 + e^{-D^i(\phi(s_t),\, \phi(s_{t+1}))}}\Big) $$

**설정.** 로봇은 자유도 16(다리 관절 12, 바퀴 4)이다. 서술자 $\phi(s)$는 50차원이다. 몸통의 선속도·각속도·중력 방향·지면 위 높이, 관절 위치와 속도, 몸통 기준 바퀴 위치를 잇는다.
Isaac Gym 환경 4096개를 과제 난이도에 따라 1:1:5로 나눴다(걷기, 숙이기, 서기). 동작 데이터는 셋에서 왔다. 걷기는 다른 RL 정책, 숙이기는 IJRR 2022의 MPC 추종 기록, 앉기는 서기 기록을 거꾸로 돌린 것이다.
서기와 두 바퀴 주행은 데이터 없이 과제 보상으로 배우고, 데이터 없는 과제에서는 스타일 보상을 0으로 둔다(원문 II-D, III).

**결과.** 세 스타일을 함께 배우는 정책은 최고 과제 보상에 약 300 epoch 늦게 닿았지만, 최종 성능은 단일 과제 정책과 같았다(원문 III-A).
과제 보상만으로 배운 앉기는 앞다리를 편 채 넘어지며 실물 무릎의 안전 토크 한계를 넘었다. 서기 기록을 거꾸로 돌린 prior를 쓰자 뒷무릎으로 무게중심을 먼저 낮춘 뒤 앞으로 기울였다(원문 그림 5, III-B).

**sim-to-real.** 다리 관절은 actuator net으로 모델링했고, 속도 제어 바퀴에는 따로 모델을 두지 않았다.
서기의 가장 위험한 순간에 일부러 미는 시간 맞춘 밀기와, 관절 속도가 한계를 넘으면 에피소드를 끝내는 규칙으로 강건성을 높였다(원문 III-C).

**한계(저자).** 판별기와 정책의 갱신 횟수가 고정이라 균형이 깨지면 스타일 학습이 나빠진다. 보상 조정 시간은 줄지만 동작 데이터를 만드는 시간이 든다(원문 III-C, IV).

**travplan에 주는 것.** 모델 기반 최적화가 학습 정책의 교사가 되는 길이다. Planner D도 같은 관계다.
GuidancePlanner와 MPPI가 최적화한 4초 제어열이 시연이고(B.8.3), 그 위에 RL 후학습(TP-0066)을 얹었다. TP-0066은 모방 손실(가중치 0.5)로 시연에서 멀어지지 않게 한다.
Multi-AMP의 판별기 보상은 같은 역할을 다른 방식으로 한다. 특정 궤적에 묶지 않고 시연과 닮은 움직임만 요구한다.
그래서 시연과 다른 경로를 고르면서도 승차감 같은 스타일은 지킬 수 있다. 대가로 판별기와 정책의 학습 균형을 맞춰야 한다.

</details>

**바퀴·다리 로봇의 도시 내비게이션 — 학습 보행 정책 위에, 그 정책의 능력을 아는 학습 내비 정책을 얹었다**([arXiv:2405.01792](https://arxiv.org/abs/2405.01792), Lee·Bjelonic·Reske·Wellhausen·Miki·Hutter, Science Robotics 9(89) eadi9641, 2024, [프로젝트](https://junja94.github.io/learning_robust_autonomous_navigation_and_locomotion_for_wheeled_legged_robots/), [doi:10.1126/scirobotics.adi9641](https://doi.org/10.1126/scirobotics.adi9641)).
바퀴 달린 ANYmal이 모의 배송 임무를 킬로미터 단위로 자율 수행했다. 취리히 Glattpark에서는 245 m × 345 m 구역의 목표 13곳을 임의 순서로 돌며 모두 8.3 km를 갔고, 스페인 세비야에서도 임무를 돌렸다.
움직이는 동안(선속도 0.2 m/s 초과 표본)의 평균 속도는 1.68 m/s였다. DARPA SubT에서 주로 평지를 걸은 다리형 ANYmal(0.55 m/s)의 약 3배이고, 기계적 COT는 53% 낮다.

층은 셋이다. 맨 위는 사람이 그린 내비게이션 그래프 위의 Dijkstra 경로다. 가운데는 내비게이션 정책(HLC, high-level controller)이다.
HLC는 경로에서 뽑은 waypoint 둘, 로봇 앞 3 m와 옆·뒤 1.5 m의 높이 스캔, 0.5 m 간격으로 남긴 최근 방문 위치 20개와 머문 시간, 보행 정책의 GRU 은닉 상태를 받는다.
출력은 10 Hz 몸체 속도 명령이다. 맨 아래는 보행 정책(LLC, low-level controller)이고, 50 Hz로 관절 12개의 목표 위치와 바퀴 4개의 속도를 낸다.
언제 걷고 언제 굴러갈지는 사람이 정하지 않았다. HLC의 보상에는 LLC의 보상(속도 추종, 토크·관절 속도 벌점)이 상수 배로 더해진다.
그래서 HLC는 LLC가 따라가기 쉬운 부드러운 명령을 내도록 배우고, 평지에서는 대부분 굴러간다.

**travplan에 주는 의미.** 층의 대응은 이렇게 읽는다. 그래프 경로는 GuidancePlanner(Dijkstra)에 해당한다. HLC는 travplan의 Planner D와 MPPI Controller를 한 망으로 합친 것이다.
LLC 자리는 travplan에서 스워브 모듈 역기구학이 채운다(모델 기반, 비동축은 고정점 반복 3회).
==이 논문이 학습 HLC로 얻은 것의 핵심은 하위 층이 실제로 어떻게 따라오는지 아는 상위 층이다.==
travplan은 그중 지연 하나를 시뮬 plant에 맞춘 rollout 모델로 넣었다(TP-0150, 레벨 3 치명 55에서 4로). 실물 하위 층에 대해서는 아직 없다.
바로 가져올 셋(위치 기억, 방향별 step 비용, 보행자 높이 덮어쓰기)과 구현 메모는 아래 토글 끝에 있다.

![바퀴·다리 도시 내비 Fig. 1](https://arxiv.org/html/2405.01792v1/figure1_highlights.png)
*그림 — 바퀴·다리 도시 내비게이션 (Fig. 1): 실외·실내 시험 장면 16장. (A) 보행 과제(철로, 나무 조각 바닥, 풀밭 계단, 돌 계단), (B) 내비게이션 과제(움직이는·멈춘 장애물, 복잡한 지형, 좁은 공간), (C) 취리히, (D) 세비야. 출처: [arXiv:2405.01792](https://arxiv.org/abs/2405.01792)*

![바퀴·다리 도시 내비 Fig. 2](https://arxiv.org/html/2405.01792v1/figure2_overview.png)
*그림 — 바퀴·다리 도시 내비게이션 (Fig. 2): (A) 로봇과 탑재물(LiDAR 셋, 전방 스테레오 카메라, 배송함, 5G 라우터, GPS 안테나, 구동 바퀴). (B) 사람 둘레에 여유를 둔 높이 지도가 내비게이션 정책과 보행 정책 둘 다에 들어가고, 보행 정책의 은닉 상태는 내비게이션 정책으로 돌아간다. 내비게이션 정책은 waypoint 둘과 방문 위치·시간까지 받아 10 Hz로 명령을 내고, 보행 정책이 50 Hz로 관절과 바퀴를 움직인다. (C) 학습 환경에서는 가능한 경로(파랑) 가운데 하나를 뽑아(주황) waypoint를 주고 움직이는 장애물을 넣는다. 출처: [arXiv:2405.01792](https://arxiv.org/abs/2405.01792)*

<details markdown="1">
<summary>자세히: 바퀴·다리 도시 내비게이션의 방법과 결과</summary>

**풀려는 문제.** 배송 로봇은 평지에서 빠르고 효율적이어야 하고, 계단과 턱도 넘어야 한다. 바퀴 로봇은 계단을 못 오르고, 다리 로봇은 느리다.
ANYmal은 한 번 충전으로 최대 1시간을, 평균 2.2 km/h로 움직인다(서론). 바퀴 달린 다리 로봇은 둘을 함께 할 수 있지만 세 가지가 남아 있었다.
언제 걷고 언제 굴러갈지 정하는 일, 빠른 로봇에 맞는 반응 속도의 내비게이션, 이 둘을 도시 규모 자율 시스템으로 묶는 일이다.
기존 샘플링 계획기는 경로를 다시 짜는 데 몇 초가 걸리고, 추종기가 경로를 완벽히 따른다고 가정한다. DARPA SubT에서 팀 CERBERUS의 로봇은 경로 중간에 멈춰 다시 계획하거나 지그재그로 움직였다.

**로봇과 센서.** 위 Velodyne VLP-16은 위치 추정에 쓰고, 앞뒤 Robosense RS-Bpearl 돔 LiDAR 둘은 지형 지도(elevation_mapping_cupy)에 쓴다.
위치 추정은 Leica BLK2GO로 미리 스캔한 점군에 Open3D SLAM의 ICP(iterative closest point)로 맞추고, IMU·관절 오도메트리를 사전값으로 쓴다. 고층 건물 사이에서 GPS보다 강했다.
사람 검출은 ZED 2i 스테레오 카메라로 하고, 20 m 안의 사람을 추적한다. 바퀴 반지름 0.14 m, 관절 최고 속도 45 rad/s라 하드웨어 한계는 6.3 m/s다.
평지 최고 5.0 m/s를 냈다.

**학습 순서.** 세 단계다. ① LLC 교사를 특권 정보로 PPO 학습한다. ② LLC 학생을 DAgger로 교사에게 맞춘다. ③ 학생 LLC를 고정하고 HLC를 PPO로 학습한다.
두 정책을 번갈아 다시 학습하는 단계도 시험했지만 효과가 작아 쓰지 않았다.

**LLC.** Miki 2022의 지각 보행 제어기(B.14.2, 인식 A.7.1)를 바탕으로 했다. 걸음 패턴을 강제하던 CPG(central pattern generator)를 빼고, 관절 위치 12개와 바퀴 속도 4개를 바로 낸다.
관측은 바퀴 둘레의 원형 높이 샘플, IMU의 가속도와 각속도, 관절 엔코더, 속도 명령이다. 상태 추정기가 낸 자세와 속도 대신 원시 IMU를 넣었다.
바퀴가 미끄러지거나 턱에서 떨어질 때 상태 추정 오차가 커지기 때문이다. 명령은 전진 ±2.5 m/s, 횡 ±1.2 m/s, 회전 ±1.5 rad/s 범위에서 뽑는다.
교사는 3층 MLP이고 특권 정보를 본다. 잡음 없는 관절 상태·접촉·지면 법선·접촉력·몸체 속도·중력 방향, 그리고 관절 마찰 상수다.
학생은 GRU이고 잡음과 편향을 넣은 IMU·관절·높이 샘플만 본다. 학습 지형은 Lee 2020의 지형 필터(인식 A.7)로 고른다.
속도 추종 오차가 명령의 20% 미만이면 성공으로 세고, 성공 비율이 두 문턱 사이에 드는 지형 파라미터만 남긴다.

**액추에이터 모델.** 관절은 SEA 토크 측정으로 학습한 actuator net(B.14.1)을 쓴다. 바퀴 모터는 토크를 재지 못한다.
그래서 속도 명령과 속도 이력에서 모터 전류를 내는 망을 배우고, 토크 상수와 감속비를 곱해 토크로 바꾼다. 마찰은 속도에 비례하는 항과 부호만 따르는 항 둘이다.
두 항의 상수는 무작위로 뽑고 교사의 특권 관측에 넣는다.

**HLC.** 관측은 넷이다. 높이 스캔은 지금 한 장에 0.1 s 전과 0.2 s 전 두 장을 더해 움직이는 장애물을 보게 했다. 직전 waypoint 둘과 직전 출력 셋도 넣어 궤적을 부드럽게 했다.
위치 이력은 PointNet처럼 1D CNN과 max pooling으로 순서와 무관하게 읽고, 높이 스캔은 2D CNN 3층과 MLP로 읽는다.
HLC를 10 Hz로 둔 것은 탑재 elevation mapping의 갱신 주기에 맞춘 것이다. 출력은 가우시안 대신 Beta 분포로 범위를 묶었다. 전진 −1.0–2.0 m/s, 횡 ±0.75 m/s, 회전 ±1.25 rad/s다.
정책은 평균 $a_1$과 집중도 $a_2$를 내고, $\alpha = a_1 a_2$와 $\beta = a_2 - a_1 a_2$를 계산한다. 전진 범위를 앞으로 치우친 것은 앞을 보는 카메라 쪽을 향하게 하려는 것이다.

**HLC 학습 환경.** 게임 엔진의 내비게이션 그래프를 빌렸다. WFC(Wave Function Collapse, 시뮬레이션 문서 S.2.2)로 계단·평지 타일을 이어 지형과 연결 그래프를 함께 만든다.
두 노드 사이 Dijkstra 경로에서 5–20 m 앞의 waypoint 둘을 준다. 0.1–0.5 m/s로 로봇을 향해 오는 상자를 동적 장애물로 넣는다.
보상은 처음에 경로를 따라 나아가는 속도를 주고, 그 몫을 점점 줄여 마지막에는 waypoint 도달의 희소 보상만 남긴다.

$$ r_{h,dense} = \mathrm{clip}\big(v \cdot \hat e_{wp^1},\ 0,\ v_{thres}\big) / v_{thres}, \qquad v_{thres} = 0.5 $$

첫 waypoint 0.75 m 안에서는 이 값이 1이다. 탐색 보너스는 위치 기록 $i$의 1.0 m 안에 있으면 그곳에 머문 스텝 수 $n^i_{buf}$만큼 벌한다. 첫 waypoint 0.75 m 안이면 벌하지 않는다.
HLC의 전체 보상은 $r_h + w_l\,(r_l + r_r)$이다. $r_l$과 $r_r$은 LLC의 추종 보상과 정규화 보상이고, $w_l$은 두 합의 크기가 비슷해지게 고른 상수다.

**전역 계획과 waypoint 선택.** 전역 경로는 사람이 오프라인으로 그린 희소 그래프 위의 Dijkstra다. waypoint는 anchor pursuit로 고른다.
다음 그래프 노드가 3 m 안이면 그 노드를, 아니면 경로 위 3 m 앞을 고르고, 노드는 건너뛰지 않는다. HLC는 학습 때 5–20 m 앞의 waypoint를 받았지만, 실물에서는 3 m로 줄여 썼다.

**도시 임무(그림 3, 4).**

| 항목 | 값 |
|---|---|
| Glattpark 총 이동 | 8.3 km, 목표 13곳, 실험마다 30분 넘게 |
| 사전 준비 | 245 m × 345 m를 휴대용 스캐너로 약 90분, 점군으로 만든 메쉬 위에 사람이 그래프를 그림 |
| 위치 추정 | 상단 VLP-16을 사전 점군에 맞춤. 점군은 위치 추정에만 쓴다 |
| 높이 지도 | 앞뒤 Robosense Bpearl 둘, GPU elevation mapping(인식 A.7.2) |
| 사람 검출 | ZED 2i, 20 m 안 추적, 반경 50 cm 높이 덮어쓰기 |
| 이동 중 평균 속도와 COT | 1.68 m/s, 0.16(그림 3은 0.17). 비교한 ANYmal은 0.55 m/s, 0.34 |
| 개입한 상황(세 종류) | 길 위의 아이(미리 정지), 그래프를 만든 뒤 자란 키 큰 풀(사람이 전역 재계획 지시), 긴 복도의 위치 추정 실패 |

속도와 COT는 선속도 0.2 m/s 초과 표본으로 쟀다. 주행 중 다리 관절의 기계적 COT는 약 0.01이었다. 무게를 네 다리에 고르게 싣고 관절을 거의 움직이지 않기 때문이다.
비교한 ANYmal 자료는 DARPA SubT에서 주로 평지와 도시형 지형을 걸은 ANYmal의 기록이다.

**국소 행동(그림 5).** 막힌 길에서 뒤로 물러나 벽을 따라가다 계단을 찾았다. 위치 기록이 이 탐색을 가능하게 했다.
사람이 서 있는 두 문 사이에서 로봇 폭만 한 틈을 지났다. 이때 사람 검출은 꺼져 있었다.
한쪽은 계단, 다른 쪽은 높이가 0–50 cm로 변하는 턱인 장애물에서는 두 해법이 나왔다. 계단으로 돌거나, 턱을 따라가 약 20 cm인 곳을 찾았다. 같은 턱도 내려갈 때는 더 높은 것을 넘었다.

**보행(그림 6).** 큰 턱에서는 기어가기와 주행을 섞은 비대칭 걸음을 썼다. 계단과 급경사에서는 트롯으로 걸었다.
바퀴 반지름만 한 요철은 다리를 능동 서스펜션처럼 써서 굴러갔다. 약 60 cm 탁자에서 주행해 내려올 때는 네 바퀴가 모두 뜨는 순간을 버텼고, 약 40 cm 블록은 무릎까지 써서 넘었다.
넘을 수 있는 턱은 전진 속도에 크게 달려 있다(그림 6C-i을 읽은 값). 0.2 m/s에서는 오름 약 0.15 m, 내림 약 0.2 m다.
오름은 1.2 m/s 이상에서 약 0.4 m에 이르고, 무릎이 닿아 더 오르지 않는다. 내림은 1.8 m/s 이상에서 약 0.6 m까지 간다.
시뮬 경사(마찰 0.7)에서는 0.5 m/s를 넘으면 걷기가 나타나며 오를 수 있는 경사가 27°에서 31°로 늘었다(그림 6C-ii).

**기존 계획기와의 비교(그림 7).** 같은 LLC 위에서 Wellhausen·Hutter의 도달 가능성 기반 샘플링 계획기(IROS 2021)와 맞댔다.
DARPA SubT에서 CERBERUS가 쓴 계열로, B.14.3의 ArtPlanner와 같은 줄기다. 실제 장소를 레이저로 스캔해 시뮬로 옮기고, 시작과 목표를 고정해 방법마다 10회 돌렸다.
elevation map 범위는 x·y 방향 3.5 m로 묶었다. 2 m/s에서 더 큰 지도는 매핑을 늦췄기 때문이다. 그 안에서 HLC는 앞 3 m·옆과 뒤 1.5 m를, 기준선은 반경 3.5 m를 본다(그림 7B).
계획 시간은 데스크톱(Ryzen 9 3950X, RTX 2080)에서 쟀다.

| 방법 | 실패 | 충돌 | 계획 시간 | 평균 추종 오차 |
|---|---|---|---|---|
| HLC | 30% | 0% | 평균 0.34 ms | 0.24 m/s |
| 기억 없는 HLC | 80% | 0% | 보고 없음 | 보고 없음 |
| 기준선 | 50% | 100% | 1 s를 넘기도 함 | 0.45 m/s |

추종 오차는 명령 속도 0.5 m/s 초과 표본으로 쟀다. 기준선의 문제는 둘이었다. 하나는 가림과 재계획 지연이다.
가린 곳을 지나갈 수 있다고 가정해야 길을 찾았고, 다시 계획하는 지연 때문에 늘 부딪혔다. 다른 하나는 추종 오차다. 먼 목표 자세가 큰 속도 명령이 되어 지나쳤다.
HLC의 실패는 넓은 곳에서 위치 기록 20개가 차서 탐색을 멈춘 경우였다. 기억 없는 HLC는 같은 행동을 되풀이하며 국소 최소에 갇혔다.

**구성 요소 절제(표 S1).** 무작위 지형 1,000개에서 60 s 안에 waypoint 50 cm 안에 들면 성공이다.
SPL은 성공한 에피소드마다 최단 경로 길이를 실제 이동 길이로 나눈 값의 평균이다(실패는 0, 식은 B.14.3의 Path-conditioned RL 토글).

| 정책 | 5–10 m SPL(성공률) | 10–20 m SPL(성공률) |
|---|---|---|
| HLC | 0.897 (0.901) | 0.689 (0.763) |
| 경로 표본 없음(장애물과 무관한 목표) | 0.858 (0.840) | 0.497 (0.559) |
| WFC 지형 없음 | 0.865 (0.871) | 0.302 (0.305) |
| 기억 없음 | 0.873 (0.897) | 0.526 (0.573) |
| 시간 추상화 없음(HLC 50 Hz) | 0.798 (0.823) | 0.370 (0.397) |
| 끝에서 끝(관절을 바로 냄) | 0.304 (0.318) | 0.045 (0.046) |

먼 목표일수록 학습 환경 설계(경로 표본, WFC 지형)와 계층 분리가 크게 작용한다. 기억은 먼 목표의 SPL을 0.163 올렸다.

![바퀴·다리 도시 내비 Fig. 5](https://arxiv.org/html/2405.01792v1/figure5_point_goals.png)
*그림 — 바퀴·다리 도시 내비게이션 (Fig. 5): 국소 내비게이션 다섯 장면. (A) 막힌 길에서 뒤로 물러나 벽을 따라가다 계단을 찾는다(빨간 선은 위치 기록). (B) 사람이 선 두 문 사이의 로봇 폭만 한 틈을 지난다. (C) 최고 50 cm 턱 앞에서 계단으로 돌거나 턱을 따라가 충분히 낮은 곳을 찾는다. (D) 30 cm 턱은 내려간다. (E) 사람을 검출하면 그 둘레 높이 스캔을 덮어써 피한다. 출처: [arXiv:2405.01792](https://arxiv.org/abs/2405.01792)*

![바퀴·다리 도시 내비 Fig. 6](https://arxiv.org/html/2405.01792v1/figure6_locomotion.png)
*그림 — 바퀴·다리 도시 내비게이션 (Fig. 6): (A) 높은 턱, 계단, 오르막, 요철, 내리막의 걸음새와 바퀴 접촉 순서. (B) 60 cm 탁자에서 굴러 내려가기와 약 40 cm 블록을 무릎까지 써서 넘기. (C) 전진 속도별로 넘을 수 있는 턱 높이(올라갈 때는 무릎 충돌로 막힌다)와, 시뮬레이션(마찰 0.7)에서 오를 수 있는 경사. 출처: [arXiv:2405.01792](https://arxiv.org/abs/2405.01792)*

![바퀴·다리 도시 내비 Fig. 7](https://arxiv.org/html/2405.01792v1/figure7_comparison.png)
*그림 — 바퀴·다리 도시 내비게이션 (Fig. 7): 실제 장면을 스캔해 만든 시뮬레이션에서 기존 샘플링 계획기와 비교했다. 방법마다 10회이고, 실패율은 HLC 30%, 기억 없는 HLC 80%, 기준선 50%, 충돌률은 0%, 0%, 100%다. HLC 추론은 평균 0.34 ms이고 기준선 계획은 1초를 넘기도 한다. 추종 오차 분포(E-iv)는 기준선에만 큰 값의 봉우리가 있다. 출처: [arXiv:2405.01792](https://arxiv.org/abs/2405.01792)*

**한계.** 저자가 밝힌 것: 기하 정보만 쓴다. 의미 정보는 사람 안전을 위한 높이 덮어쓰기뿐이다.
elevation mapping 때문에 시야가 앞 3 m로 좁고 지연이 있어, 하드웨어 최고 속도를 자율 주행에서 보이지 못했다. 지도와 그래프를 사람이 만든다.
우리가 보기에: 그림 7의 비교는 스캔한 한 장면에서 방법당 10회다. 도시 임무의 개입은 사례로만 적었고, 거리당 개입 수나 보행자 충돌 수가 없다. 세비야 임무는 사진(그림 1D)뿐이다.
제어기 코드는 공개하지 않았다. 논문이 적은 데이터 DOI(Dryad 10.5061/dryad.gxd2547tg)도 2026-10-06 현재 공개되지 않았다.
본문 수치끼리 작은 어긋남이 있다. COT는 본문 0.16, 그림 0.17이고, 하드웨어 최고 속도는 결과 절 6.3 m/s, 논의 절 6.2 m/s다.
TravMap 같은 명시적 비용 지도가 없어 실패 원인을 지도 쪽과 정책 쪽으로 가르기 어렵다. 프로젝트 페이지의 GitHub 링크는 Lee 2020의 자료 저장소로, 이 논문의 코드가 아니다.

**travplan에 주는 것.** 바로 가져올 것은 셋이다.
첫째, 위치 기억과 탐색 벌점이다. 막힌 턱을 따라가 넘을 수 있는 높이를 찾은 행동은, curb_ramp에서 Planner D가 경사로를 찾지 못하고 연석 앞을 오간 실패(TP-0050, B.15.4)와 같은 문제다.
travplan은 이 문제를 Guidance 폴백(TP-0078)으로 풀었고, 위치 기억은 학습 Planner 안에서 푸는 다른 해법이다.
둘째, 진행 방향에 따라 다른 step 비용이다. 지금 STEP 채널은 창 안의 최대 높이 차라 방향이 없다(`core/types.py`).
내림 턱 하나는 싸게 하고, 포트홀은 빠져나오는 올림에서 계속 막는 것이 목표다. 0.07 m 내림 턱 오탐(TP-0067)이 시험 장면이다.
셋째, 보행자를 높이 지도에 써 넣는 방식이다. 시간가변 비용 레이어(TP-0012)와 나란히 둘 가장 단순한 기준선이다.
논문은 어른을 피했다고 보고했지만 충돌 수치는 없고, 아이가 길에 있으면 사람이 멈췄다. travplan은 보행자 5명 조건에서 충돌을 720회 중 8회로 쟀다(TP-0154).

**travplan에 옮길 때.**
- MPPI의 방향별 step 비용: rollout 자세의 ELEV(`RolloutContext.attitude["z"]`)에서 스텝 간 부호 있는 높이 차를 만들고, 오름과 내림에 다른 문턱을 두는 `CostTerm`을 더한다. 최적화기(`mppi.py`)는 고치지 않는다.
- GuidancePlanner의 방향별 간선: 지금 간선 비용은 양 끝 칸 가중치의 평균이라 대칭이다. 그래서 목표에서 한 번 돌린 Dijkstra 거리를 그대로 cost-to-go로 쓴다(`planners/guidance.py`의 주석).
  방향별 간선을 넣으면 간선을 뒤집은 그래프(전치 행렬)를 목표에서 돌려야 cost-to-go가 맞다.
- 비대칭의 크기: 논문의 값(오름 약 0.4 m, 내림 0.6 m)은 무릎이 닿는 다리 로봇의 것이고, 운동량과 함께 자란다. 스워브의 오름 한계는 `max_step_m` 0.08 m다.
  내림 한계는 차체 바닥 높이(가정 0.10 m)와 바퀴 반지름(0.103 m)에 달려 있다. 먼저 기존 `chassis_feasibility`(TP-0082)로 재고, 메쉬 시뮬레이터(TP-0125)에서 샘플 배치 판정으로 옮긴다.
- 보행자 높이 덮어쓰기: 검출 위치 둘레 반경 0.5 m의 ELEV를 올리는 가장 단순한 판을 스택 하나로 두고, TP-0012의 시간가변 레이어와 같은 보행자 시나리오에서 맞댄다.
  논문처럼 높이 스캔 세 장을 쌓는 것은 Planner D 입력에 직전 크롭 두 장을 더하는 것에 해당한다.
- waypoint 선택: anchor pursuit(3 m)는 GuidancePlanner의 소목표(경로 위 `lookahead_m` 4.0 m)와 바로 비교되는 설계다.
- 수치를 맞댈 때: 추종 오차는 명령 0.5 m/s 초과, 속도와 COT는 선속도 0.2 m/s 초과 표본만 쓴 값이다. travplan 지표와 맞댈 때는 이 조건을 같이 적는다.

</details>

**RIVR(구 Swiss-Mile) — 이 계보의 상용화, 2026-03-19 Amazon 인수**([RIVR](https://www.rivr.ai), [The Robot Report 2026-03-19](https://www.therobotreport.com/amazon-acquires-robotic-doorstep-delivery-provider-rivr/), [Startupticker 2024-01-23](https://startupticker.ch/en/news/swiss-mile-launches-a-new-breed-of-robots-powered-by-ai)).
바퀴 달린 ANYmal 연구진이 세운 회사다. 2021-12 IEEE Spectrum이 RSL의 바퀴·다리 기술을 상용화할 Swiss-Mile을 소개했다.
법인 Swiss-Mile Robotics AG는 2023-04에 세웠다. 창업자는 다섯이다. Marko Bjelonic(CEO)·Giorgio Valsecchi·Lorenz Wellhausen·Alexander Reske·Marco Hutter다.
앞의 넷은 RSL 연구원 출신이고, Hutter는 RSL을 이끄는 교수다.

2025-01 이름을 RIVR로 바꾸며 문 앞 배송 쪽으로 무게를 옮겼다. 로봇은 연구 때 ANYmal을 썼고, 법인 설립 뒤에는 Unitree B2 플랫폼으로 옮겼다(The Robot Report 2024-09-03 정정문).
2세대 RIVR TWO는 자체 설계로 보도됐다. 공식 페이지 기준 RIVR ONE은 최고 14 km/h(8.7 mph)이고 적재는 30 kg 이상이다. 계단을 오르고, 로봇 팔로 대문을 연다.
2025-05 미국 오스틴에서 Veho와 소포 배송을, 2025-08 취리히 Oerlikon에서 Just Eat Takeaway.com과 음식 배송을 시범했다.
자율 스택은 시뮬레이션 강화학습과, 원격 개입으로 모은 실제 데이터의 지도학습으로 만든 신경망이라고 밝혔다.
2026-03-19 Amazon 대변인이 인수를 확인했고, 인수가는 공개하지 않았다.

**travplan에 주는 의미.** 보도 배달이라는 과제는 같고 폼팩터가 다르다. RIVR는 다리가 있어 계단과 높은 턱을 걷는다. travplan 스워브는 max_step 0.08 m를 넘는 턱을 피해야 한다.
그래서 RIVR에서 옮길 것은 학습 스택과 시뮬레이션 데이터로 실제 주문을 나르는 감독 아래의 시범 배송까지 갔다는 사실이다. 원격 개입을 학습 데이터로 돌리는 순환 구조도 옮길 만하다.
경로 선택 기준은 옮기지 않는다. Amazon은 2022년 바퀴 6개짜리 보도 배달로봇 Scout 사업을 접었고, 2026년 계단을 오르는 RIVR를 샀다.
travplan 벤치마크 시나리오에는 계단이 없고, 연석(0.15–0.24 m)은 경사로로 돌아가는 과제(curb_ramp)로만 나온다. B.6d의 Coco Robotics와 나란히 보면, 바퀴형은 Coco, 다리형은 RIVR가 기준 사례다.

![Multi-AMP Fig. 4](https://arxiv.org/html/2203.14912v1/StandupSequenceReal.jpg)
*그림 — Multi-AMP (Fig. 4): 원문 그림의 실물 부분이다. 바퀴·다리 로봇이 네 바퀴 자세에서 뒷바퀴 둘로 일어선다. 몸통에 Swiss-Mile 표식이 보인다. 법인 설립(2023-04) 전 RSL의 연구 로봇이며, RIVR ONE이나 RIVR TWO 제품 사진이 아니다. 출처: [arXiv:2203.14912](https://arxiv.org/abs/2203.14912)*

<details markdown="1">
<summary>자세히: RIVR 연표와 자주 인용되는 수치의 출처</summary>

**시범과 제품의 세부.** 2024-01에는 Unitree 하드웨어 위에서 물류·감시·건설·보안을 함께 겨냥했다(적재 최대 60 kg).
2026-03 공개한 RIVR TWO는 55 L 적재함을 위에서 채우고, 문 앞에서 앉아 바닥으로 내려놓는다.
오스틴은 직원이 동행한 로봇 한 대가 하루 5–6시간씩 몇 주를 달렸고, 취리히는 2개월 시범 가운데 첫 30일 안전 요원이 동행했다.
Amazon은 이 인수를 연구 투자로 설명했고, 배송 협력사와 현장 시험부터 하겠다고 알렸다.

| 시기 | 사건 | 출처 |
|---|---|---|
| 2018–2022 | 바퀴 ANYmal 논문 다섯 편, Bjelonic 박사 논문(2021) | 각 논문, Diss. ETH 27527 |
| 2021-12 | IEEE Spectrum이 Swiss-Mile을 RSL 바퀴·다리 기술의 스핀오프로 소개. 최고 22 km/h 주행과 두 바퀴 서기를 시연. 당시 초점은 지도 작성과 점검이었고 배송은 장기 비전이었다 | [IEEE Spectrum 2021-12-06](https://spectrum.ieee.org/delivery-robot-anymal) |
| 2022 | Multi-AMP 실험 로봇 몸통에 Swiss-Mile 표식 | arXiv:2203.14912 그림 3, 4 |
| 2023-04 | Swiss-Mile Robotics AG 설립 | Startupticker 2024-01-23 |
| 2024-01 | 350만 투자 공개(같은 기사 안에서 스위스프랑과 달러로 엇갈림). Linear Capital, Agile Robots, Sequoia Capital China. 직원 10명. 아시아·중동·유럽에 유료 고객 | Startupticker 2024-01-23 |
| 2024-04 | Science Robotics 바퀴·다리 도시 내비 논문. 저자 셋이 Swiss-Mile 소속 | doi:10.1126/scirobotics.adi9641 |
| 2024-08 | 2,200만 달러 시드. Bezos Expeditions와 HongShan 공동 주도, Amazon Industrial Innovation Fund와 Armada Investment 참여 | Netzwoche 2024-08-30, [The Robot Report 2024-09-03](https://www.therobotreport.com/swiss-mile-raises-22m-for-wheeled-quadruped/) |
| 2025-01 | RIVR로 개명 | [The Robot Report 2025-01-30](https://www.therobotreport.com/swiss-mile-rebrands-to-rivr-continues-developing-wheeled-quadrupeds/) |
| 2025-05-27 | 오스틴에서 Veho와 소포 배송 시범. 로봇 한 대가 몇 주 동안 하루 5–6시간 운행. 영국 Evri와도 협력 | [Veho 발표](https://www.shipveho.com/blog/veho-and-rivr-partner-to-improve-e-commerce-delivery-through-ai-powered-robots), [TechCrunch 2025-05-27](https://techcrunch.com/2025/05/27/veho-is-piloting-rivrs-dog-like-robots-for-last-100-yards-parcel-delivery-in-austin/) |
| 2025-08 | 취리히 Oerlikon에서 Just Eat Takeaway.com과 2개월 음식 배송 시범. 첫 30일은 RIVR 안전 요원 동행, 이후 관제 센터에서 원격 | [Netzwoche 2025-08-22](https://www.netzwoche.ch/news/2025-08-22/just-eat-testet-autonome-lieferroboter-in-zuerich) |
| 2026-03 | 2세대 RIVR TWO 공개 | [RIVR 공식 페이지](https://www.rivr.ai/rivr-two.html), Engadget 2026-03-19 |
| 2026-03-19 | Amazon이 인수 확인, 금액 비공개 | The Robot Report, Engadget 2026-03-19, SiliconANGLE 2026-03-20 |

| 항목 | 값 | 출처 |
|---|---|---|
| 창업자 | 다섯(Bjelonic, Valsecchi, Wellhausen, Reske, Hutter) | Startupticker 2024-01-23 |
| 최고 속도 | RIVR ONE 공식 14 km/h(8.7 mph). Just Eat 발표와 The Robot Report는 15 km/h | [RIVR ONE 공식 페이지](https://www.rivr.ai/product.html), Netzwoche 2025-08-22 |
| 적재 | RIVR ONE 30 kg 이상, RIVR TWO 55 L. 40 L는 2025-08 Just Eat 발표의 값 | RIVR 공식 페이지, Netzwoche 2025-08-22 |
| 1회 충전 | 30 km 이상, 충전 2–3시간 | RIVR 공식 페이지 |
| 플랫폼 | 연구 때 ANYmal, 법인 설립 뒤 Unitree B2, RIVR TWO는 자체 설계 | The Robot Report 2024-09-03 정정문, 2026-03-19 |
| 투자 | 2,200만 달러 시드(2024-08), 누적 2,500만 달러 이상 | Netzwoche 2024-08-30, TechCrunch 2025-05-27 |
| 기업가치 | 1억 달러(TechCrunch 2025-05), 1.1억 달러(Engadget 2026-03)로 보도가 다르다 | 각 기사 |
| 자율 스택 | 시뮬레이션 RL과 원격 개입 데이터의 지도학습, 로봇 팔로 대문 열기 | [RIVR 기술 페이지](https://www.rivr.ai/technology.html) |

2차 기사인 Deep Tech Nation은 창업자를 넷으로, 제원을 15 km/h와 40 L로 적어 1차 출처와 다르다. 이 절은 1차 출처를 따른다.

</details>

#### B.14.5 사람들

**RSL 계보의 도구와 회사는 몇 사람의 박사 과정에서 나왔다.** 아래 표는 travplan이 쓰거나 이 절이 다루는 결과물만 사람별로 묶었다.
이후 경력은 공식 페이지나 주요 보도에 적힌 것만 적었다(2026-10-06 확인). ETH Foundation은 Hutter 그룹에서 ANYbotics 뒤로 스타트업 일곱이 더 나왔다고 적는다(2024 Rössler 상).

| 사람 | RSL에서 남긴 것 | 이후 |
|---|---|---|
| Marco Hutter | RSL을 이끄는 ETH 교수. 이 절 논문 대부분의 마지막 저자 | ANYbotics(2016)·Swiss-Mile(2023)·Flexion(2024-12) 공동 창업. Flexion에서는 자문을 맡는다(팀 페이지). 2023-12 The AI Institute(처음 이름 Boston Dynamics AI Institute, 지금 RAI Institute) 취리히 책임자로 발표됐고, 2025-09 인터뷰 기준 교수 50%, 소장 50%로 일한다. 2024 Rössler 상. 2026-09 SoftBank가 Hyundai에서 RAI Institute를 인수하기로 합의했다는 보도가 있고, 미국 외국인투자심의위원회(CFIUS)가 심사 중이다 |
| Péter Fankhauser | `elevation_mapping`(CLAWAR 2014, RA-L 2018)과 `grid_map` 저자 | ANYbotics 공동 창업자, CEO |
| Martin Wermelinger | `traversability_estimation` 저자(Fankhauser, Kaestner와 함께) | 확인하지 못했다 |
| Jemin Hwangbo | actuator net(Science Robotics 2019) 1저자. 그 접촉 솔버가 RaiSim이 되어 Lee 2020의 시뮬레이터가 됐다 | KAIST RaiLab(Lee 2020에 KAIST 소속을 함께 적음) |
| Joonho Lee | 험지 blind 보행(2020)과 바퀴·다리 도시 내비(2024) 1저자, Multi-AMP 공저 | 2024 논문 출판 때 Neuromeka(서울) 소속 |
| Takahiro Miki | 인식 보행(Science Robotics 2022)과 elevation_mapping_cupy(IROS 2022) 1저자 | 확인하지 못했다 |
| Lorenz Wellhausen | ArtPlanner 1저자, 험지 blind 보행·도시 내비·elevation_mapping_cupy 공저 | Swiss-Mile 공동 창업 |
| Nikita Rudin | legged_gym(CoRL 2021)과 Rudin 2022(IROS) 1저자, ANYmal Parkour 공동 1저자(Hoeller와), Multi-AMP 공저 | NVIDIA 연구원(Isaac Gym 논문 공저)을 거쳐 2024-12 취리히에서 Flexion 공동 창업(CEO) |
| David Hoeller | ANYmal Parkour 공동 1저자(Rudin과), legged_gym·SRU 공저 | Flexion 공동 창업(CTO) |
| Jonas Frey | WVN(RSS 2023) 1저자, FDM·WayTrace 공저 | Stanford(Marco Pavone)와 UC Berkeley(Jitendra Malik)의 박사후연구원(본인 홈페이지, 2026-10-07) |
| Pascal Roth | ViPlanner(ICRA 2024)와 FDM(RSS 2025) 1저자, WayTrace 공저 | FDM 프로젝트 페이지 소속은 ETH Zürich와 NVIDIA. WayTrace(2026-11)에도 RSL과 NVIDIA 취리히를 함께 적었다 |
| Manthan Patel | WayTrace(arXiv 2026-11) 1저자, 교신 저자 | 논문 소속은 RSL |
| Fan Yang | iPlanner(RSS 2023)와 SRU(IJRR) 1저자, Path-conditioned RL 공저 | 확인하지 못했다 |
| Fabian Jenelten | DTC(Science Robotics 2024) 1저자, elevation_mapping_cupy 공저 | 2026 UMV 설계 논문(B.16.4)의 소속 표기는 RAI Institute 취리히 |
| Marko Bjelonic | 바퀴 ANYmal 다섯 편(2018–2022) 1저자, 박사 논문(2021) | Swiss-Mile과 RIVR 공동 창업자, CEO. 2026-03 Amazon 인수 |
| Giorgio Valsecchi | 바퀴·다리 로봇 하드웨어(Science Robotics 2024 감사의 글) | Swiss-Mile 공동 창업 |
| Alexander Reske | MPC 모방 다중 걸음새 학습(ICRA 2021) 1저자, 2024 도시 내비 공저 | Swiss-Mile 공동 창업 |
| C. Dario Bellicoso | ZMP 운동 최적화(RA-L 2018) 1저자, Keep Rollin' 공저 | Rolling in the Deep 투고(2019-09) 때 Boston Dynamics 소속 |

**travplan에 주는 의미.** travplan이 기대는 저장소의 상태를 사람과 함께 읽을 수 있다. `elevation_mapping`은 README 맨 위에서 유지보수 종료를 알렸고, 지금 관리자는 ANYbotics 쪽이다.
`traversability_estimation`은 2023-06 이후 멈췄다. elevation_mapping_cupy는 `main`이 2025-05에 멈췄지만 `ros2` 가지에서 v2.2.0(2026-07, ROS 2 Jazzy)까지 나왔다.
travplan은 emap 코어를 벤더링해 쓰므로 상류가 멈춰도 L1 인식 루프는 그대로 돈다. 벤더링한 코어와 상류의 차이는 P1(ROS 2 Jazzy) 전에 비교한다.
상류의 최근 커밋 가운데 관측 나이 추적과 구멍 국소 인페인팅은 travplan의 미관측·가림 처리(TP-0044·TP-0047)와 주제가 겹친다.

#### B.14.6 travplan이 가져올 순서

**RSL에서 travplan이 가져올 것을 바로 쓸 수 있는 순서로 놓으면 일곱이다.**

1. **Planner D 선택기의 실패 확률 머리(FDM, B.14.3).** 라벨은 시뮬 판정(GT cost 0.95 이상, roll·pitch 한계, 보행자 충돌)에서 공짜로 나온다.
   평가는 그 머리가 아니라 차체 기준 `chassis_feasibility`(인식 문서 A.13.5)나 도달 수로 한다. ArtPlanner가 자기 비용망으로 채점한 순환을 피하기 위해서다.
2. **진행 방향에 따른 step 비용(도시 내비, B.14.4).** MPPI에는 `CostTerm` 하나로, Guidance에는 간선을 뒤집은 그래프로 넣는다. 내림 턱 오탐(TP-0067)이 시험 장면이다.
3. **경로 문맥과 위치 기억(Path-conditioned RL, 도시 내비).** curb_ramp 레벨 3에서 경사로를 지나친 Planner D의 실패(TP-0143)에 대한 후보다.
   관측과 지평을 넓히는 TP-0145와 함께 본다. 학습 경로에는 최적 경로, 돌아가는 경로, 흔든 경로를 섞는다.
4. **시뮬레이터의 지연과 병렬화(actuator net, legged_gym, B.14.1).** 지연을 아는 rollout(TP-0150)이 첫 결과다.
   실물 기록은 넓은 주파수를 덮게 모으고, RL 후학습의 rollout은 지도 생성부터 GPU로 옮긴다(TP-0084).
5. **지도 σ의 해석적 후보(elevation mapping, B.14.1).** 반 칸 수평 분산을 이웃 높이의 퍼짐으로 바꾸는 2014년 융합식을 TP-0054의 민감도 σ와 맞댄다.
6. **P1 데이터 계획(FDM).** Isaac Lab 병렬 수집과 실물 미세 조정의 절차를 P1 Isaac 단계의 데이터 계획으로 쓴다.
7. **학습 Controller의 학습 절차(DTC, B.14.2).** 학습 Controller를 키울 때 계획 갱신을 사건마다로 묶고, 경로 입력에도 지도 오차 크기의 교란을 넣는다.

같은 문제를 제어 이론 쪽에서 푼 Zeilinger 그룹의 결과는 Controller 문서 E.5–E.7에 있다. 두 연구실을 나란히 보면 차이가 선명하다.
==Zeilinger 그룹은 불확실성을 σ로 재서 제약을 조이고, RSL은 실패를 직접 예측해 비용에 넣는다.==
travplan의 TP-0068·TP-0069는 앞쪽이고, Planner D 선택기의 실패 확률은 뒤쪽이다. 둘은 배타적이지 않다. 가림으로 못 본 칸(TP-0047)은 σ의 몫이고, 본 포트홀 가장자리는 실패 확률의 몫이다.

<!-- tab: NVIDIA·DeepMind·취리히·RAI -->

**읽는 법.** B.16은 두 탭에 걸친다. 이 탭은 B.16 머리말(조직 표, 계보 그림 두 장, 연표, 자주 나오는 TP 표)과 네 조직(B.16.1 NVIDIA, B.16.2 Google DeepMind, B.16.3 취리히, B.16.4 RAI Institute와 Boston Dynamics)이다.
그 밖 연구실의 사족·휴머노이드, B.16 전체에서 travplan이 가져올 순서(B.16.7), 휴머노이드 주행(B.16.8)은 다음 탭 「다른 연구실·휴머노이드 주행」에 있다. 소절마다 첫 문단 아래 토글에 그 소절의 연구 목록 표가 있다.

### B.16 사족보행·휴머노이드 연구실별 계보: NVIDIA, Google DeepMind, 취리히, RAI Institute와 다른 연구실

**사족보행과 휴머노이드의 학습 연구는 몇 조직이 도구와 사람을 주고받으며 끌어 왔다.**
NVIDIA는 GPU 시뮬레이터와 학습 틀을 만들었다. Google DeepMind는 sim-to-real의 초기 교훈을 냈고, 2021년에 인수한 MuJoCo 위에 학습 도구를 쌓았다.
취리히에서는 ETH Zürich의 연구실, 그 출신이 세운 Flexion, Disney Research가 같은 학습 도구를 쓴다.
RAI Institute(Robotics and AI Institute)와 Boston Dynamics는 같은 Spot과 Atlas 위에서 학습 정책과 MPC를 어느 층에 둘지 시험했다.
==출발점은 달랐지만, 위 층이 짧은 궤적이나 명령을 내고 아래 층의 학습 정책이 따르는 두 층 구조에 여러 조직이 따로 닿았다.==
NVIDIA의 SONIC과 PARC, Flexion의 Reflect, RSL의 동작 생성 + 동작 추종 휴머노이드, RAI Institute의 Sumo가 그 예다. travplan의 Planner와 Controller 분리도 같은 경계에 서 있다. 다만 travplan의 아래 층은 학습 정책이 아니라 MPPI와 NMPC다.
그래서 travplan이 가져올 것은 로봇 형태가 아니라 두 층을 함께 학습하는 절차, plant를 실물에 맞추는 절차, 두 층 사이의 인터페이스다.

이 절은 같은 탭의 두 절과 짝을 이룬다. B.12는 로봇 종류별 공개 Planner 스택을 모았고, B.14는 ETH RSL 한 연구실을 층별로 깊게 읽었다.
B.16은 RSL 밖의 연구실과 회사를 조직별로 묶는다. B.14가 다룬 RSL 연구는 가리키기만 한다. B.14에 없던 RSL 연구(PACE·AME-2·Parkour in the Wild 등)는 B.16.3에 카드로 둔다.
하위 제어 쪽의 깊은 읽기는 Controller 문서에 있다. 사족보행 RL의 공개 학습 틀과 코드는 F.6에, Extreme Parkour의 논문·코드 정독은 F.6.2에 있다.
GR00T 분리형 전신 제어기(WBC, whole-body control)는 F.8에 있다. 휴머노이드 회사의 인식·내비게이션 스택(Figure·LimX·Flexion 등)은 인식 문서 A.8.1에 있다. 이 절은 그 절들을 가리키기만 한다.

**읽는 법.** 아래 표는 조직마다 무엇에 걸었고 travplan의 어디에 닿는지를 한 줄로 준다. 계보 그림 두 장은 사족·바퀴 다리와 휴머노이드로 나눠, 뒤 연구가 앞 연구를 직접 쓴 관계를 잇는다.
연표는 그림 아래 토글에 있다. B.16.1–B.16.4는 네 조직이고, B.16.5와 B.16.6은 그 밖 연구실의 사족과 휴머노이드다(B.16.5부터는 다음 탭).
소절마다 첫 문단 아래 토글에 그 소절에서 다룬 연구의 목록 표가 있다. 표의 '다룬 곳'에서 '이 소절'은 그 소절에 카드나 문단이 있다는 뜻이고, 괄호 안은 그 자리(다른 카드나 문단, 갈래 소개, 토글)다.
'표만'은 그 표에만 있다는 뜻이다. B.16.7은 travplan이 가져올 순서다. 소속과 공개 코드는 2026-10-07에 확인했다.
B.16.8은 그 뒤에 더한 휴머노이드 주행 소절이다. 몸체를 가리지 않는 내비 스택(CMU)과, 학습 정책의 출력을 실행 가능한 집합으로 투영하는 연구(PADP·CMP·FIBER)를 다룬다(2026-10-21 확인).
B.16.8에는 지형을 모르는 전신 동작을 넘기는 원격조종 NEXUS도 비교 카드로 있다(2026-10-26 추가, 방법과 수치는 B.16.6).

**이 절에 자주 나오는 travplan 결과.** 카드의 'travplan에 주는 의미'가 자주 기대는 작업이다. 상태는 2026-10-07의 TODO 기준이다.

| TP | 상태 | 무엇인가 | 읽을 곳 |
|---|---|---|---|
| TP-0066 | Done | Planner D 폐루프 RL 후학습. 후보 묶음의 상대 이점을 AWR(advantage-weighted regression) 가중치로 바꿔 flow matching을 미세 조정했다 | B.15.3 |
| TP-0150 | Done | plant 지연을 아는 MPPI rollout(`mppi_plant_lag`). 권장 L1 + 스워브 plant 레벨 3에서 치명이 55에서 4로 줄었다. rollout의 지연을 plant와 같게 둔 시뮬 결과라, 올바른 명목 모델의 값을 보여 줄 뿐 실물 보정의 근거는 아니다 | MPC 문서 M.3.22 |
| TP-0128 | Done | Playground의 학습 Controller TinyPolicy. GT 지도로 배우고 belief 지도에서 돈다 | Controller 문서 E.12 |
| TP-0068 | Done | GP 잔차 동역학. 명목 모듈 모델 위의 잔차를 GP로 배운다 | MPC 문서 M.3.12 |
| TP-0078 | Done | Guidance 폴백(`planner_df`). Planner D 후보가 치명으로 몰린 계획이 이어지면 Guidance 경로를 후보로 쓴다 | B.15.2 |
| TP-0135 | Done | Playground 휴머노이드와 GR00T 분리형 WBC 층. 위에 앉은 MPPI가 하체 지연을 알아야 했다 | Controller 문서 E.13 |
| TP-0055 | Backlog | Planner D를 L1 belief로 다시 학습(DAgger) | — |
| TP-0124 | Backlog | MPPI·MPC 예측 모델의 계층(기구학, 동역학, 학습) | — |
| TP-0126 | Doing(2026-12-14 갱신) | 학습 forward dynamics 모델(FDM)을 MPPI rollout 모델로. 2026-12-14 사용자 결정으로 Isaac Lab 3.0 + Newton의 Unitree 로봇(Go2 → B2-W → G1)에서 진행한다(TP-0184–0188) | B.15.13 |
| TP-0032 | Backlog | L0의 지연·자기 위치 잡음 무작위화 | — |
| TP-0043 | Backlog | sim-to-real 예측력 프로토콜 | — |

| 조직 | 건 것 | 사족 | 휴머노이드·이족 | 시뮬레이터·기반 모델 | travplan과 닿는 곳 | 소절 |
|---|---|---|---|---|---|---|
| NVIDIA(GEAR·DAIR 등 연구 조직) | 다리 로봇 학습이 도는 토대(GPU 시뮬레이터, 학습 틀, 모션 데이터)와 범용 휴머노이드 추종기 | DrEureka(Go1), Neural Scene Representation(ANYmal, ETH 공저) | ASE·MaskedMimic·PARC(시뮬레이션 캐릭터), HOVER(H1), SONIC·VIRAL·DoorMan·GRAIL(G1) | Isaac Gym, Orbit·Isaac Lab(ETH 공동), Newton(공동), GR00T N1–N1.7 | PARC의 생성기–추종기 데이터 고리, 보상 인지 물리 prior(RAPP)로 무작위화 범위 재기, HOVER 명령 마스크(TP-0128) | B.16.1 |
| Google DeepMind(구 Google Brain 로보틱스와 DeepMind) | 시뮬레이터를 실물에 맞추기와 실물 학습에서 기반 모델의 전신 제어까지 | Minitaur sim-to-real, 동물 모방(Laikago), Visual-Locomotion·Safe RL, Barkour | OP3 축구 두 편, Gemini Robotics 2(Apollo 2) | Brax, MuJoCo·MuJoCo MPC·MJX(JAX판)·MuJoCo Playground, Gemini Robotics | 구동기·지연 모델(TP-0150, TP-0032), 학습 위 층 + MPC 아래 층, Barkour 시간 점수(TP-0038), 적응 증류 가중(TP-0066) | B.16.2 |
| 취리히(RSL 밖 ETH 연구실, Disney Research, Flexion) | 같은 학습 도구를 쓰는 연구실·회사·기업 연구소의 망 | Resilient 내비, PACE, AME-2, Parkour in the Wild, 바퀴 다리 Ascento·LEVA | BDX·Olaf·RobotMDM(Disney), RSL 동작 생성 + 동작 추종(G1), Flexion Reflect | Kamino(Newton 통합), RWM(world model) | 생성기와 추종기 맞추기, plant 측정 보정(PACE, TP-0035), 가림 학습(TP-0055), σ 융합(AME-2, TP-0054), 조향 규칙(LEVA, TP-0034) | B.16.3 |
| RAI Institute·Boston Dynamics | 학습 정책과 MPC를 어느 층에 둘지 | Spot RL 보행(Boston Dynamics), Spot 고속 RL, ReLIC, Sumo, EVORA, 샘플링 MPC 시연 RL | ZEST(Atlas·G1), Atlas 대형 행동 모델(Boston Dynamics·TRI), Sumo(G1, 시뮬레이션), 바퀴 이족 Roadrunner | judo(MuJoCo 샘플링 MPC), Spot RL Researcher Kit(Isaac Lab) | 하위 정책을 rollout에 넣는 축(TP-0124, TP-0150), 미끄럼 분포(EVORA), 분포로 plant 맞추기(TP-0043) | B.16.4 |
| 다른 연구실의 사족(UC Berkeley·CMU, MIT, KAIST, CMU LeCAR, Unitree, Tencent) | 적응, 안전, 무른 지면, 시각 | RMA, VP-Nav, 깊이 보행, Rapid Locomotion, Walk These Ways, ABS, Raibo·라이보2, Go2, Lifelike Agility(Tencent MAX) | — | RaiSim, Cheetah-Software, unitree_rl_gym·unitree_rl_lab | 실행 되먹임(VP-Nav), 지연 추정(RMA), 학습 폴백 감시(ABS, TP-0078), 격자 커리큘럼, 에너지 기록(TP-0043) | B.16.5 |
| 다른 연구실의 휴머노이드(UC Berkeley, CMU LeCAR, Stanford, UC San Diego, 칭화대, HKUST, Amazon FAR, Oregon State·Agility) | transformer 정책, 동작 추종, 행동 잔차 | — | HT·NTP·HT-2(Digit), Cassie RL, Berkeley Humanoid, BeyondMimic, H2O·OmniH2O·ASAP, HumanPlus, ExBody·ExBody2, Humanoid Parkour, VideoMimic, PHP, HumanX | 자체 시뮬레이터 없이 Isaac Gym·Isaac Lab·MuJoCo 위에서 학습 | 모방 가중 일정(TP-0066), 명령 쪽 학습 보정과 개루프 재생(TP-0124), 위치 목표 인터페이스 | B.16.6 |

![B.16 계보: 사족·바퀴 다리](assets/figs/legged_labs_quadruped.webp)
*그림 — B.16 계보(사족·바퀴 다리): 이 절의 사족·바퀴 다리 연구와 그 토대(시뮬레이터·학습 틀) 45개를 연구실별 띠 여섯 개에 처음 공개된 달 순서로 놓았다. 띠는 위에서부터 NVIDIA, Google DeepMind, 취리히(ETH Zürich·Disney Research·Flexion), RAI·BD(RAI Institute·Boston Dynamics), 미국 대학, 아시아·기타다. 상자가 겹치지 않게 가로로 0.3년 안에서 옮겼다. 상자 안 괄호는 발표처이고, 테두리 색은 로봇 갈래다. 바퀴·다리 상자에는 두 바퀴 이족인 Ascento와 Roadrunner도 넣었다. 점선 상자 넷은 B.14에서 다룬 ETH RSL 연구다. 화살표 26개는 뒤 연구가 앞 연구의 코드·방법·로봇을 직접 쓴 관계만 잇는다(LocoFormer는 자기 중심 깊이 보행의 무작위화 항목을 넓혀 썼다). 같은 1저자이거나 기준선으로 비교만 한 관계는 잇지 않았다. LEVA는 Ascento 계단 논문(2024)의 방식을 썼지만, 상자는 ICRA 2019 판이라 잇지 않았다. 시뮬레이터는 거의 모든 연구가 쓰므로 Isaac Gym 위의 legged_gym과 Orbit에서 이어진 Isaac Lab만 화살표로 그렸다. 출처: travplan `scripts/make_doc_figures.py`의 `fig_legged_labs_quadruped`*

![B.16 계보: 휴머노이드](assets/figs/legged_labs_humanoid.webp)
*그림 — B.16 계보(휴머노이드): 이 절의 휴머노이드·이족 연구와 그 토대 33개를 같은 띠 여섯 개에 처음 공개된 달 순서로 놓았다. 휴머노이드 연구는 2021년 뒤에 몰려 있어서 가로축을 2021년부터 그렸다. 상자가 겹치지 않게 가로로 0.3년 안에서 옮겼다. 파란 테두리의 Robot Parkour Learning은 Humanoid Parkour가 이어받은 사족 연구다. 화살표 21개는 뒤 연구가 앞 연구의 코드·방법·데이터를 직접 쓴 관계만 잇는다. 같은 1저자이거나 기준선으로 비교만 한 관계는 잇지 않았다. 시뮬레이터 화살표는 대표만 그렸다(Isaac Gym에서 ASE·HT로, Isaac Lab에서 BeyondMimic·ZEST로). 출처: travplan `scripts/make_doc_figures.py`의 `fig_legged_labs_humanoid`*

<details markdown="1">
<summary>자세히: 연표(2017–2026)</summary>

연도마다 조직별로 처음 공개된 순서로 적었다. 괄호 안의 두 자리 수는 달이고, 월-일은 발표일이다. 연구의 자세한 내용은 각 소절의 카드에 있다.

| 연도 | 조직 | 연구·사건 |
|---|---|---|
| 2017 | Google DeepMind | 다양한 지형과 전진 보상만으로 시뮬레이션 몸체가 달리고 뛰는 것을 보인 Heess 외(arXiv, 07) |
| 2018 | NVIDIA | FleX 기반 GPU 분산 RL 시뮬레이션(Liang 외, CoRL 2018, 10). Isaac Gym의 전신 |
| 2018 | Google DeepMind | Minitaur sim-to-real(Tan 외, RSS 2018, 04), PMTG(CoRL 2018, 10), 시뮬레이터 없이 실물 Minitaur가 배운 보행(Haarnoja 외, arXiv 12, RSS 2019) |
| 2018 | 다른 연구실의 사족 | MIT Cheetah 3의 볼록 MPC(IROS 2018, 10) |
| 2019 | Google DeepMind | 실물 데이터 4.5분으로 배운 동역학 모델과 MPC(Data Efficient RL, CoRL 2019, 07) |
| 2019 | 취리히 | 두 바퀴 점프 로봇 Ascento(ETH Autonomous Systems Lab, ICRA 2019, 05) |
| 2019 | 다른 연구실의 사족 | Mini Cheetah(MIT, ICRA 2019, 05) |
| 2020 | Google DeepMind | 사람 개입을 줄인 실물 학습(Ha 외, arXiv 02, CoRL 2020), 개 동작 모방(Peng 외, arXiv 04, RSS 2020) |
| 2020 | 다른 연구실의 휴머노이드 | Cassie의 주기 보상 합성(Siekmann 외, Oregon State, arXiv 11, ICRA 2021) |
| 2021 | NVIDIA | Isaac Gym(arXiv 08, NeurIPS 2021 Datasets and Benchmarks) |
| 2021 | Google DeepMind | 학습 걸음새 전환(04), Google Research의 Brax(06), 실물 미세 조정(Smith 외, 10), DeepMind의 MuJoCo 인수(10-18), Visual-Locomotion과 OP3 하드웨어 학습(Bloesch 외, 둘 다 CoRL 2021, 11) |
| 2021 | 다른 연구실의 사족 | RMA(RSS 2021, 07), 에너지 최소화 걸음새(CoRL 2021, 10), VP-Nav(arXiv 12, CVPR 2022) |
| 2021 | 다른 연구실의 휴머노이드 | Cassie의 고유감각 계단 보행(Siekmann 외, RSS 2021, 05) |
| 2022 | NVIDIA | ASE(SIGGRAPH 2022, 05), Neural Scene Representation(ETH·NVIDIA, RA-L 2022, 06) |
| 2022 | Google DeepMind | Safe RL(03), AMP 스타일 보상(Escontrela 외, 03), Imitate and Repurpose(03), Semantics-Aware(06), PI-ARS(07), NeRF2Real(10), MuJoCo MPC(12) |
| 2022 | RAI Institute·Boston Dynamics | Hyundai Motor Group의 Boston Dynamics AI Institute 출범 발표(08-12) |
| 2022 | 다른 연구실의 사족 | 정책·상태 추정기 동시 학습(KAIST, 02), 학습 FDM + 정보 샘플러(KAIST, 04), Rapid Locomotion(MIT, 05), 자기 중심 깊이 보행(CoRL 2022, 11), Walk These Ways(MIT, 12) |
| 2023 | NVIDIA | Orbit(ETH·NVIDIA·토론토대, 01), Trace and Pace(CVPR 2023, 04), CALM(05), PHC(CMU·Meta, 05), Eureka(UPenn·NVIDIA, 10) |
| 2023 | Google DeepMind | Google DeepMind 출범(04-20), OP3 1대1 축구(arXiv 04), Barkour(05), SayTap과 Language to Rewards(06), MuJoCo 3.0.0과 MJX(10-18) |
| 2023 | 취리히 | RL + 모델 기반 제어(ETH Computational Robotics Lab, 05), 다접촉 로코매니퓰레이션 계획(Sleiman 외, 08), Barry(09), Disney 두 발 캐릭터 로봇의 IROS 2023 첫 공개(10), Resilient Legged Local Navigation(10), Risky Terrains(11) |
| 2023 | RAI Institute·Boston Dynamics | EVORA(MIT·RAI Institute, 11), RAI Institute가 당시 이름 The AI Institute로 Hutter를 취리히 사무소 책임자로 발표(12-06), VLFM(12) |
| 2023 | 다른 연구실의 사족 | 변형 지형 보행(KAIST, Science Robotics, 01), DribbleBot(04), Unitree Go2 출시(07), Tencent의 계층 사전학습 사족 Lifelike Agility(08), Crop-LSTM(09), Robot Parkour Learning(09), Extreme Parkour(09), unitree_rl_gym 공개(10), ASMP(11), HIMLoco(12) |
| 2023 | 다른 연구실의 휴머노이드 | Digit의 transformer 보행(HT, arXiv 03) |
| 2024 | NVIDIA | GTC 2024의 Project GR00T 발표(03), DrEureka(06), Isaac Lab 1.0(06), MaskedMimic과 ProtoMotions(09), HOVER(10), X-Mobility(10), NaVILA(12). 같은 연구진의 Eurekaverse(UPenn, 11) |
| 2024 | Google DeepMind | LMPC(02), OP3 축구의 Science Robotics 게재(04-10), 시각 축구(Tirumala 외, 05), Gameplay Filters(Princeton·Google DeepMind, 05), barkour_robot 공개(05), Apptronik과 전략 제휴(12-19) |
| 2024 | 취리히 | FLD(ICLR 2024, 02), Ascento RL 계단(02), 좁은 공간의 3D 표현 보행(02), BDX(RSS 2024, 07), RobotMDM(SIGGRAPH Asia 2024, 10), Flexion Robotics AG 등기(12-12) |
| 2024 | RAI Institute·Boston Dynamics | Spot 소프트웨어 4.0의 RL 보행 출하(02), Boston Dynamics의 RL 보행 구조 공개와 Spot RL Researcher Kit 발표(03), 전기 Atlas 공개(04), Jacta(08), Sumo 1저자가 공저한 실물 전신 MPPI(CMU, 09) |
| 2024 | 다른 연구실의 사족 | ABS(01), 라이보2의 첫 마라톤 도전(09, 37 km에서 배터리 소진)과 풀코스 완주(11-17) |
| 2024 | 다른 연구실의 휴머노이드 | Cassie 다목적 보행(01), ExBody·NTP(02), H2O(03), HT의 Science Robotics 게재(04), OmniH2O·HumanPlus·Humanoid Parkour(06), Berkeley Humanoid(07), HT-2(10), Agility의 Isaac Lab sim-to-real 글(10-31), PIM(11), ExBody2(12) |
| 2025 | NVIDIA | COMPASS(02), GTC 2025의 GR00T N1 공개와 Newton 발표(03-18), PARC·MaskedManipulator·PDC와 GR00T N1.5 발표(05-18), NeRD(08), Isaac Lab 보고서(11-06), SONIC·VIRAL·DoorMan(11), CHIP과 GR00T N1.6 가중치(12) |
| 2025 | Google DeepMind | MuJoCo Playground(02), Gemini Robotics 1.0(03-12), Proc4Gem(03), Gemini Robotics 1.5(09-25) |
| 2025 | 취리히 | RWM(01), Flexion 시드 우선주 등기(01), LEVA(03), 조종자 모방 자율 상호작용(04), Parkour in the Wild와 AMOR(05), AME-1(06), PACE와 RSL-RL 논문(09), Flexion 선언문(11-19)과 Series A·Reflect v0(11-20), Olaf 공개(11-24)와 논문(12) |
| 2025 | RAI Institute·Boston Dynamics | Boston Dynamics와 RAI Institute의 Atlas RL 협력 발표(02-05, 이때 이름 Robotics and AI Institute, Spot 5.2 m/s 기록 공개), Sumo 1저자의 MuJoCo iLQR 전신 MPC(CMU, 03), Spot 고속 RL(04), judo와 ReLIC(06), Boston Dynamics·TRI의 Atlas 대형 행동 모델(08-20), 타이어 세우기 블로그(10), Spot 탁구 전신 MPC(10) |
| 2025 | 다른 연구실의 사족 | 라이보2 프리프린트(03-26), Raibo 고속 내비(Science Robotics, 05), unitree_rl_lab 공개(06) |
| 2025 | 다른 연구실의 휴머노이드 | ASAP(CMU·NVIDIA, 02), BeamDojo(02)와 HPC(03, 둘 다 인식 문서 A.8), Berkeley Humanoid Lite(04), AMO·VideoMimic(05), GMT(06), BeyondMimic(08), Agility 전신 제어 기반 모델(08-28) |
| 2026 | NVIDIA | GR00T N1.6 기술 블로그(01), GTC 2026의 GR00T N1.7 발표(03-16), MotionBricks(04), HumanoidMimicGen(05), 연구용 기준 휴머노이드 발표(05-31), GRAIL(06), SONIC의 Science Robotics 게재(08-12), Isaac Lab 3.0 Early Access(09-16)·정식판 v3.0.0(10-20), CoRL의 GR00T 2 발표(11-09, B.6b) |
| 2026 | Google DeepMind | Boston Dynamics와 새 Atlas에 Gemini Robotics를 얹는 공동 연구 발표(CES, 01-05), Apptronik Apollo 2 공개(06-30), Gemini Robotics 2(07-30), Gemini Robotics 2.5(11-10, B.6b) |
| 2026 | 취리히 | AME-2(01), Kamino(03), RSL 동작 생성 + 동작 추종 휴머노이드(04), Flexion Reflect v1.0(06-29), 인라인 스케이트 휴머노이드(06), Niantic Spatial·Flexion·NVIDIA의 현장 복제 학습(07, A.8.1), 구름사다리 휴머노이드(08), Watch Your Step(10) |
| 2026 | RAI Institute·Boston Dynamics | ZEST(arXiv 01, Science Robotics 08-12), UMV 설계 논문(02)과 후속 셋(03–08), judo v0.0.7(03)과 v0.1.0(04), Roadrunner 영상(03), Sumo(v1 04-09, v3 09-09), 샘플링 MPC 시연 + 희소 보상 RL(08), SoftBank의 RAI Institute 인수 합의 보도(09-18, CFIUS 심사 중) |
| 2026 | 다른 연구실의 사족 | 라이보2의 Nature 게재(09-23) |
| 2026 | 다른 연구실의 휴머노이드 | HumanX(02), PHP(02), Agility의 세 층 스택 글(03-16), BeyondMimic의 Science Robotics 게재(08-26), PASSAGE(Galbot·칭화대, 09-16), NEXUS(TeleAI 외, 09-30) |

</details>

#### B.16.1 NVIDIA: GPU 학습 토대에서 범용 휴머노이드 추종기까지

**NVIDIA는 다리 로봇의 몸체를 직접 만들지 않고, 다리 로봇 학습이 돌아가는 토대(GPU 시뮬레이터·학습 틀·모션 데이터)를 쥐는 쪽에 걸었다.**
그 위에서 2022–2024년에는 캐릭터 애니메이션의 모션 모방을 휴머노이드로 옮겼다(ASE에서 HOVER까지).
대형 언어 모델(LLM)이 보상과 도메인 무작위화를 짜는 실험(Eureka·DrEureka)도 이때 했다.
2025–2026년에는 GEAR(Generalist Embodied Agent Research)와 DAIR(Data-Driven AI for Robotics)가 범용 추종기 SONIC과 RGB 휴머노이드 정책(VIRAL·DoorMan·GRAIL)을 냈다.
==높이 지도를 보는 생성기와 물리 추종기를 데이터 고리로 묶은 PARC가 travplan의 Planner D·Controller·DAgger 구조와 가장 닮았다.==
Controller 문서 F.8이 다룬 GR00T 분리형 WBC와 인식 문서 A.8의 TANGO는 가리키기만 한다.

<details markdown="1">
<summary>자세히: 이 소절의 연구 목록(표 31행)</summary>

| 연도 | 연구 | 로봇 | 핵심 | 다룬 곳 |
|---|---|---|---|---|
| 2018 | GPU 가속 분산 RL 시뮬레이션 (Liang 외, CoRL 2018) | Ant·Humanoid(시뮬레이션) | FleX GPU 물리, Humanoid 달리기 20분 미만. Isaac Gym의 전신 | 이 소절(Isaac Gym 카드) |
| 2021 | Isaac Gym (NeurIPS 2021 D&B) | ANYmal 등 | 물리부터 PPO 갱신까지 GPU 텐서, ANYmal 평지 2분 | 이 소절, B.14.1, R.15 |
| 2022 | ASE (SIGGRAPH 2022) | 시뮬레이션 캐릭터 | AMP 판별기 + 기술 잠재 변수, 재사용 저수준 정책 | 이 소절 |
| 2022 | Neural Scene Representation (RA-L 2022) | ANYmal | 가려진 지형을 4D 희소 CNN으로 복원, 합성 데이터만으로 학습 | 이 소절 |
| 2023 | Orbit (RA-L 2023) | ANYmal-D 등 16종 | Isaac Sim 위 모듈형 학습 틀, ETH와 공동 개발 | 이 소절 |
| 2023 | Trace and Pace (CVPR 2023) | 시뮬레이션 보행자 | diffusion 궤적 + 높이 지도 물리 보행자, 가치 함수 guidance | 이 소절 |
| 2023 | CALM (SIGGRAPH 2023) | 시뮬레이션 캐릭터 | 방향을 줄 수 있는 적대적 잠재 기술 | 이 소절(ASE 카드) |
| 2023 | PHC (ICCV 2023, CMU·Meta) | 시뮬레이션 아바타 | 추종 + AMP 보상, AMASS 학습 셋 98.9% | 이 소절(ASE 카드) |
| 2023 | Eureka (ICLR 2024) | 10종(시뮬레이션) | 코딩 LLM이 보상 코드를 쓰고 보상 반성으로 고친다 | 이 소절 |
| 2024 | DrEureka (RSS 2024) | Go1 | 안전 지시 보상, RAPP, LLM 도메인 무작위화 | 이 소절 |
| 2024 | Isaac Lab (1.0, 보고서 2025) | 보행 11종 | Orbit 후속, 지연 PD 구동기, Newton 백엔드 | 이 소절, S.1.1 |
| 2024 | MaskedMimic (SIGGRAPH Asia 2024) | 시뮬레이션 캐릭터 | 전신 추종기를 부분 목표 학생으로 증류 | 이 소절 |
| 2024 | ProtoMotions (GitHub) | 시뮬레이션 캐릭터, G1 | 위 연구들의 GPU 학습 틀 | 이 소절(ASE 카드) |
| 2024 | HOVER (ICRA 2025) | H1 | 명령 마스크 학생 증류, 모드별 전문 정책보다 나음 | 이 소절, B.12.3 |
| 2024 | X-Mobility, COMPASS | Nova Carter 등 | world model 내비 + 잔차 RL, GR00T 내비 데이터 | B.12.4 |
| 2024 | Eurekaverse (CoRL 2024, UPenn) | Go1 | LLM이 지형 코드를 진화시키는 커리큘럼 | 이 소절 |
| 2024 | NaVILA (RSS 2025) | Go2·H1 등 | 언어 중간 행동 VLA + 보행 RL | B.6b |
| 2025 | ASAP (RSS 2025, CMU·NVIDIA) | G1 | 실물 기록으로 행동 잔차를 배워 시뮬레이터 정렬 | B.16.6 |
| 2025 | GR00T N1–N1.7 | GR-1, G1 등 | VLM + flow matching DiT, 하체 WBC에 속도 명령 | 이 소절, B.12.3, F.8 |
| 2025 | Newton | ANYmal 등 | NVIDIA·Google DeepMind·Disney Research GPU 물리 엔진 | S.1.2 |
| 2025 | PARC (SIGGRAPH 2025) | 시뮬레이션 캐릭터 | 높이 지도 조건 diffusion 생성기 + 물리 추종기 + 데이터 고리 | 이 소절 |
| 2025 | PDC (CVPR 2025 워크숍) | 시뮬레이션 휴머노이드 | 1인칭 시각 RL로 찾기·집기 | 이 소절(그 밖의 NVIDIA 연구) |
| 2025 | MaskedManipulator (SIGGRAPH Asia 2025) | 시뮬레이션 캐릭터 | MaskedMimic 증류를 전신 조작으로 | 이 소절(ASE 카드) |
| 2025 | NeRD (CoRL 2025) | ANYmal 등 6종 | 학습 동역학이 접촉 풀이를 대신하는 신경 시뮬레이터 | 이 소절(그 밖의 NVIDIA 연구) |
| 2025 | SONIC (Science Robotics 2026) | G1 | 611시간 범용 추종기 + 실시간 운동학 Planner | 이 소절, F.8, A.8 |
| 2025 | VIRAL (CVPR 2026) | G1 | RGB 학생 증류, 실물 연속 59회 중 54회 | 이 소절 |
| 2025 | DoorMan (CVPR 2026) | G1 | 단계 리셋 버퍼 + 에피소드 성공 GRPO | 이 소절 |
| 2025 | CHIP | G1 | 범용 추종기의 끝단 강성 조절 | 이 소절(그 밖의 NVIDIA 연구) |
| 2026 | MotionBricks (SIGGRAPH 2026) | G1 | 실시간 운동학 동작 생성(2 ms) | 이 소절(그 밖의 NVIDIA 연구) |
| 2026 | HumanoidMimicGen | G1 | 전신 계획으로 이동·조작 시연을 늘린다 | 이 소절(그 밖의 NVIDIA 연구) |
| 2026 | GRAIL (CoRL 2026) | G1 | 3D 에셋·영상 생성 데이터, 높이 지도 SONIC | 이 소절 |

</details>

**Isaac Gym, Orbit, Isaac Lab — 물리 시뮬레이션에서 PPO 갱신까지 GPU에 둔 것이 다리 로봇 RL을 몇 분짜리 실험으로 바꿨다**([Isaac Gym arXiv:2108.10470](https://arxiv.org/abs/2108.10470), Makoviychuk 외, NeurIPS 2021 Datasets and Benchmarks, [배포 페이지](https://developer.nvidia.com/isaac-gym); [Orbit arXiv:2301.04195](https://arxiv.org/abs/2301.04195), Mittal 외, IEEE RA-L 8(6) 2023; [Isaac Lab arXiv:2511.04831](https://arxiv.org/abs/2511.04831), 2025-11, [코드](https://github.com/isaac-sim/IsaacLab) BSD-3-Clause).
뿌리는 2018년의 FleX 기반 GPU 시뮬레이션이다([arXiv:1810.05762](https://arxiv.org/abs/1810.05762), Liang·Makoviychuk·Handa·Chentanez·Macklin·Fox, CoRL 2018). GPU 한 장과 CPU 코어 하나로 Humanoid 달리기를 20분 안에 배웠다.
Isaac Gym의 핵심은 텐서 API다. PhysX가 GPU에서 계산한 상태를 CPU로 복사하지 않고 PyTorch 텐서로 넘기고, 관측과 보상과 행동도 GPU에 머문다.
논문은 학습 전체가 100–1000배 빨라졌다고 적는다. A100 한 장과 병렬 로봇 4,096대로 ANYmal 평지 속도 추종을 2분 안에 배웠고, Humanoid 달리기는 2018년 결과보다 4배 빨랐다.
Orbit(2023)은 같은 GPU 병렬 학습을 Isaac Sim 위로 옮기고 환경 설계를 모듈로 나눈 틀이고, ETH RSL·토론토대와 함께 만들었다. 1저자 Mittal과 Rudin, Hoeller는 ETH Zürich와 NVIDIA에 함께 적을 두었고, Hutter도 저자다.
실물 ANYmal-D에는 actuator net(B.14.1)을 끼워 시뮬레이션에서만 학습한 보행 정책을 올렸다.
2024-06의 Isaac Lab 1.0이 Orbit 위에 OmniIsaacGymEnvs의 환경 작성 방식을 합쳐 이었다. 이 판에 지연 PD(proportional-derivative) 구동기와 Spot·H1·G1 보행 환경이 들어왔다. Isaac Gym은 지금 지원이 끝난 레거시로 표시된다.
2025-11 보고서는 보행 환경이 로봇 11종으로 늘었고 ANYmal과 Spot에서 sim-to-real을 확인했다고 적는다. 구조와 구동기 식은 시뮬레이션 문서 S.1.1에, Newton 백엔드는 S.1.2에, RAI Institute의 Spot 고속 주행은 B.16.4에 있다.

**travplan에 주는 의미.** 가져올 원칙은 rollout 데이터를 GPU 밖으로 내보내지 않는 것이다. curb_ramp 레벨 3의 `guidance+mppi` rollout 하나를 프로파일하자, 시간의 약 3/4이 매 스텝 belief TravMap을 CPU에서 다시 만드는 일이었다(B.14.1 토글).
RL 후학습(TP-0066)의 한 라운드도 rollout이 208–245 s이고 미세 조정은 5–6 s다(B.15.3).
TravMap 생성의 GPU 경로(TP-0084, TP-0153)가 첫 처방이고, 운동학 시뮬레이터와 MPPI를 한 GPU 배치로 묶는 것이 다음이다.
학습 루프를 Isaac Lab으로 옮길 때 구동기 모델은 그대로 맞지 않는다. Isaac Lab의 지연 PD 구동기는 관절 명령을 물리 스텝 몇 개만큼 늦추는 순수 지연이다.
travplan 스워브 plant는 body twist의 1차 지연(시상수 0.2 s)에 조향 한계와 미끄럼을 더한 모델이라, 사용자 정의 구동기나 바퀴·조향 모터 모델로 넣어야 한다.
옮긴 plant를 점검하는 기준은 TP-0150의 비교다. 운동학 시뮬에서 plant와 같은 지연(0.2 s)을 rollout에 넣은 `mppi_plant_lag`는 권장 L1과 plant를 켠 레벨 3의 치명을 360 에피소드 중 55회에서 4회로 줄였다(MPC 문서 M.3.22).
rollout이 plant의 지연을 정확히 아는 시뮬 결과라서, 실물과의 격차를 잰 것은 아니다.

![Isaac Lab Fig. 23](https://arxiv.org/html/2511.04831v1/assets/applications/locomotion/locomotion-montage.png)
*그림 — Isaac Lab (Fig. 23): Isaac Lab으로 보행을 학습한 플랫폼들이다. 위 줄은 육상 트랙의 Boston Dynamics Spot, 자갈 위의 Magnecko, 계단 위의 바퀴 사족 LEVA다. 아래 줄은 바위와 잔해 더미를 넘는 ANYmal과 실내 시험대 위의 자전거형 로봇 RAI UMV다. 출처: [arXiv:2511.04831](https://arxiv.org/abs/2511.04831)*

ETH와 NVIDIA에 함께 적을 둔 Hoeller·Rudin은 인식 쪽 결과도 냈다.
Neural Scene Representation([arXiv:2206.08077](https://arxiv.org/abs/2206.08077), IEEE RA-L 7(4) 2022, NVIDIA의 Choy·Anandkumar와 ETH의 Hutter 공저)은 카메라 사각과 가림으로 비어 있는 깊이 점군에서 주변 지형을 4D 희소 합성곱망으로 복원한다.
합성 데이터만으로 학습해 ANYmal 온보드 컴퓨터에서 돌렸고, 고전 지도 표현보다 낫다고 보고한다. ANYmal Parkour(B.14.2)의 인식 모듈이 이 방법을 다중 해상도로 넓혀 썼다.
travplan이 그림자 상한과 깊이 prior로 푼 미관측·가림 문제(TP-0044·TP-0047)를 학습으로 푼 쪽이다.

**Eureka — 코딩 LLM이 환경 코드를 읽고 보상 함수를 쓰며, 학습 통계를 글로 받아 고친다**([arXiv:2310.12931](https://arxiv.org/abs/2310.12931), Ma·Liang·Wang·Huang·Bastani·Jayaraman·Zhu·Fan·Anandkumar, ICLR 2024, UPenn·NVIDIA·Caltech·UT Austin, [프로젝트](https://eureka-research.github.io/), [코드](https://github.com/eureka-research/Eureka) MIT).
Eureka는 보상 부분을 뺀 환경 소스 코드와 과제 설명을 GPT-4에 넣어 실행 가능한 보상 코드를 한 번에 16개 받는다. 후보마다 Isaac Gym에서 PPO를 돌려 과제 점수(적합도 함수)를 잰다.
가장 좋은 후보의 보상 항목별 값이 학습 중 어떻게 변했는지를 글로 요약해 다음 질의에 붙인다. 이것이 보상 반성(reward reflection)이다.
로봇 10종, 과제 29개에서 사람이 쓴 보상보다 83%의 과제에서 나았고, 사람 기준 정규화 점수는 평균 52% 올랐다. 보상 반성을 빼면 Isaac 과제의 평균 정규화 점수가 28.6% 떨어졌다.
개선은 손 조작처럼 차원이 높은 과제에 몰렸고, ANYmal 속도 추종은 1.02로 사람 보상(1.0)과 같았다. 실험은 모두 시뮬레이션이다.

**travplan에 주는 의미.** 보상이 잘 다듬어진 저차원 과제에서 LLM 보상 설계의 몫은 작다. travplan RL 후학습의 채점(진행·cost·치명·부드러움, TP-0066)도 그런 쪽이다.
가져올 것은 보상 반성의 기록 형식이다. TP-0066 라운드마다 항목별 보상 값을 남기면 사람이든 비평가 루프든 어느 항이 학습을 밀었는지 보고 고칠 수 있다.
저자들은 PPO 대신 MPPI 같은 모델 예측 제어를 최적화기로 쓰는 것을 다음 일로 꼽았다(v2 부록 H). travplan에서 그 자리는 MPPI의 `CostTerm`이다.

![Eureka Fig. 2](https://arxiv.org/html/2310.12931v2/figures/eureka.png)
*그림 — Eureka (Fig. 2): 환경 코드와 과제 설명을 받은 코딩 LLM(GPT-4)이 보상 함수 후보를 여럿 쓰고, Isaac Gym의 GPU 병렬 RL이 후보를 평가한다. 보상 항목별 학습 통계를 요약한 보상 반성이 다음 질의로 들어간다. 그림의 예는 Shadow Hand 펜 돌리기다. 출처: [arXiv:2310.12931](https://arxiv.org/abs/2310.12931)*

**DrEureka — 같은 LLM이 안전 지시를 넣은 보상과 도메인 무작위화 범위까지 정해, 요가볼 위를 걷는 Go1을 실물로 옮겼다**([arXiv:2406.01967](https://arxiv.org/abs/2406.01967), Ma·Liang·Wang·Wang·Zhu·Fan·Bastani·Jayaraman, RSS 2024, UPenn·NVIDIA·UT Austin, [프로젝트](https://eureka-research.github.io/dr-eureka/), [코드](https://github.com/eureka-research/DrEureka) MIT).
sim-to-real에는 보상 말고도 사람이 손으로 정하는 것이 있다. 시뮬레이션 물리 파라미터를 무엇을 얼마나 흔들지 정하는 도메인 무작위화(DR, domain randomization)다.
DrEureka는 이것까지 세 단계로 LLM에 맡긴다. 첫째, 과제 설명에 안전 지시를 붙여 Eureka로 보상을 만든다. 몸통 높이 유지, 몸통 수평, 부드러운 다리, 관절 한계 회피 같은 문장이다.
둘째, 그 보상으로 DR 없이 학습한 정책을 파라미터 하나만 바꾼 시뮬레이션에서 굴려, 성공 기준을 지키는 값의 범위를 잰다. 이것이 보상 인지 물리 prior(RAPP, reward-aware physics prior)다.
셋째, LLM이 RAPP 범위 안에서 흔들 파라미터와 범위를 고른 DR 구성 16개를 쓰고, 구성마다 정책을 다시 학습한다.

로봇은 Unitree Go1이다. 시뮬레이션 환경과 실물 제어기와 정책 학습 코드는 MIT의 Rapid Locomotion(Margolis 외, B.16.5)에서 가져왔고, 저자들이 무작위화 파라미터를 더했다.
과제는 평지에서 2 m/s로 달리기이고, 실물에서 5 m 트랙을 쟀다. DrEureka 정책 16개의 실물 평균은 1.66 m/s, 4.64 m였고, 가장 좋은 정책은 1.83 m/s로 5 m를 다 갔다.
사람이 설계한 보상과 DR은 1.32 m/s, 4.17 m였다. 안전 지시 없는 Eureka 보상은 시뮬레이션에서 더 빨랐지만 실물에서는 출발선에서 넘어졌다.
RAPP 없이 범위를 LLM에 맡기면 16개 중 15개가 거칠고 위험하게 움직였고, 모터 보호 장치가 전원을 끊는 일이 잦았다.
요가볼 위 걷기는 사람이 만든 설정이 없던 새 과제다. 실험실에서는 사람이 쥔 중심점에 로봇을 느슨하게 묶은 조건으로 평균 15.4 s를 버텼다. 속도를 제한한 야외 시험에서는 잔디, 보도, 나무다리를 4분 넘게 지났다.

**travplan에 주는 의미.** 가장 직접 가져올 것은 RAPP 절차이고, LLM 없이도 쓸 수 있다. 지금 정책을 파라미터 하나만 바꾼 시뮬레이션에서 굴려 아직 성공하는 범위를 재고, 그 안에서 무작위화 범위를 고른다.
travplan에서 지금 흔들 수 있는 파라미터는 스워브 plant의 지연(`actuator_lag_s`)과 미끄럼(TP-0033)이고, 성공 기준은 치명 없는 도달이다.
자기 위치 잡음은 TP-0032(Backlog)를 먼저 구현해야 한다. RL 후학습(TP-0066)은 지형 레벨과 가림을 바꿔 가며 rollout하지만, plant 없이 이상 모델로 돌려 지연과 미끄럼은 무작위화하지 않는다. 넣을 때 이 범위 안에서 고른다.
무작위화 범위를 넓게 잡는 것이 안전한 기본값은 아니다. RAPP 범위 전체를 그대로 쓴 구성은 1.43 m/s에 그쳤고, 실물 엉덩이 관절 토크가 컸다.
안전 지시는 travplan 채택 규칙과 같은 역할이다. 시뮬레이션 점수만 보는 탐색은 실물에서 깨지는 행동을 고르므로, 치명 실패가 늘면 채택하지 않는 규칙을 점수 밖에 둔다.

![DrEureka Fig. 1](https://arxiv.org/html/2406.01967v1/figures/concept/concept.png)
*그림 — DrEureka (Fig. 1): 과제와 안전 지시로 Eureka가 보상과 초기 정책을 만들고, 그 정책을 여러 물리 조건에서 시험해 보상 인지 물리 prior를 세운다. LLM이 그 범위 안에서 도메인 무작위화 구성을 고르고, 마지막 정책을 실물에 올린다. 오른쪽 아래 사진은 실물 Go1이 요가볼 위에 선 장면이다. 출처: [arXiv:2406.01967](https://arxiv.org/abs/2406.01967)*

![DrEureka Fig. 6](https://arxiv.org/html/2406.01967v1/figures/robots/walking_globe.png)
*그림 — DrEureka (Fig. 6): 요가볼 걷기의 시뮬레이션, 실험실, 야외 장면이다. 실험실에서는 사람이 쥔 중심점에 로봇을 줄로 느슨하게 묶었고, 야외에서는 줄을 쥔 사람과 함께 잔디, 벽돌 보도, 횡단보도를 지났다. 실험실 사진의 사람 얼굴은 원문에서 가렸다. 출처: [arXiv:2406.01967](https://arxiv.org/abs/2406.01967)*

<details markdown="1">
<summary>자세히: Eureka와 DrEureka의 방법과 수치</summary>

**풀려는 문제.** RL은 보상이 있어야 배우고, sim-to-real은 보상 위에 도메인 무작위화 설정까지 있어야 실물로 간다. 둘 다 사람이 시행착오로 맞춰 왔다.
Eureka는 보상을, DrEureka는 보상과 무작위화를 LLM의 코드 생성과 탐색으로 대신한다.

**Eureka의 탐색.** 보상 설계 문제는 적합도 $F$를 가장 크게 만드는 보상 $R$을 찾는 것이다. $\mathcal A_M(R)$은 환경 $M$에서 $R$로 정책을 학습하는 알고리즘이다.

$$ R^* = \arg\max_{R} F\big(\mathcal A_M(R)\big) $$

반복마다 LLM에서 보상 코드 $K = 16$개를 뽑고, 각각 PPO로 학습해 $F$를 잰다. 가장 좋은 보상과 그 보상 반성을 다음 프롬프트에 붙여 다시 뽑는다.
보상 반성은 보상 항목마다 학습 중 일정 간격으로 잰 값의 목록과 $F$의 목록이다. 그래서 보상 함수는 항목을 사전으로 내도록 지시받는다. 반복 5번, 독립 실행 5번이다.
Isaac 과제의 점수는 사람 보상으로 정규화한다. Sparse는 적합도 함수를 그대로 보상으로 쓴 경우이고, 1이면 사람 보상과 같다.

$$ s_{\text{norm}} = \frac{s_{\text{Method}} - s_{\text{Sparse}}}{\lvert s_{\text{Human}} - s_{\text{Sparse}} \rvert} $$

**Eureka의 결과.** GPT-4(gpt-4-0314) 기준이다. Isaac 과제 9개는 모두 사람과 같거나 나았고, Dexterity 20개 중 15개에서 같거나 나았다.
평균 정규화 점수는 ANYmal 1.02, 휴머노이드 2.06, Ant 1.66이었다. 계산은 A100 8장 서버 한 대에서 실행당 하루 미만이다.

**DrEureka의 세 단계.** 안전 지시를 붙인 과제 설명으로 Eureka를 돌려 보상과 초기 정책을 얻는다. 다음으로 무작위화할 파라미터 $p$마다 탐색 값 $r$을 하나씩 넣고, 다른 파라미터는 기본값에 둔 채 초기 정책을 굴린다.
성공 기준을 통과한 값의 집합을 $S_p$라 하면, 그 최솟값과 최댓값이 RAPP 범위다.

$$ S_p = \{\, r \in \mathcal R_p : F_p(r) \ge F_{\text{succ}} \,\}, \qquad [\,l_p,\ h_p\,] = [\,\min S_p,\ \max S_p\,] $$

전진 과제의 성공 기준은 매 스텝 $\exp\big(-(v_x - v_x^{t})^2 / 0.25\big)$를 에피소드 동안 더한 값이다. 탐색 범위 $\mathcal R_p$는 범용 범위 넷(0부터 무한대·0–1·0 중심·1 중심) 가운데 하나로 정한다.
마지막으로 LLM이 RAPP 범위를 보고 무작위화할 파라미터와 범위를 고른다. LLM은 반발 계수를 범위의 아래쪽에서 고르며, 튀는 것은 이 과제의 초점이 아니라고 이유를 적었다.
정책 학습은 특권 교사가 실물 센서만 보는 학생을 감독하는 PPO 변형이고, DR 구성마다 시드 3개로 학습했다.

**DrEureka의 결과(전진, 실물 5 m 트랙).**

| 구성 | 속도 (m/s) | 거리 (m) |
|---|---|---|
| 사람 설계 보상과 DR | 1.32 ± 0.44 | 4.17 ± 1.57 |
| Eureka(안전 지시 없음, DR 없음) | 0.00 | 0.00 |
| DrEureka 최고 | 1.83 ± 0.07 | 5.00 ± 0.00 |
| DrEureka 평균(16개) | 1.66 ± 0.25 | 4.64 ± 0.78 |
| DR 없음 | 1.21 ± 0.39 | 4.17 ± 1.04 |
| 사람 설계 DR | 1.35 ± 0.16 | 4.83 ± 0.29 |
| RAPP 범위 전체(Prompt DR) | 1.43 ± 0.45 | 4.33 ± 0.58 |
| RAPP 없는 LLM(Without Prior) | 0.09 ± 0.36 | 0.31 ± 1.25 |
| RAPP 범위 안 무작위 표집 | 0.98 ± 0.45 | 2.81 ± 1.80 |
| CEM(RAPP 범위에서 초기화) | 1.46 ± 0.12 | 5.00 ± 0.00 |
| BayRn(RAPP 범위) | 1.28 ± 0.62 | 4.00 ± 1.73 |

CEM(cross-entropy method)과 BayRn은 중간 정책을 실물에서 평가하며 범위를 고치므로 더 많은 정보를 쓴다. 그래도 DrEureka가 나았다. 벽시계 시간도 DrEureka 3시간, CEM 10시간, BayRn 20시간이었다.
안전 지시를 뺀 보상은 시뮬레이션에서 다리를 비정상적으로 쓰며 달렸고, 실물에서 0 m/s였다.
서론은 여러 실물 지형(인조 잔디·양말을 신긴 발·보도)에서 사람 설계보다 속도가 34%, 거리가 20% 높았다고 요약한다. 요가볼은 시뮬레이션 평균 10.7 s, 실험실 15.4 s다.

![DrEureka Fig. 13](https://arxiv.org/html/2406.01967v1/figures/results/safety_instruction_ablation.png)
*그림 — DrEureka (Fig. 13): 안전 지시가 없는 보상(왼쪽)은 시뮬레이션에서 다리를 비정상적으로 쓰며 달리고, 실물에서는 무너진다. 안전 지시가 있는 보상(오른쪽)은 시뮬레이션과 실물 모두 정상 걸음이다. 출처: [arXiv:2406.01967](https://arxiv.org/abs/2406.01967)*

**한계.** 저자가 밝힌 것: 영상 입력을 쓰지 않는다. 무작위화 범위가 학습 중 고정이다. 후보 정책 가운데 실물에 올릴 것을 고르는 장치가 없어서, 16개를 모두 실물에서 쟀다.
Eureka 쪽은 적합도 함수가 있어야 한다. 실험은 부록 E의 MuJoCo Humanoid를 빼면 시뮬레이터 하나(Isaac Gym)와 PPO 하나로 했다.
Eureka v2의 한계 절은 부록 F의 예비 실물 실험을 언급하지만, arXiv 판 부록 F에는 그 실험이 없다.
우리가 보기에: 실물 과제는 평지 직진과 요가볼뿐이고, 실물 반복 횟수는 표준편차로만 드러난다. 요가볼 실험실 수치는 사람이 쥔 지지점이 있는 조건이다.
LLM이 고른 범위는 같은 범위의 무작위 표집(0.98 m/s)보다 나았다. 범위를 고르는 상식이 성능을 가른다는 뜻이고, 그 상식은 사람 엔지니어가 넣어도 된다.

**travplan에 주는 것.** RAPP를 travplan 말로 옮기면 이렇다. `planner_df+mppi_plant_lag`를 레벨 0 지형에서 plant 지연 하나만 바꿔 가며 굴린다.
치명 없이 도달하는 지연의 최솟값과 최댓값이 그 파라미터의 RAPP 범위다. 미끄럼비도 같은 방법으로 잰다.
RL 후학습(TP-0066)에 무작위화를 넣을 때는 이 범위 안에서 고르고, 범위 전체를 쓰지 않는다. 판정은 잡음 바닥 절차의 짝 비교로 한다.
Eureka식 보상 반성은 TP-0066 라운드 기록에 보상 항목별 값을 더하는 데서 시작한다.

</details>

같은 연구진의 후속 Eurekaverse(Liang 외, CoRL 2024, [arXiv:2411.01775](https://arxiv.org/abs/2411.01775))는 NVIDIA 공저 없이 UPenn에서 나왔다. [코드](https://github.com/eureka-research/eurekaverse)는 MIT다.
LLM이 장애물 코스 지형을 코드로 쓰고, 정책 무리의 성적을 보며 더 어렵고 다양한 코스로 진화시키는 커리큘럼이다. Extreme Parkour(Controller 문서 F.6.2)의 시뮬레이션 틀 위에서 Go1 파쿠르를 배워 실물로 옮겼고, 사람이 설계한 코스로 학습한 정책보다 나았다.
travplan의 Planner D 학습은 손으로 정한 지형 레벨 0–3(TP-0039)을 고르게 뽑는다(B.15.3). 그 고정 분포와 비교할 상대다.

**ASE에서 MaskedMimic까지 — 캐릭터 애니메이션의 물리 기반 모션 모방이 휴머노이드 제어의 표준 재료가 됐다**([ASE arXiv:2205.01906](https://arxiv.org/abs/2205.01906), Peng·Guo·Halper·Levine·Fidler, ACM TOG 41(4) SIGGRAPH 2022, [코드](https://github.com/nv-tlabs/ASE) NVIDIA License(비상업); [PHC arXiv:2305.06456](https://arxiv.org/abs/2305.06456), Luo·Cao·Winkler·Kitani·Xu, ICCV 2023, CMU·Meta, [코드](https://github.com/ZhengyiLuo/PHC) BSD-3-Clause Clear; [MaskedMimic arXiv:2409.14393](https://arxiv.org/abs/2409.14393), Tessler·Guo·Nabati·Chechik·Peng, ACM TOG SIGGRAPH Asia 2024; [ProtoMotions](https://github.com/NVlabs/ProtoMotions) Apache-2.0).
이 계열은 사람 모션 캡처를 시뮬레이션 속 물리 캐릭터가 따라 하게 만드는 연구이고, 적대적 모방 AMP(adversarial motion prior)에서 출발했다. AMP보다 앞선 추종 보상의 원형(DeepMimic)과 리타기팅은 모방 문서 I.3–I.7에 있다. AMP는 B.14.4의 Multi-AMP 카드에, 적대적 모방 일반론은 RL 문서 R.17에 있다.
ASE(2022)는 AMP의 판별기 보상에 기술 잠재 변수를 더해, 한 번 사전학습한 저수준 정책을 과제마다 다른 상위 정책이 다시 쓰게 했다. 칼과 방패를 든 37자유도 캐릭터를 187개 클립(약 30분)으로 학습했고, 시뮬레이션 약 10년 분량(100억 표본 이상)을 V100 한 장으로 약 10일에 모았다.
같은 팀의 CALM(Tessler 외, SIGGRAPH 2023, [arXiv:2305.02195](https://arxiv.org/abs/2305.02195))은 ASE를 가장 가까운 선행 연구로 둔다. 동작 인코더를 함께 배워, 사용자가 방향을 줄 수 있는 잠재 기술로 넓혔다.
PHC(2023)는 프레임마다 목표 자세를 따라가는 추종 보상에 AMP 판별기 보상을 반씩 더한 추종 정책이다. AMASS 학습 셋 11,313개 중 98.9%를 외력 없이 따라 했고, 1저자 Luo는 뒤에 NVIDIA GEAR로 옮겨 SONIC(이 소절)의 공동 1저자가 됐다.
MaskedMimic(2024)은 전신 추종기를 RL로 먼저 학습하고, 목표 일부만 보는 학생에게 증류한다. 머리 좌표·손·글·물체 같은 부분 목표의 어떤 조합으로도 같은 정책을 움직인다. 계단·경사·거친 지면은 주변 높이 지도로 본다.
후속 MaskedManipulator([arXiv:2505.19086](https://arxiv.org/abs/2505.19086), SIGGRAPH Asia 2025)는 같은 증류를 전신 물체 조작으로 넓혔다. ProtoMotions는 이 연구들을 한 틀로 묶은 GPU 학습 틀이고, 공개 데이터 BONES-SEED(약 14만 2천 동작)로 학습한 추종 정책을 G1 실물에 zero-shot으로 올렸다고 README에 적는다.
SONIC 서론은 판별기 기반 방법(AMP, ASE, CALM)이 데이터가 커질수록 모드 붕괴에 빠지기 쉽다고 정리한다. 모션 추종은 프레임마다 목표 자세라는 촘촘한 감독을 줘서 데이터와 모델을 함께 키울 수 있다.

**travplan에 주는 의미.** 스워브 로봇에는 사람 모션 데이터에 해당하는 것이 없어, 이 계열을 Planner나 Controller에 바로 쓰지는 않는다.
닿는 곳은 목표 일부를 가린 학생 증류다. MaskedMimic과 HOVER(이 소절)가 같은 방식이고, Controller의 두 참조 모드(경로·시간 인덱스 궤적)를 한 학습 Controller로 받는 방법이 된다.

![MaskedMimic Fig. 2](https://arxiv.org/html/2409.14393v1/maskedmimic_castle.png)
*그림 — MaskedMimic (Fig. 2): 부분 목표만으로 전신 동작을 만든다. (a)는 머리 좌표만 따라 언덕을 오른다. (b)는 글 지시로 손을 흔든다. (c)는 머리 좌표와 글 스타일을 함께 받아 거친 지면을 지난다. (d)는 물체를 조건으로 안락의자에 앉는다. 왼쪽은 위에서 본 경로다. 출처: [arXiv:2409.14393](https://arxiv.org/abs/2409.14393)*

**Trace and Pace — diffusion 모델이 보행자 궤적을 만들고, 높이 지도를 보는 물리 기반 보행자가 그 궤적을 걷는다**([arXiv:2304.01893](https://arxiv.org/abs/2304.01893), Rempe·Luo·Peng·Yuan·Kitani·Kreis·Fidler·Litany, CVPR 2023, NVIDIA·CMU, [프로젝트](https://research.nvidia.com/labs/toronto-ai/trace-pace/), [TRACE 코드](https://github.com/nv-tlabs/trace) NVIDIA Source Code License-NC, [PACER 코드](https://github.com/nv-tlabs/pacer) CC BY-NC-SA 4.0).
두 모델이 Planner와 Controller처럼 나뉜다. TRACE는 지도와 이웃 보행자를 조건으로, 과거 3 s를 보고 미래 5 s의 2D 궤적을 diffusion 모델로 만든다(10 Hz, diffusion 100단계).
시험 때는 경유점·속도·무리 짓기·충돌 회피 같은 목표를 손실로 걸어 잡음 제거 단계마다 궤적을 민다(guidance, 배경 0.5). 여러 궤적을 뽑아 guidance 손실이 가장 작은 것을 고른다.
PACER는 그 궤적을 따라 걷는 물리 기반 휴머노이드 정책이다. 입력은 몸 상태와 체형, 목표 궤적, 그리고 주변 4 m × 4 m의 64 × 64 높이·속도 지도다.
다른 보행자는 지도 위의 상자로 그려 넣어 움직이는 장애물로 피하게 한다. 학습 지형은 legged_gym(B.14.1)의 절차로 만든 계단·경사·요철·장애물이고, 동작 품질은 AMP로 맞춘다.
실행 때는 PACER가 2 s를 걷고 TRACE가 다시 계획한다. PACER를 RL로 학습할 때 생긴 가치 함수를 TRACE의 guidance로 더하자, 장애물 지형의 실패율이 0.220에서 0.178로, 무작위 지형에서 0.107에서 0.100으로 줄었다.

**travplan에 주는 의미.** 구조가 Planner D와 거의 같다. 생성 모델이 후보 궤적을 여럿 내고, 비용으로 고르거나 비용 기울기로 민다.
travplan의 비용 기울기 유도(`planner_dg`)는 치명 항만 부드러운 hinge로 바꾼 선택기 점수 전체를 기울기로 쓴다. 이 유도는 curb_ramp 레벨 3에서 3/30으로 무너졌다(TP-0143, B.15.6). 이 논문은 guidance 목표 둘이 같은 방향으로 밀면 합친 세기가 궤적을 학습 분포 밖으로 밀 수 있다고 적는다. 같은 원인인지는 재지 않았다.
그래서 가치 함수는 기울기 유도보다 선택 점수 쪽에 먼저 쓴다. critic이 없는 travplan RL 후학습(TP-0066)의 다음 후보다.
보행자 쪽에서는 시뮬레이션 문서 S.3.4의 NavIsaacLab이 이 틀 위에 군중을 만들었다. 반응형 보행자는 L0에서 ORCA로 먼저 만들고(TP-0036), 물리 기반 보행자는 Isaac 단계로 미룬다. TRACE와 PACER 코드는 비상업 라이선스라 연구용으로만 쓴다.

![Trace and Pace Fig. 1](https://arxiv.org/html/2304.01893v1/content/main/images/teaser.png)
*그림 — Trace and Pace (Fig. 1): 왼쪽은 TRACE가 잡음에서 궤적을 깎아 내는 동안 목표, 회피, 무리 짓기 guidance가 궤적을 미는 모습이다. 오른쪽은 그 궤적을 PACER 보행자들이 거리에서 걷는 장면으로, 주차된 차를 피하고 무리를 지어 걷는다. 출처: [arXiv:2304.01893](https://arxiv.org/abs/2304.01893)*

**PARC — 지형 높이 지도와 목표 방향을 조건으로 받는 diffusion 동작 생성기와 물리 추종기를 번갈아 키워, 적은 파쿠르 데이터를 스스로 불린다**([arXiv:2505.04002](https://arxiv.org/abs/2505.04002), Xu·Shi·Yin·Peng, SIGGRAPH 2025 Conference Papers, Simon Fraser University·NVIDIA, [프로젝트](https://xbpeng.github.io/projects/PARC/index.html), [코드](https://github.com/mshoe/PARC) BSD-3-Clause).
PARC(Physics-based Augmentation with Reinforcement Learning for Character controllers)는 파쿠르 모션 캡처 약 14분에서 시작해, 세 부품을 고리로 돌린다.
생성기는 transformer diffusion 모델이다. 캐릭터 좌표의 31 × 31 국소 높이 지도와 수평 목표 방향, 직전 두 프레임을 조건으로 0.5 s 길이의 동작 조각을 낸다.
새 지형에서 동작을 만들 때 목표 방향은 높이 지도로 만든 이동 그래프 위의 A* 경로에서 온다.
긴 동작은 자기 출력을 이어 붙여 만든다. 한 번에 64개를 뽑아 지형 관통, 접촉, 경로 미완 점수가 가장 좋은 것을 고르고 운동학 최적화로 다듬는다.
추종기는 Isaac Gym에서 PPO로 학습한 물리 기반 정책이고, 접촉 라벨까지 따라 하도록 보상을 받는다. 추종기가 끝까지 따라간 동작만 시뮬레이션에서 기록해 데이터에 더하고, 생성기와 추종기를 이어서 다시 학습한다.
반복 1에서 4로 가며, 그 반복의 생성기가 만든 시험 동작 100개를 추종기가 끝까지 따라간 비율이 27%에서 68%로 올랐다.
물리 보정 없이 생성 동작을 그대로 넣어 다시 학습한 생성기는 관절 저크가 원본 최대를 넘는 프레임이 18.7%였다. 보정한 데이터로 학습한 같은 단계는 4.4%다.

**travplan에 주는 의미.** PARC의 부품은 travplan 부품과 하나씩 맞는다. 높이 지도 위 A* 경로는 GuidancePlanner이고, 높이 지도와 목표 방향을 조건으로 받는 diffusion 생성기는 TravMap 크롭과 route subgoal을 조건으로 받는 Planner D(flow matching, B.8.3)다.
물리 추종기는 Planner D의 궤적을 따라가는 Controller(MPPI)이고, 후보 여럿을 점수로 고르는 것도 Planner D 선택기와 같다. 저자들은 생성기를 diffusion 모델로 둔 것이 핵심이 아니라고 적는다(부록 D).
다른 것은 고리에 넣는 데이터다. DAgger는 교사(Guidance + MPPI)의 답을, RL 후학습(TP-0066)은 GT 지도로 채점한 자기 후보를 넣는다. PARC는 자기 표본 가운데 추종기가 끝까지 실행한 동작을 넣는다.
travplan으로 옮기면, Planner D 표본 가운데 Controller가 치명 없이 도달한 실행 궤적을 시연에 더하는 변형이다. B.8.3이 적은 단일 모드 교사의 공백을 Planner D 자신의 여러 모드로 채우는 길이고, 위 절제는 실행으로 거르지 않은 자기 표본을 그대로 넣지 말라는 경고다.
속도는 다르다. 저자들은 생성기가 실시간 폐루프 계획에 쓸 만큼 빠르지 않다고 적는다(A6000에서 묶음 32로 0.5 s 동작에 약 12 s). Planner D는 한 번 계획에 3.4 ms다.

![PARC Fig. 2](https://arxiv.org/html/2505.04002v1/figures/method-high-2.png)
*그림 — PARC (Fig. 2): 동작 생성기가 지형 높이 지도(빨간 점) 위에 운동학 동작(초록)을 만든다. 동작 추종기는 시뮬레이션에서 그 동작을 따라 해 물리적으로 맞는 동작(파랑)을 기록한다. 기록한 동작은 데이터에 더해져 다음 반복의 생성기를 학습시킨다. 출처: [arXiv:2505.04002](https://arxiv.org/abs/2505.04002)*

**HOVER — 전신 모션 모방 교사 하나를, 명령 일부를 가린 학생 하나로 증류해 여러 제어 모드를 한 정책이 받는다**([arXiv:2410.21229](https://arxiv.org/abs/2410.21229), He·Xiao·Lin·Luo·Xu·Jiang·Kautz·Liu·Shi·Wang·Fan·Zhu, ICRA 2025, NVIDIA GEAR·CMU·UC Berkeley·UT Austin·UC San Diego, [프로젝트](https://hover-versatile-humanoid.github.io/), [코드](https://github.com/NVlabs/HOVER) Apache-2.0).
휴머노이드 제어기는 쓰임마다 명령이 달랐다. 내비게이션은 몸통 속도를, VR 원격조종은 머리와 손의 위치를, 표현 동작은 관절각을 받는다. 그래서 명령 종류마다 정책을 따로 학습했다.
HOVER(Humanoid Versatile Controller)는 이 명령들을 한 명령 공간에 놓는다. 주요 몸 부위의 3D 위치, 관절각, 몸통의 속도·높이·자세 세 종류이고, 상체와 하체에 따로 켜고 끄는 마스크를 단다.
학습은 두 단계다. 먼저 AMASS 모션을 Unitree H1에 리타기팅해, 모든 몸 부위의 목표를 다 보는 교사 추종 정책을 PPO로 학습한다.
다음으로 실물에서 얻을 수 있는 고유감각(proprioception)의 25스텝 이력과 마스크로 가린 명령만 보는 학생을 DAgger(dataset aggregation)로 증류한다. 마스크 비트마다 확률 0.5로 켜고 한 에피소드 동안 고정한다.
논문은 이 공간이 실제로 쓸모 있는 모드 15가지 이상을 덮는다고 적는다.

결과의 요지는 학생 하나가 전문 정책들보다 나았다는 것이다. 시뮬레이션에서 기존 연구 넷(ExBody·HumanPlus·H2O·OmniH2O)의 명령 모드로 고정해 비교했다.
모드마다 지표 12개 중 적어도 7개에서, 그 모드만 RL로 학습한 전문 정책보다 나았다. 같은 마스크로 처음부터 RL을 돌린 다중 모드 정책과는 모드 8개 × 지표 4개, 32개 모두에서 오차가 작았다.
실물 H1(19자유도, 논문 표기 약 51.5 kg)에서는 서서 하는 동작 20개를 따라 하며 지표 12개 중 11개에서 전문 정책보다 나았고, 걷는 중에 명령 모드를 바꿔도 이어 걸었다.

**travplan에 주는 의미.** 명령 마스크는 Planner와 Controller 사이의 경계를 하나로 고정하지 않아도 된다는 근거다. travplan Controller는 지금 두 참조를 받는다.
Guidance 폴백은 시간 없는 경로를, Planner D는 시간 인덱스 궤적을 넘긴다. 폴백의 첫 설계는 경로를 시간 궤적으로 바꿔 넘겼다가 경사로 아래에서 시간 초과됐고, 경로 모드로 넘기자 지나갔다(B.15.2).
학습 Controller(Playground의 TinyPolicy, TP-0128)를 키울 때 시간 채널을 가린 경로와 시간까지 있는 궤적을 마스크로 섞어 학습하면, 한 정책이 두 모드를 받는다.
HOVER에서 가장 옮길 만한 결과는 교사에게서 증류한 범용 학생이 모드별로 RL 학습한 전문 정책보다 나았다는 것이다. Planner D도 Guidance + MPPI 교사를 DAgger로 따라 배운 학생이다(B.8.3).

![HOVER Fig. 1](https://arxiv.org/html/2410.21229v2/AnyH2O-fig1-crop.png)
*그림 — HOVER (Fig. 1): VR·RGB 카메라·외골격·로봇 팔·모션 캡처·조이스틱처럼 서로 다른 입력 장치가 머리·손 자세, 전신 자세, 관절각, 몸통 명령을 낸다. HOVER는 이것을 몸 부위 위치, 관절각, 몸통 추종의 한 명령 공간에 놓고 마스크로 고른다. 아래는 실물 Unitree H1이 따라 하는 장면이다. 출처: [arXiv:2410.21229](https://arxiv.org/abs/2410.21229)*

![HOVER Fig. 2](https://arxiv.org/html/2410.21229v2/HOVER-Distillation-crop.png)
*그림 — HOVER (Fig. 2): 교사는 특권 고유감각과 모든 추종 목표를 본다. 학생은 실물에서 얻을 수 있는 고유감각과, 모드 마스크와 희소 마스크로 가린 목표를 본다. 학생은 DAgger로 교사 행동을 지도학습한다. 출처: [arXiv:2410.21229](https://arxiv.org/abs/2410.21229)*

<details markdown="1">
<summary>자세히: HOVER의 방법과 수치</summary>

**풀려는 문제.** 학습 기반 휴머노이드 전신 제어는 명령 공간에 따라 세 갈래로 나뉘었다. 첫째는 몸 부위 위치 추종(H2O·OmniH2O)이고, 둘째는 관절각 추종(HumanPlus 등)이다. 셋째는 보행 RL의 몸통 속도 추종이다.
같은 하드웨어인데 갈래마다 보상과 인터페이스를 따로 짜야 했고, 한 제어기는 한 모드만 받았다.
HOVER의 가설은 전신 운동학 모방이 모든 모드의 공통 추상이라는 것이다. 사람 동작을 다 따라 할 줄 아는 교사가 있으면, 모드별 학생은 일부 명령만 보고 그 교사의 행동을 재현하면 된다.

**교사.** 강체마다 위치, 자세, 선속도, 각속도와 직전 행동을 본다. 목표는 다음 프레임 기준 자세와 현재 상태의 한 프레임 차이, 그리고 기준 자세다.
네트워크는 OmniH2O와 같은 512·256·128 MLP(multilayer perceptron)이고, 도메인 무작위화도 OmniH2O를 따른다(OmniH2O 카드는 B.16.6).

**학생과 마스크.** 고유감각은 관절 위치·관절 속도·몸통 각속도·중력 방향·직전 행동의 25스텝 이력이다. 명령에는 모드 마스크와 희소 마스크를 차례로 곱한다.

$$ s^{g}_{t} = M_{\text{sparsity}} \odot \big[\, M_{\text{mode}} \odot s^{g,\text{upper}}_{t},\ M_{\text{mode}} \odot s^{g,\text{lower}}_{t} \,\big] $$

모드 마스크는 상체와 하체에 따로 모드를 고르고, 희소 마스크는 그 모드 안에서 일부 부위만 남긴다. 비트마다 $\mathcal B(0.5)$에서 뽑아 에피소드 동안 고정한다.
학생을 굴려 얻은 상태마다 교사 관측을 따로 계산해 교사 행동 $\hat a_t$를 얻고, 지도학습으로 맞춘다.

$$ \mathcal L = \lVert \hat a_t - a_t \rVert_2^2 $$

**결과(시뮬레이션).** AMASS 리타기팅 셋에서 시드 5개로 잰 전역 몸 위치 오차(mm)만 옮긴다(원문 표 3).

| 모드 | 전문 정책 | HOVER |
|---|---|---|
| ExBody | 275 | 185 |
| HumanPlus | 266 | 182 |
| H2O | 137 | 121 |
| OmniH2O | 149 | 128 |

처음부터 다중 모드로 RL을 돌린 정책보다는 8개 모드 × 4개 지표 모두에서 나았다.

**결과(실물 H1, 서서 하는 동작 20개).** 전역 몸 위치 오차는 ExBody 모드 48.9 대 51.3 mm, HumanPlus 모드 47.4 대 51.0 mm, OmniH2O 모드 47.5 대 51.2 mm였다(앞이 HOVER). 걷기는 모드 전환 시연으로만 보였다.

![HOVER Fig. 6](https://arxiv.org/html/2410.21229v2/figs/AnyH2O-MultiMode-png200.png)
*그림 — HOVER (Fig. 6): 실물 H1에서 명령 모드를 바꾸는 시험이다. (a) 앞으로 걷는 중에 ExBody 모드에서 H2O 모드로, (b) 돌고 뒤로 걷는 중에 HumanPlus 모드에서 OmniH2O 모드로 바꾼다. (c) VR 헤드셋을 쓴 사람의 머리와 두 손 가운데 일부만 따라간다. 로봇은 안전 줄에 매달려 있다. 출처: [arXiv:2410.21229](https://arxiv.org/abs/2410.21229)*

**공개 코드.** 논문 실험은 Isaac Gym에서 했고, NVlabs/HOVER는 Isaac Lab 2.0 확장으로 다시 구현한 것이다.
README 기준(2026-10-07 확인)으로 교사 10만 반복은 RTX 4090에서 약 23시간, 학생 1만 반복은 약 16분이다. AMASS 라이선스 때문에 리타기팅 데이터는 주지 않고, 32코어에서 전체 리타기팅이 최대 4일 걸린다.
학습된 교사 가중치는 없다. 구현된 모드는 네 가지이고, 기본 설정은 OmniH2O 모드 전문 정책이다.
README는 논문식 희소 마스크 무작위화가 동작의 모호함을 낳을 수 있다며 끄기를 권한다. 실물 배포 래퍼는 H1만 지원한다.

**한계.** 저자가 밝힌 것: 모드 전환은 사람이 정한다. 상황에 맞춰 모드를 고르는 모듈은 앞으로 할 일로 남겼다.
우리가 보기에: 실물 정량 평가는 서서 하는 동작 20개뿐이고, 걷기는 정성 시연이다. 실험은 실내 평지에서 안전 줄을 단 채 했고, 지형 인식은 없다.
공개 저장소가 희소 마스크를 끄라고 권한다는 것은, 논문의 마스크 설계가 그대로는 불안정할 수 있다는 뜻이다.

**travplan에 주는 것.** TinyPolicy는 지금 pure pursuit 회귀로 시작해 진화 전략(ES)으로 다듬는다(E.12). HOVER처럼 바꾸면 교사는 MPPI다.
학생 입력은 경로 앞 점들이고, 점마다 도달 시각 채널을 두되 확률 0.5로 가린다. 가려진 에피소드는 Guidance 폴백의 경로 모드에, 열린 에피소드는 Planner D의 시간 모드에 해당한다.
학생이 실제로 간 상태에 교사 행동을 붙이는 DAgger로 학습하고, 모드마다 전용 학생과 짝 비교한다.
HOVER가 피한 함정도 같이 피한다. 교사 입력에는 학생이 볼 수 없는 정보를 담아도 되지만, 학생 입력의 잡음은 배포 조건과 같아야 한다. DTC 토글(B.14.2)이 지적한 TinyPolicy의 참값 경로 학습이 그 예다.

</details>

같은 1저자의 후속 ASAP(RSS 2025, CMU·NVIDIA)은 실물 기록으로 행동 잔차 모델을 배워 시뮬레이터를 실물에 맞춘다. 카드는 B.16.6에 있다.

**SONIC — 모션 캡처 약 700시간에서 거른 611시간과 GPU 128장으로 범용 전신 추종기를 키우고, 그 위에 실시간 운동학 Planner를 얹었다**([arXiv:2511.07820](https://arxiv.org/abs/2511.07820), Luo·Yuan·Wang·Li·Castañeda 외(공동 1저자 다섯), Science Robotics 11(117) eaed4592, 2026-08, NVIDIA GEAR·DAIR, [프로젝트](https://nvlabs.github.io/GEAR-SONIC/), [코드](https://github.com/NVlabs/GR00T-WholeBodyControl) Apache-2.0, 가중치 NVIDIA Open Model License).
배포 구조와 분리형 WBC와의 차이는 Controller 문서 F.8에, TANGO의 system-0으로 쓴 예는 인식 문서 A.8에 있다. 여기서는 논문의 수치만 더한다.
원본 모션 캡처 약 700시간을 G1에 리타기팅한 뒤, 계단 오르기와 앉은 동작처럼 G1이 할 수 없는 동작을 걸러 611시간(50 Hz로 1억 프레임 이상)을 학습에 썼다. 그 가운데 상당 부분이 BONES-SEED(동작 142,220개, 288시간)로 공개됐다. 추종 학습의 환경 설정은 BeyondMimic(B.16.6)의 것을 가져와 키웠다.
데이터(400만–1억 프레임)와 모델(1.2M–42M 파라미터)과 계산(GPU 16·32·128장)을 키울수록 처음 보는 동작의 성공률이 올랐다. 가장 큰 모델은 Isaac Lab 평가에서 99.6%였다.
명령 인코더는 미래 10프레임을 본다. 로봇 동작과 혼합 명령은 0.1 s 간격(1 s 앞)이고, 사람 동작만 0.02 s 간격(0.2 s 앞)이다.
내비게이션은 운동학 Planner가 맡는다. 속도·방향·걸음 스타일 명령에서 0.8–2.4 s 길이의 전신 동작을 만들고, 빠르면 100 ms마다 다시 계획한다. 계획 한 번은 노트북에서 5 ms 미만, Jetson Orin에서 약 12 ms다.
MuJoCo의 0–5 m/s 속도 추종에서 생존율은 98.5%로, 걷기 전용 제어기 OpenHomie(43.0%)보다 높았다. 실물 124개 동작은 123개를 성공했고, 발의 위치 오차가 가장 컸다(실물 53.7 mm, 시뮬레이션 29.0 mm).
원격조종 데이터로 미세 조정한 GR00T N1.5(이 소절)를 범용 토큰 인터페이스에 이어 위 층으로도 썼다. 이동·조작 다섯 과제의 평균 성공률은 75%였다(과제마다 10–20회).

**travplan에 주는 의미.** SONIC도 느린 Planner(10 Hz)와 빠른 추종기(50 Hz)를 나눴다. 사용자 속도 명령은 임계 감쇠 스프링 모델을 거쳐 키프레임이 된다. 6 m/s에서 −6 m/s로 갑자기 뒤집는 것 같은 비현실적 명령은 여기서 걸러진다.
travplan이 Controller rollout에 하위 지연을 넣은 것(TP-0150, 휴머노이드는 E.13의 TP-0135)과 같은 문제를 Planner 쪽에서 푼 것이다.
우리가 보기에 실물 발 오차가 가장 컸다는 것은 연석과 계단처럼 발 디딤이 중요한 곳에서 추종기 혼자로는 모자랄 수 있다는 신호다. 원문은 실제 접촉 동역학에서 정밀한 발 디딤이 어렵기 때문이라고만 적는다. 높이 지도를 더한 GRAIL(이 소절)이 그 방향의 후속이다.

![SONIC Fig. 3](https://arxiv.org/html/2511.07820v4/fig3_interactive_planner.png)
*그림 — SONIC (Fig. 3): 운동학 Planner가 실시간으로 만든 동작을 범용 추종기가 따라가는 장면이다. (A)는 속도·방향·걸음 스타일(앞·옆·달리기·기쁜 걸음·살금살금·다친 걸음)을 바꾸는 내비게이션이다. (B)는 쪼그려 앉기·무릎 꿇기·기어가기·일어나기이고, (C)는 권투다. 시뮬레이션 줄과 실물 G1 줄이 번갈아 있다. 출처: [arXiv:2511.07820](https://arxiv.org/abs/2511.07820)*

**GR00T N1–N1.7 — 휴머노이드용 공개 VLA(vision-language-action). 느린 VLM(vision-language model)과 빠른 flow matching 행동 전문가를 나누고, 이동은 하체 WBC에 속도로 맡긴다**([arXiv:2503.14734](https://arxiv.org/abs/2503.14734), NVIDIA(연구 리드 Fan·Zhu), 2025-03, [코드](https://github.com/NVIDIA/Isaac-GR00T) Apache-2.0, 가중치 NVIDIA Open Model License).
B.12.3과 F.8이 짧게 다뤘고, 여기서는 판의 변천과 이동 쪽만 적는다.
N1(2025-03-18 공개)은 Eagle-2 VLM을 system 2로, flow matching으로 학습한 diffusion transformer(DiT)를 system 1로 둔다.
VLM은 L40에서 10 Hz로 돌고, 행동 모듈은 120 Hz로 행동을 낸다. 공개 모델 GR00T-N1-2B는 2.2B 파라미터이고, 행동 16개 묶음을 L40에서 63.9 ms에 뽑는다. N1의 실물 평가는 Fourier GR-1 휴머노이드의 탁자 조작이었다.
N1.5(2025-05-18 발표·06-11 공개)와 N1.6(Hugging Face 2025-12·기술 블로그 2026-01)을 거쳐 N1.7(2026-03-16 발표)에 이르렀다. N1.7은 VLM을 Cosmos-Reason2-2B로 바꾸고 사람 1인칭 영상 2만 시간을 사전학습에 넣었으며, 행동 지평을 16에서 40으로 늘렸다.
이동을 붙인 것은 N1.6 기술 블로그의 흐름이다. GR00T-WholeBodyControl이 하체를 맡고, COMPASS(B.12.4)가 Isaac Lab에서 만든 합성 데이터로 점 목표 내비게이션을 미세 조정한다. 내비 머리는 관절 토크가 아니라 속도 명령을 WBC에 넘긴다.
위치는 미리 만든 지도에서 cuVSLAM과 cuVGL로 잡고, nvblox가 경로 계획용 2D 점유 지도를 만든다. 2026-05에 공개된 G1 흐름은 N1.7을 미세 조정해 SONIC 위에서 돌린다(GR00T-WholeBodyControl README).
2026-05-31에는 Unitree H2 Plus 몸체에 Sharpa Wave 손 둘과 Jetson AGX Thor T5000을 묶은 연구용 기준 휴머노이드를 발표했고, 첫 사용 기관에 ETH Zürich가 들었다. 언어 중간 행동으로 다리 로봇을 움직이는 NaVILA(RSS 2025, UC San Diego·USC·NVIDIA)는 B.6b에 있다.

**travplan에 주는 의미.** GR00T의 이동 구조는 travplan과 같은 층 나누기다. 위 층이 속도를 내고, 아래 층 학습 정책이 균형과 접촉을 맡는다. 행동 생성기도 Planner D와 같은 flow matching이다.
다른 점은 위 층이 언어와 영상을 받는 수십억 파라미터 모델이라는 것이고, 보도 배달에 VLA를 쓸 이유는 지금 없다.
가져올 것은 아래 층을 바꿀 때의 순서다. NVIDIA도 하체 WBC를 Isaac Lab·Isaac Sim에서 학습하고 시험한 뒤 실물로 옮겼고, 내비게이션은 합성 데이터로 따로 학습해 속도 인터페이스로 이었다.

![GR00T N1 Fig. 2](https://arxiv.org/html/2503.14734v2/groot_inference_yuke_v2.png)
*그림 — GR00T N1 (Fig. 2): VLM(system 2)이 영상과 언어 지시의 토큰을 처리한다. 그 출력과 로봇 상태가 diffusion transformer(system 1)로 들어가 잡음에서 행동 묶음을 깎아 낸다. 오른쪽은 Fourier GR-1 휴머노이드다. 출처: [arXiv:2503.14734](https://arxiv.org/abs/2503.14734)*

**VIRAL — RGB 카메라만 보는 휴머노이드 이동·조작 정책을 시뮬레이션에서만 학습해, 실물 G1이 연속 59회 시도 중 54회를 해냈다**([arXiv:2511.15200](https://arxiv.org/abs/2511.15200), He·Wang·Xue·Ben 외, CVPR 2026, NVIDIA·CMU·UC Berkeley·CUHK, [프로젝트](https://viral-humanoid.github.io/), [코드](https://github.com/NVlabs/GR00T-VisualSim2Real) Apache-2.0).
과제는 두 탁자 사이를 걸어 물건을 내려놓고 새 물건을 집어 돌아서는 일의 반복이다. 교사는 물체와 탁자의 참 위치를 보는 RL 정책이고, 다리를 직접 움직이지 않는다.
교사는 하체 WBC(HOMIE, [arXiv:2502.13013](https://arxiv.org/abs/2502.13013), Shanghai AI Lab·CUHK)에 줄 속도 명령과 팔·손가락 목표를 직전 값에 더할 변화량으로 낸다. 절대 목표를 내는 교사는 높은 성공률에 닿지 못했다.
사람이 시뮬레이션에서 원격조종한 시연 200개의 중간 상태에서 에피소드를 시작하게 하자(reference state initialization), 교사 성공률이 10% 아래에서 약 95%로 올랐다.
학생은 RGB 영상(DINOv3 특징)과 실물 고유감각만 본다. 교사 rollout의 행동 복제와 학생 rollout의 DAgger를 반씩 섞어 증류했고, 교사 rollout만 쓰면 손실은 빨리 줄지만 실수를 고치지 못했다.
시각 무작위화를 다 끄면 시뮬레이션 성공률이 0.649배로 떨어졌다. 교사는 L40S 16장, 학생은 64장으로 학습했다.
실물에서는 59번 연속 시도 중 54번 성공했다. 1,000시간 넘게 원격조종한 전문가는 100% 성공에 한 바퀴 21.4 s였고, VIRAL은 20.2 s였다(추론은 로봇 밖 RTX 4090 데스크톱).

**travplan에 주는 의미.** 하위 제어기 명령을 API로 쓰고 변화량을 내는 설계는 Planner D와 같은 방향이다. Planner D도 제어 변화율 열을 내고 적분한다(B.8.3).
VIRAL의 절대 목표 대 변화량 비교는 이 선택에 대한 외부 근거다. 저자들은 한계 절에서 sim-to-real이 보행, 기하 인식, 강체 조작처럼 떨어진 능력에서는 이미 성공했다고 적는다.
막히는 곳으로는 범용 이동·조작으로 넓힐 때의 범위 격차 넷을 꼽는다. 물리 다양성, 과제의 긴 꼬리, 보상 설계, 하드웨어와 시뮬레이션의 차이다. 보도 주행은 이미 성공한 쪽인 강건한 보행에 가깝다.

![VIRAL Fig. 1](https://arxiv.org/html/2511.15200v2/fig/VisitReal-Fig1__8_-crop.jpg)
*그림 — VIRAL (Fig. 1): 가운데는 실물 Unitree G1이 RGB 정책만으로 두 탁자 사이를 오가며 물건을 놓고 집는 장면이다. 원문은 이 반복을 54바퀴로 적는다. 작은 창은 정책이 보는 RGB 입력이다. 아래 줄은 탁자보 색·탁자 종류·조명·물체를 바꾼 조건이고, 둘레는 학습에 쓴 무작위화된 시뮬레이션 장면이다. 출처: [arXiv:2511.15200](https://arxiv.org/abs/2511.15200)*

**DoorMan — RGB만 보는 휴머노이드가 문을 열고 지나간다. 증류한 학생을 에피소드 성공 신호의 GRPO로 다시 다듬었다**([arXiv:2512.01061](https://arxiv.org/abs/2512.01061), Xue·He·Wang·Ben 외, CVPR 2026, NVIDIA·UC Berkeley·CMU·CUHK, [프로젝트](https://doorman-humanoid.github.io/), 코드는 VIRAL과 같은 [GR00T-VisualSim2Real](https://github.com/NVlabs/GR00T-VisualSim2Real)).
VIRAL과 같은 팀의 같은 틀에 세 번째 단계를 더했다. 1단계 교사는 문과 손잡이의 참 자세와 손의 접촉력을 보며 PPO로 학습하고, 구현은 ETH RSL의 rsl_rl이다.
다가가기, 열기, 지나가기로 나눈 단계 보상을 썼더니, 손잡이를 잡는 단계의 충돌 벌점 때문에 정책이 그 단계에 들어서기를 피했다.
그래서 단계에 들어설 때마다 시뮬레이터 상태를 버퍼(최근 100개)에 저장하고, 리셋 때 그 상태에서 다시 시작하게 했다. 버퍼가 100이면 약 1,700번 반복에 모든 단계에 닿았고, 10이면 4,000번 넘게 걸렸으며, 없으면 2단계에 들지 못했다.
2단계에서 RGB 학생(ResNet과 LSTM)을 DAgger로 증류하자, 교사가 80–90%일 때 학생은 50–70%에 머물렀다. 3단계에서 학생을 GRPO(group relative policy optimization)로 미세 조정했고, 보상은 에피소드 성공 여부와 작은 규제 항뿐이다.
학생은 80.8–85.8%로 올랐고, 손잡이를 시야 가운데 두도록 몸을 맞추는 행동을 스스로 배웠다.
실물 G1의 성공률 83%는 전문 원격조종자(80%)와 비슷했고 비전문가(60%)보다 높았다. 원문 3.1절은 전문가와의 관계를 'on par'로 적는다.

**travplan에 주는 의미.** 학생이 교사보다 덜 보는 문제는 travplan에도 있다. Planner D는 belief 지도를 보고, RL 후학습의 채점은 GT 지도로 한다(TP-0066).
TP-0066도 그룹 상대 이점을 쓰지만, 보상은 한 계획 시점에서 뽑은 후보(4 s 개루프 rollout)를 그 자리에서 채점한 값이다. TP-0138은 이 보상이 경사로를 지나친 뒤 몇 초 걸리는 재탐색을 보상하지 못한다고 해석했다(B.15.5).
DoorMan은 에피소드 전체의 성공 여부로 GRPO를 돌려 관측 공백을 메웠다. 같은 지형과 시작 상태에서 Planner D 표본을 여러 번 끝까지 굴리고, 치명 없는 도달 여부로 이점을 매기는 것이 travplan에서 아직 시도하지 않은 변형이다. 판정은 잡음 바닥 절차의 짝 비교로 한다.

![DoorMan Fig. 1](https://arxiv.org/html/2512.01061v1/fig_result.png)
*그림 — DoorMan (Fig. 1): 실물 G1의 일반화 시험이다. 위는 모양과 색이 다른 손잡이 셋을 잡는 손의 장면, 가운데는 벽 패널 색을 바꾼 장면, 아래는 문을 밀고 당겨 열고 지나가는 연속 장면이다. 출처: [arXiv:2512.01061](https://arxiv.org/abs/2512.01061)*

**GRAIL — 3D 에셋과 영상 생성 모델로 휴머노이드 이동·조작 데이터를 만들고, 높이 지도를 더한 SONIC으로 계단을 오른다**([arXiv:2606.05160](https://arxiv.org/abs/2606.05160), Xie·Zhang·Park 외, 2026-06, NVIDIA DAIR·GEAR, CoRL 2026 구두 발표(저장소 표기), [프로젝트](https://research.nvidia.com/labs/dair/grail/), [코드](https://github.com/NVlabs/GRAIL) NVIDIA License(비상업)).
원격조종이나 모션 캡처 없이 데이터를 만든다. 물체 형상·카메라·축척·깊이를 아는 3D 장면을 먼저 짜고, 영상 생성 모델이 그 장면에서 로봇 체형의 사람이 움직이는 영상을 만든다.
장면을 알고 있으므로 영상에서 4D 사람·물체 궤적을 미터 단위로 되살리기 쉽다. 되살린 동작을 G1에 리타기팅해 2만 개가 넘는 시퀀스를 만들었다(집기·조작·앉기·지형 통과).
이 데이터로 SONIC 위에 두 추종기를 학습한다. 조작 쪽은 SONIC을 얼린 채 잠재 토큰에 잔차를 더하는 어댑터를 배운다.
지형 쪽은 로봇 주변 11 × 11 높이 지도(한 변 1.5 m, 0.15 m 간격, 아래로 쏜 광선)를 CNN(convolutional neural network)으로 읽어 SONIC 자체를 미세 조정한다. 연석 넘기, 경사, 계단, 의자에 앉기가 대상이다.
둘 다 Isaac Lab에서 L40 64장으로 3만 번 반복 학습했다(한 번에 약 30시간). 실물에는 머리 RGB 카메라만 보는 시각 정책으로 증류해 올렸다.
계단 오르기는 90%, 물체 집기는 84%였다(물체마다 10회, 처음 보는 물체 80%). 계단의 시행 횟수는 밝히지 않았다. 추론은 로봇 밖 RTX 5090 데스크톱에서 10 Hz로 했다.

**travplan에 주는 의미.** 평지에서 잘 걷는 추종기에 연석과 계단을 가르친 방법은 작은 높이 지도를 추종기 입력에 더해 미세 조정하는 것이었다.
travplan에서 같은 자리는 학습 Controller다. Playground의 TinyPolicy(TP-0128)는 이미 앞쪽 7 × 5 격자(앞 0–2.4 m, 옆 ±0.6 m)의 belief cost를 본다.
이 입력의 몫은 쟀다. 같은 정책에서 지형 입력 36개를 0으로 두고 경로 대신 목표 직선만 주면 스워브는 8/12에서 0/12가 됐다(브라우저, TP-0129). 파이썬에서 지도 없이 따로 학습한 정책은 3/12였다(지도 봄 10/12, E.12).
다른 점은 입력의 종류와 간격이다. GRAIL은 원시 높이를 0.15 m 간격으로 보고, TinyPolicy는 가공한 cost를 앞 0.4 m, 옆 0.3 m 간격으로 본다.
0.08 m 턱이 치명인 바퀴 로봇에서 점 사이로 좁은 치명 띠가 빠지지 않는지는, TinyPolicy의 입력을 넓힐 때 함께 잰다.

![GRAIL Fig. 5](https://arxiv.org/html/2606.05160v1/figures/deployment.003.jpeg)
*그림 — GRAIL (Fig. 5): GRAIL이 만든 데이터만으로 학습한 1인칭 RGB 정책이 실물 G1에서 계단을 오르고(위), 탁자로 걸어가 물체를 집는다(가운데와 아래). 작은 창은 머리 카메라 영상과 손 확대다. 계단 장면의 로봇은 안전 줄을 달았다. 출처: [arXiv:2606.05160](https://arxiv.org/abs/2606.05160)*

**그 밖의 NVIDIA 연구(한 줄씩).**
- CHIP([arXiv:2512.14689](https://arxiv.org/abs/2512.14689), 2025-12)은 범용 추종기에 끝단 강성을 명령으로 조절하는 모듈을 더했다. 하체 기준 자세는 SONIC의 운동학 Planner로 만들고, 상자 운반·닦기·문 열기 같은 힘 쓰는 조작이 대상이다(G1).
- MotionBricks([arXiv:2604.24833](https://arxiv.org/abs/2604.24833), SIGGRAPH 2026)는 동작 클립 35만 개 이상을 한 모델로 다루는 실시간 운동학 동작 생성기다(초당 15,000 프레임, 지연 2 ms). G1에 올렸고, 코드는 GR00T-WholeBodyControl 저장소에 있다.
- HumanoidMimicGen([arXiv:2605.27724](https://arxiv.org/abs/2605.27724), 2026-05)은 몇 개의 시연을 전신 이동·조작 계획으로 새 배치에 맞춰 늘린다. G1 시뮬레이션 벤치마크 9과제를 함께 냈고, 생성 데이터로 공동 학습한 시각 정책이 실물 데이터만 쓴 정책보다 20% 높았다.
- PDC([arXiv:2505.12278](https://arxiv.org/abs/2505.12278), 2025-05, 공동 1저자 Luo·Tessler)는 1인칭 영상만 보고 물체를 찾고 집고 놓는 시뮬레이션 휴머노이드다. CVPR 2025 Humanoid Agents 워크숍 최우수 논문이고, 실물 실험은 없다.
- NeRD([arXiv:2508.15755](https://arxiv.org/abs/2508.15755), CoRL 2025)는 시뮬레이터의 동역학·접촉 풀이를 로봇별 학습 모델로 바꾼 신경 시뮬레이터다. ANYmal을 포함한 여섯 시스템으로 시험했고, 천 스텝 넘게 안정하며 실물 데이터로 미세 조정할 수 있다고 보고한다. 학습 forward 모델로 MPPI를 굴리는 travplan 계획(TP-0126)과 같은 방향이다.

**사람.** 소속은 2026-10-07에 본인 홈페이지와 NVIDIA Research 페이지에서 확인했다.

| 사람 | 이 소절에서 남긴 것 | 지금 소속 |
|---|---|---|
| Yuke Zhu, Linxi "Jim" Fan | GEAR 공동 리드. Eureka·DrEureka·HOVER·SONIC·VIRAL·DoorMan 공저, GR00T N1 연구 리드 | Zhu는 UT Austin 부교수이자 NVIDIA Research Director·Distinguished Research Scientist. Fan의 지금 직함은 확인하지 못했다 |
| Viktor Makoviychuk | Liang 2018과 Isaac Gym 공저(Isaac Gym 1저자) | 확인하지 못했다 |
| Mayank Mittal | Orbit과 Isaac Lab 보고서 1저자 | ETH Zürich 박사 과정(Hutter 지도)이면서 NVIDIA Senior Research Scientist |
| Xue Bin (Jason) Peng | ASE·CALM·MaskedMimic·PARC·Trace and Pace 공저 | Simon Fraser University(SFU) 조교수이자 NVIDIA 연구원. 2027년 UBC로 옮긴다고 본인 홈페이지에 적었다 |
| Chen Tessler | CALM·MaskedMimic·MaskedManipulator 1저자, PDC 공동 1저자 | NVIDIA 텔아비브 연구소 연구원 |
| Zhengyi Luo | PHC 1저자(CMU 박사 과정), SONIC 공동 1저자 | NVIDIA GEAR Senior Research Scientist |
| Umar Iqbal | SONIC·GRAIL 공저 | DAIR 팀 리드 |
| Tairan He | HOVER·ASAP·VIRAL 1저자. CMU 박사 과정 중 GEAR에서 2년 인턴 | 2026-05부터 OpenAI Member of Technical Staff |
| Haoru Xue | DoorMan 1저자, 2025년 GEAR 인턴 | UC Berkeley 박사 과정, Amazon Frontier AI & Robotics 인턴 |
| Yecheng Jason Ma | Eureka·DrEureka 1저자, Eurekaverse 공저 | Dyna 공동 창업자이자 연구 리드(홈페이지는 2026년부터 갱신하지 않는다고 표기) |
| Nikita Rudin, David Hoeller | Isaac Gym 공저, legged_gym·Neural Scene Representation·ANYmal Parkour(ETH·NVIDIA 이중 소속) | 취리히에서 Flexion 공동 창업(Rudin CEO, Hoeller CTO, B.16.3). Flexion의 Series A에는 NVIDIA의 투자 조직 NVentures가 참여했다(B.16.3) |

#### B.16.2 Google DeepMind: 실물에서 배우기, 동물 모방, 축구, MuJoCo

**Google의 다리 로봇 연구는 시뮬레이터를 실물에 맞추는 일에서 출발해, 지금은 기반 모델 하나가 휴머노이드의 몸 전체를 움직이는 데까지 왔다.**
2018–2022년 Google Brain의 Jie Tan 팀은 Minitaur·Laikago·A1 같은 작은 사족으로 구동기 모델과 지연, 실물 학습, 동물 동작 모방, 학습 위 층과 MPC 아래 층의 계층을 차례로 다뤘다.
DeepMind의 Nicolas Heess 팀은 소형 휴머노이드 OP3를 하드웨어에서 직접 걷게 한 뒤(2021), 시뮬레이션에서만 배운 1대1 축구를 실물에 올렸다(2023).
두 조직이 2023-04에 Google DeepMind로 합쳐진 뒤 직접 만든 사족 Barkour, 언어 모델 인터페이스, MuJoCo 위의 GPU 학습 도구가 나왔고, 이 갈래들은 지금 Gemini Robotics 팀에 모여 있다.
==구동기 모델과 지연 가운데 하나만 빠져도 시뮬레이션에서 배운 정책이 실물에서 걷지 못했다는 2018년 결과가 travplan이 가장 먼저 가져올 교훈이다.==
그다음은 Barkour의 시간 점수, 학습 위 층과 MPC 아래 층의 경계, MPC 전문가를 조건부 정책으로 증류하는 절차다.

<details markdown="1">
<summary>자세히: 이 소절의 연구 목록(표 28행)</summary>

| 연도 | 연구 | 로봇 | 핵심 | 다룬 곳 |
|---|---|---|---|---|
| 2017 | Emergence of Locomotion Behaviours (Heess 외, arXiv) | 시뮬레이션 몸체 여럿 | 다양한 지형과 전진 보상만으로 달리기·뛰기·웅크리기가 나왔다 | 표만 |
| 2018 | Sim-to-Real: Learning Agile Locomotion (Tan 외, RSS 2018) | Minitaur | 해석 DC 모터 모델·실측 지연·무작위화·작은 관측으로 gallop과 trot을 실물에 바로 올림 | 이 소절, B.14.1 |
| 2018 | PMTG (Iscen 외, CoRL 2018) | Minitaur | 정책이 궤적 생성기의 파라미터를 바꾸고 보정을 더함 | 이 소절(Tan 2018 카드) |
| 2018 | Learning to Walk via Deep RL (Haarnoja 외, RSS 2019) | Minitaur | 자동 온도 SAC로 실물에서 약 2시간 학습 | 이 소절 |
| 2019 | Data Efficient RL for Legged Robots (Yang 외, CoRL 2019) | Minitaur | 실물 데이터 4.5분으로 배운 동역학 모델과 계획 지연을 보정하는 MPC | 이 소절 |
| 2020 | Learning to Walk in the Real World with Minimal Human Effort (Ha 외, CoRL 2020) | Minitaur | 반대 방향 과제를 번갈아 배우고 기울기를 제약으로 둔 SAC | 이 소절 |
| 2020 | Learning Agile Robotic Locomotion Skills by Imitating Animals (Peng 외, RSS 2020) | Laikago | 개 모션 캡처 모방, 실물에서는 잠재 동역학 코드만 탐색 | 이 소절 |
| 2021 | Fast and Efficient Locomotion via Learned Gait Transitions (Yang 외, CoRL 2021) | A1 | ES로 배운 상위 걸음새 정책과 볼록 MPC | 이 소절(계층 갈래 소개) |
| 2021 | Brax (Freeman 외, NeurIPS 2021 Datasets and Benchmarks) | 시뮬레이션 과제 | JAX로 짠 GPU 강체 물리와 같은 장치에서 도는 PPO·SAC·ES 구현. MuJoCo Playground의 학습기 | 이 소절(MuJoCo 카드) |
| 2021 | Legged Robots that Keep on Learning (Smith 외, ICRA 2022) | A1 | 시뮬레이션 사전 학습 뒤 실물에서 계속 미세 조정 | 이 소절 |
| 2021 | Visual-Locomotion (Yu 외, CoRL 2021) | Laikago | 깊이 영상 상위 정책이 발 디딤과 몸통 목표를 내고 볼록 MPC가 따름 | 이 소절 |
| 2021 | Towards Real Robot Learning in the Wild (Bloesch 외, CoRL 2021) | OP3 | 하드웨어에서 직접 이족 보행 학습, 두 장소의 로봇이 데이터 공유 | 이 소절(OP3 갈래 소개) |
| 2022 | Safe Reinforcement Learning for Legged Locomotion (T.-Y. Yang 외, IROS 2022) | Laikago(시뮬레이션), A1 | 학습 정책과 안전 복구 정책의 전환 | 이 소절 |
| 2022 | Adversarial Motion Priors Make Good Substitutes for Complex Reward Functions (Escontrela 외, IROS 2022) | A1 | 개 모션 캡처 4.5초로 배운 적대적 스타일 보상 | 이 소절(Peng 2020 카드), B.14.4 |
| 2022 | Imitate and Repurpose (Bohez 외, arXiv) | ANYmal, OP3 | 모션 캡처로 배운 동작 모듈을 다른 과제에 재사용 | 이 소절(OP3 갈래 소개) |
| 2022 | Learning Semantics-Aware Locomotion Skills (Yang 외, CoRL 2022) | A1 | 카메라 영상에서 전진 속도를, 속도에서 걸음새를 고름 | 이 소절 |
| 2022 | PI-ARS (Lee 외, IROS 2022) | Laikago | Visual-Locomotion의 계층에 표현 학습을 더해 ARS로 학습 | 이 소절(Visual-Locomotion 카드) |
| 2022 | NeRF2Real (Byravan 외, ICRA 2023) | OP3 | 휴대폰 영상 NeRF와 MuJoCo로 시각 정책 학습 | 이 소절(OP3 갈래 소개), S.4.2 |
| 2022 | MuJoCo MPC, MJX, MuJoCo Playground (2022–2025) | A1(시뮬레이션), Go1, Berkeley Humanoid, G1, T1 | Predictive Sampling, GPU 병렬 학습, 보행 정책의 zero-shot 이전 | 이 소절, B.12.3, S.1.3 |
| 2023 | Learning Agile Soccer Skills for a Bipedal Robot (Haarnoja 외, Science Robotics 2024) | OP3 | 기술 증류와 자기 대국, 시뮬레이션만으로 1대1 축구 | 이 소절 |
| 2023 | Barkour (Caluwaerts 외, arXiv) | Barkour v0 | 어질리티 코스와 시간 점수, 전문가 셋과 증류 transformer | 이 소절 |
| 2023 | SayTap (Tang 외, CoRL 2023) | A1 | 발 접지 패턴을 언어 모델과 보행 정책 사이의 인터페이스로 씀 | 이 소절 |
| 2023 | Language to Rewards (Yu 외, CoRL 2023) | 사족(시뮬레이션) | 언어 모델이 보상을 쓰고 MJPC가 동작을 만듦 | 이 소절 |
| 2024 | LMPC (Liang 외, RSS 2024) | Barkour | MJPC 전문가에서 보상 조건 정책을 DAgger로 증류 | 이 소절(Language to Rewards 카드) |
| 2024 | Gameplay Filters (Nguyen 외, CoRL 2024) | Spirit S40, Go2 | 가상 적대자와 미리 겨뤄 위험한 행동을 막는 안전 필터 | 이 소절(Safe RL 카드) |
| 2024 | Learning Robot Soccer from Egocentric Vision (Tirumala 외, CoRL 2024) | OP3 | 머리 카메라 RGB로 끝단 학습 | 이 소절 |
| 2025 | Proc4Gem (Lin 외, arXiv) | Barkour | 시뮬레이션 데이터만으로 미세 조정한 Gemini가 사족에 속도 명령을 냄 | 이 소절(Gemini 갈래 소개) |
| 2025 | Gemini Robotics 1.0·1.5·2 (2025–2026) | ALOHA, 양팔 Franka, Apollo, Apollo 2 | VLA와 ER 모델, 상체 조작에서 전신 제어로 | 이 소절 |

</details>

**사족 sim-to-real과 실물 학습(2018–2022).** Google Brain 로보틱스의 Jie Tan 팀은 sim-to-real 격차를 두 방향에서 풀었다.
한쪽은 시뮬레이터를 실물에 맞춰 시뮬레이션에서만 배우고, 다른 쪽은 실물에서 직접 배우거나 실물에서 계속 고친다. 아래 여섯 카드는 두 방향을 번갈아 오간다.

**Sim-to-Real(Minitaur) — 구동기 모델과 지연을 시뮬레이터에 넣자 gallop이, 여기에 관측을 4차원으로 줄이자 trot도 시뮬레이션에서만 배워 실물에서 바로 돌았다**([arXiv:1804.10332](https://arxiv.org/abs/1804.10332), Tan·Zhang·Coumans·Iscen·Bai·Hafner·Bohez·Vanhoucke, RSS 2018, Google Brain, [환경 코드(PyBullet Minitaur)](https://github.com/bulletphysics/bullet3/tree/master/examples/pybullet/gym/pybullet_envs/minitaur), zlib).
로봇은 Ghost Robotics의 Minitaur다. 직접 구동 모터 여덟 개가 다리 넷을 시상면에서만 움직인다.
정책은 PyBullet에서 PPO(proximal policy optimization)로 배우고, 실물에서는 로봇에 실은 Jetson TX2가 돌린다.
행동은 열린 루프 기준 신호와 학습한 피드백의 합이다. 피드백 범위를 좁히면 사람이 정한 걸음새에 가깝고, 넓히면 처음부터 배운다.
같은 팀의 PMTG(Iscen 외, CoRL 2018)는 이 구조에서 영감을 받아, 피드백이 궤적 생성기의 주파수와 파라미터까지 바꾸게 했다.
격차는 두 쪽에서 줄였다. 시뮬레이터에는 분해해서 잰 질량, DC 모터 모델과 토크 포화, 실측 지연을 넣었다.
정책 쪽에는 물리 파라미터 무작위화, 무작위 밀기, 작은 관측 공간을 썼다.
원래 시뮬레이터에서는 느린 걸음만 나왔고, 그 정책을 올린 실물 Minitaur는 바로 넘어졌다.
고친 시뮬레이터에서는 gallop이 저절로 나왔고 실물에서 1.18 m/s로 달렸다. 제조사가 손으로 짠 비슷한 속도의 걸음새보다 평균 기계 일률이 gallop에서 35%, trot에서 23% 적었다.

**travplan에 주는 의미.** 지연과 구동기를 모르는 시뮬레이터에서 배운 정책은 실물에서 무너진다는 결론을, ETH의 actuator net(B.14.1, 2019-01)보다 먼저 다른 구동기에서 냈다.
Hwangbo 2019는 이 논문을 인용하며, 해석 모델이 통한 것은 직접 구동 모터라서이고 ANYmal의 SEA에는 통하지 않는다고 적었다.
travplan의 스워브 plant(`robot/plant.py`)도 손으로 쓴 해석 모델이다. twist에 1차 지연(0.2 s)과 조향 속도 한계(5 rad/s)를 두고, 경사와 거칠기에 따라 미끄러진다. 그래서 이 논문의 길에 더 가깝다.
travplan은 같은 교훈을 시뮬 안에서 Controller rollout으로 쟀다. 권장 L1과 plant의 레벨 3에서 지연을 모르는 MPPI는 치명 55회였고, rollout에 지연을 넣은 `mppi_plant_lag`는 4회였다(TP-0150, MPC 문서 M.3.22).
아직 들어오지 않은 것은 L0의 지연·자기 위치 잡음 무작위화(TP-0032)다. 범위는 이 논문처럼 실측값에 작은 여유만 더해 정한다. 무작위화로 배운 제어기는 수익 평균이 낮았고, 저자들은 지나치게 보수적인 걸음을 피하려고 범위를 신중하게 골랐다.

![Sim-to-Real Minitaur Fig. 1](https://arxiv.org/html/1804.10332v2/images/gallop_2.png)
*그림 — Sim-to-Real Minitaur (Fig. 1): 학습한 gallop을 시뮬레이션(위 두 칸)과 실물(아래 두 칸)에서 찍은 장면이다. 실물 사진은 실험실 바닥에서 찍었고, 빠르게 움직이는 다리가 흐리게 보인다. 출처: [arXiv:1804.10332](https://arxiv.org/abs/1804.10332)*

![Sim-to-Real Minitaur Fig. 9](https://arxiv.org/html/1804.10332v2/observation_randomization_h.png)
*그림 — Sim-to-Real Minitaur (Fig. 9): trot 제어기의 기대 수익을 관측 크기(작음 4차원, 큼 12차원)와 무작위화 유무의 네 조합으로 비교했다. 파랑은 시뮬레이션, 빨강은 실물이다. 큰 관측은 시뮬레이션 수익이 가장 높지만 실물 수익이 가장 낮고, 작은 관측에 무작위화를 더한 조합에서 두 막대가 가장 가깝다. 출처: [arXiv:1804.10332](https://arxiv.org/abs/1804.10332)*

<details markdown="1">
<summary>자세히: Sim-to-Real(Minitaur)의 구동기·지연 모델, 무작위화, ANYmal과의 비교</summary>

**풀려는 문제.** 접촉이 자주 바뀌는 빠른 보행에서는 작은 모델 오차가 큰 차이로 자란다. 실물에서 직접 배우면 리셋과 낙상 파손이 문제다.
그래서 시뮬레이션에서 배우되, 격차를 시뮬레이터 개선과 강건한 정책의 두 쪽에서 줄인다.

**행동·관측·보상.** 다리마다 스윙 $s$와 신장 $e$를 내고, 두 모터 각은 $\theta_1 = e + s$와 $\theta_2 = e - s$로 바꾼다. 다리 공간에서는 사각형 범위 하나로 자기 충돌하는 행동을 거를 수 있다.
관측은 몸통 roll·pitch와 두 축 각속도이고, 필요하면 모터 각 여덟 개를 더한다. yaw는 IMU 값이 빨리 흘러 뺐다.
보상은 원하는 방향으로 간 거리에서 에너지를 뺀다.

$$ r = (\mathbf p_n - \mathbf p_{n-1}) \cdot \mathbf d - w\, \Delta t\, \lvert \boldsymbol\tau_n \cdot \dot{\mathbf q}_n \rvert, \qquad w = 0.008 $$

에피소드는 1000스텝이 지나거나 몸통이 0.5 rad 넘게 기울면 끝난다. 정책은 열린 루프 성분과 피드백 성분의 합이다.

$$ \mathbf a(t, \mathbf o) = \bar{\mathbf a}(t) + \pi(\mathbf o) $$

gallop은 $\bar{\mathbf a} = 0$에 넓은 피드백 범위(스윙 ±0.5 rad, 신장 $\pi/2 \pm 0.5$ rad)로 처음부터 배웠다.
trot은 대각 다리 쌍이 반대 위상인 사인 기준 신호에 ±0.25 rad 피드백을 더했다. 기준 신호만으로는 실물이 뒷다리로 주저앉았다.

**구동기 모델.** Bullet의 위치 제어는 스텝 끝의 각과 속도가 PD 식을 만족하도록 구속을 푼다. 그래서 이득이 커도 시뮬레이션에서는 안정하지만 실물에서는 떨린다.
이것을 이상 DC 모터 모델로 바꿨다.

$$ \tau = K_t I, \qquad I = \frac{V_{\mathrm{pwm}} - K_t \dot q}{R}, \qquad V_{\mathrm{pwm}} = V\big(k_p(\bar q - q_n) + k_d(\dot{\bar q} - \dot q_n)\big) $$

이상 모델만 쓰면 실물이 주저앉거나 발을 들지 못했다. 실제 모터는 전류가 커지면 토크가 포화하기 때문이다. 그래서 전류에서 토크로 가는 구간 선형 함수를 넣었다.

**지연.** Bullet에서는 명령이 바로 적용되고 센서가 바로 읽힌다. 그래서 시뮬레이션에서 피드백 제어기가 안정한 영역이 실물보다 훨씬 넓다.
관측과 측정 시각의 이력을 두고, 지연만큼 이전의 관측을 이웃한 두 관측의 선형 보간으로 준다.
지연은 한 스텝짜리 PWM(pulse-width modulation) 스파이크를 보낸 뒤 모터가 움직였다고 보고될 때까지의 시간으로 쟀다. 마이크로컨트롤러의 PD는 3 ms, Jetson TX2의 정책은 보통 15–19 ms였다.

![Sim-to-Real Minitaur Fig. 2](https://arxiv.org/html/1804.10332v2/images/hardware.png)
*그림 — Sim-to-Real Minitaur (Fig. 2): Jetson TX2가 신경망 정책을 돌리고, STM32 마이크로컨트롤러가 행동을 모터 명령으로 보내며 모터 각과 IMU 값을 관측으로 돌려준다. 둘은 UART로 이어진다. 출처: [arXiv:1804.10332](https://arxiv.org/abs/1804.10332)*

**무작위화(원문 표 I).** 매 에피소드 시작에 아래 범위에서 균일하게 뽑는다. 질량과 모터 마찰은 실측했으므로 좁게, 균일 밀도로 추정한 관성은 넓게 잡았다.
모터 세기는 마모로, 제어 주기와 지연은 실시간이 아닌 OS로 흔들리고, 전압은 충전 상태로 바뀐다. 이런 값은 실측값에 작은 여유만 더했다.

| 파라미터 | 범위 |
|---|---|
| 질량 | 80–120% |
| 모터 마찰 | 0–0.05 N·m |
| 관성 | 50–150% |
| 모터 세기 | 80–120% |
| 제어 주기 | 3–20 ms |
| 지연 | 0–40 ms |
| 배터리 전압 | 14.0–16.8 V |
| 접촉 마찰 | 0.5–1.25 |
| IMU 편향 | ±0.05 rad |
| IMU 잡음(표준편차) | 0–0.05 rad |

무작위 밀기는 200 시뮬레이션 스텝(1.2 s)마다 0.06 s 동안 130–220 N을 무작위 방향으로 준다. 저자들은 두 장치의 효과가 비슷해 둘을 묶어 무작위화라 부른다.

**학습 규모(원문 표 II).** 반복마다 rollout 25개(각 1000스텝 이하)를 병렬로 모으고, 700만 시뮬레이션 스텝에서 멈춘다.
trot은 관측 4차원에 정책 은닉층 125·89, 가치 은닉층 89·55로 4.35시간이 걸렸다. gallop은 관측 12차원에 정책 185·95, 가치 95·85로 3.25시간이었다.

**결과.**
- 속도: gallop은 시뮬레이션 1.34 m/s, 실물 1.18 m/s다. trot은 시뮬레이션 0.50 m/s, 실물 0.60 m/s다.
- 손으로 짠 걸음새 대비(원문 표 III, 실물): trot은 0.56 m/s·92.72 W 대 학습 0.60 m/s·71.78 W다. gallop은 1.21 m/s·290.00 W 대 학습 1.18 m/s·188.79 W다.
- 격차의 척도: 성공 여부 대신 시뮬레이션과 실물의 기대 수익 차이를 쓴다. 조건마다 제어기 100개를 배우고, 시뮬레이션 상위 3개를 실물에서 3번씩 돌린 9번의 평균을 냈다.
- 시뮬레이터 개선(원문 그림 6): 원래 시뮬레이터와 원래 시뮬레이터에 밀기를 더한 묶음은 시뮬레이션에서 잘했지만 실물에서 크게 떨어졌다. 고친 시뮬레이터에 밀기를 더한 묶음만 두 값이 비슷했다.
- 무작위화의 대가(원문 그림 7·8): 무작위화로 배운 제어기는 수익의 평균과 표준편차가 함께 낮았다. 저자들은 무작위화가 공짜가 아니므로 필요할 때만 쓰라고 적는다.
- 관측 크기(원문 그림 9): 12차원은 시뮬레이션 수익이 높았지만 실물에서 더 나빴다. 저자들은 관측 공간이 클수록 학습 때 본 관측이 듬성해져, 실물에서 비슷한 관측을 만날 확률이 낮아진다고 설명한다.
  4차원에 무작위화를 더한 묶음은 상위 3개 제어기의 9번 주행 모두 3 m 넘게 trot하며 끝까지 균형을 잡았다.

![Sim-to-Real Minitaur Fig. 7](https://arxiv.org/html/1804.10332v2/sensitivity_inertia.png)
*그림 — Sim-to-Real Minitaur (Fig. 7): 몸통 관성을 기본값의 50–150%로 바꾼 시뮬레이션 환경의 기대 수익이다. 무작위화 없이 배운 제어기(파랑)는 기본값 근처(80–110%)에서만 높고, 벗어나면 1–2로 떨어진다. 무작위화로 배운 제어기(빨강)는 봉우리는 낮지만 전 범위에서 약 2.6–3.2로 고르다(그래프에서 읽은 값). 출처: [arXiv:1804.10332](https://arxiv.org/abs/1804.10332)*

**ANYmal의 actuator net(B.14.1)과 나란히 보면.**

| 항목 | Tan 2018 (Minitaur) | Hwangbo 2019 (ANYmal) |
|---|---|---|
| 구동기 | 직접 구동 모터, 해석 DC 모터 모델과 토크 포화 | SEA, 실물 데이터로 학습한 actuator net |
| 지연 | 실측 지연만큼 이전 관측을 보간해 준다 | actuator net의 입력 이력(0.01·0.02 s 전)이 응답 지연을 담는다 |
| 관측에서 얻은 교훈 | 이전성: 큰 관측(12차원)에서 실물 격차가 커졌다 | 학습 가능성: 속도 관측이나 관절 이력을 빼면 학습 자체가 실패했다 |
| 학습 | PPO, 700만 스텝, 3.25–4.35시간 | TRPO, 시뮬레이션 9일치(실제 4시간) |
| 실물 결과 | gallop 1.18 m/s, 손으로 짠 걸음새보다 일률 23–35% 적음 | 1.6 m/s 명령에 1.5 m/s |

두 교훈은 축이 다르다. Tan 2018은 관측이 크면 실물 격차가 커졌다는 이전성의 교훈이고, Hwangbo 2019는 속도나 관절 이력을 빼면 학습이 실패했다는 학습 가능성의 교훈이다.
두 논문은 서로의 관측 설계를 비교하지 않았다.

**한계.** 저자가 밝힌 것: 평지와 단순한 보상(앞으로 빨리)이다. 속도와 방향을 바꾸는 정책과 시각으로 지형을 보는 정책을 다음 과제로 꼽았다.
우리가 보기에: 실험은 실내 바닥 한 종류다. 정책은 명령을 받지 않는 단일 속도 정책이라, 위 층이 속도를 고르는 구조에는 그대로 쓸 수 없다. 관측 크기의 교훈은 기준 신호가 있는 trot에서 잰 것이다.

**후속.** PMTG는 ARS(augmented random search)와 PPO로 배웠다. 선형 정책(파라미터 77개)과 IMU 4차원 관측으로 1000 rollout 안에 속도를 조절하는 보행을 배워 실물 Minitaur에 올렸다.
travplan의 TinyPolicy(TP-0128)도 진화 전략(OpenAI-ES)으로 배웠다.

**travplan에 주는 것.** 셋이다.
첫째, TP-0032의 범위를 정하는 법이다. 제어 주기, 지연, 전압처럼 실물에서 흔들리는 값은 실측 범위에 작은 여유만 더했다.
TP-0032는 L0의 제어 주기 0.1 s 위에 센서와 계획 지연을 얹는다. 실물 기록(S.6.2)이 생기기 전의 첫 값은 TP-0083·TP-0084가 RTX 4070 랩탑에서 잰 L1 단계별 시간이다. Orin 실측이 생기면 그 값으로 바꾼다.
둘째, 관측을 넓힐 때의 검사다. TP-0145는 Planner D의 관측(±3.2 m)을 넓히려 한다. 이 논문에서는 관측이 클수록 시뮬레이션 수익은 오르고 실물 수익은 내렸다.
다만 이 논문의 관측은 고유감각의 차원이라, 지도 창의 크기에는 간접 근거다. travplan에서 실물 대신 쓸 수 있는 것은 L1 belief다. 넓힌 관측의 이득이 L0 GT 지도만이 아니라 권장 L1 조건에서도 남는지 잰다.
셋째, 기준과 피드백의 합이라는 정책 형태다. 피드백 출력 범위가 학습의 자유도를 정한다.
travplan에서는 Guidance 경로를 기준으로 두고, 학습 Planner가 범위를 정한 수정만 내는 형태가 된다. 지금의 폴백(TP-0078)은 둘 중 하나를 고르는 방식이라, 범위를 둔 잔차는 그 사이의 선택지다.

</details>

**Learning to Walk via Deep RL — 시뮬레이터 없이 실물 Minitaur가 약 2시간 만에 걷기를 배웠다**([arXiv:1812.11103](https://arxiv.org/abs/1812.11103), Haarnoja·Ha·Zhou·Tan·Tucker·Levine, RSS 2019, Google Brain·UC Berkeley, [프로젝트](https://sites.google.com/view/minitaur-locomotion/), 같은 저자들의 SAC 공식 구현 [softlearning](https://github.com/rail-berkeley/softlearning) MIT, Minitaur 실물 학습 코드는 찾지 못했다).
SAC(soft actor-critic)의 온도 $\alpha$를 손으로 맞추지 않는다. 정책 엔트로피의 기댓값이 목표를 넘도록 $\alpha$를 쌍대 변수로 학습한다.
하드웨어 지연과 부분 관측 때문에 최근 다섯 스텝의 관측과 행동을 붙여 입력으로 썼다.
16만 제어 스텝(약 400 rollout, 약 2시간)에 0.32 m/s로 걷게 됐다. 평지에서만 배웠는데 경사, 나무 블록, 계단 내려가기를 각각 10번씩 모두 지났다.
다만 넘어지거나 작업 공간을 벗어나면 사람이 로봇을 다시 놓아야 했다. 후속 Ha 2020은 평지 걷기 학습 한 번에 이 개입이 백 번 넘게 필요했다고 적는다.

**travplan에 주는 의미.** 가져올 것은 실물 학습이 아니라 온도를 목표 엔트로피로 정하는 발상이다. SAC의 $\alpha$와 MPPI의 $\lambda$는 같은 자리다(R.8).
travplan MPPI의 온도는 0.5로 고정이다(`control/mppi/mppi.py`). 코드 주석은 범위 정규화가 큰 hard 벌점과 함께 깨졌다고 적으므로, 엔트로피 목표 변형은 치명 벌점과의 상호작용부터 잰다.

![Learning to Walk via Deep RL Fig. 1](https://arxiv.org/html/1812.11103v3/figures/minitaur/jenga/seq09.jpg)
*그림 — Learning to Walk via Deep RL (Fig. 1): 평지에서만 약 2시간 학습한 실물 Minitaur가 학습 때 없던 나무 블록 더미를 지나간다. 원문 Fig. 1의 네 장면 가운데 셋째다. 출처: [arXiv:1812.11103](https://arxiv.org/abs/1812.11103)*

**Data Efficient RL for Legged Robots — 실물 Minitaur의 4.5분 데이터로 배운 동역학 모델을, 계획 지연을 보정하는 MPC로 굴려 걸었다**([arXiv:1907.03613](https://arxiv.org/abs/1907.03613), Yang·Caluwaerts·Iscen·Zhang·Tan·Sindhwani, CoRL 2019(PMLR 100), Robotics at Google).
신경망 동역학 모델은 다음 상태와의 차이를 예측한다. 한 스텝 오차 대신 20스텝을 이어 굴린 다단계 손실로 학습하는데, 한 스텝이 정확해도 긴 지평에서는 오차가 쌓이기 때문이다.
계획은 CEM으로, 후보 400개를 다섯 번 반복하고 지평은 75스텝(450 ms)이다. GPU에서 60 ms 안에 풀고 72 ms마다 다시 계획한다.
계획하는 동안에도 로봇은 움직인다. 그래서 지금 상태가 아니라 계획이 끝날 시점의 상태를 학습 모델로 예측하고, 그 상태에서 계획한다(비동기 제어).
보행의 뼈대는 PMTG처럼 다리마다 둔 궤적 생성기가 잡고, 계획기는 그 위에 잔차와 위상 속도를 더한다. 모터를 상하게 하는 거친 동작을 막기 위해서다.
36 에피소드(45,000 제어 스텝, 실험 시간 약 10분)의 데이터로 0.66 m/s를 따라 걸었다. Haarnoja 2019가 같은 로봇에서 낸 가장 빠른 속도의 두 배다.
시뮬레이션 절제에서 비동기 제어를 빼면 약 0.4 m/s까지만 따라갔다. 같은 모델로 보상만 바꿔 뒤로 걷기와 회전도 했다.

**travplan에 주는 의미.** travplan의 plant 대응 두 길이 이 논문 하나에 함께 있다. 하나는 학습한 모델을 rollout에 쓰는 길(TP-0068의 GP(Gaussian process) 잔차)이고, 다른 하나는 지연을 rollout에서 다루는 길(TP-0150의 `mppi_plant_lag`)이다.
다른 점은 둘이다. travplan의 GP 잔차는 한 스텝 오차 $d(x_k, u_k)$를 맞추고, 이 논문은 20스텝 지평의 오차로 모델을 맞췄다.
TP-0150은 plant 구동기의 지연을 넣었고, 이 논문은 계산에 걸리는 시간만큼 앞을 예측했다. TP-0032가 계획 지연을 L0에 넣으면, 이 비동기 보정이 먼저 비교할 후보다.

![Data Efficient RL for Legged Robots Fig. 1](https://arxiv.org/html/1907.03613v2/block_diagram.png)
*그림 — Data Efficient RL for Legged Robots (Fig. 1): 학습 고리다. 아래(데이터 수집)에서는 MPC가 학습 모델로 계획한 모터 목표를 실물 Minitaur에 보내 rollout을 모으고, 위(모델 학습)에서는 모은 rollout으로 동역학 모델을 다시 맞춘다. 출처: [arXiv:1907.03613](https://arxiv.org/abs/1907.03613)*

**Learning to Walk in the Real World with Minimal Human Effort — 반대 방향의 과제를 번갈아 배우고 기울기를 제약으로 묶어, 평지 실물 학습의 사람 개입을 0–2번으로 줄였다**([arXiv:2002.08550](https://arxiv.org/abs/2002.08550), Ha·Xu·Tan·Levine·Tan, CoRL 2020(PMLR 155), Robotics at Google·UC Berkeley·Georgia Tech).
사람 손 없이 실물 학습을 돌리는 데 걸림돌은 둘이었다. 로봇이 작업 공간을 벗어나는 것과 넘어지는 것이다.
이 논문은 앞으로 걷기와 뒤로 걷기를 함께 배우고, 에피소드마다 작업 공간 중심 쪽을 향하는 과제를 고른다.
넘어짐은 몸통 pitch(π/12)와 roll(π/6) 한계를 기대 제약으로 둔 SAC로 줄였고, 라그랑주 승수는 학습한다.
평지 5 × 2 m²에서 세 번 학습한 가운데 두 번은 사람 개입이 0번이었고, 한 번은 구석에 끼어 2번이었다. 앞뒤 두 정책을 1.5시간에 배웠다.
매트리스와 도어매트에서도 앞뒤 걷기를 배웠다. 이때는 작업 공간이 좁아 사람이 20–30번 다시 놓았다.

**travplan에 주는 의미.** 학습한 라그랑주 승수로 안전 제약을 지키는 부분이 TP-0066에 닿는다. TP-0066의 보상은 진행·cost·치명·부드러움 항의 가중치(치명 5.0)를 손으로 정했다.
이 논문의 시뮬레이션 비교에서 고정 가중 0은 학습 중 100번 넘게 넘어졌고, 가중 100은 수익을 크게 잃었다. 학습 승수는 약 40번 넘어져, 가장 잘 맞춘 고정 가중(1.0)보다는 더 넘어졌다.
대신 가중을 찾는 탐색이 필요 없다. 벤치마크의 채택 규칙(치명이 늘면 채택하지 않는다)은 그대로 두고, 학습 쪽 벌점만 바꾸는 이야기다.

![Learning to Walk in the Real World Fig. 4](https://arxiv.org/html/2002.08550v3/images/motion2/doormat_forward_55.jpg)
*그림 — Learning to Walk in the Real World (Fig. 4): 고무 도어매트를 깐 작업 공간에서 실물 Minitaur가 앞으로 걷는다. 원문 Fig. 4 셋째 줄(도어매트 전진)의 한 장면이다. 출처: [arXiv:2002.08550](https://arxiv.org/abs/2002.08550)*

**Learning Agile Robotic Locomotion Skills by Imitating Animals — 개의 모션 캡처를 따라 하는 정책을 시뮬레이션에서 배우고, 실물에서는 잠재 동역학 코드만 약 50번의 시도로 골랐다**([arXiv:2004.00784](https://arxiv.org/abs/2004.00784), Peng·Coumans·Zhang·Lee·Tan·Levine, RSS 2020, Google Research·UC Berkeley, [프로젝트](https://xbpeng.github.io/projects/Robotic_Imitation/), [코드 motion_imitation](https://github.com/erwincoumans/motion_imitation), Apache-2.0).
세 단계다. 먼저 개 몸의 발과 엉덩이 점을 로봇의 대응 점에 맞추는 역기구학(IK, inverse kinematics)으로, 모션 캡처를 Unitree Laikago의 자세열로 옮긴다.
다음으로 그 자세열을 따라 하는 정책을 PyBullet에서 PPO로 배운다. 보상은 관절 각과 속도, 발끝 위치, 몸통 자세와 속도가 기준 동작에 가까울수록 커지는 지수형 항의 합이다.
기술마다 보상을 새로 짜지 않고 기준 동작만 바꾼다.
마지막으로 학습 때 동역학 파라미터를 무작위로 뽑아 잠재 코드 $\mathbf z$로 압축하고, 정책이 $\mathbf z$를 함께 받게 한다.
실물에서는 정책 가중치를 고정한 채 $\mathbf z$만 바꾼다. 수익이 높은 $\mathbf z$ 쪽으로 탐색 분포를 옮기는 방법은 AWR(advantage-weighted regression)이다.
기술마다 약 2억 시뮬레이션 표본으로 학습했고, 실물 적응에는 5–10 s짜리 시도 약 50번을 썼다.
개 trot을 흉내 낸 정책은 1.08 m/s, 뒤로 가는 trot은 1.20 m/s로 달렸다. 제조사의 가장 빠른 걸음새는 약 0.84 m/s다.
같은 팀이 공저한 Escontrela 2022(IROS 2022)는 추적형 모방을 AMP의 적대적 스타일 보상으로 바꿨다. 독일 셰퍼드 모션 캡처 4.5초로 배운 스타일 보상이 손으로 짠 복잡한 보상을 대신해 실물 A1을 걷게 했다. AMP의 설명은 Multi-AMP(B.14.4)에 있다.

**travplan에 주는 의미.** 가장 가져올 것은 실물 적응의 크기다. 정책 전체가 아니라 저차원 $\mathbf z$ 하나를 수익만으로 고르므로, 동역학을 따로 재지 않아도 50번 정도의 시도로 끝난다.
travplan의 plant 대응은 지금 두 길이다. rollout에 plant의 지연을 넣거나(TP-0150), 명목 모델 위의 잔차를 GP로 배운다(TP-0068).
이 논문의 방식은 셋째 길이다. 모듈 지연과 미끄럼을 $\mathbf z$로 묶어 Controller rollout 모델을 $\mathbf z$에 조건화하고, 실물 첫 주행에서 $\mathbf z$만 고른다.
$\mathbf z$를 고르는 가중 $\exp((\mathcal R - \bar v)/\alpha)$는 TP-0066의 AWR 가중, MPPI의 $\exp(-S/\lambda)$와 같은 꼴이다(R.10, 배경 0.2).
정보 병목의 교훈도 함께 온다. $\mathbf z$가 파라미터를 너무 많이 담으면 정책이 시뮬레이터의 세부에 맞춰져 실물에서 깨졌다.

![Imitating Animals Fig. 1](https://arxiv.org/html/2004.00784v3/figures/teaser.png)
*그림 — Imitating Animals (Fig. 1): 개의 trot(왼쪽 네 칸)과 제자리 회전(오른쪽 네 칸)을 세 줄로 보인다. 위는 개의 모션 캡처, 가운데는 그것을 따라 하는 시뮬레이션 Laikago, 아래는 같은 정책을 올린 실물 Laikago다. 출처: [arXiv:2004.00784](https://arxiv.org/abs/2004.00784)*

![Imitating Animals Fig. 2](https://arxiv.org/html/2004.00784v3/figures/overview.png)
*그림 — Imitating Animals (Fig. 2): 세 단계 구조다. 모션 캡처를 로봇의 기준 동작으로 옮기는 재지정, 시뮬레이션의 모방 학습, 실물로 옮길 때의 도메인 적응이다. 점선 위가 시뮬레이션, 아래가 실물이다. 출처: [arXiv:2004.00784](https://arxiv.org/abs/2004.00784)*

<details markdown="1">
<summary>자세히: Imitating Animals의 재지정, 모방 보상, 잠재 적응</summary>

**풀려는 문제.** RL은 기술마다 보상을 손으로 짜야 하고, 그래도 실물에서 위험하거나 부자연스러운 동작이 나오기 쉽다.
동물 동작 데이터를 기준으로 쓰면 한 틀로 여러 기술을 만든다. 남는 문제는 시뮬레이션에서 배운 민첩한 기술을 실물로 옮기는 것이다.

**① 재지정.** 개와 로봇의 몸에 발과 엉덩이 대응 점을 정하고, 매 프레임 그 점을 따라가는 자세열을 IK로 푼다. 기본 자세 $\bar{\mathbf q}$에서 너무 벗어나지 않게 관절별 가중 $\mathbf W$로 묶는다.

$$ \min_{\mathbf q_{0:T}} \sum_t \sum_i \lVert \hat{\mathbf x}_i(t) - \mathbf x_i(\mathbf q_t) \rVert^2 + (\bar{\mathbf q} - \mathbf q_t)^\top \mathbf W (\bar{\mathbf q} - \mathbf q_t) $$

모션 캡처는 공개 개 데이터셋과 애니메이터가 만든 동작을 섞었다.

**② 모방.** 상태는 지난 세 스텝의 자세와 행동이다. 몸통 위치는 실물에서 추정하기 어려워 넣지 않았다.
목표는 1·2·10·30스텝 뒤의 기준 자세로 약 1초를 덮는다. 정책은 30 Hz로 PD 목표를 내고, 그 목표는 저역 통과 필터를 거친다. 보상은 DeepMimic(Peng 2018)과 같은 꼴이다.

$$ r_t = 0.5\, r^{p}_t + 0.05\, r^{v}_t + 0.2\, r^{e}_t + 0.15\, r^{rp}_t + 0.1\, r^{rv}_t, \qquad r^{p}_t = \exp\Big[-5 \sum_j \lVert \hat q^{\,j}_t - q^{\,j}_t \rVert^2\Big] $$

나머지 네 항은 관절 속도, 몸통 기준 발끝 위치, 몸통 위치·자세, 몸통 속도의 같은 지수형 항이다.

**③ 잠재 적응.** 에피소드마다 동역학 파라미터 $\boldsymbol\mu$를 뽑고, 인코더 $E(\mathbf z \mid \boldsymbol\mu)$가 가우시안 잠재로 압축한다. 정책 $\pi(\mathbf a \mid \mathbf s, \mathbf g, \mathbf z)$와 인코더를 함께 학습한다.
$\mathbf z$가 $\boldsymbol\mu$를 너무 많이 담으면 정책이 시뮬레이터의 정확한 동역학에 맞춰진다. 그래서 $\mathbf z$와 $\boldsymbol\mu$의 상호정보에 상한을 두는 정보 병목을 KL(Kullback–Leibler) 벌점으로 근사했다.

$$ \max_{\pi, E}\ \mathbb E_{\boldsymbol\mu,\, \mathbf z,\, \tau}\Big[\sum_t \gamma^t r_t\Big] - \beta\, \mathbb E_{\boldsymbol\mu}\Big[ D_{\mathrm{KL}}\big(E(\cdot \mid \boldsymbol\mu) \,\Vert\, \mathcal N(0, I)\big) \Big], \qquad \beta = 10^{-4} $$

$\beta \to \infty$면 동역학을 모르는 강건한 정책이 되고, $\beta \to 0$이면 동역학에 과적합한 정책이 된다.
실물에서는 탐색 분포 $\omega(\mathbf z)$를 $\mathcal N(0, I)$에서 시작한다. 한 번 뽑아 한 에피소드를 돌리고, 지금까지의 모든 표본을 수익의 지수로 가중해 분포를 다시 맞춘다.

$$ \omega_{k+1} = \arg\max_\omega \sum_{i \in \mathcal D} \log \omega(\mathbf z_i)\, \exp\Big(\frac{\mathcal R_i - \bar v}{\alpha}\Big), \qquad \alpha = 0.01 $$

$\bar v$는 버퍼 전체의 평균 수익이다. 가우시안이라 닫힌 해가 있지만, 그 해는 너무 일찍 나쁜 해로 수렴했다. 그래서 반복마다 경사 하강 10스텝씩 조금씩 옮겼고, 마지막 분포의 평균을 배포에 쓴다.

**결과(실물 정규화 수익, 방법마다 seed 3개 × 5 에피소드, 원문 부록의 실물 표).**

| 기술 | 무작위화 없음 | 강건(무작위화) | 적응 전 | 적응 후 |
|---|---|---|---|---|
| Dog Pace | 0.128 | 0.350 | 0.395 | **0.827** |
| Dog Trot | 0.171 | 0.471 | 0.237 | **0.593** |
| Dog Backwards Pace | 0.067 | **0.421** | 0.401 | 0.390 |
| Dog Backwards Trot | 0.072 | 0.120 | 0.167 | **0.656** |
| Dog Spin | 0.098 | 0.209 | 0.121 | **0.751** |
| In-Place Steps | 0.822 | **0.845** | 0.771 | 0.778 |
| Side-Steps | 0.541 | **0.782** | 0.310 | 0.710 |
| Turn | 0.108 | 0.410 | 0.594 | **0.606** |
| Hop-Turn | 0.174 | 0.478 | 0.493 | **0.518** |
| Running Man | 0.149 | 0.430 | 0.488 | **0.503** |

- 열 가지 가운데 일곱에서 적응 후가 가장 높았고, 셋에서는 강건 정책이 가장 높았다. 무작위화 없이 배운 정책은 대부분 실물로 옮겨지지 않았다.
- 시뮬레이션의 기준 동역학에서는 세 방법의 수익이 비슷했다(0.544–0.945). 차이는 실물에서만 났다.
- 시험 범위를 넓힌 시뮬레이션 환경 100개에서, Dog Pace의 적응 정책은 환경의 50%에서 수익 0.6을 넘었고 강건 정책은 38%였다.
- 원문 부록의 본문은 실물 표와 시뮬레이션 표의 번호를 캡션과 반대로 부른다. 위 표는 캡션이 실물이라고 적은 표다.

![Imitating Animals Fig. 5](https://arxiv.org/html/2004.00784v3/curves/bars_return_all.png)
*그림 — Imitating Animals (Fig. 5): 기술 열 가지의 실물 정규화 수익이다. 파랑은 무작위화 없음, 주황은 강건 정책, 진한 초록은 적응 전, 연한 초록은 적응 후다. 대부분의 기술에서 적응 후가 가장 높고, 뒤로 pace·제자리 걸음·옆걸음의 셋에서는 강건 정책이 가장 높다. 출처: [arXiv:2004.00784](https://arxiv.org/abs/2004.00784)*

![Imitating Animals Fig. 10](https://arxiv.org/html/2004.00784v3/curves/curves_ib_pace.png)
*그림 — Imitating Animals (Fig. 10, Dog Pace): 정보 벌점 계수 β별로 시뮬레이션 환경을 수익 순으로 늘어놓은 곡선이다. 점선은 적응 전, 실선은 적응 후다. 병목이 없으면(파랑) 적응 전 수익이 가장 낮고, β가 클수록 적응 전 수익이 오른다. 출처: [arXiv:2004.00784](https://arxiv.org/abs/2004.00784)*

**한계.** 저자가 밝힌 것: 하드웨어와 알고리즘의 한계로 큰 점프와 빠른 달리기는 배우지 못했다. 학습한 기술은 가장 잘 짠 수동 제어기만큼 안정적이지 않다. 다음으로 영상에서 동작을 배우는 것을 꼽았다.
우리가 보기에: 실물 평가는 방법·기술마다 15번이고, 표준편차가 큰 칸이 많다(Dog Pace 강건 정책 ±0.172). 적응은 기술마다 따로 하고, 지형이 바뀌면 다시 해야 한다. 평지 실험실 바닥에서만 쟀다.

**후속.** Smith 2022(이 소절)는 이 논문의 모방 틀과 보상을 그대로 쓰고, 잠재 탐색 대신 정책 미세 조정을 택했다.

**travplan에 주는 것.** 잠재 탐색의 비용은 정책 학습이 아니라 에피소드 수다. 셋째 길을 시도하려면 plant의 1차 지연과 미끄럼비를 무작위로 뽑아 학습하는 L0 설정이 먼저다.
미끄럼비는 TP-0033의 plant가 이미 경사·거칠기와 잡음으로 뽑고, 지연 쪽 무작위화는 TP-0032(Backlog)의 몫이다.
그 위에서 Controller rollout을 $\mathbf z$에 조건화하고, 벤치마크 지형 몇 개로 $\mathbf z$를 고르는 실험을 시뮬레이션 안에서 먼저 한다. 정보 병목은 $\mathbf z$를 1–2차원으로 작게 두는 것으로 대신할 수 있다.

</details>

**Legged Robots that Keep on Learning — 시뮬레이션에서 미리 배운 A1 정책을 잔디와 메모리폼 위에서 2–2.5시간 안에 실물로 미세 조정했다**([arXiv:2110.05457](https://arxiv.org/abs/2110.05457), Smith·Kew·Peng·Ha·Tan·Levine, ICRA 2022, UC Berkeley·Google Research, [프로젝트](https://sites.google.com/berkeley.edu/fine-tuning-locomotion), [코드](https://github.com/lauramsmith/fine-tuning-locomotion), Apache-2.0).
Peng 2020의 모방 틀과 보상으로 pace와 옆걸음을 시뮬레이션에서 배운 뒤, 같은 off-policy 알고리즘으로 실물에서 계속 배운다. 실물로 넘어갈 때 재생 버퍼는 비운다.
알고리즘은 REDQ(randomized ensembled double Q-learning)다. Q 함수 10개 가운데 무작위 2개의 최솟값으로 목표를 잡는다.
사람 손을 빼는 장치가 둘이다. 넘어진 로봇은 시뮬레이션에서 배운 복구 정책이 일으키고, 보상은 IMU와 발 접촉으로 보정한 칼만 필터의 속도 추정으로 계산한다.
시뮬레이션 비교에서 학습 때 적응 장치를 익힌 두 방법은 학습과 비슷한 평지에서 잘했다. RMA(rapid motor adaptation)와 Peng 2020의 잠재 탐색이다. 거친 높이장과 저마찰면에서는 크게 떨어졌고, 미세 조정만 계속 나아졌다.

**travplan에 주는 의미.** 학습 때 넣은 적응 장치는 학습 분포 안에서만 적응한다. travplan의 `mppi_plant_lag`(TP-0150)도 시뮬레이터가 아는 지연만 고친다.
젖은 타일이나 자갈처럼 모델에 없는 변화는 데이터로 다시 맞추는 길만 남고, travplan에서 그 자리는 GP 잔차(TP-0068)다.
이 논문은 실물로 넘어갈 때 시뮬레이션 버퍼를 버렸다. GP 잔차도 실물 데이터가 생기면 시뮬레이션 plant 데이터와 섞기 전에 따로 맞춰 비교한다. RMA는 B.16.5와 배경 0.11에 있다.

![Legged Robots that Keep on Learning Fig. 2](https://arxiv.org/html/2110.05457v1/overview.png)
*그림 — Legged Robots that Keep on Learning (Fig. 2): 왼쪽은 시뮬레이션에서 앞으로·뒤로 가는 정책과 복구(reset) 정책을 off-policy RL로 미리 배우는 단계다. 오른쪽은 잔디밭의 실물 A1이 두 방향을 번갈아 걸으며 계속 배우고, 넘어지면 복구 정책으로 일어나는 단계다. 출처: [arXiv:2110.05457](https://arxiv.org/abs/2110.05457)*

**학습한 위 층과 볼록 MPC 아래 층(2021–2022).** 같은 팀은 2021년부터 학습 정책을 위에, 모델 기반 볼록 MPC를 아래에 두는 계층을 여러 번 썼다.
아래 층은 모두 MIT Cheetah 3에서 나온 볼록 MPC(IROS 2018)이고, 위 층이 넘기는 것만 논문마다 다르다. travplan의 Planner D와 MPPI·NMPC Controller도 위가 학습이고 아래가 모델 기반이다. RL과 MPC를 섞는 다른 갈래는 Controller 문서 F.5에 있다.
첫 예는 걸음새 전환([CoRL 2021, PMLR 164:773–783](https://proceedings.mlr.press/v164/yang22d.html), Yang·Zhang·Coumans·Tan·Boots)이다. 진화 전략으로 배운 상위 정책이 걸음 주파수·스윙 비율·다리 사이 위상 차를 고르고, 볼록 MPC가 모터 명령을 푼다.
에너지 최소화 보상만으로 속도에 따라 walk, trot, fly-trot이 저절로 바뀌었다(A1). 학습 위 층과 모델 기반 아래 층으로 나눈 점만 travplan과 닮았다. 위 층이 고르는 것은 경로가 아니라 발 접지 시점이다.

| 연구 | 위 층이 넘기는 것 | 갱신 | 아래 층 |
|---|---|---|---|
| 걸음새 전환(2021) | 걸음 주파수, 스윙 비율, 다리 사이 위상 차 | 상위 20 Hz, 하위 500 Hz | 스윙 제어와 볼록 MPC |
| Visual-Locomotion(2021) | 몸통 목표 자세와 속도, 스윙 발의 착지점 xy | 상위 20 Hz, 하위 250 Hz | 스윙 위치 제어와 볼록 MPC |
| Safe RL(2022) | 걸음 주파수, 스윙 비율, 위상 차, 발의 옆 위치 | 상위 125 Hz, 하위 250 Hz | 스윙 제어와 볼록 MPC |
| Semantics-Aware(2022) | 전진 속도(걸음새는 속도로 정해진다) | 상위 3 Hz, 하위 400 Hz | 스윙 제어와 볼록 MPC |
| travplan 벤치마크 | 경로 또는 4 s 시간 인덱스 궤적(`PlanResult`) | Planner·Controller 모두 0.1 s마다 | MPPI·NMPC가 body twist를 낸다 |

**Visual-Locomotion — 깊이 영상을 보는 상위 정책이 발 디딤과 몸통 목표를 내고, 볼록 MPC를 쓴 하위 제어기가 그 목표를 따른다**([CoRL 2021, PMLR 164:1291–1302](https://proceedings.mlr.press/v164/yu22a.html), Yu·Jain·Escontrela·Iscen·Xu·Coumans·Ha·Tan·Zhang, Robotics at Google, [OpenReview](https://openreview.net/forum?id=NDYbXf-DvwZ)).
Laikago 앞쪽(D435)과 배 아래(L515)에 단 깊이 카메라 두 대의 영상을 32 × 24로 줄여 상위 정책에 넣는다.
정책은 20 Hz로 몸통의 목표 자세와 속도, 스윙 발의 착지점 xy를 낸다. 착지점의 높이는 깊이 영상에서 읽어, 장애물 속이나 공중에 디디는 행동을 처음부터 없앤다.
아래 층은 250 Hz로 돈다. 스윙 다리는 위치 제어로 따르고, 지지 다리는 무게중심 동역학의 볼록 MPC가 지면 반력을 푼다.
상위 정책은 PyBullet에서 ARS로 배웠다. 시뮬레이션 깊이 영상에는 잡음과 구멍을 넣고, 실물 영상과 함께 인페인팅해 두 영상의 분포를 맞췄다.
실물에서는 틈 셋(0.12–0.18 m)으로 나뉜 디딤판 넷을 건넜다. 다리별로 건넌 틈을 세는 점수(최대 12)가 8번 평균 10.1이었고, 끝까지 간 것은 2번이다. 눈을 가린 정책은 0.9였다.
같은 계층과 같은 실물 코스를 쓴 후속 PI-ARS(Lee 외, IROS 2022)는 표현 학습을 더해 10번 모두 끝까지 갔다. PI-ARS는 앞 연구의 성공률을 40%로 적는다.

**travplan에 주는 의미.** Google 계보에서 travplan의 Planner D와 Controller 배치에 가장 가까운 예다. 위 층이 학습이고 아래 층이 모델 기반 최적화다.
다른 점은 경계다. 이 논문의 상위 정책은 경로 대신 다음 착지점과 몸통 목표를 0.05 s마다 낸다. travplan의 Planner D는 4 s 궤적을 0.1 s마다 낸다.
저자들이 꼽은 실물 실패의 주된 원인은 디딤판 가장자리에 너무 가깝게 디딘 발이다. 같은 행동열에서 시뮬레이션과 실물의 착지점이 2–4 cm 달랐다. travplan에서 같은 자리는 치명 셀 둘레의 여유다(TP-0076의 확률 제약).

![PI-ARS Fig. 4](https://arxiv.org/html/2207.13224v1/paper/figs/real_exp.jpg)
*그림 — PI-ARS (Fig. 4): Visual-Locomotion과 같은 실물 코스에서 후속 PI-ARS 정책으로 걷는 Laikago다. 틈으로 나뉜 색 디딤판을 차례로 건넌다. Visual-Locomotion 논문의 그림은 PDF로만 공개돼 있어 이 그림을 싣는다. 출처: [arXiv:2207.13224](https://arxiv.org/abs/2207.13224)*

**Safe Reinforcement Learning for Legged Locomotion — 학습 정책이 위험 경계에 닿으면 안전 복구 정책이 넘겨받고, 앞으로의 위반이 없을 때만 돌려준다**([arXiv:2203.02638](https://arxiv.org/abs/2203.02638), T.-Y. Yang·Zhang·Luu·Ha·Tan·Yu, IROS 2022, Google Research·Princeton, [프로젝트](https://sites.google.com/view/saferlleggedlocomotion/)).
두 정책 모두 볼록 MPC 위의 상위 정책이다. 학습 정책은 걸음 주파수, 스윙 비율, 다리 사이 위상 차, 발의 옆 위치를 낸다.
몸통 높이, 기울기, 옆 속도와 roll 각속도가 정한 범위를 벗어나면(트리거 집합) 안전 복구 정책이 제어를 넘겨받는다.
넘겨받은 뒤에는 무게중심 동역학 모델로 학습 정책의 행동을 $w$ 스텝 앞까지 굴려 본다. 굴린 상태가 모두 트리거 집합 밖일 때만 제어를 돌려준다. 바로 돌려주면 두 정책이 자주 바뀌어 탐색이 막혔다.
시뮬레이션 캣워크에서 굴려 보는 지평 $w$를 0에서 20스텝으로 늘리자 넘어짐은 551번에서 204번으로 줄고, 복구 정책을 쓴 스텝은 늘었다.
학습 데이터에는 학습 정책의 행동을 넣고, 복구 정책이 쓰인 스텝에는 벌점을 준다. 학습 정책이 복구가 필요 없는 쪽으로 배우게 하려는 장치다.
실물 실험은 계산 예산 때문에 앞날 굴리기를 끄고($w = 0$), 복구 정책을 1 s 쓴 뒤 돌려줬다. 실물 A1의 효율 걸음(45분)과 캣워크(29분) 학습에서는 한 번도 넘어지지 않았다. 두 발 균형(28분)에서는 5번 미만으로 넘어졌다.
캣워크의 첫 갱신에서 복구 정책을 쓴 스텝은 6.8%였고, 안전 critic으로 전환하는 Recovery RL은 75.6%였다. 실물의 복구 정책은 학습한 MLP보다 시뮬레이션에서 맞춘 MPC 제어기가 더 잘 됐다.
같은 갈래의 후속 Gameplay Filters([arXiv:2405.00846](https://arxiv.org/abs/2405.00846), Nguyen·Hsu·Yu·Tan·Fisac, CoRL 2024)는 Princeton과 Google DeepMind의 공동 연구다. 시뮬레이션에서 배운 안전 전략을 가상 적대자와 미리 겨뤄 보고, 실패로 이어질 행동을 막는 예측 안전 필터를 사족 전체 동역학(36차원)에 세웠다. 실물 Spirit S40과 Go2에서 잡아당기기를 대부분 견뎠고, S40은 모델에 없는 지형도 안전하게 지났다. 안전 필터의 계보는 Controller 문서 C.4에 있다.

**travplan에 주는 의미.** `planner_df`의 Guidance 폴백(TP-0078)과 닮은 '학습 쪽과 안전한 쪽의 전환'이다. 다만 넘기는 방식과 돌려주는 기준이 다르다.
이 논문은 상태가 위험 경계에 닿으면 제어를 통째로 넘기고, 모델로 앞을 굴려 안전할 때 돌려준다. `planner_df`는 학습 표본의 치명 비율이 0.9 이상인 계획이 3번 이어지면 Guidance 경로를 20번 동안 후보로 넣고, 학습 표본과 같은 점수로 겨루게 한다.
통째로 넘기는 쪽은 경쟁 없이 경로를 내는 `fallback_commit=1` 변형(B.15.2)에 가깝다.
가져올 것은 둘이다. 하나는 돌려주는 조건을 고정 횟수(20번) 대신 학습 쪽 계획을 앞으로 굴려 본 결과로 정하는 것이다. 다른 하나는 폴백이 이긴 계획을 RL 후학습(TP-0066)의 벌점으로 쓰는 것이다.

![Safe RL for Legged Locomotion Fig. 2](https://arxiv.org/html/2203.02638v1/figure/set_v2.png)
*그림 — Safe Reinforcement Learning for Legged Locomotion (Fig. 2): 초록 원은 안전 집합, 노란 띠는 트리거 집합, 바깥의 빨강은 실패 집합이다. 초록 화살표는 학습 정책의 행동, 빨간 화살표는 복구 정책의 행동이다. 왼쪽처럼 트리거 집합만 기준으로 넘기고 돌려주면 두 정책이 자주 바뀐다. 오른쪽처럼 학습 정책의 앞날을 굴려 보고 돌려주면 학습 정책이 트리거 집합에서 멀리 머문다. 출처: [arXiv:2203.02638](https://arxiv.org/abs/2203.02638)*

**Learning Semantics-Aware Locomotion Skills — 카메라 영상에서 전진 속도를 고르고 속도에 맞는 걸음새를 붙여, 야외 지형 6 km 넘게 넘어지지 않고 걸었다**([arXiv:2206.13631](https://arxiv.org/abs/2206.13631), Y. Yang·Meng·Yu·Zhang·Tan·Boots, CoRL 2022(PMLR 205), Robotics at Google·University of Washington).
출발점은 지형의 마찰과 무른 정도가 모양보다 종류(풀, 진흙, 아스팔트)에서 더 잘 드러난다는 관찰이다.
속도 정책은 비포장 주행 데이터셋 RUGD로 미리 배운 분할망의 마지막 은닉층 특징(픽셀당 48차원)을 쓴다.
특징에서 픽셀마다 속도를 내는 속도 지도를 만들고, 로봇 앞 약 1 m × 0.3 m 영역을 평균해 목표 속도로 쓴다.
속도 정책은 사람이 조이스틱으로 준 속도 40분(7,239 프레임)을 행동 복제로 배웠다. 걸음새(걸음 주파수, 발 높이, 몸통 높이)는 속도에서 손으로 정한 선형 보간으로 고른다.
위 층은 3 Hz로, 아래의 볼록 MPC는 400 Hz로 돈다.
여러 지형이 섞인 450 m 시험 길을 9.6분에 넘어짐 없이 걸었다. 고정 저속(0.5 m/s)은 15분이 걸렸다. 더 빠른 고정 속도와, 속도나 걸음새 하나만 바꾸는 변형은 완주하지 못했다.
학습한 속도는 지형마다 넘어지지 않는 최대 속도에 가까웠다. 포장길은 1.25 m/s까지, 돌길은 0.5 m/s까지가 안전했다.

**travplan에 주는 의미.** 보도 배달로봇의 속도 상한 문제에 가장 직접 닿는 Google 연구다. travplan MPPI의 `TraversabilityCost`는 rollout이 지나는 칸의 cost를 시간으로 적분하고 치명 셀에 hard 벌점을 줄 뿐이다. 기본 비용 항 어디에도 지형에 따른 속도 상한은 없다.
이 논문처럼 지형에서 안전한 최대 속도를 정하는 항을 두면, 같은 경로라도 거친 칸에서 속도를 줄인다. MPPI에서는 cost나 rough 채널로 속도 상한을 정하는 `CostTerm` 하나로 시험할 수 있다.
저자들이 밝힌 한계도 travplan과 같은 자리다. 이 인식은 앞에 못 지나갈 장애물이 없다고 가정해 방향을 바꾸지 않고, 경로 계획은 다음 과제로 남겼다.

![Learning Semantics-Aware Locomotion Skills Fig. 5](https://arxiv.org/html/2206.13631v2/speed_spectrum.png)
*그림 — Learning Semantics-Aware Locomotion Skills (Fig. 5): 학습한 속도 정책이 카메라 영상마다 고른 목표 속도다. 왼쪽 끝의 굵은 돌길은 약 0.5 m/s, 오른쪽 끝의 평평한 포장길은 약 1.4 m/s에 놓인다(그래프에서 읽은 값). 출처: [arXiv:2206.13631](https://arxiv.org/abs/2206.13631)*

**DeepMind의 OP3(2021–2024).** DeepMind의 Heess 팀은 같은 소형 휴머노이드 Robotis OP3로 세 단계를 밟았다.
Bloesch 2021([CoRL 2021, PMLR 164:1502–1511](https://proceedings.mlr.press/v164/bloesch22a.html))은 OP3 두 대를 두 장소에 두고 데이터를 나눠 쓰며, 고유감각 보상만으로 하드웨어에서 직접 걷기를 배웠다. 저자들은 이족 신경망 제어기를 하드웨어에서 직접 학습한 첫 사례라고 적는다.
Imitate and Repurpose([arXiv:2203.17138](https://arxiv.org/abs/2203.17138), 2022)는 사람과 개의 모션 캡처로 배운 동작 모듈을 다시 써서 ANYmal과 OP3의 걷기와 공 몰기를 배우고, zero-shot으로 실물에 올렸다.
NeRF2Real([arXiv:2210.04932](https://arxiv.org/abs/2210.04932), ICRA 2023)은 휴대폰 영상으로 만든 NeRF(neural radiance field) 장면을 MuJoCo 물리와 합쳐 OP3의 시각 정책을 시뮬레이션에서 배웠다. 실제 장소를 시뮬레이션에 넣는 일반론은 시뮬레이션 문서 S.4.2에 있다.
축구 두 편은 그 위에 있다.

**Learning Agile Soccer Skills for a Bipedal Robot — 20관절 소형 휴머노이드가 시뮬레이션에서만 배운 1대1 축구를 실물에서 했다**([arXiv:2304.13653](https://arxiv.org/abs/2304.13653), Haarnoja·Moran·Lever·Huang·Tirumala 외 23명, Science Robotics 9(89) eadi8022, 2024-04-10, Google DeepMind, [DOI](https://doi.org/10.1126/scirobotics.adi8022), [프로젝트](https://sites.google.com/view/op3-soccer), [데이터](https://zenodo.org/records/10793725) Apache-2.0).
로봇은 키 51 cm, 무게 3.5 kg의 Robotis OP3이고 서보 20개를 위치 제어로 움직인다. 정책은 40 Hz로 관절 위치 목표를 낸다.
학습은 두 단계다. 먼저 일어서기 기술과, 쓰러진 상대를 두고 골을 넣는 축구 기술을 따로 배운다. 일어서기는 기존 스크립트 동작에서 뽑은 핵심 자세를 따라가게 했다.
다음으로 두 기술을 한 정책에 증류하면서 자기 대국(self-play)으로 1대1을 배운다. 서 있는 상태에서는 축구 기술, 넘어진 상태에서는 일어서기 기술에 KL 정규화를 건다.
예측 가치가 정한 문턱을 넘으면 그 정규화를 스스로 0으로 줄여 순수 RL로 넘어간다. 상대는 저장해 둔 자기 스냅숏의 앞쪽 4분의 1에서 뽑았다.
관측은 고유감각과, 모션 캡처로 얻은 공·상대·골대의 위치다. 알고리즘은 분포형 critic을 쓴 MPO(maximum a posteriori policy optimization)다.
sim-to-real 장치는 작다. 간단한 구동기 식별, 몇 가지 무작위화(관측 지연 10–50 ms 포함), 무작위 충격이다. 이것들 없이 배운 정책은 실물에서 한두 걸음마다 넘어졌다.
실물에서 학습 정책은 스크립트 제어기보다 걷기가 181% 빨랐다(0.57 대 0.20 m/s). 회전은 302% 빨랐고(2.85 대 0.71 rad/s), 일어서는 시간은 63% 짧았다(0.93 대 2.52 s).

**travplan에 주는 의미.** 가장 가져올 것은 증류 가중을 고정하지 않는 법이다. TP-0066은 모방 손실 가중을 0.5로 고정했다.
이 논문은 가중을 예측 가치가 문턱을 넘을 때까지만 두고, 넘으면 스스로 내린다. 교사(시연, Guidance)보다 나아질 여지를 학습이 스스로 연다.
sim-to-real 쪽 교훈은 Tan 2018과 같다. 저자들은 과한 무작위화가 보수적인 정책을 만든다며 무작위화 축을 일부러 적게 골랐다. S.6.1의 '너무 넓은 무작위화는 보수적인 정책을 만든다'와 Tan 2018의 '무작위화는 필요할 때만'이 같은 방향이다.
travplan Playground의 휴머노이드(TP-0135, Controller 문서 E.13)는 학습 정책이 아니라 걸음 시계와 발 디딤 규칙으로 걷는다. 그래서 이 논문은 travplan 쪽에서는 간접적인 참고다.

![Learning Agile Soccer Skills Fig. 3](https://arxiv.org/html/2304.13653v2/assets/behaviors_final_policy.png)
*그림 — Learning Agile Soccer Skills (Fig. 3): 실물 OP3가 학습 정책으로 보인 행동 일곱 줄이다. 위에서부터 움직이는 공 차기·슛 막기·빠른 회전·등으로 누운 상태에서 일어서기·엎드린 상태에서 일어서기·공과 자기 골대 사이로 들어가는 수비·사람이 민 뒤 회복이다. 출처: [arXiv:2304.13653](https://arxiv.org/abs/2304.13653)*

![Learning Agile Soccer Skills Fig. 2](https://arxiv.org/html/2304.13653v2/assets/method_omni.png)
*그림 — Learning Agile Soccer Skills (Fig. 2): 학습의 두 단계다. 1단계(왼쪽)는 학습하지 않은 상대를 두고 축구 기술을, 따로 일어서기 기술을 배운다. 2단계(오른쪽)는 두 기술에 KL로 정규화하면서 이전 스냅숏을 상대로 한 정책을 배운다. 출처: [arXiv:2304.13653](https://arxiv.org/abs/2304.13653)*

<details markdown="1">
<summary>자세히: OP3 축구의 학습 단계, 증류 가중, sim-to-real 설정</summary>

**풀려는 문제.** 사족보행 RL은 많이 나아갔지만, 휴머노이드와 이족은 안정성과 자유도와 파손 위험 때문에 걷기·달리기 같은 단일 기술의 학습과 이전에 머물렀다.
이 논문은 저가 소형 휴머노이드가 여러 기술을 매끄럽게 섞어야 하는 긴 과제(1대1 축구)를 학습만으로 풀 수 있는지 묻는다.

**환경.** MuJoCo와 DeepMind Control Suite 위의 5 × 4 m 경기장이고, 골대 폭은 0.8 m다. 실물 경기장은 OptiTrack 카메라 14대로 로봇 두 대와 공을 추적한다.
행동은 지수 필터 $\mathbf u_t = 0.8\,\mathbf u_{t-1} + 0.2\,\mathbf a_t$를 거쳐 위치 제어로 간다. 고유감각은 5스텝을 쌓고, 공·상대·골대는 쌓지 않는다. 로봇 컴퓨터는 GPU 없는 Intel Core i3 NUC다.

**보상(원문 표 S3).** 축구 기술과 1대1 전체의 가중이다.

| 보상 항 | 축구 기술 | 1대1 전체 |
|---|---|---|
| 득점 | 1000 | 1000 |
| 실점 | 0 | 1000 |
| 공 쪽 속도 | 0.05 | 0.05 |
| 전진 속도 | 0.1 | 0.1 |
| 상대 방해 벌점(1 m 안) | 1 | 1 |
| 종료 벌점(넘어짐, 경기장 밖, 골 금지 구역) | — | 0.5 |
| 직립 | 0.015 | 0.02 |
| 무릎 토크 벌점 | 0.01 | 0.01 |

전진 속도 항을 빼면 축구 기술을 아예 배우지 못했다. 탐색을 돕는 항이 필요했다는 뜻이다.

**증류.** 상태 $\mathbf s$가 서 있는 집합 $\mathcal U$에 있으면 축구 기술 $\pi_s$로, 아니면 일어서기 기술 $\pi_g$로 정규화한다.

$$ (1-\lambda_s)\, \mathbb E_{\mathbf a \sim \pi_\theta}\big[Q(\mathbf s, \mathbf a)\big] - \lambda_s\, \mathrm{KL}\big(\pi_\theta(\cdot \mid \mathbf s)\, \Vert\, \pi_s(\cdot \mid \mathbf s)\big), \qquad \mathbf s \in \mathcal U $$

가중 $\lambda_s$는 $c(\lambda_s) = \lambda_s\,(\mathbb E[Q] - Q_s)$를 줄이는 방향으로 학습하고, softplus와 자르기로 0과 1 사이에 둔다.
예측 가치가 문턱 $Q_s$보다 낮으면 $\lambda_s$가 1로 가서 행동 복제가 되고, 넘으면 0으로 가서 순수 RL이 된다.
자기 대국 상대는 저장한 스냅숏의 앞쪽 4분의 1에서 뽑았다. 모든 스냅숏에서 뽑으면 학습이 불안정했다.

**학습 규모(원문 표 S5, 40 Hz).** 일어서기는 2.4억 스텝(시뮬레이션 70일치, 실제 14시간)이다. 축구 기술은 20억 스텝(580일치·158시간)이다. 1대1 전체는 9억 스텝(262일치·68시간)이고, 모두 분산 학습이다.

**sim-to-real.** 알려진 부하를 단 서보 하나를 여러 주파수의 사인 신호로 움직여 구동기 파라미터를 맞췄다. 맞춘 값은 감쇠 1.084 N·m/(rad/s)와 관성 0.045 kg·m²이다. 마찰은 0.03, 최대 토크는 4.1 N·m, 비례 이득은 21.1이다.
전류 제어도 시도했지만 격차가 너무 커서 zero-shot 이전이 실패했다.
무작위화 축은 다섯이다. 바닥 마찰은 0.5–1.0, 관절 오프셋은 ±2.9°, IMU 자세와 위치는 2°와 5 mm 이하다. 몸통 임의 위치에 0.5 kg 이하의 질량을 달고, 관측에 10–50 ms의 지연을 준다. 에피소드마다 다시 뽑는다.
충격은 1–3 s마다 0.05–0.15 s 동안 몸통 임의 점에 준다. 크기는 원문이 '5 to 15 Nm'으로 적어 단위를 확인하지 못했다.
빠른 걸음과 킥은 무릎 기어를 부러뜨렸다. 그래서 5 N·m를 넘는 무릎 토크 봉우리의 시간 적분을 벌했다. 앞으로 기울어 빨라진 걸음은 실물에서 앞으로 넘어졌다. 그래서 11.5° 안의 직립에 보상을 줬다.

**결과.**
- 시뮬레이션 대 실물(원문 표 1): 학습 정책의 실물 값은 시뮬레이션보다 걷기가 13% 빠르고, 회전이 11% 느리고, 일어서기가 28% 오래 걸렸다. 저자들은 극단적인 격차는 없다고 본다.
- 일어나 슛하기(10 s 안에 일어서서 득점)는 시뮬레이션에서 50번 중 35번, 실물에서 29번 성공했다. 실물에서 일어나 공을 차는 데는 매번 성공했다.
- 회전 비교에서 학습 정책은 13번 중 3번 넘어졌고, 스크립트 제어기는 10번 연속 서 있었다. 빠른 대신 덜 안전한 쪽이다.
- 상대가 길을 막은 실물 장면 10번에서 모두 상대를 돌아갔고, 9번 득점했다.
- 절제(원문 그림 7): 기술 정규화 없이 득점 보상만 주면 굴러서 다리로 공을 미는 국소 최적에 빠졌다. 넘어짐 벌점을 더하면 일어서서 가만히 서 있기만 했다.

![Learning Agile Soccer Skills Fig. S5](https://arxiv.org/html/2304.13653v2/assets/walking_learned.png)
*그림 — Learning Agile Soccer Skills (Fig. S5): 학습 정책의 걸음을 100 ms 간격으로 그린 장면이다. 본문은 몸을 앞으로 기울이고 발판 가장자리로 밀어 뒤꿈치로 딛는다고 적고, 보충 자료는 팔로 균형을 잡는다고 적는다. 출처: [arXiv:2304.13653](https://arxiv.org/abs/2304.13653)*

![Learning Agile Soccer Skills Fig. S6](https://arxiv.org/html/2304.13653v2/assets/walking_scripted.png)
*그림 — Learning Agile Soccer Skills (Fig. S6): 같은 로봇의 스크립트 보행 제어기를 96 ms 간격으로 그린 장면이다. 몸을 곧게 세우고 발판을 바닥과 거의 평행하게 둔 채, 정적으로 안정한 자세 근처에 머문다. 출처: [arXiv:2304.13653](https://arxiv.org/abs/2304.13653)*

**한계.** 저자가 밝힌 것: 보상 설계와 일어서기 핵심 자세에 도메인 지식이 들어가고, 증류할 기술은 상태마다 사람이 정한다. 실물 데이터는 쓰지 않았다.
서보를 모델링하지 않아 배터리 충전 상태에 민감했고, 충전 한 번에 5–10분만 운용했다. 제어 주기 25 ms를 자주 지키지 못했고, 엉덩이 관절이 헐거워지고 엔코더 보정이 틀어져 정비가 잦았다.
우리가 보기에: 외부 모션 캡처가 공과 상대 위치를 준다. 시각만으로 한 후속(Tirumala 2024, 이 소절)에서는 실물 득점률이 더 떨어졌다. 학습 코드는 공개되지 않았고, 정량 결과를 재현하는 데이터와 노트북만 Zenodo에 있다.

**travplan에 주는 것.** 적응형 증류 가중을 TP-0066에 옮기면 이렇다. 지금은 AWR 가중 flow matching에 모방 손실을 0.5의 가중으로 더한다.
이 가중을 쌍대 변수로 바꾸고, 문턱을 같은 상태의 Guidance 경로 점수로 둔다. 그러면 '교사만큼 잘할 때까지는 교사를 따른다'는 규칙이 된다.
무릎 토크 봉우리 벌점은 travplan의 승차감(화물 손상) 지표와 같은 자리다. TP-0038이 jerk 기반 화물 손상 비용을 제안했고, 이 논문은 문턱을 넘는 봉우리만 적분해 벌했다.

</details>

**Learning Robot Soccer from Egocentric Vision — 머리 카메라 RGB(40 × 30)와 고유감각만으로 1대1 축구를 끝단까지 배워 실물 OP3에 올렸다**([arXiv:2405.02425](https://arxiv.org/abs/2405.02425), Tirumala·Wulfmeier·Moran 외 13명, CoRL 2024(PMLR 270), Google DeepMind, [프로젝트](https://sites.google.com/view/vision-soccer)).
OP3 축구(Haarnoja 2024)의 두 단계 학습을 그대로 쓰되, 모션 캡처 대신 머리 카메라 영상을 정책에 준다.
시뮬레이션의 카메라 영상은 실제 경기장을 사진 250–300장으로 찍어 만든 NeRF 렌더링에, MuJoCo가 그린 공과 상대를 겹친 것이다.
정책은 긴 기억을 위해 LSTM(long short-term memory)을 쓰고, critic만 공·상대·골대의 참값을 받는다. 이전 실험들의 데이터도 버리지 않고 섞어 다시 쓴다.
공을 찾으라는 보상이 없는데도 공을 찾아 고개를 돌리고, 시야 밖으로 나간 공을 계속 추적하는 행동이 나왔다.
시뮬레이션에서 시각 정책의 걷기와 킥 속도는 상태 정책과 비슷했다. 페널티 득점률은 시뮬레이션 0.86이었지만, 실물 20번에서는 0.40(상태 정책 0.58)으로 떨어졌다.

**travplan에 주는 의미.** critic에만 참값을 주는 비대칭 구조는 R.16이 꼽은 다음 후보(비대칭 critic)와 같다. TP-0066은 belief에서 후보를 뽑고 GT 지도로 채점하므로, critic을 넣는다면 GT TravMap과 plant 상태를 critic에만 준다.
실험 사이 데이터 재사용도 TP-0066에 맞는다. 라운드마다 rollout이 208–245 s이고 미세 조정은 5–6 s라, 이전 라운드의 rollout을 버리지 않는 것만으로 표본이 몇 배가 된다.
다만 정책이 많이 바뀐 라운드의 표본은 가중을 따로 재야 한다(R.10). 3DGS(3D Gaussian splatting)로 실제 장소를 시뮬레이션에 넣는 real-to-sim은 S.4.2에 있다.

![Learning Robot Soccer from Egocentric Vision Fig. 1](https://arxiv.org/html/2405.02425v1/figures/vision_env3.png)
*그림 — Learning Robot Soccer from Egocentric Vision (Fig. 1): 왼쪽은 시뮬레이션 경기장과 그 카메라 영상(NeRF 렌더링 위에 공과 로봇을 겹침), 오른쪽은 실물 경기장과 OP3 머리 카메라 영상이다. 양쪽 모두 정책에는 40 × 30으로 줄인 영상이 들어간다. 출처: [arXiv:2405.02425](https://arxiv.org/abs/2405.02425)*

**합병 뒤의 Barkour와 언어 인터페이스(2023–2024).** 두 조직이 합쳐진 2023년, 사족 쪽은 직접 만든 로봇 Barkour와 그 위의 벤치마크를 냈다. 같은 해 언어 모델과 보행 정책을 잇는 인터페이스 두 가지가 나왔고, 2024년의 LMPC가 그 하나를 실물 Barkour에 올렸다.

**Barkour — 개 어질리티 대회를 본뜬 5 × 5 m 장애물 코스와 시간 기반 점수, 그리고 전문가 정책 셋을 증류한 Locomotion-Transformer**([arXiv:2305.14654](https://arxiv.org/abs/2305.14654), Caluwaerts·Iscen·Kew·Yu·Zhang 외 39명, Google DeepMind, 2023, 학회판은 확인하지 못했다, [프로젝트](https://sites.google.com/view/barkour), [MuJoCo 모델 v0](https://github.com/google-deepmind/mujoco_menagerie/tree/main/google_barkour_v0) Apache-2.0, 후속 기체 vB의 설계와 펌웨어 [barkour_robot](https://github.com/google-deepmind/barkour_robot) 소프트웨어 Apache-2.0·그 밖 자료 CC BY-NC 4.0).
코스는 출발·도착 탁자, 기둥 다섯 개의 위브 폴, 30° A자 경사, 0.5 m 멀리뛰기 판이다.
점수는 1에서 시작한다. 실패하거나 건너뛴 장애물마다 0.1을, 허용 시간을 넘긴 1초마다 0.01을 뺀다. 허용 시간은 명목 거리 18 m를 작은 개의 목표 속도 1.69 m/s로 나눈 10.64 s다.
로봇은 직접 만든 11.5 kg 사족이고, 정책은 50 Hz로 관절 위치 명령을 낸다.
첫 기준선은 전문가 정책 셋이다. 전방향 걷기·경사 오르기·멀리뛰기를 legged_gym(B.14.1)에서 PPO로 따로 배운다. 지형은 Miki 2022(B.14.2)처럼 로봇 둘레의 높이 샘플로 본다.
참 위치를 아는 상태 기계가 waypoint마다 정해 둔 전문가를 고르고 속도 명령을 낸다.
둘째 기준선은 세 전문가를 시뮬레이션에서 굴린 17,636 에피소드(로봇 시간 57.58시간)를 오프라인 행동 복제로 증류한 transformer 하나다. 이 정책은 장애물 종류를 모른 채 속도 명령만 받는다.
실물 평균은 전문가 조합이 0.77점(24.6 s), Locomotion-Transformer가 0.73점(25.8 s)이었다. 어질리티 훈련을 받지 않은 작은 개 두 마리는 코스에 익숙해진 뒤 1.0점(9.02 s)을 냈다.
2024-05에 공개된 barkour_robot은 후속 기체 vB의 설계다. 공개 문서 기준 약 14 kg이라, 논문의 11.5 kg 기체와 같은 판은 아니다.

**travplan에 주는 의미.** 첫째는 점수 설계다. travplan 벤치마크는 레벨 0에서 12/12로 포화돼 스택을 가르지 못한다.
Guidance 경로 길이를 목표 속도로 나눈 허용 시간을 두고 초과 시간만 깎으면, 지형마다 다른 길이를 정규화한 시간 점수가 된다. 지표 확장 TP-0038에 넣을 후보다. 치명 셀 진입은 점수로 깎지 않고 지금처럼 따로 거는 게이트로 남긴다.
둘째는 전문가 전환과 증류의 비교다. `planner_df`의 Guidance 폴백은 Barkour의 첫 기준선과 닮았지만 다르다.
Barkour는 waypoint마다 미리 정한 전문가로 바꾸고, `planner_df`는 치명 표본 비율이 문턱을 넘을 때만 Guidance 경로를 후보로 넣어 학습 표본과 같은 점수로 겨룬다.
증류한 단일 정책은 점수가 조금 낮았지만 전환이 매끄러웠다. 경사로를 지나친 상태에서 시작하는 DAgger로 Planner D 혼자 되돌아가게 가르친 시도(TP-0143, B.15.6)는 단독 성적을 올리지 못했다.

![Barkour Fig. 1a](https://arxiv.org/html/2305.14654v1/images/barkour_top_view_annotated.png)
*그림 — Barkour (Fig. 1a): 5 × 5 m 코스를 위에서 찍은 사진이다. 빨간 출발 탁자에서 시작해 위브 폴을 지그재그로 지나고, 인조 잔디를 덮은 A자 경사를 넘고, 색 띠의 멀리뛰기 판을 건너 노란 도착 탁자에 오른다. 흰 점선이 그 경로다. 출처: [arXiv:2305.14654](https://arxiv.org/abs/2305.14654)*

![Barkour Fig. 1b](https://arxiv.org/html/2305.14654v1/images/jump_collage_straight_jump.png)
*그림 — Barkour (Fig. 1b): 0.5 m 멀리뛰기를 겹쳐 찍은 사진이다. 직접 만든 사족 로봇이 웅크렸다가 색 띠 판 위를 날아 넘어 내린다. 출처: [arXiv:2305.14654](https://arxiv.org/abs/2305.14654)*

<details markdown="1">
<summary>자세히: Barkour의 점수, 로봇, 전문가 정책, Locomotion-Transformer</summary>

**풀려는 문제.** 보행 연구는 저마다 다른 임시 지표로 결과를 낸다. 민첩성은 빠르기만이 아니라 여러 기술을 제어된 방식으로 이어 쓰는 능력이라, 한 숫자로 비교하기 어렵다.
Barkour는 개 어질리티 대회의 규정에서 코스, 시간 점수, 벌점을 가져왔다.

**점수.**

$$ R_{\mathrm{agility}} = 1 - 0.01 \max(t_{\mathrm{run}} - t_{\mathrm{allotted}}, 0) - \text{벌점}, \qquad t_{\mathrm{allotted}} = \sum_{\mathrm{obstacle}} d_{\mathrm{obstacle}} / v_{\mathrm{target}} $$

벌점은 실패하거나 건너뛴 장애물마다 0.1이고, 점수가 0이 되면 에피소드를 끝낸다. 명목 거리는 위브 폴 6 m, A자 경사 6 m, 멀리뛰기 4 m, 탁자 둘이 1 m씩이다.
모두 18 m이고 $v_{\mathrm{target}} = 1.69$ m/s에서 허용 시간은 10.64 s다. 대회와 달리 재시도 같은 작은 감점은 뺐다. 시뮬레이션과 실물에서 똑같이 계산하기 쉽게 하려는 선택이다.

**로봇(v0).** 무게 11.5 kg, 윗다리 220 mm, 아랫다리 190 mm로 Unitree A1이나 MIT Mini Cheetah와 비슷한 크기다. 관절은 T-Motor AK80-6(관절당 최대 12 N·m)이다.
정책은 바깥 워크스테이션에서 50 Hz로 돌고, PD는 1 kHz다. 코스 위의 위치와 자세는 모션 캡처로 쟀다.
로봇 두 대로 약 3600번 코스를 시도했다. 약 24시간의 연속 운용과 약 60 km의 이동에 해당한다.
2024년에 공개된 후속 vB 판은 약 14 kg이고, AK80-9 모터, 온보드 NUC11, RealSense D435i와 Luxonis 카메라를 단다.

**전문가 정책.** 셋 모두 legged_gym에서 PPO로 배운다. 관측은 속도 명령·중력 방향·관절 각·yaw 속도·높이 지도·직전 행동이고, 고유감각에는 0.3 s 이력을 붙인다.
- 전방향 걷기: 위브 폴과 탁자를 맡고, Rudin 2021의 지형 커리큘럼을 쓴다.
- 경사 오르기: 경사를 5°에서 33°까지 3°씩 올리는 커리큘럼이다. 걷기 학습에 30° 경사를 섞는 것만으로는 풀리지 않았다.
- 멀리뛰기: bound로 2.25 m/s까지 달리기, 0.3–0.6 m 틈, 0.6 m 틈에서 토크 한계를 흔드는 미세 조정의 3단계다.
- 무작위화: Rudin 2021의 기본 설정은 1 m/s 아래에서 충분했다. 2 m/s를 넘는 뛰기와 경사에서는 격차가 커서 몸통 관성, 모터 모델, 관절 정지 마찰을 더 흔들었다.

**Locomotion-Transformer.** 2층 인과 transformer다. 0.3 s 문맥의 고유감각·명령·행동과 가장 최근의 높이 지도를 받아, 다음 행동을 L2 회귀로 배운다.
데이터는 PyBullet에서 전문가를 학습 때와 같은 무작위화로 굴려 모았다. 가장 어려운 뛰기에 가장 많이 배정했다. 뛰기는 10,635 에피소드이고, 나머지 다섯 지형은 각 1,000–3,000 에피소드다.
저자들은 학습과 같은 무작위화로 최적에 가까운 궤적을 모으는 것이 증류 정책의 sim-to-real에 중요하다고 적는다.

**결과(실물).**
- 전문가 조합 71회(원문 그림 8 캡션은 70회): 6번 넘어지거나 뒤집혔다. 25회는 다섯 장애물을 모두 해내 평균 0.87점이었다. 전체 평균은 0.77 ± 0.064점, 24.6 ± 1.1 s다.
- 장애물별로는 위브 폴과 A자 경사가 100% 성공했고, 멀리뛰기는 38%였다. 위브 폴은 9.27 s가 걸렸고, 개는 같은 구간을 4 s 안에 지난다.
- Locomotion-Transformer 19회: 평균 0.73 ± 0.062점, 25.8 ± 1.6 s다. 전문가를 바꿀 때 생기던 덜컹거림이 없었고, 장애물 순서를 바꾼 새 코스도 waypoint만 바꿔 지났다.
- 하나의 다과제 RL 정책은 A자 경사와 멀리뛰기를 해내지 못했다. 저자들은 이것을 전문가 학습이 필요한 근거로 든다.
- 시뮬레이션 절제에서 같은 데이터로 배운 MLP는 transformer보다 크게 나빴다. 문맥이 길수록, 모델이 클수록 좋았다.
- 실물 데이터 증류(부록 D): 성공한 실물 주행 64개(11.2만 표본)로 내비게이션까지 흡수한 코스 전용 정책을 배웠다. 코스를 끝까지 돌았지만 멀리뛰기는 다 넘지 못했다.

![Barkour Fig. 14](https://arxiv.org/html/2305.14654v1/images/distilled_hardware_trajectories.png)
*그림 — Barkour (Fig. 14): 실물 주행 64개로만 증류한 코스 전용 정책의 실물 궤적이다. 빨간 출발 탁자에서 위브 폴을 지그재그로 지나 초록 A자 경사를 넘고, 위쪽의 멀리뛰기 판과 노란 도착 탁자로 간다. 원문 캡션은 주황 궤적 하나가 기둥을 놓친 뒤에도 같은 모양의 지그재그를 옆으로 밀린 채 이어 갔다고 적는다. 출처: [arXiv:2305.14654](https://arxiv.org/abs/2305.14654)*

**한계.** 저자가 밝힌 것: 환경의 CAD 모델과 모션 캡처 위치 같은 특권 정보를 썼다. 온보드 센서만으로 하위 기술과 내비게이션을 모두 하는 것이 다음 과제다.
우리가 보기에: 코스는 실내 한 곳이고 장애물 배치는 고정이다. 같은 코스로 낸 다른 연구실의 결과는 확인하지 못했다.

**travplan에 주는 것.** 시간 점수를 travplan에 옮기면 이렇다. 허용 시간은 그 지형에서 Guidance가 낸 경로 길이를 목표 속도로 나눈 값이다.
목표 속도는 `SwerveLimits`의 전진 최대 1.5 m/s보다 낮은 보도 주행 속도로 정한다. 도달하지 못하면 0점이고, 도달하면 초과 1초마다 깎는다. 치명 셀 진입은 점수와 따로 센다.
레벨 0·L0 인식에서 같은 설정을 다시 돌리면 도달 시각까지 같다(CLAUDE.md의 스모크 게이트). Planner·Controller의 난수 오프셋(0·1000·2000)을 바꾸면 도달 시각이 흔들린다. 그래서 시간 점수의 잡음 바닥은 seed 10개 × 오프셋 3판의 짝 비교로 잰다(`scripts/paired_success.py`, B.15.2).
증류 데이터의 배분도 참고가 된다. Barkour는 가장 어려운 뛰기에 가장 많은 에피소드를 배정했다. Planner D 시연에서 curb_ramp 레벨 3 같은 어려운 지형의 비율을 정할 때 같은 원칙을 쓸 수 있다.

</details>

**SayTap — 언어 모델이 네 발의 접지 패턴(0과 1의 행렬)을 쓰고, 그 패턴을 따르는 보행 정책이 실물 A1을 움직인다**([arXiv:2306.07580](https://arxiv.org/abs/2306.07580), Tang·Yu·Tan·Zen·Faust·Harada, CoRL 2023(PMLR 229), Google DeepMind·도쿄대, [프로젝트](https://saytap.github.io/)).
LLM은 관절 목표 같은 저수준 명령을 잘 내지 못한다. 그래서 중간 표현으로 발 접지 패턴을 골랐다. 네 발마다 땅에 닿으면 1, 떨어지면 0인 4 × T 행렬이다.
GPT-4는 걸음새 정의와 예시를 담은 고정 프롬프트를 받아, 명령을 이 행렬과 속도로 옮긴다. 보행 정책은 행렬의 앞 5스텝 창과 고유감각을 받아 관절 목표를 낸다.
정책은 다섯 걸음새의 주기와 접지 비율을 무작위로 뽑는 패턴 생성기로 Isaac Gym에서 약 15분 배웠고, 실물에는 미세 조정 없이 올렸다.
걸음새 이름이나 사인 함수 파라미터를 인터페이스로 쓴 기준선보다 패턴 정확도가 약 50% 높았다.

**travplan에 주는 의미.** 직접 쓸 곳은 지금 없다. travplan에는 언어 입력이 없고 스워브에는 걸음새도 없다. 가져올 것은 인터페이스를 고르는 기준이다.
위 층이 쉽게 쓸 수 있어야 하고, 아래 층이 그 분포 전체를 무작위로 뽑아 미리 배울 수 있어야 한다.
travplan의 학습 Controller(TinyPolicy, TP-0128)는 GT 지도의 Dijkstra 경로로만 배웠다. Planner D 궤적이나 belief 경로를 넘기려면 그 분포를 학습 때 무작위로 덮어야 한다. 언어 기반 내비게이션은 B.6b에 있다.

![SayTap Fig. 1](https://arxiv.org/html/2306.07580v3/cover_image_v3.png)
*그림 — SayTap (Fig. 1): 실물 A1이 "천천히 trot으로 앞으로"와 "좋은 소식이야, 이번 주말에 소풍 간다!"를 차례로 받는다. 가운데는 LLM이 낸 네 발의 목표 접지 패턴, 아래는 실제로 실현된 패턴이다. 앞 명령에서는 대각 다리가 함께 닿는 trot이, 뒤 명령에서는 앞다리끼리와 뒷다리끼리 닿는 bound가 나온다. 출처: [arXiv:2306.07580](https://arxiv.org/abs/2306.07580)*

**Language to Rewards — 언어 모델이 보상 함수의 가중치와 목표값을 쓰고, MuJoCo MPC가 그 보상으로 동작을 실시간에 만든다**([arXiv:2306.08647](https://arxiv.org/abs/2306.08647), Yu·Gileadi·Fu 외 17명, CoRL 2023(PMLR 229), Google DeepMind, [프로젝트](https://language-to-reward.github.io/), [코드](https://github.com/google-deepmind/language_to_reward_2023) Apache-2.0).
보상은 잔차 항의 가중합 $R = -\sum_i w_i\, n_i\big(r_i(\mathbf s, \mathbf a, \psi_i)\big)$이고, GPT-4는 가중치 $w_i$와 파라미터 $\psi_i$만 코드로 정한다. MJPC(MuJoCo MPC, 아래 MuJoCo 카드)가 그 보상으로 동작을 만든다.
사족 9개와 손 조작 8개, 모두 17개 과제에서 90%를 풀었고, 기본 동작을 코드로 부르는 기준선은 50%였다. 사족 과제는 시뮬레이션으로만 쟀다.
후속 LMPC([arXiv:2402.11450](https://arxiv.org/abs/2402.11450), Liang 외, RSS 2024)가 이 인터페이스를 실물 Barkour에 올렸다. MJPC를 계획기로 쓰는 방식은 빠른 피드백이 필요한 사족에 통하지 않았다.
그래서 MJPC를 전문가로 두고, 보상 항을 조건으로 받는 Locomotion-Transformer(약 320만 파라미터)를 DAgger로 증류했다. 과제 분포가 넓고 무작위화가 있어 오프라인 행동 복제는 실패했다고 저자들은 적는다.

**travplan에 주는 의미.** travplan의 Controller도 비용 항의 합이다(`control/mppi/costs.py`의 `CostTerm`). Planner가 궤적 대신 비용 가중치와 목표값을 넘기는 인터페이스가 가능하다는 사례다.
다만 Planner–Controller 경계는 `PlanResult`(경로, 시간)로 정해 두었으므로, 이것은 경계를 넓히는 결정이 필요하다.
LMPC의 절차는 학습 Controller(TP-0128)에 바로 닿는다. MPPI를 전문가로 두고 비용 파라미터를 조건으로 받는 작은 정책을 배운다면, 오프라인 회귀가 아니라 DAgger로 조건 분포를 덮는다.
Barkour는 같은 transformer를 전문가 셋의 오프라인 행동 복제로 증류해 실물에서 돌렸다. LMPC에서 실패한 것은 조건이 보상 항 전체로 넓어진 뒤다.

![Language to Rewards Fig. 1](https://arxiv.org/html/2306.08647v2/l2r_overview.png)
*그림 — Language to Rewards (Fig. 1): "로봇 개를 두 발로 서게 해"라는 명령의 세 처리 방식이다. 왼쪽은 LLM이 동작을 말로 잘 서술하지만 행동으로 옮기지 못하고, 가운데는 관절 목표를 직접 쓰게 하면 틀린다. 오른쪽은 Reward Translator가 몸통·발 높이 보상 코드를 쓰고 Motion Controller가 그 보상을 최적화해 시뮬레이션 로봇을 두 발로 세운다. 출처: [arXiv:2306.08647](https://arxiv.org/abs/2306.08647)*

**MuJoCo MPC, MJX, MuJoCo Playground — 같은 물리 엔진 위의 실시간 예측 제어기와 GPU 학습 도구, 그리고 보행 sim-to-real**(MJPC [arXiv:2212.00541](https://arxiv.org/abs/2212.00541), Howell·Gileadi·Tunyasuvunakool·Zakka·Erez·Tassa, 2022-12, [코드](https://github.com/google-deepmind/mujoco_mpc) Apache-2.0; MJX는 [MuJoCo 3.0.0](https://github.com/google-deepmind/mujoco/releases/tag/3.0.0)(2023-10-18)에 포함; Playground [arXiv:2502.08844](https://arxiv.org/abs/2502.08844), Zakka·Tabanpour·Liao 외 10명, RSS 2025, [코드](https://github.com/google-deepmind/mujoco_playground) Apache-2.0).
DeepMind는 2021-10에 MuJoCo를 인수했다. 엔진 자체와 MuJoCo Warp는 시뮬레이션 문서 S.1.3에 있고, 여기서는 보행 부분만 적는다.
MJPC는 iLQG, 경사 하강, Predictive Sampling을 바꿔 가며 실시간으로 동작을 만드는 예측 제어 도구다. Predictive Sampling은 명목 행동열에 고정 표준편차의 잡음을 더한 후보를 굴려, 가장 좋은 후보로 명목을 바꾼다.
시뮬레이션의 Unitree A1이 이것으로 가파른 경사를 오르고 뒤집혔다가 일어섰다. 원문 예시는 모두 CPU 한 대에서 계획 한 번에 1–20 ms였다.
MJX는 MuJoCo의 JAX판으로, GPU에서 환경 수천 개를 함께 돌린다. 3.0.0의 첫 튜토리얼은 Barkour v0와 휴머노이드를 V100에서 각각 12–13분에 학습했다.
지금 튜토리얼은 2023-10-24에 Menagerie에 추가된 Barkour vB를 A100에서 약 6분에 학습한다.
MJX보다 먼저 Google Research는 JAX로 짠 GPU 강체 물리 엔진에 PPO·SAC·ES 구현을 묶은 Brax([arXiv:2106.13281](https://arxiv.org/abs/2106.13281), Freeman 외, NeurIPS 2021 Datasets and Benchmarks, [코드](https://github.com/google/brax) Apache-2.0)를 냈다.
MuJoCo Playground는 MJX 위의 환경 모음이다. 보행 sim-to-real은 고유감각 입력으로만 했고, Go1의 네 정책과 Berkeley Humanoid·G1·T1의 조이스틱 보행을 실물에 올렸다.
평지 학습은 RTX 4090 두 장에서 5–30분이었다. 영상 입력의 zero-shot 이전은 조작 과제에서만 보였다.
학습기는 Brax의 PPO·SAC 구현이다. 논문은 Go1에서 Brax와 RSL-RL의 PPO를 맞댄 비교 하나를 빼고 모든 결과를 이것으로 냈다.

**travplan에 주는 의미.** Predictive Sampling은 travplan MPPI의 가장 단순한 기준선이다. 원문은 이것을 '온도가 무한대인 MPPI'라 부른다.
travplan의 가중 $\exp(-S/\lambda)$로 쓰면 최선 표본 하나를 고르는 것은 $\lambda \to 0$ 극한이므로, 원문의 온도는 $\lambda$의 역수로 읽는다.
지금의 $\lambda = 0.5$ 고정 MPPI와 이 극한을 같은 벤치마크에서 비교하면, 가중 평균이 실제로 얼마나 버는지 잴 수 있다.
TP-0080의 AntBot MJCF(MuJoCo 모델 파일)를 만들면 MJX로도 병렬 rollout할 수 있다. S.1.3은 MuJoCo Warp를 Newton으로 품는 Isaac Lab 경로를 택했으므로, MJX를 따로 쓰는 것은 그 결정을 다시 여는 선택지다.

![MuJoCo Playground Fig. 4](https://arxiv.org/html/2502.08844v1/figures/action_reels_4.png)
*그림 — MuJoCo Playground (Fig. 4): 실물에 올린 네 정책이다. (A) 약 2 m/s로 가던 Go1이 발에 차인 뒤 회복한다. (B) Berkeley Humanoid가 미끄러운 바닥에서 회전 속도 명령을 따른다. (C)와 (D)는 손의 큐브 돌리기와 팔의 블록 돌리기다. 출처: [arXiv:2502.08844](https://arxiv.org/abs/2502.08844)*

**Gemini Robotics(2025–2026).** 이 계보의 두 갈래인 MuJoCo 시뮬레이션과 Gemini가 다리 로봇에서 처음 만난 것은 Proc4Gem([arXiv:2503.08593](https://arxiv.org/abs/2503.08593), Lin 외, 2025-03)이다.
시뮬레이션 데이터로만 미세 조정한 Gemini가 언어 지시를 받아 Barkour 로봇에 2 Hz로 몸통 속도 명령을 내고, 처음 보는 실물 거실에서 트롤리를 목표 물체까지 밀었다. 그 아래의 보행 정책은 MJX에서 RL로 배웠다.
학습에 없던 목표(키 1.5 m 기린 인형)에서 성공은 10번 중 7번이었고, 같은 데이터로 배운 SPOC 기준선은 0번이었다.

**Gemini Robotics — 2025년에는 휴머노이드의 상체 조작만 하던 기반 모델이, 2026-07의 2판에서 걷기와 웅크리기까지 낸다**(Gemini Robotics [arXiv:2503.20020](https://arxiv.org/abs/2503.20020), 2025-03; Gemini Robotics 1.5 [arXiv:2510.03342](https://arxiv.org/abs/2510.03342), 2025-10; [Gemini Robotics 2 발표](https://deepmind.google/blog/gemini-robotics-2-brings-whole-body-intelligence-to-robots/), 2026-07-30; Google DeepMind Gemini Robotics 팀).
VLA 모델은 영상과 지시를 받아 행동을 직접 내고, ER(embodied reasoning) 모델은 공간 이해와 계획을 맡는다.
1판(2025-03-12)은 주로 ALOHA 2 양팔 데이터로 학습했고, 미세 조정으로 Apptronik의 휴머노이드 Apollo에 옮겼다. Apollo가 한 일은 서서 하는 상체 조작이다.
1.5판(2025-09-25)은 세 로봇(ALOHA·양팔 Franka·Apollo)의 데이터를 함께 배워, 한 체크포인트로 셋을 움직인다.
2판(2026-07-30)에서 처음으로 Apollo 2의 몸 전체를 제어한다. 발표 예시에서 Apollo 2는 탁자로 걸어가 물뿌리개를 집고, 몇 걸음 옮겨 선반 아래 칸에 넣는다. 발표는 이동 속도가 아직 더 나아져야 한다고 적는다.
휴머노이드 하드웨어와의 공식 제휴는 둘이다. Apptronik과는 2024-12-19에 전략 제휴를 맺었고, Boston Dynamics와는 2026-01-05 CES에서 새 Atlas에 Gemini Robotics를 얹는 공동 연구를 발표했다.
Gemini 1.5 Pro를 고수준 내비게이션에 쓴 Mobility VLA는 B.6c에 있다.

**travplan에 주는 의미.** 보행 연구로서의 내용은 아직 적다. 2판의 전신 제어는 발표 블로그와 영상으로만 공개됐고, 방법을 설명한 기술 보고서는 찾지 못했다(2026-10-07 확인).
가져올 것은 평가 방식 하나다. 1.5판은 개발 중 평가 에피소드의 90% 넘게를 MuJoCo 시뮬레이션에서 돌렸고, 시뮬레이션과 실물의 순위가 강하게 일치한다고 적었다.
travplan의 sim-to-real 예측력 프로토콜(TP-0043, S.6.4의 SRCC)과 같은 질문이다.
Apptronik은 2026-06-30에 Apollo 2를 두 발 구성과 바퀴 받침 구성으로 공개했다. 휴머노이드 업체가 기존 산업용 이동 로봇의 안전 기준에 맞추려고 바퀴 구성을 따로 둔 사례이고, 두 발 구성도 함께 내고 계속 다듬는다.

![Gemini Robotics 2 발표 대표 이미지](https://lh3.googleusercontent.com/VZ5KwQMxv9xBcQnYipsQB2EUj3oX1yvFYLktIamY8V2a76Y6ctEEuaLF59TuPdnaVn6OAMINDilqnuhju1O-AXc7QlOVmcogjskrWxS7xVQ1mc5S7g=w1200-h630-n-nu-rw)
*그림 — Gemini Robotics 2 (발표 대표 이미지): 휴머노이드가 무릎과 허리를 굽혀 바닥 가까이 놓인 물뿌리개를 집으려 한다. 물뿌리개의 색 점 무늬와 왼쪽 제목 글자는 원 이미지의 그래픽이다. 출처: [Google DeepMind 블로그 2026-07-30](https://deepmind.google/blog/gemini-robotics-2-brings-whole-body-intelligence-to-robots/)*

**사람.** 이 계보는 Google Brain의 Tan 팀, DeepMind의 Heess 팀, MuJoCo 팀의 세 갈래가 만들었다. 2026-07-30 Gemini Robotics 2 발표의 팀 명단에는 세 갈래의 사람이 함께 있다.
소속은 2026-10-07에 확인한 1차 출처(최근 논문의 저자 소속, 공식 발표, 본인 페이지)만 적었다. 명단에 없다고 떠났다는 뜻은 아니다.

| 사람 | 이 소절에서 남긴 것 | 지금 소속 |
|---|---|---|
| Jie Tan | Minitaur sim-to-real 1저자, Brain 사족 연구 대부분과 Barkour·SayTap·Language to Rewards 공저 | Google DeepMind(Gemini Robotics 2 팀 명단) |
| Tingnan Zhang, Wenhao Yu, Yuxiang Yang, Ken Caluwaerts | Visual-Locomotion·Language to Rewards(Yu), Data Efficient RL·걸음새 전환·Semantics-Aware(Yang), Barkour(Caluwaerts)의 1저자. Zhang은 이 계보 대부분의 공저자 | Google DeepMind(같은 명단) |
| Nicolas Heess | OP3 갈래 다섯 편의 마지막 저자 | Google DeepMind(같은 명단) |
| Tuomas Haarnoja | SAC 저자, Learning to Walk와 OP3 축구 1저자 | 2024 논문 기준 Google DeepMind. 그 뒤는 확인하지 못했다 |
| Xue Bin (Jason) Peng | 동물 모방 보행 1저자, DeepMimic·AWR·AMP 저자 | B.16.1의 사람 표와 같다 |
| Sehoon Ha | Learning to Walk 공동 1저자, Minimal Human Effort 1저자 | Georgia Institute of Technology(2026-09 논문 소속) |
| Erwin Coumans | Bullet·PyBullet 저자, Minitaur·Imitating Animals·Visual-Locomotion 공저 | 본인 GitHub 프로필은 NVIDIA를 적는다 |
| Yuval Tassa | MJPC·Language to Rewards·MuJoCo Playground 공저 | MuJoCo Playground 논문(2025-02) 소속 Google DeepMind. 그 뒤는 확인하지 못했다 |
| Carolina Parada | Barkour 지휘진, LMPC 프로그램 책임자, Gemini Robotics 발표 | Google DeepMind 로보틱스 시니어 디렉터(Boston Dynamics 2026-01-05 발표의 직함) |

#### B.16.3 취리히: RSL 밖의 ETH Zürich, Disney Research, Flexion

**취리히의 다리·휴머노이드 연구는 ETH 연구실, 그 출신이 세운 회사, 같은 학습 도구를 쓰는 기업 연구소가 사람과 코드를 주고받는 망이다.**
RSL(B.14)에서 legged_gym과 ANYmal Parkour를 낸 Rudin과 Hoeller는 NVIDIA 소속으로 Isaac Gym·Orbit·Isaac Lab 논문에 참여했고(B.16.1), 2024-12 RSL 동료들과 휴머노이드 자율 소프트웨어 회사 Flexion을 세웠다.
Disney Research는 같은 GPU 병렬 RL로 캐릭터 로봇 BDX와 Olaf를 걷게 했고, RSL과 지도 인코더 논문(AME-1)을 함께 냈다.
B.14가 다루지 않은 RSL 연구로는 망가진 인식 아래의 내비게이션, 측정으로 맞추는 sim-to-real, 바퀴 달린 다리의 물류 로봇이 있다.
==travplan이 이 묶음에서 가져올 것은 로봇 형태가 아니라, 생성기와 추종기를 서로에게 맞춰 학습하는 절차와 plant를 측정으로 맞추는 절차다.==
카드는 Flexion과 Disney Research를 먼저 두고, RSL과 바퀴·다리 로봇, ETH의 다른 연구실을 차례로 놓는다.

<details markdown="1">
<summary>자세히: 이 소절의 연구 목록(표 24행)</summary>

| 연도 | 연구 | 로봇 | 핵심 | 다룬 곳 |
|---|---|---|---|---|
| 2019 | Ascento(ETH Autonomous Systems Lab, ICRA 2019), RL 계단(ICRA 2024) | Ascento(두 바퀴 다리) | 두 바퀴 균형은 선형 2차 제어(LQR), 점프와 일어서기는 앞먹임과 되먹임. RL로 15 cm 단 오르기 | 이 소절 |
| 2023 | RL + 모델 기반 제어(ETH Computational Robotics Lab, RA-L 2023), 후속 RAMBO(RA-L 2025) | Go1, Aliengo, Go2 | 학습 중 최적 제어로 기준 동작을 만들어 RL이 모방. 후속은 2차 계획 전신 제어의 앞먹임에 RL 되먹임 | 이 소절 |
| 2023 | 다접촉 로코매니퓰레이션 계획(RSL, Science Robotics 2023) | 팔 달린 ANYmal | 작업·운동 계획으로 접촉 순서를 자동으로 찾는다 | 이 소절(Flexion 토글), B.16.4(ZEST) |
| 2023 | Barry(RSL, RA-L 2023) | Barry(사족) | 모델에 없는 짐을 90 kg까지 싣는 사족, RL 제어기 | 이 소절(PACE 카드), B.14.3 |
| 2023 | Resilient Legged Local Navigation(RSL, ICRA 2024) | ANYmal C | 보이지 않는 장애물·구덩이 아래의 RL 로컬 내비 | 이 소절 |
| 2023 | Risky Terrains(RSL, IROS 2024) | ANYmal D | 징검돌 generalist 정책을 specialist로 미세 조정, 내비게이션 정식화 | 이 소절(Parkour in the Wild 카드) |
| 2024 | FLD(MIT, ICLR 2024) | MIT Humanoid(시뮬레이션) | 주기 동작의 잠재 동역학, 분포 밖 목표 거부 | 이 소절 |
| 2024 | 좁은 공간의 3D 표현 보행(RSL, ICRA 2024) | ANYmal C, D | 3D 부피 표현을 보는 상위 정책으로 오버행 밑을 지난다 | 이 소절(Resilient 카드) |
| 2024 | 두 발 캐릭터 로봇 BDX(Disney Research, RSS 2024) | BDX | 동작 종류별 조건부 RL 정책, 애니메이션 엔진, 1원리 구동기 모델 | 이 소절 |
| 2024 | RobotMDM(Disney Research, SIGGRAPH Asia 2024) | 20자유도 두 발 캐릭터 | 추종 결과를 예측하는 critic으로 동작 diffusion을 미세 조정 | 이 소절 |
| 2024 | Flexion(취리히 회사, 2024-12 등기) | 휴머노이드(기종 비공개) | 명령·운동·제어 3층 자율 스택, 층마다 RL | 이 소절, A.8.1 |
| 2025 | RWM(ETH AI Center·RSL, arXiv) | ANYmal D, G1 | 예측을 다시 넣는 다스텝 손실의 world model 안에서 PPO | 이 소절 |
| 2025 | LEVA(RSL·ZHAW, ICRA 2025) | LEVA(조향 바퀴 다리) | 굴림 제어기와 RL 계단 제어기, 상자 자율 적재 | 이 소절 |
| 2025 | 조종자 모방 자율 상호작용(Disney Research, IROS 2025) | BDX | 조종자의 연속·이산 명령을 transformer 하나로 모방 | 이 소절(BDX 토글) |
| 2025 | Parkour in the Wild(RSL·NVIDIA, IJRR 2026) | ANYmal D | 전문가 9개를 증류한 뒤 RL 미세 조정 | 이 소절 |
| 2025 | AMOR(Disney Research, SIGGRAPH 2025) | 20자유도 두 발 캐릭터 | 보상 가중치를 입력으로 받는 정책 하나 | 이 소절(BDX 토글) |
| 2025 | PACE(RSL, IJRR 2026) | ANYmal, Tytan, Minimal 외 | 엔코더 기록 20 s로 관절 동역학을 맞춰 동역학 무작위화 없이 이식 | 이 소절 |
| 2025 | Olaf(Disney Research, RA-L 2026) | Olaf(캐릭터) | 구동기 온도와 발소리를 보상으로 다룬다 | 이 소절 |
| 2026 | AME-2(RSL, T-RO 조건부 채택), AME-1(RSL·Disney Research, Science Robotics 2025) | ANYmal D, TRON1 | 주의 기반 지도 인코더, 칸별 분산을 내는 신경 지도 | 이 소절, A.2b.6 |
| 2026 | Kamino(Disney Research, arXiv) | DR Legs(시뮬레이션) | 닫힌 기구 사슬을 직접 푸는 GPU 다물체 솔버, Newton에 통합 | 이 소절(BDX 토글), S.1.2 |
| 2026 | 동작 생성 + 동작 추종 휴머노이드(RSL, RA-L 2026) | G1 | 지형을 보는 diffusion 생성기와 RL 추종기 | 이 소절 |
| 2026 | 인라인 스케이트 휴머노이드(ETH 동역학·제어 연구소 IDSC와 RSL, IROS 2026) | Booster T1 | 수동 인라인 스케이트로 날을 밀어 나아간다. 걷기보다 수송 비용(CoT)이 최대 50% 낮다 | 이 소절(Ascento 카드) |
| 2026 | 구름사다리 휴머노이드(RSL, arXiv) | EngineAI PM01 | LiDAR 원시 스캔을 AME-2 인코더로 읽어 매달려 건넌다 | 이 소절(AME-2 카드) |
| 2026 | Watch Your Step(RSL·ETH AI Center, arXiv) | G1 | 고유감각만 보는 발 디딤 예측기가 높이 지도를 다음 발 디딤 둘의 7 × 7 조각으로 거른다. 예측기는 500 iteration마다 정책 rollout으로 다시 학습 | 이 소절, B.14.2 |

</details>

**Flexion — legged_gym과 Isaac Lab의 핵심 개발자들이 세운 휴머노이드 자율 소프트웨어 회사**([flexion.ai](https://flexion.ai), [팀](https://flexion.ai/about), [선언문](https://flexion.ai/news/the-hard-part-of-robotics-is-robotics) 2025-11-19, [Series A 발표](https://flexion.ai/news/flexion-raises-50m-to-build-the-brain-of-humanoid-robots-at-scale) 2025-11-20, [Reflect v0](https://flexion.ai/news/flexion-reflect-v0-towards-generalizable-robot-autonomy) 2025-11-20, [Reflect v1.0](https://flexion.ai/news/flexion-reflect-v1.0) 2026-06-29; Flexion Robotics AG, 취리히).
Flexion은 로봇 몸이 아니라 그 위에서 도는 자율 소프트웨어를 만든다. Series A 발표의 표현으로는 "몸이 아니라 두뇌"다.
스위스 상업등기에는 2024-12-12에 새로 올랐고(정관 2024-12-02), 등기 목적은 휴머노이드 로봇을 제어하는 소프트웨어다([Zefix](https://www.zefix.ch/en/search/entity/list/firm/1669416)).
공동 창업자는 다섯이다(팀 페이지, 2026-10-07 확인). Nikita Rudin이 CEO, David Höller(논문 표기 Hoeller)가 CTO다. Julian Nubert는 인식 팀을, Fabian Tischhauser는 하드웨어 팀을 이끌고, Marco Hutter는 자문을 맡는다.
투자는 시드 735만 달러(Frst·Moonfire·redalpine) 뒤의 Series A 5,000만 달러(DST Global Partners·NVentures·redalpine·Prosus Ventures·Moonfire)다. NVentures는 NVIDIA의 투자 조직이다.

두 창업자는 RSL의 학습 도구를 만든 사람들이다. Rudin은 legged_gym(B.14.1)의 1저자이고, ANYmal Parkour(B.14.2)는 Hoeller와 Rudin이 공동 1저자다.
둘은 NVIDIA 소속으로 Isaac Gym 기술 보고서에, ETH와 NVIDIA 소속으로 Orbit에 이름을 올렸다(B.16.1). 2025-11 Isaac Lab 논문(S.1.1)에서 Hoeller는 핵심 리더 셋 가운데 하나이고, 둘은 소속에 Flexion을 함께 적었다.
Series A 발표가 적은 스택은 명령, 운동, 제어의 세 층이다. Reflect v0 글이 적은 목표 구조도 셋이다. 임무를 쪼개고 도구를 부르는 LLM·VLM agent, 짧은 충돌 인지 궤적을 내는 운동 생성기, 그 궤적을 따르는 RL 전신 추종기다.
당시 구현은 따로 학습한 기술(지각 험지 보행·전신 손끝 추종·내비게이션·물체 집기)을 agent가 도구 호출로 엮는 단계였고, diffusion 운동 생성기는 다음 판으로 예고했다.
Reflect v1.0은 같은 구조에서 RL을 기술 하나에 가두지 않고 전신 제어부터 VLM 임무 제어까지 모든 층에 쓴다. 아래 층 제어 모듈의 이름은 Reflex다.
v1.0의 임무 시연과 16단계 임무 완주율(지도 미세 조정만 38%, RL을 더하면 90%)은 인식 문서 A.8.1에 있다.

**travplan에 주는 의미.** Reflect v0의 목표 구조에서 운동 생성기와 전신 추종기의 경계는 travplan의 Planner와 Controller 경계와 같다. 짧은 궤적을 내는 생성기 아래에서 학습한 추종기가 그 궤적을 따른다.
travplan은 생성기(Planner D)만 학습하고 추종기는 MPPI와 NMPC로 둔다. 학습 Controller는 아직 Playground용 작은 정책(`TinyPolicy`, TP-0128)이다. 그래서 바로 옮길 것은 층 구성이 아니라 선언문의 sim-to-real 주장이다.
선언문은 넓은 도메인 무작위화가 현실에 없는 세계까지 덮어 정책을 지나치게 조심스럽게 만든다고 본다. 그래서 동역학·접촉·구동·센서를 real-to-sim으로 맞추고, 실제로 변하는 파라미터(지면 마찰, 짐의 무게 분포)만 무작위화하자고 한다.
글마다 표현은 다르다. v0은 운동 기술을 '대규모 무작위화와 외란'으로 학습했다고 적고, v1.0은 '표적(targeted) 도메인 무작위화'라고만 적는다.
권장 L1 레벨 3의 360 에피소드에서 스워브 plant의 지연을 MPPI rollout에 넣자 치명 실패가 55회에서 4회로 준 결과(TP-0150)가 선언문과 같은 방향이다. 다만 rollout이 plant의 지연을 정확히 아는 시뮬 결과라서, 보정과 무작위화를 맞대 본 근거는 아니다.
travplan이 학습 루프를 옮겨 갈 후보로 둔 Isaac Lab(TP-0042)과, Controller 문서 F.6이 들인다면 첫 후보로 꼽은 rsl_rl을 만든 사람 가운데 몇이 이 회사를 세웠다. Isaac Lab 논문은 Rudin과 Hoeller를 핵심 기여자로 적고, rsl_rl의 첫 관리자는 Rudin이었다(2021 README).
다만 Reflex와 VLA 모델에 대한 논문은 없고, 수치는 모두 회사 발표다.

![Flexion 홈페이지 사진](https://framerusercontent.com/images/2C9PvIqqGgbt9ibpP48bpuLkLRk.webp)
*그림 — Flexion (홈페이지 사진): 이끼 낀 숲속 오솔길을 걸어오는 흰 휴머노이드다. 회사는 로봇 기종을 밝히지 않는다. 출처: [flexion.ai](https://flexion.ai)*

![Flexion Reflect v1.0 구조도](https://framerusercontent.com/images/2PHekS1sv2Xtqf8K4BPppi4Mo.png)
*그림 — Flexion Reflect v1.0 (구조도): 임무 문장 하나를 Agent가 받아 하위 과제로 바꾸고, 필요하면 의미 지도(Semantic Map)를 도구로 부른다. Motion Generator가 하위 과제를 짧은 궤적으로, Whole-Body Controller가 그 궤적을 모터 명령으로 바꾼다. Neural Perception은 운동 생성과 전신 제어 둘 다에 들어간다. 출처: [Reflect v1.0](https://flexion.ai/news/flexion-reflect-v1.0)*

**Flexion Reflect v1.0 — 임무 VLM까지 RL로 다듬어, 지시 한 문장짜리 여러 층 임무를 끝까지 잇는다**([Reflect v1.0](https://flexion.ai/news/flexion-reflect-v1.0), Flexion Team, 2026-06-29, 회사 블로그; 기술 보고서·논문 없음, 코드·가중치·데이터 공개 없음).
==RL을 운동 기술에만 쓰지 않고 맨 위 임무 VLM까지 넓혀, 16단계 임무 평가에서 실수 없이 끝까지 간 비율을 SFT 38 %에서 SFT+RL 90 %로 올렸다고 밝혔다.==
로봇은 지시 한 문장을 받는다. 시연의 예는 "계단으로 가서 택배 상자를 가져오고 승강기로 올라와, 상자를 열어 빈 서랍에 넣어라"다.
임무 VLM은 1인칭 카메라 영상으로 진행을 판단하며 구조화된 도구를 하나씩 부른다. 시연 화면의 도구 이름은 `navigate global`, `move to object`, `drop off box` 같은 것이다.
의미 지도 도구는 건물 스캔으로 자동 생성한다. VLM이 문장으로 구역과 물체를 물으면 전역 경로를 돌려준다. 스캔 센서와 지도 형식은 밝히지 않았다.
운동 층은 하위 과제를 짧은 지평 궤적으로 바꾼다. 실제 데이터로 학습한 VLA와 RL 기술을 섞고, RL 기술은 대부분 Isaac Lab에서 자체 시각 인코더와 표적 도메인 무작위화로 학습했다. 상자를 도구로 여는 동작은 원격조종 데이터로 배운 VLA가 맡는다.
아래 층 Reflex는 그 궤적을 실시간 모터 명령으로 바꾸는 힘 인지 전신 제어기다. 로봇과 형태마다 적은 사람 수고로 학습해 배포한다고 적었고, 구조와 보상은 밝히지 않았다.
임무 VLM에 RL을 쓴 이유는 기성 VLM이 너무 성급하기 때문이다. 앞 도구 호출이 끝났는지 눈으로 확인하지 않고 그럴듯한 다음 호출을 낸다.
실패는 두 단에서 받는다. 운동 층이 RL에서 배운 복구 동작으로 먼저 다시 하고, 하위 목표가 틀어지면 VLM이 카메라 영상으로 알아채 다시 계획한다.

평가 곡선은 단계마다 아직 첫 실수를 하지 않은 시도의 비율이다. 기본 VLM은 2단계에서 0 %가 되고, SFT는 4단계에서 약 68 %로 떨어져 16단계에서 38 %로 끝난다. 시도 수와 평가 환경(실물, 시뮬, 기록 재생)은 적지 않았다.
그 밖의 시연은 100 g–3.5 kg 상자를 집는 정책 하나, 승강기 버튼 누르기, 상자를 든 채 움직이는 장애물 피하기다. 계단 100회 연속 왕복은 회사 영상이 보인다.
배포 전에는 3D Gaussian splatting 기반의 사진 같은 시뮬레이터에서 전체 파이프라인을 시험한다. 3DGS로 학습까지 한 것은 RGB 로컬 내비 정책 하나다(인식 문서 A.8.1의 3DGS 현장 복제 카드).
통신층 FlexComm은 같은 호스트에서 수십–수백 µs이고, ROS DDS보다 최대 40 % 빠르며 CPU를 30 % 덜 쓴다고 적었다.
로봇 기종은 밝히지 않았고, [WIRED](https://www.wired.com/story/this-robot-is-going-to-replace-your-interns-flexion/)는 개조한 Unitree 휴머노이드라고 적었다. 모델명은 확인하지 못했다.
저자가 밝힌 한계는 좁은 과제 분포, 잡기 어려운 물체, 시각 입력에서 틀리는 VLM의 가정, 일부 실패 유형에만 통하는 복구다.

**travplan에 주는 의미.** 층을 대 보면 Guidance의 전역 경로가 의미 지도의 전역 경로 자리이고, Planner D와 MPPI가 운동 층(짧은 궤적과 그 추종) 자리다. Reflex 자리에는 학습하지 않는 스워브 plant가 온다. 임무 VLM 층은 travplan에 없다.
가져올 것은 평가 방식이다. 단계마다 아직 첫 실수를 하지 않은 시도의 비율을 그리면, 에피소드 성공률이 감추는 실패 지점이 드러난다. travplan에서는 연석, 경사로, 보행자 구간을 단계로 놓고 같은 곡선을 그릴 수 있다.
두 단 복구는 Guidance 폴백(`planner_df`, TP-0078)과 같은 구조다. 매 스텝의 재계획이 운동 층의 재시도에, 치명 표본이 이어질 때 Guidance 경로로 바꾸는 폴백이 VLM의 재계획에 해당한다.
수치는 가져오지 않는다. 실내 임무이고, 충돌과 여유 거리 지표가 없고, 16단계 평가의 시도 수와 환경을 밝히지 않았다.

![Flexion Reflect v1.0 16단계 임무 곡선](https://framerusercontent.com/images/JZzUzwfFoknTuvgwQgWR1B1uA.png)
*그림 — Flexion Reflect v1.0 (임무 평가): 16단계 임무에서 단계마다 아직 첫 실수를 하지 않은 시도의 비율이다. 기본 VLM은 2단계에서 0 %가 되고, SFT는 16단계에서 38 %, SFT+RL은 90 %로 끝난다. 시도 수와 평가 환경은 글에 없다. 출처: [Reflect v1.0](https://flexion.ai/news/flexion-reflect-v1.0)*

<details markdown="1">
<summary>자세히: Reflect v1.0의 층과 학습</summary>

| 층 | 입력과 출력 | 학습 |
|---|---|---|
| 임무 VLM | 지시문과 1인칭 영상을 받아 도구 호출(`navigate global`, `move to object` 등)을 낸다 | 사전학습 VLM, SFT, RL 미세 조정 |
| 의미 지도 | 건물 스캔으로 만든 지도. 문장 질의에 구역·물체와 전역 경로를 준다 | 형식 미공개 |
| 운동 층 | 하위 과제를 짧은 지평 궤적으로 바꾼다 | 실제 데이터 VLA와 Isaac Lab RL 기술, 표적 도메인 무작위화 |
| Reflex | 궤적을 모터 명령으로 바꾸며 균형, 구동 한계, 안전을 함께 지킨다 | 미공개. 로봇마다 적은 수고로 학습한다 |

- **v0과 달라진 것.** v0(2025-11)은 따로 학습한 기술을 agent가 도구 호출로 엮는 단계였고, diffusion 운동 생성기를 다음 판으로 예고했다. v1.0이 그것을 넣었는지는 글에 없다.
- **언론과 원문의 차이.** WIRED와 TechSpot은 최상위 모델이 사람 영상으로 배운다고 적었지만, v1.0 원문에는 SFT와 RL만 있다.
- **런타임 감시.** 추론 기록부터 커널·네트워크 로그까지 모은다고 적었다.

</details>


<details markdown="1">
<summary>자세히: Flexion의 계보, 법인과 투자, 스택의 층, Reflect v0</summary>

**풀려는 문제.** 선언문이 꼽는 문제는 일반화다. 사람의 시연을 따라 하게 하면 과제, 로봇, 현장이 바뀔 때마다 사람이 다시 가르쳐야 한다.
Flexion은 시뮬레이션 RL을 엔진으로 삼고, 로봇 형태를 가리지 않는 수평 소프트웨어 층을 목표로 한다. 휴머노이드를 먼저 풀면 다른 형태로 단순화할 수 있지만 반대는 안 된다는 것이 선언문의 논리다.

**계보(논문 저자 표기 기준).** 표의 소속은 각 논문 표지의 표기다. 2025년부터 Flexion이 더해진다.

| 시점 | 무엇 | Rudin·Hoeller의 소속 표기 | 다룬 곳 |
|---|---|---|---|
| 2021-08 | Isaac Gym 기술 보고서(NeurIPS 2021 Datasets and Benchmarks) | NVIDIA | B.16.1, 강화학습 R.15 |
| 2021-09 | legged_gym(CoRL 2021) | ETH Zurich와 NVIDIA | B.14.1 |
| 2022-09 | 위치 명령 국소 내비(IROS 2022, Rudin 2022) | RSL과 NVIDIA | B.14.2 |
| 2023-01 | Orbit(RA-L 2023), Isaac Lab의 전신 | ETH와 NVIDIA | B.16.1 |
| 2023-06 | ANYmal Parkour(Science Robotics 2024) | ETH와 NVIDIA | B.14.2 |
| 2024-12 | Flexion Robotics AG 상업등기 | 해당 없음 | 이 카드 |
| 2025-05 | Parkour in the Wild(Rudin 1저자) | RSL과 NVIDIA Switzerland | 이 소절 |
| 2025-09 | RSL-RL 논문 | ETH, NVIDIA, Flexion Robotics | Controller 문서 F.6 |
| 2025-11 | Isaac Lab 논문(Hoeller 핵심 리더) | NVIDIA, Flexion Robotics | 시뮬레이션 S.1.1 |

**법인과 투자(1차 출처).**
- 스위스 상업등기 공고(SHAB)에서 Flexion Robotics AG는 2024-12-12 신규 등록이고, 정관 날짜는 2024-12-02다. 등기 목적은 휴머노이드 로봇 제어용 소프트웨어의 개발, 제조, 판매, 유지보수다.
- 시드 735만 달러는 Frst·Moonfire·redalpine에서 받았다. Series A 발표(2025-11-20)는 그 몇 달 뒤 5,000만 달러를 DST Global Partners·NVentures·redalpine·Prosus Ventures·Moonfire에서 받았다고 적는다.
- 상업등기 공고에는 시드 우선주(Vorzugsaktien Seed)가 2025-01-28에, Series A 우선주가 2025-07-23에 처음 나온다(정관 변경일은 각각 2025-01-17과 2025-07-17).
- 쓰임은 취리히 R&D 확대, 연산과 로봇 대수 확대, 미국 거점, 자율 스택 상용화다. 주요 로봇 제조사(OEM)와 협력 중이라고 밝혔지만 이름은 없다.

**스택의 층(공식 글의 표현).** 두 글이 VLA의 데이터를 다르게 적는다. Series A 글은 '주로 합성 데이터'로, v1.0은 정교한 손 조작에 '원격조종 실제 데이터'로 학습한 VLA를 쓴다고 적는다.

| 층 | Series A 글(2025-11) | Reflect v0(2025-11) | Reflect v1.0(2026-06) |
|---|---|---|---|
| 명령 | 언어 모델이 자연어 과제를 하위 과제로 쪼갠다 | LLM·VLM agent가 도구를 부른다(클라우드) | 자체 VLM 임무 제어기, 의미 지도 도구, 지도 미세 조정 뒤 RL |
| 운동 | 주로 합성 데이터로 학습한 VLA, 실제 예외 상황으로 미세 조정 | 짧은 지평의 충돌 인지 궤적 생성기(diffusion 판은 예정) | 실제 데이터 VLA와 RL 기술(문, 승강기, 상자) |
| 제어 | transformer 기반 저지연 전신 제어, 기술 묶음 | RL 전신 추종기, 지각 험지 보행, 손끝 추종 | Reflex: 힘을 아는 전신 제어, 다른 형태로 이식 |

**v0의 기술(2025-11).**
- 지각 험지 보행: 넓은 지면 분포에 밀기, 센서 지연, 마찰 변화를 더해 학습했다. 외수용 센서로 발 디딤을 정한다.
- 전신 손끝 추종: 골반 높이와 두 손 목표 자세를 따로 명령한다. 원격조종에도 쓴다.
- 내비게이션 기술: 지형 요철과 위치 추정 잡음을 보정하며 A에서 B로 가고, 물체를 잡을 만큼 정확히 멈춘다.
- 하드웨어: 맞춤 배낭의 Jetson Orin이 하위·상위 제어 루프, 운동 추정, 3D 장면 이해를 돌린다. 앞의 ZED 스테레오 카메라가 RGB-D를 준다. VLM agent는 클라우드에서 돌고, 다음 판은 Jetson Thor로 모두 온보드에 올린다고 적었다.

![Flexion Reflect v0 하드웨어](https://framerusercontent.com/images/kKoUYjUP72legtPJlKRgK69Jkg.png)
*그림 — Flexion Reflect v0 (하드웨어 사진): 왼쪽 앞모습은 머리 아래에 스테레오 카메라 막대가 달렸고, 오른쪽 뒷모습은 Flexion 표식의 배낭이 달렸다. 글은 배낭에 Jetson Orin을, 앞에 ZED 스테레오 카메라를 달았다고 적는다. 출처: [Reflect v0](https://flexion.ai/news/flexion-reflect-v0-towards-generalizable-robot-autonomy)*

**v1.0에서 A.8.1에 없는 것.**
- 상자 집기 정책 하나가 100 g에서 3.5 kg까지의 상자를 다룬다. 집은 상자는 한 팔 밑으로 옮겨 다른 손을 비운다.
- 도구로 상자를 여는 손 조작은 원격조종 데이터로 학습한 VLA가 전신 제어기를 낀 채 맡는다. 회사는 자유롭게 움직이는 휴머노이드에서 이 신뢰도를 얻기 어렵다고 적고, 다음 해법을 RL로 본다.
- 런타임 FlexComm은 같은 호스트 통신 지연이 수십에서 수백 µs이고, ROS DDS보다 최대 40% 빠르며 CPU를 30% 덜 쓴다고 밝혔다.
- 배포 전에 3D Gaussian splatting 기반 시뮬레이터에서 전체 파이프라인을 돌린다. Niantic Spatial·NVIDIA와의 현장 복제 학습은 A.8.1에 있다.

**사람(팀 페이지, 2026-10-07).** Julian Nubert는 ViPlanner(B.14.3) 공저자다. Fabian Tischhauser는 Barry(RA-L 2023)와 PACE(이 소절)의 공저자다.
제어 팀의 Jean-Pierre Sleiman은 ETH에서 팔 달린 사족 로봇의 다접촉 계획([Science Robotics 8(81) 2023](https://doi.org/10.1126/scirobotics.adg5014), [arXiv:2308.09179](https://arxiv.org/abs/2308.09179))을 1저자로 냈다. 궤적 최적화와 그래프·샘플링 탐색을 섞어 무거운 식기세척기와 스프링 문을 다루는 접촉 순서를 스스로 찾았다.
그 뒤 RAI Institute 연구원으로 Atlas의 첫 곡예 RL 정책을 주로 개발했다(ZEST, B.16.4).

**한계.** 저자가 밝힌 것(v1.0 7절): 과제 분포가 아직 좁고, 잡기 어려운 물체가 남아 있다. 임무 제어기가 시각 입력에서 틀린 가정을 하고, 복구는 일부 실패 유형에만 통한다.
우리가 보기에: Reflex의 구조, 관측, 보상은 공개되지 않았고 논문도 없다. 90%와 100회는 시도 조건이 일부만 적힌 회사 발표다. 로봇 기종을 밝히지 않아 하드웨어와 소프트웨어의 몫을 가를 수 없다.

**travplan에 주는 것.**
- **층마다 RL.** Flexion은 RL을 아래 층 운동 기술(v0)에서 모든 층(v1.0)으로 넓혔다. travplan은 Controller를 MPPI와 NMPC로 두고 Planner D만 RL로 후학습한다(TP-0066). 학습 Controller(TP-0128)는 저장소 벤치마크에서 `guidance+tiny` 8/12로 `guidance+mppi`의 12/12에 못 미쳤다(Controller 문서 E.12). Controller까지 학습으로 바꿀 근거는 아직 없다.
- **무작위화보다 보정.** TP-0035(배달로봇 스워브 모듈 파라미터, 사용자 대기)가 풀리면 PACE 절차로 잴 수 있는 항부터 맞추고 무작위화 범위를 그 둘레로 좁힌다.
- **도구.** rsl_rl(Controller 문서 F.6)과 Isaac Lab(시뮬레이션 S.1.1)이 이 계보의 결과물이다. P1(TP-0005)은 Isaac Sim 6.0으로 끝내고, Planner D 학습 루프를 Isaac Lab으로 옮길 때(TP-0042) 이 조합이 후보다.

</details>

**두 발 캐릭터 로봇 BDX(Disney Research) — 애니메이터의 동작을 동작 종류별 조건부 RL 정책으로 옮기고, 실시간 애니메이션 엔진이 그 조건을 낸다**([RSS 2024](https://doi.org/10.15607/RSS.2024.XX.103), Grandia·Knoop·Hopkins·Wiedebach·Bishop·Pickles·Müller·Bächer, Disney Research(스위스·미국)와 Walt Disney Imagineering R&D, [arXiv:2501.05204](https://arxiv.org/abs/2501.05204), [Disney Research 페이지](https://la.disneyresearch.com/publication/design-and-control-of-a-bipedal-robotic-character/)).
Disney Research는 기능이 아니라 캐릭터를 기준으로 두 발 로봇을 설계하고, 애니메이터가 만든 동작을 RL로 실물에 옮겼다. 키 0.66 m(안테나 제외), 무게 15.4 kg이고 다리마다 5자유도, 목과 머리에 4자유도가 있다.
발목 roll 구동기를 빼고 둥근 우레탄 폼 발바닥으로 수동 roll을 받으며, 무릎은 캐릭터 설정대로 뒤로 꺾인다. 저자들은 이 로봇을 한 해가 안 되는 기간에 만들었다고 적는다.
2023-10 IROS(디트로이트) 저녁 기조연설에서 처음 공개됐고([IEEE Spectrum 2023-10-06](https://spectrum.ieee.org/disney-robot)), 논문은 RSS 2024에 실렸다.
논문은 로봇에 이름을 붙이지 않는다. Disney Research는 BDX 드로이드가 이 팀의 보행 로봇·RL 연구에서 나왔고, 조종하는 캐릭터로 여러 행사·학회·쇼에 나왔다고 적는다. 파크에서는 시범 운영을 예고했다([BDX 페이지](https://la.disneyresearch.com/bdx-droids/)). 이 소절에서는 논문의 로봇을 BDX라고 부른다.

정책 하나로 모든 동작을 다루지 않고, 시간 성질이 다른 동작마다 정책을 따로 학습한다. 시작과 끝이 없는 서기, 위상이 계속 도는 걷기, 길이가 정해진 짧은 연기(춤·점프·떼쓰기)다.
각 정책은 저차원 명령 $g_t$를 조건으로 받는다. 서기는 머리 높이·방향 오프셋과 몸통 높이·자세를, 걷기는 머리 오프셋과 경로 속도를 받는다. 학습 때는 $g_t$를 전 범위에서 무작위로 뽑는다.
보상은 기준 동작 모방, 정규화, 생존의 셋이다. 실행 중에는 애니메이션 엔진이 배경 애니메이션, 버튼으로 부른 짧은 클립, 조이스틱 입력을 겹쳐 $g_t$와 정책 전환을 만든다. 안테나·눈·머리등·소리도 동작에 맞춘다.
조종자가 조이스틱 둘 달린 원격조종기로 움직이는 인형극이다. 정책은 50 Hz로 관절 목표를 내고, 저수준이 600 Hz로 보간한다. Isaac Gym에서 정책 하나를 RTX 4090 한 장으로 약 2일 학습했다.

**travplan에 주는 의미.** 로봇 형태는 travplan과 멀다. 가져올 것은 둘이다.
첫째는 아래 층 정책을 위 층 명령의 전 범위에서 학습하는 것이다. BDX는 학습 때 명령 $g_t$를 전 범위에서 뽑아, 애니메이션 엔진이 실행 중 어떤 명령을 내도 정책이 받게 했다. 학습 Controller(TP-0128)를 키울 때 Planner D가 낼 수 있는 기준 궤적의 범위를 학습 분포로 덮어야 한다는 같은 원칙이다.
둘째는 구동기를 시험대에서 재고, 잰 범위 안에서만 무작위화한 것이다. 다만 travplan plant(`robot/plant.py`)는 관성과 토크가 없는 운동학 모델이다. 이 식의 항 가운데 운동학 plant에 그대로 옮길 수 있는 것은 속도 한계(plant에 이미 있다)와 조향 엔코더 오프셋 정도다. PD 토크, 마찰, 백래시, 반사 관성은 조향·구동 축의 동역학을 plant에 더할 때 쓸 항목이다.

![Design and Control of a Bipedal Robotic Character Fig. 1](https://arxiv.org/html/2501.05204v1/figures/teaser_2.jpeg)
*그림 — Design and Control of a Bipedal Robotic Character (Fig. 1): 겉모습의 도색만 다르고 구조는 같은 로봇 셋이 대본 없는 쇼를 한다. 로봇마다 조종자가 따로 있다. 출처: [arXiv:2501.05204](https://arxiv.org/abs/2501.05204)*

![Design and Control of a Bipedal Robotic Character Fig. 3](https://arxiv.org/html/2501.05204v1/bd2_exploded_view_colorized_v2.png)
*그림 — Design and Control of a Bipedal Robotic Character (Fig. 3): 기계 구성이다. 노랑은 구동기이고 주황은 그 밖의 모듈이다. 초록은 표정 기능(안테나·빛나는 눈·머리등·스피커)이고 파랑은 도색한 외피다. 몸통에 통신 보드, 배터리, IMU가 있고 머리에 온보드 PC가 있다. 출처: [arXiv:2501.05204](https://arxiv.org/abs/2501.05204)*

<details markdown="1">
<summary>자세히: BDX의 정책 정식화, 구동기 모델, 애니메이션 엔진, 후속 연구</summary>

**풀려는 문제.** 오락용 다리 로봇은 넘어지지 않는 것만으로 부족하다. 관객에게 그럴듯한 성격이 보여야 하고, 애니메이터의 의도가 동작에 남아야 한다.
애니메이션 도구에는 물리가 없어 그대로 옮기면 실물이 넘어진다. 모델 기반 최적화로 기준 동작을 실현 가능하게 다듬어도, 밀렸을 때 동작과 접촉 순서를 실시간으로 함께 다시 짜기는 어렵다.

**정책의 입력과 출력.** 경로 프레임을 $\mathcal P$, 몸통 프레임을 $\mathcal T$로 쓴다.

$$ a_t \sim \pi(a_t \mid s_t, \phi_t, g_t), \qquad s_t = \big(p^{\mathcal P}_t,\ \theta^{\mathcal P}_t,\ v^{\mathcal T}_t,\ \omega^{\mathcal T}_t,\ q_t,\ \dot q_t,\ a_{t-1},\ a_{t-2}\big) $$

위상 $\phi_t$는 그대로 넣지 않는다. 걷기는 첫째와 둘째 조화 성분($k = 1, 2$의 사인과 코사인)으로, 짧은 연기는 가우시안 기저 50개로 바꾼다. 둘째 조화 성분은 걸음 주기의 두 배로 까딱이는 머리를 배우기 쉽게 한다.
행동은 PD 관절 목표이고, 측정 관절 위치 둘레의 최대 편차로 자른다. 편차는 최대 토크를 낼 수 있을 만큼 크게 잡는다.

**경로 프레임.** 서 있을 때는 두 발 가운데로 천천히 수렴하고, 걸을 때는 명령 경로 속도를 적분한다. 모든 기준 동작은 이 프레임 좌표로 저장한다.
프레임은 몸통에서 정한 거리 이상 떨어지지 않게 투영한다. 그래서 정책을 바꿔도 기준이 튀지 않고, 로봇이 밀려도 기준이 로봇에서 멀어지지 않는다.
걷기 기준은 애니메이터가 속도별로 만든 걸음 표본을 절차적으로 섞어 만든다(같은 팀의 양식화된 걸음 설계 도구, SIGGRAPH 2024).

**보상(표 I).** 모방 항은 지수형이다. 몸통 xy 위치 $\exp(-200\lVert\cdot\rVert^2)$, 자세 $\exp(-20\lVert\cdot\rVert^2)$, 선속도 $\exp(-8\lVert\cdot\rVert^2)$, 각속도 $\exp(-2\lVert\cdot\rVert^2)$이다.
다리 관절 위치는 가중 15, 목 관절 위치는 가중 100의 제곱 벌점이다. 발 접촉 상태가 기준과 같으면 보상하고, 생존 보상(가중 20)이 학습 초반에 일찍 끝내는 쪽을 막는다.
점프와 흥분 동작은 특정 위상 구간의 가중을 키웠다. 그러지 않으면 정책이 발끝을 땅에 붙인 채 점프를 흉내 낸다.

**학습(부록 A).** 정책마다 PPO 10만 반복이고, RTX 4090 한 장에서 약 2일이 걸린다. 1,500 반복(30분)이면 대략의 동작을 미리 볼 수 있다.
배치는 환경 8,192개 × 24스텝이고, 할인은 0.99, GAE(generalized advantage estimation)는 0.95다. 적응 학습률(목표 KL 0.01)은 legged_gym을 따랐다. 정책과 critic은 각각 512 × 3 ELU MLP이고, critic은 잡음 없는 상태와 마찰 계수를 특권 정보로 본다.
외란은 세 종류다. 골반에 주는 수평 90–150 N 힘(0.1 s, 12–15 s 간격)이 가장 크고, 1,500 반복에 걸쳐 키운다. 걷기 정책은 지형도 무작위로 바꾼다.

**구동기 모델(부록 B).** 구동기를 하나씩 시험대에 올려 출력 토크를 재고 파라미터를 맞췄다(표 VI). 다리의 준직접 구동기는 Unitree A1(최대 34 N·m)과 Go1(23.7 N·m) 모듈이다. 머리는 Dynamixel XH540-V150(4.8 N·m)이다.

$$ \tau = \operatorname{clamp}_{[\underline\tau(\dot q),\ \overline\tau(\dot q)]}\big(k_P(a - \tilde q) - k_D\,\dot q\big) - \big(\mu_s \tanh(\dot q/\dot q_s) + \mu_d\,\dot q\big), \qquad \tilde q = q + \epsilon_q $$

토크 상한은 정한 속도까지 $\tau_{\max}$이고, 그 뒤 직선으로 줄어 $\dot q_{\max}$에서 0이 된다. 측정 위치에는 백래시 $0.5\,b\tanh(\tau_m/\tau_b)$와 속도에 비례하는 잡음을 더한다.
엔코더 오프셋 $\epsilon_q$(최대 0.02 rad)와 백래시 $b$는 에피소드마다 뽑고, 반사 관성(armature)은 최대 20% 흔든다. 파라미터는 실험에서 관찰한 범위 안에서만 무작위화한다. 이 식에는 명령 지연 항이 없다.

**애니메이션 엔진.** 표정 기능과 소리는 동역학에 영향이 없어 정책 밖에서 열린 루프로 돈다. 배경 애니메이션, 버튼으로 부른 클립, 조이스틱 입력의 세 층을 차례로 겹친다.
걷는 속도가 빨라질수록 안테나가 뒤로 눕고 눈이 가늘어져 힘든 모습을 낸다. 걷기로 들어갈 때는 회전 방향 쪽 발부터 딛고, 걷기에서 나올 때는 다음 양발 지지까지 전환을 늦춘다.

![Design and Control of a Bipedal Robotic Character Fig. 6](https://arxiv.org/html/2501.05204v1/figures/standing_controls.jpg)
*그림 — Design and Control of a Bipedal Robotic Character (Fig. 6): 서 있을 때의 조이스틱 명령이다. 왼쪽 막대(자세 제어)는 시선을 고정한 채 몸통만 움직이고, 오른쪽 막대(시선 제어)는 주로 머리를 돌리되 범위를 넓히려고 몸통 회전을 더한다. 출처: [arXiv:2501.05204](https://arxiv.org/abs/2501.05204)*

**결과.**
- 걷기 최대 속도는 전진 0.7 m/s, 옆 0.4 m/s, 회전 1.8 rad/s다. 측정 속도가 명령을 가깝게 따른다(원문 그림 7).
- 관절 위치 평균 절대 오차(표 III)는 서기 0.035 rad, 걷기 0.123 rad, 짧은 연기 넷 0.027–0.043 rad다.
- 점프에서 무릎과 목 구동기가 속도에 따라 줄어드는 토크 한계에 닿는다(원문 그림 8).
- 집필 시점까지 최대 세 대를 함께 쓴 공개 시연에서 약 10시간 동안 한 번도 넘어지지 않았다.

**후속 연구(같은 팀).** 추종 정책 VMP(SCA 2024)와 위의 걸음 설계 도구가 아래 연구의 공통 부품이다.

| 연구 | 발표 | 무엇 |
|---|---|---|
| RobotMDM | SIGGRAPH Asia 2024 | 추종 정책의 기대 보상을 예측하는 critic으로 동작 diffusion을 미세 조정(이 소절) |
| 조종자 모방 자율 상호작용([arXiv:2504.02724](https://arxiv.org/abs/2504.02724)) | IROS 2025 | BDX 플랫폼에서 조종자의 연속 명령(diffusion)과 이산 명령(분류기)을 transformer 하나로 학습. 데이터는 한 시간이 안 되고, 사용자 20명이 자율과 조종을 거의 가르지 못했다(정답률 55%, 54%) |
| AMOR([arXiv:2505.23708](https://arxiv.org/abs/2505.23708)) | SIGGRAPH 2025 | 보상 가중치 벡터를 입력으로 받는 정책 하나가 보상들의 Pareto 전선을 덮는다. 학습 뒤 실물 20자유도 두 발 로봇에서 가중치를 골라, 고정 가중치 정책(VMP)이 못 하던 두 번 도는 피루엣을 했다 |
| Olaf | RA-L 2026 | 구동기 온도와 발소리를 보상으로 다룬다(이 소절) |
| Kamino([arXiv:2603.16536](https://arxiv.org/abs/2603.16536)) | arXiv 2026-03 | 닫힌 기구 사슬을 트리로 근사하지 않고 비선형 상보성 문제로 푸는 GPU 다물체 솔버. Newton(시뮬레이션 S.1.2)에 통합됐고, 기구 고리 여섯 개가 겹친 두 발 로봇 DR Legs의 보행 정책을 GPU 한 장의 환경 4,096개로 학습했다 |

같은 팀의 Grandia와 Bächer는 RSL과 지도 인코더 논문 AME-1(Science Robotics 2025)도 함께 냈다(이 소절의 AME-2 카드).

**한계.** 저자가 밝힌 것: 동작마다 정책을 나누면 정밀하지만, 짧은 연기가 늘수록 학습 부담이 커진다. 관객은 로봇이 보고 듣는다고 여겼고, 조종자가 보이면 몰입이 깨진다는 의견도 있었다.
우리가 보기에: 로봇에는 지각이 없다. 평지와 작은 장애물만 다루고, 정량 결과는 관절 오차와 속도 추종뿐이다. 10시간 무낙상은 조건이 적히지 않은 운용 기록이다.

**travplan에 주는 것.**
- **명령을 전 범위에서 뽑는다.** 학습 Controller(TP-0128)는 Planner D가 낼 수 있는 기준 궤적 전체를 학습 분포로 덮어야 한다. Planner D 쪽에서도 조건(route subgoal과 현재 속도)이 시연 분포 밖에서 쓰이므로, DAgger(TP-0075)에서 조건을 넓게 흔드는 것이 같은 처방이다.
- **식별한 범위 안에서만 흔든다.** 구동기를 재고 그 범위 안에서만 무작위화한 것은 Flexion 선언문, PACE와 같은 원칙이다. travplan에서는 plant의 지연과 조향 한계를 실물로 잰 뒤(TP-0035) 그 둘레만 흔든다.
- **기준을 로봇에 묶는 장치는 필요 없다.** 경로 프레임은 정책 전환과 외란 뒤에 기준이 튀지 않게 한다. travplan은 0.1 s마다 다시 계획해 기준이 늘 로봇 위치에서 다시 시작한다. 그 대가로 추종이 쉬워지는 함정은 B.14.2 DTC 토글에 있다.

</details>

**RobotMDM — 추종 정책이 따라갈 수 있는 동작만 내도록, 추종 결과를 예측하는 critic으로 동작 diffusion을 미세 조정했다**([SIGGRAPH Asia 2024](https://doi.org/10.1145/3680528.3687626), Serifi·Grandia·Knoop·Gross·Bächer, Disney Research(ETH Zürich 공저), [Disney Research 페이지](https://la.disneyresearch.com/publication/robot-motion-diffusion-model-motion-generation-for-robotic-characters/)).
문장으로 동작을 만드는 diffusion(MDM, motion diffusion model)은 물리를 모른다. 그대로 로봇에 주면 떠 있거나, 발이 미끄러지거나, 몸이 겹치거나, 균형을 잃는 동작이 나온다.
저자들은 먼저 추종 정책(VMP)을 고정하고, 동작 창 $m$만 보고 그 정책의 할인 누적 보상을 예측하는 critic $v_\theta(m)$를 학습한다. 상태를 보지 않는 critic이라 동작 하나에 매기는 미분 가능한 실현 가능성 점수가 된다. 그다음 diffusion 손실에 이 점수를 더해 40만 스텝(약 12시간) 미세 조정한다.

$$ \mathcal L_{\text{RobotMDM}} = \mathcal L_{\text{MDM}} - \beta \sum_{t} v_\theta(m_t), \qquad \beta = 0.001 $$

로봇은 20자유도, 0.84 m, 16.2 kg의 두 발 캐릭터이고 다리는 Unitree A1 구동기다. critic 값을 동작 전체에 누적한 Realism은 MDM 8.730에서 9.562로 올랐다(표 2).
문장 일치(R-Precision 상위 3)는 0.680 대 0.684, FID(Fréchet inception distance)는 0.415 대 0.472로 비슷했다. 의자 없이 앉는 동작은 쪼그려 앉기로, 지나친 발차기는 균형 잡힌 발차기로 바뀌었다. 생성에 드는 계산은 MDM과 같다.

**travplan에 주는 의미.** Planner D와 MPPI의 관계가 RobotMDM과 추종 정책의 관계와 같다. 생성기가 낸 궤적을 아래 층이 실제로 따라갈 수 있어야 한다.
RL 후학습(TP-0066)은 후보를 GT 지도에서 채점하고 그 점수를 가중치로 쓴다. RobotMDM은 채점기 자체를 작은 망으로 학습해 미분 가능한 손실로 쓴다.
RL 후학습은 라운드마다 상태 약 4,100–4,400개에서 후보 16개씩을 채점한다(B.15.3). 이 상태·후보·점수로 critic을 학습하면 flow matching 손실에 더하거나 Planner D 선택기의 점수로 쓸 수 있다. B.14.6이 제안한 실패 확률 머리와 같은 자리다.

![RobotMDM Fig. 1](https://la.disneyresearch.com/wp-content/uploads/image-12.png)
*그림 — RobotMDM (Fig. 1): 'a person who performed a right-handed uppercut'이라는 문장으로 만든 동작을 위의 시뮬레이션(초록)과 아래의 실물 두 발 로봇이 같은 순서로 수행한다. 출처: [Disney Research](https://la.disneyresearch.com/publication/robot-motion-diffusion-model-motion-generation-for-robotic-characters/)*

**Olaf — 만화 캐릭터를 걷게 하려고 구동기 온도와 발소리를 보상에 넣었다**([arXiv:2512.16705](https://arxiv.org/abs/2512.16705), Müller·Knoop(공동 1저자)·Mylonopoulos·Serifi·Hopkins·Grandia·Bächer, Disney Research Imagineering, [RA-L 11(6) 2026](https://doi.org/10.1109/LRA.2026.3685938), [Disney Research 페이지](https://la.disneyresearch.com/publication/olaf-bringing-an-animated-character-to-life-in-the-physical-world/)).
BDX의 경로 프레임과 정책 구조를 이어받고, 캐릭터가 로봇답지 않아 생긴 문제 셋을 풀었다. 키 88.7 cm(머리카락 제외), 무게 14.9 kg, 25자유도다.
첫째, 발이 몸 아래 눈덩이처럼 보이도록 비대칭 6자유도 다리 둘을 부드러운 폼 치마 밑에 숨겼다. 둘째, 무거운 머리를 가는 목의 작은 구동기가 받쳐 과열된다.
그래서 구동기 온도 $T$를 관측에 넣고, 시뮬레이션에서 1차 열 모델 $\dot T = -\alpha(T - T_{\text{amb}}) + \beta\tau^2$로 온도를 굴린다. 보상은 제어 장벽 함수(CBF, control barrier function) 조건 $-\dot T + \gamma_T(T_{\max} - T) \ge 0$의 위반량을 벌한다.
셋째, 딱딱한 발소리가 캐릭터를 깨므로 발의 수직 속도 변화를 벌한다.
열 보상이 없으면 목 pitch 구동기가 40 s 만에 100 °C에 닿아 실험을 멈췄다. 열 보상이 있으면 같은 동작을 1시간 돌려 마지막 1분 평균 77.3 °C(상한 80 °C)에 머물렀다. 발소리 보상은 5분 주행의 평균 음량을 13.5 dB 낮췄다.
Isaac Sim에서 환경 8,192개, RTX 4090 한 장으로 10만 반복(약 2일) 학습했다. Disney는 2025-11-24 이 로봇을 공개하며 Disneyland Paris의 World of Frozen 쇼에 내보낸다고 밝혔다([Disney Parks Blog](https://disneyparksblog.com/disney-experiences/robotic-olaf-marks-new-era-of-disney-innovation/)).

**travplan에 주는 의미.** 느리게 변하는 한계를 RL에서 다루는 형식이 쓸모 있다. 한계와 관련된 상태(온도)를 관측에 넣고, 한계를 넘은 순간이 아니라 한계로 다가가는 속도(CBF 조건)를 벌한다.
travplan에는 온도 제약이 없지만 치명 셀까지의 거리에 같은 형식을 쓸 수 있다. 지금 RL 후학습(TP-0066)은 치명 후보를 채점에서 벌한다. 거리 $h$에 대해 $\dot h + \gamma h \ge 0$의 위반을 벌하면, 경계로 빠르게 다가가는 계획을 닿기 전에 벌한다.
acados NMPC는 같은 형식의 이산 CBF 감쇠($\gamma = 0.2$)를 벌점 큰 soft 제약 행으로 쓴다(TP-0093, MPC 문서 M.3.10). 제약을 hard로 두면 노드 1이 그 하한을 지킬 수 없어 감쇠를 끈다. RL 보상과 NMPC 제약의 결과를 같은 장면에서 맞댈 수 있다.

![Olaf Fig. 1](https://arxiv.org/html/2512.16705v2/figures/olaf_robot.jpg)
*그림 — Olaf (Fig. 1): 'FROZEN' 간판이 걸린 시계탑 건물 앞의 Olaf 로봇이다. 본문은 늘어나는 천 코스튬이 기계를 덮고, 다리는 아래쪽 눈덩이 모양의 폼 치마 안에 있다고 적는다. 출처: [arXiv:2512.16705](https://arxiv.org/abs/2512.16705)*

<details markdown="1">
<summary>자세히: Olaf의 기구, 보상 식, 수치</summary>

**기구.** 25자유도 가운데 다리가 12, 어깨가 4, 목이 3이고, 나머지 6은 턱·눈썹·눈이다. 한 다리는 뒤집어 달아서, 다리가 yaw로 돌 때 두 hip roll 구동기와 두 무릎이 부딪히지 않는다.
어깨는 몸통 안 구동기가 구면 5절 링크로 움직이고, 위턱과 눈 pitch·눈꺼풀은 4절 링크로 원격 구동한다. 팔·코·단추·눈썹·머리카락은 자석으로 붙어 넘어질 때 떨어진다. 온보드 컴퓨터는 셋이다.

**보상.** 모방과 정규화 항의 형태는 BDX와 같고, 가중치는 표 III에서 다시 정했다(목 관절 위치 가중은 BDX 100, Olaf 40). 여기에 한계와 충격 항을 더했다.

$$ r_T = -\big\lVert \min\big(-\dot T_n + \gamma_T (T_{\max} - T_n),\ 0\big)\big\rVert_1, \qquad r_{\text{impact}} = -\sum_{i \in \{L, R\}} \min\big(\Delta v_{i,z}^2,\ \Delta v_{\max}^2\big) $$

관절 한계도 같은 CBF 형식으로 벌한다(여유 $q_m = 0.1$ rad, $\gamma_q = 20$). 두 발이 부딪히면 벌점을 준다. 충격 항은 물리 엔진의 접촉 해결이 큰 속도 변화를 내 critic을 흔들지 않도록 포화시켰다.
열 모델은 20분 기록으로 맞췄다($\alpha = 0.038$, $\beta = 0.377$, $T_{\text{amb}} = 43.94$). $T_{\max}$는 80 °C, 관측과 보상의 온도는 70–85 °C로 자르고, $\gamma_T = 0.312$를 쓴다.

**결과.** 관절 추종 평균 절대 오차는 서기 3.87° ± 2.40°, 걷기 4.02° ± 2.01°다(제어 입력 전 범위, 각 5분). 열 모델은 처음 보는 10분 궤적에서 평균 1.87 °C 틀렸다.
열 보상을 쓴 정책은 상한에 가까워지면 머리를 수평 쪽으로 옮겨 토크를 줄였고, 1시간 실험의 마지막 1분 관절 추종 오차는 0.14 rad였다.

![Olaf Fig. 3](https://arxiv.org/html/2512.16705v2/figures/olaf_section_view_v2.png)
*그림 — Olaf (Fig. 3): 외피와 치마를 잘라 낸 단면이다. 노랑은 구동기(Unitree 8010-6·4010-25와 Dynamixel)이고 하늘색은 부드러운 PU 폼이다. 보라는 연산기(Jetson·Aaeon·Raspberry Pi)다. 오른쪽에 눈, 턱, 어깨 링크를 확대했다. 출처: [arXiv:2512.16705](https://arxiv.org/abs/2512.16705)*

**한계.** 저자가 밝힌 것: 열 모델은 마찰열과 구동기 하우징이 서서히 데워지는 효과를 담지 않는다. 코스튬과 다리 사이의 힘은 무작위 외란으로만 다뤘다.
우리가 보기에: 공원 운용의 시간과 실패 기록은 공개되지 않았다.

</details>

**Resilient Legged Local Navigation — 인식 실패를 보이지 않는 장애물과 구덩이로 모델링하고, 망가진 지도를 받는 RL 로컬 내비 정책이 부딪힘과 헛디딤에 반응하게 했다**([arXiv:2310.03581](https://arxiv.org/abs/2310.03581), Jin·C. Zhang(공동 1저자)·Frey·Rudin·Mattamala·Cadena·Hutter, ETH RSL(Oxford·MPI-IS 공저), [ICRA 2024](https://doi.org/10.1109/ICRA57147.2024.10611254)).
어둠·비·안개, 투명한 물체, 가려진 구덩이 때문에 지도에 나타나지 않는 장애물과 구덩이를 이 논문은 '인식 실패'라고 부른다. 지도를 믿고 경로를 짜는 고전 로컬 Planner는 보이지 않는 장애물 앞에서 멈춘다.
상위 내비 정책은 PPO로 학습해 속도 명령을 내고, 아래 보행은 Miki 2022(B.14.2)의 정책을 그대로 쓴다. 정책 입력에는 elevation_mapping_cupy 방식의 traversability 지도(로봇 둘레 3 m를 12 cm 격자로)뿐 아니라 보행 층의 높이 스캔 208점, 관절 토크 이력, 몸통 가속도 이력이 들어간다. 그래서 몸 여러 부위의 부딪힘과 발의 헛디딤을 느낀다.
학습 때 장애물과 구덩이의 절반을 지도에서 지웠다. actor는 망가진 지도와 LSTM 기억을 보고, critic은 참값 지도와 외력을 본다. actor의 LSTM 출력을 critic의 잠재 특징 쪽으로 끌어당기는 정규화가 성능에 결정적이었다.
시뮬레이션에서 장애물이 전혀 보이지 않을 때(가시도 0%) 성공률은 이 정책 84.0%, 고전 Planner 53%, 가시도 100%로 학습한 Oracle 33.3%였다. 구덩이는 각각 93.0%, 57%, 57.3%다.
실물 ANYmal C는 인식을 끈 채 장애물에 부딪힌 뒤 옆으로 비켜 목표에 갔고, 보이지 않는 구덩이에 한 발이 빠지면 옆으로 끌어내 회복했다. 추론은 CPU에서 10 ms 아래다.
같은 해 RSL의 Miki 외([ICRA 2024](https://doi.org/10.1109/ICRA57147.2024.10610271), [arXiv:2403.00187](https://arxiv.org/abs/2403.00187))는 3D 부피 표현을 보는 상위 정책과 6D 명령을 따르는 하위 정책으로 오버행 밑과 좁은 공간을 지나게 했다. travplan이 알려진 한계로 적은 '오버행 미표현'에 대한 RSL의 답이다.

**travplan에 주는 의미.** 이 논문의 인식 실패는 travplan의 가림 실패와 같은 종류다. L0 가림(TP-0031)을 켜면 포트홀 둘레에서 실패가 났다(36–38/40).
travplan은 지도 쪽 규칙인 그림자 상한과 깊이 prior(TP-0044·TP-0047)로 40/40을 되찾았다.
이 논문은 지도를 고치지 않고, 정책이 부딪힘과 헛디딤을 느껴 반응하게 했다. 스워브 바퀴는 포트홀에 빠지는 순간이 실패라서 반응형 회복을 그대로 쓸 수는 없다. 옮길 것은 학습과 평가의 설계다.
첫째, 가시도 100%로 학습한 Oracle은 0% 가시도의 장애물에서 33.3%로 무너졌다. 실패를 학습 중에 보여 주지 않으면 대처를 배우지 못한다는 뜻이다.
Planner D의 시연은 참값 높이로 만든 지도를 보고, 지도 가운데 절반쯤에만 원판 모양의 미관측 구역을 무작위로 1–3개 뚫는다. DAgger의 라벨도 참값 지도에서 만든다. RL 후학습(TP-0066)은 가림을 켠 rollout과 끈 rollout을 함께 돌리고, 로봇이 본 belief에서 후보를 뽑아 GT 지도에서 채점한다.
actor는 망가진 지도를, critic은 참값 지도를 보는 이 논문의 비대칭과 같은 구조다. L1 매퍼가 만드는 지도 오차는 아직 어느 단계에도 없고, Planner D를 L1 belief로 다시 배우는 TP-0055가 그 자리다.
둘째, 가시도를 0·50·100%로 나눠 재는 평가는 belief에서 포트홀 일부를 지워 그대로 만들 수 있다.
저자들이 밝힌 한계도 travplan과 겹친다. 정책은 지도의 통과 불가 칸을 늘 피하므로, 인식이 만든 가짜 장애물이 로봇을 세운다. 그림자 깊이 prior의 오탐 점검(TP-0048)이 같은 질문이다.

![Resilient Legged Local Navigation Fig. 1](https://arxiv.org/html/2310.03581v1/figure_first_impression.png)
*그림 — Resilient Legged Local Navigation (Fig. 1): (A) 장애물이 보이면 고전 Planner와 학습 정책 모두 돌아간다. (B) 보이지 않는 장애물 앞에서 고전 Planner는 멈춘다. (C) 학습 정책은 부딪힌 뒤 옆으로 비켜 목표에 닿는다. (D) 인식을 끈 실물 ANYmal C가 같은 동작으로 목표에 간다. 출처: [arXiv:2310.03581](https://arxiv.org/abs/2310.03581)*

**Parkour in the Wild — 전문가 정책 아홉을 깊이 카메라 학생 하나로 증류한 뒤 RL로 미세 조정해, 증류만으로는 못 가던 지형을 간다**([arXiv:2505.11164](https://arxiv.org/abs/2505.11164), Rudin·He·Aurand·Hutter, ETH RSL과 NVIDIA Switzerland, [IJRR 2026](https://doi.org/10.1177/02783649261455067)).
ANYmal Parkour(B.14.2)의 후속이다. 거기서는 상위 정책이 기술 다섯 가운데 하나를 골랐는데, 기술을 아홉으로 늘리자 상위 정책이 일부 기술을 아예 쓰지 않았다. 그래서 학습을 세 단계로 바꿨다.
높이 지도를 보는 전문가 아홉(걷기·오르기·내려가기·점프·탁자·바위 더미·낮은 벽·빔·징검돌)을 지형마다 RL로 따로 학습한다. 깊이 카메라 네 대만 보는 학생 하나로 DAgger 증류를 하고, 그 학생을 RL로 미세 조정하며 수색 구조 훈련장의 3D 스캔 지형을 더한다.
지형마다 시뮬레이션 1,000회의 성공률(표 4)로, 학습에 없던 스캔 지형은 증류 직후 14.9%에서 미세 조정 뒤 94.9%가 됐고 파쿠르 코스는 5.8%에서 98.5%가 됐다. 미세 조정한 정책은 해당 전문가보다 평균 3.1% 높다. 실물 ANYmal D가 처음 보는 잔해 더미와 실내 장애물을 넘었다.
같은 연구실의 Risky Terrains(C. Zhang·Rudin·Hoeller·Hutter, [IROS 2024](https://doi.org/10.1109/IROS58592.2024.10801909), [arXiv:2311.10484](https://arxiv.org/abs/2311.10484))도 징검돌 generalist 정책을 빔·징검돌 specialist로 미세 조정했다. 이 논문이 그것을 인용한다.
그쪽 실물은 참값 지도와 모션 캡처로 돌렸고, 징검돌과 빔에서 최고 2.5 m/s 넘게 달렸다.

**travplan에 주는 의미.** Planner D의 학습 순서(시연·DAgger·RL 후학습)와 같은 구조이고, 새 지형을 더할 때의 처방을 하나 준다.
모든 지형으로 다시 미세 조정한 쪽이 새 지형 하나로만 한 쪽보다 새 지형에서도 높았다. 이때 새 지형 표본은 3%뿐이었다.
travplan의 TP-0138에서는 curb_ramp 레벨 3만으로 돌린 2단계와 모든 지형 레벨 2–3으로 돌린 재시도가 둘 다 26/30이었다(B.15.5). 30 에피소드의 잡음 바닥 안이라 이 처방을 확인하지도 반박하지도 못한다.
안정화 요령은 셋이다. 증류 때 행동 잡음, 줄인 초기 표준편차, 정책을 고정한 critic 사전 학습이다. 마지막 요령은 critic 없는 그룹 상대 이점(GRPO식)을 쓰는 Planner D 후학습에는 해당하지 않는다.

![Parkour in the Wild Fig. 1](https://arxiv.org/html/2505.11164v1/figures/cover.png)
*그림 — Parkour in the Wild (Fig. 1): 정책 하나로 실물 ANYmal D가 콘크리트 잔해와 바위 더미, 풀 비탈, 차량 경사판을 넘는다. 아래 두 줄은 실내 상자와 탁자 장애물이다. 출처: [arXiv:2505.11164](https://arxiv.org/abs/2505.11164)*

<details markdown="1">
<summary>자세히: 증류와 미세 조정의 설정, 깊이 잡음 모델, 결과 표</summary>

**전문가.** ANYmal Parkour의 보행 모듈을 따르고, 위치 기반 명령(정한 시간 안에 목표 위치와 방향, Rudin 2022)을 쓴다. 전문가마다 커리큘럼, 보상, 학습 절차가 따로다.

**학생.** 앞 두 대와 뒤 두 대의 깊이 영상을 영상마다 CNN으로 줄이고, 고유감각과 합쳐 LSTM 2층에 넣는다. LSTM 출력에 고유감각과 명령을 다시 붙여 MLP 3층이 행동을 낸다.
DAgger 수집 때 학생 행동에 가우시안 잡음을 더해 일부 궤적에 과적합하지 않게 했다. 이 잡음은 뒤의 RL 탐색 잡음에도 학생을 미리 익숙하게 한다.

**미세 조정.** 증류한 정책에 그대로 RL을 걸면 성능이 계속 떨어졌다. 행동 잡음에 강한 학생, 줄인 초기 표준편차, 보수적인 하이퍼파라미터, 정책을 고정한 critic 사전 학습으로 이것을 막았다.

**깊이 잡음 모델.** 48 × 32로 렌더링한 시뮬레이션 깊이에 다섯 단계를 건다. 2 m에서 자르고 0.15 m 아래는 비운다. 모서리 둘레 화소를 지우거나 섞고, 천천히 변하는 Perlin 잡음으로 구멍을 낸다. 왼쪽 1–5열을 지우고(스테레오 근거리 사각), 가우시안 흐림을 건다.

**배치.** ANYmal D의 깊이 카메라 여섯 가운데 넷만 쓰고 LiDAR는 쓰지 않는다. 정책은 온보드 CPU에서 50 Hz, 영상은 15 Hz로 갱신한다. 학습 때 카메라마다 지연을 무작위로 넣어, 배치 때 동기화 없이 가장 최근 영상을 넣는다.

**결과(표 4, 지형마다 1,000회, 최대 난이도의 90%).**

| 지형 | 증류 | 미세 조정 | 다시 미세 조정 |
|---|---|---|---|
| 스캔 지형(학습에 없음) | 14.9 | 94.9 | 93.9 |
| 파쿠르 코스(학습에 없음) | 5.8 | 98.5 | 98.7 |
| 징검돌로 내려가기(학습에 없음) | 11.3 | 54.4 | 92.4 |

마지막 열은 '징검돌로 내려가기'를 모든 지형과 함께 다시 미세 조정한 정책이다. 다른 지형의 성공률은 거의 그대로였다. 증류 직후는 전문가 대비 평균 10.4% 낮았다.

**한계.** 저자가 밝힌 것: 징검돌과 빔에서 헛디딘 뒤 회복하는 일이 잦고, 오르내릴 때 무릎을 많이 써 하드웨어가 빨리 닳는다. LSTM의 기억이 짧아, 상자 앞에 몇 초 서 있으면 상자를 잊고 부딪힌다. 깊이 해상도를 높이고 잡음 모델의 영향을 줄이면 동작이 나아질 것으로 본다.
우리가 보기에: 실물 결과는 영상과 사진뿐이고 성공률이 없다.

**travplan에 주는 것.** 미세 조정 뒤 정책이 상자에서 더 멀리 멈추고 몸을 기울여, 다리가 닿기 전에 상자 윗면을 시야에 넣는 행동을 스스로 배웠다. 학습한 정책이 관측을 얻으려고 움직임을 바꾼 예다.
Planner D가 경사로를 지나친 뒤 경사로가 관측 밖으로 나가 실패한 문제(TP-0143, TP-0145)와 같은 축의 문제다. 짧은 기억의 한계는 SRU(B.14.3)가 다룬 주제다.

</details>

**PACE — 들어 올린 로봇의 엔코더 기록 20 s로 관절 동역학 파라미터 몇 개를 맞추면, 동역학 무작위화 없이도 보행 정책이 실물로 옮겨 간다**([arXiv:2509.06342](https://arxiv.org/abs/2509.06342), F. Bjelonic·Tischhauser·Hutter, ETH RSL, [IJRR 2026](https://doi.org/10.1177/02783649261459628), [코드](https://github.com/leggedrobotics/pace-sim2real) Apache-2.0).
PACE(Precise Adaptation through Continuous Evolution)는 RSL의 관절 동역학 맞춤 절차이고, NVIDIA의 보행자 애니메이션 연구 Trace and Pace(B.16.1)와는 다르다.
로봇 몸통을 고정대에 매달고 관절을 넓은 주파수로 흔들어(chirp) 엔코더 궤적만 모은다. 맞추는 것은 관절마다 넷(armature 관성·점성 감쇠·쿨롱 마찰·위치 편향)과 로봇 전체에 하나인 명령 지연이다.
위치 편향은 엔코더 영점 같은 고정 오프셋이다. 토크와 속도의 포화는 맞추지 않고 제조사 값으로 둔다.
시뮬레이션 궤적이 측정과 겹치도록 CMA-ES(covariance matrix adaptation evolution strategy)로 맞추고, 토크 센서는 쓰지 않는다. 로봇 한 대에 공중 데이터 약 20 s면 된다.
주 플랫폼 셋(ANYmal, Tytan, Minimal)에서는 이렇게 맞춘 시뮬레이터로 동역학 무작위화 없이 학습한 blind 보행 정책을 zero-shot으로 올렸다. 같은 절차를 Aibo, NAO, LEVA, GR-1과 로봇 손 둘을 포함한 열 대에 더 적용했다.
ANYmal에서 로봇 기술 파일(URDF)의 값만 쓴 정책은 전진하다 넘어졌고, PACE와 actuator net(B.14.1)은 둘 다 정상 상태 약 0.85 m/s로 걸었다. actuator net은 토크를 잰 데이터 약 4분을 썼다.
전동기 손실 모델을 넣은 4항 보상으로 400 m 트랙에서 ANYmal D의 전체 수송 비용(CoT, cost of transport)이 1.27이었다. 같은 트랙에서 잰 이전 actuator net 기반 ANYmal C 기록 1.86보다 약 32% 낮지만, 하드웨어 세대 차이가 섞인 비교다. 저자들은 PACE가 무작위화의 가치를 없앤다고 주장하지 않고, 둘이 보완 관계라고 적는다.
주 실험 로봇 Tytan은 같은 연구실의 Barry(Valsecchi·Rudin·Nachtigall·Mayer·Tischhauser·Hutter, [RA-L 8(11) 2023](https://doi.org/10.1109/LRA.2023.3313923))를 바탕으로 했다. Barry는 모델에 없는 짐을 90 kg까지 싣고 걷는 사족 로봇이다.

**travplan에 주는 의미.** TP-0035(배달로봇 스워브 모듈 파라미터, 사용자 대기)가 풀리면 쓸 절차다. 다만 travplan plant(`robot/plant.py`)는 관성이 없는 운동학 모델이라 PACE의 항을 그대로 맞출 수 없다.
들어 올린 스워브의 엔코더 기록으로 맞출 수 있는 것은 명령 지연(plant는 지금 1차 지연 0.2 s를 가정한다)과, plant에 항을 하나 더하면 조향 엔코더 영점이다.
조향 속도 한계는 PACE가 포화를 다루듯 사양 값으로 두고, 미끄럼 계수는 지면 접촉이 있어야 해서 공중 데이터로는 맞추지 못한다. armature와 감쇠를 쓰려면 바퀴·조향 축의 동역학을 plant에 먼저 넣어야 한다.
지연을 측정값으로 바꾸면 plant를 아는 MPPI(TP-0150)의 rollout 모델과 GP 잔차(TP-0068)의 명목 모델이 같은 근거 위에 선다. 공동 저자 Tischhauser는 Flexion 공동 창업자이고, Flexion 선언문의 '무작위화보다 보정'과 같은 방향이다.

![PACE Fig. 4](https://arxiv.org/html/2509.06342v2/4_robots_compressed.png)
*그림 — PACE (Fig. 4): 위 줄은 주 실험 로봇 ANYmal, Tytan, Minimal이다. 아래 두 줄은 같은 절차로 파라미터를 맞춰 움직인 Aibo·NAO·ALMA·Spacehopper·LEVA·Magnecko v2와 v1·GR-1이다. 출처: [arXiv:2509.06342](https://arxiv.org/abs/2509.06342)*

**AME-2 — 높이 지도에서 발 디딜 곳과 지형의 성격을 주의(attention)로 골라 읽고, 지도는 칸마다 분산을 함께 낸다**([arXiv:2601.08485](https://arxiv.org/abs/2601.08485), 원제 "Agile and Generalized Legged Locomotion via Attention-Based Neural Map Encoding", arXiv에서 이 이름으로 바꾸고 AME-2는 옛 이름으로 적었다, [프로젝트 페이지](https://sites.google.com/leggedrobotics.com/ame-2), C. Zhang·Klemm·F. Yang·Hutter, ETH RSL, arXiv 표기 IEEE T-RO 조건부 채택; 전작 AME-1 "Attention-based map encoding for learning generalized legged locomotion" [Science Robotics 10(105) 2025](https://doi.org/10.1126/scirobotics.adv3604), He·C. Zhang·Jenelten·Grandia·Bächer·Hutter, ETH RSL과 Disney Research Zurich, [arXiv:2506.09588](https://arxiv.org/abs/2506.09588)).
보행 정책 하나가 학습에 없던 지형까지 가도록 만드는 지도 인코더와 지도 파이프라인이다. 인코더는 로봇 중심 높이 지도에서 국소 특징과 전역 특징을 따로 뽑는다. 국소 주의는 다음 발 디딤과 무릎 지지 자리에 모이고, 전역 특징은 지형 종류를 말해 주는 몇 점에 모인다(원문 그림 15).
지도는 깊이 점을 국소 격자에 투영하고(칸마다 최대 높이), 작은 U-Net이 칸마다 높이와 로그 분산을 예측한다. 이것을 전역 지도에 합칠 때 베이즈 융합 대신 확률적 승자 독식(probabilistic winner-take-all)을 쓴다. 같은 예측이 반복될 뿐인 칸에서 분산이 줄지 않게 하려는 것이다.
교사(참값 지도)와 학생(신경 지도)의 두 단계로 ANYmal D와 두 발 로봇 LimX TRON1을 학습했다. 표 II에서 ANYmal D는 1 m를 오르내리고, TRON1은 0.48 m를 오르고 0.88 m를 내려간다. 학습에 없던 파쿠르 코스를 최대 2 m/s로 지났다.
같은 연구실의 구름사다리 휴머노이드(Ongan·C. Zhang 외, [arXiv:2608.29769](https://arxiv.org/abs/2608.29769))는 이 인코더를 머리 LiDAR의 원시 스캔에 맞게 고쳐 썼다. EngineAI PM01이 막대 배치 셋에 걸쳐 15회 중 14회 뛰어올라 매달려 건너고 내려왔고, 같은 인식 구조의 다른 정책은 2 cm 굵기의 머리 위 장애물 밑을 숙여 지났다.

**travplan에 주는 의미.** 가장 직접 닿는 곳은 TravMap σ다. 인식 문서 A.13.13(TP-0054)에서 L1 매퍼의 높이 분산은 틀린 cost 칸을 약하게만 가려냈고(AUROC 0.67), 오차의 주된 원인은 모서리 칸에서 턱의 위아래가 섞이는 것이었다.
AME-2의 융합 규칙은 다른 축의 과신을 다룬다. 칼만식 융합은 같은 값을 거듭 보면 분산이 줄어, 늘 같은 쪽으로 틀린 칸까지 확신하게 된다.
승자 독식 규칙은 새 분산을 직전 분산의 0.5배 아래로 내리지 않고, 1.5배를 넘는 갱신은 버리되 표준편차 0.2 m 아래면 받는다. 이 규칙을 L1 매퍼의 융합(`perception/emap_mapper.py`가 감싼 elevation_mapping_cupy 커널)에 넣어 볼 수 있다. A.13.13 설정에서 모서리 칸의 과신($z^2$)이 주는지 재는 후보다.
다만 매퍼 분산이 오차 순위를 맞히지 못한 원인(모서리 섞임 항이 없음)은 이 규칙으로 풀리지 않는다. 원문 그림 19는 elevation_mapping_cupy의 가림 결측이 보행을 떨어뜨린 예를 보인다. travplan L1과 같은 코어다.

![AME-2 Fig. 1](https://arxiv.org/html/2601.08485v3/figs/fig1_compress.png)
*그림 — AME-2 (Fig. 1): 온보드 센서와 연산만으로 ANYmal D(빨강)와 두 발 로봇 TRON1(검정)이 지형을 넘는 장면들이다. 상자 사이 틈·징검돌·기운 팔레트·계단·상자 오르내리기가 있다. 출처: [arXiv:2601.08485](https://arxiv.org/abs/2601.08485)*

<details markdown="1">
<summary>자세히: 승자 독식 지도 융합과 지도 모델의 손실</summary>

**융합.** 칸마다 새 예측 $(h_t, \sigma_t^2)$와 지도의 값 $(h_{\text{prior}}, \sigma_{\text{prior}}^2)$가 있을 때, 새 분산을 아래로 묶고 이길 확률을 정밀도로 정한다.

$$ \hat\sigma_t^2 = \max\big(\sigma_t^2,\ 0.5\,\sigma_{\text{prior}}^2\big), \qquad p_{\text{win}} = \frac{\hat\sigma_t^{-2}}{\hat\sigma_t^{-2} + \sigma_{\text{prior}}^{-2}} $$

갱신은 $\hat\sigma_t^2 < 1.5\,\sigma_{\text{prior}}^2$이거나 $\hat\sigma_t^2 < 0.2^2$일 때만 유효하다. 유효하면 $\xi \sim \mathcal U[0, 1]$을 뽑아 $\xi < p_{\text{win}}$일 때 새 값으로 바꾼다.
그래서 같은 가림 칸의 불확실성은 같은 예측이 반복돼도 줄지 않고, 일관되지 않은 과신 예측은 칸을 차지하지 못하며, 확신 높은 새 측정은 바뀐 지형을 바로 반영한다.

**지도 모델 학습.** 높이와 분산을 β-NLL 손실($\beta = 0.5$)로 학습한다. 음의 로그 우도(NLL)를 그대로 쓰면 어려운 표본에서 분산을 키워 손실을 쉽게 줄이는데, 아래 식의 가중이 그쪽을 막는다.

$$ L_{0.5} = \mathbb E\Big[\operatorname{sg}\big[\hat\sigma(X)\big]\Big(\tfrac12\log\hat\sigma^2(X) + \frac{(Y - \hat\mu(X))^2}{2\hat\sigma^2(X)}\Big)\Big] $$

$\operatorname{sg}$는 기울기 멈춤이다. 평지 표본이 배치를 지배하지 않게 표본마다 총변동(total variation)으로 가중한다. 입력은 무작위 메시에서 Warp 광선 추적으로 뽑은 국소 격자이고, RTX 4090 한 장에서 초당 수십만 프레임을 만든다.
잡음·테두리 자르기·무작위 센서 자세의 가림·높이 자르기·빠진 점과 이상치를 섞어 입력을 망가뜨린다.

**travplan에 주는 것.** travplan은 L0 가림(TP-0031)으로 생긴 미관측 칸을 그림자 상한과 깊이 prior(TP-0044·TP-0047)라는 규칙으로 채운다. 이 논문은 같은 일을 학습한 예측과 분산으로 하고, 반복 예측으로 분산이 줄지 않게 융합 규칙을 바꿨다.
지금 travplan은 매퍼 분산을 σ로 쓰지 않고 이진 σ를 기본값으로 둔다(TP-0054). 위의 규칙은 그 결정을 바꿀 근거가 아니라, 매퍼 분산을 다시 시험할 때의 후보 하나다.

</details>

**Watch Your Step — 지도를 보지 않는 작은 망이 다음 발 디딤 둘을 예측하고, 정책은 높이 지도에서 그 두 곳의 7 × 7 조각만 본다**([arXiv:2610.29612](https://arxiv.org/abs/2610.29612), Heyrman·C. Li·Dadiotis·Hutter, ETH RSL과 ETH AI Center, 2026-10-21 공개, IEEE 투고; [프로젝트 페이지](https://leggedrobotics.github.io/watch-your-step/), [영상](https://www.youtube.com/watch?v=3bLU6_OPv6s), [코드](https://github.com/leggedrobotics/foothold-prediction-model) MIT).
Unitree G1(29자유도)의 인식 보행 정책이 보는 지형을 693칸에서 102개 값으로 줄였다. 전체 높이 지도는 몸체 기준 1.6 m × 1.0 m를 5 cm 칸(33 × 21)으로 나눈 것이다.
줄이는 일은 FPM(foothold prediction model)이 맡는다. FPM은 은닉층 둘(128, 128)의 MLP이고, 고유감각 70차원만 받아 다음 발 디딤 둘의 평면 위치를 몸체 좌표로 낸다.
입력은 몸체 속도·각속도·중력 방향·속도 명령·관절각·관절 속도다. 높이 지도도, 자기 직전 출력도 보지 않는다.
정책은 두 예측 위치 둘레의 7 × 7 조각과 예측 좌표만 받는다. 조각 하나는 0.35 m 정사각이고, G1의 발 길이는 0.208 m다. 전체 지도는 학습 때 critic만 본다.
FPM과 정책은 번갈아 학습한다. 처음 500 iteration은 발 디딤을 몸체 바로 아래로 고정하고 걷기부터 배운다.
그 뒤에는 500 iteration마다 현재 정책을 굴려 전이 50만 개를 모으고, 실제 착지 위치를 라벨로 FPM을 처음부터 다시 맞춘다. 미세 조정하지 않는 이유는 학습 초기의 불안한 걸음새를 물려받지 않게 하려는 것이다.

결과는 세 가지다. 첫째, 학습이 빠르다. 지형 커리큘럼 레벨 5에 7.5k iteration에 닿아, 전체 지도를 보는 MLP(HM, 26.1k)보다 3.5배, 주의 인코더 기준선 AME2(20.0k)보다 2.7배 빠르다.
AME2는 이 소절 AME-2 카드의 인코더를 본뜬 기준선이다. 정책 갱신 한 번에 GPU 넷에서 6.3 s가 걸렸고, FPM은 GPU 하나에서 0.55 s였다.
둘째, 디딜 곳이 드문 지형에서 강하다. 1.3 m 폭 복도 시험의 드문 디딤 지형(징검돌 등)에서 74.2%로, AME2 71.7%와 HM 42.7%를 앞선다(표 II).
셋째, 실물 G1에 그대로 옮겨졌다. 학습에 없던 0.55 m 틈과 0.6 m 낙차를 넘었고, 야외 18단 계단을 올랐다. 틈과 낙차 앞에서는 보상하지 않은 감속과 몸 낮추기가 나타났다.
성능을 가른 것은 보는 높이의 수가 아니라 위치다. 같은 수 이상의 높이를 현재 발 둘레(Wild, Miki 2022의 원형 스캔)나 명령 방향 앞(Naive, 200칸)에서 뽑은 기준선은 전체 지도(HM)보다도 나빴다.

**travplan에 주는 의미.** 학습 Controller `TinyPolicy`(TP-0128)의 지형 관측은 이 논문의 Naive와 같은 모양이다. 로봇 앞 0–2.4 m, 좌우 ±0.6 m의 고정 7 × 5 격자에서 belief cost를 읽고, Naive와 달리 속도에 따라 옮기지도 않는다(`travplan/control/tiny_policy.py`).
논문에서 Naive는 거의 모든 열에서 가장 나빴다(학습 지형 77.6%, 학습 밖 지형 71.8%). 바퀴 로봇에서 발 디딤에 해당하는 것은 곧 지날 바닥이다.
`TinyPolicy`는 경로 앞 네 점(0.5·1·2·3 m)을 이미 받는다. 그래서 고정 격자 대신 그 네 점 둘레의 작은 조각을 읽는 변형은 관측 크기를 늘리지 않고 시험할 수 있다. 관측을 바꾸면 Playground의 `js/policy.js`도 함께 고친다.
그대로 가져오면 안 되는 점도 있다. 저자들이 밝혔듯 이 방식은 밟지 않을 지형을 모두 버려서, 옆에서 다가오는 장애물은 조각에 늦게 들어오거나 아예 들어오지 않는다.
travplan의 보행자는 옆에서 다가온다(TP-0154, 720 중 충돌 8건). 정적 지형 채널만 거르고 동적 장애물은 넓은 시야로 따로 받는 구성이 출발점이다.
학습 절차도 참고할 만하다. 관측이 정책 자신의 걸음에 따라 바뀌므로 예측기를 정책의 최신 rollout에 다시 맞춰야 한다. 이 소절이 모은 '생성기와 추종기를 서로에게 맞춰 학습하는 절차'의 또 다른 예다.
우리 재현(G1, Isaac Lab 3.0 + Newton, 4000 iteration)은 작업 기록 B.15.7(TP-0175)에 있다. 이 짧은 학습에서는 FPM의 학습 속도 이점이 보이지 않았다. 드문 디딤 지형 성적은 지형마다 앞선 쪽이 달랐고, 한 판이라 방향을 정하지 못했다.

![Watch Your Step Fig. 2](https://arxiv.org/html/2610.29612v1/main_method.png)
*그림 — Watch Your Step (Fig. 2): 방법 개요다. 정책은 FPM이 예측한 발 디딤 둘레로 거른 높이 지도를 보고 속도 명령을 따른다. 500 iteration마다 (A) 현재 정책의 rollout에서 실제 착지 위치를 얻고, (B) FPM을 처음부터 다시 학습한다. 출처: [arXiv:2610.29612](https://arxiv.org/abs/2610.29612)*

![Watch Your Step Fig. 4](https://arxiv.org/html/2610.29612v1/sim2real.png)
*그림 — Watch Your Step (Fig. 4): 실물 G1이 계단과 거친 지형(학습 분포 안), 0.55 m 틈과 0.6 m 낙차(학습 분포 밖)를 지난다. 자홍색 점이 걸음마다 예측한 발 디딤이고, 아래 그래프는 명령 전진 속도와 odometry로 잰 속도다. 출처: [arXiv:2610.29612](https://arxiv.org/abs/2610.29612)*

<details markdown="1">
<summary>자세히: Watch Your Step의 학습 절차, 표, 공개 코드</summary>

**무엇을 예측하나.** 라벨은 rollout이 끝난 뒤 시간을 거슬러 붙인다. 첫째 발 디딤은 지금 공중에 있거나 곧 뜰 발의 착지 위치이고, 둘째는 다른 발이 다음에 뜬 뒤 처음 닿는 위치다. 둘 다 시각 $t$의 몸체 좌표로 적는다.
라벨이 에피소드 종료(몸체 위치가 0.5 m 넘게 튐)를 넘어가는 창만 가린다. 넘어지기 직전 상태라도 다음 착지가 실제로 있었으면 남긴다. 그래서 무너지기 직전의 걸음새에서도 예측이 맞는다.
손실은 경계 $\delta = 0.01$의 Huber다. 기울기가 묶여 있어 에피소드 경계 근처의 이상치가 맞춤을 지배하지 못한다.

$$ \hat{\mathbf p}_t = f_\theta(\mathbf x_t) \in \mathbb R^4, \qquad \mathcal L(\theta) = \mathbb E_{(\mathbf x_t, \mathbf p_t) \sim \mathcal D}\big[ L_\delta\big(f_\theta(\mathbf x_t) - \mathbf p_t\big) \big] $$

**정책이 보는 것.** 예측 위치를 지도 칸으로 반올림하고 둘레 $k \times k$($k = 7$) 칸을 모은다. 지도 경계에서는 칸 번호를 자른다. 정책의 지형 입력은 아래 102개이고, 행동 관측 전체는 상태 70, 직전 행동 29, 지형 102를 이은 201차원이다.

$$ \mathbf h_t = \big[\hat{\mathbf p}_t^1,\ \mathbf h_t^1,\ \hat{\mathbf p}_t^2,\ \mathbf h_t^2\big] \in \mathbb R^{102} $$

정책이 조회 위치를 너무 믿지 않게 두 가지를 섞는다. 에피소드마다 조각 전체를 평면과 높이로 ±0.05 m 옮기되 알려 주는 좌표는 그대로 둔다(예측 어긋남과 odometry 드리프트를 흉내 낸다). 점마다 ±0.1 m 균일 잡음을 더하고 [−1, 1]로 자른다.

**학습 설정.** RTX 3090 한 장에서 Isaac Lab 환경 8,192개로 PPO를 돌린다. 물리는 200 Hz, 정책은 50 Hz다. 지형은 징검돌 30%, 오르는 계단과 내리는 계단 15%씩, 상자 15%, 오르막과 내리막 7.5%와 5%, 거친 지면 5%, 구덩이 5%, 평지 2.5%의 10단계다.
몸통을 위로 미는 보조 힘이 있다. 평균 레벨 0에서 몸무게의 절반을 받쳐 주고, 평균 레벨 4에서 0이 된다. 드문 지형에서 공중의 발을 고쳐 디디는 법을 배울 여유를 준다고 저자들은 적었다. 대칭은 손실 대신 거울상 전이로 배치를 늘려 다룬다.

**표 II 발췌(성공률·넘어짐, %).** 다섯 seed, 지형마다 1,000 에피소드다. 성공률은 명령대로 갔다면 간 거리 대비 실제 진행 거리라서 100%는 사실상 닿을 수 없고, 넘어지면 남은 거리를 모두 잃는다.

| 방법 | 학습 지형 | 학습 밖 지형 | 징검돌 | 틈 | 팔레트 | 넘어짐(학습 밖) | 복도 드문 디딤 | 복도 계단형 |
|---|---|---|---|---|---|---|---|---|
| FPM | 84.6 | 83.1 | 80.2 | 77.7 | 81.0 | 5.2 | 74.2 | 85.6 |
| HM(전체 지도 MLP) | 81.6 | 80.8 | 69.0 | 70.5 | 73.2 | 6.2 | 42.7 | 93.8 |
| HM CNN | 81.9 | 78.5 | 65.7 | 58.9 | 67.9 | 13.3 | 44.8 | 94.3 |
| Wild(현재 발 둘레) | 80.2 | 78.6 | 66.4 | 66.7 | 67.0 | 9.2 | 36.0 | 86.5 |
| Naive(명령 방향 앞 200칸) | 77.6 | 71.8 | 57.3 | 47.3 | 59.2 | 13.8 | 42.5 | 73.5 |
| AME2(주의 인코더) | 84.3 | 83.6 | 78.8 | 69.8 | 87.1 | 5.5 | 71.7 | 86.8 |

**지평 ablation(표 III, 그림 5).** 지금 디딘 발과 다음 발을 보는 FPM1은 복도 드문 디딤 지형이 62.2%로 떨어진다. 둘째와 셋째 발을 보는 FPM3는 52.7%다.
예측 오차는 한 걸음 멀어질 때마다 약 6 cm씩 늘고, 셋째 발에서 약 22 cm로 G1 발 길이에 가깝다. 그래서 쓸 만한 지평은 둘째 발까지다. 조각 위에 CNN을 얹으면 넘어짐은 가장 낮지만(학습 1.4%, 학습 밖 4.0%) 전체 성적은 FPM이 앞선다.

**한계.** 복도 계단형 지형에서는 전체 지도 쪽(HM 93.8%, HM CNN 94.3%)이 FPM(85.6%)보다 낫고, 연속 지형에서는 모두 비슷하다. 복도 벽은 진행 방향과 나란해서 옆에서 들어오는 장애물을 시험하지 않았다.
실물 로봇의 매퍼·센서·연산 장치와 지연은 원문에 적혀 있지 않다(arXiv v1).

**공개 코드(2026-10-22 확인).** 저장소는 2026-10-14에 만들어졌고, Isaac Sim 5.1, Isaac Lab 2.3.0, `rsl-rl-lib` 3.3.0을 쓴다. 미리 학습한 정책과 FPM(`demo/`)이 들어 있어 학습 없이 `scripts/play.py`로 돌려 볼 수 있다.
`fpm/foot_pred/supervisor.py`가 일정을 맡는다. 500 iteration마다 62스텝을 기록하고 학습 루프 안에서 FPM을 다시 맞춘다. 관측 코드는 새 FPM 파일을 수정 시각으로 감지해 다시 읽는다.
`fpm/mdp/observations.py`의 `foothold_scan`은 시뮬레이션의 광선 높이 격자에서 조각을 모은다. 시뮬레이션에서는 매퍼 없이 이 격자를 지도로 쓴다. `fpm/foot_pred/labels.py`는 발마다 '엄밀히 미래인 다음 착지'를 왼발과 오른발 순서로 낸다. 두 발이 번갈아 디디면 논문의 정의와 같다.

![Watch Your Step Fig. 1](https://arxiv.org/html/2610.29612v1/compiled_demo.png)
*그림 — Watch Your Step (Fig. 1): FPM으로 거른 높이 지도로 학습에 없던 여러 지형을 지나는 실물 G1이다. 계단, 낙차, 틈, 흔들리는 지형, 물건이 많은 실내가 있다. 자홍색이 예측한 발 디딤이고, 초록과 파랑 점이 정책이 읽은 지도 칸이다. 출처: [arXiv:2610.29612](https://arxiv.org/abs/2610.29612)*

**travplan에 주는 것.** 이 논문의 성공률은 거리 비율이고 travplan의 성공은 목표 도달 여부라서, 두 수를 나란히 놓지 않는다.
`TinyPolicy`로 시험할 때는 Naive형 고정 격자와 경로 점 조각을 같은 칸 수로 맞추고, 보행자 모드(TP-0154)의 충돌 수를 함께 본다. 경로 점 조각이 이기더라도 옆 시야가 줄어 충돌이 늘면 기본값으로 채택하지 않는다. 보행자 충돌률은 기준보다 늘지 않아야 한다는 게이트 규칙과 같은 원칙이다.

</details>

**동작 생성 + 동작 추종 휴머노이드(RSL) — 지형을 보는 diffusion이 0.5 s 기준 동작을 내고, RL 추종기가 그것을 걸러 따라간다**([arXiv:2604.17335](https://arxiv.org/abs/2604.17335), Z. Zhang·Wen·Xu·He·C. Li·Miki·Schwarke·C. Zhang·Peng·Hutter, ETH RSL과 Simon Fraser University, [RA-L 11(9) 2026](https://doi.org/10.1109/LRA.2026.3710365)).
Unitree G1이 상자 오르내리기, 허들 넘기, 계단, 섞인 지형을 손과 무릎까지 쓰며 지나간다. 사람 동작 약 5분(영상 복원과 공개 데이터)을 리타기팅하고, 지형을 바꿔 가며 늘려 약 1시간의 데이터로 만든다.
이 데이터로 지형을 보는 diffusion 동작 생성기와 RL 추종기를 따로 사전 학습한다. 마지막에 생성기를 고정하고, 폐루프에서 추종기만 RL로 미세 조정한다. 미세 조정한 추종기는 '동작 필터'가 되어, 생성기의 기준이 위험하면 높이 스캔을 보고 실행을 바꾼다.
생성기는 denoising 2스텝으로 Jetson Thor에서 약 0.02 s(TensorRT)에 돌고, 0.5 s 지평을 0.25 s마다 갱신한다. 지형은 MID-360 LiDAR, DLIO(direct LiDAR-inertial odometry) 자세 추정, elevation_mapping_cupy로 만든다.
시뮬레이션 500대씩의 비교(표 III)에서 고정 기준만 따르는 추종기는 80 cm 상자에서 성공률 0.230, 생성기를 붙인 전체는 0.962였다.

**travplan에 주는 의미.** 생성기와 추종기를 나눈 것이 travplan의 Planner와 Controller 분리와 같고, 높이 지도 코어도 travplan L1(TP-0053)과 같다. 두 층을 맞추는 방향은 RobotMDM과 반대다.
RobotMDM은 생성기를 추종기에 맞추고, 이 논문은 고정한 생성기 앞에서 추종기를 학습한다. 미세 조정한 추종기는 다섯 지형 과제 모두에서 성공률이 올랐고, 어려운 높이일수록 차이가 컸다(원문 그림 4).
travplan은 지금까지 이 맞춤을 손으로 했다. Planner D를 그대로 두고 MPPI 시간 참조에 진행 항을 더해 8/12를 12/12로 만든 것(B.8.3)이 추종기를 생성기에 맞춘 쪽이다.
학습 Controller(TP-0128)를 Planner D 위에서 키울 때는 생성기를 고정하고 그 출력의 잡음과 끊김을 그대로 보여 주는 이 절차가 출발점이다. 계획을 매 스텝 다시 풀면 추종이 쉬워지는 함정(B.14.2의 DTC)도 함께 본다.

![동작 생성 + 동작 추종 휴머노이드 Fig. 3](https://arxiv.org/html/2604.17335v2/hardware_results.png)
*그림 — 동작 생성 + 동작 추종 휴머노이드 (Fig. 3): 실물 G1이다. (A) 상자를 정면으로, 오른 뒤 90° 돌아 옆으로, 모서리로 오르내린다. (B) 계단과 연속 허들. (C) 목표로 가려고 상자를 옆으로 돌아간다. (D) 허들, 계단, 상자가 섞인 지형. 출처: [arXiv:2604.17335](https://arxiv.org/abs/2604.17335)*

**Ascento — 두 바퀴로 균형을 잡고 다리로 뛰는 로봇, 연구실 과제에서 경비 로봇 회사까지**([arXiv:2005.11435](https://arxiv.org/abs/2005.11435), Klemm·Morra·Salzmann(공동 1저자) 외, ETH Autonomous Systems Lab(ASL, Siegwart), ICRA 2019; 전신 제어 [arXiv:2005.11431](https://arxiv.org/abs/2005.11431), RA-L 2020; RL 계단 [arXiv:2402.06143](https://arxiv.org/abs/2402.06143), Chamorro·Klemm·de la Iglesia Valls·Pal·Siegwart, ICRA 2024; 회사 [ascento.ai](https://www.ascento.ai)).
다리 끝마다 허브 모터 바퀴가 달린 두 바퀴 균형 로봇이다. ICRA 2019 판은 10.4 kg, 높이 31–66 cm, 최고 8 km/h이고 최대 0.4 m를 뛴다(표 II).
다리 링크는 위상 최적화로 설계해 3D 프린팅했고, 바퀴가 무게중심을 지나는 직선에 가깝게 움직여 뛰어도 몸통이 돌지 않는다. 균형과 주행은 LQR(linear quadratic regulator)이, 점프와 넘어진 뒤 일어서기는 단계별 앞먹임과 되먹임이 맡는다.
RL 계단 논문은 이 로봇으로 15 cm 단을 올랐다. 저자들은 이 판의 Ascento가 어떤 제어기로도 이 높이를 오르지 못했다고 적는다.
속도 대신 목표 위치를 명령하는 정식화(Rudin 2022, B.14.2)와 계단 모드를 켜는 이진 관측을 썼고, 단은 고유감각으로 부딪혀 알아챈다. 지연 무작위화가 없으면 관절 속도가 15 rad/s까지 튀며 떨렸고, 넣으면 1.5 rad/s 아래로 매끄럽게 올랐다.
Ascento 논문들의 공저자 넷(Morra·de la Iglesia Valls·Salzmann·Mannhart)은 Ascento Robotics를 세웠다. 회사는 바퀴·다리 야외 경비 로봇 Ascento Guard를 로봇 서비스(robotics-as-a-service)로 판다(회사 페이지).
1저자 Klemm은 회사의 로봇 자문이다. RSL 소속으로는 수동 인라인 스케이트를 신은 휴머노이드(Booster T1, [arXiv:2606.31807](https://arxiv.org/abs/2606.31807), IROS 2026)도 공저했다. 그 정책은 사람 동작 없이 보상만으로 날을 밀어 나아가며, 걷기보다 수송 비용이 최대 50% 낮다.

**travplan에 주는 의미.** 바퀴 로봇이 턱을 넘는 다른 해법이다. travplan 스워브는 턱 한계(0.08 m)를 넘는 칸을 피해야 하지만, Ascento는 다리로 바퀴를 들어 15 cm를 오른다. 옮길 것은 학습 쪽 교훈 둘이다.
하나는 지연을 학습에 넣지 않은 정책이 실물에서 떨렸다는 것이다. 바퀴 plant의 지연을 MPPI rollout에 넣자 치명 실패가 55회에서 4회로 준 TP-0150과 같은 방향이다. 다만 Ascento는 학습 때 지연을 무작위로 넣었고, TP-0150은 예측 모델에 지연을 넣었다.
다른 하나는 속도 대신 위치를 명령하면 정책이 장애물 앞에서 속도를 스스로 고른다는 것이다. B.15.2에서 같은 Guidance 경로를 시간 없이 넘기자 MPPI가 한 칸 폭의 통로를 지난 관찰과 같은 방향이다. 다만 B.15.2의 원인 분석은 아직 추정이다.

![Ascento Fig. 1](https://arxiv.org/html/2005.11435v1/tina_front_right_PDF.png)
*그림 — Ascento (Fig. 1): ICRA 2019 시점의 시제품이다. 붉은 위상 최적화 다리 끝에 허브 모터 바퀴가 달렸고, 몸통은 짙은 회색이다. 출처: [arXiv:2005.11435](https://arxiv.org/abs/2005.11435)*

**LEVA — 조향 바퀴를 단 다리 네 개로 계단을 오르고, 상자를 스스로 싣는 물류 로봇**([arXiv:2503.10028](https://arxiv.org/abs/2503.10028), Arnold 외 17명, ETH RSL과 취리히 응용과학대(ZHAW), [ICRA 2025](https://doi.org/10.1109/ICRA55743.2025.11128847)).
다리 넷은 각각 4자유도이고, 평면으로 움직이는 다리 끝에 조향 축이 달린 바퀴(반지름 14 cm)를 달았다. 조향 축은 바퀴 접지점에서 비켜 있다(비동축). 로봇은 85 kg이고, 길이 1.2 m, 폭 0.75 m, 굴림 높이 0.6–0.9 m다.
평지에서는 역기구학 굴림 제어기가 몸체 속도 명령에서 조향각과 바퀴 속도를 계산한다. 조향하는 동안 바퀴가 끌리지 않게 바퀴 속도를 보정하고, 케이블 때문에 조향 범위가 막혀 있어 해가 여럿이면 지금 각에서 가까운 해를 고르되 조향 한계에서 먼 각 쪽으로 치우친다.
계단은 RL 제어기가 맡는다. Orbit(B.16.1)에서 rsl_rl로 학습했고, 교사–학생 구조와 계단 여부를 알리는 이진 관측(Ascento 계단 논문의 방식)을 썼다.
시뮬레이터가 타이어 미끄럼을 현실적으로 내지 못해 바퀴 축 방향 속도를 벌했고, 개체의 10%는 행동 잡음을 0으로 두었다. 저자도 잡음 끄기는 검증이 더 필요한 휴리스틱이라고 적었다.
상자 싣고 내리기 50회 연속(짐 0–70 kg)은 86% 성공했고, 구동기·카메라 연결 고장 6회를 빼면 97.7%다. 수송 비용은 다리로 버틸 때 0.23, 다리를 범프 스톱에 얹으면 0.15다. 30° 경사와 15 cm 연석·팔레트는 굴림 제어기만으로 넘었다.

**travplan에 주는 의미.** RSL 계열에서 travplan 로봇과 가장 닮은 기구다. 비동축 조향 바퀴 넷이고, 짐을 싣고, 연석과 경사가 과제다.
굴림 제어기의 두 규칙은 travplan plant(TP-0034, `robot/plant.py`)와 맞대 볼 수 있다. plant는 바퀴를 앞으로 굴리는 해와 180° 돌려 뒤로 굴리는 해 가운데 지금 각에서 조향이 덜 필요한 쪽을 고른 뒤, 조향 범위(±56.2°)로 자른다. LEVA는 해를 고를 때부터 조향 한계에서 먼 각 쪽으로 치우친다.
조향 중 바퀴 속도 보정은 plant에도 선택 항목(`scrub_compensation`)으로 있고, 기본값은 끔이다.
RL 쪽 두 요령(바퀴 축 방향 속도 벌점과 일부 개체의 행동 잡음 끄기)은 학습 Controller를 물리 시뮬레이터(Isaac)에서 PPO로 학습할 때 쓸 것이다. 지금 `TinyPolicy`(TP-0128)는 운동학 시뮬에서 진화 전략으로 학습하므로 해당하지 않는다.

![LEVA Fig. 1](https://arxiv.org/html/2503.10028v4/images/uneven_terrain.png)
*그림 — LEVA (Fig. 1): 원문 캡션은 '여러 환경의 LEVA'다. 왼쪽 위는 계단을 오르는 모습, 왼쪽 아래는 풀밭에서 팔레트를 넘는 모습, 오른쪽 두 장은 회색 상자를 몸 아래에 실은 모습이다. 출처: [arXiv:2503.10028](https://arxiv.org/abs/2503.10028)*

**RL + 모델 기반 제어(CRL) — 학습 중에 최적 제어로 기준 동작을 그때그때 만들어 RL이 따라 하게 한다**([arXiv:2305.17842](https://arxiv.org/abs/2305.17842), Kang·Cheng·Zamora·Zargarbashi·Coros, ETH Computational Robotics Lab, [RA-L 8(10) 2023](https://doi.org/10.1109/LRA.2023.3307008); 후속 RAMBO [arXiv:2504.06662](https://arxiv.org/abs/2504.06662), Cheng·Kang·Fadini·Shi·Coros, [RA-L 10(9) 2025](https://doi.org/10.1109/LRA.2025.3594984)).
CRL(Computational Robotics Lab)은 ETH 컴퓨터과학과의 Stelian Coros 연구실이다. 이 논문은 가변 높이 역진자 모델의 유한 지평 최적 제어로 기준 동작을 만든다.
학습 에피소드마다 속도 명령과 걸음새(trot·pace·pronk·bound·gallop)를 뽑고, 그 명령에 맞는 기준을 미리 만든 데이터셋이 아니라 학습 중에 필요할 때마다 새로 만든다.
RL 정책은 그 기준을 모방하고, 배치 때는 걸음 계획기와 정책만 로봇에 올린다. 단순 모델이 담지 못하는 몸통 회전과 고르지 않은 지형은 RL이 실제 동역학으로 메운다.
로봇마다 보상과 하이퍼파라미터를 바꾸지 않고 Unitree Go1(12 kg)과 Aliengo(22.6 kg)에 같은 틀을 썼고, 시뮬레이션에 30 ms 구동기 지연을 넣었다.
후속 RAMBO는 역할을 나눈다. 2차 계획(QP, quadratic program) 전신 제어기가 앞먹임 토크를 내고, RL 정책이 되먹임 보정을 더한다. Unitree Go2가 네 발과 두 발 자세에서 쇼핑 카트를 밀고, 접시를 받치고, 부드러운 물체를 든다.
BDX 논문은 이 논문을 모델 기반 계획을 RL이 모방하는 선행으로 인용한다. Parkour in the Wild는 이 갈래가 MPC의 가정과 RL의 튜닝 부담을 함께 지닌다고 비판한다.

**travplan에 주는 의미.** Planner D는 Guidance와 MPPI가 미리 만든 시연으로 학습한다(B.8.3의 첫 판은 32,768개). RL 후학습(TP-0066)에서도 고정된 시연 데이터로 모방 손실(λ = 0.5)을 건다.
이 논문은 기준을 데이터셋으로 미리 만들지 않고, 학습이 뽑은 명령마다 교사를 다시 불러 만든다. RL 후학습은 라운드마다 새 지형 64개를 뽑으므로, 모방 목표도 그 지형에서 Guidance와 MPPI를 다시 돌려 만들 수 있다. 그러면 모방 항이 RL rollout과 같은 지형 분포를 본다.
방문한 상태에 라벨을 붙이는 DAgger(TP-0075)와는 다른 처방이다. RAMBO와 travplan의 GP 잔차(TP-0068)는 명목 모델 위에 학습 보정을 얹는 점은 같지만, TP-0068은 예측 모델을 고치고 RAMBO는 제어 출력을 고친다.

![RL + Model-based Control Fig. 1](https://arxiv.org/html/2305.17842v4/teaser.png)
*그림 — RL + Model-based Control (Fig. 1): 위 두 장은 Unitree Go1이다(발에 차여도 버티기, 흩어진 나무판 위 걷기). 아래 두 장은 Unitree Aliengo가 돌길과 풀밭을 걷는다. 출처: [arXiv:2305.17842](https://arxiv.org/abs/2305.17842)*

**FLD(Fourier Latent Dynamics) — 주기 동작을 위상·주파수·진폭·오프셋의 잠재 동역학으로 표현하고, 학습 분포 밖의 목표는 거부해 안전한 동작으로 되돌린다**([arXiv:2402.13820](https://arxiv.org/abs/2402.13820), C. Li·Stanger-Jones·Heim·S. Kim, MIT 기계공학과, ICLR 2024 spotlight).
1저자 Chenhao Li가 2023년 MIT Biomimetic Robotics Lab을 방문하며 한 연구라 소속 표기는 MIT다. 주기 오토인코더(PAE, periodic autoencoder)의 잠재를 한 걸음 더 밀었다. 구간 안에서 주파수 $f$·진폭 $a$·오프셋 $b$는 일정하고, 위상만 $\phi_{t+i} = \phi_t + i f \Delta t$로 나아간다고 강제한다. 손실은 여러 스텝 앞 예측 오차의 감쇠 합이다.

$$ L^N_{\text{FLD}} = \sum_{i=0}^{N} \alpha^i\, \mathrm{MSE}\big(\hat s'_{t+i},\ s_{t+i}\big) $$

이 잠재 공간에서 동작 사이를 매끄럽게 보간하고, 추종 정책(Isaac Gym의 PPO)의 학습 목표를 학습 진척 기반 자동 커리큘럼(ALPGMM)으로 뽑는다.
실행 중 사용자가 새 목표 동작을 주면 같은 손실로 그 동작의 동역학이 학습 데이터와 닮았는지 잰다. 학습 통계로 정한 문턱 $\epsilon_{\text{FLD}}$를 넘으면 거부하고, 직전 동작의 잠재를 계속 굴려 안전한 대안을 낸다.
MIT Humanoid 시뮬레이션에서 학습 분포 밖의 회전 발차기를 거부하고 앞으로 걷기를 이어 갔다. 실물 실험은 없다.

**travplan에 주는 의미.** Guidance 폴백(TP-0078)은 Planner D의 새 표본 가운데 치명 비율이 0.9 이상인 계획이 3번 이어질 때 켜진다. 결과(치명)를 보고 켜는 신호다. FLD는 '입력이 학습 분포 밖'이라는 신호로 폴백을 켠다.
Planner D에도 분포 밖 신호를 따로 둘 수 있다. 다만 Planner D의 flow는 관측을 조건으로 궤적의 분포를 모델링하므로, 그 우도로는 관측 자체가 분포 밖인지 재지 못한다.
TravMap 크롭을 재구성하는 작은 오토인코더의 오차처럼, 입력 쪽을 따로 모델링한 신호가 문턱을 넘으면 Guidance 경로를 후보로 올리는 식이다. FLD의 가정(구간 안에서 거의 일정한 주파수·진폭·오프셋)은 주기 동작에서 잘 맞고, 비주기 전환에서는 잠재 동역학을 정하기 어려워 재구성이 부정확해진다고 저자도 적었다.

![FLD Fig. 2](https://arxiv.org/html/2402.13820v1/system_overview_training.png)
*그림 — FLD (Fig. 2): 학습 때의 구조다. 기술 표본기가 잠재 파라미터 θ를, 균등분포가 초기 위상 φ를 뽑고, 잠재 동역학(LD)이 위상을 앞으로 민다. 둘은 사인 재구성과 복호기를 거쳐 목표 상태가 되고, 정책은 목표 상태와 측정 상태의 차이로 보상을 받는다. 출처: [arXiv:2402.13820](https://arxiv.org/abs/2402.13820)*

**RWM(Robotic World Model) — 자기 예측을 다시 넣으며 학습한 world model 안에서 PPO로 정책을 학습해 ANYmal D와 G1에 올렸다**([arXiv:2501.10100](https://arxiv.org/abs/2501.10100), C. Li·Krause·Hutter, ETH AI Center·Learning & Adaptive Systems Group·RSL, 2025-01, [코드 rsl_rl_rwm](https://github.com/leggedrobotics/rsl_rl_rwm) BSD-3 형식; 후속 RWM-U [arXiv:2504.16680](https://arxiv.org/abs/2504.16680)).
GRU 기반 world model이 관측과 행동의 이력 $M$스텝을 받아 다음 관측을 예측하고, 그 예측을 다시 입력에 넣으며 $N$스텝을 굴린다. 학습 손실도 이 굴림 위의 여러 스텝 오차이고, 접촉 같은 특권 정보도 함께 예측한다.

$$ \mathcal L = \frac{1}{N}\sum_{k=1}^{N} \alpha^k \big[L_o(o'_{t+k}, o_{t+k}) + L_c(c'_{t+k}, c_{t+k})\big] $$

teacher forcing은 $N = 1$인 특수한 경우다. 정책은 이 모델 안의 상상 rollout으로 PPO를 돌리는 MBPO-PPO(MBPO는 model-based policy optimization)로 학습했고, 100스텝 넘는 자기회귀 rollout에서도 안정적이었다. 1차 기울기를 쓰는 SHAC(short-horizon actor-critic)와 DreamerV3는 배치할 정책을 내지 못했다.
시뮬레이션 데이터로 미리 학습한 world model(전이 600만 개, 50분) 위에서 정책 학습은 5분이 걸렸다. 실물 속도 추종 보상은 0.90 ± 0.04였다. 고충실도 시뮬레이터에서 전이 2억 5천만 개로 10분 학습한 PPO(0.90 ± 0.03)와 같다. 그래도 저자들은 잘 맞춘 고충실도 시뮬레이터의 model-free RL에 아직 못 미친다고 적는다.
RWM은 NeurIPS 2025 Embodied World Models for Decision Making 워크숍에서 우수 논문상을 받았다(저자 페이지).
후속 RWM-U는 모델(epistemic) 불확실성을 rollout 내내 전파한다. 그 불확실성만큼 보상을 깎는 MOPO-PPO(MOPO는 model-based offline policy optimization)로, 오프라인 데이터만으로 사족과 휴머노이드 정책을 학습했다.

**travplan에 주는 의미.** TP-0126(학습 전방 동역학 모델을 MPPI rollout 모델로, 대기)을 학습할 때의 손실 설계다. 한 스텝 오차만 줄이면 MPPI의 40스텝(4 s) rollout에서 오차가 쌓인다.
저자 비교로는 예측을 다시 넣는 여러 스텝 손실로 학습하면 긴 rollout에서 오차가 덜 쌓였다. B.14.3의 FDM이 몇 초 앞을 예측하는 같은 연구실의 학습 동역학이다.
travplan의 운동학 시뮬은 싸서 Planner D 후학습을 world model 안으로 옮길 이유는 없다. 이 계열이 쓸모 있는 곳은 실물 스워브 기록으로 plant를 맞출 때다. RWM-U의 불확실성 벌점은 GP σ로 보수성을 조절한 TP-0069와 같은 발상이다.

![RWM Fig. 1](https://arxiv.org/html/2501.10100v5/visualization_environments_compressed.png)
*그림 — RWM (Fig. 1): 환경마다 위 줄은 RWM이 자기회귀로 상상한 궤적, 아래 줄은 시뮬레이터의 참값이다. ANYmal D와 Unitree G1 묶음에는 셋째 줄에 실물 배치 장면이 있다. 출처: [arXiv:2501.10100](https://arxiv.org/abs/2501.10100)*

**사람.** 이 소절의 연구와 회사를 잇는 사람만 적는다. 지금의 소속은 2026-10-07에 각 출처에서 확인했다.

| 사람 | 이 소절에서 남긴 것 | 지금 소속 |
|---|---|---|
| Nikita Rudin, David Höller(Hoeller), Julian Nubert, Fabian Tischhauser, Marco Hutter | legged_gym·Parkour in the Wild(Rudin), ANYmal Parkour·Isaac Lab(Hoeller), ViPlanner(Nubert), Barry·PACE(Tischhauser), RSL을 이끈다(Hutter) | Flexion 공동 창업자 다섯. Rudin CEO, Höller CTO, Nubert 인식 팀 책임, Tischhauser 하드웨어 팀 책임, Hutter 자문(ETH 교수, RAI Institute 취리히 사무소 책임자) (Flexion 팀 페이지) |
| Jean-Pierre Sleiman | 다접촉 로코매니퓰레이션 계획(Science Robotics 2023) 1저자, RAI Institute에서 Atlas RL 정책(ZEST, B.16.4) | Flexion 제어 팀 (Flexion 팀 페이지) |
| Moritz Bächer, Ruben Grandia | BDX·RobotMDM·Olaf의 마지막 저자(Bächer), BDX 1저자와 ETH 시절 인식 NMPC 1저자(Grandia) | Disney Research Imagineering의 Associate Lab Director와 Research Scientist (Disney Research 연구자 페이지) |
| Chong Zhang | Risky Terrains·AME-2 1저자, Resilient Legged Local Navigation 공동 1저자, 구름사다리 휴머노이드 공저 | ETH RSL, ETH의 Secure, Reliable, and Intelligent Systems Lab, ETH AI Center (AME-2 v3 소속 표기, 2026-09) |
| Chenhao Li | FLD·RWM 1저자, 동작 생성 + 동작 추종 휴머노이드 공저 | ETH AI Center 박사 과정(Hutter·Krause 지도), 2026-04부터 Google DeepMind Gemini Robotics 팀 Student Researcher (개인 페이지) |
| Stelian Coros | CRL을 이끈다 | ETH 컴퓨터과학과 부교수 (CRL 페이지) |
| Victor Klemm, Alessandro Morra, Miguel de la Iglesia Valls | Ascento 1저자(Klemm), Ascento 공저와 회사 창업(Morra·de la Iglesia Valls) | Ascento Robotics의 로봇 자문(Klemm), CEO(Morra), CTO(de la Iglesia Valls) (회사 페이지). Klemm은 2026 논문들에 RSL 소속을 적는다 |

#### B.16.4 RAI Institute와 Boston Dynamics: 학습 정책과 MPC를 어느 층에 둘 것인가

**RAI Institute와 Boston Dynamics는 같은 Spot과 Atlas 위에서 학습 정책과 MPC를 어느 층에 둘지 여러 배치를 시험했다.**
Boston Dynamics는 Spot 4.0(2024)에서 RL 정책을 MPC 보행 제어기 위에 얹었고, RAI Institute는 MPC 없는 RL 정책으로 Spot을 5.2 m/s로 달리게 했다.
Atlas에서는 Boston Dynamics가 TRI와 함께, 원격조종 시연으로 학습한 행동 모델을 MPC 위에 얹었다(2025).
travplan에 가장 가까운 것은 RL로 학습한 하위 정책 위에서 샘플링 MPC가 실행 중에 명령을 찾는 배치이고, Sumo(2026)는 그 하위 정책을 rollout 안에 그대로 넣었다.
RAI Institute는 2022-08 Hyundai Motor Group이 Boston Dynamics AI Institute로 세웠고, 2026-09에는 SoftBank가 인수하기로 합의했다는 업계 보도가 나왔다(이름과 소유의 변화는 아래 연표).
travplan과 닿는 질문은 MPPI rollout이 아래 층의 닫힌 루프를 얼마나 알아야 하는가이다. 1차 지연만 넣은 travplan(TP-0150), 미끄럼 분포를 배운 EVORA, 실제 하위 정책과 물리를 굴린 Sumo가 그 축 위의 세 점이다.

<details markdown="1">
<summary>자세히: 이 소절의 연구 목록(표 15행)</summary>

| 연도 | 연구 | 로봇 | 핵심 | 다룬 곳 |
|---|---|---|---|---|
| 2023 | EVORA (IEEE T-RO 2024) | Spot, RC 차 | 실현 속도와 명령 속도의 비(견인)를 분포로 배워, 그 나쁜 꼬리로 MPPI rollout을 굴린다 | 이 소절 |
| 2023 | VLFM (ICRA 2024) | Spot | 깊이로 만든 점유 지도의 프런티어 가운데 VLM 가치가 높은 곳으로 가서 처음 보는 물체를 찾는다. 학습 없이 실물 사무실에서 시연했다 | B.6 |
| 2024 | Spot RL 보행 (Boston Dynamics, Spot 4.0) | Spot | RL 정책이 경로 계획기와 MPC 보행 제어기 사이에서 궤적과 걸음새를 고른다. 고객 로봇에 출하했다 | 이 소절 |
| 2024 | 실물 전신 MPPI (Alvarez-Padilla 외, ICRA 2025) | Go1 | MuJoCo rollout 30개로 관절 목표를 직접 찾는 샘플링 MPC를 실물 다리 로봇에 처음 올렸다고 적는다 | 이 소절(Sumo 첫째 토글) |
| 2025 | MuJoCo iLQR 전신 MPC (Zhang 외, ICRA 2026) | Go1, Go2, H1 | MuJoCo 동역학과 유한차분 미분으로 iLQR를 돌려 실물 전신 MPC를 했다. Sumo 1저자의 앞선 논문 | 이 소절(Sumo 첫째 토글) |
| 2025 | Spot 고속 RL (ICRA 2025) | Spot | 상태 분포의 거리로 시뮬 파라미터를 맞춘 RL 단독 정책, 3.8에서 5.2 m/s | 이 소절 |
| 2025 | judo (RSS 2025 워크숍) | Spot 외 | MuJoCo로 굴리는 파이썬 샘플링 MPC 도구. Sumo가 이 위에 섰다 | 이 소절 |
| 2025 | ReLIC (CoRL 2025) | Spot(팔) | 팔다리마다 조작(역기구학)과 보행(RL)을 마스크로 나눠 맡긴다. 실물 12과제 평균 78.9%. Sumo와 SMPC(샘플링 MPC) 시연 논문의 하위 정책이고, 코드는 RAI Institute Research License(비상업)다 | 이 소절(Sumo 카드) |
| 2025 | Atlas 대형 행동 모델 (Boston Dynamics·TRI, 블로그) | Atlas, Atlas MTS | 원격조종 시연으로 학습한 4.5억 파라미터 diffusion transformer(flow matching)가 손·발·몸통 목표를 MPC에 넘긴다 | 이 소절 |
| 2025 | Spot 탁구 전신 MPC (arXiv, RAI Institute 페이지는 IROS 2026) | Spot(팔) | 물리 모델 위 잔차망으로 공의 회전을 추정한다. 평균 반환율은 회전 추정 없이 27.2%, 물리 모델로 52.0%, 잔차를 더해 75.2%다. 100 Hz로 다시 푸는 SQP 운동학 계획 아래에 QP 전신 제어기를 두고, 발은 고정한다 | 표만 |
| 2026 | ZEST (Science Robotics 2026) | Atlas, G1, Spot | 모션 캡처·영상·애니메이션을 따라 하는 RL 정책을 Boston Dynamics 전신 MPC와 비교했다 | 이 소절, B.16.6, B.16.3 |
| 2026 | UMV (arXiv) | 자전거 로봇 | 23.5 kg 자전거에 반동 질량을 얹었다. 제약 RL을 실물에 바로 올려 최고 8 m/s, 1 m 장애물 점프. 후속은 앞공중제비(ICRA 2026), LineRides(RA-L 2026), 곡예 묶음 | 표만 |
| 2026 | Roadrunner (RAI Institute 영상 페이지) | 바퀴 이족 | 약 15 kg 시제품. 바퀴를 나란히 또는 앞뒤로 바꾸고, 한 정책이 두 주행을 맡는다. 논문은 없다(2026-10-07). 인식 문서 A.10.1의 RoadRunner와 다른 것이다 | 표만 |
| 2026 | Sumo (arXiv) | Spot, G1(시뮬) | 학습한 전신 정책을 rollout 안에 넣은 샘플링 MPC. 15 kg 타이어 세우기 10/10 | 이 소절 |
| 2026 | SMPC 시연 + 희소 보상 RL (CoRL 2026) | Spot(팔), G1 | 샘플링 MPC 시연으로 off-policy RL을 띄워, 희소 보상만으로 교사보다 빠른 정책을 얻었다 | 이 소절 |

</details>

<details markdown="1">
<summary>자세히: RAI Institute와 Boston Dynamics 연표(2022–2026)</summary>

| 시기 | 사건 | 출처 |
|---|---|---|
| 2022-08 | Hyundai Motor Group이 Boston Dynamics AI Institute 출범을 발표했다. Hyundai와 Boston Dynamics가 처음 4억 달러 이상을 넣고, Boston Dynamics 창업자 Marc Raibert가 이끈다. 본부는 미국 Cambridge다 | [보도자료 2022-08-12](https://rai-inst.com/resources/press-release/hyundai-launches-boston-dynamics-ai-institute/) |
| 2023-11 | EVORA가 arXiv에 나왔다. Spot 실험은 1저자가 이 연구소에서 인턴으로 일할 때 했다 | [arXiv:2311.06234](https://arxiv.org/abs/2311.06234) |
| 2023-12 | RAI Institute가 당시 이름 The AI Institute로 Marco Hutter를 새 취리히 사무소(유럽 본부) 책임자로 발표했다. Hutter는 2023-03부터 방문 연구원이었다 | [보도자료 2023-12-06](https://rai-inst.com/resources/press-release/the-institute-recruits-dr-marco-hutter-to-lead-its-zurich-office/) |
| 2024-02 | Spot 소프트웨어 4.0이 RL 보행 정책을 고객 로봇에 올렸다 | [Boston Dynamics 블로그 2024-02-13](https://bostondynamics.com/blog/robot-fleet-management-lifts-off-with-spot/) |
| 2024-03 | Boston Dynamics가 RL 보행의 구조와 검증 절차를 공개했다. NVIDIA GTC에서 NVIDIA, AI Institute와 함께 Spot RL Researcher Kit를 발표했다 | [Boston Dynamics 블로그 2024-03-19](https://bostondynamics.com/blog/starting-on-the-right-foot-with-reinforcement-learning/) |
| 2024-05 | VLFM이 ICRA 2024에 실렸다 | [arXiv:2312.03275](https://arxiv.org/abs/2312.03275) |
| 2025-02 | Boston Dynamics와 RAI Institute가 전기 Atlas의 RL 학습 파이프라인을 함께 만든다고 발표했다. 같은 발표가 RL 키트로 낸 Spot의 5.2 m/s 기록을 알렸고, 연구소 이름을 Robotics and AI Institute(옛 The AI Institute)로 적었다 | [보도자료 2025-02-05](https://rai-inst.com/resources/press-release/boston-dynamics-atlas-partnership/) |
| 2025-04 | Spot 고속 RL 논문(ICRA 2025)이 arXiv에 나왔다 | [arXiv:2504.17857](https://arxiv.org/abs/2504.17857) |
| 2025-06 | judo(RSS 2025 워크숍)와 ReLIC(CoRL 2025)이 arXiv에 나왔다 | [arXiv:2506.17184](https://arxiv.org/abs/2506.17184), [arXiv:2506.07876](https://arxiv.org/abs/2506.07876) |
| 2025-08 | Boston Dynamics와 TRI가 Atlas의 대형 행동 모델(LBM)을 블로그로 공개했다 | [Boston Dynamics 블로그 2025-08-20](https://bostondynamics.com/blog/large-behavior-models-atlas-find-new-footing/) |
| 2025-10 | RAI Institute 블로그가 Spot의 15 kg 타이어 세우기를 소개했다(Sumo의 앞선 결과). Spot 탁구 전신 MPC가 arXiv에 나왔다 | [RAI Institute 블로그 2025-10-14](https://rai-inst.com/resources/blog/combining-sampling-and-learning-for-dynamic-whole-body-manipulation/), [arXiv:2510.08754](https://arxiv.org/abs/2510.08754) |
| 2026-01 | ZEST가 arXiv에 나왔다 | [arXiv:2602.00401](https://arxiv.org/abs/2602.00401) |
| 2026-02 | UMV 설계 논문이 arXiv에 나왔다 | [arXiv:2602.22118](https://arxiv.org/abs/2602.22118) |
| 2026-03 | judo v0.0.7이 Spot 과제와 C++ 정책 rollout을 더했다. Roadrunner 영상 페이지가 공개됐고, sumo 저장소가 만들어졌다 | judo CHANGELOG, [RAI Institute 영상 페이지](https://rai-inst.com/resources/videos/meet-roadrunner-a-bipedal-wheeled-robot-for-multi-modal-locomotion/) |
| 2026-04 | Sumo arXiv v1(04-09)이 나왔고, judo v0.1.0이 MuJoCo Warp 백엔드를 더했다 | [arXiv:2604.08508](https://arxiv.org/abs/2604.08508) |
| 2026-08 | ZEST가 Science Robotics에 실렸다(08-12). 같은 날 SMPC 시연 + 희소 보상 RL 논문이 arXiv에 나왔다 | [doi:10.1126/scirobotics.aec7695](https://doi.org/10.1126/scirobotics.aec7695), [arXiv:2608.12063](https://arxiv.org/abs/2608.12063) |
| 2026-09 | Sumo arXiv v3(09-09)이 나왔다. SoftBank Group이 Hyundai Motor Group에서 RAI Institute를 인수하기로 합의했다는 보도가 나왔다. 조건은 공개되지 않았고, 미국 외국인투자심의위원회(CFIUS)가 심사 중이며, RAI Institute는 논평하지 않았다. 1차 발표는 찾지 못했다 | [The Robot Report 2026-09-18](https://www.therobotreport.com/softbank-agrees-to-acquire-robotics-and-ai-institute/) |

</details>

**judo — MuJoCo로 굴리는 샘플링 MPC를 파이썬으로 짜고, 브라우저 GUI로 조율하고, 같은 제어기 코드로 실물에 올리는 도구 상자**([arXiv:2506.17184](https://arxiv.org/abs/2506.17184), Li·Hung·Ames·Wang·Le Cléac'h·Culbertson, Caltech·RAI Institute, RSS 2025 워크숍, [확장판 PDF](https://rai-inst.com/wp-content/uploads/2026/03/ICRA2026__Judo-1.pdf)는 RAI Institute 페이지가 ICRA 2026으로 표기, [코드](https://github.com/rai-opensource/judo) MIT, [문서](https://pages.rai-inst.com/judo/)).
MuJoCo MPC(MJPC, B.16.2)를 본뜬 파이썬 패키지이고, Sumo가 이 위에 섰다. 과제는 MuJoCo 모델과 보상을 정하고, 최적화기는 스플라인 매듭의 표집과 명목 매듭의 갱신을 정한다.
공개 코드에는 Predictive Sampling(PS), CEM, MPPI가 있다. 확장판 논문은 CMA-ES를 더해 비교했지만, 그 구현은 공개 저장소에 없다(2026-10-07 확인).
rollout은 MuJoCo의 멀티스레드 C 구현(`mujoco.rollout`)을 부르므로, 파이썬인데도 갱신 한 번이 C++ MJPC와 비슷하다. 확장판 표 III의 LEAP 손 정육면체 과제에서 갱신 한 번은 judo 28.7 ms, MJPC 32.4 ms였다. 조건은 AMD EPYC 9354, PS, 1,000스텝 평균이다.
v0.0.7(2026-03)은 하위 정책이 있는 로봇을 위해 ONNX(Open Neural Network Exchange) 정책을 rollout 안에서 돌리는 C++ 확장을 더했다. v0.1.0(2026-04)은 MuJoCo Warp GPU 백엔드를 더했다.
GUI는 viser 기반 브라우저 화면이고, 설정 데이터클래스의 필드가 슬라이더와 드롭다운으로 자동으로 바뀐다. 시뮬레이터, 시각화, 제어기는 비동기 노드로 나뉜다(기본 미들웨어는 dora). 시뮬 노드를 하드웨어 노드로 바꾸면 같은 제어기 코드가 실물에서 돈다.
확장판은 지평 뒤쪽 매듭일수록 잡음을 키우는 '잡음 ramp'가 모든 최적화기를 크게 낫게 했다고 적었지만, 그 수치는 싣지 않았다. 저자들은 이것이 DIAL-MPC의 행동 수준 담금질과 닮았다고 적는다. DIAL-MPC(CMU의 Xue 외, ICRA 2025)는 반복마다 잡음을 줄이고 지평 위치마다 잡음을 달리하는 두 겹의 담금질로 Go2의 관절 토크를 직접 찾는다([arXiv:2409.15610](https://arxiv.org/abs/2409.15610), [코드](https://github.com/LeCAR-Lab/dial-mpc) Apache-2.0).

**travplan에 주는 의미.** travplan의 MuJoCo plant 계획(MPC 문서 M.2)은 CPU 로봇 한 대로 시작해 MuJoCo Warp 배치로 넘어간다. judo의 두 백엔드가 같은 순서다.
스워브 MJCF가 생기면, 물리를 MPPI rollout 모델로 넣는 실험(TP-0124의 동역학 층)을 judo 과제 하나로 먼저 돌려 볼 수 있다.
가장 가까운 출발점은 judo의 `spot_navigate` 과제다. 보행 정책을 rollout에 넣고 목표점까지 걷게 하며, 비용은 목표 거리(가중 60)와 넘어짐 벌점(2500)뿐이다. 바닥이 평면이라 지형은 travplan 쪽에서 넣어야 한다.
judo의 보상은 numpy 함수 하나이고 travplan의 비용은 torch `CostTerm` 목록이라, 옮기려면 비용 항을 다시 써야 한다. 잡음 ramp는 SMPPI(`control/mppi/smooth.py`)처럼 `_noise` 하나만 바꾸는 Controller로 시험할 수 있다. 수치 근거가 없고 TP-0130이 최적화기 쪽 여지가 작다고 보였으므로 우선순위는 낮다.

![judo Fig. 1](https://arxiv.org/html/2506.17184v1/img/judo_banner.png)
*그림 — judo (Fig. 1): 브라우저 GUI다. 오른쪽 패널의 드롭다운으로 과제(cartpole), 최적화기(cem), 스플라인 차수(zero)를 바꾸고, 지평과 제어 주기 같은 값은 슬라이더로 실행 중에 고친다. 왼쪽의 노란 곡선은 보상이 가장 높은 표본이, 자홍 곡선은 그다음 상위 표본들이 지평 동안 그리는 궤적(trace)이다. 출처: [arXiv:2506.17184](https://arxiv.org/abs/2506.17184)*

**Sumo — 미리 학습한 전신 정책을 샘플링 MPC가 실행 중에 조종해, Spot이 팔의 들기 한계보다 무거운 타이어를 세운다**([arXiv:2604.08508](https://arxiv.org/abs/2604.08508), 원제 'Sumo: Dynamic and Generalizable Whole-Body Loco-Manipulation', John Z. Zhang 외 16명, 마지막 저자 Simon Le Cléac'h, RAI Institute·MIT·Cornell, arXiv 2026-04 v1·2026-09 v3, 발표처 표기 없음, [프로젝트](https://sumo.rai-inst.com), [코드](https://github.com/rai-opensource/sumo) MIT).
층은 둘이다. 아래 층은 RL로 미리 학습한 전신 정책이고, 50 Hz로 관절 명령을 낸다. Spot은 같은 연구소의 ReLIC 정책을 쓴다. G1은 mjlab(MuJoCo Warp 위에서 Isaac Lab식 API로 RL을 돌리는 학습 틀)의 기본 속도 추종 정책을 쓴다.
위 층은 샘플링 MPC이고, 20 Hz로 그 정책에 줄 명령을 다시 계획한다. 명령은 몸통의 평면 속도와 팔 관절 목표이고, 과제에 따라 앞다리 관절·몸통 자세·그리퍼를 더한다.
핵심은 rollout이다. 후보 명령열마다 MuJoCo 안에서 정책을 실제로 돌리고, 정책이 낸 관절 명령으로 로봇과 물체를 함께 굴린다(policy-in-the-loop).
균형과 걸음은 정책이 맡으므로, 분석 과제의 비용은 조작 목표 세 항 이하다. 실물 과제는 넘어짐 벌점 같은 안전 항을 더한다. 최적화기는 CEM이고, 1.5 s 지평에 둔 스플라인 매듭(knot) 4개를 표본 32개로 찾는다.

실물 Spot은 여덟 과제를 10회씩 해서 72번 성공했다(우리 합산). 15 kg 타이어 세우기는 10/10이었고, Spot 팔의 최대 들기 하중은 11 kg이다.
G1은 시뮬레이션에서만 시험했고, 문 열기 10/10, 탁자 밀기 8/10이었다. 시뮬 분석에서 다섯 물체를 목표로 옮기는 성공률은 Sumo가 0.85–1.00, 같은 CEM으로 관절 명령을 직접 찾는 MPC가 0.00–0.50이었다.
물체와 몸통의 자세는 모션 캡처로 쟀고, 계산은 외부 데스크톱(64코어)이 했다. 정책을 넣은 물리 rollout 자체는 처음이 아니다. 원문이 가장 가깝다고 꼽은 Kim 외(2025, MPC 문서 M.1.3)가 지형 통과에서 먼저 썼고, Sumo는 그 구조를 무거운 물체의 접촉 조작으로 옮겼다.

**travplan에 주는 의미.** travplan의 MPPI도 아래 층 위에 앉는다. 하나는 스워브 plant(1차 지연 0.2 s, 미끄럼, 모듈 기구학)다. 다른 하나는 Playground 휴머노이드다. 이 하체는 GR00T 분리형 WBC의 닫힌 루프를 1차 지연과 서기 문턱으로 본뜬다(시정수 0.4 s는 가정, Controller 문서 E.13).
스워브 쪽은 rollout에 지연을 넣자 권장 L1 + plant 레벨 3의 치명이 55에서 4로 줄었다(TP-0150). 휴머노이드는 지연과 서기 전환을 넣자 도달이 10번 중 6번에서 10번이 됐다(TP-0135). 두 결과 모두 시뮬의 하위 모델 자체가 1차 지연이라 rollout 모델과 거의 같다. 실제 하위 제어기와의 차이는 아직 재지 않았다.
Sumo는 같은 축의 끝에서 근사 대신 실제 하위 정책과 물리 엔진을 rollout에 넣는다. ==명령 공간을 하위 정책의 입력으로 바꾸고 그 정책을 rollout에 넣은 Sumo는, 같은 CEM으로 관절 명령을 직접 찾은 MPC가 절반을 넘기지 못한 옮기기 과제를 85% 이상 풀었다.== 85%는 그림 5의 막대 값이고, 본문은 '80% 이상'이라 적는다.
대가는 계산이다. 정책을 넣으면 rollout 시간이 두 배가 되고(표본 32개 × 1.5 s에 21.73 ms에서 43.45 ms), 표본 수는 travplan 파이썬 MPPI(768개 × 4 s)의 24분의 1이다.
그리고 아래 층에 가까운 rollout이 늘 낫지는 않다. 미끄럼까지 예측한 travplan의 `mppi_plant`는 belief 지도의 경사·거칠기로 미끄럼을 걸자 진행이 막혀, 도달이 239에서 189로 줄었다(MPC 문서 M.3.22).
예측 모델 계층(TP-0124)에서 잴 빈칸과, 메쉬 forward 샘플링(TP-0125)·학습 FDM(TP-0126)에 주는 것은 둘째 토글에 있다.

![Sumo Fig. 7](https://arxiv.org/html/2604.08508v3/img/task_freeze_frames_graded/tire_upright_frame_2.jpg)
*그림 — Sumo (Fig. 7a): 실물 Spot이 바닥에 누운 15 kg 타이어를 세우는 중간 장면이다. 그리퍼를 타이어 안쪽 테두리에 걸어 한쪽을 들어 올리고 있다. 원문은 이 과제를 팔, 몸통, 다리를 함께 써서 푼다고 적는다. 원문 그림 7은 여덟 과제의 연속 프레임을 모았고, 이 장은 (a) 타이어 세우기의 둘째 프레임이다. 출처: [arXiv:2604.08508](https://arxiv.org/abs/2604.08508)*

![Sumo Fig. 2](https://arxiv.org/html/2604.08508v3/system_overview.png)
*그림 — Sumo (Fig. 2): 위의 샘플링 MPC(초록)가 멀티스레드 rollout으로 비용을 줄여 20 Hz로 몸통·팔·다리 명령을 낸다. 아래 전신 정책(보라)은 그 명령과 로봇 상태로 50 Hz 관절 명령을 낸다. 물체 상태는 모션 캡처에서, 로봇 상태는 하위 API에서 온다. 오른쪽 아래가 Spot과 G1이다. 출처: [arXiv:2604.08508](https://arxiv.org/abs/2604.08508)*

<details markdown="1">
<summary>자세히: Sumo의 방법과 수식, 결과, 한계</summary>

**풀려는 문제.** 로봇보다 크거나 팔의 들기 한계보다 무거운 물체를 다리 로봇이 다루려면 몸 전체를 동적으로 써야 한다. 기존의 두 길은 저마다 막힌다.
끝에서 끝까지(E2E, end-to-end) RL은 새 조작 과제마다 보상을 짜고 다시 학습해야 하고, 학습 분포 밖의 물체로 넓히기 어렵다.
샘플링 MPC는 학습 없이 접촉이 많은 조작을 풀지만, 자유도가 높고 스스로 불안정한 과제에서는 좋은 해를 찾기 어렵다. 단일 사격(single shooting) rollout이 불안정계에서 발산하기 때문이다.
Sumo는 둘을 층으로 나눈다. RL은 험지에서도 강건한 보행을 오프라인으로 배우고, 접촉 조작의 결정은 실행 중 탐색이 맡는다.

**계보.**
- 샘플링 MPC 도구는 같은 연구소의 judo다(바로 앞 카드). Spot의 C++ 정책 rollout도 judo의 `mujoco_extensions`를 쓴다.
- Spot의 하위 정책은 ReLIC(CoRL 2025)이다. 세 다리로 걸으면서 네 번째 다리를 팔·몸통과 함께 조작에 쓸 수 있다. 코드는 [rai-opensource/relic](https://github.com/rai-opensource/relic)에 있다. README 배지는 MIT지만 LICENSE 파일은 비상업 연구용 RAI Institute Research License다.
- 원문이 가장 가깝다고 꼽은 선행 연구는 Kim 외(Science Robotics 2025)다. 샘플링 계획기 아래에 RL 정책을 두고 험지를 빠르게 지난다(MPC 문서 M.1.3 셋째 항목). Sumo는 같은 구조를 지형 통과가 아니라 물체 조작에 썼다.
- Sumo 1저자가 참여한 앞선 두 편이 이 논문의 관절 수준 기준선과 같은 계열이다. 첫째는 CMU의 Alvarez-Padilla 외(ICRA 2025)다([arXiv:2409.10469](https://arxiv.org/abs/2409.10469), [코드](https://github.com/jrapudg/RTWholeBodyMPPI) MIT).
  MuJoCo 병렬 rollout 30개로 관절 목표의 스플라인 매듭을 찾는 MPPI를 실물 Go1에 올렸고, 실물 다리 로봇의 첫 전신 샘플링 MPC라고 적는다.
  100 Hz로 0.4 s 앞을 보고, 로봇 키만 한 0.24 m 상자를 올랐다. 3.5 kg 상자는 정면 목표로 10번 중 9번, 오른쪽 앞 목표로 10번 중 6번 밀었다.
  둘째는 CMU에서 수행한 Zhang 외(ICRA 2026 예정)다([arXiv:2503.04613](https://arxiv.org/abs/2503.04613), [코드](https://github.com/johnzhang3/mujoco_mpc_deploy) MIT). MuJoCo 동역학과 유한차분 미분으로 iLQR를 돌려 Go1·Go2·H1 실물 전신 MPC를 했다.
  이 논문은 샘플링 MPC와 달리 iLQR가 두 다리 보행 같은 열린 루프 불안정 과제를 푼다고 적는다.
  그래서 Sumo의 기준선 결과를 '관절 수준 샘플링 MPC는 다리 로봇에서 안 된다'로 읽으면 안 된다. 같은 계열이 보행과 가벼운 상자 밀기는 실물로 해냈고, 차이는 무겁고 큰 물체의 접촉 조작에서 난다.
- 원문 II-D는 DTC를 포함한 선행 혼합 연구 넷을 '위 RL, 아래 MPC'로 묶고, Sumo를 그 반대라고 소개한다. 그런데 DTC는 궤적 최적화(TAMOLS)를 위에, RL 추종 정책을 아래에 둔다(B.14.2).
  둘의 차이는 층 배치가 아니다. DTC는 학습 루프 안에서 계획기가 낸 해를 기준으로 정책을 학습했고, Sumo는 따로 학습한 정책을 rollout 안의 예측 모델로 쓴다.
- 같은 팀의 Jacta(RAI Institute 페이지 표기 CoRL 2024, [arXiv:2408.01258](https://arxiv.org/abs/2408.01258))는 샘플링과 기울기 행동으로 탐색 트리를 키우는 계획기를 만들고, 그 해를 RL의 시연으로 넣었다. 실행 중 계획이 아니라 학습 자료를 만드는 쪽이다. Sumo는 Jacta를 인용하지 않는다.
- 앞선 형태가 둘 있다. judo 확장판의 Spot 의자 사례는 RL 보행 정책 위에서 CEM(17스레드, 3 s 지평)이 16 kg 의자를 10번 중 7번 세웠다. RAI Institute 블로그(2025-10)의 Spot 타이어 세우기는 평균 5.9 s(최고 3.7 s)였다. 타이어 굴리기는 계획기 대신 따로 학습한 상위 RL 정책이 맡았고, 학습에 GPU 한 장으로 약 24시간이 들었다.

**구조와 수식(III-C).** 전체 상태 $\mathbf s$는 로봇 부유 기저의 자세, 관절 위치와 속도, 물체의 자세와 속도를 쌓은 것이다. 표준 rollout은 관절 명령 $\mathbf u$로 다물체 시뮬레이터를 민다.

$$ \mathbf s_{k+1} = f(\mathbf s_k, \mathbf u_k) $$

Sumo의 계획기는 행동 $\mathbf a$를 표집한다. 사상 $g$가 행동을 정책 명령 $\mathbf c = g(\mathbf a)$로 바꾸고, 정책이 상태와 명령에서 관절 명령 $\mathbf u = \pi(\mathbf s, \mathbf c)$를 낸다. 계획기가 굴리는 것은 정책을 품은 동역학이다.

$$ \mathbf s_{k+1} = f'(\mathbf s_k, \mathbf a_k) \triangleq f\big(\mathbf s_k,\ \pi(\mathbf s_k, g(\mathbf a_k))\big) $$

정책은 50 Hz로 추론하고, 그 사이의 물리 스텝에는 같은 관절 명령을 유지한다. 공개 코드의 Spot은 0.01 s 물리 스텝 두 번마다 정책을 한 번 부른다(judo `tasks/spot/spot_base.py`의 `physics_substeps`).
원문이 꼽은 이점은 셋이다. 표본 공간이 작아진다. 정책이 안정화한 닫힌 루프를 굴리므로 단일 사격의 발산을 피한다. 보행을 정책이 맡으므로 비용에는 조작 목표만 적으면 된다.

![Sumo Fig. 3](https://arxiv.org/html/2604.08508v3/dynamics_comparison.png)
*그림 — Sumo (Fig. 3): (a) 표준 rollout은 관절 명령 u로 다물체 동역학 f를 바로 굴린다. (b) 정책을 넣은 rollout은 계획기 행동 a를 정책 π에 넣고, 정책이 현재 상태를 보고 낸 관절 명령 u로 f를 굴린다. 이 두 단계를 묶은 것이 f′다. 출처: [arXiv:2604.08508](https://arxiv.org/abs/2604.08508)*

**표집하는 것(III-D).** Spot 정책의 명령 $\mathbf c \in \mathbb R^{25}$는 다섯 묶음이다. 기본 표본은 몸통 속도와 팔 관절, 모두 9차원이다. 나머지 명령은 기본값으로 채운다.

| 명령 묶음 | 차원 | 기본 설정에서 |
|---|---|---|
| 몸통 SE(2) 속도 | 3 | 표집 |
| 팔 관절 | 6 | 표집 |
| 그리퍼 | 1 | 닫힘으로 고정 |
| 네 다리 관절 목표 | 12 | 0(다리는 정책이 낸다) |
| 몸통 pitch·roll·높이 | 3 | 기본 자세 |

과제가 필요로 하면 세 묶음을 더한다. 몸통 자세 3차원, 앞다리 7차원(선택 변수 $s_{\text{leg}} \in [-1, 1]$과 앞다리 관절 6개), 그리퍼 1차원이다.
$s_{\text{leg}} < -0.5$면 왼쪽, $s_{\text{leg}} > 0.5$면 오른쪽 앞다리만 명령을 받고, 그 사이면 다리 명령은 0이다. 그리퍼 행동은 0보다 크면 닫고, 아니면 연다(원문 식 4).
이산 선택도 연속값으로 표집하고 rollout 안에서 문턱으로 자른다. 그래서 어느 다리를 쓸지도 같은 분포 갱신이 함께 고른다.
G1은 몸통 SE(2) 속도와 팔 관절 목표를 표집한다. 이 정책은 팔 명령을 입력으로 받지 않으므로, 계획기의 팔 명령이 정책의 팔 출력을 덮어쓴다. 공개 코드의 G1 속도 범위는 전후·좌우 ±0.25 m/s, 회전 ±0.1 rad/s다(`sumo/tasks/g1/g1_base.py`).
v3는 계획에 중요한 하위 정책 인터페이스의 성질을 셋으로 정리했다. 명령 공간의 차원이 낮을 것, 닫힌 루프에서 명령의 효과가 일관될 것(표본 섭동이 예측 가능한 행동 변화를 낼 것), 빠르게 바뀌는 명령에도 안정할 것이다.
팔다리 끝점 목표를 받는 정책은 계획기가 접촉 위치를 직접 정하게 해 주지만, 힘이 지배하는 접촉 근처에서 정확한 추종을 학습하기 어렵다고 덧붙였다.

**분포와 최적화기(III-E, IV-A).**
- 표본 분포는 대각 공분산 가우시안이다. 매듭과 차원마다 잡음을 따로 뽑는다. 정규화 단위에서 뽑아 정책의 명령 한계로 자르고, 물리 단위로 옮긴다.
- 지평 1.5 s에 매듭 4개를 두고, 매듭 사이는 선형 보간한다. 0차 보간과 3차 보간도 고를 수 있다.
- 잡음 분산은 지평을 따라 0.02에서 0.6까지 선형으로 키운다. 계획의 앞부분은 다음 재계획 전에 실행되고, 앞선 반복에서 이미 다듬어졌기 때문이다.
- 직전 계획을 시간만큼 밀어 분포의 평균으로 쓰고(warm start), 잡음 없는 그 계획도 표본 하나로 남긴다.
- 갱신은 CEM이다. 비용이 가장 낮은 $E = 3$개 표본(elite)의 평균과 표준편차가 다음 분포다. 공개 코드는 표준편차를 $[\sigma_{\min}, \sigma_{\max}]$로 자른다(judo `optimizers/cem.py`).

$$ \bar{\mathbf A} \leftarrow \frac{1}{E} \sum_{i \in \mathcal E} \mathbf A^i, \qquad \boldsymbol\sigma \leftarrow \operatorname{std}_{i \in \mathcal E}\, \mathbf A^i $$

- 원문은 CEM, MPPI, CMA-ES가 같은 0차 정책 개선의 변형이라 갱신 규칙은 핵심이 아니라고 적는다. 공개 코드는 CEM, MPPI, Predictive Sampling을 바꿔 끼울 수 있다.

**비용(식 5·6·8, 부록 A).** 분석 과제의 비용은 세 항 이하다. 옮기기는 물체와 목표의 거리, 그리퍼와 물체의 거리, 물체 속도의 가중합이다.

$$ J_{\text{Move}} = w_{\text{goal}} \lVert \mathbf p_{\text{obj}} - \mathbf p_{\text{goal}} \rVert + w_{\text{gripper}} \lVert \mathbf p_{\text{gripper}} - \mathbf p_{\text{obj}} \rVert + w_{\text{vel}} \lVert \mathbf v_{\text{obj}} \rVert $$

세우기는 물체의 위쪽 축과 세계 $z$축의 정렬에 그리퍼 거리를 더한다. v1은 쿼터니언 차를 썼고, v3는 쿼터니언 비교의 모호함을 피하려고 축 정렬로 바꿨다.

$$ J_{\text{Upright}} = w_{\text{Upright}} \big(1 - \hat{\mathbf z}_{\text{obj}} \cdot \hat{\mathbf z}_{\text{world}}\big) + w_{\text{gripper}} \lVert \mathbf p_{\text{gripper}} - \mathbf p_{\text{obj}} \rVert $$

가중치는 다섯 물체에 공통이다. 옮기기는 순서대로 60·4·20이고, 세우기는 100·0.5다. 성공은 30 s 안에 목표 0.1 m(세우기는 0.1 rad) 안으로 들어와 속도가 0.05 m/s(세우기는 0.05 rad/s) 아래로 떨어지는 것이다.
실물 과제와 G1 과제는 과제별 항과 정규화 항을 더한다. 모든 과제에 공통인 안전 항은 지평 안에서 한 번이라도 몸통 높이가 문턱 아래로 내려간 rollout에 큰 벌점을 준다.

$$ J_{\text{safety}} = w_{\text{fall}} \cdot \mathbf 1\big[\min_t h^t_{\text{torso}} < h_{\min}\big], \qquad w_{\text{fall}} = 2500 $$

문턱은 Spot 0.35 m, G1 0.6 m다. 잡기 항은 그리퍼가 닫히다 막힌 정도로 잡았는지를 판정한다. 명령과 측정 관절각의 차이가 0.15 rad를 넘고 그리퍼가 완전히 닫히지 않았으면 잡은 것이다.
빈 공간에서 그리퍼를 끝까지 닫은 표본에는 벌점 1000을 준다. 계획기가 시뮬레이터 안의 가짜 잡기를 이용하지 못하게 하는 장치다. 원문은 이런 항이 시뮬에서는 무해하지만 실물에서는 비싼 국소 최소를 피하게 한다고 적는다.

**구현과 계산(III-C, 표 I).**
- rollout은 CPU MuJoCo를 C++ 스레드 풀로 병렬화했다. 32개를 1.5 s 굴리는 데 정책을 넣으면 43.45 ± 1.88 ms, 빼면 21.73 ± 1.86 ms였다(Intel Core i7-12700K). 둘 다 20 Hz 주기(50 ms) 안이다.
- 원문은 CPU를 고른 이유로 지연을 든다. GPU 배치는 처리량이 크지만 지연이 길고, 실시간 제어에서는 더 좋은 해를 늦게 내는 것보다 빨리 다시 계획하는 편이 낫다고 본다. 표본이 수백–수천 개 필요해지면 GPU 시뮬레이터(MuJoCo Warp)를 쓸 만하다고 적었다.
- 정책 추론의 부담이 작은 이유는 RL이 최적화 비용을 학습 때 미리 치렀기 때문이다. 원문은 rollout마다 QP 기반 제어기를 넣는 것보다 싸다고 적는다.
- 공개 코드의 Spot 경로에서는 rollout마다 스레드 하나가 MuJoCo 모델 사본을 맡는다. 제어 스텝마다 84차원 관측을 만들어 ONNX 정책을 한 번 부른다.
- 정책은 Isaac Lab에서 학습했고(ReLIC 부록), 코드에 Isaac Lab과 MuJoCo의 관절 순서 변환표가 있다. rollout 안에서 정책은 학습 때와 다른 시뮬레이터에서 도는 셈이다.

**sim-to-real(V-A, V-C).**
- 실물에도 분석과 같은 최적화기 설정(1.5 s, 표본 32개, 매듭 4개)을 썼다고 원문은 명시한다.
- 상태는 Spot 관절 엔코더(333 Hz)와 모션 캡처의 몸통·물체 자세(120 Hz)를 저역 통과 필터로 합친 것이다. 온보드 인식은 없다.
- rollout과 CEM 갱신은 AMD Threadripper Pro 5995WX(64코어) 데스크톱에서 비동기로 돈다. 관절 수준 명령은 WiFi로 Spot에 간다.
- 로봇과 물체의 MuJoCo 모델(MJCF)을 공개했고, 질량과 형상을 실물에 맞췄다. 타이어끼리의 높은 마찰처럼 시뮬레이터가 정확히 다루지 못하는 접촉은 sim-to-real 격차로 남는다(타이어 쌓기).

**결과 1: 실물 Spot(표 II, 과제마다 10회).** 모두 72/80이다(우리 합산). 실물에는 기준선이 없다.

| 과제 | 물체 | 성공 | 완료 시간 | 제한 |
|---|---|---|---|---|
| 타이어 세우기 | 타이어 15 kg | 10/10 | 9.2 ± 4.7 s | 30 s |
| 바리케이드 세우기 | 군중 통제용 바리케이드 16 kg | 9/10 | 10.5 ± 7.1 s | 30 s |
| 원뿔 세우기 | 교통 원뿔 3.5 kg | 9/10 | 10.2 ± 7.9 s | 30 s |
| 의자 세우기 | 의자 16.5 kg | 8/10 | 27.3 ± 19.1 s | 60 s |
| 타이어 쌓기 | 타이어 15 kg | 8/10 | 16.5 ± 8.4 s | 30 s |
| 바리케이드 끌기 | 바리케이드 15 kg | 9/10 | 20.2 ± 6.7 s | 30 s |
| 타이어 랙 끌기 | 랙 10 kg | 9/10 | 19.1 ± 6.2 s | 30 s |
| 상자 밀기 | 상자 20 kg | 10/10 | 38.3 ± 16.9 s | 90 s |

**결과 2: G1 시뮬레이션(표 III, 과제마다 10회, 제한 30 s).** 하위 정책은 mjlab의 기본 속도 추종 정책이고, 조작용으로 학습하지 않았다.

| 과제 | 성공 | 완료 시간 |
|---|---|---|
| 상자 10 kg 밀기 | 9/10 | 11.83 ± 2.97 s |
| 문 열고 지나가기 | 10/10 | 4.73 ± 0.98 s |
| 의자 16.5 kg 밀기 | 10/10 | 6.86 ± 0.288 s |
| 탁자 10 kg 밀기 | 8/10 | 4.86 ± 1.65 s |

**결과 3: 시뮬 분석(그림 4·5·6, v3 번호).** v1에서는 그림 4와 5가 서로 바뀌어 있다. 원문은 세 그림의 수치를 표로 적지 않았고, arXiv HTML판의 세 그림은 SVG다.
아래 값은 SVG의 막대 높이와 곡선 좌표를 눈금으로 환산한 것이고, 프로젝트 페이지의 래스터 그림과 맞는다. Sumo는 과제마다 20회 평가했다(IV-B). 기준선의 평가 횟수는 원문에 없다.

| 옮기기 성공률(그림 5) | 상자 | 의자 | 원뿔 | 타이어 | 타이어 랙 |
|---|---|---|---|---|---|
| Sumo | 0.85 | 0.95 | 1.00 | 1.00 | 1.00 |
| E2E RL, 물체마다 학습 | 0.98 | 1.00 | 1.00 | 0.16 | 0.00 |
| E2E MPC, 관절 명령 50 Hz | 0.00 | 0.30 | 0.10 | 0.50 | 0.30 |

- E2E RL은 mjlab에서 PPO로 환경 4,096개, 5,000회 반복 학습했다. 보상 항은 15개이고, 과제마다 GPU 약 2시간이 든다. 상자에서 보상을 맞춘 뒤 다른 물체에는 같은 설정을 썼다. Sumo의 비용은 세 항이다.
- E2E MPC는 같은 CEM이 관절 명령을 직접 찾는다. 비용은 Predictive Sampling 논문(MuJoCo MPC)의 보행 비용에 옮기기 비용을 더했고, 50 Hz로 갱신했다.

![Sumo Fig. 5](https://sumo.rai-inst.com/assets/img/hierarchy_comparison_standalone.png)
*그림 — Sumo (Fig. 5): 다섯 물체를 목표로 옮기는 시뮬 과제의 성공률이다(v3 번호이고, v1에서는 그림 4였다). 노랑은 Sumo, 보라는 물체마다 같은 보상 설계로 학습한 E2E RL, 남색은 같은 CEM으로 관절 명령을 직접 찾는 E2E MPC다. E2E RL은 상자·의자·원뿔에서 Sumo와 비슷하지만 타이어와 타이어 랙에서 무너지고, E2E MPC는 어느 물체에서도 0.5를 넘지 못한다. 출처: [arXiv:2604.08508](https://arxiv.org/abs/2604.08508), 이미지 파일은 [프로젝트 페이지](https://sumo.rai-inst.com)*

| 상자로만 맞춘 위 층을 다른 물체와 목표에(그림 4) | 상자 | 의자 | 원뿔 | 타이어 | 타이어 랙 |
|---|---|---|---|---|---|
| 옮기기, Sumo(물체 모델만 바꿈) | 0.85 | 0.95 | 1.00 | 1.00 | 1.00 |
| 옮기기, E2E RL | 1.00 | 0.40 | 0.62 | 0.20 | 0.10 |
| 옮기기, 계층형 RL(HRL) | 0.96 | 0.56 | 0.00 | 0.00 | 0.02 |
| 세우기, Sumo(비용만 바꿈) | 1.00 | 0.95 | 1.00 | 0.95 | 0.95 |
| 세우기, E2E RL | 0.04 | 0.14 | 0.04 | 0.16 | 0.02 |
| 세우기, HRL | 0.00 | 0.18 | 0.14 | 0.02 | 0.16 |

- HRL은 Sumo와 같은 하위 정책을 같은 명령 공간으로 조종하는 학습 상위 정책이다. 1.5 kg 상자의 크기, 무게, 마찰을 무작위화해 학습했다.
- 어느 상위 정책도 물체의 형상이나 관성을 입력으로 받지 않는다. Sumo에서 물체 정보는 계획기의 시뮬 모델로만 들어간다.
- 조율 비용(그림 6). 상자 옮기기의 비용 가중치를 베이즈 최적화로 다섯 번 따로 찾았다. 다섯 번 평균의 최고 성공률이 0.8에 닿는 데 Sumo는 CPU 약 0.5시간, HRL은 GPU 약 16시간이 걸렸다.
  0.9에는 약 2시간과 약 35시간이 걸렸고, 마지막 값은 둘 다 0.92–0.93이다. 이 값도 SVG에서 읽었다. 원문은 하드웨어를 맞춘 비교가 아니라 실무 조율 루프의 벽시계 비교라고 적는다.

**한계.** 저자가 밝힌 것:
- 상태 추정과 계획을 외부 장치에 기댄다. 완전한 온보드 배치는 앞으로 할 일로 남겼고, 소형 컴퓨터(M 시리즈 Mac mini)라면 계산이 가능할 것으로 본다.
- 시뮬에만 기대는 방법이라 sim-to-real 격차가 남는다. 저자들은 충분히 좋은 모델을 만드는 일이 시행착오가 필요한 기술이라고 적었고, 실행 중에 물체 파라미터를 고치는 시스템 식별과 모델 학습이 도움이 될 것으로 본다.
- 사람의 사전 지식을 쓰지 않는다. 기반 모델이 목표, 물체 모델, 비용을 주고 Sumo가 실행하는 방향을 다음 과제로 들었다.
- RAI Institute 블로그(2025-10)는 앞선 버전이 물체 크기에 대해 조금만 일반화한다고 적었다.

우리가 보기에:
- 정책을 넣은 rollout의 비교 대상은 정책 없는 관절 수준 MPC뿐이다. 하위 루프를 단순화한 모델(명령이 곧 속도라는 기구학, 1차 지연, 학습 전방 모델)과는 비교하지 않았다. 그래서 정책 자체가 필요한지, 닫힌 루프의 근사로 충분한지는 이 논문으로 답할 수 없다.
- E2E MPC는 Sumo와 세 가지가 함께 다르다. 행동 공간은 관절 명령이고, 비용에는 보행 비용이 더해지고, 갱신 주기는 50 Hz다(Sumo는 20 Hz). 표본 수는 원문에 없다. 그래서 그림 5의 차이를 하위 정책 하나의 효과로 읽지 않는다.
- 실물은 과제마다 10회이고, 분석 기준선의 평가 횟수는 적혀 있지 않다. 기준선 막대가 0.02 간격이라 약 50회로 보이지만 추정이다.
- 공개 코드의 Spot 기본값은 원문 설정과 다르다(`sumo/controller/overrides.py`·`optimizer_overrides.py`). 지평 2.0 s에 표본 24개, 매듭 3개, ramp 계수 3.5다.
  원문은 분석과 실물 모두에 1.5 s 지평, 표본 32개, 매듭 4개를 썼다고 적는다. 그래서 공개 기본값으로는 표 II의 설정을 그대로 재현하지 않는다.
- 공개 G1 rollout은 정책을 물리 한 스텝(5 ms)마다 부른다(`g1_extensions/g1_rollout.cpp`). 본문의 '50 Hz로 추론하고 사이 스텝에는 유지한다'와 맞는 것은 Spot 경로다.
- 공개 코드는 rollout 하나가 벽시계로 0.125 s(Spot), 0.2 s(G1)를 넘으면 남은 스텝을 마지막 상태로 채운다. 잘린 rollout의 비용이 달라지는데, 원문은 이 장치를 적지 않았다.
- 그리퍼 선택의 부호가 원문과 공개 코드에서 다르다. 식 4는 행동이 0보다 크면 닫지만, 공개 judo 코드는 선택 값이 0보다 작으면 닫힘으로 고정한다.
- 기여 목록은 데이터셋도 적지만, 공개 저장소에서 데이터셋 내려받기는 찾지 못했다(2026-10-07 확인). 실행과 rollout 기록을 HDF5로 남기는 도구(`run_mpc`)는 있다.
- 원문 안에 작은 불일치가 있다. IV-C는 계층형 RL이 상자에서 100%라 적지만 그림 4의 막대는 0.96이다. 그림 6 캡션의 색 설명(파랑, 빨강)은 실제 선 색(노랑, 보라)과 다르다. 바리케이드 끌기의 무게는 프로젝트 페이지가 16 kg, 원문이 15 kg이다.

</details>

<details markdown="1">
<summary>자세히: Sumo에서 travplan이 가져올 것</summary>

**travplan에 주는 것.** 다섯 가지다.

첫째, 예측 모델 계층(TP-0124)의 빈칸이다. travplan의 계층은 셋이다(MPC 문서 M.1.3). 기구학은 `SwerveModel`, 동역학은 plant의 지연과 미끄럼을 넣은 `LagSlipSwerveModel`이다. 학습 층은 지금 GP 잔차뿐이고, FDM은 대기 중이다(TP-0126). Sumo의 rollout은 그 위의 점이고, 하위 제어기 자체와 전체 물리를 굴린다.
아래 표는 rollout에 아래 층을 얼마나 넣었는지의 축만 보여 준다. 과제가 달라 숫자끼리는 비교하지 않는다.

| rollout에 넣은 아래 층 | 어디서 | 결과 |
|---|---|---|
| 없음(명령이 곧 속도) | travplan `mppi`, 권장 L1 + plant 레벨 3 | 360 중 221 도달, 치명 55(TP-0149) |
| 1차 지연 0.2 s | travplan `mppi_plant_lag`, 같은 조건 | 239 도달, 치명 4(TP-0150) |
| 1차 지연과 belief 지도로 건 기댓값 미끄럼 | travplan `mppi_plant`, 같은 조건 | 189 도달, 치명 4, 시간 초과 167(MPC 문서 M.3.22) |
| 1차 지연 0.4 s(가정)와 서기 문턱 | Playground 휴머노이드 MPPI(GR00T WBC를 본뜬 하체) | 10번 중 10번 도달, 지연을 모르면 6번(TP-0135) |
| 학습한 견인 분포의 왼쪽 꼬리 | EVORA, Spot 실외(이 소절의 EVORA 카드) | 기준선과 기댓값 견인보다 도달 시간이 짧다(왕복 3번) |
| 정책 없이 관절 명령을 직접 계획 | Sumo의 E2E MPC | 옮기기 0.00–0.50 |
| 실제 하위 정책과 전체 물리 | Sumo | 옮기기 0.85–1.00, 실물 72/80 |

Sumo가 보인 것은 마지막 두 줄의 차이이고, travplan이 보인 것은 처음 네 줄의 차이다. 1차 지연 근사와 실제 하위 제어기 사이는 아무도 재지 않았다.
시뮬에서는 스워브 plant(`robot/plant.py`)를 정확히 안다. 그 plant를 참값 지형과 함께 rollout에 넣은 줄이 '오라클 상한'이고, belief 지도와 함께 넣은 줄은 따로 잰다. M.3.22처럼 plant에 더 가까운 모델이 belief 지도 위에서는 진행을 막을 수 있으므로, 정확도와 성적이 함께 오른다고 가정하지 않는다.
`SwervePlant`는 조향각 상태와 난수 미끄럼을 가진 로봇 한 대용 numpy 모델이라, 배치로 바꾸는 일이 먼저다. 이 줄은 근사의 손실을 재는 상한이지 검증이 아니다. 명목 모델과 plant가 같으면 아무것도 검증되지 않는다는 경계(MPC 문서 M.2)는 그대로다.

둘째, 계산 예산이다. Sumo는 계획 한 번에 정책을 2,400번 추론한다(32개 × 1.5 s × 50 Hz, 우리 계산). Playground MPPI는 표본 256개를 4 s 굴린다(`docs/playground/js/control.js`).
여기서 1차 지연 근사 대신 GR00T 하체 정책(50 Hz, Controller 문서 F.8)을 rollout에 넣으면 계획 한 번에 51,200번 추론한다. Sumo의 약 21배다(우리 계산).
그래서 표본 전체에 실제 하위 루프를 넣는 길보다 두 단계가 현실적이다. 모든 표본은 싼 모델로 굴리고, 상위 몇 개만 실제 하위 루프로 다시 굴린다. Sumo가 가장 가깝다고 꼽은 Kim 외(2025)가 이 구조다(MPC 문서 M.1.3).

셋째, 메쉬 forward 샘플링(TP-0125)과의 관계다. Sumo의 rollout은 로봇(기본 도형 충돌 모델)과 물체(충돌 메쉬)의 접촉을 물리로 굴리고, 표본 32개에 43 ms가 든다.
TP-0125는 물리가 아니라 2.5D 지도 위의 기하 판정(접지 높이, 자세, 하부 간섭, 전복 여유)이다. 그래서 훨씬 싸고 표본 전체에 쓸 수 있다. 물리와 하위 제어기를 함께 굴리는 판정은 그 위의 마지막 검증 단계로 둔다.

넷째, 학습 FDM(TP-0126)과 다른 점이다. Sumo는 전방 모델을 배우지 않는다. 시험 때 물체 모델(MJCF)을 바꿔 끼우고, 세계 상태는 모션 캡처가 준다.
FDM(B.14.3)은 정책·로봇·지형을 함께 자료로 배우고 실패 확률로 위험을 낸다. travplan의 세계는 가림이 있는 2.5D belief 지도이고, 틀린 지도 위의 물리 rollout은 틀린 답을 확신한다. M.3.22의 미끄럼 예측이 그 예다.
travplan은 불확실성을 따로 다룬다. 가림으로 못 본 칸은 belief 지도의 채움과 상한으로(TP-0044·TP-0047), 동역학의 불확실성은 GP 분산과 확률 제약으로(TP-0076) 들어간다. Sumo의 rollout에는 그런 장치가 없다. 그래서 Sumo식 rollout은 지도가 정확한 곳(시뮬레이션, P1 Isaac)에 먼저 맞는다.
TP-0126의 자료에는 쓸 것이 있다. 무작위 명령열뿐 아니라 MPPI가 실제로 고른 표본에서도 자료를 모아야 한다(FDM도 학습 후반에 계획기 명령을 섞었다, B.14.3). Sumo의 `run_mpc`가 계획 스텝마다 모든 rollout의 상태와 비용을 HDF5로 남기는 방식이 그 예다.

다섯째, 온라인 탐색을 위에 남긴다는 근거다. 그림 4에서 같은 하위 정책 위의 학습 상위 정책(HRL)은 상자 밖에서 무너졌고, 실행 중 계획은 물체 모델과 비용만 바꿔 넘어갔다.
travplan에서 이 손잡이는 MPPI의 `CostTerm` 목록이다. 확률 제약(TP-0076)도 재학습 없이 비용 항 하나로 들어갔다. 학습 Controller(`TinyPolicy`, TP-0128)는 새 항마다 다시 학습해야 한다.
갱신 규칙보다 rollout 모델과 비용이 중요하다는 점도 같다. Sumo는 갱신 규칙이 핵심이 아니라고 적었고, travplan에서도 더 센 최적화기가 같은 예산의 MPPI를 넘지 못했다(TP-0130, MPC 문서 M.3.20).
아래 층의 인터페이스 조건(첫째 토글의 셋)은 travplan에서도 보인다. Playground 휴머노이드의 서기 문턱(0.05)은 명령 효과가 갑자기 바뀌는 불연속이고, travplan MPPI는 그 전환을 rollout에 함께 넣었다(Controller 문서 E.13).
스워브 plant에서 명령 방향이 빨리 바뀌면 모듈이 반전하고 조향 속도 한계에 걸린다. 우리가 보기에 이 둘이 둘째 조건(명령 효과의 일관성)과 셋째 조건(빠른 명령 변화에도 안정할 것)이 travplan에서 나타나는 모습이다.

다른 점도 분명하다. Sumo는 모션 캡처 실험실에서 모델을 아는 무거운 물체를 다뤘다. travplan은 LiDAR와 스테레오로 만든 지도 위에서 보도를 달리고 물체 접촉이 없다.
travplan의 오차는 지도와 plant 양쪽에서 온다. 지도 쪽은 가림과 belief 채움이고, plant 쪽은 지연과 미끄럼이다(TP-0149·TP-0150). 가져올 것은 조작 기법이 아니라 rollout 설계와 계산 예산이다.

</details>

**SMPC 시연 + 희소 보상 RL(RAI Institute) — 시뮬레이션의 샘플링 MPC가 만든 시연으로 off-policy RL을 띄우고, 희소 보상만으로 교사보다 빠른 정책을 얻는다**([arXiv:2608.12063](https://arxiv.org/abs/2608.12063), Schuck·Sorokin·Manni·Ta·Schoellig·Hutter·Le Cléac'h·Brüdigam, RAI Institute·TU Munich·ETH Zürich, 2026-08, 프로젝트 페이지 표기 CoRL 2026 spotlight, [프로젝트](https://pages.rai-inst.com/smpc2rl/)).
Sumo와 같은 팀의 다른 갈래다. Sumo가 샘플링 MPC를 실행 중에 돌린다면, 이 논문은 샘플링 MPC(SMPC, sample-based MPC)를 시뮬레이션에서만 돌려 시연 자료를 만든다.
위 층이 몸통 평면 속도와 팔 관절 목표의 변화량을 내고, 고정한 ReLIC 방식 정책이 균형을 잡는다. 교사 SMPC는 Predictive Sampling 계열이고 MuJoCo Warp에서 돈다. 지평은 1 s(50 Hz × 50스텝)이고, 스플라인 매듭 10개와 타일당 표본 256개를 쓴다.
밀집 비용을 몇 분 만에 손으로 맞추고, 타일 여러 개를 GPU에서 묶어 시간당 표본 100만 개를 만든다. 가장 어려운 과제는 400만 개(GPU 4시간)가 필요했다.
학생은 FastTD3(병렬 시뮬레이션용 TD3 변형)를 고친 off-policy RL이다. 보상은 목표 도달 0, 넘어짐 $-2/(1-\gamma)$, 그 밖 $-1$뿐이다. 처음에는 재생 버퍼의 50%를 시연으로 채우고(RLPD 방식, 강화학습 문서 R.10), 성공률이 10%를 넘으면 시연을 뺀다.
팔 달린 Spot(목표점 이동, 상자 밀기, 타이어 세우기와 굴리기)과 G1(상자 밀기)에 올렸다. 학습한 정책은 과제를 SMPC보다 빨리 끝냈고(일부 과제는 50% 넘게), 소요 시간의 표준편차가 11–45% 줄었다.
반대로 교사의 해가 여러 갈래(다리로 차기, 어깨로 밀기, 타이어 안으로 들어가기)로 섞이면 학습이 완전히 실패했다. 다리·몸통 접촉 항을 넣어 팔을 쓰는 한 갈래로 모으자 학습됐다. 시연을 오래 남겨 두어도 학습이 느려졌다.

**travplan에 주는 의미.** Planner D의 시연도 Guidance 경로를 따르는 MPPI(샘플링 MPC)가 만든다(B.8.3). 이 논문은 같은 종류의 교사로 두 가지를 보였다. 시연은 탐색을 여는 데만 쓰고 일찍 빼야 학생이 교사를 넘는다. 그리고 교사의 해가 여러 갈래로 섞이면 학습이 무너진다.
원문은 원인을 둘로 적는다. 단봉·마르코프 RL 정책과, warm start에 따라 해가 갈려 관측만으로 정해지지 않는 SMPC다. Planner D(flow matching)는 앞의 문제를 덜 겪는다.
travplan의 교사 MPPI는 상태마다 새 제어기를 만들어 0에서 시작하므로 직전 상태의 해를 물려받지 않는다(`scripts/train_planner_d.py`). 그래도 표본 난수에 따라 고르는 갈래가 달라질 수 있어, 비슷한 관측에 다른 갈래의 라벨이 붙을 수 있다.
B.8.3이 적은 '단일 모드 교사'의 공백을 MPOT 같은 다봉 교사(B.10.1)로 메울 때도, 교사의 해가 관측의 함수인지부터 확인해야 한다. 희소 보상은 지금 RL 후학습(TP-0066)의 밀집 보상과 맞대 볼 후보다. 지금 후학습은 후보를 진행, cost, 치명, 부드러움으로 채점한다(B.15.3).

![SMPC 시연 + 희소 보상 RL Fig. 2](https://arxiv.org/html/2608.12063v1/figures/tire_roll_blurred.png)
*그림 — SMPC 시연 + 희소 보상 RL (Fig. 2 일부): 희소 보상만으로 학습한 정책을 실물에 올린 장면 가운데 하나로, 팔 달린 Spot이 타이어(14.3 kg)를 굴린다. 원문 그림 2는 다섯 과제의 실물 장면을 모았다. 출처: [arXiv:2608.12063](https://arxiv.org/abs/2608.12063)*

**EVORA — 명령 대비 실현 속도의 비(견인)를 분포로 배워, MPPI rollout을 그 분포의 나쁜 꼬리로 굴린다**([arXiv:2311.06234](https://arxiv.org/abs/2311.06234), Cai·Ancha·Sharma·Osteen·Bucher·Phillips·Wang·Everett·Roy·How, MIT·Boston Dynamics AI Institute 등, IEEE T-RO 40, 2024, [프로젝트](https://xiaoyi-cai.github.io/evora/), [코드](https://github.com/mit-acl/mppi_numba) MIT).
견인(traction)은 실현 속도를 명령 속도로 나눈 값이다. 단륜 모델에서 직진 속도에 $\psi_1$, 회전 속도에 $\psi_2$를 곱하고, 둘 다 0과 1 사이다.
신경망이 높이·의미 분할 지도 조각을 받아 0–1을 나눈 칸 위의 견인 분포를 낸다. 출력이 디리클레 분포의 모수인 증거 학습(evidential learning)이라, 한 번의 추론으로 두 불확실성을 함께 낸다.
우연 불확실성(같아 보이는 풀도 견인이 다르다)은 분포의 퍼짐에 담는다. 인식 불확실성(학습 때 못 본 지형)은 잠재 특징의 밀도로 잰다(normalizing flow).
계획기는 MPPI다. 표본 명령열마다 견인 분포의 왼쪽 꼬리 CVaR(conditional value at risk)로 상태를 굴린다(CVaR-Dyn). CVaR는 가장 나쁜 $\alpha$ 비율의 평균이다(배경 0.3). 밀도가 문턱 아래인 칸은 분포 밖(OOD, out-of-distribution) 지형으로 보고 벌점을 준다.

$$ \bar{\mathbf x}_{t+1} = F\big(\bar{\mathbf x}_t,\ \mathbf u_t,\ \bar{\boldsymbol\psi}_t\big), \qquad \bar\psi_{i,t} = \mathrm{CVaR}^{\leftarrow}_{\alpha}\big(\psi_{i,t} \mid \mathbf o(\bar{\mathbf x}_t)\big) $$

$\alpha = 1$이면 기댓값 견인으로 굴리는 WayFAST와 같다. 비용의 CVaR를 견인 지도 표본으로 직접 줄이는 CVaR-Cost보다 rollout이 한 번이라 싸다.
Spot 실험은 1저자가 Boston Dynamics AI Institute에서 인턴으로 일할 때 했다. 명령 속도와 Spot 내장 오도메트리로 견인을 재고 5분 걸은 자료로 학습했으며, Jetson AGX Orin에서 5 Hz, 8 s 지평, rollout 800개로 계획했다.
왕복 3번(6회)에서 CVaR-Dyn($\alpha$ 0.9)의 도달 시간이 가장 짧았다. 비교 대상은 견인을 명목값으로 두고 풀·덤불에 벌점을 준 기준선, 기댓값 견인(WayFAST), CVaR-Cost다. 학습 때보다 키 큰 풀이 있는 시험장에서는 OOD 벌점을 켜야 사람 개입 없이 도달했다.

**travplan에 주는 의미.** RAI Institute 공저 연구 가운데 travplan의 plant와 가장 직접 닿는다. 스워브 plant의 미끄럼은 이동 속도에 $(1 - s)$를 곱하고 회전은 그대로 둔다(TP-0033). EVORA의 직진 견인이 바로 이 $(1 - s)$이고, travplan에서 회전 견인은 1이다.
travplan이 이미 가진 세 장치와 짝이 맞는다. 미끄럼을 rollout에 넣은 `mppi_plant`(TP-0150), 명목 모델 위의 GP 잔차(TP-0068), GP 분산으로 세운 확률 제약(TP-0076)이다.
다른 점은 미끄럼을 어디서 읽느냐다. `mppi_plant`는 plant의 미끄럼 식을 잡음 없이 belief 지도의 경사·거칠기에 적용한다. EVORA로 치면 $\alpha = 1$(기댓값)에 가깝다. 그러자 Guidance 스택의 bumps_potholes 레벨 3에서 30개 중 28개가 첫 과속방지턱 앞에서 멈췄다(MPC 문서 M.3.22).
EVORA는 같은 종류의 지형을 실제로 지나간 기록으로 분포를 배웠고, 비관의 정도를 $\alpha$ 하나로 조절했다. travplan에서 시험할 순서는 셋이다. 미끄럼을 plant·실물 기록에서 분포로 배우고(Controller 문서 E.10의 ② 지형에서 미끄럼으로 가는 자리), $\alpha$를 짝 비교로 훑고, 치명이 하나라도 늘면 채택하지 않는다.
WVN(인식 문서 A.7)도 명령 대비 실제 속도를 라벨로 쓰지만 점수 하나로 줄인다. 같은 연구실의 코드 `mppi_numba`는 참고문헌 D.13.2(ACL)에 이미 있다. EVORA의 계획기는 명목 명령의 변화율 공간에서 표본을 뽑는 SMPPI(Controller 문서 B.5)를 썼고, 이것도 travplan에 있다.

![EVORA Fig. 2](https://arxiv.org/html/2311.06234v2/Figs/intro_figure_overall_architecture.png)
*그림 — EVORA (Fig. 2): (a) Spot을 몰아 지나간 길의 견인 값과 높이·의미 지도를 모은다. (b) 견인 분포(디리클레)를 내는 예측기와 그 잠재 특징의 밀도를 내는 normalizing flow를 함께 학습한다. (c) 배치 때 샘플링 MPC가 같은 명령열을 명목 견인으로 굴리면(빨간 점선) 멀리 나아가 크게 돌지만, 견인 분포의 왼쪽 꼬리 CVaR로 굴리면(파란 화살표) 덜 나아가고 덜 돈다. 밀도가 문턱 아래인 지형(하늘색)은 OOD로 피한다. 출처: [arXiv:2311.06234](https://arxiv.org/abs/2311.06234)*

**Spot의 RL 보행(Boston Dynamics) — 경로 계획기와 MPC 보행 제어기 사이에 RL 정책을 넣어 고객 로봇에 출하했다**([Boston Dynamics 블로그 2024-03-19](https://bostondynamics.com/blog/starting-on-the-right-foot-with-reinforcement-learning/), Spot 소프트웨어 4.0(2024-02), [RL Researcher Kit](https://bostondynamics.com/reinforcement-learning-researcher-kit/)).
이전 Spot은 걸음 기준이 서로 다른 MPC 지평 수십 개를 1 ms 안에 함께 풀고, 점수 함수로 하나를 골랐다. 넘어짐 사이 평균 시간은 수백 시간이었다.
Boston Dynamics가 든 단점은 둘이다. MPC 여럿을 함께 푸는 계산이 비싸고, 새 실패를 고치려 선택 함수를 바꾸면 다른 상황이 나빠질 위험이 있다.
새 구조에서는 RL 정책이 경로 계획기의 궤적과 상태·지도를 받아, 궤적과 걸음새를 기존 모델 기반 보행 제어기에 넘긴다. 학습은 계단 치수·노면 거칠기·마찰을 무작위로 바꾼 시뮬레이션 백만 번 이상이다.
검증은 두 단계다. 병렬 시뮬레이션에서 새 장면은 나아지고 기존 수백 장면은 그대로인지 본 뒤, 주당 2,000시간 넘게 도는 사내 Spot 무리에 올린다. 무리에서 나온 넘어짐 가운데 시뮬레이션에서 재현되는 것은 학습 또는 평가 집합에 넣는다.
Boston Dynamics는 미끄럽고 고르지 않은 바닥에서 덜 넘어진다고 적었지만 수치는 공개하지 않았다. 2024-03에는 NVIDIA, AI Institute(지금 RAI Institute)와 함께 RL Researcher Kit를 발표했다. 관절 수준 API 사용권, Jetson AGX Orin 탑재 장치, Isaac Lab 기반 Spot 시뮬레이션 환경을 묶은 것이고, 첫 고객이 AI Institute였다(다음 카드).

**travplan에 주는 의미.** 이전 Spot의 '후보 여럿을 풀고 점수로 고르기'는 Planner D의 표본과 선택기에 해당한다. Boston Dynamics가 든 위험(새 실패를 고치려 선택 함수를 바꾸면 다른 상황이 나빠질 수 있다)은 travplan 선택기에도 생길 수 있다. 지금까지 Guidance 폴백(TP-0078)은 레벨 0과 보행자 성적을 지켰다(B.15.2).
'새 장면은 나아지고 기존 수백 장면은 그대로'라는 출하 기준은 짝 비교와 잡음 바닥으로 가르는 travplan의 판정(B.15.2)과 같은 생각이다. 실패를 시뮬레이션으로 옮겨 학습·평가 집합에 넣는 순환은 실물 주행이 시작된 뒤의 절차로 sim-to-real 프로토콜(TP-0043)에 넣을 만하다.

![Spot RL 보행 제어](https://bostondynamics.com/wp-content/uploads/2024/03/locomotion-with-rl.png)
*그림 — Spot RL 보행 제어 (Boston Dynamics 블로그 그림): 경로 계획기가 명령과 장애물에서 궤적을 내고, RL 정책이 그 궤적과 상태·지도를 받아 궤적과 걸음새를 보행 제어기에 넘긴다. 보행 제어기가 구동 명령을 낸다. 출처: [Boston Dynamics 블로그](https://bostondynamics.com/blog/starting-on-the-right-foot-with-reinforcement-learning/)*

**Spot 고속 RL(RAI Institute) — 시뮬레이션 파라미터를 분포 거리로 맞춘 RL 단독 정책으로 Spot이 5.2 m/s로 달렸다**([arXiv:2504.17857](https://arxiv.org/abs/2504.17857), Miller·Yu·Brauckmann·Farshidian, ICRA 2025, [RAI Institute 페이지](https://rai-inst.com/resources/papers/high-performance-reinforcement-learning-on-spot/), [학습 환경](https://github.com/isaac-sim/IsaacLab/tree/main/source/isaaclab_tasks/isaaclab_tasks/manager_based/locomotion/velocity/config/spot) BSD-3-Clause).
RL Researcher Kit의 관절 수준 API로 MPC 없이 정책 하나가 Spot을 몰고, 원문은 이것을 Spot 실물의 첫 공개 끝에서 끝까지 RL 정책이라고 적는다. 학습은 Isaac Lab과 rsl_rl, 배포는 Jetson Orin이다.
명령열 넷을 실물에서 5번씩, 시뮬레이션에서 여러 번 굴린다. 4 m/s 달리기, 여섯 방향 1.5 m/s 이동, 무작위 명령, 사람 조종이다. 관절 위치·속도·행동의 분포 차이를 Wasserstein 거리와 MMD(maximum mean discrepancy)로 잰다.
그 차이를 목적 함수로 CMA-ES가 관절 마찰 2개와 토크-속도 곡선 6개, 모두 8개의 파라미터를 맞췄다(반복 100회, 개체 10). 원문은 토크 측정이 필요한 블랙박스 actuator net(B.14.1) 대신 이 회색 상자 모델을 골랐다.
한 번 맞추고 다시 학습하자 실물 최고 속도가 3.8에서 5.2 m/s로 올랐고, 이전 정책이 실물에서 실패하던 네 발이 모두 뜨는 걸음도 됐다. 원문은 기본 Spot 제어기의 최고 속도를 1.6 m/s로 적는다.

**travplan에 주는 의미.** 실물 주행이 시작되면 첫 주행 기록으로 plant 파라미터를 맞추는 절차가 필요하다(시뮬레이션 문서 S.6.2, TP-0043). 이 논문은 궤적을 시점마다 맞추지 않고 분포로 맞춘다. 시작 상태를 같게 만들 필요가 없고, 시간에 따라 오차가 쌓이는 문제를 피한다.
travplan에서는 같은 명령열로 실물과 plant를 굴린 뒤, 명령 대비 실현 twist의 분포 차이를 줄이도록 스워브 plant의 지연과 미끄럼 파라미터를 맞추면 된다. plant는 `robot/plant.py`(TP-0033·TP-0034)이고, 맞춘 값은 지연 rollout(TP-0150)과 잔차 학습(TP-0068)이 함께 쓴다. 같은 연구소의 ReLIC도 무릎 토크-속도 한계를 실물·시뮬 rollout의 Wasserstein 거리를 CMA-ES로 줄여 맞췄다.

![Spot 고속 RL Fig. 1](https://arxiv.org/html/2504.17857v3/images/spot_track.png)
*그림 — Spot 고속 RL (Fig. 1): 이 정책으로 트랙을 5.2 m/s로 달리는 Spot이 네 발이 모두 뜬 순간이다. 등에 탑재 장치가 얹혀 있다. 원문 캡션은 이 걸음을 gallop으로, 본문은 flying trot으로 적는다. 출처: [arXiv:2504.17857](https://arxiv.org/abs/2504.17857)*

**ZEST — 모션 캡처·영상·애니메이션을 따라 하는 RL 정책을 시뮬레이션에서만 학습해 Atlas·G1·Spot에 바로 올렸다**([arXiv:2602.00401](https://arxiv.org/abs/2602.00401), Sleiman 외 27명, 교신 저자 Farshidian, RAI Institute·Boston Dynamics, Science Robotics 11(117) eaec7695, 2026-08, [doi:10.1126/scirobotics.aec7695](https://doi.org/10.1126/scirobotics.aec7695), [협력 발표 2025-02-05](https://rai-inst.com/resources/press-release/boston-dynamics-atlas-partnership/)).
두 기관은 2025-02에 전기 Atlas의 공동 RL 학습 파이프라인을 발표했고, ZEST는 두 기관이 함께 쓴 방법 논문이다. 정책은 현재 고유감각과 바로 다음 한 스텝의 기준 상태만 보고, 기준 관절각에 더할 잔차를 낸다. 이력은 직전 행동 하나뿐이고, 미래 기준 창과 상태 추정기는 쓰지 않는다.
어려운 구간을 실패율에 따라 더 자주 뽑는 적응 표집과, 몸통을 받쳐 주다가 줄여 가는 보조 렌치 커리큘럼으로 옆돌기, 브레이크댄스, 포복을 배웠다. 기술 하나의 정책을 NVIDIA L4 GPU 한 장으로 약 10시간 학습했다(Isaac Lab, PPO).
시뮬레이션에서는 Atlas 동작 전체를 함께 배운 RL 정책 하나를 Boston Dynamics의 전신 MPC와 비교했다. 걷기는 둘이 거의 같았다(관절 오차 MPC 0.047 rad, RL 0.055 rad). 조깅(0.117 대 0.076)과 옆돌기(0.237 대 0.088)는 RL이 나았다.
MPC는 춤 하나, 물구나무 넘기, 네발 구르기를 해내지 못했다. 손발 밖의 접촉(무릎, 몸통, 팔뚝)이 필요한 동작은 MPC가 다루지 못해 비교에서 뺐다. 저자들은 이 정책이 고유감각만 쓰고 평평하고 미끄럽지 않은 지형을 가정한다고 적는다.
1저자 Jean-Pierre Sleiman은 지금 Flexion 팀에 있다(B.16.3). 휴머노이드 소절(B.16.6)은 이 카드를 가리킨다.

**travplan에 주는 의미.** 모델 기반 MPC와 학습 정책을 같은 시뮬레이터, 같은 기준 동작에서 맞댄 방식은 travplan이 MPPI와 NMPC를 같은 벤치마크에서 비교하는 방식과 같다. ZEST에서 MPC는 기준 동작에서 휴리스틱으로 뽑은 접촉 일정이 정확한 걷기에서 대등했고, 접촉 일정이 틀리기 쉬운 동작에서 먼저 무너졌다.
travplan에서도 plant 지연을 모르는 NMPC가 지연을 아는 MPPI보다 치명이 많았다(TP-0152). 모델 가정이 틀린 쪽이 진다는 방향은 같지만, 문제와 원인은 다르다. 구간별 실패율로 어려운 구간을 더 자주 뽑는 적응 표집은 Planner D RL 후학습(TP-0066)의 지형 표집에 옮길 수 있다.

![ZEST Fig. 1](https://arxiv.org/html/2602.00401v1/ResultsFigure_v2.png)
*그림 — ZEST (Fig. 1): Atlas·G1·Spot이 모션 캡처(포복, 구르기, 조깅, 브레이크댄스, 옆돌기, 탁구), 영상(춤, 상자 오르기, 발레, 축구 차기), 애니메이션(물구나무, 연속 백플립, 배럴 롤)에서 배운 동작을 실물에서 한다. 원문 캡션은 왼쪽 위부터 오른쪽 아래 순서로 동작 19개를 나열한다. 출처: [arXiv:2602.00401](https://arxiv.org/abs/2602.00401)*

**Atlas 대형 행동 모델(Boston Dynamics·TRI) — 원격조종 시연으로 학습한 언어 조건 diffusion transformer가 손·발·몸통 목표를 내고, Atlas의 MPC가 균형을 맡는다**([Boston Dynamics 블로그 2025-08-20](https://bostondynamics.com/blog/large-behavior-models-atlas-find-new-footing/), Boston Dynamics와 Toyota Research Institute(TRI) 연구팀, 논문 없음).
정책은 머리의 HDR 스테레오 카메라 영상, 고유감각, 언어 지시를 받아 Atlas 전신을 30 Hz로 움직인다. 모델은 4.5억 파라미터 diffusion transformer이고 flow matching 손실로 학습했다.
행동은 두 그리퍼의 관절, 목 회전, 몸통·두 손·두 발의 자세다. 한 번에 48개(1.6 s)를 내고, 보통 그 가운데 24개(0.8 s)를 실행한 뒤 다시 추론한다.
데이터는 VR 원격조종으로 모았다. 원격조종은 Boston Dynamics의 MPC 위에서 돌고, 균형과 자기 충돌 회피는 MPC가 맡는다. 정책도 원격조종과 같은 제어 인터페이스로 로봇을 움직인다.
첫 판은 서 있는 채로만 조종했다. 두 발에 추적기를 더한 뒤로는 조종자가 발을 옮기면 Atlas의 지지 다각형과 디딤도 따라 바뀐다.
상체만 있는 Atlas MTS(29자유도)와 TRI의 Ramen 데이터, 시뮬레이션 데이터를 함께 학습했다. 한 정책이 언어 지시 셋으로 Spot 부품을 정리하는 긴 과제를 끊지 않고 이어 했다.
정책이 행동과 그 실행 시각을 함께 내므로, 추론 때 시각만 줄여 1.5–2배 빨리 돌려도 성능이 크게 떨어지지 않았다고 적는다. 성공률 같은 수치는 공개하지 않았다.

**travplan에 주는 의미.** 학습한 위 층이 손·발·몸통 목표를 내고 모델 기반 MPC가 균형과 접촉을 맡는 배치는 travplan의 Planner D와 MPPI·NMPC 분리와 같다. 행동 생성기도 Planner D처럼 flow matching이다.
Boston Dynamics는 Spot의 RL 보행(이 소절 앞 카드)과 Atlas의 이 모델 모두에서 학습 정책을 모델 기반 제어기 위에 두었다. Boston Dynamics가 함께한 연구 가운데 MPC 없이 RL 정책이 관절을 직접 움직이는 것은 RAI Institute와 쓴 ZEST다.
행동과 실행 시각을 함께 내는 꼴은 Planner D의 시간 인덱스 궤적(`PlanResult.times`)과 같다. Planner D 궤적의 시각만 늘여 천천히 따르게 하는 시험은 travplan 문서에 기록이 없다.

![Atlas 대형 행동 모델 구조](https://bostondynamics.com/wp-content/uploads/2025/08/Atlas-TRI-Blog-Post-Policy-Architecture-Diagram-v2e.png)
*그림 — Atlas 대형 행동 모델 (Boston Dynamics 블로그 그림): 입력은 머리 카메라의 RGB 영상, 언어 지시(예: 통의 부품을 비워 상자 트럭으로 옮겨라), 고유감각, diffusion 단계 번호다. 영상과 언어는 각 인코더를 거쳐 diffusion transformer의 조건이 되고, 이 망이 잡음 섞인 행동 열을 깨끗한 행동 열로 바꾼다. 오른쪽 행동 공간은 목 회전 관절, 몸통·두 손·두 발의 자세, 두 그리퍼 관절이다. 출처: [Boston Dynamics 블로그](https://bostondynamics.com/blog/large-behavior-models-atlas-find-new-footing/)*

**바퀴 쪽의 UMV와 Roadrunner — 다리 대신 바퀴로도 같은 학습 정책 실험을 한다.** UMV(Ultra Mobility Vehicle)는 23.5 kg 자전거 로봇이다([arXiv:2602.22118](https://arxiv.org/abs/2602.22118)).
질량 대부분을 머리에 모으고, 공간 링크로 그 질량을 던지듯 움직여 뒷바퀴 뛰기, 앞공중제비, 1 m 탁자 뛰어오르기를 한다. 1 m는 로봇 기본 높이의 130%다.
링크 구조는 시뮬레이션 기반 설계 최적화로 고르고, 동작은 제약 RL로 학습해 실물에 바로 올렸다. 최고 속도는 8 m/s다.
Roadrunner는 바퀴를 나란히 또는 앞뒤로 바꿔 다는 약 15 kg 바퀴 이족 시제품이다. 정책 하나가 두 주행 모드를 맡는다. 논문 없이 [영상 페이지](https://rai-inst.com/resources/videos/meet-roadrunner-a-bipedal-wheeled-robot-for-multi-modal-locomotion/)만 있다(2026-10-07).
travplan과의 관련은 간접적이다. 스워브 보도 로봇에는 이런 곡예가 필요 없다. 다만 UMV는 몸체의 링크 구조를 시뮬레이션으로 먼저 고르고 같은 시뮬레이터에서 정책을 학습했다. 모듈 오프셋 같은 하드웨어 파라미터를 고를 때 같은 순서를 쓸 수 있다.

![UMV Fig. 1](https://arxiv.org/html/2602.22118v3/collage_compressed.png)
*그림 — UMV (Fig. 1): (A) 구동 자유도 다섯의 자전거 로봇이다. 조향과 뒷바퀴 구동 외에, 머리(Head)의 점프 구동기 셋이 목(Neck)과 연결 막대를 거쳐 질량을 움직인다. (B) 앞공중제비, (C) 한 다리 호퍼처럼 균형을 잡는 뒷바퀴 뛰기, (D) 가속해 1 m 탁자에 뛰어올라 지나간 뒤 내려오는 자율 동작의 합성 사진이다. 출처: [arXiv:2602.22118](https://arxiv.org/abs/2602.22118)*

**사람.** 이 소절의 연구는 몇 사람으로 이어진다. 소속은 각 논문의 저자란과 공식 페이지에서 확인했다(2026-10-07).

| 사람 | 이 소절에서 남긴 것 | 지금 소속 |
|---|---|---|
| Marc Raibert | Boston Dynamics 창업자. 연구소를 세우고 이끈다 | RAI Institute 창립자·소장(RAI Institute 리더십 페이지) |
| Marco Hutter | 취리히 사무소 책임자(2023-12 발표 때 연구소 이름은 The AI Institute), SMPC 시연 논문·UMV 설계 논문 공저 | RAI Institute 취리히 Senior Director(리더십 페이지), ETH RSL 교수(B.14.5), Flexion 공동 창업(B.16.3) |
| Farbod Farshidian | DTC 공저(B.14.2), Spot 고속 RL 마지막 저자, ZEST 교신 저자 | ZEST(2026) 소속 RAI Institute. 직함은 확인하지 못했다 |
| Simon Le Cléac'h | Sumo 마지막 저자, judo·ReLIC·SMPC 시연 논문 공저 | 2026-08 논문 소속 RAI Institute. 직함은 확인하지 못했다 |
| Preston Culbertson | judo 마지막 저자, Sumo 공저 | Sumo 소속 표기 RAI Institute와 Cornell. 직함은 확인하지 못했다 |
| Jiuguang Wang | Sumo·judo·ReLIC·EVORA·VLFM 공저 | Sumo(2026) 소속 RAI Institute. 직함은 확인하지 못했다 |
| John Z. Zhang | Sumo 1저자, 실물 전신 MPPI 공저와 MuJoCo iLQR 1저자(두 편 모두 마지막 저자는 Zachary Manchester) | Sumo 소속 표기 MIT(일부를 RAI Institute 인턴십 중에 수행) |
| Jean-Pierre Sleiman | ZEST 1저자 | Flexion 팀 페이지가 RAI Institute 연구원(Atlas) 출신으로 소개한다(B.16.3) |

RAI Institute의 CTO Al Rizzi와 연구 부사장 Jessica Hodgins는 둘 다 ZEST 공저자다(RAI Institute 리더십 페이지). Hodgins는 Spot 탁구 MPC, Rizzi는 UMV 설계 논문에도 이름이 있다.

<!-- tab: 다른 연구실·휴머노이드 주행 -->

**읽는 법.** B.16의 뒤쪽이다. B.16 머리말(조직 표, 계보 그림, 연표, 자주 나오는 TP 표)은 앞 탭 「NVIDIA·DeepMind·취리히·RAI」에 있다.
B.16.5는 다른 연구실의 사족보행, B.16.6은 휴머노이드다. B.16.7은 B.16 전체에서 travplan이 가져올 순서 열이고, B.16.8은 휴머노이드 주행(내비 층이 넘기는 것, 학습 정책 출력의 투영)이다.
소절마다 첫 문단 아래 토글에 그 소절의 연구 목록 표가 있다.

#### B.16.5 다른 연구실의 사족보행: 적응, 안전, 무른 지면, 시각

**ETH·Google·NVIDIA 밖의 사족보행 연구는 시뮬레이션에서만 배운 정책을 그대로 실물에 옮기는 길을 넓혔고, 연구실마다 건 곳이 다르다.**
UC Berkeley·CMU의 Malik·Pathak 그룹은 환경을 잠재 벡터로 추정하는 적응(RMA)에 걸었고, 그 위에 내비게이션과 깊이 영상 보행을 얹었다.
MIT의 Agrawal 연구실은 명령 공간 커리큘럼, 사람이 고르는 걸음새 파라미터, 자기지도 노면 물성으로 갔다.
KAIST RaiLab(Jemin Hwangbo)은 자체 로봇과 자체 시뮬레이터 RaiSim 위에서 모래 같은 무른 지면의 접촉을 학습에 넣었고, 기구·전장·정책을 함께 설계해 에너지 효율을 끌어올렸다.
CMU LeCAR Lab은 빠른 정책을 학습한 도달-회피 가치로 감시했고, Unitree는 값싼 로봇과 공식 학습·배포 코드를 냈다.
Boston Dynamics와 RAI Institute의 Spot RL은 B.16.4에 있다.
==이 소절에서 travplan의 Planner·Controller 분리에 가장 가까운 것은 VP-Nav다.== 비용 지도 위의 Planner가 경로를 내고 학습 보행 정책이 그 명령을 따르며, 고유감각으로 감지한 장애물과 속도 상한이 Planner로 되돌아간다.

<details markdown="1">
<summary>자세히: 이 소절의 연구 목록(표 23행)</summary>

| 연도 | 연구 | 로봇 | 핵심 | 다룬 곳 |
|---|---|---|---|---|
| 2018 | 볼록 MPC(IROS 2018), Mini Cheetah(ICRA 2019), Cheetah-Software | Cheetah 3, Mini Cheetah | 단순화한 몸통 동역학으로 지면 반력을 볼록 최적화. 이 소절 MIT·KAIST 학습 연구의 실물 기준 | 이 소절(MIT 갈래 소개) |
| 2021 | RMA (RSS 2021) | A1 | 환경 17차원을 잠재 8차원으로 줄이고, 배포 때 0.5 s 이력에서 추정 | 이 소절, E.2, 배경 0.11 |
| 2021 | 에너지 최소화 걸음새 (CoRL 2021) | A1 | 일률 벌점 하나로 속도에 따라 walk·trot·bounce | 이 소절(RMA 카드) |
| 2021 | VP-Nav (CVPR 2022) | A1 | 비용 지도 Planner, RMA 보행 정책, 고유감각 안전 조언 | 이 소절 |
| 2022 | 정책·상태 추정기 동시 학습 (RA-L 2022) | Mini Cheetah | 선속도·발 높이·접촉 확률 추정망을 정책과 함께 학습 | 이 소절(KAIST 갈래 소개), F.6.1 |
| 2022 | 학습 FDM과 정보 샘플러 (RSS 2022) | ANYmal C(시뮬레이션) | 명령열의 미래 위치·충돌 확률을 예측해 샘플링 MPC에 넣음 | 이 소절(KAIST 갈래 소개), M.1.3, B.14.3 |
| 2022 | Rapid Locomotion (RSS 2022, IJRR 2024) | Mini Cheetah | (전진, 회전) 명령 격자 커리큘럼, 3.9 m/s | 이 소절 |
| 2022 | 자기 중심 깊이 보행 (CoRL 2022) | A1 | 높이 지도 없이 깊이 영상과 GRU 기억, scandots 교사의 증류 | 이 소절 |
| 2022 | Walk These Ways (CoRL 2022) | Go1 | 행동 파라미터 8개를 사람이 현장에서 고름 | 이 소절(Rapid Locomotion 카드), F.6.1, E.15, B.12.2 |
| 2023 | 변형 지형 보행 (Science Robotics 2023) | Raibo | 부가 질량 입자 접촉 모델과 지면 성질을 읽는 순환망, 모래 3.03 m/s | 이 소절 |
| 2023 | DribbleBot (ICRA 2023) | Go1 | 공 항력 무작위화, 어안 카메라 YOLO, 넘어짐 회복 전환 | 이 소절 |
| 2023 | Unitree Go2·Go2-W, unitree_rl_gym·unitree_rl_lab | Go2, Go2-W | 값싼 사족과 공식 학습·배포 코드 | 이 소절, F.6, S.5.3c |
| 2023 | Lifelike Agility and Play (Tencent Robotics X, Nature Machine Intelligence 2024) | MAX(Tencent 자체 사족, 14 kg) | 개 모션 캡처를 이산 잠재로 익힌 동작 층, 높이 지도를 보는 환경 층, 방향·속도 명령을 내는 전략 층을 차례로 사전학습해 실물 술래잡기까지 | 표만 |
| 2023 | Crop-LSTM (RA-L 2024) | Raicart(바퀴) | 로봇 둘레 영상 조각으로 미래 위치·방향·흔들림 예측 | 이 소절(KAIST 갈래 소개) |
| 2023 | Robot Parkour Learning (CoRL 2023) | A1, Go1 | 기술 다섯 개를 깊이 영상 정책 하나로 증류 | B.12.2 |
| 2023 | Extreme Parkour (ICRA 2024) | A1 | 깊이 영상에서 갈 방향까지 정하는 파쿠르 정책 | F.6.2 |
| 2023 | ASMP (CoRL 2023) | Go1 | 추정이 정확해지도록 움직이는 능동 감지, 영상에 자기지도 마찰 라벨 | 이 소절 |
| 2023 | HIMLoco (ICLR 2024) | Aliengo, A1, Go1 | 고유감각 응답의 대조 학습으로 외부 상태를 외란처럼 추정 | 이 소절(RMA 카드) |
| 2024 | ABS (RSS 2024) | Go1 | 빠른 정책, 정책 조건 도달-회피 가치의 감시, 회복 정책 | 이 소절, B.9, C.4 |
| 2025 | 라이보2 (Nature 2026) | 라이보2 | 기구·전장·정책을 한 손실 모델로 설계, 한 번 충전으로 마라톤 완주 | 이 소절 |
| 2025 | Raibo 고속 내비 (Science Robotics 2025) | Raibo | 발 디딤 Planner와 경쟁 학습한 추종기, 불연속 지형 4 m/s | 이 소절(KAIST 갈래 소개), A.7.1, M.1.3 |
| 2025 | LocoFormer (CoRL 2025) | G1, H1, Go2, Go2-W(실물), 시뮬 10종 | 절차 생성 로봇 10만 대 + Transformer-XL 수십 초 맥락, 시도를 넘는 적응 | 이 소절 |
| 2016–2026 | LocoFormer의 계보와 후속 25편(GenLoco·AdA·URMA·AnyCar·COMPASS·Rapid Embodiment Adaptation·RopeFormer·PolyMorph 등) | 다리·바퀴·손 | 몸 설명을 주는 쪽과 이력에서 읽는 쪽, 인용 36편의 네 갈래 | 이 소절(LocoFormer 계보 카드와 토글) |
| 2026 | Skild AI S1 (블로그 2026-08) | 양팔·코봇 팔(조작) | 시연 영상 한 편을 맥락에 넣는 조작 정책, 사내 벤치마크만 | 이 소절(Skild AI 카드) |

</details>

**UC Berkeley·CMU(Malik·Pathak 그룹).** RMA에서 시작한 한 줄이다. RMA가 환경 잠재를 이력에서 추정하는 보행 정책을 만들었다.
VP-Nav는 그 정책 위에 시각 Planner와 안전 조언을 얹었고, 자기 중심 깊이 보행은 지도 없이 깊이 영상으로 걷는 정책을 같은 구조로 증류했다.
그 뒤를 Extreme Parkour(Controller 문서 F.6.2)가 잇는다.
Pathak이 세운 Skild AI는 RMA의 "이력에서 추정한다"를 맥락 수십 초와 무작위 로봇 10만 대로 키워 LocoFormer(CoRL 2025)를 냈고, 같은 맥락 안 학습을 조작으로 옮긴 S1(2026-08, 블로그 발표)을 내놓았다.

**RMA(Rapid Motor Adaptation) — 환경을 잠재 벡터로 압축해 두고, 배포 때는 0.5초 이력에서 그 벡터를 추정한다**([arXiv:2107.04034](https://arxiv.org/abs/2107.04034), Kumar·Fu·Pathak·Malik, RSS 2021, UC Berkeley·CMU, [프로젝트](https://ashish-kmr.github.io/rma-legged-robots/), [학습 코드](https://github.com/antonilo/rl_locomotion)(후속 연구가 RMA 코드 위에 공개, GPL-3.0)).
두 단계 구조와 식은 Controller 문서 E.2에 있고, 이 카드는 그 위의 학습 설계와 실물 결과를 본다.
기본 정책은 상태 30차원, 직전 행동 12차원, 잠재 벡터(extrinsics) 8차원을 받아 100 Hz로 관절 목표를 낸다.
잠재 벡터는 짐 질량과 위치, 모터 세기, 마찰, 발밑 높이로 된 17차원 환경 벡터를 인코더가 줄인 것이다.
적응 모듈(1D CNN)은 최근 50스텝(0.5 s)의 상태·행동 이력에서 같은 벡터를 10 Hz로 추정한다. 두 모듈은 시계를 맞추지 않고 따로 돈다.
학습은 시뮬레이터 RaiSim에서만 했다. 기준 궤적이나 발 궤적 생성기 없이, 일과 지면 충격을 줄이는 보상에서 걸음새가 나왔다.
Unitree A1(약 12 kg)은 미세 조정 없이 모래·진흙·흙에서 한 번도 실패하지 않았다. 학습 범위(0–6 kg)의 두 배인 12 kg 짐을 지고도 약 80% 성공했다(토글의 그림 3).

같은 그룹의 에너지 최소화 걸음새([arXiv:2111.01674](https://arxiv.org/abs/2111.01674), Fu·Kumar·Malik·Pathak, CoRL 2021)는 기계 일률 벌점 하나로 A1에서 속도에 따라 walk(0.375 m/s), trot(0.9 m/s), bounce(1.5 m/s)가 나오는 것을 보였다.
이 정책도 RMA로 실물에 옮겼고, 시뮬레이션에서 1 m를 가는 에너지가 MIT 볼록 MPC로 만든 같은 걸음보다 작았다(walk 30.7 대 87.0).
이력에서 외부 상태를 추정하는 이 갈래는 DreamWaQ(Controller 문서 F.4)와 HIMLoco([arXiv:2312.11460](https://arxiv.org/abs/2312.11460), Shanghai AI Laboratory, ICLR 2024, [코드](https://github.com/InternRobotics/HIMLoco) CC BY-NC-SA 4.0)로 이어졌다. 둘 다 RMA를 기준선으로 비교했다.
HIMLoco는 몸통 속도와 안정성 잠재로 된 로봇의 응답을 고유감각만으로 추정하고, 그 잠재가 다음 상태와 가까워지도록 대조 학습한다. 지형 마찰과 높이 같은 외부 상태는 그 응답에 담긴 외란으로 본다.

**travplan에 주는 의미.** RMA를 travplan에 옮기는 일반론(노면과 화물을 잠재 문맥으로 두고 Controller rollout이나 Planner D 조건에 넣기)은 배경 0.11과 Controller 문서 E.2·E.4에 있다.
이 카드가 더하는 것은 추정 대상과 창 길이다. 추정 대상의 첫 후보는 plant 지연이다.
`mppi_plant_lag`는 시뮬 plant와 같은 1차 지연(τ = 0.2 s)을 rollout에 상수로 넣어, 권장 L1과 plant를 켠 레벨 3의 치명을 360 에피소드 중 55에서 4로 줄였다(TP-0150).
실물에서는 τ를 모르므로, 명령과 실현 twist의 최근 이력에서 τ를 추정하는 것이 RMA의 자리다.
미끄럼은 뒤로 미룬다. 같은 실험에서 미끄럼까지 rollout에 넣은 `mppi_plant`도 치명은 줄였지만, 도달은 지연만 넣었을 때의 239/360에서 189/360으로 줄었다(MPC 문서 M.3.22).
창 길이도 옮길 때 다시 정한다. RMA의 창은 100 Hz에서 50스텝(0.5 s)이다. travplan 제어 주기 0.1 s에서는 같은 시간이 5스텝이고, 같은 스텝 수는 5 s다.

![RMA Fig. 1](https://arxiv.org/html/2107.04034v1/outdoors-alt.png)
*그림 — RMA (Fig. 1): 정책 하나로 A1이 물가 바위, 낙엽 덮인 흙, 풀, 흙과 자갈 더미, 모래 같은 야외 지형을 걷는다. 원문은 모래·진흙·산길·긴 풀·흙더미에서 실패가 없었고, 산길 계단 내려가기는 70%, 시멘트·자갈 더미 건너기는 80% 성공했다고 적는다. 출처: [arXiv:2107.04034](https://arxiv.org/abs/2107.04034)*

![RMA Fig. 4](https://arxiv.org/html/2107.04034v1/friction-analysis-fig.png)
*그림 — RMA (Fig. 4): 발에 비닐을 씌운 A1이 기름 바른 비닐 위를 지난다. 위는 네 발의 접지 패턴, 가운데는 무릎 토크, 아래는 적응 모듈이 낸 잠재 벡터의 1·5번째 성분이다. 약 2 s에 미끄러지기 시작하자 적응 구간(빨간 띠, 약 2–3.4 s)에서 두 성분이 바뀐다. 원문은 걸음이 돌아온 뒤에도 잠재가 미끄러운 바닥이라는 값을 유지한다고 해석한다. 출처: [arXiv:2107.04034](https://arxiv.org/abs/2107.04034)*

<details markdown="1">
<summary>자세히: RMA에서 E.2에 없는 것(보상, 학습 규모, 실험, 한계)</summary>

**풀려는 문제.** 저자들은 sim-to-real 격차가 세 곳에서 온다고 본다. 로봇 모델, 지형, 접촉과 변형 같은 물리다.
격차를 다 줄이는 대신 실물에서 1초 안쪽으로 적응하는 것이 목표다. 앞선 잠재 적응(Peng 외 2020, B.16.2)은 새 환경마다 실물 자료 4–8분(5–10 s 에피소드 50개)이 필요했다.
아직 잘 걷지 못하는 정책으로 그 자료를 모으면 로봇이 넘어진다.

**입력과 출력.** 상태 $x_t$는 관절 위치 12, 관절 속도 12, 몸통 roll·pitch 2, 발 접촉 4의 30차원이다.
행동은 관절 목표 12개이고, 고정 이득 PD 제어기($K_p = 55$, $K_d = 0.8$)가 토크로 바꾼다.
환경 벡터 $e_t$는 짐 질량과 위치 3, 모터 세기 12, 마찰 1, 발밑 높이 1의 17차원이다.
발밑 높이는 네 발 밑 높이를 소수 첫째 자리로 자른 뒤 그 최댓값을 쓴 스칼라다. 빠르고 정확한 지형 인식에 기대지 않게 하려는 선택이다.

**보상.** 열 항의 합이다. 전진 $\min(v_x, 0.35)$, 옆걸음과 회전, 일 $\lvert \boldsymbol\tau^\top (\mathbf q_t - \mathbf q_{t-1}) \rvert$, 지면 충격 $\lVert \mathbf f_t - \mathbf f_{t-1} \rVert^2$, 토크 변화, 행동 크기, 관절 속도, 자세, 수직 속도, 접지 발 미끄럼이다.
가중치는 차례로 20, 21, 0.002, 0.02, 0.001, 0.07, 0.002, 1.5, 2.0, 0.8이다. 저자들은 일과 충격을 줄이는 생체 에너지 보상이 자연스러운 걸음새에 결정적이었다고 적는다.
벌점을 처음부터 다 주면 제자리에 서 있기가 최선이 된다. 그래서 벌점 항에 계수 $k_t$를 곱하고 $k_0 = 0.03$에서 시작해 $k_{t+1} = k_t^{0.997}$로 키웠다(보충 자료).
actuator net 논문(B.14.1)의 비용 커리큘럼을 따른 것이고, 시작값만 0.3 대신 0.03이다.

**적응 모듈과 학습 자료.** 상태와 행동을 2층 MLP로 32차원에 묻고, 1D CNN 3층으로 시간 축을 합친 뒤 선형 사영으로 $\hat z_t$를 낸다.
층마다 입력 채널·출력 채널·커널·보폭은 [32, 32, 8, 4], [32, 32, 5, 1], [32, 32, 5, 1]이다.
학습 자료는 참값 $z_t$가 아니라 무작위로 초기화한 적응 모듈의 $\hat z_t$로 기본 정책을 굴려 모은다. 전문가 궤적만 쓰면 어긋난 상태를 보지 못하기 때문이다(배경 0.12의 DAgger와 같은 생각).
저자들은 이력을 정책에 바로 넣는 단일 망도 시험했다. 걸음새가 부자연스럽고 성능이 낮았으며, 온보드에서 10 Hz로만 돌았다.

**학습 규모.** 기본 정책과 인코더는 PPO로 15,000회 반복했고, 반복마다 전이 80,000개를 썼다. 데스크톱 GPU 한 장으로 약 24시간, 12억 스텝이다.
적응 모듈은 1,000회 반복, 8,000만 스텝, 약 3시간이다. 지형은 RaiSim의 프랙털 생성기(z 축척 0.27)이고, 지형 커리큘럼은 없다.
질량·마찰·모터 세기의 무작위화 폭만 학습이 진행되며 넓혔다. 마찰은 [0.05, 4.5]에서 배우고 [0.04, 6.0]에서 시험했고, 짐은 [0, 6] kg에서 배우고 [0, 7] kg에서 시험했다(표 I).

**결과(시뮬레이션, 표 II).** 시험 중 환경 파라미터를 스텝당 0.01 확률로 다시 뽑았다. 정책 초기화 3개 × 에피소드 1,000개의 평균이다.

| 방법 | 성공률 | 넘어지기까지 시간(정규화) |
|---|---|---|
| Expert(참값 잠재) | 76.2% | 0.86 |
| RMA | 73.5% | 0.85 |
| Robust(영역 무작위화만) | 62.4% | 0.80 |
| SysID(파라미터 직접 추정) | 56.5% | 0.74 |
| RMA, 적응 모듈 없음 | 52.1% | 0.75 |
| AWR(시험 환경 rollout 40k 표본으로 잠재 최적화) | 41.7% | 0.65 |

저자들은 SysID가 낮은 것을, 파라미터를 정확히 맞히는 일이 필요하지도 쉽지도 않다는 근거로 든다. 잠재는 행동을 바로잡는 데 필요한 만큼만 담으면 된다는 것이다.

**결과(실물).** 실내 시험은 아래 그림 3이다. 방법마다 5회이고, 크게 실패한 방법은 2회만 돌렸다. 기름 바른 비닐 건너기는 90% 성공했다.
야외에서는 모래·진흙·흙에서 실패가 없었고, 긴 풀과 덤불은 100%, 산길 계단 내려가기는 70%, 옆으로 비탈진 시멘트·자갈 더미는 80%였다. 학습 지형에는 계단도 무른 땅도 없었다.

![RMA Fig. 3](https://arxiv.org/html/2107.04034v1/indoors-1.png)
*그림 — RMA (Fig. 3): 실내 시험의 성공률·넘어지기까지 시간(TTF)·이동 거리와 짐 무게별 곡선이다. 성공률은 RMA·A1 기본 제어기·적응 모듈을 뺀 RMA 순으로 고르지 않은 폼 80·20·0%, 15 cm 내려서기 100·60·0%, 8 cm 올라서기 60·20·0%다. 짐 곡선에서 A1 제어기는 8 kg에서 약 80%, 12 kg에서 0%이고, RMA는 12 kg에서 약 80%다. 출처: [arXiv:2107.04034](https://arxiv.org/abs/2107.04034)*

**한계.** 저자가 밝힌 것: 눈이 없어서, 계단을 내려가다 갑자기 떨어지거나 여러 다리가 돌에 걸리는 큰 외란에서는 가끔 실패한다. 멀리 내다보는 보행에는 외부 인식이 필요하다고 적는다.

우리가 보기에:
- 그림 3의 표와 캡션이 어긋난다. 표는 15 cm 내려서기 100%, 고르지 않은 폼 80%인데, 캡션은 둘을 바꿔 80%와 100%로 적었다.
- 실물 시험은 방법마다 5회 이하이고, 야외 결과는 시도 횟수를 밝히지 않았다.
- 원문은 제어 주기 100 Hz와 시뮬레이션 간격 0.025 s를 함께 적는다. 0.025 s는 40 Hz라 둘이 맞지 않는다.
- 프로젝트 페이지가 가리키는 코드는 후속 연구(Cross-Modal Supervision, ICRA 2023)의 학습 코드이고 GPL-3.0이다. travplan에는 설계만 가져온다.

**travplan에 주는 것.**
1. 느리게 바뀌는 값은 따로 추정한다. GP 잔차(TP-0068)의 입력은 명령 twist, 직전 twist, 경사, 거칠기의 8차원이고, 모듈각도 화물 질량도 없다.
   화물 질량처럼 한 배달 동안 거의 바뀌지 않는 값은 RMA가 적응 모듈을 낮은 주기로 따로 돌린 것처럼 별도 추정기로 둔다.
2. 추정기의 학습 자료는 추정기 자신이 틀린 채로 굴린 궤적에서 모은다. Planner D의 DAgger(TP-0075, TP-0143)와 같은 원리이고, 지연 추정기를 학습할 때도 그대로 쓴다.
3. 잠재에는 목표를 준다. RMA의 $z$는 특권 인코더의 출력을 지도 회귀로 따라간다.
   Controller 문서 F.6.1은 비공식 DreamWaQ 구현에서 문맥 $z$가 붕괴한 원인을 KL 항과 복원 항의 척도 차이로 설명했다(TP-0155). belief 증류(TP-0055)나 학습 Controller에 잠재를 둔다면 목표가 있는 회귀부터 시작한다.

</details>

**VP-Nav — 비용 지도 위의 Planner가 경로를 내고 RMA 보행 정책이 따르며, 고유감각으로 감지한 것이 지도와 속도 상한으로 되돌아간다**([arXiv:2112.02094](https://arxiv.org/abs/2112.02094), Fu·Kumar(공동 1저자)·Agarwal·Qi·Malik·Pathak, CVPR 2022, CMU·UC Berkeley, [프로젝트](https://navigation-locomotion.github.io/), [Planner 코드](https://github.com/MarkFzp/navigation-locomotion) Apache-2.0).
VP-Nav(Vision and Proprioception for Navigation)는 세 층이다. 시각 Planner는 깊이 카메라와 추적 카메라로 2D 점유 지도를 쌓는다.
그 위에서 FMM(fast marching method)으로 구한 목표까지의 측지 거리에, 장애물에 0.3 m보다 가까우면 커지는 벌점을 더해 비용 지도를 만든다.
속도 명령 생성기는 10 Hz로 비용이 가장 빨리 줄어드는 방향을 PD로 따라 각속도를 정하고, 지금 방향으로 비용이 계속 줄어드는 거리만큼 선속도를 정한다.
보행 정책은 RMA 구조와 에너지 보상(Fu 2021)으로 RaiSim에서 배운 속도 조건 정책이다.
안전 조언 모듈은 고유감각 이력(실물에서는 0.2 s)에서 두 확률을 낸다. 충돌 확률이 0.5를 넘으면 로봇 앞 지도에 9 cm × 3 cm 장애물 칸을 더한다.
1초 안에 넘어질 확률이 0.5를 넘으면 속도 상한을 0.2 m/s 낮추고, 아니면 0.05 m/s씩 올린다.

시뮬레이션은 Matterport3D·Gibson의 방 배치 200개를 RaiSim으로 옮기고 방마다 목표 10개를 두었다.
보이지 않는 장애물을 2·4·8개 두면, 안전 조언이 성공률을 68.45%에서 74.15%로, 45.85%에서 59.20%로, 24.35%에서 39.25%로 올렸다.
미끄럽고 거친 조각과 5초마다 싣고 내리는 8 kg 짐을 섞은 조건에서는 80.25%에서 87.40%가 됐고, 대신 도달 시간이 105.7 s에서 117.7 s로 늘었다.
높이 5 cm 거친 조각을 둔 지형에서 바퀴 로봇 LoCoBot은 15.70%였고, 조각 위치를 알고 돌아가도 69.10%였다. VP-Nav는 95.05%였다.
실물 A1은 카메라가 못 보는 유리벽에 부딪힌 뒤 지도에 장애물을 더하고 돌아가 8번 모두 지났고, 시각만 쓴 기준선은 한 번도 지나지 못했다.
저자가 밝힌 한계는 보행 정책이 시각을 보지 않아 장애물을 넘지 못하고 돌아가기만 한다는 것이다.

**travplan에 주는 의미.** 층 배치가 travplan과 같다. FMM Planner가 Guidance의 cost-to-go 경로 자리이고, 속도 명령 생성기가 Controller 자리다.
보행 정책은 그 아래 plant 자리다(B.14.2 Robust Perceptive Locomotion 토글과 같은 해석).
travplan에 없는 것은 실행 중의 되먹임이다. VP-Nav에서는 고유감각으로 감지한 것이 지도 칸과 속도 상한으로 Planner에 돌아간다.
바퀴 로봇에서 같은 자리를 채울 신호는 명령과 실현 twist의 차이(미끄럼, 막힘)이고, 이 신호는 GP 잔차(TP-0068)가 이미 쓴다. 그 차이를 belief 지도 칸이나 속도 상한으로 돌리는 것이 VP-Nav의 안전 조언에 해당한다.

![VP-Nav Fig. 2](https://arxiv.org/html/2112.02094v2/NaviLoco-method-plot2.png)
*그림 — VP-Nav (Fig. 2): 시각 Planner(점유 지도 5 Hz, FMM 거리와 장애물 SDF로 만든 비용 지도 10 Hz)와 속도 명령 생성기(10 Hz)가 보행 정책(기본 정책 100 Hz, 적응 모듈 75 Hz)에 속도 명령을 준다. 아래의 안전 조언(10 Hz)은 고유감각 이력으로 넘어짐 예측기와 충돌 감지기를 돌려, 속도 제약과 지역 점유 지도 수정을 Planner로 되돌린다. 깊이 카메라는 30 Hz, 추적 카메라는 200 Hz다. 출처: [arXiv:2112.02094](https://arxiv.org/abs/2112.02094)*

**자기 중심 깊이 보행(Agarwal 2022) — 높이 지도 없이 앞쪽 깊이 영상과 순환 기억으로 계단과 징검돌을 걷는다**([arXiv:2211.07638](https://arxiv.org/abs/2211.07638), Agarwal·Kumar(공동 1저자)·Malik·Pathak, CoRL 2022 구두 발표·Best Systems Paper Award, CMU·UC Berkeley, [프로젝트](https://vision-locomotion.github.io/)).
높이 지도는 여러 깊이 영상을 자세 추정으로 이어 붙여야 하고, 자세가 틀리면 지도도 틀린다. 저자들은 지도를 만들지 않고, 정책이 GRU 기억으로 이미 지나간 몸 아래 지형을 기억하게 했다.
1단계는 몸 둘레의 높이 점(scandots)을 보는 정책을 RL로 배우고, 2단계는 깊이 영상과 고유감각만 보는 학생에게 DAgger로 증류한다.
한 갈래는 RMA 구조를 그대로 써서 지형 잠재와 환경 잠재를 따로 추정한다. 학습 환경은 legged_gym이고, 실물은 깊이 카메라(D435)를 단 A1이다.
실물에서 높이 17 cm 계단 오르기·내려가기 100%, 징검돌 94%, 26 cm 틈 100%였고, 눈 없는 정책은 오르기·징검돌·틈에서 모두 0%였다.
계단은 머리 안 앞쪽 카메라로, 징검돌과 틈은 따로 단 위쪽 카메라로 증류한 별도 정책이다(정책마다 카메라 한 대).
시뮬레이션에서 Miki 2022(B.14.2)의 잡음 모델로 잡음을 섞은 높이 지도를 본 기준선은 징검돌에서 1.09 m만 갔다(제안 방법 18.83–20.72 m).
같은 그룹의 Extreme Parkour([arXiv:2309.14341](https://arxiv.org/abs/2309.14341), ICRA 2024)가 이 두 단계 학습을 파쿠르로 넓혔고, 논문과 공개 코드를 읽은 결과는 Controller 문서 F.6.2에 있다.
기술 다섯 개를 깊이 영상 정책 하나로 증류한 Robot Parkour Learning([arXiv:2309.05665](https://arxiv.org/abs/2309.05665), CoRL 2023, Zhuang·Fu 외)은 B.12.2에 있다.

**travplan에 주는 의미.** travplan은 반대쪽에 걸었다. TravMap을 Planner와 Controller의 공통 표현으로 둔다.
Controller 문서 E.12의 결론처럼 지도가 비싼 쪽은 기동력이 낮은 쪽이다. TP-0129의 파이썬 평가에서 지도 없이 학습한 정책은 사족이 12개 중 8개를, 스워브가 3개를 지났다.
가져올 것은 값싼 특권 입력으로 RL을 하고 실물에서 얻을 입력으로 증류하는 두 단계 절차다. 지금 Planner D의 DAgger(TP-0075)는 교사와 학생이 같은 GT 지도를 보고(B.14.1), 학생을 belief 지도로 바꾸는 일이 TP-0055다.

![자기 중심 깊이 보행 Fig. 1](https://arxiv.org/html/2211.07638v1/teaser.png)
*그림 — 자기 중심 깊이 보행 (Fig. 1): A1이 깊이 카메라 한 대로 실내 스툴 징검돌(위쪽에 단 카메라가 보인다), 숲속 돌계단, 상자, 바위, 밤의 계단, 물가 바위, 여러 실내외 계단과 연석을 지난다. 출처: [arXiv:2211.07638](https://arxiv.org/abs/2211.07638)*

**LocoFormer — 무작위로 만든 로봇 10만 대에서 RL로 배운 transformer 하나가 처음 보는 다리·바퀴 로봇을 몇 초 안에 몰고, 넘어진 시도를 기억해 다음 시도에 고친다**([arXiv:2509.23745](https://arxiv.org/abs/2509.23745), Min Liu·Deepak Pathak·Ananye Agarwal, Skild AI, CoRL 2025 최우수 논문 최종 후보, [프로젝트](https://generalist-locomotion.github.io/), [영상](https://youtu.be/_fQ1FwRj4ME), 코드·가중치 비공개).
RMA가 0.5 s 이력으로 환경 잠재 8차원을 추정했다면, LocoFormer는 ==맥락을 수십 초로 늘려 로봇의 몸 자체를 추정한다.==
몸 정보(관절 수·길이·질량)는 입력으로 주지 않는다. 처음 보는 로봇 10종(시뮬레이션)에서 영점 성적은 평균 0.96이었다. 로봇마다 따로 학습한 전문가 정책은 0.99였다.
실물은 G1·H1·Go2·Go2-W 넷이다. 무릎 고정, 바퀴 잠금, 죽마, 종아리 절단처럼 학습에 없던 변화도 몇 초에서 수십 초 안에 걷는 법을 다시 찾았다.

비결은 둘이다.
- **과제 공간을 넓힌다.** 이족·사족과 그 바퀴형을 절차 생성하고, 관성·이득·관절 한계를 크게 무작위화한다.
- **맥락을 에피소드 경계 너머로 늘린다.** 한 에피소드 안에서 여러 번 시도하게 하고, 기억을 시도 사이에 넘긴다. 목표는 에피소드 전체의 보상 합이다(RL²와 같은 메타 RL, 배경 0.11·강화학습 R.15).

![LocoFormer Fig. 1](assets/figs/locoformer_fig1.webp)
*그림 — LocoFormer (Fig. 1): 위 두 줄은 학습 때 본 적 없는 실물(바퀴 달린 이족 모드 Go2-W, 다리 둘만 쓰는 Go2, G1·H1, 죽마를 단 Go2, 다리를 고정한 Go2), 아래 줄은 학습에 쓴 절차 생성 로봇의 예다. 출처: [arXiv:2509.23745](https://arxiv.org/abs/2509.23745)*

![LocoFormer Fig. 5](https://arxiv.org/html/2509.23745v1/case-study-v4.png)
*그림 — LocoFormer (Fig. 5): 같은 정책 하나의 실물 적응. A 무릎 고정 → 세 다리로, B 이족 모드에서 시도 1·2는 넘어지고 시도 3에서 선다, C 바퀴를 잠그면 걷고 풀면 다시 구른다, D 죽마, E 다리 한두 개 고정, F 종아리를 잘라내면 7–8 s 뒤 무릎으로 걷는다. 출처: [arXiv:2509.23745](https://arxiv.org/abs/2509.23745)*

<details markdown="1">
<summary>자세히: LocoFormer의 방법·수식·결과와 한계</summary>

**목적 함수(시도를 넘는 에피소드).** 시도(trial)는 초기 상태에서 넘어지거나 끝날 때까지의 궤적 하나다. 에피소드는 같은 MDP(같은 로봇) 안의 시도 $k$개다.
정책은 에피소드 안의 모든 상태·행동을 보고, 에피소드 전체의 할인 보상 합을 키운다($H_i$는 $i$번째 시도까지의 누적 길이).

$$ J(\pi_\theta) = \mathop{\mathbb E}_{\substack{M \sim \rho_M,\ k \sim \rho_K \\ E^{M,k} \sim \pi_\theta}} \Big[\, \sum_{i=1}^{k} \sum_{t=0}^{T} \gamma^{\,t + H_{i-1}}\, R^M(s_t, a_t) \Big], \qquad \pi_\theta(a_t \mid s_{0:t},\ a_{0:t-1}) $$

시도 수를 직접 뽑는 대신 적응 시간 예산 $u \sim \mathrm{U}(0, U)$초를 뽑는다. 정책은 그 시간 안에 몇 번이든 시도하고, 그 뒤 마지막 시도로 평가받는다.
학습은 두 단계다. 처음에는 짧은 시도와 작은 $U$로 적응 행동부터 익히고, 뒤에는 시도와 적응 시간을 늘려 실물 배포에 맞춘다.

**과제 생성.** 이족, 사족, 바퀴 이족, 바퀴 사족 네 갈래를 절차 생성한다. 시판 로봇의 파라미터는 쓰지 않고 설계 관행만 따른다. 관절 배치·순서, 질량, 무게중심 등을 무작위화한다.
동역학 무작위화는 Agarwal 2022(자기 중심 깊이 보행)의 항목을 쓰되 범위를 훨씬 넓혔다. 시험 로봇에는 이 생성기가 못 만드는 구조도 있다. Berkeley Humanoid는 고관절 roll·yaw 둘 다 기울어져 있고, G1은 관절 축이 x 방향으로 어긋나 있다.

**공통 관절 공간.** 요즘 다리 로봇 대부분의 모터 수를 덮는 관절 상위 집합을 이어 붙여 관측과 행동을 통일한다. 정책은 그 공간에서 관절 목표 위치를 내고, 로봇마다 있는 관절만 꺼내 쓴다.
보상은 명령 속도 추종 둘과 벌점·생존 항이다.

$$ r = e^{-\lVert v_{xy} - v^{\text{cmd}}_{xy} \rVert^2 / s_1} + e^{-(\omega_z - \omega^{\text{cmd}}_z)^2 / s_2} - \lVert v_z \rVert^2 - \lVert \omega_{xy} \rVert^2 - \lVert x_z - x^{\text{nom}}_z \rVert^2 - \lVert \ddot q \rVert^2 - \lVert \tau \rVert^2 + 1 $$

가중치는 논문에 없다(부록은 항 목록만 준다).

**Transformer-XL 정책.** 50 Hz 제어에서 5 s는 이미 250토큰이라 보통 transformer로는 맥락이 비싸다. 관측을 MLP로 토큰 $x_t$에 묻고, 길이 $L$의 구간(segment) 단위로 처리한다.
현재 구간의 키·값을 만들 때 직전 구간의 은닉 상태를 stop-gradient로 이어 붙인다.

$$ \tilde h^{\,n-1}_{z+1} = \mathrm{SG}(h^{\,n-1}_z) \circ h^{\,n-1}_{z+1}, \qquad q^n_{z+1},\ k^n_{z+1},\ v^n_{z+1} = h^{\,n-1}_{z+1} W_q,\ \tilde h^{\,n-1}_{z+1} W_k,\ \tilde h^{\,n-1}_{z+1} W_v $$

층마다 한 구간씩 더 뒤를 보므로 유효 맥락은 $O(NL)$이다. 6층, $L = 128$이면 최대 896스텝, 50 Hz로 약 18 s다.
구간이 에피소드 경계를 넘으면 어텐션 마스크로 막는다. 시도 경계는 막지 않는다. 그래서 넘어진 시도가 다음 시도의 맥락에 남는다.
Actor와 Critic은 같은 몸통에 MLP 머리를 따로 단다. 배포 때는 KV 캐시에 최근 $2L - 1$스텝만 남겨 계산을 선형으로 줄인다.

![LocoFormer Fig. 3](https://arxiv.org/html/2509.23745v1/method_fig_v3.png)
*그림 — LocoFormer (Fig. 3): Transformer-XL은 현재 구간(파랑)을 처리할 때 캐시한 직전 구간의 키·값을 쓰고 기울기는 막는다. 층이 쌓이면 그보다 앞 구간까지 닿는다(초록). 시도 경계는 넘고, 에피소드(MDP) 경계는 넘지 않는다. 출처: [arXiv:2509.23745](https://arxiv.org/abs/2509.23745)*

**결과 ① 처음 보는 로봇 10종(시뮬레이션, 로봇마다 환경 1,000개, 험지 + 강한 무작위화).** 무작위 목표 쪽 변위를 [0, 1]로 정규화한 값이다.

| 방법 | 이족 5종 평균 | 사족 3종 평균 | 바퀴 2종 평균 | 전체 | 가장 낮은 로봇 |
|---|---|---|---|---|---|
| LocoFormer 영점 | 0.95 | 0.96 | 0.98 | 0.96 ± 0.19 | TRON1(발목 없는 이족) 0.87 |
| LocoFormer 5 s 적응 후 | 0.98 | 0.97 | 0.99 | 0.98 ± 0.13 | A1 0.94 |
| GRU(같은 학습) | 0.15 | 0.52 | 0.70 | 0.37 ± 0.41 | TRON1 0.03 |
| 몸 정보 조건 + 짧은 맥락(64) | 0.68 | 0.94 | 0.82 | 0.78 ± 0.37 | TRON1 0.07 |
| 로봇별 전문가(상한) | 1.00 | 0.99 | 0.99 | 0.99 ± 0.07 | A1 0.97 |

이족·사족·바퀴 평균은 표 1의 로봇별 값을 이 문서에서 평균한 것이다. ==같은 학습에서 GRU는 0.37에 그쳤다.== 저자는 이것을 "구조 선택이 교차 몸체 일반화를 가른다"는 근거로 든다.
몸 정보를 직접 주는 조건부 정책은 사족에서는 잘하지만 TRON1에서 무너진다.

**결과 ② 적응 시간.** 무작위화를 학습의 두 배로 키우고 절차 생성 로봇으로 6 s 동안 버틴 시간을 쟀다(설정마다 5만 에피소드). 네 갈래 모두 적응 시간이 0 → 1 s에서 크게 늘고 그 뒤 완만해진다.

![LocoFormer Fig. 4a](https://arxiv.org/html/2509.23745v1/figs/fig_adaptation_survival_time.png)
*그림 — LocoFormer (Fig. 4a): 무작위화를 두 배로 키운 조건에서 적응 시간(가로)에 따른 평균 생존 시간. 0 → 1 s에서 0.26–0.42 s 늘고, 그 뒤로는 작게 늘거나 멈춘다. 세로축이 4.6 s에서 시작한다는 점에 주의. 출처: [arXiv:2509.23745](https://arxiv.org/abs/2509.23745)*

**결과 ③ 내부 표현.** 휴머노이드 변형 네 종의 영점 시행 4,096회에서 2층 출력 평균을 그리면, 첫 1 s에는 비슷하다가 5 s쯤 몸마다 다른 덩어리로 갈라진다. 몸 설명 없이 몸 모델을 스스로 세운다는 해석이다.

**결과 ④ 실물(Fig. 5, 정량 없음).** 무릎 하나를 고정하면 앞으로 넘어지다가 2–3 s 뒤 무게를 뒤로 옮겨 세 다리로 걷는다(세 다리 로봇은 생성 공간에 없다).
발목 모터 없이 한 점으로 서는 이족 모드는 첫 시도에서 넘어지지만, 실패 궤적을 캐시에 둔 채 세 번째 시도에 서고 밀어도 버틴다.
Go2-W의 바퀴 이득을 0으로 만들면 걸음으로 바꾸고, 다시 풀면 에너지가 적은 구르기로 돌아온다.

**계산.** 로봇 10만 대에서 학습했다. 전문가 정책 하나보다 계산이 500배 들지만, 로봇당으로 나누면 1일 대 0.005일이라고 적었다.
부록의 계산 실험은 GPU 32·64장과 TXL 3·6층을 4,000회 반복으로 비교했다(6층은 28시간). 점선 기준선은 GPU 128장, 6층이다. GPU 수나 기종 외의 학습 시간, 시뮬레이터, 정책 크기는 적지 않았다.

![LocoFormer Fig. 9](https://arxiv.org/html/2509.23745v1/figs/fig_computation.png)
*그림 — LocoFormer (Fig. 9): GPU 수와 층 수에 따른 학습 곡선(왼쪽)과 처음 보는 로봇 10종의 평균 변위(오른쪽). 64장·6층이 4,000회에 0.96까지 오르고, 128장 판(점선)은 약 0.98이다. 출처: [arXiv:2509.23745](https://arxiv.org/abs/2509.23745)*

**정직하게 읽어야 할 것.**
- 실물 결과는 영상과 사진뿐이다. 시도 횟수·성공률·속도 추종 오차를 적지 않았다.
- 시뮬 표의 로봇 10종은 저자가 정한 모델로 같은 시뮬레이터에서 쟀다. 실물 sim-to-real 성적이 아니다.
- 코드, 가중치, 절차 생성기, 무작위화 범위, 보상 가중치를 공개하지 않았다. 재현할 수 없다.
- 지형을 보지 않는 고유감각 정책이다. 계단·턱처럼 앞을 봐야 하는 지형은 다루지 않는다.
- 저자가 밝힌 한계는 둘이다. 학습이 전문가 정책보다 훨씬 비싸고, 절차 생성 공간을 사람이 손으로 설계해야 한다.
  실패 사례로는 학습 중에는 몸이 에피소드 안에서 바뀌지 않아, 갑작스러운 변화에 늦게 적응하는 경우가 있다고 적었다.

**travplan에 주는 것.**
1. **적응은 맥락 길이 문제다.** travplan의 학습 Controller(E.12 TinyPolicy)와 학습 Planner는 현재 관측만 본다. plant 조건(TP-0149·0150)에서 지연과 슬립은 몇 초 이력에 드러난다.
   LocoFormer와 RMA가 공통으로 보여 주는 것은, 그 이력을 정책에 넣고 무작위화를 넓히면 식별을 따로 하지 않아도 된다는 것이다. TP-0150의 `mppi_plant_lag`는 지연을 아는 값으로 넣었다. 학습 쪽 대안은 지연을 무작위화하고 이력에서 읽게 하는 것이다.
2. **몸체 공통 인터페이스.** Playground는 스워브·사족·휴머노이드를 같은 twist 인터페이스로 몬다(TP-0135). 몸체를 바꿔도 Controller 하나를 쓰려면, 몸 정보를 입력으로 주는 쪽(위 표의 조건부 정책)보다 이력에서 추정하는 쪽이 낫다는 근거다. 다만 비용은 GPU 수십–백여 장이다.
3. **비교 기준선 설계.** 같은 학습에서 GRU가 0.37, 몸 정보 조건부가 0.78, 전문가가 0.99였다. 학습 정책을 비교할 때 "같은 데이터로 학습한 다른 구조"와 "대상만 학습한 상한"을 함께 두는 표 구성은 travplan의 Planner D 평가에도 맞다.

</details>

**LocoFormer의 계보와 후속 연구 — 처음 보는 몸을 "설명으로 준다"와 "이력에서 읽는다"의 두 답**(앞선 연구·동시대 연구 15편, 인용 36편 가운데 10편, 2026-10-23 확인).
앞선 연구는 처음 보는 몸을 아는 법에 두 가지로 답했다. 하나는 몸 정보를 입력으로 주는 것이고(URMA, Embodiment Scaling Laws, COMPASS), 다른 하나는 이력에서 읽는 것이다(GenLoco, AnyCar, X-Nav).
==LocoFormer는 이력 쪽 답을 GenLoco의 15스텝에서 수십 초로 키우고, DeepMind AdA의 "Transformer-XL + 여러 시도" 틀을 보행으로 옮겼다.==
LocoFormer 본문의 관련 연구 절은 RL², SMP, CrossFormer, URMA, GenLoco, AdA를 들고, GenLoco를 가장 가까운 연구로 지목한다. 바퀴 쪽 연구는 하나도 인용하지 않는다.
2025년의 다른 연구실은 대부분 반대쪽 답을 키웠다. 몸 설명을 명시하고, 전문가 정책을 증류하고, 몸체 수를 늘렸다(Embodiment Scaling Laws 1,012대, URMAv2 다리 로봇 50종).

인용은 Semantic Scholar 기준 36편이다(2026-10-23). LocoFormer와 수치로 겨룬 논문은 없다. 코드와 가중치가 공개되지 않았기 때문이다.
LocoFormer식 암묵 이력 정책을 다시 구현해 기준선으로 쓴 것은 Rapid Embodiment Adaptation 하나다.
공식 코드 대신 비공식 구현이 둘 있다. [lucidrains/locoformer](https://github.com/lucidrains/locoformer)(MIT, 작업 중, 가중치 없음)와 [BabyLocoFormer](https://github.com/linden713/BabyLocoFormer)(BSD-3, 저자가 스스로 결과가 나쁘다고 적었다)다.
후속은 네 갈래로 나뉜다.

| 갈래 | 연구 | 무엇을 바꾸나 |
|---|---|---|
| 긴 맥락 대신 명시 식별 | Rapid Embodiment Adaptation, Active Embodiment ID | 짧은 이력에서 관절 범위·몸통 질량 같은 몸 파라미터를 명시적으로 추정한다 |
| 규모 대신 효율과 지형 | MorFiC(학습 2시간), PolyMorph(RTX 4090 한 장 약 2.7일), PPAL(약 30시간) | LocoFormer의 계산량을 비판하고, 작은 예산에서 몸 정보나 지형 인식을 더한다 |
| 시도 사이 맥락을 조작으로 | RopeFormer, DexFormer, Gated Memory Policy | 여러 시도를 잇는 맥락을 밧줄·손 조작으로 옮긴다 |
| 휴머노이드 기반 정책 옮기기 | XHugWBC, TRACE | 맥락 적응 대신 공간 정렬과 미세 조정으로 몸을 바꾼다 |

**AnyCar — 같은 질문의 바퀴판, 정책이 아니라 MPPI의 rollout 모델에 답한다**([arXiv:2409.15783](https://arxiv.org/abs/2409.15783), CMU LeCAR Lab, ICRA 2025, [코드](https://github.com/LeCAR-Lab/anycar)).
바퀴 차량용 범용 순동역학 모델이다. 상태·행동 이력을 토큰으로 읽는 transformer가 차의 크기와 물성이 바뀌어도 이력에서 적응한다.
시뮬레이터 4종의 1억 스텝으로 사전학습하고 실제 데이터 약 2만 개로 미세 조정했다. 20만 매개변수 모델로 50 Hz MPPI(샘플 600개)를 돌렸다.
실내 상태 추정 오차 조건에서, 처음 보는 고속 주행의 추종 오차가 0.57로 전문가 모델(1.26)의 절반이었다(표 II). LocoFormer는 이 연구를 인용하지 않는다. 비슷한 설계의 후속 OptCar는 Controller 문서 E.4에 있다.

**Rapid Embodiment Adaptation — LocoFormer식 암묵 이력 정책을 기준선으로 다시 구현하고, 짧은 이력의 명시 식별로 이겼다**([arXiv:2608.01506](https://arxiv.org/abs/2608.01506), UCSD·TU Darmstadt, 2026-08, 코드 없음).
URMA 정책 위에서 짧은 이력으로 관절 범위 배율과 몸통 질량 오차를 추정한다. 시뮬에서 0.4 s 안에 식별했다.
다섯 팔(암묵 이력, 무적응, 명시 추정, 잠재 추정, 정답 조건)을 비교했다. 시뮬에서 두 추정 판은 정답 조건 정책에 다가갔고, 암묵 이력 정책은 대체로 그보다 나빴다.
실물 Go2에서 앞오른쪽 관절을 0.3으로 잠그면 성공률이 80 %로 무적응(20 %)의 네 배였다(표 IV, 조건마다 10회). 표 IV는 열마다 가장 좋은 값을 1로 정규화했고, 1.0이 성공률 80 %다. 실물에서는 암묵 이력 정책을 시험하지 않았다.

**RopeFormer — LocoFormer의 구성을 그대로 밧줄 조작에 쓰고, 구동기 명령 지연까지 무작위화한다**([arXiv:2609.23432](https://arxiv.org/abs/2609.23432), UC Berkeley, 2026-09, 코드 공개 예정).
Transformer-XL(6층, 8헤드, 구간 128)과 한 에피소드 안의 여러 시도를 LocoFormer에서 그대로 가져왔다. 무작위화에는 밧줄 물성과 함께 구동기 추종 응답, 명령 지연, 동작 한계가 들어간다.
가중치를 고정한 채 실물 H1-2 팔에서 첫 시도에서 셋째 시도로 가며 목표 도달 시간이 30.9 %(Swing), 33.9 %(Twirl) 줄었다. Whip의 평균 적중은 3회 중 0.2회에서 2.3회로 늘었다.

**PolyMorph — 몸 정보를 숨기는 LocoFormer와 반대로 URDF를 토큰으로 넣고, GPU 한 장으로 학습한다**([arXiv:2610.19615](https://arxiv.org/abs/2610.19615), KAIST Hwangbo 연구실(저자와 로봇 Raibo로 판단), 2026-10, 코드 없음).
URDF를 관절–링크 토큰으로 바꾸고 GRU, 그래프 Transformer, 관절별 디코더를 지난다. PD 이득은 URDF에서 구한다. RaiSim에서 RTX 4090 한 장으로 약 2.7일 학습했다.
실물 50 m 야외 경로(평지, 경사, 계단, 울퉁불퉁한 지면)에서 사족 20/20, 삼족 20/20, 이족 9/10, 처음 보는 삼족 7/10이었다(표 III). 온보드 추론 지연은 평균 0.366 ms다.

![AnyCar Fig. 2](https://arxiv.org/html/2409.15783v1/anycar_overview.png)
*그림 — AnyCar (Fig. 2): 시뮬레이터 4종에서 사전학습하고 실제 데이터로 미세 조정한 순동역학 transformer를 MPPI의 rollout 모델로 쓴다. 출처: [arXiv:2409.15783](https://arxiv.org/abs/2409.15783)*

![Rapid Embodiment Adaptation Fig. 1](https://arxiv.org/html/2608.01506v2/pipeline_diagram.png)
*그림 — Rapid Embodiment Adaptation (Fig. 1): 짧은 상호작용 이력에서 몸 파라미터를 추정해 URMA 정책에 넣는다. 출처: [arXiv:2608.01506](https://arxiv.org/abs/2608.01506)*

**travplan에 주는 의미.** travplan은 실제 스워브 파라미터를 모른다(TP-0035). 그래서 URMA나 COMPASS처럼 몸 설명을 줄 수 없고, 이력에서 읽는 쪽으로 가야 한다.
가장 가까운 선례는 AnyCar다. TP-0150의 `mppi_plant_lag`는 지연을 아는 값으로 rollout에 넣었다. AnyCar식이라면 그 자리를 지연과 슬립을 이력에서 읽는 학습 순동역학 모델이 맡고, MPPI 최적화기는 그대로 둔다.
Rapid Embodiment Adaptation의 명시 식별은 travplan 구조에 더 잘 맞는다. 짧은 이력에서 지연과 이득을 추정해 `mppi_plant_lag`의 rollout에 넣으면, 추정값을 사람이 읽을 수 있고 Planner→Controller 분리도 그대로다.
같은 논문의 다섯 팔은 TP-0150 비교표의 틀로 쓸 수 있다. 무적응(`mppi`), 정답 지연(`mppi_plant_lag`), 추정 지연, 잠재, 암묵 이력이다.
학습 Controller `TinyPolicy`(TP-0128)의 첫 단계는 GenLoco 크기다. 이력 15스텝을 넣고, RopeFormer처럼 명령 지연과 추종 응답을 무작위화한다.
반대 근거도 있다. Dynamics Distillation([arXiv:2605.01516](https://arxiv.org/abs/2605.01516))은 학습 분포가 넓으면 현재 상태만 보는 차량 정책도 얼음길에서 버틴다고 보였다(학습에서 얼음을 빼면 주행 거리가 83.4 %에서 40.4 %로 준다). 그래서 "넓은 무작위화 + 현재 관측"과 "이력 15스텝"을 짝 비교로 먼저 가른다.
COMPASS는 (v, ω) 명령 위에서 바퀴 Carter와 다리 로봇을 정책 하나로 몬다. Playground의 공통 twist 인터페이스(TP-0135)를 학습 쪽에서 비교할 기준선이다.
코드 출발점은 Embodiment Scaling Laws(BSD-3, 체크포인트 공개), URMA(MIT), 비공식 lucidrains/locoformer(MIT)다. 다만 Embodiment Scaling Laws의 전문가 학습은 GPU 160장으로 약 5일이 들어 travplan 규모를 넘는다.

<details markdown="1">
<summary>자세히: LocoFormer의 계보 15편과 후속 10편</summary>

**앞선 연구와 동시대 연구.** 관계 열의 "인용"은 LocoFormer 본문이 그 연구를 인용했다는 뜻이다.

| 연도 | 이름 | 소속 | 몸체 | 핵심 방법 | 핵심 수치(조건) | LocoFormer와의 관계 | 코드 |
|---|---|---|---|---|---|---|---|
| 2016 | RL²([arXiv:1611.02779](https://arxiv.org/abs/1611.02779)) | UC Berkeley·OpenAI | 보행 아님(밴딧, 표 MDP, ViZDoom 미로) | RNN 상태를 같은 MDP의 에피소드 사이에 넘긴다 | 작은 미로의 성공 궤적 길이가 첫 에피소드 52.4에서 둘째 39.1스텝으로 준다(표 3) | 앞선 것, 목적 함수의 원형(인용) | 확인하지 못했다 |
| 2020 | SMP(ICML 2020, [arXiv:2007.04976](https://arxiv.org/abs/2007.04976)) | Berkeley·Google·CMU·FAIR | 평면 hopper·walker·humanoid 변형 | 관절마다 같은 모듈을 두고 메시지 전달로 협응한다 | 변형의 80 %로 학습하고 20 %에 영점 시험한다. 결과는 그림뿐이다 | 앞선 것(인용). Pathak이 3저자다 | huangwl18/modular-rl(라이선스 식별 안 됨) |
| 2022 | MetaMorph(ICLR 2022, [arXiv:2203.11931](https://arxiv.org/abs/2203.11931)) | Stanford·NVIDIA | UNIMAL 모듈 로봇 | 형태를 입력의 하나로 넣은 transformer | 학습 로봇 100대. 새 로봇 미세 조정이 처음부터 학습보다 표본 효율 2–3배 | 같은 질문(미인용) | agrimgupta92/metamorph(라이선스 파일 없음) |
| 2022 | GenLoco(CoRL 2022, [arXiv:2209.05309](https://arxiv.org/abs/2209.05309)) | UC Berkeley·CUHK | 절차 생성 사족, 시험 10종 | 관측·행동 이력 15스텝 + 형태 무작위화 + PPO | 실물 Mini Cheetah pacing 정규화 보상 0.743(Cheetah 전용 정책은 6회 모두 실패, 표 2) | 앞선 것, LocoFormer가 가장 가까운 연구로 지목 | HybridRobotics/GenLoco(Apache-2.0) |
| 2023 | AdA([arXiv:2301.07608](https://arxiv.org/abs/2301.07608)) | DeepMind | 보행 아님(XLand 3D 과제) | 메타 RL + Transformer-XL 기억, 시도 사이에 기억을 지우지 않는다, 자동 커리큘럼 | 점수 0.8을 넘는 과제가 영점 40 %, 시도 13번 뒤 72 %(Fig. 5) | 앞선 것, TXL과 시도 구조의 직접 원형(인용) | 확인하지 못했다 |
| 2023 | ManyQuadrupeds(ICRA 2024, [arXiv:2310.10486](https://arxiv.org/abs/2310.10486)) | EPFL | 사족 12·16자유도, 2–200 kg | CPG 리듬 생성을 공유하고 패턴 형성 층만 로봇마다 바꾼다 | 서 있는 높이 18–100 cm를 정책 하나로 몬다. A1에 15 kg(공칭의 125 %)을 실어도 버틴다 | 같은 질문, 다른 답(구조 prior, 미인용) | 확인하지 못했다 |
| 2024 | CrossFormer(CoRL 2024, [arXiv:2408.11812](https://arxiv.org/abs/2408.11812)) | UC Berkeley 외 | 팔·바퀴·드론·사족 20종 | 모방학습 transformer, 몸체마다 행동 머리를 따로 단다 | 궤적 90만 개, 몸체 20종 | 앞선 것(인용), 다른 답(모방학습) | rail-berkeley/crossformer(MIT) |
| 2024 | URMA(CoRL 2024, [arXiv:2409.06366](https://arxiv.org/abs/2409.06366)) | TU Darmstadt·Poznań | 사족 9·휴머노이드 5·이족 1·육족 1 | 관절 설명 벡터를 attention으로 인코딩·디코딩, 이력 기억 없음 | 16대로 학습. 학습 밖 실물 Honey Badger는 영점으로 걷고, H1·Talos는 영점에 실패 | 앞선 것(인용), 다른 답(몸 정보 명시) | nico-bohlinger/one_policy_to_run_them_all(MIT) |
| 2024 | AnyCar(ICRA 2025, [arXiv:2409.15783](https://arxiv.org/abs/2409.15783)) | CMU | 1/10·1/16 차, 시뮬레이터 4종 | 이력 토큰 transformer 순동역학 모델 + MPPI | 처음 보는 고속 주행 추종 오차 0.57(전문가 1.26, 표 II) | 같은 질문의 바퀴판, 정책 대신 모델(미인용) | LeCAR-Lab/anycar(README는 Apache-2.0, LICENSE 파일 없음) |
| 2025-02 | COMPASS([arXiv:2502.16372](https://arxiv.org/abs/2502.16372)) | NVIDIA·UT Austin·Berkeley | Nova Carter(바퀴)·H1·G1·Spot | 단일 로봇 모방 → 몸체별 잔차 RL → one-hot 몸체 임베딩 정책으로 증류, 출력 (v, ω) | G1 종합 성공률이 사전학습 모방(X-Mobility) 10.0 %에서 일반 정책 90.6 %로(표 1) | 동시대, 같은 질문을 twist 층에서 | NVlabs/COMPASS(Apache-2.0) |
| 2025-05 | Embodiment Scaling Laws(CoRL 2025, [arXiv:2505.05753](https://arxiv.org/abs/2505.05753)) | UCSD·Cornell·TU Darmstadt | 절차 생성 1,012대(휴머노이드 348·사족 332·육족 332) | 로봇별 PPO 전문가 → URMA 학생으로 증류 | 섞어 학습한 정책의 최고점이 단일 갈래 정책 평균 보상의 2–5배. 전문가 학습에 GPU 160장 약 5일 | 동시대, 다른 답(몸 정보 + 증류, 미인용) | BoAi01/embodiment-scaling-laws(BSD-3, 체크포인트 공개) |
| 2025-06 | Multi-Loco([arXiv:2506.11470](https://arxiv.org/abs/2506.11470)) | SUSTech·LimX 등, Notre Dame | 점발 이족·바퀴 이족·휴머노이드·사족 | 0 패딩과 마스크를 쓴 확산 정책 + 공유 잔차 RL | PPO보다 평균 보상 +10.35 %, 바퀴 이족 +13.57 %(시뮬) | 동시대, 다른 답 | 확인하지 못했다 |
| 2025-07 | X-Nav(RA-L 2025, [arXiv:2507.14731](https://arxiv.org/abs/2507.14731)) | U Toronto | 무작위 바퀴·사족 4,096대 → Jackal·Dingo·Create3·Go2·A1·ANYmal B | 전문가 RL → Nav-ACT transformer 증류, 영상과 고유감각에서 저수준 명령 | 처음 보는 Jackal 성공률 88.3 %(NavDP 70.2 %, 표 I) | 동시대, 같은 질문을 내비 층에서 | 확인하지 못했다 |
| 2025-09 | URMAv2([arXiv:2509.02815](https://arxiv.org/abs/2509.02815)) | TU Darmstadt | 다리 로봇 50종, 실행마다 변형 최대 1,000만 | URMAv2 + 성능 기반 극단 몸체 무작위화 커리큘럼 | 49대 정책으로 실물 Go2·Silver Badger·T1에 영점 전이 | 동시대(약 3주 앞섬), 다른 답 | 확인하지 못했다 |
| 2025-11 | H-Zero([arXiv:2512.00971](https://arxiv.org/abs/2512.00971)) | SJTU·Shanghai AI Lab·ByteDance Seed | 휴머노이드(학습 H1·N1·G1) | 공유 관절 공간 + 이력 5스텝 MLP 사전학습 뒤 미세 조정 | 처음 보는 로봇의 시뮬 에피소드 유지 최대 81 %(학습 로봇이 섞인 평균, 표 II) | 뒤 연구(미인용) | 확인하지 못했다 |

**후속 연구(LocoFormer를 인용한 36편 가운데).** Semantic Scholar가 "영향력 있는 인용"으로 표시한 것은 PPAL 하나다.

| 날짜 | 이름 | 소속 | 몸체 | 핵심 방법 | 핵심 수치(조건) | LocoFormer를 어떻게 쓰나 | 코드 |
|---|---|---|---|---|---|---|---|
| 2026-02 | XHugWBC([arXiv:2602.05791](https://arxiv.org/abs/2602.05791)) | SJTU·Shanghai AI Lab | 휴머노이드(시뮬 12종, 실물 7종) | 물리적으로 일관된 형태 무작위화, 의미를 맞춘 관측·행동 공간 | 시뮬에서 전문가 성능의 약 85 %, 실물 7종 과제 성공 100 % | 비판: 정렬된 공간을 가정해 좁은 로봇군에 갇힌다 | 공개 예정 |
| 2026-02 | DexFormer([arXiv:2602.08278](https://arxiv.org/abs/2602.08278)) | HKUST(GZ)·우한대 | LEAP·Allegro·RAPID 손 | 절차 생성 손 위의 이력(5스텝) 조건 transformer | 시뮬 평균 성공률 77.50 %(LSTM 58.72 %, GRU 44.29 %, 표 II) | 방법 차용, 조작으로 확장 | 없음 |
| 2026-03 | MorFiC([arXiv:2603.14554](https://arxiv.org/abs/2603.14554)) | UMD·GMU | 사족 7종(Go2로 학습), 실물 Go1·Go2 | 형태 잠재로 critic을 곱셈 조건화(FiLM) | AlienGo 1.98 m/s(덧셈 조건 PPO는 0.65 m/s 미만), 학습 2시간 | v1에서 기능 비교표에만 넣고 v2에서 뺐다. 규모 접근을 비판 | 확인하지 못했다 |
| 2026-04 | Gated Memory Policy([arXiv:2604.18933](https://arxiv.org/abs/2604.18933)) | Stanford | 조작(visuomotor) | 기억 게이트, cross-attention, 이력 행동에 확산 잡음 | MemMimic에서 긴 이력 기준선보다 평균 성공률 +30.1 % | 긴 맥락의 근거로 인용, 단순한 이력 연장은 오히려 나빠진다고 본다 | real-stanford/gated-memory-policy(MIT) |
| 2026-05 | Dynamics Distillation([arXiv:2605.01516](https://arxiv.org/abs/2605.01516)) | U Toronto·Vector·NVIDIA·GM | 자동차(BeamNG) | 고충실 시뮬의 동역학을 학습 모델로 증류하고 그 안에서 RL | 학습에서 얼음을 빼면 주행 거리 83.4 %에서 40.4 % | 비판: 현재 상태만 보는 정책도 강건할 수 있다 | 확인하지 못했다 |
| 2026-06 | PPAL([arXiv:2606.25179](https://arxiv.org/abs/2606.25179)) | Oxford ORI | 사족 ANYmal | 형태 특화 범용 제어기, 지각을 어디에 넣을지 비교 | 실물 평지 전진 속도 RMSE: critic만 지각 0.0864, 지각 없음 0.0987, 완전 지각 0.1605(표 IV) | 비판: GPU 수십 장이 들고 지형을 보지 않는다. RTX 4090 한 장 약 30시간 | 언급 없음 |
| 2026-08 | Rapid Embodiment Adaptation([arXiv:2608.01506](https://arxiv.org/abs/2608.01506)) | UCSD·TU Darmstadt | Go2 | URMA 정책 + 짧은 이력의 명시 식별 | 실물 관절 0.3 잠금 성공률 80 %(무적응 20 %, 조건마다 10회, 표 IV) | 기준선으로 재구현, 대체로 추정 판보다 나빴다 | 없음 |
| 2026-09 | RopeFormer([arXiv:2609.23432](https://arxiv.org/abs/2609.23432)) | UC Berkeley | H1-2 팔, 밧줄 조작 | LocoFormer의 TXL(6층, 8헤드, 구간 128)과 다중 시도 에피소드 | 실물 첫째→셋째 시도 목표 도달 시간 −30.9 %(Swing), −33.9 %(Twirl) | 방법 차용(직계), 명령 지연도 무작위화 | 공개 예정 |
| 2026-10 | TRACE([arXiv:2610.17999](https://arxiv.org/abs/2610.17999)) | 확인하지 못했다 | 휴머노이드 G1→H2 | 사전학습 SONIC에 운동학 prior와 저랭크 RL을 넣어 이식 | 67,953 동작에서 성공 96.08 %, GPU 시간은 처음부터 학습의 0.1 % 미만 | 관련 연구로만 인용, 기반 모델 미세 조정의 길 | 확인하지 못했다 |
| 2026-10 | PolyMorph([arXiv:2610.19615](https://arxiv.org/abs/2610.19615)) | KAIST(저자와 Raibo로 판단) | 이족·삼족·사족, 실물 Raibo1·2 | URDF 관절–링크 토큰, GRU + 그래프 Transformer + 관절별 디코더 | 실물 50 m 야외 경로 사족 20/20, 삼족 20/20, 이족 9/10, 처음 보는 삼족 7/10(표 III) | 대조: 몸 정보를 넣는 반대쪽 선택 | 없음 |

![RopeFormer Fig. 1](https://arxiv.org/html/2609.23432v1/Teaser.png)
*그림 — RopeFormer (Fig. 1): 같은 밧줄 과제를 여러 번 시도하며 이전 시도의 상호작용 이력을 맥락으로 이어 간다. 출처: [arXiv:2609.23432](https://arxiv.org/abs/2609.23432)*

</details>

**Skild AI — Pathak·Gupta가 2023년에 세운 회사. 몸체를 가리지 않는 로봇 두뇌 하나를 목표로, 보행에서는 LocoFormer를, 조작에서는 영상 시연 한 편을 맥락에 넣는 S1(2026-08)을 냈다**([skild.ai](https://www.skild.ai/), 피츠버그, 블로그 12편 2024-07–2026-09).
CEO는 Deepak Pathak(CMU), President는 Abhinav Gupta(CMU, 전 Meta 피츠버그 로봇 연구실)다.
회사가 내세우는 구조는 두 층이다. ==낮은 주기의 상위 조작·내비 정책이 높은 주기의 하위 정책에 입력을 주고, 하위 정책이 관절 각도와 토크를 낸다==([2025-07 블로그](https://www.skild.ai/blogs/building-the-general-purpose-robotic-brain)).
travplan의 Planner → Controller 분리와 같은 꼴이다. 하위 층의 공개 근거가 LocoFormer이고, 상위 층의 최근 발표가 S1이다.
==논문으로 낸 것은 LocoFormer뿐이다.== Skild Brain과 S1은 블로그 발표만 있다. 가중치, 코드, 논문, 외부 평가가 없다. 그래서 아래 S1 수치는 모두 회사 자체 측정이다.

| 시점 | 발표 | 무엇 | 근거의 성격 |
|---|---|---|---|
| 2024-07 | Series A | 3억 달러, 기업가치 15억 달러. 2023년 창업 | 회사 블로그 |
| 2025-07 | Skild Brain | 몸체 무관 2층 구조. "VLM에 로봇 데이터 1 % 미만을 섞은 것"을 로봇 기반 모델이 아니라고 비판. 시뮬과 인터넷 영상으로 사전학습, 표적 실물 데이터로 후학습 | 블로그, 영상 |
| 2025-08 | 영상 기반 보행([블로그](https://www.skild.ai/blogs/one-policy-all-scenarios)) | 휴머노이드가 원시 영상과 관절 피드백에서 모터 명령을 곧장 낸다. "계획도, 지도도, 행동 전환도 없이" 계단·비상계단·팔레트·틈을 건넌다 | 블로그, 영상(정량 없음) |
| 2025-09 | LocoFormer([블로그](https://www.skild.ai/blogs/omni-bodied)) | 위 카드 | **논문**(CoRL 2025) |
| 2026-01 | Series C | 14억 달러, 기업가치 140억 달러 이상(SoftBank 주도, NVentures 등). 2025년 몇 달 사이 매출 약 3천만 달러 | 회사 블로그, [TechCrunch](https://techcrunch.com/2026/01/14/robotic-software-maker-skild-ai-hits-14b-valuation/) |
| 2026-03 | ABB·Universal Robots·NVIDIA 제휴 | Foxconn의 Blackwell 조립 라인에서 양팔 조립(버스바, 나사 16개). Isaac Lab·Isaac Sim·Cosmos 사용 | 블로그 |
| 2026-04 | Zebra 로봇 부문 인수 | 옛 Fetch Robotics AMR과 창고 오케스트레이션 | 블로그, 업계 보도 |
| 2026-08 | **S1**([블로그](https://www.skild.ai/blogs/s1)) | 시연 영상 한 편을 맥락에 넣으면 그 일을 한다. 미세조정 없음 | 블로그(정량은 사내 벤치마크) |
| 2026-09 | ARR 1억 달러 돌파 | 첫 상용 배포 10개월 뒤, 유료 고객 60곳 이상. 매출의 약 90 %가 조작, 10 %가 이동 | 회사 블로그(감사받지 않은 자체 수치) |
| 2026-09 | Physical Self-Play | S1 위에서 Isaac Sim 자기 대국 RL로 휴머노이드 축구를 후학습. "시뮬 140년" | 블로그, 영상(정량 없음) |

![Skild S1 프롬프트](https://www.skild.ai/blogs/skild-brain/video/how2prompt.jpg)
*그림 — Skild AI S1: 프롬프트 영상을 찍는 세 방법. 머리에 단 카메라로 찍은 사람 손, VR 원격 조종, 손에 드는 그리퍼(UMI식). 어느 것이든 맥락에 넣으면 정책이 자기 몸과 지금 장면으로 옮겨 실행한다고 한다. 출처: [Skild AI 블로그 "Introducing S1"](https://www.skild.ai/blogs/s1)(2026-08)*

<details markdown="1">
<summary>자세히: S1의 주장·수치와 읽는 법, Skild 사람들의 관련 논문</summary>

**S1이 무엇인가.** 회사 표현으로는 "처음부터 맥락 안 학습기(in-context learner)로 만든 대표 로봇 기반 모델"이다.
과제를 언어로 주지 않고 **시연 영상**으로 준다. 시연은 다른 장면, 다른 시점, 다른 몸(사람 손)에서 와도 된다.
사전학습 데이터의 에피소드마다 과제를 맥락 속 시연으로만 지정한다. 그래서 정책이 시연자의 의도, 기능적 대응(어느 물체가 어느 물체 역할인가), 과제 진행을 스스로 읽어야 한다.
블로그는 이것을 메타 학습으로 설명한다. 사전학습이 바깥 고리이고, 가중치를 바꾸지 않는 맥락 속 시연이 안쪽 고리다.
==LocoFormer의 "이전 시도를 맥락에 두고 다음 시도에 고친다"를 조작으로 옮긴 셈이다.== 회사 연표도 2025-09 LocoFormer → 2026-02 첫 맥락 안 학습 결과 → 2026-08 S1로 잇는다.

**데이터.** 원천은 넷이다. 원격 조종(하드웨어에 가깝지만 다양성·확장성이 낮다), UMI식 손 그리퍼(중간), 1인칭 사람 영상(다양성·확장성이 높고 하드웨어와 멀다), 시뮬레이션이다.
"데이터 수집에 1달러를 쓰면 품질 관리에 3달러를 쓴다"고 적었다. 데이터 혼합 비율, 모델 구조, 매개변수 수, 행동 공간, 제어 주기, 지연, 추론 하드웨어는 밝히지 않았다.

![Skild S1 화분 심기](https://assets.skild.ai/site/v1/blog/sb-812a99baf442e4fb5939/potting-poster.jpg)
*그림 — Skild AI S1: 처음 보는 긴 과제인 화분 심기. 사람이 1인칭 영상 한 편을 찍고(21:22) 로봇이 실행하기까지(21:27) 11분이 걸렸다고 한다. 출처: [Skild AI 블로그 "Introducing S1"](https://www.skild.ai/blogs/s1)*

**사내 벤치마크 수치.** 4–8분짜리 긴 과제에서 "단계별 누적 성공률의 평균"을 쟀다. 실패하면 사람이 개입해 복구했고, 그 개입은 주로 VLA 기준선에 쓰였다고 적었다.

| 비교 | 언어 지시 VLA | S1(맥락 안 시연 한 편) | 조건 |
|---|---|---|---|
| 본 과제, 사전학습 1천 시간 | 53 % | 43 % | 같은 데이터·구조·계산, 프롬프트 임베딩만 다름 |
| 본 과제, 규모를 키운 뒤 | — | 96 % | |
| 처음 보는 과제, 사전학습 10만 시간 | 9 % | 66 % | "7배". 격차가 데이터에 따라 "지수적으로" 벌어진다고 주장 |
| 분포 이동 L5(동작 절반을 반대 팔로) | S1보다 최대 3배 더 떨어짐 | L4까지 견디고 L5에서 떨어짐 | L2–L4는 물체 이동·교체 |
| 과제별 후학습과 비교 | 시연 2,000개 후학습 86 % | 66 % | 시연 한 편 ≈ 후학습 약 380개(보간) |

**읽는 법.**
- 지표가 과제 완수율이 아니라 단계별 누적 성공률이다. 실패하면 사람이 복구시킨 뒤 이어서 쟀다.
- 과제, 장면, 시행 수, 분산을 공개하지 않았다. 같은 블로그가 시연 영상이 정확도 5–50 %를 감출 수 있다고 스스로 적었다(2026-09 글).
- 시연 2,000개로 후학습한 VLA가 86 %로 S1 단발(66 %)보다 높다. S1의 이점은 최고 정확도가 아니라 **새 과제를 붙이는 속도**다.
- 외부 재현이나 독립 평가는 2026-10-14 기준으로 찾지 못했다.

**Skild 사람들의 관련 논문(arXiv 확인).**

| 논문 | 발표 | 내용 | 코드 |
|---|---|---|---|
| LocoFormer | CoRL 2025, [arXiv:2509.23745](https://arxiv.org/abs/2509.23745) | 위 카드 | 비공개 |
| SAPG(Singla·Agarwal·Pathak) | ICML 2024, [arXiv:2407.20230](https://arxiv.org/abs/2407.20230) | 대규모 병렬 on-policy RL을 나눠 돌리고 모은다. LocoFormer가 한계에서 "개선 여지"로 인용 | [jayeshs999/sapg](https://github.com/jayeshs999/sapg) (MIT) |
| SPIN(Uppal 외) | CVPR 2024, [arXiv:2405.07991](https://arxiv.org/abs/2405.07991) | 능동 시각으로 보며 움직이는 전신 이동 조작. Skild Brain 글이 인용 | — |
| Evolutionary Policy Optimization(Wang·Su·Gupta·Pathak) | 2025-03, [arXiv:2503.19037](https://arxiv.org/abs/2503.19037) | 진화 탐색과 정책 경사의 결합 | [YifanSu1301/EPO](https://github.com/YifanSu1301/EPO) (MIT) |
| FACTR 2(Oh 외, Pathak) | 2026-06, [arXiv:2606.12406](https://arxiv.org/abs/2606.12406) | 일반 로봇 팔의 외력 감지를 학습해 정책 학습을 돕는다. S1 글이 인용 | — |
| Extreme Parkour, 자기 중심 깊이 보행 | ICRA 2024, CoRL 2022 | 이 소절과 Controller 문서 F.6.2 | |

S1 글은 경쟁·인접 연구로 Generalist AI의 "Embodied foundation models are one-shot learners"(2026)와 NVIDIA GEAR의 RoboTTT([arXiv:2607.15275](https://arxiv.org/abs/2607.15275))를 든다.

**travplan에 주는 것.**
1. **2층 구조는 같은 결론이다.** 상업 회사도 "느린 상위 정책 + 빠른 하위 정책"으로 나눴다. travplan의 Planner → Controller 분리와 같다. 다만 Skild의 하위 층은 관절까지 내고, travplan의 Controller는 twist를 낸다.
2. **지도 없는 영상 보행은 반대쪽 선택이다.** 2025-08 글은 "계획도 지도도 없이" 계단을 오른다고 한다. travplan은 TravMap이라는 명시 지도를 공통 표현으로 쓴다.
   두 선택의 차이는 정량 근거가 없어 지금은 비교할 수 없다. 공개된 근거로는 LocoFormer가 고유감각만 쓰고, Extreme Parkour가 깊이 영상을 쓴다는 것뿐이다.
3. **수치를 읽는 기준.** S1처럼 사람 개입 복구를 허용한 단계별 누적 성공률은 travplan의 성공률(개입 없이 도달)과 다른 지표다. 회사 발표를 문서에 옮길 때는 지표 정의를 함께 적는다.

</details>

**MIT(Pulkit Agrawal의 Improbable AI Lab과 Sangbae Kim의 Biomimetic Robotics Lab).** Rapid Locomotion(MIT)과 Ji 2022(KAIST)는 Biomimetic Robotics Lab의 Mini Cheetah([ICRA 2019](https://doi.org/10.1109/ICRA.2019.8793865), 키 약 0.3 m, 9 kg)를 실물로 썼다.
그 공개 제어 코드는 [Cheetah-Software](https://github.com/mit-biomimetics/Cheetah-Software)(MIT 라이선스, ★3.3k)다.
같은 연구실의 볼록 MPC([IROS 2018](https://doi.org/10.1109/IROS.2018.8594448), Di Carlo 외)는 몸통 동역학을 단순화해 지면 반력 계획을 볼록 최적화로 세운다. 최대 0.5 s 지평을 20–30 Hz로 1 ms 안에 풀어 Cheetah 3를 최고 3 m/s로 달리게 했다.
Rapid Locomotion은 같은 로봇의 MPC 기록 3.7 m/s와 비교했고, Ji 2022(KAIST)의 실물 코드는 Cheetah-Software를 포크했다.
Improbable AI Lab은 Mini Cheetah의 명령 공간 커리큘럼(Rapid Locomotion)에서 시작했다. 그 뒤 Unitree Go1으로 옮겨 사람이 고르는 걸음새 파라미터(Walk These Ways), 공 다루기(DribbleBot), 자기지도 노면 물성(ASMP)으로 이어 갔다.

**Rapid Locomotion — 명령 격자 커리큘럼과 이력 기반 추정으로 Mini Cheetah가 3.9 m/s로 달린다**([arXiv:2205.02824](https://arxiv.org/abs/2205.02824), Margolis·Yang·Paigwar·Chen·Agrawal, RSS 2022, 확장판 [IJRR 43(4) 2024](https://doi.org/10.1177/02783649231224053), MIT Improbable AI Lab, [프로젝트](https://agility.csail.mit.edu/), [코드](https://github.com/Improbable-AI/rapid-locomotion-rl) MIT).
넓은 명령 범위(전진 ±4 m/s, 회전 ±5 rad/s)를 처음부터 고르게 뽑으면 학습이 실패한다. 무작위 탐색이 빠른 몸 움직임을 거의 만들지 못해 보상이 거의 들어오지 않기 때문이다.
저자들은 (전진, 회전) 명령 평면을 0.5 단위 격자로 나누고, 두 축의 추종 보상이 모두 문턱을 넘은 칸의 이웃으로 표집 분포를 넓혔다.
두 축을 따로 넓히는 상자형과 달리, 격자형은 빠르게 달리면서 도는 조합의 어려움을 반영한다(아래 그림).
학습 코드는 legged_gym에서 시작했고, 15스텝 이력에서 환경을 추정하는 학생을 교사와 함께 학습했다(RMA와 Lee 2020의 절차, B.14.1). 센서는 관절 엔코더와 IMU뿐이고 평지에서만 학습했다.
실내 모션 캡처에서 세 시드 평균 3.8 m/s, 최고 3.9 m/s를 유지했고, 잔디 10 m는 2.94 s(평균 3.4 m/s)에 달렸다.
6.0 m/s 명령에서 실물은 시뮬레이션보다 1.65 m/s 느렸고(5.46 대 3.81 m/s), 이력 추정을 빼면 그 차이가 2.58 m/s로 커졌다(5.07 대 2.49 m/s).
저자들은 자갈 경사와 걸림 턱에서 같은 로봇의 MPC가 회복하지 못한 장면을 보이면서도, MPC로 그런 강건성을 얻을 수 없다고 주장하는 것은 아니라고 적었다.
Walk These Ways([arXiv:2212.03238](https://arxiv.org/abs/2212.03238), Margolis·Agrawal, CoRL 2022)는 이 격자 커리큘럼 위에서 걸음새·걸음 주파수·발 높이·몸 높이·자세 같은 행동 파라미터 8개를 사람이 현장에서 고르게 한 Go1 정책이다. 구조와 Go2 이식 코드, MuJoCo sim2sim 실측은 Controller 문서 F.6.1과 E.15(TP-0155)에 있다.

**travplan에 주는 의미.** 격자 커리큘럼을 travplan 지형 레벨 표집으로 옮기는 방법(칸은 (시나리오, 레벨), 문턱은 도달률)과 MIT 라이선스 코드는 Controller 문서 F.6.1의 '주는 것 4'에 있다.
이 카드가 더하는 것은 원 논문의 근거다. 균등 표집은 학습 자체를 실패시켰고, 격자형은 모든 오차 문턱에서 상자형보다 넓은 명령 넓이를 덮었다.
6.0 m/s 명령의 격차가 이력 추정으로 2.58에서 1.65 m/s로 준 것은, 모델 격차를 예측 쪽(추정기나 rollout)에 넣으면 준다는 TP-0150과 같은 교훈이다.

![Rapid Locomotion Fig. 3b](https://arxiv.org/html/2205.02824v1/curr_heatmaps_v3.png)
*그림 — Rapid Locomotion (Fig. 3b): 전진 속도 명령(가로, −6–6 m/s)과 회전 속도 명령(세로, −6–6 rad/s)별 추종 오차로, 위는 전진 축, 아래는 회전 축이고 어두울수록 작다. 커리큘럼이 없으면(왼쪽) 제자리에서 떨기만 해 오차가 명령 크기와 같다. 상자형(가운데)은 명령 공간의 끝을 놓치고, 격자형(오른쪽)은 달리며 도는 조합의 어려움을 반영해 더 넓은 영역을 덮는다. 출처: [arXiv:2205.02824](https://arxiv.org/abs/2205.02824)*

**DribbleBot — 어안 카메라로 공을 보며 모래·눈·잔디에서 드리블한다**([arXiv:2304.01159](https://arxiv.org/abs/2304.01159), Ji·Margolis(공동 1저자)·Agrawal, ICRA 2023, MIT Improbable AI Lab, [프로젝트](https://gmargo11.github.io/dribblebot/), [코드](https://github.com/Improbable-AI/dribblebot) MIT).
Walk These Ways의 걸음 시계와 보상을 이어받아, Go1이 사람이 준 공 속도 명령(세계 좌표)을 따라 드리블한다.
공과 지면의 상호작용은 강체 시뮬레이터가 주지 못해서, 속도 제곱에 비례하는 항력 $F_D = C_D v^2$의 계수를 무작위화했다.
공 위치는 시야 210°의 어안 카메라 두 대 영상에서 YOLOv7로 찾는다. 로봇 카메라로 찍어 손으로 라벨한 어안 영상 254장으로 미세 조정했고, 미세 조정을 빼면 시험한 네 지형(타일·잔디·모래·눈)에서 모두 0/4였다.
넘어져 roll이나 pitch가 1.0 rad를 넘으면 회복 정책으로 바꾸고, 0.5 rad 아래로 돌아오면 드리블 정책으로 되돌린다.
실물 시험(정해진 궤적, 지형마다 4회)에서 타일·잔디·모래 4/4, 눈 3/4, 연석 내려서기 2/4, 경사로 0/4였다. 학습에 없던 연석과 경사로가 가장 어려웠다.

**travplan에 주는 의미.** 직접 쓸 기법은 작고, 관찰 둘이 남는다. 실물 성공을 가른 것은 제어 쪽 장치보다 인식 미세 조정이었다.
아직 시작하지 않은 보행자 검출 PoC(TP-0011, Isaac Sim 카메라 대상)에 옮기면, Controller를 손보기 전에 검출기를 로봇 카메라 시점의 영상으로 미세 조정하는 일이 먼저다.
다른 하나는 두 정책 사이 전환에 히스테리시스(1.0 rad에서 넘기고 0.5 rad에서 되돌림)를 둔 것이다. TP-0078 폴백이 치명 비율 조건의 연속(3번)과 유지(20번)를 둔 것과 같은 목적이다.

![DribbleBot Fig. 2](https://arxiv.org/html/2304.01159v1/sim2real_measuresB.png)
*그림 — DribbleBot (Fig. 2): sim-to-real 장치 셋. (1) 표준 보정 영상 대신 넓은 어안 영상에서 공을 직접 찾는다. (2) 공 항력 F_d를 무작위화해 시뮬레이션에서 배우고 타일·잔디·모래·눈에 배포한다. (3) 분포 밖에서 넘어지면 회복 정책이 일으키고 드리블로 돌아간다. 출처: [arXiv:2304.01159](https://arxiv.org/abs/2304.01159)*

같은 연구실의 ASMP(Active Sensing Motor Policies, [arXiv:2311.01405](https://arxiv.org/abs/2311.01405), Margolis·Fu·Ji·Agrawal, CoRL 2023)는 자기지도 노면 물성 추정이다.
시뮬레이션에서 배운 고유감각 마찰 추정기로 실물 주행 영상의 밟은 칸에 라벨을 붙이고, 그 추정이 정확해지도록 발로 땅을 쓸어 보는 걸음을 RL로 배운다. Go1의 15분 주행으로 배운 시각 모듈이 드론 영상에서도 마찰 지도를 냈다.
TravNet 자기지도 라벨(TP-0010)과 같은 발상이고, 라벨을 모으는 행동까지 학습한다는 점이 다르다.

**KAIST RaiLab(Jemin Hwangbo).** 자체 로봇(Raibo, 라이보2)과 자체 시뮬레이터 RaiSim을 함께 만들어, 시뮬레이션에서 배운 정책이 실물에서 버티는 데 필요한 것을 하나씩 채웠다. 상태 추정, 무른 지면의 접촉, 에너지 손실이다.
정책·상태 추정기 동시 학습([arXiv:2202.05481](https://arxiv.org/abs/2202.05481), Ji·Mun·Kim·Hwangbo, RA-L 7(2)·ICRA 2022)은 몸통 선속도·발 높이·접촉 확률을 내는 추정망을 정책과 함께 RaiSim에서 학습했다.
그 정책으로 Mini Cheetah가 평지에서 3.75 m/s, 마찰 계수 0.22 판 위에서 3.54 m/s로 달렸다. 이 추정기 방식이 Walk These Ways·DribbleBot·ASMP의 추정기가 됐고, DreamWaQ는 이것을 기준선 EstimatorNet으로 삼았다(Controller 문서 F.6.1).
학습 FDM과 정보 샘플러([arXiv:2204.08647](https://arxiv.org/abs/2204.08647), Kim·Kim·Hwangbo, RSS 2022)는 명령열의 미래 위치와 충돌 확률을 예측해 샘플링 MPC에 넣는다.
방법은 MPC 문서 M.1.3에 있고, ETH의 FDM(RSS 2025, B.14.3)이 이것을 앞선 FDM 기준선으로 비교했다.
같은 연구실의 Crop-LSTM([arXiv:2309.02745](https://arxiv.org/abs/2309.02745), Lee·Choi·Ryu·Oh·Choi·Hwangbo, [RA-L 9(5) 2024](https://doi.org/10.1109/LRA.2024.3371910))은 1/5 크기 오프로드 RC 차체로 만든 바퀴 로봇 Raicart에서 나왔다.
로봇 둘레에서 잘라 낸 RGBD 영상 조각을 예측 궤적을 따라 차례로 읽어 3초 앞까지의 위치·방향·흔들림(bumpiness)을 내고, 비포장 실외의 point-goal 내비에 썼다. 학습 FDM 계획(TP-0126)과 같은 모양을 바퀴 로봇에서 보인 예다.
Raibo의 고속 내비([arXiv:2506.02835](https://arxiv.org/abs/2506.02835), Kim 외, Science Robotics 10(102) 2025)는 발 디딤 Planner와, 지도 생성기와 경쟁하며 학습한 추종기로 벽·계단·징검돌을 최고 4 m/s로 지났다.
방법은 인식 문서 A.7.1에, 물리 rollout으로 후보를 고르는 구조는 MPC 문서 M.1.3에 있다.

**변형 지형 보행(Choi 2023) — 모래의 접촉을 RL 시뮬레이터에 넣을 만큼 가볍게 모델링해, Raibo가 발이 묻히는 해변 모래를 3.03 m/s로 달렸다**([DOI 10.1126/scirobotics.ade2256](https://doi.org/10.1126/scirobotics.ade2256), Choi·Ji·Park·Kim·Mun·Lee·Hwangbo, Science Robotics 8(74) 2023, KAIST RaiLab, [KAIST 보도자료](https://news.kaist.ac.kr/newsen/html/news/?mode=V&mng_no=26590)).
시뮬레이션 RL 정책은 겪어 보지 않은 환경에서 잘하지 못한다. 강체 접촉만 아는 시뮬레이터에서 배운 정책에게 발이 묻히는 모래는 분포 밖이다(초록).
저자들은 선행 연구가 정의한, 입자 매체의 부가 질량(added mass) 효과를 고려한 지면 반력 모델을 바탕으로 발의 운동에서 접촉력을 예측하는 접촉 모델을 세웠다.
수직력은 부가 질량 효과를, 수평력은 쿨롱 마찰을 따른다. 접촉은 한 점에서 일어난다고 근사하고, 발 옆면이 받는 지면 저항을 따로 넣었다.
시간 단계마다 접촉 하나 또는 여러 개의 힘만 풀어서 RL 학습에 쓸 만큼 가볍다. 파라미터를 바꾸면 아주 무른 해변 모래부터 단단한 아스팔트까지 나타낸다(초록).
정책은 센서 시계열을 읽는 순환 신경망으로 지면 성질을 암묵적으로 추정하고, 그 추정으로 걸음을 바꾼다.

Raibo는 연구실이 직접 만든 사족 로봇이다. 학습한 제어기 하나로 해변 모래를 최고 3.03 m/s로 달렸고, 이때 발은 접지 동안 모래에 완전히 묻혔다.
같은 정책이 비닐 타일·육상 트랙·풀밭을 달렸고, 에어 매트리스 위에서 1.54 rad/s(초당 약 90°)로 돌았다.
저자들은 지면을 강체로 가정한 제어기와 비교해, 학습 때 알맞은 접촉 경험을 주는 것이 중요하다는 것을 보였다(보도자료).
본문은 유료이고 arXiv 판과 공개 코드는 없다(2026-10-07 확인). 그래서 이 카드는 초록, 보도자료, 연구실 그림, 같은 제목의 1저자 석사 논문 초록(KAIST, 2022년 8월 학위)에서 확인한 것만 적는다.

**travplan에 주는 의미.** 결론은 배포할 지면의 접촉 경험이 학습 분포에 있어야 한다는 것이다.
travplan L0 미끄럼(TP-0033)은 경사와 거칠기에서 미끄럼비를 뽑아 실제 이동을 줄이는 가장 값싼 단계다. 그 위의 단계(준경험 토양 모델, 연속체 입자, 이산 요소법)는 시뮬레이션 문서 S.5.4가 비용 순으로 정리했다.
이 접촉 모델은 그 사이의 실용적인 중간 단계다. 다만 발을 한 점으로 보는 모델이라 구르며 미끄러지는 바퀴에는 그대로 맞지 않는다.
바퀴 로봇이 가져올 것은 구조다. 센서 이력에서 노면 성질을 잠재로 추정해 Controller에 넣는 것이고, RMA 카드의 교훈과 같다.
travplan의 운행 영역은 대부분 포장 보도라, 이 계열이 직접 닿는 곳은 잔디 가장자리, 공원 흙길, 눈 덮인 보도다.

![변형 지형 보행 그림 1](https://railab.kaist.ac.kr/_images/VariousTerrains.png)
*그림 — 변형 지형 보행 (KAIST 보도자료 그림 1): 무작위화한 입자 지면 시뮬레이션에서 배운 제어기 하나로 Raibo가 여러 지면을 달린다. 위 두 장은 해변 모래에서 모래를 튀기며 달리고 선 모습이다. 나머지는 실내 매트와 바닥, 모래 섞인 풀밭, 마른 잔디와 푸른 잔디, 자전거 보관소 앞 포장면, 보도, 육상 트랙, 실내 모래판이다. 출처: [RaiLab 연구 페이지](https://railab.kaist.ac.kr/sections/research.html), [KAIST 보도자료](https://news.kaist.ac.kr/newsen/html/news/?mode=V&mng_no=26590)*

![변형 지형 보행 그림 2](https://railab.kaist.ac.kr/_images/DeformableContactModel.png)
*그림 — 변형 지형 보행 (KAIST 보도자료 그림 2): 입자 지면 접촉 모델. (A) 발(intruder)이 박히면 발 밑에 자라는 입자 원뿔이 생기고, 원뿔 바닥에 반력 F_GM이 걸린다. (B) 접촉점의 마찰 원뿔(μF_GM)과 충돌 속도, 접촉 충격량 성분(λ_t, λ_z), 접촉 야코비안과 질량 행렬의 역(J_c, M⁻¹). (C) 발이 박히며 생긴 충돌 구덩이(왼쪽)와, 발이 옆으로 움직여 가장자리를 파고들 때 받는 측면 힘 F_HSR(오른쪽). 출처: [RaiLab 연구 페이지](https://railab.kaist.ac.kr/sections/research.html), [KAIST 보도자료](https://news.kaist.ac.kr/newsen/html/news/?mode=V&mng_no=26590)*

<details markdown="1">
<summary>자세히: 변형 지형 보행의 접촉 모델과 결과, 공개 자료로 확인한 범위</summary>

**자료의 범위.** 본문과 보충 자료는 유료다. 이 토글은 공개된 초록(Science Robotics), KAIST 보도자료(국문·영문, 2023-01-26), RaiLab 연구 페이지의 그림, 같은 제목의 1저자 석사 논문 초록에서 확인한 것만 적는다.
석사 논문은 KAIST 학위 기록으로 2022년 8월이지만, 저장소 기록은 2023-06-22에 공개됐고 원문 파일은 없다. 식과 표, 시도 횟수는 확인하지 못했다.

**풀려는 문제.** 시뮬레이션 RL은 다리 로봇 제어를 크게 바꿨지만, 무르고 변형되는 지면에서 빠르게 걷는 정책은 없었다.
저자들은 원인을 자료 분포로 본다. 정책은 겪어 보지 않은 환경에서 잘하지 못하는데, 강체 접촉 시뮬레이터는 모래의 접촉을 주지 못한다.

**접촉 모델(위 그림 2).** 보도자료가 적은 구성은 넷이다.
- 수직력은 선행 연구가 정의한, 입자 매체의 부가 질량 효과를 고려한 지면 반력 모델을 따른다. 그림 A의 '자라는 입자 원뿔'은 빠르게 박히는 발 밑에 눌려 쌓이는 알갱이이고, 원뿔 바닥(A_flat)에 반력 F_GM이 걸린다.
- 수평력은 쿨롱 마찰이다. 그림 B는 접촉점의 마찰 원뿔, 충돌 속도, 접촉 충격량 성분, 접촉 야코비안과 질량 행렬의 역을 표시한다.
- 접촉은 한 점에서 일어난다고 근사하고, 시간 단계마다 접촉 하나 또는 여러 개의 힘을 푼다. 저자들은 이것을 계산 효율의 근거로 든다.
- 발 옆면의 지면 저항을 따로 둔다. 그림 C는 구덩이의 기하(r_c, γ_c, z_max)와 측면 힘 F_HSR, 그 작용 거리 d_HSR를 표시한다. 기호의 정의는 본문에 있다.

부가 질량 효과의 뜻은 후속 연구가 풀어 적었다. MILD([arXiv:2608.19955](https://arxiv.org/abs/2608.19955), RA-L 11(2) 2026, 이족 보행)는 빠르게 박히는 물체 밑에 알갱이가 눌려 쌓이고, 그 알갱이가 함께 움직이는 질량처럼 반력을 더한다고 설명한다.
같은 논문은 이런 원뿔 모델의 수직 반력을, 깊이에 따른 준정적 관입 저항과 부가 질량의 운동량 변화 항의 합으로 정리한다. 그리고 이 논문의 모델을 발 중심 한 점의 원뿔 모델('Con-Cone')로 부르며 기준선으로 비교했다.
부가 질량 효과의 출처로는 Aguilar·Goldman(Nature Physics 2016)을 든다. 이 논문의 정확한 식과 파라미터는 본문이 유료라 확인하지 못했다.

**적응 구조.** 순환 신경망이 로봇 센서의 시계열을 읽어 지면 특성을 암묵적으로 예측하고, 그 예측이 정책의 걸음을 바꾼다(보도자료).
초록은 이를 로봇이 지면을 느끼면서 지형 성질을 암묵적으로 식별하는 적응 제어 구조라고 부른다. 저자들은 제안한 순환망이 지반 성질에 따라 보행 방식을 바꾼다는 것을 보였다고 적는다.

**결과(공개 자료의 수치).**
- 해변 모래에서 3.03 m/s. 접지 동안 발이 모래에 완전히 묻혔다(초록).
- 에어 매트리스 위에서 1.54 rad/s(초당 약 90°) 회전. 지면이 갑자기 물러지는 상황에도 빠르게 적응했다(보도자료).
- 같은 정책이 비닐 타일 바닥, 육상 트랙, 풀밭, 무른 에어 매트리스에서 달렸다(초록). 석사 논문 초록은 젖은 모래, 흙, 단단한 아스팔트를 든다.
- 지면을 강체로 가정한 제어기와 비교해, 학습 때 알맞은 접촉 경험을 주는 것이 중요함을 보였다(보도자료). 그 비교의 수치는 확인하지 못했다.

**이어진 연구.** 같은 연구실은 라이보2로 마라톤을 완주했다(이 소절의 라이보2 카드).
Georgia Tech의 Kamohara 외([arXiv:2609.10286](https://arxiv.org/abs/2609.10286), 2026-09, 휴머노이드)는 이 계열이 수직력만 입자 물리로 두고 접선력은 쿨롱 마찰 같은 휴리스틱으로 채운다고 지적했다.
그 대안으로 3D RFT(resistive force theory)에서 접선력까지 유도한 모델을 Isaac Lab에 넣고, Newton의 MPM(material point method) 시뮬레이션으로 평가했다(시뮬레이션 문서 S.1.2). 방법과 결과는 B.16.6의 GM-Loco 카드에 있다.

**한계.** 저자가 밝힌 한계는 본문이 유료라 확인하지 못했다.

우리가 보기에:
- 공개 자료의 수치는 대표 시연(최고 속도, 회전 속도)이고, 시도 횟수와 성공률은 확인하지 못했다.
- 모델은 발 하나를 한 점으로 본다. 바퀴처럼 접지가 선이나 면이고 구르며 미끄러지는 접촉에는 그대로 맞지 않는다. 바퀴에는 S.5.4의 Bekker–Wong·Janosi 식이 출발점이다.

**travplan에 주는 것.**
- 미끄럼은 학습 쪽에서 먼저 넣는다. TP-0149의 하락은 rollout이 plant 지연을 모른 탓이었다.
  TP-0150에서 미끄럼까지 rollout에 넣은 `mppi_plant`는 치명을 줄였지만, 도달이 지연만 넣었을 때의 239/360에서 189/360으로 줄어 선택 항목이 됐다(MPC 문서 M.3.22). 그래서 미끄럼은 rollout보다 학습 환경 쪽(L0 미끄럼을 켠 후학습)에서 먼저 시험한다.
- 노면 종류는 아직 지도에 없다. TravMap에는 노면(재질) 채널이 없고, L0와 plant의 미끄럼은 경사·거칠기 채널로 정한다(`robot/plant.py`).
  노면 종류에 따라 미끄럼을 바꾸려면 의미 채널(인식 문서 A.11의 시각 기반 모델 경로)이 먼저 있어야 한다.
- 침하는 요구 사항이 된 뒤에 본다. TP-0059가 계획한 Isaac 마찰 패치도 기하로는 평평한 미끄럼만 다룬다. 바퀴가 빠지는 잔디·모래가 요구 사항이 되면 S.5.4의 토양 모델과 함께 본다.
- 노면 잠재. 순환망이 지면 성질을 추정해 정책에 넣는 구조는 RMA와 같다. 바퀴 로봇에서는 바퀴 속도와 몸통 속도의 차이(미끄럼비)가 그 신호다.
  실물 주행 기록이 생기면(TP-0043) GP 잔차(TP-0068)의 입력에 노면 잠재를 더하는 것부터 시험한다.

</details>

**라이보2(Lee 2026) — 기구·전장·보행 정책을 한 에너지 손실 모델로 설계해, 한 번 충전으로 마라톤 풀코스를 완주했다**([DOI 10.1038/s41586-026-11102-5](https://doi.org/10.1038/s41586-026-11102-5), Lee·Youm·Park(공동 1저자) 등 18명, Nature 2026-09-23, 프리프린트 [Research Square 2025-03-26](https://doi.org/10.21203/rs.3.rs-6040970/v1), KAIST RaiLab, [KAIST 보도자료](https://news.kaist.ac.kr/news/html/news/?mode=V&mng_no=67550)).
사족 로봇은 몸무게를 받치느라 관절에서 계속 에너지를 쓰고, 발이 땅에 닿을 때마다 운동 에너지를 잃는다(초록).
저자들은 로봇 전체의 에너지 손실 모델을 세우고, 힘이 잘 전달되는(force-transparent) 가벼운 기구, 저항이 낮은 모터 구동 회로, 에너지를 덜 흩뜨리는 보행 정책을 함께 설계했다.
보행 정책은 RaiSim에 경사·계단·빙판길을 만들어 RL로 학습했다(KAIST 보도자료 2024-11-17).
라이보2는 2024-11-17 상주 곶감 마라톤에서 배터리를 바꾸지 않고 42.195 km를 4시간 19분 52초에 완주했다.
전체 수송 비용(TCOT, total cost of transport)은 0.25로 사람 기준 0.37보다 낮고, 충전당 주행 거리는 기존 사족 로봇의 세 배가 넘는다.
2024-09의 첫 도전에서는 다른 주자들에 맞춰 속도를 자주 바꾸느라 배터리가 예상보다 10 km 일찍, 37 km 지점에서 바닥났다(KAIST 보도자료 2024-11-15).
보행 정책의 학습 코드와 보상 항 제거 시험 코드는 [raisimGym_nature](https://github.com/railabatkaist/raisimGym_nature)(MIT, RaiSim 필요)로 공개됐다(논문의 코드 공개 절). 시험 스크립트는 구동기 줄열 손실, 발 충돌 손실, 지면 반력 평활 항을 하나씩 뺀 정책을 함께 싣는다.
제품화는 연구실에서 출발한 교원창업기업 라이온로보틱스가 맡는다.

**travplan에 주는 의미.** 배달로봇의 운용도 충전당 거리로 정해진다. travplan MPPI 비용(`control/mppi/costs.py`)에는 부드러움(명령 변화율)·옆 이동·후진 벌점은 있지만 에너지 항은 없다.
KAIST는 첫 도전에서 배터리가 예상보다 10 km 일찍 바닥난 원인으로 잦은 속도 변화를 들었다.
그래서 아직 열려 있는 실물 주행 프로토콜(TP-0043)의 첫 주행 기록 항목에, 마라톤 때처럼 전압·전류·온도·배터리 상태를 GPS의 위치·속도·고도와 동기화해 남기는 일을 넣는다.
그 기록으로 부드러움 항이 에너지를 얼마나 대신하는지부터 잰다. 공개 코드의 보상 항 제거 시험(구동기 줄열 손실, 지면 반력 평활)은 에너지 항 후보를 고를 때 참고가 된다.

![라이보2 Fig. 1](https://media.springernature.com/lw1200/springer-static/image/art%3A10.1038%2Fs41586-026-11102-5/MediaObjects/41586_2026_11102_Fig1_HTML.png)
*그림 — 라이보2 (Fig. 1): (a) 마라톤 참가자들 사이를 달리는 라이보2. (b) 전체 손실 분석에서 기구·전기 회로·보행 정책의 손실 감축으로 이어지는 설계 흐름과 트랙 실측(TCOT 0.25, 주행 거리 65 km). (c) 상주 코스(42.195 km, 그림 표기 'Total elevation' 286 m, 최대 경사 18.4°, 기록 4시간 19분 52초). (d) 질량 대 수송 비용으로, 연료차·전기차·동물·보행 로봇 사이에 라이보2가 있다. (e) 배터리 용량 대 주행 거리로, 라이보2(1,447 Wh와 1,930 Wh)가 Spot·ANYmal·B2 같은 다른 사족 로봇의 추세에서 크게 벗어나 있다. 출처: [Nature](https://doi.org/10.1038/s41586-026-11102-5)*

**ABS(Agile But Safe) — 학습한 도달-회피 가치가 빠른 정책을 감시하고, 그 가치를 제약으로 둔 작은 최적화로 회복 명령을 고른다**([arXiv:2401.17583](https://arxiv.org/abs/2401.17583), He·Zhang(공동 1저자)·Xiao·He·Liu·Shi, RSS 2024 Outstanding Student Paper Award 최종 후보, CMU LeCAR Lab·ETH Zürich, [프로젝트](https://agile-but-safe.github.io/), [코드](https://github.com/LeCAR-Lab/ABS) CC BY-NC 4.0).
B.9가 이 연구를 위험 인지 로컬 내비의 한 구조로 소개했다(시뮬레이션 성공 79.1%, 충돌 5.7%). 이 카드는 감시와 회복이 어떻게 학습되는지와 그 대가를 본다.
네 모듈을 모두 시뮬레이션에서 학습한다. 빠른 정책은 목표 위치와 방향을 받아 장애물을 피하며 관절 목표를 낸다. 속도 명령을 따르는 대신, 에피소드 마지막 몇 초 동안 목표에 가까이 있으면 보상을 받는다.
도달-회피(RA, reach-avoid) 가치망은 빠른 정책을 굴린 20만 에피소드에서, 지금 상태에서 이 정책으로 가면 부딪히지 않고 목표에 닿는지를 배운다.
가치가 문턱(−0.05) 이상이면 회복 정책이 넘겨받고, 가치를 문턱 아래로 두면서 목표에 가장 다가가는 twist를 따라간다. 외부 인식은 깊이 영상에서 예측한 광선 거리 11개뿐이다.
Unitree Go1이 실물에서 최고 3.1 m/s로 달렸다. 세 시험장(어두운 좁은 복도, 가구가 있는 홀, 야외)에서 각 10회씩 돌린 비교에서 충돌 합은 ABS 1회, 빠른 정책만 7회, 제약 RL(PPO-Lagrangian) 4회였다.

**travplan에 주는 의미.** 폴백 규칙을 학습된 기준으로 세운다는 제안은 B.9의 ABS 소개에 있다.
지금의 손으로 짠 규칙(TP-0078)은 새 표본 16개 가운데 치명 비율 0.9 이상인 계획이 3번 이어지면 Guidance 경로를 후보로 넣고(20번 유지), 같은 선택기 점수에서 이기면 그 경로를 넘긴다(B.15.2).
이 카드가 더하는 것은 셋이다. 첫째, 라벨 정의는 벤치마크 판정(치명 셀 진입, 보행자 충돌, 목표 거리)을 그대로 쓰되 충돌 직전 몇 스텝을 부드럽게 다시 매긴다. ABS에서 이것을 빼면 시뮬레이션 충돌이 5.7%에서 14.7%로 늘었다.
둘째, 학습 자료는 새로 모아야 한다. 벤치마크는 에피소드마다 지표 한 줄과 xy 궤적만 남기는데(`run_benchmark.py`), 가치망은 스텝마다 몸통 twist·목표 상대 위치·외부 인식을 본다.
셋째, 가치는 정책에 조건이 걸려 있어서 Planner D를 다시 후학습할 때마다(TP-0066, TP-0138) 새로 배워야 한다.

![ABS Fig. 1](https://arxiv.org/html/2401.17583v3/firstpage-showoff.png)
*그림 — ABS (Fig. 1): Go1이 휘두르는 다리(a), 움직이는 유모차(c), 눈밭의 사람(d)을 피한다. 가구가 있는 홀(e, 평균 2.1 m/s, 최고 2.9 m/s), 어두운 복도(f, 1.5 m/s, 2.5 m/s), 야외(g, 2.3 m/s, 3.0 m/s)를 지나고, (b)는 최고 3.1 m/s 질주다. 아래 띠의 초록은 빠른 정책이, 빨강은 회복 정책이 몬 구간이다. 출처: [arXiv:2401.17583](https://arxiv.org/abs/2401.17583)*

![ABS Fig. 2](https://arxiv.org/html/2401.17583v3/ABS-crop.png)
*그림 — ABS (Fig. 2): (a) 학습. 1단계에서 빠른 정책과 회복 정책을 RL로 배우고, 2단계에서 빠른 정책의 rollout으로 RA 가치망과 광선 예측망을 지도 학습한다. (b) 배포. 가치가 문턱보다 낮으면 빠른 정책이, 문턱 이상이면 회복 정책이 50 Hz로 관절 목표를 내고, PD 제어기가 200 Hz로 따른다. 광선 예측은 40 Hz다. 출처: [arXiv:2401.17583](https://arxiv.org/abs/2401.17583)*

<details markdown="1">
<summary>자세히: ABS의 도달-회피 가치, 회복 탐색, 학습과 결과</summary>

**풀려는 문제.** 다리 로봇의 충돌 회피는 대부분 1 m/s 아래에서만 보였다. 경로 계획과 보행 제어를 나누면 위 층은 아래 층의 추종 오차를 모르므로 보수적으로 명령해야 한다.
반대로 RL 정책 하나에 회피까지 맡기면 빠르지만 안전을 보장하지 못한다. ABS는 빠른 정책을 그대로 두고, 그 정책이 실패할지 예측하는 감시기와 실패 직전에 넘겨받는 회복 정책을 더한다.
Controller 문서 C.4가 말하는 감시와 개입의 구조를 모두 학습으로 만든 것이다.

**도달-회피 가치.** 실패 집합은 $\zeta(s) > 0$인 상태(원하지 않는 충돌)이고, 목표 집합은 $l(s) \le 0$인 상태다. 정책 $\pi$로 굴려 실패 없이 목표에 닿는 상태의 가치는 0 이하다.
수축이 보장되도록 할인한 RA 벨만 식을 쓴다(Hsu 외, RSS 2021).

$$ V^\pi_{\mathrm{RA}}(s) = \gamma_{\mathrm{RA}} \max\{\zeta(s), \min\{l(s), V^\pi_{\mathrm{RA}}(f(s, \pi(s)))\}\} + (1-\gamma_{\mathrm{RA}}) \max\{l(s), \zeta(s)\} $$

$\gamma_{\mathrm{RA}} < 1$이면 이 값은 참 RA 가치를 아래에서 근사하므로, $V \le 0$인 상태는 실제로 도달-회피 집합 안에 있다. 저자들은 $\gamma_{\mathrm{RA}} = 0.999999$를 썼다.
앞선 연구와 달리 가치를 빠른 정책에 조건으로 걸었다. 그래서 rollout을 먼저 모은 뒤 따로 학습할 수 있다.

**라벨과 입력.** 목표 함수는 $l(s) = \tanh \log(d_{\text{goal}} / \sigma_{\text{tight}})$로 두어 $(-1, 1)$에 묶었다($\sigma_{\text{tight}} = 0.5$ m).
충돌 지시 $\zeta = 2 \cdot \mathbb 1(\text{충돌}) - 1$은 계단 함수라 Lipschitz 연속이 아니다. 그래서 충돌이 나면 직전 10스텝의 값을 −0.8, −0.6, …, 1.0으로 다시 매겼다.
가치망 입력은 몸통 twist, 목표의 상대 xy, 광선 거리 11개다. 관절 상태는 차원이 높고 목표 도달과 관계가 적어 뺐다. 자료는 가장 어려운 장애물 배치에서 빠른 정책을 굴린 20만 에피소드다.

**회복 탐색.** 가치가 문턱 $V_{\text{threshold}} = -0.05$ 이상이면, 0.05 s 뒤의 목표 거리를 가장 줄이면서 가치를 문턱 아래에 두는 twist를 찾는다.

$$ tw^c = \arg\min\, d_{\text{goal}}^{\text{future}} \quad \text{s.t.} \quad \hat V([tw^c; G^c_{x,y}; R]) < V_{\text{threshold}} $$

현재 twist에서 시작해 라그랑주 승수를 둔 경사 하강을 하면 5스텝 안에 풀린다. 회복 정책은 외부 인식 없이 이 twist만 따라가도록 학습했고, 최대 감속을 위해 무릎이 땅에 닿는 것도 허용했다.

**빠른 정책의 보상.** 목표 추종 항은 에피소드 끝 $T_r$초 동안에만 준다.

$$ r_{\text{track}} = \frac{1}{1 + \lVert e / \sigma \rVert^2} \cdot \frac{\mathbb 1(t > T - T_r)}{T_r} $$

그 전에는 어떻게 가든 제약이 없어 최대한 빨리 가는 걸음이 나온다. 여기에 몸통 전진 속도를 4.5 m/s로 나눈 민첩 항, 머뭇거림 벌점, 충돌 벌점(−100)이 더해진다.
표 IV는 이 목표 도달식을 같은 정규화 보상으로 다시 학습한 Rapid Locomotion식 속도 추종 정책과 비교한다. 목표 도달식은 gallop이 나왔고, 실물 최고 속도가 3.1 대 2.5 m/s였다. 시뮬레이션의 최대 관절 토크는 23.5 대 35.5 N·m로 오히려 낮았다.

**학습 환경.** Isaac Gym에서 환경 1280개를 PPO로 학습했다. 공개 코드는 legged_gym·rsl_rl 위에 있다. 지형은 평지, 거친 면, 낮은 걸림돌이고, 레벨 0–9에서 높이 차가 0–7 cm로 커진다.
장애물은 반지름 40 cm 원기둥 0–8개를 11 m × 5 m에 뿌린다. 무작위화에서 둘이 결정적이었다.
목표보다 먼 광선 값을 무작위로 줄이는 'illusion'은 벽 앞의 떨림을 없앴고, 토크 교란 ERFI-50은 고속 주행 중 머리를 땅에 박는 일을 없앴다.

**광선 예측.** 사전학습한 ResNet-18을 미세 조정해, 160 × 90 깊이 영상에서 정면 ±45° 광선 11개의 로그 거리를 회귀한다. Jetson Orin NX에서 9 ms다.
시뮬레이션 자료에는 원기둥 대신 여러 모양의 물체를 놓았고, 좌우 뒤집기·무작위 지우기·가우시안 흐림·잡음으로 실물 깊이 영상의 잡음에 대비했다.

**결과(시뮬레이션, 표 III).** 시험은 학습 범위 안이지만 대부분보다 어렵게, 5.5 m × 4 m에 장애물 8개를 놓았다. 시드 3개 × 1만 에피소드다.

| 설정 | 성공 | 충돌 | 시간 초과 | 성공 때 최고 속도 평균 | 성공 때 평균 속도 |
|---|---|---|---|---|---|
| ABS | 79.1% | 5.7% | 15.2% | 3.48 m/s | 2.08 m/s |
| 빠른 정책만 | 77.3% | 21.7% | 1.0% | 3.55 m/s | 2.39 m/s |
| PPO-Lagrangian(LAG) | 77.4% | 9.1% | 13.5% | 2.45 m/s | 1.41 m/s |

표에는 기본 가중의 세 설정만 옮겼다. 민첩 보상을 두 배나 반으로 바꾼 변형까지 보면, 빠른 정책만으로는 보상 가중을 바꾸든 제약 RL을 쓰든 민첩성과 안전이 한 경계 위에서 맞바뀌었다.
ABS는 성공 때 평균 속도를 0.31 m/s 잃고 충돌을 약 4분의 1로 줄였다.
문턱을 −0.001에서 −0.1까지 바꿔도 큰 차이가 없었다(표 V). 충돌 라벨을 부드럽게 하지 않으면 성공은 81.7%로 조금 높았지만 충돌이 14.7%로 올랐다(표 VI).
같은 감시를 LAG 정책에 씌우면 충돌이 9.1%에서 2.8%로 줄었고, 성공률은 77.4%에서 70.5%로, 성공 때 평균 속도는 1.41에서 1.22 m/s로 떨어졌다(표 VII).

![ABS Fig. 4](https://arxiv.org/html/2401.17583v3/ABS-ra_pos_rebuttal-crop.png)
*그림 — ABS (Fig. 4): 고정 장애물 셋(회색 원) 둘레의 RA 가치 지도다. 회전 속도는 0이고 목표는 5 m 앞이다. 왼쪽부터 몸통 속도가 아래쪽 1 m/s, 앞쪽 1·2.5·4 m/s이고, 빠를수록 위험한 띠(빨강)가 장애물 앞쪽으로 길어진다. 위 줄은 충돌 라벨을 부드럽게 한 가치, 아래 줄은 원래 라벨의 가치다. 아래 줄은 장애물 옆의 충돌을 놓치고 장애물 앞에 국소 최솟값이 생긴다. 출처: [arXiv:2401.17583](https://arxiv.org/abs/2401.17583)*

**결과(실물, 그림 9, 설정마다 10회).** 어두운 좁은 복도에서 ABS 9/10(충돌 1), 빠른 정책만 7/10(충돌 3), LAG 8/10(충돌 2)이다.
가구가 있는 홀에서는 10/10, 7/10, 9/10이고, 야외에서는 10/10, 9/10, 9/10이다. 소요 시간은 LAG보다 ABS가 짧았다(복도 5.91 s 대 6.80 s). 12 kg 짐(자기 무게), 눈 덮인 미끄러운 바닥, 공 맞기, 발차기에도 버텼다.

![ABS Fig. 9](https://arxiv.org/html/2401.17583v3/RealExperiment.png)
*그림 — ABS (Fig. 9): 실물 비교(설정마다 10회). 어두운 좁은 복도(a)에서 ABS 9/10(충돌 1), 빠른 정책만 7/10(충돌 3), LAG 8/10(충돌 2)이다. 가구가 있는 홀(b)은 10/10, 7/10, 9/10, 야외는 10/10, 9/10, 9/10이다. 최고 속도는 ABS 3.1 m/s, LAG 2.1 m/s다. 출처: [arXiv:2401.17583](https://arxiv.org/abs/2401.17583)*

**한계.** 저자가 밝힌 것:
- 장애물이 빽빽해 국소 최솟값이 생기면 실패한다. 시간 초과가 많은 이유다. 기억이나 전역 힌트를 더하는 것을 해법으로 든다.
- RA 가치는 정적 장애물로만 배웠다. 움직이는 물체에는 준정적인 경우까지만 일반화하고, 회복 정책보다 빠른 물체와는 부딪힐 수 있다.
- 평면 이동만 다루고 공중 단계를 막았다. 계단이나 틈처럼 보행과 회피가 얽힌 3D 지형은 남은 과제다.
- 이력으로 동역학을 추정하는 기법(RMA 계열)은 RA 모듈과 함께 쓰기 어렵다. 시간 정보를 담은 잠재를 RA 모듈이 다루기 어렵고, 정책 전환이 그 잠재를 분포 밖으로 밀 수 있다.
- 실물 복도의 유일한 충돌은 어두워서 광선 예측망이 물체를 놓친 경우다. 카메라는 앞쪽뿐이다.

우리가 보기에:
- 실물 시험은 설정마다 10회라 9/10과 10/10의 차이는 잡음 안이다. 실물의 우위는 충돌 수의 합(30회씩, ABS 1, 빠른 정책만 7, LAG 4)으로 읽는다.
- 문턱이 강건하다는 표 V는 시뮬레이션 결과다. 본문은 표 V와 표 VI의 번호를 서로 바꿔 가리킨다. 이 토글은 표 제목을 따랐다.
- 코드는 비상업(CC BY-NC 4.0, README 표기)이라 제품 코드에 넣을 수 없다. 저장소는 legged_gym·rsl_rl의 원 라이선스도 함께 따른다고 적는다.

**travplan에 주는 것.**
- 감시기의 입력. 광선 11개 대신 TravMap에서 같은 방향으로 치명 셀까지의 거리를 재면 같은 저차원 입력이 된다. 인식 오차의 영향은 L1 belief 지도에서 잰다.
- 개입. ABS의 회복은 twist 하나를 찾는 작은 최적화다. travplan에는 이미 회복 쪽이 있다. Guidance 경로와 MPPI다.
  그래서 감시기의 쓰임은 둘이다. Planner D 계획을 버리고 폴백할 시점(TP-0078의 학습판)과, 가치를 MPPI rollout 비용에 더하는 `CostTerm`이다. 뒤쪽은 ABS의 회복 탐색과 같은 모양이다.
- 움직이는 장애물. ABS의 가치는 정적 장애물로 배워 준정적까지만 일반화했다. travplan 기본 스택은 RiskCost의 시간 가변 층(예측한 보행자 원과 겹치면 큰 벌점)으로 보행자를 피한다.
  여유를 조일 때는 확률 제약 스택(TP-0076)을 쓴다. 보행자 5명 조건의 충돌은 720 에피소드 중 8건이다(TP-0154). 학습 가치는 정적인 치명 셀 쪽에 둔다.
- 강화학습 문서 R.16의 다음 후보 3(비대칭·안전 critic)과 가까운 것이다. 그 후보는 학습 중 critic이 치명 셀까지의 최악 여유를 배우는 것이고, ABS는 실행 때 정책을 바꾸는 데 가치를 쓴다.

</details>

**Unitree Go2·Go2-W와 공식 학습 코드 — 값싼 사족과 legged_gym·Isaac Lab 위의 공개 학습·배포 코드**([Go2](https://www.unitree.com/go2), 2023-07-12 출시; [Go2-W](https://www.unitree.com/go2-w); [unitree_rl_gym](https://github.com/unitreerobotics/unitree_rl_gym) BSD-3-Clause; [unitree_rl_lab](https://github.com/unitreerobotics/unitree_rl_lab) Apache-2.0).
Go2는 무게 약 15 kg, 서 있을 때 70 × 31 × 40 cm이고, 가격은 AIR 판 1,600달러부터다. 공식 페이지는 Unitree의 4D LiDAR L2(360° × 96°)를 표준 장비로 적는다(2026-10-07).
속도는 AIR 0–2.5, PRO 0–3.5, X·EDU 0–3.7 m/s이고, X·EDU의 최대는 약 5 m/s다. 페이지 머리말은 이 5 m/s를 실험실에서 쟀다고 적는다.
오를 수 있는 턱은 약 15–16 cm, 경사는 30–40°이고, 발 끝 힘 센서는 EDU 판에만 있다.
바퀴 달린 Go2-W는 다리 끝에 인휠 모터와 7인치 공기압 타이어를 달았다. 제원표는 약 18 kg, 0–2.5 m/s, 최대 등판각 35°를 적는다.
공식 학습 코드는 둘이다. unitree_rl_gym(★3.6k)은 legged_gym·rsl_rl 위에 Go2·G1·H1·H1_2 학습 환경을 두지만, MuJoCo sim2sim과 실물 배포 설정은 휴머노이드 셋(G1·H1·H1_2)뿐이다.
Isaac Lab 판 unitree_rl_lab(★1.4k)은 Go2·H1·G1-29dof 학습 과제를 둔다. 배포 쪽에는 Go2와 Go2-W를 포함한 로봇별 C++ 제어기, 그리고 unitree_mujoco sim2sim과 unitree_sdk2 실물 배포 순서가 있다.
Go2-W는 로봇 설정과 배포 코드만 있고 학습 과제 목록에는 없다(2026-10-07).
이 문서들에서 Go2는 Walk These Ways Go2 이식(Controller 문서 F.6.1), Poisson 안전 함수(C.4), CMU 자율 스택(B.12.2)의 실험 플랫폼으로 나온다.

**travplan에 주는 의미.** Playground의 사족 프로필은 'Go2·ANYmal급'을 본뜬 값이고, 턱 한계가 0.20 m다(`robots.js`, TP-0102). Go2 공식 제원(약 15–16 cm)보다 높으므로, Go2와 맞대려면 프로필을 Go2와 ANYmal 둘로 나눈다.
바퀴 사족 프로필(`wheelLeg`)은 'Go2-W·ANYmal on wheels급'이고 최고 속도가 1.5 m/s로, Go2-W 제원의 2.5 m/s보다 낮다.
실물 대조군이 필요해지면 Go2는 1,600달러부터라 값이 낮고, 배포 코드가 공식 unitree_rl_lab에 있다. Walk These Ways Go2 이식본(MIT, F.6.1)은 대안이다.

![Unitree Go2 구성](https://www.unitree.com/images/e41651fe455e463bb25f1ef33ece3809_1920x1370.jpg)
*그림 — Unitree Go2 (공식 제품 페이지 그림): 4D LiDAR L2(360° × 96°), 전면 광각 카메라(1280 × 720, 시야 120°), 앞 조명, 알루미늄 관절 모터 12개, 발 힘 센서, 외부 AI 연산 모듈(Orin NX·Orin Nano 등) 자리, 배터리(표준 8000 mAh, 장시간 15000 mAh), 4G·Wi-Fi 6·Bluetooth 5.2 통신을 표시한다. 발 힘 센서는 제원표상 EDU 판에만 있다. 출처: [Unitree Go2](https://www.unitree.com/go2)*

**사람.** 이 소절의 결과물을 낸 사람들의 지금 자리는 공식·개인 페이지 기준이다(2026-10-07 확인).

| 사람 | 이 소절에서 남긴 것 | 지금 소속 |
|---|---|---|
| Jitendra Malik | RMA·VP-Nav·자기 중심 깊이 보행의 지도 저자 | UC Berkeley EECS 교수(Arthur J. Chick Professor). 현재 박사후연구원 명단에 WVN 1저자 Jonas Frey(B.14.3)가 있다 |
| Deepak Pathak | RMA·VP-Nav·자기 중심 깊이 보행·Extreme Parkour의 지도 저자, LocoFormer 2저자 | CMU Raj Reddy 부교수, Skild AI 공동 창업자·CEO |
| Ananye Agarwal | 자기 중심 깊이 보행 1저자, Extreme Parkour 3저자, LocoFormer 교신 저자 | Skild AI(LocoFormer 소속 표기) |
| Min Liu | LocoFormer 1저자 | Skild AI(LocoFormer 소속 표기) |
| Abhinav Gupta | Skild AI 공동 창업자 | Skild AI President(2026-09 블로그 서명), CMU 교수, 전 Meta 피츠버그 로봇 연구실 |
| Zipeng Fu | RMA 2저자, VP-Nav·에너지 걸음새 1저자, Robot Parkour Learning 공동 1저자 | Reward AI 공동 창업자·CEO(개인 페이지) |
| Pulkit Agrawal | Rapid Locomotion·Walk These Ways·DribbleBot·ASMP의 지도 저자 | MIT EECS 부교수(CSAIL), Eka Robotics 공동 창업자 |
| Gabriel Margolis | Rapid Locomotion·Walk These Ways·ASMP 1저자, DribbleBot 공동 1저자 | Google DeepMind Robotics 연구원 |
| Jemin Hwangbo | 이 소절 KAIST 연구의 교신 저자, actuator net 1저자(B.14.1) | KAIST 기계공학과 교수, RaiLab(직급은 확인하지 못했다) |
| Guanya Shi | ABS 지도 저자 | CMU Robotics Institute 조교수, LeCAR Lab. Amazon FAR 팀 Amazon Scholar |
| Tairan He | ABS 공동 1저자, 뒤에 HOVER(B.16.1)·ASAP(B.16.6) 1저자 | OpenAI Member of Technical Staff(개인 페이지) |

#### B.16.6 다른 연구실의 휴머노이드: transformer 정책, 동작 추종, 행동 잔차

**B.14와 B.16.1–B.16.4에서 다룬 연구실 밖의 휴머노이드 연구에서 travplan이 옮길 것은 정책 자체가 아니라 학습 절차, sim-to-real 보정, 층 사이의 인터페이스다.**
이 연구들은 세 갈래로 자랐다. 첫째는 고유감각만 보는 이족 보행 RL이다.
UC Berkeley의 Malik·Darrell·Sreenath는 Digit에서 이력을 보는 transformer로 실외 보행을 보였다. Sreenath 연구실은 Cassie에서 입출력 이력을 보는 정책으로 달리기와 뛰기를 보였다. Georgia Tech의 GM-Loco는 알갱이 접촉 모델로 학습한 G1을 실제 모래 위에서 걷게 했다.
둘째는 사람 동작 추종이다. CMU LeCAR Lab(Guanya Shi)은 원격조종(H2O·OmniH2O)에서 시작해, 실물 기록으로 시뮬레이터를 고치는 ASAP으로 갔다.
Stanford(HumanPlus)와 UC San Diego(ExBody)는 사람 동작 데이터로 Unitree H1을 움직였다. HKUST의 HumanX는 영상 한 편에서 물체 상호작용까지 합성해 G1이 공을 다루게 했다.
셋째는 지형이나 과제 비용을 보는 정책이다. Humanoid Parkour와 Amazon FAR의 PHP는 깊이 영상을, VideoMimic은 몸통 둘레의 높이 지도를 본다.
BeyondMimic(Sreenath 연구실과 Stanford의 C. Karen Liu)은 생성 중에 과제 비용의 기울기로 끌려간다.
==이 소절의 하체·전신 정책은 대부분 속도·위치·자세 목표를 받아 움직이는 층이고, 경로를 고르는 일은 그 위 층에 남아 있다.==
높이 지도를 보는 휴머노이드 보행 정책(PIM·BeamDojo·HPC)은 인식 문서 A.8에, LiDAR 복셀을 보는 Gallant는 B.12.3에 있다.
H2O·OmniH2O의 1저자가 NVIDIA GEAR와 함께 만든 HOVER는 B.16.1에, Boston Dynamics·RAI Institute의 Atlas RL(ZEST)은 B.16.4에 있다.

<details markdown="1">
<summary>자세히: 이 소절의 연구 목록(표 27행)</summary>

| 연도 | 연구 | 로봇 | 핵심 | 다룬 곳 |
|---|---|---|---|---|
| 2020–2021 | Siekmann 외: 주기 보상 합성(ICRA 2021), 고유감각 계단(RSS 2021) | Cassie | 힘·속도의 확률적 주기 비용으로 모든 걸음새, 지형 무작위화만 더해 실제 계단 | 이 소절(Agility 카드) |
| 2023 | Real-World Humanoid Locomotion(HT, Science Robotics 2024) | Digit | 고유감각 이력 causal transformer, 교사 KL을 줄여 가는 RL | 이 소절(토글) |
| 2024 | Versatile Bipedal Locomotion(IJRR 2025) | Cassie | 짧은·긴 입출력 이력, 과제 무작위화, 400 m 2분 34초 | 이 소절 |
| 2024 | ExBody(RSS 2024) | H1 | 상체만 동작 모방, 하체는 몸통 속도 목표 | 이 소절 |
| 2024 | Humanoid Locomotion as Next Token Prediction(NTP, NeurIPS 2024) | Digit | 행동 없는 기록을 mask 토큰으로 섞은 다음 토큰 예측 | 이 소절 |
| 2024 | H2O(IROS 2024) | H1 | RGB 실시간 원격조종, 실행할 수 없는 동작을 시뮬레이션으로 거름 | 이 소절 |
| 2024 | OmniH2O(CoRL 2024) | H1 | 머리·두 손 세 점 인터페이스, 25스텝 이력 학생 | 이 소절 |
| 2024 | HumanPlus(CoRL 2024) | H1 + 손 | 그림자 원격조종 하위 정책 위의 시연 학습 상위 정책 | 이 소절 |
| 2024 | Humanoid Parkour Learning(CoRL 2024) | H1 | 깊이 영상 전신 파쿠르, 기술을 스스로 고름 | 이 소절 |
| 2024 | Berkeley Humanoid(ICRA 2025), Lite(RSS 2025) | Berkeley Humanoid | 시뮬레이션하기 쉬운 설계, 잴 수 있는 값만 좁게 무작위화 | 이 소절 |
| 2024 | HT-2: Learning Humanoid Locomotion over Challenging Terrain(arXiv) | Digit | 평지 시퀀스 사전학습 뒤 험지 RL 미세 조정, 산길 약 4.3마일 | 이 소절 |
| 2024 | HOVER(ICRA 2025) | H1 | 여러 명령 모드를 마스크로 한 정책에 | B.16.1 |
| 2024–2026 | Agility Robotics Digit(회사 블로그) | Digit | Isaac Lab 하체 정책, 위치 목표를 받는 전신 제어 기반 모델 | 이 소절 |
| 2024 | ExBody2(arXiv) | G1 | 기본 정책 오차로 데이터 거르기, 동작군별 미세 조정 | 이 소절 |
| 2024–2025 | PIM(ICRA 2025), BeamDojo(RSS 2025), HPC(IROS 2025) | G1 등 | 로봇 중심 높이 지도를 보는 보행 정책 | A.8, A.8.2 |
| 2025 | ASAP(RSS 2025) | G1 | 실물 기록으로 행동 보정 모델, 보정한 시뮬레이터에서 재학습 | 이 소절(토글) |
| 2025 | Figure 02 RL 보행(Figure AI 블로그) | Figure 02 | 시뮬레이션에서 RL로 배운 끝에서 끝 보행 정책을 도메인 무작위화와 고주파 토크 되먹임으로 실물 전체에 그대로 올렸다고 밝혔다. 벤더 발표이고 수치는 없다 | 표만, A.8.1 |
| 2025 | AMO(RSS 2025), GMT(arXiv) | G1 | 궤적 최적화를 섞은 전신 작업 공간 제어, 적응 표집과 MoE 범용 추종 | 이 소절(ExBody2 카드) |
| 2025 | VideoMimic(CoRL 2025) | G1 | 영상에서 사람과 장면 복원, 11 × 11 높이 지도와 목표 방향을 보는 정책 | 이 소절 |
| 2025 | BeyondMimic(Science Robotics 2026) | G1 | 한 설정의 동작 추종, 잠재 상태–행동 diffusion과 비용 유도 | 이 소절(토글) |
| 2026 | HumanX(CoRL 2026) | G1 | 영상 한 편에서 물리 규칙으로 로봇–물체 상호작용 합성·증강, 상호작용 종료, 교사–학생 | 이 소절 |
| 2026 | Perceptive Humanoid Parkour(PHP, RSS 2026) | G1 | motion matching으로 기술을 이은 기준 궤적, 깊이 학생을 DAgger + RL로 증류 | 이 소절 |
| 2026 | GM-Loco(arXiv) | G1 | 접선력까지 3D RFT로 푼 알갱이 접촉 모델로 학습, VAE 교사–학생이 지면 세기를 추정해 실제 모래 위를 걸음 | 이 소절 |
| 2026 | ZEST(Science Robotics 2026) | Atlas, G1, Spot | 이력 없는 잔차 추종 RL, 전신 MPC와 비교 | B.16.4 |
| 2026 | PASSAGE(arXiv) | G1 | 장면과 맞춘 사람 동작 100시간, 3층 높이 지도를 보는 flow 계획기와 범용 추종기, 계획기 RTC·RL 후학습 | 이 소절(토글) |
| 2026 | NEXUS(arXiv) | G1 | 평지 동작을 지형 위 동작으로 바꾼 짝 데이터 약 1,000시간, 깊이 영상을 보는 원격조종 전신 추종기 | 이 소절 |
| 2023– | Unitree H1·G1 | — | 이 소절 대부분의 실험 로봇 | 이 소절(Unitree H1·G1 문단) |

</details>

**첫째 갈래(고유감각 이족 보행 RL).** 이 갈래의 정책은 카메라와 지도 없이 이력만 보고 지형에 적응한다. Digit에서 시작한 UC Berkeley 계열은 RL에서 시퀀스 모델링으로, 다시 사전학습 뒤 RL 미세 조정으로 학습법을 바꿔 가며 산길과 가파른 도시 거리까지 갔다.
Cassie와 Digit을 만든 Agility도 같은 시기에 하체 제어를 학습 정책으로 옮겼다.

**Real-World Humanoid Locomotion(HT) — 고유감각 이력을 보는 transformer 하나로 실물 Digit이 일주일 동안 실외를 넘어지지 않고 걸었다**([arXiv:2303.03381](https://arxiv.org/abs/2303.03381), Radosavovic·Xiao·Zhang·Darrell·Malik·Sreenath, Science Robotics 9(89) eadi9579, 2024, [doi:10.1126/scirobotics.adi9579](https://doi.org/10.1126/scirobotics.adi9579), [프로젝트](https://learning-humanoid-locomotion.github.io)).
UC Berkeley의 이 연구는 Agility Robotics의 휴머노이드 Digit(키 약 1.6 m, 45 kg)을 처음부터 끝까지 학습한 제어기로 걷게 했다. 뒤 논문(HT-2)은 이 모델을 Humanoid Transformer, 줄여 HT라고 부른다.
정책은 과거 관측과 행동 16쌍을 보고 다음 행동을 내는 causal transformer다(블록 4, 임베딩 192, 파라미터 1.4M).
카메라와 지도는 쓰지 않는다. 관측은 v1 표 III 기준으로 고유감각과 몸통 선속도다. 최종판의 관측 구성은 보충 자료로 옮겨 확인하지 못했다.
정책은 50 Hz로 관절 16개의 PD 목표와 다리 관절 8개의 PD 이득을 내고, 관절 PD는 1 kHz로 돈다.
학습은 교사–학생 두 단계다. 먼저 참값 상태를 보는 MLP 교사를 PPO로 만든다.
그다음 관측만 보는 transformer 학생을 RL 손실과 교사와의 KL 발산으로 함께 학습한다. KL 가중은 학습이 진행되면서 줄어, 대개 학습 절반쯤에 0이 된다.
학습은 Isaac Gym에서 하고, Agility의 고정밀 시뮬레이터에서 걸러 낸 뒤 실물에 올렸다.
실외 광장·보도·트랙·잔디에서 일주일 동안 종일 시험했고, 넘어진 적이 없었다.
보지 못한 계단 턱에 발이 걸리면 다음 시도에서 다리를 더 높고 빠르게 들었다. 이 행동은 따로 보상하지 않았다.

**travplan에 주는 의미.** travplan의 층으로 옮기면 이 정책은 Controller 아래의 plant 자리다. 속도 명령을 걸음으로 바꾸고, 지형은 보지 않는다.
가장 먼저 가져올 것은 학습 목적식이다. 원문 그림 8C의 시뮬레이션 비교(명령 1 m/s)에서 RL만 쓴 정책은 25° 경사의 평균 속도가 약 0.15 m/s로 떨어졌다.
모방만 쓴 정책은 약 0.63 m/s, 둘을 합친 정책은 약 0.75 m/s였다(그림에서 읽은 값).
TP-0066의 Planner D RL 후학습은 모방 손실 가중치를 λ = 0.5로 고정했고, λ는 바꿔 보지 않았다(B.15.3). 학습 중에 가중을 0으로 내리는 일정이 다음 후보다.
같은 Science Robotics 9(89) 호의 OP3 축구(B.16.2)도 예측 가치가 문턱을 넘으면 교사 KL 가중을 0으로 내린다.
둘째는 시뮬레이터 두 개를 관문으로 쓰는 절차다. 근사가 있는 빠른 시뮬레이터에서 학습하고, 정확한 시뮬레이터에서 걸러 낸 뒤 실물로 간다.
travplan에서는 운동학 시뮬에서 스워브 plant(TP-0149)를 거쳐 Isaac(P1)으로 가는 사다리가 같은 모양이다.
셋째, 이 학습 하체 정책의 응답에는 수백 ms가 걸린다. 원문 그림 4B를 읽으면 1 m/s 계단 명령에 속도가 약 0.35 s 동안 0 근처에 있다가 올라, 약 1.2 s에 1 m/s에 닿는다.
로봇과 정책이 달라서 이 응답으로 Playground G1급 하체의 시정수 가정(0.4 s, TP-0135)을 보정하지는 못한다.
그 위의 MPPI가 하체 지연을 알아야 한다는 Controller 문서 E.13의 결과를 뒷받침하는 정성 근거로만 쓴다.

![Real-World Humanoid Locomotion Fig. 1](https://arxiv.org/html/2303.03381v2/cover_fig_outdoor_v5.png)
*그림 — Real-World Humanoid Locomotion (Fig. 1): 캠퍼스 광장, 나무다리, 주차된 차 옆 보도, 경기장 잔디와 트랙, 건물 앞 길, 차도의 횡단보도, 교내 문(Sather Gate), 정지 표지판이 선 보도에서 걷는 Digit이다. 원문은 콘크리트·고무·잔디 같은 재질과 맑은 오후·젖은 아침 같은 상태가 학습에 없던 것이라고 적는다. 출처: [arXiv:2303.03381](https://arxiv.org/abs/2303.03381)*

![Real-World Humanoid Locomotion Fig. 7](https://arxiv.org/html/2303.03381v2/method_v5.png)
*그림 — Real-World Humanoid Locomotion (Fig. 7): (A) 1단계는 로봇·환경 파라미터와 관측을 보는 MLP 교사를 RL로, 2단계는 관측만 보는 transformer 학생을 모방과 RL로 학습한다. (B) Isaac Gym의 병렬 환경에서 학습하고, Agility 시뮬레이터에서 거른 뒤 실물로 옮긴다. (C) 관측과 행동의 이력(그림에서 번갈아 놓인 칸)을 받아 다음 행동을 예측하는 causal transformer다. 본문은 관측–행동 쌍 하나를 토큰 하나로 둔다. 출처: [arXiv:2303.03381](https://arxiv.org/abs/2303.03381)*

<details markdown="1">
<summary>자세히: Real-World Humanoid Locomotion의 방법과 수식</summary>

**풀려는 문제.** 실물 크기 휴머노이드는 불안정하고 자유도가 높다. Digit의 정강이와 발목 관절은 판 스프링과 4절 링크로 이어진 수동 관절이라 시뮬레이션하기 어렵다.
2023-03의 첫 판(v1)은 제목이 Learning Humanoid Locomotion with Transformers였다. 이 판은 상태 추정·동역학 모델·궤적 최적화·기준 궤적·걸음 라이브러리를 쓰지 않는다고 적었다.
가설은 관측–행동 이력에 세계에 대한 정보가 들어 있다는 것이다. 그래서 큰 transformer가 가중치를 바꾸지 않고 문맥 안에서 행동을 고칠 수 있다고 본다. 원문은 이것을 언어 모델의 in-context 학습에 견준다.

**구조.** 정책 $\pi_o$는 길이 $l = 16$의 이력 $(o_t, a_{t-1}, o_{t-1}, \dots, o_{t-l+1}, a_{t-l})$을 받아 $a_t$를 낸다.
관측–행동 쌍 하나가 토큰 하나다. 토큰은 MLP(512·512)로 임베딩하고 사인 위치 인코딩을 더한 뒤, 앞쪽 토큰만 보는 self-attention에 넣는다(블록 4·임베딩 192·헤드 4).
행동 머리는 MLP(256·128)이고, 교사는 MLP(512·512·256·128)다. actor와 critic은 가중치를 나누지 않고, critic은 늘 상태를 본다.
v1 표 III을 보면 교사와 critic이 보는 상태에는 높이 지도 121칸이 있다. 학생 actor는 그것을 보지 않는다.

**목적식.** 학생은 RL 손실과 교사와의 KL 발산을 함께 줄인다.

$$ L(\pi_o) = L_{RL}(\pi_o) + \lambda\, D_{KL}(\pi_o \parallel \pi_s) $$

$\lambda$는 학습이 진행되면서 줄고, 대개 학습 지평의 중간에서 0이 된다. 그래서 학생은 초반에는 교사에게 배우고, 뒤에는 교사를 넘어설 수 있다.
두 항 모두 on-policy로 최적화하므로 미리 계산한 궤적이나 오프라인 데이터가 필요 없다.

**행동과 시뮬레이션.** 행동은 구동 관절 16개의 PD 목표와 다리 관절 8개의 PD 이득이다. 발가락 모터 넷은 학습하지 않고, 고정 이득으로 기본 자세에 둔다.
Isaac Gym은 닫힌 사슬과 비구동 관절을 다루지 못한다. 그래서 막대를 강성이 큰 가상 스프링으로 두고, 교대 sub-step으로 스프링 길이를 바로잡았다.
저자들은 동역학·지형·지연 무작위화의 조합이 sim-to-real의 관건이었다고 적는다.

**학습 설정(arXiv v1의 표).** 최종판은 보상·관측 구성·무작위화 범위를 보충 자료로 옮겼다. 그 보충 자료는 확인하지 못해서 아래에 v1의 표를 옮긴다.
- PPO로 A100 4장에서 학습했다. 환경은 교사 8192개와 학생 4096개이고, 6000번 반복했다. 에피소드는 20 s다.
- 명령은 전진 −0.3–1.0 m/s, 옆 ±0.3 m/s, 회전 ±1.0 rad/s이고, 10 s마다 다시 뽑는다. 문턱(0.10 m/s, 0.26 rad/s)보다 작은 명령은 0으로 둔다.
- 무작위화 범위는 마찰 0.3–2.0배, 모터 세기 0.85–1.15배, P 이득 0.9–1.1배다.
- 보상은 지수형 속도 추종 둘($\sigma = 0.2$)에 몸통 운동·자세·높이(하한 1.0 m)·발 궤적·토크·행동 변화율 같은 정규화 항을 더한다.
  발 궤적의 수평은 Raibert 휴리스틱, 높이는 von Mises 분포를 따른다. 팔 흔들기를 시키는 항은 없다.

**결과.**
- 실외: 광장, 보도, 트랙, 잔디에서 일주일 종일 시험에 넘어짐이 없었다. 안전 지지대 없이 돌렸다.
- 실내: 요가공 맞기, 막대로 밀기, 걷는 중 뒤에서 당기기를 버텼다. 고무·천·케이블·버블랩을 깐 바닥을 0.15 m/s로 지났다.
  학습 때 경사는 10%까지였고, 시험한 경사 둘은 8.7%까지였다. 배낭, 손가방, 팔에 건 쓰레기봉투를 들고 걸었다.
- 회사 제어기 대비(Agility 시뮬레이터, 지형마다 10회, 95% 신뢰구간): 경사에서는 둘 다 잘 걸었다. 계단에서 회사 제어기는 발이 걸린 뒤 회복하지 못했고, 같은 장면을 실물에서도 재현했다.
  그림 2D 막대를 읽으면 학습 제어기는 세 지형 모두 100%, 회사 제어기는 약 100%, 97%, 71%다.
- 빠른 걷기: 본문은 정지에서 1 s 안에 1 m/s 명령에 닿았다고 적는다. 그림 4B를 읽으면 약 0.35 s 동안 0 근처에 있다가 약 1.2 s에 1 m/s에 닿고, 그 뒤 ±0.2–0.3 m/s로 흔들린다.
- 팔 흔들기가 반대쪽 다리와 맞물려 저절로 나왔다. 평지, 내리막, 평지 순서의 코스에서는 내리막에서만 보폭을 줄였다.
- 판본 차이: v1은 학습에 없던 4–16 cm 계단에서 0.3 m/s로 다섯 번씩 시험했고, 성공률은 이 논문 65%, 회사 제어기 70%였다(v1 표 V). 최종판의 비교와 조건이 다르다.

**절제(시뮬레이션, 원문 그림 8).** 그림을 눈으로 읽은 값이다.
- 구조: 그림 2D 세 시나리오 30회의 성공률은 transformer가 약 97%로 가장 높다. LSTM은 약 89%, TCN(temporal convolutional network)은 약 87%다.
  MLP는 약 75%다. TCN은 Lee 2020(B.14.1)이 쓴 구조다.
- 문맥 길이: 1 m/s 명령으로 25° 경사를 오를 때 평균 속도가 문맥 16에서 약 0.75 m/s, 문맥 1에서 약 0.62 m/s다.
- 목적식: 같은 조건에서 RL만 쓰면 약 0.15 m/s, 모방만 쓰면 약 0.63 m/s, 둘을 합치면 약 0.75 m/s다. RL만 쓴 정책은 20°까지는 모방만 쓴 정책과 비슷하고, 25°에서 크게 떨어진다.
- 본문은 경사 '두 곳'에서 쟀다고 적지만, 그림의 가로축은 0–25°의 여섯 값이다.

![Real-World Humanoid Locomotion Fig. 2](https://arxiv.org/html/2303.03381v2/indoor_v15.png)
*그림 — Real-World Humanoid Locomotion (Fig. 2): (A) 요가공, 막대 밀기, 뒤에서 당기기를 버틴다. (B) 나무판 경사와 바닥 덮개 위를 걷는다. (C) 배낭, 팔에 건 쓰레기봉투, 손가방을 들고 걷는다. (D) 시뮬레이터의 경사·계단·무너지는 판자(S1–S3)에서 회사 제어기와 성공률을 비교했다(지형마다 10회). 출처: [arXiv:2303.03381](https://arxiv.org/abs/2303.03381)*

![Real-World Humanoid Locomotion Fig. 6](https://arxiv.org/html/2303.03381v2/adaptation_2_v22.png)
*그림 — Real-World Humanoid Locomotion (Fig. 6): (A) 학습에 없던 턱에 발이 걸린 뒤 다음 시도에서 다리를 더 높고 빠르게 들어 넘는다(빨간 선은 발끝 궤적). (B) 같은 구간의 마지막 층 은닉 상태를 시간에 따라 그렸고, 상자 친 구간이 발이 걸린 때다. (C) 은닉 상태의 평균 응답이 그때 크게 벗어난다. 출처: [arXiv:2303.03381](https://arxiv.org/abs/2303.03381)*

**한계.** 저자가 밝힌 것:
- 좌우 모터가 똑같은 궤적을 내지 않아 정책이 대칭이 아니다. 왼쪽 옆걸음이 오른쪽보다 낫다.
- 명령 속도를 완벽히 따르지 못한다. 케이블로 매우 세게 당기면 넘어진다.
- 카메라가 없어 계단 같은 턱에 부딪히고 걸린다.

우리가 보기에:
- 실외 '넘어짐 0'은 일주일 시험의 정성 보고이고, 걸은 거리와 시간은 밝히지 않았다.
- 회사 제어기와의 정량 비교는 시뮬레이터 안에서 지형마다 10회다. 실물 비교는 계단 장면 영상뿐이다.
- 학습·배포 코드는 찾지 못했다. 프로젝트 페이지에는 논문과 영상 링크만 있다(2026-10-07 확인). v1은 코드를 모두 공개하겠다고 적었다.

**travplan에 주는 것.**
- 모방 가중 일정. 강한 교사가 있으면 모방을 초반에 걸었다가 푸는 편이 낫다는 결과다. Planner D RL 후학습에서 λ를 학습 절반에 0으로 내리는 판을 TP-0066의 고정 λ = 0.5와 짝 비교(TP-0156의 2층 절차)로 잰다.
  RL 쪽으로 기울면 치명 셀 진입이 늘 수 있으니 치명 수를 함께 본다.
- 문맥 길이. 이 정책은 이력 16스텝(50 Hz에서 0.32 s)으로 경사를 알아챘다. Planner D는 자기 상태로 현재 속도 하나만 받고 이력은 받지 않는다(B.8.3).
  경사로를 지나친 뒤 되돌아오지 못한 실패(TP-0143)에서는 경사로가 관측 가장자리나 밖에 있었다(B.15.6). 관측을 넓히는 TP-0145 말고 기억으로도 풀 수 있는 상황이라, SRU(B.14.3)와 함께 볼 후보다.
- 하체 지연. 학습 하체 정책의 응답에도 수백 ms가 걸린다는 정성 근거다. 시정수 값은 Digit과 이 정책의 것이라 travplan 모델에 옮기지 않는다.

</details>

**Versatile Bipedal Locomotion — 짧은 입출력 이력과 긴 입출력 이력을 함께 보는 한 구조로 Cassie가 걷고 달리고 뛰었다**([arXiv:2401.16889](https://arxiv.org/abs/2401.16889), Li·Peng·Abbeel·Levine·Berseth·Sreenath, IJRR 44(5) 2025, [doi:10.1177/02783649241285161](https://doi.org/10.1177/02783649241285161), [코드(걷기 예제)](https://github.com/HybridRobotics/cassie_rl_walking) CC BY-NC-SA 4.0).
UC Berkeley Hybrid Robotics(Koushil Sreenath)가 Agility의 토크 제어 이족 로봇 Cassie로 한 연구다. 같은 정책 구조와 학습 절차로 서기, 걷기, 달리기, 뛰기를 기술마다 따로 학습했다.
정책은 명령과 기준 동작 미리보기(1·4·7스텝 앞)를 받는다. 입출력 이력은 최근 4스텝과 최근 2 s(66스텝)의 두 갈래로 받는다.
긴 이력은 1D CNN으로 압축해 MLP에 넣고, 짧은 이력은 MLP에 바로 넣는다. 정책은 33 Hz로 모터 10개의 목표 위치를 내고, 2 kHz 관절 PD가 뒤따른다.
학습은 MuJoCo에서 PPO로 하는 세 단계다. 한 과제를 먼저 익히고, 명령과 목표를 넓게 무작위화한 뒤(과제 무작위화), 마지막에 동역학을 무작위화한다.
실물에서 400 m를 2분 34초에 달렸고, 100 m 최고 기록은 27.06 s였다. 1.4 m 앞으로 뛰었고, 높이 0.44 m 단에 뛰어올랐다.

**travplan에 주는 의미.** 이 논문은 적응과 강건성이 어디서 오는지 나눠 쟀다. 긴 입출력 이력은 저역 통과 필터·PD·로봇 몸체·상태 추정기를 포함한 동역학을 식별하는 데 쓰였다.
travplan의 학습 Controller(TP-0128)는 입출력 이력 없이 현재 관측(지도 조각·경로·현재 twist·자세)만 본다. 스워브 plant의 지연은 지금 rollout 모델에 손으로 넣는다(TP-0150).
과제 무작위화는 원문이 동역학·환경 무작위화와 따로 세운 강건성의 출처다. travplan에서 그에 가까운 것은 시연의 명령·소목표·속도 범위를 넓히는 일이다. 지형 레벨을 섞은 TP-0073은 환경 무작위화 쪽이다.
기록 지표에도 교훈이 있다. 400 m 주행의 평균 속도는 상태 추정으로 2.15 m/s였지만, 실제 기록(154 s)으로는 2.6 m/s였다. 고속에서 추정 속도를 지표로 쓰면 성적이 틀린다.

![Versatile Bipedal Locomotion Fig. 1](https://arxiv.org/html/2401.16889v2/intro_allthree.png)
*그림 — Versatile Bipedal Locomotion (Fig. 1): (a) 걷다가 옆에서 밀려도 버티는 Cassie다. (b) 운동장 트랙을 달리고, 빨간 테두리는 두 발이 모두 뜬 비행 구간이다. (c) 1.4 m 앞으로 뛴다. 출처: [arXiv:2401.16889](https://arxiv.org/abs/2401.16889)*

**Humanoid Locomotion as Next Token Prediction(NTP) — 행동이 없는 기록까지 섞어, 다음 토큰을 예측하는 transformer로 걷는다**([arXiv:2402.19469](https://arxiv.org/abs/2402.19469), Radosavovic·Zhang·Shi·Rajasegaran·Kamat·Darrell·Sreenath·Malik, NeurIPS 2024, [프로젝트](https://humanoid-next-token-prediction.github.io)).
같은 연구진이 같은 Digit에서 RL 대신 관측–행동 열의 다음 토큰 예측으로 걷는 정책을 학습했다. 데이터는 네 갈래다.
HT 정책의 평지 궤적 1만 개(각 10 s)에는 관측과 행동이 다 있다. Agility 모델 기반 제어기의 궤적 두 묶음(각 1만 개)에는 관측만 있다.
나머지는 KIT 모션 캡처 약 1천 개와 YouTube 영상에서 복원한 사람 동작이다. 사람 데이터는 역기구학으로 로봇 자세로 옮겼다.
행동이 없는 궤적은 행동 자리를 학습하는 mask 토큰으로 채우고, 그 자리의 손실은 뺀다.
이 정책은 샌프란시스코 여러 곳에서 일주일 동안 걸었다. 시뮬레이션 추종 오차는 데이터를 준 HT 정책보다 낮았다(245회).
상태와 행동을 함께 예측한 모델의 추종 오차가 행동만 예측한 모델보다 낮았다(0.305 대 0.335, 원문 표 1).

**travplan에 주는 의미.** Planner D도 Guidance + MPPI 시연을 따라 배우는 생성 정책이다(B.8.3). 옮길 것이 둘이다.
하나는 오프라인 지표다. 모델 14개에서 검증 데이터의 예측 오차와 폐루프 추종 오차의 상관이 r = 0.87이었다.
travplan의 짝 비교(TP-0156)는 비싸다. Planner D의 검증 손실이 폐루프 도달 수를 얼마나 맞히는지 재 두면 학습 후보를 싸게 거를 수 있다.
다른 하나는 행동 없는 기록이다. Planner D가 상태(포즈) 열도 함께 생성하도록 바꾸면, 제어 입력이 없는 보행 기록도 mask 토큰처럼 학습에 넣을 수 있다. 지금 구조(제어 변화율만 생성)에서는 바로 쓰지 못한다.
원문의 '뒤로 걷기 일반화'는 조심해서 읽는다. 행동이 붙은 데이터에는 뒤로 걷기가 없었지만, 관측만 있는 모델 기반 데이터의 전진 명령은 −1–1 m/s에서 뽑았다.

![Humanoid Locomotion as Next Token Prediction Fig. 1](https://arxiv.org/html/2402.19469v1/deployment_v1.png)
*그림 — Humanoid Locomotion as Next Token Prediction (Fig. 1): 샌프란시스코의 궁전 건물 앞, 시청 앞, 금문교가 보이는 해변 길, 주택가 보도, 언덕 공원, 도심 횡단보도, 벽화 골목, 케이블카가 지나는 거리, 페리 빌딩 앞 광장, 지하철역 입구에서 걷는 Digit이다. 원문은 보도·콘크리트·아스팔트·타일 광장·모래 깔린 길을 일주일 동안 걸었다고 적는다. 출처: [arXiv:2402.19469](https://arxiv.org/abs/2402.19469)*

**Berkeley Humanoid — 시뮬레이션하기 쉽게 설계한 16 kg 휴머노이드는 이력 없는 MLP 정책으로도 실외 산길을 걸었다**([arXiv:2407.21781](https://arxiv.org/abs/2407.21781), Liao·Zhang·Huang·Huang·Li·Sreenath, ICRA 2025, [프로젝트](https://berkeley-humanoid.com), [코드](https://github.com/HybridRobotics/isaac_berkeley_humanoid) BSD-3-Clause).
Hybrid Robotics가 직접 만든 연구용 휴머노이드다. 키 0.85 m, 16 kg이고, 다리 둘이 각각 6자유도다.
구동기를 관절에 바로 붙이거나 관절과 선형으로 이어, 시뮬레이터가 틀리기 쉬운 링크 구조를 피했다.
무작위화는 두 종류로 나눴다. CAD와 간단한 시험으로 잴 수 있는 로봇 물성은 좁게 두고, 장소마다 다른 지면 마찰·반발·외력은 넓게 둔다.
흔히 쓰는 '모터 세기' 비율이나 PD 이득 무작위화는 분석하기 어려운 손쉬운 근사로 보고 쓰지 않았다.
정책은 이력도 위상 신호도 없는 MLP(512·256·128)이고, Isaac Lab에서 PPO로 학습해 50 Hz로 돈다.
캠퍼스를 10분 동안 364 m 걸었고, 비포장 산길을 5분 넘게 96 m 올랐다(고도 10.5 m). 원문은 이 산길의 경사를 평균 20°로 적는데, 96 m에 10.5 m는 평균 약 6°다(우리 계산).
60 s 시험의 속도 추종 오차는 전후 방향이 시뮬레이션 0.051 m/s, 실물 0.058 m/s였다. 좌우 방향은 0.086 m/s와 0.1156 m/s였다.
후속 Berkeley Humanoid Lite(RSS 2025, [arXiv:2504.17249](https://arxiv.org/abs/2504.17249))는 3D 프린트 감속기와 시중 부품으로 만든 5,000달러 이하 휴머노이드다.

**travplan에 주는 의미.** 무작위화를 '잴 수 있는 것'과 '잴 수 없는 것'으로 나눈 원칙은 스워브 plant와 바로 닿는다.
배달로봇 모듈 파라미터(TP-0035)는 모듈 위치·비동축 오프셋·바퀴 반지름·조향 속도 한계다. 이 값을 받으면 측정값 근처로 좁히고, 지면 미끄럼(TP-0033)처럼 장소마다 다른 값만 넓게 흔든다.
같은 정책의 속도 추종 오차를 시뮬레이션과 실물에서 나란히 잰 방식은, 실물이 생겼을 때 plant 보정이 끝났는지 판정하는 간단한 기준이 된다(시뮬레이션 문서 S.6.2).

![Berkeley Humanoid Fig. 1](https://arxiv.org/html/2407.21781v1/cover_fig.png)
*그림 — Berkeley Humanoid (Fig. 1): (a) 경량 중형 휴머노이드의 CAD 설계, (b) Isaac Lab의 계단 지형에서 하는 병렬 학습, (c) 실내 블록 계단, 캠퍼스 화단과 나무다리, 시계탑 앞 잔디, 흙 비탈에서의 실물 배치다. 출처: [arXiv:2407.21781](https://arxiv.org/abs/2407.21781)*

**HT-2(Learning Humanoid Locomotion over Challenging Terrain) — 평지 궤적으로 사전학습한 transformer를 험지에서 RL로 미세 조정해, Digit이 산길 약 4.3마일과 경사 31% 도로를 걸었다**([arXiv:2410.03654](https://arxiv.org/abs/2410.03654), Radosavovic·Kamat·Darrell·Malik, arXiv 2024-10, [프로젝트](https://humanoid-challenging-terrain.github.io)).
같은 연구진의 세 번째 Digit 논문이고, HT-2는 Humanoid Transformer 2의 줄임이다. 정식 발표처와 공개 코드는 찾지 못했다(2026-10-07).
인식 문서 A.8.2의 HPC(Learning Perceptive Humanoid Locomotion over Challenging Terrain)와 제목이 거의 같지만 다른 논문이다.
구조는 HT와 같은 causal transformer(문맥 16, 파라미터 1.4M)이고, 학습만 두 단계로 바꿨다.
먼저 NTP 방식으로 평지 궤적을 시퀀스 모델링해 사전학습한다. 데이터는 HT 정책의 궤적, 행동이 없는 모델 기반 제어기 궤적, 사람 모션 캡처와 영상이다.
그다음 MuJoCo에서 PPO로 미세 조정한다. 지형은 평지·거친 평지·매끈한 경사·거친 경사·낮은 장애물·언덕의 여섯 종이다. 경사는 2–20%, 장애물 높이는 0.5–5 cm다.
원문의 미세 조정 절은 모방 항 없이 PPO 보상만 적는다. 대신 사전학습 가중치에서 시작하고, 탐색 잡음(초기 표준편차 0.135)과 actor 학습률(1e-5)을 작게 둔다.
미세 조정은 A10 GPU 한 장에서 했고, 환경 단계 약 1억 번은 CPU 병렬 MuJoCo로 약 하루에 모았다. 정책은 카메라 없이 걷고, critic만 높이 지도 121칸을 포함한 특권 상태를 본다(보충 표 S1).
실물 시험은 2024-05 중순부터 약 2주 동안 했다. 버클리 산길 다섯 곳(합쳐 약 4.3마일)을 모두 완주했다. 샌프란시스코 Russian Hill에서는 경사 31% 도로를 포함해 시험한 거리를 모두 지났다.
MuJoCo에서 HT와 256회씩 비교하면 오르막에서 차이가 가장 컸고, HT는 난이도가 오를수록 빨리 무너졌다.
처음부터 RL로 학습한 정책은 두 배의 환경 단계를 써도 미세 조정한 정책보다 못했고, 걸음이 비대칭이었다.

**travplan에 주는 의미.** 구조가 Planner D와 TP-0066의 조합과 같다. 시연(Guidance + MPPI)으로 사전학습한 생성 Planner를 폐루프 RL로 후학습한다.
사전학습을 지키는 장치는 다르다. TP-0066은 모방 손실 가중 λ = 0.5를 걸었고, HT-2는 모방 항 없이 작은 탐색 잡음과 낮은 학습률로 지켰다. HT는 교사 KL 가중을 학습 중에 0으로 내렸다.
travplan에 옮기면 고정 λ, 학습 중 0으로 내리는 λ, 모방 항 없이 낮은 학습률의 세 판이 된다. 이 셋을 같은 짝 비교(TP-0156의 2층 절차)로 재는 것이 TP-0066 후속 실험의 설계다.
그림의 경사 15–31%를 travplan의 기하 비용(`GeometricTravConfig`의 경사 한계 0.26 rad)으로 옮기면 15%는 cost 약 0.39이고, 26%와 31%는 치명 셀이다(우리 계산).
저자들은 카메라가 없으면 연석 같은 턱은 운 좋게 넘거나 부딪혀서 알아챌 수밖에 없다고 적는다. 턱 한계가 0.08 m인 스워브에게는 부딪혀서 아는 것이 곧 치명이다(Controller 문서 E.12).

![HT-2 Fig. 3](https://arxiv.org/html/2410.03654v1/figs/fig_sf_v2.001.jpeg)
*그림 — HT-2 (Fig. 3): 샌프란시스코 Russian Hill의 Green·Leavenworth·Broadway·Jones 거리에서 걷는 Digit이다. 사진마다 경사(15–31%)가 적혀 있고, 가운데 항공 사진의 청록 선이 걸은 길이다. 보도와 차도를 모두 지났고, 31% 두 장은 차가 늘어선 도로다. 출처: [arXiv:2410.03654](https://arxiv.org/abs/2410.03654)*

**Agility Robotics의 Digit — 하체 제어를 Isaac Lab 학습 정책으로 옮기고, 위 층과는 위치 목표로 말한다**([Crossing the Sim2Real Gap With NVIDIA Isaac Lab, 2024-10-31](https://www.agilityrobotics.com/content/crossing-sim2real-gap-with-isaaclab); [Training a Whole-Body Control Foundation Model, 2025-08-28](https://www.agilityrobotics.com/content/training-a-whole-body-control-foundation-model); [Agility and AI, 2026-03-16](https://www.agilityrobotics.com/content/agility-and-ai)).
Agility는 2015년 Oregon State University(OSU)의 Dynamic Robotics Lab에서 나왔다. 이족 로봇 Cassie는 2016년에 첫걸음을 뗐고, 그다음이 휴머노이드 Digit이다(회사 소개).
OSU의 Siekmann 외(Fern·Hurst 공저)는 힘과 속도에 거는 확률적 주기 비용을 합성해, Cassie의 서기·걷기·깡충 뛰기·달리기·스킵을 sim-to-real RL로 학습했다([ICRA 2021](https://arxiv.org/abs/2011.01387)).
이어서 보상은 그대로 두고 계단 모양 지형 무작위화만 더해, 외부 인식 없이 실제 계단을 오르내렸다([RSS 2021](https://arxiv.org/abs/2105.08328)). 이 논문에는 Siekmann과 Hurst의 소속으로 Agility Robotics가 함께 적혀 있다.
아래 Agility 자료는 모두 회사 블로그이고, 논문이나 독립 검증은 없다.
2024년 글은 많은 동작을 단순 물리 모델과 역동역학으로 제어해 왔다고 적고, 모델 기반 제어기와 RL 제어기의 발 디딤 회복을 비교한 그림을 실었다.
초기 Isaac Lab 정책은 시뮬레이션에서 잘 걷고 실물에서 미끄러졌다. 원인을 찾는 데 6개월이 걸렸다.
원인은 발가락 판의 충돌 형상 단순화, 구동기와 변속기의 에너지 전달 오차, 닫힌 링크 구속 풀이의 불안정이었다. 그 뒤 보상을 덧댐 항 대신 에너지와 대칭 같은 몇 개로 줄였다.
2025-08 글은 전신 제어 기반 모델을 소개했다. 100만 개 미만 파라미터의 LSTM을 Isaac Sim에서 3–4일 동안 수십 년 분량의 시뮬레이션 시간으로 학습해 실물에 바로 올렸다.
이 정책은 손과 몸통의 자유 공간 위치·자세 목표를 받고, 필요하면 스스로 걸음을 옮긴다.
2026-03 글은 스택을 세 층으로 설명한다. 인지 층은 LLM과 VLA 모델을 쓴다. 기술 층은 시연 학습을, 제어 층은 RL과 시뮬레이션을 쓴다.

**travplan에 주는 의미.** Agility가 밝힌 인터페이스 선택은 travplan의 결정과 같은 쪽이다.
2025-08 글은 ExBody·ExBody2·HumanPlus·GMT를 속도 목표형으로, OmniH2O·HOVER를 위치 목표도 받는 쪽으로 나눈다. 속도 목표를 받는 하체 정책에는 위치 오차를 고칠 상위 Planner나 사람이 계속 붙어 있어야 한다.
그래서 Agility는 '이 점으로 가라'는 위치 목표를 택했다. travplan의 Planner도 경로나 시간 인덱스 궤적(`PlanResult`)을 넘기고, Controller가 그 위치 오차를 고쳐 body twist를 낸다.
시뮬레이션의 접촉 모델을 6개월 동안 고친 경험은, 보상 항을 늘리기 전에 시뮬레이터가 틀린 이유를 먼저 찾으라는 교훈이다. travplan에서는 스워브 바퀴의 미끄럼(TP-0033)이 같은 자리다.

![Agility RL step recovery](https://cdn.prod.website-files.com/6980c63561bbbeb67b4b7ab5/698e3705e1e54075f906b6ce_698e0486313a2eb0bcd08c61_6849e0909c34fef34c98a1fe_Charting-RL-Performance.png)
*그림 — Digit 발 디딤 회복 (블로그 그림): Digit에 앞뒤(세로축)와 좌우(가로축) 충격량(N·s)을 준 시험의 결과다. 시뮬레이션인지 실물인지는 글에 적혀 있지 않다. 초록은 회복, 붉은색은 넘어짐, 파랑은 걸음 없이 버틴 경우다. 왼쪽 모델 기반 제어기보다 오른쪽 RL 제어기의 초록 영역이 넓다(그림 제목은 둘 다 2024-08-15). 출처: [Agility Robotics 2024-10-31](https://www.agilityrobotics.com/content/crossing-sim2real-gap-with-isaaclab)*

**GM-Loco — 접선력까지 3D RFT로 푼 알갱이 접촉 모델로 학습해, G1이 실제 모래 위를 2.5 m/s 명령까지 걸었다**([arXiv:2609.10286](https://arxiv.org/abs/2609.10286), Kamohara·Wu·Zong·Goldman·Nakka·Hutchinson·Zhao, Georgia Tech·Northeastern, arXiv 2026-09-14(v2), 학회 게재는 확인하지 못했다; [프로젝트](https://humanoid-gm-locomotion.github.io/HUMANOID-GM/), 공개 코드는 찾지 못했다(2026-10-25)).
==강체 접촉으로 학습한 정책은 시뮬레이션의 모래와 양귀비씨 위에서 한 번도 성공하지 못했고, 알갱이 접촉으로 학습한 정책은 모두 성공했다.==
저자들은 알갱이 지면 위의 민첩한(agile) 휴머노이드 보행을 실물에서 처음 보였다고 주장한다.
B.16.5의 변형 지형 보행(KAIST, 사족)은 수직력만 입자 물리로 두고 수평력은 쿨롱 마찰로 채웠다. GM-Loco는 이 원뿔 계열이 접선력을 휴리스틱으로 채운다고 지적하고, 수직력과 접선력을 한 식에서 낸다.

**접촉 모델.** 3D RFT(resistive force theory)는 지면에 박힌 발 표면의 각 조각이 깊이에 비례하는 저항을 받는다고 본다.
발마다 충돌 점 격자를 두고, 지면 아래로 들어간 점의 힘을 더해 발목 기준 렌치 하나로 전신 동역학에 넣는다. MILD처럼 점마다 접촉 야코비안을 두지 않고 발마다 렌치 하나로 합쳐 계산이 싸다.
저자들은 NVIDIA Warp로 짠 이 모델이 RTX 4090 한 장에서 초당 수십만 프레임을 낸다고 적는다. 학습은 Isaac Lab에서 환경 4,096개로 했다.
평가에는 이 모델을 쓰지 않고 Newton의 MPM(연속체 입자)으로 알갱이를, MuJoCo Warp로 로봇의 강체 접촉을 푼다(시뮬레이션 문서 S.1.2).

**접촉 모델 비교(Fig. 4–5).** 35 kg 상자를 지면 0.1 m 위에서 1.0 m/s로 던져 MPM과 비교하면, 3D RFT의 이동 거리와 침하가 MPM에 가장 가까웠다.
2D RFT에 쿨롱 마찰을 더한 Heuristic-RFT는 옆 방향 힘을 내지 못했다. 원뿔 모델을 한 점에 거는 Cone-RFT-Single은 큰 발에서 지나치게 미끄러져 정책 비교에서 뺐다.

**정책.** 교사는 특권 관측과 고유감각 이력을 VAE 인코더로 잠재 $z$에 담고, PPO로 배운다(비대칭 actor–critic).
디코더는 지면 세기 하나만 복원한다. 그래서 잠재가 지형 재질에 집중한다.
학생은 고유감각 이력만 TCN으로 읽어 교사의 잠재와 행동을 따라 한다(DAgger식 증류). 정책은 50 Hz로 관절 위치 오프셋 29개를 내고, PD와 물리는 200 Hz다.
학습 중에는 단단한 바닥을 점점 낮춰, 로봇이 단단한 지면에서 먼저 걷고 나중에 무른 지면을 겪게 한다.

**결과(MPM 시뮬레이션, 표 I–II).**
- 현무암·모래·양귀비씨 세 지형에서 이 정책의 성공률은 모두 100 %였다. 강체 접촉으로 학습한 PPO는 현무암에서 98 %, 모래와 양귀비씨에서 0 %였다.
- 같은 3D RFT로 학습한 PPO(교사–학생 없음)도 100 %였다. 차이는 추종 오차에 있다. 현무암에서 방향 오차가 0.93° 대 2.71°였다.
- 깊은 모래 걷기의 성공률은 3D RFT 85 %, Heuristic-RFT 3 %, Cone-RFT-Multi 8 %였다. 경로 오차(DTW)도 3D RFT가 0.133 m로 가장 작았다(Heuristic-RFT 0.492 m, Cone-RFT-Multi 0.353 m). 세 과제 모두 3D RFT가 가장 좋았다.
- 지면이 단단한 층에서 무른 층으로 바뀌면, 추정한 지면 세기가 떨어지고 발 들기 높이가 약 9 cm에서 약 16 cm로 오른다(Fig. 9).

**결과(실물 G1).** 현무암, 비치발리볼 코트 모래, 해변에서 시험했다. 명령 속도는 0.5–2.5 m/s다.
- 강체 접촉 정책은 마른 모래에서 1.0 m/s까지 따라갔고, 1.5 m/s를 넘으면 실패했다. 현무암에서는 모든 속도에서 실패했다.
- 3D RFT로 학습한 두 정책은 전 구간을 걸었고, 현무암에서는 교사–학생 정책의 속도 추종이 모든 속도에서 더 좋았다. 마른 모래에서는 1.0 m/s까지 셋이 비슷했고, 빠른 속도에서 교사–학생 정책이 가장 좋았다. 수치는 그림에만 있다.
- 마른 모래 1.5 m/s에서 이 정책의 발목 pitch 최대 토크가 두 기준선보다 낮았다. 무른 모래 더미를 지날 때 PPO는 발을 끌며 토크가 튀었고, 이 정책은 발 들기 높이를 양수로 지켰다(Fig. 10).

**한계.** 저자들은 경사·물결 지형과 모래 위의 에너지 효율 걸음을 다음 일로 든다.
우리가 보기에:
- 기여 목록은 점프를 시뮬레이션과 실물에서 보였다고 적지만, 본문의 점프 결과는 시뮬레이션(Fig. 6)뿐이다.
- 접촉 모델의 기준은 MPM이다. MPM도 연속체 근사이고, 실제 모래와의 비교는 실물 보행 결과뿐이다.
- 실물 결과는 로봇 한 대와 지형 세 곳이다. 시도 횟수와 실물 성공률은 적혀 있지 않다.
- 도메인 무작위화 범위와 보상은 프로젝트 페이지에 있다고 적었지만, 본문에는 없다.

![GM-Loco Fig. 2](https://arxiv.org/html/2609.10286v2/rft_overview.png)
*그림 — GM-Loco (Fig. 2): 알갱이 접촉 모델. 발이 박힌 깊이, 속도 방향의 각, 발의 자세로 발의 접촉 힘 F와 모멘트 M을 낸다. 출처: [arXiv:2609.10286](https://arxiv.org/abs/2609.10286)*

![GM-Loco Fig. 3](https://arxiv.org/html/2609.10286v2/system_diagram.png)
*그림 — GM-Loco (Fig. 3): 두 단계 학습. 먼저 VAE 지형 인코더와 MLP 정책으로 된 특권 교사를 배우고, 그다음 배포용 학생에 증류한다. 출처: [arXiv:2609.10286](https://arxiv.org/abs/2609.10286)*

<details markdown="1">
<summary>자세히: GM-Loco의 접촉 모델·학습 식과 접촉 모델 비교</summary>

**힘.** 발 표면 $S$에서 지면 아래로 들어간 부분($z < 0$)만 깊이 $\lvert z \rvert$에 비례하는 저항 $\boldsymbol\alpha$를 받는다.

$$ \mathbf F = \int_S \boldsymbol\alpha\, \lvert z \rvert\, \mathbb 1(z < 0)\, dS, \qquad \boldsymbol\alpha = \rho_c\, g\, f(\tilde\mu)\, \mathbf G(\mathbf e_n, \mathbf e_v, \mathbf e_g) $$

$\mathbf G = c_1 \mathbf e_n + c_2 \mathbf e_v + c_3 \mathbf e_g$는 면의 법선, 속도 방향, 중력 방향의 조합이다. 계수 $c_1, c_2, c_3$는 MPM 판 관입 자료에 맞춘 다항식이다.
$f(\tilde\mu) = 894\tilde\mu^3 - 386\tilde\mu^2 + 89\tilde\mu$는 내부 마찰 $\tilde\mu$에 따른 세기 배율이다.

**마찰 원뿔.** 접선 성분이 표면 마찰 $\mu$의 원뿔을 넘지 않게 자른다. 접선력이 같은 식에서 나오므로 따로 쿨롱 항을 두지 않는다.

$$ \boldsymbol\alpha = \rho_c\, g\, f(\tilde\mu) \Big[ \mathbf G_n + \min\!\Big(1, \frac{\mu \lVert \mathbf G_n \rVert_2}{\lVert \mathbf G_t \rVert_2}\Big) \mathbf G_t \Big] $$

**발 렌치.** 충돌 점 $i$의 힘을 더하고, 발목 $\mathbf p_b$ 기준 모멘트를 구한다.

$$ \mathbf F_c = \sum_i \mathbf F_{c,i}, \qquad \mathbf M_c = \sum_i (\mathbf p_i - \mathbf p_b) \times \mathbf F_{c,i} $$

**지면 세기.** $\xi = \rho_c g f(\tilde\mu)$가 매질의 관입 세기다. 디코더가 복원하는 값은 이것을 최댓값으로 나눈 $\eta = \xi / \xi_{\max}$ 하나다. $\xi_{\max} = \rho_{\max} g f(\tilde\mu_{\max})$이고 그 수치는 본문에 없다. 복원값은 $\hat\eta = \psi(\hat z_t)$다.

**손실.** 교사는 PPO 손실에 VAE 손실을 더한다. 학생은 행동 증류와 잠재·$\eta$ 맞추기를 더하고, 가중치는 학습 중에 바꾼다. $\beta$와 가중치의 값은 본문에 없다.

$$ \mathcal L_{\mathrm{VAE}} = (\eta - \hat\eta)^2 + \beta\, D_{\mathrm{KL}}\big(p(z_t \mid s_t, o_{t-N:t}) \,\Vert\, \mathcal N(0, I)\big) $$

$$ \mathcal L_{\mathrm{student}} = w_{\mathrm{PPO}} \mathcal L_{\mathrm{PPO}} + w_{\mathrm{dist}} \lVert a_t - \hat a_t \rVert_2^2 + \lVert z_t - \hat z_t \rVert_2^2 + \big(\psi(z_t) - \psi(\hat z_t)\big)^2 $$

**관측과 망.** 고유감각은 각속도, 관절 위치·속도, 명령 속도, IMU로 구한 중력 방향, 이전 행동이다. 특권 관측은 몸통 선속도, 발 높이, 발 접촉 상태와 힘, 발을 든 뒤 흐른 시간, $\eta$다.
actor와 critic은 따로 MLP(512, 256, 128, ELU)이고, 교사 인코더는 MLP(256, 128, 64)다. 교사와 학생은 각각 20,000회 반복으로 배웠다.

**정책 비교(표 I, MPM 양귀비씨, 성공률 %와 DTW m).**

| 과제 | 3D RFT | Heuristic-RFT | Cone-RFT-Multi |
|---|---|---|---|
| 원 걷기, 평지 | 100 · 0.106 | 100 · 0.142 | 100 · 0.173 |
| 원 걷기, 거친 지면 | 100 · 0.141 | 100 · 0.216 | 100 · 0.455 |
| 깊은 모래 걷기 | 85 · 0.133 | 3 · 0.492 | 8 · 0.353 |

**지형별 비교(표 II, MPM, 성공률 %, 속도 오차 m/s, 방향 오차 °).**

| 지형 | 이 정책(3D RFT) | PPO(3D RFT) | PPO(강체) |
|---|---|---|---|
| 현무암 | 100 · 0.29 · 0.93 | 100 · 0.35 · 2.71 | 98 · 0.35 · 1.55 |
| 모래 | 100 · 0.33 · 1.86 | 100 · 0.35 · 2.14 | 0 |
| 양귀비씨 | 100 · 0.35 · 2.07 | 100 · 0.36 · 1.77 | 0 |

**점프(시뮬레이션만).** 모방 RL에 ZEST식 보조 렌치(B.16.4)를 더해 배웠다. 강체 접촉 정책은 도약 전 미끄럼을 메우지 못해 실패했고, 3D RFT 정책은 뛰어올랐다.

</details>

**travplan에 주는 의미.** 스워브 바퀴는 발과 접촉이 다르지만, 두 가지는 그대로 옮긴다.
- 지면 무작위화만으로는 부족한 경우가 있다. 강체 접촉으로 학습한 정책은(무작위화 범위는 본문에 없다) MPM의 모래·양귀비씨에서 0 %였다. S.5.4의 Sim2Dust는 단단한 지면과 무작위화로 자갈을 넘었지만 5–25 cm/s의 rover였다.
  잔디·흙길이 요구 사항이 되면, L0 미끄럼 무작위화로 충분한지는 변형 지면 시뮬레이션 한 판으로 먼저 확인한다(S.5.4).
- 잠재에는 물리량 하나만 복원하게 한다. GM-Loco는 디코더가 지면 세기 $\eta$ 하나만 맞추게 해 잠재를 재질에 묶었다.
  travplan에서 노면 잠재를 GP 잔차(TP-0068)의 입력에 더할 때도, 바퀴 미끄럼비처럼 잴 수 있는 한 값을 복원 목표로 두면 잠재가 무엇을 담는지 확인할 수 있다(B.16.5 변형 지형 보행 카드의 '노면 잠재').
- 모델 비교의 기준은 더 비싼 시뮬레이터다. 싼 접촉 모델로 배우고 MPM으로 평가한 구성은, L0로 배우고 Isaac으로 재현하는 P1 계획과 같은 모양이다.

**둘째 갈래(사람 동작 추종).** 이 갈래는 사람 동작을 따라 하는 전신 정책이고, 공통 문제는 로봇이 할 수 없는 동작을 거르고 시뮬레이터의 오차를 고치는 일이다. H2O는 시뮬레이션 실행 가능성으로, ExBody2는 기본 정책의 추종 오차로 데이터를 걸렀다.
이 갈래의 데이터·리타기팅·동작 추종과 2026년의 범용 추종기(SONIC, SuperMimic)는 모방 문서(§I)에 한 흐름으로 모았다. 아래 카드는 그대로 두고, 표 하나로 비교한 것은 I.8에 있다.
ASAP은 실물 기록으로 시뮬레이터 쪽을 고쳤다. 로봇은 대부분 Unitree H1과 G1이다.

**ExBody — 상체만 사람 동작을 따라 하고 하체는 몸통 속도 목표만 지키게 해, H1이 실외에서 춤추고 걸었다**([arXiv:2402.16796](https://arxiv.org/abs/2402.16796), Cheng·Ji·Chen·Yang·Yang·Wang, RSS 2024, [프로젝트](https://expressive-humanoid.github.io), [코드](https://github.com/chengxuxin/expressive-humanoid) Apache-2.0).
UC San Diego(Xiaolong Wang)의 연구다. 사람 모션 캡처를 H1이 그대로 따라 하게 하면 자유도와 힘이 달라 실물에서 무너진다.
ExBody는 목표를 둘로 나눈다. 상체의 관절각과 키포인트는 기준 동작을 따른다. 몸 전체는 기준 동작에서 뽑은 몸통 속도·자세·높이 목표만 따르고, 이 목표는 조이스틱으로도 줄 수 있다.
CMU MoCap에서 780개(약 3.7시간)를 골라 Isaac Gym에서 학습했고, 정규화 보상은 legged_gym(B.14.1)에서 가져왔다.
에피소드를 데이터의 상태에서 시작하는 기준 상태 초기화(RSI, reference state initialization)가 결정적이었다. 이것이 없으면 평균 에피소드 길이가 16.87에서 0.23으로 떨어졌다(원문 표 IV).
AMP 보상을 더한 정책은 무릎을 덜 굽히고 발을 덜 들어 비틀거렸다.

**travplan에 주는 의미.** 하체가 몸통 속도 목표만 받는 구조라, 이 정책 위에는 travplan Controller 같은 층이 그대로 앉을 수 있다.
Agility가 지적하듯 속도 목표형 하체에는 위치 오차를 고칠 위 층이 계속 필요하다. travplan에서는 Planner의 경로를 따라가는 Controller가 그 몫이다.

![ExBody Fig. 1](https://arxiv.org/html/2402.16796v2/teaser3.png)
*그림 — ExBody (Fig. 1): 위 줄은 사람과 춤추기, 안기, 손바닥 마주치기와 연석 옆 화단을 걷는 H1이다. 가운데 줄은 해변 모래, 나무 조각 화단, 콘크리트 길, 실내에서 운동용 공에 맞는 장면, 잔디 위 관중 앞의 H1이다. 아래 줄은 손을 흔들어 동작 감지 자동문을 여는 장면과 사람과 악수하는 장면이다. 출처: [arXiv:2402.16796](https://arxiv.org/abs/2402.16796)*

**H2O — RGB 카메라 한 대로 실물 크기 휴머노이드를 실시간 전신 원격조종하고, 로봇이 못 하는 사람 동작은 시뮬레이션으로 거른다**([arXiv:2403.04436](https://arxiv.org/abs/2403.04436), He·Luo·Xiao·Zhang·Kitani·Liu·Shi, IROS 2024, [프로젝트](https://human2humanoid.com), [코드](https://github.com/LeCAR-Lab/human2humanoid) CC BY-NC 4.0).
CMU LeCAR Lab(Guanya Shi)의 연구로, 원문은 학습 기반 실시간 전신 휴머노이드 원격조종을 처음 보였다고 적는다. 로봇은 Unitree H1이다.
사람 동작 데이터 AMASS를 H1으로 옮기면, 사람은 하지만 로봇은 못 하는 동작이 섞인다.
그래서 참값 상태를 다 보는 특권 모방 정책으로 전체를 따라 해 보고, 실패한 동작을 버렸다(sim-to-data). 옮긴 1만 개 가운데 약 8,500개가 남았다.
그다음 실물에서 얻을 수 있는 관측만 보는 정책을 무작위화와 함께 학습했다. 배포 때는 웹캠 영상에서 사람 자세를 30 Hz로 추정해 목표로 넣고, 정책이 50 Hz로 관절 목표를 낸다.
배포 때 로봇의 몸통 선속도는 모션 캡처로 쟀다. 시뮬레이션 성공률은 걸러 낸 데이터로 학습한 정책이 72.5%, 거르지 않은 데이터의 정책이 67.9%였다. 걸러 낸 쪽은 데이터가 적은데도 높았다.

**travplan에 주는 의미.** 시연을 '실행할 수 있는가'로 먼저 거르는 절차는 Planner D 시연에 옮길 수 있다. 지금 시연은 절차 지형에서 Guidance + MPPI가 낸 4초 제어열이다(B.8.3).
스워브 plant(TP-0149)에서 MPPI가 따라가지 못하는 시연을 빼면, 실물에 가까운 조건에서 실행할 수 있는 분포만 남는다. 효과는 travplan에서 재 보지 않았다.

![H2O Fig. 4](https://arxiv.org/html/2403.04436v1/H2O-overview-crop.png)
*그림 — H2O (Fig. 4): (a) SMPL 사람 몸 모델의 모양을 H1에 맞춘 뒤 동작을 옮기고, 특권 모방 정책이 따라 하지 못한 동작을 걸러 낸다. (b) 걸러 낸 동작을 목표로 무작위화와 함께 sim-to-real 모방 정책을 학습한다. (c) RGB 카메라(30 Hz)와 3D 자세 추정기로 받은 사람 동작을 정책(50 Hz)과 PD 제어기(200 Hz)가 H1에서 재현한다. 출처: [arXiv:2403.04436](https://arxiv.org/abs/2403.04436)*

**OmniH2O — 머리와 두 손 세 점을 공통 인터페이스로 두고, VR·RGB·언어·GPT-4o·시연 학습 정책이 같은 전신 정책을 부른다**([arXiv:2406.08858](https://arxiv.org/abs/2406.08858), He·Luo·He·Xiao·Zhang·Zhang·Kitani·Liu·Shi, CoRL 2024(PMLR 270), [프로젝트](https://omni.human2humanoid.com), [코드](https://github.com/LeCAR-Lab/human2humanoid) CC BY-NC 4.0).
H2O의 후속이고, 실물에서 정책이 받는 목표는 머리와 두 손의 위치다.
그래서 VR 헤드셋·RGB 카메라·언어 동작 생성 모델·GPT-4o·Diffusion Policy가 모두 같은 정책 위에서 돌았다.
학습은 교사–학생이다. 특권 정보를 보는 교사를 RL로 만들고, 학생은 세 점 목표와 고유감각의 25스텝 이력만 보고 DAgger로 교사 행동을 배운다.
학생에는 몸통 선속도 입력이 없어서, H2O가 배포 때 쓰던 모션 캡처가 필요 없다.
실물 시험에서는 VIO(visual-inertial odometry)나 신경망 추정기로 선속도를 넣은 정책보다, 넣지 않은 정책이 더 잘 따랐다. 원격조종으로 모은 6개 작업 시연(OmniH2O-6)도 공개했다.
같은 1저자가 NVIDIA GEAR와 함께 만든 HOVER(B.16.1)는 ExBody·HumanPlus·H2O·OmniH2O의 명령 모드를 마스크 하나로 모은다. HOVER의 교사는 OmniH2O의 망 구조와 무작위화를 그대로 쓴다.

**travplan에 주는 의미.** 상위 모듈이 무엇이든 하위 정책은 같은 형식의 목표를 받는다. travplan에서 그 형식은 `PlanResult`(경로 또는 시간 인덱스 궤적)다.
벤치마크에서는 Guidance와 Planner D가, Playground에서는 MPOT Planner(TP-0136)도 같은 Controller를 부른다. B.12.3의 HEAD도 머리와 두 손 세 점을 따르는 전신 정책 위에 상위 내비게이션 정책을 얹는다.
OmniH2O는 GPT-4o에 동작 목표를 직접 내게 하지 않고, 미리 정한 동작 몇 개 가운데 고르게 했다. 응답 시간이 길어서다.
보도 배달에서 VLA나 언어 모델을 Planner 위에 얹을 때(B.6b)도 같은 제약이 생긴다.

![OmniH2O Fig. 5](https://arxiv.org/html/2406.08858v1/OmniH2O-Robustness-crop.png)
*그림 — OmniH2O (Fig. 5): (a) 사람이 여러 방향에서 주먹과 발로 쳐도 H1이 균형을 지킨다(얼굴은 원문에서 가렸다). (b) 같은 정책으로 잔디, 기울어진 돌 턱, 돌 포장, 격자무늬 포장 위를 한 발씩 들며 걷는다. 출처: [arXiv:2406.08858](https://arxiv.org/abs/2406.08858)*

**HumanPlus — RGB 카메라 한 대로 사람을 그림자처럼 따라 하는 하위 정책을 만들고, 그 위에서 시연 40개 이하로 자율 기술을 배웠다**([arXiv:2406.10454](https://arxiv.org/abs/2406.10454), Fu·Zhao·Wu·Wetzstein·Finn, CoRL 2024(PMLR 270), [프로젝트](https://humanoid-ai.github.io), [코드](https://github.com/MarkFzp/humanplus) 라이선스 표기 없음).
Stanford의 연구로, 프로젝트 페이지는 CoRL 2024 최우수 논문상 최종 후보(상위 6편)였다고 적는다. Unitree H1에 6자유도 손 둘과 손목을 더해 33자유도 로봇을 만들었다.
하위 정책(Humanoid Shadowing Transformer)은 decoder-only transformer다. AMASS(40시간, 11,000개 넘는 동작)에서 거른 동작으로 시뮬레이션에서 PPO로 학습했다.
고유감각과 목표 자세 8스텝을 보고 50 Hz로 몸 관절 19개의 목표를 낸다. 실물에서는 RGB 카메라 한 대로 사람의 몸과 손을 추정해 목표 자세로 넣는다.
상위 정책(Humanoid Imitation Transformer)은 이렇게 원격조종하며 모은 머리 카메라 두 대의 영상으로 행동 복제를 한다.
25 Hz로 목표 자세 50개를 한 번에 내고, 50스텝 뒤의 영상 특징도 함께 예측하게 해 고유감각에만 기대는 과적합을 막았다.
신발 신고 일어나 걷기, 창고 선반 물건 옮기기 같은 작업을 시연 40개 이하로 60–100% 성공했다.
하위 정책은 제조사 기본 제어기보다 미는 힘에 강했다(앞 32 대 24 N, 오른쪽 100 대 40 N). 회복 시간도 짧았다(1.2 s 대 15 s).

**travplan에 주는 의미.** 상위 정책이 느린 주기로 목표 덩어리(50개)를 내고 하위 정책이 빠른 주기로 따르는 분리는 Planner D(4 s 궤적)와 Controller의 관계와 같다.
상위 정책에 미래 관측 예측을 보조 과제로 붙인 장치는 같은 해 NTP의 상태–행동 동시 예측과 같은 방향이다.
저자들은 긴 거리 내비게이션은 시연이 훨씬 많이 필요하고 실물 속도 추종이 정확해야 해서 다루지 않았다고 적는다. 보도 배달처럼 이동이 주인 과제에 이 계열을 그대로 쓰기는 어렵다.

![HumanPlus Fig. 3](https://arxiv.org/html/2406.10454v1/method_compressed.png)
*그림 — HumanPlus (Fig. 3): 왼쪽은 고유감각과 목표 자세 8스텝을 받아 50 Hz로 관절 목표를 내고, 1000 Hz PD가 토크로 바꾸는 하위 정책이다. 오른쪽은 두 머리 카메라 영상과 고유감각을 받아 25 Hz로 목표 자세 50개를 내고, 50스텝 뒤의 영상 특징을 함께 예측(L2 손실)하는 상위 정책이다. 출처: [arXiv:2406.10454](https://arxiv.org/abs/2406.10454)*

**ExBody2 — 기본 정책의 추종 오차로 학습 데이터를 거르고, 일반 정책을 동작군별로 미세 조정했다**([arXiv:2412.13196](https://arxiv.org/abs/2412.13196), Ji·Peng·Liu·Li·Yang·Cheng·Wang, arXiv 2024-12, [프로젝트](https://exbody2.github.io)).
ExBody의 후속이고, 로봇은 Unitree G1이다. 정식 발표처는 확인하지 못했다.
먼저 거르지 않은 데이터로 기본 정책을 학습하고, 동작마다 하체 추종 오차를 매겨 문턱 $\tau$ 아래만 남긴다.
문턱이 너무 낮으면 쉬운 동작만 남아 일반화가 나빠지고, 너무 높으면 불가능한 동작이 학습을 흔든다. 중간 문턱($\tau = 0.15$)으로 거른 데이터의 정책이 오차가 가장 낮았다.
그다음 일반 정책을 비슷한 패턴의 동작군에 미세 조정해 전문 정책을 만든다.
정책은 교사–학생이고, 학생은 고유감각 10스텝 이력을 보며 DAgger로 배운다. 전역 키포인트 대신 로봇 기준 키포인트와 몸통 속도를 따로 따르게 해, 전역 위치가 흘러도 추종이 무너지지 않게 했다.
실물 관절 추종 오차(MPJPE, mean per-joint position error)는 0.1074 rad였다. OmniH2O 재현은 0.1396, ExBody는 0.2178이다.
같은 연구실의 후속은 둘이다. AMO(RSS 2025, [arXiv:2505.03738](https://arxiv.org/abs/2505.03738))는 sim-to-real RL과 궤적 최적화를 묶어 29자유도 G1의 전신 작업 공간을 넓혔다.
GMT([arXiv:2506.14770](https://arxiv.org/abs/2506.14770))는 적응 표집과 동작 MoE(mixture of experts)로 정책 하나가 여러 동작을 따른다.

**travplan에 주는 의미.** 기본 정책으로 데이터의 난이도를 매기고 중간 문턱으로 거르는 절차는 H2O의 실행 가능성 필터보다 한 걸음 더 간 것이다. 다 버리지도, 다 쓰지도 않는다.
travplan의 교사(Guidance + MPPI)는 curb_ramp 레벨 3에서도 거의 실패하지 않는다(29/30, B.15.3).
그래서 ExBody2식 거르기를 옮긴다면, 기준은 교사의 실패가 아니라 기본 Planner D가 그 시연을 얼마나 따라 하지 못하는지(예: 치명 표본 비율, TP-0074)다.

![ExBody2 Fig. 1](https://arxiv.org/html/2412.13196v2/exbody2-teaser.png)
*그림 — ExBody2 (Fig. 1): G1이 (a) 정지에서 큰 보폭으로 걷고, (b) 43초 안무를 추고, (c) 무게를 옮기며 옆걸음하고, (d) 높이를 바꿔 주먹을 뻗고, (e) 실외에서 상체 동작을 하며 균형을 지키고, (f) 몸을 틀어 훅을 친다. 출처: [arXiv:2412.13196](https://arxiv.org/abs/2412.13196)*

**ASAP — 실물 기록으로 '행동에 더할 보정'을 학습해 시뮬레이터를 실물에 맞추고, 그 시뮬레이터에서 정책을 다시 다듬는다**([arXiv:2502.01143](https://arxiv.org/abs/2502.01143), He·Gao·Xiao 외 15명, RSS 2025, [프로젝트](https://agile.human2humanoid.com), [코드](https://github.com/LeCAR-Lab/ASAP) MIT).
CMU LeCAR Lab과 NVIDIA(GEAR의 Linxi Fan, Yuke Zhu)의 공동 연구이고, 로봇은 Unitree G1이다.
sim-to-real 격차를 줄이는 기존 길은 셋이다. 파라미터를 재는 시스템 식별(SysID), 넓게 흔드는 도메인 무작위화, 실물 데이터로 상태 잔차를 배우는 방법이다.
ASAP은 넷째 길로, 실물 궤적을 시뮬레이터에서 재생할 때 생기는 어긋남을 '행동에 더하는 보정'으로 배운다.
1단계에서 사람 영상에서 옮긴 동작을 따라 하는 추종 정책을 시뮬레이션에서 학습한다. 2단계에서 그 정책을 실물에서 돌려 모션 캡처로 궤적을 기록하고, 기록한 행동에 더할 보정 정책을 RL로 학습한다.
보정 정책은 시뮬레이터의 다음 상태가 실물의 다음 상태와 같아질수록 보상을 받는다. 3단계에서 보정을 얼린 채 시뮬레이터에 넣고, 원래 정책을 다시 학습한다. 실물에는 보정 없이 다듬은 정책만 올린다.
Isaac Gym에서 학습하고 Isaac Sim을 '실제'로 둔 시험을 했다. 1.0 s 개루프 재생의 전역 위치 오차는 보정 없이 80.8 mm, 상태 잔차(DeltaDynamics) 68.1 mm, ASAP 37.9 mm였다.
어려운 동작의 폐루프 성공률은 상태 잔차 방식이 60–67%, ASAP이 100%였다. 실물에서는 차기 동작의 오차가 61.2 mm에서 50.2 mm로, 학습 밖 동작의 오차가 159 mm에서 112 mm로 줄었다.

**travplan에 주는 의미.** ASAP은 보정을 상태에 붙일지 행동에 붙일지를 비교했고, travplan의 두 모델 보정과 같은 질문을 던진다.
ASAP의 개루프 표에서 1.0 s 전역 위치 오차는 상태 잔차 68.1 mm, 행동 보정 37.9 mm였다. 저자들은 상태 잔차가 과적합해 시간이 갈수록 오차가 커진다고 설명한다.
rollout에 plant의 지연을 넣은 TP-0150(`mppi_plant_lag`)은 plant 레벨 3 치명을 55에서 4로 줄였다. 미끄럼까지 넣은 판은 치명은 같이 줄였지만 도달이 189/360으로 떨어져 선택 항목으로 남았다(MPC 문서 M.3.22).
다만 TP-0150은 학습 보정이 아니라, 명령이 실제 움직임이 되는 과정을 rollout에 넣은 물리 모델이다. 닮은 점은 '입력 쪽을 고친다'는 데까지다.
명목 모델 위 잔차를 GP로 배운 TP-0068도 있다. plant 조건의 NMPC에서 `mpc_gp`는 `mpc`와 비슷했다(도달 215 대 222/360, 치명 32 대 34, TP-0152). 이 차이만으로 잔차의 우열을 말할 수는 없다.
그래도 Controller 모델 계층(TP-0124)의 학습 층에 '명령에 더하는 잔차'를 후보로 넣을 근거는 된다. 검증은 ASAP처럼 plant 기록을 개루프로 재생한 오차를 먼저 재고, 그다음 폐루프 짝 비교로 간다.

![ASAP Fig. 1](https://arxiv.org/html/2502.01143v3/ASAP-Fig1-crop.png)
*그림 — ASAP (Fig. 1): 실물 Unitree G1이 (a) 공중에서 180° 도는 축구 세리머니, (b) 한 발로 서는 농구 세리머니, (c) 한 발 페이드어웨이 점프, (d) 1.5 m 앞 뛰기, (e) 다리 뻗기, (f) 1.3 m 옆 뛰기를 한다. 실험은 실내에서 안전줄을 달고 했다. 출처: [arXiv:2502.01143](https://arxiv.org/abs/2502.01143)*

![ASAP Fig. 2](https://arxiv.org/html/2502.01143v3/ASAP_pipeline-crop.png)
*그림 — ASAP (Fig. 2): (a) 사람 영상에서 옮긴 동작으로 추종 정책을 사전학습하고 실물 궤적을 모은다. (b) 실물 상태와 행동을 재생하며, 시뮬레이터 상태가 실물 다음 상태와 같아지도록 보정 행동 모델을 학습한다. (c) 보정 모델을 얼려 시뮬레이터에 넣고 정책을 다시 학습한다. (d) 실물에는 보정 모델 없이 정책만 올린다. 출처: [arXiv:2502.01143](https://arxiv.org/abs/2502.01143)*

<details markdown="1">
<summary>자세히: ASAP의 방법과 수식</summary>

**풀려는 문제.** 휴머노이드의 민첩한 전신 동작은 시뮬레이터와 실물의 동역학 차이에 가장 약하다. 기존 세 길에는 각각 약점이 있다.
SysID는 미리 정한 파라미터 공간 안에서만 맞추고, 많은 로봇에 없는 관절 토크 측정이 필요할 때가 많다. 도메인 무작위화는 정책을 지나치게 보수적으로 만든다.
실물 데이터로 동역학을 배우는 방법은 드론과 지상 차량에서는 통했지만, 휴머노이드에서는 아직 시험되지 않았다고 저자들은 적는다.

**사전학습.**
- 데이터: 직접 찍은 사람 영상을 TRAM으로 3D 동작(SMPL)으로 복원한다. MaskedMimic(B.16.1)이 시뮬레이션에서 따라 할 수 있었던 동작만 남기고, H2O의 두 단계 리타기팅으로 G1에 옮긴다.
- 정책: 위상 $\phi \in [0, 1]$과 5스텝 고유감각 이력(관절 23개의 위치와 속도·몸통 각속도·중력 방향·직전 행동)을 받아 관절 23개 목표를 낸다.
  critic만 기준 동작의 전역 위치와 몸통 선속도를 본다(비대칭 actor–critic). 그래서 배포 때 오도메트리가 필요 없다.
- 학습 장치: 종료 허용 오차를 1.5 m에서 0.3 m로 줄여 가는 커리큘럼이 있다. 뛰는 동작에서 착지 벌점을 피하려고 땅에 머무는 국소 최적을 이것이 깬다.
  RSI는 위상을 무작위로 뽑아 그 자세에서 시작하게 한다. 착지부터 익혀야 하는 동작을 병렬로 배울 수 있다.
- 무작위화: 마찰 $\mathcal U(0.2, 1.1)$, P 이득 0.925–1.05배, 제어 지연 20–40 ms, 10 s마다 0.5 m/s 밀기뿐이다.

**보정 행동 모델.** 실물 기록 $(s^r_t, a^r_t)$를 시뮬레이터에서 재생한다. 보정 정책 $\pi^\Delta_\theta$의 출력을 기록한 행동에 더해 한 스텝 굴린다.

$$ s_{t+1} = f^{\text{sim}}\big(s_t,\ a^r_t + \pi^{\Delta}_\theta(s_t, a^r_t)\big) $$

매 RL 스텝은 실물 상태 $s^r_t$에서 시작한다. 보상은 $s_{t+1}$과 $s^r_{t+1}$의 차이를 줄이는 추종 항과 보정 크기 정규화 항이고, PPO로 학습한다. 보정을 얼리면 실물에 맞춘 시뮬레이터가 된다.

$$ f^{\text{ASAP}}(s, a) = f^{\text{sim}}\big(s,\ a + \pi^{\Delta}(s, a)\big) $$

원래 정책은 사전학습과 같은 보상으로 이 시뮬레이터에서 다시 학습한다. 원문의 예는 이렇다. 시뮬레이터의 모터가 실물보다 세서 시뮬레이션에서만 뛸 수 있다면, 보정이 하체 행동을 약하게 만들어 실물의 한계를 시뮬레이터로 옮긴다.
비교 대상인 상태 잔차(DeltaDynamics)는 같은 실물 데이터로 $s_{t+1} = f^{\text{sim}}(s_t, a_t) + f^{\Delta}_\theta(s_t, a_t)$를 배운다.

**보정을 쓰는 다른 방법(원문 V-B, 부록 VIII-D).** 한 스텝 맞춤을 가정하면 $\pi(s) = \hat\pi(s) - \pi^{\Delta}(s, \pi(s))$를 풀면 된다.
고정점 반복과 기울기 탐색으로 풀어 봤지만, 둘 다 보정하지 않은 정책보다 오차가 컸다. 한 스텝 가정과 학습 분포 밖 입력 때문이다.
RL 미세 조정은 시뮬레이터를 미분하지 않고 여러 스텝을 맞추는 셈이어서 가장 좋았다.

**결과.** 개루프 재생은 Isaac Sim에서 기록한 궤적을 Isaac Gym에서 재생한 전역 위치 오차(mm, 원문 표 III)다. 0.25 s에서는 방법 간 차이가 작고, 1.0 s에서 갈린다.

| 방법 | 0.25 s | 0.5 s | 1.0 s |
|---|---|---|---|
| 재생만 | 19.5 | 33.3 | 80.8 |
| SysID | 19.4 | 32.1 | 77.6 |
| 상태 잔차(DeltaDynamics) | 24.4 | 36.5 | 68.1 |
| ASAP | 19.9 | 26.8 | 37.9 |

상태 잔차는 몸통 기준 관절 오차(MPJPE)가 오히려 낮다(0.25·0.5·1.0 s에서 13.6·16.4·21.5 대 ASAP 15.6·19.2·22.9). 전역 오차만 시간에 따라 쌓였다.
- 폐루프(동작 43개, 쉬움·보통·어려움, 표 IV): ASAP은 두 시뮬레이터의 모든 난이도에서 성공률 100%였다. 상태 잔차는 어려움에서 66.7%(Isaac Sim), 60.0%(Genesis)였다.
- 실물(표 V, mm): 차기의 전역 위치 오차는 61.2에서 50.2로, 학습 밖 'Silencer'는 159에서 112로 줄었다. 몸통 기준 관절 오차는 43.5에서 40.1로, 55.3에서 47.5로 줄었다.
- 데이터 크기와 설정: 시뮬레이션 데이터를 4,300에서 43,000으로 늘려도 폐루프 오차는 0.65%만 줄었다. 학습 지평은 1.0 s가 폐루프에서 가장 좋았고, 보정 크기 정규화 가중은 0.1이 가장 좋았다.
- 무작위 행동 잡음으로 미세 조정해도 좋아졌지만, ASAP(126)보다 오차가 컸다. 본문은 잡음 쪽을 150, 그림 12 캡션은 173으로 적어 서로 다르다.

![ASAP Fig. 5](https://arxiv.org/html/2502.01143v3/ASAP-OpenLoop-Curves-crop.png)
*그림 — ASAP (Fig. 5): Isaac Sim에서 기록한 축구 차기 상태·행동을 Isaac Gym에서 개루프로 재생한 결과다. 위는 재생만, SysID, 상태 잔차, ASAP의 장면이고, 아래 곡선은 시간에 따른 관절 위치 오차(MPJPE, mm)다. 재생만과 SysID는 넘어지고, 상태 잔차는 서서히 벌어지며, ASAP은 끝까지 붙어 있다. 출처: [arXiv:2502.01143](https://arxiv.org/abs/2502.01143)*

![ASAP Fig. 13](https://arxiv.org/html/2502.01143v3/vis_magnitude.png)
*그림 — ASAP (Fig. 13): Isaac Gym에서 Isaac Sim으로 옮길 때 배운 보정 행동의 관절별 평균 크기(4,300 에피소드)다. 발목 pitch(0.054–0.056)와 무릎(0.049)이 가장 크고, 어깨와 팔꿈치(0.011–0.017)가 가장 작다. 좌우도 다르다. 출처: [arXiv:2502.01143](https://arxiv.org/abs/2502.01143)*

**한계.** 저자가 밝힌 것:
- 격한 동작이 모터를 과열시켰고, 데이터 수집 중 G1 두 대가 부서졌다.
- 실물 궤적 기록에 모션 캡처가 필요하다.
- 관절 23개를 모두 보정하려면 실물 동작 400개 이상이 필요하다. 그래서 실물에서는 발목 4자유도만 보정했고, 동작 100개로 충분했다. 발목은 링크 구조라 모델링으로 격차를 메우기 가장 어려운 곳이기도 하다.

우리가 보기에:
- 실물 평가(표 V)는 동작 두 개의 오차이고, 평가 반복 횟수와 분산은 적혀 있지 않다. 과제마다 정책을 30번 돌렸다는 것은 데이터 수집의 횟수다.
- 결론은 실물 추종 오차를 '최대 52.7%' 줄였다고 적지만, 표 V의 감소 폭은 7–30%다. 이 수치의 출처는 확인하지 못했다.
- 시뮬레이터 간 시험은 '실제'를 다른 시뮬레이터로 대신했다. 두 시뮬레이터의 차이는 실물 격차보다 단순할 수 있다.
- 코드는 MIT로 공개됐고, 보정 행동 학습 파이프라인과 다중 시뮬레이터 코드(HumanoidVerse)가 들어 있다.

**travplan에 주는 것.**
- 상태 잔차와 입력 잔차가 갈리지 않는 자리. travplan NMPC 모델(`control/acados_mpc/model.py`)의 상태는 포즈와 body twist이고, 입력은 twist 변화율이다.
  GP 평균은 그 입력에 더하는 가속 보정으로 들어간다. 입력이 선형으로 들어가는 적분기 모델이라, 이 자리에서는 상태 잔차와 입력 잔차가 같은 식이 된다(우리가 보기에).
  ASAP의 구분은 행동이 PD와 접촉을 거쳐 비선형으로 상태에 닿는 휴머노이드에서 갈린다. travplan에서 그 구분이 의미를 갖는 곳은 명령이 지연·미끄럼·조향 한계를 거쳐 실현 twist가 되는 plant 쪽이다.
- 명령 쪽 학습 보정. $u' = u + \Delta(x, u)$를 명목 `SwerveModel`에 넣는 꼴이다. TP-0150의 지연 모델은 이 자리를 손으로 채운 판이고, 효과가 있었다. 미끄럼까지 손으로 넣은 판은 진행을 막았다.
  학습판은 plant 기록에서 다음 상태를 맞추도록 $\Delta$를 배운다. ASAP처럼 보정 크기를 정규화하고, 격차가 몰린 성분(스워브에서는 가속과 조향의 지연)만 보정하면 데이터가 적어도 된다.
- 개루프 재생 지표. 잔차를 바꿀 때마다 폐루프 벤치마크를 돌리지 않고, plant 기록을 재생한 오차로 먼저 거른다.
  ASAP의 표 III은 0.25 s에서는 방법 차이가 안 보이고 1.0 s에서 갈린다는 것을 보여 준다. 그래서 MPPI와 Planner D의 지평(4 s)까지 0.5·1·2·4 s 길이로 잰다.
- 보정한 모델에서 상위 학습. ASAP은 보정을 시뮬레이터에 넣고 정책을 다시 학습했다. Planner D의 RL 후학습(TP-0066)은 이상 모델 위에서 돌았다(강화학습 문서 R.16).
  그 rollout을 보정한 명목 모델로 돌리면 plant보다 싸고, 실물 기록이 생기면 실물에 맞출 수 있다.

</details>

**HumanX — 휴대폰 영상 한 편에서 로봇–물체 상호작용 궤적을 물리 규칙으로 합성하고 늘려, 과제별 보상 없이 G1이 농구·축구·물건 집기·대련을 배운다**([arXiv:2602.02473](https://arxiv.org/abs/2602.02473), Wang·Zhao·Lau·Yu·Tsui·Chen·Wang·Pang·Tan, CoRL 2026, [프로젝트](https://wyhuai.github.io/human-x/), [코드](https://github.com/wyhuai/HumanX) Apache-2.0 + Commons Clause).
홍콩과기대(HKUST)와 Shanghai AI Laboratory의 연구다. 이 갈래의 앞 연구들(H2O·ExBody·ASAP)이 사람 몸만 따라 했다면, HumanX는 공·상자 같은 물체와의 상호작용까지 따라 한다. 두 부분으로 된다.
XGen은 데이터를 만든다. 영상에서 사람 동작을 GVHMR로 추정하고 GMR로 G1에 옮긴다.
물체는 영상에서 복원하지 않고 합성한다. 접촉 구간에서는 두 손바닥 중점 같은 기준점과 물체의 상대 자세를 고정해 물체 궤적을 만들고, force closure 제약으로 손 자세를 다듬는다.
접촉하지 않는 구간(던진 공, 날아오는 공)은 물리 시뮬레이터로 굴린다. 날아오는 공은 접촉 순간에서 시간을 거꾸로 굴려 만든다. 물체 크기·모양·초기 속도를 바꿔 데모 한 편을 클립 50개로 늘린다.
XMimic은 이 데이터를 따라 하는 RL이다. 클립마다 특권 상태를 보는 교사를 PPO로 학습하고, 교사들을 배포할 관측만 보는 학생 하나로 증류한다. 학생 손실은 PPO에 교사 행동과의 BC(behavior cloning) 손실을 더한 것이다.
보상은 몸 추종, 물체 추종, 몸–물체 상대 자세, 접촉 그래프, 정규화의 합이다. 몸 추종 항에는 AMP 항을 넣었다. 이 다섯 항을 과제마다 바꾸지 않는다.
배포는 두 방식이다. 물체를 전혀 보지 않는 NEP(no external perception) 모드는 고유감각 이력만으로 드리블·레이업·펌프 페이크 턴어라운드 페이드어웨이를 10번 중 7–10번 해냈다.
MoCap 모드는 물체와 사람의 자세를 모션 캡처로 받는다. 사람과 농구공을 주고받기는 50번 중 41번, 축구공 차 돌려주기는 42번, 물건 집기는 43번, 주먹 막고 반격하기는 37번 성공했다. 기술마다 영상은 한 편이다.

**travplan에 주는 의미.** 지형을 다루는 연구가 아니어서 정책을 옮길 자리는 없고, 학습 절차 셋을 옮긴다.
첫째는 상호작용 종료(interaction termination)다. 기준 프레임이 접촉 중인데 물체와 핵심 몸 부위의 상대 위치 오차가 문턱을 넘으면, 에피소드를 확률적으로 끝낸다.
더한 보상만 쓰면 정책이 몸 동작만 맞추고 물체를 놓치는 국소 최적에 빠지기 때문이다. Planner D RL 후학습(TP-0066)의 보상도 진행·cost·치명·부드러움의 합이다. 치명 셀 진입처럼 놓치면 안 되는 항을 보상 가중이 아니라 종료로 거는 판을 생각할 수 있다.
둘째는 흔든 초기화다. 몸통 자세·관절각·물체 자세를 에피소드 시작마다 흔들어 데모 밖 상태를 덮는다. 표 I에서 이것 하나로 상자 집기의 일반화 성공률이 50.9%에서 94.5%로 올랐다. Planner D의 리셋 커리큘럼(TP-0143)과 같은 자리다.
셋째는 관측 끊김을 학습에 넣는 것이다. 학습 때 모션 캡처의 프레임 손실을 흉내 내지 않으면, 실물에서 물체 신호가 잠깐 끊길 때 로봇이 쓰러졌다(그림 12). L1 belief 지도의 갱신 공백과 미관측 칸(TP-0055)도 학습 때 보여 줘야 한다는 B.16.7 1번과 같은 결론이다.
'8배'의 근거는 시뮬레이션 일반화 성공률이다. 세 과제 평균이 HumanX 83.9%, HDMI 9.8%다. 데모 그대로의 성공률은 일반화를 넣으며 오히려 조금 내려갔다(농구 캐치-슛 93.4%에서 86.8%).

![HumanX Fig. 1](assets/figs/humanx_fig1.webp)
*그림 — HumanX (Fig. 1): 사람 영상(왼쪽)을 XGen이 로봇–물체 상호작용 데이터로 바꾸고(가운데), XMimic이 이를 따라 해 실물 G1의 농구·축구·물건 집기·대련 기술로 만든다(오른쪽). 출처: [arXiv:2602.02473](https://arxiv.org/abs/2602.02473)*

![HumanX Fig. 10](assets/figs/humanx_fig10_mocap.webp)
*그림 — HumanX (Fig. 10): 모션 캡처로 물체와 사람을 보는 실물 실험이다. 위부터 사람과 농구공 주고받기, 축구공 차 돌려주기, 놓인 물통 집기 두 장면, 사람의 주먹을 막고 반격하기다. 출처: [arXiv:2602.02473](https://arxiv.org/abs/2602.02473)*

<details markdown="1">
<summary>자세히: HumanX의 방법과 수치</summary>

![HumanX Fig. 2](assets/figs/humanx_fig2_xgen.webp)
*그림 — HumanX (Fig. 2): XGen의 여덟 단계다. 영상에서 사람 동작을 얻어 로봇에 옮기고(1–3), 접촉 구간은 물체 메쉬와 기준점 상대 자세로 물체 궤적을 만든 뒤 접촉을 다듬는다(4–6). 접촉하지 않는 구간은 시뮬레이터로 굴리고(7), 둘을 이어 전체 상호작용을 만든다(8). 노란 표시는 데이터를 늘리는 단계다. 출처: [arXiv:2602.02473](https://arxiv.org/abs/2602.02473)*

**XGen.** 영상의 각 프레임을 비접촉, 접촉, 비접촉 구간으로 손으로 나눈다. 접촉 시작 프레임에서 SAM 3D로 물체 메쉬와 기준점에 대한 상대 자세를 추정하거나, 손으로 정한다. 그래서 영상에 물체가 없어도 상호작용을 만들 수 있다.
기준점은 두 손으로 쥐는 동작(상자, 슛)이면 두 손바닥 중점, 한 점만 닿는 동작(셔틀콕 치기, 공 차기)이면 그 몸 부위다. 구간 경계에서는 몸 자세를 k 프레임 동안 선형 보간한다.
거꾸로 굴리는 시뮬레이션에서는 물체 감쇠 계수의 부호를 바꾼다. 늘리기는 셋이다. 물체 메쉬를 키우거나 바꾸고, 접촉 구간의 물체 궤적을 옮기거나 늘이고(예: 다른 높이의 상자 들기), 비접촉 구간의 초기 속도를 흔든다(예: 다른 거리의 슛).

**XMimic.** 정책은 평균을 MLP가 내고 공분산을 학습하는 가우시안이고, 행동은 관절 PD 목표다. 교사는 고유감각·특권 몸 정보·물체 상태를 본다.
학생은 특권 정보를 빼고 고유감각과 (MoCap 모드라면) 물체 관측만 본다. 기준 동작이나 위상은 학생에게 주지 않는다. 데모 궤적을 외우지 못하게 하려는 것이다.
학생 손실은 PPO 항에 다음 BC 항을 더한다. 원문은 두 항의 가중이나 일정을 본문에 적지 않았다.

$$L_{BC} = \mathbb{E}_{(s,i)}\left[\lVert \pi^{stu}(a \mid s) - \pi^{tea}_i(a \mid s) \rVert^2\right]$$

외력은 따로 재지 않는다. 원문은 관절 공간 동역학에서 외력 토크가 명령 토크와 관성·코리올리·중력·마찰 항의 차이라는 데서 출발한다.
명령 토크는 PD 식에서, 가속도는 속도 이력에서 얻을 수 있으니, 이력을 보는 정책이 외력을 암묵적으로 추정할 수 있다는 논리다. NEP 모드의 공 다루기가 이것에 기댄다. 다만 날아오는 공처럼 접촉 전의 물체는 다루지 못한다.
상호작용 종료는 접촉 프레임에서 물체–핵심 몸 상대 위치 오차가 문턱을 넘으면 확률적으로 끝낸다. 무작위화는 물체 크기·질량·반발 계수, 로봇 마찰·무게중심, 관측 잡음과 지속 외력이다. 지속 외력을 빼면 빠른 동작에서 균형을 잃었다(그림 12).

**시뮬레이션 비교(표 I).** SR은 데모 그대로의 성공률, GSR은 늘린 분포에서 뽑은 시험의 성공률이다. 농구 캐치-슛과 배드민턴은 공의 시작 위치를 ±0.3 m 흔들고, 상자 집기는 반지름 3 m 반원 안에 무작위로 놓는다.

| 판 | 캐치-슛 SR · GSR | 배드민턴 SR · GSR | 상자 집기 SR · GSR |
|---|---|---|---|
| SkillMimic | 0.0 · 0.0% | 68.2 · 30.9% | 0.4 · 0.0% |
| OmniRetarget | 0.0 · 0.0% | 75.8 · 20.4% | 0.0 · 0.0% |
| HDMI | 53.1 · 2.4% | 90.0 · 25.3% | 95.8 · 1.8% |
| XMimic 기본 | 93.4 · 4.9% | 97.1 · 41.6% | 100 · 50.9% |
| + 흔든 초기화 | 86.8 · 13.5% | 94.0 · 60.5% | 100 · 94.5% |
| + 상호작용 종료 | 93.4 · 10.9% | 100 · 67.2% | 99.6 · 94.3% |
| + XGen 늘리기(클립 50개) | 77.6 · 60.6% | 100 · 84.4% | — |
| + 교사–학생 | 86.8 · 64.7% | 100 · 90.6% | 99.3 · 96.3% |

비교 대상은 원문이 다시 구현해 같은 데이터로 돌린 값이다. 늘린 데이터로 시험하므로 늘리기를 쓴 판에 유리하다. 이 표는 그 데이터에 맞춘 학습 절차의 효과로 읽는다.
기술 하나에 패턴 셋(축구 차기 세 가지, 배드민턴 치기 세 가지)을 넣으면 교사–학생이 없을 때 GSR이 74.2%·52.4%, 있을 때 93.1%·84.3%였다(표 II). 패턴이 여럿일 때 증류의 이득이 컸다.

**실험 설정.** 영상은 iPhone 16으로 찍었다. 학습은 Isaac Gym, RTX 4090 한 장, 16,384 환경, 정책마다 20,000 반복이다. 실물 정책과 모션 캡처는 100 Hz, PD는 1 kHz로 돈다. 모션 캡처는 카메라 14대, 5 × 5 × 2.6 m 공간이다.

**공개 코드.** 저장소는 `xgen/`(동작·상호작용 편집기)과 `xmimic/`(학습·평가)으로 나뉘고, 시뮬레이션에서 농구 캐치-던지기·펌프 페이크 슛·축구 차기·통 집어 옮기기를 재현할 예시 데이터를 준다.
권장 순서는 GVHMR, UMR(리타기팅), XGen, XMimic이다. 라이선스는 Apache-2.0에 Commons Clause를 붙인 것이라 이 코드를 파는 데는 쓸 수 없다(2026-10-12 확인).

</details>

**셋째 갈래(지형과 과제 비용).** 이 갈래의 정책은 지형을 직접 보거나, 생성 중에 과제 비용으로 끌려간다. 깊이 영상(Humanoid Parkour, PHP)과 높이 지도(VideoMimic)는 하위 정책의 입력이 된다. 비용 기울기(BeyondMimic)는 생성 모델의 출력을 바꾼다.
셋 모두 경로는 여전히 위에서 받는다. 조이스틱 방향, 목표 방향, 경유점이 그것이다.

**Humanoid Parkour Learning — 깊이 카메라 하나를 보는 전신 정책이 기술을 스스로 골라 0.42 m 단에 오르고 0.8 m 틈을 건넜다**([arXiv:2406.10759](https://arxiv.org/abs/2406.10759), Zhuang·Yao·Zhao, CoRL 2024(PMLR 270), [프로젝트](https://humanoid4parkour.github.io)).
Shanghai Qi Zhi Institute와 칭화대 Hang Zhao 연구실의 연구다. B.12.2 Robot Parkour Learning의 1저자가 사족 로봇에서 하던 파쿠르 학습을 Unitree H1으로 옮겼다. 학습은 세 단계다.
먼저 평지 보행 정책을 학습하는데, 발 들기를 보상으로 시키지 않고 지형 높이에 프랙탈 잡음을 섞어 발을 들게 했다.
다음으로 지형 10종 × 난이도 10단계 격자에서 높이 샘플(scandots)을 보는 교사를 학습한다. 구간의 3/4 이상을 가면 어려운 단계로, 1/2도 못 가면 쉬운 단계로 옮긴다.
마지막으로 RealSense D435i의 잡음을 흉내 낸 깊이 영상(48 × 64)을 보는 학생을 DAgger로 증류한다. 깊이 인코더는 10 Hz, 정책은 50 Hz로 돈다.
정책은 조이스틱의 방향 명령만 받고, 장애물에 맞는 기술을 스스로 고른다. 실물에서 0.42 m 단 오르기, 0.8 m 틈 건너기, 1.8 m/s 달리기를 보였다.

**travplan에 주는 의미.** 커리큘럼 규칙(3/4 진행이면 올리고 1/2 미만이면 내림)은 Rudin 2021(B.14.1)과 같은 꼴이다. travplan은 지형 레벨을 평가 스윕(TP-0039)과 고른 표집(TP-0073, TP-0066)으로만 쓴다.
저자들은 계단에서 명시적 발 디딤 안내 없이는 RL 행동이 충분히 정확하지 않다며 DTC(B.14.2)를 인용하고, 로그형 발 디딤 보상을 더했다.
실물 시험의 경사는 높이 0.2 m, 길이 0.5 m짜리 연석 경사로 제품으로 만들었다. 이 경사(0.38 rad)는 travplan 스워브의 경사 한계 0.26 rad보다 가파르다.

![Humanoid Parkour Learning Fig. 1](https://arxiv.org/html/2406.10759v2/figures/teaser.png)
*그림 — Humanoid Parkour Learning (Fig. 1): H1이 보도 걷기, 낮은 장애물 넘기, 상자 위 뛰어오르기, 계단과 경사판 오르기, 틈 건너뛰기, 운동장 트랙 달리기를 한다. 아래 줄 둘째 장면은 사람이 팔만 따로 조종하는 시험이다. 출처: [arXiv:2406.10759](https://arxiv.org/abs/2406.10759)*

**VideoMimic — 휴대폰 영상에서 사람과 장면을 함께 복원해, 11 × 11 높이 지도와 목표 방향만 보는 G1 정책 하나가 계단을 오르고 의자에 앉는다**([arXiv:2505.03729](https://arxiv.org/abs/2505.03729), Allshire·Choi·Zhang·McAllister·Zhang·Kim·Darrell·Abbeel·Malik·Kanazawa, CoRL 2025(PMLR 305), [프로젝트](https://www.videomimic.net), [코드](https://github.com/hongsukchoi/VideoMimic) MIT).
UC Berkeley의 연구로, 프로젝트 페이지는 CoRL 2025 최우수 학생 논문상을 받았다고 적는다. 직접 찍은 휴대폰 영상 123개에서 사람의 4D 동작과 장면 기하를 함께 복원하고, 동작을 G1에 옮긴다.
RL은 네 단계다. 모션 캡처로 사전학습하고, 복원한 장면 위에서 영상 동작을 따라 하며 높이 지도 입력을 붙인다.
그다음 목표 관절각을 빼고 세 가지만 보는 정책으로 DAgger 증류한다. 고유감각·몸통 중심 11 × 11 높이 지도(0.1 m 간격)·목표 방향(국소 좌표의 x·y 오프셋과 yaw)이다.
마지막으로 같은 관측으로 PPO 미세 조정한다.
실물 G1(23자유도)에서는 정책이 Jetson Orin NX로 50 Hz에 돈다. 높이 지도는 Fast-LIO2 오도메트리와 Fankhauser 외의 확률적 지형 지도(B.14.1의 로봇 중심 elevation mapping)로 만든다.
목표 방향은 사람이 조이스틱으로 준다.
정책 하나가 지도를 보고 계단 오르내리기, 의자와 벤치에 앉고 일어서기, 흙 비탈과 연석 넘기를 고른다. 원문은 목표 방향을 조이스틱이나 상위 제어기의 경로에서 받을 수 있다고 적는다.
배포를 다듬는 과정에서 몸통 위치를 조건으로 주는 편이 몸통 속도보다 낫다는 것도 확인했다(부록 C.1).

**travplan에 주는 의미.** TravMap을 보는 하위 정책에 가장 가까운 휴머노이드 사례다. Playground의 학습 Controller `TinyPolicy`(TP-0128)는 앞쪽 belief cost 7 × 5칸·경로 앞 네 점·현재 twist·자세를 보고 body twist를 낸다.
VideoMimic은 몸통 둘레 높이 그대로를, `TinyPolicy`는 앞쪽 cost를 본다. 둘 다 경로는 위에서 받는다.
같은 UC Berkeley의 HT(v1 표 III)와 HT-2(보충 표 S1)는 높이 지도 121칸을 교사나 critic의 특권 정보로만 썼다. VideoMimic에서는 같은 크기의 지도가 배포 정책의 입력이다.
저자들이 밝힌 한계에는 이 성긴 격자로는 위에 걸린 장애물을 다루지 못한다는 것이 있다. travplan TravMap의 알려진 한계(오버행 미표현)와 같다.

![VideoMimic Fig. 5](https://arxiv.org/html/2505.03729v5/Presentation3_final_final.png)
*그림 — VideoMimic (Fig. 5): 실물 G1이 정책 하나로 돌 벤치에서 일어서고(첫 줄), 실외 계단을 오르고(둘째 줄), 내려가고(셋째 줄), 연석을 넘어 거친 흙 비탈로 들어간다(넷째 줄). 원문은 정책이 높이 지도와 조이스틱 방향을 보고 할 일을 고른다고 적는다. 출처: [arXiv:2505.03729](https://arxiv.org/abs/2505.03729)*

**BeyondMimic — 한 설정으로 학습한 동작 추종 정책들을 잠재 상태–행동 diffusion 하나로 묶고, 처음 보는 과제는 생성 중 비용 기울기로 푼다**([arXiv:2508.08241](https://arxiv.org/abs/2508.08241), Liao·Truong·Huang·Gao·Tevet·Sreenath·Liu, Science Robotics 11(117) eadx8924, 2026, [doi:10.1126/scirobotics.adx8924](https://doi.org/10.1126/scirobotics.adx8924), [프로젝트](https://beyondmimic.github.io), [코드(동작 추종)](https://github.com/HybridRobotics/whole_body_tracking) MIT).
UC Berkeley Hybrid Robotics와 Stanford(C. Karen Liu)의 공동 연구이고, 로봇은 Unitree G1이다. 두 단계로 된다.
첫째, 사람 동작 하나하나를 따라 하는 추종 정책을 RL로 학습한다. 보상은 몸 부위 추종 항 넷과 정규화 항 셋뿐이다.
무작위화는 마찰·반발 계수, 관절 기본각, 몸통 무게중심과 속도 밀기만 쓴다. 대신 로터 관성과 감속비로 계산한 반사 관성(armature)을 시뮬레이터에 정확히 넣고, 배포 코드의 지연을 줄였다.
이 한 가지 설정으로 공중 옆돌기·회전 차기·달리기를 동작별 조정 없이 학습했다. 학습 동작은 약 2.5시간이고, 그 가운데 30개(15분)를 실물에 올렸다.
둘째, 추종 정책들을 VAE(variational autoencoder)에 증류한 뒤, 과거·현재·미래의 상태와 잠재를 함께 생성하는 diffusion 모델을 학습한다.
처음 보는 과제는 학습하지 않고, 생성 중에 과제 비용의 기울기를 더해 푼다(classifier guidance). 조이스틱 속도 추종·경유점 도달·장애물 회피·키프레임 사이 채우기를 이렇게 했다.

**travplan에 주는 의미.** 구조가 Planner D와 같은 쪽을 향한다. 시연을 생성 모델로 배우고, 실행할 때 비용으로 끌어간다.
travplan도 비용 기울기 유도판(`planner_dg`)을 만들었다. 계획에 65–151 ms가 들었고, `ReferenceCost`를 고친 뒤에는 유도 없이 12/12가 되어 쓰지 않게 됐다(B.8.3).
그 뒤 TP-0143(B.15.6)의 진단에서는 RL 1단계 체크포인트에 cost 안내 샘플링(`planner_dg`)을 켜자 curb_ramp 레벨 3 단독이 3/30(시간 초과 27)으로 무너졌다.
BeyondMimic도 큰 유도 가중이 잡음 제거를 불안정하게 만든다고 적는다. 장애물 회피에 쓴 것은 SDF(signed distance field)에 건 완화 로그 장벽이다.
이것을 travplan의 치명 셀 ESDF(Euclidean signed distance field, TP-0071)에 옮긴다면 작은 가중에서 시작해 그 curb_ramp 장면을 먼저 짝 비교로 잰다.
시연 데이터를 만드는 방법도 옮길 만하다. PDP(Truong 외, SIGGRAPH Asia 2024)를 따라 행동에 잡음을 넣어 회복할 '오차 띠'를 만들었다. 스텝마다 독립인(i.i.d.) 잡음 대신 시간 상관이 있는 OU(Ornstein–Uhlenbeck) 잡음을 썼다.
Planner D의 DAgger(TP-0075)와 리셋 커리큘럼(TP-0143)이 같은 문제를 다른 방법으로 다룬다.

![BeyondMimic Fig. 3](https://arxiv.org/html/2508.08241v4/Fig3.png)
*그림 — BeyondMimic (Fig. 3): (A) 숲속 낙엽과 무른 흙 위에서 공중 옆돌기, 180° 회전 차기 두 번, 360° 플립 차기를 한 번에 잇는 G1이다. (B) 같은 구간의 몸통 자세, 선가속도, 각속도다. 원문은 공중 구간의 최대 가속도를 31 m/s², 골반 각속도를 최대 20 rad/s로 적는다. 출처: [arXiv:2508.08241](https://arxiv.org/abs/2508.08241)*

![BeyondMimic Fig. 7](https://arxiv.org/html/2508.08241v4/Fig7.png)
*그림 — BeyondMimic (Fig. 7): (A) 기준 동작을 현재 앵커 몸체에 다시 맞춰 추종 오차를 재고, 한 가지 설정으로 동작마다 추종 정책을 학습한다. (B) 추종 정책들을 DAgger로 VAE에 증류하고, 과거·현재·미래의 상태 s와 잠재 z를 함께 잡음 제거하는 transformer를 학습한다. 배포 때는 과제 비용이 생성을 유도하고, 디코더가 현재 잠재를 행동 a로 바꾼다. (C) 조이스틱, 장애물 회피, 경유점, 동작 채우기를 같은 모델로 한다. 출처: [arXiv:2508.08241](https://arxiv.org/abs/2508.08241)*

<details markdown="1">
<summary>자세히: BeyondMimic의 동작 추종과 유도 diffusion</summary>

**풀려는 문제.** 사람 동작을 따라 하는 RL은 그동안 동작마다 보상과 이득을 다시 맞춰야 했고, 학습한 동작만 재생했다.
추종기 위에 과제 Planner를 따로 학습해 얹는 계층형은 Planner와 추종기가 어긋난다. VAE 기반 생성 모델은 장애물 회피처럼 명시하기 어려운 목표에 약하다.
BeyondMimic은 동작별 조정 없는 추종 레시피와, 실행 중 비용으로 끌어가는 생성 모델로 이 둘을 푼다.

**동작 추종의 목표와 보상.** 앵커 몸체(몸통)는 기준을 그대로 따른다. 나머지 몸체는 앵커 중심 좌표(yaw 정렬, 높이 유지)에서 따른다. 전역 drift를 허용하면서 동작 모양을 지킨다.
보상은 위치·자세·선속도·각속도 오차의 몸체 평균 $\bar e_s$를 가우시안형으로 바꿔 더한다.

$$ r_{\text{task}} = \sum_{s \in \{p, R, v, \omega\}} \exp\big(-\bar e_s / \sigma_s^2\big) $$

$\sigma$는 위치 0.3, 자세 0.4, 선속도 1.0, 각속도 3.14다. 정규화는 관절 한계(−10)·행동 변화율(−0.1)·자기 충돌(−0.1) 셋뿐이다.

**동작 추종의 나머지 설정.**
- 관측: 위상(기준 관절각과 속도)·앵커 자세 오차·IMU twist·관절 상태·직전 행동이다. 이력은 쌓지 않는다. 행동은 관절 목표이고, 관절 한계로 자르지 않는다.
- 이득: 반사 관성 $I_j$로 $k_p = I_j \omega^2$, $k_d = 2 I_j \zeta \omega$를 정한다. $\omega$는 10 Hz, $\zeta = 2$다. 보충 그림 S2는 이 값이 ASAP의 이득보다 전역 추종이 좋다고 비교한다.
- 적응 표집: 동작을 1 s 구간으로 나누고, 구간별 실패율의 지수 이동 평균으로 시작 위상을 뽑는다. 이것이 없으면 네 동작 가운데 셋이 30k 반복 뒤에도 어려운 구간을 풀지 못했다.
  쉬운 동작은 필요한 반복이 4k에서 2k로 줄었다. 비슷한 장치로 ZEST(B.16.4)는 구간별 실패율을, GMT는 완주 정도와 추종 오차를, VideoMimic은 동작별 성공률을 쓴다.

**잠재 상태–행동 diffusion.**
- 왜 잠재인가: 관절 목표 행동에는 토크 스파이크가 섞여 diffusion이 배우기 어렵다. 큰 네트워크의 추론 지연으로 행동이 최신 상태에 뒤처지기도 한다. 그래서 행동 대신 매끈한 잠재 $z$를 생성하고, 가벼운 디코더가 최신 관측으로 $z$를 행동으로 바꾼다.
- 데이터: VAE 정책에 OU 잡음($\theta = 0.8$, $\sigma = 0.1$)을 넣어 굴린다. 표본 하나가 약 100번 나오게 모으고, 2.5 s 실행 뒤 5 s 안에 넘어진 에피소드는 버린다. 원문은 i.i.d. 잡음은 과감쇠 PD가 걸러 버려 상태가 넓어지지 않는다고 적는다.
- 생성: 궤적 $\tau = [s_{t-N}, z_{t-N}, \dots, s_t, z_t, \dots, s_{t+H}, z_{t+H}]$의 성분마다 잡음 단계를 따로 둔다. 그래서 과거는 관측으로 채우고 미래만 생성할 수 있다. 예측 지평은 0.64 s다.

**유도.** 과제 비용 $G(\tau)$를 조건부 우도 $p(\tau^* \mid \tau) \propto \exp(-G(\tau))$로 보고 점수에 더한다.

$$ \nabla_\tau \log p(\tau \mid \tau^*) = \nabla_\tau \log p(\tau) - \nabla_\tau G(\tau) $$

조이스틱 비용은 예측 수평 속도와 명령의 제곱 차다. 경유점 비용은 목표까지 거리 $d_i$에 따라 위치 항에서 정지 항으로 넘어간다.

$$ G_{\text{wp}} = \sum_{i=0}^{H} \big(1 - e^{-2 d_i}\big) \lVert P_{xy,i} - g_p \rVert^2 + e^{-2 d_i} \lVert V_{xy,i} \rVert^2 $$

장애물 비용은 몸체 위치의 SDF에서 충돌 반지름을 뺀 값 $x$에 완화 로그 장벽을 건다. $x \ge \delta$면 $B = -\ln x$이고, $x < \delta$면 아래 이차식으로 이어서 0 근처에서도 유한하다.

$$ B(x, \delta) = -\ln\delta + \tfrac12\big[\big(\tfrac{x - 2\delta}{\delta}\big)^2 - 1\big] \quad (x < \delta) $$

**배포.** transformer(약 19.8M 파라미터)를 RTX 4060 Mobile 미니 PC에서 TensorRT로 돌린다. 추론 한 번(잡음 제거 20단계)에 약 20 ms이고, 별도 스레드에서 비동기로 돈다.
디코더는 CPU에서 동기로 돈다. 비용 기울기는 잡음 제거 반복마다 CppAD로 자동 미분한다. 추종 정책은 diffusion 추론 시간을 벌려고 50 Hz 대신 25 Hz로 다시 학습했다.
조이스틱과 동작 채우기는 고유감각 상태 추정만 썼다. 경유점과 장애물 과제에서는 모션 캡처로 위치와 환경을 줬다.

**결과.**
- 사용자 조사(77명, 5초 영상 20쌍)에서 Unitree 기본 제어기보다 사람 같다는 선택이 전체 70.8%였다. 걷기는 57.0%, 달리기는 84.7%다(모두 $p < .001$).
- 지연 절제: 배포에 2 ms 지연을 넣으면 속도 오차가 커지고, 5 ms면 한 번 실패했으며, 10 ms면 세 번 중 두 번 실패했다.
- 잠재 절제: MuJoCo에서 옆돌기 성공률이 잠재 없이 5%, 잠재 diffusion 95%였다.
- 유도 보행: 시뮬레이션 속도 추종 오차가 걷기 12.14%, 달리기 13.65%다. 실물에서 트랙 50 m 이상을 계속 달렸고, 장애물 비용과 경유점 비용을 더해 장애물을 돌아 목표에 갔다.

![BeyondMimic Fig. 5](https://arxiv.org/html/2508.08241v4/Fig5.png)
*그림 — BeyondMimic (Fig. 5): (A) 오른쪽 회전 명령으로 잡음 제거 8·12·16·20번째 반복의 예측 분포가 좁혀진다. (B) 여러 출발점에서 앞이나 뒤로 걸어 경유점에 간다. (C) 조이스틱 명령을 따르고, 발로 차여도 회복한다. (D) 잠재의 t-SNE에서 걷기와 달리기가 갈리고, 속도 명령을 1 m/s에서 3 m/s로 올리면 걷기에서 달리기로 넘어간다. (E) 야외 코트에서의 같은 전환이다. 출처: [arXiv:2508.08241](https://arxiv.org/abs/2508.08241)*

![BeyondMimic Fig. 6](https://arxiv.org/html/2508.08241v4/Fig6.png)
*그림 — BeyondMimic (Fig. 6): (A) 걷는 중에 0.2 s 간격 키프레임을 주면 옆돌기를 채워 넣고 다시 걷는다. 속도 조건과 키프레임 조건을 오가며 옆돌기 여러 번과 달리기를 잇는다. (B) 경유점 비용과 SDF 장애물 비용을 더해, 실내에서 주황색 기둥 장애물을 돌아 목표에 간다. 출처: [arXiv:2508.08241](https://arxiv.org/abs/2508.08241)*

**한계.** 저자가 밝힌 것:
- 상태 추정 오차가 생성 궤적에 그대로 들어간다.
- 예측 지평 0.64 s는 국소 회피에는 되지만, 먼 목표와 미리 피해야 하는 장애물에는 모자라다.
- 이력이 있어야 예측이 안정되지만, 그 이력이 같은 동작의 반복에 갇히게 한다. 그래서 유도 가중을 키우는데, 큰 가중은 모드 전환과 분산이 큰 상태에서 잡음 제거를 불안정하게 한다. 동작의 시작과 끝에서 비틀거리는 이유다.
- 유도는 거친 목표에는 잘 듣지만 세밀한 목표에는 약하고, 가중치를 조금 맞춰야 한다.

우리가 보기에:
- 공개 코드는 동작 추종 학습(Isaac Lab)과 C++ 추론이다(MIT). 유도 diffusion 코드는 두 저장소에 없다(2026-10-07 확인).
- 장애물 회피는 실내 모션 캡처 환경의 시연이고, 성공률 통계가 없다.

**travplan에 주는 것.**
- 유도 비용. 치명 셀 ESDF(TP-0071)에 완화 로그 장벽 $B$를 걸어 Planner D 생성 중 기울기로 쓰는 것이 후보다. 먼저 `planner_dg`가 무너진 curb_ramp 레벨 3 장면(TP-0143)에서 작은 가중부터 짝 비교로 잰다.
  계획 시간은 `planner_dg`의 65–151 ms(B.8.3)와 BeyondMimic의 20단계 약 20 ms(TensorRT, 모바일 GPU)를 함께 놓고 본다.
  효과는 유도 없이 12/12인 지금 벤치마크보다, 시연에 없던 장애물(보행자 5명, TP-0154)과 미관측 영역에서 재야 드러난다.
- 오차 띠 데이터. Guidance + MPPI 교사의 rollout에 OU 잡음을 넣어, 교사가 회복하는 상태를 시연으로 모은다.
  스워브 plant에도 1차 지연(TP-0150)이 있어서 i.i.d. 잡음은 상태를 넓히지 못할 수 있다. 이것은 재 보지 않은 추정이다.
- 실패율 적응 표집. 지금 RL 후학습(TP-0066)은 레벨 0–3을 고르게 뽑고, 시연 수집(TP-0073)도 고르게 뽑는다. 지형 구간별 실패율의 지수 이동 평균으로 다음 rollout을 뽑는 판이 후보다. Controller 문서 F.2의 LP-ACRL과 같은 방향이다.
- 지평. 원문은 0.64 s 지평이 먼 목표에는 모자란다고 적는다. travplan에서 그 몫은 4 s 지평의 Planner D와 Guidance 경로가 맡고, 지평을 늘리는 일은 TP-0145에 있다.

</details>

**Perceptive Humanoid Parkour(PHP) — 사람 파쿠르 동작을 motion matching으로 이어 학습 궤적을 만들고, 깊이 영상을 보는 G1 정책 하나가 2D 속도 명령만 받아 1.25 m 벽을 오르고 장애물을 넘는다**([arXiv:2602.15827](https://arxiv.org/abs/2602.15827), Wu·Huang·Yang·Zhang·Chen·Abbeel·Duan·Kanazawa·Sferrazza·Shi·Liu, RSS 2026, [프로젝트](https://php-parkour.github.io), [코드](https://github.com/amazon-far/php_parkour) Apache-2.0).
Amazon FAR(Frontier AI & Robotics)와 UC Berkeley·CMU·Stanford의 연구다. 로봇은 Unitree G1(키 1.3 m, 29자유도)이다. 학습은 세 단계다.
첫째, 사람 파쿠르 동작을 OmniRetarget으로 G1에 옮기고, motion matching으로 "보행, 기술, 보행"이 이어진 긴 궤적을 합성한다.
Motion matching은 게임 애니메이션의 기법이다. 동작 DB에서 지금 발 상태·몸통 속도와 명령이 만드는 앞으로 1 s의 궤적에 가장 가까운 프레임을 최근접 탐색으로 골라, 거기서부터 재생한다.
둘째, 기술마다 동작 추종 교사를 BeyondMimic의 설정으로 학습한다. 교사는 골반의 전역 위치·속도와 0.7 m × 0.7 m 높이 스캔을 특권 관측으로 본다.
셋째, 교사 여럿을 학생 하나로 증류한다. 학생은 고유감각, 깊이 영상(카메라 30 Hz), 이산 2D 속도 명령만 본다. 증류 손실은 DAgger 손실과 PPO 손실의 가중합이다.
실물 G1은 1.25 m 벽(키의 96%)을 3.63 s에 올랐고, 0.4 m 장애물을 cat vault로 0.8 s 안에 넘었다(최고 3.41 m/s).
48–60 s 동안 장애물 여럿을 이어 넘었고, 주행 중에 사람이 장애물을 약 0.5 m 옮겨도 접근을 고쳐 끝까지 갔다. 학습 데이터에는 장애물이 하나인 궤적만 있었다.

**travplan에 주는 의미.** 가장 직접 옮길 것은 증류 손실의 일정이다. PHP는 DAgger 가중 $\lambda_D$를 학습 앞 절반 동안 1에서 0.1까지 선형으로 내리고, 그 뒤로는 0.1에 묶는다.
DAgger 항을 끝까지 남겨야 한다고 적는다. 일정이 끝난 뒤 DAgger를 빼고 RL만 돌리면 떨리는 부자연스러운 행동이 생겼다.
HT(이 소절)는 같은 자리의 KL 가중을 0으로 내렸다. TP-0066은 모방 가중 λ = 0.5를 고정했다(B.15.3). 그래서 B.16.7 2번의 판에 '하한 0.1로 내리는 λ'를 하나 더한다.
DAgger만으로 안 되는 이유도 travplan의 기록과 맞는다. 원문은 스텝별 모방 손실이 결과를 보지 않는다고 설명한다. 기준보다 몸통이 높아지는 행동과 낮아지는 행동이 같은 손실을 받아도, 장애물을 넘는 것은 높은 쪽뿐이다.
travplan에서도 경사로를 지나친 상태에서 시작한 DAgger(TP-0143)는 단독 성적을 올리지 못했고, RL 후학습(TP-0066)은 20/30을 26/30으로 올렸다. 이 해석이 curb_ramp에 맞는지는 확인하지 않았다.
둘째는 데이터의 접근 조건이다. 기술 직전 접근 거리를 최소·최대 둘로만 둔 판은 1 m/s · 76 cm에서 0.95가 0.62로 떨어졌다. 기술 클립만 따로 배운 판은 장애물 앞까지 걷고 멈췄다(2 m/s · 76 cm 0.07).
Planner D의 시연(TP-0073)도 경사로와 포트홀에 들어서는 거리와 속도를 고르게 덮는지 볼 만하다. PHP는 시간이나 걸음 수로 기술 시작을 외우지 못하게 접근 시간을 0.1–3 s에서 무작위로 뽑았다.
셋째, 위 층이 넘기는 것은 이산 2D 속도 명령뿐이고, 정책이 장애물을 보고 디딜지·오를지·넘을지를 고른다. VideoMimic과 같은 꼴이다. 저자들이 적은 한계는 좁은 시야와 짧은 거리의 카메라다. 빨리 달리면 장애물이 늦게 보여, 모호한 채로 기술을 골라야 한다.
travplan의 근거리 미관측 처리(`--unknown-near`, TP-0146)와 센서 배치 문서(H)가 같은 문제를 다룬다.

![PHP Fig. 1](https://arxiv.org/html/2602.15827v2/teaser_v2_compressed_1.png)
*그림 — PHP (Fig. 1): (a) 낮은 장애물을 cat vault로, 높은 장애물을 dash vault로 약 3 m/s에 넘는다. (b) 1.25 m 벽에 올라 굴러 내려온다. (c) speed vault. (d) 기술을 스스로 고르며 60초 동안 코스를 돈다. 출처: [arXiv:2602.15827](https://arxiv.org/abs/2602.15827)*

![PHP Fig. 2](https://arxiv.org/html/2602.15827v2/fig2_method.png)
*그림 — PHP (Fig. 2): 보행과 파쿠르 기술을 motion matching으로 이어 긴 궤적을 만들고(왼쪽), 기술마다 높이 지도를 보는 추종 교사를 학습하고(가운데 왼쪽), 깊이 영상과 속도 명령을 보는 학생 하나로 DAgger + RL 증류해(가운데 오른쪽) 실물에 바로 올린다(오른쪽). 출처: [arXiv:2602.15827](https://arxiv.org/abs/2602.15827)*

<details markdown="1">
<summary>자세히: PHP의 방법·수식·결과와 한계</summary>

**Motion matching이란.** 게임 애니메이션의 기법이다. 동작 DB에서 지금 상태와 명령에 가장 가까운 프레임을 최근접 탐색으로 골라 그 자리부터 재생한다.
Ubisoft의 Büttner·Clavet가 2015–2016년 발표로 알렸고(For Honor), Learned Motion Matching(Holden 외, SIGGRAPH 2020)이 DB와 탐색을 신경망 셋으로 대신했다.
로봇에서는 개 동작 캡처로 사족 보행 기준을 만들고 MPC로 따라간 Kang·Zimmermann·Coros(IROS 2021) 정도가 앞선 예다. PHP는 이것을 실행 중 제어기가 아니라 오프라인 데이터 생성기로 쓴다.

**특징과 탐색.** 프레임마다 몸통 좌표계에서 27차원 특징 $x_i$를 미리 계산한다.

| 항목 | 차원 | 내용 | 질의에서 얻는 곳 |
|---|---|---|---|
| 미래 몸통 궤적 | 12 | 0.33·0.67·1.0 s 뒤의 평면 위치와 방향 | 2D 속도 명령에 임계 감쇠 스프링을 건 값 |
| 발 상태 | 12 | 두 발의 위치와 선속도 | 지금 자세 |
| 몸통 속도 | 3 | 몸통 선속도 | 지금 자세 |

다음 프레임은 탐색 창 $C_t$ 안의 최근접이다. 탐색은 M 프레임마다, 또는 명령이 크게 바뀔 때 한다.

$$i^\star_t = \arg\min_{i \in C_t} \lVert \hat x_t - x_i \rVert_2$$

명령을 미래 궤적으로 바꾸는 식은 임계 감쇠 스프링의 닫힌 해다. 감쇠 $y$, 목표 $s_{goal}$, $j_0 = s_0 - s_{goal}$, $j_1 = \dot s_0 + y j_0$으로 둔다.
평면 위치는 스프링의 '위치'를 평면 속도로 두고 적분해 얻는다. 방향은 각도에 스프링을 바로 건다.

$$s(\tau) = e^{-y\tau}\,(j_0 + \tau j_1) + s_{goal}$$

재생 프레임을 바꾸는 순간의 자세 차이는 inertialization(Gears of War, 2018)으로 지운다. 전환 순간의 차이를 출력에 더한 뒤 같은 스프링으로 0까지 줄인다.

**기술에 들어가고 나오는 규칙.** 보행 중에는 $C_t$가 보행 DB 전체다. 기술 k로 들어갈 때는 $C_t$를 기술 직전 진입 창 $E_k = [s_k - H_k, s_k]$로 좁힌다. 뛰어넘기라면 도약 직전 몇 걸음이다.
진입한 뒤에는 탐색을 끄고 클립을 끝 프레임 $e_k$까지 그대로 재생한다. 접촉이 많은 사람 동작을 망가뜨리지 않으려는 것이다. $e_k$에서 다시 보행 DB를 탐색한다.
기술 클립마다 상자 지형을 손으로 맞춰 두고, 진입 프레임의 지형–몸통 상대 자세를 지금 몸통에 적용해 상자를 놓는다. 모든 기술이 보행을 거치므로 기술 쌍마다 전환 동작을 따로 찍을 필요가 없다.

**데이터 늘리기.** 명령 1·2 m/s × 방향 −90·−45·0·45·90°로 걷다가 기술에 들어가고, 끝나면 2 s 더 걷고 선다. 명령도 궤적과 함께 기록해 학생 학습에 쓴다.
기술 전 보행 시간을 0.1–3 s에서 고르게 뽑는다. 정책이 경과 시간이나 걸음 수로 기술 시작을 외우지 못하게 하려는 것이다. 접근 거리(예: 3.9 m와 4.8 m)가 바뀌면 다른 보폭을 골라 왼발·오른발 진입이 갈린다.
장애물은 폭을 필요한 최소에서 1.5 m까지, 나머지 치수를 ±5 cm, yaw를 ±45° 흔든다. 기준 동작과 상관없는 방해 상자도 곁에 놓는다. 모든 클립은 좌우 반전으로 하나 더 만든다.
동작 DB는 보행 495.5 s(0.8–3.5 m/s)와 기술 클립 몇 초씩이다. 기술은 1 m/s에서 디딤(36 cm)과 오르기(58·76·94 cm), 2 m/s에서 디딤·오르기(125 cm까지)·dash vault·speed vault, 3 m/s에서 cat vault 하나다(표 III).
공개 코드의 기술 목록은 더 넓다. climb 58/76/94/134, roll 78/90/136, hurdle, jump_35, drop_92 등이 있다(`motion_matching/skill_registry.py`).

![PHP Fig. 3](https://arxiv.org/html/2602.15827v2/var1.png)
*그림 — PHP (Fig. 3): (a) 접근 거리 3.9 m와 4.8 m에서 motion matching이 다른 보폭을 골라 진입 발이 갈린다. (b) 속도·방향·길이가 다른 보행 구간. (c) 장애물 자세와 모양 무작위화. 출처: [arXiv:2602.15827](https://arxiv.org/abs/2602.15827)*

**교사: 기술마다 동작 추종 RL.** 추종 설정은 BeyondMimic과 OmniRetarget을 따른다. 관측은 기준 관절 위치·속도, 기준 골반 자세 오차, 골반 선·각속도, 관절 위치·속도, 이전 행동과 0.7 m × 0.7 m 높이 스캔이다.
PHP는 여기에 골반 전역 위치·속도를 특권 관측으로 더했다. 기준 동작이 지형과 묶여 있어서, 작은 위치·시점 오차가 쌓이면 바로 실패하기 때문이다. 학생은 이 값을 깊이 영상에서 추론해야 한다.
보상(표 IV)은 몸 부위 위치·자세·선속도·각속도와 기준점(anchor) 위치·자세의 가우시안 추종 점수다. 가중은 모두 1.0이다. 정규화는 행동 변화(−0.1), 관절 한계(−10.0), 원치 않는 자기 접촉(−0.5)이다.
추종 오차가 0.5 m를 넘으면 끝낸다. 행동은 고정 배율로 정규화한 관절 PD 목표이고, 탐색이 어려워 BeyondMimic의 관절별 배율 대신 모든 교사에 1을 썼다. 망은 MLP [512, 256, 128], 학습률 1e-3이다.
실패가 잦은 구간을 시작점으로 더 뽑는 적응 표집은 필수였다. 없으면 높은 벽 교사가 의미 있는 행동으로 수렴하지 않았다.

**학생: 증류 손실과 일정.**

$$L = \lambda_{PPO} L_{PPO} + \lambda_D L_D, \qquad \lambda_{PPO} + \lambda_D = 1$$

$$\lambda_D(k) = \max\left(0.1,\ 1 - \frac{k}{K/2}\right)$$

초반의 PPO 기울기는 잡음이 커 증류를 망치므로 DAgger에서 PPO로 천천히 옮긴다. 부록 표 VI의 커리큘럼 끝은 10,000번째 반복이고, DAgger 손실은 MSE에 계수 10.0이다.
같은 일정으로 조기 종료 문턱도 0.5 m에서 1 m로 늦춘다. 좌우 대칭의 반대 다리로 넘는 것도 성공인데, 기준 궤적에서 멀어 종료되면 PPO의 보상 분산이 커지기 때문이다.
학생이 교사의 원래 종료 문턱을 넘었지만 늦춘 문턱 안에 있으면, 그 스텝에서는 교사 라벨을 믿지 않고 DAgger 손실을 끈다. 적응 학습률과 KL 기반 탐색 조절은 $\lambda_{PPO} > 0.1$일 때만 켠다.
적응 표집은 학생 학습에서는 껐다. 시뮬레이션에서 실패하지 않지만 떨리는 경계 클립을 덜 뽑게 되고, 그런 클립이 실물 격차를 키우기 때문이다. 대신 기술마다, 기술 안에서도 고르게 뽑는다.

**학생의 관측과 실물 맞추기.**

| 항목 | 값 |
|---|---|
| 고유감각 | 골반 중력 벡터·각속도, 관절 위치·속도, 이전 행동 |
| 깊이 | 58 × 87, 3층 CNN + 전역 평균 풀링으로 32차원. NVIDIA Warp로 렌더링. 실물 카메라 30 Hz |
| 명령 | 합성 때 기록한 2D 속도 명령 |
| 카메라 보정 | 실물과 시뮬레이션의 자기 몸 가림 영역이 겹치도록 외부 파라미터를 맞추고, 2.5 cm·2.5° 안에서 흔든다 |
| 깊이 잡음 | Parkour in the Wild식 잡음, 오프셋 ±3 cm, 표준편차 3 cm. 빠를 때 장애물을 흐리는 Gaussian blur는 뺐다 |
| 지연 | 관측 지연 60–80 ms |
| 망과 학습 | 학생 MLP [2048, 1024, 512, 256, 128], critic [512, 256, 128], 학습률 3e-4, 16,384 환경, 교사·학생 각 20,000 반복 |

**실물 결과.** 높은 벽 오르기는 사람 파쿠르 영상과 사건 시점(발 떼기, 끌어올리기, 다리 넘기기, 서기)이 거의 같았다. 0.4 m 높이·0.5 m 길이 장애물은 cat vault로 발을 뗀 뒤 0.8 s 안에 착지했고, 2 m 넘게 나아갔다(평균 2.53 m/s).
1.25 m 단에서 뛰어내릴 때는 하체를 굽혀 충격을 흡수했다. 실물은 시연 장면이고, 성공률은 적지 않았다.

![PHP Fig. 4](https://arxiv.org/html/2602.15827v2/134_compressed_v2.png)
*그림 — PHP (Fig. 4): 사람(위)과 G1(아래)의 1.25 m 벽 오르기를 같은 시점으로 비교했다. 로봇은 발을 뗀 뒤 3.63 s에 벽 위에 섰다. 출처: [arXiv:2602.15827](https://arxiv.org/abs/2602.15827)*

![PHP Fig. 5](https://arxiv.org/html/2602.15827v2/results3_compressed_v2.png)
*그림 — PHP (Fig. 5): (a) cat vault. (b) 1.25 m 단에서 착지. (c) 48초 코스 주행. 중간에 사람이 장애물을 옮겨도 접근을 고친다. 출처: [arXiv:2602.15827](https://arxiv.org/abs/2602.15827)*

**시뮬레이션 성공률(표 I·II).** 장애물 하나, yaw ±20°, 시작 거리 무작위(1 m/s는 1.5–3.0 m, 2 m/s는 3.0–4.5 m)다. 장애물 100개 × 5회로 과제마다 500회를 돌렸다. 성공은 장애물을 넘고 1.5 m 더 넘어지지 않고 가는 것이다.

| 판 | 1 m/s · 58 cm | 1 m/s · 76 cm | 2 m/s · 58 cm | 2 m/s · 76 cm |
|---|---|---|---|---|
| 속도 추종 RL(동작 데이터 없음, 특권 높이 지도) | 0.00 | 0.00 | 0.00 | 0.00 |
| 이어 붙이지 않은 동작 데이터 | 0.02 | 0.00 | 0.27 | 0.07 |
| 증류 없는 끝에서 끝 깊이 정책 | 0.07 | 0.08 | 0.19 | 0.14 |
| 접근 거리 최소·최대만 | 0.99 | 0.62 | 0.60 | 0.58 |
| 데이터 절반 | 0.95 | 0.32 | 0.85 | 0.81 |
| 환경 1/4 | 0.97 | 0.00 | 0.65 | 0.58 |
| 학생 3층 MLP | 0.99 | 0.02 | 0.89 | 0.81 |
| DAgger만 | 0.16 | 0.03 | 0.09 | 0.10 |
| DAgger + 생존 보상 RL | 1.00 | 0.90 | 0.91 | 0.84 |
| DAgger + 몸통 추종 보상 RL | 1.00 | 0.79 | 0.92 | 0.87 |
| PHP | 0.99–1.00 | 0.95 | 0.98–0.99 | 0.90–0.95 |

PHP 행이 범위인 것은 표 I과 표 II의 같은 조건 값이 다르기 때문이다(2 m/s · 76 cm가 0.95와 0.90). 원문은 차이를 설명하지 않는다.
속도 추종 RL은 Isaac Lab의 G1 험지 설정에 특권 높이 지도를 준 것이고, 36 cm 디딤은 1.00이었다. 발로만 디디고, 팔로 짚고 오르는 전략을 찾지 못했다.
이어 붙이지 않은 판은 장애물 앞까지 걷고 멈췄다. 보행 중에 장애물을 본 적이 없어 다음 기술을 준비하지 못한다. 데이터 절반은 남은 표본이 거리 범위 한쪽으로 쏠려 손 짚는 시점이 틀렸다.
DAgger만 쓴 학생은 76 cm에서 손은 제자리에 짚지만 몸통을 들어 올리는 짧고 큰 토크를 내지 못해 멈췄다. DAgger와 함께라면 RL 보상은 생존 보상만으로도 전신 추종 보상에 가까웠다. 원문은 RL이 세부 보상 설계보다 성공 신호로 일한다고 해석한다.
환경 수나 학생 망을 줄이면 어려운 과제가 떨어졌다. 원문은 처음부터 학습하는 RL과 달리 증류는 규모를 늘리는 만큼 좋아진다고 적는다.
AMP(adversarial motion prior) 기준선(MimicKit 구현)은 걷기와 속도 추종은 했지만 장애물은 대부분 넘지 못했다. 저자들은 조정을 다 해 보지 못했다며 비교 표에서 뺐다.

**한계와 비판.** 저자들이 적은 한계는 셋이다.
- 시야: 카메라가 좁고 가깝게만 본다. 빨리 달리면 장애물 모양이 늦게 보여 모호한 채로 기술을 골라야 한다.
- 의미 이해: 장면의 의미를 모른다. 언어 같은 조건을 넣으면 스타일과 다양성을 조절할 수 있을 것이라고 적는다.
- 손: 모서리와 봉을 잡을 손이 약해, 키보다 높은 오르기와 매달리기는 시험하지 못했다.

후속 연구 Light-Loco-Parkour(아래 토글)는 PHP의 기준 궤적을 오프라인에서 손으로 만든다고 지적한다. 앞에 장애물이 있으면 무엇이든 그쪽으로 끌려간다고도 적는다.
이 논문은 장애물 높이를 키로 나눈 값을 PHP 0.45–0.60, 자기 방법 0.83으로 비교했다. 로봇이 달라 직접 비교는 아니다.
기준 동작이 특정 상자 모양을 전제한다는 점은 PGMT가 다룬다. 지형이 기준과 다를 때 추종을 늦춘다.
정독하며 확인한 것도 둘이다. 위 층 명령은 '이산 2D 속도'라고만 적었고, 학습 격자 밖 명령의 시험은 없다. 시뮬레이션 비교는 모두 장애물 하나짜리 과제다.

**공개 코드(2026-10-12 확인).**

| 저장소 | 라이선스 | 내용 |
|---|---|---|
| [amazon-far/php_parkour](https://github.com/amazon-far/php_parkour) | Apache-2.0 | `motion_matching/`(Isaac Sim 없이 DB 생성·특징·기술 등록), `wbt_training/`(교사 학습, Warp 증류, 평가, ONNX 내보내기, MuJoCo sim2sim). 릴리스는 학습 동작 예시, motion matching 자산, 학생 ONNX 두 개(깊이 backbone, 학생)다. 교사 체크포인트와 `.pt`는 없다 |
| [amazon-far/holosoma](https://github.com/amazon-far/holosoma) | Apache-2.0 | Amazon FAR의 휴머노이드 RL 틀. 보행·전신 추종 학습(PPO, FastSAC; IsaacGym·IsaacSim·MJWarp), sim2sim·sim2real 추론, 상호작용 보존 리타기팅. G1과 Booster T1. PHP가 서브모듈로 고정한다 |
| [yhx1203/parkour_mjlab](https://github.com/yhx1203/parkour_mjlab) | 표기 없음 | 커뮤니티 mjlab 이식. 교사 다섯(보행, 낮은·높은 디딤, 낮은·높은 오르기)과 학생 하나를 공식 동작 데이터로 학습한다 |

`core/features.py`는 자신을 C++ 구현의 충실한 이식이라고 적는다. Holden의 Motion-Matching(MIT)으로 보이지만 확인하지 못했다.

</details>

<details markdown="1">
<summary>자세히: PHP의 계보와 2026년 후속 연구(연구 25편)</summary>

**PHP는 네 갈래가 만나는 자리에 있다.** 게임 애니메이션의 motion matching, 사람 동작 추종 RL, 사족 로봇의 인식 파쿠르 증류, 휴머노이드 인식 보행이다.
Semantic Scholar의 PHP 인용 목록(2026-10-12)은 53편이다. 후속 연구는 PHP의 오프라인 motion matching을 둘로 대체한다. 하나는 기준 동작을 생성 모델로 실행 중에 만드는 길이고(Generate·Track·Improve, PASSAGE, ETH 생성 + 추종), 다른 하나는 기준 동작 없이 정책 하나로 가는 길이다(Hiking in the Wild, Light-Loco-Parkour, Echo in the Steps).
Amazon FAR은 같은 증류 레시피(교사 여럿에서 깊이 학생 하나로, DAgger + RL)를 험지 보행(RPL)과 사다리(LadderMan)로 넓히고 있다.
==travplan에 가장 가까운 것은 Generate·Track·Improve다. 실행 중 생성기를 AWR로 미세 조정하는데, Planner D의 RL 후학습(TP-0066)과 같은 꼴이다.==

| 갈래 | 연도 | 연구 | 기관·로봇 | 핵심과 수치 | PHP와의 관계 |
|---|---|---|---|---|---|
| Motion matching | 2015–16 | Motion Matching(Büttner·Clavet, Nucl.ai 2015·GDC 2016 발표) | Ubisoft | 자세와 미래 궤적 특징으로 동작 캡처 DB를 최근접 탐색 | PHP 1단계의 원형. PHP는 오프라인 데이터 생성기로 쓴다 |
| Motion matching | 2020 | [Learned Motion Matching](https://github.com/orangeduck/Motion-Matching)(SIGGRAPH 2020) | Ubisoft La Forge | DB와 탐색을 망 셋으로 대신, 메모리 70배 감소(590 MB에서 8.5 MB) | 특징 정의의 참고문헌 |
| Motion matching | 2021 | Animal Gaits on Quadrupedal Robots Using Motion Matching(IROS 2021) | ETH CRL | 개 동작 캡처 motion matching + MPC 추종 | PHP 이전 로봇 적용의 거의 유일한 예 |
| Motion matching | 2025 | Environment-aware Motion Matching([arXiv:2510.22632](https://arxiv.org/abs/2510.22632), SIGGRAPH Asia 2025) | UPC Barcelona, 캐릭터 | 탐색 비용에 장애물·다른 에이전트 충돌을 넣음 | 매칭을 환경을 보며 실행 중에 돌릴 때의 출발점 |
| 동작 추종 | 2018 | DeepMimic([arXiv:1804.02717](https://arxiv.org/abs/1804.02717)) | UC Berkeley·UBC | 위상 색인 추종 보상 + 과제 보상 | 교사 보상의 원형 |
| 동작 추종 | 2021 | AMP([arXiv:2104.02180](https://arxiv.org/abs/2104.02180)) | UC Berkeley | 판별기를 스타일 보상으로, 전환은 탐색에 맡김 | PHP의 기준선. 장애물 대부분 실패 |
| 동작 추종 | 2025 | BeyondMimic(이 소절) | UC Berkeley·Stanford, G1 | 한 설정으로 동작별 조정 없는 추종 | 교사의 보상·종료·무작위화를 그대로 씀 |
| 동작 추종 | 2025 | OmniRetarget([arXiv:2509.26633](https://arxiv.org/abs/2509.26633), ICRA 2026) | Amazon FAR 외, G1 | 상호작용 메쉬 변형 최소화 + hard 기구학 제약으로 지형·물체를 지키는 리타기팅, 8시간 넘는 궤적 공개 | 사람 파쿠르 동작을 G1으로 옮긴 도구. 저자 셋이 PHP 공동 1저자 |
| 사족 파쿠르 | 2023 | ANYmal Parkour(B.14.2) | ETH, ANYmal D | 기술 정책 다섯 위에 기술·목표를 고르는 항법 정책, 최고 2 m/s | 명시적 기술 선택기를 PHP는 깊이로 고르는 암묵적 선택으로 바꿈 |
| 사족 파쿠르 | 2023 | Extreme Parkour(Controller 문서 F.6.2) | CMU, A1 | scandot 교사를 깊이 58 × 87 학생으로 DAgger, 0.5 m 오르기·0.8 m 틈 | 교사–학생 증류의 대표 예. 깊이 해상도가 PHP와 같다 |
| 사족 파쿠르 | 2025 | Parkour in the Wild(B.16.3) | ETH RSL·NVIDIA, ANYmal D | 전문가 아홉을 깊이 학생으로 DAgger 뒤 RL 미세 조정, 처음 본 스캔 지형 14.9%에서 94.9% | 가장 가까운 선행. PHP는 RL을 증류 뒤가 아니라 증류 중에 섞는다. 깊이 잡음 모델도 이것을 따른다 |
| 휴머노이드 인식 | 2024 | Humanoid Parkour Learning(이 소절) | 칭화대, H1 | 사람 동작 없이 깊이 학생, 0.42 m 단·0.8 m 틈 | PHP 이전 대표 휴머노이드 파쿠르. PHP는 사람 동작으로 1.25 m까지 높였다 |
| 휴머노이드 인식 | 2025 | Gallant(B.12.3) | Shanghai AI Lab, G1 | LiDAR 복셀을 z축으로 묶은 2D CNN, 머리 위·옆 장애물 | 인식 수단이 다르다(3D 복셀과 깊이 하나) |
| 휴머노이드 인식 | 2025 | DPL([arXiv:2510.07152](https://arxiv.org/abs/2510.07152), RA-L 2026) | — | 깊이에서 지형을 복원하는 cross-attention, 복원 오차 30% 넘게 감소 | 깊이 sim-to-real 격차를 다룬다. 파쿠르 기술은 없다 |
| 기술 잇기의 다른 길 | 2025 | PARC(B.16.1) | SFU·NVIDIA, 캐릭터 | 높이 지도 diffusion 생성기와 추종기를 번갈아 키움, 추종 성공 27%에서 68% | 학습한 생성기로 전환을 만드는 길. PHP는 데이터가 적을 때 품질이 떨어진다며 피했다 |
| 기술 잇기의 다른 길 | 2025 | Diffuse-CLoC([arXiv:2503.11801](https://arxiv.org/abs/2503.11801), SIGGRAPH 2025) | UC Berkeley·Stanford·RAI, 캐릭터 | 상태·행동을 함께 생성하고 유도, 장애물 뛰어넘기 71%(생성 + 추종 22%) | PHP 공동 1저자의 앞 연구. PHP는 인식과 함께 돌리는 재계획이 비싸다며 피했다 |
| 동시기 | 2026-01 | Hiking in the Wild([arXiv:2601.07718](https://arxiv.org/abs/2601.07718)) | 칭화대, G1 | 원시 깊이에서 관절 행동까지 한 단계 RL, 동작 기준·상태 추정기 없음, 최고 2.5 m/s | 같은 로봇·같은 깊이, 그러나 사람 동작 없이 |
| 동시기 | 2026-01 | Locomotion Beyond Feet([arXiv:2601.03607](https://arxiv.org/abs/2601.03607)) | Stanford, ToddlerBot | 손·무릎을 쓰는 동작, 지형별 추종 + 시각 기술 분류기 93.9% | 시니어 저자가 같다. 기술 선택을 별도 분류기가 한다 |
| 후속(인용) | 2026-02 | RPL([arXiv:2602.03002](https://arxiv.org/abs/2602.03002)) | Amazon FAR, G1 | 지형별 높이 지도 전문가를 여러 깊이 카메라의 transformer 학생으로, 20° 경사·25 cm 디딤돌 | 같은 그룹, 같은 증류 레시피를 험지 보행에 |
| 후속(인용) | 2026-04 | Motion Generation and Motion Tracking([arXiv:2604.17335](https://arxiv.org/abs/2604.17335)) | ETH RSL·Peng, G1 | 지형을 보는 diffusion 기준 생성 + 생성기를 고정한 채 추종기 미세 조정 | motion matching 자리를 지형 조건 생성기로 |
| 후속(인용) | 2026-06 | LadderMan([arXiv:2606.05873](https://arxiv.org/abs/2606.05873)) | Amazon FAR·UC Berkeley, G1 | 클립 하나에서 전문가 여럿, 모방 + RL 증류, 실물 사다리 셋에서 9/10·6/10·7/10 | PHP 레시피를 사다리로. 실물 성공률을 적었다 |
| 후속(인용) | 2026-08 | Light-Loco-Parkour([arXiv:2608.02653](https://arxiv.org/abs/2608.02653)) | Lightbot 0(90 cm) | 기술마다 시드 동작 하나로 키운 정책 하나, 60 cm 오르기 99.2%(시뮬레이션) | PHP를 가장 직접 비판한다 |
| 후속(인용) | 2026-09 | Generate, Track, Improve([arXiv:2609.31577](https://arxiv.org/abs/2609.31577)) | Caltech, G1 | 깊이를 보는 실행 중 flow matching 생성기 + RL 추종기, 생성기 AWR 미세 조정, 통과 +25%p | 기준 동작을 실행 중에 만드는 길. TP-0066과 같은 꼴 |
| 후속(인용) | 2026-09 | PASSAGE([arXiv:2609.18732](https://arxiv.org/abs/2609.18732)) | G1급, LiDAR | 장면에 맞춘 VR 캡처 100시간, 다층 높이 지도 위 flow matching 계획기, 6시간에서 100시간으로 48.1%에서 68.9% | 손으로 고른 클립 대신 데이터를 키우는 길 |
| 후속(인용) | 2026-09 | Echo in the Steps([arXiv:2609.28960](https://arxiv.org/abs/2609.28960)), PGMT([arXiv:2609.08511](https://arxiv.org/abs/2609.08511)) | 칭화대·G1 / G1 | 게이트 깊이 기억으로 성긴 디딤(92.7%) / 지형을 보는 범용 추종(37 cm까지) | Echo는 인용 목록에 있지만 본문 인용은 찾지 못했다. PGMT는 기준이 지형을 전제한다는 약점을 다룬다 |

후속 연구의 수치는 초록과 본문 요약에서 읽은 값이다. 소속을 확인하지 못한 곳은 비웠다.

</details>

**PASSAGE — 장면과 맞춘 사람 동작 100시간으로 flow matching 계획기를 학습하고, 지형을 보는 범용 추종기가 그것을 50 Hz로 실행해 G1이 넘고, 숙이고, 비집고 지나간다**([arXiv:2609.18732](https://arxiv.org/abs/2609.18732), Y. Ma·Z. Zeng·C. Peng(공동 1저자) 외, Galbot·칭화대·상하이 Qi Zhi 연구원 외, 교신 저자 Li Yi, 2026-09-16, [프로젝트 페이지](https://galaxygeneralrobotics.github.io/PASSAGE/)).
Click-and-Traverse(B.12.3)와 같은 연구진이 같은 문제를 다른 방법으로 다시 풀었다. Click-and-Traverse는 HumanoidPF 보상으로 장면별 전문가 RL을 학습해 하나로 증류했고, 다리 관절 12개만 움직였다.
PASSAGE는 보상을 손으로 짜는 대신 ==사람이 VR 안에서 장애물 장면을 직접 지나간 동작을 모은다.== 장면 1,500개, 약 100시간이고, 장애물 크기·회전을 바꿔 충돌이 없는 짝만 남기면 약 1,000시간이 된다.
층은 둘이다. flow matching 계획기가 6.25 Hz로 0.5 s(25프레임) 앞의 전신 기준 동작을 낸다. 지형을 보도록 미세 조정한 범용 추종기(ScaleBFM)가 50 Hz로 관절 29개의 잔차 목표를 낸다.
계획기는 목표 위치, 최근 동작 4프레임, 몸통 중심의 3층 높이 지도(31 × 61칸, 5 cm)만 본다. 넘기·숙이기·옆으로 비집기 같은 기술 이름표도, 기술 선택기도 없다.
시뮬레이션의 처음 보는 장면 150개(750 에피소드)에서 성공률 98.7 %, 접촉 없는 성공률 70.3 %였다. 공개된 Click-and-Traverse 정책을 그대로 돌리면 70.3 %와 14.0 %다.
실물은 Jetson AGX Orin 하나로 LiDAR 지도, 계획, 추종을 모두 돌렸고, 서로 다른 배치 50개를 한 번씩 지나 50/50 도달, 45/50 무접촉이었다.

![PASSAGE Fig. 2](https://galaxygeneralrobotics.github.io/PASSAGE/assets/images/PASSAGE_publish.webp)
*그림 — PASSAGE (Fig. 2): 01은 데이터다. 절차 생성 장면 1,500개에서 VR 모션 캡처로 100시간을 모으고, 장면 증강으로 1,000시간의 동작–장면 짝을 만들어 G1에 리타기팅한다. 02는 LiDAR 점군과 자세를 ROG-Map에 모아 3층 높이 지도를 만드는 인식이다. 03은 사전학습, RTC 미세 조정, RL 미세 조정의 세 단계로 학습하는 flow 계획기이고, 3층 지도·목표·직전 묶음을 받아 앞으로의 기준 동작을 낸다. 04는 1,000시간 동작으로 사전학습한 추종기를 3층 지도를 보도록 미세 조정한 것이다. 05는 실물의 넘기·숙이기·옆으로 지나기다. 출처: [PASSAGE 프로젝트 페이지](https://galaxygeneralrobotics.github.io/PASSAGE/), [arXiv:2609.18732](https://arxiv.org/abs/2609.18732)*

**travplan에 주는 의미.** ==Planner D와 같은 구조를 휴머노이드 규모로 키우고, 각 단계를 하나씩 뺀 결과를 냈다.== 지형을 보는 flow matching 계획기, 고정한 하위 층 아래에서의 계획기 RL 후학습, 높이 지도 입력이 모두 Planner D에 있다.
빼기 실험에서 접촉 없는 성공률이 크게 무너진 것은 셋이다. 직전 계획과 이어 붙이는 RTC를 빼면 24.5 %, RL 후학습을 빼면 26.4 %, 학습 때만 쓰는 퍼텐셜장 손실을 빼면 20.1 %였다(전체 70.3 %).
Planner D는 첫째를 후보 선택의 직전 계획 유지로, 둘째를 TP-0066으로 하고 있고, 셋째는 없다. 아래 토글의 넷째 항목에 옮길 방법을 적었다.

<details markdown="1">
<summary>자세히: 데이터 수집, 계획기의 손실·RTC·RL 후학습, 3층 지도, 결과, 관련 연구 비교, Planner D와 맞대 보기</summary>

![PASSAGE Fig. 1](assets/figs/passage_fig1.webp)
*그림 — PASSAGE (Fig. 1): 실물 G1의 네 장면이다. (a) 여러 노출을 겹친 사진으로, 나무 팔레트를 넘고, 블록 아치 밑으로 숙이고, 바퀴 달린 검은 가방 옆을 몸을 틀어 지난다. (b) 블록과 상자를 흩어 놓은 시험 장면에 지나간 자세를 겹쳤다. (c) 가구가 있는 거실에서 낮은 흰 막대를 넘는다. (d) 문 앞에 늘어진 커튼 밑으로 숙여 지난다. 모두 같은 계획기·추종기 한 쌍이고, 미리 만든 지도와 외부 계산 없이 돌았다. 출처: [arXiv:2609.18732](https://arxiv.org/abs/2609.18732)*

**데이터 수집.** ==장면을 먼저 만들고, 사람이 그 장면 안을 지나가게 해서 동작과 기하가 처음부터 짝을 이루게 한다.==
절차 생성기가 10 m 복도에 블록 장애물을 놓는다. 난이도 변수 여덟 개(앞뒤 단차, 옆 비켜남, 통로 길이와 폭, 천장 확률과 높이, 바닥 장애물 확률과 높이)를 섞어 바닥·옆·머리 위 제약을 만든다.
조작자는 관성 모션 캡처 옷(Noitom PN Link)과 VR 헤드셋을 쓰고, 아바타의 1인칭 시점으로 장면을 지나간다. 가상 몸이 장면에 닿으면 진동으로 알리고, 그 시연은 버린다.
G1(29자유도)에 리타기팅하고 장면도 같은 비율로 키우거나 줄여, 동작과 기하의 정렬을 지킨다. 충돌과 품질로 거른 뒤 19,310개 시퀀스(1,747만 프레임, 약 100시간)가 남았다.
동작과 장면을 따로 저장하므로, 장애물을 0.5–1.5배로 키우고 ±15° 돌린 변형 열 개를 MuJoCo 운동학 재생으로 검사해 충돌 없는 짝만 남긴다. 이렇게 약 1,000시간이 된다.

![PASSAGE Fig. 3](assets/figs/passage_fig3.webp)
*그림 — PASSAGE (Fig. 3): VR로 안내하는 장면 정합 모션 캡처다. 관성 모션 캡처 옷을 입은 조작자(오른쪽)가 회색 블록 기둥이 늘어선 절차 생성 장면을 지난다. 주황 테두리 안은 조작자가 헤드셋으로 보는 아바타의 1인칭 시점이다. 출처: [arXiv:2609.18732](https://arxiv.org/abs/2609.18732)*

**계획기의 입력과 출력.** 동작 한 프레임은 65차원이다. 뿌리 높이, 뿌리 좌표계로 본 중력(기울기만 담고 yaw는 뺀다), yaw만 맞춘 좌표계의 평면 속도와 yaw 각속도, 관절 29개의 각도와 각속도다.
절대 위치와 yaw를 상태에서 빼서, 계획이 지금 로봇 자세에 대해 상대적으로 표현된다. 실행할 때는 평면 속도와 yaw 각속도를 적분해 궤적을 복원하고, 마지막으로 잰 골반 자세에 다시 붙인다.
조건 $C$는 동작 이력 4프레임 $H$, 3층 높이 지도 $E \in \mathbb R^{3\times31\times61}$, 몸통 yaw 좌표계의 목표 $c_g$다.
망은 MotionBricks(B.16.1)의 transformer 규모를 빌렸다(16블록, 폭 1024). 지형은 CNN으로 231개 토큰이 되고, 이력·잡음 섞인 미래·flow 시각·목표와 함께 양방향 attention을 거친다.

**손실.** $t = 0$을 데이터, $t = 1$을 잡음으로 두는 흐름 정합이다.

$$ X_t = (1-t)\,\tilde Y + t\,\epsilon, \qquad u^\star = \epsilon - \tilde Y, \qquad \mathcal L_{\text{FM}} = \mathbb E\Big[\tfrac{1}{65H}\textstyle\sum_{j,k} \rho\big(v_{\theta,jk}(X_t, t; C) - u^\star_{jk}\big)\Big] $$

$\rho$는 smooth-L1이다. 여기에 한 스텝으로 되돌린 추정 $\hat Y = X_t - t\,v_\theta$를 미분 가능한 정기구학에 통과시켜 물리 정합 손실을 건다.

$$ \mathcal L_{\text{pre}} = \mathcal L_{\text{FM}} + 2\mathcal L_{\text{root}} + 2\mathcal L_{\text{jvel}} + 0.05\mathcal L_{\text{fd}} + 0.02\mathcal L_{\text{slide}} + 0.05\mathcal L_{\text{jerk}} + 5\mathcal L_{\text{box}} + \mathcal L_{\text{PF}} $$

$\mathcal L_{\text{box}}$는 몸의 점 여섯 개가 장애물 상자를 0.20 m 여유 안으로 파고들면 벌한다. $\mathcal L_{\text{PF}}$는 장면 SDF와 목표로 미리 계산한 HumanoidPF를 몸의 기준점 11개에서 읽는다.
기준점이 장애물에서 0.20 m 안이면 $(r_{\text{PF}} - d_{\text{sdf}})^2 / 2r_{\text{PF}}$로 밀어내고, 기준점이 퍼텐셜장의 안내 방향과 반대로 움직이면 벌한다.
==HumanoidPF는 학습 때만 쓰고, 계획기의 입력에도 실행 계산에도 들어가지 않는다.==

**RTC(real-time chunking).** 계획을 새로 뽑을 때마다 직전 계획과 끊기면, 장애물 옆에서 작은 기준 이동이 접촉이 된다. Soft RTC([arXiv:2605.25537](https://arxiv.org/abs/2605.25537))와 학습 시점 조건화(Black 외, [arXiv:2512.05964](https://arxiv.org/abs/2512.05964))를 따랐다.
지연 $d \in \{0,\dots,4\}$를 $p(d=k) \propto e^{-k}$로 뽑고, 토큰 $j$마다 잡음 수준을 다르게 준다.

$$ w_j(d) = \mathrm{clip}_{[0,1]}\Big(\frac{e_d - j + 1}{e_d - d + 1}\Big), \quad a_j = 1 - w_j(d), \quad \tau_j = a_j t, \quad X_{\tau,j} = (1-\tau_j)\tilde Y_j + \tau_j \epsilon_j $$

이미 실행이 정해진 앞 토큰은 깨끗하게, 경계 토큰은 조금 섞이게, 뒤 토큰은 보통의 flow matching으로 둔다. 실행 때는 직전 묶음의 아직 실행하지 않은 뒷부분을 앞 토큰 자리에 넣는다.
25프레임 가운데 앞 8프레임(0.16 s)을 실행하고 다시 계획한다. 이력 4프레임은 계획한 상태가 아니라 추종기가 실제로 낸 상태로 갱신한다.

**고정한 추종기 아래의 RL 후학습.** 추종기는 데이터셋 기준 동작으로만 학습하고 계획기 출력을 본 적이 없다. 그래서 두 층을 함께 학습하지 않고, 추종기를 고정한 채 실행 rollout으로 계획기만 PPO로 고친다.
ReinFlow(강화학습 문서 R.13)처럼 역방향 flow의 이산 스텝마다 학습하는 잡음을 넣어 가우시안 전이로 만든다. 그러면 정책 가능도를 계산할 수 있다.
보상은 50 Hz로 모든 장면과 행동에 하나다. 목표 쪽 방향·진척·도착·속도·정지 유지, 걸음새(한 발 지지, 번갈아 딛기), 행동 변화·발 미끄럼·두 발이 다 뜬 상태 벌점, 장애물 접촉 수와 손발–장애물 근접 벌점이다.
한 묶음이 추종기 8스텝을 맡으므로 이점(advantage)은 계획 경계에서 계산하고, 묶음 안의 전이가 그 이점을 함께 쓴다. 장면 16개, 클립 1,720개, 병렬 환경 128개로 1,000번 반복했다.

**추종기.** ScaleBFM([arXiv:2607.15163](https://arxiv.org/abs/2607.15163))은 고유감각–행동 토큰을 질의로, 기준 동작 토큰을 키·값으로 쓰는 cross-attention 추종기다. 별도의 1,000시간 모션 캡처로 사전학습했다.
PASSAGE는 구조를 바꾸지 않고 3층 지도를 CNN으로 읽은 지형 토큰 8개를 기준 토큰 뒤에 붙였다. 먼저 지형 인코더와 critic만 200번 학습하고, 이어 전체를 3,800번 PPO로 학습했다(RTX 4090 32장).
이때 지도는 시뮬레이터 기하에서 바로 광선 투사한 정답이다. 재구성 오차, 지도 지연, 칸 손상은 학습에 넣지 않았다.

**3층 높이 지도.** LiDAR 점군과 자세(Manifold Tech Odin 모듈)를 ROG-Map(인식 문서 A.2c)의 로봇 중심 3D 점유 격자에 모은다. 칸마다 세로 기둥에서 세 높이를 뽑는다.
맨 위 점유 면(top), 아래가 관측된 빈 공간으로 확인된 장애물 밑면(mid), 그 빈 공간 아래의 지지면(bot)이다. 밑면과 지지면의 틈이 0.05 m보다 작으면 세 층을 모두 맨 위 면으로 둔다.
==미관측 복셀은 절대 비어 있다고 보지 않는다.== 그래서 아래를 본 적 없는 밑면은 머리 위 틈으로 인정되지 않는다. 지지면이 없는 칸은 이웃 8칸의 최소 지지 높이로 채우지만, 점유 격자 자체는 고치지 않는다.
세 높이는 몸통 높이에서 뺀 아래 방향 깊이로 바꿔 ±3 m로 자른다. 지도는 20 Hz로 최신 자세에 맞춰 다시 표집한다.

![PASSAGE Fig. 4](assets/figs/passage_fig4.webp)
*그림 — PASSAGE (Fig. 4): 같은 3층 표현을 시뮬레이션(왼쪽)과 실물 LiDAR의 온라인 재구성(오른쪽)에서 그렸다. 왼쪽의 붉은 기둥은 아치형 장애물이고 바닥의 점은 지지면 칸이다. 오른쪽은 미리 만든 지도 없이 쌓은 점군 위에 G1과 바닥의 나무판, 블록 아치가 보인다. 출처: [arXiv:2609.18732](https://arxiv.org/abs/2609.18732)*

**결과(표 I, 시뮬레이션).** 시험 장면은 난이도 셋 × 50개이고, 장면마다 같은 출발–목표와 난수 seed로 5번 돈다(750 에피소드). 성공은 60 s 안에 목표 0.5 m 안에 들어가는 것이고, 무접촉 성공은 장애물 접촉이 한 번도 없어야 한다.

| 방법 | 성공 | 무접촉 성공 | 넘어짐 | 접촉 시간/거리(s/m) |
|---|---|---|---|---|
| Click-and-Traverse 공개 정책(재학습 없음) | 70.3 % | 14.0 % | 20.1 % | 0.319 |
| Zhang 외(B.16.3) 방식, 저자 재구현, 12시간 | 86.0 % | 19.2 % | 0.8 % | 0.568 |
| PASSAGE, 12시간(seed 3개 평균) | 90.0 % | 48.6 % | 1.6 % | 0.123 |
| RTC 뺌 | 92.7 % | 24.5 % | 3.1 % | 0.404 |
| RL 후학습 뺌 | 94.4 % | 26.4 % | 2.9 % | 0.199 |
| 추종기 지형 입력 뺌(기본 ScaleBFM) | 84.4 % | 18.4 % | 6.9 % | 0.252 |
| 퍼텐셜장 손실 뺌 | 84.8 % | 20.1 % | 2.5 % | 0.154 |
| **PASSAGE 최종(100시간 + 장면 증강)** | **98.7 %** | **70.3 %** | 0.9 % | **0.042** |

**데이터 규모.** 같은 구조, 같은 학습 예산, 같은 추종기에서 계획기 사전학습 데이터만 바꿔 seed 3개씩 학습했다.

| 사전학습 데이터 | 6시간 | 12시간 | 24시간 | 48시간 | 100시간 | 100시간 + 증강(1개) |
|---|---|---|---|---|---|---|
| 성공 | 84.3 ± 0.4 | 90.0 ± 0.5 | 92.3 ± 0.3 | 93.4 ± 0.7 | 96.4 ± 0.7 | 98.7 |
| 무접촉 성공 | 48.1 ± 0.7 | 48.6 ± 0.3 | 57.8 ± 0.5 | 64.3 ± 0.4 | 68.9 ± 0.4 | 70.3 |

![PASSAGE Fig. 5](https://galaxygeneralrobotics.github.io/PASSAGE/assets/images/Figs/ScalingCurve.webp)
*그림 — PASSAGE (Fig. 5): 가로축은 데이터 시간의 로그 눈금이고 세로축은 무접촉 성공률이다. 6–100시간의 점은 seed 3개의 평균이고, 1,000시간 점은 100시간을 1:10으로 장면 증강한 최종 모델 하나다. 출처: [PASSAGE 프로젝트 페이지](https://galaxygeneralrobotics.github.io/PASSAGE/), [arXiv:2609.18732](https://arxiv.org/abs/2609.18732)*

**실물(표 II).** 장면 종류마다 서로 다른 배치 10개를 한 번씩 돌았다. 넘기 10/10(무접촉 10), 숙이기 10/10(9), 옆으로 비집기 10/10(9), 넘으며 숙이기 10/10(9), 섞인 연속 장애물 10/10(8)이다.
도달은 넘어짐이나 안전 개입 없이 끝 구역에 들어간 것이고, 접촉은 사람이 영상을 보고 판정했다.

![PASSAGE Fig. 6](assets/figs/passage_fig6.webp)
*그림 — PASSAGE (Fig. 6): 왼쪽 두 장은 시뮬레이션이다. (a) 계단 밑 낮은 공간으로 숙여 들어가고, (b) 거실 바닥의 낮은 장애물을 넘는다. 오른쪽 여섯 장은 실물이고 연속 자세를 겹쳤다. (c) 나무판을 넘은 뒤 블록 아치 밑으로 숙인다. (d) 나무판을 연달아 넘는다. (e) 아치 밑에서 넘으며 동시에 숙인다. (f) 쌓인 블록 사이를 비집는다. (g) 빽빽한 장애물 사이를 이리저리 지난다. (h) 바닥에 쓰러진 다른 로봇을 넘는다. 출처: [arXiv:2609.18732](https://arxiv.org/abs/2609.18732)*

**읽는 법.**
- 시험 장면은 학습에 쓰지 않은 seed지만 같은 절차 생성기에서 나온다. Click-and-Traverse는 이 분포를 처음 보는 상태로 돌렸다. 저자도 이 비교를 "시스템 수준 전이 비교"라고 적는다.
- Zhang 외 방식은 저자 재구현이고, 시뮬레이터 장면 적재 제약 때문에 범용 추종기 대신 12시간 부분집합 전용 추종기를 썼다. 그래서 flow matching과 diffusion의 차이로 읽으면 안 된다(저자도 같은 말을 한다).
- 데이터 규모 표만 seed 3개이고, 빼기 실험과 최종 모델은 체크포인트 하나다. 장면 증강의 이득(무접촉 +1.3점)은 seed 표준편차의 세 배 남짓이지만 한 판의 값이다. 6시간에서 12시간으로의 변화는 저자도 seed 변동 안이라고 적었다.
- 최종 모델도 시뮬레이션 에피소드의 약 30 %에서 장애물에 닿는다. 실물에서 끝까지 남은 한계도 도달이 아니라 접촉이다(50번 중 5번).
- 실물에는 비교 대상이 없고, 배치마다 한 번씩이다. 계단, 단 오르기, 뛰어넘기는 데이터에 없다.
- 계획 시간(ms)과 ODE 적분 스텝 수는 적혀 있지 않다. 6.25 Hz는 계획 요청 주기다. 코드와 데이터 공개는 프로젝트 페이지에 없다(2026-10-15 확인).

**관련 연구와 비교.** ==장애물 사이를 지나는 휴머노이드 연구는 "무엇이 행동을 고르는가"로 갈린다.== 보상으로 고르게 하는 RL 정책, 기술 묶음을 이어 붙인 기준 궤적, 그리고 PASSAGE처럼 목표를 받아 동작을 생성하는 계획기다.
아래 표는 PASSAGE가 스스로 견준 연구와 이 문서에 이미 있는 가까운 연구를 나란히 놓았다. 각 칸은 논문 초록과 이 문서의 카드에서 확인한 것만 적었다(2026-10-16).

| 연구 | 데이터 | 행동을 고르는 것 | 인식 입력 | 계획과 실행 | 실물 | 코드 | 다룬 곳 |
|---|---|---|---|---|---|---|---|
| **PASSAGE**(2026-09) | VR 모션 캡처 100시간, 장면 1,500개(증강 1,000시간) | 목표 조건 flow 계획기 | 3층 높이 지도(LiDAR → 점유 격자) | 계획기 6.25 Hz → 범용 추종기 50 Hz. 추종기를 고정하고 계획기만 RL | G1, 배치 50개 | 공개 안 됨 | 이 카드 |
| Click-and-Traverse(CAT, 2026-01) | 사람 동작 없음. 장면 생성 + 보상 | HumanoidPF 보상으로 학습한 장면별 전문가를 증류한 정책 | 부위별 퍼텐셜장 방향 | 정책 하나. PASSAGE는 다리 관절 12개만 움직인다고 적음 | 실물 휴머노이드 | Apache-2.0 | B.12.3 |
| Gallant(2025-11) | 사람 동작 없음. RL | 보상으로 학습한 정책 하나 | LiDAR 복셀 격자(z축을 채널로 묶은 2D CNN) | 정책 하나 | 초록은 sim-to-real 일관성을 적는다. 실물 기체는 확인하지 못했다 | 공개(라이선스 표기 없음) | B.12.3 |
| RSL 동작 생성 + 동작 추종(2026-04) | 사람 동작 약 5분 → 지형 증강 약 1시간 | 지형을 보는 diffusion 생성기(2스텝) | 높이 스캔(elevation_mapping_cupy) | 생성기 0.25 s마다 → RL 추종기. 생성기를 고정하고 추종기를 미세 조정 | G1 | 확인하지 못했다 | B.16.3 |
| BeyondMimic(2025-08) | 사람 동작 약 2.5시간 | 잠재 diffusion + 생성 중 과제 비용 기울기 | 과제 비용(SDF 장애물 포함) | diffusion 약 20 ms, 추종 25 Hz | G1 | 추종 학습·C++ 추론만(MIT) | 이 소절 |
| VideoMimic(2025-05) | 휴대폰 영상에서 사람과 장면을 함께 복원 | 영상에서 증류한 정책 하나 | 11 × 11 높이 지도 + 목표 방향 | 정책 하나 | G1 | MIT | 이 소절 |
| PHP(2026-02) | 사람 파쿠르 동작을 motion matching으로 이은 기준 궤적 | 기술 이은 궤적을 따르는 전문가를 증류한 깊이 학생 | 깊이 영상 + 2D 속도 명령 | 정책 하나(DAgger + RL) | G1 | Apache-2.0 | 이 소절 |
| Light-Loco-Parkour(2026-08) | 동작 씨앗 하나를 장애물 기하에 맞춰 늘린 기준 | 보상으로 배운 기술 전환, 기술 이름표 없음 | 깊이 + 속도 명령 | 정책 하나 | 실내·실외 휴머노이드 | 확인하지 못했다 | 이 카드에서만 |
| Moving Through Clutter(2026-03) | VR 수집 348개 궤적, 장면 145개 | 정책이 아니라 데이터·벤치마크 | — | — | — | 공개(오픈소스라고 적음) | 이 카드에서만 |

[Light-Loco-Parkour](https://arxiv.org/abs/2608.02653)는 깊이 영상과 속도 명령만 보는 정책 하나가 걷기·오르기·내려서기·뛰어넘기를 스스로 고른다.
기준 동작도, 기술 이름표도, 실행 중 동작 생성기도 없다(초록). PASSAGE와 같은 문제를 "생성기 없이 한 정책으로" 푼 반대편 선택이다.
[Moving Through Clutter](https://arxiv.org/abs/2603.05993)는 PASSAGE의 VR 수집법을 먼저 낸 데이터 연구다. PASSAGE는 이것을 장면 145개에서 1,500개로, 약 2.3시간에서 100시간으로 키웠다(PASSAGE 본문의 수).

**생성기와 추종기를 맞추는 방향.** 두 층을 따로 학습하면 생성기가 낸 동작을 추종기가 그대로 따라가지 못한다. 이 틈을 어느 쪽을 고쳐 메우는지가 연구마다 다르다.

| 연구 | 고치는 쪽 | 신호 |
|---|---|---|
| RLPF([arXiv:2506.12769](https://arxiv.org/abs/2506.12769), 2025) | 생성기(텍스트 → 동작) | 물리 시뮬레이터에서 추종기가 실행해 본 실행 가능성 보상 |
| RSL 동작 생성 + 동작 추종(B.16.3) | 추종기 | 생성기를 고정한 폐루프 RL |
| GenTrack([arXiv:2608.01410](https://arxiv.org/abs/2608.01410), 2026) | 둘 다 번갈아 | 실행 결과로 생성기를 그룹 상대 정렬, 새 생성 동작으로 추종기 재학습 |
| **PASSAGE** | 생성기(계획기) | 추종기를 고정한 실행 rollout의 PPO(ReinFlow) |
| travplan TP-0066 | 생성기(Planner D) | Controller를 고정하고, 후보를 GT 지도에서 채점한 AWR |

RTC를 쓴 휴머노이드 VLA TANGO는 인식 문서 A.8에, ReinFlow는 강화학습 문서 R.13에 있다.

**Planner D와 맞대 보기.** 구성 요소를 하나씩 travplan 쪽에 놓으면, 빠진 것은 RTC식 조건화와 학습 때만 쓰는 기하 손실이다.

| PASSAGE | travplan | 위치 |
|---|---|---|
| flow 계획기: 0.5 s(25프레임) 전신 동작, 상태 65차원 | Planner D: 4 s(40스텝 × 0.1 s) body twist 변화율, 3차원 | `travplan/planners/learned/flow_model.py` |
| 조건: 3층 높이 지도 3 × 31 × 61, 목표, 이력 4프레임 | 조건: TravMap 크롭(64픽셀, 4채널), 경로 부목표, 현재 twist | 같은 파일의 `encoder`·`cond_mlp` |
| 시간 규약: $t = 0$이 데이터, $t = 1$이 잡음 | 반대로 $x_0$이 잡음, $x_1$이 데이터. Euler 10스텝 | `FlowPolicyConfig.sample_steps` |
| RTC: 직전 계획의 남은 부분을 생성 조건으로 | 직전 계획을 한 스텝 밀어 후보 16개와 경쟁(`keep_previous`) | `flow_planner.py`의 `SelectorConfig`, B.8.3 |
| 학습 때만 쓰는 HumanoidPF·상자 침투 손실 | 없음. 치명은 선택기의 벌점(10³)으로만 거른다 | `SelectorConfig.lethal_penalty` |
| 추종기를 고정한 계획기 RL(ReinFlow PPO) | Controller를 고정한 RL 후학습(GRPO식 이점 → AWR) | TP-0066, B.15.3 |
| 범용 추종기(ScaleBFM + 지형 토큰) | MPPI·NMPC Controller(둘 다 TravMap을 보며 로컬 회피) | `control/mppi/`, `control/acados_mpc/` |
| 계획기 폴백은 논문에 없다(실물 평가의 안전 개입은 사람) | Guidance 폴백 | TP-0078 |

**travplan에 주는 것.**
1. **계획 사이의 연속성을 먼저 잰다.** Planner D는 직전 계획을 한 스텝 밀어 후보에 넣고(`keep_previous`, B.8.3) 선택기가 고르게 한다. PASSAGE의 RTC는 직전 계획을 생성의 조건으로 넣는다.
   RTC를 빼면 접촉 시간이 약 10배였고, 인식 문서 A.8의 TANGO도 RTC를 빼자 장애물 장면 성공률이 43.75 %에서 10.94 %로 떨어졌다. Planner D에서도 연속한 두 계획의 겹치는 구간 거리를 벤치마크 지표로 먼저 재고, 그 값이 치명 실패와 함께 움직일 때 학습 시점 RTC를 후보로 올린다.
2. **고정한 하위 층 아래의 RL 후학습은 같은 방향이다.** TP-0066도 Controller(MPPI, pure pursuit)를 고정하고 Planner D만 고친다. 다른 점은 채점이다. TP-0066은 후보 16개를 GT 지도에서 채점하고(실행하지 않음), PASSAGE는 추종기가 실제로 실행한 결과로 보상을 준다.
   GT 지도 채점은 계획이 좋아 보여도 Controller가 그대로 따라가지 못하는 경우를 보지 못한다. 실행 기반 보상은 그 차이까지 본다. 계산이 rollout 수만큼 늘어나므로, 실행 기반 보상은 실패 장면에만 쓰는 판이 현실적이다.
3. **오버행은 3층 지도의 방식이 그대로 후보다.** "오버행 미표현"은 travplan이 적어 둔 알려진 한계다. PASSAGE는 점유 격자의 세로 기둥에서 맨 위 면, 아래가 확인된 밑면, 지지면의 세 높이를 뽑는다.
   ==미관측 복셀을 빈 공간으로 인정하지 않는 규칙==은 travplan의 미관측 칸 처리(TP-0031, TP-0044)와 같은 쪽이다. 배달로봇에서는 차단기, 낮은 나뭇가지, 차양 밑을 지날 수 있는지 가르는 데 쓴다. 다만 L1 매퍼(elevation_mapping_cupy)는 2.5D라 세로 기둥 정보가 없어, 이 표현을 쓰려면 3D 점유 격자가 따로 있어야 한다.
4. **학습 때만 쓰는 기하 손실.** 퍼텐셜장 손실을 빼면 무접촉 성공이 70.3 %에서 20.1 %로 떨어졌고, 실행 비용은 0이다.
   Planner D에서는 한 스텝 되돌린 추정 $\hat Y$의 웨이포인트에서 치명 셀 ESDF(TP-0071)를 읽어, 로봇 반경 안으로 들어가면 벌하는 항이 같은 꼴이다. 계획 시간(3.4 ms)은 그대로이고, 판정은 CLAUDE.md의 2층 짝 비교로 한다. BeyondMimic 카드의 유도 비용과 같은 장벽을 생성 때가 아니라 학습 때 쓰는 판이다.
5. **데이터 규모 곡선은 seed 셋으로 그린다.** PASSAGE는 데이터 양마다 seed 3개를 학습해 표준편차를 함께 적었고, 그 안의 차이는 차이로 보지 않았다. Planner D 시연 수(B.8.3의 첫 판 32,768개)를 늘릴지 정할 때 같은 절차를 쓴다.

</details>

**NEXUS — 운영자의 평지 동작을 깊이 영상 한 장으로 계단과 경사 위에 맞추는 전신 추종기**([arXiv:2609.39000](https://arxiv.org/abs/2609.39000), Miao·Wu·Shi·Xie·Han·X. Wang·W. Zhang·C. Bai·X. Li, TeleAI(China Telecom)·상하이교통대·홍콩대·저장대·γ-Robotics, 2026-09-30, 학회 게재는 확인하지 못했다; [프로젝트](https://nexus-humanoid.github.io/), [코드](https://github.com/Gamma-Robot/NEXUS) CC BY-NC 4.0, 2026-10-23 공개).
==원격조종하는 사람은 평지에 서 있고, 로봇은 깊이 영상 한 장을 보고 그 동작을 지형 위에 맞춘다.==
어려운 지형(15 cm 계단, 24.2° 경사)에서 성공률이 51.9 %로, 지형을 보지 않는 SONIC v1.1(31.76 %)보다 높다. 학습 지형(10 cm 계단, 16.7° 경사)보다 어려운 시험이다. 평지는 90.0 %로 SONIC v1.1(88.33 %)과 비슷하다(Fig. 4b).
데이터는 평지 동작을 지형 위 동작으로 자동 변환해 만든다. 손발 접촉을 판정하고, 하향 광선으로 구한 지형 높이로 골반을 올리거나 내린 뒤, 접촉 키프레임에서 팔다리 IK를 풀고 관통을 고친다. 고친 양은 PCHIP으로 시간 보간한다.
모든 동작과 지형에 설정 하나를 쓴다. 원천은 SEED·LaFAN1·AMASS·100STYLE이고, 적응 변형을 포함한 짝 데이터는 약 1,000시간이다.
교사는 특권 상태와 골반 기준 높이 지도(11 × 17, 코드 기준 1.6 m × 1.0 m, 0.1 m 간격)를 보고 PPO로 배운다.
학생은 평지 기준 동작 창(과거 6·현재·미래 6프레임, 120 ms 앞), 고유감각 이력 10프레임, 깊이 영상 32 × 18 한 장만 보고 DAgger로 교사를 따라 한다.
학습은 mjlab(MuJoCo)에서 H100 넷, GPU당 환경 16,384개로 했다. 실물 G1은 D435i와 Jetson Orin NX에서 50 Hz로 돌고, 미세 조정 없이 15 cm 계단, 60 cm 대 내려오기와 뛰어내리기, 약 30° 풀밭 경사를 지났다.

절제(표 II)는 보지 않은 이동 클립 415개 × 지형 4종 × 레벨 5, 모두 8,300회 시행이다. 성공률은 91.07 %였고, 시각을 빼면 87.77 %, 교사–학생 없이 PPO 하나로 배우면 90.96 %였다.
시각의 값은 어려운 두 레벨에서 커진다(78.10 대 70.51 %). 교사–학생은 성공률보다 추종 정확도를 올렸다(뿌리 위치 오차 19.60 대 31.95 cm).
지형 조건의 몸체 위치 오차(MPKPE)는 10.15 cm로, 비교한 추종기 가운데 가장 컸다(HoloMotion 8.83 cm). 저자는 이 값이 실패 전 구간만 평균한 것이라 일찍 실패한 추종기가 유리해진다고 설명한다.
한계는 위가 덮인 지형을 다루지 않는다는 것이다. 실물에서는 60 cm 대 내려오기와 옆돌기에서 일부 넘어졌다.

**travplan에 주는 의미.** NEXUS의 계약은 travplan의 Planner–Controller 분리와 같다. 위 층(운영자)은 지형을 모르는 명령을 내리고, 아래 층이 국소 인식으로 그 명령을 지형에 맞춘다.
가져올 것은 둘이다. 하나는 정답 지도를 보는 교사가 배포 관측만 보는 학생을 가르치는 구성이다. travplan에서는 L0의 참값 TravMap이 교사, L1 belief 지도가 학생 자리에 온다(B.16.7의 1번).
다른 하나는 실패율이 높은 50프레임 구간을 더 자주 뽑는 표집이다(B.16.7의 4번). 평가에서는 실패 전 구간만 평균한 오차가 일찍 실패한 쪽을 유리하게 만든다는 점을 기억한다. 오차는 성공률과 함께 읽는다.
가져올 수 없는 것도 있다. 다리 접촉 IK와 전신 자세 보상은 스워브 로봇에 맞지 않는다. 코드는 CC BY-NC 4.0이라 상업 배달로봇에 쓸 수 없다.
주행 관점의 비교(위 층이 무엇을 넘기는가, 원격조종 기록을 시연으로 쓰기)와 실물 배포 그림은 B.16.8에 있다.

![NEXUS Fig. 2](https://arxiv.org/html/2609.39000v1/overview.png)
*그림 — NEXUS (Fig. 2): (a) 접촉 판정, 골반 조정, 관통 보정을 단 IK, 키프레임 보간으로 평지 동작의 지형 짝을 만든다. (b) 특권 PPO 교사가 DAgger로 학생을 가르친다. (c) 깊이 영상으로 원격조종을 미세 조정 없이 배포한다. 출처: [arXiv:2609.39000](https://arxiv.org/abs/2609.39000)*

![NEXUS Fig. 4](assets/figs/nexus_fig4.webp)
*그림 — NEXUS (Fig. 4): 공개 체크포인트가 있는 추종기 넷과의 비교. (b) 지형 적응에서 어려운 지형 성공률은 NEXUS 51.9 %, SONIC v1.1 31.76 %, HoloMotion 30.46 %다. (c) 지형 조건의 MPKPE는 NEXUS가 10.15 cm로 가장 크다. 원본은 SVG라 래스터로 바꿨다. 출처: [arXiv:2609.39000](https://arxiv.org/abs/2609.39000)*

<details markdown="1">
<summary>자세히: NEXUS의 방법과 수식</summary>

**정책.** 정책은 평지 기준 동작, 고유감각, 외부 관측을 받아 관절 PD 목표의 오프셋을 낸다(식 1, 15).

$$ \mathbf a_t = \pi\big(\mathbf m^{\mathrm{flat}}_t,\ \mathbf o^{\mathrm{prop}}_t,\ \mathbf o^{\mathrm{ext}}_t\big), \qquad \mathbf q^{\mathrm{des}}_t = \mathbf q^0 + \mathbf s \odot \mathbf a_t $$

**골반 조정.** 접촉한 손발 $i$마다 지형 높이 $d_{t,i} = h(x_{t,i}, y_{t,i})$를 구하고, 절댓값이 가장 큰 것으로 골반을 옮긴다(식 3). 계단 위 한 발이 가장 큰 차이를 만들면 그 발에 맞춰 몸 전체를 올린다.

$$ \Delta z_t = d_{t, i^\star_t}, \qquad i^\star_t = \arg\max_i\ \lvert d_{t,i} \rvert $$

**키프레임 IK.** 팔다리 하나의 관절 넷을 다음으로 푼다(식 4). 셋째 항이 원래 평지 자세에서 너무 멀어지지 않게 묶는다.

$$ \min_{\mathbf q_\ell}\ \lVert \mathbf f_m(\mathbf q_\ell) - \hat{\mathbf p}_m \rVert^2 + \lVert \mathbf f_e(\mathbf q_\ell) - \hat{\mathbf p}_e \rVert^2 + \lambda^2 \lVert \mathbf q_\ell - \mathbf q^{\mathrm{flat}}_\ell \rVert^2, \qquad \lambda = 0.08 $$

**보간.** 키프레임 보정을 PCHIP으로 잇고 평지 동작에 더한다(식 5–7). 수평 위치와 방향은 원래 값을 두므로, 두 동작은 프레임 단위로 맞는다.

**학습.** 교사 MLP는 2048-2048-1024-1024-512-512, 학생은 깊이 CNN 3층(32/32/64 채널, global max pool) 뒤 MLP 1024-1024-512-512-256이다. 보상은 추종, 접촉 시점(가중 5.0), 접촉 높이 차, 발바닥 지지(−1.0), 정규화, 생존(3.0)이다(표 IV).
지면 기준 골반 높이 오차나 골반 기준 손발 높이 오차가 0.25 m를 넘으면 에피소드를 끝낸다(식 13). 실패율이 높은 50프레임 구간을 더 자주 뽑고 균등 추출 0.1을 섞는다. 학습 지형은 평지, 경사(기울기 0.30), 계단(높이 10 cm, 디딤판 30 cm)이다.

**적응 품질(표 I, 55동작 × 16지형).** 손 접촉이 없는 동작의 접촉 유지는 79.12 %로 TCRS(29.63 %)보다 높고, 생성은 4.88배 빠르다. 대신 관통은 0.814 cm로 TCRS(0.606 cm)보다 조금 크다.

**코드.** 저장소에는 동작 적응 패키지, 학습 파이프라인, G1용 ONNX 체크포인트가 있다. sim-to-sim과 실물 배포 코드는 아직 없다(README의 Release Status, 2026-10-23).

</details>

**Boston Dynamics·RAI Institute의 Atlas RL(ZEST)은 B.16.4에 있다.** 모션 캡처·영상·애니메이션을 RL로 따라 해 Atlas·G1·Spot에 바로 올렸고, 방법은 이 소절의 동작 추종과 같은 갈래다.
1저자 Jean-Pierre Sleiman의 이력은 B.16.3에 있다.

**Unitree H1·G1.** 이 소절 연구 대부분의 실험 로봇이다([G1 공식 사양](https://www.unitree.com/g1/), [H1 공식 사양](https://www.unitree.com/h1/)).
H2O·OmniH2O·HumanPlus·Humanoid Parkour·ExBody는 H1을 썼다. ASAP·BeyondMimic·ExBody2·VideoMimic·AMO·GMT·PASSAGE와 ZEST의 일부 동작은 G1을 썼다.
공식 사양은 H1이 키 약 180 cm·약 47 kg, G1이 1.32 m·약 35 kg이다. 논문마다 적은 값이 조금씩 다르다(ExBody는 H1을 약 51.5 kg, ASAP은 G1을 1.35 m로 적는다).
공개 학습 코드(unitree_rl_gym, unitree_rl_lab)는 B.16.5의 Unitree 카드에, 센서와 인식은 인식 문서 A.8의 비교 표에 있다. Playground의 휴머노이드(TP-0135)도 G1급을 본뜬다.

**위 층이 넘기는 것.** 이 소절의 정책이 위 층에서 받는 것을 나란히 두면 이렇다. 시간 순서로 보면 속도 목표에서 위치 목표와 비용으로 옮겨 간다. travplan 벤치마크의 행은 B.14.2 끝의 표에 있다.

| 연구(로봇) | 위 층이 넘기는 것 | 갱신 | 아래 층의 출력 |
|---|---|---|---|
| HT(Digit) | 몸통 속도 명령(전진·옆·회전) | 정책 50 Hz | 관절 16개 PD 목표 + 다리 8개 PD 이득 |
| OmniH2O(H1) | 머리와 두 손 세 점의 위치(VR·RGB·언어·GPT-4o·Diffusion Policy가 냄) | 정책 50 Hz | 관절 목표 |
| HumanPlus(H1) | 상위 정책의 목표 자세 50개 묶음 | 상위 25 Hz, 하위 50 Hz | 몸 관절 19개 목표 |
| Agility 전신 제어 기반 모델(Digit) | 손과 몸통의 자유 공간 위치·자세 | 확인하지 못했다 | 전신 관절 명령 |
| VideoMimic(G1) | 목표 방향(국소 x·y 오프셋과 yaw), 몸통 둘레 11 × 11 높이 지도 | 정책 50 Hz | 관절 목표 |
| PHP(G1) | 이산 2D 속도 명령(학습은 1·2 m/s × 방향 다섯), 깊이 영상 | 깊이 카메라 30 Hz. 정책 주기는 확인하지 못했다 | 관절 PD 목표 |
| HumanX(G1) | 없음(NEP 모드), 또는 모션 캡처의 물체·사람 자세 | 정책 100 Hz, PD 1 kHz | 관절 PD 목표 |
| BeyondMimic(G1) | 과제 비용(조이스틱 속도·경유점·SDF 장애물)의 기울기 | diffusion 약 20 ms(비동기), 추종 25 Hz | 디코더가 잠재를 관절 목표로 |
| PASSAGE(G1) | flow 계획기가 낸 0.5 s 전신 기준 동작(링크 14개 자세)과 3층 높이 지도. 계획기는 목표 위치만 받는다 | 계획 6.25 Hz, 추종 50 Hz | 관절 29개 잔차 목표 |
| GR00T 분리형 WBC(G1, Controller 문서 F.8) | `navigate_cmd`(vx, vy, ωz) | 50 Hz | 다리 12 + 허리 3 관절 목표 |
| travplan `TinyPolicy`(TP-0128) | 경로 앞 네 점(0.5·1·2·3 m), 남은 경로 길이, 앞쪽 belief cost 7 × 5칸 | 정책은 매 스텝(0.1 s). 경로는 학습 때 고정(B.14.2), Playground에서는 1 s마다 다시 계획 | body twist |

**사람.** 휴머노이드 계열은 몇몇 연구실의 지도교수와 박사과정이 끌었고, 여럿이 이미 회사로 옮겼다. 소속은 공식 페이지나 회사 글에 적힌 것만 적었다(2026-10-07 확인).

| 사람 | 이 소절에서 남긴 것 | 지금 소속 |
|---|---|---|
| Koushil Sreenath | HT·NTP 공저, Cassie RL·Berkeley Humanoid·BeyondMimic 지도 | UC Berkeley 기계공학과 부교수, Hybrid Robotics(연구실 페이지) |
| Jitendra Malik, Trevor Darrell | HT·NTP·HT-2·VideoMimic 공저 | 논문 소속은 UC Berkeley다. 다른 겸직은 확인하지 못했다 |
| Ilija Radosavovic | HT 공동 1저자(알파벳 순), NTP·HT-2 1저자 | 확인하지 못했다 |
| Qiayuan Liao | Berkeley Humanoid·BeyondMimic 1저자 | UC Berkeley 박사과정(Sreenath·Abbeel 지도). Boston Dynamics 인턴 때 전기 Atlas의 RL 제어를 했다고 적는다(개인 페이지) |
| Guanya Shi | H2O·OmniH2O·ASAP 지도 | CMU Robotics Institute 조교수, LeCAR Lab. Amazon의 Frontier AI & Robotics(FAR) 팀 Amazon Scholar(개인 페이지) |
| Tairan He | H2O·OmniH2O·ASAP 1저자, HOVER(B.16.1) 1저자 | OpenAI Member of Technical Staff. CMU 박사이고 NVIDIA GEAR에서 2년 인턴을 했다(개인 페이지) |
| Zipeng Fu | HumanPlus 공동 1저자 | Reward AI 공동 창업자·CEO(개인 페이지) |
| Hang Zhao, Ziwen Zhuang | Humanoid Parkour 교신 저자와 1저자 | Zhao는 칭화대 교차정보연구원(IIIS) 조교수(MARS Lab)이고 Galaxea 공동 창업자다. Zhuang은 같은 곳 박사과정이다(개인 페이지) |
| Xiaolong Wang, Xuxin Cheng | ExBody·ExBody2·AMO·GMT 지도, ExBody 1저자 | Wang은 Meta Superintelligence Labs 연구 디렉터이고 UC San Diego 부교수다. Cheng은 Meta 연구원이다. 둘이 공동 창업한 ARI(Assured Robot Intelligence)는 Meta에 인수됐다(개인 페이지) |
| Jonathan Hurst, Alan Fern | Oregon State Cassie RL(Siekmann 외) 공저 | Hurst는 Agility 공동 창업자·Chief Robot Officer이고, OSU 교수이자 OSU Robotics Institute 공동 설립자다(회사 소개). Fern은 OSU Dynamic Robotics and AI Lab 공동 책임자다(Agility 2025-08 글) |

#### B.16.7 travplan이 가져올 순서

**여섯 소절에서 travplan이 가져올 것을 바로 쓸 수 있는 순서로 놓으면 열이다.** 앞의 여섯은 지금 저장소의 코드와 기록으로 시작할 수 있다.
뒤의 넷은 배치 plant, 새 학습 루프, 스텝별 기록, 실물 주행 가운데 하나가 먼저 있어야 한다. 모두 travplan에서 아직 시험하지 않았고, 항목마다 적은 기대 효과는 가설이다.
판정은 seed 10개 × 난수 오프셋 3판의 짝 비교(B.15.2)로 하고, 치명이 하나라도 늘면 채택하지 않는다.
curb_ramp 레벨 3에서는 학습 쪽 네 시도가 RL 후학습 1단계를 넘지 못했다(B.15.6). 그래서 학습 절차를 바꾸는 2–4번은 그 장면 하나보다 레벨 3 네 지형과 plant 조건에서 잰다.

1. **Planner D를 배포 때의 지도로 배우게 한다(Resilient Legged Local Navigation, B.16.3; 자기 중심 깊이 보행, B.16.5; 시각 축구, B.16.2).** 지금 Planner D의 시연은 참값 높이로 만든 지도를 보고, 그 가운데 절반쯤에만 원판 모양의 미관측 구역을 1–3개 뚫는다. DAgger 라벨도 참값 지도에서 만든다.
   L1 매퍼가 만드는 지도 오차는 어느 학습 단계에도 없다. Resilient 논문에서 가시도 100%로 학습한 정책은 장애물이 보이지 않는 시험에서 33.3%로 무너졌다.
   Planner D를 L1 belief로 다시 배우는 TP-0055에서는 자기 중심 깊이 보행의 두 단계처럼 교사(Guidance + MPPI)가 참값 지도를 보고, 학생은 belief만 본다. critic을 넣는다면 참값 지도와 plant 상태는 critic에만 준다(시각 축구의 비대칭 critic).
   평가에는 belief에서 포트홀 일부를 지워 가시도를 0·50·100%로 나눈 장면을 더한다. 가설은 L1 조건에서 Planner D 단독의 실패가 준다는 것이다.
2. **RL 후학습의 목적식을 바꾼다(HT·HT-2·PHP, B.16.6; OP3 축구, B.16.2; DoorMan, B.16.1; SMPC 시연 + 희소 보상 RL, B.16.4).** TP-0066은 모방 손실 가중 λ를 0.5로 고정했고 바꿔 보지 않았다(B.15.3).
   HT는 교사 KL 가중을 학습 절반쯤에 0으로 내렸고, OP3 축구는 예측 가치가 문턱을 넘으면 가중을 스스로 내렸다. HT-2는 모방 항 없이 사전학습 가중치에서 낮은 학습률과 작은 탐색 잡음으로 시작했다.
   PHP는 DAgger 가중을 학습 절반까지 내리되 0.1에서 멈췄고, 모방 항을 빼면 행동이 떨렸다고 적는다.
   그래서 네 판(고정 λ, 절반에 0으로 내리는 λ, 절반에 0.1로 내리는 λ, 모방 항 없이 낮은 학습률)을 짝 비교한다. SMPC 시연 논문도 시연을 성공률 10%에서 뺐고, 오래 남기면 학습이 느려졌다.
   이점도 바꿀 수 있다. 지금 이점은 한 계획 시점에서 뽑은 후보(4 s 개루프 rollout)를 그 자리에서 채점한 값이다. DoorMan은 에피소드 성공 여부의 GRPO로 학생을 50–70%에서 80.8–85.8%로 올렸다.
   같은 지형과 시작 상태에서 Planner D 표본을 끝까지 굴려 치명 없는 도달로 이점을 매기는 판이다. 가설은 RL 단독(26/30, 판정 기준 27/30)이 폴백 없이 판정을 넘는 것이다.
3. **Controller가 실행해 낸 Planner D 표본을 시연에 더한다(PARC, B.16.1; H2O·ExBody2, B.16.6).** PARC는 생성기 표본 가운데 추종기가 끝까지 따라간 동작만 데이터에 더했다. 반복 1에서 4로 가며 추종 성공 비율이 27%에서 68%로 올랐다.
   거르지 않은 표본을 넣은 생성기는 관절 저크가 원본 최대를 넘는 프레임이 18.7%로, 거른 쪽(4.4%)보다 많았다.
   travplan으로 옮기면 RL 후학습 rollout에서 치명 없이 도달한 Planner D 실행 궤적을 시연에 더하는 판이다. B.8.3이 적은 단일 모드 교사(Guidance + MPPI)의 공백을 Planner D 자신의 여러 모드로 채운다.
   시연을 거르는 기준의 후보는 둘이다. H2O식으로는 plant에서 MPPI가 따라간 것만 남기고(TP-0149), ExBody2식으로는 기본 Planner D의 치명 표본 비율로 거른다(TP-0074). 가설은 시연에 없던 갈래가 들어와 단독 성적이 오르는 것이다.
4. **지형 표집을 실패율로 정한다(BeyondMimic·Humanoid Parkour·PHP, B.16.6; ZEST, B.16.4; Rapid Locomotion, B.16.5; Parkour in the Wild, B.16.3).** RL 후학습(TP-0066)과 시연 수집(TP-0073)은 레벨 0–3을 고르게 뽑는다.
   BeyondMimic은 1 s 구간별 실패율의 지수 이동 평균으로 시작 위상을 뽑았고, 이것이 없으면 네 동작 가운데 셋이 어려운 구간을 풀지 못했다.
   Rapid Locomotion의 격자 커리큘럼은 (시나리오, 레벨) 칸을 도달률 문턱으로 넓히는 규칙으로 옮길 수 있다(Controller 문서 F.6.1). 새 지형을 더할 때는 Parkour in the Wild처럼 모든 지형과 함께 다시 미세 조정한다.
   PHP는 실패율 표집을 교사 학습에만 쓰고 학생 증류에서는 껐다. 실패하지 않지만 떨리는 경계 표본을 덜 뽑게 되기 때문이다. Planner D를 증류하는 단계에서는 고른 표집을 남긴다.
   TP-0138의 두 판(curb_ramp만, 모든 지형)은 둘 다 26/30이라 이 처방을 가르지 못했다(B.15.5). 가설은 같은 rollout 예산에서 드문 실패 장면이 더 자주 학습된다는 것이다.
5. **무작위화 범위는 재고 나서 고른다(DrEureka, B.16.1; Tan 2018, B.16.2; Berkeley Humanoid, B.16.6).** DrEureka의 RAPP는 정책을 파라미터 하나만 바꾼 시뮬레이션에서 굴려, 아직 성공하는 값의 범위를 잰다.
   travplan에서는 `planner_df+mppi_plant_lag`를 레벨 0에서 plant 지연이나 미끄럼비 하나만 바꿔 가며 굴린다. 치명 없이 도달하는 값의 최솟값과 최댓값이 그 범위다.
   RL 후학습(TP-0066)과 L0 지연·자기 위치 잡음(TP-0032)의 무작위화는 그 안에서 고르고, 범위 전체를 쓰지 않는다. RAPP 범위 전체를 쓴 DrEureka 구성은 1.43 m/s로, RAPP 안에서 고른 구성의 평균 1.66 m/s보다 느렸다.
   Tan 2018과 Berkeley Humanoid도 잴 수 있는 값은 실측 근처로 좁게 흔들었다. 가설은 범위를 잰 무작위화가 레벨 0 성적을 지키면서 plant 조건의 치명을 늘리지 않는 것이다.
6. **도달 수가 포화된 조건에 시간 점수를 더한다(Barkour, B.16.2; Spot RL 보행, B.16.4).** 레벨 0 벤치마크는 12/12로 포화돼 스택을 가르지 못한다.
   Barkour처럼 허용 시간을 Guidance 경로 길이를 보도 목표 속도로 나눈 값으로 두고, 도달하지 못하면 0점, 도달하면 초과 1초마다 깎는다. 지표 확장 TP-0038의 후보다.
   치명 셀 진입은 점수와 섞지 않고 지금처럼 따로 거는 게이트로 둔다. 시간 점수의 잡음 바닥도 난수 오프셋을 바꾼 짝 비교로 잰다.
   Boston Dynamics가 Spot RL 정책을 출하할 때 쓴 '새 장면은 낫고 기존 수백 장면은 그대로'도 같은 판정이다. 가설은 시간 점수가 레벨 0에서도 스택의 차이를 드러낸다는 것이다.
7. **예측 모델 계층(TP-0124)을 재는 순서를 정한다(Sumo, B.16.4; ASAP, B.16.6; RWM, B.16.3).** 먼저 Sumo식 상한 한 줄을 더한다. 시뮬의 스워브 plant를 배치로 rollout에 넣고, 참값 지형과 belief 지도에서 따로 잰다.
   belief 위에서는 plant에 가까운 모델이 진행을 막을 수 있다(`mppi_plant` 189/360, MPC 문서 M.3.22). 학습 층의 첫 후보는 ASAP식 명령 쪽 보정 $u' = u + \Delta(x, u)$다.
   후보는 폐루프 벤치마크 전에 plant 기록을 0.5·1·2·4 s 동안 개루프로 재생한 오차로 거른다. ASAP 표 III에서는 0.25 s에서 방법 차이가 작았고 1.0 s에서 갈렸다.
   학습 FDM(TP-0126)은 RWM처럼 예측을 다시 넣는 여러 스텝 손실로 학습한다. 가설은 1차 지연 근사(TP-0150)와 상한 사이의 차이가 학습 층이 메울 몫을 정한다는 것이다.
8. **학습 Controller는 고정한 Planner D 위에서 키운다(동작 생성 + 동작 추종 휴머노이드·BDX, B.16.3; HOVER, B.16.1; LMPC, B.16.2).** `TinyPolicy`(TP-0128)는 지금 GT 지도의 Dijkstra 경로로 배웠다.
   저장소 벤치마크에서 `guidance+tiny`는 8/12로, `guidance+mppi`의 12/12에 못 미친다(Controller 문서 E.12). RSL 논문처럼 Planner D를 고정하고 그 출력의 잡음과 끊김을 그대로 보여 주며 학습한다.
   BDX처럼 Planner D가 낼 수 있는 기준 궤적 전체를 학습 분포로 덮고, 조건이 넓으면 LMPC처럼 오프라인 회귀 대신 DAgger로 덮는다.
   HOVER식 마스크로 도달 시각 채널을 확률 0.5로 가리면 한 정책이 Guidance 폴백의 경로 모드와 Planner D의 시간 모드를 함께 받는다.
   기본 Controller는 MPPI로 남긴다. Sumo 그림 4에서 같은 하위 정책 위의 학습 상위 정책은 상자 밖 물체에서 무너졌고, 실행 중 계획은 모델과 비용만 바꿔 넘어갔다. 가설은 이렇게 학습한 TinyPolicy가 8/12를 넘는 것이다.
9. **폴백을 학습한 감시로 켠다(ABS, B.16.5; Safe RL, B.16.2; FLD, B.16.3).** Guidance 폴백(TP-0078)은 손으로 정한 규칙이다. 새 표본의 치명 비율이 0.9 이상인 계획이 3번 이어지면 Guidance 경로를 20번 동안 후보로 넣는다.
   ABS처럼 벤치마크 판정(치명 셀 진입·보행자 충돌·목표 거리)을 라벨로 정책 조건 도달-회피 가치를 학습하면 켜는 기준이 학습된다. 충돌 직전 라벨을 부드럽게 다시 매기지 않으면 ABS의 시뮬레이션 충돌은 5.7%에서 14.7%로 늘었다.
   그러려면 벤치마크가 스텝마다 몸통 twist·목표 상대 위치·지도 특징을 남겨야 하고, Planner D를 다시 후학습할 때마다 가치도 다시 배워야 한다.
   돌려주는 조건은 Safe RL처럼 Planner D 계획을 앞으로 굴려 본 결과로 정할 수 있다. FLD처럼 입력이 학습 분포 밖이라는 신호를 하나 더 둘 수도 있다.
   보행자는 지금처럼 RiskCost와 확률 제약(TP-0076)에 남긴다. 가설은 같은 도달 수에서 폴백이 이긴 계획의 비율(RL + 폴백 42%)이 준다는 것이다.
10. **실물이 생기면 plant를 측정으로 맞추고, 실행의 차이를 Planner로 돌린다(PACE, B.16.3; Spot 고속 RL·EVORA, B.16.4; VP-Nav·라이보2, B.16.5).** TP-0035가 풀리면 들어 올린 스워브의 엔코더 기록으로 명령 지연을 CMA-ES로 맞추고, plant에 항을 하나 더하면 조향 엔코더 영점도 맞춘다(PACE).
    미끄럼은 지면 접촉이 있어야 맞출 수 있다. 첫 주행의 실현 twist 분포를 plant와 맞대 Wasserstein·MMD 차이를 줄인다(Spot 고속 RL). 맞춘 값은 지연 rollout(TP-0150)과 GP 잔차(TP-0068)의 명목 모델이 함께 쓴다.
    주행 중에는 VP-Nav처럼 명령과 실현 twist의 차이를 belief 지도 칸이나 속도 상한으로 Planner에 돌린다. 미끄럼을 rollout에 넣는다면 EVORA처럼 분포로 배우고 비관의 정도를 짝 비교로 훑는다.
    기댓값 미끄럼을 belief 지도에 건 `mppi_plant`는 진행을 막았다(MPC 문서 M.3.22). 이 절차와 라이보2식 전력·위치 동기 기록은 sim-to-real 프로토콜(TP-0043)의 첫 주행 항목에 넣는다.

B.14.6은 RSL 한 연구실에서 가져올 일곱 가지다. 실패 확률 머리(FDM)·진행 방향 step 비용·경로 문맥과 위치 기억·지연과 병렬화·지도 σ·P1 데이터 계획·DTC의 학습 절차다.
이 목록에는 그 일곱을 다시 넣지 않았다. ==B.14.6이 주로 Planner D와 Controller에 새 부품과 신호를 더한다면, B.16.7은 주로 두 층을 학습시키는 절차와 plant를 실물에 맞추는 절차를 고친다.==
두 목록이 만나는 곳은 넷이다. 지연은 B.14.6의 4번이 rollout에 넣고 실물 기록을 모으는 데까지이고, 이 목록의 5번과 10번이 그 범위를 재고 실측으로 맞춘다.
RobotMDM의 critic(B.16.3)과 Trace and Pace의 가치 함수(B.16.1)는 B.14.6 1번의 실패 확률 머리와 같은 선택기 자리라 따로 적지 않았다.
학습 Controller는 B.14.6 7번(DTC의 사건 단위 갱신과 경로 교란)과 이 목록 8번을 함께 쓴다. AME-2의 융합 규칙(B.16.3)도 B.14.6 5번과 같은 TP-0054의 후보다.

#### B.16.8 휴머노이드 주행: 몸체를 가리지 않는 내비 스택과, 학습 정책의 출력을 실행 가능한 집합으로 투영하기

**휴머노이드를 주행시키는 연구는 두 질문에 답한다. 위 층(내비)이 아래 층(보행·전신 정책)에 무엇을 넘기는가, 그리고 학습 정책이 낸 출력을 아래 층이 실제로 해낼 수 있는 집합에 어떻게 맞추는가다.**
첫째 질문에는 공개 자율 스택과 최근 내비 정책이 서로 다른 답을 낸다. CMU 스택은 몸체마다 같은 내비 층을 두고 속도와 yaw rate만 넘긴다.
LP-NavOA는 진행 방향 하나만 덮어쓰고, FocusNav와 GLAD는 내비를 정책 안으로 넣는다.
반대 끝의 NEXUS는 사람의 전신 동작을 통째로 넘기지만, 그 명령에 지형 정보는 없다.
둘째 질문에는 "투영"이라는 같은 답이 세 층에서 나왔다. PADP는 관절 행동을 강체 동역학과 접촉을 지키는 전신 변수로, CMP는 위험한 잠재 명령을 정책이 해낼 수 있는 구 안으로, FIBER는 따로 배운 기술 정책을 공통 잠재 명령으로 투영한다.
==travplan의 Planner→Controller 경계도 같은 질문이다. Planner D의 궤적을 스워브 plant가 해낼 수 있는 명령으로 맞추는 일이고, 남은 정면 보행자 충돌(TP-0162, 조향 한계 56.2°)이 그 투영이 모자라는 자리다.==
사람 동작 추종과 고유감각 보행은 B.16.6에, 높이 지도를 보는 보행 정책은 인식 문서 A.8에 있다. 이 소절의 연구와 공개 코드는 2026-10-21에, NEXUS는 2026-10-26에 확인했다.

<details markdown="1">
<summary>자세히: 이 소절의 연구 목록(표 13행)</summary>

| 연도 | 연구 | 로봇 | 핵심 | 다룬 곳 |
|---|---|---|---|---|
| 2024–2026 | CMU autonomy_stack_mecanum_wheel_platform | 메카넘 바퀴 T-Bot | Mid-360 + NUC, 지형 분석·경로 라이브러리 로컬 Planner·FAR·TARE, ROS 2 Jazzy | 이 소절, 인식 A.9.1 |
| 2024–2026 | CMU autonomy_stack_go2 | Unitree Go2 | 같은 기본 자율을 내장 L1 LiDAR만으로 | 이 소절, B.12.2 |
| 2025–2026 | CMU autonomy_stack_diablo_setup | Diablo(바퀴 다리) | 같은 기본 자율을 자세 균형 바퀴 다리 로봇에 | 이 소절 |
| 2025 | End-to-End Humanoid Safe and Comfortable Locomotion(arXiv) | 휴머노이드 | 시공간 LiDAR 점군 → 관절 명령, CBF를 CMDP 비용으로 | 이 소절 |
| 2026 | FocusNav(arXiv) | G1 | 정책이 waypoint를 예측하고 그 둘레 BEV 특징만 본다, 불안정하면 먼 정보를 끊는다 | 이 소절 |
| 2026 | GLAD(arXiv) | G1 | 높이 지도 전역·국소 attention, 전진 명령만으로 좁은 길을 따라감 | 이 소절 |
| 2026 | PILOT(arXiv) | G1 | 지각 보행과 전신 제어를 한 RL 정책에, 동작별 MoE | 이 소절(GLAD 카드) |
| 2026 | LP-NavOA(arXiv) | G1 | 얼린 보행 정책 위에 진행 방향만 덮어쓰는 순환 Planner | 이 소절 |
| 2026 | NEXUS(arXiv) | G1 | 원격조종. 지형 정보 없는 평지 전신 동작 13프레임을 넘기고, 깊이 영상을 보는 추종기가 지형에 맞춘다 | 이 소절(비교 카드), B.16.6 |
| 2026 | PADP — From Policy Actions to Whole-Body Dynamics(RA-L) | 점 발·바퀴 발 사족 + 팔 | 관절 행동을 동역학·접촉을 지키는 전신 변수로 투영, 뒤에 전신 QP | 이 소절 |
| 2026 | CMP(CoRL 2026) | Go2 + 6자유도 팔 | 잠재 명령을 안전 구 안으로 투영 | 이 소절 |
| 2026 | FIBER(arXiv) | G1 | 기술 정책을 얼린 행동 기반 모델의 잠재 명령으로 투영, 하나의 flow Planner | 이 소절 |
| 2025 | Whole-Body Inverse Dynamics MPC(RA-L) | B2 + Z1 팔 | 전체 역동역학으로 관절 토크를 직접 최적화, 80 Hz | 이 소절(PADP 카드) |

</details>

**첫째 갈래(몸체를 가리지 않는 내비 스택).** CMU의 Ji Zhang이 공개한 자율 스택은 세 몸체에 같은 층을 쓴다. 휴머노이드판은 공개되지 않았다(2026-10-21, 저장소 9개 확인).

**CMU 자율 스택 세 판 — 같은 기본 자율을 바퀴, 사족, 바퀴 다리에 올린다**([mecanum](https://github.com/jizhang-cmu/autonomy_stack_mecanum_wheel_platform) ★337,
[Go2](https://github.com/jizhang-cmu/autonomy_stack_go2) ★555, [Diablo](https://github.com/jizhang-cmu/autonomy_stack_diablo_setup) ★110, 셋 다 라이선스 표기 없음).
메카넘판과 Diablo판은 SLAM, 경로 계획(FAR), 탐사(TARE), 기본 자율(지형 분석, 충돌 회피, waypoint 추종)의 네 묶음이다. Go2판은 탐사를 뺀 셋이다. 셋 다 Unity 시뮬 장면과 실물 설정을 함께 준다.
메카넘과 Diablo는 Livox Mid-360과 ROS 2 Jazzy(Ubuntu 24.04)를, Go2는 내장 L1 LiDAR와 ROS 2 Foxy·Humble을 쓴다.
운전 방식도 셋이 같다. 기본은 "똑똑한 조이스틱"으로, 사람이 준 속도와 yaw rate를 따르되 충돌은 스택이 피한다. 그 밖에 RViz에서 찍은 가까운 waypoint로 가는 모드와 수동 모드가 있다.
==몸체가 달라도 아래 층에 넘기는 것은 차체 속도와 yaw rate뿐이다.== 스택에는 걸음새 제어가 없다. Go2판은 SDK가 있는 Go2 EDU를 요구하고, 스택의 명령을 Go2 자체의 보행 제어가 실행한다. 휴머노이드에 옮긴다면 G1의 보행 정책이 같은 자리를 받는다.
몸체마다 바뀌는 것은 설정값이다. 로컬 Planner의 장애물 높이 문턱 `obstacleHeightThre`는 기본 0.05 m이고, README는 실내 0.015–0.02 m, 실외 0.1–0.15 m를 권한다.
경로 계획의 로봇 치수 `robot_dim`(FAR 실내 설정 기본 0.5 m)과 바퀴 종류(`omniDir`, `standard`)도 몸체에 맞춘다. 지형 분석과 로컬 Planner의 소스 읽기는 인식 문서 A.9.1에, 경로·탐사 층은 B.12.2에 있다.

![CMU Diablo 스택](https://raw.githubusercontent.com/jizhang-cmu/autonomy_stack_diablo_setup/jazzy/img/diablo_with_sensors.jpg)
*그림 — CMU 자율 스택의 Diablo판: 자세 균형 바퀴 다리 로봇에 Mid-360을 얹었다. 메카넘·Go2판과 같은 기본 자율을 쓴다. 출처: [autonomy_stack_diablo_setup](https://github.com/jizhang-cmu/autonomy_stack_diablo_setup)*

**travplan에 주는 의미.** CMU 스택은 "내비 층은 몸체를 몰라도 된다"는 설계의 공개 기준이다. 대신 아래 층이 명령을 얼마나 따르는지는 묻지 않는다.
보행 정책이 명령을 늦게 따르거나 못 따르면 내비 층은 그것을 모른 채 다음 명령을 낸다. travplan에서 같은 문제가 plant 지연이었고, rollout에 지연을 넣은 `mppi_plant_lag`가 치명을 55에서 4로 줄였다(TP-0150).
그래서 휴머노이드에 이 구성을 쓰려면, 보행 정책의 명령 추종 응답을 재서 내비 층의 예측 모델에 넣는 단계가 필요하다(B.16.7의 7번).

**둘째 갈래(내비를 보행 정책 쪽으로 옮기는 연구).** 아래 넷은 휴머노이드 Unitree G1(또는 휴머노이드 일반)에서, 내비 층과 보행 층의 경계를 CMU 스택보다 아래로 내린다.

**LP-NavOA — 얼린 보행 정책 위에 진행 방향 하나만 덮어쓰는 순환 Planner**([arXiv:2606.23249](https://arxiv.org/abs/2606.23249), Luo 외 2026).
먼저 PPO로 보행 정책을 학습한다. 명령은 현재 yaw 둘레의 원형 명령(진행 방향 오차, 속도)이고, 앞쪽 광선의 정지 시간으로 전진 속도를 깎는 명령 쪽 안전 필터를 함께 둔다.
원형 명령으로 학습한 정책은 3.0 m/s까지 따랐고, 고정 순서 명령으로 학습한 정책은 1.44 m/s에 그쳤다. 보행 정책을 얼린 뒤 A*와 waypoint 교사의 rollout으로 GRU Planner를 행동 복제한다.
Planner는 진행 방향 명령만 덮어쓰고, 보행 정책과 안전 필터는 그대로 둔다. 입력은 고유감각, 앞·좌·우 광선(8 × 8, 시야 45°, 4 m), 몸 기준 목표 방향뿐이고 전역 지도가 없다.
MuJoCo의 벽 장면과 실내 장면에서 제시간 도달이 보행 정책만 썼을 때 38.3·40.3 %에서 85.1·88.0 %로 올랐다(주행 거리계를 쓴 판은 91.9·96.6 %). G1 실물은 반복 시험이 아닌 실행 가능성 확인이다.

![LP-NavOA Fig. 1](https://arxiv.org/html/2606.23249v1/inference_architecture.png)
*그림 — LP-NavOA (Fig. 1): 순환 Planner가 얼린 보행 정책의 진행 방향 명령만 덮어쓴다. 지도나 외부 Planner 없이 광선과 목표 방향만 본다. 출처: [arXiv:2606.23249](https://arxiv.org/abs/2606.23249)*

**FocusNav — 정책이 waypoint를 예측하고, 그 둘레만 본다**([arXiv:2601.12790](https://arxiv.org/abs/2601.12790), Zhang 외 2026).
G1에 Mid-360과 RealSense D435i를 얹고, 두 점군을 합친 voxel을 BEV 특징으로 바꾼다. 정책 안의 자기회귀 transformer가 목표에서 로봇 쪽으로 거꾸로 충돌 없는 waypoint를 예측한다.
그 waypoint 토큰을 질의로, BEV 조각을 키로 cross-attention을 걸어 경로 둘레의 특징만 모은다(L.5의 attention). 자세가 불안정하면 Gumbel-Softmax 게이트가 먼 waypoint의 특징을 끊고 발 앞만 보게 한다.
학습은 Isaac Gym의 PPO 특권 교사를 행동 복제로 학생에게 옮긴다. 시뮬의 험지·동적 장애물에서 성공률 87.02 %로, LiDAR 복셀 정책 Gallant(B.12.3) 50.32 %보다 높다. 충돌률은 4.56 %로 게이트를 뺀 판(4.32 %)보다 조금 나쁘다.

**GLAD — 명시적 Planner 없이 전진 명령만으로 좁은 길을 따라간다**([arXiv:2606.00637](https://arxiv.org/abs/2606.00637), Fu 외 2026). FocusNav와 마지막 저자(Yue Gao)가 같다.
로봇 중심 높이 지도를 전역 attention(주변 지형 요약)과 국소 attention(발 디딤에 필요한 세부)으로 나눠 부호화한다. 학습한 정책은 전진 속도 명령만 받아도 좁은 길을 따라가고 장애물을 피했다고 보고한다.
G1의 온보드 LiDAR로 FAST-LIO와 높이 지도를 만들어 50 Hz로 돌렸다. 내비가 보행 정책 안에서 "생긴" 예이고, 어디까지 갈 수 있는지는 보고되지 않았다.
같은 해의 PILOT([arXiv:2601.17440](https://arxiv.org/abs/2601.17440), Cui 외)은 높이 지도를 보는 지각 보행과 전신 조작 제어를 한 RL 정책에 넣고, 동작별 전문가 혼합(MoE, 딥러닝 문서 L.8)으로 기술을 나눴다. 위 층이 내비든 조작이든 받을 수 있는 저수준 제어기를 목표로 한다.

**End-to-End Humanoid Safe and Comfortable Locomotion — LiDAR 점군에서 관절 명령까지, 안전은 제약으로 따로**([arXiv:2508.07611](https://arxiv.org/abs/2508.07611), Wang 외 2025).
시공간 LiDAR 점군을 바로 관절 명령으로 바꾸는 정책이다. 문제를 제약 MDP로 세우고 CBF의 원리를 비용으로 옮겨, P3O로 안전 제약을 학습 중에 지키게 했다. 사람이 덜 불편한 움직임을 위한 보상을 더했다.
Isaac Sim에서 학습하고 Genesis로 sim-to-sim을 확인한 뒤 실물 휴머노이드로 옮겼다. 안전을 보상에 섞지 않고 제약으로 떼는 것은 travplan의 "치명은 따로 거는 게이트" 원칙과 같다.

**비교: NEXUS — 위 층이 사람이고, 지형을 모르는 전신 동작을 통째로 넘긴다**([프로젝트](https://nexus-humanoid.github.io/), [arXiv:2609.39000](https://arxiv.org/abs/2609.39000), Miao 외, TeleAI 외 2026, 방법과 수치는 B.16.6).
위 넷이 경계를 내리는 연구라면, NEXUS는 위 층이 넘기는 명령을 가장 크게 둔다. 원격조종하는 사람의 자세를 별도 PC에서 GMR로 G1에 리타기팅하고, ZeroMQ로 로봇에 비동기로 보낸다.
정책이 받는 명령은 평지 기준 동작 13프레임(현재 하나, 과거 여섯, 앞 여섯)이다. 그 안에 지형 정보는 없다. 사람은 평지에 서 있고, 계단·경사·대는 로봇의 D435i 깊이 영상(32 × 18)만 본다.
정책은 Jetson Orin NX의 ONNX Runtime에서 50 Hz로 돈다. 깊이 영상은 따로 도는 프로세스가 받아 전처리해 넘긴다.
학습 지형은 10 cm 계단과 약 16.7° 경사뿐이었다. 실물 G1은 미세 조정 없이 15 cm 계단을 이어 올랐고, 약 30° 풀밭 경사를 지났고, 60 cm 대에서 내려오거나 뛰어내렸다.
평소의 자세 추종에서는 실패가 없었고, 60 cm 대 내려오기와 옆돌기의 일부 시도에서 넘어졌다. 시도 횟수는 밝히지 않았다.
==어디로 갈지는 아직 사람이 정한다.== 저자는 이 추종기를 과제 수준 Planner에 잇는 것을 다음 과제로 꼽는다. 지형에 맞춘 원격조종이 자율 행동을 배울 시연을 모으는 길이 될 수 있다고도 적었다.
위가 덮인 지형은 다루지 않는다. 프로젝트 페이지에는 동작과 지형(계단, 경사, 물결, 무작위 대)을 골라 응답을 보는 브라우저 데모가 있다.

![NEXUS 실물 배포](https://nexus-humanoid.github.io/static/images/real-world.png)
*그림 — NEXUS 실물 배포(논문 Fig. 1): 운영자는 평지에서 움직이고 G1은 자기 지형에 맞춘다. (a) 계단을 올라 60 cm 대에서 내려온다. (b) 대 모서리를 가로지르는 옆돌기. (c) 경사로와 계단 위 한 발 서기, 대 위 무릎 꿇기와 제자리 뛰기, 실외 계단 오르기와 쪼그려 앉기, 풀밭 경사의 한 무릎 꿇기와 발차기. 출처: [NEXUS 프로젝트](https://nexus-humanoid.github.io/)*

**travplan에 주는 의미.** 네 연구는 경계를 내리는 정도가 다르다. CMU 스택은 속도와 yaw rate를, LP-NavOA는 진행 방향 하나를 넘긴다. FocusNav는 waypoint를 정책 안에 두고, GLAD와 End-to-End는 경계를 없앴다.
travplan은 시간 인덱스 궤적(4 s, 40걸음)을 넘기는 쪽으로, 경계가 가장 위에 있다. ==LP-NavOA의 "아래 층은 얼리고 위 층은 명령의 일부만 덮어쓴다"는 Guidance 폴백(TP-0078)의 반대 방향이다.==
폴백은 Planner 전체를 바꿔 끼운다. LP-NavOA식으로는 Planner D의 궤적은 두고 진행 방향만 Guidance 쪽으로 돌리는 판이 가능하다. 아직 시험하지 않았다.
NEXUS는 다른 축의 끝이다. 넘기는 명령은 가장 풍부하지만, 지형은 아래 층만 본다. travplan은 Planner D와 MPPI가 같은 belief TravMap을 봐서, 지형 판단을 한 층에 다 맡기지 않는다.
가져올 것은 저자가 다음 과제로 꼽은 쪽, 곧 원격조종 기록을 자율 행동의 시연으로 쓰는 일이다. 배달로봇 원격조종 로그로 보도 주행을 배운 MIMIC(B.6d)이 같은 길의 바퀴 로봇판이다.
travplan에서는 실물 시험에서 사람이 원격으로 몬 구간이 그 자리다. 그 구간을 Planner D의 DAgger 시연에 더하는 판이 가능하다. 실물 시험 전이라 아직 기록이 없다.

**셋째 갈래(학습 정책의 출력을 투영한다).** 학습 정책의 출력은 그대로 실행하면 동역학, 접촉, 학습 분포 가운데 하나를 어긴다. 아래 셋은 실행 전에 출력을 맞는 집합으로 옮긴다. 옮기는 곳이 각각 동역학 변수, 정책의 숙련 영역, 공통 잠재 공간이다.

**PADP — From Policy Actions to Whole-Body Dynamics: 관절 행동을 동역학이 맞는 전신 변수로 투영한다**(Chengzhen Yan·Qingchen Liu·Jiahu Qin·Yiming Jiang·Yang Shi,
IEEE RA-L 11(11) 13031–13038, 2026, [doi:10.1109/LRA.2026.3734869](https://doi.org/10.1109/LRA.2026.3734869)). 중국과학기술대(USTC)와 빅토리아대다.
본문은 공개되지 않아(2026-10-21, arXiv판 없음) 아래는 초록을 따른다. 학습 보행 정책은 관절 공간 명령을 낸다. 모델 기반 전신 최적화는 일반화 가속도, 접촉 힘, 관절 토크 같은 동역학 변수를 다룬다. 그래서 둘을 한 최적화에 넣기 어렵다.
PADP(Policy Action Dynamics Projection)는 정책의 관절 출력을, 강체 동역학과 접촉 조건을 지키는 전신 변수(일반화 가속도, 접촉 렌치, 관절 토크)로 옮기는 최적화 기반 투영이다.
그 위에 두 번째 전신 QP가 조작 과제를 더한다. 일반 사전학습 보행 정책을 다시 학습하지 않고 쓰면서, 정책의 원래 명령 공간 밖의 동작(팔로 밀기·당기기와 걷기의 조합)을 낸다.
점 발 사족 조작기와 바퀴 발 사족 조작기 두 몸체에서 시뮬과 실물로, 기존 전신 제어 기준선보다 민첩하고 정밀했다고 보고한다.

$$M(q)\,\ddot q + h(q, \dot q) = S^\top \tau + J_c(q)^\top \lambda$$

이 식은 투영이 지키는 부유 기저 강체 동역학의 교과서 꼴이다($M$ 관성 행렬, $h$ 코리올리·중력, $S$ 구동 선택 행렬, $J_c$ 접촉 야코비안, $\lambda$ 접촉 렌치). PADP 목적식의 정확한 꼴과 가중은 본문을 읽고 채운다.

**비교: Whole-Body Inverse Dynamics MPC — 투영 없이 처음부터 토크를 최적화한다**([arXiv:2511.19709](https://arxiv.org/abs/2511.19709), Molnar 외, ETH Zürich, RA-L).
전체 역동역학으로 관절 토크를 직접 최적화하는 MPC 하나로 움직임과 힘을 함께 계획한다. Pinocchio, CasADi, 내부점 풀이기 Fatrop으로 구현했고, Unitree B2 + Z1 팔에서 80 Hz로 돌았다.
무거운 짐 끌기, 상자 밀기, 화이트보드 닦기를 보였다. PADP가 "학습 정책 + 투영 + QP"라면 이쪽은 "모델 하나로 전부"다. travplan의 MPPI + 학습 Planner와 acados NMPC의 관계와 같은 대비다.

**CMP — 위험한 잠재 명령을 정책이 해낼 수 있는 구 안으로 투영한다**([arXiv:2604.07457](https://arxiv.org/abs/2604.07457), Cheng 외, CoRL 2026 spotlight, [프로젝트](https://shepherd1226.github.io/CMP/)).
Go2에 6자유도 팔을 얹고 전역 끝단 자세를 따르는 전신 정책이다. 센서 잡음이나 해낼 수 없는 사용자 명령 같은 분포 밖 입력에서 학습 정책이 무너지는 것을 막는다.
목표 자세는 잠재 의도 $z$로 부호화된다. 안전 확률 추정기 $W$를 정책과 따로 학습하는데, 표적은 실패 0, 시간 초과 1, 그 사이는 TD(λ = 0.8)로 이어 실제 안전의 하한이 되게 한다.
잠재 공간의 사전분포 분산을 안전 확률로 조절해, 안전할수록 원점에 가깝게 만든다. 그러면 숙련 영역이 대략 반지름 $R_{safe}$인 구가 되고, 실행 때 투영은 한 줄이다.
이 투영은 과제 공간에서 가장 가까운 안전 명령을 찾는 것이 아니라, 잠재 벡터의 방향을 두고 크기만 줄인다. 그래서 목표를 버리지 않고 "할 수 있는 만큼" 다가간다. 대신 구 모양은 학습으로 유도한 근사이고 보장이 아니다(실물 45회 중 실패 3회).

$$z_{safe} = z_{raw} \cdot \min\!\left(1,\ \frac{R_{safe}}{\lVert z_{raw}\rVert_2}\right)$$

시뮬 7,000 궤적에서 분포 안 생존율은 94.7 %로 Neural CBF(95.9 %)와 비슷했다. 기하가 분포 밖일 때는 46.9 %로 UMI-on-Legs(4.7 %)의 약 10배였다.
실물 15과제 × 3회에서 분포 안 100 %, 중간 분포 밖 93.3 %, 극단 분포 밖 86.7 %였다. Neural CBF는 80·60·40 %였고, 지연은 2.99 ms로 Neural CBF 5.36 ms보다 짧았다. 코드는 공개되지 않았다.

![CMP Fig. 3](https://arxiv.org/html/2604.07457v1/pipeline.png)
*그림 — CMP (Fig. 3): 목표 궤적을 잠재 의도로 부호화하고, 안전 확률 추정기가 정한 숙련 구 밖이면 구 안으로 줄인 뒤 저수준 정책이 실행한다. 출처: [arXiv:2604.07457](https://arxiv.org/abs/2604.07457)*

**FIBER — 따로 배운 기술 정책을 공통 잠재 명령으로 투영하고, 그 위에 flow Planner 하나를 둔다**([arXiv:2610.24675](https://arxiv.org/abs/2610.24675), Yutang Lin·Guanya Shi·C. Karen Liu, 2026, [프로젝트](https://fiberaa.github.io/)).
위 층과 전신 제어 사이에 무엇을 둘지가 질문이다. 운동학 목표는 상호작용의 힘 응답을 담지 못하고, 저수준 행동을 바로 내면 위 층이 고주파 되먹임까지 모델링해야 한다.
FIBER는 얼린 행동 기반 모델(BFM)의 잠재 공간을 공통 계획 표현으로 쓴다. 상자 들기, 문 열기, 물체 잡기를 따로 배운 정책을, 국소 제어 응답이 같아지는 잠재 명령을 찾아 그 공간으로 투영한다(latent policy projection).
투영한 rollout을 모아 지각하는 flow Planner 하나를 오프라인으로 학습한다. 시뮬의 과제당 변형 128개에서 평균 성공 42.0 %로, 투영한 잠재 재생(11.6 %)과 운동학 계획(3.5 %)보다 높았다. G1 실물에서 기술 잇기도 보였다.

**travplan에 주는 의미.** 세 투영은 travplan의 Planner→Controller 경계에 각각 대응하는 자리가 있다. 모두 가설이고 시험하지 않았다.

| 투영 | 연구 | travplan의 같은 자리 | 지금 상태 |
|---|---|---|---|
| 동역학 변수로 | PADP | Planner D의 twist를 스워브 모듈의 조향각·바퀴 속도 한계와 plant 지연 아래에서 해낼 수 있는 명령으로 | Planner D는 변화율을 `SwerveModel`로 적분해 차체 한계는 지키지만 모듈 조향 한계(56.2°)는 모른다(TP-0162) |
| 숙련 영역으로 | CMP | 학습 분포 밖의 하위 목표·지도에서 Planner D 조건을 줄이거나 폴백 | 하위 목표를 3 m로 자르는 것(`goal_clip_m`)이 가장 거친 판이다. 학습한 감시는 B.16.7의 9번 |
| 공통 잠재 공간으로 | FIBER | 보행자 회피, 경사로, 목표 앞 정지를 따로 배운 Controller를 한 Planner가 고르게 하기 | Controller는 MPPI 하나에 비용 항을 더하는 구조라 아직 필요 없다 |

PADP의 자리가 가장 급하다. 남은 정면 보행자 충돌 4건은 차체 twist로는 옆걸음인데 모듈 조향 한계 때문에 실행하지 못해 생긴다(TP-0162). 조향을 아는 MPPI(`mppi_plant_steer`)는 잡음 안이었다.
PADP식으로 옮기면, MPPI가 고른 twist를 모듈 수준의 실행 가능 집합으로 투영하는 작은 QP를 Controller 뒤에 두는 판이다. 안전 필터(CBF-QP, Controller 문서 C)와 같은 자리이므로 두 QP를 하나로 합칠 수 있다.
다만 스워브의 실행 가능 집합은 볼록이 아니다. 조향각은 ±180°에서 이어지고, 바퀴를 거꾸로 돌리면 같은 속도를 다른 조향각으로 낼 수 있다. 그래서 QP 하나가 아니라 현재 조향각 둘레에서 선형화한 QP를 매 주기 다시 풀어야 한다.
또 투영은 바로 다음 명령만 고친다. 옆걸음처럼 몇 걸음 앞을 내다봐야 하는 동작은 투영만으로 생기지 않으므로, 조향 한계를 rollout에 넣는 쪽(`mppi_plant_steer`)과 함께 비교해야 한다.
실제 조향 한계(TP-0163)가 정해지기 전에는 시험할 수 없다. 판정은 짝 비교이고 치명이 하나라도 늘면 채택하지 않는다.

<!-- tab: 분야별 지형 -->

**읽는 법.** 분야 × 방식 표는 B.18.1에, 층별 그림과 분야마다의 원문 그림은 B.18.2에, 분야를 가로지르는 여덟 흐름은 B.18.3에 있다. travplan의 두 층이 어느 분야의 대세를 따르는지는 B.18.6이고, 근거 123건은 B.18 끝 토글에 있다.

### B.18 로봇 분야별 계획·제어: 레이싱카, 모바일 로봇, 도로 자율주행, 사족보행, 휴머노이드

**다섯 분야에 같은 질문(무엇을 쓰고, 무엇이 대세이고, 어디로 가는가)을 던지면 답이 크게 갈린다.** 레이싱카만 아직 최적화와 MPC가 스택의 중심이다.
사족보행과 휴머노이드는 저수준 제어가 강화학습으로 넘어갔다. 모바일 로봇은 그래프 탐색과 샘플링 MPC, 도로 자율주행은 대형 학습 모델과 검증층이 중심이다.
궤적 최적화는 사라지지 않았고 자리가 바뀌었다. 스택 전체를 맡던 주 플래너에서 참조와 교사를 만드는 생성기, 안전을 확인하는 검증층, 추종 제어기로 옮겨 갔다.
==travplan의 스택은 학습 Planner를 위에, 샘플링 MPC(MPPI)와 NMPC를 아래에 두어 다리 로봇의 학습 상위층과 모바일 로봇의 대세를 겹친 모양이다.==

이 절은 Elastic-Tracker 계보 문서(ZJU FAST Lab의 MINCO 계열 다섯 저장소를 정리한 문서)의 15절 [다른 로봇 분야](https://geonhee-lee.github.io/Elastic-Tracker/lineage.html#domains)를 travplan의 관점으로 옮긴 것이다.
원 문서는 드론의 궤적 최적화(MINCO)가 다른 분야에서 어디에 남는지를 물었다. 여기서는 그 결론을 travplan의 Planner와 Controller 경계에 대 본다(B.18.6).
조사 시점은 2026-09-11이고, 문헌과 공개 자료를 조사했을 뿐 코드는 실행하지 않았다. 분야마다 인용 12건 이상을 다시 열어 반증을 시도했고, 정정·확인 불가·과장 판정 86건을 반영했다고 원 문서 16절은 적는다.
분야별 깊은 읽기는 제자리에 있다. 도로 자율주행은 B.12.1·B.11·B.13, 모바일 로봇의 고전 기준선은 B.10·B.12.4, 사족보행과 휴머노이드는 B.14·B.16에 있다. 이 절의 대괄호 인용 키(예: R1, N1)는 원 문서의 번호를 그대로 쓰고, 절 끝 토글의 근거 목록을 가리킨다.

#### B.18.1 한눈에: 분야 × 방식

상태 낱말은 여섯이다. **대세**는 배치·우승·기본값에서 주류로 확인된 것, **정착**은 널리 쓰이지만 중심은 아닌 것, **부상**은 증거가 빠르게 늘지만 배치는 제한적인 것이다.
**축소**는 자리를 내주는 중인 것, **소수**는 일부 연구나 사례뿐인 것, **없음**은 이번 조사에서 증거를 찾지 못한 것이다. 상태는 학계와 산업의 증거를 합친 판단이라, 같은 칸 안에서도 학계는 활발한데 배치가 없는 경우가 많다.

| 방식 계열 | 드론(참고) | 레이싱카 | 모바일 로봇 | 도로 자율주행 | 사족보행 | 휴머노이드 |
|---|---|---|---|---|---|---|
| 모델 기반 제어(MPC·WBC·LQR·추종) | **대세** 기하 제어·MPC 추종 | **대세** Tube·LPV-MPC·LQR·PP | **대세** RPP·DWB·Graceful 추종 | **대세** MPC·PP 추종 + 검증층 | **축소** RL로 대체 중, Spot은 MPC + RL | **정착** BD Atlas는 MPC 위 LBM |
| 궤적 최적화(TO·NMPC·다항식·MINCO) | **대세** MINCO + L-BFGS 20 Hz | **대세** 오프라인 최소시간·최소곡률 레이스라인 | **정착** TEB 레거시, DDR-opt는 학계 | **정착** 주 플래너에서 후처리·검증으로 | **정착** 발 디딤·참조, RL 교사 데이터 | **정착** 보상·참조·데이터 생성 |
| 탐색·샘플링 계획(그래프·Frenet·lattice·MAPF) | **정착** A* 전단 + 최적화 후단 | **대세** Frenet·그래프 샘플링 로컬 플래너 | **대세** NavFn·Smac 전역, 창고 MAPF | **정착** lattice, 규칙 기반 후보 | **정착** 전역 내비, 샘플링 발 디딤 | **축소** 고전 발자국 계획 |
| 샘플링 MPC(MPPI·DIAL-MPC) | **소수** 배치 증거 없음 | **부상** IU 팀의 MPPI 전환 | **정착** Nav2 기본값, 양산은 비공개 | **없음** | **소수** DIAL-MPC 등 신흥 | **부상** 학계 한정 |
| 강화학습 sim-to-real(저수준 제어) | **부상** 드론 레이싱 RL 우승 | **부상** 잔차 RL, 풀스케일 우승 없음 | **부상** 소셜·오프로드 연구 | **부상** 대규모 closed-loop RL | **대세** ANYbotics·BD·Unitree 배치 | **대세** Figure·Agility·Unitree·BD |
| 모방학습·모션 트래킹 | **소수** 전문가 플래너 증류 | **소수** 보조적 사용 | **부상** BARN 2024 행동복제 우승 | **대세** 종단간 학습의 기본 | **소수** 확산 정책 등 | **대세** 모캡 기반 전신 제어 |
| 종단간·학습형 플래너(계획 계층을 대체) | **부상** YOPO·DiffPhysDrone | **소수** GT Sophy는 심 레이싱 | **부상** NoMaD·NavDP, 연구 단계 | **대세** 양산 ADAS 종단간·스코어링 | **부상** 계층형 RL 내비 | **부상** 학습형 내비 |
| 파운데이션 모델·VLA | **소수** 교차 embodiment 연구 | **없음** | **부상** NaVILA·OmniVLA | **부상** 교사 FM·VLA 양산 | **부상** 상위 내비·점검에서 | **부상** Helix 02·GR00T·LBM |
| 월드 모델·생성 모델(시뮬레이터·평가·데이터) | **소수** 모델 기반 RL 연구 | **소수** 월드 모델 에이전트 실차 시험 | **소수** NWM, 초기 | **부상** 학습된 시뮬레이터 | **소수** | **부상** 행동 FM·정책 평가 |

궤적 최적화 행에서 대세는 드론과 레이싱카 두 칸뿐이다. 나머지 넷은 정착이라, 쓰이지만 스택의 중심은 아니다.
반대로 강화학습 행의 대세는 다리 달린 두 분야다. 모방학습과 종단간 플래너는 각각 학습 신호와 계획 계층이라는 다른 관점이라, 도로 자율주행처럼 둘 다 대세일 수 있다.

#### B.18.2 분야별: 쓰는 방식, 대세, 다음

**분야마다 같은 세 층(상위, 계획, 실행)에 다른 방식이 앉아 있다.** 아래 그림이 그 배치다. 레이싱카는 세 층이 모두 최적화·샘플링·모델 기반 제어이고,
사족보행과 휴머노이드는 실행 층이 강화학습이다. 도로 자율주행은 위 두 층이 학습 모델이고, 모바일 로봇은 계획과 실행을 로컬 컨트롤러 하나(Nav2 기본값은 MPPI)가 맡는다.
==궤적 최적화(주황)가 맨 위 층을 차지한 분야는 레이싱카뿐이고, 사족보행에서는 발 디딤 참조로 내려왔으며, 나머지 분야에서는 한 층을 맡지 못한다.==
B.18.1 표의 "정착" 칸이 그 자리다. 도로에서는 후처리·검증, 휴머노이드에서는 보상·참조·데이터 생성으로 남았다.

![다섯 분야와 travplan의 층별 방식](assets/figs/domain_stacks.webp)
*그림 — 층마다 무엇이 있나: B.18.1 표와 이 절의 서술을 상위·계획·실행 층으로 다시 놓았다. 색은 B.18.1의 방식 계열이고, 아래 줄은 분야마다의 "다음"이다. 칸은 공개 자료로 본 대표 구성이라 회사마다 다르다. travplan 열은 B.18.6의 대응을 옮긴 것이다. 출처: travplan(`scripts/make_doc_figures.py --domains`)*

분야마다 **쓰는 방식**, **대세와 근거**, **다음**을 차례로 적고, 단락 뒤에 그 내용을 보여 주는 원문 그림을 붙였다.
마지막 **travplan과 닿는 곳**은 한두 문장이고, 자세한 대응은 B.18.6에 있다.

**자율주행 레이싱카 — 궤적 최적화가 아직 스택의 중심이다**(IAC, A2RL, F1TENTH, Formula Student).

**쓰는 방식.** 트랙을 미리 알기 때문에 가장 무거운 최적화를 오프라인으로 뺀다. 최소곡률 QP나 최소시간 최적 제어(직접 콜로케이션과 IPOPT)로 레이스라인을 만든다.
주행 중에는 Frenet 좌표에서 다항식 후보를 샘플링해 타당성 검사로 고르고, Tube·LPV-MPC, LQR, Pure Pursuit로 따라간다. 상태 추정은 다중 센서 EKF다 [R12](https://arxiv.org/abs/2202.07008).

![TUM A2RL 레이스라인](https://arxiv.org/html/2602.08571v1/rl_t6_t7.png)
*그림 — TUM A2RL 스택의 레이스라인 (Fig. 5): Yas Marina 6–7번 코너를 지나는 최소시간 레이스라인(굵은 검은 선)이다. 회색 격자는 최적화와 주행 중 계획이 함께 쓰는 위치별 가속 한계(GripMap)이고, 점선은 제어기가 만든 횡 오차를 두 배로 키워 그린 것이다. 출처: [arXiv:2602.08571](https://arxiv.org/abs/2602.08571)*

![TUM A2RL 로컬 샘플링](https://arxiv.org/html/2602.08571v1/sampling_t5.png)
*그림 — TUM A2RL 스택의 로컬 샘플링 (Fig. 7): 주행 중 로컬 플래너가 만든 궤적 후보다. 회색 점선은 타당성 검사에서 떨어진 후보이고, 파란 선은 남은 후보를 시연용 비용으로 칠한 것이다. 결승에서 우승을 가른 5번 코너 추월을 다시 그렸다. 출처: [arXiv:2602.08571](https://arxiv.org/abs/2602.08571)*

**대세와 근거.** 스택을 공개한 상위 팀은 모두 같은 모듈형이다. TUM(A2RL 2024 우승 스택) [R1](https://arxiv.org/abs/2602.08571), TII Unimore [R2](https://arxiv.org/abs/2310.18112), KAIST [R10](https://arxiv.org/abs/2303.09463), ForzaETH(F1TENTH 우승) [R4](https://arxiv.org/abs/2403.11784)가 그렇다.
F1TENTH 벤치마크도 최적화와 추종이 가장 빠르다고 정리한다 [R5](https://arxiv.org/abs/2402.18558). 다만 IAC 최다 우승 팀 PoliMOVE와 Cavalier는 스택을 공개하지 않아서, 이길수록 MPC라고는 말할 수 없다.
RL이 제품에 들어간 공개 사례로는 심 레이싱의 GT Sophy(GT7, 2023)가 대표적이다 [R7](https://www.nature.com/articles/s41586-021-04357-7).

![ForzaETH 레이스 스택](https://arxiv.org/html/2403.11784v2/sys_arch_with_sim.png)
*그림 — ForzaETH 레이스 스택 (Fig. 3): See–Think–Act 순서의 모듈형 구조다. 인식은 상태 추정(지도, 주행거리 필터, 위치 추정)과 상대 차량 추정(검출, 추적)이고, 계획은 전역 플래너·로컬 플래너·상태 기계, 제어는 종·횡 제어다. 같은 스택이 실차와 시뮬레이터를 오간다. 출처: [arXiv:2403.11784](https://arxiv.org/abs/2403.11784)*

**다음.** 단독 주행에서 4대(CES 2025), 6대 동시 결승(A2RL 2025) [R11](https://www.tii.ae/news/world-first-autonomous-racing-leaps-forward-abu-dhabi-a2rl-season-2-showcases-record-speed)으로 바뀌면서 게임이론 요소가 샘플링 플래너의 비용과 가이던스로 들어오고 있다. 아직 시뮬레이션 단계다 [R8](https://arxiv.org/abs/2607.25388).
잔차 RL [R6](https://arxiv.org/abs/2501.17311)과 학습 동역학은 MPC를 보정하는 형태다. 월드 모델 에이전트는 실차 256 km/h 시험까지 나왔지만 대회에서 쓴 것은 확인되지 않았다 [R9](https://arxiv.org/abs/2608.10618). IU 팀은 제어기를 PP, 선형 MPC, MPPI 순으로 바꿔 왔다 [R3](https://arxiv.org/abs/2512.06892).

![SGTP 다중 차량 레이싱](https://arxiv.org/html/2607.25388v1/teaser.png)
*그림 — SGTP (Fig. 1): GPU로 뿌린 궤적 후보를 게임을 아는 비용으로 줄 세우고, 타당한 것 가운데 비용이 가장 낮은 궤적을 고른다. 상대의 반응은 10 Hz 반복 최선 응답으로 풀어, 바퀴를 맞댄 경합·기회 추월·수비 차단을 오간다(아래 줄). 시뮬레이션 결과다. 출처: [arXiv:2607.25388](https://arxiv.org/abs/2607.25388)*

**travplan과 닿는 곳.** 레이싱카의 실행 층(모델 기반 MPC)은 travplan의 NMPC 갈래와 같은 자리다. 모델이 맞을 때 강하고, 모델이 실행 지연을 모르면 약하다. travplan의 NMPC가 스워브 plant 조건에서 MPPI보다 치명이 많았던 것(TP-0152)이 그 예다. IU 팀이 PP, 선형 MPC, MPPI로 옮겨 간 길은 travplan이 MPPI를 주력 Controller로 둔 방향과 같다.

**모바일 로봇 — 궤적 최적화는 학계에 머물고, 산업의 상대는 샘플링 MPC다**(Nav2, 창고 AMR, BARN, 오프로드).

**쓰는 방식.** 위치 추정(SLAM·AMCL, 창고는 바닥 마커를 섞는다), 레이어드 코스트맵, 그래프 탐색 전역 계획(NavFn, Smac Hybrid-A*·State Lattice [N2](https://arxiv.org/abs/2401.13078)), 20–50 Hz 로컬 컨트롤러(MPPI, RPP, DWB, Graceful) 순으로 쌓는다.
창고에서는 로봇 한 대보다 플릿 교통 관리(Lifelong MAPF와 중앙 배차)가 처리량을 좌우한다.

![Smac State Lattice 제어 집합](https://arxiv.org/html/2401.13078v2/figs/all_trajectories_grid.png)
*그림 — Smac State Lattice의 제어 집합 (Fig. 4): 칸 5 cm, 회전 반경 1 m, 방향 16개로 만든 운동 원시다. 방향마다 원시가 3–5개이고, 전역 계획은 이 원시를 이어 기구학적으로 갈 수 있는 경로를 찾는다. 출처: [arXiv:2401.13078](https://arxiv.org/abs/2401.13078)*

**대세와 근거.** ROS 2 Nav2의 기본 로컬 컨트롤러가 Humble의 DWB에서 Jazzy 이후 MPPI로 바뀌었다 [N1](https://github.com/ros-navigation/navigation2/blob/main/nav2_bringup/params/nav2_params.yaml). 예제 기본값이 곧 양산 채택은 아니고, 벤더 알고리즘은 대부분 비공개다.
창고 MAPF 대회의 우승 해법과 기본 계획기는 모두 탐색 기반(PIBT·LNS 계열)이다 [N8](https://arxiv.org/abs/2404.16162) [N9](https://github.com/MAPF-Competition/Start-Kit).
BARN에서는 2024년 행동복제 팀이 처음 실물 우승했지만, 상위 팀 모두 규칙 기반 상태 기계를 섞었다 [N3](https://arxiv.org/abs/2407.01862). 2025년에는 학습형 팀이 결선 우승을 잇지 못했다 [N13](https://people.cs.gmu.edu/~xiao/Research/BARN_Challenge/BARN_Challenge25.html).

![Smac Planner Fig. 1](https://arxiv.org/html/2401.13078v2/FrontFig.png)
*그림 — Smac Planner (Fig. 1): Smac Planner로 Nav2를 쓰는 산업용·수상 로봇들. 원형이 아닌 큰 몸체와 기구학 제약이 있는 로봇에 맞춘 계획기다. 출처: [arXiv:2401.13078](https://arxiv.org/abs/2401.13078)*

![BARN 환경](https://arxiv.org/html/2407.01862v1/content/figures/barn_worlds.png)
*그림 — BARN 환경 (Fig. 1): Gazebo의 BARN 세계 넷이고, 왼쪽에서 오른쪽으로 갈수록 어렵다. 2024년 대회는 시뮬레이션 예선 뒤 실물 결선을 치렀고, 행동복제 팀이 처음 실물 우승했다. 출처: [arXiv:2407.01862](https://arxiv.org/abs/2407.01862)*

**다음.** 계층형 스택은 유지되고 MPPI의 궤적 검증·운동 모델 같은 기능이 강해질 것이다. 학습·VLM 모듈은 코스트맵 층이나 critic으로 흡수될 가능성이 크다.
플릿은 탐색 코어에 학습 유도와 할당을 얹는 그림(1만 대 규모 [N7](https://arxiv.org/abs/2410.21415))이 가장 방어하기 쉽다. 내비 파운데이션 모델(NoMaD [N5](https://arxiv.org/abs/2310.07896), NavDP [N4](https://arxiv.org/abs/2505.08712), NaVILA [N6](https://arxiv.org/abs/2412.04453))은 대부분 프리프린트와 시뮬레이션 평가다.
Amazon DeepFleet의 이동 시간 10% 개선은 회사 주장이다 [N10](https://arxiv.org/abs/2508.08574). 오프로드(DARPA RACER)는 스핀오프로 상용화 중이지만 계획·제어 층을 공개하지 않았다 [N11](https://www.darpa.mil/news/2026/racer-finish-line).

![1만 대 플릿의 처리량과 계획 시간](https://arxiv.org/html/2410.21415v2/figures/exp/horizontal_bars2.png)
*그림 — 1만 대 플릿의 처리량과 계획 시간 (SILLM Fig. 1): 지도 6개, 로봇 1만 대에서 평균 처리량과 스텝당 계획 시간을 비교한다. (L)은 학습 기반, (S)는 탐색 기반이다. 모방학습 해법 SILLM이 처리량 40.98로 가장 높고, 탐색 기반 WPPL은 37.15에 스텝당 4.1 s가 걸린다. PIBT는 스텝당 0.014 s로 가장 빠르다. 출처: [arXiv:2410.21415](https://arxiv.org/abs/2410.21415)*

![NoMaD Fig. 4](https://arxiv.org/html/2310.07896v1/qualitative_rollout.png)
*그림 — NoMaD (Fig. 4): 실내·실외 탐색 주행. 한 시점에서 여러 방향의 미래 행동 샘플을 그린다(목표 마스킹 diffusion). 출처: [arXiv:2310.07896](https://arxiv.org/abs/2310.07896)*

**travplan과 닿는 곳.** travplan의 아래 층(MPPI)은 이 분야의 대세를 그대로 따른다. 치명 셀 같은 비미분 비용을 그대로 쓴다는 동인도 같다(B.18.6, Controller 문서 E.10). Planner D는 NoMaD·NavDP와 같은 "연구 단계" 칸에 있어, 배치 근거는 Guidance 폴백을 켠 스택(`planner_df+mppi`)으로 쌓는다.

**도로 자율주행 — 궤적 최적화는 검증과 후처리로 물러났다**(로보택시, 양산 ADAS, NAVSIM, Autoware).

**쓰는 방식.** 오픈소스 기준선은 규칙 기반 결정에 Frenet DP·QP(Apollo)나 MPT(Autoware)를 붙이고 MPC·PP로 추종한다.
학계는 nuPlan에서 규칙 기반 PDM-Closed가 우승한 뒤(2023) [A1](https://arxiv.org/abs/2306.07962) 학습 플래너, 쿼리 기반 종단간(UniAD·VAD·SparseDrive), 여러 후보를 만들어 점수로 고르는 구조(DiffusionDrive [A3](https://arxiv.org/abs/2411.15139), GTRS [A2](https://arxiv.org/abs/2506.06664)) 순으로 옮겨 갔다. B.12.1이 이 흐름을 깊게 다룬다.

![PDM Fig. 1](https://arxiv.org/html/2306.07962v2/fig_1_v9.png)
*그림 — PDM (Fig. 1): 규칙 기반 IDM은 사람과 다른 차선을 골라 열린 루프 점수는 낮지만 도로에 머문다. 학습한 PDM-Open은 사람의 차선을 따라가다 0.5초 시뮬레이션 뒤부터 자기 오차를 키워 도로를 벗어난다. 출처: [arXiv:2306.07962](https://arxiv.org/abs/2306.07962)*

![DiffusionDrive Fig. 1](https://arxiv.org/html/2411.15139v3/paradigm_comp.png)
*그림 — DiffusionDrive (Fig. 1): E2E 패러다임 비교: 단일 회귀 / 어휘 샘플링 / 일반 diffusion / anchor truncated diffusion(제안). 출처: [arXiv:2411.15139](https://arxiv.org/abs/2411.15139)*

**대세와 근거.** 학계에서는 NAVSIM 공식 챌린지 3회가 모두 후보 생성과 스코어링 계열의 우승이었다. 양산 ADAS는 단일 종단간 네트워크를 내세운다(Tesla FSD v12, XPeng VLA 2.0 [A13](https://www.xpeng.com/news/019a56f54fe99a2a0a8d8a0282e402b7)).
로보택시는 대형 학습 모델에 명시적 검증층을 붙인다. Waymo는 교사 파운데이션 모델을 증류한 온보드 모델의 궤적을 독립 검증층이 물리 hard 제약과 교통 법규로 점검한다고 밝혔다 [A6](https://waymo.com/blog/2025/12/demonstrably-safe-ai-for-autonomous-driving/) [A7](https://waymo.com/blog/2026/08/10ailessons).
Mercedes CLA의 NVIDIA DRIVE AV는 종단간 모델과 병렬 고전 안전 스택의 조합이다 [A8](https://blogs.nvidia.com/blog/drive-av-mercedes-benz-cla/). Autoware도 Diffusion Planner 노드를 규칙 기반 구성 요소와 나란히 둔다 [A9](https://github.com/autowarefoundation/autoware_universe/tree/main/planning/autoware_diffusion_planner).

![GTRS 추론](https://arxiv.org/html/2506.06664v1/inference_.png)
*그림 — GTRS의 추론 (Fig. 2): 궤적 생성기가 낸 후보와 미리 만든 궤적 어휘를 합친 뒤, 두 채점기(GTRS-Dense, GTRS-Aug)가 센서 입력으로 점수를 매긴다. 두 점수의 평균이 가장 큰 궤적을 고른다. B.18.3이 NAVSIM 우승 스코어러로 드는 "후보 생성 + 채점" 구조다. 출처: [arXiv:2506.06664](https://arxiv.org/abs/2506.06664)*

**다음.** VLM·VLA와 RL 후학습(2025 Waymo 종단간 챌린지 1위 [A4](https://arxiv.org/abs/2506.11234)), 대규모 closed-loop RL [A5](https://proceedings.mlr.press/v305/jaeger25a.html)이 넓어진다. 추론 시점의 언어 단계를 없애는 흐름도 있다 [A13](https://www.xpeng.com/news/019a56f54fe99a2a0a8d8a0282e402b7).
평가 자체가 쟁점이다. NAVSIM 점수 산정 결함과 closed-loop 순위 역전이 보고됐다 [A10](https://arxiv.org/abs/2608.04896). 궤적 최적화와 MPC는 주 플래너보다 실현 가능성 투영, 제약 검증, 추종으로 남을 가능성이 크다.

**travplan과 닿는 곳.** Planner D가 후보 궤적 16개를 만들고 비학습 선택기로 하나를 고르는 구조는 이 분야의 "후보 생성 + 채점"과 같은 꼴이다. 다른 점은 독립 검증층이다. 로보택시는 학습 출력을 물리 제약과 법규로 따로 점검하고, travplan은 그 자리를 Guidance 폴백과 치명 셀 규칙이 나눠 맡는다(B.18.6).

**사족보행 — 궤적 최적화는 발 디딤, 참조, 교사 데이터로 남았다**(ANYmal, Spot, Unitree, Raibo, HOUND).

**쓰는 방식.** 2018–2022년에는 단일 강체 모델 convex MPC와 전신 제어(MIT Cheetah), 지각 NMPC [Q8](https://arxiv.org/abs/2208.08373), TAMOLS 같은 모델 기반 최적 제어가 보행 제어기 그 자체였다.
2019년 이후에는 GPU 병렬 시뮬레이션에서 PPO, 도메인 무작위화, 교사–학생 증류로 학습한 sim-to-real RL이 표준이 됐다 [Q1](https://arxiv.org/abs/1901.08652) [Q2](https://proceedings.mlr.press/v164/rudin22a.html). B.14.1이 이 전환을 RSL 계보로 읽는다.

![혼합 시뮬레이터로 정책 만들기](https://arxiv.org/html/1901.08652v1/img/Fig1.png)
*그림 — 정책을 만드는 단계 (Fig. 1): 물리 파라미터 식별, 액추에이터 네트워크 학습, 혼합 시뮬레이터에서 정책 학습, 실물 배치. 출처: [Hwangbo 외, Science Robotics 2019](https://arxiv.org/abs/1901.08652)*

**대세와 근거.** ANYbotics는 2023년 RL 보행을 운용 중인 로봇 전부에 배포했다고 밝혔다(자사 발표) [Q3](https://www.anybotics.com/news/superior-robot-mobility-where-ai-meets-the-real-world/).
Boston Dynamics는 Spot에서 여러 MPC 예측 지평을 병렬로 평가하던 부분을 RL 정책으로 대신하고 MPC는 유지하는 업데이트를 배포했다 [Q4](https://bostondynamics.com/blog/starting-on-the-right-foot-with-reinforcement-learning/). 이 구조는 B.16.4가 다룬다. DARPA SubT 우승 팀의 ANYmal도 학습 기반 보행이었다.
공개된 산업 구조는 RL 보행, 선택적인 모델 기반 층, 기하·의미 내비게이션을 쌓은 것이다.

![Spot의 이전 보행 제어](https://bostondynamics.com/wp-content/uploads/2024/03/legacy-locomotion-1024x325.png)
*그림 — Spot의 이전 보행 제어 (BD 블로그): 지형을 아는 경로 계획기가 궤적을 내면, 걸음새마다 하나씩 있는 보행 제어기 N개가 함께 풀고 선택기가 점수가 가장 높은 출력을 고른다. BD는 이 구조로 넘어짐 사이 평균 시간 수백 시간을 얻었지만, MPC 여러 개를 병렬로 평가하느라 온보드 연산과 에너지가 많이 든다고 적는다. 출처: [Boston Dynamics](https://bostondynamics.com/blog/starting-on-the-right-foot-with-reinforcement-learning/)*

![RL 정책을 넣은 Spot 보행 제어](https://bostondynamics.com/wp-content/uploads/2024/03/locomotion-with-rl-1024x131.png)
*그림 — RL 정책을 넣은 Spot 보행 제어 (BD 블로그): RL 정책이 경로 계획기의 궤적과 상태·지도를 받아 궤적과 걸음새를 내고, 보행 제어기 하나가 그것을 실행한다. 병렬 평가와 선택을 RL이 대신하고, 모델 기반 보행 제어기는 남았다. 출처: [Boston Dynamics](https://bostondynamics.com/blog/starting-on-the-right-foot-with-reinforcement-learning/)*

**다음.** 하이브리드가 가장 근거가 강하다. TO가 발 디딤 참조를 만들고 RL이 추종하는 DTC [Q5](B.14.2), 샘플링 발 디딤 플래너와 RL 추종기의 KAIST Raibo [Q6](B.16.5)가 그렇다.
TO 궤적 18만 개로 사전 학습한 뒤 RL로 다듬은 KAIST APT-RL [K4](https://arxiv.org/abs/2607.13579), 바퀴·다리 로봇의 계층형 RL 내비 [Q9](B.14.4)도 같은 흐름이다.
시뮬레이터 rollout 기반 샘플링 MPC(DIAL-MPC [Q7](https://arxiv.org/abs/2409.15610))는 학습 없는 대안이지만 실기 검증이 적은 신흥 단계다. 파운데이션 모델은 보행보다 상위 내비게이션과 점검에 먼저 들어왔다 [Q10](https://bostondynamics.com/blog/put-it-in-context-with-visual-foundation-models/).

![DTC Fig. 1](https://arxiv.org/html/2309.15462v2/intro.png)
*그림 — DTC (Fig. 1): 실내외에서 걷는 ANYmal이다. 왼쪽 아래 주황 테두리(Precision)는 나무 상자 징검돌과 좁은 다리처럼 디딜 곳이 드문 곳이고, 오른쪽 위 주황 테두리(Robustness)는 미끄러운 판, 기울어지는 덮개판, 매트로 덮은 구멍처럼 불확실성이 큰 곳이다. 콘크리트 잔해·계단·모래 비탈도 지난다. 출처: [arXiv:2309.15462](https://arxiv.org/abs/2309.15462)*

![DIAL-MPC](https://arxiv.org/html/2409.15610v1/images/sync_async.png)
*그림 — DIAL-MPC (Fig. 1): 확산 모델의 담금질(annealing)을 본뜬 두 겹의 샘플링 MPC다. 궤적 단위로는 샘플링 분산을 바꿔 가며 넓게 찾고, 행동 단위로는 지평 안의 위치마다 다른 분산을 쓴다. 학습 없이 실물 Go2의 속도 추종과 7 kg 짐을 진 점프, 시뮬레이션의 상자 오르기와 휴머노이드 달리기를 해낸다. 출처: [arXiv:2409.15610](https://arxiv.org/abs/2409.15610)*

**travplan과 닿는 곳.** 이 분야의 대세인 RL 실행 층은 travplan에서 `TinyPolicy`(TP-0128)뿐이고, 벤치마크 스택에는 아직 들어가지 않았다. Spot처럼 모델 기반 제어기는 남기고 그 앞의 선택만 학습에 맡기는 구조는, travplan이 학습 Planner 아래에 MPPI를 두는 분리와 닮았다(B.18.6).

**휴머노이드 — 궤적 최적화는 보상, 참조, 데이터 생성기다**(Atlas, Figure, Digit, Unitree G1, GR00T).

**쓰는 방식.** 고전 스택은 ZMP·LIPM·DCM 발자국 계획, centroidal·전신 MPC, 1 kHz QP 전신 제어였다. 2023–24년에 GPU 병렬 PPO sim-to-real이 기본값이 됐다 [H1](https://arxiv.org/abs/2303.03381).
2024–25년에는 사람 모캡을 리타기팅해 따라가는 전신 제어(ASAP [H6](https://arxiv.org/abs/2502.01143) 등)가 가장 활발한 주제가 됐다. 2025–26년에는 이것을 키운 행동 파운데이션 모델(SONIC [H5](https://arxiv.org/abs/2511.07820)), 지각 기반 전신 파쿠르 [H10](https://arxiv.org/abs/2601.07718), System 2·1·0 VLA 계층이 부상했다. 모방 문서 §I와 B.16.1·B.16.6이 이 줄기를 다룬다.

![Real-World Humanoid Locomotion Fig. 1](https://arxiv.org/html/2303.03381v2/cover_fig_outdoor_v5.png)
*그림 — Real-World Humanoid Locomotion (Fig. 1): 캠퍼스 광장, 나무다리, 주차된 차 옆 보도, 경기장 잔디와 트랙, 건물 앞 길, 차도의 횡단보도, 교내 문(Sather Gate), 정지 표지판이 선 보도에서 걷는 Digit이다. 원문은 콘크리트·고무·잔디 같은 재질과 맑은 오후·젖은 아침 같은 상태가 학습에 없던 것이라고 적는다. 출처: [arXiv:2303.03381](https://arxiv.org/abs/2303.03381)*

![SONIC 방법 개요](https://arxiv.org/html/2511.07820v4/fig6_method_overview.png)
*그림 — SONIC (방법 개요): 게임패드·VR·영상·글 명령을 운동학 Planner, PICO VR 도구, GEM 사람 동작 생성기가 동작으로 바꾼다. 로봇·혼합·사람 인코더가 그 동작을 양자화한 범용 토큰으로 만들고, 제어 디코더가 로봇 관절 명령을 낸다. 출처: [arXiv:2511.07820](https://arxiv.org/abs/2511.07820)*

**대세와 근거.** 공개 기술 발표가 있는 회사는 모두 보행 저수준을 시뮬레이션 RL로 옮겼다. Figure는 Helix 02의 System 0이 손으로 짠 C++ 109,504줄을 대체했다고 밝혔다 [H2](https://www.figure.ai/news/helix-02) [H11](https://www.figure.ai/news/reinforcement-learning-walking).
Agility는 작은 LSTM이 IK·ID 기반 제어를 대체했고 [H3](https://www.agilityrobotics.com/content/training-a-whole-body-control-foundation-model), NVIDIA GR00T는 하체 RL과 상체 IK를 쓴다 [H12](https://developer.nvidia.com/blog/building-generalist-humanoid-capabilities-with-nvidia-isaac-gr00t-n1-6-using-a-sim-to-real-workflow/). 예외는 BD로, 450M 파라미터 LBM이 BD의 MPC 기반 인터페이스 위에서 30 Hz로 돈다 [H4](https://bostondynamics.com/blog/large-behavior-models-atlas-find-new-footing/).
Tesla·1X·Apptronik·UBTech은 보행 알고리즘을 공개하지 않았고, 학계 신규 논문 대다수는 Unitree G1에서 검증한다.

![Atlas LBM 정책 구조](https://bostondynamics.com/wp-content/uploads/2025/08/Atlas-TRI-Blog-Post-Policy-Architecture-Diagram-v2e-1024x372.png)
*그림 — Atlas LBM의 정책 구조 (BD·TRI 블로그): 영상, 고유 감각, 언어 지시를 받아 확산 transformer가 flow matching 손실로 행동 묶음을 내고, 전신 Atlas를 30 Hz로 움직인다. 행동은 손·발·몸통 자세와 그리퍼 같은 목표이고, 그 아래는 BD의 MPC 기반 제어가 맡는다. 출처: [Boston Dynamics](https://bostondynamics.com/blog/large-behavior-models-atlas-find-new-footing/)*

**다음.** 모션 추적을 키운 범용 저수준 제어기가 속도 명령 보행을 흡수할 가능성이 높다. VLA와 전신 제어기 사이의 인터페이스(기저 속도, 발·손 자세, 모션 토큰)가 경쟁 지점이 된다.
MPC와 TO는 온라인 루프 대신 보상·참조·데이터 생성(AMO [H8](https://arxiv.org/abs/2505.03738), MPC 가이드 RL [H9](https://arxiv.org/abs/2606.05687))과 상위 계획 쪽으로 가고, 저차 모델 MPC 연구도 이어진다 [H7](https://arxiv.org/abs/2509.04722).
대회는 원격 조종에 감점을 주고 완전 자율을 요구하는 쪽으로 바뀌고 있다 [H13](https://en.wikipedia.org/wiki/Beijing_E-Town_Half-Marathon) [H14](https://en.wikipedia.org/wiki/World_Humanoid_Robot_Games).

![AMO 시스템 개요](https://arxiv.org/html/2505.03738v1/main.png)
*그림 — AMO (Fig. 2): 네 단계다. (1) 모캡과 몸통 명령에서 궤적 최적화로 AMO 데이터셋을 만들어 AMO 망을 지도학습한다. (2) 그 망을 넣어 시뮬레이션에서 RL 교사를 학습하고 학생 정책으로 증류한다. (3) 실물은 IK와 리타기팅으로 원격조종한다. (4) 그 기록으로 transformer 자율 정책을 모방학습한다. 궤적 최적화가 온라인 루프가 아니라 데이터 생성기로 쓰인 예다. 출처: [arXiv:2505.03738](https://arxiv.org/abs/2505.03738)*

**travplan과 닿는 곳.** 휴머노이드에서 경쟁 지점이 된 "위층과 전신 제어기 사이의 인터페이스"는 travplan에서 Planner가 넘기는 시간 인덱스 궤적(4 s, 40스텝)이다. 파운데이션 모델이 들어온다면 그 위에 경유점·서브골로 얹힌다(B.18.6). 사람 동작 모방의 학습 절차는 모방 문서 I.14가 travplan에 잇는다.

#### B.18.3 분야를 가로지르는 흐름

**여덟 흐름이 여러 분야에 함께 나타난다.** 가장 큰 둘은 저수준 제어의 RL 전환과 궤적 최적화의 자리 이동이다.

| 흐름 | 무슨 일이 일어나나 | 분야 |
|---|---|---|
| 저수준 제어는 RL로 | GPU 병렬 시뮬레이션(Isaac Lab [C1](https://arxiv.org/abs/2511.04831), MuJoCo Playground [C2](https://arxiv.org/abs/2502.08844))과 PPO, 증류가 다리 로봇 보행과 드론 레이싱의 기본값이 됐다. 드론 레이싱에서는 RL이 더 나은 목적 함수를 최적화한다는 분석이 나왔다 [C3](https://arxiv.org/abs/2310.10943). 인프라는 Newton·MuJoCo Warp로 모이는 중이지만 단일 표준은 아니다 [C8](https://developer.nvidia.com/blog/newton-adds-contact-rich-manipulation-and-locomotion-capabilities-for-industrial-robotics/) [C13](https://github.com/unitreerobotics/unitree_rl_mjlab). 풀스케일 레이싱카와 도로는 예외로, 저수준은 여전히 MPC·LQR·PP다 | 사족, 휴머노이드, 드론 |
| 궤적 최적화의 자리 이동 | 스택 전체를 맡던 주 플래너에서 참조·교사 생성기(DTC [Q5](https://arxiv.org/abs/2309.15462)), 안전·검증층(Waymo [A7](https://waymo.com/blog/2026/08/10ailessons), SUPER의 MINCO 백업 궤적 [G1](https://www.science.org/doi/10.1126/scirobotics.ado6187)), 추종 제어기(BD Atlas [H4](https://bostondynamics.com/blog/large-behavior-models-atlas-find-new-footing/))로 옮겨 갔다. 레이싱카만 예외다 | 전 분야 |
| 해 하나에서 병렬 후보와 평가로 | Frenet 다항식 샘플링, MPPI의 critic rollout [N12](https://github.com/ros-navigation/navigation2/tree/main/nav2_mppi_controller), 샘플링 발 디딤, DIAL-MPC [Q7](https://arxiv.org/abs/2409.15610), NAVSIM 우승 스코어러 [A2](https://arxiv.org/abs/2506.06664)가 같은 패턴이다. 공통 동인은 GPU 병렬성, 그리고 코스트맵·학습 traversability·규칙 지표 같은 비미분 비용을 그대로 쓸 수 있다는 점이다. 확산과 MPPI의 이론적 연결이 둘을 잇는다 [C10](https://arxiv.org/abs/2407.01573) | 도로, 모바일, 레이싱, 다리 |
| 파운데이션 모델은 위층으로 | 확산·flow 행동 헤드(Diffusion Policy [C4](https://arxiv.org/abs/2303.04137), π0 [C5](https://arxiv.org/abs/2410.24164))를 단 VLM·VLA가 장면 추론과 서브골·중간 명령을 맡고, 실시간 균형과 충돌 회피는 빠른 학습형 전신 제어기나 MPC에 맡긴다(Helix 02 [H2](https://www.figure.ai/news/helix-02), GR00T N1.6 [H12](https://developer.nvidia.com/blog/building-generalist-humanoid-capabilities-with-nvidia-isaac-gr00t-n1-6-using-a-sim-to-real-workflow/), BD–TRI LBM [H4](https://bostondynamics.com/blog/large-behavior-models-atlas-find-new-footing/), NaVILA [N6](https://arxiv.org/abs/2412.04453), DriveVLM [A12](https://arxiv.org/abs/2402.12289)). 선도 기업이 수렴하는 단계이지 산업 표준은 아니다 | 휴머노이드, 모바일, 사족, 도로 |
| 월드 모델은 시뮬레이터와 평가기로 먼저 | 도로에서 가장 먼저 산업화됐고(Waymo World Model [A11](https://waymo.com/blog/2026/02/the-waymo-world-model-a-new-frontier-for-autonomous-driving-simulation/), Cosmos [C7](https://arxiv.org/abs/2501.03575)), 로봇에서는 정책 평가(Veo 시뮬레이터 [C6](https://arxiv.org/abs/2512.10675))에 쓰인다. 계획에 직접 쓰는 연구(DreamerV3 [C12](https://www.nature.com/articles/s41586-025-08744-2), NWM [N15](https://arxiv.org/abs/2412.03572))는 늘지만, 실시간 제어 루프 안에서 월드 모델을 MPC 모델로 쓴 배치 사례는 없다 | 도로, 휴머노이드, 모바일 |
| 데이터와 embodiment 스케일링 | 휴머노이드는 모캡 수천 시간을 전신 제어 prior로 [H5](https://arxiv.org/abs/2511.07820), 사족은 절차 생성 embodiment 수백 개로 정책 하나를 [C11](https://arxiv.org/abs/2505.05753), 모바일은 여러 플랫폼의 데이터로 내비 모델을 학습하고 [N14](https://arxiv.org/abs/2509.19480), 도로는 계획 모델의 멱법칙 스케일링을 보고했다 [A14](https://arxiv.org/abs/2506.08228). 교차 embodiment 모델의 산업 배치 증거는 아직 없다 | 휴머노이드, 사족, 모바일, 도로 |
| 인증이 층을 가른다 | 학습이 안전 기능을 맡으면 제3자 인증과 고장률 논증의 비용이 급증한다. 그래서 학습은 성능층, 결정론 로직은 안전층으로 나뉜다(B.18.4) [P1](https://single-market-economy.ec.europa.eu/sectors/mechanical-engineering/machinery_en) [P3](https://downloads.ctfassets.net/9i0s3p5vkth9/Gx5t3M6aWWUk8yEsXIZ8N/bf9767dfeb33360114438df17739d8be/Aurora_Driverless_Safety_Report_2025_with_Addendum.pdf) | 모바일, 휴머노이드, 도로 |
| 평가의 현실화 | open-loop에서 closed-loop로(도로, 점수 신뢰성 논란 [A10](https://arxiv.org/abs/2608.04896)), 단독에서 6대 동시 결승으로(레이싱 [R11](https://www.tii.ae/news/world-first-autonomous-racing-leaps-forward-abu-dhabi-a2rl-season-2-showcases-record-speed)), 처리량에서 실행 지연·풋프린트로(창고 MAPF [N9](https://github.com/MAPF-Competition/Start-Kit)), 원격 조종에서 완전 자율 의무로(휴머노이드 대회 [H14](https://en.wikipedia.org/wiki/World_Humanoid_Robot_Games)). 다중 에이전트 계획이 공통 과제로 떠올랐지만 대부분 시뮬레이션 단계다 | 도로, 레이싱, 모바일, 휴머노이드 |

#### B.18.4 보이지 않던 층: 인증, 원격 지원, 산업 현장

**로봇 한 대의 계획기만 비교하면 놓치는 것이 셋 있다.** 실제 배치는 제도(인증·규제), 운용(원격 지원), 규모(산업 현장)가 감싼 채로 돈다.

**인증과 규제.** 학습 정책이 안전 기능을 맡는 순간 제3자 인증과 고장률 논증이 필요해져 비용이 급증한다.
그래서 산업은 학습을 성능층에 두고, 등급을 받은 결정론 안전층(안전 스캐너 보호 필드, 안전 PLC, 속도·분리 감시)을 경계로 세운다.
EU 기계류 규정 2023/1230(2027-01-20 적용)은 AI 기반 안전 기능을 가진 기계를 새로 규율한다 [P1](https://single-market-economy.ec.europa.eu/sectors/mechanical-engineering/machinery_en) [P2](https://artificialintelligenceact.eu/article/6/). 자율주행은 UL 4600 safety case로 학습 요소를 논증해 받아들인다 [P3](https://downloads.ctfassets.net/9i0s3p5vkth9/Gx5t3M6aWWUk8yEsXIZ8N/bf9767dfeb33360114438df17739d8be/Aurora_Driverless_Safety_Report_2025_with_Addendum.pdf).
학계의 안전 필터 [C9](https://arxiv.org/abs/2309.05837)도 소프트웨어 자체가 인증을 받기 전에는 안전층이 아니다. 이족 휴머노이드는 동력을 끊으면 넘어지는 fail-passive 공백 때문에 인증 경로가 아직 열려 있다 [P4](https://arxiv.org/abs/2608.02809) [P5](https://nvidianews.nvidia.com/news/nvidia-announces-halos-for-robotics-the-industrys-first-full-stack-safety-system-for-physical-ai).
계획기에 주는 뜻은 결정론 안전층 안쪽에서 움직이는 성능층이라는 것이다. 보장이 없는 페널티 기반 최적화는 인증 논증에서 약점이다(원 문서의 추론).

**원격 지원과 오프보드 계획.** Waymo는 동시 근무하는 원격 지원 요원 약 70명이 차량 3,000대에 조언만 한다. 조향과 제동은 하지 않고, 차량은 조언을 거부할 수 있다. 편도 지연 중앙값은 약 150 ms(미국)다 [P6](https://waymo.com/blog/2024/05/fleet-response/) [P7](https://waymo.com/blog/shorts/advice-not-control-the-role-of-remote-assistance/).
로보택시 7개 회사 모두 원격 지원 빈도를 공개하지 않았고, 원격 운전을 허용하는 곳은 Tesla뿐이다 [P9](https://techcrunch.com/2026/03/31/robotaxi-companies-refuse-to-say-how-often-their-avs-need-remote-help/). 캘리포니아는 2026-04 원격 운전자·보조원의 면허·교육 기준을 도입했다 [P18](https://www.dmv.ca.gov/portal/news-and-media/new-autonomous-vehicle-regulations-strengthen-oversight-and-enforcement-authorize-trucks-and-transit/).
NTSB가 조사 중인 2026-01 사건에서는 원격 요원의 답이 계획기 판단에 들어가 차량이 정지 신호를 켠 스쿨버스를 지나쳤다. 원인은 아직 판정 전이다 [P8](https://www.ntsb.gov/investigations/Pages/HWY26FH007.aspx).
퍼서비어런스는 주행의 90% 이상을 온보드 ENav로 달린다 [P12](https://www.jpl.nasa.gov/news/nasas-perseverance-mars-rover-ready-to-roll-for-miles-in-years-ahead/) [P13](https://ieeexplore.ieee.org/document/11265757). 2025-12에는 Claude가 궤도 영상과 경사 자료로 경유점을 만들고, 디지털 트윈에서 변수 50만 개 이상을 검증한 뒤 210 m와 246 m를 달렸다. 경유점 사이는 여전히 온보드 AutoNav가 맡았다 [P10](https://www.jpl.nasa.gov/news/nasas-perseverance-rover-completes-first-ai-planned-drive-on-mars/) [P11](https://www.anthropic.com/features/claude-on-mars).
계획기에 주는 뜻은, 파운데이션 모델은 전략적 경유점을 넘기고 실시간 루프는 보수적인 온보드 실행기가 쥔다는 것이다. 대형 모델을 검증 없이 루프에 넣은 공개 사례는 없다.

**산업 현장.** 광산 무인 운반에서는 Komatsu가 초대형 자율 트럭 누적 1,000대를 커미셔닝했고(2026-04) [P14](https://www.komatsu.jp/en/newsroom/2026/20260422), 중국 EACON은 3,500대 이상이라고 밝힌다(2026-08, 자사 발표, 톤급이 다르다) [P15](https://www.eacon.com/news/827.html). 경로 계획 알고리즘은 공개하지 않는다.
무인 화물 트럭은 Aurora가 무인 노선을 10개로 늘렸다(2026-02) [P16](https://ir.aurora.tech/news-events/press-releases/detail/132). 농업에서는 Deere 자율 트랙터가 카메라 16대와 신경망으로 약 100 ms에 주행 가능 여부를 판정한다 [P17](https://www.deere.com/en-us/products-solutions/tractors/autonomous-tractor/).
창고 대회는 탐색 기반이 이기고, 학습은 탐색과 결합한 하이브리드로 들어온다 [N7](https://arxiv.org/abs/2410.21415) [N9](https://github.com/MAPF-Competition/Start-Kit).
공통점은 제한된 운행 영역, 중앙 관제·원격 지원, 중복 설계, 외부 감사를 받은 safety case다. 산업은 규칙, 학계는 학습이라는 구도가 아니라, 학습을 가드레일 안에 가둔 하이브리드다.

#### B.18.5 한국에서는

**한국은 세계 흐름과 같으면서 두 가지가 두드러진다.** 다리 로봇 연구는 하이브리드 성향이 강하고, 실외 배송 로봇은 인증이 설계를 이끈다.

| 연구실 | 대표 성과 | 방식 |
|---|---|---|
| KAIST 황보제민(RaiSim, Raibo) | 변형 지형 보행 [K1](https://www.science.org/doi/10.1126/scirobotics.ade2256), 이산 지형 고속 주행 [Q6](https://arxiv.org/abs/2506.02835), RAIBO2 풀코스 마라톤 완주(2024-11) [K7](https://news.kaist.ac.kr/newsen/html/news/?mode=V&amp;mng_no=41590) | RL. 구동기·지형 모델을 학습에 넣고, 샘플링 발 디딤과 RL 추종을 묶는다 |
| KAIST 박해원(HOUND, MARVEL) | 자석 발 벽 등반 [K2](https://www.science.org/doi/10.1126/scirobotics.add1017), Contact-Implicit MPC [K3](https://arxiv.org/abs/2312.08961), APT-RL [K4](https://arxiv.org/abs/2607.13579) | MPC와 RL 병행. 최근에는 궤적 최적화를 RL의 교사로 쓴다 |
| KAIST 명현 | DreamWaQ [K5](https://arxiv.org/abs/2301.10602), DreamWaQ++ [K6](https://arxiv.org/abs/2409.19709), ICRA 2023 사족 로봇 대회 우승 | 고유감각과 외부 감각을 융합하는 RL |
| 서울대 박재흥(TOCABI) | 토크 기반 이족 RL [K8](https://researchwith.njit.edu/en/publications/torque-based-deep-reinforcement-learning-for-task-and-robot-agnos) | 토크 제어 전통 위의 RL |

RAIBO2 마라톤은 자율 내비게이션이 아니라 보행 내구성 실증이다. 자율 주행은 후속 과제로 명시됐다.
레인보우로보틱스 RBQ는 동역학 기반 보행과 AI 보행을 결합하고 전환한다고 밝힌다 [K23](https://rainbow-robotics.com/%EC%A0%9C%ED%92%88%EC%86%94%EB%A3%A8%EC%85%98/%EC%82%AC%EC%A1%B1%EB%B3%B4%ED%96%89-%EB%A1%9C%EB%B4%87/rbq-series). 상용 다리 로봇 제어의 대표 레퍼런스인 Boston Dynamics는 현대차그룹 소유이고, Spot은 MPC와 RL, Atlas는 MPC 위의 LBM이다 [Q4](https://bostondynamics.com/blog/starting-on-the-right-foot-with-reinforcement-learning/) [H4](https://bostondynamics.com/blog/large-behavior-models-atlas-find-new-footing/) [K22](https://bostondynamics.com/blog/boston-dynamics-unveils-new-atlas-robot-to-revolutionize-industry/).
휴머노이드 산업은 대부분 발표·실증 단계이고, 현장 투입이 보도된 사례는 바퀴형이다. 정부는 K-휴머노이드 연합(2025-04, 2030년까지 민관 1조 원 이상) [K9](https://www.motir.go.kr/kor/article/ATCL3f49a5a8c/170404/view?mno=&amp;pageIndex=1&amp;rowPageC=0&amp;displayAuthor=&amp;searchCategory=0&amp;schClear=on&amp;startDtD=&amp;endDtD=&amp;searchCondition=1&amp;searchKeyword=%ED%9C%B4%EB%A8%B8%EB%85%B8%EC%9D%B4%EB%93%9C)과 KIST 주관 504억 원 과제(2026–2030, KAPEX 기반) [K10](https://www.korea.kr/news/policyNewsView.do?newsId=148964548)를 진행한다.

**실외 배송 로봇은 2023-11 지능형로봇법·도로교통법 개정으로 시작됐다.** 운행안전인증을 받고 보험에 든 실외이동로봇이 보도를 다닐 수 있게 됐다 [K11](https://www.korea.kr/news/policyNewsView.do?newsId=148922726).
인증 단위는 로봇과 관제 장치 한 묶음이다. 심사 항목은 규격·운행 속도, 겉모양, 동적 특성, 주변 인식, 비상 정지, 방수, 횡단보도 통행, 관제 장치의 8개다.
2025-11 고시 개정으로 항목이 16개에서 8개로, 심사 기간이 60일에서 30일로 줄었다 [K13](https://www.kmcc.go.kr/download.do?fileSeq=62128). 개정 전 기준으로는 최고 속도가 질량에 연동돼 100 kg 이하 15 km/h, 100–230 kg 10 km/h, 230 kg 초과 5 km/h였다 [K14](https://zdnet.co.kr/view/?no=20230728173101).
한국로봇산업진흥원(KIRIA)에는 2026-09-11 기준 22개 모델, 10개 회사가 등록돼 있다 [K12](https://www.kiria.org/portal/cert/portalCertEstiStats.do).

| 회사 | 인증 모델 | 공개된 스택 | 규모 |
|---|---|---|---|
| 뉴빌리티 | 6 | 카메라 5대, 라이다 없음, 딥러닝 3D 인지 [K25](https://www.hellot.net/news/article.html?no=111539) | 2025년 말 305대(실내외) [K17](https://zdnet.co.kr/view/?no=20251223101843) |
| 로보티즈 | 5 | 1호 인증, 5세대에 3D 라이다 첫 탑재(2026 하반기 출시 예정) [K18](https://zdnet.co.kr/view/?no=20260529134003) | 약 200대, 2026년까지 약 2,000대 목표 [K24](https://zdnet.co.kr/view/?no=20251218101741) |
| 우아한형제들(딜리) | 3 | 3D 점군 지도 SLAM, 모션 플래닝은 최적화 기반과 학습 기반(종류 비공개) [K16](https://www.newstomato.com/ReadNews.aspx?no=1243901) | 주행 거리 99% 이상 무개입(회사 발표) |
| 현대자동차 | 1 | MobED Pro 조건부 인증(횡단보도 통행 불가, 가시거리 내 운행) [K20](https://edaily.co.kr/News/Read?mediaCodeNo=257&amp;newsId=03978646645485328), 신호 정보 연계 횡단 실증(2024-08) [K19](https://www.hyundaimotorgroup.com/ko/news/CONT0000000000158712) | 제한 구역 운용 전제 |
| 네이버랩스 | 1 | 실외 인증 Lungo, 1784 클라우드 로봇 인프라 [K26](https://1784.navercorp.com/) | 비공개 |

로컬 플래너 알고리즘은 어느 회사도 공개하지 않았다. 인증 조건을 보면 계획 문제의 핵심은 민첩성이 아니다.
규칙을 지키기 위한 이산 결정, 보행자에 가까워지면 줄이거나 멈추는 속도, 신호 시간 창, 원격 개입이 핵심이다(원 문서의 분석). 규모는 국내 최대 운영사가 수백 대, 미국 Serve Robotics가 2,000대 이상이다 [K21](https://www.globenewswire.com/news-release/2025/12/12/3204583/0/en/Serve-Robotics-Builds-2-000-Autonomous-Delivery-Robots-Creating-Largest-Sidewalk-Delivery-Fleet-in-the-U-S.html).
연구 쪽에서는 KAIST LiCS가 BARN 2024를 행동복제로 우승했다 [K15](https://arxiv.org/abs/2406.14947). 규모 수치와 스택 서술 가운데 뉴스로만 확인한 것은 근거 목록에 '헤드라인'으로 표시했다.

#### B.18.6 travplan에 주는 의미

**travplan의 두 층은 이 지형에서 서로 다른 분야의 대세를 따른다.** 아래 층(MPPI)은 모바일 로봇의 대세이고, 위 층(학습 Planner)은 다리 로봇과 도로의 부상 흐름이다.
원 문서는 궤적 최적화가 학습과 결합하는 자리를 세 구조로 나눴다. 분류와 예시 배치는 원 문서의 해석이다.

| 구조 | 위 | 가운데 | 아래 | 예 |
|---|---|---|---|---|
| ① 생성 + 최적화 보증 | 학습 생성기(확산·VLA·RL 정책)가 후보·참조를 낸다 | 최적화가 투영·백업 궤적·검증으로 보증한다 | MPC·기하 제어 | SUPER의 백업 궤적 [G1](https://www.science.org/doi/10.1126/scirobotics.ado6187), Waymo 검증층 [A6](https://waymo.com/blog/2025/12/demonstrably-safe-ai-for-autonomous-driving/) |
| ② 최적화 교사 + 학습 실행 | 최적화가 참조·교사·대량 궤적을 만든다 | 증류·모방·RL 미세 조정 | 학습 정책이 보행·비행을 실행 | DTC [Q5](https://arxiv.org/abs/2309.15462), APT-RL [K4](https://arxiv.org/abs/2607.13579) |
| ③ 3층 | 학습 상위층이 예측·모드·경유점을 낸다(150 ms에서 수 초 늦게) | 최적화가 20 Hz로 재계획하고 사후 검증한다 | MPC·RL 추종기 | YOPO 개선판의 MINCO 표현 [L3](https://arxiv.org/abs/2608.15741), 퍼서비어런스 [P10](https://www.jpl.nasa.gov/news/nasas-perseverance-rover-completes-first-ai-planned-drive-on-mars/) |

travplan을 이 표에 놓으면 ③에 가깝고 가운데 층이 얇다. Planner D(flow matching)가 위에서 경로를 내고, MPPI·NMPC가 그것을 따라가며 지형과 보행자를 로컬로 피한다.
가운데의 검증 역할은 지금 Guidance 폴백(`planner_df`)과 치명 셀 규칙이 나눠 맡는다. 폴백은 SUPER의 백업 궤적과 같은 자리이고, 둘 다 학습 출력이 실패할 때 비학습 경로로 물러난다.

| B.18.1의 방식 계열 | travplan의 해당 부품 | 이 절이 말하는 것 |
|---|---|---|
| 샘플링 MPC | `MPPIController`·`mppi_plant_lag`(주력 Controller) | 모바일 로봇에서 Nav2 기본값이 된 선택과 같다. 비미분 비용(치명 셀, 이진 충돌)을 그대로 쓸 수 있다는 동인이 travplan이 MPPI를 남긴 이유(2026-09-30의 두 갈래 결정, Controller 문서 E.10)와 같다 |
| 모델 기반 제어·궤적 최적화 | `MPCController`(acados NMPC), 잔차 GP | hard 제약과 튜브를 품는 쪽이다. 레이싱카처럼 모델이 맞을 때 강하고, plant 지연 아래에서는 MPPI보다 나빴다(TP-0152) |
| 탐색·샘플링 계획 | `GuidancePlanner`(Dijkstra), Guidance 폴백 | 모바일 로봇의 전역 계획(NavFn·Smac)과 같은 자리다. travplan에서는 기준선이자 안전 폴백이다 |
| 종단간·학습형 플래너, 모방학습 | Planner D(flow matching, DAgger, RL 후학습 TP-0066) | 모바일 로봇에서 NoMaD·NavDP처럼 아직 연구 단계로 분류된 칸이다. 배치 근거는 폴백을 켠 스택(`planner_df+mppi`)으로 쌓는다 |
| 강화학습 sim-to-real | `TinyPolicy`(TP-0128, 진화 전략) | 다리 로봇에서 대세인 칸이다. travplan의 학습 Controller는 Playground 시연에서 시작했고, 벤치마크 스택에는 아직 들어가지 않았다 |
| 파운데이션 모델·월드 모델 | 없음 | 위층(경유점·서브골)으로 들어오는 흐름이라, 들어온다면 Planner 위에 얹힌다 |

여기서 travplan의 빈 곳 셋이 보인다. 첫째, 결정론 안전층이 없다. MPPI의 치명 셀 비용과 Guidance 폴백은 성능층 안의 장치이고, 인증을 받을 수 있는 독립 감시(속도·분리 감시, 비상 정지)는 아직 설계하지 않았다. CBF-QP류 안전 필터(Controller 문서 C)는 라이선스 문제로 보류 중이고(ARCHITECTURE.md), 그것도 인증을 받기 전에는 안전층이 아니다.
둘째, 한국 실외이동로봇 인증의 심사 항목 가운데 횡단보도 통행과 관제 장치는 travplan 벤치마크가 다루지 않는다. 신호 시간 창과 규칙 이산 결정은 지금의 Planner 출력(경로·시간 인덱스 궤적)에 들어갈 자리가 없다.
셋째, 원격 지원 인터페이스가 없다. Waymo와 퍼서비어런스의 예는 늦게 도착하는 조언(150 ms에서 수 초)을 경유점으로 받고 실시간 루프는 온보드가 쥐는 구조다. travplan에 들인다면 Planner의 목표·서브골 입력이 그 자리다.

**읽을 때 주의.** 대세는 공개된 사례에 한정한 판단이다. PoliMOVE·Cavalier, Tesla Optimus·1X, 광산 OEM, 중국 사족 OEM, 국내 배송 로봇 회사는 계획·제어 알고리즘을 공개하지 않았다.
Figure·BD·NVIDIA·Waymo·Amazon·EACON의 수치는 회사 발표이고, 2026년 arXiv 논문 다수는 심사 전 프리프린트이자 시뮬레이션 검증이다. 근거의 수준은 원 문서 16절을 따른다.

<details markdown="1">
<summary>자세히: B.18의 근거 123건(원 문서 17절)</summary>

원 문서 17절의 목록을 번호 그대로 옮겼다. 기업 수치는 회사 발표이고 독립 검증이 아니다. (헤드라인)은 뉴스 보도로만 확인한 항목이다.

**자율주행 레이싱카**

- R1. Hoffmann, Sagmeister 외 (TUM Autonomous Motorsport), "Head-to-Head autonomous racing at the limits of handling in the A2RL challenge", *arXiv, 2026 (Science Robotics 투고)*. [arXiv:2602.08571](https://arxiv.org/abs/2602.08571) — A2RL 2024 우승 스택 — 오프라인 OCP 레이스라인 · 4 s 샘플링 다항식 · Tube MPC · EKF
- R2. Raji, Caporale, Gatti 외, Bertogna, "er.autopilot 1.0: The Full Autonomous Stack for Oval Racing at High Speeds", *Field Robotics, 2024*. [arXiv:2310.18112](https://arxiv.org/abs/2310.18112) — TII Unimore — IPOPT 최소시간 · Frenet · HPIPM MPC
- R3. Jardali, Pushp, Yu, Ali 외 (Indiana Univ.), "From Zero to High-Speed Racing: An Autonomous Racing Stack", *arXiv, 2025*. [arXiv:2512.06892](https://arxiv.org/abs/2512.06892) — PP → 선형 MPC → MPPI
- R4. Baumann, Ghignone, Kühne 외, Magno, "ForzaETH Race Stack—Scaled Autonomous Head-to-Head Racing on Fully Commercial Off-the-Shelf Hardware", *Journal of Field Robotics, 2024*. [arXiv:2403.11784](https://arxiv.org/abs/2403.11784) — 최소곡률 QP · Frenet 추월 · F1TENTH 우승
- R5. Evans, Trumpp, Caccamo 외, "Unifying F1TENTH Autonomous Racing: Survey, Methods and Benchmarks", *arXiv, 2024*. [arXiv:2402.18558](https://arxiv.org/abs/2402.18558) — 최적화 + 추종이 가장 빠르다는 벤치마크 결론
- R6. Ghignone, Baumann, Hu 외, "RLPP: A Residual Method for Zero-Shot Real-World Autonomous Racing on Scaled Platforms", *IEEE ICRA, 2025*. [arXiv:2501.17311](https://arxiv.org/abs/2501.17311) — Pure Pursuit 위 잔차 RL
- R7. Wurman, Barrett, Kawamoto 외, Kitano, "Outracing champion Gran Turismo drivers with deep reinforcement learning", *Nature 602:223–228, 2022*. [Nature](https://www.nature.com/articles/s41586-021-04357-7) — GT Sophy — GT7 상용 배포(2023)
- R8. Li, Zhao, Piccinini 외, "SGTP: Sampling-based Game-Theoretic Planning for Real-Time Multi-Vehicle Autonomous Racing", *arXiv, 2026*. [arXiv:2607.25388](https://arxiv.org/abs/2607.25388) — GPU 샘플링 게임이론 계획 — 시뮬레이션만
- R9. Shan, Lou, Zhou 외 (NTU · K2), "Toward the Cognitive--Physical Limits of Embodied Intelligence through a World-Model-Centric Autonomous Racing Agent", *arXiv, 2026*. [arXiv:2608.10618](https://arxiv.org/abs/2608.10618) — 학습 결정 정책 + CiLQR MPC, 실차 256 km/h
- R10. Jung, Finazzi, Seong 외, Shim (KAIST), "An Autonomous System for Head-to-Head Race: Design, Implementation and Analysis; Team KAIST at the Indy Autonomous Challenge", *Field Robotics, 2024 (arXiv 2023)*. [arXiv:2303.09463](https://arxiv.org/abs/2303.09463) — 결정 · minimum-jerk 계획 · 타당성 검사 계층
- R11. TII, "World First: Autonomous Racing Leaps Forward as Abu Dhabi A2RL Season 2 Showcases Record Speed", *TII 보도자료, 2025-11*. [링크](https://www.tii.ae/news/world-first-autonomous-racing-leaps-forward-abu-dhabi-a2rl-season-2-showcases-record-speed) — 6대 동시 결승
- R12. Betz, Zheng, Liniger 외, "Autonomous Vehicles on the Edge: A Survey on Autonomous Vehicle Racing", *IEEE Open Journal of ITS, 2022*. [arXiv:2202.07008](https://arxiv.org/abs/2202.07008) — 자율 레이싱 서베이

**모바일 로봇**

- N1. Nav2 maintainers, "nav2_bringup/params/nav2_params.yaml", *GitHub main 브랜치, 2026-09 열람*. [GitHub](https://github.com/ros-navigation/navigation2/blob/main/nav2_bringup/params/nav2_params.yaml) — 기본 FollowPath = MPPIController, 전역 = NavFn (Humble은 DWB)
- N2. Macenski, Booker, Wallace, Fischer, "Cost-Aware Kinematically Feasible Planning for Mobile and Surface Robotics", *IEEE Robotics and Automation Practice 1, 2026*. [arXiv:2401.13078](https://arxiv.org/abs/2401.13078) — Smac 계획기
- N3. Xiao, Xu, Datar, Warnell, Stone 외, "Autonomous Ground Navigation in Highly Constrained Spaces: Lessons learned from The 3rd BARN Challenge at ICRA 2024", *IEEE Robotics & Automation Magazine, 2024*. [arXiv:2407.01862](https://arxiv.org/abs/2407.01862) — 첫 종단간 모방학습 우승, 상위 팀 모두 상태기계 하이브리드
- N4. Cai, Peng, Yang 외, Pang, "NavDP: Learning Sim-to-Real Navigation Diffusion Policy with Privileged Information Guidance", *IEEE ICRA, 2026*. [arXiv:2505.08712](https://arxiv.org/abs/2505.08712) — 확산 궤적 생성 + critic 선택
- N5. Sridhar, Shah, Glossop, Levine, "NoMaD: Goal Masked Diffusion Policies for Navigation and Exploration", *IEEE ICRA, 2024*. [arXiv:2310.07896](https://arxiv.org/abs/2310.07896)
- N6. Cheng, Ji, Yang 외, Wang, "NaVILA: Legged Robot Vision-Language-Action Model for Navigation", *RSS, 2025*. [arXiv:2412.04453](https://arxiv.org/abs/2412.04453) — VLA 중간 명령 + RL 보행 실행
- N7. Jiang, Wang, Veerapaneni, Duhan, Sartoretti, Li, "Deploying Ten Thousand Robots: Scalable Imitation Learning for Lifelong Multi-Agent Path Finding", *IEEE ICRA, 2025*. [arXiv:2410.21415](https://arxiv.org/abs/2410.21415) — 학습 + 충돌 해소 탐색 하이브리드
- N8. Jiang 외, "Scaling Lifelong Multi-Agent Path Finding to More Realistic Settings: Research Challenges and Opportunities", *SoCS, 2024*. [arXiv:2404.16162](https://arxiv.org/abs/2404.16162) — League of Robot Runners 조건 — 최대 1만 대, 스텝당 1초
- N9. League of Robot Runners 주최측, "MAPF-Competition Start-Kit", *GitHub v3.1.0, 2026-04*. [GitHub](https://github.com/MAPF-Competition/Start-Kit) — 2026 실행 트랙 — 실행 지연 · 풋프린트
- N10. Agaskar, Siva 외, Pecora, Durham (Amazon Robotics), "DeepFleet: Multi-Agent Foundation Models for Mobile Robots", *arXiv, 2025*. [arXiv:2508.08574](https://arxiv.org/abs/2508.08574) — 10% 개선은 회사 주장, 논문은 오프라인 평가
- N11. DARPA, "RACER's finish line", *DARPA 뉴스, 2026-01-14*. [링크](https://www.darpa.mil/news/2026/racer-finish-line) — 스택을 '알고리즘 · 데이터셋 · 신경망 모델'로만 기술
- N12. Nav2 maintainers, "Model Predictive Path Integral Controller (nav2_mppi_controller)", *GitHub, 2023–2026*. [GitHub](https://github.com/ros-navigation/navigation2/tree/main/nav2_mppi_controller) — critic 기반 롤아웃 평가
- N13. Xiao 외 (GMU), "ICRA 2025 BARN Challenge", *대회 페이지, 2025*. [링크](https://people.cs.gmu.edu/~xiao/Research/BARN_Challenge/BARN_Challenge25.html)
- N14. Hirose, Glossop, Shah, Levine, "OmniVLA: An Omni-Modal Vision-Language-Action Model for Robot Navigation", *IEEE ICRA, 2026*. [arXiv:2509.19480](https://arxiv.org/abs/2509.19480) — 10개 플랫폼 9,500시간
- N15. Bar, Zhou, Tran, Darrell, LeCun, "Navigation World Models", *CVPR, 2025*. [arXiv:2412.03572](https://arxiv.org/abs/2412.03572)

**도로 자율주행**

- A1. Dauner, Hallgarten, Geiger, Chitta, "Parting with Misconceptions about Learning-based Vehicle Motion Planning", *CoRL, 2023*. [arXiv:2306.07962](https://arxiv.org/abs/2306.07962) — nuPlan 2023 우승 규칙 기반 PDM-Closed
- A2. Li 외 (NVIDIA), "Generalized Trajectory Scoring for End-to-end Multimodal Planning", *arXiv, 2025*. [arXiv:2506.06664](https://arxiv.org/abs/2506.06664) — GTRS — CVPR 2025 NAVSIM v2 우승
- A3. Liao, Chen 외, "DiffusionDrive: Truncated Diffusion Model for End-to-End Autonomous Driving", *CVPR, 2025*. [arXiv:2411.15139](https://arxiv.org/abs/2411.15139)
- A4. Rowe, de Schaetzen, Girgis, Pal, Paull, "Poutine: Vision-Language-Trajectory Pre-Training and Reinforcement Learning Post-Training Enable Robust End-to-End Autonomous Driving", *arXiv, 2025*. [arXiv:2506.11234](https://arxiv.org/abs/2506.11234) — 2025 Waymo 종단간 챌린지 1위
- A5. Jaeger, Dauner 외, "CaRL: Learning Scalable Planning Policies with Simple Rewards", *CoRL, 2025 (PMLR 305)*. [링크](https://proceedings.mlr.press/v305/jaeger25a.html)
- A6. Waymo, "Demonstrably Safe AI For Autonomous Driving", *Waymo Blog, 2025-12*. [링크](https://waymo.com/blog/2025/12/demonstrably-safe-ai-for-autonomous-driving/) — 교사 파운데이션 모델 → 증류 → 온보드 검증층 (회사 발표)
- A7. Waymo, "10 AI Lessons from Driving 200+ Million Fully Autonomous Miles", *Waymo Blog, 2026-08*. [링크](https://waymo.com/blog/2026/08/10ailessons) — 검증층이 물리 hard 제약 · 교통법규 점검 (회사 발표)
- A8. NVIDIA, "NVIDIA DRIVE AV Raises the Bar for Vehicle Safety as Mercedes-Benz CLA Earns Top Euro NCAP Award", *NVIDIA Blog, 2026-01*. [링크](https://blogs.nvidia.com/blog/drive-av-mercedes-benz-cla/) — 종단간 + 병렬 고전 안전 스택
- A9. Autoware Foundation · TIER IV, "autoware_diffusion_planner", *GitHub, 2025–2026*. [GitHub](https://github.com/autowarefoundation/autoware_universe/tree/main/planning/autoware_diffusion_planner)
- A10. Wei, Yu, Lai, Pang, Li, "When Shared Rollouts Fail in Defensive Driving Evaluation: A NAVSIM Score Basis Audit", *arXiv, 2026*. [arXiv:2608.04896](https://arxiv.org/abs/2608.04896)
- A11. Waymo, "The Waymo World Model: A New Frontier For Autonomous Driving Simulation", *Waymo Blog, 2026-02*. [링크](https://waymo.com/blog/2026/02/the-waymo-world-model-a-new-frontier-for-autonomous-driving-simulation/)
- A12. Tian, Gu 외, "DriveVLM: The Convergence of Autonomous Driving and Large Vision-Language Models", *CoRL, 2024*. [arXiv:2402.12289](https://arxiv.org/abs/2402.12289) — 느린 VLM + 기존 플래너
- A13. XPENG, "XPENG Shares Achievements in Physical AI Emergence: Unveils XPENG VLA 2.0", *XPENG 뉴스, 2025-11*. [링크](https://www.xpeng.com/news/019a56f54fe99a2a0a8d8a0282e402b7)
- A14. Baniodeh, Goel 외 (Waymo), "Scaling Laws of Motion Forecasting and Planning — Technical Report", *arXiv, 2025*. [arXiv:2506.08228](https://arxiv.org/abs/2506.08228)

**사족보행**

- Q1. Hwangbo, Lee, Dosovitskiy, Bellicoso, Tsounis, Koltun, Hutter, "Learning agile and dynamic motor skills for legged robots", *Science Robotics 4(26), 2019*. [arXiv:1901.08652](https://arxiv.org/abs/1901.08652) — actuator network — RL sim-to-real의 전환점
- Q2. Rudin, Hoeller, Reist, Hutter, "Learning to Walk in Minutes Using Massively Parallel Deep Reinforcement Learning", *CoRL, 2021 (PMLR 164)*. [링크](https://proceedings.mlr.press/v164/rudin22a.html) — legged_gym
- Q3. ANYbotics, "Superior Robot Mobility: Where AI Meets the Real World", *ANYbotics 뉴스, 2023-10*. [링크](https://www.anybotics.com/news/superior-robot-mobility-where-ai-meets-the-real-world/) — RL 보행을 전 운용 로봇에 (자사 발표)
- Q4. Boston Dynamics, "Starting on the Right Foot with Reinforcement Learning", *Boston Dynamics Blog, 2024*. [링크](https://bostondynamics.com/blog/starting-on-the-right-foot-with-reinforcement-learning/) — 병렬 MPC 지평 평가를 RL이 대신, MPC 유지
- Q5. Jenelten, He, Farshidian, Hutter, "DTC: Deep Tracking Control", *Science Robotics, 2024*. [arXiv:2309.15462](https://arxiv.org/abs/2309.15462) — TO 발디딤 참조 + RL 추종
- Q6. Kim, Oh, Park 외, Hwangbo (KAIST), "High-speed control and navigation for quadrupedal robots on complex and discrete terrain", *Science Robotics 10(102), 2025*. [arXiv:2506.02835](https://arxiv.org/abs/2506.02835) — 샘플링 발디딤 + RL 추종
- Q7. Xue, Pan, Yi, Qu, Shi, "Full-Order Sampling-Based MPC for Torque-Level Locomotion Control via Diffusion-Style Annealing", *IEEE ICRA, 2025*. [arXiv:2409.15610](https://arxiv.org/abs/2409.15610) — DIAL-MPC — Robot Manipulation and Locomotion 부문 최종후보
- Q8. Grandia, Jenelten, Yang, Farshidian, Hutter, "Perceptive Locomotion through Nonlinear Model Predictive Control", *IEEE T-RO, 2023*. [arXiv:2208.08373](https://arxiv.org/abs/2208.08373) — OCS2 기반 지각 NMPC
- Q10. Boston Dynamics, "Put It in Context with Visual Foundation Models", *Boston Dynamics Blog, 2024*. [링크](https://bostondynamics.com/blog/put-it-in-context-with-visual-foundation-models/) — Spot의 시각 파운데이션 모델 기반 위험물 회피

**휴머노이드**

- H1. Radosavovic, Xiao, Zhang, Darrell, Malik, Sreenath, "Real-world humanoid locomotion with reinforcement learning", *Science Robotics 9(89), 2024*. [arXiv:2303.03381](https://arxiv.org/abs/2303.03381)
- H2. Figure AI, "Introducing Helix 02: Full-Body Autonomy", *Figure 블로그, 2026-01*. [링크](https://www.figure.ai/news/helix-02) — System 0 — 학습형 전신 제어기 (회사 발표)
- H3. Agility Robotics, "Training a Whole-Body Control Foundation Model", *Agility 블로그, 2025-08*. [링크](https://www.agilityrobotics.com/content/training-a-whole-body-control-foundation-model) — 작은 LSTM이 IK · ID 기반 제어 대체
- H4. Boston Dynamics · Toyota Research Institute, "Large Behavior Models and Atlas Find New Footing", *Boston Dynamics Blog, 2025-08*. [링크](https://bostondynamics.com/blog/large-behavior-models-atlas-find-new-footing/) — 450M DiT, 30 Hz, MPC 기반 인터페이스
- H5. Luo, Yuan, Wang 외, Zhu (NVIDIA), "SONIC: Supersizing Motion Tracking for Natural Humanoid Whole-Body Control", *Science Robotics, 2026*. [arXiv:2511.07820](https://arxiv.org/abs/2511.07820)
- H6. He, Gao, Xiao 외, Shi, "ASAP: Aligning Simulation and Real-World Physics for Learning Agile Humanoid Whole-Body Skills", *RSS, 2025*. [arXiv:2502.01143](https://arxiv.org/abs/2502.01143)
- H7. Ghansah, Esteban, Ames, "Hierarchical Reduced-Order Model Predictive Control for Robust Locomotion on Humanoid Robots", *IEEE-RAS Humanoids, 2025*. [arXiv:2509.04722](https://arxiv.org/abs/2509.04722)
- H8. Li, Cheng, Huang, Yang, Qiu, Wang, "AMO: Adaptive Motion Optimization for Hyper-Dexterous Humanoid Whole-Body Control", *RSS, 2025*. [arXiv:2505.03738](https://arxiv.org/abs/2505.03738) — TO 생성 데이터 + sim-to-real RL
- H9. Li, Wu, Esteban, Yang, Drgoňa, Ames, "Accelerating and Scaling MPC-Guided Reinforcement Learning for Humanoid Locomotion and Manipulation", *arXiv, 2026*. [arXiv:2606.05687](https://arxiv.org/abs/2606.05687)
- H10. Zhu, Zhuang, Zhao, Lee, Zhao, "Hiking in the Wild: A Scalable Perceptive Parkour Framework for Humanoids", *arXiv, 2026*. [arXiv:2601.07718](https://arxiv.org/abs/2601.07718)
- H11. Figure AI, "Natural Humanoid Walk Using Reinforcement Learning", *Figure 블로그, 2025-03*. [링크](https://www.figure.ai/news/reinforcement-learning-walking)
- H12. NVIDIA, "Building Generalist Humanoid Capabilities with NVIDIA Isaac GR00T N1.6 Using a Sim-to-Real Workflow", *NVIDIA Technical Blog, 2026-01*. [링크](https://developer.nvidia.com/blog/building-generalist-humanoid-capabilities-with-nvidia-isaac-gr00t-n1-6-using-a-sim-to-real-workflow/) — 내비 헤드가 속도 명령으로 RL 전신 제어기 호출
- H13. Wikipedia, "Beijing E-Town Half-Marathon", *2026-09 열람*. [링크](https://en.wikipedia.org/wiki/Beijing_E-Town_Half-Marathon)
- H14. Wikipedia, "World Humanoid Robot Games", *2026-09 열람*. [링크](https://en.wikipedia.org/wiki/World_Humanoid_Robot_Games)

**분야 횡단**

- C1. Mittal, Roth, Tigue, Richard 외 (NVIDIA · ETH), "Isaac Lab: A GPU-Accelerated Simulation Framework for Multi-Modal Robot Learning", *arXiv, 2025*. [arXiv:2511.04831](https://arxiv.org/abs/2511.04831)
- C2. Zakka, Tabanpour, Liao 외, "MuJoCo Playground", *RSS, 2025*. [arXiv:2502.08844](https://arxiv.org/abs/2502.08844)
- C3. Song, Romero, Müller, Koltun, Scaramuzza, "Reaching the Limit in Autonomous Racing: Optimal Control versus Reinforcement Learning", *Science Robotics, 2023*. [arXiv:2310.10943](https://arxiv.org/abs/2310.10943)
- C4. Chi, Feng, Du, Xu, Cousineau, Burchfiel, Song, "Diffusion Policy: Visuomotor Policy Learning via Action Diffusion", *RSS, 2023*. [arXiv:2303.04137](https://arxiv.org/abs/2303.04137)
- C5. Black, Brown, Driess 외 (Physical Intelligence), "π0: A Vision-Language-Action Flow Model for General Robot Control", *RSS, 2025*. [arXiv:2410.24164](https://arxiv.org/abs/2410.24164)
- C6. Gemini Robotics Team 외, "Evaluating Gemini Robotics Policies in a Veo World Simulator", *arXiv, 2025*. [arXiv:2512.10675](https://arxiv.org/abs/2512.10675)
- C7. NVIDIA, "Cosmos World Foundation Model Platform for Physical AI", *arXiv, 2025*. [arXiv:2501.03575](https://arxiv.org/abs/2501.03575)
- C8. NVIDIA, "Newton Adds Contact-Rich Manipulation and Locomotion Capabilities for Industrial Robotics", *NVIDIA Technical Blog, 2026-03*. [링크](https://developer.nvidia.com/blog/newton-adds-contact-rich-manipulation-and-locomotion-capabilities-for-industrial-robotics/) — Newton 1.0 — 주 백엔드 MuJoCo Warp는 아직 미분 미지원
- C9. Hsu, Hu, Fisac, "The Safety Filter: A Unified View of Safety-Critical Control in Autonomous Systems", *Annual Review of Control, Robotics, and Autonomous Systems (게재 승인)*. [arXiv:2309.05837](https://arxiv.org/abs/2309.05837)
- C10. Pan, Yi, Shi, Qu, "Model-based Diffusion for Trajectory Optimization", *NeurIPS, 2024*. [arXiv:2407.01573](https://arxiv.org/abs/2407.01573)
- C11. Ai, Dai, Bohlinger 외, Su, "Towards Embodiment Scaling Laws in Robot Locomotion", *CoRL, 2025*. [arXiv:2505.05753](https://arxiv.org/abs/2505.05753)
- C12. Hafner, Pasukonis, Ba, Lillicrap, "Mastering diverse control tasks through world models", *Nature, 2025*. [Nature](https://www.nature.com/articles/s41586-025-08744-2) — DreamerV3
- C13. Unitree Robotics, "unitree_rl_mjlab", *GitHub, 2026*. [GitHub](https://github.com/unitreerobotics/unitree_rl_mjlab) — MuJoCo Warp 기반 공식 RL 저장소

**제도·운용·산업 현장**

- P1. European Commission, "Machinery — Regulation (EU) 2023/1230", *EC 공식 페이지, 2023–2026*. [링크](https://single-market-economy.ec.europa.eu/sectors/mechanical-engineering/machinery_en) — 2027-01-20 적용 · AI 기반 안전 기능 기계
- P2. Future of Life Institute (AI Act Explorer), "Article 6: Classification Rules for High-Risk AI Systems", *2026 갱신 — 비공식 편집본*. [링크](https://artificialintelligenceact.eu/article/6/) — 최적화 목적 AI는 안전 부품에서 제외
- P3. Aurora Innovation, "Aurora Driverless Safety Report 2025 (with VSSA Addendum July 2026)", *Safety report, 2025/2026*. [PDF](https://downloads.ctfassets.net/9i0s3p5vkth9/Gx5t3M6aWWUk8yEsXIZ8N/bf9767dfeb33360114438df17739d8be/Aurora_Driverless_Safety_Report_2025_with_Addendum.pdf) — UL 4600 safety case
- P4. Ding, Cui, Wang, Wen, "Toward Certified Functional Safety for Industrial Humanoid Robots: The Fail-Passive Gap and a Feasibility Study", *arXiv, 2026*. [arXiv:2608.02809](https://arxiv.org/abs/2608.02809)
- P5. NVIDIA, "NVIDIA Announces Halos for Robotics, the Industry's First Full-Stack Safety System for Physical AI", *NVIDIA Newsroom, 2026-06*. [링크](https://nvidianews.nvidia.com/news/nvidia-announces-halos-for-robotics-the-industrys-first-full-stack-safety-system-for-physical-ai)
- P6. Waymo, "Fleet response: Lending a helpful hand to Waymo's autonomously driven vehicles", *Waymo Blog, 2024-05-21*. [링크](https://waymo.com/blog/2024/05/fleet-response/)
- P7. R. McNamara (Waymo), "Advice, not control: the role of Remote Assistance in Waymo's operations", *Waymo Blog, 2026-02-17*. [링크](https://waymo.com/blog/shorts/advice-not-control-the-role-of-remote-assistance/) — 동시 근무 약 70명 · 차량 3,000대 · 편도 지연 중앙값 약 150 ms
- P8. NTSB, "Automated Driving System-Equipped Vehicle Passed School Bus Loading Student Passengers (HWY26FH007)", *NTSB 조사 페이지, 2026*. [링크](https://www.ntsb.gov/investigations/Pages/HWY26FH007.aspx) — 조사 진행 중 — 원인 미판정
- P9. S. O'Kane (TechCrunch), "Robotaxi companies refuse to say how often their AVs need remote help", *TechCrunch, 2026-03-31*. [링크](https://techcrunch.com/2026/03/31/robotaxi-companies-refuse-to-say-how-often-their-avs-need-remote-help/) — Markey 상원의원 조사 요약 (헤드라인)
- P10. NASA JPL, "NASA's Perseverance Rover Completes First AI-Planned Drive on Mars", *JPL News, 2026-01-30*. [링크](https://www.jpl.nasa.gov/news/nasas-perseverance-rover-completes-first-ai-planned-drive-on-mars/)
- P11. Anthropic, "Claude AI Powers NASA's First AI-Planned Mars Rover Drive", *Anthropic, 2026*. [링크](https://www.anthropic.com/features/claude-on-mars) — 회사 자기 보고
- P12. NASA JPL, "NASA's Perseverance Mars Rover Ready to Roll for Miles in Years Ahead", *JPL News, 2025-12-17*. [링크](https://www.jpl.nasa.gov/news/nasas-perseverance-mars-rover-ready-to-roll-for-miles-in-years-ahead/) — 주행의 90% 이상 자율, 최장 411.7 m
- P13. Toupet, Ono 외 (NASA JPL), "Enhanced Autonomous Navigation on the Perseverance Mars Rover", *IEEE Transactions on Field Robotics, 2025*. [IEEE](https://ieeexplore.ieee.org/document/11265757) — ENav — 후보 약 1,700개 순위화 + 상위만 보수적 충돌 검사
- P14. Komatsu, "Komatsu becomes first OEM to commission 1,000 ultra-class autonomous haul trucks", *Komatsu 뉴스룸, 2026-04-22*. [링크](https://www.komatsu.jp/en/newsroom/2026/20260422) — 누적 커미셔닝 대수
- P15. EACON (易控智驾), "无人矿卡规模接近翻倍，澳洲与金属矿突破打开新空间｜易控智驾发布 2026 年中期业绩", *EACON 뉴스, 2026-08-26*. [링크](https://www.eacon.com/news/827.html) — 3,500대 이상 — 자사 발표
- P16. Aurora Innovation, "Aurora Triples Driverless Network to 10 Routes and Prepares to Expand Across U.S. Sun Belt", *보도자료, 2026-02-11*. [링크](https://ir.aurora.tech/news-events/press-releases/detail/132)
- P17. John Deere, "Autonomous Tractor", *제품 페이지, 2026-09 열람*. [링크](https://www.deere.com/en-us/products-solutions/tractors/autonomous-tractor/) — 카메라 16대 + 신경망 약 100 ms
- P18. California DMV, "New Autonomous Vehicle Regulations Strengthen Oversight and Enforcement, Authorize Trucks and Transit", *보도자료, 2026-04-28*. [링크](https://www.dmv.ca.gov/portal/news-and-media/new-autonomous-vehicle-regulations-strengthen-oversight-and-enforcement-authorize-trucks-and-transit/)

**한국**

- K1. Choi, Ji, Park, Kim, Mun, Lee, Hwangbo, "Learning quadrupedal locomotion on deformable terrain", *Science Robotics 8(74), 2023*. [doi](https://www.science.org/doi/10.1126/scirobotics.ade2256)
- K2. (저자 확인 안 됨) — KAIST 박해원 연구실, "Agile and versatile climbing on ferromagnetic surfaces with a quadrupedal robot", *Science Robotics, 2022*. [doi](https://www.science.org/doi/10.1126/scirobotics.add1017) — MARVEL — 자석 발 + NMPC
- K3. Kim, Kang, Kim, Hong, Park, "Contact-Implicit Model Predictive Control: Controlling Diverse Quadruped Motions Without Pre-Planned Contact Modes or Trajectories", *IJRR 44(3):486–510, 2025*. [arXiv:2312.08961](https://arxiv.org/abs/2312.08961)
- K4. Kang, Park, Song, Kim, Hong, Park 외, "Agile perceptive multi-skill locomotion for quadrupedal robots in the wild", *Science Robotics, 2026*. [arXiv:2607.13579](https://arxiv.org/abs/2607.13579) — APT-RL — SRBD 궤적 최적화 18만 개로 사전학습 후 RL
- K5. Nahrendra, Yu, Myung, "DreamWaQ: Learning Robust Quadrupedal Locomotion With Implicit Terrain Imagination via Deep Reinforcement Learning", *IEEE ICRA, 2023*. [arXiv:2301.10602](https://arxiv.org/abs/2301.10602)
- K6. Nahrendra, Yu, Oh 외, Myung, "DreamWaQ++: Obstacle-Aware Quadrupedal Locomotion With Resilient Multi-Modal Reinforcement Learning", *IEEE T-RO, 2026*. [arXiv:2409.19709](https://arxiv.org/abs/2409.19709)
- K7. KAIST, "KAIST's RAIBO2 becomes the World's First Robo-dog to Successfully Complete a Full-course Marathon", *KAIST 보도자료, 2024-11*. [링크](https://news.kaist.ac.kr/newsen/html/news/?mode=V&mng_no=41590) — 42.195 km 4:19:52 · RaiSim RL · 자율 주행은 후속 과제
- K8. Kim, Berseth, Schwartz, Park, "Torque-Based Deep Reinforcement Learning for Task-and-Robot Agnostic Learning on Bipedal Robots Using Sim-to-Real Transfer", *IEEE RA-L 8(10), 2023*. [링크](https://researchwith.njit.edu/en/publications/torque-based-deep-reinforcement-learning-for-task-and-robot-agnos)
- K9. 산업통상자원부, "K-휴머노이드 연합 출범", *보도자료, 2025-04-10*. [링크](https://www.motir.go.kr/kor/article/ATCL3f49a5a8c/170404/view?mno=&pageIndex=1&rowPageC=0&displayAuthor=&searchCategory=0&schClear=on&startDtD=&endDtD=&searchCondition=1&searchKeyword=%ED%9C%B4%EB%A8%B8%EB%85%B8%EC%9D%B4%EB%93%9C)
- K10. 과학기술정보통신부 (정책브리핑), "민관 합작 'K-AI 휴머노이드' 개발 착수…2030년 글로벌 주도권 장악", *정책브리핑, 2026-05-18*. [링크](https://www.korea.kr/news/policyNewsView.do?newsId=148964548) — 504억 원 · 2026–2030 · KIST 주관
- K11. 산업통상자원부 · 경찰청 (정책브리핑), "'실외이동로봇' 보도 통행 가능해진다…배달·순찰 로봇 허용", *정책브리핑, 2023-11-16*. [링크](https://www.korea.kr/news/policyNewsView.do?newsId=148922726)
- K12. 한국로봇산업진흥원 (KIRIA), "실외이동로봇 운행안전인증 — 인증제품현황", *KIRIA 포털, 2026-09-11 열람*. [링크](https://www.kiria.org/portal/cert/portalCertEstiStats.do) — 22개 모델 · 10개 기업
- K13. 관계부처 합동, "AI 분야 규제합리화 로드맵", *2025-11-27 (PDF)*. [PDF](https://www.kmcc.go.kr/download.do?fileSeq=62128) — 평가항목 16 → 8개 · 심사기간 60 → 30일
- K14. ZDNet Korea, "실외 배달로봇 '시속 15km 이하로'...16가지 안전기준 심사", *ZDNet Korea, 2023-07-28*. [링크](https://zdnet.co.kr/view/?no=20230728173101) — 개정 전 세부 기준 (헤드라인)
- K15. Damanik, Jung, Deresa 외, "LiCS: Navigation using Learned-imitation on Cluttered Space", *IEEE RA-L, 2024*. [arXiv:2406.14947](https://arxiv.org/abs/2406.14947) — BARN 2024 우승
- K16. 뉴스토마토, "배민의 자율주행 로봇 '딜리', 이렇게 달린다", *뉴스토마토, 2024-10 (우아콘2024 발표 보도)*. [링크](https://www.newstomato.com/ReadNews.aspx?no=1243901) (헤드라인)
- K17. ZDNet Korea, "뉴빌리티, 자율주행 로봇 305대 운영", *ZDNet Korea, 2025-12-23*. [링크](https://zdnet.co.kr/view/?no=20251223101843) (헤드라인)
- K18. ZDNet Korea, "로보티즈, 하반기 5세대 자율주행로봇 출격...라이다 첫 탑재", *ZDNet Korea, 2026-05-29*. [링크](https://zdnet.co.kr/view/?no=20260529134003) (헤드라인)
- K19. 현대자동차그룹, "현대자동차∙기아 자율주행 배송로봇 교통신호 정보 연계해 횡단보도 횡단 성공", *보도자료, 2024-08-09*. [링크](https://www.hyundaimotorgroup.com/ko/news/CONT0000000000158712)
- K20. 이데일리, "현대차 로봇, 보도 달린다…자율이송로봇 '모베드 프로' 실외 인증 취득", *이데일리, 2026-06-25*. [링크](https://edaily.co.kr/News/Read?mediaCodeNo=257&newsId=03978646645485328) — 횡단보도 통행 불가 · 가시거리 내 운행 조건 (헤드라인)
- K21. Serve Robotics, "Serve Robotics Builds 2,000 Autonomous Delivery Robots, Creating Largest Sidewalk Delivery Fleet in the U.S.", *GlobeNewswire, 2025-12-12*. [링크](https://www.globenewswire.com/news-release/2025/12/12/3204583/0/en/Serve-Robotics-Builds-2-000-Autonomous-Delivery-Robots-Creating-Largest-Sidewalk-Delivery-Fleet-in-the-U-S.html)
- K22. Boston Dynamics, "Boston Dynamics Unveils New Atlas Robot to Revolutionize Industry", *Boston Dynamics, 2026-01-05*. [링크](https://bostondynamics.com/blog/boston-dynamics-unveils-new-atlas-robot-to-revolutionize-industry/)
- K23. 레인보우로보틱스, "RBQ Series (사족보행 로봇) 제품 페이지", *2026-09 열람*. [링크](https://rainbow-robotics.com/%EC%A0%9C%ED%92%88%EC%86%94%EB%A3%A8%EC%85%98/%EC%82%AC%EC%A1%B1%EB%B3%B4%ED%96%89-%EB%A1%9C%EB%B4%87/rbq-series) — 동역학 기반 보행 + AI 보행 결합·전환
- K24. ZDNet Korea, "'5세대 개미' 공개 앞둔 로보티즈, 실외로봇 판 키운다", *ZDNet Korea, 2025-12-18*. [링크](https://zdnet.co.kr/view/?no=20251218101741) — 약 200대 운영 · 2026년까지 약 2,000대 목표 (헤드라인)
- K25. 헬로티, "[봇규가 간다] 판교 보도 누비는 AMR '뉴비'가 쏘아 올린 공...도심 데이터 자산으로 '자율주행 선순환' 만든다", *헬로티, 2026-03-21*. [링크](https://www.hellot.net/news/article.html?no=111539) — 카메라 5대 · 라이다 없음 (헤드라인)
- K26. NAVER, "1784 THE TESTBED", *공식 페이지*. [링크](https://1784.navercorp.com/)

**드론 계열(원 문서 13·14절)**

- G1. Y. Ren, F. Zhu, G. Lu, Y. Cai, L. Yin, F. Kong, J. Lin, N. Chen, F. Zhang, "Safety-assured high-speed navigation for MAVs", *Science Robotics*, 2025. [doi](https://www.science.org/doi/10.1126/scirobotics.ado6187) · [코드](https://github.com/hku-mars/SUPER) — SUPER

- L3. J. Lu, B. Tian, "Some Modifications to Our End-to-End UAV Planner", arXiv:2608.15741, 2026. [arXiv](https://arxiv.org/abs/2608.15741)

</details>

<!-- tab: 멀티로봇 -->

**읽는 법.** 로봇 여러 대가 같은 길을 쓸 때의 계획·회피 연구(2026-10–12)를 모은다. 앞의 표가 층별 요약이고, 아래에 한 편씩 세 단락으로 적는다.
우리가 Playground에 다른 로봇을 넣어 잰 것은 작업 기록 B.15.8에 있다.

### B.19 멀티로봇 내비게이션: 교착, 계획 공유, 병목 조정

로봇이 여럿이면 한 대일 때 없던 실패가 둘 생긴다. 서로의 움직임을 잘못 예측해 부딪히는 것과, 서로 비키려다 둘 다 멈추는 교착이다.
2026-10–12의 연구는 이 둘을 네 층에서 다룬다. 로컬 회피의 규칙(LRCA), 예측의 공유(CoopUQ), 병목의 전역 조정(통로 조정), 실행 보장(OpenRing)이다.
==Playground에 다른 로봇을 넣어 재 보니, 계획 공유가 충돌을 거의 없애고 팀 도달을 올렸다(361 → 408/480). 대신 로봇 간 여유가 작아졌다. 교착은 공유한 계획에 보행자처럼 반경을 덧씌울 때 주로 생겼고(5 → 44/480), 그때만 우선순위가 도움이 됐다(TP-0179).==
측방 규칙(LRCA를 MPPI 비용 항으로 옮긴 것)은 자기 로봇에는 잡음 바닥 안이었고, 계획 공유와 함께 쓰면 팀 도달을 낮췄다.

| 연구 (연·발표) | 층 | 무엇을 바꾸나 | 실험 | 코드 | travplan에 옮길 것 |
|---|---|---|---|---|---|
| LRCA (2026-11, 프리프린트) | 로컬 회피 | ORCA의 최소 수정 대신 상대 속도의 한쪽으로만 속도를 바꾼다. 두 로봇이 같은 쪽을 고르면 교착이 없다 | 시뮬(RVO2), 4–50대 | 미확인 | 측방 규칙 항(Playground `lat`, 잡음 바닥 안) |
| 통로 조정 + 적응 MPPI (2026-11, RA-L 투고) | 전역 조정 + 로컬 MPPI | 통로마다 사용 기록과 시공간 충돌 벌점을 두는 우선순위 계획. MPPI는 시각·거리 참조를 바꿔 가며 따라간다 | 시뮬 1,200 사례(5–30대), 실물 8대 17회 | 미확인 | 통로 단위 조정, 우선순위 |
| CoopUQ (2026-10, CoRL 2026) | 예측 공유 | 로봇들의 특징을 섞어 미래 점유 격자와 불확실도를 예측하고, 그곳을 비용 제약으로 피하는 MARL | Unity 시뮬 3대(5·10대로 확장), 실물 2대 48회 | 프로젝트 페이지(코드 있다고 적음) | 관측·예측 공유 |
| OpenRing (2026-11, 프리프린트) | 실행 보장 | Planner가 무엇을 제안하든, 가득 찬 구간이 고리를 닫는 이동만 막는 지역 가드 | 격자(1,108대까지), Isaac Sim AGV | 출판 뒤 공개 예정 | 플릿 운영 층 |
| Coupled CBF (2026-11, 프리프린트) | 로컬 회피 | 누가 비킬지를 양보 행렬로 정하는 결합 CBF-QP와 교착 없음 조건 | 시뮬 2대(통로 교차) | 미확인 | 우선순위의 연속판 |
| FSC-PPO (2026-12, 프리프린트) | 학습 회피 | ORCA 가능 속도 집합 안에서만 샘플하는 MARL(초록 기준) | 시뮬 | 미확인 | — |
| SEER (2026-11, NeurIPS 2026) | 표현 공유 | 여러 로봇의 관측을 공유 잠재 world model로 묶어 각 VLN 에이전트에 토큰으로 넣는다(초록 기준) | VLN 시뮬 | 미확인 | 지도 공유 |
| Map-Distribution MoE (2026-10, 프리프린트) | MAPF 학습 | 지도 분포별 전문가 정책을 라우터로 섞는다. 같은 크기의 단일 모델이 여전히 낫다(초록 기준) | 격자 MAPF | 미확인 | — |

#### LRCA: 두 로봇이 같은 쪽으로 비키면 교착이 없다

**LRCA는 ORCA가 두 로봇을 똑같이 감속시켜 멈추게 만드는 교착을, 두 로봇이 상대 속도의 같은 쪽으로만 비키게 해서 없앤다**
([arXiv:2611.39744](https://arxiv.org/abs/2611.39744), 2026-11, Beihang University). 시뮬레이션뿐이고 Python-RVO2 위에 구현했다. 코드 공개는 확인하지 못했다.

**동작 방식.** ORCA는 상대 속도를 velocity obstacle의 가장 가까운 경계로 옮기는 최소 수정을 두 로봇이 반씩 나눈다. 저자는 KKT 조건으로, 이 수정이 상대 속도와 나란하면 두 로봇이 똑같이 감속해 상대 속도 0에서 멈춘다는 것을 보였다.
LRCA는 두 로봇의 수정량 차이가 상대 속도와 나란하지 않게 막는다. 두 로봇이 모두 상대 속도의 시계 방향으로, 또는 모두 반시계 방향으로만 비킨다.
쪽은 통신 없이 정한다. 두 로봇이 고른 쪽이 같으면 그대로 쓰고, 다르면 각도에 비례한 확률로 다시 고른다. 사람이 '오른쪽으로 비킨다'로 맞추는 것과 같은 합의다.
교차 시나리오(원 위의 로봇이 지름을 따라 가로지름)에서 ORCA의 성공률은 4대 100 %에서 50대 70.30 %로 떨어졌다. LRCA는 8대까지 100 %, 10대 99.60 %, 50대 95.30 %였고, 평균 속도는 4대 0.80 m/s, 50대 0.58 m/s다. 로봇 반경은 0.1–0.15 m, 최대 속도는 1 m/s다.

**travplan에 주는 의미.** MPPI에서도 같은 모양의 교착이 생길 수 있다. Playground에서 공유한 계획에 보행자처럼 반경을 덧씌우자, 마주 오던 두 로봇이 서로 피해 속도를 줄이다 1.6–1.8 m 떨어져 멈췄다(B.15.8). 반경을 그대로 두면 이 교착은 거의 없었다.
'같은 쪽으로 비킨다'는 합의를 상대 속도 기준 오른쪽으로 비키는 MPPI 비용 항(가중 4)으로 옮겨 재 보았다. 자기 로봇의 도달 차이는 잡음 바닥 안이었고, 계획 공유와 함께 쓰면 팀 도달을 낮췄다. LRCA는 이를 cost가 아니라 허용 속도 집합의 제약으로 건다. MPPI에 옮긴다면 그쪽(샘플을 그 쪽 반평면으로 제한)이 먼저다. 시도하지 않았다.
옮길 때의 한계도 있다. 합의는 모두가 같은 규칙을 쓸 때만 성립한다. 보도에서 마주치는 사람과 다른 회사의 로봇은 이 규칙을 공유하지 않는다.

![LRCA Fig. 4](https://arxiv.org/html/2611.39744v1/deadlock.png)
*그림 — LRCA (Fig. 4): 교착이 생기기 쉬운 다섯 장면에서 ORCA와 LRCA의 궤적. 출처: [arXiv:2611.39744](https://arxiv.org/abs/2611.39744)*

![LRCA Fig. 1](https://arxiv.org/html/2611.39744v1/sy.png)
*그림 — LRCA (Fig. 1): 로봇 50대, 왼쪽이 ORCA, 오른쪽이 LRCA. LRCA는 앞뒤 감속만이 아니라 옆 가속을 쓴다. 출처: [arXiv:2611.39744](https://arxiv.org/abs/2611.39744)*

#### 통로를 기준으로 조정하고 MPPI로 실행한다

**병목 통로를 지나는 순서와 시각을 전역에서 '부드럽게' 조정하고, 충돌 회피는 로컬 MPPI에 맡긴다. 전역 일정을 엄격히 지키게 하지 않아 실행 오차에 강하다**
([arXiv:2611.18877](https://arxiv.org/abs/2611.18877), 2026-11, 북경대학교 등, RA-L 투고). 코드 공개는 확인하지 못했다.

**동작 방식.** 지도를 통로 영역과 무작위 볼록 영역의 그래프(GCS)로 나누고, 로봇마다 우선순위 순서로 경로를 짠다. 앞 로봇이 쓴 통로와 방향을 기록해 두고, 뒤 로봇의 경로 선택과 시공간 계획에 그 사용량과 시간 충돌을 벌점으로 넣는다. 금지가 아니라 벌점이라서 '부드러운' 조정이다.
로컬 Controller는 MPPI(샘플 1,500, horizon 15스텝)다. MPPI-ORCA처럼 ORCA 제약으로 첫 스텝의 샘플 분포를 바꾸고, 충돌·여유·일관된 비켜 지나감·매끄러움 항을 쓴다. 참조는 일정이 맞으면 시각 기준으로, 많이 어긋나면 이동 거리 기준으로 따라간다.
4개 환경 1,200 사례(5–30대)에서 성공률은 rooms 98.7 %, 나머지 세 환경 100 %였다. rooms 30대에서 가장 가까운 경쟁 방법의 makespan과 flowtime은 이 방법의 약 1.3배, 1.6배였다. 차동 구동 로봇 8대의 실물 실험은 두 환경(Random, Room)과 자리 바꾸기 배치에서 17회를 모두 충돌 없이 마쳤다.
좁은 통로를 14대가 지나는 실험(500회)에서 makespan은 시각만 따르는 MPPI 569.1스텝, 거리만 따르는 MPPI 201.4스텝, 둘을 바꾸는 적응형 190.8스텝이었다.

**travplan에 주는 의미.** 이 연구의 구조는 travplan과 같다. 전역 계획 위에 MPPI가 있고, 충돌 회피는 MPPI가 맡는다. 다른 점은 전역 층이 다른 로봇을 안다는 것이다.
travplan의 Guidance는 다른 로봇을 모른다. Playground의 첫 배치(목표 간격 1.0 m, 반경 키움)에서는 Guidance가 목표에 선 다른 로봇을 지나는 경로를 내고, MPPI가 그 로봇을 돌아가지 못한 시간 초과가 있었다.
로봇 여러 대를 한 보도에 둔다면, 통로(경사로, 좁은 보도) 단위의 사용 기록을 Guidance 비용에 벌점으로 넣는 것이 첫 단계다.
Playground의 '우선순위'는 이 논문의 우선순위 계획보다 약하다. 앞 순위 로봇도 뒤 순위를 등속으로 보고 피하고, 전역 경로는 서로를 모른다. 이 약한 판은 반경을 키워 생긴 교착은 풀었지만, 반경을 그대로 둔 계획 공유에는 더할 것이 없었다.

![Passage-Focused Coordination Fig. 1](https://arxiv.org/html/2611.18877v1/figs/framework.png)
*그림 — 통로 조정 (Fig. 1): 전역 계획기가 통로 선택과 통과 시각을 부드럽게 조정하고, 시간을 아는 MPPI가 충돌을 피한다. 출처: [arXiv:2611.18877](https://arxiv.org/abs/2611.18877)*

![Passage-Focused Coordination Fig. 8](https://arxiv.org/html/2611.18877v1/figs/hardware_exp1.png)
*그림 — 통로 조정 (Fig. 8): 차동 구동 로봇 8대의 실물 실험 세 장면(Random, Random-Swap, Room). 출처: [arXiv:2611.18877](https://arxiv.org/abs/2611.18877)*

#### CoopUQ: 로봇들이 본 것을 합쳐 미래 점유와 그 불확실도를 예측한다

**로봇 여러 대가 서로의 관측 특징을 섞어 미래 점유 격자와 불확실도를 예측하고, 점유되거나 불확실한 곳을 비용 제약으로 피하는 다중 로봇 소셜 내비다**
([arXiv:2610.26852](https://arxiv.org/abs/2610.26852), 2026-10, Georgia Institute of Technology·UC Riverside·University of Michigan, CoRL 2026). 코드와 영상은 [프로젝트 페이지](https://coopuq.github.io/)에 있다고 적었다.

**동작 방식.** 로봇마다 2D LiDAR로 만든 점유 격자(0.1 m 칸, 64 × 64) 이력 5장을 넣고, 로봇들 사이에서 시공간 특징을 섞어 미래 격자와 불확실도 지도를 낸다.
정책은 Lagrangian 비용 제약이 있는 MAPPO다. 비용은 로봇 둘레 5칸 안에서 점유 예측이 0.5를 넘거나 불확실도가 높은 칸을 지나는 것에 매긴다.
Unity 시뮬(로봇 3대, 보행자 7–10명)에서 협력 없는 제약 MARL에 견줘 성공률이 0.75에서 0.90으로, 사람 충돌률이 0.10에서 0.03으로 바뀌었다. 3대로 학습한 정책을 5·10대에 그대로 썼다.
실물은 ROSMASTER X3 두 대(UWB 위치, 노트북 GPU 추론)로 네 환경 48회를 돌려 평균 성공률 0.94였다. 단일 로봇 예측(SCOPE)은 0.58이다. 실패는 사람이 많은 좁은 복도에서 주로 났다.

**travplan에 주는 의미.** 이득은 가림에서 나왔다. 벽 모퉁이 뒤의 사람을 다른 로봇이 먼저 보고, 자기 로봇이 미리 비켰다(Fig. 1, Fig. 4). travplan의 L1 인식이 보행자를 늦게 보는 문제와 같은 자리다.
Playground의 '계획 공유'는 이것의 단순판이다. 공유하는 것이 관측이 아니라 다른 로봇 자신의 계획이고, 보행자 예측은 공유하지 않는다.
옮긴다면 지도 공유가 먼저다. 다른 배달로봇이 본 TravMap 칸을 내 belief에 넣는 것은 학습 없이 된다. 불확실도에 비용을 거는 것은 travplan의 sigma 채널과 위험 CVaR 항이 이미 하는 일이다.

![CoopUQ Fig. 1](https://arxiv.org/html/2610.26852v1/motivation.png)
*그림 — CoopUQ (Fig. 1): 단일 로봇은 장애물 뒤에서 오는 사람을 놓치고, CoopUQ는 공유한 정보로 그 사람을 미리 예측한다. 출처: [arXiv:2610.26852](https://arxiv.org/abs/2610.26852)*

![CoopUQ Fig. 5](https://arxiv.org/html/2610.26852v1/real_world_environments.png)
*그림 — CoopUQ (Fig. 5): 실물 실험의 네 환경. 보행자 1–3명, 모두 48회. 출처: [arXiv:2610.26852](https://arxiv.org/abs/2610.26852)*

#### OpenRing: 어떤 Planner를 써도 고리 모양 교착이 닫히지 않게 막는다

**일방통행 구간이 있는 AGV 바닥에서, Planner가 무엇을 제안하든 '가득 찬 구간들이 고리를 이루는' 이동만 거부하는 지역 가드를 두어 교착을 막는다**
([arXiv:2611.27127](https://arxiv.org/abs/2611.27127), 2026-11, 오사카대학교·Beihang University·UPHF). 코드는 출판 뒤 공개한다고 적었다.

**동작 방식.** Planner는 경로와 순서를 제안하기만 한다. 가드는 이동과 경로 변경 가운데 고리를 닫을 수 있는 것만 막고, 순서는 정해진 시간 동안만 묶는다. 그래서 Planner가 늦거나 꺼져도 고리가 닫히지 않는다. 이 보장의 증명은 Planner를 쓰지 않는다.
저자는 보장에 대가가 있다고 밝혔다. 정지가 아무 때나 생길 수 있을 때 교차 구간에 차를 세워 두지 않는 규칙은, 자리 B개짜리 구간 하나의 처리량이 B/T_s(T_s는 통과 시간)를 넘지 못한다.
순서를 묶은 채 단독으로 쓴 PBS, PIBT, LaCAM은 여덟 바닥 126회 중 80회 교착했다. OpenRing 안에서는 126회 모두 교착하지 않았다. 격자에서는 최대 1,108대, Isaac Sim의 상용 차동 구동 AGV 물리 시뮬에서도 교착과 겹침이 없었다.

**travplan에 주는 의미.** 이 연구는 '계획을 잘 짜는 것'과 '계속 굴러가게 하는 것'을 다른 층으로 나눴다. Planner의 질은 처리량만 바꾸고, 교착 없음은 가드가 맡는다.
travplan의 구조(Planner는 경로만 내고, 안전은 MPPI의 치명 항과 폴백이 맡는다)와 같은 분리다. 다만 travplan에는 아직 다른 로봇의 층이 없다.
배달로봇 여러 대를 한 구역에 두는 단계가 오면, 좁은 보도와 경사로를 자리 수가 정해진 구간으로 보고 그 위에 이런 가드를 두는 것이 먼저다. 일방통행 구간이라는 가정은 양방향인 보도에 그대로 맞지 않는다.

![OpenRing Fig. 1a](https://arxiv.org/html/2611.27127v1/figs/teaser_fcfs_crop.jpg)
*그림 — OpenRing (Fig. 1a): 같은 도착, 선착순 규칙. 가득 찬 구간이 고리를 이뤄 분홍 AGV가 다시 움직이지 못한다. 출처: [arXiv:2611.27127](https://arxiv.org/abs/2611.27127)*

![OpenRing Fig. 1b](https://arxiv.org/html/2611.27127v1/figs/teaser_or_crop.jpg)
*그림 — OpenRing (Fig. 1b): 같은 도착, OpenRing. AGV가 계속 움직인다. 출처: [arXiv:2611.27127](https://arxiv.org/abs/2611.27127)*

#### travplan에 주는 것

- **지금 볼 수 있는 것.** Playground '다른 로봇' 카드(TP-0179)에서 대수, 예측(등속, 계획 공유), 우선순위(자기 로봇 먼저·나중), 측방 규칙, 로봇 반경 키우기를 고른다. 시연은 '멀티로봇' 묶음의 일곱 개다.
- **먼저 할 것은 계획 공유다.** 다른 로봇의 계획을 받아 그 위치로 피하면 충돌이 거의 사라지고 팀 도달이 오른다. 다만 반경을 그대로 두면 0.2 m 아래로 스치는 일이 잦다(201/480). 보행자용 불확실성 반경을 덧씌우면 여유는 커지지만 교착이 는다. 그 사이의 고정 여유가 다음 시도다.
- **우선순위는 계획을 믿지 못할 때의 처방이다.** 반경을 키운 경우에만 교착을 풀었다. 누가 양보할지를 상황에 따라 바꾸는 쪽(Coupled CBF의 양보 행렬, 통로 단위 순서)은 그다음 질문이다.
- **Guidance가 다른 로봇을 알아야 한다.** 첫 배치(목표 간격 1.0 m, 반경 키움)에서는 목표에 선 로봇을 지나는 경로를 내 막힌 경우가 있었다. 지금 기본 설정에서는 나오지 않았지만, 통로 단위 벌점(통로 조정)이 그 처방이다.
- **Python 벤치마크에는 아직 없다.** 멀티로봇은 Playground에만 있다. 수치는 브라우저 JS 시뮬의 것이고, 저장소 벤치마크로 옮기는 일은 따로 해야 한다.

---

<!-- tab: 최근 연구 비교 -->

**읽는 법.** 2025–2026의 학습 로컬 Planner·생성형 궤적·위험 인지 계획과 도로 주행 Planner 스물다섯 편을 한 표로 비교하고, 그 아래에 공통점, 차이점, travplan에 주는 의미를 둔다.
사족·휴머노이드 쪽에서 가져올 순서는 B.16.7에, 분야 단위 비교는 B.18에 있다.

## B.17 최근 연구 비교 (2025–2026)

2025–2026의 학습 로컬 Planner는 거의 모두 "사전학습한 생성 Planner가 후보 여럿을 내고, 다른 무엇이 고르거나 다듬는다"로 수렴했다.
갈리는 곳은 그 "다른 무엇"이다. 학습한 critic, 폐루프 RL, 느린 VLM, 로봇별 실행 가능성 모델, 비학습 안전 층이 그 자리에 들어간다.
==Planner 트랙을 다시 연다면, 먼저 바꿀 것은 새 구조가 아니라 RL 후학습의 신호다. 개루프 후보 채점을 폐루프 전이로 배운 Q로 바꾸는 것이 첫 시도다(X-NavDP).==
학습 쪽 네 시도(TP-0138 둘, TP-0143 둘)는 모두 TP-0066 1단계를 넘지 못했다. TP-0138은 그 원인을 보상이 몇 초짜리 재탐색을 보지 못하는 데서 찾았다(해석이다. TP-0143은 보상이 없는 DAgger였다).
NavDP에서 출발한 X-NavDP는 RL 후학습으로 시뮬 성공률을 23점 올렸다. 그중 9점(71.57%에서 80.48%)은 Q critic이 아니라 같은 상태 그룹 정규화가 더했다.
지금 Planner 트랙은 쉬고 있다. 사용자 결정 1(2026-10-03, B)로 학습 Planner 단독은 26/30에 두고, 다음 병목인 L1 인식과 보행자로 넘어갔다.

| 이름 (연·발표) | 입력·표현 | 방법의 핵심 | 학습 신호·최적화 | 로봇·실험 | 코드 | 절 |
|---|---|---|---|---|---|---|
| NavDP (2025, ICRA 2026) | RGB-D 이력 | 확산 궤적 후보 + 특권 정보 critic | 시뮬 시연 모방, ESDF로 critic 라벨 | Turtlebot·Go2·G1 실물 | 공개 | B.3 |
| X-NavDP (2026-07, 프리프린트) | RGB-D 이력 | NavDP + 그룹 안 Q 정규화 재가중 score matching, 몸체 임베딩 | 폐루프 RL(twin critic, 3초 전이) | Dingo·Go2·G1 실물, 시뮬 SR 61→84% | NavDP 저장소 `baselines/x-navdp` | B.3 |
| Beyond Imitation (2026-03, 프리프린트) | RGB-D 이력 | NavDP 뒤쪽 DiT 층만 미세 조정 | 에피소드 보상 GRPO | Go2 실물 20회 10→14 | 미확인 | B.3 |
| ReinFlow (2025-05, NeurIPS 2025) | 상태·영상 | flow 경로에 학습 잡음, 정확한 가능도 | 온라인 정책 기울기 | 시뮬 보행·조작 | 미확인 | B.3, R.13 |
| PlanNudge (2026-11, 프리프린트) | 얼린 확산 Planner의 장면 특징 + 계획 앞 2 s | 계획의 속도·곡률을 미는 2차원 MLP, 생성 망은 얼림 | off-policy RL(TD3 + REDQ), 닫힌 루프 점수 | nuPlan 시뮬, PlannerRFT의 약 6분의 1 스텝 | 공개 예정 | B.3 |
| LoGoPlanner (2025-12, 프리프린트) | RGB-D 영상 | 미터 스케일 기하 백본 + 확산 행동 머리, 위치 추정 내장 | 시뮬 시연 모방 | TurtleBot·Go2·G1 실물 | NavDP 저장소 `baselines/logoplanner` | B.3 |
| BEV-Diffusion (2026-11, 프리프린트) | RGB 두 프레임(얼린 DINOv2) | BEV traversability·불확실성·경로를 한 망에서, 불확실한 곳에서 경로를 자름 | LiDAR·IMU·CLIPSeg 라벨 + 순위 손실, 확산 모방 | 바퀴 4족 120 m 96 %, 작은 4족 실내 | 미확인 | B.3 |
| S2E (2025-07, ICLR 2026(저자 저장소 표기)) | RGB + 목표점 | K-means 앵커 GMM + 0 초기화 잔차 attention | 영상 약 100시간 모방 뒤 PPO | 바퀴 로봇·Go2 실물, NavBench-GS (v2) | [VAIL-UCLA/S2E](https://github.com/VAIL-UCLA/S2E) | B.6d |
| MIMIC (2026-03) | 어안 RGB + GPS 목표 | 다중 지평 앵커 + 교정 행동 확장 | 배달로봇 원격조종 로그 모방 | 배달로봇 실물 400 m | 미확인 | B.6d |
| LogoNav (2025-05, RA-L 2025) | 영상 + 영상 목표 또는 GPS | 모델 전문가로 행동 라벨을 다시 매김(MBRA) | 재라벨한 수동 수집 자료 모방 | 3개 대륙 6개 도시, 300 m 이상 | 미확인 | B.6d |
| Slow Brain, Fast Planner (2026-06, 프리프린트) | RGB + 목표 | 앵커 Planner 후보 + 지연 VLM 선택을 점수에 융합 | 학습 Planner + zero-shot VLM | 4륜 배달로봇 보도 5경로 | 미확인 | B.6d |
| UrbanVLA (2025-10, ICRA 2026(저자 저장소 표기)) | 카메라 4대 + 지도 경로점 | NavFoM 기반 VLA, 어긋난 경로점을 영상과 정렬 | 지도 학습 뒤 오프라인 RL(IQL) | Go2 실물 500 m 이상 | [GalaxyGeneralRobotics/UrbanVLA](https://github.com/GalaxyGeneralRobotics/UrbanVLA) | B.6b |
| WayTrace (2026-11, IEEE 투고) | RGB 이력 + 웹 지도 길 안내 + 위성 지도 | VLM이 한 마디 명령, 학습 예측기가 영상 위에 길을 그림 | 자동 라벨 119만 개 미세조정, 아래층은 RL 정책 | B2W 실물 최장 1.37 km, Isaac 취리히 83.3 % | 공개 예정 | B.14.3 |
| VAMOS (2025-10) | RGB + 목표 문장, 높이 지도 | VLM 후보 + 로봇별 affordance 선택 | 모방 + 시뮬 성공 라벨 | Spot·Hound 실물 코스 6곳 90% | 공개 | B.6b |
| ROAM (2026-11, Science Robotics) | 앞뒤 RGB, 높이 지도 + 의미 위험 층 | VLM 라벨을 분할로 위험 층에 칠하고 RL 정책이 봄 | 시뮬 RL(내비, 보행) + zero-shot VLM | ANYmal D 하이킹 10.1 km, 자율 96.7 % | 공개(MIT) | B.14.3 |
| JPPD (2026-06) | 상태·보행자 이력·지도 | 예측·계획 공동 flow matching + 안전 포텐셜 guidance | 모방 + 추론 guidance | 메카넘 실물, Isaac Sim | 게재 후 공개 예정 | B.8.2 |
| DreamFlow (2026-03, ICRA 2026) | 높이 지도 잠재 | 센서 밖 지형 잠재를 flow matching으로 상상 | PPO 내비 정책 | Go2 실물 | 프로젝트 페이지 | B.9 |
| Feasibility-Guided Planning (2026-02, ICRA 2026(arXiv 주석)) | 높이 지도 조각 + 속도 명령 | 정책별 실행 가능성 8방향 텐서 → Dijkstra | rollout 추종 보상 회귀 | A1 실물 혼합 지형 70% | 미확인 | B.9 |
| Occlusion-Aware Stability-Oriented Planning (2026-09, 프리프린트) | LiDAR·깊이 → 푸리에 지형 | 맞춤 불확실성을 자세·접촉으로 전파, CEM | 비학습 최적화 | Gazebo, Husky·Jackal 실외 6곳 | 미확인 | B.9, 인식 A.2b.7 |
| CARE (2025-06, CoRL 2025) | RGB → 추정 깊이 | 사전학습 정책 궤적을 척력장으로 밀어냄 | 비학습 부착 층 | 여러 실물 로봇 | 프로젝트 페이지 | B.9 |
| Flow matching + MPC (2026-10, 프리프린트) | 시작·목표, 근거리 장애물 | shortcut model 경로를 병렬 지평 MPC가 수정, MPC 해에서 재생성 | 시연 약 1800개, CasADi | MuJoCo 조건당 10회, P3 100 %, 실물 없음 | 확인하지 못했다 | B.8.2 |
| Flow matching 1스텝 연구 (2026-10, CoRL 2026) | 큰 VLA 여섯 | 같은 체크포인트로 1스텝과 기준 스텝 짝 비교 | TOST, McNemar | 시뮬 36칸 중 동등 23, Franka 실물 합산 차이 3.7점 이하 | 데이터 공개 | B.8.2 |
| DRIP (2026-10, 프리프린트) | LiDAR 점유 격자 이력 | 후보 궤적별 최소 간격 분포, MMD 위험 | 안전·불안전 라벨 + 점유 예측 | 시뮬 45명 85 %, 잡음 86 %, 실물 실내 17/20 | 공개(라이선스 없음) | B.9 |
| LiteNWM (2026-10, 프리프린트) | RGB 이력 + 목표 영상 | NoMaD 후보 16개를 잠재 world model로 굴려 채점, 수락 게이트 | 얼린 제안기 + 학습 예측기·채점기 | Go2 실물 30회 43→83 % | 확인하지 못했다 | B.6 |
| VLA 이동 내비 벤치마크 (2026-11, 프리프린트) | RGB(+깊이·LiDAR) + 지시 | 조작용 VLA 넷 + ACT를 속도 명령으로 미세 조정 | 모방(미세 조정) | Gazebo, 실물 정성 3회 | 확인하지 못했다 | B.6b |
| HumiAct (2026-11, 프리프린트) | RGB + 하위 과제 문장 | LLM Planner → 공유 VLA 전신 동작 묶음 → 동작 추종기 | 모방 + 학습 때만 V-JEPA 2 증류 | Isaac Lab 15경로, 휴머노이드 실물 | 확인하지 못했다 | B.6b |
| Passage-Conditioned Navigation (2026-11, 프리프린트) | LiDAR 국소 격자 + 시연 경로 | 계단·턱 앞 진입 관문 검사와 재접근 | 비학습 규칙 | 바퀴-다리 실물 270.9 m | 보조 자료로 공개 | B.9 |
| Differentiable Motion Prediction (2026-12, 프리프린트) | 깊이 + 고유 감각 이력 | 얼린 실행 응답 예측기를 거쳐 명령 정책을 미분 | 미분 가능한 궤적 손실 | Isaac Lab Go2, 실물 주행 4회 | 확인하지 못했다 | B.4b |
| DifiNav (2026-12, 프리프린트) | 깊이 4프레임 | BEV 기억에서 ESDF 예측, 확산 B-스플라인 후보 + ESDF critic | 모방 + 학습 때만 충돌 에너지 손실 | Isaac Sim 2,000 에피소드, 실물 없음 | 확인하지 못했다 | B.3 |
| DriveTTO (2026-11, 프리프린트) | 원래 Planner의 입력(카메라 등) | 얼린 Planner의 후보 주변을 끝점 탐색하고, scorer 둘이 모두 낫다고 할 때만 지금 계획을 바꾼다 | 학습 없음(추론 때 탐색) | NAVSIM Navtest·Navhard, HUGSIM | [Rtwotwo/DriveTTO](https://github.com/Rtwotwo/DriveTTO) | B.13.4 |
| PACR (2026-12, 프리프린트) | E2E 주행 Planner의 궤적 | 가속·저크·조향 요구를 한계로 나눈 비율 ρ가 1을 넘는 구간에만 벌점 | 학습 손실 정규화(추론 비용 없음) | Bench2Drive-PACR 880 에피소드, NAVSIM-v2 | 확인하지 못했다 | B.13.4 |
| DriveMLP (2026-10, CoRL 2026) | 벡터 지도·주변 에이전트·경로(집합 인코더) | 약 230만 파라미터 MLP | 비반응 시뮬 폐루프 PPO, 전문가 궤적 거리 보상 | nuPlan Val14 Reactive 86.51 | [alessandro-canevaro/DriveMLP](https://github.com/alessandro-canevaro/DriveMLP) | B.13.4 |

**공통점.**
- **후보를 여럿 내고 따로 고른다.** NavDP와 DifiNav는 critic이, Slow Brain은 VLM이, VAMOS는 affordance 함수가, LiteNWM은 잠재 world model이, JPPD는 규칙 점수가 고른다. S2E와 MIMIC은 앵커마다 점수를 함께 배운다.
  travplan Planner D도 같은 꼴이다(후보 16개 + 규칙 선택기).
- **모방으로 시작하고 RL로 다듬는다.** X-NavDP, Beyond Imitation, S2E, UrbanVLA가 이 순서다. 시연은 분포를, RL은 시연에 없던 회복과 우회를 준다.
  RL만으로 시작한 연구는 DreamFlow처럼 작은 높이 지도 입력을 쓴 경우다.
- **시연의 질을 고친다.** MIMIC은 이탈 상태를 합성하고, LogoNav는 행동 라벨을 모델로 다시 매기고, UrbanVLA는 경로 지시에 잡음을 넣는다. 셋 다 실물 로그의 분포 이동을 다룬다.
- **앵커나 모드로 다양성을 지킨다.** S2E(K-means 앵커), Slow Brain(앵커 64), MIMIC(지평별 앵커)이 앵커를 쓰고, 확산 계열은 표본 수로 같은 일을 한다. 급회전 같은 드문 모드를 놓치지 않으려는 것이다.
- **추종은 별도 Controller가 한다.** X-NavDP는 MPC, Slow Brain은 pure pursuit, Occlusion-Aware Stability-Oriented Planning은 π-MPPI로 추종한다. UrbanVLA는 기존 로컬 Planner에 맡긴다. Planner가 제어를 내지 않는 travplan 구조와 같다.

**차이점.**
- **표현.** RGB·RGB-D를 바로 쓰는 쪽(NavDP 계열, LoGoPlanner, S2E, MIMIC, UrbanVLA, CARE)과 높이 지도를 쓰는 쪽(DreamFlow, Feasibility-Guided Planning, VAMOS의 아래층, Occlusion-Aware Stability-Oriented Planning)으로 나뉜다.
  영상 쪽은 자료를 싸게 늘리고 의미를 얻지만, 연석 높이와 구덩이 깊이를 명시하지 않는다. 지도 쪽은 기하가 검사 가능하고 시뮬과 실물의 차이가 작지만, 지도 품질에 묶인다.
  그 사이에 깊이 영상에서 거리장(ESDF)을 예측해 명시적 기하를 망 안에서 다시 만드는 쪽(DifiNav)이 생겼다. VLA 이동 내비 벤치마크에서는 RGB만 쓴 VLA가 안전 과제를 GR00T 8 %, π0.5 15 %만 풀었다.
- **RL 신호.** 에피소드 결과 보상(Beyond Imitation, S2E의 PPO), 학습한 Q(X-NavDP), 오프라인 Q(UrbanVLA의 IQL), 정확한 가능도의 정책 기울기(ReinFlow), 개루프 후보 채점(travplan TP-0066)이 있다.
  에피소드 보상은 간단하지만 신호가 드물다. Q는 다단계 결과를 후보 하나에 돌려주지만 critic을 따로 배워야 하고 과대평가 위험이 있다. 개루프 채점은 가장 싸지만 몇 초 뒤에 드러나는 결과를 보지 못한다.
- **불확실성 처리.** 분포 밖 가중(Feasibility-Guided Planning의 VAE), 맞춤 분산의 자세 전파(Occlusion-Aware Stability-Oriented Planning), 센서 밖 상상(DreamFlow), 예측 흩어짐으로 보수성 조절(JPPD)이 있다.
  NavDP 계열과 영상 VLA는 불확실성을 따로 다루지 않는다. 불확실성을 칸 cost 대신 차체 자세나 Controller 추종 정도로 옮긴 연구가 늘었다. 칸 cost와 직접 비교한 연구는 없다.
- **실시간성과 층.** 학습 Planner는 5 Hz 안팎(S2E, Slow Brain)이고, VLA는 2 Hz(UrbanVLA)이며, 클라우드 VLM은 2–3초 늦다(Slow Brain). 느린 모델일수록 위층에 두고, 늦은 답을 현재 좌표로 보정하는 규칙이 따로 필요하다.
- **몸체 판단과 안전의 자리.** 몸체 정보를 Planner 입력에 넣는 쪽(X-NavDP의 임베딩, LoGoPlanner의 높이 무작위화)과 Planner 밖의 선택 비용이나 안전 층으로 두는 쪽(VAMOS, Feasibility-Guided Planning, CARE)이 있다.
  밖에 두면 Controller가 바뀔 때 비용이나 안전 층만 다시 맞추면 된다.

**travplan에 주는 의미.** 가져올 것은 RL 신호, 잔차 학습 구조, Controller 실행 가능성 비용, 경로 잡음 증강의 넷이다. 영상 입력 VLA와 위치 추정 내장 백본은 가져오지 않는다.
TravMap을 명시적 표현으로 두는 것이 치명 셀 검사, Guidance 폴백, 잡음 바닥 비교를 가능하게 하기 때문이다.
아래는 **Planner 트랙을 다시 열 때의 순서**다. 지금은 사용자 결정 1(B)대로 L1 인식과 보행자가 먼저다.
현재 병목과 잇는 길도 있다. 1번의 Q critic은 재탐색뿐 아니라 치명 결과와 보행자 충돌도 할인 보상으로 채점할 수 있다. 그러면 L1 레벨 3의 남은 치명 에피소드와 보행자 5명 충돌(720 중 8건)을 같은 critic으로 볼 수 있다.

1. **Q critic으로 RL 후학습(X-NavDP, ReinFlow).** TP-0066의 개루프 GT 채점 대신, 폐루프 3–4초 전이로 배운 Q를 후보 가중치로 쓴다. 판정은 curb_ramp 레벨 3 단독 26/30을 짝 비교로 넘는지다.
   대가와 위험이 있다. 후보 16개에서는 최댓값 쪽 Q가 과대평가되기 쉬워 twin critic의 최솟값이 필요하다. critic 학습 자료를 따로 모아야 한다. plant 지연을 켜면 같은 후보라도 전이가 달라져 critic을 다시 배워야 할 수 있다.
   학습 시간은 재지 않았다. X-NavDP의 12시간은 IsaacLab 448개 환경의 값이라 옮겨 쓸 수 없다.
   TP 후보: "Planner D RL 후학습의 후보 점수를 폐루프 전이로 학습한 Q critic으로 바꾼다(TP-0138 후속, 치명·보행자 충돌 항 포함)".
2. **잔차 경로만 RL로 학습(S2E RAM).** 1번과 함께 쓴다. 0으로 초기화한 잔차 층만 학습하면 학습을 시작할 때의 출력은 모방 정책과 같다.
   그래서 레벨 0 스모크 게이트는 학습을 마친 뒤에 돌려야 의미가 있고, 그때 바뀐 수는 모두 잔차가 만든 것이다.
   TP 후보: "Planner D에 0 초기화 잔차 블록을 두고 RL은 그 블록만 학습한다".
3. **Controller 실행 가능성 간선 비용(Feasibility-Guided Planning). TP-0151을 다시 열 경우에만.** TP-0151은 2026-10-04 사용자 결정으로 레벨 3 경사로를 plant 로봇의 설계 한계로 보고 닫았다.
   다시 연다면, 추종 오차로 칸·방향별 실행 가능성을 배워 `GuidancePlanner` 간선에 곱한다. 라벨이 Planner의 경로에 따라 달라지는 순환을 피하려고, 정해진 명령 속도를 따라가게 하는 rollout으로 라벨을 모으고 명령 속도를 입력으로 둔다.
   TP 후보: "(TP-0151 재개 시) plant + `mppi_plant_lag`의 명령 속도별 추종 오차로 8방향 실행 가능성 지도를 배워 Guidance 간선 비용에 넣는다".
4. **경로 잡음 증강(UrbanVLA HTL, B.9 Path-conditioned RL).** Planner D 학습 때 route subgoal에 잡음과 재표집을 넣는다. 실물의 소비자 지도 경로를 대비하는 일이라 Isaac 폐루프(P1) 전에 한다.
   TP 후보: "Planner D route 조건에 경로 잡음·재표집 증강을 넣고 어긋난 경로 시나리오로 잰다".

<!-- tab: 작업 기록 -->

## B.15 작업 기록

연구 절(B.1–B.14, B.16–B.18)은 "남이 무엇을 했나"이고, 이 탭은 travplan이 고치고 잰 결과다(CLAUDE.md의 분리 규칙).

**읽는 법.** 판정 절차(잡음 바닥, 짝 비교)는 B.15.2에 처음 나온다. RL 후학습 1단계(B.15.3)를 넘으려던 학습 시도 넷은 B.15.5와 B.15.6이다.

### B.15.1 Planner D를 브라우저에서, 같은 망의 diffusion 샘플러 (TP-0137)

**한 줄로.** Planner D(flow matching, `planner_d_L0123_dagger.pt`, 파라미터 1,486,488개)를 float16으로 내보내 Playground에서 돌렸다.
파이썬과 황금 벡터로 최대 7×10⁻⁶ 안에서 같다(crop, 조건 320, 속도 120 × t 셋). 같은 속도망을 **diffusion**으로도 샘플한다(선형 일정의 DDPM 조상 샘플링).
두 샘플러 모두 4 지형 × 3 seed에서 12/12다. 그리고 ==배경 0.7b의 "1스텝은 반드시 조건부 평균"은 학습된 망에서 83%만 맞는다.==
남은 잡음은 변화율이라 두 번 적분돼 끝점이 약 1 m 흩어진다.

![TP-0137](assets/figs/tp0137_planner_d.webp)

*그림 — TP-0137 (Fig. 1): curb_ramp seed 1 첫 계획의 후보 16개(연보라, 빨강 = 치명)와 고른 궤적(청록). 왼쪽부터 flow 10스텝, diffusion 10스텝, flow 1스텝. 출처: `docs/playground/plannerd_fig.html`*

#### 무엇을 만들었나

- **내보내기(`scripts/export_playground_planner_d.py`).** 가중치를 float16 base64 JS 모듈(`js/plannerd_weights.js`, 3.97 MB)로 쓴다.
  정수 공식으로 만든 합성 TravMap 위에서 같은 float16 가중치로 낸 값을 `plannerd_golden.json`에 남긴다. 페이지는 Planner D를 고를 때만 모듈을 불러온다.
- **추론(`js/plannerd.js`).** 원본의 다섯 부분을 그대로 옮겼다.
  1. 자기중심 crop: `grid_sample`(bilinear, zeros, `align_corners=True`), 지도 밖은 1.
  2. conv 인코더 4층 + 정확한 GELU(erf, 상대 오차 < 1.2×10⁻⁷).
  3. 속도 MLP(472 → 512 × 3 → 120). 첫 층의 조건 몫은 계획마다 한 번만 계산한다.
  4. 변화율 적분 → 스워브 rollout.
  5. 선택기(지도 cost × 6 + 치명 10³ + Guidance cost-to-go × 4)와 이전 계획 유지.
- **diffusion 샘플러.** 배경 0.6b의 환율 $\hat x_1 = x + (1-t)\,v$로 데이터 예측을 얻는다. 선형 일정 $x_t = t\,x_1 + (1-t)\,\epsilon$의 사후
  $q(x_s \mid x_t, \hat x_1)$ 평균과 분산(VDM 식, $\alpha_t = t$, $\sigma_t = 1-t$)으로 한 걸음씩 노이즈를 다시 섞는다. 마지막 걸음은 $\hat x_1$ 그대로다.
- **검사.** `check.html`의 'Planner D 황금 벡터' 행과 Planner D 주행 둘, 시연 넷이 있다(`check_playground.sh` PASS 89/89). 파이썬은 `tests/test_planner_d_export.py`다.

#### 결과

**도달은 같고 시간이 조금 길다**(스워브 + MPPI, 4 지형 × seed 0–2).

| Planner | 원형 시야 | 가림 + 상한 + prior |
|---|---|---|
| Guidance(Dijkstra) | 12/12, 16.8 s | 12/12, 16.4 s |
| Planner D · flow 10스텝 | 12/12, 18.8 s | 12/12, 21.1 s |
| Planner D · diffusion 10스텝 | 12/12, 19.5 s | 12/12, 19.7 s |

계획 시간(데스크톱 브라우저, 표본 16개)은 1스텝 32 ms, 10스텝 112 ms, 20스텝 200 ms다. 파이썬(torch)은 10스텝 3.4–4.1 ms다.
1 Hz 재계획이라 페이지에서는 감당한다.

**스텝 수와 후보의 퍼짐**(curb_ramp·bumps_potholes·random_mix × seed 0–2 첫 계획, 끝점 16개의 표준편차; 가림 기본값 4 지형 × 3 seed 도달).

| 스텝 | flow 퍼짐 | diffusion 퍼짐 | 도달(flow / diffusion) |
|---|---|---|---|
| 1 | 0.996 m | 0.996 m | 12/12 · 12/12 |
| 2 | 0.356 m | 0.336 m | 12/12 · 12/12 |
| 4 | 0.238 m | 0.220 m | 12/12 · 12/12 |
| 10 | 0.484 m | 0.453 m | 12/12 · 12/12 |
| 20 | 0.554 m | 0.564 m | 12/12 · 12/12 |

1스텝에서 두 샘플러는 같은 식이 된다($x + v(x, 0)$). 2–4스텝에서는 표본이 목표 크기에 못 미친 채 평균 쪽으로 오그라든다(0.7b의 "모드 도달"). 10–20스텝에서 퍼짐이 돌아온다.
도달이 모두 12/12인 것은 선택기와 MPPI가 받쳐 주기 때문이다. 이 지형에서는 후보 다양성의 차이가 도달로 드러나지 않는다.

**1스텝은 평균으로 무너지지 않는다 — 83%만 무너진다.** $v(x_0, 0)$를 $x_0$에 회귀하면($v \approx m - a\,x_0$) 세 장면 모두 기울기 $a$ = 0.95–0.99다.
그래서 $\hat x_1 = x_0 + v$의 표본 표준편차가 0.17이다(노이즈 1). 항등식 $v^\star(x, 0) = \mathbb{E}[x_1 \mid c] - x$는 최적 속도장에서만 정확하다.
학습된 망은 $-x$를 95–99%만 갚는다. 그 0.17이 Planner D에서 커지는 까닭은 출력이 **변화율**이기 때문이다. 시간축으로 상관없는 잡음이 twist·자세로 두 번 적분돼 끝점이 약 1 m 흩어진다.
==1스텝 후보의 '퍼짐'은 모드의 다양성이 아니라 적분된 잡음이다.== $t = 0.5$에서는 $a$ = 1.29(과보정), $t = 0.9$에서는 0.70이다.

**병목이 브라우저에서도 재현된다.** curb_ramp 레벨 3 seed 0에서 flow·diffusion 모두 60 s 시간 초과이고, Guidance는 27.6 s에 도달한다.
좁은 경사로를 지나친 뒤 되돌아 찾지 못하는, STATE의 현재 병목(TP-0077)과 같은 모습이다. 시연 `TP-0137-l3`로 연다.

#### 정직하게 적어 둘 것

- 지형은 JS 재구성이라 파이썬 벤치마크와 seed별로 같지 않다. 비교는 방향만 같다.
- diffusion은 **같은 망**의 다른 샘플러다. ε-목적으로 따로 학습한 diffusion 모델이 아니다(배경 0.6b의 동치에 기대는 선택).
- Planner D는 스워브로 학습했다. 다른 로봇을 고르면 변화율 정규화(a_max)가 달라져 분포 밖이다.

### B.15.2 경사로를 지나친 Planner D를 Guidance 경로로 되돌린다 (TP-0078)

**한 줄로.** ==새 표본이 3번 연속 90% 넘게 치명이면 Guidance 경로를 후보로 넣고, 이기면 그 경로를 그대로 넘긴다.==
curb_ramp 레벨 3에서 seed 0–9를 난수 오프셋 셋으로 돌린 30 에피소드의 도달이 20/30에서 29/30이 된다(짝 비교 1:10, p = 0.012). Guidance도 29/30이다.
==대가는 학습 Planner의 몫이다. 레벨 3 curb_ramp에서는 계획의 51%를 Guidance 경로가 이긴다.== 개선은 학습 표본이 좋아져서 생긴 것이 아니다.

![TP-0078](assets/figs/tp0078_fallback.webp)

*그림 — TP-0078 (Fig. 1): 왼쪽은 curb_ramp 레벨 3 seed 7(오프셋 0)이다. Planner D 혼자(주황)는 경사로를 지나친 뒤 도로에서 맴돌다 60 s를 넘긴다. 폴백(초록, 연한 띠가 Guidance 경로가 이긴 구간)은 돌아가 오른다. 오른쪽은 30 에피소드의 도달 수이고, 점은 오프셋별 도달 수를 3배 한 값이다. 출처: scripts/make_evidence_figures.py --only tp0078*

#### 잡음 바닥부터 잰다

- STATE의 "seed 0–9에서 8/10"은 한 번 돌린 값이다. Planner·Controller 난수만 바꿔 같은 지형을 다시 돌리면 8, 6, 6/10이 나온다.
- 두 번 돌리면 10 에피소드 가운데 평균 6개의 결과가 바뀐다. 실패한 s6·s7은 특별한 지형이 아니다. 어느 seed가 실패할지는 난수가 정한다.
- 그래서 판정은 30 에피소드(seed 10개 × 난수 오프셋 3개)로 한다. 같은 (seed, 오프셋)끼리 짝지어 한쪽만 도달한 에피소드로 부호 검정을 한다.
- 도구는 둘이다. `run_benchmark.py --rng-offset N`은 지형·시뮬은 그대로 두고 Planner·Controller 난수만 seed + N으로 바꾼다. `scripts/paired_success.py`가 짝 비교와 재실행 간 뒤집힘을 센다.

#### 무엇을 만들었나

- **트리거.** 새 표본 16개 가운데 치명 비율이 0.9 이상인 계획이 3번 이어지면 켠다. 계획은 10 Hz라 0.3 s다. 켜지면 다음 20번(2 s) 동안 폴백 후보를 낸다.
  값은 `SelectorConfig(fallback_share=0.9, fallback_after=3, fallback_hold=20)`이고, 미리 정한 이 한 벌만 돌렸다.
- **후보.** Guidance 경로를 로봇에 가장 가까운 점부터 1 m/s로 4 s 따라간 점열이다. 가장 가까운 점은 경로의 처음 2 m 안에서만 찾는다. 경사로를 돌아 로봇 바로 위 보도로 되돌아오는 구간에 붙지 않게 하려는 것이다.
- **채점.** 학습 표본과 같은 선택기 식(지도 cost × 6 + 치명 10³ + 끝점 cost-to-go × 4)으로 채점한다. 학습 표본이 더 좋으면 평소처럼 시간 인덱스 궤적을 낸다.
- **출력.** 후보가 이기면 계획이 Guidance 경로 자체가 된다(`times` 없음). MPPI는 그것을 `GuidancePlanner`의 경로처럼 경로 모드로 따른다.
- **스택.** `planner_df`가 Planner D + 폴백이다. 폴백을 끄면 main과 궤적이 비트 단위로 같다(seed 0·6에서 확인). `--plan-cfg fallback_commit=1`은 트리거가 켜진 동안 경쟁 없이 경로를 내는 고정 변형이다.

#### 첫 설계는 왜 실패했나

- 처음에는 Guidance 경로를 pure pursuit로 따라가는 rollout을 후보로 넣고, 시간 인덱스 궤적으로 넘겼다.
- s7에서 이 후보가 제안 502번 가운데 376번 뽑혔다. 그런데도 로봇은 경사로 아래(x 9.3 m, y 1.3 m)에서 30 s 머물다 시간 초과됐다.
- 팽창한 cost 지도에서 레벨 3 경사로(폭 1.1 m)의 자유 통로는 한 칸(5 cm) 폭이다. MPPI의 시간 참조 모드는 매 시각 목표점과의 거리를 벌한다.
  그 통로로 꺾어 드는 표본이 이 항에서 이기지 못한 것으로 보인다(추정, 항별로 재지는 않았다).
- 같은 MPPI가 경로 모드(경로와의 거리 + 남은 호 길이)에서는 guidance+mppi처럼 통로를 지난다. 그래서 폴백은 궤적을 만들지 않고 경로를 넘긴다.

#### 결과

**curb_ramp 레벨 3, seed 0–9 × 난수 오프셋 0·1000·2000.** 짝 비교는 Planner D 단독과의 비교다. 뒤집힘은 같은 스택을 두 번 돌렸을 때 결과가 바뀐 에피소드 수(10개 중)다.

| 스택 | 오프셋별 도달 | 합 | 짝 비교 (단독만 : 이쪽만) | 부호 검정 p | 재실행 간 뒤집힘 | 도달 시간 평균 | 계획 시간 |
|---|---|---|---|---|---|---|---|
| planner_d+mppi (DAgger 단독) | 8 · 6 · 6 | 20/30 | — | — | 6.0 | 36.4 s | 6.8 ms |
| planner_df+mppi (폴백, 후보) | 10 · 10 · 9 | **29/30** | 1 : 10 | **0.012** | 0.7 | 36.3 s | 6.9 ms |
| planner_df+mppi (폴백, 고정) | 10 · 9 · 8 | 27/30 | 2 : 9 | 0.065 | 2.0 | 30.8 s | 6.9 ms |
| guidance+mppi | 9 · 10 · 10 | 29/30 | 1 : 10 | 0.012 | 0.7 | 28.0 s | — |

**지키는 기준.** 벤치마크는 4 지형 × seed 0–2, 보행자는 3명 × 4 지형 × seed 0–5다. 폴백이 이긴 계획은 그 스택의 전체 계획 가운데 비율이다.

| 스택 | 레벨 0 | 레벨 3 | 폴백이 이긴 계획 (레벨 0 · 3) | 보행자 3명 | 보행자 최소 여유 |
|---|---|---|---|---|---|
| planner_d+mppi (DAgger 단독) | 12/12 | 12/12 | — | 24/24, 충돌 0 | 0.14 m |
| planner_df+mppi (폴백, 후보) | 12/12 | 12/12 | 13% · 33% | 24/24, 충돌 0 | 0.20 m |
| planner_df+mppi (폴백, 고정) | 12/12 | 12/12 | 26% · 47% | 24/24, 충돌 0 | 0.20 m |

- 폴백은 30 에피소드 가운데 10개를 살리고 1개를 잃는다. Guidance와 짝지으면 1:1이다.
- 후보 변형과 고정 변형의 차이는 잡음 안이다(2:0, p = 0.5). 도달 수가 많은 후보 변형을 `planner_df`의 기본으로 둔다.
- 도달 시간은 Guidance보다 8 s 길다. 경사로 앞에서 MPPI가 접힌 경로를 오가는 시간이다. s6에서는 폴백이 t = 14–44 s 내내 이겼는데, 로봇은 경사로 오른쪽 1 m에서 맴돌았다.
  Guidance 경로가 경사로를 돌아 보도로 되돌아오면, MPPI 진행 항이 rollout 끝점을 되돌아오는 구간에 투영한다(TP-0131, MPC 문서 M.3.20).
- 폴백은 레벨 0에서도 켜진다. 연석과 포트홀 근처에서 계획의 13%를 Guidance 경로가 이긴다. 도달 수와 도달 시간(15.7 s 대 16.4 s)은 그대로다.
- 보행자 최소 여유는 0.14 m에서 0.20 m가 됐다. 24 에피소드의 최솟값 하나라 잡음이 크다. 폴백이 보행자 회피를 고친 것으로 읽지 않는다.

#### 정직하게 적어 둘 것

- 레벨 3 curb_ramp에서 이 스택은 계획의 절반을 비학습 경로로 낸다. 성적이 오른 것은 Guidance 덕이다. 학습 표본 자체의 개선은 RL 후학습(TP-0066)이 맡는다.
- 트리거 값은 한 벌만 돌렸다. 0.9·3·20이 최선인지는 모른다.
- 10 에피소드 한 번의 차이로는 아무것도 판정할 수 없다. 8/10과 9/10의 차이는 같은 스택의 재실행 차이보다 작다.

**Playground에서(TP-0139).** 'Guidance 폴백'(URL `pf=1`)을 켜면 같은 규칙이 브라우저 Planner D에서 돈다. 레벨 3 curb_ramp seed 0(시연 `TP-0078`)이 60 s 시간 초과에서 30.5 s 도달이 된다(Guidance 27.6 s). 텔레메트리의 '폴백 %'가 Guidance 경로가 이긴 계획의 비율이다.

### B.15.3 Planner D 폐루프 RL 후학습: 본 학습과 평가 (TP-0066)

**한 줄로.** ==폐루프 RL 후학습(3 라운드, 12분)으로 Planner D 단독의 curb_ramp 레벨 3 도달이 20/30에서 26/30이 됐다(짝 비교 1:7, p = 0.07). 판정 기준 27/30에는 못 미친다.==
==Guidance 폴백(TP-0078)과 함께 쓰면 30/30이다.== 폴백이 이긴 계획이 51%에서 42%로 줄고, 도달 시간은 36.3 s에서 28.9 s로 Guidance(28.0 s)와 같아진다.

![TP-0066](assets/figs/tp0066_rl.webp)

*그림 — TP-0066 (Fig. 1): 왼쪽은 curb_ramp 레벨 3의 30 에피소드(seed 0–9 × 난수 오프셋 3) 도달 수다. 점은 오프셋별 도달 수를 3배 한 값이다. 오른쪽은 폴백을 켠 두 체크포인트에서 Guidance 경로가 이긴 계획의 비율과 도달 시간이다. 출처: scripts/make_evidence_figures.py --only tp0066*

#### 무엇을 돌렸나

- 명령은 `scripts/rl_finetune_planner_d.py --rounds 3 --maps 64 --levels 0 1 2 3 --workers 10`이다. 출발점은 `planner_d_L0123_dagger.pt`, 모방 데이터는 `planner_d_data_L0123.pt`다.
- 한 라운드는 세 단계다. 학습용 지형 64개를 폐루프로 달린다. 지형은 seed 10 이상(벤치마크 seed 0–9와 겹치지 않음)이고 레벨 0–3을 고르게 뽑는다. Controller는 MPPI와 pure pursuit 둘이다.
- 그다음 5스텝마다 belief에서 후보 16개를 뽑아 GT 지도에서 채점한다(진행, cost, 치명, 부드러움). 마지막으로 그룹 상대 이점(GRPO식)을 AWR 가중치로 바꿔 flow matching을 2000번 반복한다. 모방 손실 가중치는 λ = 0.5다.
- 데스크톱 한 대(16코어, RTX 5080)에서 rollout이 라운드당 208–245 s, 미세 조정이 5–6 s 걸렸다. 전체 12분이다.

| 라운드 | rollout 도달 (MPPI · pure pursuit) | 채점한 상태 × 후보 | 평균 보상 | 치명 후보 비율 |
|---|---|---|---|---|
| 1 | 62/64 · 27/64 | 4,368 × 16 | −2.585 | 0.412 |
| 2 | 60/64 · 27/64 | 4,390 × 16 | −2.652 | 0.417 |
| 3 | 62/64 · 25/64 | 4,073 × 16 | −2.271 | 0.377 |

라운드마다 새 지형을 뽑는다. 그래서 이 표는 학습 곡선이 아니라 라운드별 데이터의 크기다.

#### 결과

평가 지형은 학습에 쓰지 않은 seed 0–9다. 비교는 TP-0078의 잡음 바닥 절차(같은 seed와 난수 오프셋끼리 짝)를 따른다.

| 스택 | curb_ramp 레벨 3 (오프셋별) | 짝 비교 대 DAgger 단독 | 폴백이 이긴 계획 | 도달 시간 평균 |
|---|---|---|---|---|
| planner_d+mppi (DAgger 단독) | 20/30 (8 · 6 · 6) | — | — | 36.4 s |
| planner_d+mppi (RL 단독) | 26/30 (10 · 9 · 7) | 1 : 7, p = 0.070 | — | 34.4 s |
| planner_df+mppi (DAgger + 폴백) | 29/30 (10 · 10 · 9) | 1 : 10, p = 0.012 | 51% | 36.3 s |
| planner_df+mppi (RL + 폴백) | **30/30** (10 · 10 · 10) | 0 : 10, p = 0.002 | 42% | 28.9 s |
| guidance+mppi | 29/30 (9 · 10 · 10) | 1 : 10, p = 0.012 | — | 28.0 s |

| 스택 | 벤치마크 레벨 0 | 벤치마크 레벨 3 | 보행자 3명 (seed 0–5) | 보행자 최소 여유 |
|---|---|---|---|---|
| DAgger 단독 | 12/12 | 12/12 | 24/24, 충돌 0 | 0.14 m |
| RL 단독 | 12/12 | 12/12 | 24/24, 충돌 0 | 0.18 m |
| RL + 폴백 | 12/12 | 12/12 | 24/24, 충돌 0 | 0.24 m |

- RL 후학습은 학습 표본을 낫게 만든다. 단독 도달이 늘고, 폴백과 함께 쓸 때 Guidance 경로에 기대는 계획이 준다. 도달도 7 s 빨라진다.
- 단독 26/30은 판정 기준(27/30)에 못 미치고, 짝 비교도 p = 0.07이다. 보행자 최소 여유 0.18 m도 기준(0.2 m)에 조금 못 미친다.
- 지금 가장 좋은 학습 스택은 RL 체크포인트에 폴백을 켠 것이다. 30 에피소드를 모두 도달하고 Guidance만큼 빠르다.
  보행자 최소 여유도 0.24 m로 기준(0.2 m)을 넘는다. 레벨 0 벤치마크에서 폴백이 이긴 계획은 14%다(DAgger + 폴백 13%).

#### 정직하게 적어 둘 것

- 학습은 한 번만 돌렸다(seed 2000). 라운드 수, 지도 수, λ, 보상 가중치는 바꾸지 않았다.
- RL 단독의 개선이 잡음 바닥 밖이라고 말할 수는 없다(p = 0.07). 같은 30 에피소드에서 폴백과 함께 재면 Guidance 의존이 줄어드는 것으로 보인다.
- 체크포인트 `planner_d_L0123_rl.pt`는 릴리스 `ckpt-2026-10-03`에 올렸다(sha256 585eb577…). 다시 학습해도 12분이지만, 병렬 rollout이라 같은 가중치가 나온다는 보장은 없다.

### B.15.4 지형 난이도 레벨 0–3 스윕과 Planner D 진단 (TP-0039·TP-0074)

**한 줄로.** ==레벨이 오를수록 세 스택 모두 1–4개씩 잃고, 실패는 모두 시간 초과다. 실패는 세 스택이 같은 몇 지형에 모인다.==
4 지형 × seed 0–9를 한 번씩 돌렸다. 레벨 3에서 RL + 폴백이 39/40, Guidance가 37/40, Planner D 단독이 36/40이다. 이 차이는 TP-0078의 잡음 바닥보다 작다.
Planner D 진단(TP-0074)은 TP-0050의 관계가 레벨 0–3과 네 지형 모두에서 유지된다는 것을 보였다. 실패한 에피소드의 평균 치명 표본 비율은 0.75–0.99이고, 성공은 0.10–0.57이다.

![TP-0039](assets/figs/tp0039_levels.webp)

*그림 — TP-0039 (Fig. 1): 왼쪽은 스택별 레벨 0–3 도달 수다(4 지형 × seed 0–9, 40 중). 오른쪽은 Planner D 단독의 에피소드별 평균 치명 표본 비율이다. 큰 X가 시간 초과다. 출처: scripts/make_evidence_figures.py --only tp0039*

**스택 × 레벨** (실패는 모두 시간 초과, 괄호는 실패한 seed)

| 지형 | guidance+mppi | planner_d+mppi (DAgger) | planner_df+mppi (RL + 폴백) |
|---|---|---|---|
| curb_ramp | 10 · 10 · 10 · 9 (L3 s8) | 10 · 10 · 10 · 8 (L3 s6·s7) | 10 · 10 · 10 · 10 |
| bumps_potholes | 10 · 9 · 9 · 9 (L1 s6, L2·L3 s4) | 10 · 9 · 9 · 9 (L1·L2 s1, L3 s4) | 9 · 10 · 9 · 10 (L0 s6, L2 s4) |
| slope_crossfall | 10 · 10 · 10 · 10 | 10 · 10 · 10 · 10 | 10 · 10 · 10 · 10 |
| random_mix | 10 · 10 · 9 · 9 (L2·L3 s3) | 10 · 10 · 9 · 9 (L2·L3 s3) | 10 · 10 · 9 · 9 (L2·L3 s3) |
| 합 (레벨 0 · 1 · 2 · 3) | 40 · 39 · 38 · 37 | 40 · 39 · 38 · 36 | 39 · 40 · 38 · 39 |

**Guidance의 실패를 다시 돌렸다.** 같은 에피소드를 Controller 난수만 바꿔 두 번(`--rng-offset` 1000·2000), 진행 항 끝점 제한을 켜고 한 번(TP-0131) 돌렸다.

| Guidance 실패 | 난수 1000 | 난수 2000 | 끝점 제한 | 읽기 |
|---|---|---|---|---|
| curb_ramp L3 s8 | 도달 | 도달 | 도달 | 잡음(경사로 앞 맴돌기) |
| bumps_potholes L1 s6 | 도달 | 도달 | 시간 초과 | 잡음 |
| bumps_potholes L2 s4 | 시간 초과 | 도달 | 시간 초과 | 대체로 실패 |
| bumps_potholes L3 s4 | 시간 초과 | 시간 초과 | 도달 | 대체로 실패 |
| random_mix L2 s3 | 시간 초과 | 시간 초과 | 시간 초과 | **결정적** |
| random_mix L3 s3 | 시간 초과 | 시간 초과 | 시간 초과 | **결정적** |

- 여섯 장면 모두 GT 지도에서는 목표에 닿는 Dijkstra 경로가 있다. 그래서 실패는 지형이 막혀서가 아니라 인식이나 Controller 쪽이다.
- random_mix s3의 레벨 2·3은 세 스택이 모두, 난수를 바꿔도 같은 자리(x 4.5 m, y 5.2 m)에서 멈춘다. 레벨 2부터 더해지는 상자(x 5 m 이상, y 4–6 m)의 왼쪽 면 앞이다.
  GT 경로는 상자 아래(y 3.6 m)로 지나간다. 원인은 따로 가른다(TP-0141).
- bumps_potholes와 random_mix의 실패도 Planner D 진단에서는 치명 표본 비율이 0.95–0.99다. Guidance 폴백(TP-0078)이 켜지는 조건이고, RL + 폴백이 bumps L1 s1·L3 s4를 살렸다.

**정직하게 적어 둘 것.** 스윕은 지형마다 한 번씩만 돌렸다. 스택 사이의 1–3개 차이는 같은 스택을 다시 돌릴 때 생기는 차이와 구별되지 않는다. 경계를 말할 수 있는 것은 "레벨 3까지 급격한 붕괴가 없다"는 것뿐이다.

**TP-0050의 관계는 curb_ramp 레벨 3 seed 0에서 처음 보였다(2026-09-29).** 레벨 0 시연만 배운 Planner D는 경사로를 찾지 못하고 연석 앞을 오가다 60 s에 시간 초과했다.
MPPI가 시간 참조 대신 경로 참조로 따라가도 seed 0–2의 성공 수는 같았다(각 2/3). 그래서 원인은 추종이 아니라 생성기였다.
실패한 에피소드는 모두 치명 표본 비율이 0.8을 넘었다.
레벨 0–3 시연과 레벨 무작위 DAgger로 다시 배운 Planner D(TP-0073·TP-0075)는 같은 seed에서 24.9 s에 도달했다. curb_ramp 레벨 3 seed 0–9로는 7/10에서 8/10이 됐다.
남은 실패는 Guidance 폴백(B.15.2)과 RL 후학습(B.15.3)이 이어받았다.

![TP-0050](assets/figs/ev_tp0050_curb_l3.webp)
*그림 — TP-0050 (Fig. 1): curb_ramp 레벨 3 seed 0이다. 2026-09-29에는 이 장면이 병목이었다. 왼쪽 guidance+mppi는 25.9 s에 도달했다. 오른쪽 planner_d+mppi(레벨 0 시연만 배운 Planner D)는 경사로를 찾지 못하고 연석 앞을 오가다 60 s에 시간 초과했다. 흰 선이 지나온 길, 노란 선이 그 순간의 계획, 빨간 칸이 치명 셀이다. 출처: scripts/make_evidence_figures.py --only tp0050*

![TP-0073](assets/figs/ev_tp0073_curb_l3.webp)
*그림 — TP-0073 (Fig. 1): 같은 장면의 planner_d+mppi다. 왼쪽은 레벨 0 시연만 배운 Planner D로, 60 s에 시간 초과했다. 오른쪽은 레벨 0–3 시연과 레벨 무작위 DAgger로 다시 배운 Planner D(TP-0075)로, 24.9 s에 도달했다. 출처: scripts/make_evidence_figures.py --only tp0073*

### B.15.5 RL 후학습을 더 돌려도 curb_ramp 레벨 3은 늘지 않는다 (TP-0138)

**한 줄로.** ==1단계(TP-0066)의 처방을 두 방식으로 더 돌렸지만 단독 도달은 26/30 그대로다. 폴백에 기대는 계획은 오히려 42%에서 46–48%로 늘었다.==
판정 기준(단독 27/30 이상, 또는 폴백이 이긴 계획 비율 절반)을 둘 다 넘지 못했다. 1단계 체크포인트(`planner_d_L0123_rl.pt`)를 그대로 쓴다.

![TP-0138](assets/figs/tp0138_rl_stage2.webp)

*그림 — TP-0138 (Fig. 1): 1단계와 두 후속 시도의 curb_ramp 레벨 3 도달(30 에피소드, 단독과 폴백), 폴백이 이긴 계획의 비율, 보행자 최소 여유다. 출처: scripts/make_evidence_figures.py --only tp0138*

| 시도 | 학습 | 단독 (짝 대 1단계) | + 폴백 | 폴백이 이긴 계획 | 벤치마크 L0·L3 (단독) | 보행자 (단독) |
|---|---|---|---|---|---|---|
| 1단계 (TP-0066) | 모든 지형 L0–3, 3 라운드 | 26/30 | 30/30 | 42% | 24/24 | 24/24, 0.18 m |
| 2단계 | curb_ramp L3만, 6 라운드 | 26/30 (4 : 4) | 28/30 | 48% | 22/24 | 24/24, 0.11 m |
| 재시도 | 모든 지형 L2–3, 3 라운드 | 26/30 (3 : 3) | 27/30 | 46% | 24/24 | 23/24(치명 1), 0.15 m |

- 2단계는 curb_ramp 레벨 3 지형만으로 학습했다. 학습 rollout의 MPPI 도달이 라운드마다 55에서 47/64로 줄었고, 평균 보상은 −3.30에서 −2.84로 올랐다.
  후보의 치명 비율이 줄어도(0.55 → 0.50) 폐루프 도달은 늘지 않았다. 벤치마크 22/24의 실패 둘은 같은 curb_ramp L3 seed라 다른 지형을 잊은 것은 아니다.
- 재시도는 지형을 넓히고 레벨을 2–3으로 올렸다. 벤치마크는 24/24로 돌아왔지만 curb_ramp L3는 그대로다.
- 해석. 이 보상은 한 계획 시점에서 belief로 뽑은 후보(4 s 개루프 rollout)를 GT 지도로 한 번 채점한다. 경사로를 지나친 뒤 되돌아가는 몇 초짜리 재탐색을 직접 보상하지 못한다.
  재탐색 상황 자체를 학습 데이터로 만드는 쪽이 다음 수다. 예를 들어 경사로를 지나친 상태에서 rollout을 시작하는 리셋 커리큘럼이다(TP-0143).
- 두 체크포인트(`planner_d_L0123_rl2.pt`, `_rl2b.pt`)는 릴리스에 올리지 않는다.

### B.15.6 경사로를 지나친 상태에서 시작하는 DAgger도 단독 성적을 올리지 못했다 (TP-0143)

**한 줄로.** ==사용자 결정 1A(재탐색 상태 DAgger)를 두 방식으로 돌렸지만 curb_ramp 레벨 3 단독은 둘 다 23/30이다(RL 1단계 26/30, 차이는 잡음 안).==
표본을 늘려도(K 16 → 64: 24/30) 나아지지 않고, cost 안내 샘플링(`planner_dg`)은 3/30으로 무너진다. 학습 쪽 네 시도(TP-0138 둘, TP-0143 둘)가 모두 1단계를 넘지 못했다.

![TP-0143](assets/figs/tp0143_reset_dagger.webp)

*그림 — TP-0143 (Fig. 1): RL 1단계와 리셋 DAgger 두 시도의 curb_ramp 레벨 3 도달(30 에피소드, 단독과 폴백)과 폴백이 이긴 계획의 비율이다. 출처: scripts/make_evidence_figures.py --only tp0143*

- **무엇을 했나.** `dagger_planner_d.py --reset-share 0.5`로 지형의 절반을 curb_ramp(레벨 2·3)의 경사로 너머 도로에서 시작하게 했다. 70%는 경사로를 지나 앞을 보고, 30%는 한 번 돌아와 다시 지나쳐 뒤를 본다.
  나머지 절반은 모든 지형 레벨 0–3의 보통 rollout이다. 출발은 RL 1단계, 3 라운드다. 전문가(Guidance + MPPI)가 지나간 상태에 이름표를 붙인다.
- **첫 시도(멈춘 채 시작).** 학습 중 리셋 rollout의 82%가 혼자 돌아가 올랐다. 평가에서 실패 7건은 모두 7–8 s에 경사로를 지나 그 너머에서 맴돌았다(경사로 위에 있은 시간 0%).
  리셋 상태가 실제와 달랐다. 실제로는 약 1 m/s로 달리다 지나친다.
- **재시도(움직이며 시작).** `OvershootSim`으로 0.3–1.2 m/s로 달리는 중에, 오는 길의 관측을 쌓은 belief로 시작했다(`--reset-moving`). 결과는 같은 23/30이다.

| 시도 | curb_ramp L3 단독 (짝 대 1단계) | + 폴백 | 폴백이 이긴 계획 | 벤치마크 L0·L3 | 보행자 (단독) |
|---|---|---|---|---|---|
| RL 1단계 (TP-0066) | 26/30 | 30/30 | 42% | 24/24 | 24/24, 0.18 m |
| 리셋 DAgger, 멈춘 채 | 23/30 (7 : 4, p = 0.55) | 29/30 | 45% | 24/24 | 24/24, 0.18 m |
| 리셋 DAgger, 움직이며 | 23/30 (6 : 3, p = 0.51) | 28/30 | 43% | 23/24 | 24/24, 0.18 m |
| 진단: 표본 64개 (RL 1단계) | 24/30 | — | — | — | — |
| 진단: cost 안내 샘플링 (RL 1단계) | 3/30 (시간 초과 27) | — | — | — | — |

**해석.** 학습 데이터(재탐색 상태의 전문가 이름표)와 표본 수가 병목이 아니다. 남은 가설은 모델의 구조다.
관측은 로봇 중심 6.4 m × 6.4 m(±3.2 m)이고 소목표는 3 m로 잘리며, 계획 지평은 4 s다. 실패한 주행은 경사로 끝에서 0.5–4 m 지나 있어 경사로가 관측 가장자리나 밖에 있다.
관측을 넓히거나 지평을 늘리면 처음부터 다시 학습해야 한다(시연 수집 + 학습 + DAgger). 비평가 재시도 규칙에 따라 두 번째 실패에서 멈추고 사용자에게 다음 방향을 묻는다.

### B.15.7 Watch Your Step의 FPM을 Isaac Lab 3.0 + Newton의 G1로 옮겼다 (TP-0175)

**한 줄로.** ==4000 iteration 학습에서는 FPM 관측이 전체 높이 지도 기준선보다 빨리 배우지도, 드문 디딤 지형에서 낫지도 않았다.==
지형 레벨은 1000 iteration까지 FPM이 조금 앞서다가(5.23 대 4.94) 둘 다 5.4–5.5에서 멈췄다. 틈(gap)은 기준선이 10 %p, 징검돌은 FPM이 12.5 %p 앞섰다. 두 팔 모두 학습 seed 하나, 평가 한 판이라 잡음 바닥을 재지 않았고, 방향은 정하지 못했다.

- **무엇을 했나.** B.16.3 카드의 공개 코드(leggedrobotics/foothold-prediction-model, MIT)에서 발 디딤 관측(`fpm/mdp/observations.py`의 foothold scan)과 FPM 학습 절차(고정 발 디딤 500 iteration, 그 뒤 500 iteration마다 전이 50만 개로 처음부터 재학습)를 Isaac Lab 3.0으로 옮겼다.
  바꾼 것은 3.0의 데이터 접근(쿼터니언 순서 x, y, z, w 포함)뿐이다. Newton에서 물리 상태가 가끔 NaN이 되어 학습이 멈췄으므로, 원본에 있는 NaN 환경 종료와 관측·보상의 NaN 0 처리도 두 팔에 똑같이 넣었다.
- **두 팔.** 지형·보상·명령·학습 설정이 같고 정책 관측만 다르다. 둘 다 Isaac Lab 3.0의 G1 거친 지형 작업 위에 지형 12종 커리큘럼(10단계)을 얹었다. 4096 환경, 4000 iteration, GPU 하나다.
  - 기준선: Isaac Lab 기본 높이 스캔(0.1 m 칸 17 × 11 = 187개)을 본다. 논문의 HM(0.05 m 칸 693개)보다 거칠다.
  - FPM: 예측 발 디딤 둘의 xy와 그 둘레 7 × 7 높이(0.05 m 칸), 102개를 본다. critic은 0.05 m 전체 지도와 발 디딤 관측을 함께 본다(원본과 같다).
- **원본과 다른 점.** G1 모델(Isaac Lab의 G1 최소 설정, 원본은 29자유도 USD), 보상과 명령 범위(전진 0–1 m/s, 회전 ±1 rad/s, 옆걸음 없음), 지형, 학습 횟수(원본 4만 회), 좌우 대칭 증강과 중력 보조 커리큘럼 없음.

| iteration | 250 | 500 | 750 | 1000 | 1500 | 2000 | 3000 | 4000 |
|---|---|---|---|---|---|---|---|---|
| 기준선 지형 레벨 | 0.47 | 2.81 | 4.39 | 4.94 | 5.48 | 5.54 | 5.54 | 5.56 |
| FPM 지형 레벨 | 0.71 | 3.07 | 4.61 | 5.23 | 5.39 | 5.38 | 5.41 | 5.35 |

학습 시간은 기준선 66분, FPM 76분이다(FPM 재학습 포함). 지형 레벨은 커리큘럼 평균이라 상한 근처(10단계 중 5.5)에서 둘 다 포화한다.

**지형 12종 평가.** 평가 지형은 학습과 다른 seed로 만든 같은 12종 × 난이도 5단계다. 환경 960개가 지형·단계마다 16개씩 20 s를 걷고, 첫 에피소드를 넘어지지 않고 마친 비율을 성공으로 센다.

| 정책 | 10종 평균 (gap·징검돌 제외) | gap 전체 | gap 어려움(3–4) | 징검돌 전체 | 징검돌 어려움(3–4) |
|---|---|---|---|---|---|
| 거친 지형 학습 G1(참고, 12종 학습 아님) | 98.5 % (788/800) | 35.0 % (28/80) | 15.6 % (5/32) | 42.5 % (34/80) | 6.2 % (2/32) |
| 기준선(12종 학습) | 99.5 % (796/800) | 88.8 % (71/80) | 93.8 % (30/32) | 67.5 % (54/80) | 56.2 % (18/32) |
| FPM(12종 학습) | 99.4 % (795/800) | 78.8 % (63/80) | 65.6 % (21/32) | 80.0 % (64/80) | 65.6 % (21/32) |

**해석.** 12종으로 학습한 것이 효과의 대부분이다. 거친 지형만 배운 G1은 gap과 징검돌의 어려운 단계를 거의 못 넘는다.
FPM과 기준선의 차이는 방향이 지형마다 반대이고, 단계별로도 한 줄로 늘지 않는다(기준선 징검돌 단계 2가 31 %, 단계 4가 62 %).
가장 큰 차이는 gap 어려움 단계다(기준선 30/32, FPM 21/32, 28 %p). 그러나 학습 seed 하나, 평가 한 판이고 한 칸의 16개 환경은 같은 지형 조각을 걷는다. 그래서 잡음 바닥을 모른다.
방향을 정하려면 팔마다 다른 seed로 다시 학습하고 다시 평가해야 한다.
논문의 3.5배 학습 속도는 레벨 5 도달 iteration(7.5k 대 26.1k)으로 잰 것이다. 우리 기준선은 1000–1500 iteration에 이미 레벨 5에 닿았다. 그래서 같은 비교를 하려면 더 어려운 지형(디딤 간격·틈 폭 확대)과 논문의 693칸 기준선이 필요하다.
학습 중 일부 iteration에서 물리가 발산해 보상이 크게 튀었다(기준선 15회, FPM 71회). NaN 종료는 드물었으므로(에피소드 종료 중 평균 0.01 %(기준선)·0.03 %(FPM), 최대 0.2 % 남짓), 값이 NaN이 아니라 큰 유한값으로 튀는 경우를 잡는 종료가 다음 과제다.

### B.15.8 Playground 멀티로봇: 계획 공유는 도달을 올리고 여유를 줄인다. 교착은 반경을 키울 때 주로 생긴다 (TP-0179)

**한 줄로.** ==다른 로봇의 계획을 공유하면 자기 로봇의 도달이 422에서 474/480으로, 팀 전체의 도달이 361에서 408/480으로 올랐다(둘 다 잡음 바닥 밖). 대신 로봇 간 여유가 줄었다(0.2 m 미만 201/480). 공유한 계획에 보행자처럼 반경을 덧씌우면 여유는 커지지만 교착이 늘고(교착 5 → 44), 그때만 우선순위가 그 교착을 풀었다.==
조건은 다른 로봇 1–4대 × 4 지형 × seed 0–9(160 에피소드) × 난수 오프셋 3판이다. 리서치 쪽 배경은 B.19에 있다. 이 결과는 브라우저 JS 시뮬의 것이고, Python 벤치마크에는 아직 다른 로봇이 없다.

![TP-0179](assets/figs/tp0179_fleet.webp)

*그림 — TP-0179 (Fig. 1): 위는 열 조합에서 자기 로봇의 결과(조합마다 480 에피소드)이고, 검은 막대가 팀 도달 수다. 위 여섯은 다른 로봇의 반경을 그대로 두었고(기본), 아래 넷은 보행자처럼 키웠다. 아래 셋은 slope_crossfall seed 4에서 마주 오는 로봇 1대와의 궤적이다. 반경을 키운 계획 공유는 둘 다 멈추고, 반경을 그대로 두거나 우선순위를 켜면 엇갈려 지나간다. 출처: results/tp0179(scripts/playground_fleet_batch.mjs)*

#### 무엇을 만들었나

- **다른 로봇(`docs/playground/js/fleet.js`, 새 코어 모듈).** n대(1–4)가 각자 GT 지도 위 Guidance 경로를 MPPI로 따라간다. MPPI 샘플 수는 자기 로봇의 K와 128 가운데 작은 값이다.
  배치는 난수 없이 자기 로봇의 GT 경로로 정한다. 1대째는 경로 0.96 지점에서 0.04 지점으로 마주 온다. 2·3대째는 경로 0.5·0.3 지점 근처를 가로지르고, 자기 로봇이 그곳에 닿을 즈음 만나도록 늦게 출발한다. 출발·목표는 자기 로봇의 경로에서 1.4 m 넘게 떨어진 곳에 둔다. 4대째는 옆줄(왼쪽 0.7 m)로 마주 온다.
  가로지를 곳이 없는 지형에서는 그 자리를 다른 옆줄 마주 오기나 다른 곳의 가로지르기로 채운다. 출발점끼리는 1.0 m, 목표끼리(자기 로봇의 목표 포함)는 2.2 m 넘게 떨어진다. 이 배치에서 빠진 로봇은 없다.
- **예측.** 등속(보행자와 같다) 또는 계획 공유(직전 주기의 MPPI 공칭 궤적, 0.1 s 늦음)다. 모든 로봇이 같은 시각의 상태와 직전 주기의 계획으로 판단하므로, 계산 순서가 결과를 바꾸지 않는다.
- **로봇 반경 키우기(`rg`, 기본 끔).** 켜면 다른 로봇도 보행자처럼 앞을 보는 1 s마다 반경을 0.15 m씩 키워 피한다(`DynamicObstacles.sigma_growth`와 같은 값). 끄면 예측·공유한 위치에서 두 반경 합(0.7 m)만 피한다.
- **우선순위(계획 공유에서만).** 앞 순위 로봇의 계획만 믿고, 뒤 순위 로봇은 등속으로 본다. 다른 로봇끼리는 번호순이고, 자기 로봇은 맨 앞(`pri=1`)이나 맨 뒤(`pri=2`)다.
  고전 우선순위 계획과 다르다. 앞 순위 로봇도 뒤 순위 로봇을 무시하지 않고, 등속으로 보고 피한다.
- **측방 규칙.** `control.js`의 `side` 항이다. 상대 속도 기준 왼쪽에 상대 로봇이 두 반경 합 + 0.3 m 이상 떨어져 있도록, 모자란 비율 × 가까움(3 m에서 0)을 cost로 더한다. 가중은 4다. 두 로봇이 같은 값을 보므로 같은 쪽으로 비킨다. LRCA의 '같은 쪽 합의'를 고정 규칙으로 단순화한 것이다.
- 충돌은 두 로봇의 중심이 0.7 m 안일 때다. 다른 로봇이 없으면 결과가 이전 코어와 비트 단위로 같다(기존 시연 31개의 기대가 그대로 통과한다).
- 주소 키 `nr`·`rp`·`pri`·`lat`·`rg`, 패널 '다른 로봇', 2D·3D 그림, 시연 일곱 개(묶음 '멀티로봇')를 더했다. 배치 전용 `rngOffset`은 Python `--rng-offset`처럼 지형은 두고 Planner·MPPI 난수만 바꾼다(주소에는 없다).

#### 어떻게 쟀나

- 레벨 0, L0 원형 시야(`perception=range`), 자기 로봇은 Guidance + MPPI다. 다른 로봇 1–4대 × 4 지형 × seed 0–9로 조합마다 160 에피소드이고, 난수 오프셋 0·1000·2000으로 세 판을 돌렸다.
- 판정은 CLAUDE.md 2층이다. `scripts/paired_success.py`로 같은 (지형·대수, seed, 오프셋)끼리 짝을 짓고, 한쪽만 도달한 수의 차이가 잡음 바닥(같은 조합을 다른 오프셋으로 돌렸을 때 뒤집히는 에피소드 수, 두 팔 중 큰 값)보다 커야 한다.
  차이는 세 판의 합이고 잡음 바닥은 두 판 사이의 평균이다(`paired_success.py`의 규칙). 바닥을 겨우 넘는 차이는 그렇게 적는다.
- **팀 결과.** 자기 로봇이 끝나면 그 자리에 세워 두고, 다른 로봇을 각자 60 s 한계까지 계속 돌린다. 팀 도달은 자기 로봇과 다른 로봇이 모두 도달한 경우다.
- **교착.** 자기 로봇이 시간 초과했을 때, 아직 끝나지 않은 다른 로봇이 2.5 m 안에 있는 경우다. **목표 앞 막힘**은 시간 초과한 로봇이 자기 목표 2 m 안에서 멈췄고 다른 로봇이 그 목표 1.6 m 안에 서 있는 경우다.

#### 결과

| 조합 | 자기 로봇 도달(480) | 잡음 바닥 | 로봇 충돌로 실패 | 시간 초과(그중 교착) | 팀 도달(480) | 로봇 간 최소 여유 중앙값 | 0.2 m 미만 |
|---|---|---|---|---|---|---|---|
| 등속 예측 | 422 | 30.7 | 52 | 6(5) | 361 | 0.17 m | 265 |
| 등속 + 측방 규칙 | 438 | 24.7 | 37 | 5(2) | 363 | 0.28 m | 194 |
| **계획 공유** | **474** | 2.0 | 1 | 5(5) | **408** | 0.24 m | 201 |
| 계획 공유 + 측방 규칙 | 470 | 4.0 | 0 | 10(0) | 392 | 0.37 m | 116 |
| 계획 공유 + 우선순위(자기 로봇 먼저) | 467 | 8.0 | 10 | 3(2) | 409 | 0.26 m | 190 |
| 계획 공유 + 우선순위(자기 로봇 나중) | 465 | 8.0 | 10 | 5(2) | 404 | 0.25 m | 196 |
| 등속 예측 · 반경 키움 | 409 | 37.3 | 59 | 12(6) | 345 | 0.29 m | 158 |
| 계획 공유 · 반경 키움 | 411 | 23.3 | 8 | 61(44) | 347 | 0.45 m | 60 |
| 계획 공유 + 우선순위(먼저) · 반경 키움 | 453 | 13.3 | 13 | 14(12) | 390 | 0.45 m | 69 |
| 계획 공유 + 우선순위(나중) · 반경 키움 | 438 | 17.3 | 10 | 32(6) | 379 | 0.45 m | 64 |

'로봇 간 최소 여유'는 팀이 끝날 때까지 로봇 쌍(자기 로봇 포함) 중심 거리에서 0.7 m를 뺀 값의 최솟값이다. 음수면 충돌이다.

- **계획 공유는 도달을 올린다(기본 설정).** 등속 예측과의 짝 비교는 자기 로봇 5 : 57(차이 52, 바닥 30.7, 부호 검정 p < 0.001), 팀 12 : 59(차이 47, 바닥 32.7)다. 로봇 충돌 실패가 52에서 1로 줄었고 시간 초과는 늘지 않았다(6 → 5).
- **대신 여유가 작다.** 기본 계획 공유의 로봇 간 최소 여유는 중앙값 0.24 m이고, 480회 중 201회가 0.2 m 미만으로 지나간다(시연 `TP-0179-share`는 0.04 m). 반경을 키우면 중앙값 0.45 m, 0.2 m 미만 60회다. 도달과 여유를 맞바꾼 것이지, 어느 쪽이 모든 면에서 낫지는 않다.
  보행자 여유는 0.2 m를 기준으로 보아 왔다. 그 사이에 키우지 않는 고정 여유(예: 두 반경 합 + 0.2 m)를 두는 판이 다음 시도다. 시도하지 않았다.
- **교착은 공유한 계획에 반경을 덧씌울 때 주로 생긴다.** 반경을 보행자처럼 키우면 계획 공유의 시간 초과가 5에서 61로 늘고 그중 44회가 교착이다. 반경을 그대로 둔 기본 설정에서도 교착은 드물게(5/480) 있다. 넷은 bumps_potholes seed 7(3대는 세 오프셋 모두, 2대는 오프셋 0)에서 1.5–1.6 m 떨어져 멈췄고, 하나는 slope_crossfall seed 5(4대, 오프셋 2000)다. 시연 `TP-0179-stall`에서는 둘 다 상대의 계획을 피해 속도를 줄이다 1.6–1.8 m 떨어져 멈춘다. 4 s 끝의 피할 반경이 1.3 m가 되기 때문이다.
  같은 계획 공유에서 반경을 그대로 두면 자기 로봇 2 : 65, 팀 5 : 66(둘 다 잡음 바닥 밖)으로 낫다. 공유한 계획은 그 로봇이 실제로 갈 곳이므로, 보행자 예측만큼 불확실하지 않다(해석이다).
- **우선순위는 반경을 키웠을 때만 도움이 된다.** 반경을 키운 계획 공유에서 우선순위(자기 로봇 먼저)는 자기 로봇 21 : 63(차이 42, 바닥 23.3), 팀 18 : 61로 교착을 풀었다. 자기 로봇이 뒤 순위여도 29 : 56으로 올랐다.
  반경을 그대로 두면 우선순위의 효과는 없다. 자기 로봇 13 : 6(바닥 8.0 안), 팀 11 : 12다. 자기 로봇이 뒤 순위일 때는 15 : 6(차이 −9, 바닥 8.0을 겨우 넘음, p = 0.08)으로 오히려 조금 나빠 보인다.
- **측방 규칙은 쓰지 않는다.** 자기 로봇의 짝 비교는 등속 35 : 51(바닥 30.7), 계획 공유 10 : 6(4.0)으로 잡음 바닥 안이다. 계획 공유와 함께 쓰면 팀이 23 : 7(차이 −16, 바닥 7.3, p = 0.005)로 나빠진다.
- 등속 예측의 충돌은 두 로봇이 서로를 등속으로만 예측하며 움직이다 닿는 것으로 본다(해석이다. 시연 `TP-0179`의 한 장면만 궤적으로 확인했다).
- 목표 앞 막힘은 목표 간격을 2.2 m로 넓힌 뒤 기본 설정의 계획 공유에서 0건, 등속에서 5건이다.

#### 정직하게 적어 둘 것

- 수치는 브라우저 JS 시뮬(Node 22에서 같은 코어)의 것이다. Python 시뮬과 벤치마크에는 다른 로봇이 없다.
- 다른 로봇은 GT 지도를 알고, 자기 로봇만 L0 원형 시야다. 레벨 0만 쟀다.
- 4대째 로봇(대부분 옆줄 마주 오기)은 모든 조합에서 22–35 % 실패한다(나머지는 4–17 %). 기본 계획 공유의 26건 중 21건이 bumps_potholes다. 검토에서 그 로봇만 혼자 두고 돌려도 bumps_potholes 10 seed 중 7번 시간 초과했다.
  목표가 cost 0.43–0.49 칸(배치 검사 한계 0.5 바로 아래)에 놓여 닿지 못하는 목표였다. 모든 조합에서 같이 실패하므로 짝 비교의 차이는 치우치지 않지만, 팀 도달과 그 민감도를 낮춘다.
- 로봇 반경 0.35 m는 차체 0.7 × 0.5 m를 다 감싸지 못한다(모서리까지 약 0.43 m). 대각선으로 스칠 때는 여유 약 0.16 m 아래가 실제 접촉일 수 있다.
- 측방 규칙의 가중(4)과 범위(3 m), 반경을 키우는 속도(0.15 m/s), 다른 로봇끼리의 순서(번호순)는 조율하지 않았다.
- 우선순위는 고전 우선순위 계획이 아니다(위 '무엇을 만들었나'). 통로 조정 논문의 우선순위 계획과 직접 견줄 수 없다.
- 이 절의 첫 판(PR 검토 전)은 로봇이 빠진 에피소드가 겹쳐 있었고, 반경 키우기를 기본으로 써서 교착과 우선순위의 효과를 크게 보았다. 검토로 바로잡았다.

#### 재현

```bash
node scripts/playground_fleet_batch.mjs   # Node 22 이상, results/tp0179/(fleet_batch.jsonl, runs/, runs_team/, fleet_traces.json), 약 50분
python -m scripts.make_fleet_figure       # 요약 표·짝 비교 출력, docs/assets/figs/tp0179_fleet.webp
```

### B.15.9 flow 스케일 두 자체 측정의 재현 (TP-0157)

**한 줄로.** ==교사 라벨 변화율의 표준편차는 학습 데이터에서 0.47–0.48이라 EDM의 $\sigma_{\text{data}} = 0.5$와 거의 같다. 조인트 플래너의 Euler $n = 4$ 표본은 $n = 64$ 크기의 80–81%에서 멈춘다.==
배경 문서 0.6b(데이터 스케일)와 0.7b(스텝 수)가 이 두 측정을 쓴다. 0.7b의 앞선 판에는 "$n = 4$에서 약 95%"가 모델과 절차 없이 적혀 있었다. `JointFlowPolicy`에서 처음 잰 값은 그보다 낮다.

- **명령.** `python -m scripts.measure_flow_scales --out results/tp0157_flow_scales`. 원자료는 `results/tp0157_flow_scales/label_std.csv`·`joint_steps.csv`다.
- **입력.** 학습 데이터 캐시 둘(`checkpoints/planner_d_data.pt`, `planner_d_data_L0123.pt`)은 `scripts/train_planner_d.py`가 지도 256개 × 상태 128개, seed 0으로 만든 것이다(레벨 0, 레벨 0–3).
  조인트 플래너는 `checkpoints/joint_planner.pt`(체크포인트 릴리스 `ckpt-2026-09-27`)다. 그 학습 데이터 `checkpoints/joint_planner_data.pt`(528 MB)는 지도 512개 × 상태 64개로 만들었고 릴리스에 없다.
  라벨 캐시가 없으면 스크립트는 그 행을 건너뛰고 경고를 낸다.
- **데이터 스케일(0.6b).** 양은 `FlowPolicy.loss`가 $x_1$로 쓰는 정규화 변화율(`rates`, `a_max`로 나눈 값)의 표준편차다.
  학습 데이터 둘에서 0.475·0.476이다. 새로 모은 작은 데이터(지도 8개 × 상태 16개)는 seed 1·2에서 0.49·0.46이다.
  seed 0의 새 데이터(0.48)는 학습 캐시와 같은 지도 seed와 난수열에서 나와 캐시의 앞부분을 되풀이하므로 새 데이터로 세지 않는다.
- **스텝 수(0.7b).** 상태 64개를 고른 묶음 셋(`--joint-seeds 0 1 2`)마다 같은 잡음으로 $n$ = 1·2·4·8·16·32·64 스텝 Euler 표본을 뽑는다. guidance는 끈다.
  "크기"는 상태마다 표본(40 스텝 × 3 변화율)의 L2 노름을 같은 잡음의 $n = 64$ 표본 노름으로 나눈 값의 평균이다.

| $n$ | 묶음 0 | 묶음 1 | 묶음 2 | 라벨 RMS 대비 표본 RMS |
|---|---|---|---|---|
| 4 | 0.801 | 0.813 | 0.808 | 0.69–0.74 |
| 8 | 0.890 | 0.898 | 0.895 | 0.77–0.84 |
| 16 | 0.949 | 0.953 | 0.952 | 0.83–0.90 |
| 64 | 1 | 1 | 1 | 0.88–0.96 |

- **읽는 법.** 95%에 닿는 것은 $n = 16$이다(94.9–95.3%). 라벨 RMS와 비교하면 $n = 64$도 0.88–0.96이라, 이 비는 "스텝이 모자라서" 못 미친 몫과 모델 자체가 작게 내는 몫이 섞여 있다. 그래서 0.7b는 $n = 64$ 대비 값을 쓴다.
- **남은 것.** `sample_steps`를 4에서 8·16으로 늘린 보행자 장면 짝 비교는 B.15.10(TP-0174)에 적었다. 16은 MPPI 성공을 2건 늘리지만 계획 시간이 3.7배라 기본값은 4로 둔다.

### B.15.10 조인트 플래너의 Euler 스텝을 16으로 늘리면 MPPI 성공이 2건 늘고 계획 시간은 3.7배가 된다 (TP-0174)

**한 줄로.** ==스텝을 4에서 16으로 늘리면 MPPI 성공은 117에서 119/120으로 잡음 바닥을 겨우 넘게 늘고, 계획 시간은 평균 189 ms에서 691 ms로 3.7배가 된다.==
그래서 기본값은 4 스텝으로 둔다.
MPPI 팔에는 어느 스텝에서도 충돌과 치명 실패가 없다. $n = 8$은 성적이 잡음 바닥 안이고 tracker의 치명 실패를 늘린다.
B.15.9는 $n = 4$ 표본이 $n = 64$ 크기의 80 %에서 멈춘다고 쟀다. 이 절은 그 차이가 폐루프 성적에 나타나는지 본다.

- **조건.** 시나리오 4개 × seed 0–9 × `--rng-offset 0 1000 2000`(3판), 보행자 3명, 레벨 0, L0 인식이다. 보행자 장면은 2층(혼돈) 조건이라 `scripts/paired_success.py`의 짝 비교로 판정한다.
  체크포인트는 `checkpoints/joint_planner.pt`(릴리스 `ckpt-2026-09-27`)다. Controller는 `mppi`와 `tracker` 둘이다.
- **명령.** `python scripts/run_benchmark.py --stacks joint_planner+mppi --seeds 0 1 2 3 4 5 6 7 8 9 --pedestrians 3 --rng-offset 0 --plan-cfg sample_steps=8 --threads 2 --out results/tp0174/n8_mppi_o0`.
  `--plan-cfg`는 이 TP에서 `joint_planner`의 `sample_steps`도 바꾸게 했다. 플래너마다 제 키만 받는다. 어느 플래너도 모르는 키는 오류이고, 돌린 스택 어디에도 닿지 않은 키는 경고한다.

| 팔 | 성공 | 짝 비교: $n = 4$만 / 이 팔만 성공 | 잡음 바닥 | 충돌 | 치명 | 최소 여유 평균 |
|---|---|---|---|---|---|---|
| mppi, $n = 4$ | 117/120 | — | 1.3 | 0 | 0 | 0.81 m |
| mppi, $n = 8$ | 118/120 | 2 / 3 (p = 1) | 1.3 | 0 | 0 | 0.89 m |
| mppi, $n = 16$ | 119/120 | 0 / 2 (p = 0.5) | 0.7 | 0 | 0 | 0.81 m |
| tracker, $n = 4$ | 31/120 | — | 6.0 | 64 | 25 | 0.68 m |
| tracker, $n = 8$ | 30/120 | 7 / 6 (p = 1) | 6.0 | 62 | 28 | 0.65 m |
| tracker, $n = 16$ | 28/120 | 8 / 5 (p = 0.58) | 4.0 | 69 | 23 | 0.65 m |

- **계획 시간.** 위 실행은 18개 묶음을 16개씩 동시에 돌려 계획 시간이 부풀었다. 그래서 따로 한 번에 하나씩 쟀다(`joint_planner+mppi`, random_mix·bumps_potholes × seed 0·1, `--threads 2`).
  에피소드 평균은 $n = 4$가 178–198 ms(전체 평균 189 ms), $n = 8$이 340–356 ms(345 ms), $n = 16$이 689–694 ms(691 ms)다. p95는 200–219 ms, 374–399 ms, 751–784 ms다. 시간은 스텝 수에 거의 비례한다.
- **MPPI.** 실패는 모두 시간 초과다. $n = 4$는 curb_ramp 3건(두 판에 걸쳐), $n = 8$은 curb_ramp 1건과 bumps_potholes 1건, $n = 16$은 curb_ramp 1건이다.
  $n = 16$의 짝 비교는 $n = 16$만 성공 2, $n = 4$만 성공 0이다. 차이 2는 잡음 바닥(0.7–1.3)을 넘는다. 부호 검정 p는 0.5라 검정력은 낮다.
  $n = 8$의 짝 비교는 3 대 2로 잡음 바닥 안이다.
- **tracker.** 어느 스텝에서도 120 중 28–31만 성공하고 실패 대부분이 보행자 충돌이다. 짝 비교의 성공 차이는 모두 잡음 바닥(4.0–6.0) 안이다.
  치명 실패는 $n = 8$에서 25에서 28로 늘어 안전 규칙(치명 실패가 하나라도 늘면 기본값으로 쓰지 않는다)에 걸린다. $n = 16$에서는 23으로 준다. 시나리오별로는 random_mix가 2에서 4로 늘지만 규칙은 합계에 건다.
  충돌은 $n = 8$에서 62로 2건 줄고, $n = 16$에서 69로 5건 는다. $n = 16$의 충돌 에피소드 짝 비교는 $n = 4$만 7, $n = 16$만 12이고 잡음 바닥이 8.0–9.3이라 차이 5는 잡음 바닥 안이다.
- **결정.** 기본값은 $n = 4$로 둔다. $n = 8$은 이득이 없고 tracker의 치명 실패를 늘린다. $n = 16$은 MPPI 성공 2/120을 얻는 대신 계획 시간이 3.7배가 된다.
  계획 시간을 줄이는 TP-0052와 반대 방향이라 스텝 수는 그 작업과 함께 다시 정한다.
- **원자료.** `results/tp0174/n{4,8,16}_{mppi,tracker}_o{0,1000,2000}/metrics.csv`, 계획 시간은 `results/tp0174/timing_n{4,8,16}/metrics.csv`다.

### B.15.11 조인트 플래너를 GPU에서 돌리면 계획 한 번이 9–10 ms가 된다 (TP-0052)

**한 줄로.** ==정책을 GPU에서 돌리면 조인트 플래너의 계획 한 번이 평균 189 ms에서 9–10 ms로 줄어 목표 20 ms 아래로 들어온다.==
GPU는 선택 항목(`--plan-device cuda`)이고 기본값은 CPU 그대로다. GPU 팔은 기준보다 치명 실패가 늘지 않고, 성공·충돌의 짝 차이는 잡음 바닥 안이다.
CPU를 fused 어텐션으로 115–118 ms까지 줄이는 길도 쟀다. tracker 팔의 치명 실패가 2건 늘어 안전 규칙에 따라 넣지 않았다.

- **어디서 시간이 드는가.** 한 에피소드(random_mix seed 0, 보행자 3명)를 cProfile로 재면 `plan` 143회 28.6 s 가운데 26.8 s가 CDiT 블록이고, 그 대부분이 어텐션이다.
  토큰은 (로봇 1 + 보행자 8) × 40 스텝 = 360개, 표본은 8개, Euler 스텝은 4다.
- **바꾼 것.** `JointFlowPlanner`에 `device`를 더했다. 조건 인코딩과 표본 생성이 그 장치에서 돌고, 점수·선택과 결과 경로는 CPU에 남는다.
  벤치마크는 `--plan-device cuda`로 고른다. 기본은 CPU이고, 어텐션 식(`travplan/planners/learned/cdit.py`)은 바꾸지 않았다.
- **1층 스모크.** `joint_planner+mppi`, 정적 레벨 0, seed 0–2다. 기본(CPU)은 12 에피소드가 main과 성공·도달 시각·최대 pitch·GT cost까지 모두 같다.
  GPU는 12/12, 최대 pitch 7.7°, GT cost 평균 0.017, 계획 9.4–17.0 ms다(CPU 실행과 같은 PC에서 동시에 돌렸다).
- **계획 시간(한 번에 하나씩).** `joint_planner+mppi`, random_mix·bumps_potholes × seed 0·1, `--threads 2`의 에피소드 평균이다.

| 경로 | 계획 한 번 | p95 |
|---|---|---|
| CPU(기본, B.15.10의 $n = 4$) | 178–198 ms | 200–219 ms |
| GPU | 8.8–10.4 ms | 9.1–9.6 ms |

  가장 큰 10.4 ms는 첫 에피소드다. 이 평균에는 CUDA 초기화가 들어 있다.
- **짝 비교.** 시나리오 4 × seed 0–9 × `--rng-offset 0 1000 2000`, 보행자 3명, 레벨 0, L0이다. 기준은 B.15.10의 $n = 4$ 실행(같은 체크포인트, 같은 스텝 수)이다.
  GPU는 표본 생성 난수의 흐름이 CPU와 달라서, 같은 seed라도 다른 판을 돌린 것과 같다. 그래서 두 팔의 차이는 잡음 바닥과 견주어 읽는다.

| 팔 | 성공 | 짝 비교: 기준만 / GPU만 성공 | 잡음 바닥 | 충돌 | 치명 | 최소 여유 평균 |
|---|---|---|---|---|---|---|
| mppi, 기준 | 117/120 | — | 1.3 | 0 | 0 | 0.81 m |
| mppi, GPU | 117/120 | 2 / 2 (p = 1) | 1.3 | 0 | 0 | 0.82 m |
| tracker, 기준 | 31/120 | — | 6.0 | 64 | 25 | 0.68 m |
| tracker, GPU | 30/120 | 8 / 7 (p = 1) | 4.7 | 67 | 23 | 0.64 m |

- **MPPI.** 두 팔 모두 117/120이고, 실패는 모두 curb_ramp 시간 초과다. 충돌과 치명 실패는 없다.
- **tracker.** 치명 실패는 기준 25에서 23으로 늘지 않는다. 치명 에피소드의 짝 비교는 기준만 10 / GPU만 8이다(잡음 바닥 6.7–8.0).
  충돌은 64에서 67이다. 충돌 에피소드의 짝 비교는 기준만 11 / GPU만 14이고, 차이 3은 잡음 바닥(9.3–10.0) 안이다.
- **넣지 않은 것: fused 어텐션.** 어텐션을 PyTorch의 fused 어텐션(`F.scaled_dot_product_attention`)으로 바꾸면 식은 같고(무작위 입력에서 차이 $10^{-6}$ 안) 계산이 빨라진다.

| 경로 | 계획 한 번 | p95 | mppi 성공 | tracker 성공 | tracker 충돌 | tracker 치명 |
|---|---|---|---|---|---|---|
| CPU, fused 어텐션 | 115–118 ms | 120–123 ms | 117/120 | 29/120 | 64 | 27 |
| GPU, fused 어텐션 | 7.9–9.3 ms | 8.2–8.5 ms | 120/120 | 28/120 | 62 | 30 |

  두 경로 모두 tracker의 치명 실패가 기준(25)보다 많다. 안전 규칙은 p와 무관하게 하나라도 늘면 기본값으로 쓰지 않으므로, 이 변경은 넣지 않았다.
  치명 에피소드의 짝 비교는 CPU 기준만 1 / fused만 3, GPU 기준만 6 / fused만 11이다(잡음 바닥 6.7).
  반올림 차이만으로도 궤적이 갈린다. 정적 레벨 0 스모크(seed 0–2)에서 fused 어텐션은 12/12를 지켰지만, 12 에피소드 모두 도달 시각이나 최대 pitch가 바뀌었다(curb_ramp seed 0 도달 31.3 s → 20.5 s).
  다시 들이려면 더 많은 판으로 치명 차이가 잡음인지 재야 한다.
- **원자료.** 짝 비교는 `results/tp0052/cudaexp_{mppi,tracker}_o{0,1000,2000}/metrics.csv`와 `results/tp0174/n4_*`다. 계획 시간은 `results/tp0052/timing_cudaexp/metrics.csv`다.
  fused 어텐션 실행은 `results/tp0052/{cpu,cuda}_{mppi,tracker}_o*`와 `results/tp0052/timing_{cpu,cuda}`다.

### B.15.13 FDM의 저수준 정책: Isaac Lab 3.0 + Newton에서 Go2 거친 지형 속도 추종을 학습했다 (TP-0184)

**한 줄로.** ==Isaac Lab 3.0의 Go2 거친 지형 작업을 Newton으로 1500 iteration 학습한 정책은 지형 10단계 전체 평균 속도 추종 오차가 명령에 따라 0.10–0.12 m/s다.==
넘어짐은 0.5–1.5 %인데, 같은 설정을 다시 돌리면 그 수가 10에서 25로 바뀔 만큼 흔들린다. 이 정책이 FDM(TP-0126)의 데이터를 만드는 저수준 정책이 된다. 학습 seed는 하나다.

- **왜 Isaac Lab인가(2026-12-14 사용자 결정).** 운동학 시뮬의 plant는 구동기 지연, 모듈 조향 한계, 경사·거칠기 미끄럼이 식으로 다 적혀 있다. 실패도 지도와 자세에서 계산된다.
  거기서 배운 FDM은 MPPI가 이미 아는 식을 다시 배운다. 학습된 보행 정책이 명령에 어떻게 반응하고 언제 넘어지는지는 운동학 시뮬에서는 나오지 않는다. B.14.3의 FDM도 물리 시뮬 데이터로 배우고 실물 데이터로 보탰다.
  Unitree 로봇을 쓰면 Go2로 폐루프를 잰 예측기 연구(B.4b의 실행 응답 예측기 카드)와 지표를 맞댈 수 있다. 공개 FDM 코드에는 Unitree 설정이 없다(ANYmal, 바퀴 달린 ANYmal, Barry).
  Go2(TP-0184–0186)를 먼저 한다. 그다음은 B2-W(TP-0187)와 G1(TP-0188)이다. travplan의 대상은 스워브 보도 로봇이므로 Unitree 로봇은 FDM 연구용 플랫폼으로 더하고, 운동학 벤치마크와 기준표는 그대로 둔다.
- **설치.** Isaac Lab v3.0.0의 기본 설치(uv)다. 물리는 Newton 1.6.1(MuJoCo Warp, `physics=newton_mjwarp`)이고 Isaac Sim은 쓰지 않는다. Warp 1.17.0과 PyTorch 2.11(CUDA 13.0)을 썼다. GPU는 RTX 5070 Ti 16 GB 하나다.
- **학습.** `Isaac-Velocity-Rough-UnitreeGo2`를 설정 그대로(4096 환경, 1500 iteration, seed 42) 돌렸다. 41분(2478.6 s) 걸렸고 한 iteration은 평균 1.65 s다.
  끝의 학습 지표는 속도 추종 오차 0.145 m/s, 넘어짐(몸통 접촉) 종료 5.2 %, 지형 단계 평균 5.86이다. 학습 지표에는 밀기 교란과 지형 커리큘럼이 들어 있고, 행동도 확률 정책에서 뽑는다(평가는 평균 행동).
- **지형.** 학습 지형 생성기는 10단계 × 20열이고 계단 둘·상자·거친 면이 각 20 %, 경사 둘이 각 10 %다. Go2 설정은 높이를 줄였다.
  계단 단 2.5–12 cm, 상자 2.5–10 cm, 경사 기울기 0–0.4(약 22°까지)는 단계를 따라 커져 단계 9가 가장 높다. 거친 면(1–6 cm)은 난이도를 쓰지 않아 모든 단계에서 같다.
  타일 하나는 8 m × 8 m이고, 단계 0과 9 바깥에는 평지 테두리가 있다.
- **평가(`scripts/isaaclab/eval_go2_tracking.py`).** 같은 생성기를 seed 0으로 만들고 지형 커리큘럼과 밀기를 끈다. 환경 2000개를 무작위 단계에 놓는다(단계마다 179–229개).
  한 에피소드(20 s)를 돌리고, 목표 명령은 에피소드 내내 바꾸지 않는다(학습은 10 s마다 새로 뽑는다). random 모드의 회전 명령은 목표 방향과의 오차로 매 스텝 다시 계산된다. 관측 잡음과 시작 때의 질량·무게중심 무작위화는 학습 설정 그대로 켜져 있다. 로봇 몸체의 마찰 계수는 0.8로 고정이다. Newton은 계수를 하나만 써서 설정의 동마찰 0.6은 쓰이지 않는다.
  오차는 첫 종료 전 스텝마다 잰 순간 속도 차이의 평균이다. 보행 진동과 출발 과도가 들어 있다. 넘어짐은 첫 종료가 몸통 접촉인 경우다. 다리로 주저앉거나 갇힌 경우는 세지 않는다.
  명령은 셋이다. `random`은 학습 때의 명령 분포(방향 명령 포함), `fwd0.5`·`fwd1.0`은 옆·회전 명령 없이 고정 전진이다. 시뮬 설정이 같은 두 판을 돌렸다.
  ==단계와 지형은 로봇이 출발한 타일의 이름표다.== 타일 가운데에서 출발한 로봇은 1.0 m/s면 약 3.5–5.7 s, 0.5 m/s면 약 7–11 s 뒤 그 타일을 벗어난다.
  그래서 아래 표의 단계·지형별 값에는 이웃 타일과 평지 테두리를 걸은 시간이 섞인다. fwd1.0 2판의 넘어짐 25건 중 17건은 6.2 s 뒤에 났다.

| 명령 | 넘어짐 (1판 / 2판) | 속도 오차 xy (m/s) | yaw 오차 (rad/s) | 출발 단계 0 → 9 속도 오차 | 출발 지형이 상자인 넘어짐 (1판 / 2판) |
|---|---|---|---|---|---|
| random | 19 / 29 (0.9 / 1.5 %) | 0.101 / 0.102 | 0.108 / 0.108 | 0.084 → 0.118 / 0.084 → 0.123 | 13 / 20 |
| fwd0.5 | 17 / 14 (0.9 / 0.7 %) | 0.103 / 0.103 | 0.091 / 0.091 | 0.077 → 0.130 / 0.077 → 0.132 | 10 / 6 |
| fwd1.0 | 10 / 25 (0.5 / 1.2 %) | 0.117 / 0.118 | 0.099 / 0.100 | 0.089 → 0.145 / 0.090 → 0.148 | 8 / 18 |

- **두 판의 차이.** 1판 뒤 평가 스크립트에서 random 모드의 yaw 비교를 한 스텝 앞의 명령으로 맞췄다. 그래서 random 모드의 yaw 오차는 두 판의 지표가 조금 다르다.
  `fwd` 두 모드는 명령이 고정이라 이 수정의 영향을 받지 않는데도 넘어짐이 바뀌었다. 0.5 m/s는 17에서 14로, 1.0 m/s는 10에서 25로 바뀌었다.
  Newton 설정이 결정적 실행을 보장하지 않는다(`deterministic_mode: not_guaranteed`). 두 판 모두 넘어짐이 없는 단계에서도 오차가 다르다(예: fwd0.5 단계 4가 0.096과 0.095).
  넘어짐 수는 한 쌍의 판에서 15건(0.75 %p)까지 흔들렸다. 잡음의 크기는 판을 더 돌려야 정할 수 있어, 넘어짐 수의 차이는 아직 근거로 쓰지 않는다. 속도 오차는 단계·지형별 모든 행에서 두 판이 0.005 m/s 안이다.
- **읽는 법.** 오차는 출발 단계를 따라 대체로 늘고, 넘어짐은 두 판 합 114건 중 75건이 상자 타일에서 출발한 로봇이다. 경사 두 지형에서 출발한 로봇은 두 판 모두 넘어지지 않았다. 단계별 표(2판)는 `results/tp0184/summary.md`에 있다.
  이 오차가 travplan MPPI의 지평(40 스텝 × 0.1 s = 4 s) 동안 위치 차이로 얼마나 쌓이는지는 여기서 재지 않았다. 위치 차이는 TP-0185에서 명령 적분 기준선으로 잰다.
- **다음(TP-0185).** 데이터는 이 정책을 속도 추종 환경에서 그대로 굴리며 명령 버퍼를 시간 상관 무작위 명령으로 덮어써 모은다.
  공개 FDM 코드는 옮기지 않는다. Isaac Lab 2.x 확장이고 isaac-nav-suite에 기대며 Unitree 설정이 없기 때문이다. 모델은 B.14.3 카드의 구조를 작게 다시 만든다. 이력 GRU와 높이 스캔 CNN, 예측 GRU, 속도 보정·실패 확률의 두 머리다.
  학습한 정책은 TorchScript(PyTorch의 직렬화 형식)로 내보냈다. 체크포인트는 저장소에 넣지 않는다(`*.pt`는 무시 목록).

### B.15.14 Go2 FDM은 4 s 위치 오차를 명령 적분보다 41 %, 1차 지연 모델보다 37 % 줄인다 (TP-0185)

**한 줄로.** ==다른 지형의 시험 창에서 FDM의 4 s 위치 오차는 0.144–0.145 m로, 명령을 그대로 적분한 0.245 m와 1차 지연 모델의 0.230 m보다 작다.==
4 s yaw 오차도 0.099 rad로 명령 적분(0.146 rad)보다 작다. 실패 예측은 시험에서 넘어짐이 17번(넘어짐 창 129개)뿐이라 약하다(AUROC 0.73–0.78, F1 0.28–0.29). 데이터 수집 한 번, 모델 학습 seed 셋이다.

- **데이터(`scripts/isaaclab/collect_fdm_go2.py`).** B.15.13의 Go2 정책을 속도 추종 환경에서 굴리며 정책 스텝마다 명령 버퍼를 덮어쓴다. 지형은 B.15.13과 같은 생성기이고 밀기는 끈다.
  명령은 1–4 s마다 상자(vx −0.5–1.0 m/s, vy ±0.5 m/s, wz ±1 rad/s) 안의 새 목표를 뽑고(10 %는 정지), 시정수 0.5 s로 그 목표를 따라가며 잡음을 더한다. 정책은 새 명령을 한 환경 스텝(20 ms) 늦게 본다.
  10 Hz로 위치·yaw·몸체 속도·중력 방향·관절 상태·명령·종료 사유를 남긴다. 2 Hz로는 높이 스캔을 남긴다(로봇 뒤 1 m에서 앞 4 m, 좌우 1.5 m, 0.1 m 칸).
  학습은 환경 1024개 × 20 s × 5회(seed 0)이고 넘어짐이 78번이다. 시험은 지형 seed가 다른 1회(seed 1)이고 넘어짐이 17번이다.
- **창(`travplan/control/fdm/data.py`).** 높이 스캔이 있는 기록(0.5 s마다)에서 시작해, 앞 1 s의 상태 이력과 그 뒤 4 s(travplan MPPI 지평, 40 스텝 × 0.1 s)의 명령·자세를 묶는다.
  목표 yaw는 감싸지 않은 누적 회전이다. 넘어지면 그 뒤의 목표 자세를 넘어지기 직전 자세에 묶고, 그 스텝부터 실패 라벨을 1로 둔다.
  넘어짐 없이 시간 초과로 끊기는 창과, 넘어짐 여부와 상관없이 지평이 기록 끝을 넘는 창은 버린다. 학습 창은 152,490개(넘어짐 창 542), 시험 창은 30,697개(넘어짐 창 129)다. 넘어짐 한 번은 겹치는 창 7–8개에 나타난다.
- **모델(`travplan/control/fdm/model.py`).** B.14.3 카드의 구조를 다시 만들었다. 이력 GRU(2층, 64), 명령 MLP(3 → 16), 예측 GRU(2층, 128)는 논문 크기이고 높이 스캔 CNN은 더 작다.
  예측 GRU가 스텝마다 명령 속도의 보정값과 실패 로짓을 내고, 보정한 속도를 적분해 자세를 얻는다. 보정이 0이면 명령 적분과 같다.
  논문과 달리 머리는 스텝마다의 GRU 출력을 읽고, yaw는 sin·cos 없이 누적 회전으로 배우며, 정지 손실 대신 데이터에서 넘어진 뒤 자세를 묶는다.
  시간 척도도 다르다. 예측은 40 × 0.1 s(논문 10 × 0.5 s), 이력은 10 × 0.1 s(논문 10 × 0.05 s)이고, 이력과 스캔에 잡음 증강을 하지 않는다.
  손실은 위치 제곱 오차, yaw 제곱 오차(가중 0.5), 실패 BCE(양성 가중)의 합이다. 30 epoch, 학습 약 47 s(GPU)다.
- **기준선.** 명령 적분(완전 추종을 가정하는 기구학 rollout), 등속(시작 때 잰 속도 유지), 1차 지연(시작 속도에서 명령으로 다가감, 시정수는 학습 창에서 고른 0.2 s)이다.
  등속과 1차 지연은 보행 진동이 섞인 순간 속도에서 시작하므로 불리할 수 있다.

| 모델 | 위치 1 s | 2 s | 4 s | 4 s (넘어짐 창 포함) | yaw 1 s | 2 s | 4 s |
|---|---|---|---|---|---|---|---|
| 등속 | 0.163 | 0.483 | 1.307 | 1.306 | 0.184 | 0.508 | 1.368 |
| 명령 적분 | 0.082 | 0.143 | 0.245 | 0.249 | 0.050 | 0.086 | 0.146 |
| 1차 지연 (τ 0.2 s) | 0.065 | 0.123 | 0.230 | 0.233 | 0.047 | 0.083 | 0.144 |
| FDM (학습 seed 0, 1, 2) | 0.046 | 0.077–0.078 | 0.144–0.145 | 0.147–0.148 | 0.035 | 0.056–0.057 | 0.099 |

  위치는 xy 오차 평균(m), yaw는 오차 평균(rad)이다. 넘어짐 창을 뺀 것이 기본이다.
  4 s 안에 반 바퀴 넘게 도는 창 434개만 보면 FDM(seed 0)은 4 s 위치 0.147 m, yaw 0.114 rad이고 명령 적분은 0.234 m, 0.145 rad다.

- **실패 예측.** 창마다 4 s 안의 최대 실패 확률로 "4 s 안에 넘어진다"를 가린다. 학습 seed 셋에서 AUROC 0.783, 0.729, 0.761이고, 문턱 0.5의 정밀도 0.39–0.44, 재현율 0.21–0.23, F1 0.28–0.29다.
  양성 창이 적고(학습 542, 시험 129) 시험 양성은 넘어짐 17번에서 나오므로, 이 머리는 아직 쓸 만하지 않다. 넘어짐이 적은 것은 Go2 설정이 상자와 계단의 높이를 줄였기 때문으로 보지만, 따로 재지는 않았다.
- **계산 시간.** 768 표본 × 40 스텝을 한 번에 굴리는 데 GPU에서 약 2.1 ms다. travplan MPPI의 표본 수와 지평 그대로다.
- **읽는 법.** B.15.13에서 재지 않았던 위치 차이는 명령 적분 기준 4 s에 평균 0.245 m다. FDM은 그 가운데 약 0.1 m를 줄인다. 1차 지연은 0.015 m만 줄인다.
  B.4b의 Go2 예측기 연구는 시뮬 10 s 위치 오차를 해석 모델 63.24 cm에서 9.08 cm로 줄였다. 지평과 명령 분포가 달라 숫자를 바로 견주지는 않는다.
  학습 seed를 바꿔도 위치 오차는 0.001 m 안에서 같다. 데이터를 다시 수집하면 얼마나 바뀌는지는 재지 않았다.
- **다음(TP-0186).** FDM을 MPPI rollout 모델로 넣어 Isaac Lab 안에서 기구학 rollout과 짝 비교한다. 실패 머리를 쓰려면 넘어짐이 더 많은 지형(높은 상자, 틈)으로 데이터를 보태야 한다.

### B.15.15 Go2 FDM을 MPPI rollout에 넣으면 좁은 통로 통과가 125에서 176으로 는다 (TP-0186)

**한 줄로.** ==자유 폭 0.4–0.6 m의 좁은 통로에서 FDM rollout MPPI의 성공이 310개 중 176개로, 기구학 rollout MPPI의 125개보다 많다.== 짝 비교로 FDM 쪽만 성공한 것이 77개, 기구학 쪽만 성공한 것이 26개이고, 같은 팔을 다시 돌려 뒤집힌 수(기구학 26, FDM 38)보다 차이가 크다.
통로가 0.6 m보다 넓으면 두 팔의 차이는 잡음 바닥 안이다. 전체 1280 에피소드로 보면 성공은 FDM 1015, 기구학 962이지만, 회마다 잰 짝 차이(53, 63)가 잡음 바닥(63, 79)을 넘지 못한다.
충돌한 에피소드가 5에서 7(2회는 6)로 늘어, 안전 규칙대로 FDM MPPI를 기본값으로 채택하지 않는다.
두 번째 실행은 MPPI 난수를 그대로 써서 잡음 바닥을 작게 잡았다. 규칙대로 난수를 바꿔 세 번 돌린 결과는 B.15.16이다.

- **장면(`scripts/isaaclab/mppi_go2_fdm.py`).** B.15.13의 Go2 정책과 TP-0185 수집 설정의 지형(행 무작위, 밀기 끔)에서, 로봇마다 6 m 앞(진행 방향 ±45°)에 목표를 둔다.
  3 m 지점에는 가상 기둥(반지름 0.3 m, 0.6 m 간격, 양쪽 여섯 개씩)으로 문을 세운다. 문의 틈은 진행선에서 1 m 안으로 비키고, 로봇 중심이 지날 수 있는 자유 폭은 0.4–1.2 m에서 고르게 뽑는다.
  기둥에는 형상이 없어 MPPI 비용과 채점에만 있다. 두 팔의 차이가 예측 정확도에서 오는지, FDM이 표본의 퍼짐을 바꿔 MPPI가 덜 멈추는 데서 오는지는 가리지 않았다.
  기둥 중심에서 0.6 m(기둥과 로봇 반지름의 합) 안에 로봇 중심이 들어간 스텝이 있으면 충돌로 센다. 성공은 20 s 안에 목표 0.4 m 안에 들고, 넘어지지도 충돌하지도 않은 것이다.
- **MPPI.** 0.1 s마다 표본 256개 × 40 스텝(4 s)으로 몸체 속도 명령을 고르고, 정책이 50 Hz로 그 명령을 따른다. 비용은 목표 거리, 지평 끝 목표 거리, 충돌(스텝마다 100), 기둥 여유 0.15 m 안의 벌점, 명령 변화다.
  두 팔은 rollout 모델만 다르다. 기구학은 표본 명령을 그대로 적분하고, FDM은 로봇의 1 s 이력과 지금 높이 스캔으로 TP-0185 모델(학습 seed 0)을 굴린다.
- **짝.** 지형 seed 0–4 × 로봇 256대 = 1280 에피소드이고, 같은 seed면 시작 자세·목표·문·지형이 같다. 물리가 결정적이지 않아(B.15.13) 두 팔을 각각 두 번 돌려 잡음 바닥을 쟀다.
  CLAUDE.md 2층 규칙은 세 번을 돌려 합산한 짝 차이를 잡음 바닥과 견준다. 여기서는 두 번만 돌렸고, 회마다의 짝 차이를 견줬다. 합산(전체 116)보다 보수적이다.
  지형 seed 0은 FDM 학습 데이터의 지형 그 자체이고, seed 1은 FDM 시험 데이터의 지형이다.

| 자유 폭 (m) | 에피소드 | 기구학 성공 | FDM 성공 | 짝: FDM만 / 기구학만 (1회, 2회) | 잡음 바닥: 기구학, FDM |
|---|---|---|---|---|---|
| 0.4–0.6 | 310 | 125 | 176 | 77 / 26, 79 / 24 | 26, 38 |
| 0.6–0.8 | 304 | 245 | 251 | 25 / 19, 34 / 23 | 19, 16 |
| 0.8–1.0 | 319 | 278 | 275 | 15 / 18, 19 / 17 | 8, 13 |
| 1.0–1.2 | 347 | 314 | 313 | 18 / 19, 11 / 16 | 10, 12 |
| 전체 | 1280 | 962 | 1015 | 135 / 82, 143 / 80 | 63, 79 |

  성공 수는 1회의 것이다. 2회의 전체 성공은 기구학 961, FDM 1024다. 잡음 바닥은 같은 팔의 1회와 2회 사이에 뒤집힌 에피소드 수다.
  전체의 부호 검정 p는 1회 0.0004, 2회 0.00003이지만, 규칙대로 p만으로 판정하지 않는다.
  좁은 통로의 우세는 seed 하나에서 오지 않는다. seed × 회 10칸 모두 FDM만 성공한 수가 많다(seed 0: 16 / 4, 15 / 4, seed 1–4: 13–21 / 3–7). 구간별·seed별 표는 `results/tp0186/summary.md`다.

- **안전.** 넘어짐은 기구학 11·12, FDM 10·10(1회·2회)이다. 기둥에 충돌한 에피소드는 기구학 5·5, FDM 7·6으로 늘었다. 하나라도 늘면 기본값으로 채택하지 않는다는 규칙에 걸린다.
- **실패 모양.** 실패는 대부분 문 앞에서 멈춰 20 s를 넘기는 것이다.
  좁은 통로에서 FDM만 성공한 77개를 보면 기구학 쪽은 모두 도달하지 못했고 평균 4.2 m를 갔다. 충돌은 없고 넘어짐은 하나다. 왜 기구학 MPPI가 문 앞에서 멈추는지는 따로 재지 않았다.
- **도달 시간.** 두 팔이 모두 도달한 885개에서 평균 기구학 12.54 s, FDM 11.55 s이고, FDM이 612개(2회 626개)에서 더 빠르다.
- **계산 시간.** 로봇 256대 × 표본 256개(rollout 65,536개)를 한 번에 굴리는 MPPI 한 스텝이 GPU에서 기구학 4.9 ms, FDM 144 ms다. FDM은 이력 GRU와 스캔 CNN을 로봇마다 한 번만 돌리고, 메모리 때문에 16,384개씩 나눠 굴린다.
  FDM 쪽 시간에는 높이 스캔 갱신도 들어 있다. 로봇 한 대로 나눈 값이나 실시간 제어 주기(0.1 s)를 지키는지는 재지 않았다.
- **한계.** 기둥은 가상이라 높이 스캔에 보이지 않는다. FDM은 저역 통과한 명령으로 학습했는데(B.15.14), MPPI 표본은 스텝마다 독립 잡음을 더한 명령이라 학습 분포 밖이다. 이런 명령에서 FDM의 예측 오차는 재지 않았다.
  FDM 학습 seed는 하나만 썼다. 실패 머리는 비용에 넣지 않았다. 시작 자세와 목표는 결과 파일에 남기지 않아, 같은 seed에서 같다는 것은 코드로만 확인했다.
- **다음.** 좁은 통로에서 기구학 MPPI가 멈추는 까닭과, MPPI 표본에서 두 모델의 예측 오차를 잰다. 충돌이 는 에피소드를 본다. 그다음 B2-W(TP-0187)다.

### B.15.16 MPPI 난수를 바꿔 세 번 돌려도 좁은 통로의 FDM 우세는 잡음 바닥을 넘는다 (TP-0186)

**한 줄로.** MPPI 난수를 바꿔 세 번 다시 재면 잡음 바닥이 B.15.15의 세 배쯤 된다. ==그래도 자유 폭 0.4–0.6 m에서 FDM만 성공한 수와 기구학만 성공한 수의 차이 167은 잡음 바닥보다 크다.== 합산은 220 대 53, 잡음 바닥은 82와 96이다.
전체 1280 에피소드로는 차이 217이 잡음 바닥(231, 245)보다 작다. 기둥 충돌 에피소드는 기구학 12, FDM 13(세 번 합)으로 하나 늘어 기본값으로 채택하지 않는다는 판정은 그대로다.

- **왜 다시 쟀나.** B.15.15의 두 번째 실행은 장면과 MPPI 난수를 같은 생성기에서 같은 seed로 뽑아, 두 실행이 물리의 비결정성만큼만 달랐다. 그래서 잡음 바닥이 작게 잡혔다.
  이번에는 장면과 MPPI 잡음의 생성기를 나눠, 장면은 그대로 두고 MPPI 잡음만 바꿨다. CLAUDE.md 2층 규칙대로 세 번 돌려 `scripts/paired_success.py`처럼 짝 차이를 합산하고, 같은 팔 두 실행 사이에 뒤집히는 수의 평균과 견줬다.

| 자유 폭 (m) | 에피소드 | 실행별 FDM만 / 기구학만 | 합산 (부호 검정 p) | 잡음 바닥: 기구학, FDM |
|---|---|---|---|---|
| 0.4–0.6 | 310 | 66 / 19, 74 / 16, 80 / 18 | 220 / 53 (2.4e-25) | 82.0, 96.0 |
| 0.6–0.8 | 304 | 25 / 20, 34 / 19, 22 / 24 | 81 / 63 (0.16) | 56.0, 55.3 |
| 0.8–1.0 | 319 | 22 / 9, 14 / 15, 23 / 16 | 59 / 40 (0.07) | 48.7, 51.3 |
| 1.0–1.2 | 347 | 15 / 10, 15 / 16, 21 / 12 | 51 / 38 (0.2) | 44.0, 42.0 |
| 전체 | 1280 | 128 / 58, 137 / 66, 146 / 70 | 411 / 194 (6.8e-19) | 230.7, 244.7 |

  실행별 성공은 기구학 964, 952, 942이고 FDM 1034, 1023, 1018이다. 좁은 통로에서 seed × 실행 15칸 모두 FDM만 성공한 수가 많다. 표의 원본은 `results/tp0186b/summary.md`다.
  짝 차이를 실행마다 따로 견주면(좁은 통로 47, 58, 62) 잡음 바닥보다 작다. 판정은 규칙의 합산 방식을 따랐다.

- **안전.** 넘어짐은 기구학 37, FDM 30이고, 충돌한 에피소드는 기구학 12, FDM 13이다(세 번 합). 충돌은 실행마다 2–6개로 흔들리지만, 하나라도 늘면 기본값으로 채택하지 않는다는 규칙에 걸린다.
- **실패는 어디서 멈추나.** 넘어짐도 충돌도 없이 진행 거리 2.5 m에 못 미쳐 시간을 넘긴 로봇은 기구학 671, FDM 538이다(세 번 합). 문은 진행 거리 3 m에 있다.
  이 가운데 틈 앞(가로 위치가 자유 폭 안)에서 멈춘 것은 기구학 186, FDM 58이다. FDM이 줄인 멈춤(133)은 거의 다 이 경우(128)다.
  벽 앞에서 멈춘 것은 기구학 485, FDM 480으로 합은 비슷하지만, 같은 에피소드는 아니다. 두 팔 모두 벽 앞에서 멈춘 것은 264개이고, 기구학이 벽 앞에서 멈추고 FDM은 성공한 것이 152개, 그 반대가 127개다.
  멈춘 거리도 다르다. 벽 앞에서 진행 거리 2.0 m에 못 미쳐 멈춘 것이 기구학 293, FDM 153이고, FDM은 주로 2.0–2.5 m에서 멈춘다. 벽 앞 멈춤의 원인은 확인하지 못했다.
- **모델 예측 오차.** 매 스텝 k에서, 그 뒤 실제로 내보낸 명령을 k의 상태(FDM은 k의 이력·스캔)에서 두 모델로 굴려 1 s·2 s 뒤 위치를 로봇이 실제로 간 위치와 견줬다. 재계획이 섞이지 않은 모델 오차다.
  이 측정을 더한 뒤 오프셋 0으로 두 팔을 한 번 더 돌렸다(`results/tp0186b/summary_x0.md`). 아래는 기구학 팔의 값이다(m).

| 구간 (진행 거리) | 기구학 1 s | FDM 1 s | 기구학 2 s | FDM 2 s | 진행 편향 2 s: 기구학, FDM |
|---|---|---|---|---|---|
| 접근 (진행 거리 2 m까지) | 0.074 | 0.051 | 0.129 | 0.086 | +0.072, −0.014 |
| 문 (2–3.6 m) | 0.094 | 0.056 | 0.172 | 0.099 | +0.098, +0.006 |
| 지난 뒤 (3.6 m부터) | 0.101 | 0.070 | 0.171 | 0.122 | +0.060, −0.006 |

  MPPI가 실제로 내보낸 명령에서 FDM의 위치 오차는 기구학 모델보다 29–42 % 작고, 진행 편향은 1.4 cm 안이다. 기구학 모델은 로봇이 2 s에 6–10 cm 더 간다고 예측한다. FDM 팔에서도 같은 순서다.
  진행 편향은 예측한 진행 거리에서 실제 진행 거리를 뺀 값이다. "지난 뒤" 2 s 행은 2 s 안에 목표에 든 예측을 빼므로 덜 간 쪽으로 치우칠 수 있다.
  계획 k의 예측과 실제 위치를 바로 견준 값(재계획 포함)도 `summary.md`에 있다. 그 값은 모델 오차가 아니라 계획이 그 뒤에 바뀐 만큼을 함께 담는다.
  내보낸 명령은 표본의 가중 평균이다. MPPI 표본 하나하나에서의 예측 오차는 여전히 재지 않았다(B.15.15의 한계).
- **읽는 법.** FDM 팔이 틈 앞에서 덜 멈추는 것과 FDM의 예측이 더 정확한 것은 둘 다 쟀다. 기구학 모델이 진행을 더 크게 보는 것은 앞으로 가는 표본을 벌점 띠에 더 일찍 넣을 수 있지만, 멈춤이 그 때문이라는 것은 이 실험이 보이지 않는다.
- **충돌.** 충돌한 에피소드는 따로 들여다보지 않았다(B.15.15 "다음"의 항목). 실행마다 2–6개로 흔들리고, 오프셋 0 재실행에서는 기구학 9, FDM 6이었다.
- **짝 확인.** 서른 개 결과 파일에 남긴 시작 자세·목표·자유 폭·레벨이 오프셋과 팔에 걸쳐 같고, 자유 폭·레벨은 B.15.15의 실행과도 같다. B.15.15의 한계("코드로만 확인")는 이것으로 푼다.
- **계산 시간.** B.15.15와 같다(MPPI 한 스텝 기구학 4.8–4.9 ms, FDM 143.8–144.0 ms, 로봇 256대 × 표본 256개).
- **다음.** FDM 갈래는 B2-W(TP-0187)로 넘어간다. 벽 앞 멈춤의 원인과 충돌 에피소드는 열어 둔다.


### B.15.17 B2-W를 Isaac Lab 3.0에 들여 거친 지형 속도 추종을 학습했다. 고정 0.5 m/s 직진에서 넘어짐이 8.5–9.2 %로 많다 (TP-0187)

**한 줄로.** ==B2-W 정책은 0.5 m/s 고정 직진에서 넘어짐이 8.5–9.2 %로 많다.==
학습 명령 분포에서는 넘어짐 1.2–1.5 %, 속도 오차 0.11 m/s다. 지형 높이가 달라 같은 조건은 아니지만 Go2(B.15.13)와 비슷한 수준이다. 0.5 m/s 직진의 넘어짐은 원인을 아직 모른다.
FDM 데이터의 명령(B.15.14)은 1–4 s마다 바뀌고 옆·회전 명령이 섞인다. 고정 직진의 넘어짐은 12–13 s쯤 늦게 나서, 그 명령에서 얼마나 나타날지는 모른다. B2-W 데이터를 모을 때 확인한다.

- **자산.** Isaac Lab 3.0에는 B2-W가 없다. Unitree 공개 URDF(unitree_ros의 `robots/b2w_description`)를 Isaac Sim 6.2 출시 후보판의 URDF 가져오기로 한 번 USD로 바꿨다(`scripts/isaaclab/convert_b2w_urdf.py`).
  Isaac Lab 3.0의 URDF 변환기는 Isaac Sim이 없으면 `isaacsim-asset-isolated` 패키지를 쓴다. 그 패키지는 선택 의존성(`importers`)이라 기본 설치에는 없어, 이 PC에 있던 Isaac Sim을 썼다.
  관절은 다리 12개와 연속 회전 바퀴 4개다. 토크 한계는 엉덩이·허벅지 200 Nm, 종아리 320 Nm, 바퀴 20 Nm이다. 질량 합은 82.4 kg이다.
  가져오기의 자산 변환기는 물리를 변형(variant) payload로 나눠, 변형을 고르지 않으면 Isaac Lab이 관절을 찾지 못한다. 그래서 변환기를 끈 평평한 USD 한 파일을 쓴다.
- **작업(`scripts/isaaclab/b2w_env.py`).** 공용 거친 지형 속도 추종 작업에서 출발했다(Go2 설정을 물려받지 않는다). Go2 설정과 다른 점은 다음과 같다. 학습 진입점의 `--external_callback`으로 등록해 Isaac Lab 코드는 고치지 않는다.
  - 다리는 기본 자세 둘레의 위치 제어다(행동 배율 0.25, 강성 160, 감쇠 4).
  - 바퀴는 속도 제어다(행동 배율 5 rad/s, 감쇠 1 N·m·s/rad). 20 Nm 한계 안에서 무른 구동이라, 아래 바퀴 속도는 명령이 아니라 실제로 낸 속도다. 토크·속도 한계는 URDF 값이다.
  - 바퀴 관절 위치는 끝없이 커져 관측에서 뺐다. 바퀴가 구르므로 발 체공 보상을 껐다.
  - 몸통 높이 항은 Go2와 같은 방식(가중치 −30, 높이 스캐너 기준)이고 목표만 0.6 m다. 다리 행동 배율 0.25도 Go2와 같다.
  - 관절 토크 벌점은 −2e-5다(Go2 −2e-4). 허벅지 접촉 벌점(−1)을 켜 두었다(Go2는 끈다). 속도 추종·행동 변화 가중치는 Go2와 같다.
  - 지형은 Isaac Lab 기본 크기다(계단 단 5–23 cm, 상자 5–20 cm, 거친 면 2–10 cm). Go2 설정은 이 높이를 줄여 쓰므로 두 로봇의 지형은 같지 않다.
- **학습.** 4096 환경, 1500 iteration, seed 42로 33분(2005.1 s)이다. 끝의 학습 지표는 속도 추종 오차 0.144 m/s, 넘어짐(몸통 접촉) 종료 4.0 %, 지형 단계 평균 5.95다.
- **평가.** B.15.13과 같은 스크립트·방법이다(`--task`와 `--external_callback`을 더했다). 평가 seed 0과 1 두 번을 돌렸다.
  seed가 다르면 지형 생성·시작 상태·관측 잡음이 다르다. Go2 열의 두 판은 같은 seed를 다시 돌린 것이다. 넘어짐 수에 영향을 주는 차이는 Newton의 비결정성뿐이다(B.15.13).

| 명령 | 넘어짐 (seed 0 / 1) | 속도 오차 xy (m/s) | yaw 오차 (rad/s) | 바퀴 / 다리 관절 속도 (rad/s, seed 0) | Go2 넘어짐 (B.15.13, 두 판) |
|---|---|---|---|---|---|
| random | 25 / 30 (1.2 / 1.5 %) | 0.108 / 0.107 | 0.097 / 0.097 | 6.2 / 1.4 | 19 / 29 |
| fwd0.5 | 170 / 184 (8.5 / 9.2 %) | 0.082 / 0.082 | 0.083 / 0.083 | 6.3 / 0.7 | 17 / 14 |
| fwd1.0 | 73 / 64 (3.6 / 3.2 %) | 0.095 / 0.095 | 0.087 / 0.086 | 10.8 / 1.0 | 10 / 25 |

- **바퀴를 쓴다.** 바퀴 관절 속도는 명령 속도를 따라 커진다(0.5 m/s에서 6.3, 1.0 m/s에서 10.8 rad/s). 다리 관절은 그보다 훨씬 느리다. 다리가 걸음을 딛는지는 이 지표로 가리지 못한다.
- **0.5 m/s 직진의 넘어짐.** 두 seed 모두 재현된다(170, 184). 출발 지형별로는 거친 면 64·81건, 상자 66·60건이 많다. 1.0 m/s에서는 거친 면 출발의 넘어짐이 9·3건뿐이다.
  넘어짐은 늦게 난다(중앙값 652·619 스텝, 약 12–13 s). 출발 타일을 벗어난 뒤일 수 있다. 출발 단계 0에서도 6–7 %(15/203, 11/184)가 넘어진다. 다만 거친 면은 단계를 따라 높아지지 않아, 그 넘어짐이 단계 차이를 흐린다. 단계 난이도와의 관계는 이 표로 판단하지 않는다.
  `random`에서 전진 명령이 0.3–0.7 m/s인 에피소드는 2.2–2.6 %(9/404, 10/379)만 넘어진다. 다만 거기에는 옆·회전 명령과 방향 명령이 섞여 같은 조건이 아니다. 원인은 재지 않았다. 넘어진 위치와 그때의 지형을 기록하는 것이 다음이다.
- **Go2와 비교할 때.** 지형 높이가 다르고(B2-W가 두 배쯤 높다) 로봇 크기도 다르다. 위 표의 Go2 열은 같은 지표를 나란히 둔 것이지 같은 조건의 비교가 아니다.
- **다음.** B2-W로 FDM 데이터를 모으고 학습해(B.15.14 절차) Go2와 같은 표를 만든다. 0.5 m/s 직진 넘어짐의 원인 진단은 그와 별도로 남긴다.

### B.15.18 B2-W FDM도 4 s 위치 오차를 명령 적분보다 41 %, 1차 지연 모델보다 37 % 줄인다 (TP-0187)

**한 줄로.** ==B2-W에서도 FDM의 4 s 위치 오차(0.164–0.165 m)는 명령 적분(0.278 m)과 1차 지연 모델(0.261 m)보다 작다.==
줄어든 비율은 Go2(B.15.14)와 같다. 세 모델 모두 B2-W의 오차가 Go2보다 크다. 다만 로봇과 지형 높이(B.15.17)가 달라 같은 조건의 비교가 아니다. 실패 예측은 AUROC 0.91–0.92로 Go2보다 높지만 시험의 넘어짐이 25번뿐이다. 데이터 수집 한 번, 모델 학습 seed 셋이다.

- **데이터.** B.15.14와 같은 수집 스크립트·명령 과정·기록 형식이다. B.15.17의 B2-W 정책을 쓰고 `--task`와 `--external_callback`만 더했다.
  바퀴 관절의 위치는 끝없이 커지므로 남기지 않는다(Go2 출력은 그대로다). 그래서 상태 이력은 40차원이다(Go2 36).
  학습은 환경 1024개 × 20 s × 5회(seed 0)이고 넘어짐이 95번이다. 시험은 지형 seed가 다른 1회(seed 1)이고 넘어짐이 25번이다.
  학습 창은 152,494개(넘어짐 창 604), 시험 창은 30,689개(넘어짐 창 165)다.
- **넘어짐 수.** B.15.17은 0.5 m/s 고정 직진에서 넘어짐이 많다고 했다. 이 수집 명령에서는 학습 95번, 시험 25번으로 Go2(78번, 17번)와 같은 자릿수다. 고정 직진의 약점이 이 데이터에 얼마나 들었는지는 따로 재지 않았다.
- **모델·학습.** B.15.14와 같은 구조와 설정이다. 입력 차원만 데이터에서 정해진다. 학습은 47 s, 768개 × 40 스텝 rollout은 약 2.05 ms다(GPU).
- **시험 결과** (넘어짐 없는 창, 학습 seed 0–2. 기준선은 seed와 무관하다):

| 모델 | 1 s 위치 (m) | 2 s 위치 (m) | 4 s 위치 (m) | 4 s yaw (rad) | Go2 4 s 위치 (B.15.14) |
|---|---|---|---|---|---|
| FDM | 0.049 | 0.085 | 0.164–0.165 | 0.125–0.126 | 0.144–0.145 |
| 1차 지연(τ는 로봇마다 맞춤: B2-W 0.3 s, Go2 0.2 s) | — | — | 0.261 | 0.177 | 0.230 |
| 명령 적분 | 0.091 | 0.160 | 0.278 | 0.165 | 0.245 |
| 현재 속도 유지 | — | — | 1.323 | 1.356 | 1.307 |

- **실패 예측.** AUROC 0.907, 0.919, 0.918이다. 확률 0.5 기준으로 정밀도 0.57–0.62, 재현율 0.55–0.62(F1 0.58–0.60)다.
  Go2(AUROC 0.73–0.78, F1 0.28–0.29)보다 높다. 로봇·정책·넘어짐 수가 모두 달라 왜 높은지는 이 결과로 가리지 못한다.
- **다음.** B2-W FDM을 MPPI rollout에 넣어 B.15.15–B.15.16과 같은 폐루프 짝 비교를 한다. B2-W는 Go2보다 커서 통로 폭과 충돌 반경을 B2-W에 맞춰 다시 정해야 한다.

### B.15.19 B2-W에서는 FDM을 MPPI rollout에 넣으면 도달이 줄고 충돌이 는다 (TP-0187)

**한 줄로.** ==B2-W에서는 FDM MPPI가 기구학 MPPI보다 못하다. 세 번 합산 짝 비교에서 기구학만 성공한 에피소드가 803, FDM만 성공한 에피소드가 290이다.==
차이 513은 잡음 바닥(기구학 231.3, FDM 400.0)보다 크다. 충돌한 에피소드도 17에서 85로 는다. FDM MPPI를 B2-W에 쓰지 않는다.
Go2(B.15.16)에서는 좁은 통로만 FDM이 잡음 바닥 넘게 나았다. B2-W에서는 좁은 통로가 잡음 바닥 안이고 0.6 m 이상 통로는 기구학이 낫다.

- **설정.** B.15.16과 같은 장면·비용·MPPI·짝 비교다(지형 seed 0–4 × 로봇 256대 × MPPI 난수 오프셋 0, 1000, 2000). 정책은 B.15.17, FDM은 B.15.18의 학습 seed 0 모델이다.
  로봇 반지름만 0.45 m로 바꿨다(Go2 0.3 m). 허벅지 관절 사각형(앞뒤 ±0.33 m, 좌우 ±0.19 m)의 반대각선 0.38 m에 바퀴 크기쯤을 더한 값이다. 통로 폭은 로봇 중심이 지날 자유 폭이라 Go2와 같은 0.4–1.2 m다.
  `scripts/isaaclab/mppi_go2_fdm.py`에 `--task`, `--external_callback`, `--r-robot`을 더했다. FDM 입력의 바퀴 관절 위치는 수집 때처럼 뺐다.
- **결과.** 에피소드 수는 한 실행의 것이고, "FDM만 / 기구학만"은 세 번 합이다. 잡음 바닥은 같은 팔 두 실행 사이에 뒤집히는 에피소드 수의 실행 쌍 평균이다.
  시작 자세·목표·통로 폭·지형 단계는 두 팔과 세 오프셋에서 seed마다 같다(짝 확인).

| 자유 폭 (m) | 에피소드 | FDM만 / 기구학만 성공 | 잡음 바닥: 기구학, FDM | 판정 |
|---|---|---|---|---|
| 0.4–0.6 | 310 | 138 / 186 | 101.3, 112.7 | 잡음 바닥 안 |
| 0.6–0.8 | 304 | 65 / 245 | 56.7, 107.3 | 기구학 우세 |
| 0.8–1.0 | 319 | 46 / 188 | 42.0, 98.0 | 기구학 우세 |
| 1.0–1.2 | 347 | 41 / 184 | 31.3, 82.0 | 기구학 우세 |
| 전체 | 1280 | 290 / 803 | 231.3, 400.0 | 기구학 우세 |

- **실행별.** 성공은 기구학 1048, 1043, 1052이고 FDM 873, 891, 866이다. 세 실행 모두 같은 방향이다.
- **안전.** 충돌한 에피소드는 세 번 합으로 기구학 17, FDM 85다(실행별 3·9·5 대 29·31·25). 넘어짐은 기구학 27, FDM 21이다.
- **시간.** 두 팔 모두 도달한 에피소드에서 FDM이 약 1.1 s 늦다(12.66–12.77 s 대 11.57–11.71 s). 계획 한 번은 FDM 144 ms, 기구학 4.9 ms다(로봇 256대 한꺼번에). FDM 계획은 제어 주기 0.1 s보다 길어 실시간이 아니다. 시뮬은 계획을 기다리므로 결과에는 영향이 없다.
- **실패 위치.** FDM의 실패는 대부분 2.5 m 앞에서 시간 초과로 멈춘 것이다(260–283, 기구학 157–165). 그중 벽 앞에서, 2.0 m에 못 미쳐 멈춘 것이 203–218이다(기구학 117–126). 원인은 확인하지 못했다.
- **모델 오차(실제로 내보낸 명령, 재계획 없음).** 1 s 앞은 두 팔 모두 FDM이 더 정확하다(예: 기구학 팔의 문 구간 0.055 대 0.078 m).
  2 s 앞은 다르다. 접근 구간에서 FDM 오차가 더 크다(기구학 팔 0.130–0.132 대 0.110–0.114 m, FDM 팔 0.165–0.170 대 0.123–0.124 m). FDM은 진행을 6–7 cm 적게 예측한다(편향 −0.064 – −0.068). 지난 뒤 구간도 FDM 오차가 더 크다. 문 구간은 비슷하거나 FDM이 조금 작다.
  시험 창(B.15.18)에서는 2 s 오차가 FDM 0.085, 명령 적분 0.160이었다. ==폐루프의 명령에서는 FDM의 2 s 예측이 시험 창만큼 맞지 않는다.==
  MPPI가 내는 명령이 수집 명령(B.15.14)과 다르기 때문일 수 있지만, 명령 분포를 재지 않아 확인하지 못했다. 이 오차가 도달 감소의 원인인지도 확인하지 못했다.
- **Go2와 다른 점.** 로봇·정책·FDM·로봇 반지름이 모두 다르다. 그래서 "FDM MPPI가 B2-W에서 나쁘다"까지가 이 결과의 말이고, 왜 Go2와 반대인지는 이 결과로 가리지 못한다.
- **다음.** 정해 둔 순서대로 G1(TP-0188)로 간다. MPPI가 낸 명령의 분포를 수집 명령과 견주고, 2 s 진행 과소 예측이 어디서 생기는지 보는 진단은 따로 남긴다.

### B.15.20 G1 거친 지형 정책은 넘어짐 0.2–1.5 %, 속도 오차 0.12–0.14 m/s다 (TP-0188)

**한 줄로.** ==Isaac Lab 3.0의 G1 거친 지형 작업을 Newton으로 5000 iteration 학습한 정책은 세 명령 모두에서 넘어짐이 1.5 % 이하다.==
속도 오차는 0.12–0.14 m/s로 Go2(B.15.13)·B2-W(B.15.17)의 0.08–0.12 m/s보다 크다. 같은 조건의 비교는 아니다.
로봇과 지형 높이가 다르다(지형은 Go2와 다름). G1의 `random`에는 옆 명령이 없다. 보상의 좌표계와 가중치도 다르다. 이 정책이 G1 FDM 데이터를 만든다.

- **학습.** `Isaac-Velocity-Rough-G1`을 설정 그대로(4096 환경, 5000 iteration, seed 42) 돌렸다. 74분(4428.6 s), 한 iteration 평균 0.89 s다. 행동은 관절 37개다.
  끝의 학습 지표에서 속도 오차는 0.186 m/s, yaw 오차는 0.369 rad/s다. 넘어짐(몸통 접촉) 종료는 1.8 %, 지형 단계 평균은 5.79다.
  학습 명령은 전진 0–1 m/s와 회전 ±1 rad/s뿐이다(옆 걸음 없음). 지형은 Isaac Lab 기본 크기로 B2-W와 같다.
- **평가.** B.15.13과 같은 스크립트·방법이다(`--task`만 바꿨다). 평가 seed 0과 1 두 번이다. `random`은 G1의 학습 명령 분포다.

| 명령 | 넘어짐 (seed 0 / 1) | 속도 오차 xy (m/s) | yaw 오차 (rad/s) | 출발 단계 0 → 9 속도 오차 (seed 0) |
|---|---|---|---|---|
| random | 16 / 13 (0.8 / 0.7 %) | 0.118 / 0.116 | 0.165 / 0.166 | 0.098 → 0.142 |
| fwd0.5 | 29 / 16 (1.5 / 0.8 %) | 0.121 / 0.119 | 0.164 / 0.163 | 0.098 → 0.153 |
| fwd1.0 | 4 / 16 (0.2 / 0.8 %) | 0.143 / 0.142 | 0.180 / 0.181 | 0.120 → 0.165 |

- **넘어짐.** 출발 단계 0에서는 한 번도 넘어지지 않았다. 넘어짐은 출발 지형이 계단 둘인 곳에 몰린다(seed 0 `random` 16건 중 14건).
  같은 명령의 두 seed가 4와 16, 29와 16으로 갈린다. seed를 바꾸면 지형·시작 상태·잡음이 바뀌고 Newton도 결정적이지 않아(B.15.13), 이 흔들림의 원인은 나누지 못한다.
- **yaw 오차.** Go2·B2-W보다 명령에 따라 1.5–2.1배 크다(0.16–0.18 대 0.08–0.11 rad/s).
  평가는 루트(골반) 좌표의 회전 속도를 재고, G1의 학습 보상은 세계 좌표의 회전 속도를 쓴다(`track_ang_vel_z_world_exp`). 그래서 세계 좌표로도 쟀다.
  평가 seed 0을 같은 설정으로 한 번 더 돌려 세계 좌표 yaw 오차를 쟀다. 명령 셋에서 0.164·0.161·0.178 rad/s이고, 루트 좌표의 0.166·0.163·0.181보다 0.002–0.003 작을 뿐이다.
  좌표계 차이로는 이 격차가 설명되지 않는다. 남은 원인은 재지 않았다. 두 발 걸음에서 골반이 걸음마다 좌우로 도는 흔들림이 한 후보다.
  전진 모드는 회전 명령이 0이라 yaw 오차가 곧 회전 속도 크기의 평균이다.
  이 재실행의 넘어짐은 13·19·10건으로 첫 실행의 16·29·4건과 다르다. 같은 seed에서도 Newton이 결정적이지 않기 때문이다(B.15.13).
- **다음.** G1로 FDM 데이터를 모으고 학습한다(B.15.14 절차). 명령 상자는 G1의 학습 범위에 맞춰 전진 0–1 m/s, 옆 0, 회전 ±1 rad/s로 둔다.

### B.15.21 G1 FDM도 4 s 위치 오차를 명령 적분보다 41 % 줄인다. 세 로봇에서 같은 비율이다 (TP-0188)

**한 줄로.** ==G1에서도 FDM의 4 s 위치 오차(0.199–0.200 m)는 명령 적분(0.337 m)과 1차 지연 모델(0.329 m)보다 작다.==
명령 적분 대비 감소율 41 %는 Go2(B.15.14)·B2-W(B.15.18)와 같다. 실패 예측은 시험의 넘어짐이 8번(넘어짐 창 59개)뿐이라 판단하지 않는다. 데이터 수집 한 번, 모델 학습 seed 셋이다.

- **데이터.** B.15.14와 같은 수집 스크립트·기록 형식이다. B.15.20의 G1 정책을 쓴다.
  명령 상자만 G1의 학습 범위로 바꿨다(전진 0–1 m/s, 옆 0, 회전 ±1 rad/s). Go2·B2-W의 상자는 후진과 옆 명령을 포함하므로 데이터의 명령 분포가 다르다.
  관절 37개의 위치·속도를 모두 남겨 상태 이력은 86차원이다. 학습은 환경 1024개 × 20 s × 5회(seed 0)이고 넘어짐이 54번이다. 시험은 지형 seed가 다른 1회(seed 1)이고 넘어짐이 8번이다.
  학습 창은 152,624개(넘어짐 창 373), 시험 창은 30,708개(넘어짐 창 59)다.
- **모델·학습.** B.15.14와 같은 구조와 설정이다. 학습은 48 s, 768개 × 40 스텝 rollout은 2.06–2.07 ms다(GPU).
- **세 로봇의 시험 결과** (넘어짐 없는 창, FDM은 학습 seed 0–2의 범위. 로봇·지형 높이·명령 분포가 달라 로봇 사이는 같은 조건의 비교가 아니다):

| 로봇 | FDM 4 s 위치 (m) | 1차 지연 (τ) | 명령 적분 | 명령 적분 대비 감소 | FDM 4 s yaw (rad) | 명령 적분 4 s yaw |
|---|---|---|---|---|---|---|
| Go2 (B.15.14) | 0.144–0.145 | 0.230 (0.2 s) | 0.245 | 41 % | 0.099 | 0.146 |
| B2-W (B.15.18) | 0.164–0.165 | 0.261 (0.3 s) | 0.278 | 41 % | 0.125–0.126 | 0.165 |
| G1 | 0.199–0.200 | 0.329 (0.3 s) | 0.337 | 41 % | 0.119–0.120 | 0.193 |

- **G1의 1·2 s.** FDM 0.055·0.101–0.102 m, 명령 적분 0.104·0.186 m다.
- **실패 예측.** AUROC 0.934, 0.928, 0.888(학습 seed 0, 1, 2)이지만 확률 0.5 기준 F1은 0.20–0.24다. 양성이 59개뿐이라 두 지표 모두 거칠다. 이 결과로 G1의 넘어짐 예측을 말하지 않는다.
- **세 로봇을 함께 보면.** 명령 적분 대비 감소율은 세 로봇 모두 40.6–41.3 %다. 1차 지연 대비로는 37·37·39 %로 조금 다르다.
  FDM의 남은 오차는 0.144, 0.165, 0.200 m로 로봇마다 다르다. 감소율이 비슷한 것이 우연인지는 재지 않았다.
  B2-W에서는 이 시험 창의 우세가 폐루프 MPPI에서 나오지 않았다(B.15.19). 시험 창 성적만으로 폐루프 효과를 짐작하지 않는다.
- **다음.** G1 FDM을 MPPI에 넣어 폐루프 짝 비교를 한다(B.15.16 절차). G1은 옆 명령이 없으므로 MPPI 표본의 vy를 0으로 묶어야 한다.

### B.15.22 G1에서는 FDM이 폐루프에서도 더 정확히 예측하지만, FDM MPPI는 충돌이 세 배로 는다 (TP-0188)

**한 줄로.** ==G1에서 FDM MPPI는 충돌한 에피소드가 41에서 126으로 늘어 기본값이 될 수 없다.==
성공은 세 번 합산 짝 비교에서 기구학만 성공 408, FDM만 성공 242다. 차이 166은 전체 잡음 바닥(기구학 174.7, FDM 230.7) 안이다. 통로 폭 구간 중 0.6–0.8 m만 기구학 우세가 잡음 바닥을 넘는다.
B2-W(B.15.19)와 달리, 실제로 내보낸 명령에 대한 예측은 G1에서 FDM이 모든 구간에서 더 정확하다.

- **설정.** B.15.16·B.15.19와 같은 장면·비용·MPPI·짝 비교다(지형 seed 0–4 × 로봇 256대 × MPPI 난수 오프셋 0, 1000, 2000). 정책은 B.15.20, FDM은 B.15.21의 학습 seed 0 모델이다.
  로봇 반지름은 Go2와 같은 0.3 m다. G1의 몸 크기로 따로 정하지는 않았다.
  MPPI 표본의 명령 상자만 G1의 학습 범위로 묶었다(`--cmd-lo`, `--cmd-hi`). 전진 0–1 m/s, 옆 0, 회전 ±1 rad/s다.
  FDM의 지형 격자는 몸통(`torso_link`)의 방향을 따르고, 위치와 방향은 골반에서 잰다. 데이터 수집도 같다.
  시작 자세·목표·통로 폭·지형 단계는 두 팔과 세 오프셋에서 seed마다 같다.
- **결과.** 에피소드 수는 한 실행의 것이고, "FDM만 / 기구학만"은 세 번 합이다. 잡음 바닥은 같은 팔 두 실행 사이에 뒤집히는 에피소드 수의 실행 쌍 평균이다.

| 자유 폭 (m) | 에피소드 | FDM만 / 기구학만 성공 | 잡음 바닥: 기구학, FDM | 판정 |
|---|---|---|---|---|
| 0.4–0.6 | 310 | 90 / 117 | 56.7, 72.7 | 잡음 바닥 안 |
| 0.6–0.8 | 304 | 56 / 115 | 47.3, 54.0 | 기구학 우세 |
| 0.8–1.0 | 319 | 55 / 111 | 40.7, 61.3 | 잡음 바닥 안 |
| 1.0–1.2 | 347 | 41 / 65 | 30.0, 42.7 | 잡음 바닥 안 |
| 전체 | 1280 | 242 / 408 | 174.7, 230.7 | 잡음 바닥 안 |

- **실행별.** 성공은 기구학 1109·1111·1103, FDM 1055·1041·1061이다. 실행마다 견준 차이(54, 70, 42)는 잡음 바닥보다 작다.
- **안전.** 충돌한 에피소드는 세 번 합으로 기구학 41, FDM 126이다(실행별 13·13·15 대 44·48·34). 넘어짐은 두 팔 모두 25다.
- **시간.** 두 팔 모두 도달한 에피소드에서 FDM이 약 0.6 s 빠르다(10.35–10.40 s 대 10.93–10.99 s). 실행마다 그 에피소드의 3분의 2 이상에서 FDM이 빠르다.
- **실패 위치.** FDM의 실패는 2.5 m 앞에서 멈춘 것이 기구학보다 많다(55–63 대 22–31). 그중 2.0 m에 못 미쳐 벽 앞에서 멈춘 것이 40–50이다(기구학 3–10).
  두 팔 모두 3.5 m를 지난 뒤의 실패가 가장 많다(기구학 124–136, FDM 136–165). 대부분 충돌·넘어짐 없는 시간 초과다. 원인은 확인하지 못했다.
- **모델 오차(실제로 내보낸 명령, 재계획 없음).** 두 팔과 모든 구간에서 FDM 오차가 작다. 예를 들어 기구학 팔의 2 s 문 구간은 FDM 0.124–0.127 m, 기구학 0.217–0.227 m다.
  기구학 모델은 진행을 많게 예측한다(2 s 접근 구간 편향 +0.136 – +0.145 m). FDM의 같은 편향은 2 cm 안이다.
- **계획 시간.** 한 번 계획에 FDM 144 ms, 기구학 4.8 ms다. B.15.19처럼 실시간 조건은 아니다.
- **B2-W와 견주면.** B2-W에서는 접근·지난 뒤 구간의 2 s 예측이 FDM 쪽이 나빴고 도달도 크게 줄었다(B.15.19). G1에서는 예측이 나아도 충돌이 늘었다.
  그래서 예측 정확도만으로 폐루프 성적이 정해지지 않는다. 왜 FDM MPPI가 더 자주 부딪히는지는 재지 않았다. 두 로봇은 정책·FDM·로봇 반지름·명령 상자가 모두 다르다.
- **다음.** FDM MPPI가 더 빠르고 더 자주 부딪히는 까닭을 가르는 진단(충돌 직전의 계획 비용과 예측 궤적)을 따로 남긴다. FDM 갈래의 계획(TP-0184–0188)은 이것으로 한 바퀴를 돌았다.

### B.15.23 G1의 FDM MPPI 충돌은 대부분 FDM이 거의 모든 표본이 부딪힌다고 본 뒤에 난다 (TP-0188)

**한 줄로.** ==FDM 팔 충돌 103건 중 63건은 0.5 s 전에 FDM이 표본의 99 % 이상이 부딪힌다고 보았다. 기구학 팔 충돌 35건은 모두 0.5 s 전까지 모델이 못 본 것이다.==
"99 % 이상"은 256개 중 254개 이상이다. 256개 모두로 세면 52건이다.
충돌 직전 계획을 기록하도록 B.15.22의 실행을 다시 돌려 얻었다. 왜 FDM이 그런 처지에 빠지는지는 아직 재지 않았다.

- **방법.** MPPI 스크립트가 매 단계 고른 계획의 기둥과의 최소 여유를 두 모델로 잰다. 계획 모델로 부딪히는 표본의 비율도 잰다.
  첫 충돌 1 s 전, 0.5 s 전, 충돌 때의 값을 에피소드에 남긴다(`before_hit`). 실행 설정은 B.15.22와 같다(30회).
  "충돌 때"는 처음 기둥 안에 든 상태보다 0.1 s 앞선 마지막 계획이다. 그래서 "1 s 전"과 "0.5 s 전"은 그 상태보다 1.1 s와 0.6 s 앞선다.
- **재현.** 충돌 에피소드는 기구학 35, FDM 103이다(B.15.22는 41, 126). 성공 짝 비교도 전체가 잡음 바닥 안이다(기구학만 403, FDM만 228, 잡음 바닥 170.7·213.3).
  자유 폭 구간 판정은 흔들렸다. 이번에는 0.6–0.8 m와 0.8–1.0 m가 기구학 우세다. B.15.22에서는 0.6–0.8 m만 그랬다.
- **충돌 유형.** 계획 모델의 눈으로 나눴다.

| 팔 | 충돌 | 갇힘 | 알고 고름 | 늦게 봄 | 못 봄 |
|---|---|---|---|---|---|
| 기구학 | 35 | 0 | 0 | 0 | 35 |
| FDM | 103 | 29 | 10 | 33 | 31 |

  갇힘은 1 s 전에 표본의 99 % 이상이 부딪힌 경우다(256개 모두로 세면 20건). 알고 고름은 1 s 전에 고른 계획이 이미 부딪힌 경우다(부딪히지 않는 표본은 있었다).
  늦게 봄은 1 s 전에는 비었고 0.5 s 전에 부딪힌 경우다. 못 봄은 0.5 s 전에도 계획이 기둥을 비킨 경우다.
- **충돌 직전의 값(중앙값).** FDM 팔에서 부딪히는 표본의 비율은 1 s 전 0.87, 0.5 s 전 1.00이다. 기구학 팔은 0.07, 0.05다.
  FDM 팔의 1 s 전 계획을 기구학 모델로 재면 4 s 안에 기둥 안으로 든다(여유 −0.379 m). 기구학 팔의 계획을 FDM으로 재면 0.5 s 전 여유가 0.005 m로 거의 닿는다.
- **깊이와 속도.** FDM 팔은 기둥 깊이 들어간다(최소 여유 중앙값 −0.350 m, 기구학 −0.052 m). FDM 팔은 1 s 전보다 충돌 때 전진 명령이 큰 경우가 69 %다(기구학 40 %). 전진 명령 중앙값은 0.30에서 0.75 m/s로 오른다.
- **해석의 한계.** 비용은 기둥 안에 든 단계 수에 벌점을 준다. 그래서 거의 모든 표본이 부딪힌다고 볼 때는 빨리 지나가는 계획이 벌점이 적다. 위의 속도 증가와 맞는 설명이지만 비용을 바꿔 시험하지는 않았다.
  FDM 팔이 왜 이런 상태에 자주 드는지도 재지 않았다. 기구학 모델로 FDM 팔의 상태에서 표본을 재 보지 않았기 때문이다.
  재지 않은 후보는 둘이다. 하나는 G1이 명령보다 늦게 도는 것을 FDM이 배워 표본이 공간에서 덜 퍼지는 것이다.
  다른 하나는 G1의 명령 상자에 후진과 옆 명령이 없는 것이다. FDM이 G1이 빨리 서지 못한다고 예측하면 기둥이 가까울 때 모든 표본이 부딪힐 수 있다.
- **다음.** 두 시험이 원인을 가른다. 하나는 기둥 벌점을 단계 수 대신 계획 전체의 최대 침투 깊이로 바꿔 두 팔을 다시 비교하는 것이다. 다른 하나는 FDM 팔에서 표본의 끝점이 퍼지는 폭을 기구학과 견주는 것이다.

### B.15.24 기둥 벌점을 단계 수에서 침투 깊이로 바꿔도 FDM 팔의 충돌 수는 줄지 않는다 (TP-0188)

**한 줄로.** ==단계 수 벌점을 없애도 G1 FDM 팔의 충돌은 줄지 않았다(103 대 113). FDM 팔은 덜 깊이, 덜 빨리 부딪혔다.==
B.15.23의 해석을 비용을 바꿔 시험했다. 이 시험은 빨리 지나가기를 보상하는 항을 일부만 없앤다(아래 "남은 항").

- **바꾼 것.** 지금까지의 벌점은 계획이 기둥 안에 든 단계마다 100이다(단계 수). 시험한 벌점은 기둥 안에 들면 한 번 100이다.
  여기에 계획에서 가장 깊이 든 거리 1 m마다 1000을 더한다(깊이, `--hit-cost depth`). 나머지는 B.15.23과 같다(30회).
- **남은 항.** 기둥 여유 0.15 m 안의 단계마다 매기는 부드러운 벌점은 그대로다. 기둥 안 0.1 m 깊이에서 한 단계에 5쯤이다.
  목표 거리 항도 그대로라 빨리 가기를 보상한다. 충돌 벌점의 크기도 달라졌다(단계 수 최대 4000, 깊이 최대 약 700). 그래서 갇힌 상태 밖의 행동도 바뀐다.
- **충돌.** 두 비용의 같은 장면을 견줬다.

| 팔 | 비용 | 충돌 | 갇힘 | 최소 여유 중앙값 | 충돌 때 전진 명령 중앙값 | 충돌 전 전진 명령이 오름 |
|---|---|---|---|---|---|---|
| 기구학 | 단계 수 | 35 | 0 | −0.052 m | 0.32 m/s | 40 % |
| 기구학 | 깊이 | 29 | 0 | −0.050 m | 0.57 m/s | 55 % |
| FDM | 단계 수 | 103 | 29 | −0.350 m | 0.75 m/s | 69 % |
| FDM | 깊이 | 113 | 35 | −0.244 m | 0.19 m/s | 48 % |

  갇힘의 정의는 B.15.23과 같다(1 s 전에 표본의 99 % 이상이 부딪힘). FDM 충돌은 실행별로 단계 수 42·32·29, 깊이 28·42·43이다.
  그래서 103과 113의 차이는 실행 사이의 흔들림 안이다.
- **팔마다 다르게 움직였다.** FDM 팔은 덜 깊이, 덜 빨리 부딪혔다. 기구학 팔은 깊이가 그대로이고 충돌 때 전진 명령은 오히려 커졌다.
  기구학 팔의 충돌은 두 비용 모두 0.5 s 전까지 모델이 못 본 것이다. 벌점은 모델이 예측한 충돌에만 붙으므로 이런 충돌은 막기 어렵다.
  충돌 때 전진 명령이 커진 것은 아래의 전체 가속과 맞는다.
- **전체가 빨라졌다.** 깊이 비용에서 도달 시간은 기구학 11.08–11.11 s에서 10.72–10.75 s, FDM 10.39–10.50 s에서 10.06–10.15 s다.
  넘어짐도 세 번 합으로 기구학 13에서 22, FDM 20에서 23으로 늘었다. 기구학의 증가는 주로 한 실행(오프셋 1000, 3에서 11)에서 왔다. 깊이 비용은 진단용 시험이라 기본값으로 제안하지 않는다.
- **충돌 직전.** 깊이 비용에서도 FDM 팔은 0.5 s 전에 부딪히는 표본의 비율이 중앙값 1.00이다. 1 s 전 정의의 갇힘은 113건 중 35건이다.
  늦게 봄 34건과 못 봄 35건도 비슷한 몫이다.
- **성공.** 같은 팔의 두 비용을 세 번 합산해 짝 비교했다. 어느 팔도 차이가 잡음 바닥 안이다.
  기구학은 깊이만 성공 118, 단계 수만 성공 68이다(잡음 바닥: 단계 수 170.7, 깊이 158.0). 부호 검정 p는 0.0003이고 세 실행 모두 깊이 쪽이 많다.
  FDM은 깊이만 180, 단계 수만 141이다(잡음 바닥: 단계 수 213.3, 깊이 198.0). p는 0.034다. 두 팔 모두 판정은 잡음 바닥으로 한다.
  깊이 비용에서 두 팔을 견주면 기구학만 성공 367, FDM만 성공 181이다. 차이 186은 기구학 잡음 바닥(158.0)은 넘고 FDM 잡음 바닥(198.0)은 넘지 않는다.
  자유 폭 구간에서는 0.8–1.0 m만 두 바닥을 넘어 기구학 우세다.
- **정리.** 단계 수 벌점은 FDM 팔이 충돌 때 빨리, 깊이 지나가는 것과 맞는다. 그 벌점을 없애도 FDM 팔의 충돌 수는 줄지 않았다.
  다만 여유 벌점과 목표 항이 남아 있어 빨리 지나가기의 보상을 모두 없앤 시험은 아니다.
- **다음.** FDM 팔이 거의 모든 표본이 부딪힌다고 보는 상태에 드는 까닭을 잰다. 같은 상태에서 기구학 모델로 표본을 재는 것과 표본 끝점이 퍼지는 폭을 두 모델로 견주는 것이다.
  여유 벌점도 최대값으로 바꾼 재실행은 그다음이다.

### B.15.25 G1 FDM 팔이 갇힌 상태는 기구학 모델도 갇혔다고 보고, FDM 팔에서 충돌 직전 FDM 표본은 오히려 더 퍼진다 (TP-0188)

**한 줄로.** ==FDM 팔의 갇힘(1 s 전 표본 99 % 이상 충돌) 28건 중 24건은 기구학 모델도 같은 때 갇혔다고 본다. 다만 계획에 쓰지 않은 모델이 더 비관적인 경향이 있어 이것이 실제로 비킬 길이 없었다는 증거는 아니다.==
B.15.23이 남긴 두 질문을 쟀다. 하나는 FDM 표본이 덜 퍼지는지다. 다른 하나는 같은 상태에서 기구학 모델도 갇혔다고 보는지다.

- **방법.** 매 단계 같은 MPPI 표본을 두 모델로 굴린다. 기둥에 부딪히는 표본의 비율을 두 모델로 잰다.
  표본의 2 s 위치가 퍼진 정도도 잰다(두 축 분산 합의 제곱근). 계획과 명령은 바뀌지 않는다. 설정은 B.15.23과 같다(기본 비용, 30회).
- **재현.** 충돌 에피소드는 기구학 47, FDM 110이다(B.15.23은 35, 103). 성공 짝 비교는 기구학만 418, FDM만 239이다(부호 검정 p 2.8e-12). 판정은 p가 아니라 잡음 바닥으로 한다.
  차이 179는 두 잡음 바닥(185.3, 234.0) 안이다. 자유 폭 구간에서는 0.6–0.8 m만 두 바닥을 넘어 기구학 우세다.
  기구학 충돌은 실행별 12·16·19로 B.15.23의 12·11·12보다 많다.
  진단은 난수를 쓰지 않고 명령을 바꾸지 않는다. 두 실행 사이에 같은 자리에서 끝난 에피소드는 하나도 없다. 그래서 이 차이는 물리의 비결정성으로 본다(B.15.22에서 B.15.23으로도 41에서 35로 바뀌었다).
- **충돌 직전 FDM 표본은 더 퍼진다.** B.15.23의 후보는 FDM 표본이 덜 퍼져 갇힌다는 것이었다. 충돌 직전 값은 그 반대다.
  - FDM 팔 충돌 1 s 전 퍼짐 중앙값은 FDM 0.185, 기구학 0.143 m다. 110건 중 84건에서 FDM 쪽이 크다.
  - 갇힘 28건에서는 1 s 전 0.161 대 0.133 m, 0.5 s 전 0.174 대 0.133 m다.
  - 구간 평균(충돌하지 않은 에피소드가 대부분)은 두 모델이 0.138–0.164 m로 비슷하다.
  - 이 값은 두 축 분산 합이다. 옆 방향 퍼짐은 따로 재지 않아 "옆으로 덜 퍼진다"는 형태의 후보는 배제되지 않는다.
  - 기구학 팔에서도 충돌 1 s 전에는 기구학 모델로 굴린 퍼짐이 더 크다(47건 중 38건). 계획에 쓰는 모델로 굴린 퍼짐이 충돌 근처에서 더 큰 것은 warm start와 가중의 영향일 수 있다. 재지 않았다.
- **갇힘을 기구학 모델도 본다.** 아래 수는 FDM 팔 충돌 110건이다. 갇힘의 정의는 B.15.23과 같다.
  - 1 s 전 FDM 갇힘 28건 중 24건은 같은 때 기구학 모델로도 표본의 99 % 이상이 부딪혔다. 그 28건 중 0.5 s 전에 기구학 모델로 99 % 이상인 것은 27건이다(FDM 모델로는 22건).
  - 0.5 s 전에 FDM으로 99 % 이상인 충돌은 57건이다. 그중 51건은 기구학 모델로도 그렇다.
  - 1 s 전 중앙값은 기구학 모델 1.00, FDM 0.85다. 그때 기구학 모델은 비킬 표본을 보지 못하고, FDM은 중앙값으로 표본의 약 15 %가 비킨다고 본다. 0.5 s 전에는 기구학 모델 1.00, FDM 0.998이다.
- **계획에 쓰지 않은 모델이 더 비관적이다.** FDM 팔 충돌 중 0.5 s 전 기구학 모델로 99 % 이상인 것은 76건이다(FDM으로는 57건).
  기구학 팔에서는 반대다. 충돌 47건 중 0.5 s 전 FDM으로 99 % 이상인 것은 14건이다(기구학으로는 1건).
  warm start와 가중은 계획 모델로 고른 것이라 다른 모델은 충돌 근처에서 더 많이 부딪힌다고 볼 수 있다. 이 선택 효과는 재지 않았다.
  그래서 기구학 모델이 동의하는 것은 실제로 비킬 길이 없었다는 독립된 증거가 아니다.
- **출발 후 0–2 m 구간에서 두 모델이 갈린다.** 같은 표본을 FDM은 기구학보다 덜 부딪힌다고 본다. 문은 출발 후 3 m에 있다.

| 운전한 팔 | 구간 (출발 후) | 부딪히는 표본: 기구학 모델 | 부딪히는 표본: FDM 모델 |
|---|---|---|---|
| 기구학 | 0–2 m | 0.101 | 0.039 |
| 기구학 | 2–3.6 m (문) | 0.014 | 0.027 |
| FDM | 0–2 m | 0.232 | 0.085 |
| FDM | 2–3.6 m (문) | 0.049 | 0.039 |

  기구학 모델은 진행을 많게 예측한다(B.15.22의 2 s 편향 +0.14 m). 같은 표본을 기둥에 더 가깝게 보는 것은 이 편향과 맞는다.
  두 모델로 재도 0–2 m 구간에서 FDM 팔의 표본이 기구학 팔보다 더 많이 부딪힌다(0.232 대 0.101, 0.085 대 0.039). FDM 팔이 더 빨리 다가가는 것(B.15.22)과 맞는다.
- **정리.** FDM 팔은 FDM이 아직 비킨다고 보는 계획으로 다가간다. 충돌 110건 중 절반 남짓(0.5 s 전 FDM 기준 57건)은 그 뒤 거의 모든 표본이 부딪힌다고 보는 자리에 든다.
  이 순서는 측정과 맞지만 원인은 시험하지 않았다. 그 자리에서 실제로 비킬 길이 있었는지도 재지 않았다.
- **다음.** FDM 팔에서 갇히기 1–2 s 전에 고른 계획을 실제 궤적과 견준다. 표본 퍼짐을 앞뒤와 옆으로 나눠 잰다. 계획 모델의 선택 효과를 가르려면 표본을 warm start 없이 다시 뽑아 두 모델로 잰다.
  G1 명령 상자에 후진과 옆 명령이 없는 것이 갇힘을 만드는지는 상자를 넓히는 시험으로 가른다. 거친 지형 G1 정책은 전진 0–1 m/s와 옆 0으로 학습해서 그 시험은 정책 재학습이 필요하다.

### B.15.26 G1 FDM 팔의 충돌 0.5 s 전 갇힘은 대부분 warm start 없이 뽑은 표본에서도 남고, 충돌 1 s 전 계획은 실제보다 덜 나아간다 (TP-0188)

**한 줄로.** ==FDM 팔이 충돌 0.5 s 전 갇힌 57건 중 44건은 warm start 없이 0 주변에서 뽑은 표본도 FDM으로 99 % 이상 부딪힌다.== 이 표본이 덮는 범위 안에서는 그때의 갇힘이 대부분 warm start의 선택 효과로 설명되지 않는다.
B.15.25가 남긴 세 질문을 쟀다. 퍼짐이 진행 방향과 옆 중 어디서 갈리는지, 갇힘이 warm start의 선택 효과인지, 갇히기 전 계획이 실제와 어떻게 어긋나는지다.

- **방법.** B.15.25와 같은 설정(기본 비용, 30회)으로 다시 돌리며 세 기록을 더했다. 계획과 명령은 바뀌지 않는다.
  - 표본의 2 s 위치 퍼짐을 진행 방향과 옆 방향의 표준편차로 나눈다.
  - 매 단계 표본을 한 벌 더 뽑는다(cold). 계획 표본과 같은 크기(σ)의 잡음을 따로 뽑아 warm start 대신 0 주변에 두고 명령 상자로 자른다. 두 모델로 굴려 부딪히는 비율을 잰다. 계획에는 쓰지 않는다.
  - 충돌 2 s 전과 1 s 전에 고른 계획의 1 s 뒤 위치를 실제 위치와 견준다.
- **cold 표본이 재는 것.** G1 명령 상자는 전진 0–1 m/s라 0 주변 표본의 전진 명령은 절반이 0으로 잘린다. 그래서 cold 표본은 4 s 동안 천천히 나아가며 조금 도는 명령이다.
  cold 표본의 2 s 퍼짐은 약 0.08 m로 계획 표본(약 0.15 m)의 절반쯤이다. 회전 잡음이 단계마다 따로 뽑혀서 한쪽으로 크게 꾸준히 도는 명령(wz ±1)은 거의 없다.
  40단계의 전진 명령이 모두 0으로 잘려야 완전히 멈추는 표본이라 그런 표본도 거의 없다. 그래서 cold 표본은 멈추는 길을 재지 않는다.
  이 표본이 거의 다 부딪힌다는 것은 모델이 보기에 기둥이 가까이 앞에 있다는 뜻이다. 실제로 비킬 길이 없었다는 증거는 아니다. 판정은 여전히 모델의 예측이다.
- **갇힘은 대부분 warm start 밖에서도 남는다.** 아래는 FDM 팔 충돌 114건이다. 갇힘은 B.15.23처럼 계획 표본의 99 % 이상이 부딪히는 상태다. B.15.23은 1 s 전으로 셌고 여기서는 0.5 s 전도 센다.
  - 0.5 s 전에 계획 표본의 99 % 이상이 FDM으로 부딪힌 것은 57건이다. 그중 44건은 cold 표본도 FDM으로 99 % 이상 부딪힌다. 50 % 밑은 1건이다.
  - 1 s 전 갇힘 32건에서는 15건이다. 중앙값은 0.98이고 50 % 밑은 2건이다. 99 %에 못 미치는 17건 중 9건도 0.88 이상이다.
  - 충돌 전 cold 표본이 부딪히는 비율(중앙값)은 아래와 같다. FDM 팔은 1 s 전에 이미 기구학 모델로도 0.75다. 기구학 팔은 0.02다.

| 운전한 팔 | 때 | cold 부딪힘: 기구학 모델 | cold 부딪힘: FDM 모델 |
|---|---|---|---|
| 기구학 | 1 s 전 | 0.02 | 0.17 |
| 기구학 | 0.5 s 전 | 0.26 | 0.97 |
| FDM | 1 s 전 | 0.75 | 0.57 |
| FDM | 0.5 s 전 | 0.97 | 0.99 |

  기구학 팔에서도 0.5 s 전에 FDM은 cold 표본의 0.97이 부딪힌다고 본다. 기구학 모델은 0.26이다. 기구학 팔 충돌 43건이 모두 모델이 못 본 충돌(B.15.23 분류)인 것과 맞는다.
  B.15.25는 계획에 쓰지 않은 모델이 더 비관적인 것을 선택 효과일 수 있다고 남겼다. warm start와 무관한 cold 표본에서도 그렇다(FDM 팔 1 s 전 0.75 대 0.57, 기구학 팔 0.5 s 전 0.97 대 0.26).
  그래서 그 비관성은 표본 선택보다 각 팔이 이르는 상태와 더 맞는다. FDM 팔의 0.5 s 전은 0.97 대 0.99로 거의 같다.
- **퍼짐 차이는 진행 방향에서 온다.** FDM 팔 충돌 1 s 전에 FDM으로 굴린 퍼짐은 진행 방향 0.154 m, 옆 0.095 m다. 기구학 모델로는 0.102 m와 0.098 m다.
  FDM 팔에서 옆 퍼짐은 충돌 직전에 두 모델이 거의 같다. 기구학 팔에서는 기구학 모델 쪽이 0.013–0.018 m 크다. 구간 평균에서는 FDM의 옆 퍼짐이 0.004–0.016 m 작다. B.15.25가 남긴 "옆으로 덜 퍼진다"는 후보는 FDM 팔의 충돌 직전 값과 맞지 않는다.
- **충돌 1 s 전 계획은 실제보다 덜 나아간다.** 고른 계획의 1 s 뒤 위치에서 실제 위치를 뺀 중앙값이다. 진행 방향은 부호(음수면 로봇이 더 나아감), 옆은 크기다.

| 운전한 팔 | 계획한 때 | 진행: 기구학 모델 | 진행: FDM 모델 | 옆: 기구학 모델 | 옆: FDM 모델 |
|---|---|---|---|---|---|
| 기구학 | 2 s 전 | -0.019 | -0.016 | 0.056 | 0.027 |
| 기구학 | 1 s 전 | -0.154 | -0.057 | 0.164 | 0.097 |
| FDM | 2 s 전 | 0.019 | -0.007 | 0.034 | 0.032 |
| FDM | 1 s 전 | -0.022 | -0.067 | 0.056 | 0.083 |

  - 2 s 전에 고른 계획은 진행 방향으로 0.02 m 안에서 맞는다.
  - 1 s 전에 고른 계획은 운전한 모델로 볼 때 실제보다 덜 나아간다. FDM 팔은 0.067 m(114건 중 83건이 음수), 기구학 팔은 0.154 m(43건 중 33건)다.
  - 계획은 줄이거나 돌려 하는데 로봇이 그보다 더 나아간 것과 맞는다. 정책이 감속 명령을 얼마나 늦게 따르는지는 재지 않았다.
  - 충돌한 에피소드만 본 값이다. 계획보다 더 나아간 경우가 충돌로 골라졌을 수 있어 모든 에피소드의 성질로 읽지 않는다.
- **재현.** 충돌 에피소드는 기구학 43, FDM 114다(B.15.25는 47, 110). 넘어짐은 기구학 27, FDM 24다.
  성공 짝 비교는 기구학만 418, FDM만 236이다(부호 검정 p 1.1e-12). 판정은 p가 아니라 잡음 바닥으로 한다.
  차이 182는 기구학 바닥 177.3은 넘지만 FDM 바닥 225.3 안이다. 두 바닥을 모두 넘지 않아 전체로는 판정하지 않는다.
  자유 폭 0.6–0.8 m는 116 대 59로 두 바닥(50.7, 52.7)을 넘어 기구학 우세다. 0.8–1.0 m도 106 대 45로 두 바닥(40.0, 52.7)을 넘는다. 0.8–1.0 m는 B.15.25에서는 바닥 안이었다.
- **정리.** FDM 팔은 FDM이 아직 비킬 표본이 있다고 보는 계획으로 기둥 바로 앞까지 다가간다. 그 뒤 로봇은 1 s 전 계획보다 더 나아간다.
  0.5 s 전에는 두 모델 모두 warm start 없이 뽑은 느린 명령도 대부분 부딪힌다고 보는 자리에 있다. 이 순서는 측정과 맞지만 원인은 시험하지 않았다.
- **다음.** 정책이 감속 명령을 따르는 지연을 기둥 없이 따로 잰다. 그 지연이 크면 FDM 팔에서 비용의 안전 여유(지금 0.15 m)를 늘리는 개입을 시험한다.
  명령 상자에 후진을 넣는 시험은 정책 재학습이 필요하다(B.15.25).

### B.15.27 G1 정책은 멈춤 명령 뒤 1 s 동안 0.14–0.31 m를 더 가고, FDM은 그 거리를 0.035–0.067 m 짧게 본다 (TP-0188)

**한 줄로.** ==G1 정책은 걷다가 멈춤 명령을 받으면 1 s 동안 0.44 m/s에서 0.137 m, 0.91 m/s에서 0.312 m를 더 간다.==
기구학 모델은 이 거리를 0으로 본다. FDM은 0.104 m와 0.242 m로 본다(중앙값). 로봇마다 잰 FDM 오차의 중앙값은 -0.035 m와 -0.067 m다. 세 실행 모두 같은 쪽이다.
B.15.26은 충돌 1 s 전 계획보다 로봇이 더 나아간 것을 보였다. 그래서 정책이 감속 명령을 따르는 지연을 기둥 없이 따로 쟀다.

- **방법.** `scripts/isaaclab/step_response.py`를 쓴다. MPPI 시험과 같은 G1 정책·FDM·지형 설정(기둥 없음)이다.
  - 로봇마다 3 s 동안 전진 v0(0.5 또는 1.0 m/s)으로 걷다가 명령을 한 번에 바꾼다.
  - 멈춤은 전진·회전 명령을 모두 0으로, 돌기는 전진을 그대로 두고 회전 명령을 1 rad/s로 바꾼다.
  - 바꾸는 순간 두 모델로 새 명령을 4 s 굴려 1 s·2 s 뒤 자세의 예측과 실제를 견준다. FDM은 MPPI처럼 그때의 1 s 이력과 높이 스캔을 쓴다.
  - 지형 seed 0–2 × 512대다. 끝까지 달린 1523대를 쓴다(조건마다 378–383대).
- **멈춤.** 바꾸기 전 실제 전진 속도는 명령보다 조금 느리다(0.44, 0.91 m/s).

| 명령 전 속도 (m/s) | 10 % 안에 처음 드는 때 (s) | 1 s 뒤 실제 진행 (m) | 기구학 예측 | FDM 예측 | FDM 오차 (예측 − 실제) | FDM이 더 가까운 비율 |
|---|---|---|---|---|---|---|
| 0.44 | 0.6 | 0.137 | 0 | 0.104 | -0.035 | 88 % |
| 0.91 | 0.7 | 0.312 | 0 | 0.242 | -0.067 | 96 % |

  - 전진 속도는 0.6–0.7 s 만에 처음으로 v0의 10 % 안에 든다(중앙값). 2 s 뒤 진행(0.149, 0.316 m)은 1 s 뒤와 거의 같다.
  - 기구학 모델은 이 거리를 모두 놓친다. FDM은 대부분을 맞히지만 짧게 본다.
  - FDM의 오차는 세 실행 모두 음수다(실행별 중앙값 -0.081 m에서 -0.027 m 사이).
- **돌기.** 회전 속도는 0.2 s 만에 처음으로 1 rad/s의 10 % 안에 든다. 걸음새로 흔들리는 회전 속도가 그 뒤 계속 그 안에 머무는지는 재지 않았다. 실제 1 s 회전은 0.90–0.91 rad이다.
  기구학 모델은 옆 이동을 1 s 뒤 0.064 m와 0.183 m 크게 본다. 2 s 뒤에는 0.105 m와 0.304 m다. FDM의 옆 오차는 0.046 m 안이다.
- **B.15.26과의 관계.** FDM 팔이 충돌 1 s 전에 고른 계획은 FDM으로 볼 때 기둥 여유가 0.038 m였다(중앙값, `results/tp0188g/hit_diag.md`). 멈춤에서 FDM이 짧게 보는 거리(0.035–0.067 m)는 이 여유와 크기가 비슷하다.
  그래서 제동 거리 과소 예측은 충돌 원인의 후보다. 충돌 1 s 전 계획의 진행 오차(B.15.26, FDM 팔 -0.067 m)와도 같은 쪽이다.
  다만 0.038 m는 4 s 계획 전체에서 가장 작은 여유라 1 s 진행 오차와 같은 양이 아니다. 충돌 1 s 전에 낸 전진 명령도 0.30 m/s(중앙값)로 이 시험보다 느리고 완전 정지가 아니다.
  이 연결은 시험하지 않았다.
- **정리.** G1 정책은 멈춤 명령을 0.6–0.7 s에 걸쳐 따르고, FDM은 그 제동 거리를 조금 짧게 본다. 돌기는 빨리 따르고 FDM이 잘 맞힌다.
- **다음.** FDM 팔에서 비용의 안전 여유를 0.15 m보다 늘리는 개입을 2층 짝 비교로 시험한다. FDM 학습 데이터가 급한 감속을 얼마나 담는지도 본다.

### B.15.28 G1 FDM 팔의 비용 안전 여유를 0.15 m에서 0.25 m로 늘려도 충돌 감소는 잡음 바닥 안이다 (TP-0188)

**한 줄로.** ==FDM 팔의 비용 안전 여유를 0.25 m로 늘리자 충돌 에피소드가 114에서 98로 줄었지만 짝 비교 차이(76 대 60)는 잡음 바닥 안이다.==
기구학 팔보다 충돌이 많은 것은 그대로다(FDM만 96, 기구학만 41). 그래서 안전 규칙대로 FDM MPPI는 여전히 G1의 기본값이 아니다.
B.15.27에서 FDM은 제동 거리를 0.035–0.067 m 짧게 보았다. 이 과소를 덮을 만큼 비용의 안전 여유를 0.1 m 늘리는 개입을 시험했다.

- **방법.** `mppi_go2_fdm.py --margin 0.25`로 FDM 팔만 15회 돌렸다(지형 seed 0–4 × 256대 × 오프셋 0·1000·2000). 여유는 비용의 연속 벌점 항에만 들어가고 충돌 판정(R_HIT)은 그대로다.
  - 기준은 B.15.26의 실행(여유 0.15 m)이다. 같은 코드에 여유만 다르다.
  - 성공은 `summarize_tp0186.py`로, 충돌은 같은 방식의 짝 비교(`paired_hits.py`)로 본다. 충돌의 잡음 바닥은 한 팔의 두 실행 사이에 충돌 여부가 뒤집히는 에피소드 수의 평균이다.
- **같은 FDM 팔에서 여유 0.15 m 대 0.25 m.**

| 지표 | 0.15 m에서만 | 0.25 m에서만 | 잡음 바닥 (0.15, 0.25) |
|---|---|---|---|
| 성공 | 164 | 220 | 225.3, 201.3 |
| 충돌 | 76 | 60 | 66.7, 54.7 |

  - 충돌 에피소드는 실행별 44·38·32에서 37·31·30으로 모두 줄었다. 그러나 짝 차이 16은 두 바닥 안이다(부호 검정 p 0.2).
  - 성공은 0.25 m 쪽이 56 많다(부호 검정 p 0.0049). 차이가 두 바닥 안이라 근거로 보지 않는다. 자유 폭 구간도 모두 바닥 안이다.
  - 넘어짐은 24에서 23이다.
- **여유 0.25 m의 FDM 팔 대 기구학 팔(여유 0.15 m).**
  - 성공은 기구학만 353, FDM만 227이다(부호 검정 p 1.9e-07). 차이 126은 두 바닥(177.3, 201.3) 안이다.
  - 자유 폭 0.8–1.0 m는 90 대 48로 기구학 바닥 40.0은 넘지만 FDM 바닥 50.7 안이다. B.15.26에서 두 바닥을 넘던 0.6–0.8 m와 0.8–1.0 m가 이번에는 어느 쪽도 두 바닥을 모두 넘지는 않는다.
  - 충돌은 FDM에서만 96, 기구학에서만 41이다(부호 검정 p 3e-06). 차이 55는 기구학 바닥 24.0과 FDM 바닥 54.7을 모두 넘지만 FDM 바닥은 0.3만 넘는다.
  - 충돌 에피소드 수로는 FDM 98, 기구학 43이다. 안전 규칙의 결론은 이 수로도 같다. 넘어짐은 기구학 27, FDM 23이다.
  - 둘 다 도착한 에피소드의 도착 시간 평균은 FDM 10.32–10.36 s, 기구학 10.92–11.02 s다.
- **충돌 1 s 전 계획의 기둥 여유는 그대로다.** FDM 팔 충돌 98건에서 1 s 전 계획의 FDM 기둥 여유 중앙값은 0.042 m다(비용 여유 0.15 m 실행에서 0.038 m).
  충돌한 에피소드에서는 여유 벌점을 키워도 계획이 기둥 가까이 붙는다. 분류(B.15.23)는 아래와 같다.

| 여유 | 충돌 | 갇힘 | 알고 고름 | 늦게 봄 | 못 봄 |
|---|---|---|---|---|---|
| 0.15 m (B.15.26) | 114 | 32 | 16 | 32 | 34 |
| 0.25 m | 98 | 22 | 19 | 33 | 24 |

- **정리.** 여유를 0.1 m 늘리는 것으로는 FDM 팔의 충돌 수를 잡음 바닥 밖으로 줄이지 못했다. 기구학 팔과의 충돌 차이도 남는다. 여유 벌점은 목표 항과 바꾸어지는 연속 비용이라 계획을 기둥에서 떼어 놓지 못하는 것과 맞는다. 0.5 s 전에 표본의 99 % 이상이 부딪히는 충돌이 98건 중 62건이라 여유 항이 가를 표본이 적은 것도 후보다. 원인은 시험하지 않았다.
- **다음.** 충돌을 비용이 아니라 표본 거르기(R_HIT 안으로 드는 표본의 가중을 0으로)로 다루는 개입을 시험한다. 모든 표본이 부딪히는 단계에서 무엇을 할지(멈춤 명령 등)도 함께 정해야 한다. FDM 예측 위치에 제동 거리 과소만큼 진행 방향 여유를 더하는 보정도 후보다.

### B.15.29 G1 FDM 팔에서 부딪히는 표본의 가중을 0으로 걸러도 충돌은 잡음 바닥 밖으로 줄지 않는다 (TP-0188)

**한 줄로.** ==FDM 팔에서 R_HIT 안으로 드는 표본의 가중을 0으로 거르자 충돌 에피소드는 114에서 124가 되었고 짝 차이(71 대 81)는 잡음 바닥 안이다.==
그래서 부딪히는 표본에 남은 작은 가중이 충돌을 늘린다는 증거는 없다. 말할 수 있는 것은 15회 짝 비교의 차이가 잡음 바닥 안이라는 것까지다. 기구학 팔보다 충돌이 많은 것도 그대로라 FDM MPPI는 G1의 기본값이 아니다.
B.15.28에서 비용 여유를 늘리자 충돌 에피소드가 114에서 98로 줄었지만, 그 감소는 잡음 바닥 안이었다. 그래서 충돌을 비용이 아니라 표본 거르기로 다루는 개입을 시험했다.

- **방법.** R_HIT는 기둥 반지름과 로봇 반지름의 합(G1 0.6 m)이다. `mppi_go2_fdm.py --hit-cost filter`로 FDM 팔만 15회 돌렸다(지형 seed 0–4 × 256대 × 오프셋 0·1000·2000).
  - 가중은 기본 비용(단계 수 벌점)과 같이 매긴 뒤, 4 s 안에 R_HIT 안으로 드는 표본의 가중을 0으로 하고 나머지로 다시 나눈다.
  - 모든 표본이 부딪히는 단계에서는 거르지 않는다. 그때는 기본 비용과 같다.
  - 기준은 B.15.26의 실행(기본 비용)이다. 같은 코드에 가중만 다르다.
  - 15회 중 3회는 GPU 메모리 조각화로 멈춰 PyTorch 할당자 설정(`expandable_segments`)만 바꿔 다시 돌렸다. 계산 식은 같다. 결과가 비트 단위로 같은지는 확인하지 않았다.
- **같은 FDM 팔에서 기본 비용 대 거르기.**

| 지표 | 기본 비용에서만 | 거르기에서만 | 잡음 바닥 (기본, 거르기) |
|---|---|---|---|
| 성공 | 167 | 152 | 225.3, 230.7 |
| 충돌 | 71 | 81 | 66.7, 69.3 |

  - 충돌 에피소드는 실행별 44·38·32에서 41·46·37이 되었다. 짝 차이 10은 두 바닥 안이다(부호 검정 p 0.47).
  - 성공은 거르기 쪽이 15 적고 이 차이도 두 바닥 안이다(p 0.43). 자유 폭 구간도 모두 바닥 안이다. 넘어짐은 24에서 23이다.
- **거르기의 FDM 팔 대 기구학 팔(기본 비용).**
  - 성공은 기구학만 426, FDM만 229다(p 1.2e-14). 차이 197은 기구학 바닥 177.3은 넘지만 FDM 바닥 230.7 안이다.
  - 자유 폭 0.6–0.8 m는 120 대 56으로 두 바닥(50.7, 56.0)을 넘어 기구학 우세다. 0.8–1.0 m와 1.0–1.2 m는 기구학 바닥만 넘고, 0.4–0.6 m는 두 바닥 안이다.
  - 충돌은 FDM에서만 124, 기구학에서만 43이다(p 2.7e-10). 차이 81은 두 바닥(24.0, 69.3)을 넘는다. 넘어짐은 기구학 27, FDM 23이다.
- **거르기가 남길 표본이 거의 없는 충돌이 절반을 넘는다.** FDM 팔 충돌 124건 중 76건은 0.5 s 전에 표본의 99 % 이상(256개 중 2개 이하만 남음)이 부딪혔다. 기본 비용에서는 114건 중 57건이었다.
  이 76건에서도 256개가 모두 부딪히지 않는 한 거르기는 남은 1–2개 표본에 가중을 모두 둔다.
  1 s 전 계획의 FDM 기둥 여유 중앙값은 0.042 m로 기본 비용(0.038 m)과 비슷하다. 분류(B.15.23)는 아래와 같다.

| 가중 | 충돌 | 갇힘 | 알고 고름 | 늦게 봄 | 못 봄 |
|---|---|---|---|---|---|
| 기본 비용 (B.15.26) | 114 | 32 | 16 | 32 | 34 |
| 거르기 | 124 | 32 | 18 | 37 | 37 |

- **정리.** 부딪히는 표본을 빼도, 비용 여유를 늘려도(B.15.28) FDM 팔의 충돌은 잡음 바닥 밖으로 줄지 않았다. 거르기는 부딪히는 표본의 가중을 0으로 할 뿐, 남은 표본의 가중 평균이 R_HIT 밖에 있음을 보장하지 않는다.
  1 s 전에 부딪히지 않는 표본이 3개 이상 있었는데도 고른 계획이 R_HIT 안으로 든 충돌이 18건(알고 고름)이다.
  0.5 s 전 고른 계획의 FDM 기둥 여유 중앙값은 −0.040 m다(기본 비용 −0.037 m). 76건 중 256개가 모두 부딪힌 건수는 세지 않았다.
  열린 질문은 FDM 팔이 왜 표본 대부분이 부딪히는 자리로 다가가는가다. 이 절에서는 시험하지 않았다.
- **다음.** FDM 예측 위치에 제동 거리 과소(B.15.27)만큼 진행 방향 여유를 더해 다가가는 속도 자체를 줄이는 보정을 시험한다. 그 전에 갇히기 2–3 s 전의 계획을 두 팔에서 견주어 다가가는 방식의 차이를 잰다.

### B.15.30 FDM 학습·시험 절차 기록: 세 로봇 공통 (TP-0185·0187·0188)

**한 줄로.** ==세 로봇의 FDM은 같은 절차로 만들고 쟀다. 보행 정책에 무작위 명령을 주어 기록을 모으고, 4 s 자세를 예측하도록 학습하고, 다른 지형의 기록과 MPPI 폐루프에서 시험한다.==
이 절은 흩어져 있던 절차(B.15.13–B.15.29)를 한곳에 모은다. 다시 돌릴 때와 결과를 검토할 때 이 절만 보면 되게 한다.

![FDM 학습 손실과 개루프 시험 오차](assets/figs/tp0188_fdm_training.webp)

*그림 — TP-0188 (Fig. 1): 왼쪽은 세 로봇의 학습 손실이고 로봇마다 학습 seed 셋이다(진한 선이 seed 0). 오른쪽은 seed 0 모델의 시험 창 위치 오차다(옅은 막대가 명령 적분). 출처: scripts/isaaclab/plot_fdm_training.py(입력은 각 학습 실행의 metrics.json)*

**1. 저수준 보행 정책.** Isaac Lab 3.0 + Newton의 거친 지형 속도 추종 작업을 rsl_rl PPO로 학습했다. FDM은 이 정책이 명령을 받아 실제로 움직이는 방식을 배운다.

| 로봇 | TP | 학습 | 명령 상자 (vx, vy, wz) | 평가 넘어짐 (학습 명령 분포) |
|---|---|---|---|---|
| Go2 | TP-0184 | 1500 iteration, 41분 | −0.5–1.0, ±0.5, ±1 | 0.9–1.5 % |
| B2-W | TP-0187 | 1500 iteration, 33분 | −0.5–1.0, ±0.5, ±1 | 1.2–1.5 % |
| G1 | TP-0188 | 5000 iteration, 74분 | 0–1.0, 0, ±1 | 0.7–0.8 % |

**2. 데이터 수집** (`scripts/isaaclab/collect_fdm_go2.py`).
- 장면은 거친 지형 10단계다. 난이도 단계는 무작위로 두고 커리큘럼과 밀기는 끈다.
- 명령은 0.1 s마다 바뀐다. 1–4 s마다 상자 안에서 목표를 고르게 뽑는다(확률 0.1로 정지).
  명령은 시정수 0.5 s로 목표를 따라가고, 잡음(표준편차 0.05·0.03·0.08)을 더한 뒤 상자로 자른다.
- 한 판은 1024대 × 20 s다. 학습은 5판(seed 0)이고 시험은 1판(seed 1)이다. seed가 다르면 지형도 다르다.
- 0.1 s마다 위치·yaw·몸체 속도·중력 방향·관절 위치와 속도·적용한 명령·넘어짐을 남긴다. 0.5 s마다 높이 스캔(뒤 1 m–앞 4 m, 좌우 ±1.5 m, 0.1 m 칸)을 남긴다.

**3. 학습 창** (`travplan/control/fdm/data.py`). 입력은 과거 1 s(10단계)의 상태 이력과 스캔이다. 여기에 앞으로 4 s(40단계)의 명령을 더한다. 정답은 그 4 s 동안의 자세와 넘어짐이다.

| 로봇 | 이력 차원 | 학습 창 (넘어짐 포함) | 시험 창 (넘어짐 포함) |
|---|---|---|---|
| Go2 | 36 | 152,490 (542) | 30,697 (129) |
| B2-W | 40 | 152,494 (604) | 30,689 (165) |
| G1 | 86 | 152,624 (373) | 30,708 (59) |

**4. 모델** (`travplan/control/fdm/model.py`, 세 로봇 같은 구조).
- 이력 GRU(2층, 64)와 스캔 CNN(4층)이 상태를 한 번 요약한다. MPPI는 이 요약을 모든 표본에 같이 쓴다.
- 예측 GRU(2층, 128)가 명령 열을 받아 단계마다 속도 보정을 낸다. 몸체 속도는 명령에 이 보정을 더한 값이고, 이를 적분해 자세를 얻는다.
- 넘어짐 머리는 단계마다 넘어질 확률을 낸다.

**5. 학습** (`scripts/train_fdm.py`).
- 손실은 위치 제곱오차에 yaw 제곱오차의 0.5배와 넘어짐 이진 교차 엔트로피를 더한 값이다. 넘어짐 양성 가중은 50을 넘지 않게 자른다.
- AdamW(학습률 1e-3, 가중 감쇠 1e-4)에 코사인 감쇠를 쓰고 30 epoch를 돈다. 배치는 512다.
- 학습 seed 0·1·2로 세 번 학습한다. 한 번에 GPU로 47–48초다. 손실은 세 로봇 모두 25 epoch 뒤로 거의 평평하다(그림 왼쪽).

**6. 시험 1: 시험 창의 개루프 예측.** 같은 이력과 같은 명령 열에서 4 s를 예측하고 실제 자세와 견준다. 기준선은 명령 적분, 등속, 1차 지연(시정수를 학습 창에 맞춤)이다.

| 로봇 | FDM 1 s / 2 s / 4 s (m) | 명령 적분 4 s (m) | 넘어짐 AUROC |
|---|---|---|---|
| Go2 | 0.046 / 0.078 / 0.145 | 0.245 | 0.78 |
| B2-W | 0.049 / 0.085 / 0.165 | 0.278 | 0.91 |
| G1 | 0.055 / 0.101 / 0.200 | 0.337 | 0.93 |

넘어지지 않은 창의 평균이고 seed 0 모델의 값이다. 넘어짐 AUROC의 양성 수는 위 표의 시험 창 괄호 안 수다.

**7. 시험 2: MPPI 폐루프** (`scripts/isaaclab/mppi_go2_fdm.py`).
- 장면: 출발에서 6 m 앞에 목표를 두고 3 m 앞에 가상 기둥 두 줄을 놓는다. 기둥은 반지름 0.3 m이고 0.6 m 간격으로 한쪽에 6개다. 기둥 사이 통로의 자유 폭은 0.4–1.2 m에서 뽑는다.
  기둥은 비용과 채점에만 있고 물리에는 없다. 로봇 중심이 R_HIT(기둥 반지름 + 로봇 반지름) 안에 들면 충돌로 센다.
- MPPI: 0.1 s마다 표본 256개 × 40단계(4 s)를 굴린다. 두 팔의 차이는 rollout 모델 하나뿐이다(기구학 = 명령 적분, FDM).
  비용은 목표 거리, R_HIT 안 단계마다 100, R_HIT 밖 0.15 m의 부드러운 여유, 명령 변화다.
- 규모: 지형 seed 0–4 × 256대 × MPPI 난수 오프셋 0·1000·2000이다. 팔마다 3840 에피소드다.
- 판정: 같은 seed와 로봇의 짝으로 성공과 충돌을 견준다. 세 오프셋을 합산해 두 팔의 잡음 바닥과 비교한다(2층 규칙).
  넘어짐이나 충돌이 기준보다 늘면 p와 무관하게 기본값으로 쓰지 않는다.
- 진단 기록(실행 JSON의 키):
  - `pred_errors`: 고른 계획의 1·2 s 예측 오차.
  - `exec_errors`: 실제 적용한 명령으로 다시 굴린 모델 오차.
  - `plan_vs_exec`: 계획한 명령과 나중에 적용한 명령.
  - `mean_plan`: 평균 명령의 경로와 표본 경로의 평균(B.15.31).
  - `before_hit`, `sample_stats`: 충돌 직전 상태와 표본 통계.

**8. 재현 명령과 산출물.** 각 `results/tp018x*/README.md`에 그 단계의 명령이 있다. 수집 기록(로봇마다 학습 0.8–1.0 GB)과 모델 가중치와 실행 JSON은 크기 때문에 커밋하지 않는다. 요약 표만 커밋한다.

| 단계 | 결과 폴더 | 절 |
|---|---|---|
| 정책 학습·평가 | `results/tp0184`, `tp0187`, `tp0188` | B.15.13, B.15.17, B.15.20 |
| FDM 데이터·학습 | `results/tp0185`, `tp0185b`, `tp0187b`, `tp0187d`, `tp0188b`, `tp0188q` | B.15.14, B.15.18, B.15.21, B.15.34, B.15.38, B.15.41 |
| MPPI 폐루프 | `results/tp0186`, `tp0186b`, `tp0187c`, `tp0187d`, `tp0187f`, `tp0188c`–`tp0188p`, `tp0188r`–`tp0188w` | B.15.15–16, B.15.19, B.15.22–B.15.40 |

### B.15.31 G1 FDM MPPI는 실행하는 평균 명령이 표본 경로의 평균과 어긋나고, MPPI 3번 갱신은 두 팔의 충돌을 함께 줄인다 (TP-0188)

**한 줄로.** ==FDM 팔에서는 MPPI가 실행하는 평균 명령의 경로가 표본 경로의 평균과 2 s에 약 5 cm 어긋나고, 기구학 팔에서는 0.5 cm 이하다(seed 0 한 판).==
그래서 FDM 팔에서는 표본은 기둥을 비켜 가는데 실행하는 계획은 R_HIT에 드는 단계가 생긴다. 이것이 FDM 팔이 더 부딪히는 까닭이라는 것은 확인되지 않은 가설이다. 이를 겨냥한 두 개입(guard, eval)은 충돌을 줄이지 못했다.
제어 주기마다 MPPI를 3번 갱신하면 충돌 에피소드가 FDM 팔 114에서 42로, 기구학 팔 43에서 15로 같은 비율로 준다. FDM만의 원인을 고친 것이 아니라 두 팔에 듣는 MPPI 개선이다.
같은 갱신 수에서는 기구학 팔이 여전히 덜 부딪혀(15 대 42) FDM MPPI는 아직 G1의 기본값이 아니다.

- **물음.** FDM은 시험 창에서 명령 적분보다 정확하다(B.15.30 표). 그런데 MPPI 폐루프에서는 기구학 팔보다 많이 부딪혔다(B.15.26: 114 대 43). 비용 여유(B.15.28)와 표본 거르기(B.15.29)로도 잡음 바닥 밖으로 줄지 않았다.
- **1. 실제로 적용한 명령에서는 FDM이 정확하다.** 표본으로 뽑는 들쭉날쭉한 명령에서의 정확도는 재지 않았다. 15회 합산이고 단위는 m다(`results/tp0188l/plan_diag_pooled.md`의 tp0188g). 오차는 2 s 뒤 위치의 평균 오차이고, 편향은 진행 방향 성분(예측 − 실제, 양수는 더 나간다고 본 것)이다.

| 팔 | 구간 | 적용한 명령을 기구학으로 (오차 / 편향) | 적용한 명령을 FDM으로 | 고른 계획을 그 팔의 모델로 |
|---|---|---|---|---|
| FDM | 다가감 | 0.198 / +0.135 | 0.142 / −0.015 | −0.053 (편향) |
| 기구학 | 다가감 | 0.196 / +0.144 | 0.127 / −0.019 | +0.066 (편향) |

  - 기구학은 늘 진행을 과대 예측한다. FDM의 편향은 2 cm 안이다.
  - 고른 계획의 꼬리는 나중에 실제로 적용한 명령보다 느리다. seed 0의 다가감 구간에서 2 s 뒤에 쓸 전진 명령을 FDM 팔은 0.479 m/s로 계획했고, 실제로는 0.568 m/s를 적용했다(기구학 팔 0.486 대 0.581).
- **2. 기구학의 과대 예측이 앞쪽 여유 구실을 한다는 가설은 지지되지 않았다**(`results/tp0188k`, 각 15회). 기둥 항이 보는 예측 위치를 진행 방향으로 초당 c m 옮겨(`--fwd-slack c`) 두 쪽을 시험했다. 두 시험 모두 가설이 말하는 쪽으로 움직였지만 바닥 안이다.

| 시험 | 충돌: 기준에서만 / 바꾼 쪽에서만 (바닥) | 충돌 에피소드 | 성공: 기준에서만 / 바꾼 쪽에서만 (바닥) | 넘어짐 |
|---|---|---|---|---|
| 기구학 팔, c = −0.07 (과대 예측 지움) | 38 / 50 (24.0, 32.7) | 43 → 55 | 122 / 250 (177.3, 134.7) | 27 → 14 |
| FDM 팔, c = +0.07 (여유 더함) | 100 / 40 (66.7, 33.3) | 114 → 54 | 367 / 164 (225.3, 296.0) | 24 → 25 |

  - 과대 예측을 지우자 기구학 팔의 충돌 에피소드가 43에서 55로 늘었지만 짝 차이 12는 두 바닥 안이다. 이 여유가 기구학 팔을 지킨다는 근거는 되지 못한다.
  - FDM 팔에 여유를 더하면 충돌 에피소드가 114에서 54로 줄었다. 짝 차이 60은 여유 쪽 바닥(33.3)은 넘지만 기준 쪽 바닥(66.7) 안이다. 성공은 실행별 1039–1063에서 977–994로 줄었고, 짝 차이 203은 두 바닥 안이다.
- **3. 진단: FDM 팔에서만 평균 명령의 경로가 표본 경로의 평균과 다르다**(`results/tp0188k/plan_diag_seed0.md`, seed 0 오프셋 0 한 판).
  고른 계획(가중 평균 명령을 그 팔의 모델로 굴린 경로)과 표본 경로의 가중 평균을 단계마다 견주었다.

| 다가감 구간 | 기구학 팔 | FDM 팔 |
|---|---|---|
| 두 경로의 거리, 1 s / 2 s 뒤 (m) | 0.001 / 0.005 | 0.035 / 0.049 |
| 고른 계획이 4 s 안에 R_HIT에 든 단계 (전체 단계) | 0 (13,740) | 482 (13,759) |
| 그중 R_HIT에 들지 않는 표본이 있던 단계 | 0 | 477 |
| 그 477단계 중 표본 경로의 평균도 R_HIT에 든 단계 | – | 1 |
| 유효 표본 수 (256개 중) | 196 | 162 |

  - 표본 경로의 평균은 기둥을 비켜 가는데, 그 가중으로 평균한 명령을 FDM으로 굴리면 기둥에 든다. MPPI가 실행하는 것은 뒤의 것이다.
  - 표본들이 기둥 양쪽으로 갈린 탓(여러 갈래의 평균)이라면 표본 경로의 평균도 기둥에 들었어야 한다. 그런 단계는 477 중 1이다. 그래서 이 어긋남은 갈래의 평균보다 롤아웃의 비선형성에서 온다(평균 명령의 결과 $f(\mathbb{E}u)$와 결과의 평균 $\mathbb{E}f(u)$의 간극).
  - 이 477단계가 충돌 에피소드로 이어졌는지는 잇지 않았다. 진단은 구간별 합산이다. 충돌의 상당수는 표본 거의 모두가 부딪히는 갇힘 상태에서 났다(B.15.23, B.15.29). 그때는 비켜 가는 표본이 없어 이 경로가 아니다.
  - 그럴듯한 기여 하나: MPPI는 단계마다 독립인 잡음으로 표본을 뽑는다. FDM은 시정수 0.5 s로 매끈한 명령으로 학습했다(B.15.30). 학습 분포 밖의 들쭉날쭉한 명령에서 FDM의 응답이 비선형일 수 있다. 들쭉날쭉한 명령에서의 FDM 정확도는 재지 않았다.
- **4. 탐침: 시간 상관 잡음은 어긋남을 줄이지만 로봇이 머뭇거린다**(`--noise-tau 0.5`, seed 0 한 판). 같은 단계별 분산에 AR(1) 상관을 주었다.
  - FDM 팔에서 "표본은 비켜 가는데 계획이 R_HIT에 드는" 단계는 다가감 구간에서 477에서 5로 줄었고, 충돌한 로봇은 10에서 1이 되었다.
  - 그러나 도달이 두 팔 모두 줄었다(FDM 221 → 182, 기구학 222 → 162). 계획한 전진 속도가 약 0.5 m/s에서 0.34–0.40 m/s로 느려졌다. 표본이 같은 쪽으로 오래 쏠려 퍼짐이 달라진 것으로 보인다. 한 판이라 30회로 넓히지 않았다.
- **5. 탐침: 평균 계획이 부딪히면 가장 싼 비켜 가는 표본으로 바꾸기**(`--pick guard`, seed 0 한 판). FDM 팔의 충돌한 로봇은 9에서 12로, 개선이 없었다.
- **6. 개선: 제어 주기마다 MPPI를 3번 갱신하면 두 팔 모두 충돌이 준다**(`--iters 3`, `results/tp0188l`, 두 팔 각 15회).
  갱신마다 표본을 새로 뽑고, 0번 표본은 앞 갱신의 평균 계획이다. 1번 갱신에서도 0번 표본은 앞 주기의 평균 계획이라 평가 여부는 두 설정의 차이가 아니다. 차이는 한 주기 안에서 최적화를 더 돈다는 것이다. 계획 시간은 FDM 팔 약 450 ms(256대 한꺼번에, 실시간과 거리가 멀다)다.

| 비교 (A 대 B) | 성공: A에서만 / B에서만 (바닥 A, B) | 충돌: A에서만 / B에서만 (바닥 A, B) | 충돌 에피소드 | 넘어짐 |
|---|---|---|---|---|
| FDM 1번 대 FDM 3번 | 168 / 465 (225.3, 152.7) | 107 / 35 (66.7, 24.7) | 114 → 42 | 24 → 16 |
| 기구학 1번 대 기구학 3번 | 63 / 383 (177.3, 79.3) | 40 / 12 (24.0, 8.0) | 43 → 15 | 27 → 17 |
| 기구학 1번 대 FDM 3번 | 208 / 323 (177.3, 152.7) | 40 / 39 (24.0, 24.7) | 43 대 42 | 27 대 16 |
| 기구학 3번 대 FDM 3번 | 300 / 95 (79.3, 152.7) | 12 / 39 (8.0, 24.7) | 15 대 42 | 17 대 16 |

  - FDM 팔은 3번 갱신으로 성공과 충돌 모두 두 바닥 밖으로 좋아졌다. 3번 갱신의 FDM 팔은 1번 갱신의 기구학 팔과 충돌이 같고, 성공 차이는 바닥 안이다.
  - 같은 개선은 기구학 팔에도 같은 비율로 듣는다(충돌 에피소드 −65 %, FDM −63 %). 둘 다 3번 갱신이면 기구학 팔이 성공과 충돌 모두 두 바닥 밖으로 낫다.
  - FDM 팔에서 "표본은 비켜 가는데 계획이 R_HIT에 드는" 단계는 다가감 구간 15회 합 2249로 남았고(기구학 0) 두 경로의 2 s 거리는 0.052 m다(1번 갱신은 seed 0 한 판에서 0.049 m). 3번 갱신은 이 어긋남을 없애지 않는다.
- **7. 시험: 평가한 계획만 실행하기는 충돌이 늘어 기각했다**(`--iters 3 --pick eval`, `results/tp0188m`, 두 팔 각 15회).
  마지막 평균 계획도 굴려 비용을 매기고, 가장 싼 표본이 더 싸면 그 표본을 실행한다.

| 비교 (A 대 B) | 성공: A에서만 / B에서만 (바닥 A, B) | 충돌: A에서만 / B에서만 (바닥 A, B) | 충돌 에피소드 | 넘어짐 |
|---|---|---|---|---|
| FDM 3번 대 FDM 3번 + eval | 98 / 324 (152.7, 83.3) | 39 / 61 (24.7, 37.3) | 42 → 64 | 16 → 19 |
| 기구학 3번 대 기구학 3번 + eval | 106 / 157 (79.3, 68.7) | 14 / 37 (8.0, 22.7) | 15 → 38 | 17 → 22 |
| 기구학 + eval 대 FDM + eval | 131 / 101 (68.7, 83.3) | 35 / 61 (22.7, 37.3) | 38 대 64 | 22 대 19 |

  - 가장 싼 표본으로 바꾼 단계는 기구학 팔 39–42 %, FDM 팔 45–46 %로 절반이 안 된다. 나머지 단계는 평균 계획을 그대로 실행한다. 바꾼 표본이 기둥에 얼마나 가까운지는 재지 않았다.
  - 두 팔 모두 빨라졌다(도달 시각 10.0–10.7 s에서 8.8–9.1 s). 성공은 FDM 팔만 두 바닥 밖으로 늘었고 기구학 팔의 증가(51)는 바닥 안이다. 충돌 에피소드는 두 팔 모두 늘어 안전 규칙에 따라 기본값으로 쓰지 않는다.
- **8. 시험: 5번 갱신은 3번보다 낫다는 근거가 없고 두 팔 모두 넘어짐이 늘었다**(`--iters 5`, `results/tp0188n`, 두 팔 각 15회).

| 비교 (A 대 B) | 성공: A에서만 / B에서만 (바닥 A, B) | 충돌: A에서만 / B에서만 (바닥 A, B) | 충돌 에피소드 | 넘어짐 |
|---|---|---|---|---|
| FDM 3번 대 FDM 5번 | 148 / 240 (152.7, 115.3) | 36 / 29 (24.7, 18.0) | 42 → 35 | 16 → 26 |
| 기구학 3번 대 기구학 5번 | 61 / 128 (79.3, 53.3) | 10 / 19 (8.0, 10.0) | 15 → 24 | 17 → 19 |
| 기구학 5번 대 FDM 5번 | 256 / 76 (53.3, 115.3) | 23 / 34 (10.0, 18.0) | 24 대 35 | 19 대 26 |
| 기구학 1번 대 FDM 5번 | 160 / 367 (177.3, 115.3) | 41 / 33 (24.0, 18.0) | 43 대 35 | 27 대 26 |

  - FDM 팔에서 3번 대비 성공과 충돌의 차이는 모두 두 바닥 안이다. 넘어짐이 FDM 팔 16에서 26, 기구학 팔 17에서 19로 늘어 안전 규칙상 두 팔 모두 5번을 고르지 않는다.
  - FDM 팔 다가감 구간의 "표본은 비켜 가는데 계획이 R_HIT에 드는" 단계는 15회 합 2249(3번)에서 1366(5번)으로 줄었다. 두 경로의 2 s 거리는 3번과 5번 모두 0.052 m다.
  - 둘 다 5번이면 충돌 차이 11은 기구학 바닥(10.0)은 넘지만 FDM 바닥(18.0) 안이다. 성공은 기구학 팔이 두 바닥 밖으로 낫다.
- **재현성.** Isaac Lab + Newton 실행은 같은 코드와 seed로 다시 돌려도 비트 단위로 같지 않다. seed 0 오프셋 0 기구학 팔(`--iters 3`)을 묶기 전 코드로 두 번 돌리면 도달 238·240이었다.
  그래서 비용을 `evaluate()`로 묶은 뒤의 비트 일치는 실행으로 확인할 수 없다. 대신 기본 경로가 같은 난수를 같은 순서로 쓰고 같은 연산을 함을 코드로 확인했다(묶은 코드의 두 실행은 244·244, 원래 실행은 242). 오프셋 셋의 잡음 바닥은 이 흔들림까지 담는다.
- **정리.** 적용한 명령에서는 FDM이 기구학보다 정확하다. 그래서 FDM 팔이 더 부딪히는 까닭을 그 정확도에서 찾을 수는 없다.
  FDM 팔에만 있는 차이로 찾은 것은 평균 명령의 경로가 표본 경로의 평균과 어긋난다는 것이다. 그러나 이를 직접 겨냥한 개입은 충돌을 줄이지 못했다.
  guard는 그런 단계마다 비켜 가는 표본으로 바꿨는데도 충돌한 로봇이 9에서 12였다(한 판). eval은 충돌 에피소드가 42에서 64로 늘었다. 5번 갱신은 그런 단계를 2249에서 1366으로 줄였지만 충돌 변화는 바닥 안이다.
  그래서 이 가설은 약해졌다. 다만 두 개입 모두 가장 싼 표본을 고르므로 그 선택이 효과를 가렸을 수는 있다.
  3번 갱신은 두 팔의 충돌을 같은 비율로 줄이는 일반 개선이다. 이를 쓰면 FDM 팔은 지금 기본(1번 갱신)의 기구학 팔과 충돌이 같은 수준이고 성공 차이는 바닥 안이다. 같은 갱신 수의 기구학 팔과의 차이는 남았고 5번으로 늘려도 메워지지 않았다.
  FDM 팔의 도달 시각은 기구학 팔보다 늘 0.2–0.7 s 짧다(실행별 표). 한 설명은 FDM이 실제 속도를 알아 더 빠르게 계획한다는 것인데 재지 않았다.
  3번 갱신에서 실제로 적용한 전진 명령을 구간별로 보면 문 구간(출발에서 2–3.6 m)에서는 기구학 팔이 빠르다. 15회 평균은 기구학 대 FDM으로 다가감 구간 0.541 대 0.555 m/s, 문 구간 0.808 대 0.747 m/s, 지난 구간 0.666 대 0.689 m/s다(`results/tp0188l/plan_diag_pooled.md`).
- **다음.** 가설을 직접 시험한다. 평균 명령 대신 경로가 표본 경로의 가중 평균에 가장 가까운 표본을 실행한다(`--pick nearest`, 결과는 B.15.32). 표본 경로의 가중 평균은 477단계 중 476에서 R_HIT 밖이었다(3절). FDM을 들쭉날쭉한 명령에서도 재고, 매끈한 표본(상관 잡음에서 퍼짐을 맞춘 것)과 견준다.

### B.15.32 평균 경로에 가장 가까운 표본을 실행하면 G1 FDM 팔의 충돌이 세 배가 되고, 이 시험으로는 평균 경로 가설을 가르지 못한다 (TP-0188)

**한 줄로.** ==평균 명령 대신 경로가 표본 경로의 가중 평균에 가장 가까운 표본을 실행하자, 겨냥한 단계(표본은 비켜 가는데 실행 계획이 R_HIT에 드는 단계)는 2249에서 66으로 거의 사라졌는데 FDM 팔의 충돌 에피소드는 42에서 134로 늘었다.==
그러나 같은 시험에서 FDM 팔의 FDM 예측 오차도 크게 커졌다. FDM 팔에만 생긴 이 변화가 섞여 있어, 이 시험은 B.15.31의 가설(실행하는 평균 명령이 표본 경로의 평균과 어긋나 부딪힌다)을 지지하지도 기각하지도 못한다.

- **방법.** `mppi_go2_fdm.py --iters 3 --pick nearest`로 두 팔을 각 15회 돌렸다(지형 seed 0–4 × 256대 × 오프셋 0·1000·2000). 그 밖은 3번 갱신(B.15.31 6절)과 같다.
  - 마지막 갱신 뒤 4 s 경로가 표본 경로의 가중 평균에 가장 가까운 표본을 고른다. 거리는 단계별 거리의 평균이다.
  - 이 표본은 계획 모델로 평가된 표본이다. 고른 표본을 실행하고 다음 주기의 시작 계획으로도 쓴다.
- **겨냥한 단계는 사라졌다.** FDM 팔 다가감 구간에서 "표본은 비켜 가는데 실행 계획이 R_HIT에 드는" 단계가 15회 합 2249에서 66으로 줄었다. 실행 경로와 표본 경로 평균의 2 s 거리도 0.052 m에서 0.029 m로 줄었다(`results/tp0188o/plan_diag_pooled.md`).
- **그런데 충돌은 늘었다**(`results/tp0188o`의 `hit_pairs.md`, `pair_*_iters3_vs_nearest.md`, `summary.md`).

| 비교 (A 대 B) | 성공: A에서만 / B에서만 (바닥 A, B) | 충돌: A에서만 / B에서만 (바닥 A, B) | 충돌 에피소드 | 넘어짐 |
|---|---|---|---|---|
| FDM 3번 대 FDM 3번 + nearest | 366 / 187 (152.7, 198.0) | 35 / 127 (24.7, 75.3) | 42 → 134 | 16 → 29 |
| 기구학 3번 대 기구학 3번 + nearest | 191 / 80 (79.3, 126.7) | 12 / 21 (8.0, 13.3) | 15 → 24 | 17 → 15 |
| 기구학 + nearest 대 FDM + nearest | 435 / 162 (126.7, 198.0) | 20 / 130 (13.3, 75.3) | 24 대 134 | 15 대 29 |

  - FDM 팔의 충돌 증가(차이 92)는 두 바닥 밖이다. 성공 감소(차이 179)는 3번 갱신 쪽 바닥(152.7)은 넘지만 nearest 쪽 바닥(198.0) 안이다. 넘어짐도 16에서 29로 늘었다.
  - 기구학 팔은 성공 감소(차이 111)와 충돌 증가(차이 9)가 모두 한 바닥만 넘는다. 두 바닥 밖 차이는 FDM 팔의 충돌에서만 났다.
  - FDM 팔에서는 문 구간(출발에서 2–3.6 m)에서 실행 계획이 R_HIT에 드는 단계가 15회 합 1039에서 2501로 늘었다. 그중 비켜 가는 표본이 있던 단계는 234뿐이다. 나머지는 표본이 모두 부딪히는 갇힘 상태라 겨냥한 경로가 아니다.
- **섞인 변화: FDM 팔에서만 FDM의 예측 오차가 커졌다.** 실제로 적용한 명령을 FDM으로 다시 굴린 2 s 위치 오차다(15회 합산, `results/tp0188l`·`tp0188o`의 `plan_diag_pooled.md`).

| 팔 | 모델 | 다가감 구간: 3번 → nearest (m) | 문 구간: 3번 → nearest (m) |
|---|---|---|---|
| FDM | FDM | 0.131 → 0.198 | 0.134 → 0.164 |
| FDM | 기구학 | 0.209 → 0.210 | 0.230 → 0.233 |
| 기구학 | FDM | 0.125 → 0.129 | 0.125 → 0.136 |

  - FDM 팔의 FDM 오차는 다가감 구간에서 명령 적분(0.210)과 거의 같아졌다.
  - 실제로 적용한 회전 명령도 FDM 팔에서만 크게 늘었다. 구간 평균 |wz|는 다가감 구간에서 FDM 팔 0.270→0.497 rad/s, 기구학 팔 0.211→0.247 rad/s다(같은 `plan_diag_pooled.md`의 마지막 표).
    그래서 기구학 팔은 명령의 들쭉날쭉함을 맞춘 대조군이 아니다.
  - 재지 않은 설명이 둘 있다. 하나는 FDM 예측이 좋아 보이는 표본이 FDM이 틀리는 표본이라는 선택 편향이다. 다른 하나는 FDM 팔이 이제 실행하는 큰 회전 명령에서 FDM이 틀린다는 것이다.
    FDM의 지연 응답은 빠르게 바뀌는 회전 명령에 경로가 덜 움직이므로, 경로 거리로 고르면 그런 표본이 걸러지지 않았을 수 있다. 이것도 재지 않았다.
- **다음 실마리: 다가감 구간에서는 같은 표본을 두 모델로 굴리면 기구학이 충돌을 훨씬 많이 본다**(`results/tp0188o/predicted_collision_fraction.md`).

| 실행 셋 | 팔 | 다가감 구간: 기구학 모델 / FDM이 R_HIT에 든다고 본 표본 비율 |
|---|---|---|
| 1번 갱신 | 기구학 | 0.101 / 0.040 |
| 1번 갱신 | FDM | 0.235 / 0.086 |
| 3번 갱신 | 기구학 | 0.076 / 0.031 |
| 3번 갱신 | FDM | 0.185 / 0.050 |

  - 다가감 구간에서는 같은 상태와 같은 명령에서 기구학 모델이 FDM보다 약 2.5–3.7배 많은 표본을 충돌로 본다. 한 설명은 기구학이 진행을 과대 예측해 기둥에 더 빨리 닿는다고 본다는 것이다(B.15.31 1절). 이 연결은 재지 않았다.
  - 문 구간은 다르다. 기구학 팔에서는 기구학 모델이 충돌 표본을 FDM의 0.4–0.5배만 보고, FDM 팔에서는 1.3–1.5배 본다.
  - 기구학 모델로 보면 FDM 팔의 표본이 기구학 팔의 표본보다 충돌 비율이 높다(0.235 대 0.101). 두 팔의 표본은 각자의 시작 계획 둘레에서 뽑아 상태와 계획이 섞여 있다. 그래서 FDM 팔이 기둥에 더 가까운 상태로 다가간다는 것은 추론이고 재지 않았다.
  - 앞쪽 여유 시험(B.15.31 2절, 초당 0.07 m라 2 s에 0.14 m)은 이 방향과 맞았지만 바닥 안이었다. 그 시험은 1번 갱신이었다. 다음은 3번 갱신의 FDM 팔에 같은 여유를 주는 시험이다.

### B.15.33 3번 갱신에 앞쪽 여유를 더하면 G1 FDM 팔의 충돌은 기구학 팔과 바닥 안이 되지만 성공은 기구학 팔에 두 바닥 밖으로 진다 (TP-0188)

**한 줄로.** ==3번 갱신의 FDM 팔에 앞쪽 여유(초당 0.07 m)를 주자 충돌은 같은 갱신의 기구학 팔과 잡음 바닥 안이 되었다.==
그러나 성공은 같은 갱신의 기구학 팔보다 두 바닥 밖으로 적다. 넘어짐은 3번 갱신의 FDM 팔 대비 16에서 22로 늘어 안전 규칙상 기본값으로 쓰지 않는다.

- **방법.** `mppi_go2_fdm.py --model fdm --iters 3 --fwd-slack 0.07`로 FDM 팔만 15회 돌렸다(지형 seed 0–4 × 256대 × 오프셋 0·1000·2000).
  - 기둥 항이 보는 FDM 예측 위치를 진행 방향으로 2 s에 0.14 m 앞당긴다. 기구학의 2 s 진행 과대 예측(B.15.31 1절)과 같은 크기다.
  - 목표 항은 그대로다. 기준은 3번 갱신(B.15.31 6절)의 두 팔과 1번 갱신의 기구학 팔이다.
- **결과**(`results/tp0188p`의 `hit_pairs.md`와 `pair_*.md`).

| 비교 (A 대 B) | 성공: A에서만 / B에서만 (바닥 A, B) | 충돌: A에서만 / B에서만 (바닥 A, B) | 충돌 에피소드 | 넘어짐 |
|---|---|---|---|---|
| FDM 3번 대 FDM 3번 + 여유 | 322 / 150 (152.7, 216.0) | 41 / 19 (24.7, 13.3) | 42 → 20 | 16 → 22 |
| 기구학 3번 대 FDM 3번 + 여유 | 466 / 89 (79.3, 216.0) | 13 / 18 (8.0, 13.3) | 15 대 20 | 17 대 22 |
| 기구학 1번 대 FDM 3번 + 여유 | 376 / 319 (177.3, 216.0) | 42 / 19 (24.0, 13.3) | 43 대 20 | 27 대 22 |

  - 같은 FDM 팔에서 여유는 충돌을 줄이고(차이 22) 성공도 줄인다(차이 172). 둘 다 한 바닥만 넘는다.
  - 3번 갱신의 기구학 팔과 견주면 충돌 차이 5는 두 바닥 안이다. 성공 차이 377은 두 바닥 밖으로 기구학 팔이 낫다.
  - 실행별 도달은 3번 갱신의 FDM 팔 1154–1159에서 1082–1107로 줄었다. 도달 시각은 10.0–10.1 s에서 10.4–10.5 s로 늘었다. 줄어든 성공은 대부분 시간 초과다.
  - 지금 기본(1번 갱신)의 기구학 팔과 견주면 성공 차이 57은 두 바닥 안이다. 충돌 차이 23은 여유 쪽 바닥(13.3)만 넘는다.
  - 넘어짐 증가(16→22)는 모두 오프셋 2000에서 났다(2→8, 나머지 두 판은 7→7). 안전 규칙은 그래도 적용한다.
- **해석.** 앞쪽 여유는 충돌 차이를 메우는 방향과 맞았다(한 바닥만 넘는다). 기구학 팔은 같은 크기의 과대 예측을 가지고도 성공이 FDM 팔보다 많다.
  잃은 성공은 좁은 통로 앞이 아니다(`results/tp0188p/pair_fdm_iters3_vs_slack.md`의 통로 폭별 표와 실패 위치 표).
  - 통로 폭별로 두 바닥 밖 손실은 가장 넓은 1.0–1.2 m에서만 났다(68 대 16). 가장 좁은 0.4–0.6 m는 두 바닥 안이다.
  - 실패 에피소드는 세 판 합 389에서 561로 늘었다. 그중 문을 지난 뒤(3.5 m 뒤)의 실패가 262에서 362로 가장 많이 늘었다.
  - 다음으로 많이 는 것은 벽 앞 멈춤이다(89에서 158, 2.0 m 앞에서는 69에서 137). 통로 앞에서 멈춘 실패는 2에서 3이다.
  - 한 설명은 여유가 명령 속도와 무관하게 예측 위치를 앞당긴다는 것이다. 멈춘 로봇도 4 s 뒤 0.28 m 앞에 있다고 보므로 기둥 가까이에서는 벌점을 받기 쉽다. 기구학의 과대 예측은 명령이 느려지면 함께 준다. 이 설명은 재지 않았다.
- **다음.** 지금까지의 개입은 모두 MPPI 쪽이었다. 남은 재지 않은 물음은 MPPI가 묻는 들쭉날쭉한 명령에서 FDM이 얼마나 맞는가다(B.15.31 3절, B.15.32).
  MPPI 표본과 같은 크기의 잡음 명령으로 시험 데이터를 모아 FDM 오차를 잰다. 크면 그런 명령을 섞어 FDM을 다시 학습한다.

### B.15.34 G1 FDM을 MPPI 표본 같은 흔들린 명령으로도 학습하면 3번 갱신에서 기구학 팔과 성공·충돌이 바닥 안이 된다 (TP-0188)

**한 줄로.** ==MPPI 표본 같은 흔들린 명령을 학습에 섞자 FDM 팔의 성공·충돌이 3번 갱신의 기구학 팔과 두 바닥 안이 되었다(학습 seed 셋 모두).==
기존 FDM은 흔들린 명령 시험에서 4 s 오차가 매끈한 명령 시험의 1.3–1.6배였다(학습 seed 셋). 같은 양의 매끈한 명령만 더한 대조군(학습 seed 하나)은 오히려 나빠졌다.
넘어짐은 학습 seed에 따라 17–28로 흔들려 아직 기본값으로 쓰지 않는다.

- **물음.** B.15.31–33의 개입은 모두 MPPI 쪽이었다. FDM이 정확하다는 근거(B.15.31 1절)는 실제로 실행한 매끈한 명령에서만 잰 것이다.
  MPPI는 평균 명령에 표준편차 0.3·0.2·0.4(vx·vy·wz)의 흰 잡음을 더한 표본을 FDM에 묻는다. 이런 명령은 학습 데이터(1차 지연으로 움직이는 매끈한 명령, B.15.30)에 없다.
  이 절의 "흔들린 명령"은 B.15.31–33의 "들쭉날쭉한 명령"과 같은 것이다.
- **방법.** 수집 스크립트에 `--cmd-noise`를 더했다. 0.1 s마다 보내는 명령에 독립 가우스 흔들림을 더해 정책에 실제로 보낸다(`results/tp0188q/README.md`).
  - 흔들림은 0.3·0·0.4다(G1은 옆 속도 0). 시험 셋은 매끈한 것과 흔들린 것을 같은 지형 seed로 1회씩 모았다.
  - 흔들린 시험은 과거 1 s 이력도 흔들린 명령으로 움직인 것이다. 그래서 MPPI 질의(이력은 실행한 명령, 앞 4 s만 표본)와 같지 않다.
  - 섞음 FDM은 기존 학습 5회에 흔들린 명령 5회를 더해 학습했다(30.5만 창, 학습 seed 0·1·2).
  - 섞음은 창 수도 두 배다. 그래서 매끈한 명령만 5회 더한 대조군(같은 30.5만 창, 학습 seed 0 한 번)을 학습했다.
  - 수집 seed는 기존 0, 흔들린 명령 3, 대조군 4이고 seed마다 지형이 다르다.
- **오프라인 오차**(`results/tp0188q/offline_errors.md`, 넘어짐 없는 창의 위치 오차).

| FDM | 매끈한 시험 1 / 2 / 4 s (m) | 흔들린 시험 1 / 2 / 4 s (m) | 넘어짐 AUROC (흔들린 시험) |
|---|---|---|---|
| 기존(매끈한 5회) | 0.054 / 0.101 / 0.199 | 0.071 / 0.132 / 0.311 | 0.674 |
| 대조(매끈한 10회, 학습 seed 0) | 0.052 / 0.097 / 0.194 | 0.077 / 0.157 / 0.415 | 0.766 |
| 섞음(매끈한 5회 + 흔들린 5회, seed 0) | 0.053 / 0.099 / 0.197 | 0.062 / 0.116 / 0.230 | 0.740 |

  - 섞음의 학습 seed 1·2도 흔들린 시험 오차가 seed 0과 0.001 m 미만으로 다르다(AUROC 0.759, 0.689). 섞음 seed 0은 매끈한 시험에서 기존보다 나빠지지 않았다(seed 1·2는 매끈한 시험을 재지 않았다).
  - 대조군은 매끈한 시험에서 조금 낫지만 흔들린 시험 4 s 오차가 0.415 m로 커졌다.
  - 기존 FDM의 학습 seed 1·2는 흔들린 시험 4 s 오차가 0.257·0.265 m다(매끈한 시험 0.199·0.200 m). 폐루프에 쓴 seed 0(0.311 m)이 셋 중 가장 나쁘다.
  - 섞음(0.230 m)은 기존 FDM의 세 seed보다 모두 낫고, 대조군(0.415 m)은 모두보다 나쁘다. 대조군은 명령 적분(0.333 m)보다도 나쁘다.
- **폐루프**(3번 갱신, 15회씩, `results/tp0188r`와 `results/tp0188s`). B는 시험한 FDM이다.

| 비교 (A 대 B) | 성공: A에서만 / B에서만 (바닥 A, B) | 충돌: A에서만 / B에서만 (바닥 A, B) | 충돌 에피소드 | 넘어짐 |
|---|---|---|---|---|
| 기존 FDM 대 대조 | 311 / 201 (152.7, 133.3) | 36 / 109 (24.7, 60.0) | 42 대 115 | 16 대 17 |
| 대조 대 섞음 seed 0 | 68 / 390 (133.3, 76.0) | 112 / 19 (60.0, 14.7) | 115 대 22 | 17 대 24 |
| 기존 FDM 대 섞음 seed 0 | 84 / 296 (152.7, 76.0) | 40 / 20 (24.7, 14.7) | 42 대 22 | 16 대 24 |
| 기존 FDM 대 섞음 seed 1 | 78 / 317 (152.7, 72.0) | 41 / 11 (24.7, 8.0) | 42 대 12 | 16 대 17 |
| 기존 FDM 대 섞음 seed 2 | 94 / 304 (152.7, 82.7) | 40 / 10 (24.7, 7.3) | 42 대 12 | 16 대 28 |
| 기구학 3번 대 섞음 seed 0 | 124 / 131 (79.3, 76.0) | 14 / 21 (8.0, 14.7) | 15 대 22 | 17 대 24 |
| 기구학 3번 대 섞음 seed 1 | 111 / 145 (79.3, 72.0) | 12 / 9 (8.0, 8.0) | 15 대 12 | 17 대 17 |
| 기구학 3번 대 섞음 seed 2 | 120 / 125 (79.3, 82.7) | 12 / 9 (8.0, 7.3) | 15 대 12 | 17 대 28 |
| 기구학 1번 대 섞음 seed 0 | 72 / 399 (177.3, 76.0) | 42 / 21 (24.0, 14.7) | 43 대 22 | 27 대 24 |
| 기구학 1번 대 섞음 seed 1 | 78 / 432 (177.3, 72.0) | 40 / 9 (24.0, 8.0) | 43 대 12 | 27 대 17 |
| 기구학 1번 대 섞음 seed 2 | 82 / 407 (177.3, 82.7) | 42 / 11 (24.0, 7.3) | 43 대 12 | 27 대 28 |

  - 대조군은 기존 FDM보다 충돌이 두 바닥 밖으로 많다(차이 73). 섞음 seed 0은 대조군보다 성공과 충돌 모두 두 바닥 밖으로 낫다.
  - 폐루프 지형 seed 0–4별로 기존 FDM과 짝지으면 섞음 seed 0에서만 성공한 수는 지형마다 비슷하다(53–67, 흔들린 명령의 수집 지형인 seed 3이 67).
  - 대조군은 자기 수집 지형(seed 4)에서도 기존 FDM보다 성공이 적다(대조군에서만 50, 기존에서만 77).
  - 섞음은 학습 seed 셋 모두 기존 FDM보다 성공이 두 바닥 밖으로 많다. 충돌은 seed 1·2에서 두 바닥 밖으로 적고, seed 0에서는 한 바닥만 넘는다.
  - 섞음은 학습 seed 셋 모두 3번 갱신의 기구학 팔과 성공·충돌이 두 바닥 안이다.
  - 섞음은 학습 seed 셋 모두 지금 기본(1번 갱신의 기구학 팔)보다 성공이 두 바닥 밖으로 많다.
- **넘어짐.** 섞음의 넘어짐은 학습 seed 0·1·2에서 24·17·28이다. 비교 팔은 기존 FDM 16, 3번 갱신의 기구학 팔 17, 1번 갱신의 기구학 팔 27이다.
  - seed 0과 2는 3번 갱신의 두 팔보다 많다. seed 2는 지금 기본보다도 하나 많다. 안전 규칙상 섞음을 기본값으로 쓰지 않는다.
  - seed 0의 넘어짐 24건 중 7건은 충돌을 함께 겪었다(기존 FDM은 16건 중 0건). 넘어짐은 기존 FDM·기구학 3번·기구학 1번·섞음 seed 0의 네 팔 모두 대부분 난이도 5 이상의 지형에서 났다.
- **해석.** FDM 팔이 기구학 팔보다 못했던 원인으로 이 시험이 가장 강하게 가리키는 것은 FDM이 MPPI 표본 같은 명령을 학습하지 못한 것이다.
  - 데이터 양만 늘린 대조군은 흔들린 명령 오차와 충돌이 함께 나빠졌다. 대조군은 학습 seed 하나의 결과다.
  - 폐루프의 기존 FDM 팔도 학습 seed 0 하나이고, 이 seed가 흔들린 시험에서 셋 중 가장 나쁘다.
  - 흔들린 명령을 섞은 쪽은 흔들린 명령 오차가 줄었다. 기존 FDM 대비 충돌은 seed 1·2에서 두 바닥 밖으로 줄었고 seed 0에서는 한 바닥만 넘는다.
  - 오프라인 이득의 일부는 흔들린 이력을 배운 덕일 수 있다. 폐루프 이력은 실행한 평균 명령이라 그 부분은 거의 쓰이지 않는다. 이 몫은 재지 않았다.
  - B.15.31이 본 실행 명령과 표본 경로의 어긋남이 이 오차에서 오는지는 재지 않았다.
- **다음.** MPPI 비용은 FDM의 넘어짐 예측을 쓰지 않는다. 넘어짐 확률 항을 비용에 더해 섞음 FDM 팔의 넘어짐을 줄이는지 짝 비교한다.

### B.15.35 G1 FDM의 평균 경로 어긋남은 흔들린 명령 오차와 같은 순서로 움직이고, 두 넘어짐 바닥을 함께 넘는 차이는 없다 (TP-0188)

**한 줄로.** ==B.15.31이 본 고른 계획과 표본 경로의 가중 평균 사이의 어긋남은 세 FDM에서 흔들린 명령 오차와 같은 순서로 움직인다.==
넘어짐을 B.15.34까지는 합계로만 견줬다. 짝 비교로 보면 두 넘어짐 바닥을 함께 넘는 차이는 없다. FDM 넘어짐 확률을 비용에 더한 시험도 두 바닥 안이다.

- **평균 경로 진단**(`results/tp0188t/mean_plan_pooled.md`, 3번 갱신 15회씩, 다가감 구간). B.15.34의 폐루프 실행 JSON에 이미 있는 기록이라 새로 돌리지 않았다.
  오차 열은 `results/tp0188q/offline_errors.md`다. 이 절의 "실행 계획"은 B.15.31의 "고른 계획"(실행하는 평균 명령의 경로)과 같다.

| FDM 팔 | 흔들린 시험 4 s 오차 (m) | 실행 계획만 R_HIT에 드는 단계 | 2 s 계획·평균 경로 간격 (m) |
|---|---|---|---|
| 대조(매끈한 10회) | 0.415 | 13012 | 0.060 |
| 기존(매끈한 5회, seed 0) | 0.311 | 2249 | 0.052 |
| 섞음 seed 0 / 1 / 2 | 0.230 | 27 / 29 / 21 | 0.027 / 0.027 / 0.031 |
| 기구학 팔(참고) | — | 0 | 0.006 |

  - "실행 계획만 R_HIT에 드는 단계"는 실행 계획이 기둥 반경에 드는데 비켜 가는 표본이 있는 단계다(B.15.31 3절).
  - 문 구간도 순서가 같다. 대조 1410, 기존 296, 섞음 35·16·17 단계다.
  - 섞음의 간격(0.027–0.031 m)은 기구학 팔(0.006 m)의 4–5배로 남는다.
  - 오차 수준은 셋뿐이다(섞음 seed 셋은 같은 수준의 반복이다). 반응도 비례하지 않는다(13012 → 2249 → 21–29).
  - 세 팔은 학습 데이터도 다르다. 이 진단은 오차와 어긋남이 같은 순서로 움직인다는 것만 보인다. 오차가 어긋남을 만든다는 인과는 재지 않았다.
- **넘어짐 짝 비교.** `paired_hits.py --fell`을 더했다. 충돌과 같은 방식으로 한 셋에서만 넘어진 에피소드와 각 셋의 넘어짐 잡음 바닥을 센다(`results/tp0188t/fall_pairs.md`).
  - 한 팔의 넘어짐 잡음 바닥은 10.7–18.7이다. 15회 합 넘어짐이 16–28인 것에 견주면 크다. 넘어지는 에피소드가 판마다 많이 바뀐다는 뜻이다.
  - B.15.34의 넘어짐 비교에서 두 바닥을 함께 넘는 것은 없다. 가장 큰 차이는 기존 FDM 대 섞음 seed 2의 15 / 27(바닥 10.7, 18.7)로 기존 쪽 바닥만 넘는다.
  - 그 밖의 짝은 모두 두 바닥 안이다. 예를 들어 기구학 3번 대 섞음 seed 2는 15 / 26(바닥 11.3, 18.7)이다.
  - 안전 규칙은 p-값과 무관하게 합계가 하나라도 늘면 기본값으로 쓰지 않는다. 그래서 판정은 B.15.34 그대로다. 넘어짐에도 짝 비교 바닥을 쓸지는 규칙을 정하는 사람의 몫이다.
- **넘어짐 확률 비용 항.** `mppi_go2_fdm.py --fall-cost W`를 더했다. 비용에 W × (지평 4 s 안 FDM 넘어짐 확률의 최댓값)을 더한다.
  - 섞음 seed 0, 3번 갱신, W = 100으로 15회 돌렸다(`results/tp0188t`).

| 비교 (A 대 B=넘어짐 비용 항) | 성공: A에서만 / B에서만 (바닥 A, B) | 충돌: A에서만 / B에서만 (바닥 A, B) | 넘어짐: A에서만 / B에서만 (바닥 A, B) | 넘어짐 합 |
|---|---|---|---|---|
| 섞음 seed 0, 항 없음 | 79 / 70 (76.0, 80.7) | 17 / 14 (14.7, 12.0) | 23 / 19 (15.3, 12.7) | 24 대 20 |
| 기구학 3번 | 125 / 123 (79.3, 80.7) | 12 / 16 (8.0, 12.0) | 16 / 19 (11.3, 12.7) | 17 대 20 |
| 기구학 1번(지금 기본) | 82 / 400 (177.3, 80.7) | 42 / 18 (24.0, 12.0) | 27 / 20 (16.0, 12.7) | 27 대 20 |

  - 같은 FDM의 항 없는 실행과 견주면 성공·충돌·넘어짐 모두 두 바닥 안이다. 넘어짐 합 24 → 20은 바닥 안의 차이다.
  - 지금 기본(기구학 1번)보다는 성공이 두 바닥 밖으로 많다(400 / 82). 충돌 차이 24는 이 항 쪽 바닥(12.0)만 넘는다(기구학 쪽 바닥 24.0과 같다).
  - 그래도 기본값으로 쓰지 않는다. 기구학 3번보다 넘어짐 합이 많다(17 대 20). 가중치는 100 하나만 시험했다(기둥 항 한 단계와 같은 크기).
  - FDM의 넘어짐 확률은 앞으로의 명령보다 상태(맥락)가 거의 정한다(`results/tp0188t/fall_prob_spread.md`, `scripts/isaaclab/fall_prob_spread.py`). 이것은 모델의 성질이고, 실제 넘어짐이 명령과 무관하다는 뜻은 아니다.
  - 쓴 창은 흔들린 명령 시험 창이다(이력도 흔들림, B.15.34). 폐루프 MPPI 상태가 아니다.
  - 같은 상태에서 MPPI 같은 명령 256개를 굴리면 넘어짐 없는 시험 창 200개에서 확률의 표준편차 중앙값이 0.0000이다. 넘어짐이 있는 창 57개에서도 중앙값은 0.0000이고 90 백분위만 0.134다.
  - 그래서 이 항은 표본 사이의 선택을 거의 바꾸지 못한다. 위험한 상태에서만 일부 표본을 가른다.
- **다음.** 두 바닥을 함께 넘는 넘어짐 차이가 없어서 넘어짐을 줄이는 개입은 지금 판수로 가르기 어렵다. 넘어짐 판정에 짝 비교 바닥을 쓸지, 판수를 늘릴지는 사용자 결정으로 올린다.

### B.15.36 흔들린 명령을 섞어 학습한 G1 FDM은 지금 기본(1번 갱신)에서도 기구학 팔에 지지 않는다 (TP-0188)

**한 줄로.** ==지금 기본인 1번 갱신에서 섞음 FDM 팔은 기구학 팔과 성공이 두 바닥 안이고, 충돌 에피소드는 43에서 22로 적다(한 바닥만 넘는다).==
기존 FDM 팔은 같은 설정에서 기구학 팔보다 크게 많이 부딪혔다(`results/tp0188g`, 충돌 에피소드 114 대 43). 흔들린 명령을 섞어 학습한 FDM에서는 이 차이가 사라졌다(학습 seed 0 하나, 1번 갱신에는 대조군이 없다).

- **방법.** B.15.34의 섞음 FDM(학습 seed 0)을 `--iters 1`로 15회 돌렸다(`results/tp0188u`). 그 밖은 `results/tp0188g`와 같다.
- **결과.** B는 1번 갱신의 섞음 FDM 팔이다. 넘어짐 열은 `paired_hits.py --fell`이다(B.15.35).

| 비교 (A 대 B) | 성공: A에서만 / B에서만 (바닥 A, B) | 충돌: A에서만 / B에서만 (바닥 A, B) | 충돌 에피소드 | 넘어짐: A에서만 / B에서만 (바닥 A, B) | 넘어짐 합 |
|---|---|---|---|---|---|
| 기구학 1번(지금 기본) | 223 / 265 (177.3, 174.7) | 41 / 20 (24.0, 14.0) | 43 대 22 | 27 / 20 (16.0, 13.3) | 27 대 20 |
| 기존 FDM 1번 | 222 / 446 (225.3, 174.7) | 114 / 22 (66.7, 14.0) | 114 대 22 | 24 / 20 (15.3, 13.3) | 24 대 20 |
| 기구학 3번 | 371 / 93 (79.3, 174.7) | 13 / 20 (8.0, 14.0) | 15 대 22 | 16 / 19 (11.3, 13.3) | 17 대 20 |
| 섞음 FDM 3번 | 364 / 79 (76.0, 174.7) | 21 / 21 (14.7, 14.0) | 22 대 22 | 24 / 20 (15.3, 13.3) | 24 대 20 |

  - 지금 기본과 견주면 성공 차이 42는 두 바닥 안이다. 충돌 차이 21은 섞음 쪽 바닥(14.0)만 넘는다.
  - 지금 기본보다 넘어짐 합과 충돌 에피소드가 늘지 않았다. 두 팔이 모두 도달한 에피소드의 도달 시각은 섞음 쪽이 실행마다 0.06–0.13 s 빠르다(`pair_kin_iters1_vs_mix_iters1.md`).
  - 기존 FDM 1번보다는 0.45–0.50 s 느리다(`pair_fdm_iters1_vs_mix_iters1.md`). 기존 FDM 팔이 빨랐던 이점(B.15.22)은 사라졌다.
  - 기존 FDM 1번과 견주면 충돌 차이 92는 두 바닥 밖이다. 성공 차이 224는 섞음 쪽 바닥(174.7)만 넘는다(기존 쪽 바닥 225.3).
  - 3번 갱신은 이 FDM에서도 성공을 두 바닥 밖으로 늘린다(364 / 79).
  - 3번 갱신에서는 기구학 팔과 섞음 FDM 팔의 성공이 서로 두 바닥 안이다(B.15.34: 124 / 131, 바닥 79.3, 76.0).
  - 섞음 FDM에서 3번 갱신은 충돌을 줄이지 않았다(21 / 21, 충돌 에피소드 22 대 22). B.15.31 6절의 두 팔과 다르다.
  - 평균 경로 진단에서 실행 계획만 R_HIT에 드는 단계는 다가감 구간 68, 2 s 간격은 0.025 m다(`mean_plan_pooled.md`). 1번 갱신의 기존 FDM 팔은 15회 기록이 없다.
  - 한 판만 견주면 seed 0 오프셋 0에서 기존 FDM 477단계·0.049 m(B.15.31 3절)가 섞음 FDM 11단계·0.025 m가 된다. 같은 판의 기구학 팔 간격은 0.005 m다.
- **정리(TP-0188 원인 분석).** "FDM 팔이 기구학 팔보다 못하다"는 B.15.22–B.15.31의 결과는 FDM 자체의 한계로 보기 어렵다.
  - FDM이 MPPI가 묻는 흔들린 명령을 학습하지 못한 것이 가장 강한 설명이다(B.15.34 대조군). 흔들린 명령을 섞으면 1번 갱신과 3번 갱신 모두에서 같은 갱신의 기구학 팔과 성공이 두 바닥 안이다.
  - 학습 seed는 1번 갱신에서 하나만 돌렸다(3번 갱신은 셋, B.15.34).
- **기본값.** 기본값을 바꿀지는 사용자 결정이다. 안전 규칙과 B.15.35의 기준으로 남는 후보는 3번 갱신의 기구학 팔(B.15.31 6절) 하나다.
  - 섞음 FDM 3번은 안전 규칙으로 제외된다(B.15.34, 학습 seed 2의 넘어짐 28이 지금 기본의 27보다 많다).
  - 섞음 FDM 1번은 지금 기본보다 안전 지표가 늘지 않는다. 그러나 기구학 3번보다 성공이 두 바닥 밖으로 적고(371 / 93), 넘어짐 합과 충돌 에피소드가 많다(17 대 20, 15 대 22).
  - 계획 시간은 256대를 한꺼번에 계획한 실행 평균이다. 지금 기본 약 4.9 ms, 기구학 3번 약 14.5 ms, 섞음 FDM 1번 149–150 ms, 3번 443–470 ms(학습 seed 셋)다.

### B.15.37 1번 갱신의 섞음 G1 FDM은 학습 seed 1·2에서도 기구학 팔과 성공이 바닥 안이지만, 넘어짐 합은 지금 기본보다 많다 (TP-0188)

**한 줄로.** ==B.15.36의 1번 갱신 결과를 학습 seed 1·2로 되풀이했다. 세 seed 모두 지금 기본(1번 갱신 기구학 팔)과 성공이 두 바닥 안이다.==
넘어짐 합은 seed 0·1·2에서 20·29·28이라 seed 1·2가 지금 기본(27)보다 많다. 그래서 안전 규칙상 1번 갱신의 섞음 FDM도 기본값으로 쓰지 않는다.

- **방법.** B.15.34의 섞음 FDM 학습 seed 1·2를 `--iters 1`로 15회씩 돌렸다(`results/tp0188v`의 `seed*_pair_*.md`, `seed*_hit_pairs.md`, `seed*_fall_pairs.md`). 그 밖은 B.15.36과 같다.
- **결과.** B는 그 학습 seed의 1번 갱신 섞음 FDM 팔이다.

| 비교 (A 대 B) | 성공: A에서만 / B에서만 (바닥 A, B) | 충돌: A에서만 / B에서만 (바닥 A, B) | 충돌 에피소드 | 넘어짐: A에서만 / B에서만 (바닥 A, B) | 넘어짐 합 |
|---|---|---|---|---|---|
| 기구학 1번 대 seed 1 | 207 / 315 (177.3, 158.0) | 41 / 27 (24.0, 16.7) | 43 대 29 | 27 / 29 (16.0, 19.3) | 27 대 29 |
| 기구학 1번 대 seed 2 | 205 / 254 (177.3, 168.7) | 41 / 27 (24.0, 18.7) | 43 대 29 | 26 / 27 (16.0, 18.0) | 27 대 28 |
| 기존 FDM 1번 대 seed 1 | 185 / 475 (225.3, 158.0) | 110 / 25 (66.7, 16.7) | 114 대 29 | 24 / 29 (15.3, 19.3) | 24 대 29 |
| 기존 FDM 1번 대 seed 2 | 207 / 438 (225.3, 168.7) | 111 / 26 (66.7, 18.7) | 114 대 29 | 23 / 27 (15.3, 18.0) | 24 대 28 |
| 기구학 3번 대 seed 1 | 314 / 102 (79.3, 158.0) | 15 / 29 (8.0, 16.7) | 15 대 29 | 16 / 28 (11.3, 19.3) | 17 대 29 |
| 기구학 3번 대 seed 2 | 365 / 94 (79.3, 168.7) | 12 / 26 (8.0, 18.7) | 15 대 29 | 17 / 28 (11.3, 18.0) | 17 대 28 |

  - 지금 기본과 견주면 seed 1·2의 성공 차이(108, 49)와 충돌 차이(14, 14)는 두 바닥 안이다. seed 0의 충돌 차이(21)는 한 바닥만 넘었다(B.15.36).
  - 기존 FDM 1번과 견주면 seed 1·2 모두 성공과 충돌이 두 바닥 밖으로 낫다. seed 0의 성공은 한 바닥만 넘었다(B.15.36).
  - 3번 갱신의 기구학 팔은 seed 1·2보다 성공이 두 바닥 밖으로 많다. 충돌 차이(14)는 기구학 쪽 바닥(8.0)만 넘는다.
  - 넘어짐 짝 비교는 기구학 3번 대 seed 1(16 / 28, 바닥 11.3, 19.3)만 한 바닥을 넘고 나머지는 두 바닥 안이다.
  - 두 팔이 모두 도달한 에피소드의 도달 시각은 지금 기본보다 실행마다 0.00–0.18 s 빠르다. 계획 시간은 149.0–150.4 ms다.
- **판정.** 1번 갱신의 섞음 FDM은 세 학습 seed 모두 지금 기본과 성공이 두 바닥 안이다. 그러나 넘어짐 합이 seed 1·2에서 지금 기본보다 많다(29·28 대 27).
  - 안전 규칙상 기본값으로 쓰지 않는다. B.15.36의 기본값 결론(남는 후보는 3번 갱신의 기구학 팔)은 그대로다.
  - "FDM 팔이 기구학 팔보다 못하다"는 결과가 흔들린 명령을 섞은 FDM에서 사라졌다는 B.15.36의 정리는 세 seed에서 성공 기준으로 되풀이된다.

### B.15.38 흔들린 명령을 섞어 학습하면 B2-W에서도 FDM 팔과 기구학 팔의 성공 차이가 두 바닥 안이 된다. 넘어짐 합은 학습 seed 셋 모두 기구학 팔보다 많다 (TP-0187)

**한 줄로.** ==B2-W에서 FDM 팔이 기구학 팔보다 덜 성공하던 차이(B.15.19)는 흔들린 명령을 섞어 학습하면 학습 seed 셋 모두 두 바닥 안으로 들어온다.==
그러나 넘어짐 합이 34·50·30으로 기구학 팔(27)보다 많아 안전 규칙상 기본값이 아니다.
B2-W에는 매끈한 기록만 더한 대조군이 없다. 그래서 나아진 몫이 흔들림 때문이라는 판단은 G1의 대조군(B.15.34)에 기댄다.

- **방법.** G1의 고침(B.15.34)을 B2-W에 그대로 적용했다.
  - 흔들린 명령(전진·횡·회전 0.3·0.2·0.4)으로 시험 1회와 학습 5회를 모았다. 같은 seed의 매끈한 시험 1회도 모았다.
  - 기존 학습 5회(B.15.18)와 흔들린 학습 5회를 섞어 학습 seed 0·1·2로 FDM을 학습했다. 섞은 학습은 창이 두 배이고 지형(수집 seed 3)도 하나 더 있다.
  - 폐루프는 B.15.19와 같은 장면·비용·MPPI(1번 갱신)로 학습 seed마다 15회 돌렸다. B.15.19의 두 팔(`results/tp0187c`)과 짝 비교했다.
  - 산출물은 `results/tp0187d`의 `offline_errors.md`, `pair_*.md`, `hit_pairs.md`, `fall_pairs.md`와 `seed1_*`, `seed2_*`다.
- **시험 창의 위치 오차(넘어짐 없는 창, 4 s, 학습 seed 0·1·2, `results/tp0187d/offline_errors.md`).**

| FDM | 매끈한 시험 | 흔들린 시험 |
|---|---|---|
| 기존 | 0.167 / 0.166 / 0.166 m | 0.483 / 0.475 / 0.409 m |
| 섞음 | 0.164 / 0.164 / 0.164 m | 0.146 / 0.147 / 0.146 m |
| 명령 적분 | 0.278 m | 0.262 m |

  - 기존 B2-W FDM은 흔들린 시험에서 학습 seed 셋 모두 명령 적분보다 크다(1.6–1.8배).
  - G1은 방향이 다르다. G1의 기존 FDM은 흔들린 시험에서도 명령 적분보다 작았다(0.257–0.311 대 0.333 m, B.15.34).
  - 섞어 학습해도 매끈한 시험의 위치 오차는 늘지 않는다. 매끈한 시험의 넘어짐 AUROC는 0.886–0.910에서 0.824–0.857로 낮아진다.
- **폐루프(`results/tp0187d`의 `pair_*`, `hit_pairs`, `fall_pairs`와 그 `seed1_`·`seed2_`판).** B는 그 학습 seed의 섞음 FDM 팔이다. 충돌 에피소드와 넘어짐 합은 A 대 B 순서다.

| 비교 (A 대 B) | 성공: A에서만 / B에서만 (바닥 A, B) | 충돌: A에서만 / B에서만 (바닥 A, B) | 충돌 에피소드 | 넘어짐: A에서만 / B에서만 (바닥 A, B) | 넘어짐 합 |
|---|---|---|---|---|---|
| 기구학 대 섞음 seed 0 | 244 / 297 (231.3, 229.3) | 17 / 9 (11.3, 5.3) | 17 대 9 | 23 / 30 (16.7, 19.3) | 27 대 34 |
| 기구학 대 섞음 seed 1 | 281 / 284 (231.3, 243.3) | 17 / 7 (11.3, 4.7) | 17 대 7 | 23 / 46 (16.7, 28.0) | 27 대 50 |
| 기구학 대 섞음 seed 2 | 259 / 287 (231.3, 230.7) | 17 / 7 (11.3, 4.7) | 17 대 7 | 23 / 26 (16.7, 18.7) | 27 대 30 |
| 기존 FDM 대 섞음 seed 0 | 259 / 825 (400.0, 229.3) | 84 / 8 (54.7, 5.3) | 85 대 9 | 15 / 28 (12.7, 19.3) | 21 대 34 |
| 기존 FDM 대 섞음 seed 1 | 281 / 797 (400.0, 243.3) | 84 / 6 (54.7, 4.7) | 85 대 7 | 17 / 46 (12.7, 28.0) | 21 대 50 |
| 기존 FDM 대 섞음 seed 2 | 265 / 806 (400.0, 230.7) | 85 / 7 (54.7, 4.7) | 85 대 7 | 21 / 30 (12.7, 18.7) | 21 대 30 |

  - 기구학 팔과의 성공 차이는 학습 seed 셋 모두 두 바닥 안이다. 자유 폭 구간 넷도 모두 두 바닥 안이다.
  - 기구학 팔과의 충돌 차이(8–10)는 섞음 FDM 쪽 바닥만 넘는다.
  - 기존 FDM과 견주면 학습 seed 셋 모두 성공과 충돌이 두 바닥 밖으로 낫다.
  - 넘어짐은 학습 seed 1이 기존 FDM보다 두 바닥 밖으로 많다(17 / 46). 기구학 팔과 견준 seed 1의 차이(23)는 기구학 쪽 바닥만 넘는다. 기존 FDM 대 seed 0(15 / 28)은 기존 FDM 쪽 바닥만 넘고, 나머지 셋은 두 바닥 안이다.
  - 두 팔이 모두 도달한 에피소드의 도달 시각은 기구학 팔과 실행마다 0.09 s 안이다. 기존 FDM보다는 0.9–1.1 s 빠르다. 계획 시간은 148.8–149.6 ms다.
- **판정.** 성공은 기구학 팔과 두 바닥 안이다. 넘어짐 합이 늘어 안전 규칙상 기본값으로 쓰지 않는다.
  - 기구학 팔을 같은 설정으로 다시 돌리면 넘어짐 합이 34다(B.15.39). 그와 견주면 학습 seed 0·2는 늘지 않는다.
- **G1과 견주기.** 1번 갱신에서 기존 FDM 팔이 뒤지던 지표가 두 로봇에서 다르다.
  - G1의 기존 FDM 팔은 성공이 이미 기구학 팔과 두 바닥 안이었다(242 / 408, B.15.22). 뒤진 것은 충돌 하나였다(114 대 43 에피소드, B.15.26).
  - G1에서 섞어 학습하면 충돌 에피소드가 22–29로 준다(B.15.36·37).
  - B2-W의 기존 FDM 팔은 성공(290 / 803)과 충돌이 모두 두 바닥 밖으로 뒤졌다(B.15.19). 충돌은 기구학에서만 16, FDM에서만 84다(바닥 11.3, 54.7, `results/tp0187d/baseline_hit_pairs.md`).
  - B2-W에서 섞어 학습하면 둘 다 사라진다. 성공은 기구학 팔과 두 바닥 안이고, 충돌 에피소드는 9·7·7로 기구학 팔(17)보다 적다(섞음 쪽 바닥만 넘는다).
  - G1에서 성공이 두 바닥 밖으로 뒤지던 것은 3번 갱신이다(300 / 95, B.15.31 6절). 섞어 학습하면 두 바닥 안이 됐다(B.15.34).
  - 넘어짐 합이 기구학 팔보다 많은 것은 G1의 학습 seed 1·2(29·28 대 27)와 같고, B2-W는 세 seed 모두다. 왜 넘어짐이 느는지는 확인하지 못했다.

### B.15.39 B2-W 기구학 팔을 같은 설정으로 다시 돌리면 넘어짐 합이 27에서 34가 된다. 섞음 FDM 학습 seed 0·2의 넘어짐 합은 이 폭 안이고 seed 1(50)만 밖이다 (TP-0187)

**한 줄로.** ==B.15.38의 넘어짐 비교에 쓴 기구학 팔의 합 27은 15회 한 벌의 값이다. 같은 설정으로 다시 돌린 한 벌은 34다.==
다시 돌린 기구학 팔과 견주면 섞음 FDM 학습 seed 셋의 넘어짐 짝 차이는 모두 두 바닥 안이다.
어느 기준 실행을 쓰는지에 따라 학습 seed 0·2의 판정이 바뀐다. 기본값이 아니라는 결론은 seed 1 때문에 그대로다.

- **방법.** B.15.19의 두 팔(기구학, 기존 FDM 학습 seed 0)을 지금 판의 `mppi_go2_fdm.py`로 같은 설정에서 15회씩 다시 돌렸다(`results/tp0187f`).
  - 에피소드마다 시작·목표·통로 폭·지형 단계와 MPPI 난수가 처음 실행과 같다. 지금 판이 더한 것은 진단 기록뿐이다. 그래서 두 벌의 차이는 물리 시뮬의 비결정성에서 온다(B.15.13, B.15.22–23과 같다).
  - 지금 판은 실제로 낸 명령을 구간별로 기록한다. 그래서 섞음 FDM 팔(B.15.38)과 명령을 견줄 수 있다.
  - 넘어진 곳은 `scripts/isaaclab/fall_zones.py`로 셌다(`results/tp0187f/fall_zones.md`). 구간은 에피소드가 끝난 지점의 진행 거리다(접근 2 m 앞, 문 2–3.6 m, 지난 뒤).
- **같은 팔을 다시 돌리면(`pair_kin_vs_kin_rerun.md`, `pair_fdm_vs_fdm_rerun.md`, `hit_pairs.md`, `fall_pairs.md`).**

| 팔 | 성공 (처음 / 재실행, 실행별) | 충돌 에피소드 | 넘어짐 합 | 넘어짐: 처음에서만 / 재실행에서만 (바닥) |
|---|---|---|---|---|
| 기구학 | 1048·1043·1052 / 1049·1034·1046 | 17 / 19 | 27 / 34 | 24 / 31 (16.7, 21.3) |
| 기존 FDM | 873·891·866 / 862·831·855 | 85 / 76 | 21 / 26 | 19 / 24 (12.7, 15.3) |

  - 두 팔 모두 성공·충돌·넘어짐의 짝 차이가 두 바닥 안이다.
  - 넘어짐의 15회 합은 처음과 재실행 사이에 7(기구학)·5(기존 FDM) 바뀐다.
  - 기존 FDM의 성공은 재실행이 세 실행 모두 낮고 부호 검정 p가 0.0052다. 그래도 차이(82)는 두 바닥 안이다. 같은 설정의 재실행도 작은 p를 낼 수 있다는 예다.
  - 다시 돌린 두 팔끼리도 B.15.19가 되풀이된다. 성공은 기존 FDM에서만 278, 기구학에서만 859로 두 바닥 밖이다(바닥 224.7, 372.7). 충돌도 18 / 75로 두 바닥 밖이다(12.7, 48.7).
- **다시 돌린 기구학 팔과 섞음 FDM(`pair_kin_rerun_vs_mix_seed*.md`, `fall_pairs.md`).**

| 섞음 FDM 학습 seed | 성공: 기구학에서만 / 섞음에서만 (바닥) | 충돌: 기구학에서만 / 섞음에서만 (바닥) | 넘어짐: 기구학에서만 / 섞음에서만 (바닥) | 넘어짐 합 |
|---|---|---|---|---|
| 0 | 239 / 306 (224.7, 229.3) | 16 / 6 (12.7, 5.3) | 28 / 28 (21.3, 19.3) | 34 대 34 |
| 1 | 270 / 287 (224.7, 243.3) | 19 / 7 (12.7, 4.7) | 27 / 43 (21.3, 28.0) | 34 대 50 |
| 2 | 249 / 291 (224.7, 230.7) | 19 / 7 (12.7, 4.7) | 31 / 27 (21.3, 18.7) | 34 대 30 |

  - 성공은 셋 모두 두 바닥 안이다. 충돌 차이(10–12)는 섞음 쪽 바닥만 넘는다. B.15.38과 같다.
  - 넘어짐 짝 차이는 셋 모두 두 바닥 안이다. 넘어짐 합은 학습 seed 0이 같고 seed 2가 적다.
  - 학습 seed 1의 50은 기구학 팔의 두 벌(27, 34)보다 많다. 다시 돌린 기존 FDM과 견주면 22 / 46으로 기존 FDM 쪽 바닥(15.3)만 넘는다. B.15.38의 "두 바닥 밖"(17 / 46, 바닥 28.0)은 처음 실행과 견준 값이고 차이가 바닥을 1 넘었다.
  - 학습 seed 1이 다른 두 seed보다 많은 것도 확립되지 않는다(`fall_pairs_mix_seeds.md`). seed 0과는 26 / 42로 두 바닥 안이고(19.3, 28.0), seed 2와는 26 / 46으로 seed 2 쪽 바닥(18.7)만 넘는다.
- **넘어진 곳(`fall_zones.md`).** 모든 팔에서 넘어짐은 대부분 문과 지난 뒤 구간, 지형 단계 6–9에서 난다.
  - 학습 seed 1은 접근 구간 넘어짐의 몫이 22 %(11 / 50)로 다른 섞음 seed(9–10 %)보다 크다. 두 번의 기존 FDM 실행(23–24 %)과는 같다.
- **실제로 낸 명령(`commands.md`, 구간별 평균).** 측정 속도가 아니라 MPPI가 낸 명령이다.

| 팔 | 전진 명령 m/s: 접근 / 문 / 지난 뒤 | 회전 명령 rad/s: 접근 / 문 / 지난 뒤 |
|---|---|---|
| 기구학(재실행) | 0.322 / 0.389 / 0.567 | 0.233 / 0.217 / 0.384 |
| 기존 FDM(재실행) | 0.281 / 0.253 / 0.631 | 0.271 / 0.189 / 0.305 |
| 섞음 FDM seed 0·1·2 | 0.326–0.335 / 0.413–0.421 / 0.490–0.491 | 0.236–0.240 / 0.234–0.236 / 0.394–0.397 |

  - 섞음 FDM 팔의 문 구간 전진 명령은 기구학 팔보다 약 6–8 % 크고, 지난 뒤에는 작다. 기존 FDM 팔의 문 구간 전진 명령이 가장 작다.
  - 세 학습 seed의 명령 평균은 거의 같다. 넘어짐이 왜 느는지(또는 늘지 않는지)는 이 자료로 가리지 못한다.
- **판정.** 기구학 팔의 두 벌 사이 폭(27–34) 안에 학습 seed 0·2의 넘어짐 합이 든다. 학습 seed 1은 그 폭 밖이지만 짝 비교로는 두 바닥 안이다.
  - 지금까지의 적용(기준 실행 한 벌의 넘어짐 합과 비교)으로는 B.15.38의 판정(기본값 아님)이 그대로다. 넘어짐에도 짝 비교 바닥을 쓸지는 사용자 결정이다.

### B.15.40 G1 기구학 팔은 다시 돌려도 넘어짐 합이 거의 같다(27 → 26, 3번 갱신 17 → 19). 3번 갱신이 1번보다 성공에서 두 바닥 밖으로 낫다는 것도 되풀이된다 (TP-0188)

**한 줄로.** ==G1에서 지금 기본(1번 갱신 기구학 팔)과 3번 갱신 기구학 팔을 같은 설정으로 다시 돌렸다. 넘어짐 합은 27 → 26, 17 → 19로 거의 같다.==
B2-W(B.15.39, 27 → 34)와 달리 G1에서는 기준 실행을 바꿔도 섞음 G1 FDM의 넘어짐 판정이 바뀌지 않는다. 학습 seed 1·2(29·28)는 두 벌 모두보다 많다.
다시 돌린 두 기구학 팔끼리도 3번 갱신이 성공에서 두 바닥 밖으로 낫다. 충돌은 적지만 3번 쪽 바닥만 넘고, 넘어짐 합은 적다(19 대 26).

- **방법.** B.15.22의 기구학 팔(`tp0188g`)과 B.15.31 6절의 3번 갱신 기구학 팔(`tp0188l`)을 지금 판의 `mppi_go2_fdm.py`로 같은 설정에서 15회씩 다시 돌렸다(`results/tp0188w`).
  - 에피소드마다 시작·목표·통로 폭·지형 단계와 MPPI 난수가 처음 실행과 같다. 지금 판이 더한 것은 진단 기록과 기본값이 꺼진 선택 항목뿐이다. 그래서 두 벌의 차이는 물리 시뮬의 비결정성에서 온다(B.15.39와 같다).
  - 섞음 G1 FDM 1번 갱신(B.15.36·37)과 다시 돌린 기구학 팔을 짝 비교했다.
- **같은 팔을 다시 돌리면(`pair_kin1_vs_kin1_rerun.md`, `pair_kin3_vs_kin3_rerun.md`, `hit_pairs.md`, `fall_pairs.md`).**

| 팔 | 성공 (처음 / 재실행, 실행별) | 충돌 에피소드 | 넘어짐 합 | 넘어짐: 처음에서만 / 재실행에서만 (바닥) |
|---|---|---|---|---|
| 기구학 1번 | 1117·1105·1114 / 1119·1116·1105 | 43 / 42 | 27 / 26 | 26 / 25 (16.0, 16.0) |
| 기구학 3번 | 1219·1228·1209 / 1214·1226·1204 | 15 / 22 | 17 / 19 | 15 / 17 (11.3, 12.7) |

  - 두 팔 모두 성공·충돌·넘어짐의 짝 차이가 두 바닥 안이다.
  - 넘어짐의 짝 바닥(16.0, 11.3–12.7)은 B2-W(16.7–21.3)와 비슷하다. 15회 합이 거의 같았던 것은 이번 두 벌의 결과이고, G1의 넘어짐이 더 안정하다는 근거는 아니다.
- **다시 돌린 1번 대 3번 갱신(`pair_kin1_rerun_vs_kin3_rerun.md`).**
  - 성공은 3번 갱신에서만 371, 1번에서만 67로 두 바닥 밖이다(바닥 179.3, 84.0). 자유 폭 구간 넷 모두 두 바닥 밖이다.
  - 충돌은 1번에서만 37, 3번에서만 17이다. 차이 20은 3번 쪽 바닥(12.7)만 넘는다(1번 쪽 23.3).
  - 넘어짐은 25 / 18로 두 바닥 안이고 합은 26 대 19다.
  - 두 팔이 모두 도달한 에피소드에서 3번 갱신이 실행마다 0.59–0.69 s 빠르다. 계획 시간은 1번 4.8–4.9 ms, 3번 13.9–14.0 ms다(256대 한꺼번에).
  - 성공의 우세는 B.15.31 6절과 같이 되풀이된다. 충돌은 B.15.31 6절에서 두 바닥 밖이었지만(40 / 12, 바닥 24.0, 8.0) 이번 벌에서는 한 바닥만 넘어 확립되지 않는다.
- **다시 돌린 1번 갱신 기구학 팔과 섞음 G1 FDM 1번 갱신(`pair_kin1_rerun_vs_mix_seed*.md`, `fall_pairs.md`).**

| 섞음 FDM 학습 seed | 성공: 기구학에서만 / 섞음에서만 (바닥) | 충돌: 기구학에서만 / 섞음에서만 (바닥) | 넘어짐: 기구학에서만 / 섞음에서만 (바닥) | 넘어짐 합 |
|---|---|---|---|---|
| 0 | 223 / 261 (179.3, 174.7) | 40 / 20 (23.3, 14.0) | 26 / 20 (16.0, 13.3) | 26 대 20 |
| 1 | 201 / 305 (179.3, 158.0) | 37 / 24 (23.3, 16.7) | 25 / 28 (16.0, 19.3) | 26 대 29 |
| 2 | 205 / 250 (179.3, 168.7) | 40 / 27 (23.3, 18.7) | 23 / 25 (16.0, 18.0) | 26 대 28 |

  - 성공은 셋 모두 두 바닥 안이다. 충돌은 학습 seed 0만 섞음 쪽 바닥을 넘고(차이 20 > 14.0) 나머지는 두 바닥 안이다. B.15.36·37과 같다.
  - 넘어짐 짝 차이는 셋 모두 두 바닥 안이다. 학습 seed 1·2의 합(29, 28)은 기구학 1번 두 벌(27, 26)보다 1–3 많다.
  - 3번 갱신 기구학 팔(재실행)은 섞음 seed 0보다 성공이 두 바닥 밖으로 많다(364 / 98, 바닥 84.0, 174.7, `pair_kin3_rerun_vs_mix_seed0.md`). B.15.36과 같다.
- **넘어진 곳(`fall_zones.md`).** 기구학 1번 두 벌은 문 구간(15, 6)과 지난 뒤(8, 14)의 몫이 서로 바뀐다. 구간별 몫은 한 벌만으로 읽지 않는다.
- **판정.** 지금까지의 적용(기준 실행 한 벌의 넘어짐 합과 비교)으로 1번 갱신 섞음 G1 FDM은 어느 기준 실행을 써도 학습 seed 1·2 때문에 기본값이 아니다. B.15.37과 같다.
  - 기본값 후보인 3번 갱신 기구학 팔은 다시 돌려도 지금 기본보다 성공이 두 바닥 밖으로 많다.
  - 충돌 에피소드는 22 대 42로 적지만 짝 차이는 한 바닥만 넘는다. 넘어짐 합은 19 대 26이다. 넘어짐·충돌 모두 늘지 않는다.
  - 기본값을 바꿀지는 사용자 결정이다.

### B.15.41 Go2의 기존 FDM은 흔들린 명령에서도 명령 적분보다 정확하다. 세 로봇에서 흔들린 명령의 오차가 클수록 폐루프의 FDM 팔이 나빴다 (TP-0185)

**한 줄로.** ==Go2의 기존 FDM은 흔들린 명령 시험에서 4 s 오차가 0.183–0.192 m로 명령 적분(0.268 m)보다 작다.==
G1(0.257–0.311 대 0.333 m)도 명령 적분보다 작고, B2-W(0.409–0.483 대 0.262 m)만 크다.
폐루프에서 기존 FDM 팔은 Go2에서 좁은 통로가 나았고, G1에서 충돌이 많았고, B2-W에서 성공과 충돌이 모두 나빴다. 세 로봇이라 이 순서가 원인이라는 근거는 아니다.

- **방법.** B.15.38과 같은 흔들림(전진·횡·회전 0.3·0.2·0.4)으로 Go2 시험 1회를 모았다. G1(B.15.34)은 옆 흔들림이 0이고 명령 상자도 다르다. 같은 seed의 매끈한 시험 1회도 모았다.
  - B.15.14의 기존 Go2 FDM 학습 seed 0·1·2를 두 시험에서 쟀다. 다시 학습하지 않았다.
  - 산출물은 `results/tp0185b/offline_errors.md`다.
  - 로봇마다 흔들린 시험은 한 번만 모았다. 흔들린 시험은 1 s 이력도 흔들려 MPPI의 질의와 다르다(B.15.34와 같은 한계).
- **결과(넘어짐 없는 창, 4 s, 학습 seed 0·1·2).**

| 로봇 | 기존 FDM, 매끈한 시험 | 기존 FDM, 흔들린 시험 | 명령 적분, 흔들린 시험 | 흔들린 / 매끈한 | 흔들린 FDM / 명령 적분 |
|---|---|---|---|---|---|
| Go2 (이 절) | 0.143 m | 0.183–0.192 m | 0.268 m | 1.3배 | 0.68–0.71배 |
| G1 (B.15.34) | 0.199–0.200 m | 0.257–0.311 m | 0.333 m | 1.3–1.6배 | 0.77–0.93배 |
| B2-W (B.15.38) | 0.166–0.167 m | 0.409–0.483 m | 0.262 m | 2.5–2.9배 | 1.6–1.8배 |

  - 세 로봇 모두 흔들린 명령에서 기존 FDM의 오차가 는다. 명령 적분보다 커지는 것은 B2-W뿐이다.
  - Go2의 넘어짐 AUROC는 매끈한 시험 0.761–0.790, 흔들린 시험 0.713–0.734다.
- **폐루프와 견주기(1번 갱신, 기존 FDM 팔 대 기구학 팔).**
  - Go2: 자유 폭 0.4–0.6 m에서 FDM 팔이 잡음 바닥 밖으로 나았고 전체는 바닥 안이었다(B.15.16).
  - Go2의 충돌 에피소드는 기구학 12, FDM 13이다(세 번 합, 실행마다 2–6개로 흔들림). 하나 늘어 기본값으로 채택하지 않았다(B.15.16).
  - G1: 전체 성공은 바닥 안이거나 한 바닥만 넘었다(B.15.22·26). 충돌이 많았다(114 대 43 에피소드, B.15.26).
  - B2-W: 성공과 충돌이 모두 두 바닥 밖으로 나빴다(B.15.19, 충돌 바닥은 B.15.38).
  - 폐루프에 쓴 학습 seed 0의 흔들린 시험 오차는 Go2 0.185, G1 0.311, B2-W 0.483 m다.
  - 흔들린 명령에서 기존 FDM이 덜 틀린 로봇일수록 폐루프의 FDM 팔이 나았다. 그러나 로봇·정책·FDM·로봇 반지름·명령 상자·흔들림이 모두 달라 이 대응이 원인이라고 말하지 못한다.
- **다음.** Go2에서 섞어 학습하는 시험은 하지 않았다. 기존 FDM 팔의 성공이 기구학 팔과 바닥 안이거나(전체) 나았고(좁은 통로), 충돌 차이 하나는 실행 간 흔들림 안이어서다.
