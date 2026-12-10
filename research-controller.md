<!-- doc: Controller · 안전 | 3 -->
# Controller와 안전 필터 — Planner의 궤적을 실행하는 쪽 (§E, §C)

**Controller는 Planner의 경로나 궤적을 받아 추종하면서, 지형과 동적 장애물을 로컬로 피하는 body twist를 낸다.** travplan은 Controller로 MPPI와
acados NMPC 두 갈래를 함께 개발하고 같은 벤치마크에서 비교한다(2026-09-30 결정). 이 문서는 그 Controller를 고칠 때 보는 참고 지도이고, 개발 기록은 MPC 문서(§M)에 있다. 여섯 탭으로 나뉜다.

| 탭 | 다루는 것 | 절 | travplan과의 관계 |
|---|---|---|---|
| MPPI 계열 | MPPI의 계보, 학습 prior를 넣는 법, SMPPI, 최적 수송으로 샘플을 옮기는 최적화기(MPOT·OT-MPC) | E.1, B.5, E.11 | `MPPIController`, `SmoothMPPIController` |
| 학습 동역학·적응 | 학습 rollout 모델, 불확실성, 온라인 적응, 마일스톤, Zeilinger 그룹(학습 MPC의 보장·공개 코드·내비 MPC), GP 잔차 | E, E.2–E.10 | 슬립이 커질 때 바꿀 rollout 모델, 잔차 GP |
| 안전 필터 | 비용 통합형과 외부 필터형, CBF 계열, 계보 | C.1–C.4 | 시간가변 비용 레이어(구현), CVaR-BF(TP-0014) |
| 하위 제어 · 4족 RL | 4족 보행 RL의 계보, 자동 커리큘럼, RL과 MPC를 섞는 갈래, DreamWaQ 비공식 구현과 Extreme Parkour의 논문·코드 분석, 휴머노이드 분리형 WBC | F.1–F.8 | 지형 난이도 커리큘럼(TP-0039), Planner D RL 후학습(TP-0066), L1 belief 증류(TP-0055) |
| 최근 연구 비교 | 2025–2026 Controller·안전 연구의 비교표, 공통점·차이점, travplan에 가져올 것과 시도 순서 | E.16 | TP-0170, TP-0151, TP-0154 후속 후보 |
| 작업 기록 | Playground의 학습 Controller와 지도 없는 대조군, 휴머노이드·WBC, MPOT Planner, DreamWaQ 비공식 구현 점검 | E.12–E.15 | `travplan/control/tiny_policy.py`, `js/mpot.js`, TP-0128·0129·0135·0136·0155 |

**계보 한눈에 보기.**

| 연도 | 샘플링 MPC | 학습 동역학·적응 | 안전 필터 |
|---|---|---|---|
| 2015–2018 | MPPI, 정보이론적 MPC, Tube-MPPI | PETS | CBF-QP, HJ 도달 가능성, 예측 안전 필터 |
| 2019–2021 | Robust MPPI | IKD, RMA | CBF 튜토리얼, 이산 CBF + MPC, safe-control-gym |
| 2022–2023 | log-MPPI, SMPPI, Nav2 MPPI, RA-MPPI | PENN, TOAST, 지형 인지 운동 모델, 확률 앙상블 능동 탐색, TD-MPC2 | 안전 필터 통합 관점 |
| 2024–2026 | MPPI-Generic, π-MPPI, DRA-MPPI, ProxPI, OT-MPC, Feedback-MPPI, CLIS-MPPI, VF-MPPI, LLA-MPPI | 잠재 문맥 온라인 적응, 범용 모델 특화(OptCar), 계수 RLS 적응, 명령 층 잔차(RACER), BEV 특징 조회 동역학(SpatialBEV) | CVaR-BF, OcclusionCBF, Predictive Semantic Safety, 표본 안전 필터, Exact-Safe MPPI |

**공개 코드.** GitHub 별 순이다(2026-09).

| 분야 | 이름 | 코드(★) | 라이선스 | travplan에서 |
|---|---|---|---|---|
| 스택 | [Nav2 (MPPI Controller 포함)](https://github.com/ros-navigation/navigation2) | 4.7k | 패키지별 혼합 | ROS 2 통합 시 비교 대상 |
| 모델 기반 RL | [TD-MPC2](https://github.com/nicklashansen/tdmpc2) | 1.0k | MIT | 잠재 world model + MPPI 참고 |
| 벤치마크 | [safe-control-gym](https://github.com/utiasDSL/safe-control-gym) | 0.9k | MIT | 안전 방법 비교 환경 |
| MPPI | [pytorch_mppi](https://github.com/UM-ARM-Lab/pytorch_mppi) | 0.8k | MIT | 같은 PyTorch 계열 참고 |
| 안전 | [NMPC-DCLF-DCBF](https://github.com/HybridRobotics/NMPC-DCLF-DCBF) | 0.3k | MIT | 이산 CBF + MPC 참고 |
| MPPI | [MPPI-Generic](https://github.com/ACDSLab/MPPI-Generic) | 0.3k | BSD-2-Clause | Orin 이식 시 CUDA 구현 후보 |
| 안전 | [safe_control](https://github.com/tkkim-robot/safe_control) | 0.3k | 표기 없음 | CBF-QP, MPC-CBF 구현 참고 |
| 안전 | [hj_reachability](https://github.com/StanfordASL/hj_reachability) | 0.2k | MIT | JAX 도달 가능성 계산 |

**travplan의 위치.** ==travplan Controller는 "MPPI + 비용 통합형 안전"이고, 다음 단계는 뒤에 붙는 안전 필터다.== 비용은 `CostTerm`으로만
더하고 최적화기(`mppi.py`)는 건드리지 않는다는 규칙이 있어서, 이 문서의 연구 가운데 travplan에 들어오는 것은 셋 중 하나다. 새 비용 항,
새 rollout 모델, Controller 뒤의 필터다.

---

<!-- tab: MPPI 계열 -->

### E.1 MPPI의 계보: 경로 적분 제어에서 GPU 라이브러리까지

**MPPI는 2015년 경로 적분 제어를 GPU 샘플링으로 푼 데서 시작했다.** 이후 정보이론적 유도로 일반화되고(2017), 외란에 버티는 판(Tube·Robust
MPPI), 샘플링 분포를 바꾼 판(log-MPPI, SMPPI), 범용 라이브러리(Nav2 MPPI Controller, MPPI-Generic)로 발전했다. travplan `MPPIController`는
2017년 정보이론적 MPPI에 시간 상관 AR(1) 노이즈와 참조 추종 샘플을 더한 형태다(배경 0.2). 개발 계획에서는 빠져 있어, 이 절은 Controller를
손볼 때 볼 지도다.

| 연도 | 이름 | 바꾼 것 | 구현(★) |
|---|---|---|---|
| 2015–2016 | MPPI | 경로 적분 제어를 GPU 병렬 샘플링 MPC로, AutoRally 공격적 주행 | — |
| 2017–2018 | 정보이론적 MPC | KL 기반 유도로 일반 비선형 동역학과 비용으로 확장 | — |
| 2018–2021 | Tube-MPPI, Robust MPPI | 명목 상태와 실제 상태를 나누고 추종 제어기를 더해 외란에 강하게 | MPPI-Generic |
| 2022 | log-MPPI | 정규분포와 로그정규분포를 곱한 분포에서 샘플 | — |
| 2022 | SMPPI | 노이즈를 제어 변화율에 넣어 매끄럽게(B.5) | travplan `SmoothMPPIController` |
| 2022–2023 | Nav2 MPPI Controller | ROS 2 표준 스택의 CPU MPPI | [ros-navigation/navigation2](https://github.com/ros-navigation/navigation2) 4.7k |
| 2024 | MPPI-Generic | MPPI, Tube-MPPI, Robust MPPI의 C++/CUDA 템플릿 라이브러리 | [ACDSLab/MPPI-Generic](https://github.com/ACDSLab/MPPI-Generic) 0.3k |
| 2025–2026 | Feedback-MPPI | rollout 미분으로 국소 되먹임 이득을 얻어 풀이 사이를 메운다 | [feedback-mppi.github.io](https://feedback-mppi.github.io) (JAX) |
| 2026 | CLIS-MPPI | 실행 지연을 초기 상태 분포로 두고, rollout 회귀로 되먹임 이득을 얻는다 | — |
| 2026 | VF-MPPI | 하위 RL 추종기의 가치 함수를 경유점별 비용으로 쓴다 | — |
| 2026 | LLA-MPPI | 시뮬레이터 여러 벌에서 최근 예측 오차로 rollout 모델을 고른다 | [프로젝트](https://lla-control.github.io)(코드 공개 예정) |
| 2026 | Laguerre-MPPI | 제어열을 Laguerre 기저 몇 개의 계수로 뽑아 탐색 차원을 줄인다 | — |
| 2026 | SS-MPPI | 탐색 공분산이 되먹임 이득이라는 분석, 안정화 부분공간은 표본 없이 푼다 | — |
| 2024–2025 | DIAL-MPC | 반복마다 잡음을 줄이는 확산식 담금질로 샘플 분포를 좁힌다, 4족 관절 토크(Planner 문서 B.16.4) | [LeCAR-Lab/dial-mpc](https://github.com/LeCAR-Lab/dial-mpc) |
| — | pytorch_mppi | 근사 동역학을 쓰는 PyTorch 구현 | [UM-ARM-Lab/pytorch_mppi](https://github.com/UM-ARM-Lab/pytorch_mppi) 0.8k |

**MPPI와 정보이론적 MPC — 샘플을 굴려 가중 평균한다**([arXiv:1509.01149](https://arxiv.org/abs/1509.01149), 2015;
[arXiv:1707.02342](https://arxiv.org/abs/1707.02342), T-RO 2018, Georgia Tech). 제어열에 잡음을 섞은 후보 수천 개를 GPU로 동시에 굴리고,
비용의 지수 가중치로 평균해 새 제어열을 얻는다. 2015년판은 경로 적분 제어 이론에서 일반화된 중요도 샘플링으로 유도했다. 2017년판은
"비용의 볼츠만 분포에 KL 기준으로 가장 가까운 제어 분포"를 찾는 정보이론적 유도로 틀을 넓혀 일반 비선형 동역학에 썼다. 1/5 크기
AutoRally 차량으로 흙길 트랙을 공격적으로 달렸고, 교차 엔트로피 방법(CEM)의 MPC 판과 비교했다.

![Information-theoretic MPC Fig. 2](https://arxiv.org/html/1707.02342v1/Figures/distributions.png)
*그림 — 정보이론적 MPC (Fig. 2): 제어 분포를 최적 분포 쪽으로 "밀어" 가깝게 만드는 목적을 그림으로 나타냈다. 출처: [arXiv:1707.02342](https://arxiv.org/abs/1707.02342)*

**Tube-MPPI와 Robust MPPI — 외란과 모델 오차에 버틴다**([RMPPI arXiv:2102.09027](https://arxiv.org/abs/2102.09027), RA-L 2021,
Georgia Tech). MPPI는 매 스텝 실제 상태에서 다시 시작한다. 모델이 틀리거나 외란이 크면 샘플 전체가 나쁜 영역으로 밀려 중요도 샘플링이
무너진다. Tube-MPPI(RSS 2018)는 외란을 받지 않는 명목 상태에서 MPPI를 풀고, 실제 상태가 명목 궤적을 따라가게 하는 추종 제어기를 붙였다.
다만 명목 상태가 실제에서 멀어질 수 있고 보장이 없었다. RMPPI는 명목과 실제를 합친 증강 상태, 명목 상태를 어디서 다시 시작할지 정하는
규칙, 추종 제어기의 능력을 반영한 중요도 샘플링을 더해 자유 에너지 증가의 상한을 유도했다. AutoRally 실차에서 MPPI의 강건성 부족과
Tube-MPPI의 과한 보수성을 함께 줄였다.

**log-MPPI — 샘플링 분포를 바꿔 실행 가능한 궤적을 늘린다**([arXiv:2203.16599](https://arxiv.org/abs/2203.16599), RA-L 2022). 모든 샘플이
비용이 높거나 불가능한 영역에 몰리면 MPPI는 실행할 수 없는 궤적을 낸다. log-MPPI는 가우시안 대신 정규분포 변수와 로그정규분포 변수의
곱(NLN)에서 제어 변화를 샘플한다. 작은 잡음 분산으로 제약 위반을 피하면서도 궤적이 상태 공간에 넓게 퍼진다. 2D occupancy 격자를 비용으로
직접 넣어, 미지의 복잡한 환경을 로컬 비용 지도만으로 충돌 없이 주행했다.

**MPPI-Generic — GPU MPPI 라이브러리**([arXiv:2409.07563](https://arxiv.org/abs/2409.07563), 2024, Georgia Tech). MPPI, Tube-MPPI, Robust
MPPI를 C++/CUDA 템플릿으로 구현했다. 동역학과 비용을 API에 맞춰 쓰면 MPPI 코드를 고치지 않고 바꿀 수 있다. 차동 구동 모델과 Nav2의
비용 항을 똑같이 재현해 비교했다. RTX 3080에서 샘플 128개 기준 최적화 한 번에 약 0.15 ms로, Nav2의 CPU 구현(0.39–0.62 ms)보다 빠르고
PyTorch 기반 TorchRL 구현(25–48 ms)보다 두 자릿수 이상 빨랐다. Jetson Orin Nano에서도 샘플 128개에 약 0.6 ms였다.

<details markdown="1">
<summary>자세히: Robust MPPI의 명목 상태 선택과 log-MPPI의 샘플링</summary>

**기본 MPPI.** 잡음 섞은 제어열을 굴려 비용 $S_k$를 얻고, $\exp(-S_k/\lambda)$ 가중 평균으로 제어열을 갱신한다(배경 0.2).

**추종 제어기(Tube-MPPI, RMPPI).** 명목 상태 $\bar{\mathbf x}$에서 MPPI가 낸 제어 $\bar{\mathbf u}$에, 실제 상태와의 차이를 되먹이는 항을 더해
실행한다. $K$는 iLQG나 contraction metric 제어기가 준다.

$$ \mathbf u_t = \bar{\mathbf u}_t + K_t\,(\mathbf x_t - \bar{\mathbf x}_t) $$

**RMPPI의 명목 상태 선택.** 실제 상태 $\mathbf x$와 이전 명목 상태 사이의 후보 $\mathbf p_0, \dots, \mathbf p_R$ 가운데, 몬테카를로로 추정한
자유 에너지 $\mathcal F_{MC}$가 임계값 $\alpha$(보통 충돌 비용) 이하인 것 중 실제 상태에 가장 가까운 것을 새 명목 상태로 쓴다.

$$ \mathbf x^* = \arg\min_{\mathbf p_i} \lVert \mathbf p_i - \mathbf x \rVert \quad \text{s.t.} \quad \mathcal F_{MC}(S, \mathbb P, \mathbf p_i, \lambda) \le \alpha $$

실제 상태가 괜찮으면 거기서 다시 시작하고(MPPI처럼), 위험하면 명목 상태를 유지한다(Tube-MPPI처럼).

**log-MPPI의 NLN 샘플.** 정규분포 변수 $X$와 로그정규분포 변수 $Y$를 곱한 $Z = XY$를 제어 변화로 쓴다. 논문의 예에서는 잡음 분산을
작게 두어 제약 위반을 피하면서도, 가우시안 샘플보다 궤적이 넓게 퍼졌다.

$$ \delta \mathbf u = X \cdot Y, \qquad X \sim \mathcal N(0, \sigma_n^2), \quad \ln Y \sim \mathcal N(\mu_{ln}, \sigma_{ln}^2) $$

**travplan에 주는 것.** travplan `MPPIController`는 샘플 768개, 지평 40스텝(4초)으로 운동학 벤치마크에서 스텝당 약 10 ms가 걸린다(PyTorch).
Orin 이식에서 지연이 문제가 되면 MPPI-Generic 같은 CUDA 구현이 첫 후보다. Isaac Sim이나 실물에서 슬립이 커지면, 실제 상태에서 매번
다시 시작하는 지금 방식 대신 RMPPI식 명목 상태 선택이 로봇을 안정시킨다.

</details>

#### CLIS-MPPI: 실행 지연을 초기 상태 분포로 본다

**CLIS-MPPI는 계획과 실행 사이의 지연을 "rollout을 어디서 시작해야 할지 모른다"는 초기 상태 불확실성으로 바꿔 MPPI에 넣는다**
([arXiv:2610.21239](https://arxiv.org/abs/2610.21239), CDC 2026, University of Washington, Liu·Chen). 코드 공개는 확인하지 못했다.
==지연을 동역학에 넣지 않고 샘플의 출발점에 퍼뜨린다.== 이 점이 travplan `mppi_plant_lag`와 갈린다.

**동작 방식.** 계획하는 동안(실험의 계획 시간은 약 87.5 ms) 로봇은 이전 명령으로 계속 움직인다. 그래서 최적화한 제어가 실제로 걸릴 때의
상태는 계획을 시작한 상태와 다르다. CLIS-MPPI는 그 차이를 평균 0의 가우시안으로 두고, 공분산은 지연의 통계와 지연 동안
유지된 명령으로 계산한다. 논문은 실제로 잰 지연 통계를 보고하지 않았다. rollout마다 이 분포에서 초기 상태 섭동을 하나 뽑아 그 자리에서 굴린다. 가중치는 표준 MPPI와 같다.
그다음 가중 rollout의 상태 편차와 제어 편차로 가중 최소제곱을 풀어 국소 되먹임 이득을 얻는다. 실행 명령은 MPPI의 피드포워드에
"실제 상태와 명목 rollout 상태의 차이"에 이득을 곱한 항을 더한 것이다. 유효 샘플 수가 문턱 아래로 떨어지면 되먹임을 믿지 않는
장치도 있다.

**결과.** UR5e 팔 실물로 좁은 통로를 지나는 과제를 방법마다 5번 했다. MPPI는 2번 충돌했고 CLIS-MPPI는 한 번도 충돌하지 않았다.
충돌하지 않은 시행만 평균하면 관절 위치 RMSE가 0.100 rad에서 0.017 rad로, 관절 속도 RMSE가 0.108 rad/s에서 0.011 rad/s로 줄었다.
계획 시간은 87.5 ms와 87.6 ms로 같다. 시행이 5번뿐이고 분산이나 유의성은 보고하지 않았다.

**travplan에 주는 의미.** travplan의 지연은 두 종류다. 스워브 plant의 1차 지연(0.2 s)은 `mppi_plant_lag`가 rollout 동역학 안에서
굴린다(TP-0150). TP-0032가 넣은 L0 지연(`--latency`, PR #234, 미병합)은 아직 Controller가 모른다. 이 지연은 센서에서 지도까지, 계획,
제어의 셋이다. `--latency 2 2 3`이면 셋을 에피소드마다 각각 0–2, 0–2, 0–3 스텝(한 스텝 0.1 s)에서 하나씩 뽑고, 그 에피소드 안에서는
일정하게 둔다. 고정 지연이 아니라 "모르지만 에피소드 안에서는 일정한" 지연이다. 스모크 한 판에서 이 지연을 켜면 12개 중 9개가
성공했다(짝 비교 전이라 판정이 아니다, TP-0169). 그 실패 셋이 제어 지연 탓인지부터 가려야 한다. 제어 지연만 켠 `--latency 0 0 3`
한 판이 TP-0170의 첫 단계다.

모델은 그다음에 고른다. 지연의 고전 기준선은 상태 예측기(predictor)다. 계획을 시작한 상태를, 이미 보냈지만 아직 바퀴에 닿지 않은
명령으로 명령이 걸릴 시각까지 굴린 뒤 거기서 최적화한다. Controller는 자기가 보낸 명령 기록을 알므로 이 부분은 확률이 아니라
결정적으로 굴린다. 남는 불확실성은 지연이 몇 스텝인가뿐이다. 지금 시뮬에서는 그 값이 에피소드 안에서 일정한 이산값(0–3)이다.
그래서 맞는 모델은 rollout마다 지연 d를 0–3에서 하나 뽑아 명령 기록(FIFO)을 d스텝 굴리는 혼합 분포다. CLIS-MPPI의 평균 0 가우시안
섭동은 이 경우에 맞지 않는다. 유지한 명령이 0이 아니면 어긋남의 평균도 0이 아니어서, 명목 상태를 어디 두느냐에 따라 치우침이 생긴다.
CLIS-MPPI가 맞는 경우는 지연이 매 스텝 흔들리는 경우다. 그런 지연은 지금 시뮬에 없으므로, 시험하려면 시뮬 기능부터 더해야 한다.
어느 쪽이든 rollout의 시작점만 바꾸므로 `LagSlipSwerveModel`처럼 모델 쪽에 넣고 최적화기(`mppi.py`)는 그대로 둔다. 되먹임 이득은
Controller 출력 단계라 `PlantAwareMPPIController` 같은 하위 클래스에 둔다.

![CLIS-MPPI Fig. 1](https://arxiv.org/html/2610.21239v1/Figures/delay.png)
*그림 — CLIS-MPPI (Fig. 1): i번째 계획 주기에서 계획을 시작한 상태와 제어가 실제로 걸리는 상태가 어긋나는 모습. 출처: [arXiv:2610.21239](https://arxiv.org/abs/2610.21239)*

![CLIS-MPPI Fig. 2](https://arxiv.org/html/2610.21239v1/Figures/Framework2.png)
*그림 — CLIS-MPPI (Fig. 2): 초기 상태 샘플, 가중 rollout, rollout 회귀로 얻은 되먹임 이득을 잇는 전체 흐름. 출처: [arXiv:2610.21239](https://arxiv.org/abs/2610.21239)*

<details markdown="1">
<summary>자세히: CLIS-MPPI의 초기 상태 샘플과 rollout 회귀 이득</summary>

**지연을 상태 오차로 바꾼다.** 지연 $\tau$ 동안 유지된 명령을 $u_{\text{hold}}$라 하면 위치 어긋남은 $\Delta q \approx u_{\text{hold}}\,\tau$이다.
$\tau$와 $u_{\text{hold}}$가 모두 흔들리므로 공분산은 두 몫의 합이다. 지연은 계획 시각과 적용 시각의 차이 $\tau_t = s_t^{\text{apply}} - s_t^{\text{plan}}$로 잰다.

$$ \Sigma_{\Delta q} \approx \mathbb E[\tau^2]\, \Sigma_{u,\text{hold}} + \sigma_\tau^2\, \mu_u \mu_u^\top $$

**초기 상태 샘플.** rollout $k$마다 시작 상태를 따로 뽑고, 비용과 가중치는 MPPI 그대로다(배경 0.2).

$$ x_t^{(k)} = x_t^{\text{ref}} + \delta^{(k)}, \quad \delta^{(k)} \sim \mathcal N(0, \Sigma_{\text{init}}), \qquad w^{(k)} \propto \exp\!\big(-S^{(k)}/\lambda\big) $$

**평균 0이라는 가정.** $\Delta q \approx u_{\text{hold}}\,\tau$의 평균은 $\mu_u\,\mathbb E[\tau]$로, 움직이는 동안에는 0이 아니다. 그래서 $x^{\text{ref}}$를
계획 시작 상태에 두면 섭동이 한쪽으로 치우친다. 알고 있는 명령 기록만큼은 먼저 결정적으로 굴려 $x^{\text{ref}}$를 옮기고, 남은 흔들림만 표본으로 퍼뜨리는 편이 맞다.

**rollout 회귀 이득.** 가중 평균으로 명목 상태 $\bar x$와 제어 $\bar u$를 구하고, 편차의 가중 공분산 $\Sigma_{ux}$, $\Sigma_{xx}$로 이득을 맞춘다.
$\alpha I$는 표본이 적을 때의 정칙화다.

$$ K_{t+j} = \Sigma_{ux,t+j}\big(\Sigma_{xx,t+j} + \alpha I\big)^{-1}, \qquad u_{\text{cmd}} = u_{\text{ff},t} + K_t\,(x_t - \bar x_t) $$

**travplan에 주는 것.** 이득은 미분이 아니라 표본 회귀라서 치명 셀 같은 비평활 비용에서도 정의된다. 아래 Feedback-MPPI와 갈리는 지점이다.

</details>

#### Feedback-MPPI: rollout을 미분해 되먹임 이득을 얻는다

**Feedback-MPPI(F-MPPI)는 MPPI 해가 초기 상태에 얼마나 민감한지를 rollout 미분으로 구해, 다음 풀이 전까지 쓰는 선형 되먹임 이득을 만든다**
([arXiv:2506.14855](https://arxiv.org/abs/2506.14855), RA-L 2026, Inria·UCL·IIT, [프로젝트·코드](https://feedback-mppi.github.io)).
경사 기반 MPC가 Riccati 이득을 주는 일을 샘플링 MPC에서 한다.

**동작 방식.** 중요도 가중치는 rollout 비용의 지수 함수이고, 비용은 초기 상태의 함수다. 그래서 가중 평균 제어를 초기 상태로 미분하면
"샘플 섭동, 가중치, 그 샘플의 비용 기울기와 가중 평균 기울기의 차이"를 곱해 더한 꼴이 된다. 비용 기울기는 JAX 자동 미분으로 rollout과
병렬로 계산한다. rollout은 국소적으로만 미분 가능하면 된다. 진자 예제에서 표본을 늘리면 이 이득이 무한 지평 LQR 이득에 다가갔고,
입력 포화가 걸리면 이득이 0으로 갔다. 제약은 비용으로만 들어가므로 이득은 제약을 보지 못한다.

**결과.** Jetson Orin NX를 실은 쿼드로터 실물에서 F-MPPI(풀이 50 Hz, 되먹임 200 Hz)가 MPPI(하드웨어 최대 66.7 Hz)보다 x RMSE를
0.048 m에서 0.017 m로, z RMSE를 0.038 m에서 0.027 m로 줄였다. Aliengo 4족은 MuJoCo 시뮬레이션뿐이다. F-MPPI 50 Hz가 MPPI 100 Hz와
비슷하고 80 Hz보다 낫다고 그림으로만 보고했다. 이득 계산은 Jetson에서 실행 시간을 40–70% 늘린다.

**travplan에 주는 의미.** travplan MPPI는 스텝당 약 10 ms라 이미 제어 주기마다 다시 푼다. 그래서 "풀이 사이를 메운다"는 원래 목적은
작다. 쓸모는 CLIS-MPPI와 같은 자리, 곧 지연이 있을 때 실제 상태와 명목 rollout의 차이를 되먹임하는 항이다. 두 방법은 이득을 얻는
방식이 다르다. CLIS-MPPI는 가중 공분산 회귀로, F-MPPI는 미분으로 얻는다. travplan 비용에는 치명 셀과 이진 충돌처럼 기울기가 0이거나
정의되지 않는 항이 많으므로 회귀 쪽을 먼저 쓴다. Orin 이식에서 MPPI 주기가 길어지면 이 절을 다시 본다.

![Feedback-MPPI Fig. 4](https://arxiv.org/html/2506.14855v3/fig_panel_fmppi.png)
*그림 — Feedback-MPPI (Fig. 4): 쿼드로터 실물의 x–z 궤적, 연속 촬영, 로터 속도를 F-MPPI와 MPPI로 비교했다. 출처: [arXiv:2506.14855](https://arxiv.org/abs/2506.14855)*

<details markdown="1">
<summary>자세히: Feedback-MPPI의 이득 유도</summary>

**가중 평균을 미분한다.** 제어를 직접 샘플할 때 해는 $u^\star = \sum_k \omega_k v_k$이고 $\omega_k \propto \exp(-J_k/\lambda)$이다.
$\sum_k \omega_k = 1$이므로 가중치의 미분은 기울기에서 가중 평균을 뺀 꼴이 된다.

$$ \frac{\partial u^\star}{\partial x_0} = -\frac{1}{\lambda} \sum_k \omega_k\, v_k \Big(\frac{\partial J_k}{\partial x_0} - \sum_j \omega_j \frac{\partial J_j}{\partial x_0}\Big)^{\!\top} $$

정책이 파라미터 $\theta$로 표현되면(스플라인 등) $v_k$ 자리에 $\frac{\partial \pi}{\partial \theta}\Delta\theta_k$가 들어가고, 정책이 상태에 직접 의존하는 몫 $\frac{\partial \pi}{\partial x_0}$이 더해진다.
실행은 $u = u^\star + F\,(x - x_{\text{set}})$이고, 설정점은 $x_0$와 $x_1$ 사이를 보간한다.
논문은 $v_k$ 자리에 명목에서의 섭동 $\Delta u_0^k$를 쓴다. 논문 Eq. 13은 앞의 −가 없다. 직접 미분하면 −가 나온다. 구현을 옮길 때는 부호를 확인한다.

**travplan에 주는 것.** 기울기 $\partial J_k / \partial x_0$가 필요하다. travplan의 `CostTerm`은 TravMap 조회와 문턱 함수가 많아 이 값이
거의 0이다. 그래서 그대로는 쓰지 않는다.

</details>

#### VF-MPPI: 지도 cost 대신 하위 RL 추종기의 가치 함수를 MPPI 비용으로 쓴다

**이 연구는 MPPI식 상위 계획기가 경유점을 내고 사전학습한 RL 추종기가 따라가게 하면서, 비용 지도 대신 그 추종기의 가치 함수를 경유점별 비용으로 쓴다**
([arXiv:2610.38731](https://arxiv.org/abs/2610.38731), 2026-10, CMU, Alavilli·Song·Shi·Schneider). 학회와 코드 공개는 확인하지 못했다.
==지형의 비용은 지형만의 값이 아니라 그 지형을 지나는 제어기에 달렸다는 것이 출발점이다.==

**동작 방식.** PPO로 경유점 추종 정책을 학습한다. 입력은 다음 경유점 셋, 속도, 앞쪽 6 × 6 m 고도 지도(3 × 3으로 축소)다. 보상은 진행에 상을 주고 손상, 수직 가속, 수직 jerk에 벌을 준다.
경유점 하나를 따라가는 과제로 critic을 따로 학습하고, 몬테카를로 수익으로 값 크기를 다시 맞춘다. 계획기는 표본 100개를 운동학 자전거 모델로 굴리고 40 m 지평 안의 경유점마다 목표 거리와 음의 가치를 더한다.
온라인 변형은 2초마다 재생 버퍼로 critic을 100 epoch 다시 맞춘다.

**결과.** BeamNG의 Johnson Valley에서 처음 보는 출발점·목표 64쌍을 50초 안에 가게 했다. 시뮬레이션뿐이고 실물은 앞으로의 일로 남겼다.

| 지표 (64회) | 기준 MPPI | VF-MPPI | 온라인 적응 |
|---|---|---|---|
| 성공 | 35 (55 %) | 55 (86 %) | 52 (81 %) |
| 멈춤 | 28 | 7 | 6 |
| 시간 초과 | 1 | 2 | 6 |

표의 온라인 적응 52회를 본문은 54회로 적어 원문 안에서 어긋난다. 어느 쪽이든 온라인 적응의 성공 수는 적응 없는 판보다 적다. 결론 절은 처음 보는 지형에서 강건성이 나아졌다고 쓰지만, 수직 jerk와 가속이 줄어든 대신 경로가 길어져 시간 초과가 2회에서 6회로 늘었다.
기준 MPPI는 목표와 pitch 비용만 쓰고 전복 비용을 뺐으므로 약한 기준선이다. 입력 고도 지도는 시뮬레이터 깊이에서 만들어 모르는 칸이 없다.

**travplan에 주는 의미.** 방향은 맞지만 그대로 들이지는 않는다. travplan은 plant 레벨 3의 시간 초과(curb_ramp 86/90)를 설계 한계로 정리했다. 그 판단의 기준이 "이 Controller로 지날 수 있는가"이므로, 비용이 제어기에 달렸다는 관점이 그대로 들어맞는다.
다만 지금의 `mppi_plant_lag`에는 가치 함수를 줄 RL 추종기가 없다. 가림이 있는 지도에서 치명 셀을 가치 함수로 대신할 근거도 이 논문에 없다. 저자도 장애물에는 치명 비용을 따로 붙이겠다고 적었다.
학습 Controller를 다시 다룰 때 치명 항은 그대로 두고 `CostTerm` 하나를 더하는 형태로 시험한다.

![VF-MPPI Fig. 1](https://arxiv.org/html/2610.38731v1/figures/algorithm_figure.png)
*그림 — VF-MPPI (Fig. 1): RL로 정책과 가치 함수를 학습하고, MPPI가 후보 궤적을 목표 진행과 음의 가치로 평가한다. 실행 경험으로 가치 함수를 온라인으로 고칠 수 있다. 출처: [arXiv:2610.38731](https://arxiv.org/abs/2610.38731)*

![VF-MPPI Fig. 2](https://arxiv.org/html/2610.38731v1/figures/trajs_comparison.png)
*그림 — VF-MPPI (Fig. 2): 처음 보는 경로에서 기준 MPPI, VF-MPPI, 온라인 적응을 비교했다. 기준 MPPI는 직선에 가까이 가다 (A)(B)(E)에서 멈추고, 온라인 적응은 (D)에서 시간을 넘긴다. 출처: [arXiv:2610.38731](https://arxiv.org/abs/2610.38731)*

<details markdown="1">
<summary>자세히: VF-MPPI의 경유점 비용</summary>

**비용.** 후보 궤적의 경유점 $w_i$마다 목표 거리와 음의 가치를 더한다. 관측 $o_i$는 속도와 경유점 간격을 고정하고 그 자리의 고도 조각만 바꿔 만든다. 그래서 후보 사이의 차이는 지형에서만 나온다.

$$ c(w_i, o_i) = \lambda_{\text{goal}} \lVert w_i - g \rVert_2 + \lambda_{\text{res}}\, \alpha_i \left(-V_{\text{ppo}}(o_i)\right) $$

$\alpha_i$는 목표가 지평 40 m 안에 들어오면 0이 된다. 목표 바로 앞에서 가치 항이 도착을 막지 못하게 하려는 장치다. 값은 $\lambda_{\text{goal}} = 10^{-3}$, $\lambda_{\text{res}} = 1$이다.

**travplan에 주는 것.** 값을 고정한 관측으로 critic을 지형 함수처럼 쓰는 절차는 `CostTerm` 안에서 그대로 재현할 수 있다. 속도를 고정했으므로 "빠르게 지날 때만 위험한 지형"은 이 비용으로 드러나지 않는다.

</details>

#### Laguerre-MPPI: 제어열을 Laguerre 기저 몇 개의 계수로 뽑는다

**Laguerre-MPPI는 입력 채널마다 제어열을 이산 Laguerre 기저 $N$개 가운데 고른 $d$개의 계수로 표현하고, MPPI가 그 계수만 뽑는다**
([arXiv:2611.24106](https://arxiv.org/abs/2611.24106), 2026-11, Keio University·Mazda). 탐색 차원이 $mT$에서 $md$로 줄어 지평을 늘려도 표본이 덜 성기고, 기저가 매끄러워 입력 떨림이 준다.
코드 공개는 확인하지 못했다.

**동작 방식.** 계수를 가우시안으로 뽑아 중요도 가중으로 평균을 갱신한다. 첫 입력을 적용한 뒤 계수를 한 칸 밀고, 최소제곱으로 기저에 다시 투영한다. $N = T$이고 기저를 모두 고르고 계수 공분산이 조건을 만족하면 원래 MPPI가 된다(정리 3).
결과는 시뮬레이션뿐이고 비교 대상은 MPPI 하나다(SMPPI·LP-MPPI와는 비교하지 않았다). 2D 이중 적분기 장애물 회피(표본 30, 지평 10, 50 seed)에서 상대 입력 변화가 1.354에서 0.837로 약 38 % 줄었고, 도착 시간은 3.93 s와 3.89 s로 비슷했다.
1D 계단 응답(표본 1000)에서는 지평 20까지 둘이 비슷하고, 그보다 길면 MPPI는 크게 나빠지는 동안 Laguerre-MPPI는 조금만 나빠졌다. 기저 조합에 따라 폐루프가 불안정해질 수 있다. 진동자 예제에서 기저 10조합 가운데 3조합의 스펙트럼 반경이 1을 넘었다(표 IV).

**travplan에 주는 의미.** travplan MPPI는 지평 40스텝 × 3채널 = 120차원을 표본 768개로 뽑는다. 매끄러움은 이미 AR(1) 잡음(ρ = 0.7)과 `SmoothMPPIController`(적분 잡음, RMS jerk −28 %, TP-0021)가 준다.
그래서 매끄러움 때문에 바꿀 이유는 없다. 쓸모는 표본 수를 줄여야 할 때다. Orin 이식에서 표본을 줄이면 120차원 공간이 성겨지는데, 채널마다 기저 4–5개면 12–15차원이 된다.
평균 갱신이 선형이라 잡음을 기저의 선형 결합으로 만드는 것만으로 대부분이 구현된다. SMPPI처럼 잡음 생성만 바꾸는 하위 클래스이고 `mppi.py`는 그대로 둔다. 남는 차이는 한 칸 민 평균을 기저로 다시 투영하는 단계다.
기저 선택이 폐루프 안정에 영향을 준다는 결과가 있으므로, 표본을 줄이는 시험은 기저 조합 몇 개를 1층 스모크로 함께 돌린다.

![Laguerre-MPPI Fig. 2](https://arxiv.org/html/2611.24106v1/MPPI_vs_LMPPI.png)
*그림 — Laguerre-MPPI (Fig. 2): MPPI는 시각마다 입력을 따로 뽑고(위), Laguerre-MPPI는 기저 계수 d개를 뽑아 기저 함수의 합으로 매끄러운 입력열을 만든다(아래). 출처: [arXiv:2611.24106](https://arxiv.org/abs/2611.24106)*

#### 탐색 분산이 곧 되먹임 이득이다: SS-MPPI와 MPPI의 반전역 수렴

**웜 스타트 MPPI에서 탐색 공분산 $\Sigma$는 해의 질만이 아니라 폐루프 되먹임 이득을 정한다**([arXiv:2611.19252](https://arxiv.org/abs/2611.19252), 2026-11, Waseda University·Nagoya University, Ito·Honda·Wasa).
그래서 개루프가 불안정한 시스템에서는 탐색이 작으면 폐루프가 불안정해진다. 저자들은 안정화에 필요한 앞쪽 블록을 표본 없이 푸는 SS-MPPI를 제안했다. 코드 공개는 확인하지 못했다.

**동작 방식.** 표본이 무한한 LQ 문제에서 평균 갱신은 직전 해를 최적해 $U^\star(x_t)$ 쪽으로 $(I - \Gamma)$만큼만 옮긴다.

$$ \mu_{t|t} = \mu_{t|t-1} + (I - \Gamma)\big(U^\star(x_t) - \mu_{t|t-1}\big), \qquad \Gamma = (I + \alpha \Sigma M)^{-1} $$

$\Sigma$가 작으면 $(I - \Gamma)$도 작아 되먹임이 약하다. 정리 2는 $\rho(A) > 1$이면 작은 $\Sigma$에서 폐루프가 불안정하고, 큰 $\Sigma$에서 안정함을 보인다.
SS-MPPI는 제어열을 선형화로 미리 고른 안정화 부분공간(앞쪽 $k_b$ 블록)과 나머지로 나눈다. 앞쪽은 최소화로 계산하고, 나머지만 표본으로 탐색한다. 종단 가중은 DARE 해다.
거꾸로 선 진자(시뮬, 10 seed)에서 MPPI는 $\sigma^2 \le 0.032$이면 모든 seed에서 넘어졌고, SS-MPPI(표본 256)는 시험한 모든 값에서 넘어지지 않았다.
Genesis의 Unitree Go2 보행(0.5 m/s, 12 s, 5 seed, 표 1)에서 표본 16일 때 SS-MPPI는 4.77 m를 가고 최대 pitch 5.0°였다. MPPI는 2.56 m·10.4°, CoVO-MPC는 2.56 m·9.3°다.
종단 가중을 뺀 MPPI는 표본 1024에서도 2.12 m에 pitch 22.3°로 앞으로 고꾸라졌다. 대가는 계산이다. SS-MPPI는 표본 16에서도 스텝당 rollout 257개를 쓴다. 실물 실험은 없다.

**MPPI의 반전역 수렴**([arXiv:2611.26406](https://arxiv.org/abs/2611.26406), 2026-11, TU Munich·MCML)은 같은 손잡이를 이론으로 다뤘다. 전역 최솟값이 하나인 비볼록·비평활 함수에서,
역온도 $\alpha$(travplan의 $1/\lambda$)가 충분히 크면 평균장 MPPI 갱신이 최솟값 둘레의 공에서 수축 사상이 된다. 대신 유한 표본 반복이 그 공 안에 머문다고 보장하는 표본 수의 상한(충분 조건)이 $e^{\gamma\alpha}$에 비례해 커진다. $\gamma$는 상수를 키우는 대가로 얼마든지 작게 잡을 수 있다.
수치 실험은 없다.

**travplan에 주는 의미.** 두 편 모두 잡음 크기와 온도가 해의 질만이 아니라 폐루프 안정과 필요한 표본 수를 함께 정한다고 말한다.
SS-MPPI는 travplan에 맞지 않는다. 계산하는 블록은 표본마다 최소제곱 잔차의 Gauss–Newton 단계라, 잔차 꼴의 비용, 그 Jacobian, DARE 종단 가중이 필요하다. travplan의 치명·이진 `CostTerm`에는 셋 다 없다.
또 운동학 plant는 적분기라 정리 2의 불안정 조건($\rho(A) > 1$)에도 들지 않는다. 가져올 것은 두 점검이다.
- **온도는 표본 수와 함께 바꾼다.** `temperature`(0.5)를 낮추면 해는 최솟값에 가까워지지만, 그 수렴을 보장하는 표본 수의 상한이 지수로 커진다. 온도를 바꾸는 시험은 표본 768개와 줄인 표본(Orin 판)을 함께 돌린다.
- **표본이 적을 때 앞쪽을 결정적으로 푼다.** SS-MPPI의 표본 16 결과는 "앞쪽은 계산하고 나머지만 뽑는다"가 표본이 적을 때 쓸모 있다는 근거다.
  travplan MPPI의 참조 추종 표본(Tracker가 만든 제어열)이 표본 없이 넣는 좋은 후보라는 점에서 비슷한 역할을 한다. Orin 판에서 표본을 줄일 때 이 표본의 비중을 먼저 본다.

![SS-MPPI Fig. 3](https://arxiv.org/html/2611.19252v1/fig3.png)
*그림 — SS-MPPI (Fig. 3): Go2를 0.5 m/s로 걷게 했다. 왼쪽은 seed 0을 2 s마다 찍은 모습(σ² = 1, 표본 1024), 오른쪽은 분산에 따른 12 s 이동 거리이고 pitch가 10°를 넘으면 속이 빈 점이다. 출처: [arXiv:2611.19252](https://arxiv.org/abs/2611.19252)*

### B.5 Controller 쪽 참고: 학습 prior를 MPPI에 넣는 법과 SMPPI

> MPPI는 2026-09-25에 Controller로 분리되어 개발 계획에서 빠졌다. 이 절은 Controller를 손볼 때 볼 기록이다.

**ProxPI**([arXiv:2609.00941](https://arxiv.org/abs/2609.00941)) — 학습 prior를 MPPI에 넣을 때, 샘플링 분포의 **평균을 prior로
옮기면** prior가 틀린 경우 최적화기의 보정이 매번 버려져 성능이 떨어진다고 지적한다. 대신 prior를 **부드러운 근접 비용 항으로만**
넣으라고 제안한다. 그러면 prior가 틀려도 다른 비용 항(예: traversability)이 해를 바로잡을 수 있다. 실제 로봇과 시뮬레이션에서
검증했다.

![ProxPI Fig. 2](https://arxiv.org/html/2609.00941v1/fig_ood_grid.png)
*그림 — ProxPI (Fig. 2): prior가 틀릴 때 기본 MPPI / 워밍스타트 / ProxPI의 행동 비교(5개 로봇). 출처: [arXiv:2609.00941](https://arxiv.org/abs/2609.00941)*

<details markdown="1">
<summary>자세히: ProxPI의 방법과 수식</summary>

**두 가지 prior 주입 방식.** 학습 prior가 제어열 $U_p$를 줄 때, 샘플링 분포를 prior로 옮기는 워밍스타트와, 샘플링은 그대로 두고 비용에 근접 항을 더하는
ProxPI가 있다.

$$ \text{워밍스타트: } q_w(V) = \mathcal{N}(U_p, \Sigma), \qquad \text{ProxPI: } S'(V) = S(V) + \alpha \lVert V - U_p \rVert^2 $$

ProxPI의 목표 분포는 MPPI 우도와 "평균 $U_p$, 공분산 $\tfrac{\lambda}{2\alpha} I$"인 가우시안 prior의 곱이다. 둘 다 같은 중심을 쓰지만 폭이 다르다.

$$ p'(V) \propto \exp\!\big(-S(V)/\lambda\big)\, \exp\!\big(-\tfrac{\alpha}{\lambda} \lVert V - U_p \rVert^2\big)\, p_0(V) $$

**왜 ProxPI가 나은가.** 과제 비용을 국소 2차식 $S \approx S(U^*) + \tfrac12 \lVert V - U^* \rVert_H^2$로 근사하면, 반복 갱신은 과제 최적 $U^*$와 prior $U_p$ 사이의
고정점으로 수렴한다.

$$ U^\dagger = (H + 2\alpha I)^{-1}\big(H U^* + 2\alpha U_p\big), \qquad U_{j+1} - U^\dagger = A_\alpha\, (U_j - U^\dagger) $$

ProxPI는 이전 해 $U_j$를 중심으로 샘플링하므로 **보정이 반복마다 쌓인다.** 워밍스타트는 매번 $U_p$로 중심을 되돌려 이 보정을 버린다. 또 prior가 목표
분포에서 멀면 가중치가 몇 샘플에 몰려(유효 샘플 수 감소, $\chi^2$ 발산으로 측정) 추정이 흔들린다.

**travplan에 주는 것.** `MPPIController`는 Planner 경로를 `ReferenceCost`(비용)로 받고, 샘플의 30%만 경로 추종 제어열 주변에서 뽑는다. ProxPI 분석대로라면
이 30% 혼합보다 비용 항만 쓰는 편이 prior가 틀릴 때 더 안전할 수 있다. Controller 튜닝 때 비교할 항목이다.

</details>

travplan의 `MPPIController`는 이미 이 방향에 가깝다. Planner의 경로를 **`ReferenceCost`라는 비용 항**으로 받고, 샘플의 30%만 그
경로를 따라가는 제어열 주변에서 뽑는다(평균을 통째로 옮기지 않는다). ProxPI 형태의 비용 항은 다음처럼 쓸 수 있다.

```python
# control/mppi/costs.py::CostTerm 인터페이스 예시 (ProxPI 스타일)
class ProximityCost:
    """Planner 경로에서 멀어질수록 비용을 준다. 샘플링 평균은 건드리지 않으므로,
    경로가 틀려도 TraversabilityCost 같은 다른 항이 해를 되돌릴 수 있다."""
    def __call__(self, ctx):
        xy = ctx.poses[:, 1:, :2]                                   # [K, T, 2]
        d = torch.cdist(xy.reshape(-1, 2), ctx.ref_xy).min(-1).values
        return weight * d.reshape(xy.shape[:2]).pow(2).sum(-1)       # [K]
```

**Self-Supervised MPC Initialization**([arXiv:2408.03394](https://arxiv.org/abs/2408.03394))은 MPC의 초기해(워밍스타트)를 학습한다.
결정론적 MPC에서 21.6%·34.1% 개선을, 샘플링 MPC에서 안전 +100%, 경로 효율 +12.8%, 조향 매끄러움 +7.2%를 보고했다.
**π-MPPI**([arXiv:2504.10962](https://arxiv.org/abs/2504.10962))는 이름과 달리 워밍스타트 학습이 아니다. MPPI 샘플마다 QP 투영
필터를 걸어 제어의 크기와 도함수 한계를 보장하는 방법이고(고정익 비행체), 학습은 그 QP 풀이기의 초기값에만 쓴다. 두 연구 모두 검증은
시뮬레이션뿐이다.

![π-MPPI Fig. 1](https://arxiv.org/html/2504.10962v2/NN_block_diagram.png)
*그림 — π-MPPI (Fig. 1): QP 투영 필터의 초기값을 예측하는 네트워크(MLP + 최적화 반복을 풀어 놓은 구조). 출처: [arXiv:2504.10962](https://arxiv.org/abs/2504.10962)*

![Self-Supervised MPC Init Fig. 1](https://arxiv.org/html/2408.03394v3/images/general_framework.png)
*그림 — Self-Supervised MPC Init (Fig. 1): 전문가 MPC 데모로 1차 학습 → 자기지도로 2차 개선하는 2단계 학습. 출처: [arXiv:2408.03394](https://arxiv.org/abs/2408.03394)*

<details markdown="1">
<summary>자세히: π-MPPI의 방법과 수식</summary>

**목표: 제어 도함수의 상한을 보장하는 MPPI.** 고정익 비행체(FWV)처럼 제어가 떨리면 안 되는 시스템에서, 사후 평활화는 도함수 한계를 보장하지 못한다.
π-MPPI는 **샘플 하나하나를 projection filter로 최소한만 고쳐** 크기와 고차 도함수 한계를 만족시킨 뒤 MPPI 평균을 낸다.

$$ \min_{\bar\nu^m} \tfrac12 \lVert \nu^m - \bar\nu^m \rVert^2 \quad \text{s.t.}\quad {}^{(j)}\bar\nu_0^m = {}^{(j)}u_{\text{init}},\qquad {}^{(j)}u_{\min} \le {}^{(j)}\bar\nu^m \le {}^{(j)}u_{\max} $$

유한 차분으로 쓰면 등식·부등식 제약이 있는 QP다($A \bar\nu = b$, $G\bar\nu - h - \zeta = 0$, $\zeta \ge 0$). 필터가 비선형이므로 걸러진 샘플의 평균·공분산을 다시 추정해
가중치를 계산하고, 평균을 낸 뒤 다시 한 번 필터를 적용해 결과도 한계 안에 둔다.

**학습하는 것.** 이 QP 풀이기의 **초기값**을 신경망이 예측해 수렴을 빠르게 한다. MPPI 자체의 워밍스타트가 아니다.

**travplan에 주는 것.** travplan은 스워브 한계를 `SwerveModel.clamp_accel`로 굴리는 도중에 적용한다(투영이 아니라 클램프). 가속의 도함수(jerk) 한계까지
보장해야 할 때 참고한다.

</details>

<details markdown="1">
<summary>자세히: Self-Supervised MPC Initialization의 방법과 수식</summary>

**목표.** MPC 풀이기에 좋은 **초기해**를 주는 정책을 학습해 최적화 시간을 줄인다. 이전 해를 옮겨 쓰는 방식은 상태가 급변하면 실패하고, 순수 모방은
계산 시간을 직접 줄이지 못한다.

**2단계 학습.**
1. 오프라인 BC: 초기해 없이(0 벡터) 충분히 반복한 전문가 MPC의 (상태, 제어열) 쌍으로 MLP를 학습한다(MSE).
2. 온라인 미세조정: RL로 **MPC 계산 시간을 직접 줄이는** 방향으로 조정하고, DAgger(배경 0.12)로 정책이 실제로 도달한 상태를 데이터에 더해 분포 이동을 줄인다.

**결과.** 결정론적 MPC(F1 트랙 경로 추종)에서 최적화 21.6% 단축, 추종 정확도 34.1% 향상. 샘플링 MPC(장애물 많은 내비)에서 안전 100% 향상, 경로 효율
12.8%, 조향 부드러움 7.2% 개선.

**travplan에 주는 것.** MPPI 워밍스타트를 학습하는 방법이자, Planner D에 DAgger를 적용하는 구체적인 절차의 참고다.

</details>

#### Smooth MPPI(SMPPI): 노이즈를 변화율에 더한다

```
표준 MPPI                               SMPPI (input lifting)
u_k = u_nom_k + ε_k                     v_k = v_nom_k + ε_k       (ε: 독립 노이즈)
(ε_k가 스텝마다 독립 → 제어가 들쭉날쭉)     u_k = u_{k-1} + v_k·dt    (적분 → 매끄러움)
```

표준 MPPI는 스텝마다 독립인 노이즈를 제어값에 바로 더하므로 제어열이 떨리기 쉽다. **Smooth MPPI**([arXiv:2112.09988](https://arxiv.org/abs/2112.09988))는
노이즈를 제어의 **변화율**에 더하고 적분해 제어를 만든다. 랜덤 워크가 개별 잡음보다 매끄러운 것과 같은 원리로, 비용 항을 튜닝하지 않고도
구조적으로 매끄러운 제어를 얻는다. MPPI의 정보이론적 유도는 그대로 유지된다.

<details markdown="1">
<summary>자세히: Smooth MPPI의 방법과 수식</summary>

**MPPI의 정보이론적 틀.** 제어 평균 $U$ 주변의 샘플 분포 $q(V)$와 무제어 분포 $p(V)$를 두고, 자유 에너지로 최적 분포 $q^\star$를 정의한다(배경 0.2).

$$ q^\star(V) = \frac{1}{\eta} \exp\!\Big(-\frac{1}{\lambda} S(V)\Big)\, p(V) $$

**문제.** 원래 MPPI의 제어 비용 항은 "이전 반복과 현재 반복의 제어 차이"만 줄인다. 시간 축 방향의 떨림(chattering)은 비용에 없고, 임의로 비용을 더하면
MPPI의 유도(중요도 샘플링으로 제어 비용이 정해지는 구조)가 깨진다.

**input lifting.** 제어 공간과 행동 공간을 나눈다. 노이즈는 **한 차수 높은 공간**(제어의 변화율)에서 뽑고, 적분해 행동 열 $A$를 만든다. 노이즈 분산은
입력 변화율의 물리적 한계에 맞춘다. 그러면 MPPI 유도를 그대로 지키면서 행동의 변화율에 비용을 걸 수 있다.

$$ a_t = a_{t-1} + u_t\, \Delta t, \qquad u_t = \bar u_t + \epsilon_t,\ \ \epsilon_t \sim \mathcal{N}(0, \Sigma) $$

**travplan 적용.** travplan은 비용 항(`ControlCost`)은 그대로 두고 노이즈 생성만 이 방식으로 바꿨다(`SmoothMPPIController`, 배경 0.2).

</details>

**travplan 실험(TP-0016, `scripts/exp_smppi.py`, 4 시나리오 × 3 seed, `results/exp_smppi.txt`).** SMPPI의 세 요소 가운데 변화율 비용과
가중평균의 매끄러움 보존은 travplan MPPI에 이미 있었다. 남은 차이는 "노이즈를 변화율 공간에서 뽑아 적분한다" 하나라서, 노이즈 생성만 바꾼
서브클래스로 비교했다(아래 이름은 당시 이름이고, `mppi3d`는 지금의 `mppi`다).

| 변형 | 성공 | 도달시간(s) | gt_cost | max pitch(°) | RMS jerk | 계획 ms |
|---|---|---|---|---|---|---|
| mppi3d (AR(1) ρ=0.7) | 12/12 | 15.5 | 0.024 | 4.3 | 6.7 | 5.1 |
| ar09 (AR(1) ρ=0.9) | 12/12 | 12.2 | 0.030 | 4.1 | 6.1 | 5.1 |
| **smppi_lite (적분 노이즈)** | 12/12 | 14.1 | **0.023** | 4.1 | **4.8** | 4.7 |

적분 노이즈는 **RMS jerk를 28% 줄였고, 12개 에피소드 모두에서 개선**됐다. 안전 지표(gt_cost, pitch)는 그대로이고 도달시간은 9% 짧아졌다.
ρ=0.9는 더 빠르지만 gt_cost가 25% 나빠진다(지형을 덜 피한다). 결론은 ==**비용 항은 그대로 두고 노이즈 모델만 바꾸면 된다**==는 것이다.

이를 `SmoothMPPIController`(`control/mppi/smooth.py`, TP-0021)로 정식 추가했다. 전체 벤치마크(`results/tp0021.log`, 분리 전 이름 기준)는
다음과 같다.

| 스택(당시 이름) | 성공 | 도달시간(s) | gt_cost | RMS jerk | 계획 ms |
|---|---|---|---|---|---|
| mppi3d | 12/12 | 15.5 | 0.024 | 6.7 | 5.1 |
| **mppi3d_smooth** | 12/12 | 14.1 | 0.023 | **4.8** | 4.8 |
| hybrid | 12/12 | 12.9 | 0.026 | 7.2 | 8.6 |
| **hybrid_smooth** | 12/12 | 13.3 | 0.025 | **5.2** | 7.9 |
| learned(참고) | 5/12 | 16.7 | 0.039 | 7.0 | 0.5 |

hybrid에서도 jerk가 28% 줄고 도달시간은 3% 늘었다. 기본 Controller는 바꾸지 않았다. Planner D도 같은 "변화율 공간"에서 궤적을 생성한다.

### E.11 최적 수송으로 샘플을 옮기는 최적화기: MPOT와 OT-MPC (TP-0130)

**MPOT(Motion Planning via Optimal Transport)와 OT-MPC는 MPPI처럼 비용만 계산해 해를 고치지만, 샘플을 가중 평균 하나로 합치지
않는다.** 엔트로피 정규화 최적 수송(OT, optimal transport)으로 샘플과 이동 후보를 짝지어 샘플마다 따로 옮긴다. ==MPOT는 Controller가
아니라, 시작점에서 목표까지 궤적 묶음을 수렴할 때까지 다듬는 오프라인 최적화기다.== 샘플 기반 MPC의 갱신 자체를 OT로 바꾼 것은
다른 연구실의 OT-MPC다. 두 방법 모두 2차원 지상 이동에서 MPPI보다 낫다는 유의한 근거는 아직 없다. travplan은 이 계열을 들이기 전에,
MPPI 계열이 멈춘 장면에 개선 여지가 있는지부터 쟀다. 미리 정한 기준을 넘지 못해 MPOT 변형은 만들지 않았다(TP-0130, MPC 문서 M.3.20).

| 항목 | MPOT | OT-MPC | travplan `MPPIController` |
|---|---|---|---|
| 쓰임 | 오프라인 배치 계획. 수렴까지 Sinkhorn Step 40–70번 | receding horizon MPC | receding horizon MPC, 0.1 s 주기 |
| 최적화하는 것 | 궤적의 상태 웨이포인트(위치와 속도) | 제어열 입자 8–50개 | 제어열 하나(샘플 768개의 가중 평균) |
| OT가 짝짓는 것 | 웨이포인트와 회전한 정다포체의 꼭짓점 | 입자와 비용으로 가중한 제안 | 쓰지 않는다 |
| 비용이 들어가는 자리 | 수송 비용 행렬(웨이포인트마다) | 제안 쪽 주변분포(rollout 전체) | 지수 가중치(rollout 전체) |
| 동역학 | 등속 GP(Gaussian process) 사전분포를 비용으로 | 모델 rollout | 스워브 rollout 모델 |
| 근거 | NeurIPS 2023, 시뮬레이션, MPPI 비교 없음 | arXiv v1(2026-05), 시뮬레이션, 코드 미공개 | 이 저장소의 벤치마크 |

#### MPOT: 웨이포인트를 정다포체 꼭짓점 쪽으로 수송한다

MPOT([arXiv:2309.15970](https://arxiv.org/abs/2309.15970), NeurIPS 2023)는 기울기 없이 궤적 묶음을 한꺼번에 다듬는 배치 궤적
최적화기다. 시작점에서 목표까지 수렴할 때까지 돌린 뒤, 비용이 가장 낮은 궤적을 실행하거나 충돌 없는 궤적을 모두 학습 데이터로
저장한다. RTX 3080 Ti에서 2차원 질점은 0.4 s, 7자유도 Panda 팔은 0.8 s가 걸렸다. 비교 대상에 MPPI는 없다. 가장 가까운 것은
MPPI식 가중 평균으로 갱신하는 SGPMP(Stochastic Gaussian Process Motion Planning)다. 질점에서 둘의 성공률은 비슷했고, 차이는 계획
시간(0.4 s 대 6.5 s)이었다. 논문과 코드, 프로젝트 페이지 어디에도 receding horizon 실행이나 동적 장애물, 실물 실험은 없다.

궤적 $N_p$개의 웨이포인트 $T$개를 점 $N = N_p T$개로 펼치고, 반복마다 Sinkhorn Step 한 번으로 모든 점을 함께 옮긴다. 웨이포인트는
위치와 속도를 이어 붙인 1차 상태다. 점마다 무작위로 회전한 정다포체(regular polytope)를 하나씩 놓고, 그 꼭짓점 $m$개를 이동 후보로
쓴다. 정다포체는 simplex, orthoplex, cube 가운데 하나다. 꼭짓점 방향의 탐침점 $h$개에서 비용을 평균해 $N \times m$ 비용 행렬을 만든다.
이 행렬로 주변분포가 균등한 엔트로피 OT를 풀고, 각 점을 OT 계획이 정한 꼭짓점들의 무게중심으로 옮긴다. 그래서 이동은 늘 정다포체
안에 머문다(명시적 신뢰 영역). 실험에서는 반경을 스텝마다 일정 비율로 줄였다. 매끄러움과 동역학은 등속 GP 사전분포의 전이 비용으로만
들어온다. 충돌은 점유 격자를 조회한 비용으로만 들어오고, 기울기는 필요 없다.

**원형 그대로는 travplan Controller에 맞지 않는다.** travplan의 `CostTerm`은 rollout 전체를 보고 샘플마다 비용 하나(`[K]`)를 낸다.
어느 스텝이든 치명 셀을 밟으면 주는 벌점, 시간축 CVaR(배경 0.3), 끝점 진행이 그렇다. 이 항들은 스텝별로 나뉘지 않는데, MPOT는
웨이포인트와 꼭짓점마다 비용(`[N, m]`)을 요구한다. 또 MPOT는 홀로노믹 상태 웨이포인트를 직접 옮기므로 rollout을 하지 않는다. 그래서
제어열을 rollout할 때만 작동하는 세 가지를 모두 건너뛴다.

- 스워브 rollout 모델의 속도·가속 한계
- 잔차 GP의 평균을 넣은 rollout(TP-0120, `mppi_ccgpm`)
- 계획 중인 rollout 모델 계층. TP-0124의 기구학·동역학·학습 층, TP-0125의 메쉬 시뮬레이터, TP-0126의 학습 FDM(forward dynamics
  model)이다.

맞는 형태는 제어열 판이다. 입자를 40×3 제어열로 두고, OT의 점을 그 제어열의 twist 매듭점 8개로 둔다. 매듭점마다 MPPI 노이즈 크기로
늘인 3-orthoplex를 놓고, 매듭점 하나를 꼭짓점 쪽으로 옮긴 제어열을 통째로 rollout해 비용을 매긴다. 그러면 `CostTerm`과 rollout 모델,
확률 제약을 그대로 물려받는다. SMPPI처럼 `mppi.py`를 고치지 않는 MPPI 갈래 안의 변형이 된다. 수식은 아래 토글에 있다.

![MPOT Fig. 2](https://arxiv.org/html/2309.15970v2/method.png)
*그림 — MPOT (Fig. 2): Sinkhorn Step 한 번. 웨이포인트(남색 점)마다 무작위로 회전한 2-cube의 꼭짓점(초록)과 그 방향의 탐침점(빨강)을 둔다. 회색 숫자는 방향마다 탐침점 비용의 평균이고, 빨간 화살표가 OT 계획으로 정한 이동이다. 실선 원은 스텝 반경, 점선 원은 탐침 반경이다. 출처: [arXiv:2309.15970](https://arxiv.org/abs/2309.15970)*

![MPOT Fig. 1](https://arxiv.org/html/2309.15970v2/planar_steps.png)
*그림 — MPOT (Fig. 1): 목표 셋에 궤적을 다섯 개씩 GP 사전분포에서 뽑아 한 OT 문제로 함께 다듬는다. 왼쪽부터 Sinkhorn Step 0, 10, 20, 40번째이고, 전체 계획 시간은 0.12 s였다. 출처: [arXiv:2309.15970](https://arxiv.org/abs/2309.15970)*

<details markdown="1">
<summary>자세히: MPOT의 Sinkhorn Step 수식과 제어열 매듭점 판</summary>

**무엇을 하나.** Sinkhorn Step은 점 묶음 $\{\mathbf x_t\}_{t=1}^{N}$을 한 번에 옮기는 0차 갱신이다. 점 $\mathbf x_t$마다 단위 구에
내접한 정다포체를 무작위 회전 $R_t$로 돌려 이동 후보 $\mathbf d_{t,i} = R_t\mathbf d_i$를 만든다. 꼭짓점 수 $m$은 $d$차원 simplex가
$d+1$, orthoplex가 $2d$, cube가 $2^d$다. 세 정다포체 모두 꼭짓점의 합이 0이다.

**비용 행렬.** 점 $t$와 꼭짓점 $i$의 비용은 그 방향 탐침점 $h$개에서 잰 상태 비용과 GP 전이 비용의 평균이다(식 10). 둘째 항이
이웃 웨이포인트를 묶는 유일한 고리다.

$$ C_{t,i} = \frac{1}{h}\sum_{j=1}^{h} \Big[\, \eta\, c(\mathbf x_t + \mathbf y_{t,i,j}) + \tfrac12 \big\lVert \Phi_{t,t+1}\mathbf x_t - (\mathbf x_{t+1} + \mathbf y_{t+1,i,j}) \big\rVert^2_{Q^{-1}_{t,t+1}} \Big] $$

$\Phi_{t,t+1}$과 $Q_{t,t+1}$은 등속 GP 사전분포(가속도에 백색 잡음)의 전이 행렬과 공분산이다. 행렬은 최솟값을 빼 양수로 만들고
$[0, 1]$로 정규화한다. 논문은 Sinkhorn 안의 지수 때문에 MPOT가 비용 크기에 민감하다고 적었다.

**엔트로피 OT.** 주변분포는 균등하다. 엔트로피 항은 해를 유일하게 만들고, Sinkhorn 반복으로 빨리 풀리게 한다. $\lambda$가 크면
빠르지만 계획이 흐려지고, 작으면 수치가 불안정해진다. 논문은 $\lambda = 0.01$을 썼다.

$$ W^\star = \arg\min_{W \ge 0,\; W\mathbf 1_m = \mathbf 1_N/N,\; W^\top \mathbf 1_N = \mathbf 1_m/m} \; \langle W, C\rangle - \lambda H(W), \qquad H(W) = -\textstyle\sum_{t,i} W_{ti}\log W_{ti} $$

**로그 영역 Sinkhorn.** 쌍대 퍼텐셜 $\mathbf f \in \mathbb R^N$과 $\mathbf g \in \mathbb R^m$을 번갈아 고친다. 지수를 logsumexp 안에서만
계산하므로 $\lambda$가 작아도 넘치지 않는다.

$$ f_t \leftarrow -\lambda\log N - \lambda\log\textstyle\sum_{i} e^{(g_i - C_{ti})/\lambda}, \qquad g_i \leftarrow -\lambda\log m - \lambda\log\textstyle\sum_{t} e^{(f_t - C_{ti})/\lambda}, \qquad W^\star_{ti} = e^{(f_t + g_i - C_{ti})/\lambda} $$

논문 구현은 스케일 벡터를 곱해 나가다가 값이 커지면 로그 쪽으로 흡수하는 안정화를 쓴다(부록 E). 수학적으로는 같은 반복이다.
Panda에서는 해가 수렴할수록 안쪽 반복이 1–2번으로 줄었다.

**무게중심 사영.** 행마다 $N W^\star_{t,\cdot}$는 합이 1인 가중치다. 점은 꼭짓점 방향의 볼록 결합만큼 움직인다(식 4).

$$ \mathbf x_t \leftarrow \mathbf x_t + \alpha_k \sum_{i=1}^{m} N\, W^\star_{ti}\, \mathbf d_{t,i}, \qquad \lVert \Delta\mathbf x_t \rVert \le \alpha_k, \qquad \alpha_{k+1} = (1-\epsilon)\,\alpha_k $$

이동이 정다포체 안에 머무는 것이 논문이 말하는 명시적 신뢰 영역이다. 탐침 반경 $\beta_k$도 같은 비율로 줄이고, 실험은 $\epsilon$을
0.032–0.05로 두었다. 균형 OT에는 제자리에 머무는 꼭짓점이 없다. 점이 하나뿐이면 열 주변분포가 계획을 균등하게 만들고, 꼭짓점의 합이
0이므로 스텝도 0이다. 이론(정리 1)은 점과 꼭짓점의 수가 같고 $\lambda \to 0$이라고 가정한다. 실제 MPOT는 $N \gg m$이라 수렴은
실험으로만 보였다.

**travplan에 주는 것: 제어열 매듭점 판.** 원형의 점은 상태 웨이포인트라 travplan의 rollout 모델과 `CostTerm`을 쓰지 못한다. 그래서
점의 정의를 바꾼다.

- 입자 $p$는 제어열 $U_p \in \mathbb R^{T \times 3}$이다. $T = 40$(0.1 s 간격)이고, 행은 twist $\mathbf u_p(t) = (v_x, v_y, \omega_z)$다.
  입자 8개는 MPPI의 워밍스타트, 경로 추종 사전 제어열, 워밍스타트에 MPPI 노이즈를 더한 사본 여섯으로 시작한다.
- OT의 점은 입자마다 매듭점 $L = 8$개다. 매듭점 $\ell$의 이동은 모자 함수 기저 $\phi_\ell(t)$로 시간축에 퍼진다(구간 선형 보간).
- 꼭짓점은 3-orthoplex $\boldsymbol\delta_i \in \{\pm\mathbf e_1, \pm\mathbf e_2, \pm\mathbf e_3\}$($m = 6$)를 무작위로 회전하고, 축마다
  MPPI 노이즈 표준편차 $\boldsymbol\sigma = (0.4, 0.25, 0.6)$로 늘인 것이다. MPOT 코드의 무작위 회전은 짝수 차원만 받으므로,
  3차원에서는 단위 쿼터니언으로 균등한 회전을 뽑는다.
- 탐침은 꼭짓점 하나다($h = 1$). 비용은 매듭점 하나만 옮긴 제어열을 통째로 rollout한 목적함수 $S$다. $S$는 `CostTerm`의 합이고,
  확률 제약 스택이면 그 항도 들어간다.

$$ V_{p\ell i}(t) = \mathbf u_p(t) + \alpha\,\phi_\ell(t)\,\mathbf d_{p\ell i}, \qquad \mathbf d_{p\ell i} = \boldsymbol\sigma \odot \big(R_{p\ell}\,\boldsymbol\delta_i\big), \qquad C^{(p)}_{\ell i} = S\big(V_{p\ell i}\big) $$

$$ \mathbf u_p(t) \leftarrow \mathbf u_p(t) + \sum_{\ell=1}^{L} \phi_\ell(t)\,\alpha \sum_{i=1}^{6} L\, W^{(p)}_{\ell i}\,\mathbf d_{p\ell i} $$

OT는 입자마다 따로 푼다($8 \times 6$ 행렬, 균등 주변분포). 치명 셀의 1e3 벌점이 정규화를 망치지 않도록, 행마다 최솟값을 빼고 상한에서
잘라 $[0, 1]$로 맞춘다. 균형 OT에는 제자리 꼭짓점이 없으므로 목적함수가 내려갈 때만 갱신을 받는다. 논문이 이론 절에서 언급한 충분
감소 조건의 가장 단순한 형태다. 반경 $\alpha$는 노이즈 표준편차 단위이고 스텝마다 줄인다. 한 스텝에 rollout이
$8 \times 8 \times 6 + 8 = 392$개 들어, 두 스텝이 MPPI 한 번(768개)과 비슷하다. MPC 문서 M.3.20의 오라클 O2(명령 knot 공간의
Sinkhorn Step)가 이 판이다.

![MPOT Fig. 5](https://arxiv.org/html/2309.15970v2/figures/orthorplex.png)
*그림 — MPOT (Fig. 5 가운데): 3-orthoplex, 곧 정팔면체다. 꼭짓점 6개가 세 좌표축의 양과 음 방향에 있다. 제어열 판은 twist 매듭점마다 이것을 회전하고 노이즈 크기로 늘려 쓴다. 출처: [arXiv:2309.15970](https://arxiv.org/abs/2309.15970)*

</details>

**논문의 실험.** 시험은 모두 PyBullet 시뮬레이션이다. 기준선은 모두 PyTorch로 다시 구현했고, RRT\*를 뺀 방법은 GPU 한 장(RTX 3080 Ti)에서
돌렸다. 칸의 세 수치는 계획 시간, 과제 성공률, 묶음 안에서 성공한 궤적의 비율이다. 과제 성공은 묶음 안에 성공한 궤적이 하나라도
있다는 뜻이다.

| 과제 | MPOT | SGPMP | GPMP2 | CHOMP |
|---|---|---|---|---|
| 2차원 질점, 과제 1,000개, 궤적 100개 × 64스텝 | 0.4 s, 99.2%, 73.6% | 6.5 s, 98.6%, 74.9% | 2.8 s, 98.3%, 74.9% | 0.5 s, 70.9%, 38.6% |
| Panda 7자유도, 과제 500개, 궤적 10개 × 64스텝 | 0.8 s, 71.6%, 60.2% | 5.0 s, 67.8%, 58.1% | 3.3 s, 66.0%, 53.2% | 3.1 s, 63.0%, 51.6% |
| TIAGo++ 18자유도(상태 36차원), 과제 20개, 궤적 1개 × 128스텝 | 1.49 s, 55% | 27.75 s, 25% | 40.11 s, 40% | 16.74 s, 40% |

TIAGo++ 행은 첫 해까지의 시간과 성공률이다. RRT\*는 질점과 Panda에서 100%였지만 43.2 s와 186.9 s가 걸렸고, TIAGo++에서는
1,000 s 안에 해를 찾지 못했다. MPOT는 TIAGo++에서 매끄러움과 경로 길이가 가장 나빴다. 저자들은 매끄러움이 나빠진 까닭을 36-orthoplex(꼭짓점 72개)가
고차원에서 성기기 때문이라고 본다. 수렴까지의 시간은 지평과 궤적 수를 줄여도 질점 0.10 s, Panda 0.22 s 아래로 내려가지 않았다(그림 8). 프로젝트 페이지
기준으로 수렴에는 Sinkhorn Step이 질점 약 70번, Panda 약 60번, TIAGo++ 약 40번 들었다.

![MPOT Fig. 8](https://arxiv.org/html/2309.15970v2/time_heatmap.png)
*그림 — MPOT (Fig. 8): 수렴까지의 계획 시간(초). 가로는 지평, 세로는 궤적 수이고 왼쪽이 질점, 오른쪽이 Panda다. 가장 짧은 칸도 질점 0.10 s, Panda 0.22 s다(가장 작은 묶음은 0.13 s, 0.25 s). 출처: [arXiv:2309.15970](https://arxiv.org/abs/2309.15970)*

**다른 연구실의 비교에서는 약점이 드러났다.** 물리 기반 신경장으로 실내 내비게이션을 푸는 [mNTFields](https://arxiv.org/abs/2510.01519)(2025)는
Gibson 실내 지도 8곳에서 MPOT를 비교했다. 지도마다 시작과 목표 200쌍을 모든 방법에 똑같이 주었다. 방이 7–19개인 지도에서 MPOT의
성공률은 91.0–96.5%였고, 방 22·24개에서는 77.0%와 65.0%로 떨어졌다. 방이 가장 많은 두 지도(방 30개 1,018 m², 방 42개 550 m²)에서는
11.5%와 23.0%였다. 저자들은 MPOT가 국소 최소에 빠지기 쉽고, 복잡한 지도에서는 시작과 목표가 가까운 문제만 풀었다고 적었다.
[SPLANNING](https://arxiv.org/abs/2409.16915)의 7자유도 Kinova 팔 시뮬레이션에서는 장애물 기하를 정확히 받고도, 장애물 10·20·40개의
100장면 가운데 58·23·9번만 성공했다. 나머지 42·77·91번은 모두 충돌로 끝났다. 같은 표의 cuRobo도 59·45·22번 성공하고 나머지가
충돌이었다.

![mNTFields Fig. 3a](https://arxiv.org/html/2510.01519v1/figures/sultan.png)
*그림 — mNTFields (Fig. 3 a): Gibson Sultan 지도(358 m²)의 한 시작과 목표. MPOT(빨강)의 경로는 가운데 큰 방에서 크게 휘었다. 보라는 FMM(fast marching method), 초록은 RRTConnect, 청록은 Lazy-PRM이다. 출처: [arXiv:2510.01519](https://arxiv.org/abs/2510.01519)*

![mNTFields Fig. 3b](https://arxiv.org/html/2510.01519v1/figures/sanctuary.png)
*그림 — mNTFields (Fig. 3 b): Gibson Sanctuary 지도(289 m²). 여러 번 꺾어야 하는 경로라 MPOT는 해를 내지 못했고, 그래서 빨간 선이 없다. 출처: [arXiv:2510.01519](https://arxiv.org/abs/2510.01519)*

**코드.** [anindex/mpot](https://github.com/anindex/mpot)는 MIT 라이선스의 PyTorch 코드다. 2026-05에 0.1.0(Beta)으로 정리됐지만
커밋은 15개이고 테스트가 없다. torch_robotics의 특정 커밋에 의존하고, 논문 표를 낸 벤치마크 스크립트 없이 예제 셋만 있다. 2026-10
기준으로 결함이 둘 있다.

- **반경 어닐링이 동작하지 않는다.** 2025-11의 JIT(just-in-time) 컴파일 리팩터부터 반경을 매 스텝 처음 반경 $r_0$에서 다시
  계산한다. 스케줄러의 $\epsilon$은 반복할수록 커지지 않으므로 반경은 $(1-\epsilon)\,r_0$ 아래로 줄지 않는다. 예제 설정에서는
  처음 반경의 0.98–0.99배에 고정된다. 2023년 코드는 스텝마다 $r \leftarrow (1-\epsilon)\,r$로 줄였다.
- **`polytope` 인자가 전달되지 않는다.** 첫 공개(2023-10)부터 `MPOT(polytope=...)`가 Sinkhorn Step으로 넘어가지 않는다. 그래서
  예제의 `'cube'` 설정과 상관없이 늘 orthoplex를 쓴다.

**후속 연구.** MPOT 제1저자(An T. Le)가 참여한 후속은 대부분 오프라인 계획이다. 그가 제1저자인 MPC 후속 MTP는 OT를 쓰지 않는다.

| 후속 | 무엇 | receding horizon |
|---|---|---|
| [ssax](https://github.com/anindex/ssax) | Sinkhorn Step의 JAX 판(MIT, OTT-JAX 기반). 궤적과 GP 구조 없이 일반 함수를 최적화한다 | 아니다 |
| [GTMP](https://arxiv.org/abs/2411.19393) (RA-L 2025) | 무작위 다분 그래프 위의 배치 계획기(JAX). Sinkhorn은 경로 다양성 지표로만 쓴다 | 아니다 |
| [CLOT](https://paperswithcode.co/paper/96053) (ICRA 2026) | 0차 Sinkhorn 스텝으로 다중 로봇 전체의 궤적 묶음을 최적화한다. 로봇 100대 넘게 평균 몇 초에 계획하고 하드웨어로 시연했다 | 아니다 |
| [MTP](https://arxiv.org/abs/2505.01059) (TMLR 2025) | 무작위 다분 그래프와 스플라인 보간으로 제어열을 뽑고, 수정한 CEM(cross-entropy method)으로 갱신한다. OT는 쓰지 않는다 | 그렇다. 계획 한 번이 2.7 ms로 MPPI(2.6 ms)와 비슷하다(RTX 3090, 시뮬레이션만) |

**같은 저자의 후속(2026-05).** PolyStep은 Sinkhorn 반복을 떼고 softmax 배정과 무게중심 투영만 남겨, 기울기 없는 신경망 학습기로 옮겼다. 갱신 규칙이 MPPI와 같은 꼴이라 Controller 후보는 아니고, 기울기가 없는 정책 학습(E.12)에 쓸 후보다. 배경 0.2b ①b.

#### OT-MPC: 입자를 가까운 저비용 제안 쪽으로 옮긴다

OT-MPC([arXiv:2605.02147](https://arxiv.org/abs/2605.02147), 2026-05 v1)는 MPPI의 가중 평균 단계를 엔트로피 OT로 바꾼 receding horizon
제어기다. 저자는 MPPI를 낸 Georgia Tech의 Theodorou 연구실이다(Pacelli·Ratheesh·Theodorou). 제어열 입자 몇 개를 MPPI처럼 뽑은 제안과
짝짓고, 입자마다 가까운 저비용 제안의 무게중심으로 옮긴다. 입자가 하나면 정확히 MPPI가 된다. 검증은 시뮬레이션뿐이고,
[프로젝트 페이지](https://acdslab.github.io/ot-mpc/)에 코드 링크는 없다(2026-10).

제안의 무게는 rollout 전체 비용의 Gibbs 가중치 $p_j \propto e^{-\beta S(\mathbf y_j)}$이고, 입자의 무게는 균등하다. 수송 비용은
제어 공간의 거리다. 그래서 입자는 멀리 있는 전역 최저점이 아니라 가까이 있는 싼 제안 쪽으로 움직인다. 장애물 양쪽처럼 서로 다른
모드가 평균되지 않고 남는다. 논문은 MPOT를 가장 비슷한 선행 연구로 꼽고, 차이를 비용이 들어가는 자리로 설명한다. MPOT는 비용을
수송 비용 행렬에 넣고, OT-MPC는 주변분포에 넣는다. MPC 주기마다 이 갱신을 몇 번 반복한 뒤, 비용이 가장 낮은 입자의 첫 제어를
실행하고 입자를 한 칸 앞당겨 다음 주기에 쓴다. 이득은 모드가 여럿인 과제에서 컸다. 3차원 밀집 장애물의 쿼드로터 Hard에서 성공률은
92% 대 MPPI 19%였다. 저자들은 MPPI의 실패가 충돌이 아니라, 길을 찾지 못하고 국소 최소에 갇힌 탓이라고 적었다. 쿼드로터 둘의 하중
운반(91% 대 22%)과 평면 Push-T(76% 대 4%)도 차이가 컸다.

**들이기는 쉽지만, travplan과 가까운 과제에서 이득은 유의하지 않았다.** 갱신이 MPPI와 같은 rollout과 rollout 전체 비용
$S(\mathbf u)$를 쓰므로 `CostTerm`과 rollout 모델에 그대로 맞는다. 가장 가까운 과제는 이진 충돌 비용을 쓰는 2차원 자전거 모델
차량이다. 성공률은 Easy 100회에서 99% 대 95%, Hard 200회에서 93.5% 대 88.5%였다. 우리가 계산한 양측 Fisher 정확 검정은 p ≈ 0.21과
0.11이라 유의하지 않다. 성공한 실행의 평균 도달 스텝은 오히려 길었다(76.1 대 57.2, 89.5 대 61.7). 비교 조건도 같지 않았다. 차량
과제에서 OT-MPC는 지평 70스텝에 입자 20개를 두고, 8번 반복하며 반복마다 제안 200개를 뽑았다. MPPI는 지평 30스텝으로 8번 반복하며
반복마다 샘플 500개를 뽑았다. 비용 가중치도 방법마다 Optuna로 따로 맞췄다(장애물 가중치 479.0 대 281.1). 쿼드로터 비교도
지평(100 대 60)과 가중치가 달랐다. MPPI를 오래 조율한 Franka Push-T에서는 66% 대 64%였다.

travplan Controller에서는 `ReferenceCost`가 rollout을 Planner 경로 쪽으로 당기므로, 모드를 고르는 일은 대부분 Planner 몫이다. 또
OT-MPC는 가중 평균이 아니라 가장 싼 입자를 실행하는데, 논문은 명령의 매끄러움을 보고하지 않았다.

![OT-MPC Fig. 2](https://arxiv.org/html/2605.02147v1/images/ot-mpc-flow.png)
*그림 — OT-MPC (Fig. 2): 한 MPC 주기. (a) 제안을 뽑고, (b) Sinkhorn으로 입자(굵은 선)와 제안을 비용과 거리로 짝짓고, (c) 입자를 짝지은 제안의 무게중심 쪽으로 옮기고, (d) 가장 싼 입자를 실행한다. 장애물 양쪽의 모드가 평균되지 않고 남는다. 출처: [arXiv:2605.02147](https://arxiv.org/abs/2605.02147)*

![OT-MPC Fig. 3](https://arxiv.org/html/2605.02147v1/images/experiments_grid.png)
*그림 — OT-MPC (Fig. 3): 실험 과제. (a) 자전거 모델 차량, (b) 밀집 장애물 속 쿼드로터, (c) 쿼드로터 둘의 하중 운반, (d) Franka Push-T, (e) Go2 상자 밀기, (f) Go2 경사로다. travplan과 가장 가까운 것은 (a)이고, 큰 이득은 (b)와 (c)에서 나왔다. 출처: [arXiv:2605.02147](https://arxiv.org/abs/2605.02147)*

<details markdown="1">
<summary>자세히: OT-MPC의 Sinkhorn 좌표 하강과 수식</summary>

**무엇을 하나.** SCD(Sinkhorn Coordinate Descent)는 입자 $N$개 $\mathbf z_i$와 제안 $M$개 $\mathbf y_j$ 사이의 엔트로피 OT 목적을
입자와 결합(coupling)에 대해 번갈아 최소화한다. 입자 하나는 제어열 하나다. 제안은 입자 둘레의 가우시안과 넓은 전역 분포를 섞어
반복마다 새로 뽑는다.

$$ R(\mathbf y \mid \mathbf z) = (1-\rho)\,\frac{1}{N}\sum_{i=1}^{N}\mathcal N(\mathbf y;\, \mathbf z_i, \Sigma) + \rho\, R_{\mathrm{global}}(\mathbf y) $$

**주변분포와 수송 비용.** 제안의 무게는 rollout 전체 비용의 Gibbs 가중치이고, 입자의 무게는 균등하다. 수송 비용은 제어 공간의 제곱
거리다.

$$ p_j = \frac{e^{-\beta S(\mathbf y_j)}}{\sum_{k} e^{-\beta S(\mathbf y_k)}}, \qquad q_i = \frac{1}{N}, \qquad C_{ij} = \tfrac12 \lVert \mathbf z_i - \mathbf y_j \rVert^2 $$

**결합과 갱신.** 결합은 MPOT와 같은 Sinkhorn 반복으로 푼다. 입자는 짝지은 제안의 무게중심 쪽으로 이완 계수 $\eta$만큼 움직인다.

$$ \Gamma^\star = \arg\min_{\Gamma\mathbf 1_M = \mathbf q,\; \Gamma^\top\mathbf 1_N = \mathbf p} \; \sum_{i,j} C_{ij}\Gamma_{ij} - \varepsilon H(\Gamma), \qquad \mathbf b_i = \frac{\sum_j \Gamma^\star_{ij}\,\mathbf y_j}{\sum_j \Gamma^\star_{ij}}, \qquad \mathbf z_i \leftarrow (1-\eta)\,\mathbf z_i + \eta\,\mathbf b_i $$

**MPPI와의 관계.** $N = 1$이면 주변분포 제약이 $\Gamma_{1j} = p_j$를 강제해, 무게중심이 MPPI 가중 평균(배경 0.2)이 된다.
$\varepsilon \to \infty$이면 $\Gamma_{ij} = q_i p_j$가 되어 모든 입자가 같은 무게중심으로 간다. 두 극한 모두 MPPI다. 제안을 고정하면
목적함수는 반복마다 늘지 않고 정지점으로 수렴한다(명제 2). 실제로는 반복마다 제안을 새로 뽑으므로 이 보장은 그대로 적용되지 않는다.

**설정과 계산.** 논문의 권장값은 $\varepsilon$을 쌍별 거리 중앙값의 0.01–0.1배, $\eta$를 0.3–0.7, 입자를 10–20개로 두는 것이다.
결합 계산은 반복마다 $O(NM)$이고, MPPI의 평균은 $O(M)$이다. Sinkhorn과 무게중심 갱신은 8×800 결합에 1.6 ms, 8×50 결합에 0.2 ms였다.
차량 과제의 벽시계 시간은 27.81 ms로 MPPI의 24.57 ms와 비슷했다(JAX).

**travplan에 주는 것.** OT-MPC는 MPPI와 같은 $S(\mathbf u)$와 rollout을 쓰므로, travplan에서는 가중 평균 단계만 바꾼
`MPPIController` 하위 클래스가 된다. SMPPI가 노이즈 생성만 바꾼 것과 같은 자리다. 더 필요한 것은 입자 $N$개의 상태, 주기당 여러 번의
반복, 가장 싼 입자의 실행이다. MPOT 제어열 판과 달리 꼭짓점별 rollout이 없으므로, rollout 수를 MPPI(768개)와 같게 맞출 수 있다.

</details>

#### 그래서 travplan은 최적화기보다 개선 여지를 먼저 쟀다

**두 방법이 바꾸는 것은 최적화기뿐이고, 모델과 비용은 그대로다.** travplan MPPI 계열의 남은 실패 가운데 최적화기가 겨눌 수 있는 것은
멈춤(timeout)이다. 좁은 곳에서 앞으로 가는 샘플이 모두 제약을 어기면, 위반하지 않는 샘플은 정지 하나만 남는다(MPC 문서 M.3.13).
치명 실패는 지연에 따른 모델 불일치가 유력한 원인이다(M.3.14). GP 평균을 넣은 rollout은 램프의 치명 실패를 없앴지만 멈춤을 남겼고,
그 원인은 재지 않았다(M.3.19). OT-MPC가 크게 이긴 쿼드로터 과제에서도 MPPI의 실패는 국소 최소에 갇힌 멈춤이었다.

새 Controller를 만들기 전에 가를 질문은 하나다. 멈춤이 최적화기의 한계인가, 아니면 지금의 목적함수와 모델에서 정지가 실제 최적인가.
TP-0130은 멈춘 장면을 그대로 다시 돌려, 같은 요청에서 샘플을 늘린 MPPI와 위의 제어열 판 MPOT가 탈출할 제어열을 찾는지 쟀다.
MPOT식 최적화기가 '센' 멈춤 장면은 10개 중 둘이고, 그 둘에서 같은 예산의 MPPI도 셌다. 그래서 MPOT 변형은 만들지 않는다.
판정과 멈춤 원인의 가설은 MPC 문서 M.3.20에 있다.
Playground에서는 MPOT를 Controller가 아니라 **Planner** 자리(전역 경로)에 놓고 Dijkstra와 비교했다. 결과는 작업 기록 E.14(TP-0136)에 있다.

---

<!-- tab: 학습 동역학·적응 -->

## E. Controller — 학습 동역학과 추종 (참고)

==**travplan의 Controller(MPPI)는 개발 계획에서 빠져 있고 유지보수만 한다.**== 이 절은 Controller를 손봐야 할 때 볼 기록이다. 가장 그럴듯한
계기는 Isaac Sim이나 실물에서 슬립이 커져, 지금의 운동학 모델로는 로봇 움직임을 예측하지 못할 때다. 출처는 A.10과 같은
[Notion 블록](https://app.notion.com/p/geonhee-lee/VLA-E2E-Learning-based-planning-Mobile-robot-346c5d39343d80f18d74f6efac4cc40a#3e5c5d39343d8039bd36c32ec5418e7d)의
Taekyung Kim·Wonsuk Lee 계열 연구다. MPPI 샘플링 쪽 기록(SMPPI, ProxPI)은 §B.5에 있다.

이 계열이 바꾸는 것은 대부분 **MPPI가 미래를 굴려 보는 모델**이다.

```
travplan 지금                                    이 계열이 바꾸는 부분
Planner 궤적 ──▶ MPPIController ──▶ body twist    같은 MPPI 구조에서 rollout 모델을 학습 모델로 바꾼다
                 rollout = SwerveModel(운동학)     ├─ 지형 인지 운동 모델(6자유도, 접촉 추정)   RA-L 2023
                                                  ├─ 물리 + 신경망 차량 모델                  PENN
                                                  ├─ 확률 앙상블(불확실성) + 능동 탐색          RSS 2023
                                                  ├─ 잠재 문맥 온라인 적응                     RA-L 2026
                                                  └─ 같은 신경망으로 최적화 + 고속 추종          TOAST
```

**지형 인지 운동 모델 + MPPI**(*Learning Terrain-Aware Kinodynamic Model for Autonomous Off-Road Rally Driving With MPPI Control*,
[arXiv:2305.00676](https://arxiv.org/abs/2305.00676), RA-L 2023). proprioception과 지형 인식을 조건으로 6자유도 운동을 예측하고, 힘의 정답
없이도 접촉 상호작용을 추정하는 모델을 MPPI rollout에 넣는다. travplan `MPPIController`는 `SwerveModel`(평면 운동학)을 굴린 뒤
`terrain_attitude`로 자세만 지형에 투영한다. 이 논문은 그 자리를 학습 모델로 바꾼 사례다.

![Terrain-Aware Kinodynamic Fig. 1](https://arxiv.org/html/2305.00676v2/Fig_1.png)
*그림 — Terrain-Aware Kinodynamic MPPI (Fig. 1): MPPI 샘플 궤적과 최적 궤적. 지형 기하가 차량 운동에 미치는 영향을 예측해 위험한 궤적에 벌점을 준다. 출처: [arXiv:2305.00676](https://arxiv.org/abs/2305.00676)*

<details markdown="1">
<summary>자세히: 지형 인지 운동 모델 + MPPI의 방법과 수식</summary>

**상태.** 무게중심의 6자유도 proprioceptive 상태를 동역학 부분(몸체 선속도·각속도)과 운동학 부분(전역 위치·자세)으로 나눈다.

$$ x = [x^d;\ x^k], \qquad x^d = [v_x, v_y, v_z, \omega_x, \omega_y, \omega_z]^\top, \qquad x^k = [x, y, z, \psi, \theta, \phi]^\top $$

**모델은 세 부분이다.**
1. **높이 지도 인코더** $E_{\text{enc}}$: 로봇 주변 높이 지도 $M_t$를 CNN 3층 + 전결합 2층으로 지형 잠재 $h_t$로 만든다.
2. **동역학 예측망** $G_d$: 속도·제어 이력 $(x^d_{t-H+1:t},\ u_{t-H+1:t})$과 $h_t$로 **속도 변화**를 예측한다. **확률 앙상블**이라 각 구성원이 평균과 표준편차를 내고
   (우연 불확실성), 구성원끼리의 불일치로 인식 불확실성을 잰다.
3. **명시적 운동학 층**: 예측한 몸체 속도를 고정 좌표계로 돌려 위치·자세 변화를 해석적으로 적분한다. 학습할 필요가 없는 부분은 물리로 둔다.

$$ h_t = E_{\text{enc}}(M_t), \qquad \big(\hat\mu^d_{t+1}, \hat\sigma^d_{t+1}\big) = G_d\big(x^d_{t-H+1:t},\ u_{t-H+1:t},\ h_t\big) $$

힘의 정답 데이터 없이도 접촉 상호작용의 효과를 예측하고, MPPI는 이 모델을 굴려 지형 때문에 위험해지는 궤적(큰 roll·충격)을 벌한다.

**travplan에 주는 것.** travplan `MPPIController`는 평면 `SwerveModel`을 굴린 뒤 `terrain_attitude`로 자세만 지형에 투영한다. Isaac·실물에서 슬립이나 서스펜션 효과가
커지면, "학습 동역학 + 해석적 운동학 층" 구조로 rollout 모델을 바꿀 수 있다.

</details>

**물리 + 신경망 차량 모델(PENN)**([arXiv:2207.07920](https://arxiv.org/abs/2207.07920), Kim·Lee·Lee 2022). 미분 가능한 물리 모델에 신경망을
결합해, 순수 신경망보다 빨리 배우고 일반화가 좋다. 잠재 특징이 추가 학습 없이 횡방향 타이어 힘을 나타내므로 위험 인지 주행에 쓴다.

<details markdown="1">
<summary>자세히: PENN의 방법과 수식</summary>

**물리를 신경망의 마지막 층으로.** 동역학 자전거 모델(상태 $(v_x, v_y, r)$, 입력 $(\delta, v_{\text{des}})$)과 Pacejka 타이어 모델(magic formula)을 신경망의 마지막 은닉층으로
넣는다. 신경망 앞부분은 타이어 모델의 매개변수를 상황에 맞게 추정하고, 뒷부분은 물리식으로 가속을 계산한다.

$$ F_y = D \sin\!\Big(C \arctan\big(B\alpha - E\,(B\alpha - \arctan B\alpha)\big)\Big) $$

($\alpha$: 타이어 슬립각, $B, C, D, E$: 강성·형상·최대값·곡률 계수. Pacejka의 표준 형태다.)

**효과.** 순수 신경망보다 빨리 배우고, 정확하고, 일반화가 좋다. 또 forward 도중 나오는 중간 값이 **횡방향 타이어 힘**이라, 따로 학습하지 않고도 마찰 한계에
얼마나 가까운지를 알 수 있다. MPC는 이 잠재 특징을 힌트로 마찰을 모르는 노면에서 위험 인지 주행을 한다.

**travplan에 주는 것.** 스워브 모듈의 바퀴 슬립을 학습할 때 "물리 구조는 유지하고 계수만 학습"하는 방향의 참고다.

</details>

**불확실성을 아는 동역학과 능동 탐색**(*Bridging Active Exploration and Uncertainty-Aware Deployment*,
[arXiv:2305.12240](https://arxiv.org/abs/2305.12240), RSS 2023). 확률 앙상블 신경망으로 동역학을 배운다. 학습 때는 앙상블끼리 예측이
엇갈리는(Jensen-Rényi divergence가 큰) 곳을 일부러 탐색하고, 배포 때는 그 불확실성을 피한다. **탐색 쪽은 travplan TP-0022 E2(자기지도 라벨
수집 때의 탐색 정책)에 바로 쓸 수 있는 근거다.**

![Bridging Fig. 4](https://arxiv.org/html/2305.12240v2/Safe_compressed.png)
*그림 — Bridging (Fig. 4): 불확실성 인지 주행 결과. 궤적 위에 차량이 받은 회전 충격을 표시한다. 출처: [arXiv:2305.12240](https://arxiv.org/abs/2305.12240)*

<details markdown="1">
<summary>자세히: Bridging(능동 탐색 + 불확실성 인지 배포)의 방법과 수식</summary>

**확률 앙상블 신경망.** 구성원 $b$마다 가우시안을 낸다. 구성원 내부 분산은 우연 불확실성(노이즈), 구성원 사이의 차이는 인식 불확실성(데이터 부족)이다.

$$ E_b(x_t, u_t; \theta_b) = \mathcal{N}\big(\mu_{\theta_b}(x_t, u_t),\ \Sigma_{\theta_b}(x_t, u_t)\big), \qquad b = 1, \dots, B $$

**능동 탐색(학습 단계).** 앙상블 예측 분포들이 얼마나 엇갈리는지를 **Jensen-Rényi divergence**로 재고, 그 값이 큰(정보가 많은) 상태로 가도록 샘플링 MPC를 굴린다.
혼합의 엔트로피에서 구성원 엔트로피 평균을 뺀 값이라, 가우시안이면 닫힌 형태로 계산된다.

$$ \mathrm{JRD}\big(\{p_b\}\big) = H_2\Big(\frac{1}{B}\sum_b p_b\Big) - \frac{1}{B}\sum_b H_2(p_b) $$

**불확실성 인지 배포(사용 단계).** 같은 불확실성을 이번에는 **비용**으로 쓴다. 부드러운 벌점과 임계를 넘으면 버리는 강한 제약을 함께 둔다. 즉 한 모델로 "모르는
곳을 찾아가 배우기"와 "모르는 곳을 피하기"를 모두 한다.

**travplan에 주는 것.** TP-0022 E2(자기지도 라벨 수집 때의 탐색 정책)에 그대로 옮길 수 있다. TravNet 앙상블의 불일치가 큰 칸을 찾아가게 하면, 좋은 Planner가 피해
다녀 드물었던 "힘든 곳" 라벨을 모을 수 있다.

</details>

**잠재 문맥 온라인 적응**(*Guided Latent-Context Online Adaptation for Learned Vehicle Dynamics*, G. Park·W. Lee·F. C. Park, RA-L 2026).
학습한 동역학 모델을 잠재 문맥으로 현장에 맞춘다. 공개 arXiv 링크는 찾지 못했다([저자 Scholar](https://scholar.google.com/citations?user=olIJfeYAAAAJ&hl=ko)).

**TOAST**([arXiv:2201.08321](https://arxiv.org/abs/2201.08321), RA-L/IROS 2022). MPC가 쓰는 신경망 동역학을 그대로 써서 최적 추종 제어기를
만들고, MPC 갱신 주기보다 빠르게 외란을 보정한다. 기존 모델 기반 제어기에 덧붙이는 확장이다. travplan Controller 주기(지금 약 8 ms)가
모자라질 때의 구조 참고다.

<details markdown="1">
<summary>자세히: TOAST의 방법과 수식</summary>

**문제.** MPC(여기서는 SMPPI)는 계산이 무거워, 다음 명령을 계산하는 동안 같은 명령을 유지해야 한다. 그 사이의 외란이나 모델 오차는 보정되지 않는다.

**해법.** MPC가 쓰는 **같은 신경망 동역학**을 선형화해, MPC 명령을 기준으로 삼는 최적 피드백 추종 제어기를 만든다. MPC 명령을 방해하지 않고, 그 사이 시간의
오차를 더 빠른 주기로 줄인다. 새 오차 함수나 별도 신경망을 학습하지 않고 이득을 적응적으로 계산한다. 신경망에 이력 정보가 들어 있어 일반적인
$\dot x = f(x, u)$ 형태가 아니어도 된다.

$$ u_t = u^{\text{MPC}}_t + K_t\,\big(x^{\text{MPC}}_t - x_t\big), \qquad K_t:\ \text{신경망 동역학의 선형화로 구한 최적 이득} $$

(식은 구조를 보인 개념 형태다. 이득 계산은 논문을 따른다.)

**travplan에 주는 것.** travplan Controller는 10 Hz 재계획에 한 주기 약 8 ms라 지금은 여유가 있다. Orin에서 주기가 모자라면 "무거운 MPPI + 가벼운 고속 추종기"
2단 구조로 가는 참고다.

</details>

**SMPPI**(같은 저자, RA-L/IROS 2022)는 이미 `SmoothMPPIController`로 반영했다(TP-0021, §B.5).

**예측 점유를 안전 필터에 넣기 — Predictive Semantic Safety**(Kim et al. 2026, [프로젝트](https://www.taekyung.me/3e218d5c-31e3-8088-ac70-fee275314177)).
VLM이 RGB-D에서 "곧 떨어질 물체" 같은 물리 사건을 예측하고, conformal prediction으로 보정한 미래 점유로 바꾼 뒤, 백업 기동을 보존하는 QP 안전
필터로 명령을 최소한으로 고친다(MuJoCo 4족, 150회 중 149회 안전). §C의 CVaR-BF와 같은 저자 계열이고, 동적 장애물 예측을 안전 필터에 넣는 방식의
참고다.

Notion 블록에는 *Convex Optimization Based Robust Optimal Control for Autonomous Vehicle*(ICROS 2022) 발표 자료도 첨부돼 있다(공개 링크 없음).

| 연구 | Controller에서 바뀌는 부분 | travplan에서 쓸 때 |
|---|---|---|
| 지형 인지 운동 모델 (RA-L 2023) | rollout 모델 = 지형 조건 학습 6자유도 모델 | 슬립·충격이 커져 `SwerveModel`이 안 맞을 때 |
| PENN (2022) | 물리 + 신경망 하이브리드 차량 모델 | 같은 목적, 데이터가 적을 때 |
| Bridging (RSS 2023) | 앙상블 불확실성으로 탐색·회피 | **TP-0022 E2 탐색 정책** |
| Guided Latent-Context (RA-L 2026) | 학습 모델의 온라인 적응 | 실물 전이 단계 |
| TOAST (RA-L 2022) | 같은 신경망으로 고속 추종 | Controller 주기가 모자랄 때 |
| Predictive Semantic Safety (2026) | 예측 점유 → QP 안전 필터 | §C 안전 필터 후보 |

### E.2 학습 동역학과 온라인 적응의 마일스톤

**위 절의 연구들은 네 개의 마일스톤 위에 서 있다.** 불확실성을 아는 확률 앙상블 동역학(PETS, 2018), IMU로 지형 효과를 배우는 역운동
모델(IKD, 2021), 특권 정보를 잠재 벡터로 압축했다가 이력에서 추정하는 온라인 적응(RMA, 2021), 잠재 world model 안에서 MPPI로 계획하는
모델 기반 RL(TD-MPC2, 2023)이다.

| 연도 | 이름 | 핵심 | 이어지는 연구(위 절) | 코드(★) |
|---|---|---|---|---|
| 2018 | PETS | 확률 앙상블 동역학 + 궤적 샘플링 계획 | 확률 앙상블과 능동 탐색(RSS 2023) | — |
| 2021 | IKD | 관성 관측을 넣은 역운동 모델로 고속 오프로드 추종 | 지형 인지 운동 모델 + MPPI(RA-L 2023) | — |
| 2021 | RMA | 환경 요인을 잠재 벡터로, 배포 때는 최근 이력에서 추정 | 잠재 문맥 온라인 적응(RA-L 2026) | — |
| 2023 | TD-MPC2 | 디코더 없는 잠재 world model 안에서 MPPI 계획 | TOAST, 학습 동역학 MPPI 전반 | [nicklashansen/tdmpc2](https://github.com/nicklashansen/tdmpc2) 1.0k |

**PETS — 불확실성을 아는 동역학으로 계획한다**([arXiv:1805.12114](https://arxiv.org/abs/1805.12114), NeurIPS 2018, UC Berkeley). 모델
기반 RL은 샘플 효율이 좋지만, 큰 신경망 동역학은 모델 오차 때문에 최종 성능이 모델 없는 RL에 못 미쳤다. PETS는 출력 분포(평균과 분산)를
내는 확률 신경망 여러 개의 앙상블로 동역학을 학습한다. 분산은 데이터 자체의 잡음을, 앙상블 사이의 불일치는 데이터가 부족한 곳의 모델
불확실성을 나타낸다. 계획은 샘플 궤적을 앙상블로 전파해 CEM으로 행동을 고른다. half-cheetah에서 Soft Actor-Critic보다 8배, PPO보다
125배 적은 샘플로 비슷한 최종 성능에 이르렀다.

![PETS Fig. 1](https://arxiv.org/html/1805.12114v2/diagram.png)
*그림 — PETS (Fig. 1): 부트스트랩 앙상블 확률 동역학 모델과, 그 모델로 입자를 전파해 행동 열을 평가하는 궤적 샘플링 계획. 출처: [arXiv:1805.12114](https://arxiv.org/abs/1805.12114)*

**IKD — 관성 관측으로 지형 효과를 배운 역운동 모델**([arXiv:2102.12667](https://arxiv.org/abs/2102.12667), RA-L 2021, UT Austin). 비정형
지형을 빠르게 달리면 작은 지형 차이도 크게 증폭돼, 계획한 궤적대로 움직이지 않는다. IKD는 원하는 상태 변화(속도와 곡률)와 최근 IMU
관측을 넣으면, 그 변화를 실제로 만드는 제어 입력을 내는 역운동 모델을 데이터로 학습한다. 자갈 같은 지형이 고속에서 언더스티어를 만드는
효과를 IMU가 보여 주기 때문이다. 1/10 크기 차량으로 실외 트랙을 달려, 계획 실행 성공률을 52.4%에서 86.9%로 높였고 보지 못한 실내
바닥에서도 효과가 유지됐다.

**RMA — 환경을 잠재 벡터로 압축하고, 배포 때는 이력에서 추정한다**([arXiv:2107.04034](https://arxiv.org/abs/2107.04034), RSS 2021, UC
Berkeley·CMU). 시뮬레이션에서는 마찰, 하중, 모터 세기 같은 환경 요인을 안다. RMA는 이 특권 정보를 인코더로 잠재 벡터(extrinsics)로 줄여
기본 보행 정책에 넣고 RL로 학습한다. 두 번째 단계에서 적응 모듈이 최근 상태·행동 이력만으로 같은 잠재 벡터를 추정하도록 지도 학습한다.
배포 때 적응 모듈은 10 Hz, 기본 정책은 100 Hz로 따로 돌아, 저가형 A1 로봇에서도 1초 안쪽으로 새 지형과 하중에 적응했다. 시뮬레이션에서만
학습하고 미세조정 없이 바위, 미끄러운 바닥, 모래, 계단에 배포했다.

![RMA Fig. 2](https://arxiv.org/html/2107.04034v1/rma-method-1.png)
*그림 — RMA (Fig. 2): 1단계에서 특권 환경 요인을 잠재 벡터로 압축해 기본 정책을 학습하고, 2단계에서 적응 모듈이 상태·행동 이력으로 그 벡터를 추정한다. 배포 때 적응 모듈은 10 Hz, 정책은 100 Hz로 돈다. 출처: [arXiv:2107.04034](https://arxiv.org/abs/2107.04034)*

**TD-MPC2 — 잠재 world model 안에서 MPPI로 계획한다**([arXiv:2310.16828](https://arxiv.org/abs/2310.16828), ICLR 2024, UC San Diego).
관측을 복원하는 디코더 없이, 보상과 가치 예측에 필요한 것만 담는 잠재 상태를 학습한다. 잠재 동역학, 보상, Q 함수, 정책 prior를 함께
학습하고, 행동은 잠재 공간에서 MPPI로 짧게 계획한 뒤 지평 너머는 학습한 가치로 잇는다. 4개 도메인 104개 과제에서 하이퍼파라미터 한
벌로 기준선을 크게 앞섰고, 3.17억 파라미터 에이전트 하나가 여러 몸체와 행동 공간의 80개 과제를 수행했다. 모델과 데이터를 키울수록
능력이 늘었다.

![TD-MPC2 Fig. 3](https://arxiv.org/html/2310.16828v2/tdmpc2.png)
*그림 — TD-MPC2 (Fig. 3): 관측을 정규화된 잠재 상태로 인코딩하고, 잠재 동역학으로 반복 예측하면서 스텝마다 보상, Q 값, 행동을 예측한다. 출처: [arXiv:2310.16828](https://arxiv.org/abs/2310.16828)*

<details markdown="1">
<summary>자세히: 확률 앙상블, 잠재 적응, 잠재 공간 계획의 수식</summary>

**PETS의 확률 앙상블.** 앙상블 멤버 $b = 1, \dots, B$가 각각 다음 상태의 가우시안을 낸다. 계획할 때는 입자마다 멤버 하나를 골라 전파해
두 불확실성을 함께 반영한다.

$$ \tilde f_{\theta_b}(\mathbf s_t, \mathbf a_t) = \mathcal N\big(\mu_{\theta_b}(\mathbf s_t, \mathbf a_t),\ \Sigma_{\theta_b}(\mathbf s_t, \mathbf a_t)\big), \qquad \mathcal L(\theta_b) = \sum_n \big[\mu - \mathbf s_{n+1}\big]^\top \Sigma^{-1} \big[\mu - \mathbf s_{n+1}\big] + \log\det \Sigma $$

손실은 가우시안 음의 로그 우도라, 배경 0.8의 heteroscedastic 회귀와 같은 형태다.

**IKD의 역운동 모델.** 순운동 $\dot x = f(x, u, w)$에서 지형 상태 $w$는 보이지 않는다. IKD는 원하는 상태 변화 $\Delta x$와 관성 관측 $y$에서
제어를 바로 내는 $u = f^+_\theta(\Delta x, y)$를 학습한다. 목표는 주행 시간과 계획 추종 오차의 합을 줄이는 것이다.

$$ J = T + \gamma \int_0^T \lVert x(t) - x_\Pi(t) \rVert^2\, dt $$

**RMA의 두 단계.** 1단계는 환경 요인 $e_t$를 인코더 $\mu$로 줄인 $z_t = \mu(e_t)$를 정책 $a_t = \pi(x_t, a_{t-1}, z_t)$에 넣고 RL로 학습한다.
2단계는 적응 모듈 $\phi$가 최근 이력에서 $\hat z_t$를 추정하도록 회귀한다.

$$ \hat z_t = \phi\big(x_{t-k:t-1},\ a_{t-k:t-1}\big), \qquad \min_\phi \lVert \hat z_t - z_t \rVert^2 $$

**TD-MPC2의 계획.** 잠재 상태 $\mathbf z$에서 지평 $H$ 동안 보상을 더하고 끝에 Q 값을 붙인 목적을 MPPI로 최대화한다.

$$ \max_{\mathbf a_{0:H}} \ \mathbb E\Big[\gamma^H Q(\mathbf z_H, \mathbf a_H) + \sum_{t=0}^{H-1} \gamma^t R(\mathbf z_t, \mathbf a_t)\Big], \qquad \mathbf z_{t+1} = d(\mathbf z_t, \mathbf a_t) $$

**travplan에 주는 것.** travplan Controller는 지금 `SwerveModel`(운동학)을 굴린다. Isaac Sim이나 실물에서 슬립이 커지면 바꿀 순서는
이렇다. 먼저 IKD처럼 명령과 실제 움직임의 차이를 IMU·odometry로 보정하는 작은 역모델을 추종 층에 넣는다. 그다음 PETS식 앙상블로
불확실성을 재서 MPPI 비용에 넣는다. RMA식 잠재 적응은 지형과 하중이 자주 바뀔 때의 마지막 단계다. 모두 `MPPIController`의 최적화기를
바꾸지 않고 rollout 모델과 `CostTerm`만 바꾼다.

</details>

### E.3 동역학 모델을 상태 추정에 넣어 외란을 읽는다

**HDVIO2.0 — 물리 모델 위에 신경망 잔차를 얹은 6자유도 동역학을 VIO 최적화에 넣는다**([arXiv:2504.00969](https://arxiv.org/abs/2504.00969),
T-RO 2025, UZH RPG, [코드](https://github.com/uzh-rpg/hdvio2.0) GPL-3.0, ★0.1k). 앞 절들은 학습 동역학을 MPPI rollout에 넣었다. 이 연구는
같은 종류의 모델을 반대쪽, 상태 추정에 넣는다. ==힘 정답 없이 위치·속도·자세만으로 잔차 동역학을 학습하고, 모델이 예측한 움직임과 실제
움직임의 차이를 외력 상태로 추정한다.==

**동작 방식.** 병진은 점질량, 회전은 강체라는 단순한 물리 모델이 대부분을 설명한다. 신경망은 그 위의 잔차만 맡는다. 시간 합성곱
신경망(TCN) 두 개가 각각 잔차 추력과 잔차 토크를 낸다. 입력은 추력·토크 명령과 자이로 측정의 최근 100 ms(100 Hz이므로 신호마다 10개)다.
전체 차량 상태를 알 필요가 없다는 것이 요점이다. 외력은 가우시안 확률 변수로 두고, 자세·속도·IMU bias와 함께 슬라이딩 윈도 최적화에서
같이 푼다. 그래서 바람 같은 연속 외란이 상태 추정의 부산물로 나온다.

![HDVIO2.0 Fig. 1](https://arxiv.org/html/2504.00969v2/eyecatcher.png)
*그림 — HDVIO2.0 (Fig. 1): 영상·관성 측정에 동역학 측정을 더해 로봇 상태와 외란을 함께 추정한다. 동역학은 단순 물리 모델과 학습 요소를 합친 것이다. 출처: [arXiv:2504.00969](https://arxiv.org/abs/2504.00969)*

**결과.** NeuroBEM 고속 비행 데이터에서 힘 예측 오차가 BEM 0.982 N에서 0.491 N으로 절반이 됐다. Blackbird 자세 추정에서 절대 궤적
오차가 VIO 대비 Egg 8 m/s에서 1.79 m → 0.77 m, Mouse 5 m/s에서 1.10 m → 0.22 m다. 산업용 팬 세 대로 최대 25 km/h 바람을 만든
실험에서 외력 추정 오차는 원 궤적 기준 VIMO 0.62 N 대 0.51 N이다. TCN 추론은 Jetson TX2에서 약 180 Hz다. **학습에 힘 정답이 필요 없다.**
바람 없이 무작위 궤적을 10분쯤 날린 로그의 위치·속도·자세만 있으면 된다.

<details markdown="1">
<summary>자세히: 잔차 동역학과 최적화에 들어가는 동역학 항</summary>

**하이브리드 동역학.** 추력 $\mathbf f_t$와 토크 $\boldsymbol\tau$는 명령에서 오고, 학습 잔차 $\mathbf f_{\text{res}}$, $\boldsymbol\tau_{\text{res}}$가 모델이 설명하지 못하는
공기역학을 메운다. $\mathbf f_e$는 추정할 외력이다.

$$ \dot{\mathbf v} = R\big(\mathbf f_t + \mathbf f_{\text{res}} + \mathbf f_e\big) + \mathbf g, \qquad \dot{\boldsymbol\omega} = J^{-1}\big(\boldsymbol\tau + \boldsymbol\tau_{\text{res}} - \boldsymbol\omega \times J \boldsymbol\omega\big) $$

**신경망.** TCN은 64필터 4층에 128필터 3층을 쌓고 선형층으로 3차원 벡터를 낸다. 입력은 명령과 자이로의 최근 100 ms다. 각속도는
5차 B-spline(제어점 10개, $\Delta t = 0.01$ s)으로 연속 함수로 두어, 이산 IMU 샘플 사이에서도 회전 동역학을 적분한다.

**최적화 항.** 슬라이딩 윈도 factor graph에 동역학 잔차 $\mathbf e_d^k$를 넣는다. 사전적분한 위치·속도·자세 증분 $(\alpha, \beta, \gamma)$과 동역학
모델이 예측한 증분의 차이, 그리고 외력의 시간 변화로 이루어진다.

$$ \mathbf e_d^k = \big[\alpha - \hat\alpha,\ \beta - \hat\beta,\ \gamma - \hat\gamma,\ \mathbf f_e^{k+1} - \hat{\mathbf f}_e^{k+1}\big] $$

**라벨 없는 학습.** 힘 정답을 재려면 별도 장비가 필요하다. 이 연구는 그 대신 SLAM이나 모션 캡처로 얻은 위치·속도·자세만 지도 신호로
쓴다. 모델이 예측한 궤적이 관측한 궤적과 맞도록 잔차를 학습하므로, 로봇을 날린 로그가 곧 학습 데이터다.

**travplan에 주는 것.** travplan Controller의 rollout은 `SwerveModel`(평면 운동학)이고, 지형이 미는 힘이나 슬립은 모델에 없다. 이 구조를
옮기면 `SwerveModel`이 물리 부분, 작은 신경망이 잔차 부분을 맡고, 남는 차이를 외란 상태로 추정하게 된다. 학습 라벨은 주행 로그의
자세·속도면 되므로 Isaac Sim 폐루프(TP-0005)나 실물 로그에서 바로 얻는다.

</details>

**travplan에 주는 의미.** E.2의 순서(IKD, PETS, RMA)는 모두 제어기 쪽 모델을 바꾸는 이야기였다. HDVIO2.0이 더하는 것은 두 가지다.
첫째, 학습을 잔차로 한정하는 구조다. 물리 모델이 대부분을 설명하니 신경망이 작아도 되고, 그래서 Jetson TX2에서 180 Hz가 나온다.
travplan의 Orin 예산에 그대로 들어간다. 둘째, 라벨 없이 학습하는 방법이다. 슬립이나 지형 반력의 정답을 따로 잴 필요 없이 주행 로그의
자세·속도만 있으면 된다. 순서는 L0 충실도 항목을 먼저 넣는 것이다. 슬립 무작위화(TP-0033)와 스워브 모듈 모델(TP-0034)로 설명되는
부분을 물리 모델에 넣고, 그러고도 남는 차이를 잔차로 흡수한다. 다만 대상이 쿼드로터 공기역학이고 코드가 GPL-3.0이라, 구조와 학습
방식만 참고한다.

### E.4 반복되는 외란을 잠재 조건으로 기억한다

**Continual Robot Policy Learning via Variational Neural Dynamics**([arXiv:2606.27353](https://arxiv.org/abs/2606.27353), 2026-06,
UZH RPG, 코드 공개 미표기). 앞 절이 외란을 상태로 **읽는** 쪽이라면, 이쪽은 겪어 본 조건을 **기억해** 정책을 미리 대비시킨다.
==온라인으로 잔차를 다시 맞추는 대신 조건을 잠재 벡터로 남겨, 같은 바람이 돌아오면 다시 배우지 않는다.==

**동작 방식.** 동역학은 HDVIO2.0과 같은 꼴이다. 강체 물리 prior에 신경망 잔차를 더하되, 잔차가 잠재 조건 $z$를 함께 받는다.
$z$는 GRU 인코더가 최근 0.4초(50 Hz로 20스텝)의 상태·행동 이력에서 추정하는 12차원 벡터다. 정책은 미분 가능 시뮬레이션에서
학습한다. 인코더와 잔차를 얼린 뒤 병렬 환경마다 $z$를 prior에서 뽑아 굴리고, 지평 250스텝을 BPTT로 역전파한다. 배포 때는 뽑은 $z$를
인코더 출력으로 바꾸기만 하면 되므로 정책 인터페이스가 같다. **continual은 재생 버퍼에 있다.** 실제 주행 전이를 쌓아 두고, 잠재
모델을 갱신할 때마다 버퍼 전체를 다시 인코딩해 좌표계를 맞춘다. 그래서 잠재가 표류하지 않고, 지난번에 겪은 조건을 알아본다.

![Continual VND Fig. 1](https://arxiv.org/html/2606.27353v1/overview.png)
*그림 — Continual VND (Fig. 1): 실제 궤적에서 잠재 조건부 잔차 동역학을 배우고, prior에서 뽑은 잠재로 병렬 미분 가능 시뮬 정책 학습을 돌린다. 출처: [arXiv:2606.27353](https://arxiv.org/abs/2606.27353)*

**결과.** Agilicious 쿼드로터, 제어 50 Hz다. 큰 외란에서 호버 오차가 0.105 m에서 0.036 m로(−65.7%), 추종 오차가 0.137 m에서
0.064 m로(−53.3%) 줄었다(온라인 잔차 재적합 LOTF 대비). 반복되는 바람에서 회복은 약 5배 빠르다(약 11초 대 55초). 8자 궤적 추종
오차는 지속 갱신으로 41 cm에서 9 cm가 됐다. 프로펠러를 자른 고장에서도 갱신 두 번 만에 52 → 24 → 12 cm로 적응했다. 기준선은
L1-MPC, RMA, DATT, LOTF, 시험 조건으로 학습한 oracle이다.

<details markdown="1">
<summary>자세히: 잠재 조건부 잔차와 VAE가 아닌 이유</summary>

**잠재 조건부 잔차.** 물리 prior $f_{\text{prior}}$는 외란 없는 강체 동역학을 RK4로 적분한다. 잔차 $D_\psi$는 FiLM으로 변조되는 MLP이고,
위치·속도·회전 벡터 보정을 낸다. 회전 잔차는 지수 사상으로 합성해 회전 다양체 위에 머문다.

$$ \hat{\mathbf s}_{t+1} = f_{\text{prior}}(\mathbf s_t, \mathbf a_t) + D_\psi(\mathbf s_t, \mathbf a_t, \mathbf z_t), \qquad \mathbf z_t = E_\phi\big(\{(\mathbf s_i, \mathbf a_i)\}_{i=t-C}^{t-1}\big) $$

**VAE가 아니다.** 표본마다 KL을 걸거나 궤적을 복원하지 않는다. 인코더가 만드는 분포 전체를 최대 평균 불일치(MMD)로 표준 정규
분포에 맞출 뿐이다. 잠재는 잔차 예측 손실에서 정보를 얻고, MMD는 prior에서 뽑은 $\mathbf z$가 현실적인 동역학을 만들도록 보장한다.
정책 학습이 $\mathbf z \sim \mathcal N(0, I)$ 샘플에 의존하므로 이 보장이 필요하다.

$$ \mathcal L = \mathcal L_{\text{dyn}} + \lambda_{\text{rec}} \mathcal L_{\text{rec}} + \lambda_{\text{mmd}}\, \mathrm{MMD}\big(q_\phi(\mathbf z),\ \mathcal N(0, I)\big) $$

**정책 목적.** 얼린 동역학 위에서 환경마다 $\mathbf z$를 하나 뽑아 지평 $H = 250$을 굴리고 BPTT로 미분한다.

$$ \max_\theta\ \mathbb E_{\mathbf z \sim \mathcal N(0,I)} \Big[ \sum_{t=0}^{H-1} \gamma^t\, r\big(\mathbf s_t,\ \pi_\theta(\bar{\mathbf o}_t, \mathbf z),\ \mathbf s_{t+1}\big) \Big] $$

**travplan에 주는 것.** 잠재가 무엇을 잡았는지 확인 가능하다는 점이 쓸모 있다. 학습된 잠재는 바람의 방향과 세기별로 군집을 이뤘다.
travplan에서 같은 분석을 하면 노면 조건이 잠재로 분리되는지 볼 수 있다.

</details>

**travplan에 주는 의미.** E.2의 RMA가 "환경 요인을 잠재로 압축하고 배포 때는 이력에서 추정한다"였다. 이 연구는 두 가지를 더한다.
잠재를 정책뿐 아니라 **잔차 동역학에도** 조건으로 주고, 배포 로그를 쌓아 같은 조건이 돌아오면 재학습 없이 알아본다. 배달로봇에서
반복되는 숨은 조건은 바람이 아니라 노면과 하중이다. 젖은 보도, 자갈, 무거운 화물은 같은 구간을 반복 주행하는 동안 계속 돌아온다.
구조가 맞는다. 다만 전제가 걸린다. 정책 학습이 **미분 가능 시뮬레이션**을 요구하는데 travplan L0(`KinematicSim`)은 미분 가능하지
않고, TP-0066은 PPO/GRPO로 가기로 했다. 그래서 현실적인 1단계는 잠재 조건 인코더만 떼어 Controller의 rollout 모델이나 Planner D의
조건 입력으로 넣고, 노면 조건이 실제로 군집되는지 보는 것이다. E.3과 묶으면 역할이 갈린다. HDVIO2.0은 지금 받는 외란을 상태로
추정해 읽고, 이 연구는 겪어 본 조건을 기억해 미리 대비한다.

#### OptCar: 범용 동역학 모델을 한 차량에 특화하고, 이력 문맥 하나로 지형에 맞춘다

**OptCar는 여러 차량으로 사전학습한 범용 순운동(FKD, forward kinodynamic) 모델 AnyCar를 오프로드 차량 한 대에 특화해 MPPI rollout 모델로 쓴다**
([arXiv:2607.13319](https://arxiv.org/abs/2607.13319), 2026-07, CoRL 2026, UT Austin·DEVCOM ARL, Biswas 연구실, [프로젝트](https://amrl.cs.utexas.edu/optcar/)).
코드 저장소는 확인하지 못했다. ==온라인 가중치 갱신 없이, 최근 이력을 압축한 문맥 토큰 하나가 지형 적응을 맡는다.==

**동작 방식.** 양방향 transformer 인코더(2층)가 최근 상태·행동 약 250개(0.02 s 간격, 약 5초)를 학습 가능한 문맥 토큰 하나로 압축한다.
인과 transformer 디코더(2블록)는 그 토큰을 FiLM으로 받아 몸체 좌표의 SE(3) 자세 증분 50스텝을 낸다. AnyCar는 이력 토큰마다 교차
attention을 걸었는데, 토큰 하나로 줄이자 6 m/s에서 도로 30%, 젖은 잔디 경사 19% 더 정확해졌다. 미세조정에는 지형마다 실제 주행 약
5분과, 그 지형으로 보정한 동적 자전거 모델이 만든 합성 데이터(약 40만 창)를 섞는다. 자전거 모델은 데이터만 만들고 rollout에는 쓰지
않는다. 모델은 약 30만 파라미터이고, Jetson AGX Orin에서 FP16 TensorRT로 MPPI(표본 600, 지평 50)를 37 Hz로 돌린다.

**결과.** 1/5 크기 오프로드 차량 실물로 2·4·6 m/s의 8자 주행을 했다. 6 m/s의 궤적 추종 오차는 실제 데이터로만 미세조정한 AnyCar보다
42–57% 작다. 덤불과 흙에서는 0.776 m에서 0.348 m로 줄었다. 합성 데이터를 섞으면 실제 데이터만 쓸 때보다 17–46% 낮아졌다. 학습에 없던
수레 끌기에서도 오차가 가장 낮았다(0.229 m). 도로 30분으로 학습한 전용 모델과 비교하면 도로에서는 약 14% 뒤지고 젖은 잔디 경사에서는
약 46% 앞선다.

**travplan에 주는 의미.** OptCar의 요리법은 "보정한 물리 모델로 합성 데이터를 만들고 학습 모델이 rollout을 맡는다"이다. travplan에는 보정한
물리 모델이 이미 있다. `robot/plant.py`의 1차 지연·슬립식이고, `mppi_plant_lag`는 그 식을 rollout에 그대로 넣었다(TP-0150). 학습 모델은
Isaac Sim이나 실물에서 그 식이 틀릴 때 필요하다. 그때의 순서는 이렇다. plant 식으로 합성 데이터를 만들고, Isaac 로그 몇 분으로 미세조정하고,
문맥 토큰을 노면 조건의 자리로 쓴다. 저자가 적은 한계도 그대로 걸린다. 합성 데이터가 평면 자전거 모델이라 경사 효과가 빠졌다.
travplan의 남은 병목이 경사로(TP-0151)이므로, 경사 슬립은 합성 쪽이 아니라 실제 데이터 쪽에서 배워야 한다.

![OptCar Fig. 2](https://arxiv.org/html/2607.13319v4/optcar_method.png)
*그림 — OptCar (Fig. 2): 왼쪽은 이력을 문맥 벡터 하나로 압축해 FKD rollout을 조건화하는 구조, 오른쪽은 범용 사전학습 뒤 실제·합성 데이터로 특화하는 학습 흐름. 출처: [arXiv:2607.13319](https://arxiv.org/abs/2607.13319)*

![OptCar Fig. 5](https://arxiv.org/html/2607.13319v4/images/fig8.png)
*그림 — OptCar (Fig. 5): 덤불·흙 지형에서 세 속도의 8자 주행을 위에서 본 모습. OptCar FT-RS와 AnyCar FT-R을 비교했다. 출처: [arXiv:2607.13319](https://arxiv.org/abs/2607.13319)*

#### FE-RLS: 기저 함수의 계수만 재귀 최소제곱으로 갱신해 몇 초 안에 적응한다

**Zero to Autonomy in Real-Time(FE-RLS)은 동역학을 학습한 신경 ODE 기저 함수 k개의 선형 결합으로 두고, 그 계수만 주행 중 재귀 최소제곱(RLS)으로 갱신한다**
([arXiv:2509.12516](https://arxiv.org/abs/2509.12516), 2025-09, RA-L 투고, UT Austin·DEVCOM ARL, Topcu 연구실). 코드 공개는 확인하지 못했다.
경사 하강 내부 루프가 없으므로 갱신은 계수 수의 제곱에 비례하는 상수 시간이다. 계수는 0(사전 지식 없음)에서 시작한다.

**동작 방식과 결과.** 기저 수는 시뮬레이션과 실물 데이터의 오프라인 평가에서 8개이고, 실물 자율 주행 스택에서는 속도 때문에 3개다. 갱신된 모델을 MPPI가 rollout으로 굴린다. 시뮬레이션
Warthog는 얼음 지형에서 약 5초 만에 적응했고, MAML은 부정확한 rollout 때문에 장애물에 부딪혔다. 실물은 Clearpath Jackal(T4 GPU)이다.
아이스 링크 위에 잔디(turf)를 깔아 잔디와 얼음을 오가는 코스를 MPPI(표본 100, 지평 2.5 s)로 달렸다. 예측 오차가 신경 ODE와 MAML보다
낮았다고 그림으로 보고했고 표의 수치는 없다. 저자는 실물 속도가 느려 지형 차이가 덜 드러났다고 적었다. 한 번 추론에 2.5 ms로 신경
ODE(0.32 ms)보다 느리다.

**travplan에 주는 의미.** RLS 갱신은 travplan 잔차 모델(MPC 문서 M.3.6)과 같은 자리다. E.9에서 본 대로 travplan 잔차의 큰 몫은 선형인
지연이다. 그래서 잔차를 기저 몇 개의 선형 결합으로 두고 RLS로 갱신하는 편이 GP보다 싸고, E.9의 wBLR 결론과도 맞는다. FE-RLS는 기저를
오프라인으로 학습한다. travplan에서는 plant 식의 지연·슬립 계수가 기저 노릇을 하므로 학습 없이 같은 구조를 만들 수 있다. 노면이 바뀌는
L1 레벨 3에서 `mppi_plant_lag`의 슬립 계수를 주행 중 추정하는 작은 실험이 첫 적용이다.

![FE-RLS Fig. 1](https://arxiv.org/html/2509.12516v2/img/icra_terrain_adaptation_figure.png)
*그림 — FE-RLS (Fig. 1): 스트리밍 데이터로 함수 인코더 계수를 RLS로 갱신하면 rollout과 MPPI 성능이 좋아진다. 출처: [arXiv:2509.12516](https://arxiv.org/abs/2509.12516)*

![FE-RLS Fig. 8](https://arxiv.org/html/2509.12516v2/img/hero_autonomy.png)
*그림 — FE-RLS (Fig. 8): 아이스 링크 위 잔디와 얼음이 섞인 코스에서 Jackal 실물이 적응하며 달리는 모습. 출처: [arXiv:2509.12516](https://arxiv.org/abs/2509.12516)*

<details markdown="1">
<summary>자세히: 함수 인코더와 RLS 계수 갱신</summary>

**함수 인코더.** 상태 변화를 학습한 기저 $g_i$(신경 ODE)의 선형 결합으로 쓴다. 지형이 바뀌면 기저는 그대로이고 계수 $c$만 바뀐다.

$$ \dot x = \sum_{i=1}^{k} c_i\, g_i(x, u), \qquad c \in \mathbb R^k $$

**RLS 갱신.** 새 관측마다 회귀 벡터 $\phi_t$(기저 출력)와 실제 상태 변화 $y_t$로 계수와 공분산을 갱신한다. $\gamma$는 잊음 인자이고, 시작은 $c_0 = 0$, $P_0 = \eta^{-1} I$이다(MPPI 온도 $\lambda$와 다른 기호로 썼다).

$$ K_t = \frac{P_{t-1}\phi_t}{\gamma + \phi_t^\top P_{t-1}\phi_t}, \qquad c_t = c_{t-1} + K_t\big(y_t - \phi_t^\top c_{t-1}\big), \qquad P_t = \frac{1}{\gamma}\big(P_{t-1} - K_t \phi_t^\top P_{t-1}\big) $$

**travplan에 주는 것.** 잊음 인자는 노면이 바뀌는 속도를 정한다. 보도와 경사로가 몇 초 단위로 바뀌는 travplan 레벨 3에서는 $\gamma$를 작게 둬야 한다.

</details>

#### SpatialBEV: 예측한 자리의 BEV 특징을 스텝마다 물어 학습 동역학을 고친다

**SpatialBEV는 BEV(bird's-eye view) 특징을 rollout 시작에 한 번 넣는 대신, 스텝마다 예측한 자리 둘레에서 다시 읽어 다음 상태 예측에 넣는 오프로드 동역학 모델이다**
([arXiv:2610.22900](https://arxiv.org/abs/2610.22900), CoRL 2026 채택, CMU·Penn State, Nye 등, [프로젝트](https://theairlab.org/spatial-bev-dynamics)). 코드 공개는 확인하지 못했다.
==오프라인 예측 오차는 17.1 % 줄었지만, 실차의 평균 추종 오차는 상태만 쓰는 모델보다 나아지지 않았다.==

**동작 방식.** 이력과 행동을 받는 LSTM이 5초를 0.1초 간격으로 예측한다. 예측기 셀 사이에 지도 읽기를 끼워, 지금 예측한 위치 둘레의 고도와 시각 특징을 다음 스텝의 입력으로 쓴다. 고속에서는 로봇이 멀리 가므로 시작 자리의 특징이 금세 맞지 않게 된다는 판단이다.

**결과.** 사계절 16.3시간 주행을 썼다. 빽빽한 지도로 가장 나은 기준선보다 위치 오차가 눈 17.1 %, 경사 8.5 %, 고속 19.9 %, 전체 17.1 % 줄었다. 듬성한 지도에서는 눈과 경사에서 FPV(first-person view) 영상 조건 모델이 더 낫다.
실차는 Yamaha Viking ATV이고 MPPI 표본 825개를 10 Hz로 돌렸다. 빽빽한 지도는 실차에서 돌리지 못해 듬성한 지도로 쟀다. 지표는 추종 오차 CTE(cross-track error)와 안전 요원 개입 수다.

| 실차 코스 | 지표 | 운동학 자전거 | State | FPV | Vanilla BEV | SpatialBEV |
|---|---|---|---|---|---|---|
| 고속 739 m, 목표 10 m/s (1회) | 평균 CTE (m) | 0.73 | 0.42 | 0.80 | 0.47 | 0.51 |
| 고속 739 m, 목표 10 m/s (1회) | 최대 CTE (m) | 5.04 | 2.29 | 3.41 | 3.26 | 2.62 |
| 고속 739 m, 목표 10 m/s (1회) | 개입 평균 | 3.00 | 0.00 | 0.00 | 0.00 | 1.00 |
| 기하 524 m, 목표 8 m/s (4회) | 평균 CTE (m) | 0.81 | 0.45 | 0.65 | 0.43 | 0.60 |
| 기하 524 m, 목표 8 m/s (4회) | 최대 CTE (m) | 5.51 | 3.35 | 4.90 | 3.67 | 2.74 |
| 기하 524 m, 목표 8 m/s (4회) | 개입 평균 | 3.75 | 0.00 | 0.75 | 0.00 | 0.00 |

초록의 "최대 CTE 25.3 % 감소"는 이 표로 계산하면 기하 코스에서 Vanilla BEV와 비교한 값이다. 가장 나은 기준선인 State와 비교하면 18 %다. 평균 CTE는 State와 Vanilla BEV보다 크고, 고속 코스의 학습 모델 가운데 개입이 난 것은 SpatialBEV뿐이다. 저자는 이 개입을 동역학 모델의 오차가 아니라 MPPI 추종 문제로 진단했다(5.3절, 부록 C.3). 표본 825개를 굴리는 데 12.9 ms 대신 28.3 ms가 들어 더 많은 표본을 쓸 여유도 줄었다.

**travplan에 주는 의미.** `LagSlipSwerveModel`은 rollout 자세마다 belief 지도에서 slip을 읽으므로, 구조는 이미 이 논문과 같다. 그 값을 학습하느냐만 다르다. 그런데 TP-0150에서 미끄럼까지 예측한 판은 포트홀 앞에서 멈춰 버렸고, 이 논문도 오프라인 이득이 폐루프로 그대로 옮겨 가지 않았다.
두 결과가 같은 쪽을 가리킨다. 예측 오차는 동역학 모델의 채택 기준이 될 수 없고, 비교는 폐루프 짝 비교로 해야 한다. 이 논문의 어려운 장면 추리기(비슷한 행동을 묶어 결과의 분산이 큰 묶음을 고르기)는 실물 plant 로그가 생기면 평가에 바로 쓸 수 있다.

![SpatialBEV Fig. 2](https://arxiv.org/html/2610.22900v1/figures/arch.png)
*그림 — SpatialBEV (Fig. 2): 이전 위치나 예측한 위치마다 BEV 지도를 읽어 기하와 의미 특징을 다음 스텝에 넣는 구조. 출처: [arXiv:2610.22900](https://arxiv.org/abs/2610.22900)*

![SpatialBEV Fig. 8](https://arxiv.org/html/2610.22900v1/figures/online-qual-fig8-wfig8-fpv.jpg)
*그림 — SpatialBEV (Fig. 8): 실차 두 코스의 주행. 운동학 기준선은 회전에서 크게 밀려 개입이 잦고, 학습 모델도 급회전에서는 밀린다. 출처: [arXiv:2610.22900](https://arxiv.org/abs/2610.22900)*

#### RACER: 명령 층 잔차를 시뮬레이션으로 넓게 배우고 실물 400 전이로 저랭크 미세 조정한다

**RACER는 바퀴 4족의 속도 추종 RL 위에 샘플링 계획기를 얹고, 계획기의 단순 운동학 모델에 추종 오차를 담은 신경망 잔차를 더한다**
([arXiv:2610.07409](https://arxiv.org/abs/2610.07409), 2026-10, UC Berkeley·Caltech, Liu 등). 학회와 코드 공개는 확인하지 못했다. 초록은 계획기를 MPPI라고 쓰지만 본문의 구현은 DIAL-MPC다.

**동작 방식.** 계획기는 10 Hz, 추종기는 50 Hz다. 잔차 망은 5층 MLP이고, 관절 상태가 아니라 계획기가 보는 상태와 속도 명령을 입력으로 받는다. 학습은 두 단계다. 시뮬레이션 전이 1,000만 개로 사전학습하고, 실물 전이 약 400개로 미세 조정한다. 미세 조정은 얼린 가중치 위의 랭크 6 갱신으로만 한다(LoRRA, Low-Rank Residual Adaptation). 데이터가 적을 때 시뮬레이션에서 배운 범위를 잊지 않게 하려는 장치다.

**결과.** Go2-W 실물에서 속도 상한을 바꿔 3번씩 돌렸다. 잔차가 없으면 상한 1.5 m/s에서는 오히려 약간 빠르지만, 2.0 m/s부터 한 바퀴도 못 돈다. 잔차가 있으면 3.2 m/s 상한까지 모두 돈다.

| 속도 상한 | RACER 깨끗한 바퀴 (3 중) | RACER 평균 속도 | 잔차 없음 깨끗한 바퀴 | 잔차 없음 평균 속도 |
|---|---|---|---|---|
| 1.5 m/s | 3.0 | 1.21 m/s | 2.3 | 1.49 m/s |
| 2.0 m/s | 3.0 | 1.41 m/s | 0.0 | 0.00 m/s |
| 3.2 m/s | 3.0 | 1.95 m/s | 0.0 | 0.00 m/s |

학습 방법 비교는 관절 이득을 시뮬레이션과 다르게 두어 실물에서 쟀다(시드 3개). 이득 차이 0, 30, 50에서 LoRRA는 3.00, 2.33, 2.33바퀴이고, 전체 미세 조정은 2.67, 1.00, 0.00바퀴, 실물 데이터만 쓴 학습은 0.33, 0.00, 1.00바퀴다.

**travplan에 주는 의미.** 첫째, 데이터의 모양을 정해 준다. 실물 스워브 로그가 적을 때는 실물만으로 맞추지 말고 plant 시뮬레이션으로 넓게 배운 뒤 얇게 고친다. `control/acados_mpc/gp.py`의 잔차 GP를 실물로 옮길 때의 비교 후보다.
둘째, 잔차를 두는 층이 다르다. RACER는 추종기 전체를 묶은 명령 층에서 잔차를 잡는다. travplan의 Controller와 plant 사이도 명령 층이라 맞는 위치다.
셋째, 이 논문의 이득은 고속 회전에서 나왔다. 낮은 상한에서는 잔차가 없어도 돌았다. travplan의 전진 한계 1.5 m/s는 RACER에서 잔차 없이도 돌던 가장 낮은 상한과 같으므로, 같은 크기의 이득을 기대할 근거는 없다. 수치도 3회씩이라 방향만 본다.

![RACER Fig. 2](https://arxiv.org/html/2610.07409v1/figures/system_overview.png)
*그림 — RACER (Fig. 2): DIAL-MPC가 운동학 모델과 잔차로 속도 명령을 10 Hz로 고르고, RL 추종기가 50 Hz로 관절 목표를 낸다. 실물 적응은 잔차만 고친다. 출처: [arXiv:2610.07409](https://arxiv.org/abs/2610.07409)*

![RACER Fig. 7](https://arxiv.org/html/2610.07409v1/figures/domain_gap_friction.png)
*그림 — RACER (Fig. 7): 마찰 차이가 커질수록 LoRRA의 이점이 커진다. 시뮬레이션 안에서 잰 결과다. 출처: [arXiv:2610.07409](https://arxiv.org/abs/2610.07409)*

<details markdown="1">
<summary>자세히: RACER의 잔차 모델과 저랭크 미세 조정</summary>

**모델.** 상태는 위치, yaw, 전진 속도, yaw 속도이고 행동은 추종기에 주는 속도 명령이다.

$$ s_{t+1} = f_{\text{uni}}(s_t, a_t) + g_\phi(s_t, a_t) $$

**손실.** 두 단계 모두 같은 손실이다. 사전학습은 시뮬레이션 데이터로, 미세 조정은 실물 데이터로 최소화한다.

$$ \mathcal L(\phi, \mathcal D) = \mathbb E_{(s, a, s') \sim \mathcal D} \left\lVert g_\phi(s, a) - \left(s' - f_{\text{uni}}(s, a)\right) \right\rVert_2^2 $$

**저랭크 제약.** 사전학습 가중치를 얼리고 층마다 랭크 $r$의 갱신만 학습한다. 저자는 $r \in \{2, 4, 6, 8, 10, 12\}$에서 시뮬레이션 간 적응으로 $r = 6$을 골랐고 $\alpha = 0.35$로 고정했다.

**travplan에 주는 것.** `LagSlipSwerveModel`을 $f_{\text{uni}}$ 자리에 두면 지연을 아는 명목 모델 위에 남은 오차만 잔차로 배울 수 있다. 잔차가 지연까지 다시 배울 필요가 없다.

</details>

#### LLA-MPPI: 시뮬레이터 여러 벌 가운데 최근 움직임을 가장 잘 설명하는 것을 골라 rollout에 쓴다

**LLA-MPPI는 물리 파라미터가 다른 접촉 시뮬레이터를 GPU에 1만 개까지 두고, 최근 한 스텝 예측 오차가 가장 작은 모델을 MPPI rollout 모델로 바꿔 끼운다**
([arXiv:2610.10465](https://arxiv.org/abs/2610.10465), 2026-10, CMU·MIT, Jung·AL-Sunni 등, [프로젝트](https://lla-control.github.io)). 프로젝트 페이지에 코드는 "coming soon"으로 적혀 있다.
==사전 학습 없이 네 과제 성공률 97.5 %로, 참 모델을 준 oracle 98.5 %에 1점 차이다.==

**동작 방식.** 파라미터 범위를 나눠 후보 $K$개를 MJWarp 세계로 한꺼번에 둔다. 다리 고장 같은 구조 변화도 후보로 넣는다. GPU의 뒤돌아보기 단계가 측정한 전이를 모든 후보에 넣어 창 안의 예측 오차로 하나를 고른다. CPU의 내다보기 단계는 고른 모델로 전신 MPPI를 푼다. 두 단계는 비동기로 돌기 때문에 식별이 계획 주기를 막지 않는다. 모델을 맞추지 않고 고르기만 하므로 선형화와 대리 모델이 필요 없다.

**결과.** Go2 모델로 네 과제(비대칭 짐, 다리 잠김, 질량이 바뀌는 상자 밀기, 경사와 마찰 동시 변화)를 50회씩 돌렸다.

| 방법 | 성공률 (200회) | 넘어짐 | 풀이 시간 |
|---|---|---|---|
| 명목 MPPI | 25.5 % | 65.3 % | 16.57 ms |
| DOB(외란 관측기) | 42.5 % | 33.3 % | 15.43 ms |
| CPE(연속 파라미터 추정) | 74.0 % | 21.3 % | 18.54 ms |
| LLA-MPPI | 97.5 % | 0.0 % | 17.60 ms |
| 참 모델을 준 MPPI | 98.5 % | 0.0 % | 17.77 ms |

넘어짐은 다리 잠김 과제를 뺀 값이다. 원문 Table I 설명이 "그 과제에서는 넘어짐을 정의하지 않는다"고 적는다. 과제마다 50회이므로 분모는 150회로 읽힌다.

창 길이에는 U자 관계가 있다. 짧으면 측정 잡음에 흔들리고, 길면 변화 전의 데이터가 판단을 늦춘다. 실물 Go2에서는 짐 2.3 kg을 옆에 얹거나 다리 하나를 끄면 LLA-MPPI만 목표에 닿았고, 상자 밀기는 74초 대 166초였다. 실물의 자세와 속도는 OptiTrack으로 쟀다.

**travplan에 주는 의미.** 실물 스워브에서 travplan이 모르는 값이 바로 이 구조에 맞는다. 조향 한계는 모터 사양 56.2°, URDF 90°, 컨트롤러 60°로 어긋나고(TP-0163), plant(`robot/plant.py`의 `PlantConfig`)의 지연 0.2 s와 slip 계수(`slip_slope` 0.35, `slip_rough` 0.6)도 시뮬레이션의 가정이다. `mppi_plant_lag`는 그중 지연만 rollout에 넣는다. 접촉 시뮬레이터 대신 `LagSlipSwerveModel`의 파라미터 묶음을 후보로 두면 후보 평가는 배치 연산 한 번이다.
운동학 벤치마크에서 먼저 잴 수 있다. 에피소드마다 plant의 지연과 조향 한계를 무작위로 두고 고정 모델과 고른 모델을 짝 비교한다. 다만 저속 평지 주행에서 파라미터를 구별할 만큼 움직임이 드러나는지가 관건이며, 이 논문은 그것을 다리 로봇의 큰 변화로만 보였다.

![LLA-MPPI Fig. 2](https://arxiv.org/html/2610.10465v1/llamppi_pipeline.png)
*그림 — LLA-MPPI (Fig. 2): GPU의 뒤돌아보기 단계가 최근 전이를 가장 잘 설명하는 모델을 고르고, CPU의 내다보기 단계가 그 모델로 MPPI를 푼다. 두 단계는 비동기로 돈다. 출처: [arXiv:2610.10465](https://arxiv.org/abs/2610.10465)*

![LLA-MPPI Fig. 1](https://arxiv.org/html/2610.10465v1/Hardware_experiments.png)
*그림 — LLA-MPPI (Fig. 1): Go2 실물의 세 실험. 상자에 무게 더하기, 옆에 2.3 kg 얹기, 뒤 왼쪽 다리 끄기. 출처: [arXiv:2610.10465](https://arxiv.org/abs/2610.10465)*

### E.5 모르는 것 위에서의 보장: 학습 MPC의 세 갈래

**Melanie Zeilinger(ETH Zürich)의 MIT Robotics 세미나 "Learning for Complex Control Systems — Guarantees in the Unknown"
(2026-04-10, [영상](https://www.youtube.com/watch?v=tfDv32K5Pmo))을 계기로 그 그룹의 연구를 정리했다.** 강연 초록과 자막은 확보하지
못했으므로, 아래는 같은 그룹이 낸 논문으로 재구성한 것이다. E.3과 E.4가 "잔차를 어떻게 배우나"였다면, 이 절은 **배운 모델 위에서 어떻게
보장을 만드나**다.

**세 갈래로 나뉜다.** 이 그룹의 개관 논문이 학습 MPC 연구를 셋으로 가른다([Annual Review of Control, Robotics, and Autonomous Systems
3:269–296, 2020](https://www.annualreviews.org/content/journals/10.1146/annurev-control-090419-075625), Hewing·Wabersich·Menner·Zeilinger).

| 갈래 | 무엇을 학습하나 | travplan의 위치 |
|---|---|---|
| 1 | 기록한 데이터로 **예측 모델**을 자동 개선한다 | E.2(IKD, PETS, RMA), E.3(HDVIO2.0), E.4(잠재 조건) |
| 2 | 폐루프 성능이 가장 좋은 **MPC 파라미터화**(비용·제약)를 추론한다 | ==아직 손대지 않은 축== |
| 3 | MPC로 학습 제어기에 **제약 만족**을 덧붙인다 | C.4 예측 안전 필터 |

**Cautious MPC — 잔차의 불확실성으로 제약을 조인다**([arXiv:1705.10702](https://arxiv.org/abs/1705.10702), Hewing·Kabzan·Zeilinger,
IEEE TCST). 이름 있는 모델에 가우시안 과정(GP)으로 모델링한 비선형 잔차를 더한다. 여기까지는 E.3의 HDVIO2.0과 같은 구조다. 다른 점은
**GP가 잔차의 불확실성을 함께 내고, 그것을 예측 지평 위로 전파해 확률 제약(chance constraint)으로 바꾼다**는 것이다. 모델이 자신 없는
영역에서는 제약이 저절로 조여져 제어가 조심스러워진다. 상태 분포 전파는 근사로 처리하고, 원격조종 경주용 차 실물에서 성능과 안전이
**함께** 올랐다.

**예측 제어 barrier 함수(PCBF) — 예측 안전 필터가 실행 불가능해지는 순간을 없앤다**([arXiv:2105.10241](https://arxiv.org/abs/2105.10241),
Wabersich·Zeilinger, 2021–2022). C.4의 예측 안전 필터는 "안전한 입력열이 존재하는가"를 묻는데, 존재하지 않으면 최적화가 실행 불가능해지고
그때 무엇을 할지가 비어 있다. PCBF는 **항상 실행 가능한 소프트 제약 보조 문제**를 두고, 그 해가 원래 필터의 실행 가능 집합을 점근적으로
안정화하게 만든다. 안전 영역 밖으로 밀려나도 돌아오는 **회복 장치**가 생긴다. 실행 가능성은 제약 조이기와 종단 barrier 함수로 보장하고,
제약마다 손으로 $h$를 설계할 필요가 없다.

<details markdown="1">
<summary>자세히: 확률 제약으로 조이기와 PCBF의 실행 가능성</summary>

**GP 잔차.** 이름 있는 모델 $f$에 잔차 $g$를 더하고, $g$를 GP로 둔다. 상태 $x_k$가 분포로 퍼지므로 예측 지평 위에서 평균과 공분산을 함께 굴린다.

$$ x_{k+1} = f(x_k, u_k) + g(x_k, u_k), \qquad g \sim \mathcal{GP}\big(\mu(x,u),\ \Sigma(x,u)\big) $$

**확률 제약.** 결정론적 제약 $h^\top x \le b$를 만족 확률로 바꾸면, 평균에 대한 제약을 표준편차만큼 조인 형태가 된다. $\Phi^{-1}$은 정규 분포의
분위수다. 모델이 자신 없는 곳(큰 $\Sigma_k$)에서 여유가 커진다.

$$ \Pr\big(h^\top x_k \le b\big) \ge 1 - \epsilon \quad \Longleftrightarrow \quad h^\top \mu_k \le b - \Phi^{-1}(1-\epsilon)\sqrt{h^\top \Sigma_k h} $$

**PCBF.** 예측 안전 필터(C.4)는 종단 제약 $x_N \in \mathcal S_f$를 딱딱하게 걸어 실행 불가능해질 수 있다. PCBF는 제약 위반량 $\xi_k \ge 0$을
변수로 올려 항상 해가 있게 하고, 그 위반량에 벌점을 주면서 종단에 barrier 함수를 둔다. 최적 위반량의 합이 barrier 함수 역할을 해,
집합 밖에서 안으로 끌어당긴다.

$$ \min_{u_{0:N-1},\,\xi_{0:N}} \sum_k \ell_\xi(\xi_k) + \lVert u_0 - u_L \rVert^2 \quad \text{s.t.}\quad x_k \in \mathcal X \oplus \xi_k,\ \ u_k \in \mathcal U,\ \ x_N \in \mathcal S_f \oplus \xi_N $$

**travplan에 주는 것.** travplan Controller의 rollout은 `SwerveModel`이고 불확실성이 없다. TravMap의 σ 채널은 있지만 `RiskCost`의 부드러운
비용으로만 쓰인다. 위 확률 제약은 σ를 **제약을 조이는 양**으로 바꾸는 방법이다. MPPI는 제약을 벌점으로 다루므로 그대로 옮기려면
벌점 문턱을 σ에 따라 움직이게 하는 형태가 된다.

</details>

**travplan에 주는 의미.** ==travplan Controller는 세 갈래 가운데 첫째만 건드리고 있고, 둘째는 아예 비어 있다.== 순서를 이렇게 본다.
첫째, 잔차에 **불확실성을 붙인다.** E.3의 HDVIO2.0은 잔차를 배우지만 얼마나 믿을지를 내지 않는다. E.2의 PETS식 앙상블이나 여기의 GP로
바꾸면 그 값이 나온다. 둘째, 그 불확실성과 TravMap의 σ로 **비용이 아니라 제약을 조인다.** 지금 σ는 `RiskCost`의 한 항일 뿐이어서, 지도가
못 본 곳을 지날 때 제어가 더 조심스러워지지 않는다. 셋째, C.4에 적은 예측 안전 필터를 얹되 **PCBF의 회복 장치까지** 가져온다.
travplan에서 안전 대체 정책은 Planner D의 이전 계획이나 GuidancePlanner 경로이고, 필터가 실행 불가능해지는 상황은 가림으로 치명 링이
갑자기 나타날 때(TP-0047, TP-0067)다. 그때 "돌아올 방향"을 주는 것이 PCBF의 몫이다.

둘째 갈래도 값이 있다. travplan의 MPPI 비용 가중치는 지금 손으로 정한다. 폐루프 성능에서 가중치를 추론하는 방법은 벤치마크가 이미
자동화돼 있으므로(`scripts/run_benchmark.py`) 붙이기 쉽다. 다만 MPPI는 개발 계획에서 빠져 있으므로(§E 머리말) 지금은 기록만 해 둔다.
이 갈래를 실제 코드로 어떻게 돌리는지는 E.6이다. 셋째 갈래를 Planner 쪽에서 푸는 길(생성 과정 안에 barrier를 넣기)은 Planner 문서
B.8.2에 있다.


### E.6 이 계보의 공개 코드와, travplan이 실제로 가져올 것

**E.5가 논문이라면 이 절은 돌릴 수 있는 코드다.** 같은 그룹이 도구 셋을 공개해 뒀는데 travplan 적합도가 확연히 다르다. 그래서 여기에는
**넣지 않기로 한 것과 그 이유**도 같이 적는다.

| 도구 | 무엇인가 | travplan 적합도 |
|---|---|---|
| [l4acados](https://github.com/IntelligentControlSystems/l4acados) | 실시간 SQP 솔버 acados에 Python 학습 모델(GP·신경망)을 잔차로 꽂는 틀. 외부 sensitivity를 Python 모듈로 넘기고 Jacobian 근사·병렬화를 지원 | ==낮음== — Controller가 MPPI(샘플링)라 Jacobian 자체를 안 쓴다 |
| [ampyc](https://github.com/IntelligentControlSystems/ampyc) | 강건·확률 MPC를 Python으로 정리한 교육용 구현 모음 | 중간 — 제약 조이기를 구현할 때 읽을 코드 |
| [bayesopt4ros](https://github.com/IntelligentControlSystems/bayesopt4ros) | ROS 공식 배포판에 올라간 베이즈 최적화 노드 | ==높음== — 손으로 맞추는 문턱값이 지금도 많다 |

**bayesopt4ros — E.5에서 비어 있다고 적은 둘째 갈래가 여기 있다.** 이 그룹은 MPC 파라미터 추론을 베이즈 최적화로 구현한다. 문맥 베이즈
최적화로 차량 동역학 학습과 MPC 파라미터 튜닝을 함께 돌린 연구가 1:28 경주차에서 **3,000랩 넘게** 실측됐다
([arXiv:2110.02710](https://arxiv.org/abs/2110.02710), IROS 2022, Fröhlich·Küttel·Arcari·Hewing·Zeilinger·Carron). 여기서 "문맥"은 학습한
동역학 모델이 인코딩한 환경 조건이고, 조건이 바뀌어도 이전 조건의 데이터를 재사용해 적은 시행으로 랩타임을 줄인다.

**travplan에서 이게 지금 값이 있는 이유.** TP-0067에서 `shadow_depth_m`·`shadow_evidence_m`·`shadow_margin_m`을 손으로 맞췄다. 규칙
설계를 네 번 실패하고 다섯 번째에 통과했는데, 그 과정은 전부 사람이 후보를 내고 벤치마크를 돌린 것이다. travplan은 폐루프 평가가 이미
자동화돼 있어(`scripts/run_benchmark.py`, `scripts/eval_shadow_false_alarm.py`) 목적 함수가 준비돼 있다. 붙일 자리는 MPPI 가중치가
아니라 **`TravMapBuilder`의 문턱값들**이다(MPPI는 개발 계획 제외, §E 머리말). 문맥은 시나리오(내리막 연석·포트홀·배수로)로 두면 된다.
다만 성공률은 12/12처럼 이산적이고 잡음이 커서 목적 함수로 나쁘다. 오탐 셀 수와 치명 recall처럼 연속인 대리 지표를 써야 한다.

**l4acados·zero-order — 지금 쓸 것은 아니지만 길목을 표시해 둔다.** GP 잔차를 MPC에 넣으면 매 스텝 GP 추론과 그 Jacobian이 필요해
실시간이 어렵다. zero-order 근사는 **분산은 제약 조이기에 그대로 쓰되 Jacobian 기여만 떨어뜨려** SQP 반복을 싸게 만든다
([arXiv:2211.15522](https://arxiv.org/abs/2211.15522), European Journal of Control 74, 2023). l4acados는 이것을 acados 위에 일반화한
오픈소스다([arXiv:2411.19258](https://arxiv.org/abs/2411.19258), IEEE TCST). travplan Controller는 기울기를 안 쓰므로 이 가속 자체는
필요 없다. 의미는 다른 데 있다 — **E.5가 말한 "잔차에 불확실성을 붙이고 그것으로 제약을 조인다"가 실물에서 도는 형태로 공개돼 있다**는
것이다. MPPI를 유지하는 한 옮겨올 것은 분산 전파와 제약 조이기 공식이지 솔버가 아니다.

<details markdown="1">
<summary>자세히: zero-order 근사와 베이즈 최적화의 목적 함수</summary>

**zero-order 근사.** GP-MPC는 평균 $\mu_k$와 공분산 $\Sigma_k$를 함께 굴리는데, $\Sigma_k$가 평균 궤적에 의존하므로 SQP의 Jacobian에
$\partial \Sigma / \partial x$가 들어가 비용이 커진다. 이 항만 버리고 $\Sigma$는 **이전 반복의 궤적에서 고정**한 값 $\bar\Sigma_k$로 쓴다.
제약 조이기는 그대로 남으므로 보수성은 유지되고, 반복 한 번이 크게 싸진다.

$$ h^\top \mu_k \le b - \Phi^{-1}(1-\epsilon)\sqrt{h^\top \bar{\Sigma}_k h}, \qquad \bar{\Sigma}_k = \Sigma_k(\bar{x}_{0:k})\ \text{(이전 반복에서 고정)} $$

**문맥 베이즈 최적화.** 파라미터 $\theta$와 문맥 $c$에 대한 폐루프 성능 $f(\theta, c)$를 GP로 모델링하고, 획득 함수로 다음 시행을 고른다.
문맥을 입력에 넣었기 때문에 조건이 달라져도 이전 데이터가 사전 정보로 남는다.

$$ f \sim \mathcal{GP}\big(m(\theta, c),\ k\big((\theta,c), (\theta',c')\big)\big), \qquad \theta^\star(c) = \arg\max_\theta\ \mu_f(\theta, c) + \kappa\, \sigma_f(\theta, c) $$

**travplan 대입.** $\theta = (\texttt{shadow\_depth\_m},\ \texttt{shadow\_evidence\_m},\ \texttt{shadow\_margin\_m})$, $c$는 시나리오,
$f$는 `eval_shadow_false_alarm.py`의 (오탐 셀 수, 치명 recall) 가중합. 시행 하나가 4 시나리오 × 3 seed라 수십 분이므로, 시행 예산이
작은 베이즈 최적화가 격자 탐색보다 맞는 도구다.

</details>

**넣지 않은 것과 이유.** 목록에 있던 나머지는 확인은 했지만 문서에 절을 주지 않았다.

- **강건 MPC의 system level synthesis·외란 피드백 계열**(Leeman 외, [IEEE TAC 2025](https://arxiv.org/abs/2301.04943);
  [arXiv:2509.18760](https://arxiv.org/abs/2509.18760), ICRA 2026, [코드](https://github.com/antoineleeman/robust-nonlinear-mpc)).
  명목 모델·외란 피드백 이득·모델 오차 상한을 순차 볼록 계획으로 함께 최적화해 강건 제약 만족과 재귀 실행 가능성을 보장한다. 이론은
  좋지만 **MPPI를 버려야 들어온다.** 그리고 ==travplan의 주된 불확실성은 동역학의 외란이 아니라 지각이다== — 못 본 셀, 가림이 만든 그림자,
  지도의 σ다. 이 그룹의 장치들은 외란 쪽에 맞춰져 있어 옮길 때 대응이 1:1이 아니다.
- **안전 탐색 계열**(Koller·Berkenkamp·Turchetta·Zeilinger, [arXiv:1906.12189](https://arxiv.org/abs/1906.12189); Prajapat 외,
  [arXiv:2402.06562](https://arxiv.org/abs/2402.06562)). 실물에서 동역학을 탐색하며 배우는 설정이다. travplan은 시뮬에서 학습하고 실물
  온라인 학습 계획이 없어(PRD P1) 지금은 쓸 자리가 없다. 다만 "탐색해도 되는 영역을 불확실성으로 정한다"는 발상은 L1 인식 루프에서 미관측
  영역을 다룰 때 다시 볼 값이 있다.

**출처를 바로잡은 것.** 받은 목록에 서지가 어긋난 항목이 셋 있었다.

1. "Annual Reviews 2024, Carron 외, *Learning-based MPC: Toward Safe and Efficient Real-World Autonomy*"는 찾지 못했다. 확인되는 것은
   Hewing·Wabersich·Menner·Zeilinger, *Toward Safe Learning in Control*, Annual Review 2020이고 **E.5가 이미 그 논문**이다.
2. "ECC 2023 zero-order"는 European Journal of Control 74(2023) 게재분이다. "TCST 2025 Zero-Order Approximations"의 저자 목록
   (Lahr·Näf·Wabersich·Frey·Carron·Diehl·Zeilinger)은 **l4acados 논문의 것**이다. 둘은 다른 논문이다.
3. "Automatica 2021 예측 안전 필터"는 C.4에 이미 있는 2018년 논문의 학술지판이다.

**비용 함수를 역으로 배우는 갈래**(Didier의 이중 수준 최적화로 인용된 항목)는 그 서지를 확인하지 못했다. 확인되는 가까운 연구는
Menner·Worsnop·Zeilinger의 제약 역최적제어(IEEE TCST)로, **시연에서** 비용 함수를 역으로 뽑는 방법이다. travplan에는 시연이 아니라
벤치마크 점수가 있으므로 같은 자리에 들어갈 도구는 역최적제어가 아니라 위의 베이즈 최적화다.


### E.7 Zeilinger 그룹 더 보기: 경로를 품은 MPC, 성능을 지키는 자동 튜닝, 실험 플랫폼

**E.5와 E.6이 "학습 모델 위의 보장"이었다면, 이 절은 같은 그룹이 그 보장을 로봇 내비게이션과 튜닝 절차에 옮긴 결과다.** 그룹은 ETH Zürich
IDSC(Institute for Dynamic Systems and Control)의 Intelligent Control Systems 그룹이고, Melanie N. Zeilinger 교수가 이끈다. 아래 논문 대부분에
Andrea Carron이 함께 올라 있다. 2026-09 기준 travplan에 닿는 결과는 셋이다. ==가장 가까운 것은 전역 경로를 MPC 최적화 안에 넣어 막힘 없이 보장을 유지한 내비게이션
MPC다.== 이것이 travplan의 Planner와 Controller 경계를 어떻게 그을지에 대한 한 답이다.

| 결과 | 무엇인가 | travplan에서 |
|---|---|---|
| 경로를 품은 MPC (2025) | Dijkstra 경로 구간을 MPC 결정 변수에 넣고 재귀 실행 가능성·충돌 회피를 보장 | GuidancePlanner → Controller 경계, Planner D 멈춤 |
| COAT-MPC (RA-L 2025) | 성능이 문턱 아래로 떨어지지 않게 제약을 건 베이즈 최적화 튜너 | `TravMapBuilder` 문턱값 튜닝(E.6 bayesopt4ros의 개선판) |
| Chronos·CRS (ICRA 2023) | 1:28 소형 차량과 제어·추정 소프트웨어 틀 | 실험 플랫폼 설계의 참고 |

**경로를 품은 MPC — 전역 경로를 최적화 안에 넣어 막힘과 보장을 함께 푼다**([arXiv:2509.15917](https://arxiv.org/abs/2509.15917),
Köhler·Zhang·Soloperto·Carron·Zeilinger, 2025-09, 2026-03 개정, [코드](https://github.com/IntelligentControlSystems/ClutteredEnvironment)).
지평이 짧은 MPC는 장애물이 빽빽하면 목표 쪽 벽 앞에서 멈춘다. 전역 경로를 참조로만 넘기면 이 멈춤은 풀리지만, 참조를 바꿀 때마다 보장이 깨진다.
이 방법은 가시성 그래프 위의 Dijkstra 최단 경로에서 앞쪽 구간 3개를 **MPC의 결정 변수**로 올린다. MPC는 궤적과 함께 "궤적이 끝나는 인공 정지점"과
"그 정지점에서 목표까지 이어지는 직선 구간들"을 같이 최적화한다. 비용은 추종 비용에 구간 길이의 합을 더한 것이다. 구간이 장애물과 겹치지 않는다는
제약과 종단 정지 제약 덕분에 재귀 실행 가능성, 충돌 회피, 목표 수렴이 보장된다. 목표가 운행 중에 바뀌어도 보장은 유지된다.

동작은 이렇다. 장애물은 부풀린 볼록 다면체이고, 충돌 회피는 분리 초평면 승수로 매끄럽게 바꾼 제약이다. 로봇은 운동학 자전거 모델(상태 6, 입력 2)이고,
지평 20스텝을 20 Hz로 acados SQP-RTI가 푼다. 전역 경로를 넣는 비용은 계산 시간 17–35%다. 무작위 밀집 환경 시뮬레이션에서 성공률은 100%였고,
전역 경로 없는 MPC는 빽빽한 장면 대부분에서 멈췄다. 1:28 소형 차량 실물에서 사람이 목표를 바꿔 주면 50–100 ms 안에 반응했고, 새 목표에 2–3초
안에 도달했다.

**travplan에 주는 의미.** ==이 논문의 멈춤은 Planner D의 이전 8/12 멈춤과 같은 종류다.== 그때 원인은 MPPI 시간 참조 모드에 진행 항이 없는
것이었고(`docs/ARCHITECTURE.md` §4), 진행 항을 더해 12/12가 됐다. 이 논문은 같은 문제를 "경로 구간 길이를 비용에 넣고, 구간 자체를 최적화
변수로 둔다"로 푼다. travplan에 그대로 들어오지는 않는다. 두 가지가 다르기 때문이다. 첫째, travplan Controller는 기울기 없는 MPPI이고 최적화기는
건드리지 않는다는 규칙이 있다. 둘째, TravMap은 볼록 다면체가 아니라 격자 비용 지도다. 옮길 수 있는 것은 **구조**다. GuidancePlanner의
Dijkstra 경로에서 "앞 구간의 남은 길이"를 `CostTerm`의 종단 항으로 두면, Planner D의 궤적이 짧게 끝나도 Controller가 목표 쪽 진행을 잃지 않는다.
waypoint를 건너뛰는 규칙(논문의 중간 목표 갱신)은 Planner D에 subgoal을 넘길 때 그대로 쓸 수 있다.

**COAT-MPC — 튜닝하는 동안에도 성능이 문턱 아래로 떨어지지 않게 한다**([arXiv:2503.07127](https://arxiv.org/abs/2503.07127),
Gassol Puigjaner·Prajapat·Carron·Krause·Zeilinger, IEEE RA-L 2025). E.6의 bayesopt4ros는 좋은 파라미터를 적은 시행으로 찾지만, 탐색 도중에
나쁜 파라미터를 시험하는 것은 막지 않는다. COAT-MPC는 폐루프 성능을 GP 사후분포로 두고, **성능이 정한 문턱 이상일 확률이 높은 영역 안에서만**
낙관적인 후보를 고른다. 문턱 제약은 임의로 높은 확률로 만족되고, 유한 시간 안에 최적 성능으로 수렴한다는 증명이 있다. 자율 경주에서 기존
베이즈 최적화보다 제약 위반과 누적 regret이 모두 작았다.

**travplan에 주는 의미.** E.6에서 붙일 자리로 적은 `TravMapBuilder`의 문턱값 튜닝(`shadow_depth_m`, `shadow_evidence_m`, `shadow_margin_m`)은
목적이 둘로 갈린다. 오탐 셀 수는 줄이고, 포트홀 치명 재현율은 지켜야 한다. ==COAT-MPC의 형식은 이 요구와 정확히 맞는다.== 목적 함수는 오탐 셀 수,
제약은 "치명 재현율 ≥ 0.88(TP-0067 값)"으로 두면 된다. 튜닝 중에 재현율을 깎는 후보를 시험하지 않으므로, 벤치마크 시행을 버리지 않는다.
TP-0067에서 사람이 네 번 실패하고 다섯 번째에 통과한 과정이 이 탐색의 대상이다.

**예측 안전 필터를 실물 경주에 올린 연구**([arXiv:2102.11907](https://arxiv.org/abs/2102.11907), Tearle·Wabersich·Carron·Zeilinger, IEEE RA-L
2021)도 같은 그룹이다. C.4의 예측 안전 필터를 학습 기반 경주 제어기 뒤에 붙여 소형 차량에서 돌렸다. C.4의 이론이 실시간 차량에서 돈다는 근거로
기록해 둔다.

**Chronos·CRS — 이 그룹 실험이 돌아가는 소형 차량과 소프트웨어**([arXiv:2209.12048](https://arxiv.org/abs/2209.12048), Carron 외, ICRA 2023,
[코드](https://github.com/IntelligentControlSystems/crs), BSD-2-Clause). Chronos는 전자부를 공개한 1:28 차량이고, CRS는 시스템 식별·상태 추정·
MPC·다중 에이전트 조정을 한 틀에 넣은 소프트웨어다. 위의 경로를 품은 MPC, E.6의 문맥 베이즈 최적화, 이 절의 안전 필터 실험이 모두 이 플랫폼에서
나왔다. travplan에는 직접 쓸 코드가 아니다. 다만 "같은 소형 플랫폼 위에서 식별·추정·제어를 한 저장소로 반복한다"는 운영 방식은 P1 Isaac 폐루프를
실물로 옮길 때 참고할 값이 있다.

**공개 코드(2026-09, GitHub 별).** [ClutteredEnvironment](https://github.com/IntelligentControlSystems/ClutteredEnvironment) 143,
[l4acados](https://github.com/IntelligentControlSystems/l4acados) 94, [ampyc](https://github.com/IntelligentControlSystems/ampyc) 32,
[bayesopt4ros](https://github.com/IntelligentControlSystems/bayesopt4ros) 19, [crs](https://github.com/IntelligentControlSystems/crs) 5.
COAT-MPC의 코드 공개는 확인하지 못했다.

**정리: 이 그룹에서 travplan이 가져올 순서.** 첫째, TP-0068·TP-0069의 GP 잔차와 σ 제약 조이기(E.5, `docs/design-gp-dynamics.md`). 둘째,
`TravMapBuilder` 문턱값을 COAT-MPC 형식으로 자동 튜닝한다. 셋째, Dijkstra 경로의 남은 길이를 Controller 종단 비용으로 넣는 구조를 Planner D
멈춤 대책의 후보로 둔다. 같은 층에서 다리 로봇 쪽이 푼 방식, 즉 학습 동역학에 실패 확률을 붙여 MPPI에 넣는 방식은 Planner 문서 B.14(ETH RSL)에 있다.


### E.8 GP와 희소 GP: 잔차 모델의 선택지

**E.5–E.7이 "보장을 어떻게 만드나"였다면 이 절은 그 보장의 재료인 잔차 모델 자체다.** travplan이 실제로 구현하고 재 본
결과는 MPC 문서 M.3.6·M.3.8에 있고, 여기에는 계보와 고를 때 보는 축을 적는다.

**계보는 세 갈래다.**

| 갈래 | 대표 | 하는 일 | 비용 |
|---|---|---|---|
| 정확 GP | Rasmussen·Williams | $K^{-1}$을 그대로 푼다 | $O(n^3)$ 학습, $O(n)$/$O(n^2)$ 예측 |
| **유도점(inducing point)** | DTC·FITC → [Titsias 2009](https://proceedings.mlr.press/v5/titsias09a.html) VFE → Hensman SVGP | $m \ll n$개의 가상 입력으로 사후분포를 요약 | $O(nm^2)$, 예측 $O(m)$/$O(m^2)$ |
| **유한 기저(random features)** | Rahimi-Recht, Lázaro-Gredilla 2010 (sparse spectrum) | 커널을 $D$차원 특징 사상으로 바꿔 베이즈 선형회귀로 | $O(D^3)$ 한 번, 예측 **$O(D)$, 데이터 양과 무관** |

**유도점 계열에서 갈리는 지점은 보정 방향이다.** FITC는 잡음을 입력에 따라 다르게 잡을 수 있어 **잡음을 과소평가하고
과신하는** 쪽으로 틀리고, Titsias의 VFE는 참 사후분포와의 KL을 줄이는 하한을 올리므로 **보수적으로** 틀린다. 이 차이를
실험으로 정리한 것이 [arXiv:1606.04820](https://arxiv.org/abs/1606.04820)(Bauer·van der Wilk·Rasmussen)이다.
==안전에 쓰는 분산이라면 과신하는 근사를 고르면 안 된다.==

**온라인·스트리밍.** 제어에서는 데이터가 계속 들어온다. 고정 예산으로 활성 집합을 관리하는 원조가 Csató·Opper의
sparse online GP(Neural Computation 2002)이고, 여기에 하이퍼파라미터 갱신까지 변분으로 묶은 것이
[Streaming Sparse GP](https://arxiv.org/abs/1705.07131)(Bui·Nguyen·Turner, NeurIPS 2017)다. travplan이 쓰는 고정 크기
딕셔너리는 전자의 가장 단순한 형태다(M.3.6).

**로봇 제어에서 실제로 쓰인 방식.**

| 연구 | 무엇 | 희소화 |
|---|---|---|
| [Data-Driven MPC for Quadrotors](https://arxiv.org/abs/2102.05773) (RA-L 2021, UZH RPG) | 공력 잔차를 GP로 배워 NMPC에 넣어 고속 추종 오차 **70% 감소** | 400점에서 뽑은 **유도점 20개**. 15–25가 성능·계산의 최적 구간이었다 |
| [Computationally Efficient Data-Driven MPC](https://arxiv.org/abs/2305.17254) (2023) | 위의 후속, 계산을 더 줄임 | 유도점 |
| [GaPT](https://arxiv.org/abs/2303.08181) (ICRA 2023) | 온라인 회귀 툴킷, 쿼드로터 동역학 | 스트리밍 |
| [Multi-Sparse GP](https://arxiv.org/abs/2003.01802) (2020) | 반파라메트릭 제어(명목 + 잔차) | 다중 희소 GP |
| Cautious MPC (E.5) | GP 분산을 확률 제약으로 | 정확 GP + zero-order(E.6) |

==쿼드로터 쪽 숫자가 특히 참고할 만하다 — **유도점 20개**로 실물 70% 개선을 냈다.== 잔차 모델은 크지 않아도 된다는 뜻이다.

**고를 때 보는 축은 넷이다.** 정확도, **보정 방향**(과신인가 보수인가), 갱신·예측 시간, 그리고 **분포 밖 거동**이다.
마지막 축이 제어에서 특히 중요한데, MPC의 예측 지평은 로봇이 아직 가 보지 않은 곳을 지나므로 질의가 늘 학습 분포 가장자리에
있기 때문이다. travplan에서 이 넷을 모두 재 본 표가 M.3.8이다.


### E.9 모바일 로봇에 GP를 붙인 사례들

**E.8이 방법이면 이 절은 실물이다.** 쿼드로터·로봇 팔은 사례가 많지만 travplan과 설정이 같은 것은 **바퀴로 실외를 달리는
로봇**이다. 그쪽만 모았다.

먼저 틀을 하나 빌린다. Zeilinger 그룹이 2025년에 GP-MPC를 정리하면서 남은 과제를 셋으로 꼽았다
([arXiv:2502.02310](https://arxiv.org/abs/2502.02310), Scampicchio·Arcari·Lahr·Zeilinger). ==이 셋이 travplan이 실제로
부딪힌 것과 같다.==

| 서베이가 꼽은 과제 | travplan에서 만난 형태 |
|---|---|
| (i) GP 회귀의 **확장성** | 정확 GP는 1,400점에서 refresh 121 ms — 제어 주기 밖 (MPC 문서 M.3.8) |
| (ii) 다루기 쉬운 MPC로 만드는 **근사** | 잔차 평균을 acados 파라미터로 → 0차 근사 (M.3.6) |
| (iii) 운용 중 데이터로 하는 **온라인 갱신** | 고정 크기 딕셔너리 + 주기적 재분해 (M.3.6) |

**바퀴 로봇 사례.**

| 연구 | 로봇 | GP가 배운 것 | 실측 규모 |
|---|---|---|---|
| [LB-NMPC](https://onlinelibrary.wiley.com/doi/abs/10.1002/rob.21587) (Ostafew·Schoellig·Barfoot, JFR 2016) | 실외 지상 로봇 **3종, 50–600 kg** | 간단한 사전 차량 모델 위의 **외란**을 상태·입력의 함수로 | **3 km 주행**, 0.35–1.2 m/s, 시각 기반 항법(GPS 없음) |
| [Robust Constrained LB-NMPC](https://journals.sagepub.com/doi/10.1177/0278364916645661) (같은 팀, IJRR 2016) | 위와 같음 | 위 + 제약 강건화 | 반복 경로 추종 |
| [Learn Fast, Forget Slow](https://arxiv.org/abs/1810.06681) (McKinnon·Schoellig, RA-L 2019) | **900 kg 지상 로봇** | 반복 과제에서 **변해 가는** 동역학 | **3.0 km**, 물리적·인공적 동역학 변화 |
| [Probabilistic Motion Model](https://arxiv.org/abs/2402.18065) (Trivedi 외, ICRA 2024) | 스키드 스티어 오프로드 | **타이어-지면 상호작용**이 속도에 주는 비선형 | 미지 지형으로 일반화 |
| [MPC + On-line Sparse GP](https://www.sciencedirect.com/science/article/pii/S240589631731635X) (IFAC 2017) | 스키드 스티어 | 명령 속도 → 실제 속도 | **온라인 희소 GP**로 주행 중 갱신 |
| Cooperative GP-MPC (2026) | 다중 에이전트 내비 | 잔차 + 그 불확실성을 **확률 제약 충돌 회피**에 | 분산 최적화 |

**Ostafew의 구조가 travplan과 같다.** 명목 모델은 단순하게 두고 그 위의 외란만 GP로 배워 NMPC에 넣는다. 규모도 비슷하다 —
0.35–1.2 m/s는 travplan의 1.5 m/s와 같은 자리이고, 50–600 kg은 AntBot의 60 kg을 포함한다.

**그런데 같은 연구실의 후속이 GP를 버렸다.** McKinnon·Schoellig는 900 kg 로봇 3 km 실측에서 **가중 베이즈 선형회귀(wBLR)가
GPR보다 평균도 불확실성도 더 정확했다**고 보고한다. 계산이 싸고, 지평을 길게 볼 수 있고, 최적화가 쉬우며, 새 운용 조건으로
튜닝 없이 일반화했다. 그 위에 Tube MPC를 얹어 불확실성 증가를 눌렀다.

==이 결과를 travplan의 실측이 그대로 따라간다.== M.3.6에서 잰 잔차는 $dv_x$·$dv_y$에서 **선형모형이 GP와 같았고**
($R^2$ 0.71/0.95), GP가 이긴 곳은 $d\omega$ 하나였다. 이유도 같다 — 바퀴 로봇 잔차의 큰 몫은 **액추에이터 지연**이고
그것은 선형이다. 비선형은 조향 포화와 비동축 스크럽처럼 요 축에 몰린다.

**그래서 셋을 기억해 둔다.**
1. **GP를 쓰는 이유는 "더 잘 맞아서"가 아니다.** 지연이 지배하는 채널에서는 선형회귀로 충분하다. GP는 **비선형이 남는
   채널**과 **분산이 필요한 곳**에 쓴다.
2. **E.8의 RFF는 사실상 wBLR의 커널판이다.** 무작위 특징 위의 베이즈 선형회귀이므로, McKinnon의 결론과 travplan의
   RFF 결과(정확도는 정확 GP에 근접, 예측 0.21–0.35 ms)가 같은 이야기를 한다.
3. **스키드 스티어 쪽이 슬립을 다룬다.** travplan의 비동축 스워브는 스키드 스티어보다 슬립이 적지만, 지형 의존 슬립을
   GP로 배우는 방식(Trivedi 2024)은 TP-0033을 켠 뒤 그대로 참고할 수 있다.


### E.10 GP가 모바일 로봇에서 앉는 자리는 셋이다

E.9는 **동역학 잔차** 한 자리만 봤다. 사례를 더 모으니 바퀴 로봇에서 GP가 앉는 자리가 셋이고, travplan에는 셋 다 대응하는
칸이 이미 있다.

| 자리 | 회귀하는 것 | travplan의 대응 |
|---|---|---|
| ① 동역학 잔차 | (상태, 입력) → 실현 오차 | E.9, TP-0068 (MPC 문서 M.3.6) |
| ② 지형 → 슬립·통과성 | 지형 기하·종류 → 슬립비, 통과 비용 | **TravNet 자리**(인식 A.7, TP-0010·0022), TP-0033 |
| ③ 지도 자체 | 관측한 점 → 고도장 + 불확실성 | **TravMap의 `ELEV`·`SIGMA` 채널** |

**② 지형 → 슬립.** 행성 탐사차 쪽이 이 갈래를 가장 오래 팠다. 시각으로 분류한 지형 종류마다 **기하 → 슬립**을 GP로 배우고
([Locally-adaptive slip prediction](https://ieeexplore.ieee.org/document/7989646/), ICRA 2017), 종·횡 슬립의 평균과 최댓값을
신뢰구간과 함께 낸다([Applied Sciences 2022](https://www.mdpi.com/2076-3417/12/9/4789)). 예측한 통과성을 확률적으로 융합해
경로 계획에 넣은 것이 [arXiv:2303.01169](https://arxiv.org/abs/2303.01169)다.

주장 두 개가 travplan에 그대로 걸린다. 첫째, ==**현지에서 모은 데이터로 회귀한 것이 미리 보정해 둔 슬립 곡선보다 평균도
불확실성도 낫다.**== 둘째, **국소 적응의 이득이 고슬립 모래에서 가장 크다** — 즉 위험한 구간이 곧 모델이 약한 구간이고,
거기서 온라인 갱신이 가장 값지다. M.3.6의 고정 크기 딕셔너리가 하는 일이 바로 이것이다.

travplan에서 이 자리는 TravNet이다. ==지금 TravNet은 점 추정이라 σ를 내지 않는다.== 같은 자리에 GP(또는 희소 GP)를 두면
`TravMap`의 `SIGMA` 채널이 학습된 값으로 채워지고, 그것이 TP-0069가 제약을 조일 재료가 된다. 통과성 추정 전반의 지형은
[A Survey of Traversability Estimation](https://arxiv.org/abs/2204.10883)에 정리돼 있다.

**③ 지도 자체.** GP를 지형 모델로 쓰는 계보가 따로 있다(Vasudevan·Ramos·Nettleton·Durrant-Whyte, *Gaussian process modeling of
large-scale terrain*, JFR 2009). 다중 해상도이고, 불확실성을 자연스럽게 다루며, **관측 결손**(가림, 먼 거리의 성김)에 대응한다.
travplan이 미관측 칸을 NaN으로 두고 그림자 상한·깊이 prior로 메우는 자리(TP-0044·0047·0067)와 같은 문제다. 격자 전체에 GP를
돌리는 비용이 걸림돌이고, 최신판은 Neural Process로 바꿔 푼다([arXiv:2508.03890](https://arxiv.org/abs/2508.03890),
off-road 고도 모델링).

**그리고 앞서 적은 것을 하나 고친다.** MPC 문서 M.1에 "MPPI에는 hard 제약이 없으니 GP 분산을 쓰려면 acados NMPC가 필요하다"고
적었다. ==그렇지 않다.== [Data-Driven Sampling Based Stochastic MPC](https://arxiv.org/abs/2411.03289)(Trivedi 외, ICRA 2025,
E.9의 스키드 스티어 운동 모델과 같은 연구실)는 동적 유니사이클에 GP 잔차를 더하고 **장애물 회피와 경로 추종을 확률 제약으로
세워 MPPI로 푼다.** GPU 가속으로 실시간이고 스키드 스티어 실물에서 검증했다.

그래서 travplan에는 길이 둘 다 열려 있다.

| 길 | 내용 | 강점 | 상태 |
|---|---|---|---|
| (a) acados NMPC + 조인 제약 | 잔차 평균을 파라미터로, 분산으로 제약을 조인다 | **hard 제약·튜브·0차 GP** | 정적 38/40, GP 평균으로 plant 37 → 44/48(MPC 문서 M.3.10–M.3.12). 분산 조임(TP-0069)이 다음 |
| (b) MPPI + chance constraint | 샘플 비용에 확률 제약을 세운다 | **비평활 비용**(치명 셀, 이진 충돌)을 그대로 | 구현(TP-0076). 0선을 실패 경계에 맞춘 뒤(TP-0119) plant 96 에피소드 89/96, 기준 88/96과 차이는 유의하지 않다. 남은 치명 실패에 기하 원인은 없고 지연 편향이 유력하다(MPC 문서 M.3.13–M.3.14) |

==2026-09-30에 "MPPI는 개발 계획 제외" 규칙이 해제됐다(CLAUDE.md, PRD §7).== 둘 중 하나를 고르는 것이 아니라
**둘 다 개발하고 같은 벤치마크에서 비교한다.** 강점이 갈리기 때문이다 — MPPI는 절벽 비용을 샘플로 넘고, NMPC는 제약을
형식적으로 건다. 잔차 GP와 ESDF는 둘이 공유하므로 두 번 만들 것은 없다.

**마지막으로 보도 배달 자체.** [Robust Route Planning for Sidewalk Delivery Robots](https://arxiv.org/abs/2507.12067)(2025)는
층이 다르다 — 동역학이 아니라 **주행 시간의 불확실성**을 집합으로 잡아 경로를 고른다. travplan의 전역 경로 위쪽 층이고,
TP-0038의 100 m당 지표와 이어 볼 값이 있다.

#### 고도 불확실성을 바퀴 접촉의 최댓값으로 닫힌 형태로 전파한다

**바퀴가 놓이는 높이는 바퀴 발자국 안 칸 높이의 최댓값이다. 이 연구는 칸마다 가우시안 불확실성이 있을 때 그 최댓값의 평균과 분산을 Clark의 근사로 닫힌 형태로 구한다**
([arXiv:2610.06103](https://arxiv.org/abs/2610.06103), 2026-10, ICRA 2027 투고, CTU Prague, Kučera·Zimmermann). 코드는 공개 예정이라고만 적었다.
==평균 지도에서 이긴 칸 하나로만 선형화하면 최댓값의 평균이 부푸는 몫과 경쟁하는 칸의 분산을 놓친다.==

**동작 방식.** 두 가우시안의 최댓값의 1·2차 모멘트(Clark 1961)를 발자국 칸에 차례로 적용해 접고, 접을 때마다 가우시안으로 모멘트를
맞춘다. 공유하는 지도 칸과의 공분산도 따라간다. 그 위에서 pitch·roll 제곱합 같은 2차 경로 비용의 평균과 분산을 가우시안 2차형식의
정확한 공식으로 낸다. 경로 전체를 합치면 표준편차가 여전히 작게 나와서, 매개변수 둘로 된 보정 법칙을 주행 두 개에 맞춰 곱한다.
경로 순위는 평균에 표준편차의 배수를 더한 가우시안 CVaR(q = 0.90)로 매긴다.

**결과.** BASEPROD 반사막 로버 고도 데이터의 보지 않은 주행 18개를 두 지도 조건(미리 보기, 지나온 뒤)에서 4 m 창 317개와 323개로 잘라 2만 표본 몬테카를로와 비교했다. 보정한 접기의
CVaR 오차 중앙값은 선형화보다 2.7–3.4배 작았다. 기준 최선 경로를 고른 비율은 98%로, 선형화 93–96%, 평균 지도 88–90%보다 높다.
다만 미리 보는 조건에서 선형화와의 차이는 유의하지 않았다(p = 0.09). 계획 하나에 약 5.5 µs(RTX 3090, 계획 256개 × 40스텝)이고,
32표본 몬테카를로의 0.4배다. 저자가 적은 가장 큰 한계는 지도 자체의 보정이다. 드론 측량과 비교하니 ±1σ 안에 드는 점이 20–21%뿐이었다
(명목 68%). 실험은 닫힌 루프 주행이 아니라 오프라인 평가다.

**travplan에 주는 의미.** 위 표의 ③(지도 자체)과 확률 제약 길 (b)를 잇는 계산이다. TravMap에는 `ELEV`와 `SIGMA`가 있다. 지금 `SIGMA`는
`RiskCost`(CVaR)에서 cost에 더하는 몫으로만 들어가고, rollout 자세(`terrain_attitude`)는 평균 고도의 기울기 채널로 계산하고, 바퀴 접촉 높이는 따로 계산하지 않는다. 바퀴 네 개의 접촉 높이를
접기로 계산하면 rollout마다 pitch의 평균과 분산이 나오고, 그 CVaR를 `CostTerm` 하나로 넣을 수 있다. 계획 하나에 마이크로초 단위라
768 rollout × 40스텝에도 부담이 작다. 다만 이 수치는 GPU 커널 기준이라 PyTorch 구현은 따로 재야 한다. 순서는 이 논문의 마지막 결과가 정한다. σ가 실제 오차를 덮지 못하면 전파를 정확히 해도 이득이 없다.
그래서 L1 매퍼의 `SIGMA`가 실제 고도 오차를 얼마나 덮는지(인식 문서의 지도 품질 지표)를 먼저 잰다. C.2의 DUCCT-MPPI 보정 평가와 같은 교훈이다.

![Contact-max uncertainty Fig. 4](https://arxiv.org/html/2610.06103v1/rover.png)
*그림 — 접촉 최댓값 전파 (Fig. 4): BASEPROD 고도 지도의 4 m 창. 평균 지도를 CVaR 위험으로 칠하고 위험이 가장 큰 자리에 로봇을 그렸다. 뒤쪽 접촉의 경쟁과 스텝별 비용의 ±1σ 띠도 보인다. 출처: [arXiv:2610.06103](https://arxiv.org/abs/2610.06103)*

<details markdown="1">
<summary>자세히: 접촉 높이와 Clark의 최댓값 모멘트</summary>

**접촉 높이.** 바퀴 발자국의 칸 $c$마다 불확실한 높이 $h_c$와 바퀴 모양에 따른 기하 오프셋 $\kappa_c$가 있다.

$$ e = \max_{c}\ (h_c + \kappa_c), \qquad h_c \sim \mathcal N(\mu_c, \sigma_c^2) $$

**Clark의 두 변수 최댓값.** $X_1, X_2$가 결합 가우시안이고 $\theta^2 = \sigma_1^2 + \sigma_2^2 - 2\rho\sigma_1\sigma_2$, $\alpha = (\mu_1 - \mu_2)/\theta$이면 평균은 다음과 같다.
$\Phi$, $\varphi$는 표준 정규 누적분포와 밀도다. 2차 모멘트도 같은 꼴로 닫힌다.

$$ \mathbb E[\max(X_1, X_2)] = \mu_1 \Phi(\alpha) + \mu_2 \Phi(-\alpha) + \theta\, \varphi(\alpha) $$

마지막 항 $\theta\,\varphi(\alpha)$가 Jensen 부등식으로 평균이 부푸는 몫이다. 두 칸의 평균이 비슷할수록($\alpha \approx 0$) 커지고, 선형화는 이 몫을 0으로 둔다.

**보정.** 접기를 여러 번 하면 표준편차를 과소 추정한다. 저자는 경쟁 깊이 $\alpha_w$에 대한 법칙 $d(\alpha_w) = 1 - \beta e^{-\gamma \alpha_w}$($\beta = 0.110$, $\gamma = 1.02$)를 맞추고 예측 표준편차에 $1/d$를 곱한다.

**travplan에 주는 것.** 포트홀 가장자리와 연석처럼 높이가 다른 칸이 한 바퀴 아래서 경쟁하는 곳이 travplan 치명 실패가 나는 곳이다. 평균이 부푸는 몫이 바로 거기서 커진다.

</details>

---

<!-- tab: 안전 필터 -->

## C. 동적 장애물 안전 필터

==**보행자처럼 움직이는 장애물은 두 가지 방식으로 다룬다.**== 예측을 비용에 녹여 최적화가 알아서 피하게 하거나(비용 통합형), 어떤 명령이 나오든
마지막에 안전 필터가 최소한으로 고치게 한다(외부 필터형). travplan은 비용 통합형으로 시작했고, 외부 필터는 라이선스 문제가 풀리면 더한다.

### C.1 두 구조

```
(1) 비용 통합형 — travplan 채택(P2.4)                (2) 외부 안전 필터형 — CBF-QP 계열
┌──────────────┐                                    ┌──────────────┐    ┌──────────┐
│ MPPI 샘플링    │  비용(예측 위치와의 거리·CVaR)       │ 임의의 명령     │──▶ │ QP 안전   │──▶ 최종 명령
│ + CostTerm    │ ──────────────────▶ 최적 제어       │ (Controller 등)│    │ 필터      │   (최소 수정)
└──────────────┘                                    └──────────────┘    └──────────┘
 travplan RiskCost·시간가변 비용 레이어와                 OcclusionCBF, 표준 CBF-QP, CVaR-BF
 같은 CostTerm 인터페이스로 바로 붙는다
```

### C.2 방식별 설명

**시간가변 비용 레이어**(travplan 채택, P2.4·TP-0012) — 예측한 장애물 위치 주변에 거리에 따라 줄어드는 비용을 얹는다. 가장 쉽고 기존 구조를 그대로 쓴다.
구현이 끝났고, 횡단 보행자 시나리오에서 충돌을 1/3에서 0/3으로 줄였다. 지금은 `ControlRequest.dynamic_obstacles`로 Controller의 `RiskCost`에 들어간다.

**RA-MPPI / DRA-MPPI** — 장애물 위치 분포(가우시안·GMM)를 MPPI 샘플과 함께 몬테카를로로 뽑아, 충돌 확률이 임계를 넘는 궤적을 벌하거나 버린다.
travplan의 샘플링 + CVaR `RiskCost`와 구조가 가장 가깝다. DRA-MPPI는 RTX 2080 노트북 GPU에서 반복당 97–115 ms(약 5 Hz)이고 Orin 실측은 없다.
MPPI 자체를 개선하는 일이라 2026-09-25 개발 계획에서 뺐다.

<details markdown="1">
<summary>자세히: RA-MPPI와 DRA-MPPI의 방법과 수식</summary>

**RA-MPPI**([arXiv:2209.12842](https://arxiv.org/abs/2209.12842)). 원래 MPPI는 기대 비용만 줄인다(배경 0.2).

$$ \min_{v}\ J(v) = \mathbb{E}\Big[\phi(x_K) + \sum_{k=0}^{K-1}\Big(q(x_k) + \tfrac{\lambda}{2} v_k^\top \Sigma_\epsilon^{-1} v_k\Big)\Big], \quad x_{k+1} = F(x_k, v_k + \epsilon_k) $$

RA-MPPI는 시뮬레이션 모델 $F$를 더 일반적인 확률 시스템 $\tilde F(\tilde x_k, u_k, w_k)$의 기댓값으로 보고, 실현 궤적의 손실 $L(\tilde x)$에 **CVaR 제약**을 건다
(배경 0.3). 샘플마다 교란 $w$를 여러 번 뽑아 CVaR를 추정하고, 제약을 어기는 샘플에 벌점을 준다.

$$ \min_v J(v) \quad \text{s.t.}\quad \operatorname{CVaR}_\alpha\big(L(\tilde x)\big) \le C_u,\quad \tilde x_{k+1} = \tilde F(\tilde x_k, v_k, w_k) $$

**DRA-MPPI**([arXiv:2506.21205](https://arxiv.org/abs/2506.21205), IROS 2025). 보행자 위치를 가우시안 혼합(MoG)으로 예측하고, 여러 장애물과의 **결합 충돌 확률**에
확률 제약을 건다($r$: 로봇과 장애물 반경의 합, $\sigma$: 허용 충돌 확률).

$$ p_t^o(x, y) = \sum_{i=1}^{N_m} \phi_i\, \mathcal{N}\big(\mu_i(t), \Sigma_i(t)\big), \qquad \mathbb{P}\big[\lVert q_t - \delta_t^o \rVert_2 > r,\ \forall o\big] \ge 1 - \sigma,\ \ \forall t $$

이 확률을 MPPI 샘플 수백 개에 대해 몬테카를로로 병렬 추정해 비용에 넣는다. 가우시안이 아닌 예측도 근사 없이 다룬다. RTX 2080 노트북 GPU에서 반복당 97–115 ms.

**travplan과의 관계.** travplan `RiskCost`는 보행자를 등속 원판 + 시간에 따라 커지는 반경으로 예측하고, 겹침에 강한 벌점을 준다. 결합 확률을 몬테카를로로 재지는
않는다. MPPI 개선이라 계획에서는 뺐지만, 보행자 예측을 MoG로 바꿀 때 비용을 어떻게 만들지의 참고다.

</details>

**표준 CBF-QP** — 매 스텝 작은 QP를 풀어, barrier 함수가 음수가 되지 않도록 명령을 최소한으로 고친다. 보이는 장애물에만 반응하고 0.6–0.8 ms로 빠르다.

**OcclusionCBF** — 가려진 영역을 시간 인덱스 도달 가능 점유로 넉넉하게 추정하고, 백업 rollout이 그 점유 전체와 인증된 종단 집합에 대해 안전한지
검증한다. 그래서 사각지대에서도 **보이기 전에** 개입한다. 1.6–4.5 ms지만 **참조 구현이 상용 Gurobi를 요구**해서 보류했다.

| 감지 후 반응(일반 CBF-QP) | 감지 전 개입(OcclusionCBF) |
|---|---|
| ![reactive](https://github.com/user-attachments/assets/083a1d86-ab8d-4e66-93a2-674b9eb9d568) | ![proactive](https://github.com/user-attachments/assets/8537ae49-91c4-478e-aafa-c2fc742e17d9) |

**Risk Adaptive CVaR Barrier Functions**(IROS 2025) — CVaR와 동적 영역 기반 barrier 함수를 결합하고, 위험 수준을 상황에 맞게 스스로 조절한다.
공식 구현의 `requirements.txt`를 직접 확인한 결과 의존성은 `casadi`, `numpy`, `scipy`뿐이다. **Gurobi나 cvxpy가 아니라 오픈소스 CasADi**(내부적으로
qpOASES·IPOPT)로 푼다. OcclusionCBF와 달리 라이선스 걸림돌이 없고, travplan `RiskCost`가 이미 CVaR를 쓰므로 개념적으로도 가장 가깝다. TP-0014의
1순위 후보다.

![Adaptive CVaR-BF demo](https://raw.githubusercontent.com/Lawliet9666/Adaptive-CVaR-Barrier-Function/master/config/20obs/figures/adap_cvarbf_beta0.99_hdist_cone.gif)

<details markdown="1">
<summary>자세히: Adaptive CVaR Barrier Functions의 방법과 수식</summary>

**이산 CBF**(배경 0.4). $\alpha(r) = \gamma r$로 두면 $h(x_{k+1}) \ge (1-\gamma) h(x_k)$이고, 명목 명령 $\bar u_k$를 최소한만 고치는 QP로 강제한다.

**확률적 안전 → CVaR.** 장애물의 다음 상태가 확률 변수라 $h_{k+1}$도 확률 변수다. 충돌 확률 조건 $P(h_{k+1} \ge 0) \ge 1 - \beta$는 VaR 조건과 같고, 이를 CVaR로 강화한다.
시점마다 CVaR 연산을 합성한 CVaR-safety가 성립하면 안전 집합에 머문다.

$$ \min_{u_k \in \mathcal{U}} \lVert u_k - \bar u_k \rVert^2 \quad \text{s.t.}\quad \operatorname{CVaR}_\beta^{k}\big(h_{k+1}\big) \ge (1-\gamma)\, h_k $$

**문제: 고정 $\beta$의 딜레마.** $\beta$가 크면 제약이 느슨해져 장애물 가까이 가고(위험), 작으면 제약이 빡빡해져 QP가 풀리지 않거나 지나치게 보수적이 된다.

**해법: 매 스텝 $\beta$를 고른다.** 제약을 만족하는 제어 집합 $\mathcal{U}^k_\beta$가 비어 있지 않은 가장 작은 $\beta$(상한 $\beta_u$ 이하)를 쓴다. 안전하게 풀 수 있을 때는
가장 보수적으로, 그렇지 않을 때만 완화한다. 여기에 동적 영역 기반 barrier를 더하고, max 연산자는 보조 변수로 바꿔 **평범한 QP**로 만든다.

$$ \beta_k := \min\big\{\beta \in (0, \beta_u] \ \big|\ \mathcal{U}^k_\beta \neq \emptyset\big\} $$

구현은 CasADi(오픈소스)로 풀며 Gurobi가 필요 없다.

**travplan에 주는 것.** Controller(MPPI) 출력 뒤에 붙일 안전 필터의 1순위 후보다(TP-0014). $h$는 TravMap 치명 셀과 `DynamicObstacles` 원판까지의 거리로 만들 수 있다.

</details>

**OA-MPC / OACP / Control-Tree MPC** — 가림을 다루는 다른 대안들이지만 모두 48–200 ms로 Orin 예산 밖이다(OcclusionCBF 논문의 비교 기준).

#### DUCCT-MPPI와 위험 보정 평가: 확률 제약 MPPI는 입력 불확실성이 맞을 때만 안전하다

**확률 제약 MPPI는 위치 추정과 보행자 예측이 내는 불확실성이 맞다고 가정한다. 이 연구는 그 가정이 틀릴 때 생기는 실패를 닫힌 루프에서 재는 방법을 내놓는다**
([arXiv:2605.28330](https://arxiv.org/abs/2605.28330), 2026-05, IROS 2026 투고, Aschaffenburg 응용과학대). 코드 공개는 확인하지 못했다.
==불확실성이 과신이면 안전을 어기고, 과소신이면 멈추거나 위험이 문턱 아래로 묽어진다.==

**동작 방식.** 위치 추정 공분산을 이전 주기의 명목 궤적을 따라 무향 변환(UT, unscented transform)으로 한 번만 전파한다. 모든 rollout은
이 튜브 하나를 공유한다. 로봇 점유는 공분산의 주축 좌표에서 오차 함수로 닫힌 형태로 구한다. 보행자는 DRA-MPPI처럼 몬테카를로로 뽑아
결합 충돌 확률을 내고, 둘을 곱해 rollout의 스텝별 충돌 위험을 만든다. 위험은 비용에 더하는 벌점과, 문턱을 넘는 rollout을 버리는
기각에 함께 쓴다. 보정은 실행한 스텝의 예측 위험과 실제 충돌 여부를 Brier 점수와 로그 손실로 비교해 잰다. 둘 다 확률 예측을
채점하는 적정 점수 규칙(proper scoring rule)이다.

**결과.** Nav2·Gazebo의 TurtleBot3 시뮬레이션이고 실물은 없다. 6 × 40 m 복도에서 36 m를 주행하며 보행자 3·6·9명을 두고 설정마다 100번 이상 돌렸다.
9명에서 성공률은 Nav2 기본 MPPI 47.83%, DRA-MPPI 50.38%, DUCCT-MPPI 77.97%다. 보정을 일부러 틀어 본 실험이 이 연구의 핵심이다.
9명 조건에서 보행자 예측이 과신이면 로그 손실이 1.04를 넘는다. 예측은 과소신, 위치 추정은 과신으로 두면 성공률이 95.41%로 가장 높지만
도달 시간이 길어진다(멈춤). 두 모듈을 모두 과소신으로 두면 성공률이 67.33%로 떨어진다. 저자는 이를 확률 희석(probability dilution)이라 부른다.
위험이 넓게 퍼지면 스텝별 위험값이 작아지고, 그만큼 벌점이 작아진다. 실제로 평균 속도는 0.72에서 0.80 m/s로 오르고 평균 예측 위험은
1.59%에서 0.76%로 내려갔다. 로봇이 덜 조심하게 된 것이다. 계산 시간은 보고하지 않았다(RTX 4090, 20 Hz 설정).

**travplan에 주는 의미.** travplan `RiskCost`의 보행자 예측과 확률 제약 MPPI(`control/mppi/chance.py`, TP-0076)는 모두 입력 불확실성이
맞다고 가정한다. 이 보정 평가를 옮기려면 두 가지가 먼저 필요하다.

첫째는 확률 출력이다. `RiskCost`는 확률이 아니라 비용을 낸다. 보행자는 등속 원판에 시간에 따라 커지는 반경이고, 겹치면(층 비용 1 이상)
고정 벌점이 붙는다. 그래서 "실행 스텝에서 보행자와 겹치는 표본의 가중 비율" 같은 확률 출력을 먼저 정의해야 Brier 점수를 낼 수 있다.
`chance.py`는 GP 잔차의 위치 σ로 z 값을 내므로 정규 분포의 꼬리 확률로 바로 바꿀 수 있다.

둘째는 사건 수다. TP-0154의 720 에피소드에서 충돌은 8건이고, 원인은 이미 갈렸다(STATE.md의 TP-0160·0161·0162). 레벨 3의 4건은 모든 표본이
같은 hard 벌점에 걸린 포화였고, 등급화 벌점(`mppi_plant_lag_pg`)으로 없어졌다. bumps_potholes 레벨 0 seed 1의 4건은 조향 한계 때문에
비키지 못하고 멈춘 로봇에 보행자가 부딪힌 것이다. 8건으로는 스텝 단위 Brier 점수와 로그 손실이 가를 것이 거의 없다. 그래서 간격이
문턱보다 작아진 근접 사건까지 세어 신뢰도 도표(reliability diagram)를 그린다. 남는 질문은 레벨 0 도달이 116에서 107/120으로 준 것이
과소신 멈춤 탓인가이다. 확률 희석은 L1 belief의 `SIGMA`를 확률 제약에 넣을 때도 생긴다. 그래서 조임 폭을 정하기 전에 보정부터 잰다.

<details markdown="1">
<summary>자세히: DUCCT-MPPI의 점유 확률과 보정 점수</summary>

**로봇 점유.** 로봇과 보행자를 합친 한 변 $l$의 정사각형(반폭 $L$)으로 두고, 위치 공분산의 주축 좌표 $\xi_i$와 고윳값 $\lambda_i$로 점유 확률을 닫힌 형태로 쓴다.

$$ \mathcal P_{\text{occ}}(x, y) = \tfrac14 \prod_{i=1}^{2} \Big[\operatorname{erf}\Big(\tfrac{\xi_i + L}{\sqrt{2\lambda_i}}\Big) - \operatorname{erf}\Big(\tfrac{\xi_i - L}{\sqrt{2\lambda_i}}\Big)\Big] $$

**rollout 위험.** 보행자 표본 $N_{MC}$개의 결합 점유 $\mathcal P_{\text{joint}} = 1 - \prod_o (1 - \mathcal P_o)$에 로봇 점유를 곱해 더한다. 비용에는 $S_k \leftarrow S_k + \lambda_{\text{risk}} \sum_t \hat{\mathcal P}_{k,t}$로 더하고, $\hat{\mathcal P}_{k,t}$가 문턱을 넘으면 그 rollout을 버린다.

$$ \hat{\mathcal P}_{k,t} \approx \frac{l^2}{N_{MC}} \sum_j \mathcal P_{\text{joint}, j, t}\; \mathcal P_{\text{occ}}(x_j, y_j) $$

**보정 점수.** 실행 스텝의 위험 $\hat P_t = \sum_k w_k \hat{\mathcal P}_{k,1}$과 실제 충돌 $y_t \in \{0, 1\}$로 Brier 점수와 로그 손실을 낸다. 둘 다 작을수록 보정이 맞다.

$$ \mathrm{BS} = \frac1T \sum_t (\hat P_t - y_t)^2, \qquad \mathrm{LL} = -\frac1T \sum_t \big[y_t \log \hat P_t + (1 - y_t)\log(1 - \hat P_t)\big] $$

**적어 둘 것.** 두 식은 모두 충돌 확률의 상한이지만 같은 $\sigma$를 다른 뜻으로 쓴다. 제약은 충돌 확률 상한을 $1 - \sigma = 0.05$로 두는데, 기각 규칙은 $\hat{\mathcal P} > \sigma = 0.95$일 때만 버린다.
보고된 평균 예측 위험(0.76–1.59%)으로 보면 기각은 거의 일어나지 않는다. 안전은 사실상 벌점 항에서 나온다. 확률 희석이 바꾸는 것도 이 벌점의 크기다.

**travplan에 주는 것.** 위의 $\hat P_t$ 자리에 `RiskCost`가 실행 스텝에서 본 겹침 위험을, $y_t$ 자리에 벤치마크의 충돌 판정을 두면 된다.

</details>

#### DR2-MPPI: 예측 분포가 틀릴 몫을 CVaR 위의 닫힌 형태 여유로 더한다

**DR2-MPPI는 장애물 자세 표본으로 잰 CVaR에, 예측 분포가 Wasserstein 반경 ε만큼 틀릴 때의 최악 몫을 닫힌 형태로 더해 MPPI 비용에 넣는다**
([arXiv:2611.37322](https://arxiv.org/abs/2611.37322), 2026-11, IEEE 투고, National Polytechnic University of Armenia 등, Beklaryan·Hakobyan 등). 코드 공개는 확인하지 못했다.
==보정은 안전 거리를 늘리는 것과 같아서, 이득은 충돌 수가 아니라 같은 여유에서 덜 돌아가는 데 있다.==

**동작 방식.** 예측기가 장애물마다, 예측 스텝마다 자세 표본 N개(실험은 10개)를 낸다. 손실은 안전 거리 $d_s$에서 실제 부호 거리를 뺀 값이고, 양수면 여유를 어긴 것이다.
이 손실의 경험 CVaR(α = 0.95)를 구하고, 예측 분포가 반경 ε의 Wasserstein 공 안 어디에 있어도 성립하는 상한으로 바꾼다. 손실이 장애물 자세에 대해 1-Lipschitz라는 보조정리 덕에 상한은 닫힌 형태다.

$$ \rho^{\mathrm{DR}}_{i,k} \le \widehat{\mathrm{CVaR}}_\alpha\big(\ell_{i,k}\big) + \frac{\varepsilon_{i,k}}{1-\alpha} $$

곧 안전 거리를 $d_s + \varepsilon/(1-\alpha)$로 늘린 것과 같다. 장애물 위험의 최댓값이 0을 넘는 만큼 rollout 비용에 벌점으로 더하므로, MPPI의 표본 구조는 그대로다.
계산 시간은 일반 MPPI와 거의 같다(지상 차량 19.20 대 18.85 ms). ε는 예비 실행에서 경험으로 고른 값이고, 저자는 통계적 보장이 아니라고 밝혔다.

**결과.** 지상 차량(유니사이클 모델, 회전 교차로에서 미리 기록한 차량들)과 Crazyflie 시뮬레이션을 조건마다 100회 돌렸다.

| 조건 | MPPI | DRA-MPPI | RA-MPPI | RA-MPPI, 여유 맞춤 | DR2-MPPI, ε = 0 | DR2-MPPI |
|---|---|---|---|---|---|---|
| 지상 차량 충돌 (100회) | 100 | 24 | 52 | 0 | 67 | 0 |
| 지상 차량 성공 비용 | 없음 | 6.07 | 6.66 | 9.95 | 6.81 | 7.29 |
| 지상 차량 계획 시간 | 18.85 ms | 65.16 ms | 18.79 ms | 19.27 ms | 18.73 ms | 19.20 ms |
| Crazyflie 충돌 (100회) | 100 | 95 | 47 | 2 | 37 | 1 |

"여유 맞춤"은 RA-MPPI의 안전 거리를 DR2-MPPI의 실효 여유(지상 차량 1.88 m)와 같게 둔 판이다. 지상 차량에서는 이 판도 충돌이 0회다. 그러므로 충돌 수의 이득은 보정 구조가 아니라 늘린 여유에서 나온다.
같은 0회에서 DR2-MPPI의 성공 비용은 7.29로 9.95보다 낮다. ε = 0 판은 RA-MPPI보다 충돌이 많다(67 대 52). 실물 Crazyflie는 설정마다 5회이고, DR2-MPPI만 5회 모두 충돌이 없었다.

**travplan에 주는 의미.** travplan `RiskCost`는 이미 스텝별 cost의 CVaR를 쓰고, 보행자는 등속 원판과 시간에 따라 커지는 반경으로 예측해 겹치면 hard 벌점을 준다. DR2-MPPI의 보정은 그 반경 성장을 "예측이 틀릴 몫"으로 해석한 것과 같다.
가져올 것은 결론 하나다. 여유를 정할 때 충돌 수만 보면 단순히 반경을 키운 판과 구별되지 않는다. 그리고 TP-0160처럼 표본 전부가 hard 벌점에 걸리는 장면은 여유를 키울수록 잦아진다.
그러므로 반경이나 ε를 바꾸는 시험은 충돌과 함께 도달 시간과 멈춤을 짝 비교로 본다. 비교 상대는 같은 보행자 장면의 등급화 벌점(`dynamic_graded`, TP-0161)이다.

![DR2-MPPI Fig. 2a](https://arxiv.org/html/2611.37322v1/mppi.png)
*그림 — DR2-MPPI (Fig. 2, MPPI): 지상 차량 시뮬의 대표 실행. 일반 MPPI는 교통이 비기 전에 충돌 구역으로 들어가고, 빨간 별이 충돌 자리다. 출처: [arXiv:2611.37322](https://arxiv.org/abs/2611.37322)*

![DR2-MPPI Fig. 2d](https://arxiv.org/html/2611.37322v1/dr_mppi.png)
*그림 — DR2-MPPI (Fig. 2, DR2-MPPI): 같은 장면에서 DR2-MPPI는 충돌 구역 앞에서 양보하고, 더 안전한 틈이 생기면 지나간다. 출처: [arXiv:2611.37322](https://arxiv.org/abs/2611.37322)*

#### 예측 오차로 조인 MPC: 지난 예측이 빗나간 크기로 다음 여유를 정한다

**이 연구는 군중 내비 MPC의 충돌 회피 제약을, 지난 예측이 실제로 빗나간 크기로 온라인 조인다. 여유의 크기는 Markov 부등식으로 정한다**
([arXiv:2611.15781](https://arxiv.org/abs/2611.15781), 2026-11, ECC 2027 투고, Politecnico di Milano·Leonardo, Febbraro 등). 코드 공개는 확인하지 못했다.
==같은 seed 300개로 짝지어 돌렸을 때, 접촉한 실행이 30회에서 4회로 줄었다.==

**동작 방식.** Gurobi로 푸는 선형 MPC(지평 10스텝, 0.2 s 간격)가 바퀴 축 앞의 한 점을 조종하고, 입출력 선형화로 스키드 스티어 명령을 만든다. 장애물마다 Koopman 연산자를 이동 창에서 온라인으로 맞춰 미래 운동을 예측한다.
가까운 장애물은 묶어 묶음마다 분리선 하나만 둔다. 보행자는 뒤쪽 반원과 앞쪽 반타원을 합친 개인 공간을 쓴다. 옆 반축은 상대 속도에 따라 커지고(최대 1.5 m), 앞쪽 반축은 그 1.5배다. 일반 장애물은 다각형 그대로 둔다.
여유는 지난 20개 예측의 잔차(관측된 분리선 값과 그때 예측한 값의 차)로 정한다. 설계 수준 $\varepsilon_g = 0.05$에서 여유는 $d_g = \sqrt{\hat M_2 / \varepsilon_g}$이고, $\hat M_2$는 잔차의 2차 모멘트다. 제약을 그만큼 조이고, 풀리지 않으면 slack이 형상에 따른 최소 분리 조건까지만 풀어 준다(보행자이거나 분리선을 옮기지 않은 경우는 줄인 분리 거리 $r_{\mathrm{red}}$, 분리선을 옮긴 일반 장애물은 로봇 외형 여유 $\delta^{\mathrm{R}}(\mathbf h)$).

**결과.** ROS 2·Gazebo에서 Husky가 움직이는 일반 장애물(정육면체)을 만나는 장면을 seed 300개로 짝지어 돌렸다.

| 지표 (seed 300개) | 조임 없음 | Markov 조임 |
|---|---|---|
| 접촉한 실행 | 30 | 4 |
| 목표 도달 | 300 | 300 |
| 도달 시간 평균 | 22.32 s | 23.00 s |
| 최소 평면 간격 평균 | 0.989 m | 1.238 m |
| 풀리지 않은 QP | 187 / 34,032 | 19 / 35,091 |

짝으로 보면 둘 다 접촉한 seed가 3개, 조임 쪽만 접촉한 seed가 1개, 조임 없는 쪽만 접촉한 seed가 27개다(정확 McNemar p = 2.16 × 10⁻⁷). 보행자 4–16명 장면의 개인 공간 침범 시간은 보행자 전용 처리에서 2.11 %, 일반 장애물로 다루면 22.84 %였다.
저자는 접촉 개선을 정육면체 장면에서만 쟀고, 보행자 개인 공간에 대한 확률 보장은 없다고 밝혔다.

**travplan에 주는 의미.** 이 연구의 짝 비교 절차는 travplan 2층 게이트와 같은 꼴이다. seed를 고정해 두 팔을 돌리고, 한쪽만 실패한 수를 센다. 정확 McNemar 검정은 그 엇갈린 짝에 대한 부호 검정과 같은 계산이다.
가져올 것은 여유를 예측 잔차에서 온라인으로 정하는 규칙이다. travplan `RiskCost`의 보행자 반경은 지금 정해진 비율로 시간에 따라 커진다. 보행자마다 지난 몇 스텝의 등속 예측이 얼마나 빗나갔는지 재고, 그 2차 모멘트로 반경 성장을 정하면 보행자마다 여유가 달라진다.
다만 여유를 키우면 MPPI 표본 전부가 벌점에 걸리는 장면(TP-0160)이 늘 수 있다. 그래서 DR2-MPPI(위)와 마찬가지로 충돌과 도달을 함께 짝 비교한다. NMPC 갈래(`mpc`)라면 이 조임을 hard 제약으로 그대로 옮길 수 있다.

![예측 오차로 조인 MPC Fig. 1](https://arxiv.org/html/2611.15781v1/personal_space.png)
*그림 — 예측 오차로 조인 MPC (Fig. 1): 보행자의 비대칭 개인 공간. 뒤쪽 반원과 앞쪽 반타원을 합친 모양이다. 출처: [arXiv:2611.15781](https://arxiv.org/abs/2611.15781)*

### C.3 비교

| 방식 | 스텝당 지연 | 안전 보장 | 솔버·의존성 | 가림 대응 | travplan 통합 |
|---|---|---|---|---|---|
| 시간가변 비용 레이어 | 거의 0(TravMap 조회) | 없음(휴리스틱) | 없음 | 부분적(마지막 관측 위치 유지) | **채택·구현 완료** |
| RA-MPPI / DRA-MPPI | 97–115 ms(RTX 2080) | 확률적(chance constraint) | MPPI 샘플러 확장 | 없음 | 계획에서 제외(MPPI 개선) |
| DR2-MPPI(2026) | 19.2 ms(RTX 5080, 일반 MPPI 18.9 ms) | 없음(경험으로 고른 반경, 저자 명시) | MPPI 비용 항 | 없음 | 쉬움(`RiskCost` 반경 성장의 해석). 판정은 도달·멈춤 짝 비교 |
| 예측 오차로 조인 MPC(2026) | 17.6–54.6 ms(장애물 16개, 묶기 켬) | 없음(설계 수준, 보장 아님) | QP(Gurobi) | 없음 | 반경 성장을 예측 잔차로 정하는 규칙만. NMPC 갈래는 hard 제약 |
| DUCCT-MPPI(2026) | 논문 미보고(RTX 4090, 20 Hz 설정) | 확률적(chance constraint), 보정 평가 | MPPI 샘플러 확장 | 없음 | 확률 출력을 정의한 뒤 근접 사건 신뢰도 도표(TP-0154 로그) |
| 표준 CBF-QP | 0.6–0.8 ms | 강함(barrier 불변) | 소형 QP(OSQP 등) | 없음(반응형) | 중간(새 QP 계층) |
| OcclusionCBF | 1.6–4.5 ms | 강함 + 가림 인증 | **Gurobi(상용)** | ✅ 사전 개입 | 어려움(라이선스) — **보류** |
| CVaR-BF(Adaptive) | 논문 미보고(CBF-QP급 추정) | 확률적(CVaR) + 적응형 여유 | **CasADi(오픈소스, 확인)** | 없음 | **중간 — 가장 유력(TP-0014)** |
| OA-MPC / OACP / Control-Tree | 48–200 ms | 강함(최악 경우) | MPC 솔버 | ✅ | Orin 예산 밖 |

**결론.** 동적 장애물은 지금의 시간가변 비용 레이어로 충분히 시작했다. ==다음 단계는 Controller 뒤에 붙는 **CVaR-BF 안전 필터**다.== 라이선스가 확인됐고
travplan의 CVaR `RiskCost`와 개념이 가장 가깝다. OcclusionCBF와 OA-MPC 계열은 라이선스와 지연 문제로 계속 보류한다. 예측 점유를 안전 필터에 넣는
최신 방식(Predictive Semantic Safety)은 §E에 있다.

### C.4 안전 필터의 계보: CBF-QP, 도달 가능성, 예측 안전 필터

**안전 필터는 세 갈래에서 왔다.** 명령에 barrier 부등식을 거는 CBF-QP(2016–2019), 안전하게 되돌아올 수 있는 상태 집합을 미리 계산하는
Hamilton-Jacobi 도달 가능성(2017), 짧은 MPC로 "이 명령을 써도 안전한 대안이 남는가"를 확인하는 예측 안전 필터(2018)다. 2023년 리뷰는 이
셋을 "감시 + 개입"이라는 한 구조로 묶었다. 위 C.2의 OcclusionCBF와 CVaR-BF는 CBF-QP 갈래의 최신판이다. 2025년에는 인식한 점유 지도에서
barrier 함수를 바로 만드는 Poisson 안전 함수가 나왔고, 다리 로봇 내비(RoM-Nav, Planner 문서 B.9)의 안전 필터로 쓰인다.

| 연도 | 이름 | 갈래 | 핵심 | 코드(★) |
|---|---|---|---|---|
| 2016 | CBF-QP (Ames 등) | barrier | CBF와 CLF를 한 QP로 묶어 안전과 목표를 함께 | — |
| 2017 | HJ 도달 가능성 개관 | 도달 가능성 | 가치 함수로 안전 집합을 계산, GPU level set 도구 | [StanfordASL/hj_reachability](https://github.com/StanfordASL/hj_reachability) 0.2k |
| 2018 | 예측 안전 필터 | 예측(MPC) | 학습 제어기의 명령을 MPC로 검사하고 최소로 고친다 | — |
| 2021 | 예측 제어 barrier 함수(PCBF) | 예측 + barrier | 항상 실행 가능한 소프트 제약으로 실행 가능 집합을 안정화, 회복 장치 | — |
| 2019 | CBF 이론과 응용 | barrier | CBF의 이론과 로봇 응용을 정리한 튜토리얼 | — |
| 2020 | 이산 시간 CBF + MPC | barrier + 예측 | MPC 안에 이산 CBF 제약 | [HybridRobotics/NMPC-DCLF-DCBF](https://github.com/HybridRobotics/NMPC-DCLF-DCBF) 0.3k |
| 2021 | safe-control-gym | 벤치마크 | 제어·RL의 안전 방법을 같은 환경에서 비교 | [utiasDSL/safe-control-gym](https://github.com/utiasDSL/safe-control-gym) 0.9k |
| 2023 | 안전 필터 통합 관점 | 리뷰 | 세 갈래를 감시와 개입이라는 한 구조로 | — |
| 2024 | ABS | 도달 가능성(학습) | 정책 조건 도달-회피 가치로 빠른 정책과 회복 정책을 전환(Planner 문서 B.9) | [LeCAR-Lab/ABS](https://github.com/LeCAR-Lab/ABS) 0.6k |
| 2025 | Poisson 안전 함수 | barrier | 점유 지도에서 Poisson 방정식을 풀어 CBF를 곧바로 만든다 | — |
| 2025 | Poisson 안전 함수 + CBF MPC | barrier + 예측 | 로봇 모양(Minkowski 차)과 움직이는 장애물까지 넣은 예측 안전 필터, G1·Go2 | — |
| 2024 | GS-MPPI | barrier + 표본 | 여러 제약을 합성 CBF 하나로 묶고, 닫힌 형태 안전 제어를 rollout 동역학에 넣어 모든 표본을 안전하게 | — |
| 2026 | 표본 안전 필터 | 예측(표본) | 안전 표본이 하나도 없을 때만 백업, 시나리오 기법으로 괜한 개입에 확률 상한 | — |
| 2026 | Exact-Safe MPPI | barrier + 표본 | 여러 CBF를 정확한 최솟값과 δ-활성 집합으로 합쳐 좁은 틈을 지킨다 | [lc-lab25/Exact-Safe-MPPI](https://github.com/lc-lab25/Exact-Safe-MPPI) |
| 2026 | 신뢰도 조절 안전 필터 | barrier(백업 CBF) | E2E 정책의 신뢰도(관측 재구성 오차)로 CBF의 보수성 γ를 바꾼다 | — |
| 2026 | 근시가 아닌 안전 필터 | barrier + 학습 | 학습한 개입 비용-to-go를 완화 제약으로 넣어 누적 개입을 줄인다 | — |
| — | safe_control | 구현 모음 | 단일·다중 로봇 내비의 CBF-QP, MPC-CBF 등 | [tkkim-robot/safe_control](https://github.com/tkkim-robot/safe_control) 0.3k |

**CBF-QP — 안전과 목표를 한 QP로**([arXiv:1609.06408](https://arxiv.org/abs/1609.06408), IEEE TAC 2017, Caltech 등). 자동차 적응형 순항
제어처럼 목표(속도 유지)와 안전(차간 거리)이 부딪히는 시스템을 겨냥했다. 안전 조건은 집합의 전방 불변성으로 정의하고, 이를 보장하는
barrier 함수 두 종류를 일반화해 제어 입력에 대한 부등식 제약(CBF)을 얻었다. 목표는 control Lyapunov 함수(CLF) 제약으로 표현하고, 두 제약을
한 QP에 넣어 매 스텝 푼다. 둘이 부딪히면 CLF 제약을 완화 변수로 풀어 안전을 우선한다. 뒤이은 튜토리얼
([arXiv:1903.11199](https://arxiv.org/abs/1903.11199), ECC 2019)이 이론과 로봇 응용을 정리해 표준 참고가 됐다(배경 0.4).

**HJ 도달 가능성 — 어디서부터는 이미 늦었는지 계산한다**([arXiv:1709.07523](https://arxiv.org/abs/1709.07523), CDC 2017, UC Berkeley). 외란이
최악으로 작용해도 위험 집합을 피할 수 있는 상태들의 집합을 Hamilton-Jacobi 편미분 방정식의 해(가치 함수)로 계산한다. 일반 비선형 동역학과
유계 외란을 형식적으로 다루는 것이 장점이고, 상태 차원에 대해 계산량이 지수적으로 커지는 것이 한계다. 이 개관은 기본 이론, GPU 병렬 level
set 도구 사용법, 고차원 문제를 분해로 줄이는 최근 연구를 정리했다.
학습 정책에 HJ 도달 가능성을 넣는 최근 예는 Safe Score Matching이다(NeurIPS 2026). 확산 정책의 denoiser를 안전 집합 안에서는 보상 쪽으로, 밖에서는 최악 위반이 줄어드는 쪽으로 이끈다. 강화학습 문서 R.13에 정리했다.

**예측 안전 필터 — 학습 제어기 뒤에 붙는 MPC 검사기**([arXiv:1812.05506](https://arxiv.org/abs/1812.05506), 2018, ETH Zurich). RL 같은 학습
제어기는 상태와 입력 제약을 명시적으로 지키지 못한다. 예측 안전 필터는 학습 제어기가 낸 명령을 받아, 그 명령으로 시작해도 이후 안전한
입력열이 존재하는지를 짧은 MPC로 확인한다. 존재하면 명령을 그대로 쓰고, 없으면 첫 입력이 원래 명령에 가장 가까운 안전한 입력열로 바꾼다.
데이터로 학습한 모델과 상태·입력에 따른 불확실성을 고려한다. 어떤 RL 알고리즘이든 그대로 붙일 수 있다.

**PCBF는 이 필터의 실행 불가능 문제를 없앤다**(E.5). 안전한 입력열이 없을 때 최적화가 풀리지 않는 대신, 항상 풀리는 소프트 제약 문제로
바꾸고 그 해가 원래 실행 가능 집합으로 돌아오게 만든다.

**안전 필터의 통합 관점**([arXiv:2309.05837](https://arxiv.org/abs/2309.05837), Annual Review of Control, Robotics, and Autonomous Systems,
Princeton). 모델 기반 안전 제어는 일반화와 확장이 어렵고, 데이터 기반 방법은 보장이 약해 예측할 수 없는 치명적 실패를 낸다. 이 리뷰는
겉보기에 다른 안전 필터들(가치 함수 기반, CBF, 예측·rollout 기반)이 같은 모듈 구조를 가진다는 것을 보였다. 안전 대체 정책, 지금 상태가
아직 회복 가능한지 판단하는 감시기, 필요할 때만 명령을 바꾸는 개입 방식이다. 이 관점에서 더 확장 가능한 합성, 강건한 감시, 효율적 개입이
다음 과제로 제시됐다.

**Poisson 안전 함수 — 점유 지도에서 barrier 함수를 곧바로 만든다**([arXiv:2505.06794](https://arxiv.org/abs/2505.06794), 2025, Caltech,
Bahati·Bena·Ames, [영상](https://youtu.be/fBRdkAJGixI)). CBF를 쓰려면 안전 집합을 나타내는 함수 $h$가 필요한데, 복잡하고 변하는 환경에서는
이 함수를 손으로 만들기 어렵다. 이 연구는 인식한 점유 지도에서 $h$를 편미분 방정식으로 계산한다. 자유 공간을 영역으로, 장애물 경계를 $h = 0$인
Dirichlet 경계 조건으로 두고 Poisson 방정식 $\Delta h = f$를 푼다. 음의 forcing 함수 $f$ 덕분에 $h$는 자유 공간 안에서 양수이고, 경계에서
멀어질수록 커지며, 기울기가 경계 근처에서도 0이 되지 않는다. 그래서 거리장보다 CBF로 쓰기 좋다. GPU에서 SOR(successive over-relaxation)로
120 × 120 격자를 0.2–0.3 ms에 풀고, 이전 해로 시작해 10 Hz로 갱신한다. 로봇은 단일 적분기(속도 명령) 축소 모델로 보고 CBF-QP를 건다.
Unitree Go2에서는 $h$가 늘 양수였고, G1에서는 보행 제어기의 속도 추종 지연 때문에 잠깐 음수가 됐다.

**후속 두 편.** 하나는 이 함수를 예측 안전 필터로 옮겼다([arXiv:2508.11129](https://arxiv.org/abs/2508.11129), Humanoids 2025). 로봇 모양을
Minkowski 차로 방향마다 빼서 긴 짐을 든 G1처럼 비대칭인 몸체도 다루고, 장애물 경계의 움직임을 광류로 추정해 시간에 따라 변하는 $h$를 만든다.
평면 속도 $(v_x, v_y, \omega)$ 축소 모델의 MPC에 이산 CBF 제약을 넣어 OSQP로 100 Hz에 푼다. 다른 하나는 장애물마다 위험도를 다르게 줬다
([arXiv:2510.25913](https://arxiv.org/abs/2510.25913), 2025). Laplace 방정식으로 안내 벡터장을 만들고, 위험한 장애물 경계에 더 큰 유출량을 줘서
그 주변의 $h$가 더 천천히 커지게 한다. 같은 안전 보장 아래 위험한 장애물을 더 멀리 돌아간다.

**travplan에 주는 의미.** ==TravMap의 치명 셀을 Dirichlet 경계로 두면, 격자 하나를 풀어 MPPI 뒤의 CBF 안전 필터를 바로 만들 수 있다.==
travplan은 이미 격자 지도와 GPU를 쓰므로 계산 부담이 작다. 위험도별 유출량(2510.25913)은 TravMap cost를 경계 조건으로 넣는 길이다. G1에서 본
속도 추종 지연 문제는 스워브 모듈의 조향 지연에도 같게 생기므로, 축소 모델에 여유를 두거나 예측 필터를 쓴다. 안전 필터 후보 비교(C.3)에
넣을 만하다.

<details markdown="1">
<summary>자세히: 세 갈래의 안전 조건을 한 틀로 보기</summary>

**CBF-QP.** 안전 집합 $\mathcal C = \{x : h(x) \ge 0\}$에서 $h$가 너무 빨리 줄지 않게 제약하고, 목표 CLF $V$는 완화 변수 $\delta$와 함께
넣는다(배경 0.4).

$$ \min_{u,\, \delta} \ \lVert u - u_{\text{nom}} \rVert^2 + p\,\delta^2 \quad \text{s.t.} \quad L_f h + L_g h\, u \ge -\alpha(h), \quad L_f V + L_g V\, u \le -\gamma V + \delta $$

**HJ 도달 가능성.** 실패 집합을 $\ell(x) < 0$으로 정의하면, 가치 함수 $V(x, t)$는 제어가 최선을, 외란이 최악을 다하는 게임의 해다. 안전
집합은 $V \ge 0$인 곳이고, 경계 가까이에서만 안전 제어로 개입한다.

$$ \frac{\partial V}{\partial t} + \min\Big\{0,\ \max_{u} \min_{d}\ \nabla V(x, t)^\top f(x, u, d)\Big\} = 0, \qquad V(x, T) = \ell(x) $$

**예측 안전 필터.** 학습 제어기의 명령 $u_L$에 가장 가까운 첫 입력을 가지면서, $N$스텝 뒤 불변 안전 집합 $\mathcal S_f$에 도달하는 입력열을 찾는다.

$$ \min_{u_{0:N-1}} \lVert u_0 - u_L \rVert^2 \quad \text{s.t.} \quad x_{k+1} = f(x_k, u_k),\ \ x_k \in \mathcal X,\ \ u_k \in \mathcal U,\ \ x_N \in \mathcal S_f $$

**통합 관점.** 세 방법 모두 "감시기가 위험하다고 판단하면 대체 정책으로 개입한다"로 쓸 수 있다. CBF-QP는 $h$와 그 변화율로, HJ는 가치
함수 $V$로, 예측 필터는 안전한 입력열의 존재로 감시한다.

**travplan에 주는 것.** travplan의 다음 안전 층 후보인 CVaR-BF(TP-0014)는 CBF-QP 갈래의 확률판이다. 예측 안전 필터는 travplan 구조와 더 잘
맞는다. Planner D의 이전 계획(`keep_previous`)이나 GuidancePlanner 경로를 "안전 대체 정책"으로 두고, Controller 명령이 그 대체 계획으로
돌아갈 여지를 남기는지만 짧은 rollout으로 검사하면 된다. 이미 가진 rollout 코드(`SwerveModel.rollout`)로 구현할 수 있다.

</details>

#### Exact-Safe MPPI: 여러 barrier를 soft-min으로 합치면 좁은 틈이 닫힌다

**GS-MPPI는 여러 제약을 합성 CBF 하나로 묶고, 거기서 나온 안전 제어 법칙을 rollout 동역학에 넣어 모든 rollout을 안전하게 만든다. Exact-Safe MPPI는 barrier를 합치는 방식을 고친다**
([arXiv:2610.07369](https://arxiv.org/abs/2610.07369), 2026-10, ACC 2027 투고, University of New Mexico, [코드](https://github.com/lc-lab25/Exact-Safe-MPPI)).
GS-MPPI(Guaranteed-Safe MPPI, [arXiv:2410.02154](https://arxiv.org/abs/2410.02154), Rabiee·Hoagg)는 장애물마다 있는 barrier를 soft-min 하나로 합치고,
그 합성 CBF에서 안전 제어를 닫힌 형태로 얻는다. 표본마다 QP를 풀지 않는다.
==soft-min은 늘 실제 최솟값보다 작아서, 모든 제약을 만족하는 상태도 안전 집합에서 빼 버린다.==

**동작 방식.** soft-min 대신 정확한 최솟값을 쓴다. 최솟값에서 δ 안에 드는 barrier를 모두 활성 집합으로 묶어 QP에서 동시에 제약한다.
동점인 곳에서는 Clarke 일반화 기울기를 쓴다. 완화 변수는 barrier 값에 곱해져 경계에서 사라진다. 그래서 경계 위에서는 완화 없는 CBF
조건이 성립한다. 저자는 Filippov 해에 대해 정확한 안전 집합의 전방 불변성을 보였다. 샘플마다, rollout 스텝마다 QP를 풀고, 실행할 평균
제어도 한 번 더 거른다.

**결과.** 이중 적분기 시뮬레이션뿐이다. 두 장애물 사이 틈을 지나는 실험에서 틈 폭과 soft-min 날카로움으로 만든 지표가 ln 2보다 작으면
soft-min 실행 1,050번 가운데 틈을 지난 것이 하나도 없었다(99.6%가 교착). 정확한 합성은 틈을 지났다. 4,950번 실행 모두 안전 위반이
없었다. 제약 9개 비교에서 soft-min은 날카로움을 200과 1000으로 올리자 위반 34건과 53건을 냈고, 정확한 합성은 0건이었다. 가장 가까운
barrier 하나만 제약하면 위반과 떨림이 생겼다. 계산 시간은 보고하지 않았다.

**travplan에 주는 의미.** TravMap에서는 치명 셀 하나하나가 barrier 후보다. barrier가 많을수록 soft-min이 깎는 몫이 커지고, 좁은 통로가 먼저
닫힌다. 레벨 3 경사로의 0.2 m 띠가 그런 곳이다. 그래서 CBF를 MPPI 안에 넣는다면 barrier를 칸마다 두고 합치는 방식은 피한다. 위 Poisson
안전 함수처럼 격자 전체를 하나의 매끄러운 함수로 풀면 합성 문제 자체가 없다. 계산 비용은 두 방법이 다르다. GS-MPPI의 닫힌 형태 안전 제어는
PyTorch에서 표본 전체를 한꺼번에 계산할 수 있고, 문제는 틈이 닫힌다는 점이다. Exact-Safe MPPI는 표본 768개 × 40스텝마다 δ-활성 집합의 QP를
풀어야 해서 지금의 PyTorch MPPI 예산 밖이다.

<details markdown="1">
<summary>자세히: soft-min이 잃는 몫과 δ-활성 집합</summary>

**soft-min.** barrier $b_j$(상대 차수에 맞춘 마지막 함수)를 날카로움 $\rho$로 합친다. 늘 $h_\rho \le h_{\min}$이다.

$$ h_\rho = -\frac{1}{\rho} \ln \sum_j e^{-\rho\, b_j}, \qquad h_{\min} - h_\rho \le \frac{\ln k}{\rho} $$

$k$개가 동점이면 그 차이가 정확히 $\ln k / \rho$다. 두 장애물 사이 틈에서는 두 barrier가 거의 같으므로 틈 가운데가 $\ln 2/\rho$만큼 안전 집합에서 깎인다.

**δ-활성 집합과 QP.** 최솟값에서 $\delta$ 안에 드는 barrier를 모두 모은다.

$$ \mathcal A_\delta(x) = \{\, j : b_j(x) \le h_{\min}(x) + \delta \,\} $$

샘플 제어 $v$에 가장 가까운 $\hat u$를 찾되, 활성 barrier마다 CBF 조건을 건다. 완화 $\hat\mu_j$는 $b_j$에 곱해지므로 경계($b_j = 0$)에서는 사라진다.

$$ \min_{\hat u,\, \hat\mu}\ \tfrac12 \lVert \hat u - v \rVert^2 + \tfrac{\gamma}{2} \lVert \hat\mu \rVert^2 \quad \text{s.t.} \quad a_j + B_j \hat u + \hat\mu_j\, b_j \ge 0, \ \ j \in \mathcal A_\delta $$

**travplan에 주는 것.** 정확한 최솟값은 거리장(ESDF) 값과 같지만, 틈 가운데(중심축)에서 ESDF 기울기가 불연속이다. Exact-Safe MPPI가 Clarke 기울기와 δ-활성 집합으로
다루는 것이 바로 이 자리다. 그래서 ESDF 하나로 같은 효과가 싸게 나오지는 않는다. 기울기가 어디서나 매끄러운 $h$가 필요하면 Poisson 안전 함수가 그 길이다.

</details>

#### 표본 안전 필터: 모든 후보가 위험할 때만 개입하고, 그 보수성을 확률로 묶는다

**이 필터는 명목 제어기의 명령을 받아, 그 뒤로 안전한 제어열이 하나라도 남는지 Stein 변분 MPC(SV-MPC) 표본으로 확인한다**
([arXiv:2604.22149](https://arxiv.org/abs/2604.22149), 2026-04, KAIST, Park·Sung·Ahn). 코드 공개는 확인하지 못했다.
==남은 안전 표본이 하나도 없을 때만 백업으로 바꾸고, 그 개입이 쓸데없을 확률에 상한을 건다.==

**동작 방식.** 명목 명령을 한 스텝 적용했다고 보고 거기서 제어열을 뽑는다. 표본은 "궤적이 안전하다"는 조건 아래의 사후분포에서 Stein 변분
경사 하강으로 뽑는다. 입자 사이 RBF 커널의 반발항이 비볼록 환경의 여러 안전 영역을 따로 잡는다. 표본이 안전하다는 것은 지평 동안 최대
위반이 음수이고, 끝 상태가 안전 불변 집합(최대 제동으로 멈출 수 있는 상태) 안에 있다는 뜻이다. 그런 표본이 하나라도 있으면 명목 명령을
그대로 쓴다. 없으면 저장해 둔 안전한 백업 제어열의 첫 입력을 쓴다. 보장은 시나리오 기법에서 온다. 표본 수가 충분하면, 필터가 개입했을 때
무작위 표본이 안전할 확률이 작다는 것을 높은 확률로 보장한다. 곧 "괜히 개입하는 정도"에 상한을 건다.

**결과.** 시뮬레이션뿐이다. 신호 없는 교차로에서 Decision Transformer가 운전하는 차량 3·4·5대일 때, 필터 없이 100건 중 4·12·15건 충돌했다.
필터를 켜면 충돌은 0건이고 개입률은 0.08·0.21·0.38이었다. 충돌하지 않았을 경우에도 개입한 적이 있다. 같은 필터를 CEM 표본으로 만들면
개입한 격자 상태가 더 많았고(단일 로봇, ε = 0.1·표본 757개에서 5,730 대 4,672) 닫힌 루프에서 교착에 빠졌다. 계산 시간은 보고하지 않았다.

**travplan에 주는 의미.** 이 필터는 C.4 예측 안전 필터를 표본으로 구현한 것이다. travplan MPPI는 이미 768개 rollout을 굴리므로 SV-MPC가
없어도 같은 감시기를 만들 수 있다. 다만 논문의 안전 판정은 끝 상태가 정지 가능한 불변 집합 안에 있어야 한다는 것이다. travplan rollout은
정지로 끝나지 않으므로, rollout마다 `LagSlipSwerveModel`로 제동 꼬리를 붙여 정지까지 굴려야 한다. plant의 0.2 s 지연은 제동 거리를 늘린다.
그렇게 정지할 수 있는 rollout이 하나라도 있으면 그대로 두고, 없을 때만 백업으로 바꾼다. 백업은 저장해 두고 이미 안전을 확인한 제어열(직전 주기의
안전한 정지열)이어야 한다. "Guidance 경로 추종"은 안전이 확인된 열이 아니므로 백업이 될 수 없다. 시나리오 경계는 "얼마나 자주 괜히 멈추나"를 표본 수와 묶는다. 남은 병목이 시간 초과(TP-0151)이므로,
이 필터를 넣는다면 바로 그 값을 재야 한다. 다만 MPPI 표본은 안전 조건부 분포가 아니라 비용 가중 분포에서 나온다. 그래서 경계 자체는
그대로 성립하지만 개입이 더 잦을 수 있다. 저자의 CEM 비교가 그 차이를 보여 준다.

![Sampling safety filter Fig. 1](https://arxiv.org/html/2604.22149v1/fig1.png)
*그림 — 표본 안전 필터 (Fig. 1): SV-MPC로 만든 필터(a)와 CEM으로 만든 필터(b)의 닫힌 루프 궤적. CEM 쪽은 교착에 빠진다. 출처: [arXiv:2604.22149](https://arxiv.org/abs/2604.22149)*

![Sampling safety filter Fig. 3](https://arxiv.org/html/2604.22149v1/fig3.png)
*그림 — 표본 안전 필터 (Fig. 3): 차량 3대 교차로. 필터 없이 충돌(a), 필터로 충돌 회피(b), 세 차량의 속도(c). 출처: [arXiv:2604.22149](https://arxiv.org/abs/2604.22149)*

<details markdown="1">
<summary>자세히: 안전 판정과 시나리오 경계</summary>

**안전 판정.** 표본 제어열 $U$를 명목 명령 뒤의 상태에서 굴리고, 지평 동안 수준 함수 $\ell$(장애물 거리에서 반경 합을 뺀 값)의 최소를 본다.
$C(U) < 0$이면 안전하다. 사후분포의 우도는 $L = \exp(-\alpha C)$다.

$$ C(U) = \max_{t \le H} \big(-\ell(x_t)\big), \qquad x_H \in \mathcal C $$

**개입 규칙.** $\min_i C(U_i) < 0$이면 명목 명령을 쓰고, 아니면 저장한 백업 제어열의 첫 입력을 쓰고 백업을 한 칸 민다.

**시나리오 경계.** 표본 수 $N$이 다음을 만족하면, 개입했을 때 무작위 표본이 안전할 확률이 $\epsilon$ 이하임을 $1 - \beta$ 이상의 확률로 보장한다.
이 경계는 어떤 표본 분포에도 성립하므로, 실제 쓸모는 분포의 질에 달렸다.

$$ N \ge \frac{2}{\epsilon}\Big(\ln\frac{1}{\beta} + 1\Big) $$

예를 들어 $\epsilon = 0.1$, $\beta = 10^{-6}$이면 $N \ge 297$이다. 논문의 $N = 757$은 $\epsilon = 0.1$, $\beta = 10^{-16}$에서 나온다. travplan MPPI의 표본 768개는 이 조건을 넉넉히 넘는다.

</details>

#### 신뢰도 조절 안전 필터: 정책을 얼마나 믿을지에 따라 CBF의 보수성을 바꾼다

**이 필터는 과제 정책을 얼마나 믿을 수 있는지(신뢰도)에 따라, 믿을 때는 느슨하게, 못 믿을 때는 보수적으로 동작한다**
([arXiv:2610.40922](https://arxiv.org/abs/2610.40922), 2026-10, Princeton University, Borquez·Fisac). 저자가 "예비 결과"라고 적었고, 시뮬레이션뿐이다. 코드 공개는 확인하지 못했다.

**동작 방식.** 기본 필터는 백업 CBF다. 백업 기동 셋(조향을 곧게, 왼쪽 끝, 오른쪽 끝에 두고 멈출 때까지 제동)을 굴려 스캔한 경계까지의 여유를 barrier $h$로 쓰고,
이산 CBF 조건 $h(\eta_{t+1}) - h(\eta_t) \ge -\gamma\, h(\eta_t)$를 만족하는 행동 가운데 정책 행동에 가장 가까운 것을 쓴다.
정책의 관측으로 학습한 오토인코더의 재구성 오차를 신뢰도 $\beta \in [0, 1]$로 바꾸고, $\gamma$를 신뢰가 없을 때 0.08, 완전히 믿을 때 0.55로 둔다. 신뢰가 낮을수록 필터가 보수적이다.
여기서 ODD는 정책이 아니라 필터의 운용 영역, 곧 필터의 가정이 맞는 범위다. 신뢰도는 그와 따로, 정책이 지금 잘 해낼지를 잰다.
F1TENTH 시뮬에서 TD3 정책을 다섯 트랙으로 학습하고, 학습에 없던 오른쪽 급회전이 있는 더 어려운 세 트랙에서 방법마다 60바퀴를 쟀다(표 1). 두 조건 모두 정책의 학습 분포 밖이고, 마찰만 다르다.
필터의 ODD 안(마찰 1.05)에서 필터 없이는 60바퀴 중 45번 충돌했다. 고정 0.08, 고정 0.55, 조절은 모두 60바퀴를 완주했고 바퀴 시간은 31.4, 30.4, 30.2 s다.
ODD 밖(마찰 0.6, 필터에 알리지 않음)에서는 필터 없이 60바퀴 모두 충돌했고, 고정 0.55가 10번 충돌했다. 조절은 60바퀴를 완주하며 고정 0.08(31.3 s)보다 빨랐다(30.8 s).

**travplan에 주는 의미.** travplan의 배포 스택 `planner_df`는 새 후보의 치명 비율(`lethal_share`)이 문턱(0.9)을 넘는 계획이 세 번 이어지면 Guidance 경로를 후보에 넣는다. 경로는 점수로 이겨야 채택된다. 이 켜고 끄는 조건이 이진이다.
이 논문은 같은 결정을 연속값으로 바꾸고, 그 값으로 조절하는 대상을 Planner가 아니라 아래쪽 안전 층의 보수성에 두었다.
travplan에 옮기면 `lethal_share`나 Planner D 입력의 분포 밖 정도로 MPPI의 치명 여유나 `RiskCost` 가중을 조절하는 판이 된다. 시도하지 않았다.
한계도 그대로 옮겨 온다. 저자도 적었듯 오토인코더는 마찰처럼 관측에 드러나지 않는 변화를 보지 못한다. travplan plant의 미끄럼과 지연이 그런 변화다.
그래서 L1 belief 잡음처럼 관측에 드러나는 분포 이동에는 맞고, plant 레벨 3처럼 드러나지 않는 이동에는 맞지 않는다.

![Confidence-Modulated Safety Filtering Fig. 1](https://arxiv.org/html/2610.40922v1/figs/ood_safe_filter_diag2.png)
*그림 — 신뢰도 조절 안전 필터 (Fig. 1): 신뢰도 감시기가 과제 정책을 얼마나 믿을지 추정하고, 그 값으로 안전 필터의 보수성을 정한다. 출처: [arXiv:2610.40922](https://arxiv.org/abs/2610.40922)*

#### 근시가 아닌 안전 필터: 개입 비용의 누적을 학습해 한 스텝 QP에 넣는다

**매 스텝 명목 입력을 가장 덜 바꾸는 CBF 필터는 나중에 더 크고 잦은 개입을 부를 수 있다. 이 필터는 그 누적을 학습한 비용-to-go로 근사해 한 스텝 QP에 넣는다**
([arXiv:2611.21036](https://arxiv.org/abs/2611.21036), 2026-11, DLR·NOVA School of Science and Technology·서울대학교·UCLA). 코드 공개는 확인하지 못했다.

**동작 방식.** barrier 제약은 hard로 둔다. 여기에 학습한 개입 비용-to-go $W_\theta$로 만든 완화 제약을 더하고, 완화 변수에 제곱 벌점을 건다. 온라인에서는 한 스텝 문제만 풀고, 입력열은 최적화하지 않는다.
단순화한 3D 쿼드로터가 구 장애물 둘을 피하는 시뮬레이션(초기 조건 100개, 90스텝)에서 평균 누적 개입 비용은 CBF 200.5, H-CBF-QP 188.8, 제안 101.3, MPC-CBF(지평 15) 83.8이다(표 1).
제안은 CBF보다 49.5 % 낮고, 모든 초기 조건에서 CBF와 H-CBF-QP보다 낮았다. 스텝당 시간은 3.31 ms로 MPC-CBF(24.97 ms)의 약 13 %이고, CBF는 0.31 ms, H-CBF-QP는 0.50 ms다. 따로 학습한 두 망도 CBF보다 50.6 %, 49.2 % 낮았다.

**travplan에 주는 의미.** "근시적 개입은 나중의 개입을 부른다"는 지적은 C.4의 Poisson 안전 함수 CBF를 Controller 뒤에 붙일 때 그대로 걸린다.
MPPI 명령은 지평 40스텝을 보고 정해지는데, CBF가 그 명령을 한 스텝 기준으로 고치면 다음 주기의 MPPI 해와 어긋난다. 필터를 붙인다면 한 스텝 개입량만이 아니라 누적 개입량도 기록해야 한다.
MPPI의 가중 표본 비용을 $W_\theta$ 자리에 두는 것은 맞지 않는다. 그 비용은 과제 비용이라, 논문의 H-CBF-QP(과제 가치로 고른 필터, CBF 대비 −5.8 %)에 해당한다.
논문의 이득(−49.5 %)은 개입량, 곧 명목 명령과의 차이의 누적으로 잰 cost-to-go에서 나왔다. travplan판도 개입량의 누적을 따로 재야 한다. 시도하지 않았다.

![Non-Myopic Safety Filtering Fig. 1](https://arxiv.org/html/2611.21036v1/figures/simulation_results_trajectory3d.png)
*그림 — 근시가 아닌 안전 필터 (Fig. 1): 한 초기 조건에서 각 필터의 궤적과 오프라인 최적해. 출처: [arXiv:2611.21036](https://arxiv.org/abs/2611.21036)*

### C.5 보행자 예측 오차를 안전 여유로 바꾼다: 보정, 도달-회피, 재계획 시점

보행자 회피의 새 연구 셋(2026-10–12)은 같은 문제를 다른 자리에서 푼다. 예측이 틀리는 만큼 여유를 얼마나, 어떤 모양으로 둘지(AECP), 예측 지평 너머까지 안전하려면 지평 끝에 무엇을 요구할지(도달-회피 가치 함수), 지금 계획을 언제 버릴지(CERT-Replan)다.
==셋 모두 여유를 예측이 맞는다는 가정이 아니라 예측이 실제로 틀린 양으로 잡는다.== travplan의 MPPI는 보행자를 등속으로 예측하고, 반경을 앞을 보는 시간 1 s마다 0.15 m씩 고정으로 키운다(`DynamicObstacles.sigma_growth`). 세 연구가 바꾼 것이 이 자리다.

| 연구 (연·발표) | 바꾼 자리 | 핵심 결과 | 실험 | 코드 |
|---|---|---|---|---|
| AECP (2026-10, 프리프린트) | 여유의 모양과 크기: 잔차로 보정한 타원 | 분포 밖 성공률 +5.68–7.44 %p, 불확실 면적 −60 % | CrowdNav류 시뮬, 실물 1대 | 미확인 |
| 도달-회피 CBVF (2026-12, 프리프린트) | 지평 끝 조건: 최악 안전 집합에 들어갈 것 | 사람 10명 충돌률 5.4 %(CC-MPC 22.2 %) | 시뮬(사람 1·5·10명) | 미확인 |
| CERT-Replan (2026-10, 프리프린트) | 재계획 시점: 지평 위험 CVaR가 예산을 넘을 때 | 비정상 통로 충돌 12 → 2 %, 실물 성공 60 → 90 % | 시뮬, ROSbot 2 Pro(가상 장애물) | 미확인 |
| SI-MPPI (GitHub, 2026-11) | MCTS가 경로 갈래를, MPPI가 구간을 맡는다 | 탐색 나무 15.4배 작음, 경로 21.8 % 짧음(저장소 설명 기준) | 100 m 격자 지도 4종 | [IhabMohamed/SI-MPPI](https://github.com/IhabMohamed/SI-MPPI)(코드 공개 예정) |
| FloCOS (2026-11, 프리프린트) | 주변 차량의 앞으로의 점유를 볼록 다각형 합집합으로 예측(conditional flow matching) | 덮개와 면적을 함께 벌점(초록 기준) | 도로 주행 데이터 | 미확인 |

#### AECP: 예측 오차를 원이 아니라 타원으로 보정한다

**AECP는 보행자 궤적 예측의 오차를 원이 아닌 타원으로 보정하고(conformal prediction), 그 영역을 지나는 위험의 꼬리(CVaR)로 RL 정책의 안전 벌점 크기를 조절한다**
([arXiv:2610.07474](https://arxiv.org/abs/2610.07474), 2026-10, University of Illinois Urbana-Champaign). 코드 공개는 확인하지 못했다.

**동작 방식.** 예측기는 Gumbel Social Transformer다. 보행자마다, 예측 스텝마다 지난 예측 잔차의 방향 구조로 타원 모양을 잡고, 크기는 DtACI로 온라인 보정한다. 그래서 분포가 바뀌면 크기가 따라 바뀐다.
정책은 PPO-Lagrangian이고, 타원과 겹치는 정도로 만든 안전 비용의 에피소드 CVaR가 Lagrange 벌점을 조절한다. 안전 비용은 1·2스텝 예측만 쓴다.
분포 밖 세 조건(교차 흐름, 합류 흐름, 속도 변화)에서 기준 방법들보다 성공률이 5.68–7.44 %p 높고 충돌률이 5.44–6.64 %p 낮았다. 모양만 원으로 바꾼 같은 방법과 견주면 성공률이 5.36, 4.16, 0.96 %p 높았다.
타원은 평균 불확실 면적을 0.885 m²에서 0.352 m²로 60 % 줄이면서, 교차 흐름 1스텝의 실제 포함률을 76.72 %에서 81.37 %로 올렸다. 목표 90 %에는 둘 다 못 미친다. 실물 Mecanum 로봇에는 CPU 추론으로 미세 조정 없이 올렸다.

**travplan에 주는 의미.** travplan의 보행자 여유는 고정 속도로 커지는 원이다. 방향이 없고, 실제 예측이 얼마나 틀렸는지 보지 않는다.
AECP가 보인 것은 오차에 방향이 있다는 것이다. 걷는 방향으로 길고 옆으로 짧다. 원으로 덮으면 옆으로 넓게 막아, 좁은 보도에서 지나갈 틈을 없앤다.
옮기는 순서는 이렇다. 먼저 반응형 보행자 장면(TP-0036)에서 등속 예측의 실제 잔차를 방향별로 기록한다. 그다음 MPPI의 원을 진행 방향 타원으로 바꾸고 크기를 conformal로 보정한다. RL 정책 부분은 가져오지 않는다. 시도하지 않았다.

#### 도달-회피 CBVF: 지평 끝에 '그 뒤에도 안전한 곳'에 있으라고 요구한다

**예측 지평이 끝나기 전에 '최악의 경우에도 안전한 집합'에 들어가 있으라고 요구하는 도달-회피 가치 함수를 barrier로 쓴다. 예측을 쓰면서도 지평 너머의 충돌을 막는다**
([arXiv:2612.03432](https://arxiv.org/abs/2612.03432), 2026-12, University of Maryland·Stanford University·UCLA). 시뮬레이션뿐이다. 코드 공개는 확인하지 못했다.

**동작 방식.** 확률 제약 MPC 같은 예측 기반 계획은 지평 안에서는 효율적이지만, 지평이 끝난 뒤 피할 수 없는 상태로 들어갈 수 있다. HJ 도달 가능성은 무한 지평 안전을 주지만 최악을 가정해 지나치게 조심한다.
이 연구는 둘을 잇는다. 지평 T 안에서는 예측된 행동에 대해 충돌을 피하고, T가 끝나기 전에 최악 가정의 불안전 집합 밖으로 나가라고 요구한다. 이 가치 함수를 최소 개입 안전 필터의 barrier로 쓴다.
사람이 여럿이고 예측이 확률적이면, 예측 행동열을 조건으로 받는 가치 함수를 학습하고 입자 샘플로 확률 제약 필터를 만든다. GPU에서 병렬로 돈다.
사람 한 명, 예측이 정확한 경우 지평 안만 보는 BRT 정책의 충돌률은 7.9 %, 이 방법(BRAT)은 2.0 %였다. 불안전 집합은 BRT보다 1.43 %만 컸다(최악 가정은 66.2 %).
사람 1·5·10명(예측 입자, 각 1,000회, 필터 없이는 충돌하는 시작만 고름)에서 BRAT의 충돌률은 0.2, 1.5, 5.4 %, CC-MPC는 6.8, 15.3, 22.2 %였다. BRT(0.4, 3.0, 5.5 %)와의 차이는 10명에서 거의 없다. 10명일 때 한 스텝 계산은 약 34 ms(RTX 4090)다.

**travplan에 주는 의미.** travplan의 MPPI는 지평 4 s 안의 보행자 비용만 본다. 지평 끝 상태가 그 뒤에도 안전한지 묻지 않는다. 이 논문이 고친 근시가 그대로 있다.
옮길 수 있는 가장 작은 판은 MPPI의 끝 비용이다. 지평 끝 상태에서 보행자들이 최악으로 움직여도 닿기 전에 멈출 수 있는지(제동 거리 대 거리)를 hard 항으로 두면, 학습 없이 '지평 끝 조건'을 흉내 낸다. 시도하지 않았다.
기준선 CC-MPC는 MPPI 2회 반복 × 64 샘플로 풀었다. travplan의 MPPI(256–768 샘플)와 크기가 다르므로, CC-MPC의 높은 충돌률을 MPPI 일반의 약점으로 읽으면 안 된다.

![Prediction-Conditioned Reach-Avoid Fig. 1](https://arxiv.org/html/2612.03432v1/overview_figure_v5.png)
*그림 — 도달-회피 CBVF (Fig. 1): 지평 안의 예측으로 안전을 재고 지평 끝에 최악 안전 집합을 요구하는 가치 함수(왼쪽)와, 여러 사람의 예측 입자로 만든 확률 제약 안전 필터(오른쪽). 출처: [arXiv:2612.03432](https://arxiv.org/abs/2612.03432)*

![Prediction-Conditioned Reach-Avoid Fig. 4](https://arxiv.org/html/2612.03432v1/all_events_tnr_1row.png)
*그림 — 도달-회피 CBVF (Fig. 4): 사람 10명 장면의 스냅샷. 검정은 사람과 지난 궤적, 회색은 예측 입자다. 출처: [arXiv:2612.03432](https://arxiv.org/abs/2612.03432)*

#### CERT-Replan: 같은 계획을 고치지 말고 계획을 바꿀 시점을 잰다

**CERT-Replan은 보정한 예측 오차로 지금 MPC 계획의 지평 전체 위험(CVaR)을 재고, 예산을 넘으면 같은 계획을 고치는 대신 다른 계획 방식(속도 프로파일, 통로, homotopy)으로 바꾼다**
([arXiv:2610.09302](https://arxiv.org/abs/2610.09302), 2026-10, University of Houston). [프로젝트 페이지](https://nail-uh.github.io/corl2026.github.io/)에 영상이 있다. 코드 공개는 확인하지 못했다.

**동작 방식.** 장애물 예측의 잔차를 지평 스텝마다 온라인 conformal로 보정해 불확실 반경을 만든다. 한 스텝 안전 필터(ACI + 적응 CVaR DPCBF)가 다음 명령을 지키고, 그와 따로 지평 전체의 barrier 위반 손실을 위쪽 꼬리 CVaR로 감시한다.
그 위험이 배정한 예산을 넘으면 지금 방식을 버리고 위험이 낮은 다른 후보 방식을 고른다. 같은 명목 계획을 매 스텝 고치는 대신, 계획 자체를 바꿀 시점을 정하는 것이 이 연구의 몫이다.
비정상 통로(장애물 12개, 예측 오차가 가우시안에서 두꺼운 꼬리로 바뀜, 100회)에서 성공 86 %, 충돌 2 %였다. 필터만 쓴 경우(충돌 12 %)보다 충돌이 83.3 % 적다. 주기만 맞춘 주기적 재계획과 재계획 횟수(38.5 대 39.1)가 같았으므로, 이득은 횟수가 아니라 시점에서 왔다. 짝 McNemar 검정 p ≤ 0.039다.
밀집 군중(장애물 30개)에서는 필터만 쓴 것(성공 96 %)과 거의 같은 97 %였다. 실물 ROSbot 2 Pro(장애물은 가상으로 주입, 방법마다 10회)에서는 성공 90 %, 필터만 60 %였다. Clearpath Jackal에 싣는 컴퓨터(Ryzen 9 8945HX + RTX 4000 Ada)에서 잰 계산 시간은 필터 38.6 ms, 감시 38.8 ms, 재계획 262.0 ms로 10 Hz와 3 Hz 마감을 지켰다.

**travplan에 주는 의미.** travplan에서 계획 방식을 바꾸는 자리는 Planner D의 Guidance 폴백(`planner_df`)이다. 지금 그 조건은 새 샘플의 치명 비율이 0.9 이상인 계획이 세 번 이어지는 것이고, 보행자 위험은 보지 않는다.
CERT의 감시를 옮기면, MPPI 공칭 궤적의 보행자 위험 CVaR가 예산을 넘을 때 Planner에 다른 후보(옆 경로, 감속 프로파일)를 요청하는 트리거가 된다. 이득이 시점에서 나왔으므로, 같은 횟수의 주기 재계획과 짝 비교해야 한다(CLAUDE.md 2층). 시도하지 않았다.
밀집 군중에서 필터만으로 거의 같았다는 결과도 함께 옮겨 온다. 사람이 많고 고를 다른 길이 없으면 재계획이 할 일이 없다.

![CERT-Replan Fig. 1](https://arxiv.org/html/2610.09302v1/figures/Framework.jpg)
*그림 — CERT-Replan (Fig. 1): CERT 층이 지금 계획 방식의 지평 위험을 감시하다가, 위험 인증이 깨지면 재계획을 일으킨다. 출처: [arXiv:2610.09302](https://arxiv.org/abs/2610.09302)*

![CERT-Replan Fig. 2](https://arxiv.org/html/2610.09302v1/figures/Simulation.png)
*그림 — CERT-Replan (Fig. 2): 시뮬레이션 궤적. 밀집 군중(a)과 비정상 통로(b). 출처: [arXiv:2610.09302](https://arxiv.org/abs/2610.09302)*

---

<!-- tab: 하위 제어 · 4족 RL -->

## F. 하위 제어: 4족 보행 RL

**travplan은 body twist까지만 낸다.** 그 아래(관절 토크·위치)는 스워브의 경우 모듈 역기구학이 모델로 풀어 주므로
RL이 필요 없다(비동축은 닫힌 해가 없어 고정점 반복 3회로 푼다). 그런데도 이 계열을 여기 두는 이유가 셋이다.

1. **커리큘럼이 같은 문제다.** travplan에도 지형 난이도 레벨(TP-0039)과 Planner D의 RL 후학습(TP-0066)이 있고,
   "다음에 어떤 과제를 뽑을 것인가"를 지금은 무작위로 답하고 있다.
2. **입력이 같다.** 이 정책들은 지형 높이 샘플을 관측으로 받는다. TravMap이 주는 것과 같은 종류다.
3. **sim-to-real 장치가 같다.** 액추에이터 모델, 특권 정보 증류, 도메인 무작위화는 travplan의 plant(TP-0033·0034)와
   GP 잔차(TP-0068)가 다루는 문제와 뿌리가 같다.

### F.1 계보 — 액추에이터 모델에서 자동 커리큘럼까지

| 연도 | 이름 | 핵심 | travplan과 닿는 곳 |
|---|---|---|---|
| 2019 | Hwangbo 외, *Learning agile and dynamic motor skills* (Science Robotics) | **actuator net**으로 모터·감속기 동역학을 학습해 sim-to-real 격차를 메움 | 잔차 학습의 원조(E.9) |
| 2020 | [Lee 외](https://arxiv.org/abs/2010.11251), *Learning quadrupedal locomotion over challenging terrain* (Science Robotics) | 특권 정보 교사 → 고유수용 학생 증류, 험지 | 배경 0.12의 증류 |
| 2021 | [Rudin 외](https://arxiv.org/abs/2109.11978), *Learning to Walk in Minutes* (CoRL 2021, PMLR 164) | GPU 대규모 병렬 + **게임식 지형 커리큘럼**(잘하면 올리고 못하면 내린다) | 지형 난이도 레벨(TP-0039) |
| 2022 | Miki 외 (Science Robotics) | 고유수용 + 외수용을 합치는 belief encoder | 인식 A.7.1 |
| 2023 | [Hoeller 외](https://arxiv.org/abs/2306.14874), *ANYmal Parkour* (Science Robotics 2024) | 기술별 정책 + 항법, 지각 기반 민첩 주행 | Planner 문서 B.14 |
| **2026** | [Li·Li·Hutter](https://arxiv.org/abs/2601.17428), *Scaling Rough Terrain Locomotion with Automatic Curriculum RL* | **학습 진척으로 과제 분포를 자동 조절**(LP-ACRL) | 아래 F.2 |

### F.2 LP-ACRL — 난이도 순서를 사람이 정하지 않는다

**문제.** 커리큘럼 학습은 보통 **난이도 순으로 정렬한 과제 열**을 사람이 만든다. 그런데 지형 종류와 속도 명령을 동시에
다뤄야 하면 ==순서를 매길 수가 없다== — 자갈이 계단보다 쉬운가? 2 m/s 평지가 1 m/s 계단보다 쉬운가? 답이 정해지지 않는다.

**방법.** 과제 $\zeta$의 **학습 진척(learning progress)**을 연속한 두 학습 단계의 에피소드 보상 차이로 재고, 그 값에
softmax를 걸어 샘플링 확률로 쓴다. 난이도 사전 지식이 필요 없다.

$$ \mathrm{LP}(\zeta) = R_{c_j}(\zeta) - R_{c_{j-1}}(\zeta), \qquad p(\zeta) \propto \exp\big(\mathrm{LP}(\zeta)/\tau\big) $$

![LP-ACRL 방법](https://arxiv.org/html/2601.17428v1/figs/3_Approach/LP-ACRL.png)
*그림 — LP-ACRL의 흐름. 학습 진척을 온라인으로 재서 과제 표집 분포를 갱신한다. 출처: [arXiv:2601.17428](https://arxiv.org/abs/2601.17428)*

**실험은 셋으로 키워 간다.** 평지 속도 추종 8개 과제(0–4.0 m/s) → 지형 6종 → **확장 600개**(선속도 5단계 × 각속도
6단계 × 지형 5종 × 지형별 난이도 4단계). 비교 대상은 ALP, Prioritized Level Replay, 저보상 우선, 손으로 짠 커리큘럼,
균등 표집이다.

==**600개 과제에서 LP-ACRL은 1,500 iteration에 성공률 80%에 닿았고, 기준선들은 3,000 이후에도 고전했다.**==

**실물은 ANYmal D다.** 평지 **3.0 m/s**, 계단·경사·자갈 같은 험지에서 **2.5 m/s**, 각속도 **3.0 rad/s**까지 나왔다.

![ANYmal D 실물 배포](https://arxiv.org/html/2601.17428v1/real_deploy.png)
*그림 — 학습한 정책을 ANYmal D에 올린 실물 주행 여섯 장면: 경사판, 실내 계단 내려가기, 자갈, 철제 계단, 실외 돌계단, 포장면. 출처: [arXiv:2601.17428](https://arxiv.org/abs/2601.17428)*

<details markdown="1">
<summary>자세히: 배경 — 이 논문을 읽으려면 알아야 할 네 가지</summary>

**1. 강화학습과 정책.** **정책**은 "지금 본 것"을 넣으면 "지금 할 것"을 내주는 함수이고, 여기서는 신경망이다. 넣는 것은
로봇의 자세·관절 상태·속도 명령과 발밑 지형의 높이 격자, 나오는 것은 관절 12개의 목표 위치다. 로봇은 이 정책으로
시뮬레이션에서 수없이 걸어 보고 잘 걸으면 **보상**을 받는다. 보상을 더 받도록 가중치를 조금씩 고치는 것이 강화학습이다.
==보상은 "얼마나 잘했나"를 재는 자이지 "무엇을 연습할까"를 정하지 않는다.== 이 논문이 건드리는 것은 뒤쪽이다.

**2. 커리큘럼 학습.** 사람을 가르칠 때 쉬운 것부터 주듯, 로봇도 평지에서 천천히 걷는 것부터 시키고 되면 계단을 준다.
이 **과제를 주는 순서**가 커리큘럼이다. 문제는 그 순서를 보통 사람이 손으로 짠다는 것이다. 축이 하나면 쉽지만
(속도만 다루면 느린 것부터), ==축이 여럿이면 순서가 정의되지 않는다== — 자갈과 계단 중 무엇이 쉬운가?

**3. sim-to-real.** 실물 로봇으로 수백만 번 넘어뜨리며 배울 수는 없다. 시뮬레이터(여기서는 Isaac Lab)에서 로봇
수천 대를 GPU로 동시에 굴려 배운 뒤 정책을 실물로 옮긴다. 옮길 때 성능이 떨어지는 것이 이 분야의 오랜 숙제다.

**4. 교사–학생 증류.** 시뮬에서는 로봇이 알 수 없는 것까지 알 수 있다(지형의 정확한 모양, 마찰 계수). 이것이 **특권
정보**다. 특권 정보를 받는 **교사** 정책을 먼저 잘 학습시킨 뒤, 실제 센서만 보는 **학생** 정책이 교사를 흉내 내게
하는 것이 증류다. 이 논문도 실물 배포에는 학생을 쓴다(아래).

</details>

<details markdown="1">
<summary>자세히: 왜 "난이도"가 아니라 "진척"인가</summary>

과제는 셋으로 갈린다.

- **이미 잘하는 과제** — 더 줘도 늘 것이 없다. 시간 낭비다.
- **너무 어려운 과제** — 줘도 안 는다. 역시 시간 낭비다.
- **지금 늘고 있는 과제** — 여기가 배울 것이 남은 자리다.

==보상의 **값**만 보면 앞의 둘을 구분하지 못한다.== 보상이 낮은 과제를 더 주는 방법(기준선 중 하나인 저보상 우선)은
"너무 어려운 과제"에 시간을 다 쓰게 된다. 그래서 값이 아니라 **변화**를 본다. 그것이 학습 진척이다.

$$ \mathrm{LP}_{c_j}(\zeta) = \underbrace{R_{c_j}(\zeta)}_{\text{이번 단계 평균 보상}} - \underbrace{R_{c_{j-1}}(\zeta)}_{\text{지난 단계 평균 보상}} $$

이 값이 크면 그 과제에서 실력이 빠르게 늘고 있다는 뜻이다. 모든 과제의 LP에 softmax를 씌우면 확률이 되고, 온도
$\beta$가 작을수록 잘 늘고 있는 과제에 몰아준다.

$$ c_{j+1}(\zeta) = \frac{\exp\big(\mathrm{LP}_{c_j}(\zeta)/\beta\big)}{\sum_{\zeta' \in \mathcal{T}} \exp\big(\mathrm{LP}_{c_j}(\zeta')/\beta\big)} $$

학습은 **단계(stage)**로 나뉜다. 한 단계 동안 이 분포로 과제를 뽑아 학습하고, 단계가 끝나면 과제별 평균 보상을 다시
재서 LP를 갱신하고 분포를 다시 만든다. 그것이 전부다.

**기준선 ALP와의 차이가 미묘하지만 중요하다.** ALP는 $|\mathrm{LP}|$로 절대값을 쓴다. 그러면 **성능이 떨어지고 있는
과제**도 "변화가 크다"고 보고 더 뽑는다. LP-ACRL은 부호를 살려 **오르고 있는 쪽**만 키운다.

</details>

**과제 공간을 어떻게 쪼개나.** 범주형 차원(지형 종류)은 그대로 두고, 연속형 차원(속도 명령)은 겹치지 않는 구간으로
자른다. 확장 실험의 600개는 $|v_x| \in [0, 2.5]$ m/s를 5구간, $|\omega_z| \in [0, 3.0]$ rad/s를 6구간, 지형 5종,
지형별 난이도 4단계로 만든 곱이다.

**관측과 행동.** 고유수용(기저 선속도·각속도·중력 벡터), 속도 명령, 관절 위치·속도, 직전 행동, 그리고 **지형 높이
격자 275개**(로봇 기준 2.4 m × 1.0 m, 해상도 0.1 m → 25 × 11)가 관측이고, 행동은 관절 위치 목표 12개다.
높이 격자를 관측으로 받는다는 점이 travplan의 TravMap과 같은 구조다.
(논문 본문은 같은 격자를 "108개"라고 적지만, 표와 격자 크기는 275로 맞는다.)

**보상은 표준 로코모션 구성이다.** 선속도·각속도 추종에 $\varphi(x) = \exp(-\lVert x \rVert^2 / 0.25)$를 쓰고,
수직 속도·자세 각속도·관절 가속·토크·행동 변화율·충돌에 벌점을 주며, 발이 공중에 머문 시간에 보상을 준다.
==LP-ACRL은 보상을 바꾸지 않는다. 바꾸는 것은 **어떤 과제를 얼마나 자주 보여줄지**뿐이다.==

**비교한 기준선 다섯.** 절대 학습 진척(ALP, 부호를 버리고 크기만 쓴다), Prioritized Level Replay(GAE 기반 예측
오차로 고른다), 저보상 우선(보상이 낮은 과제를 더 뽑는다), 손으로 짠 커리큘럼(속도 범위를 sigmoid로 넓힌다),
그리고 균등 표집이다. ==travplan이 지금 쓰는 방식이 마지막 것이다.==

**실물에는 증류한 학생 정책을 올린다.** 실제 로봇의 높이 격자는 **elevation mapping**으로 만드는데 속도가 붙으면
잡음이 커진다. 그래서 교사(LP-ACRL로 학습) → 학생(LSTM + MLP) 증류로 시간 정보를 쓰게 해 잡음에 견디게 했다.
==travplan의 L1이 쓰는 것이 같은 elevation mapping이고, Planner D가 L1 belief에서 떨어지는 것이 TP-0055다.==
같은 처방(특권 교사 → 시간 정보를 쓰는 학생)이 그 자리에 그대로 온다.

### F.3 travplan에 주는 것 — 지금 바로 걸리는 자리가 있다

==travplan은 지금 지형 난이도 레벨을 **무작위로** 뽑고, 레벨 3에서 실패하고 있다.== 열린 작업 둘이 정확히 그 자리다.

| travplan | 지금 하는 방식 | LP-ACRL의 답 |
|---|---|---|
| TP-0039 지형 난이도 레벨 | 레벨을 인자로 고정하거나 무작위 | **진척이 큰 레벨을 더 뽑는다** |
| TP-0073 시연 수집 `--levels` 무작위 | 균등 표집 | 균등 표집은 LP-ACRL의 기준선 중 하나다 |
| TP-0050 레벨 3 실패 | 원인 진단 중(생성기의 치명 샘플) | 진척이 0인 과제는 표집이 저절로 줄어 **다른 과제를 갉아먹지 않는다** |
| TP-0066 Planner D RL 후학습 | 시나리오·seed 균등 | 과제 공간이 (시나리오 × 레벨 × 보행자)로 다차원이라 순서를 매길 수 없다 — 같은 문제 |

**옮길 때 조심할 것 둘.** 첫째, LP는 **보상의 차이**라 보상이 잡음이 크면 진척 추정도 흔들린다. travplan의 폐루프
지표는 성공/실패가 이산적이라(12/12) 그대로 쓰기 어렵고, GT cost나 진행 거리 같은 연속 지표를 보상으로 써야 한다.
둘째, 진척이 큰 과제를 더 뽑으면 **이미 푼 과제를 잊는다**. 위 논문은 학습 단계를 나눠 다시 재는 것으로 다루는데,
travplan처럼 과제 수가 적으면 균등 표집을 일부 섞는 편이 간단하다.

**하나 더 있다 — TP-0055.** 이 논문이 실물 배포에서 겪은 문제가 travplan의 L1 문제와 같다. 높이 격자를
elevation mapping으로 만들면 잡음이 끼고, 그 위에서 정책이 흔들린다. 논문의 답은 **특권 교사 → LSTM 학생 증류**다.
travplan의 Planner D는 L0에서 39–40/40이고, L1 belief에서 35/40이다(TP-0098 뒤). 매퍼 상한과 깊이 prior를 켜면 38/40이다. 남은 격차에 같은 처방(TP-0055)을 쓸 자리다.

**그 아래 층 자체는 아직 travplan의 범위가 아니다.** 스워브 모듈은 역기구학을 모델로 풀 수 있어 관절 RL이 필요 없다
(모듈 모델은 `travplan/robot/plant.py`, 비동축은 고정점 반복 3회). 다만 액추에이터 모델은 지금도 관련이 있다 — Hwangbo의 actuator net이
Isaac Lab의 `ActuatorNetMLP`로 이어지고, 그 파라메트릭 판이 unitree_rl_lab의 `UnitreeActuator`다
(시뮬레이션 문서 S.5.3c). travplan의 plant가 넣은 1차 지연이 그 자리의 가장 단순한 형태다.

### F.4 무엇을 보고 걷나 — 갈래가 셋이다

LP-ACRL은 **높이 격자를 본다**. 그런데 그것이 유일한 길이 아니다. 이 계열은 "정책이 무엇을 관측하는가"로 크게 셋으로 갈리고,
travplan이 어느 쪽을 참고할지는 이 갈래에 달려 있다.

| 갈래 | 관측 | 대표 | 강점 | 약점 |
|---|---|---|---|---|
| (a) **외수용 격자** | 고유수용 + 높이 지도 | Miki 2022, LP-ACRL, ANYmal Parkour | 지형을 미리 보고 발을 놓는다. 계단·징검다리에 강하다 | 지도가 틀리면 같이 틀린다. 매핑 파이프라인이 필요하다 |
| (b) **고유수용만(blind)** | 관절·IMU만 | **DreamWaQ**, DreamRiser | 센서가 싸고 매핑이 없다. 지도 오류에 면역이다 | 앞을 못 보니 미리 대비하지 못한다. 높은 계단에서 약하다 |
| (c) **카메라 직접** | 깊이 영상 | Extreme Parkour(F.6.2), Robot Parkour | 지도를 거치지 않아 지연이 적다 | 시야·조명에 약하고 학습이 무겁다 |

==(a)와 (b)의 차이는 travplan 지형에서 직접 재 봤다== — 결과와 수치는 작업 기록 E.12(TP-0129)에 있다.

**(b) DreamWaQ — 지형을 "상상"한다**([arXiv:2301.10602](https://arxiv.org/abs/2301.10602), ICRA 2023,
KAIST **Urban Robotics Lab**, Nahrendra·Yu·Myung). ==이 한 편이 **Dream\* 계열 다섯 편의 줄기**다==(아래 상자). ==외수용 센서 없이 고유수용만으로 주변 지형을 암묵적으로 추정한다.== 문맥 보조 추정기(CENet)가
관절 이력에서 지형·동역학 문맥을 잠재 벡터로 뽑고, 정책은 그 잠재 벡터를 조건으로 받는다. E.2의 RMA와 같은 뼈대인데
대상이 "환경 파라미터"가 아니라 **지형**이다. ICRA 2023 자율 사족보행 대회에서 1위였고, 경사 36°·고도차 22 m의 실외
장거리 주행을 보였다. ⚠️ **정정(2026-10-02)**: 처음에는 "보상 함수를 다시 맞추지 않고도 다른 4족 로봇으로
옮겨진다"고 적었는데 ==그것은 **논문 본문에 없는 주장**이다.== ⚠️ **보완(2026-10-06)**: 출처는 다른 논문이 아니라
DreamWaQ 프로젝트 페이지의 Scalability 절이다. 논문 속 DreamWaQ는 Unitree A1 **한 대**에서만 돌고,
새로움으로 내세우는 것은 단일 플랫폼에서의 blind 보행이다. ==고도차 22 m는 논문 본문에 있고(§III-G
*"Course B was an on-campus hill with an elevation gain of up to 22 m"*), **경사 36°만 본문 밖**이다== —
둘을 묶어 프로젝트 자료로 돌린 것은 과한 정정이었다(2026-10-02 재확인).

**복구 동작 — 넘어진 뒤 일어나는 것도 같은 방식으로**([arXiv:2306.12712](https://arxiv.org/abs/2306.12712),
**RSS 2023 워크숍**, KAIST). travplan이 이것을 "DreamRiser"라 불러 왔는데, 그 이름은
==**논문 제목에는 없고 저자들의 프로젝트 페이지가 쓰는 통칭**==이다([sites.google.com/view/dreamriser](https://sites.google.com/view/dreamriser)). 정식 제목은 *Robust Recovery Motion Control for Quadrupedal Robots via Learned Terrain
Imagination*이고, ⚠️ ==정규 학회 논문이 아니라 **RSS 2023 워크숍 논문**이다==(arXiv Comments).
같은 "학습된 지형 상상"으로 **복구 동작**을 배운다. 스펀지·플라스틱 상자·울퉁불퉁한 바닥처럼 학습 분포 밖 지형에서
A1·Go1이 넘어진 뒤 일어나 다시 걷는다. ==로코모션 정책이 아니라 실패 뒤의 회복을 다룬 것이 특징이다.==

**DreamWaQ++ — (b)에서 (a)로 건너오면서 "믿을지 말지"를 배운다**([arXiv:2409.19709](https://arxiv.org/abs/2409.19709),
IEEE T-RO **2026**, DOI 10.1109/TRO.2026.3653774, KAIST·KRAFTON·MIT). blind 기반 위에 외수용을 더하되, **PointNet 인코더 + 학습된 신뢰도 필터**를 두고
MLP-Mixer로 두 흐름을 50 Hz에 합친다. 계단 성공률 97.8%, 계단 50개 코스를 35초에, 합산 30 cm 장애물까지 넘는다.
시뮬에서 계단 구성별로 20–40%p 높은 성공률이다.

⚠️ **정정 둘(2026-10-02).** ① 이것을 "지도 + 고유수용"으로 적었는데 ==**추론에는 높이 지도가 필요 없다**==
— 점군을 그대로 PointNet에 넣는다. 다만 논문이 내세우는 동기는 매핑 생략이 아니라 ==**센서 구성
불가지성**==이고, 서론은 오히려 *"elevation map–based approaches have proven to be superior"*라고 적는다.
높이 지도는 버리는 것이 아니라 **학습 때 특권 정보**로 쓴다.
② "센서 구성이 다른 하드웨어 **네 종**"은 과장이다. §V-A의 실물 넷은 ==**R1·R3·R4가 외수용 구성만 다른
Unitree Go1 셋이고, R2는 외수용이 없는 Unitree A1**==이다. 기종 간 일반화는 실물이 아니라
**시뮬의 Go1·ANYmal-C·Hound 셋**으로 따로 보인다.

==travplan에 가장 값진 것이 이 "신뢰도 필터"다.== travplan은 미관측·불확실을 `SIGMA` 채널로 들고 있지만 그것을 **믿을지
말지의 게이트로 쓰지 않는다**. DreamWaQ++는 외수용이 믿을 만할 때만 쓰고 아니면 고유수용으로 물러난다. L1 belief에서
Planner D가 떨어지는 문제(TP-0055)에 그대로 대응한다.

<details markdown="1">
<summary>자세히: Dream* 계열 다섯 편은 한 줄기다 (그리고 공식 코드가 하나도 없다)</summary>

travplan은 이 계열을 세 문서에 흩어 인용해 왔는데, ==다섯 편이 **DreamWaQ의 CENet 하나** 위에 쌓인 한
줄기라는 사실이 어디에도 없었다.== 순서와 각 편이 더한 것은 이렇다.

| 편 | 연·발표처 | CENet 위에 더한 것 | travplan 전이 |
|---|---|---|---|
| **DreamWaQ** | ICRA 2023 | 고유수용에서 지형 문맥을 뽑는 **CENet** 자체 | ⚠️ 바퀴에는 접지 신호가 없다 |
| **복구 동작**(통칭 DreamRiser) | **RSS 2023 워크숍** | 넘어진 뒤 일어나기 | 스워브는 넘어지면 끝이다 |
| **DreamWaQ++** | IEEE T-RO 2026 | 외수용 + ==**학습된 신뢰도 필터**== | ✅ 가장 값진 것(위 문단) |
| **DreamFLEX** | ICRA 2025 | **고장 벡터**를 명시 입력으로 받아 잠재를 변조 | ✅ 아래 |
| **DreamFlow** | ICRA 2026 | 관측 **밖**을 conditional flow matching으로 상상 | Planner B.9 |

==**DreamFLEX가 travplan이 놓친 것이다.**== 다리 하나가 고장 났을 때 그 사실을 **명시적 벡터**로 받아
정책의 잠재를 변조한다. 스워브는 모듈 네 개가 각각 조향·구동을 갖는데, 모듈 하나가 열화되거나 미끄러질 때
travplan은 지금 그것을 **GP 잔차로 뭉뚱그려** 흡수한다(`control/acados_mpc/gp.py`). 고장을 1급 입력으로
두는 설계는 그대로 옮겨진다 — 바퀴 로봇에도 "어느 모듈이 이상하다"는 신호가 있기 때문이다.

그 밖에 travplan이 아직 적지 않은 같은 그룹의 둘: **LocoVLM**(SafeVLMs 워크숍 @ ICRA 2025,
[arXiv:2602.10399](https://arxiv.org/abs/2602.10399))은 언어·영상으로 보행 정책을 고르게 하고,
**휴머노이드 blind locomotion**(Sim-to-Real 워크숍 @ Humanoids 2025)은 같은 blind 뼈대를 2족으로 옮긴다.

⚠️ ==**다섯 편 모두 공식 코드가 없다.**== `github.com/url-kaist`의 공개 저장소 27개에도, 1저자와 2저자의 계정에도
Dream\* 저장소가 없다(2026-10-06 재확인). DreamWaQ 프로젝트 페이지의 링크 없는 '[Code] (Coming soon)' 항목은 2023년 스냅숏(2023-01, 2023-03)에만 있고, 2024-11 스냅숏부터는 논문 링크만 남았다(2026-10-07 재확인).
DreamFLEX 페이지에는 코드 버튼이 보이지 않는다. 'Code (TBU)' 버튼은 HTML 소스에 주석으로만 남아 있다. 같은 연구실에서 코드가 나오는 쪽은 SLAM·지면 분할 라인이다(인식 A.2b.8).

⚠️ **보완(2026-10-06).** DreamWaQ 자체에는 커뮤니티 재구현이 많다(F.6.1). 코드까지 읽은 넷 가운데 논문 결과를 재현했다는 근거를 갖춘 것은 없었다.
그래서 이 구현들은 구조를 읽는 참고 자료로 쓴다.

</details>

**(c) 지형 인지 발놓기**([arXiv:2310.04675](https://arxiv.org/abs/2310.04675), Shi 외, Tencent Robotics X). 매개변수화된
궤적 생성기를 두고 RL이 발 높이·보폭 주기 같은 **파라미터만** 조절한다. 보상 둘이 핵심이다 — 안전한 곳에 발을 놓게 하는 항과
발 들어올림을 아끼게 하는 항. 25.5 cm가 넘는 징검다리 간격을 실물로 넘었다. ==정책이 관절을 직접 내지 않고 생성기의
파라미터를 낸다는 구조가 travplan의 Planner D(제어 공간 생성)와 닮았다.==

### F.5 RL과 MPC를 섞는 갈래 — travplan의 Controller 결정과 같은 질문

4족 쪽에서도 "RL이냐 MPC냐"를 한쪽으로 고르지 않고 섞는 연구가 따로 있다. ==2026-09-30에 travplan이 내린 결정(MPPI와
NMPC를 함께 개발한다)과 같은 질문이다.==

| 방식 | 하는 일 | travplan과 닿는 곳 |
|---|---|---|
| **확률 제약 MPC** ([코드](https://github.com/RIVeR-Lab/Chance-Constrained-MPC)) | 불확실성을 전파해 마찰 원뿔·접촉력 제약을 **적응적으로 조인다** | ==TP-0069·TP-0076의 원형== |
| RL 보강 MPC (TechRxiv 2026) | MPC가 제약을 지키고, 특권 학습 RL이 모델에 없는 하중·지형 효과를 실시간 보정 | TP-0068 잔차 + TP-0071 제약의 조합 |
| [MULE](https://arxiv.org/abs/2505.00488) (2025) | 미지의 하중과 지형에 적응하는 RL | 화물 무게가 변하는 배달로봇 |

**확률 제약 MPC를 특히 볼 만하다**(*Chance-Constrained Convex MPC for Robust Quadruped Locomotion Under Parametric and
Additive Uncertainties*). 단일 강체 동역학의 관성과 접촉 위치를 확률 분포로 두고 테일러 전개로 불확실성을 전파한 뒤,
그만큼 제약을 조인다. 결과가 중요하다 — ==**손으로 맞춘 제약 조이기**와 선형 MPC를 둘 다 이겼고, 모델에 없는 7.5 kg
화물까지 견뎠다.== travplan의 TP-0071은 지금 여유를 **손으로 0.15 m 고정**해 두었고(M.3.5), 그것이 이 논문이 이긴
기준선이다. TP-0069가 가야 할 방향을 실물로 보여 준다.

### F.6 오픈소스 — 학습 틀은 Isaac Lab·mjlab과 rsl_rl로 모였다

**4족 보행 RL의 공개 코드는 두 층이다.** 아래층은 시뮬레이터 위의 학습 틀이다. 환경과 RL 라이브러리가 여기 든다. 위층은 그 틀 위에 선 논문 구현과 실물 배포 코드다.
학습 틀에서는 Isaac Lab, mjlab, MuJoCo Playground가 활발하다. 셋 다 rsl_rl로 학습할 수 있다. legged_gym과 그 위의 논문 구현 대부분은 Isaac Gym 세대다.
NVIDIA는 Isaac Gym을 더 지원하지 않는 레거시로 둔다([Isaac Gym 페이지](https://developer.nvidia.com/isaac-gym)). 이 세대의 legged_gym과 논문 저장소는 코드가 2022–2025년에 멈췄다.
==새로 시작한다면 Isaac Lab이나 mjlab 위에서 rsl_rl로 배우고, Isaac Gym 세대 저장소는 방법을 읽는 데만 쓴다.==

**travplan이 지금 코드째 들일 저장소는 없다.** rsl_rl을 TP-0066과 TP-0055에 바로 쓸 조각으로 본 판단은 2026-10-07에 고쳤다.
TP-0066은 PPO(Proximal Policy Optimization) 없이 끝났다. critic 없이 그룹 상대 이점을 AWR(advantage-weighted regression) 가중치로 바꿔 flow matching을 미세 조정했다(Planner 문서 B.15.3).
TP-0055가 쓸 DAgger(Dataset Aggregation) 골격도 `scripts/dagger_planner_d.py`에 이미 있다. 그래서 rsl_rl이 들어올 자리는 둘로 줄었다.
하나는 학습 루프를 Isaac Lab이나 같은 API의 mjlab으로 옮기는 일(TP-0042)이고, 다른 하나는 TinyPolicy(TP-0128) 같은 작은 MLP 정책의 증류다.
비상업 라이선스인 Extreme Parkour, HIMLoco, ABS는 코드를 들이지 않고 방법만 읽는다.

**표 읽는 법.** 별과 날짜는 2026-10-07 기준이다. 마지막 코드 변경은 기본 브랜치에서 README·문서·그림만 바꾼 커밋을 뺀 날짜(UTC)다.
상태는 그 날짜로 나눴다. 석 달 안이면 활발, 1년 안이면 유지, 그보다 오래면 정체다. README가 지원 종료를 밝힌 곳은 그렇게 적었다.
GitHub에서 보관(archived)된 저장소는 없다. sim2sim은 학습에 쓰지 않은 다른 시뮬레이터에서 정책을 돌려 보는 검증이다.

**학습 틀.**

| 저장소(★, 마지막 코드 변경) | 무엇이 들어 있나 | 시뮬레이터 · 로봇 | 라이선스 | 상태 | travplan 판단 |
|---|---|---|---|---|---|
| [IsaacLab](https://github.com/isaac-sim/IsaacLab) (★8,289, develop 2026-10-06) | velocity 작업(높이 스캔 1.6 m × 1.0 m, 지형 레벨 커리큘럼), 학습기 설정(rsl_rl, skrl, rl_games, SB3(Stable-Baselines3)), ANYmal-D 증류 설정, 사전 학습 체크포인트 재생. sim2real 안내의 예는 팔(기어 조립, reach), 내비게이션(COMPASS), main의 휴머노이드(HOVER)이고 4족 실물 배포 코드는 없다 | Isaac Sim(PhysX). 3.0 개발 브랜치의 velocity 작업은 Newton(MuJoCo Warp)이 기본이고, 이 경로에는 Isaac Sim이 필요 없다. 4족 A1·Go1·Go2·ANYmal-B·C·D·Spot, 2족 Cassie·Digit·G1·H1 | BSD-3(mimic 확장은 Apache-2.0) | 활발 | 학습 루프 이식(TP-0042)의 표준 틀. 시뮬레이션 문서 S.1.1 |
| [mjlab](https://github.com/mujocolab/mjlab) (★3,174, 2026-10-06)<br>Unitree판 [unitree_rl_mjlab](https://github.com/unitreerobotics/unitree_rl_mjlab) (★669, 2026-04-13) | Isaac Lab의 manager 기반 API를 MuJoCo Warp 위로 옮긴 틀. velocity 작업(Go1·G1), G1 모션 추적, rsl_rl 5.5.1 고정. Isaac Sim 없이 pip·uv로 설치한다. Unitree판은 Go2·G1 등 7종과 실물 배포 | MuJoCo Warp 3.11. 학습에는 NVIDIA GPU가 필요하다 | Apache-2.0 | 활발(Unitree판은 유지) | plant 1순위 엔진(S.5.3c) 위에서 Isaac Lab식 작업을 짠다. 스워브 MJCF(MuJoCo 모델 파일)가 생기면 첫 후보 |
| [mujoco_playground](https://github.com/google-deepmind/mujoco_playground) (★2,243, 2026-10-05) | 4족 작업(Go1 조이스틱·일어서기·물구나무, Spot, Barkour)과 휴머노이드 작업. 학습은 Brax PPO나 rsl_rl. Go1 ONNX(Open Neural Network Exchange) 정책과 네이티브 MuJoCo 재생 스크립트(sim2sim) | MJX(MuJoCo의 JAX판)·MuJoCo Warp. Go1·Spot·Barkour, G1·H1·T1 등 | Apache-2.0 | 활발 | 보도 에셋과 ROS 2 브릿지가 없어 따로 고를 이유가 적다. S.1.3 |
| [rsl_rl](https://github.com/leggedrobotics/rsl_rl) (★3,045, 2026-09-09, v5.5.1) | 알고리즘은 PPO와 DAgger식 증류 둘이다. 확장은 RND(random network distillation) 호기심 보상과 대칭 증강이다. MLP·RNN(LSTM·GRU)·CNN 모델과 ONNX 내보내기. 환경은 없다 | 시뮬레이터와 무관하다(VecEnv 인터페이스, 관측은 TensorDict) | BSD-3 | 활발 | 들인다면 1순위. 자리는 TP-0042와 MLP 정책 증류(아래 3) |
| [legged_gym](https://github.com/leggedrobotics/legged_gym) (★3,134, 2022-05-04) | Rudin 2021의 험지 환경과 ANYmal 액추에이터 망(LSTM) 가중치. 정책 가중치와 배포 코드는 없다 | Isaac Gym Preview 3, rsl_rl v1.0.2. ANYmal-B·C, A1, Cassie | BSD-3 | 정체. 2024-01 README 공지가 Isaac Lab 이전을 권한다 | 읽기만 한다. 같은 작업이 Isaac Lab에 있다. Planner 문서 B.14.1 |
| [unitree_rl_lab](https://github.com/unitreerobotics/unitree_rl_lab) (★1,386, main 2025-11-19) | Isaac Lab 확장. velocity 작업(Go2·H1·G1)과 G1 모방 둘. Go2-W 로봇 설정과 C++ 배포, 토크-속도 곡선 액추에이터 모델. 동봉 정책은 G1 ONNX뿐이다 | Isaac Lab 2.3.0 · Isaac Sim 5.1, sim2sim은 unitree_mujoco. isaaclab3.0 브랜치(2026-05-25)는 Isaac Lab 3.0 | Apache-2.0 | 유지 | 학습, sim2sim, 실물로 이어지는 순서와 액추에이터 모델의 본보기. S.5.3c |
| [robot_lab](https://github.com/fan-ziqi/robot_lab) (★1,933, 2026-05-27) | Isaac Lab 확장. 로봇 24종의 velocity 작업(4족 8, 바퀴-다리 6, 휴머노이드 10). rsl_rl(대칭 증강, ANYmal-D 증류 예), CusRL(실험), skrl AMP(adversarial motion priors). 가중치와 배포 코드는 없고 배포는 rl_sar가 맡는다 | Isaac Lab 2.3.2 · Isaac Sim 5.1. 바퀴-다리는 Go2W·B2W·M20·Tita 등 | Apache-2.0 | 유지 | 바퀴-다리 로봇 여섯의 행동 규약(다리는 위치, 바퀴는 속도) 모음(아래 4) |
| [unitree_rl_gym](https://github.com/unitreerobotics/unitree_rl_gym) (★3,586, 2025-07-25) | legged_gym 파생. Go2·G1·H1·H1_2 학습. 사전 학습 정책, MuJoCo sim2sim, 실물 배포는 휴머노이드 셋에만 있다 | Isaac Gym, rsl_rl v1.0.2, MuJoCo 3.2.3 | BSD-3 | 정체 | 4족 쪽은 학습과 재생뿐이다. 같은 회사의 Isaac Lab판이 unitree_rl_lab이다 |

**논문 구현과 배포.**

| 저장소(★, 마지막 코드 변경) | 무엇이 들어 있나 | 시뮬레이터 · 로봇 | 라이선스 | 상태 | travplan 판단 |
|---|---|---|---|---|---|
| [walk-these-ways](https://github.com/Improbable-AI/walk-these-ways) (★1,459, 2024-06-16) | Walk These Ways(CoRL 2022) 학습 코드. Go1 사전 학습 정책과 Go1 액추에이터 망, Go1 실물 배포(도커 이미지) | Isaac Gym Preview 4. Go1 | MIT(legged_gym에서 온 파일은 BSD-3) | 정체 | 명령 격자 커리큘럼이 쓸 만하다(F.6.1 'travplan에 주는 것' 4) |
| [walk-these-ways-go2](https://github.com/Teddy-Liao/walk-these-ways-go2) (★631, 2024-03-16) | 위 저장소의 Go2 이식. 제3자가 학습한 Go2 정책, unitree_sdk2 C++ 브리지로 실물 배포 | Isaac Gym. Go2 | MIT | 정체 | 브리지의 안전 분기는 반면교사다(F.6.1, E.15) |
| [extreme-parkour](https://github.com/chengxuxin/extreme-parkour) (★1,182, 2023-09-25) | Extreme Parkour(ICRA 2024). 높이 점을 보는 기본 정책을 배운 뒤 깊이 영상 학생으로 증류한다. RTX 3090에서 기본 8–10시간, 증류 5–10시간. 가중치와 실물 배포 코드는 지금 main에 없다 | Isaac Gym, rsl_rl 1.0.2 개조판. A1. Go1 설정도 등록돼 있지만 원저자는 Go1 지원 전이라고 답했다([이슈 #2](https://github.com/chengxuxin/extreme-parkour/issues/2)) | CC BY-NC 4.0(비상업) | 정체 | 방법만 읽는다. 자세한 것은 F.6.2 |
| [parkour](https://github.com/ZiwenZhuang/parkour) (★1,133, 2025-05-21) | Robot Parkour Learning(CoRL 2023). 기술 다섯(오르기, 뛰어넘기, 기어가기, 좁은 틈 지나가기, 달리기)을 따로 배운 뒤 깊이 영상 정책 하나로 DAgger 증류한다. A1 증류는 24 GB 이상 GPU 두 장을 요구한다. Go1 체크포인트 둘, Go1·Go2 실물 배포 코드 | Isaac Gym Preview 4, rsl_rl 1.0.2 개조판. A1·Go1·Go2 | MIT | 정체 | 여러 기술 교사를 학생 하나로 합치는 증류의 공개 예. Planner 문서 B.12.2 |
| [HIMLoco](https://github.com/InternRobotics/HIMLoco) (★965, 2024-05-14) | HIM(ICLR 2024) 학습 코드. 관측 이력 6스텝에서 속도 3개와 단위 길이 잠재 16개를 추정한다. 잠재는 다음 관측과의 대조 학습(원형 32개, Sinkhorn)으로 배운다. 배포 안내와 H∞ 학습 코드는 공개되지 않았다 | Isaac Gym Preview 4, rsl_rl 1.0.2 개조판. A1·Aliengo·Go1 | CC BY-NC-SA 4.0(비상업) | 정체 | KL(Kullback–Leibler) 항이 없어 F.6.1 공통 함정 1(β와 손실 척도)은 해당하지 않는다. 방법만 읽는다 |
| [ABS](https://github.com/LeCAR-Lab/ABS) (★632, 2024-04-25) | Agile But Safe(RSS 2024). 빠른 정책, 회복 정책, 도달-회피 가치망 학습과 광선 거리 예측망 데이터 수집. 회복 정책 가중치 넷, Go1 실물 배포(ROS Noetic, ZED mini, Orin NX) | Isaac Gym Preview 4, rsl_rl 1.0.2 개조판. Go1 | CC BY-NC 4.0(README 표기, LICENSE 파일 없음) | 정체 | 학습한 가치로 정책을 바꾸는 폴백 규칙의 원형. 방법만 읽는다. Planner 문서 B.9, 이 문서 C.4 |
| [AMP_for_hardware](https://github.com/escontra/AMP_for_hardware) (★846, 2022-04-27) | AMP(IROS 2022). 모션 캡처 4.5초로 배운 판별기 스타일 보상이 손으로 짠 규제 보상 항을 대신한다. 속도 추종 과업 보상은 남는다. 참조 동작과 A1 예제 체크포인트를 싣는다. 배포 코드는 기본 브랜치에 없고, retarget_scripts 브랜치(2022-06-09)에 A1 실물 환경과 재타기팅 스크립트가 있다 | Isaac Gym Preview 3, rsl_rl 1.0.2 개조판. A1 | BSD-3(legged_gym 라이선스 파일) | 정체 | travplan에는 참조 동작이 없어 쓸 자리가 적다 |
| DreamWaQ 비공식 구현 | 공식 코드는 없다(표 아래). 재구현 셋을 코드까지 읽은 결과가 F.6.1이다 | 대부분 Isaac Gym. A1·Go1·Go2, 바퀴-다리 M20 | 저장소마다 다르고, 없는 곳이 많다 | — | 구조를 읽는 참고 자료다. 작동하는 문맥 z는 없었다(E.15) |
| [rl_sar](https://github.com/fan-ziqi/rl_sar) (★1,475, 2026-08-16) | C++ 배포 틀(libtorch·ONNX Runtime, ROS Noetic·ROS 2 Foxy·Humble 또는 ROS 없이). 정책 가중치 16개 동봉(legged_gym·HIMLoco·robot_lab 등). 바퀴 관절 행동은 속도 목표로 보낸다 | Gazebo Classic·MuJoCo sim2sim. 로봇 12종, 실물은 A1·Go2·Go2W·G1·Lite3·D1·L4W4 | Apache-2.0(내려받는 로봇 모델 저장소 rl_sar_zoo는 라이선스 없음) | 활발 | Go2W 정책이 MuJoCo 하위 보행기의 첫 후보다(아래 5) |
| [legged_control](https://github.com/qiayuanl/legged_control) (★1,817, 2024-02-01) | 기본 브랜치는 RL이 아니다. OCS2 기반 NMPC(nonlinear MPC), 전신 제어(WBC), 상태 추정, ros-control 실물 연결. rl 브랜치(2023-09-03)에 ONNX 정책을 돌리는 ros-control 플러그인이 있다 | ROS 1 Gazebo. A1 | BSD-3 | 지원 종료(README 공지) | RL 정책과 견줄 모델 기반 기준선. Planner 문서 B.12.2 |

**travplan의 일마다 무엇을 쓰나.**

1. **TP-0066(Planner D RL 후학습)에는 라이브러리를 들이지 않는다.** 지금 구현은 critic 없이 그룹 상대 이점을 AWR 가중치로 바꿔 flow matching을 미세 조정한다.
   rsl_rl의 PPO는 가우시안이나 베타처럼 행동의 log-확률을 바로 내는 정책을 전제한다. flow matching 정책인 Planner D는 그 값을 싸게 내지 못한다.
   critic을 쓰는 PPO로 옮겨 간다면 가져올 것은 시간 초과 부트스트랩과 KL 적응 학습률이다(Planner 문서 B.14.1 토글).
2. **TP-0055(L1 belief 재학습)는 `scripts/dagger_planner_d.py`를 넓힌다.** 학생이 굴리고 전문가가 GT 지도로 라벨을 붙이는 골격은 이미 있다.
   바꿀 것은 학생의 학습 입력이다. 지금은 L0 rollout에서 GT로 만든 TravMap을 저장한다. TP-0055는 L1 rollout에서 학생이 실제로 본 belief를 저장해야 한다.
   rsl_rl의 증류가 같은 구조다. 한 rollout에서 학생과 교사가 서로 다른 관측 그룹을 본다. 하나 더 빌릴 것은 LSTM·GRU 학생을 잘린 시간 역전파(truncated BPTT)로 배우는 장치다.
   F.2의 LP-ACRL도 RSL-RL 학습 틀을 따르고, elevation mapping 잡음에 LSTM 학생을 썼다. Isaac Lab과 robot_lab의 ANYmal-D 증류 예는 학생과 교사가 같은 관측 그룹(`policy`)을 본다. 그래서 특권 관측을 떼는 예로는 쓸 수 없다.
3. **TP-0128(Playground TinyPolicy)의 지도 불일치에는 rsl_rl 증류가 그대로 맞는다.** TinyPolicy는 GT 지도로 배우고 belief 지도로 돈다(E.12 '정직하게 적어 둘 것' 3).
   rsl_rl의 결정적 MLPModel을 입력 50, 은닉 24·16, tanh, 출력 3으로 만들면 파라미터가 TinyPolicy와 같은 1,675개다. 다른 점은 출력의 tanh 하나다.
   교사는 GT 관측 그룹을, 학생은 belief 관측 그룹을 본다.
   travplan 쪽 일은 운동학 시뮬을 rsl_rl의 VecEnv로 감싸는 것이다. VecEnv는 같은 스텝에서 리셋하고, PyTorch 텐서를 돌려주고, 관측을 TensorDict로 내야 한다.
4. **스워브 plant에는 RL이 아니라 바퀴 관절 규약을 가져온다.** travplan의 plant는 지연, 모듈 기구학, 미끄럼을 넣은 운동학 모델이다(`travplan/robot/plant.py`, TP-0033·0034).
   unitree_rl_lab의 Go2-W 설정은 바퀴 관절 강성을 0으로 두어 속도 제어로 만든다. robot_lab의 Go2W 작업은 다리 관절 12개를 위치(배율 0.25, 고관절 0.125)로, 바퀴 4개를 속도(배율 5.0)로 명령한다.
   rl_sar는 배포 때 바퀴 행동을 위치 목표에서 빼고 속도 목표로 보낸다. 조향은 위치로, 구동은 속도로 내는 스워브 학습 정책을 만든다면 이 셋이 본보기다. 액추에이터 모델은 S.5.3c에 있다.
5. **Playground 바퀴 사족(TP-0102)의 하위 보행기는 rl_sar의 Go2W 정책이 먼저다.** F.6.1 'travplan에 주는 것' 6은 라이선스 없는 M20 가중치를 로컬 평가에만 쓰자고 했다.
   rl_sar의 Go2W 정책은 robot_lab으로 학습했고 Apache-2.0 저장소에 들어 있다. 로봇 모델은 rl_sar가 내려받는 rl_sar_zoo 대신 BSD-3인 unitree_mujoco의 Go2W MJCF를 쓴다.
   두 MJCF는 공백 한 줄만 다르다. 이렇게 고르면 고지만 남기고 하네스를 travplan에 둘 수 있다. rl_sar 표는 Go2W의 MuJoCo 지원을 적지만, 그 조합에서 정책이 걷는지는 확인하지 못했다.
6. **Isaac Lab 이식(TP-0042)은 저장소 밖 확장 패키지로 한다.** robot_lab과 unitree_rl_lab이 그 구조다. 두 저장소의 main은 아직 Isaac Lab 2.3이다.
   3.0의 예는 unitree_rl_lab의 isaaclab3.0 브랜치다(Isaac Lab 3.0 · Isaac Sim 6.0, Go2·H1·G1을 Newton 백엔드로도 돌린다). Isaac Lab 3.0 개발 브랜치는 rsl_rl 5.5.1을 기본 학습기로 고정한다.
   rsl_rl의 PPO는 Planner D에 맞지 않지만(항목 1), 러너는 알고리즘을 설정의 [`class_name`](https://github.com/leggedrobotics/rsl_rl/blob/857de6165c5fd479726ec8ac5c9303a497766f30/rsl_rl/runners/on_policy_runner.py#L39-L40)으로 불러온다. 그래서 Planner D의 학습은 그 자리에 직접 짠 클래스로 넣는다.
   velocity 작업의 높이 스캔과 지형 레벨 커리큘럼 자리에 TravMap 관측과 TP-0039 레벨이 앉는다. Isaac Lab 3.0의 Newton 경로도 Isaac Sim 없이 돈다. 같은 API를 MuJoCo Warp만으로 더 가볍게 쓰는 틀이 mjlab이다.

![RSL-RL Fig. 1](https://arxiv.org/html/2509.10771v1/rsl_rl_fig.png)
*그림 — RSL-RL (Fig. 1): 라이브러리는 Runner, Algorithm, Network 세 부분이다. Runner 안에서 VecEnv와 Agent가 관측·보상·종료·부가 정보와 행동을 주고받고, 관측은 TensorDict로 묶여 간다. 환경(MuJoCo Playground, Isaac Lab, Genesis)은 VecEnv로 붙고, 확장과 로거는 따로 끼운다. travplan의 운동학 시뮬이 들어갈 자리가 VecEnv다. 출처: [arXiv:2509.10771](https://arxiv.org/abs/2509.10771)*

![robot_lab Unitree Go2W](https://raw.githubusercontent.com/fan-ziqi/robot_lab/500399ed75f510aeaff28705a8ce736c514dbec3/docs/imgs/unitree_go2w.png)
*그림 — robot_lab (README 환경 표, Unitree Go2W): 다리 끝마다 바퀴가 달린 4족이다. 이 로봇의 velocity 작업은 다리 관절 12개를 위치로, 바퀴 관절 4개를 속도로 명령한다. 출처: [robot_lab](https://github.com/fan-ziqi/robot_lab)*

<details markdown="1">
<summary>자세히: 저장소마다 확인한 파일과 줄(표의 근거)</summary>

별, 라이선스, 보관 여부는 GitHub API로, 마지막 코드 변경은 기본 브랜치 이력으로 확인했다(2026-10-07). 아래 링크는 그날의 커밋에 고정했다.

- **rsl_rl v5.5.1.** 증류의 [act](https://github.com/leggedrobotics/rsl_rl/blob/857de6165c5fd479726ec8ac5c9303a497766f30/rsl_rl/algorithms/distillation.py#L116-L123)에서 학생은 확률적으로 행동하고, 교사는 같은 관측 묶음에서 자기 그룹을 읽어 라벨을 붙인다.
  [update](https://github.com/leggedrobotics/rsl_rl/blob/857de6165c5fd479726ec8ac5c9303a497766f30/rsl_rl/algorithms/distillation.py#L143-L203)는 MSE나 Huber 손실로 학생만 배운다. 증류는 v2.3.0(2025-03)에 들어왔다.
  관측 그룹을 쓰는 자리 다섯(actor, critic, student, teacher, rnd_state)은 [VecEnv 설명](https://github.com/leggedrobotics/rsl_rl/blob/857de6165c5fd479726ec8ac5c9303a497766f30/rsl_rl/env/vec_env.py#L69-L76)에 있다.
  행동 분포는 [가우시안](https://github.com/leggedrobotics/rsl_rl/blob/857de6165c5fd479726ec8ac5c9303a497766f30/rsl_rl/modules/distribution.py#L132), 이분산 가우시안, 베타 셋이다.
  [러너](https://github.com/leggedrobotics/rsl_rl/blob/857de6165c5fd479726ec8ac5c9303a497766f30/rsl_rl/runners/on_policy_runner.py#L26)의 기본 장치는 CPU다. 논문은 'GPU-only training'에 맞췄다고 적고, v1.0.2를 Rudin 2021에 쓴 첫 판으로 밝힌다.
- **Isaac Lab.** main(2.3.2)의 [velocity 설정](https://github.com/isaac-sim/IsaacLab/tree/b0542fe2d45bf91c4e1d9ef6952b9c709c80b4e8/source/isaaclab_tasks/isaaclab_tasks/manager_based/locomotion/velocity/config)에 4족 일곱과 2족 넷이 있다.
  높이 스캔은 [1.6 m × 1.0 m, 0.1 m 격자](https://github.com/isaac-sim/IsaacLab/blob/b0542fe2d45bf91c4e1d9ef6952b9c709c80b4e8/source/isaaclab_tasks/isaaclab_tasks/manager_based/locomotion/velocity/velocity_env_cfg.py#L66-L73)이고, 지형 레벨 커리큘럼은 [같은 파일 281행](https://github.com/isaac-sim/IsaacLab/blob/b0542fe2d45bf91c4e1d9ef6952b9c709c80b4e8/source/isaaclab_tasks/isaaclab_tasks/manager_based/locomotion/velocity/velocity_env_cfg.py#L281)이다.
  ANYmal-D 증류 설정은 [학생과 교사가 같은 `policy` 그룹](https://github.com/isaac-sim/IsaacLab/blob/b0542fe2d45bf91c4e1d9ef6952b9c709c80b4e8/source/isaaclab_tasks/isaaclab_tasks/manager_based/locomotion/velocity/config/anymal_d/agents/rsl_rl_distillation_cfg.py#L22)을 본다.
  3.0 개발 브랜치는 velocity 작업의 [기본 물리를 Newton(MuJoCo Warp)](https://github.com/isaac-sim/IsaacLab/blob/f5383e7feb4c433372caf0d4d537e1e6c03ef0f2/source/isaaclab_tasks/isaaclab_tasks/core/velocity/velocity_env_cfg.py#L50-L72)으로 두고 PhysX를 선택지로 남긴다.
  README는 [Newton 경로에 Isaac Sim이 필요 없다](https://github.com/isaac-sim/IsaacLab/blob/f5383e7feb4c433372caf0d4d537e1e6c03ef0f2/README.md#L135-L137)고 적는다.
  rsl_rl은 개발 브랜치가 [5.5.1을 기본 학습기로](https://github.com/isaac-sim/IsaacLab/blob/f5383e7feb4c433372caf0d4d537e1e6c03ef0f2/pyproject.toml#L84), main이 [5.0.1](https://github.com/isaac-sim/IsaacLab/blob/b0542fe2d45bf91c4e1d9ef6952b9c709c80b4e8/source/isaaclab_rl/setup.py#L49)을 고정한다.
  파이썬은 개발 브랜치가 3.12, main이 3.11이다.
- **unitree_rl_lab.** [Go2-W 설정](https://github.com/unitreerobotics/unitree_rl_lab/blob/4960b84732b0c2ec593dccbfe963fda1bcd7b1e3/source/unitree_rl_lab/unitree_rl_lab/assets/robots/unitree.py#L131-L172)은 바퀴 관절(`.*_foot_.*`)에 강성 0, 감쇠 0.5를 준다.
  [UnitreeActuator](https://github.com/unitreerobotics/unitree_rl_lab/blob/4960b84732b0c2ec593dccbfe963fda1bcd7b1e3/source/unitree_rl_lab/unitree_rl_lab/assets/robots/unitree_actuators.py#L11)는 Isaac Lab의 DelayedPDActuator를 상속한다. [배포 폴더](https://github.com/unitreerobotics/unitree_rl_lab/tree/4960b84732b0c2ec593dccbfe963fda1bcd7b1e3/deploy/robots)에는 Go2W를 포함한 로봇 설정 일곱이 있다.
- **robot_lab.** Go2W 작업은 [다리를 위치(고관절 0.125, 나머지 0.25), 바퀴를 속도(5.0)](https://github.com/fan-ziqi/robot_lab/blob/500399ed75f510aeaff28705a8ce736c514dbec3/source/robot_lab/robot_lab/tasks/manager_based/locomotion/velocity/config/wheeled/unitree_go2w/rough_env_cfg.py#L100-L106)로 명령한다.
  ANYmal-D 증류 예도 [같은 `policy` 그룹](https://github.com/fan-ziqi/robot_lab/blob/500399ed75f510aeaff28705a8ce736c514dbec3/source/robot_lab/robot_lab/tasks/manager_based/locomotion/velocity/config/quadruped/anymal_d/agents/rsl_rl_distillation_cfg.py#L25)을 쓴다.
  [devel-mjlab 브랜치](https://github.com/fan-ziqi/robot_lab/tree/698d9c904b071fdc595619ce09b1965f89ea47fd)(2026-05-30)는 같은 작업을 Isaac Lab과 mjlab 양쪽에 붙이는 어댑터 층을 만들고 있다.
- **rl_sar.** [ComputeOutput](https://github.com/fan-ziqi/rl_sar/blob/376d42c9b128f963ab08579762d5a216a976ce39/src/rl_sar/library/core/rl_sdk/rl_sdk.cpp#L256-L271)이 바퀴 행동을 위치 목표에서 빼고 속도 목표로 바꾼다.
  Go2W 설정은 [바퀴 Kp 0](https://github.com/fan-ziqi/rl_sar/blob/376d42c9b128f963ab08579762d5a216a976ce39/policy/go2w/robot_lab/config.yaml#L22-L26)과 [바퀴 배율 5.0](https://github.com/fan-ziqi/rl_sar/blob/376d42c9b128f963ab08579762d5a216a976ce39/policy/go2w/robot_lab/config.yaml#L43-L47)이다.
  로봇별 sim2sim과 실물 지원은 [README 표](https://github.com/fan-ziqi/rl_sar/blob/376d42c9b128f963ab08579762d5a216a976ce39/README.md#L29-L42)에 있다.
  로봇 모델은 빌드 때 [rl_sar_zoo](https://github.com/fan-ziqi/rl_sar_zoo)에서 받는데, 이 저장소에는 라이선스 파일이 없다.
  그 [Go2W MJCF](https://github.com/fan-ziqi/rl_sar_zoo/blob/7dd30bdc7806898950b354260655d5a7f0ce844e/go2w_description/mjcf/go2w.xml)는 BSD-3인 [unitree_mujoco의 것](https://github.com/unitreerobotics/unitree_mujoco/blob/1eb6642e3f3fdfb7fb13a9794fd6a2dd93ea0e7d/unitree_robots/go2w/go2w.xml)과 공백 한 줄만 다르다.
- **mjlab, MuJoCo Playground.** mjlab은 [rsl-rl-lib 5.5.1을 고정](https://github.com/mujocolab/mjlab/blob/bd37751b15af90863c5a84cbbc24653a4edd985c/pyproject.toml#L50)하고, PyTorch 2.14 이상과 파이썬 3.10–3.14를 요구한다. [velocity 설정](https://github.com/mujocolab/mjlab/tree/bd37751b15af90863c5a84cbbc24653a4edd985c/src/mjlab/tasks/velocity/config)은 Go1과 G1이다.
  Playground의 보행 작업 목록은 [`locomotion/__init__.py`](https://github.com/google-deepmind/mujoco_playground/blob/86bfcd999619ad8d058383feefc1dd16d4cc57a7/mujoco_playground/_src/locomotion/__init__.py#L45-L87)에, Go1 ONNX 정책과 재생 스크립트는 [`experimental/sim2sim`](https://github.com/google-deepmind/mujoco_playground/tree/86bfcd999619ad8d058383feefc1dd16d4cc57a7/mujoco_playground/experimental/sim2sim)에 있다.
- **Isaac Gym 세대.** legged_gym README는 [2024-01 공지](https://github.com/leggedrobotics/legged_gym/blob/8fa29acc6fd1910c3d9659eef6310bdd301cde0a/README.md#L11-L13)로 Isaac Lab 이전을 권하고, 파이썬 3.6–3.8을 요구한다.
  공지의 이전 대상은 처음에 Orbit이었고, 2024-08에 새 이름 Isaac Lab으로 고쳤다.
  Extreme Parkour, Robot Parkour, HIMLoco, ABS, AMP는 rsl_rl을 고쳐 함께 싣고, 그 판은 모두 [`version='1.0.2'`](https://github.com/chengxuxin/extreme-parkour/blob/d2ffe27ba59a3229fad22a9fc94c38010bb1f519/rsl_rl/setup.py#L4)다.
  관측을 TensorDict로 받는 지금의 rsl_rl(v5)과 API가 달라, 그 위로 옮기려면 다시 써야 한다. unitree_rl_gym은 [v1.0.2 체크아웃](https://github.com/unitreerobotics/unitree_rl_gym/blob/276801e46c5d433564f24658bac64f254b7d2d4b/doc/setup_en.md#L101-L105)을 안내한다.
- **비상업 라이선스.** Extreme Parkour의 [LICENSE](https://github.com/chengxuxin/extreme-parkour/blob/d2ffe27ba59a3229fad22a9fc94c38010bb1f519/LICENSE#L1)는 CC BY-NC 4.0이다. HIMLoco의 [LICENSE](https://github.com/InternRobotics/HIMLoco/blob/ef289acaa62795009363b7b819c9186690630441/LICENSE#L1)는 CC BY-NC-SA 4.0이다. 코드 공개 사흘 뒤인 2024-04-29 커밋에서 MIT가 이것으로 바뀌었다.
  ABS는 [README](https://github.com/LeCAR-Lab/ABS/blob/9b95329ffb823c15dead02be620ff96938e4d0a3/README.md#L13)에만 CC BY-NC 4.0을 적었다. 셋 다 상업 목적의 사용을 막는다.
- **HIMLoco.** [추정기 갱신](https://github.com/InternRobotics/HIMLoco/blob/ef289acaa62795009363b7b819c9186690630441/rsl_rl/rsl_rl/modules/him_estimator.py#L76-L116)은 속도 MSE와 대조 손실의 합이고, KL 항이 없다.
  README의 [할 일 목록](https://github.com/InternRobotics/HIMLoco/blob/ef289acaa62795009363b7b819c9186690630441/README.md#L10-L13)에 배포 안내와 H∞ 학습 코드가 아직 남아 있다. 저장소는 OpenRobotLab에서 InternRobotics 계정으로 옮겨졌다.
- **AMP_for_hardware.** 원래 주소(Alescontrela 계정)는 404이고, 지금은 escontra 계정에 있다. [참조 동작](https://github.com/escontra/AMP_for_hardware/tree/bfb0dbdcf32bdf83a916790bddf193fffc7e79b8/datasets/mocap_motions)과 [예제 체크포인트](https://github.com/escontra/AMP_for_hardware/tree/bfb0dbdcf32bdf83a916790bddf193fffc7e79b8/logs/a1_amp_example)가 들어 있다.
  A1 실물 환경은 [retarget_scripts 브랜치](https://github.com/escontra/AMP_for_hardware/tree/799ded43ed6fca725344f28eefc0fb97cb932e53/legged_gym/envs/a1_robot)에만 있다.
- **legged_control.** README 첫머리가 [지원 종료](https://github.com/qiayuanl/legged_control/blob/a7f381c0367e98e31c01336e678eef47e304d40d/README.md#L3-L4)를 밝힌다. ONNX 정책을 돌리는 ros-control 플러그인은 [rl 브랜치](https://github.com/qiayuanl/legged_control/tree/7522dad8f1d5059ee5b523cb61a4431a12518f0f/legged_rl_controllers)에 있다.

</details>

**DreamWaQ에는 공식 코드가 없다.** 프로젝트 페이지의 '[Code] (Coming soon)' 항목은 [2023-01](https://web.archive.org/web/20230126060121/https://sites.google.com/view/dreamwaq)과 [2023-03 스냅숏](https://web.archive.org/web/20230315071704/https://sites.google.com/view/dreamwaq)에는 있었다.
[2024-11 스냅숏](https://web.archive.org/web/20241108084526/https://sites.google.com/view/dreamwaq)부터는 그 항목이 없고, [지금 페이지](https://sites.google.com/view/dreamwaq)에도 논문 링크만 있다(2026-10-07 확인).
대신 재구현이 많다. 그 가운데 셋과 비교용 Walk These Ways Go2 이식본 하나를 코드까지 읽은 결과가 F.6.1이다.

### F.6.1 DreamWaQ 비공식 구현 — 넷을 코드로 읽었다

**DreamWaQ의 공식 코드는 없고, 비공식 구현은 많다.** 2026-10-06에 그 가운데 넷을 코드까지 읽고 CPU에서 돌려 봤다. 셋은 DreamWaQ 재구현이다.
남은 Teddy-Liao/walk-these-ways-go2에는 DreamWaQ 코드가 없다. 이 저장소는 Walk These Ways(이하 WTW)의 Go2 이식본이다. 추정기는 관측 이력에서
시뮬레이터 참값을 회귀하는 Ji 외(2022) 방식이다. DreamWaQ가 이긴 기준선 EstimatorNet이 같은 방식이다. curieuxjy/go2_dreamwaq는 논문의
구성 요소를 가장 많이 구현했다. 그러나 DreamWaQ 가중치가 없고, '계단을 못 오른다'는 이슈가 열려 있으며, 알려진 버그가 여럿이다.
넷 가운데 DreamWaQ식 가중치를 싣는 것은 yusongmin1/Dreamwaq뿐이다. 로봇은 바퀴-다리 4족 DEEP Robotics Lynx M20이고, 그 정책은 MuJoCo에서
잘 달린다. 다만 문맥 벡터 z가 붕괴해 있다. wanghg1992/DreamWaQ는 LucienJi/MetaRobotics에서 잘라 낸 사본의 사본이고, 커밋 작성자가 저장소
삭제를 요청했다. 이 코드를 보려면 MIT 라이선스인 상류 MetaRobotics를 읽는다.

==코드를 읽은 구현 어디에서도 논문의 '암묵적 지형 상상'이 작동하는 것을 찾지 못했다.== 그 상상은 β-VAE(잠재가 싣는 정보량에 가중치 β를 매기는
변분 오토인코더)가 배우는 문맥 벡터 z가 맡는다. 가중치나 학습 기록이 있는 구현에서는 모두 z가 붕괴했거나 붕괴가 보고됐다. yusongmin1의 체크포인트
둘은 직접 확인했고, go2_dreamwaq 쪽은 제3자의 학습 보고와 이식본 주석의 기록이다. 세 재구현의 공통점은 손실 척도다. KL(Kullback–Leibler)
항은 z 16차원의 합으로 더하고, 복원 MSE(평균제곱오차)는 관측 45–57차원의 평균으로 더한다. 그리고 β를 1 이상으로 둔다. 실측은 작업 기록 E.15에 있다.
M20 정책은 z와 속도 추정을 지워도 MuJoCo 계단을 그대로 오른다. Walk These Ways Go2 정책은 넘어지지 않지만, 속도 추종이 관절 감쇠에 민감하다.

![DreamWaQ Fig. 1](https://arxiv.org/html/2301.10602v2/overview.png)
*그림 — DreamWaQ (Fig. 1): 위는 시뮬레이션 학습이다. 과거 관측 이력이 CENet(128×64×19)을 거쳐 문맥 벡터와 몸체 속도 추정이 되고, 현재 관측과 함께 정책 망(512×256×128×12)에 들어간다. 높이맵을 담은 특권 상태는 가치 망만 본다. 아래는 같은 망을 A1에 그대로 올린 계단 주행이다. 이 절의 비교는 모두 이 그림의 블록을 기준으로 했다. 출처: [arXiv:2301.10602](https://arxiv.org/abs/2301.10602)*

**용어.** AdaBoot(적응형 부트스트랩)은 학습 중 actor에 넣는 몸체 속도를 확률 $p_{\text{boot}}$로 CENet 추정값에서 고른다.
논문 v2는 $p_{\text{boot}} = 1 - \tanh(\mathrm{CV})$를 학습 반복마다 정한다. CV(변동계수)는 env들의 에피소드 보상 표준편차를 평균으로 나눈 값이다.
나머지 경우에 시뮬레이터 참값을 넣는다는 것은 본문이 아니라 문맥에서 나온 해석이다. PPO(Proximal Policy Optimization)는 이 계열이 모두 쓰는
정책 경사 알고리즘이고, 이점은 GAE(Generalized Advantage Estimation)로 계산한다. sim2sim은 학습에 쓰지 않은 다른 시뮬레이터에서 정책을 돌려
보는 검증이다. ONNX(Open Neural Network Exchange)는 신경망 교환 형식이고, MJCF는 MuJoCo의 XML 로봇 모델 형식이다.
LCM(Lightweight Communications and Marshalling)과 DDS(Data Distribution Service)는 로봇 프로세스 사이의 통신 미들웨어다.

**넷을 한 표로.** 별과 날짜는 2026-10-06 기준이다. 마지막 줄은 비교용으로 넣은 커뮤니티의 원조 구현이고, README와 메타데이터 위주로 읽었다.

| 저장소(★, 마지막 코드 변경) | 바탕 · 로봇 | CENet | AdaBoot · critic | 가중치 · 배포 · 라이선스 | 판단 |
|---|---|---|---|---|---|
| [curieuxjy/go2_dreamwaq](https://github.com/curieuxjy/go2_dreamwaq) (★34, 2026-09-01) | legged_gym + rsl_rl 1.0.2, Isaac Gym. A1·Go2. Isaac Lab 이식본 동봉 | 225→128→64→35(속도 3, z 평균·로그분산 16씩). 디코더 [v̂, z]→64→128→48→45, 다음 관측 | 1 − tanh(CV), 스텝당 한 번 추첨. critic도 추정 속도를 받는다 | DreamWaQ 가중치 없음(동봉 1 GB는 WTW 정책). 실물 배포 없음. `dreamwaq/`는 MIT + BSD-3 | 구조 참고 1순위. 재현 근거로는 못 쓴다 |
| [yusongmin1/Dreamwaq](https://github.com/yusongmin1/Dreamwaq) (★121, main 2026-01-23, 별도 브랜치 2026-08-27) | legged_gym + rsl_rl 1.0.2, Isaac Gym. Lynx M20 바퀴-다리 16 자유도 | 285(현재 제외 5프레임)→128→64, 속도·z 모두 확률 헤드. 디코더 19→128→128→57, 잡음 없는 현재 관측 | 없음(늘 추정값). critic은 참 속도·높이 187점, 외란 없음 | 체크포인트·ONNX·TensorBoard 동봉, MuJoCo sim2sim. 실물 코드 없음. 라이선스 없음 | 넷 중 유일하게 돌려 볼 수 있는 가중치. z는 붕괴 |
| [wanghg1992/DreamWaQ](https://github.com/wanghg1992/DreamWaQ) (★122, 2023-12-25) | MetaRobotics 사본(Walk These Ways 계열 환경), Isaac Gym. Go1 | 225→512→256→64, 확률 헤드 넷. 디코더 [z, 참 속도]→512→256→128→45 | 없음. critic은 참 속도·절대 높이, 외란 없음 | 가중치·내보내기 없음. 라이선스 없음, 작성자 삭제 요청 | 상류 MetaRobotics(MIT)를 읽는다 |
| [Teddy-Liao/walk-these-ways-go2](https://github.com/Teddy-Liao/walk-these-ways-go2) (★631, 2024-03-16) | Walk These Ways(Go1)의 Go2 이식, Isaac Gym | 없음. MLP 회귀기 2100→256→128→2(마찰·반발) | 없음(늘 추정값). critic은 이력 + 참 마찰·반발 | 제3자가 학습한 Go2 정책, 실물 배포(LCM·C++ 브리지). MIT | DreamWaQ 아님. 배포·커리큘럼 참고 |
| [Manaro-Alpha/DreamWaQ](https://github.com/Manaro-Alpha/DreamWaQ) (★272, push 2025-12-01) | legged_gym + rsl_rl 1.0.2. Go1 | 128→64(속도 3 + z 16), 디코더 64→128→45, β 1 | 없음 | 가중치·Go1 배포 코드 동봉. 루트 라이선스 없음 | 커뮤니티의 원조. 여러 파생의 출발점 |

**논문 블록이 어느 파일에 있나.** 세 DreamWaQ 재구현의 지도다. 줄 번호가 붙은 링크는 아래 토글에 있다.

| 논문 블록 | go2_dreamwaq | yusongmin1 | wanghg1992 |
|---|---|---|---|
| 관측 이력 | `legged_robot.py` | `M20/m20.py` | `history_wrapper.py` |
| CENet(인코더·헤드·디코더) | `vae/cenet.py` | `modules/vae.py` | `state_estimator.py` |
| CENet 손실 | `vae/cenet.py` | `ppo_dreamwaq.py` | `state_estimator.py` |
| AdaBoot | 확률은 `legged_robot.py`, 추첨은 `on_policy_runner.py` | 없음 | 없음(`act_expert`는 호출되지 않음) |
| actor·critic 입력 | `on_policy_runner.py` | `actor_critic_dreamwaq.py` | `ac.py` |
| PPO와 CENet 갱신 순서 | `on_policy_runner.py` | `ppo_dreamwaq.py` | `algorithms/ppo.py` |
| 내보내기·배포 | `play.py`(Isaac Gym 재생, actor만 내보냄) | `helpers.py`(ONNX), `deploy_mujoco.py` | `play_helper.py`(Isaac Gym 재생) |

**공통 함정.** 저장소는 달라도 같은 자리에서 틀린다. 수치의 자세한 내역은 E.15에 있다.

1. **z 붕괴와 손실 척도.** 세 재구현 모두 KL을 z 16차원의 합으로, 복원 MSE를 관측 45–57차원의 평균으로 더하고 β를 1 이상으로 둔다.
   선형-가우시안 근사에서 요인 k는 $\beta < 2\lambda_k$일 때만 z에 실린다. $\lambda_k$는 그 요인이 복원 목표 한 차원에 평균으로 더하는 분산이다.
   관측을 분산 1로 정규화하면 이 몫은 1을 넘지 못한다. 그래서 β = 1이면 분산의 절반 넘게 설명하는 요인만 실리고, β가 2 이상이면 이 근사에서는 아무 요인도 실리지 않는다.
   go2_dreamwaq의 CENet 클래스를 합성 데이터에 그대로 돌리면 저장소의 β 일정(1에서 4로 증가)에서 활성 차원이 0/16이다.
   같은 코드를 Isaac Gym으로 학습한 1sznkaveesh/DreamWaQ는 500반복에서 KL 0.037 nats, 활성 0/16을 보고했다(제3자 보고, 재현하지 않음).
   yusongmin1 체크포인트의 z 헤드 행 노름은 약 0.001이고, 동봉 기록의 KL은 10반복 안에 0.065에서 0.001로 떨어졌다.
   go2_dreamwaq의 Isaac Lab 이식본은 평균 KL의 β 1에서 붕괴를, β 0.35로 낮춘 기본값에서 재발을 주석에 적었다(근거 로그는 저장소에 없다).
2. **PPO 갱신 때 잠재를 다시 뽑는다.** wanghg1992와 yusongmin1은 롤아웃 때 뽑은 z와 속도 표본을 저장하지 않고 갱신 때 새로 뽑는다.
   그래서 가중치가 같아도 PPO 확률 비율이 1이 아니다. wanghg1992는 초기화 상태에서 비율의 약 77%가 클립 범위 밖이었다.
   적응 학습률이 보는 KL은 0.26–0.33으로 감소 임계 0.02를 크게 넘는다. 이 값이면 학습률이 첫 반복의 10번째 미니배치에서 하한 1e-5에 닿는다(계산).
   yusongmin1은 무작위 초기화에서 KL 0.026–0.035였고, 동봉 기록의 학습률도 반복 0에서 하한 1e-5였다. 둘의 인과는 학습 없이 확인하지 못했다.
   표본을 버퍼에 저장하거나 평균을 쓰면 비율은 정확히 1이다.
3. **AdaBoot가 저장소마다 다르다.** 논문 v1은 변동계수 대신 분산을 썼고, v2부터 CV다. go2_dreamwaq는 제어 스텝마다 그 스텝에 끝난 env로
   CV를 계산한다. 추첨도 스텝당 한 번이라 4,096 env가 같은 출처를 쓴다. 고른 추정 속도는 critic에도 들어간다. yusongmin1과 wanghg1992에는
   AdaBoot가 없어 actor가 늘 추정값을 받는다. wx839/DreamWaQ는 $p_{\text{boot}} = \tanh(\mathrm{CV})$로 방향이 반대다(해당 줄만 확인했다).
   go2_dreamwaq의 Isaac Lab 이식본은 시간 램프(학습 앞 절반 동안 0에서 0.9)와 env별 추첨으로 바꿨다.
4. **에피소드가 바뀌어도 이력을 비우지 않는다.** go2_dreamwaq는 새 에피소드의 첫 4프레임에, yusongmin1은 첫 5스텝에 이전 에피소드 관측이 남는다.
   walk-these-ways-go2는 학습 중 30스텝이 샌다. 이력을 비우는 래퍼 함수가 학습 중에는 불리지 않는다. wanghg1992는 이력을 비우지만 관측을 먼저
   만들고 리셋을 나중에 한다. 그래서 새 에피소드의 첫 행동이 이전 에피소드의 마지막 관측으로 정해진다.
5. **라벨과 목표가 한 스텝 어긋난다.** yusongmin1의 속도 라벨은 제자리 갱신되는 텐서를 가리켜, 저장되는 값이 $v_{t+1}$이다.
   go2_dreamwaq는 GAE의 마지막 부트스트랩에 env.step 이전의 critic 관측을 넘겨 $V(s_T)$ 대신 $V(s_{T-1})$을 쓴다. 같은 저장소의 EstimatorNet
   러너는 라벨을 롤아웃 밖에서 한 번 읽어 24스텝 내내 같은 라벨로 배운다. wanghg1992의 done 마스크는 관측-리셋 순서 때문에 한 칸 어긋나,
   옳은 짝을 지우고 틀린 짝을 남긴다.
6. **README 그림이 코드와 다르다.** go2_dreamwaq의 방법 그림은 관측 42차원, BatchNorm, 좁은 actor를 그리지만 코드는 45차원, BatchNorm 없음,
   512-256-128 actor다. 같은 저장소의 속도 추정 그림은 정규화된 추정치를 m/s 참값 옆에 그대로 그렸다. 그림의 큰 오차는 이 단위 차이로 설명된다. walk-these-ways-go2의
   조이스틱 그림은 Go1 원본의 버튼 배치라 이 저장소 코드와 맞지 않는다. yusongmin1의 README 영상은 어느 체크포인트로 찍었는지 기록이 없다.

<details markdown="1">
<summary>자세히: curieuxjy/go2_dreamwaq의 구조와 코드</summary>

**무엇인가.** 2024-08-17에 만든 모노레포다(★34, 마지막 push 2026-09-01). README가 'independently implemented'라고 밝히는 비공식 구현이다.
핵심인 `dreamwaq/`는 leggedrobotics의 legged_gym과 rsl_rl 1.0.2(Isaac Gym Preview 4) 위에 CENet(`cenet.py`)과 러너 셋(Base·WAQ·Est)을 얹었다.
함께 든 것은 넷이다. 2026-09에 더한 Isaac Lab 3.0 이식본(`dreamwaq_isaaclab/`), Teddy-Liao/walk-these-ways-go2 사본(`wtw/`),
unitree_rl_gym 사본, Isaac Gym 예제다. 저장소 1.2 GB의 대부분은 Walk These Ways 체크포인트(1.03 GB)와 GIF다.
==DreamWaQ 체크포인트는 하나도 없다.== README의 결과와 영상은 A1이고, Go2 데모 GIF는 Isaac Gym 시뮬레이션이다.

**코드 흐름.**

**① 관측 이력과 속도 라벨**([legged_robot.py L1293–L1302](https://github.com/curieuxjy/go2_dreamwaq/blob/8f287e41290ab72e6faacafe8394511163cb1da8/dreamwaq/legged_gym/legged_gym/envs/base/legged_robot.py#L1293-L1302)).
5프레임 × 45차원 = 225를 오래된 것부터 쌓는다. 리셋 때 이 버퍼를 비우지 않아, 새 에피소드 첫 4프레임이 이전 에피소드 값이다.
라벨 `get_true_vel()`은 지연 보간을 거치기 전의 참 몸체 선속도이고, 러너가 누적 평균과 분산으로 정규화한다.

**② CENet 순전파**([cenet.py L212–L233](https://github.com/curieuxjy/go2_dreamwaq/blob/8f287e41290ab72e6faacafe8394511163cb1da8/dreamwaq/rsl_rl/rsl_rl/vae/cenet.py#L212-L233)).
인코더 225-128-64-35의 출력을 속도 3, 평균 16, 로그분산 16으로 자른다. z를 재매개변수화로 뽑고, [v̂, z] 19차원을 디코더에 넣어 다음 관측
45차원을 복원한다. 디코더에 속도가 함께 들어가는 점은 논문 Fig. 2와 같다. 디코더 깊이는 다르다. 논문 라벨 64×128×48은 출력이 48이지만,
코드는 48을 은닉층으로 두고 45를 낸다. 추론에서도 평균이 아니라 표본 z가 actor로 간다.

**③ 손실과 β 일정**([cenet.py L278–L286](https://github.com/curieuxjy/go2_dreamwaq/blob/8f287e41290ab72e6faacafe8394511163cb1da8/dreamwaq/rsl_rl/rsl_rl/vae/cenet.py#L278-L286), [L321](https://github.com/curieuxjy/go2_dreamwaq/blob/8f287e41290ab72e6faacafe8394511163cb1da8/dreamwaq/rsl_rl/rsl_rl/vae/cenet.py#L321)).
아래 발췌가 z 붕괴의 출발점이다. 원문 그대로이고, 이 파일의 라이선스는 MIT(© 2024 Jungyeon Lee)다.

```python
mse_loss = nn.MSELoss()
vel_loss = mse_loss(est_vel_batch, true_vel_batch)
recon_loss = mse_loss(est_onext_batch, true_onext_batch)

klds = -0.5 * (1 + logvar_batch - mu_batch.pow(2) - logvar_batch.exp())
kl_loss = klds.sum(1).mean(0, True) * self.beta
# kl_loss = (-0.5 * torch.mean(1 + logvar_batch - mu_batch.pow(2) - logvar_batch.exp())) * self.beta

total_loss = vel_loss + recon_loss + kl_loss
```

복원 MSE는 45차원 평균인데 KL은 16차원 합이다. 주석 처리된 줄이 평균 KL이었다. β는 갱신마다 1.01배씩 1에서 4로 커지고 140회 갱신에 상한에 닿는다.
그래서 Go2 5,000반복의 97%가 β = 4로 돈다. 교과서 β-VAE 척도(제곱오차 합의 절반 + KL)로 바꾸면 KL 가중이 22.5β, 곧 22.5에서 90이다.

**④ 롤아웃 한 스텝**([on_policy_runner.py L529–L597](https://github.com/curieuxjy/go2_dreamwaq/blob/8f287e41290ab72e6faacafe8394511163cb1da8/dreamwaq/rsl_rl/rsl_rl/runners/on_policy_runner.py#L529-L597)).
스텝마다 정규화한 이력을 CENet에 넣어 속도 추정과 z를 얻고, AdaBoot로 actor·critic 입력을 조립한다. 아래는 [L546–L559](https://github.com/curieuxjy/go2_dreamwaq/blob/8f287e41290ab72e6faacafe8394511163cb1da8/dreamwaq/rsl_rl/rsl_rl/runners/on_policy_runner.py#L546-L559)의 원문이다.
파일은 BSD-3(NVIDIA·ETH Zurich)이고 이 부분은 MIT 수정분이다.

```python
# AdaBoot
if self.cfg["ada_boot"]:
    vel_input = (
        est_vel
        if self.env.extras["episode"]["boot_prob"].item()
        > np.random.random()
        else true_vel
    )
else:  # Not use AdaBoot
    vel_input = est_vel

# prepare observations for actor critic
critic_obs = torch.cat((obs, vel_input, privileged_obs), dim=-1)
actor_obs = torch.cat((obs, vel_input, context_vec), dim=-1)
```

`np.random.random()`을 한 번만 뽑으므로 같은 스텝의 4,096 env가 모두 추정 속도를 쓰거나 모두 참 속도를 쓴다. critic도 같은 `vel_input`을 받아,
부트스트랩 스텝에서는 참 속도 대신 추정치를 본다. 논문의 특권 상태는 참 속도를 담는다. actor 입력은 64차원(관측 45, 속도 3, z 16)이고
critic 입력은 238차원(관측 45, 속도 3, 외란 3, 높이 187점)이다. 롤아웃이 `torch.inference_mode` 안이라 정책 기울기는 CENet으로 가지 않는다.

**⑤ 부트스트랩 확률 계산**([legged_robot.py L273–L312](https://github.com/curieuxjy/go2_dreamwaq/blob/8f287e41290ab72e6faacafe8394511163cb1da8/dreamwaq/legged_gym/legged_gym/envs/base/legged_robot.py#L273-L312)).
`reset_idx` 안에서, 이번 제어 스텝에 끝난 env들의 에피소드 보상 합으로 CV를 구한다. 논문은 학습 반복마다 m개 env로 정의한다.
여기서는 m이 스텝마다 달라 값이 흔들린다. 벌점 항이 많아 보상 평균이 0 근처면 CV가 커지고, $p_{\text{boot}}$가 0으로 가 참 속도를 주로 쓴다.
보상 항별로 기록하는 CV는 평균만 에피소드 길이 20 s로 나눠 실제의 20배다. 로그에만 영향이 있다.

**⑥ 반복 하나의 순서**([on_policy_runner.py L618–L630](https://github.com/curieuxjy/go2_dreamwaq/blob/8f287e41290ab72e6faacafe8394511163cb1da8/dreamwaq/rsl_rl/rsl_rl/runners/on_policy_runner.py#L618-L630)).
24스텝 롤아웃 뒤 GAE 계산, CENet 갱신, PPO 갱신 순서로 돈다. CENet은 별도 Adam(lr 0.01)으로 98,304개 표본 전체에 기울기 스텝을 한 번만 밟는다.
GAE에 넘기는 critic 관측은 마지막 `env.step` 이전 값이라 마지막 부트스트랩이 한 스텝 어긋난다. 기본 러너에는 이 문제가 없다.

**⑦ 추론**([play.py L136–L174](https://github.com/curieuxjy/go2_dreamwaq/blob/8f287e41290ab72e6faacafe8394511163cb1da8/dreamwaq/legged_gym/legged_gym/scripts/play.py#L136-L174)).
저장소의 주 추론 스크립트다. 기본값 `TRUE_VEL = True`에서 참 속도를 루프 전에 한 번만 계산해, 첫 스텝의 속도를 매 스텝 넣는다.
그래서 기본 실행은 DreamWaQ 평가도 참 속도 평가도 아니다. 추정 속도로 도는 것은 테스트 스크립트 `mini_test.py`(`TRUE_VEL = False`)다. 내보내기는 actor MLP만 TorchScript로 저장하고 CENet과 정규화 통계를 빼서,
그 파일만으로는 배포할 수 없다.

**⑧ Isaac Lab 이식본**([dreamwaq_isaaclab/](https://github.com/curieuxjy/go2_dreamwaq/tree/8f287e41290ab72e6faacafe8394511163cb1da8/dreamwaq_isaaclab)).
같은 CENet을 Isaac Lab 3.0(beta)으로 옮겼다. KL을 16차원 평균으로 바꾸고 β를 0.35로 고정했으며, Adam 1e-3으로 반복당 20스텝을 밟는다.
AdaBoot는 시간 램프와 env별 추첨으로 바꿨다. 이력은 에피소드가 끝날 때마다 비우고, GAE는 step 이후 관측으로 부트스트랩한다.
주 실험은 논문 레시피가 아니라 Isaac Lab 공식 Go2 레시피 위에서 돈다. README는 논문 레시피로는 로봇이 안정적으로 걷지 못했다고 적는다(몸통 접촉 종료 약 78%).
결과가 `DWQ_`로 시작하는 환경변수 스위치 여럿에 좌우되므로, 이식본의 수치를 인용할 때는 그 값을 함께 적는다.

**논문과 다른 점.** 행동 배율 0.25는 논문에 값이 없어 '논문 근거 없음'이다. legged_gym 기본값을 쓴 것이다.

| 항목 | 논문 | 이 저장소 |
|---|---|---|
| β와 KL 축소 | β 값 없음 | 1에서 4로 증가, KL은 16차원 합, 복원은 45차원 평균 |
| 디코더 | 64×128×48 | 19→64→128→48→45(48을 은닉층으로 둠) |
| AdaBoot 단위 | 반복마다 m개 env | 제어 스텝마다, env 전체에 한 번 추첨 |
| critic의 속도 | 참값 | 부트스트랩 스텝에는 추정값 |
| CENet 최적화 | Adam 1e-3, 정책과 동시 | Adam 0.01 + 학습률 감소, 반복당 1스텝 |
| 반복 수 | 1,000 | Go2 5,000, A1 1,500 |
| 시스템 지연 | 0–15 ms | 직전 스텝과의 보간(약 0–5 ms) |
| 지형 | 경사 0–22°, 10단계 | 최대 12.2°, 계단 최대 0.124 m |
| 외란 | 몸체에 무작위 힘 | 1초마다 ±1 m/s 속도 증분 |
| 명령 커리큘럼 | grid-adaptive | 없음(범위가 처음부터 상한) |

**버그·주의.**

- **높음.** z가 붕괴한다는 합성 점검 결과와 제3자 학습 보고가 있다(공통 함정 1). play.py 기본 추론은 CENet의 속도 추정 대신 첫 스텝의 참 속도를 쓴다(⑦). DreamWaQ 가중치와 배포 경로가 없다.
  재현 실패 신호가 둘이다. 이슈 #2 '계단을 못 오른다'(2026-08-20, 미해결)와 Isaac Lab 이식본 README의 레시피 교체다.
- **중간.** critic이 추정 속도를 받는다(④). GAE 마지막 부트스트랩이 한 스텝 어긋난다(⑥). 발 들기 보상의 발밑 지형 조회가 yaw를 두 번 돌려,
  디딤면 0.31 m 계단에서 발의 56%가 엉뚱한 칸을 읽는다(E.15). EstimatorNet 대조군은 24스텝 내내 같은 라벨로 배우고, 라벨 정규화도 WAQ와 다르다.
  Base 대조군은 관측 잡음 벡터가 어긋나고 높이 보상이 절대 높이 기준이다. 그래서 README의 DreamWaQ 대 Base 곡선은 CENet 효과만 떼어 보지 못한다.
- **낮음.** 리셋 때 이력이 남는다. 지연 흉내가 리셋 직후 첫 관측을 왜곡한다. 속도와 중력은 최대 25% 줄고, 관절 위치에는 최대 0.25·|q| rad의
  편향이 붙는다(종아리 약 0.375 rad). 추론에서도 z를 표본으로 뽑는다. play.py의 EstimatorNet 경로는 이력을 갱신하지 않고, 기본값에서는 첫 스텝에 `NameError`로 멈춘다.
  README 그림이 코드와 다르다(공통 함정 6). 루트 `.gitignore`가 하위 경로에
  맞지 않아 Walk These Ways 체크포인트 1 GB가 커밋됐다.

**travplan에 주는 것.** `cenet.py`는 Isaac Gym 의존이 없는 순수 PyTorch(MIT)라 그대로 import된다. 쓰려면 KL 축소와 β부터 고친다.
Isaac Lab 이식본은 같은 환경에서 blind, blind + 추정기, 참 속도, 높이맵의 네 팔을 나란히 둔다. TP-0129 대조군을 넓힐 때의 본보기이고,
'팔 사이에 입력 말고 다른 것이 달라지지 않았나'를 보는 점검표다. 이식본 주석에는 critic 그룹이 빠진 상한 팔(Oracle)이 blind 팔과 같고
추정기 팔보다 낮게 나온 기록이 있다.

</details>

<details markdown="1">
<summary>자세히: Teddy-Liao/walk-these-ways-go2의 구조와 코드</summary>

**무엇인가.** MIT Improbable AI Lab의 Walk These Ways(Margolis·Agrawal, CoRL 2022, Unitree Go1)를 Unitree Go2로 옮긴 저장소다(★631, MIT 라이선스,
2024-01-28 생성). 마지막 코드 변경은 2024-03-16이고, 그 뒤로는 문서만 바뀌었다. GitHub 포크 표시는 없지만 README가 포크라고 밝힌다.
학습 코어는 원본과 같다. 코드 파일 43개가 원본과 바이트까지 같고(메시·텍스처까지 세면 79개), 15개는 go1을 go2로 바꾼 이름만 다르다. 새로 쓴 것은 Go2 URDF(Unified Robot Description Format),
unitree_sdk2의 DDS와 LCM을 잇는 C++ 브리지, 설정 몇 줄, 그리고 제3자가 학습한 Go2 체크포인트다. ==DreamWaQ 코드는 한 줄도 없다.== 추정기는 Ji 외(2022) 방식의
결정적 회귀기라 DreamWaQ가 이긴 기준선 EstimatorNet과 같은 계열이다. 쓰이지 않는 `go2_gym_learn/ppo` 변형은 RMA 계열(교사 잠재를 MLP 학생이
회귀)이라 DreamWaQ의 기준선 AdaptationNet에 대응한다. 다만 1D CNN이 아니고 교사와 학생을 함께 학습한다. 명령 격자 커리큘럼은 DreamWaQ가 [23]으로 인용한
grid-adaptive 커리큘럼이다. curieuxjy/go2_dreamwaq가 이 저장소를 `wtw/`로 통째로 넣었다.

![Walk These Ways Fig. 1](https://arxiv.org/html/2212.03238v1/figures/wtw-main-5.png)
*그림 — Walk These Ways (Fig. 1): 평지에서만 학습한 정책 하나를 사람이 행동 파라미터로 조율한다. 위 줄은 미끄러운 바닥 질주(높은 걸음 주파수), 계단(낮은 주파수와 높은 발 스윙), 밀기 버티기(낮은 스윙과 넓은 자세)에 맞는 걸음새가 각각 다르다는 것을 보인다. 아래 줄은 연석 오르기, 짐 내리기, 낮은 장애물 밑 기기, 춤이다. 출처: [arXiv:2212.03238](https://arxiv.org/abs/2212.03238)*

**코드 흐름.** 파이썬 발췌의 저작권은 © 2022 MIT Improbable AI Lab(MIT)이고, Go2 이식은 Teddy-Liao다. C++ 브리지는 Teddy-Liao가 새로 쓴 코드(MIT)다.

**① 추정값은 actor로, 참값은 critic으로**([actor_critic.py L113–L144](https://github.com/Teddy-Liao/walk-these-ways-go2/blob/d00320778c61567379b4a304047955c0c0dcae43/go2_gym_learn/ppo_cse/actor_critic.py#L113-L144)).
L113–L116과 L142–L144의 원문이다.

```python
def update_distribution(self, observation_history):
    latent = self.adaptation_module(observation_history)
    mean = self.actor_body(torch.cat((observation_history, latent), dim=-1))
    self.distribution = Normal(mean, mean * 0. + self.std)

def evaluate(self, observation_history, privileged_observations, **kwargs):
    value = self.critic_body(torch.cat((observation_history, privileged_observations), dim=-1))
    return value
```

관측 이력 2,100차원(70 × 30스텝)을 추정기 MLP(2100-256-128-2)에 넣어 2차원 출력을 얻는다. actor는 이력과 그 출력을 이은 2,102차원을 받는다.
critic은 같은 이력에 추정값 대신 참 특권값을 붙인다. 롤아웃과 갱신이 모두 이 추정 경로를 쓰므로, DreamWaQ식으로 말하면 부트스트랩 확률이 늘 1이다.
latent를 detach하지 않아 PPO 손실의 기울기가 추정기까지 흐른다(CPU 점검에서 0이 아니었다).

**② 추정기 손실**([ppo.py L163–L192](https://github.com/Teddy-Liao/walk-these-ways-go2/blob/d00320778c61567379b4a304047955c0c0dcae43/go2_gym_learn/ppo_cse/ppo.py#L163-L192)).
PPO 미니배치마다 정책 갱신 직후 추정기를 MSE로 한 번 더 갱신한다(반복당 5에폭 × 4미니배치 = 20번). 미니배치의 앞 4/5로 학습하고,
뒤 1/5은 기울기 없는 테스트 손실로 기록해 과적합을 본다. 이 옵티마이저도 actor-critic 전체 파라미터로 만들어져, 같은 파라미터를 Adam 둘이 따로 갱신한다.

**③ 특권값은 마찰과 반발 둘뿐이다**([legged_robot.py L383–L414](https://github.com/Teddy-Liao/walk-these-ways-go2/blob/d00320778c61567379b4a304047955c0c0dcae43/go2_gym/envs/base/legged_robot.py#L383-L414)).
배포된 설정에서 켜진 특권 관측은 마찰과 반발 계수 둘이다. 몸체 선속도 분기는 코드에 있지만 꺼져 있다. WTW 논문 본문은 '몸체 속도와 지면 마찰'을
추정한다고 적어 코드와 다르고, 이 차이는 원본 Go1 run에도 있다.

**④ 관측 70차원과 이력 30스텝**([legged_robot.py L319–L338](https://github.com/Teddy-Liao/walk-these-ways-go2/blob/d00320778c61567379b4a304047955c0c0dcae43/go2_gym/envs/base/legged_robot.py#L319-L338), [history_wrapper.py L18–L35](https://github.com/Teddy-Liao/walk-these-ways-go2/blob/d00320778c61567379b4a304047955c0c0dcae43/go2_gym/envs/wrappers/history_wrapper.py#L18-L35)).
관측은 중력 3, 명령 15, 관절 위치 12, 관절 속도 12, 직전 행동 12, 그 전 행동 12, 걸음 시계 4다. DreamWaQ와 달리 몸체 각속도가 없다.
학습 중에는 에피소드가 끝나도 이력이 지워지지 않는다. 이력을 비우는 래퍼 함수가 학습 중에는 불리지 않고, 그 함수의 주석도 이를 경고한다.
배포 쪽은 관측을 먼저 만들고 시계를 진행해, 배포의 걸음 시계가 한 제어 스텝 늦다.

**⑤ 행동에서 토크까지**([legged_robot.py L919–L946](https://github.com/Teddy-Liao/walk-these-ways-go2/blob/d00320778c61567379b4a304047955c0c0dcae43/go2_gym/envs/base/legged_robot.py#L919-L946)).
행동에 0.25를 곱하고(엉덩이 관절은 0.5를 한 번 더) 기본 자세에 더한다. 지연은 플래그 이름과 달리 무작위가 아니라 30 ms 고정이다.
토크는 Go1 데이터로 학습한 액추에이터 망이 낸다. 이 망은 Kp 약 19, 감쇠 약 0.8 N·m·s/rad처럼 동작한다. 실물은 Kp 20·Kd 0.5 PD로 돈다.
현재 설정의 Kp 25·Kd 0.6은 학습에는 쓰이지 않지만, 재학습한 run의 설정 파일에 저장돼 실물 배포의 이득이 된다.

**⑥ 내보내기와 배포**([deploy_policy.py L62–L77](https://github.com/Teddy-Liao/walk-these-ways-go2/blob/d00320778c61567379b4a304047955c0c0dcae43/go2_gym_deploy/scripts/deploy_policy.py#L62-L77)).
학습기는 400반복마다 추정기와 actor만 TorchScript로 저장한다. 배포는 두 파일을 50 Hz로 이어 행동을 내고, LCM으로 C++ 브리지에 보낸다.
브리지는 unitree_sdk2의 DDS로 2 ms(500 Hz)마다 저수준 명령을 쓴다. 정책은 PC나 Go2의 Jetson Orin에서 돈다.

**⑦ C++ 안전 분기**([lcm_position_go2.cpp L356–L423](https://github.com/Teddy-Liao/walk-these-ways-go2/blob/d00320778c61567379b4a304047955c0c0dcae43/go2_gym_deploy/unitree_sdk2_bin/lcm_position_go2.cpp#L356-L423)).
구조만 보이도록 의사 코드로 줄였다.

```
LowCmdWrite():                        # DDS 쓰기 스레드, 2 ms마다
  if |roll| > 0.8 or |pitch| > 0.8 or (L2+B):
      low_cmd = 감쇠값(kp 0, kd 5)
      sleep(1.5)                      # POSIX 정수 sleep이라 1 s
      while true:                     # 같은 스레드 안에서 대기
          L2+B: exit(0)               # 감쇠 명령을 한 번도 보내지 않고 끝난다
          L2+Y: break
  else: low_cmd = LCM으로 받은 목표
  Write(low_cmd)                      # 송신은 함수 끝에만 있다
```

감쇠값을 채운 뒤 같은 스레드에서 대기하므로 기다리는 동안 어떤 명령도 나가지 않는다. L2+B로 빠지면 `exit(0)`이라 감쇠 명령은 끝내 나가지 않는다.
LCM 명령 감시(watchdog)도 없어, Python 정책이 멈추거나 SSH가 끊겨도 브리지는 마지막 목표각을 500 Hz로 계속 보낸다. 수신 스레드와 쓰기 스레드가
함께 쓰는 명령 구조체에는 뮤텍스가 없다. 이슈 #23의 '몇 초 뒤 멈칫하다 넘어진다'는 보고가 이 정황과 맞지만 원인은 확인하지 못했다.
실제 동작은 명령이 끊겼을 때 Go2 펌웨어가 무엇을 하는지에 달렸고, 실물 없이 확인하지 못했다.

**DreamWaQ·WTW 논문과 다른 점.**

| 항목 | 이 저장소 | WTW 논문 | DreamWaQ |
|---|---|---|---|
| 추정기 | MLP 회귀 2100→256→128→2 | 같은 방식의 회귀 | CENet(β-VAE + 속도 헤드) |
| 추정 대상 | 마찰·반발 | 몸체 속도·지면 마찰 | 몸체 속도 + 문맥 z |
| 이력 | 30스텝 × 70 | 30스텝 | 5스텝 |
| critic 특권 | 이력 + 참 마찰·반발 | 이력 + 특권값 | 관측, 참 속도, 외란, 높이맵 |
| 부트스트랩 | 늘 추정값 | 늘 추정값 | AdaBoot |
| 지형 | 평지 | 평지 | 험지 4종, 10단계 커리큘럼 |
| 지연 | 30 ms 고정 | 약 20 ms | 0–15 ms 무작위 |
| 마찰 무작위화 | 0.1–3.0 | 0.40–1.00 | 0.2–1.25 |
| 액추에이터 | Go2 몸체에 Go1 망 | Go1 망 | PD |

**버그·주의.**

- **높음.** C++ 안전 분기가 대기하는 동안 감쇠 명령을 송신하지 않고, 명령 감시가 없다(⑦). Python(1.6 rad)과 C++(0.8 rad)의 비상 문턱도 다르다.
- **높음.** 학습은 Go1 액추에이터 망, 실물은 PD라 구동기 모델이 다르다(⑤). Go2용 망은 없다(이슈 #28). 사용자들이 실물 미끄러짐과 표류를 보고했다(이슈 #25,
  해결 없이 닫힘). 원인은 확인되지 않았다. 커뮤니티 포크(min-ku)에 Go2 액추에이터 망이 있지만 출처와 학습 데이터는 확인하지 못했다.
- **중간.** 동봉 Go2 체크포인트는 저장소가 생기기 전(2024-01-18–19) 제3자가 약 30시간 학습한 것이다. 설정도 지금 코드와 다르다(env 6,800 대 4,096 등).
  `scripts/tmp`의 TorchScript는 사실상 학습되지 않은 가중치라 MuJoCo에서 서 있기만 한다. 2차원 추정값은 물리량이 아니다(E.15).
  LICENSE가 원 저작권 줄(© 2022 MIT Improbable AI Lab)을 지웠는데, MIT 라이선스는 원 고지를 남기라고 요구한다.
- **낮음.** 학습 이력의 에피소드 누수, 배포 걸음 시계의 한 스텝 지연, 버튼 주석과 그림의 오표기(실제는 A가 trot, B가 pronk, X가 bound, Y가 pace)가 있다.
  학습 커리큘럼의 pace와 bound 범주 이름이 뒤바뀌어 있다(원본에서 물려받음). 학습은 0.2 m/s 이하 명령을 0으로 만드는데 배포는 그대로 쓴다.
  이슈 #25에서 바꿔 본 `domain_rand.ground_friction_range`는 어디서도 읽히지 않는 설정이다. headless 학습이 막혀 있고, 의존성(Isaac Gym Preview, numpy 1.23.5)이 낡았다.

**travplan에 주는 것.** 동시 추정기 패턴은 TP-0055 belief 증류에 그대로 맞는다. 미니배치 4/5로 배우고 1/5로 과적합을 재는 분할도 같이 쓴다.
다만 추정기가 '참값 추정'이어야 하면 latent를 detach한다. 명령 격자 커리큘럼과 안전 분기의 교훈은 아래 'travplan에 주는 것' 4·5에 있다.

</details>

<details markdown="1">
<summary>자세히: yusongmin1/Dreamwaq의 구조와 코드</summary>

**무엇인가.** CENet 구조를 바퀴-다리 4족 DEEP Robotics Lynx M20(다리 12 + 바퀴 4 = 16 자유도, 약 34.5 kg)에 옮긴 재구현이다(★121, 2025-12-24 생성).
main의 마지막 커밋은 2026-01-23이고, 따로 자라는 `highplatform` 브랜치는 2026-08-27에 바뀌었다. 바탕은 legged_gym과 rsl_rl 1.0.2(Isaac Gym)다. DreamWaQ 모듈은 두 계보를 섞었다.
클래스 이름, PPO와 VAE의 두 옵티마이저, done 마스크, VAE 클래스를 따로 두는 구조와 Hardtanh 클램프는 lupinjia/LeggedGym-Ex(BSD-3)를 따른다.
인코더 층(128-64, 헤드 16 + 3)과 재매개변수화 함수는 ShengqianChen/DreamWaQ_Go2W(Manaro 계열)와 같다. 그 계열이 가진 속도 로그분산 버그는 고쳤다.
학습된 체크포인트(18,000반복), ONNX, TensorBoard 로그, MuJoCo sim2sim 스크립트를 싣는다. 실물 배포 코드는 없다. README는 실물 M20의 계단 등반
GIF를 싣지만 어느 가중치로 찍었는지 기록이 없다. 라이선스 파일이 없고, legged_gym에서 온 파일 여럿에서 BSD-3 헤더가 지워졌다.
저장소 설명의 'Dreamwaq+'와 'PIE'는 구현되어 있지 않다. 소유자는 이슈 #7에서 KAIST는 코드를 공개하지 않았고 지금의 DreamWaQ는 모두 민간 재현이라고 적었다.
==넷 가운데 돌려 볼 수 있는 DreamWaQ식 가중치는 이것뿐이고, 그 가중치에서 z는 붕괴해 있다.==

**코드 흐름.** 라이선스가 없어 원문 대신 의사 코드로 적는다.

**① CENet**([vae.py L6–L60](https://github.com/yusongmin1/Dreamwaq/blob/27ef3805c79bb88f996481faec154fcd8be681ce/rsl_rl/rsl_rl/modules/vae.py#L6-L60)).

```
# 의사 코드
h = MLP(285 → 128 → 64, ELU)(지난 5프레임)
z ~ N(평균_z(h), 분산 exp(clip(로그분산_z(h), −5, 5)))    # 16차원
v ~ N(평균_v(h), 분산 exp(clip(로그분산_v(h), −5, 5)))    # 3차원, 속도도 표본
복원 = MLP(19 → 128 → 128 → 57)([v, z])
```

속도도 확률 변수로 두고 표본에 MSE를 걸어, 학습된 속도 로그분산이 하한 −5(σ 0.082 m/s)에 붙는다. 논문은 속도 헤드가 결정적인지 적지 않으므로
이것은 '논문에 없는 구현 선택'이다.

**② 관측, 이력, 속도 라벨**([m20.py L200–L225](https://github.com/yusongmin1/Dreamwaq/blob/27ef3805c79bb88f996481faec154fcd8be681ce/legged_gym/envs/M20/m20.py#L200-L225)).

```
# 의사 코드
이력 = 이력[1:] + [직전 관측(잡음 포함)]       # o(t−5) … o(t−1), 리셋해도 남는다
o_t = [명령, 각속도, 중력, 관절 오차(바퀴 0), 관절 속도, 직전 행동]   # 57
속도 라벨 = base_lin_vel                    # 같은 텐서, 다음 step에서 제자리 갱신
critic 관측 = [참 속도 × 2, 높이 187점, 잡음 전 o_t]          # 247
o_t += 균일 잡음 × 잡음 벡터                  # 잡음 벡터는 옛 관측 순서 그대로
```

CENet 입력은 현재 프레임이 빠진 5프레임이고, 현재 관측은 actor로 직접 간다. 정책이 쓰는 정보는 논문 정의의 6프레임과 같지만 현재 관측은
CENet을 거치지 않는다. critic 관측의 마지막 57칸이 디코더의 복원 목표다. 속도 라벨은 다음 `step()`에서 제자리 갱신되는 텐서를 가리켜,
저장되는 값이 $v_{t+1}$이다. [잡음 벡터](https://github.com/yusongmin1/Dreamwaq/blob/27ef3805c79bb88f996481faec154fcd8be681ce/legged_gym/envs/M20/m20.py#L482-L487)는
각속도, 중력, 명령 순서를 가정하는데 실제 관측은 명령, 각속도, 중력 순서다(이슈 #2). 그래서 명령에 잡음이 들어가고(요 명령으로 ±0.2 rad/s),
투영 중력에는 잡음이 없다. 각속도 잡음은 우연히 의도한 크기와 같다.

**③ actor와 critic**([actor_critic_dreamwaq.py L49–L133](https://github.com/yusongmin1/Dreamwaq/blob/27ef3805c79bb88f996481faec154fcd8be681ce/rsl_rl/rsl_rl/modules/actor_critic_dreamwaq.py#L49-L133)).
actor는 속도 3, z 16, 현재 관측 57을 이은 76차원을 512-256-128 ELU로 받아 행동 16개를 낸다. critic은 특권 247차원을 받는다.
같은 가중치라도 실행 장소마다 입력이 다르다. 학습 롤아웃과 ONNX는 표본을 쓰고, play.py는 평균을 쓴다.

**④ PPO와 CENet 갱신**([ppo_dreamwaq.py L133–L211](https://github.com/yusongmin1/Dreamwaq/blob/27ef3805c79bb88f996481faec154fcd8be681ce/rsl_rl/rsl_rl/algorithms/ppo_dreamwaq.py#L133-L211)).

```
# 의사 코드
for 5에폭 × 4미니배치:
    코드를 다시 표본 → PPO 손실 → PPO Adam(actor, critic, std만) 한 스텝
    CENet을 다시 표본 → L = 속도 MSE + 복원 MSE + 1.0 × KL
    VAE Adam(lr 1e-3) 한 스텝            # 인코더에 흘러온 정책 기울기는 여기서 지운다
```

함정이 둘이다. 갱신 때 코드를 다시 뽑아 같은 가중치에서도 PPO 비율이 1이 아니다(공통 함정 2). KL 줄은 표본별 KL 벡터에 [B, 1] 마스크를 곱해
[B, B]로 브로드캐스트된다. 값은 우연히 비슷하지만, 설정값 B = 24,576이면 순전파에만 2.25 GiB가 든다.

**⑤ 바퀴-다리 혼합 PD**([m20.py L361–L381](https://github.com/yusongmin1/Dreamwaq/blob/27ef3805c79bb88f996481faec154fcd8be681ce/legged_gym/envs/M20/m20.py#L361-L381)).
행동 16개 가운데 다리 12개는 위치, 바퀴 4개는 속도 명령으로 해석한다. 다리는 $\tau = K_p(0.25a + q_0 - q) - K_d \dot q$이고 Kp 80, Kd 2다.
바퀴는 $\tau = K_d(5a - \dot q)$이고 Kd 0.6이다. 이득과 토크에 에피소드마다 0.85–1.15배를 곱하고, 행동은 0–15 ms 지연 버퍼를 거친다.
README는 바퀴 쪽 배율(5)이 다리(0.25)보다 커서 바퀴로 구르는 해가 쉽게 학습된다고 설명한다.

**⑥ ONNX 내보내기**([helpers.py L308–L353](https://github.com/yusongmin1/Dreamwaq/blob/27ef3805c79bb88f996481faec154fcd8be681ce/legged_gym/utils/helpers.py#L308-L353)).
배포 정책은 지난 5프레임과 현재 프레임을 이은 342차원을 받아 행동 16개를 내는 ONNX 하나다. 주석은 '학습 때와 같다'고 하지만 평균이 아니라
재매개변수화 표본을 써서, 그래프에 RandomNormalLike 노드 둘이 들어간다. 그래서 같은 입력에도 출력이 달라지고, 배치 크기 1에서만 돈다.
57과 342가 하드코딩되어 Go2 과제에서는 내보내기가 실패한다.

**⑦ MuJoCo sim2sim**([deploy_mujoco.py L122–L200](https://github.com/yusongmin1/Dreamwaq/blob/27ef3805c79bb88f996481faec154fcd8be681ce/deploy/deploy_mujoco/deploy_mujoco.py#L122-L200)).
5 ms 물리, 50 Hz 정책, 학습과 같은 PD 식과 관측 순서, 6프레임 이력을 쓴다. 다만 작성자 PC의 절대 경로가 하드코딩되어 있고 root 권한이 필요한
모듈을 import해 그대로는 돌지 않는다. onnxruntime 인자의 오타(`provifers`)는 조용히 무시된다. 같은 논리를 헤드리스로 다시 옮겨 돌린 결과가 E.15다.

**논문과 다른 점.**

| 항목 | 논문 | 이 저장소 |
|---|---|---|
| 로봇 | A1, 다리 12 자유도 | M20, 다리 12 + 바퀴 4 |
| 이력 | 현재 관측을 포함(H = 5) | 현재 제외 5프레임, 현재 관측은 actor로 직접 |
| 속도 헤드 | 결정적인지 적지 않음 | 확률 헤드, 표본에 MSE |
| 속도 라벨 | 그 스텝의 참 속도 | 다음 스텝의 참 속도(텐서 별칭) |
| 디코더 | [v, z] → 64×128×48 → 다음 관측 | 19→128→128→57 → 잡음 없는 현재 관측 |
| β와 정규화 | β 값 없음, 관측 평균 0·분산 1 | β 1, 고정 배율 |
| AdaBoot | 1 − tanh(CV) | 없음 |
| critic | 관측, 속도, 외란, 높이맵 | 속도, 높이 187점, 관측(외란 없음) |
| 보상 | Table I 12항 | 16항, 추종 3.0·1.5, 발 들림·평활·전력 분산 없음 |
| 학습 | 1,000반복 | 18,000반복 체크포인트(약 8.8시간) |

**버그·주의.**

- **높음.** 체크포인트 둘 모두 z가 붕괴했고, 속도 추정도 행동에 거의 영향이 없다(E.15). main의 잡음 벡터가 관측 순서와 어긋난다(②, `highplatform`에서 고침).
- **중간.** 속도 라벨이 한 스텝 미래다(②). KL 항이 [B, B]로 커진다(④). PPO 갱신 때 코드를 다시 뽑는다(④). ONNX가 표본을 써서 확률적이고 배치 1만 받는다.
  분포 밖 입력에서는 표본 잡음이 수십 배로 커진다(E.15). 설정했지만 적용되지 않는 강건화가 있다(모터 영점 오프셋, 회전 밀기, 관측 지연 버퍼, 외란).
  MJCF와 URDF가 다르다. 다리 관절 12개의 범위 부호가 뒤집혀 있고 링크 질량도 다르다. 라이선스가 없다.
- **낮음.** 리셋 때 이력이 남는다. 체크포인트에 VAE 옵티마이저 상태가 없어, 재개하면 CENet의 Adam 모멘트가 초기화된다. 영명령에서 0.04 m/s로
  미끄러진다(이슈 #4). 원인은 확인하지 못했다. 보상의 stand_still은 다리 편차만 벌하고 바퀴 표류는 벌하지 않는다. 소유자는 이슈 #3에서 28 cm 계단으로 학습했다고
  답했지만, 실린 설정의 계단 최대 높이는 0.257 m다. `highplatform` 브랜치는 잡음 순서만 고쳤고 KL, 재표집, 라벨, ONNX 문제는 그대로다.

**travplan에 주는 것.** 이 정책은 travplan Controller가 내는 것과 같은 body twist를 명령으로 받는다. 저장소의 MJCF와 ONNX를 로컬에서 블랙박스 하위 보행기로
두면 Playground 바퀴 사족 프로필을 실제 접촉 동역학으로 보정할 수 있다(아래 'travplan에 주는 것' 1·6). 다리는 위치, 바퀴는 속도로 한 정책 출력에
섞은 행동 설계는 스워브의 조향(위치)과 구동(속도)을 정책 하나로 낼 때의 선례다. 라이선스가 없으므로 코드와 가중치는 travplan에 들이지 않는다.

</details>

<details markdown="1">
<summary>자세히: wanghg1992/DreamWaQ의 구조와 코드</summary>

**무엇인가.** 독립 재구현이 아니라 사본의 사본이다(★122, 2023-12-26 생성, 마지막 커밋 2023-12-25). fan-ziqi(Ziqi Fan)가 2023-12-25에
LucienJi/MetaRobotics(MIT 라이선스, TTIC, 2023-09 생성)에서 DreamWaQ 폴더와 Go1 환경을 잘라 냈다. README가 MetaRobotics를 '코드 참고'로 밝히고,
파이썬 파일 28개가 MetaRobotics와 같은 blob이다. fan-ziqi의 원본 저장소는 지금 404다. 이 저장소는 그 포크였다가 원본이 지워진 뒤 독립한
것과 정황이 맞지만, GitHub가 옛 부모를 더 보여 주지 않아 확인하지 못했다. Go1 환경은 MetaRobotics를 거쳐 Walk These Ways에서 왔다.
루트에 라이선스 파일이 없다. 벤더링한 legged_gym과 rsl_rl의 BSD-3 파일만 있고, 상류 두 곳의 MIT 고지는 빠졌다. 커밋 작성자 본인이 PR #1(2024-03-26, 'PLEASE DELETE MY REPOSITORY')로 삭제를 요청했고,
이 PR은 병합되지 않았다. 학습과 Isaac Gym 안 재생만 있고, 학습된 정책, 내보내기, sim2sim, 실물 배포는 없다.
==이 사본 대신 MIT 라이선스인 상류 LucienJi/MetaRobotics를 읽는다.==

**코드 흐름.** 라이선스가 없어 원문 대신 의사 코드로 적는다.

**① CENet은 VAE 클래스다**([state_estimator.py L7–L67](https://github.com/wanghg1992/DreamWaQ/blob/a27fd944e867f50fc7a51b243dea0a9d91980d04/DreamWaQ/modules/state_estimator.py#L7-L67)).
5 × 45 이력을 225차원으로 펴서 512-256-64 MLP에 넣고, 64차원 특징에서 선형 헤드 넷을 낸다. z의 평균·로그분산(16씩)과 속도의 평균·로그분산(3씩)이다.
논문 그림(128×64×19)보다 훨씬 넓고, 파라미터는 446,227개다. 디코더는 19-512-256-128-45다.

**② 손실**([state_estimator.py L81–L106](https://github.com/wanghg1992/DreamWaQ/blob/a27fd944e867f50fc7a51b243dea0a9d91980d04/DreamWaQ/modules/state_estimator.py#L81-L106)).

```
# 의사 코드
(z, v̂), (평균_z, 로그분산_z, …) = vae(이력)           # 새 표본
복원 = 디코더([z, 참 속도 × 2])                     # 추정 속도가 아니라 참값
L = 평균45((복원 − 다음 관측)²) + 평균3((v̂ − 참 속도 × 2)²) + 1.0 × 합16(KL)
배포: (평균_z, 평균_v)를 그대로 쓴다                  # 표본 없음
```

디코더에 추정 속도 대신 참 속도가 들어가, 복원 손실의 기울기가 속도 헤드에 가지 않는다(CPU 점검에서 0.0). 속도 MSE는 평균이 아니라 표본에 걸린다.
KL은 합이고 복원은 평균이라, 합 기준 복원에 견주면 KL 가중이 약 45배다.

**③ actor-critic**([ac.py L76–L173](https://github.com/wanghg1992/DreamWaQ/blob/a27fd944e867f50fc7a51b243dea0a9d91980d04/DreamWaQ/modules/ac.py#L76-L173)).
actor는 현재 관측 45, z 16, 속도 3을 이은 64차원을 받고, critic은 관측 45, 참 속도 3, 높이 187점을 이은 235차원을 받는다. 높이는 몸체 기준이
아니라 절대 지형 높이에 5를 곱한 값이다. 행동 경로는 셋이다. `act_student`는 z와 속도를 표본으로 쓰고, 롤아웃과 갱신이 모두 이것을 부른다.
참 속도를 쓰는 `act_expert`는 정의만 있고 호출되지 않는다. `act_inference`는 두 평균으로 결정적 행동을 낸다.

**④ 이력 래퍼**([history_wrapper.py L5–L39](https://github.com/wanghg1992/DreamWaQ/blob/a27fd944e867f50fc7a51b243dea0a9d91980d04/legged_gym/legged_gym/envs/wrapper/history_wrapper.py#L5-L39)).
[N, 5, 45]로 쌓고, 리셋된 env의 이력을 0으로 지운 뒤 현재 관측을 맨 뒤에 붙인다. 그래서 이력은 현재를 포함한 5프레임이다.
이 클래스는 Walk These Ways의 HistoryWrapper에서 내려왔고, 원본의 리셋 누수를 고쳤다.

**⑤ 롤아웃**([onpolicy_runner.py L64–L105](https://github.com/wanghg1992/DreamWaQ/blob/a27fd944e867f50fc7a51b243dea0a9d91980d04/DreamWaQ/runners/onpolicy_runner.py#L64-L105)).
수집은 언제나 `act_student`라 actor는 학습 내내 추정 속도만 받는다. 매 스텝 부르는 `env.reset_idx`는 주석과 달리 이력이 아니라 로봇을 한 번 더
리셋해 초기 상태, 명령, 마찰을 다시 뽑는다. 반복 수는 하드코딩된 10,000이고 설정의 1,500은 쓰이지 않는다. 에피소드 길이의 초기값을 무작위로
두지 않아, 4,096 env가 같은 박자로 명령을 바꾸고 시간 초과를 맞는다.

**⑥ 갱신**([ppo.py L75–L161](https://github.com/wanghg1992/DreamWaQ/blob/a27fd944e867f50fc7a51b243dea0a9d91980d04/DreamWaQ/algorithms/ppo.py#L75-L161)).

```
# 의사 코드
for 5에폭 × 4미니배치:
    act_student(미니배치)                    # z와 속도를 새로 표본
    PPO 손실 → Adam(VAE 포함 모든 파라미터, lr 5e-4, KL 적응) 한 스텝
    done이 아닌 표본으로 CENet 손실 → VAE 전용 Adam(lr 1e-3) 한 스텝
```

CENet은 반복마다 PPO 기울기 20회와 추정 손실 20회를 함께 받는다. 재표집 때문에 초기화 상태에서 비율의 약 77%가 클립 밖이다(공통 함정 2).
done 마스크는 이 저장소의 관측-리셋 순서에서 한 칸 어긋난다.

**⑦ Go1 환경의 step 후처리**([Go1/legged_robot.py L116–L168](https://github.com/wanghg1992/DreamWaQ/blob/a27fd944e867f50fc7a51b243dea0a9d91980d04/legged_gym/legged_gym/envs/Go1/legged_robot.py#L116-L168)).
MetaRobotics가 Walk These Ways의 순서를 바꿔, 관측을 먼저 계산하고 리셋을 나중에 한다. 작성자 주석도 순서를 바꿨는데 영향이 있는지 모르겠다고 적었다.
그래서 새 에피소드의 첫 행동이 이전 에피소드의 마지막 관측으로 정해진다.

**⑧ 지형**([terrain_lib.py L23–L55](https://github.com/wanghg1992/DreamWaQ/blob/a27fd944e867f50fc7a51b243dea0a9d91980d04/legged_gym/legged_gym/utils/terrain_lib.py#L23-L55)).
설정은 계단, 경사, 징검다리, 장애물을 가중치와 함께 나열한다. 그러나 `selected = True`면 모든 타일이 가중치가 가장 큰 random_uniform을
난이도 1.0으로 만든다. 그래서 타일 100개가 모두 ±5 cm 요철이고, 커리큘럼도 꺼져 있다. 두 스위치를 뒤집어도 계단 열은 생기지 않는다.
같은 파일이 쓰는 SciPy `interp2d`는 SciPy 1.14에서 사라져, 최신 SciPy에서는 지형 생성이 멈춘다.

**논문과 다른 점.** 보상은 추종 두 항(1.0, 0.5)과 관절 가속(−2.5e−7)만 논문과 같다.

| 항목 | 논문 | 이 저장소 |
|---|---|---|
| 로봇 | A1 | Go1 |
| 인코더 | 128×64×19 | 225→512→256→64 + 선형 헤드 넷 |
| 디코더 | 64×128×48, 인코더의 추정을 받음 | 19→512→256→128→45, 참 속도를 받음 |
| 속도 헤드 | 결정적인지 적지 않음 | 가우시안, 표본에 MSE |
| β와 정규화 | β 값 없음, 평균 0·분산 1 | 1.0, 고정 배율 |
| AdaBoot | 1 − tanh(CV) | 없음 |
| critic | 관측, 속도, 외란, 높이맵 | 관측, 참 속도, 절대 높이(외란 모듈은 있지만 꺼짐) |
| 지형 | 4종, 10단계, 경사 0–22° | ±5 cm 요철 100타일 |
| 도메인 무작위화 | Kp·Kd·모터 세기·질량중심, 지연 0–15 ms | 모두 꺼짐, 지연 30 ms 고정, 마찰 0.1–3.0 |
| 학습 | 1,000반복, Adam 1e-3 | 10,000반복, PPO Adam 5e-4 |

**버그·주의.**

- **높음.** 라이선스가 없고 상류 MIT 고지가 빠졌으며, 작성자가 삭제를 요청했다. AdaBoot가 없다. 설정한 지형이 생성되지 않는다(⑧).
  고정된 옛 의존성(Isaac Gym Preview, SciPy 1.14 미만, 옛 gym API)에서만 돈다.
- **중간.** 잠재 재표집(⑥). 관측-리셋 순서(⑦)와 한 칸 어긋난 done 마스크. 마찰은 충돌 형상 17개 중 앞 12개에만 다시 뽑히고, 다시 뽑은 질량은
  물리에 반영되지 않는다. critic 높이가 절대 높이다. 손실 척도(②). 같은 설정으로 지형을 두 번 만들면 형 오류로 멈춘다.
- **낮음.** 매 스텝의 중복 리셋, 에피소드 길이 초기값의 동기화, 체크포인트의 'iter'가 늘 0인 문제, 죽은 코드(`TCNHistoryEncoder`, `act_expert`).

**travplan에 주는 것.** '미니배치마다 보조 손실 한 스텝 + done 마스크' 골격은 쓸 만하다. 다만 done 마스크는 리셋 뒤에 관측하는 순서와 함께 옮긴다.
명령 격자 커리큘럼과 이 골격은 상류 MetaRobotics나 Walk These Ways(둘 다 MIT 라이선스)에서 가져오고 저작권 고지를 남긴다.

</details>

<details markdown="1">
<summary>자세히: 그 밖의 비공식 구현</summary>

아래 저장소는 README와 GitHub 메타데이터 위주로 읽었다(2026-10-06). AdaBoot 식처럼 표에 적은 코드 사실은 해당 줄만 확인했고, 학습이나 실행은 하지 않았다.

| 저장소 | ★ | 마지막 push | 한 줄 |
|---|---|---|---|
| [Manaro-Alpha/DreamWaQ](https://github.com/Manaro-Alpha/DreamWaQ) | 272 | 2025-12-01 | 커뮤니티의 원조(Go1, legged_gym + rsl_rl 1.0.2). 가중치와 Walk These Ways 배포 코드 동봉. 속도 로그분산이 평균 헤드를 재사용하는 버그가 있고 AdaBoot가 없다. 루트 라이선스 없음 |
| [lupinjia/LeggedGym-Ex](https://github.com/lupinjia/LeggedGym-Ex) | 373 | 2026-08-24 | Isaac Gym·Genesis·Isaac Sim 다중 시뮬레이터 프레임워크(BSD-3). Go2 DreamWaQ 환경이 다른 보행 방법들과 함께 있다. yusongmin1 구현의 구조 출처 |
| [wty-yy/go2_rl_gym](https://github.com/wty-yy/go2_rl_gym) | 308 | 2026-07-06 | RSS 2026 MoE-CTS 논문의 공식 코드. DreamWaQ를 기준선으로 두고 Go2 체크포인트를 공개했다. 표에서 CTS(동시 교사-학생 학습)와 HIMLoco보다 낮다 |
| [yusongmin1/My_unitree_go2_gym](https://github.com/yusongmin1/My_unitree_go2_gym) | 301 | 2026-09-12 | yusongmin1의 Go2 저장소. DreamWaQ 파일은 2026-08에 Dreamwaq 저장소에서 들어왔다 |
| [haozhang04/LeggedSkillDeploy](https://github.com/haozhang04/LeggedSkillDeploy) | 213 | 2026-09-10 | 상태기계 기반 다중 정책 배포(MuJoCo·실물). M20 바퀴-다리 정책에 DreamWaQ가 있다 |
| [tbai-lab/tbai_ros](https://github.com/tbai-lab/tbai_ros) | 189 | 2026-04-18 | ROS Noetic 제어 모음. Go2W 바퀴-다리용 C++ DreamWaQ 제어기와 MuJoCo 예제 |
| [LucienJi/MetaRobotics](https://github.com/LucienJi/MetaRobotics) | 188 | 2023-12-23 | DreamWaQ·EstimatorNet·AMP 모듈을 나란히 둔 연구 코드(MIT). β 1, 다음 관측 복원, AdaBoot 없음. wanghg1992 사본의 상류 |
| [liuyufei-nubot/G1DWAQ_Lab](https://github.com/liuyufei-nubot/G1DWAQ_Lab) | 165 | 2026-03-11 | G1 휴머노이드의 blind 계단 오르기(Isaac Lab). DreamWaQ 부분은 Manaro를 참고했다. MuJoCo sim2sim과 실물 |
| [ShengqianChen/DreamWaQ_Go2W](https://github.com/ShengqianChen/DreamWaQ_Go2W) | 124 | 2026-05-12 | Go2W 바퀴-다리(Isaac Gym, Manaro 계열). 실물 배포 영상이 있다. 바퀴라서 travplan과 가장 가깝다 |
| [scutrobotlab/wheeled-legged_RL](https://github.com/scutrobotlab/wheeled-legged_RL) | 79 | 2026-08-24 | 바퀴-다리 2족(Isaac Lab). AdaBoot를 1 − tanh(0.5·CV)로 구현했다 |
| [evronix/quadruped_sim2sim](https://github.com/evronix/quadruped_sim2sim) | 60 | 2025-11-20 | Isaac Gym에서 학습한 DreamWaQ·WTW·HIMLoco 정책을 ROS 2 Humble Gazebo(Go1)에서 확인한다(MIT) |
| [WaxberryS/DreamWaq_train_go2](https://github.com/WaxberryS/DreamWaq_train_go2) | 19 | 2025-12-19 | Manaro 기반 Go2, 실물 미시험. 약 7,000반복에 15 cm 계단을 올랐지만 더 학습하면 보상이 떨어진다고 적었다 |
| [romankalyna/dreamwaq-isaaclab](https://github.com/romankalyna/dreamwaq-isaaclab) | 12 | 2026-07-28 | Isaac Lab 2.0 Go2(MIT). CENet 출력을 detach한다. seed 하나, 2,000반복 결과 |
| [wx839/DreamWaQ](https://github.com/wx839/DreamWaQ) | 8 | 2026-02-06 | unitree_rl_lab 기반 Go2, MuJoCo sim2sim과 실물. AdaBoot가 tanh(CV)로 논문과 방향이 반대다 |
| [1sznkaveesh/DreamWaQ](https://github.com/1sznkaveesh/DreamWaQ) | 5 | 2026-08-29 | go2_dreamwaq를 들여와 학습하고 z 붕괴를 보고했다(500반복 KL 0.037 nats, 활성 0/16, z를 0으로 고정해도 행동 변화 약 4%) |
| [UIE47061/dreamwaq_mjlab](https://github.com/UIE47061/dreamwaq_mjlab) | 0 | 2026-10-05 | mjlab(MuJoCo Warp) 재구현. Isaac Gym 없이 도는 드문 갈래지만 2026-10-05에 만들어져 검증 기록이 없다 |

</details>

**travplan에 주는 것.**

1. **바퀴-다리에서 지도와 추정기의 몫(TP-0129, TP-0068).** M20 정책은 평지에서 다리를 거의 고정한 채 바퀴로 구르고(다리 관절 속도 평균 0.02 rad/s),
   계단에서만 다리를 쓴다(1.52 rad/s). 지도도, 쓸모 있는 z도 없이 MuJoCo의 20 cm 계단을 넘는다. E.12의 '지도는 바퀴에게만 필수다'와 같은 방향이고,
   이 결과는 실제 다리 접촉 동역학 위에서 나왔다. 다만 M20은 다리가 있어서, 다리 없는 스워브의 0/12 결론은 바뀌지 않는다. 바퀴 관절 속도가 관측에
   있으면 속도 추정을 0으로 지워도 마찰 0.2와 측면 밀기에서 결과가 같았다. 그래서 학습 속도 추정기는 바퀴 오도메트리가 크게 틀리는 큰 미끄럼
   영역에서만 값이 있다는 가설이 선다. 그 영역은 travplan이 GP 잔차(TP-0068)로 다루는 곳이고, Controller 모델 계층(TP-0124)에서 학습 모델을 비교할 자리다.
2. **VAE 병목을 두면 붕괴부터 잰다(TP-0055).** 학습 Planner나 belief 증류(TP-0055)에 VAE 병목을 둔다면 KL 축소 방식(합 또는 평균)과 β를 함께 정한다.
   그리고 차원별 KL, 활성 차원 수, 디코더의 z 가중치 노름을 학습 로그에 남긴다. 붕괴는 보상 곡선에 보이지 않는다. yusongmin1의 기록에서 보상은
   0.08에서 54로 올랐지만, 반복 100 이후 KL은 95%가 0.0005 아래였다. 롤아웃 때 뽑은 잠재는 버퍼에 저장하거나 평균을 써서 PPO 비율을 오염시키지 않는다.
3. **AdaBoot로 GT 지도와 belief 지도를 섞는다(TP-0055).** TP-0128의 정책은 GT 지도로 배우고 belief 지도로 돌았다(E.12 '정직하게 적어 둘 것' 3).
   AdaBoot의 발상은 학습 중 참값과 추정값을 확률로 섞고, env들의 성과가 고르면 추정값 비율을 올리는 것이다. 이것을 GT 지도와 L1 belief 지도의 혼합으로
   옮길 수 있다. 옮길 때는 env마다 따로 추첨하고, critic은 늘 GT를 보게 한다. go2_dreamwaq는 두 가지를 모두 반대로 했다.
4. **명령 격자 커리큘럼(F.2, F.3).** Walk These Ways의 [RewardThresholdCurriculum](https://github.com/Teddy-Liao/walk-these-ways-go2/blob/d00320778c61567379b4a304047955c0c0dcae43/go2_gym/envs/base/curriculum.py#L113-L154)은
   명령 격자(전진 속도 × 요 속도, 21 × 21칸)에서 과업 보상이 모두 문턱(추종 0.8·0.7, 접지 0.9)을 넘은 칸과 그 이웃의 표집 가중치를 0.2씩 올린다.
   파일 전체가 numpy 위주의 181줄이고 MIT 라이선스다. F.3이 지적한 균등 표집을 바꿀 가장 단순한 코드 수준 대안이고, LP-ACRL(F.2)보다 단순하다.
   지형 레벨 표집(F.3 표에서 TP-0039는 고정 또는 무작위, TP-0073은 균등)에 옮기면 칸은 (시나리오, 레벨)이 되고 문턱은 도달률이 된다.
5. **안전 정지는 안전 명령을 계속 보내는 것이다.** walk-these-ways-go2의 C++ 브리지는 감쇠 분기에서 명령을 보내지 않은 채 쓰기 스레드를 멈추고,
   LCM 명령 감시도 없다. travplan Controller가 실물 구동기에 붙을 때는 그 사이의 브리지에 두 가지를 둔다. 명령이 끊기면 정해진 시간 안에
   안전 명령(정지 속도와 감쇠)으로 바꾸는 감시기, 그리고 비상 분기에서도 송신을 멈추지 않는 구조다.
6. **Playground 바퀴 사족 프로필 보정(TP-0102).** `docs/playground/js/robots.js`의 `wheelLeg`는 턱 한계를 0.15 m로 가정하고(`trav.maxStep`),
   평지에서도 걸음새 흔들림을 넣는다. M20 정책은 MuJoCo에서 20 cm 계단을 넘었고, 평지에서는 다리를 거의 움직이지 않았다. 저장소의 MJCF와 ONNX를
   로컬에서 블랙박스 하위 보행기로 두면 MPPI가 낸 twist를 그대로 넣어 추종 오차(평지 0.06 m/s 이내, 영명령 크리프 0.04 m/s)와 턱 한계를
   실제 접촉 동역학으로 잴 수 있다. 라이선스가 없으므로 로컬 평가에만 쓰고 travplan에는 커밋하지 않는다.

### F.6.2 Extreme Parkour — 논문과 공개 코드를 읽었다

**Extreme Parkour는 값싼 4족 로봇 Unitree A1이 앞쪽 깊이 카메라 하나와 신경망 하나로 자기 키 두 배 높이에 오르고 몸길이 두 배 간격을 건너게 한 연구다.**
2026-10-07에 논문(arXiv v1, ICRA 2024)과 공개 코드(chengxuxin/extreme-parkour, 커밋 d2ffe27)를 끝까지 읽었다. 코드는 순수 PyTorch 모듈만 CPU에서 만들어
형상과 파라미터 수를 확인했고, 학습과 시뮬레이션은 돌리지 않았다. 코드는 두 단계 학습 절차를 거의 다 담았다. 그러나 학습된 가중치와 실물 배포 코드는
지금 저장소에 없다. 방향 증류의 판정, 커리큘럼 문턱, 보상 항은 논문과 다르다. 별과 날짜는 2026-10-07 기준이다.

**무엇인가.** CMU Deepak Pathak 연구실의 Xuxin Cheng·Kexin Shi(공동 1저자)·Ananye Agarwal·Deepak Pathak이 썼다([arXiv:2309.14341](https://arxiv.org/abs/2309.14341),
ICRA 2024 pp. 11443–11450, [프로젝트](https://extreme-parkour.github.io), [코드](https://github.com/chengxuxin/extreme-parkour)). 로봇은 관절 12개의 Unitree A1이다.
서 있을 때 허벅지 관절 높이가 26 cm, 몸길이가 40 cm다. 외수용 센서는 머리 속 Intel RealSense D435 하나다. 지도도 경로 계획도 없이, 깊이 영상과 고유수용을 받은
신경망 하나가 관절 목표각을 낸다. 실물 A1은 0.5 m 상자에 오르고(로봇 키의 두 배), 0.8 m 간격을 건넜다(몸길이의 두 배). 앞다리 둘로 물구나무 걷기를 했고,
기울어진 경사로를 뛰어 건넜다(논문 표 1은 37°로 적는다). F.4의 세 갈래 가운데 (c) 카메라 직접의 대표다.

**어떻게 하나.** 학습은 두 단계다. 1단계는 시뮬레이션에서만 알 수 있는 특권 정보를 받는 교사 정책을 PPO로 학습한다. 특권 정보는 로봇 둘레의 지형 높이 표본(scandots, 코드 기본값 132점),
질량·마찰 같은 환경 값, 지형에 미리 놓은 웨이포인트가 주는 진행 방향이다. 보상의 중심은 "다음 웨이포인트 쪽 속도 성분을 명령 속도까지 준다"는 내적 항 하나다. 가장자리 5 cm 안에 디딘 발에는
벌점을 준다. 기술마다 보상을 따로 짜지 않았는데도 상자에 뛰어오르는 높이뛰기와 간격을 건너는 멀리뛰기가 저절로 나왔다.
물구나무에만 몸통 방향을 정하는 항을 하나 더했다. 2단계는 교사의 행동을 깊이 영상 학생에게 DAgger(배경 0.12)로 증류한다.
학생은 scandots 대신 58 × 87 깊이 영상을 합성곱 망과 GRU(gated recurrent unit)로 읽고, 웨이포인트 방향도 스스로 예측한다. 실물에서는 Jetson NX가 깊이 인코더를 10 Hz, 정책을 50 Hz로 돌린다.
배포 정책은 RTX 3090 한 장에서 20시간 안에 학습된다.

**travplan에 주는 의미.** travplan은 TravMap을 공통 표현으로 쓰는 (a) 외수용 격자 갈래라서, 깊이 영상을 관절로 바로 잇는 구조는 들어올 자리가 없다. 바퀴 로봇이라
점프와 물구나무도 쓸 데가 없다. ==travplan이 가져올 것은 카메라 직결 구조가 아니라 특권 교사에서 온보드 학생으로 가는 증류 절차와 가장자리 벌점이다.==
증류 절차는 L1 belief 증류(TP-0055)에 맞고, 가장자리 벌점은 TravMap의 STEP 채널과 스워브 바퀴 접지점에 맞는다. 하나의 진행 보상과 지형 커리큘럼은 지형 레벨(TP-0039)과
Planner D RL 후학습(TP-0066)에 닿는다. 코드는 비상업 라이선스(CC BY-NC 4.0)라 travplan에는 구조와 숫자만 들인다. 자세한 대응은 이 절 끝의 'travplan에 주는 것'에 있다.

![Extreme Parkour Fig. 1](https://arxiv.org/html/2309.14341v1/teaser_compressed.png)
*그림 — Extreme Parkour (Fig. 1): 왼쪽 위는 Unitree A1의 치수(몸길이 0.4 m, 높이 0.26 m)다. 윗줄은 0.8 m 간격 멀리뛰기, 0.5 m 상자 오르기, 잔디 위 물구나무, 기울어진 경사로다. 가운데 줄은 실내 코스(허들, 상자 오르기, 간격, 기울어진 경사로)를 이어 달리는 합성 사진이고, 아랫줄은 야외 벤치와 콘크리트 블록 오르기, 벤치 사이 뛰어 건너기, 돌판 위 물구나무다. 원문 캡션은 이 모두를 앞쪽 깊이 카메라 하나로 도는 신경망 하나가 했다고 적는다. 출처: [arXiv:2309.14341](https://arxiv.org/abs/2309.14341)*

![Extreme Parkour Fig. 2](https://arxiv.org/html/2309.14341v1/method_compressed.png)
*그림 — Extreme Parkour (Fig. 2): 위는 1단계다. scandots, 웨이포인트(빨간 점)가 주는 정답 방향, 고유수용이 actor에 들어가 교사 행동이 나온다. 아래는 2단계다. 깊이 영상을 GRU 인코더가 읽어 잠재와 예측 방향을 내고, 1단계 actor를 복사한(Deepcopy) 학생이 교사 행동의 감독(Supervise)을 받는다. 출처: [arXiv:2309.14341](https://arxiv.org/abs/2309.14341)*

![Extreme Parkour Fig. 7](https://arxiv.org/html/2309.14341v1/realworldcomp_compressed.png)
*그림 — Extreme Parkour (Fig. 7): 실물 A1의 지형별 성공률이다. 허들, 계단, 간격, 기울어진 경사로의 크기마다 5번씩 시도했다. 파랑이 이 논문, 빨강이 가장자리 벌점을 뺀 것(NoClear), 초록이 사람이 조이스틱으로 방향을 준 것(NoDir), 보라가 동시 연구 Zhuang 외다. 원문 캡션은 가장 어려운 단계에서 성공률이 기준선보다 20–80% 높다고 적는다. 출처: [arXiv:2309.14341](https://arxiv.org/abs/2309.14341)*

<details markdown="1">
<summary>자세히: Extreme Parkour의 방법과 수식</summary>

**풀려는 문제.** 파쿠르는 한 번의 실수가 곧 실패다. 넓은 간격을 넘으려면 가장자리에 닿기 전에 운동량을 미리 만들어야 하고, 넘어진 뒤에 고칠 기회가 없다.
고전적 방법은 장애물의 위치·크기·종류를 미리 재고 최적화로 매 순간의 동작을 정했다. 그래서 미리 잰 실험실 코스에서만 됐다. 저자들의 가설은 사람이 같은 감각기로
연습만 해서 파쿠르를 배우듯, 값싼 로봇도 시뮬레이션의 대규모 RL로 정밀한 동작을 배운다는 것이다. 이 로봇의 구동기는 부정확하고, 깊이 카메라는 주파수가 낮고
떨리며 결함이 많다. 지도를 만들면 그 오차가 계획을 망친다. 개념상의 어려움도 둘이다. 첫째, 로봇이 장애물에 맞춰 진행 방향을 스스로 정해야 한다.
사람이 방향을 주면 긴 점프에서 몇 도의 오차로도 실패한다. 둘째, 높이뛰기와 물구나무처럼 성격이 다른 기술을 신경망 하나에 담아야 한다.

**1단계 입력.** 교사는 고유수용, scandots $\mathbf m$, 목표 방향 $\hat{\mathbf d}$, 걷기 플래그 $W$, 명령 속도 $v_{\text{cmd}}$를 받는다.
scandots는 같은 연구실의 이전 연구인 Agarwal 외([arXiv:2211.07638](https://arxiv.org/abs/2211.07638), CoRL 2022)가 쓴 로봇 둘레 지형 높이 표본이다. 동시 연구 Robot Parkour Learning(Planner B.12.2)은
장애물의 종류·폭·높이 같은 추상 정보를 특권으로 썼다. 저자들은 scandots가 그와 달리 지형 모양이 바뀌어도 일반화된다고 본다. 방향은 지형마다 놓은 웨이포인트로 정한다.

$$ \hat{\mathbf d}_w = \frac{\mathbf p - \mathbf x}{\lVert \mathbf p - \mathbf x \rVert} $$

$\mathbf p$는 다음 웨이포인트, $\mathbf x$는 로봇의 세계 좌표 위치다.

**통합 보상.** 속도 추종을 방향과의 내적으로 바꾼 것이 핵심이다. $\mathbf v$는 세계 좌표의 수평 속도다.

$$ r_{\text{tracking}} = \min\big(\langle \mathbf v, \hat{\mathbf d}_w \rangle,\ v_{\text{cmd}}\big) $$

Agarwal 외는 몸체 좌표에서 속도를 추종했다. 그러면 로봇이 장애물을 넘지 않고 돌아가는 꼼수를 배운다. 세계 좌표의 내적은 그 꼼수를 막는다. 이 항만으로도 여러 동작이
나왔지만, 어려운 장애물에서는 에너지를 아끼려 가장자리 가까이 디뎠고 실물에서 위험했다. 그래서 가장자리 벌점을 더했다.

$$ r_{\text{clearance}} = -\sum_{i} c_i\, M[p_i] $$

$c_i$는 발 $i$가 땅에 닿았으면 1이고, $M[p_i]$는 발 위치 $p_i$가 가장자리 5 cm 안이면 1이다. 걷는 모양을 바꾸는 항도 같은 내적 원리로 만들었다.

$$ r_{\text{stylized}} = W \big[\, 0.5\, \langle \hat{\mathbf v}_{\text{fwd}}, \hat{\mathbf c} \rangle + 0.5 \,\big]^2 $$

$\hat{\mathbf v}_{\text{fwd}}$는 몸통 앞쪽 단위 벡터다. 물구나무에서는 $\hat{\mathbf c} = [0, 0, -1]^\top$로 둔다. $W$는 학습 때 0과 1에서 무작위로 뽑고, 실물에서는 리모컨으로 켠다.
나머지 정규화 항은 같은 연구실의 Legs as Manipulator([arXiv:2303.11330](https://arxiv.org/abs/2303.11330), ICRA 2023)에서 가져왔다. 논문에는 항별 가중치가 없다.
아래 표는 코드 기본값이다(`legged_robot_config.py`). 코드는 각 가중치에 제어 주기 0.02 s를 곱해 더하고, 합이 음수면 0으로 자른다.

| 항(코드 이름) | 가중 | 무엇을 재나 |
|---|---|---|
| tracking_goal_vel | 1.5 | 위 진행 항을 명령 속도로 나눈 값 |
| tracking_yaw | 0.5 | 목표 방향과 몸 yaw의 차이에 지수 감쇠. 논문에 없는 항 |
| feet_edge | −1 | 가장자리 띠에 닿은 발 수. 지형 레벨 4 이상에서만 |
| collision | −10 | 허벅지·종아리·몸통이 닿은 수 |
| feet_stumble | −1 | 발의 수평 접촉력이 수직의 4배를 넘으면 1 |
| lin_vel_z | −1.0 | 수직 속도 제곱. 평지가 아닌 지형에서는 절반 |
| orientation | −1 | 중력 방향의 수평 성분 제곱. 평지 걷기 지형에서만 |
| ang_vel_xy | −0.05 | roll·pitch 각속도 제곱 |
| action_rate | −0.1 | 연속한 행동 차이의 노름 |
| hip_pos | −0.5 | 엉덩이 관절의 기본 자세 편차 제곱 |
| dof_error | −0.04 | 전 관절의 기본 자세 편차 제곱 |
| dof_acc | −2.5e−7 | 관절 가속 제곱 |
| torques | −1e−5 | 토크 제곱 |
| delta_torques | −1e−7 | 토크 변화 제곱 |

**ROA와 속도 추정.** 질량, 마찰, 모터 세기 같은 환경 값은 ROA(regularized online adaptation)로 다룬다. 같은 연구실의 Deep Whole-Body Control([arXiv:2210.10044](https://arxiv.org/abs/2210.10044))이
쓴 방법이다. RMA(E.2)는 특권 인코더를 먼저 학습하고 적응 모듈을 나중에 따로 학습한다. ROA는 이 둘을 한 단계로 합친다. 코드에서는 특권 값 29개를 20차원으로 줄인
잠재 $z_{\text{priv}}$와, 고유수용 이력 10스텝을 20차원으로 줄인 잠재 $z_{\text{hist}}$를 서로 당긴다.

$$ \mathcal L = \mathcal L_{\text{PPO}} + \lambda \lVert z_{\text{priv}} - \operatorname{sg}(z_{\text{hist}}) \rVert_2, \qquad \mathcal L_{\text{hist}} = \lVert \operatorname{sg}(z_{\text{priv}}) - z_{\text{hist}} \rVert_2 $$

$\operatorname{sg}$는 기울기 차단이다. 코드에서 $\lambda$는 갱신 2,000회에서 5,000회 사이에 0에서 0.1로 오른다. 이력 인코더는 20반복마다 한 번, 그 반복의 롤아웃을 이력 잠재로
모은 뒤 갱신한다. 몸체 선속도는 따로 MLP 추정기가 고유수용에서 회귀하고, 롤아웃 때 actor는 참 속도 대신 이 추정값을 받는다. 배포 때는 이력 잠재와 추정 속도만 쓴다.

**지형과 커리큘럼.** 기울어진 경사로, 허들, 간격, 높은 계단의 네 지형을 난이도 순으로 깐다(아래 그림 3). 로봇은 쉬운 단계에서 시작한다. 지형 길이의 절반 넘게 가면
올라가고, 기대 거리 $v_{\text{cmd}} T$의 절반도 못 가면 내려간다($T$는 에피소드 길이). legged_gym의 게임식 커리큘럼(Planner B.14.1)과 같은 규칙이다.
논문에는 지형 크기가 없다. 아래 표는 코드 기본값이다. 지형은 10단계 × 40열이고, 칸마다 18 m × 4 m에 웨이포인트 8개를 놓는다. 난이도는 단계 $i$에서 $d = i/9$다.
모든 칸에 ±2–6 cm 요철을 더한다.

| 유형(코드 이름) | 비율 | 장애물 | 가장 어려운 단계 |
|---|---|---|---|
| 기울어진 경사로(parkour) | 20% | 폭 1 m 판을 좌우로 엇갈려 놓는다. 판 높이는 폭 방향으로 −0.25·d m에서 +0.25·d m까지 변한다. 아래는 깊이 0.2–1.0 m 구덩이 | 기울기 약 28°(설정값에서 계산) |
| 허들(parkour_hurdle) | 20% | 높이 (0.1 + 0.1·d)–(0.15 + 0.25·d) m의 띠, 간격 1.2–2.2 m | 0.2–0.4 m |
| 평지 걷기(parkour_flat) | 20% | 장애물 없이 웨이포인트만. 논문에 없는 유형 | — |
| 계단(parkour_step) | 20% | 단 높이 0.1 + 0.35·d m로 세 단 올랐다가 내려온다 | 단 0.45 m |
| 간격(parkour_gap) | 20% | 간격 0.1 + 0.7·d m, 깊이 0.2–1.0 m, 발판 폭 1.2–2.4 m | 0.8 m |

![Extreme Parkour Fig. 3](https://arxiv.org/html/2309.14341v1/figures/terrain_compressed.jpg)
*그림 — Extreme Parkour (Fig. 3): 시뮬레이션 지형 넷이다. 왼쪽부터 기울어진 경사로, 허들, 간격, 계단이고, 빨간 점이 진행 방향을 정하는 웨이포인트다. 출처: [arXiv:2309.14341](https://arxiv.org/abs/2309.14341)*

**2단계 증류.** 교사가 쓰던 정보 둘이 실물에는 없다. scandots 대신 앞쪽 깊이 영상만 있고, 방향을 알려 줄 웨이포인트도 없다. 그래서 Agarwal 외처럼 scandots 입력을
깊이 영상을 읽는 합성곱 망과 GRU로 바꾸고, 교사 행동을 정답으로 DAgger 학습한다(배경 0.12). 환경은 학생이 낸 행동으로 진행한다. actor는 1단계 것을 복사해 시작하므로
학생 행동으로 굴려도 상태 분포가 크게 흔들리지 않는다. 방향 예측 부분은 사전 학습이 없어 처음에는 엉뚱한 방향을 낸다. 그 값을 그대로 관측에 넣으면 상태 분포가 무너지고
교사 라벨도 틀어진다. 그래서 교사와 학생의 방향을 섞는다(MTS, mixture of teacher and student).

$$ o_\theta = \begin{cases} \theta_{\text{pred}}, & \lvert \theta_{\text{pred}} - \hat d_w \rvert < 0.6 \\ \hat d_w, & \text{그 밖} \end{cases} $$

$\theta_{\text{pred}}$는 예측 yaw, $\hat d_w$는 정답 yaw, $o_\theta$는 학생이 관측하는 yaw다. 예측이 정답에서 0.6 rad 안이면 예측을 보여 주고, 아니면 정답을 보여 준다.
코드의 판정은 이 식과 다르다(아래 코드 토글 ⑥).

**실물 설정.** 깊이 영상은 왼쪽의 죽은 픽셀을 자르고 58 × 87로 줄인다. 카메라는 10 ± 2 Hz로 찍는다. 깊이 인코더(10 Hz)와 정책(50 Hz)은 Jetson NX에서 따로 돌고 UDP로 통신한다.
떨림을 막으려 깊이 지연을 0.08 s로 고정한다. 영상을 받고 잠재를 보내기까지 걸린 시간 $t_p$가 0.08 s보다 짧으면 $0.08 - t_p$만큼 기다린다. 고유수용 지연도 0.016 s로 고정한다.

**네트워크.** 논문은 층 크기를 적지 않는다. 아래 표는 코드 기본값이고, 파라미터 수는 모듈을 CPU에서 만들어 센 값이다.

| 모듈 | 구조(코드 기본값) | 파라미터 |
|---|---|---|
| actor 본체 | 입력 114(고유수용 53, scandots 잠재 32, 속도 칸 9, 환경 잠재 20) → 512 → 256 → 128 → 관절 목표 12, ELU | 224,652 |
| scandots 인코더 | 132 → 128 → 64 → 32, 마지막 tanh | 27,360 |
| 이력 인코더(ROA) | 스텝마다 53 → 30, 1D 합성곱 둘(30 → 20, 20 → 10), 30 → 20 | 5,070 |
| 특권 인코더 | 29 → 64 → 20 | 3,220 |
| critic | 관측 753개 전부 → 512 → 256 → 128 → 1 | 550,401 |
| 속도 추정기 | 고유수용 53 → 128 → 64 → 9(정답은 몸체 선속도 셋과 늘 0인 여섯) | 15,753 |
| 깊이 인코더 | 58 × 87 → 합성곱 5×5(32) → 최대 풀링 → 합성곱 3×3(64) → 128 → 32. 고유수용과 이어 128 → 32, GRU 512, 출력 34(tanh) | 8,882,018 |

깊이 인코더 출력 34개 가운데 32개가 scandots 잠재를 대신하고, 2개는 1.5를 곱해 yaw 예측(±1.5 rad)이 된다. 깊이 인코더 파라미터의 90%(7,987,328개)가
입력 62,400개를 128개로 줄이는 선형층 하나에 있다. 배포되는 학생은 깊이 인코더, actor(인코더 포함 260,302), 추정기를 합쳐 약 916만 개다.
이 수에는 배포 때 쓰지 않는 scandots 인코더와 특권 인코더도 들어 있다.

**도메인 무작위화.** 논문은 항목을 적지 않는다. 코드 기본값은 이렇다. 마찰 0.6–2.0, 몸통 질량 +0–3 kg, 무게중심 축마다 ±0.2 m, 모터 세기 0.8–1.2배(P와 D 항 따로)를 둔다.
8 s마다 몸통 수평 속도를 ±0.5 m/s 안에서 새로 뽑아 민다. 행동 지연은 처음부터 학습하면 8,000반복 동안 0이고 그 뒤 1스텝(20 ms)이며, README의 증류 명령(`--delay`)으로는 처음부터 1스텝이다.
카메라는 env마다 pitch를 −5°–5°에서 뽑는다. 관절 PD는 Kp 40, Kd 1, 행동 배율 0.25다. 관측과 깊이 영상에 넣는 잡음은 기본값에서 없다(코드 토글 '버그·주의').

**학습 비용.** 논문은 배포 정책을 RTX 3090 한 장에서 20시간 안에 학습한다고 적는다. README는 교사 10–15k반복(3090에서 8–10시간, 15k 이상 권장)과 증류 5–10k반복(5–10시간,
5k 이상 권장)을 적는다. 코드 기본값으로 교사 반복 하나는 6,144 env × 24스텝 = 147,456 전이이고, 증류 반복 하나는 192 env × 120스텝이다. 공동 1저자 Kexin Shi(GitHub tenhearts, 이하 공저자)는
이슈 #18에서 1단계에 4,096 env, 2단계에 128 env를 썼다고 답했다. 저장소 주인인 공동 1저자 Xuxin Cheng(이하 원저자)은 GPU 메모리 16 GB 이상, 가능하면 3090이나 4090을 권했다(이슈 #22).

**저절로 나온 동작.** 저자들은 보상에 동작의 사전 지식을 넣지 않았는데 세 동작이 나왔다고 적는다. 다만 셋째인 물구나무에는 식 (4)의 전용 항이 있다. 높이뛰기에서는 상자에 다가가며 보폭을 줄이고 앞발과 뒷발을
상자에서 알맞은 거리에 맞춘다. 그다음 뒷다리를 큰 토크로 차올리면서 앞다리를 뻗고, 앞발이 윗면에 닿으면 몸을 끌어올린 뒤 뒷다리를 접는다.

![Extreme Parkour Fig. 4](https://arxiv.org/html/2309.14341v1/emergent-step.png)
*그림 — Extreme Parkour (Fig. 4): 0.5 m 상자(로봇 키의 두 배) 오르기의 연속 사진이다. 다가가며 보폭을 줄이고, 뒷다리로 차올리며 앞다리를 뻗고, 앞다리로 윗면을 끌어당긴 뒤 뒷다리를 접는다. 출처: [arXiv:2309.14341](https://arxiv.org/abs/2309.14341)*

멀리뛰기에서는 앞발을 가장자리에 맞추고 뒷발도 가장자리 가까이 당긴다. 뒷다리로 앞위쪽으로 밀어 뛰고, 공중에서 앞다리를 뻗으며 뒷다리를 앞으로 모아 네 발로 건너편에 내린다.

![Extreme Parkour Fig. 5](https://arxiv.org/html/2309.14341v1/emergent-gap_compressed.png)
*그림 — Extreme Parkour (Fig. 5): 0.8 m 간격(몸길이의 두 배) 멀리뛰기의 연속 사진이다. 앞발과 뒷발을 가장자리에 모으고, 뒷다리로 밀어 건넌 뒤 네 발로 착지한다. 출처: [arXiv:2309.14341](https://arxiv.org/abs/2309.14341)*

물구나무에서는 앞으로 숙여 무게를 앞다리에 싣고, 뒷다리를 알맞게 차올려 수직 자세로 선 뒤 뒷다리로 균형을 미세하게 맞춘다. 이 정책은 잔디의 완만한 경사에서 걸었고,
시각 없이 물구나무 자세로 계단을 내려갔다.

**시뮬레이션 결과.** 표 2는 지형마다 장애물을 난이도 순으로 이은 코스에 로봇 256대를 두고 30 s 동안 잰다. MXD(mean x-displacement)는 표 캡션 기준으로 도달한 웨이포인트 수를 0–1로 정규화한 평균이다.
본문은 같은 지표를 '넘어지기 전 x 방향 변위'로 설명한다. MEV(mean edge violation)는 스텝당 가장자리에 디딘 발 수의 평균이다. 네 지형을 합친 값이다.

| 설정 | MXD(높을수록 좋음) | MEV(낮을수록 좋음) | 비고 |
|---|---|---|---|
| 이 논문 | 0.98 ± 0.09 | 0.03 ± 0.18 | |
| NoInner(몸체 좌표 속도 추종) | 0.75 ± 0.36 | 0.04 ± 0.20 | 계단 0.14. 허들은 돌아가고, 계단에는 부딪혔다가 다시 시도한다 |
| NoClear(가장자리 벌점 없음) | 0.99 ± 0.06 | 0.08 ± 0.32 | 도달은 거의 같고 가장자리 위반은 늘었다 |
| Noisy(잡음 낀 높이 지도로 학습) | 0.82 ± 0.29 | 0.20 ± 0.50 | 분산이 크다 |

표 3은 방향 증류를 비교한다(네 지형 평균). 학생이 늘 예측 방향을 보면(Both) MXD 0.12 ± 0.07, 방향을 0으로 가리면(Mask) 0.05 ± 0.07이다. MTS(이 논문)는 0.92 ± 0.19로,
늘 정답 방향을 보는 상한(Oracle) 0.94 ± 0.19에 가깝다. 저자들은 앞의 둘이 모방 학습 데이터의 분포가 교사에서 너무 멀어져 손실이 수렴하지 않았다고 설명한다.

**실물 결과.** 그림 7은 지형과 크기마다 5번씩 시도한 성공률이다. 가장 어려운 단계만 옮기면 이렇다(그림에서 읽은 값).

| 지형(가장 어려운 단계) | 이 논문 | NoClear | NoDir |
|---|---|---|---|
| 허들 0.40 m | 3/5 | 2/5 | 2/5 |
| 계단 0.50 m | 3/5 | 0/5 | 2/5 |
| 간격(그래프의 마지막 점, 약 0.77 m) | 4/5 | 0/5 | 3/5 |
| 기울어진 경사로 37° | 3/5 | 0/5 | 0/5 |

NoDir은 훈련된 사람이 조이스틱으로 방향을 준 것이다. 마지막 순간의 방향 수정이 분포 밖이라 점프와 간격에서 실패했고, 경사로는 17°부터 37°까지 한 번도 넘지 못했다.
NoClear는 에너지를 아끼려 가장자리에 붙어 디디다가 헛디뎠다. 동시 연구 Zhuang 외는 계단 0.50 m에서 0, 간격 0.7 m에서 0.3이다.
표 1은 오를 수 있는 높이와 건널 수 있는 간격을 로봇 키와 몸길이에 대한 배수로 비교한다. 이 논문(A1)은 2배와 2배, Robot Parkour Learning(A1)은 1.6배와 1.5배,
ANYmal Parkour(ANYmal C)는 2배와 1.5배, Rudin 외(ANYmal C, IROS 2022)는 1.1배와 0.75배다.

**저자가 밝힌 한계.** 본문에 한계 절이 없다. 맺음말은 다음 과제로 같은 방법을 모바일 매니퓰레이터로 넓히는 것만 든다.

**우리가 보는 한계.**

1. 실물 근거가 얇다. 설정마다 5번, 로봇 한 대, 실내 상자 코스다. 가장 어려운 단계의 성공은 5번 중 3–4번이고, 실패 유형의 분류는 없다.
2. 방향은 지형 생성기가 놓은 웨이포인트를 흉내 낸 것이다. 학생은 '코스 설계자가 놓았을 방향'을 배운다. 갈림길이나 먼 목적지가 있는 항법은 다루지 않는다.
   원저자는 실물의 방향 명령이 정책에서도 조이스틱에서도 올 수 있다고 답했다(이슈 #13).
3. 그림 1 캡션은 물구나무까지 모두 신경망 하나가 했다고 적는다. 그러나 4.3.2절은 물구나무 정책을 외수용 없이 학습했다고 적는다.
4. 시뮬레이션 깊이 영상에는 기본값에서 잡음이 없다. 논문이 강조하는 떨림과 결함을 학습에서 어떻게 다뤘는지는 지연 고정과 전처리 말고는 적혀 있지 않다.
   실물의 깊이 필터링을 묻는 이슈 #44에는 원저자의 답이 없다.
5. 실물 시험 범위 일부(계단 0.50 m, 경사로 37°)가 코드 기본 지형의 최댓값(단 0.45 m, 기울기 약 28°)보다 크다. 논문 결과를 낸 설정이 코드 기본값과 같은지는 확인하지 못했다.
6. 표 2의 MXD 정의가 본문과 캡션에서 다르다.

**travplan에 주는 것.** 방법에서 옮길 것은 세 가지다. 특권 교사에서 온보드 학생으로 가는 증류 순서, 가장자리 벌점과 그 절제 결과, 그리고 기술별 보상 없이 쓰는 진행 보상이다.
각각이 travplan의 어디에 닿는지는 이 절 끝의 목록에 있다.

</details>

<details markdown="1">
<summary>자세히: chengxuxin/extreme-parkour 저장소의 구조와 코드</summary>

**무엇인가.** 2023-09-26에 만든 저장소다(★1,182, 포크 179, 열린 이슈 46·PR 1). main에는 커밋이 둘뿐이다. 코드가 마지막으로 바뀐 것은 첫 커밋 dcb2447('Release', 2023-09-25)이다.
마지막 커밋 d2ffe27(2023-11-10)은 README에 한 줄을 더했고, 마지막 push는 2023-11-28이다. 루트 LICENSE는 CC BY-NC 4.0(© 2023 Xuxin Cheng, Kexin Shi, Deepak Pathak)이다.
벤더링한 legged_gym과 rsl_rl 폴더에는 BSD-3 LICENSE가 남아 있고, GitHub는 라이선스를 NOASSERTION으로 표시한다.

내용은 둘이다. legged_gym 사본에는 A1 파쿠르 과제(지형 생성기, 웨이포인트, 보상, 깊이 카메라 흉내), 학습·재생·평가·내보내기 스크립트, 화면 없는 서버용 Flask 웹 뷰어가 있다.
rsl_rl 사본(1.0.2)에는 ROA actor-critic, 속도 추정기, 깊이 인코더, PPO와 증류 러너가 있다. 시뮬레이터는 Isaac Gym Preview다. README는 Preview 3로 학습했고 Preview 4에서도
버그를 보지 못했다고 적는다. 환경은 Python 3.8, PyTorch 1.10.0(CUDA 11.3), numpy 1.24 미만이다.

없는 것은 넷이다. 학습된 가중치, 실물 배포 코드(깊이 서버, 관측 조립, 모터 명령), 물구나무 보상(식 4), Noisy 기준선 설정이다. 원저자는 이슈 #31(2024-02-29)에서
하드웨어 코드를 공개하지 않았다고 답하고, cajun·fast_and_efficient·walk-these-ways 같은 공개 배포 구현을 참고하라고 했다.
공개 직후의 커밋은 달랐다. 원저자가 2023-09–10월 이슈 답변에서 링크한 커밋 4ea4d0f(2023-09-25)와 671a8a0(2023-09-26)에는 학습된 정책 셋이 들어 있었다.
교사 051-40, 방향 증류가 없는 학생 051-41, 방향 증류 학생 051-42다. 두 커밋의 README에는 'Hardware code and Go1 support coming later'라는 배포 절이 있었다.
LICENSE는 671a8a0에서는 MIT였고, 4ea4d0f에서는 지금과 같은 CC BY-NC 4.0이었다.
지금 main의 이력에는 이 커밋들이 없고, 옛 커밋은 SHA로만 열린다. travplan은 지금의 라이선스를 따른다.

**논문 블록이 어느 파일에 있나.** 커밋 d2ffe27 기준이다. 줄 번호가 붙은 링크는 아래 코드 흐름에 있다.

| 논문 블록 | 파일 |
|---|---|
| 웨이포인트와 방향(식 1) | `legged_robot.py`의 `_update_goals`, `terrain.py` 지형 함수의 `goals` |
| 통합 보상(식 2–3)과 정규화 항 | `legged_robot.py`의 `_reward_*`, 가중은 `legged_robot_config.py` |
| 물구나무 보상(식 4) | 없음 |
| scandots | `legged_robot.py`의 `_get_heights`, 점 위치는 `legged_robot_config.py` |
| 지형 넷과 커리큘럼 | `terrain.py`의 `parkour_*_terrain`, `legged_robot.py`의 `_update_terrain_curriculum` |
| 교사 actor와 ROA | `actor_critic.py`의 `Actor`·`StateHistoryEncoder`, `ppo.py`의 `update`·`update_dagger` |
| 속도 추정기 | `estimator.py`, `ppo.py`의 `act` |
| 깊이 카메라와 지연 | `legged_robot.py`의 `attach_camera`·`process_depth_image`·`step`, 지연 일정은 `helpers.py` |
| 깊이 인코더(합성곱 + GRU) | `depth_backbone.py` |
| 2단계 증류(DAgger, MTS) | `on_policy_runner.py`의 `learn_vision`, `ppo.py`의 `update_depth_actor` |
| 시뮬 평가(표 2) | `evaluate.py` |
| 실물 배포 | 없음. 내보내기만 `save_jit.py` |

**코드 흐름.**

**① 관측 753개**([legged_robot.py L383–L437](https://github.com/chengxuxin/extreme-parkour/blob/d2ffe27ba59a3229fad22a9fc94c38010bb1f519/legged_gym/legged_gym/envs/base/legged_robot.py#L383-L437)).
고유수용 53개는 몸체 각속도 3, roll·pitch 2, yaw 칸 셋, 명령 칸 셋, 지형 플래그 2, 관절 위치 12, 관절 속도 12, 직전 행동 12, 발 접촉 4다. yaw 칸은 0으로 지운 칸 하나와
현재 웨이포인트 방향 오차, 다음 웨이포인트 방향 오차다. 명령 칸은 0으로 지운 칸 둘과 전진 속도 명령이다. 그 뒤에 scandots 132개, 속도 칸 9개, 환경 값 29개, 고유수용 이력
10 × 53이 붙는다. scandots는 몸 기준 x −0.45–1.2 m, y −0.75–0.75 m의 12 × 11 점이고, 값은 (몸통 높이 − 0.3 − 지형 높이)를 ±1로 자른 것이다. 두 yaw 오차와 scandots는
5 제어 스텝(0.1 s)마다 새로 계산하고, 관측 이력에서는 yaw 오차를 0으로 지운다. 정책 주기는 0.02 s(물리 0.005 s × 4)다.

**② 보상**([legged_robot.py L1224–L1286](https://github.com/chengxuxin/extreme-parkour/blob/d2ffe27ba59a3229fad22a9fc94c38010bb1f519/legged_gym/legged_gym/envs/base/legged_robot.py#L1224-L1286), 가중 [legged_robot_config.py L293–L318](https://github.com/chengxuxin/extreme-parkour/blob/d2ffe27ba59a3229fad22a9fc94c38010bb1f519/legged_gym/legged_gym/envs/base/legged_robot_config.py#L293-L318)).
진행 항은 식 (2)를 명령 속도로 나눈 값이다. 논문에 없는 yaw 추종 항이 하나 더 있다. 각도 차이를 $[-\pi, \pi]$로 감싸지 않는다.

$$ r_{\text{goal}} = \frac{\min\big(\langle \mathbf v_{xy}, \hat{\mathbf d}_w \rangle,\ v_{\text{cmd}}\big)}{v_{\text{cmd}}}, \qquad r_{\text{yaw}} = \exp\big(-\lvert \psi_{\text{goal}} - \psi \rvert\big) $$

가장자리 벌점([L1278–L1286](https://github.com/chengxuxin/extreme-parkour/blob/d2ffe27ba59a3229fad22a9fc94c38010bb1f519/legged_gym/legged_gym/envs/base/legged_robot.py#L1278-L1286))은
지형을 만들 때 미리 계산한 가장자리 마스크를 발 위치에서 읽는다. 마스크는 x 방향 이웃 칸과의 높이 차가 0.075 m를 넘는 칸을 x 방향으로 한 칸(5 cm) 넓힌 것이다.
옆쪽(y 방향) 가장자리는 들어가지 않는다. 벌점은 지형 레벨이 3을 넘는 로봇에게만 준다. 합친 보상이 음수면 0으로 자른다([L374–L375](https://github.com/chengxuxin/extreme-parkour/blob/d2ffe27ba59a3229fad22a9fc94c38010bb1f519/legged_gym/legged_gym/envs/base/legged_robot.py#L374-L375)).

**③ 지형과 커리큘럼**([terrain.py L252–L319](https://github.com/chengxuxin/extreme-parkour/blob/d2ffe27ba59a3229fad22a9fc94c38010bb1f519/legged_gym/legged_gym/utils/terrain.py#L252-L319), [L418–L703](https://github.com/chengxuxin/extreme-parkour/blob/d2ffe27ba59a3229fad22a9fc94c38010bb1f519/legged_gym/legged_gym/utils/terrain.py#L418-L703), [legged_robot.py L668–L696](https://github.com/chengxuxin/extreme-parkour/blob/d2ffe27ba59a3229fad22a9fc94c38010bb1f519/legged_gym/legged_gym/envs/base/legged_robot.py#L668-L696)).
다섯 유형을 각 20%로 깔고, 칸마다 웨이포인트 8개를 놓는다. 웨이포인트에서 0.2 m 안에 0.1 s 넘게 머물면 다음 웨이포인트로 넘어간다. 시작 단계는 0–5에서 무작위다.
리셋 때 출발점에서 0.8 · $v_{\text{cmd}}$ · 20 s보다 멀리 갔으면 한 단계 올리고, 0.4배보다 덜 갔으면 내린다. 맨 위 단계를 푼 로봇은 무작위 단계로 보낸다.
원저자는 평균 단계가 약 6에서 평평해지는 것이 그 때문이고 정상이라고 답했다(이슈 #15). 속도 명령은 0.3–0.8 m/s에서 뽑고 6 s마다 다시 뽑는다.
에피소드는 20 s이고, roll이나 pitch가 1.5 rad를 넘거나 몸통이 −0.25 m 아래로 떨어지면 끝난다.

**④ 교사, ROA, 속도 추정기**([actor_critic.py L41–L207](https://github.com/chengxuxin/extreme-parkour/blob/d2ffe27ba59a3229fad22a9fc94c38010bb1f519/rsl_rl/rsl_rl/modules/actor_critic.py#L41-L207), [ppo.py L142–L311](https://github.com/chengxuxin/extreme-parkour/blob/d2ffe27ba59a3229fad22a9fc94c38010bb1f519/rsl_rl/rsl_rl/algorithms/ppo.py#L142-L311), [on_policy_runner.py L157–L201](https://github.com/chengxuxin/extreme-parkour/blob/d2ffe27ba59a3229fad22a9fc94c38010bb1f519/rsl_rl/rsl_rl/runners/on_policy_runner.py#L157-L201)).
PPO 설정은 6,144 env × 24스텝, 학습률 2e-4(KL 목표 0.01로 조정), 5에폭 × 4미니배치, γ 0.99, λ 0.95, 엔트로피 0.01이다. critic은 특권 값을 포함한 관측 753개를 모두 본다.
롤아웃 때는 추정기가 낸 속도를 관측의 속도 칸에 넣어 행동을 뽑는다. 20반복마다 한 번은 특권 잠재 대신 이력 잠재로 굴린다. 그런데 PPO 갱신은 버퍼의 관측(참 속도)과
특권 잠재로 확률을 다시 계산한다. 그래서 갱신 첫 미니배치에서도 확률 비율이 1이 아니다. 추정기는 별도 Adam(학습률 1e-4)으로 MSE를 줄인다.
최대 반복 수 기본값은 50,000이다.

**⑤ 깊이 카메라 흉내**([legged_robot.py L161–L204](https://github.com/chengxuxin/extreme-parkour/blob/d2ffe27ba59a3229fad22a9fc94c38010bb1f519/legged_gym/legged_gym/envs/base/legged_robot.py#L161-L204), [L867–L889](https://github.com/chengxuxin/extreme-parkour/blob/d2ffe27ba59a3229fad22a9fc94c38010bb1f519/legged_gym/legged_gym/envs/base/legged_robot.py#L867-L889), 설정 [legged_robot_config.py L89–L110](https://github.com/chengxuxin/extreme-parkour/blob/d2ffe27ba59a3229fad22a9fc94c38010bb1f519/legged_gym/legged_gym/envs/base/legged_robot_config.py#L89-L110)).
학습 때 `--use_camera`로 켜면 env가 192개로 줄고, 지형 메시는 0.1 m로 거칠어지고 단순화된다([helpers.py L126–L142](https://github.com/chengxuxin/extreme-parkour/blob/d2ffe27ba59a3229fad22a9fc94c38010bb1f519/legged_gym/legged_gym/utils/helpers.py#L126-L142)).
지형 비율도 바뀌어 평지 걷기가 5%, 데모 코스가 15%가 된다. 카메라는 몸통 기준 (0.27, 0, 0.03) m에 붙고, 수평 화각 87°로 106 × 60을 5 제어 스텝(10 Hz)마다 그린다.
영상은 좌우 4픽셀과 아래 2픽셀을 잘라 내고, 거리를 0–2 m로 자른 뒤 58 × 87(세로 × 가로)로 줄여 −0.5–0.5로 정규화한다. 버퍼에는 두 장을 두고, 정책에는 한 주기 전(0.1 s 전)에 그린 장을 준다
([L153](https://github.com/chengxuxin/extreme-parkour/blob/d2ffe27ba59a3229fad22a9fc94c38010bb1f519/legged_gym/legged_gym/envs/base/legged_robot.py#L153)). 이 한 주기 지연이 실물의 0.08 s 고정 지연에 대응하는지는 코드에도 이슈 #46에도 설명이 없다.
행동 지연은 행동 이력 버퍼에서 한 스텝 전 행동을 꺼내 쓰는 방식이다([L123–L131](https://github.com/chengxuxin/extreme-parkour/blob/d2ffe27ba59a3229fad22a9fc94c38010bb1f519/legged_gym/legged_gym/envs/base/legged_robot.py#L123-L131)).

**⑥ 증류 루프**([on_policy_runner.py L221–L323](https://github.com/chengxuxin/extreme-parkour/blob/d2ffe27ba59a3229fad22a9fc94c38010bb1f519/rsl_rl/rsl_rl/runners/on_policy_runner.py#L221-L323), [ppo.py L325–L336](https://github.com/chengxuxin/extreme-parkour/blob/d2ffe27ba59a3229fad22a9fc94c38010bb1f519/rsl_rl/rsl_rl/algorithms/ppo.py#L325-L336), [depth_backbone.py L6–L101](https://github.com/chengxuxin/extreme-parkour/blob/d2ffe27ba59a3229fad22a9fc94c38010bb1f519/rsl_rl/rsl_rl/modules/depth_backbone.py#L6-L101)).
반복 하나는 120스텝(깊이 24장)이다. 깊이 장이 들어온 스텝에서 인코더가 잠재 32개와 yaw 2개를 내고, 다음 장까지 4스텝은 그 값을 그대로 쓴다. 인코더에 들어가는 고유수용은
yaw 칸을 0으로 지운 것이다. 교사 행동은 1단계 actor가 이력 잠재로 낸다. 학생 actor는 1단계 actor의 복사본이다. 환경은 학생 행동으로 진행한다. 손실은 행동 차이의 L2 노름과
yaw 차이의 L2 노름의 평균을 더한 것이고, 학생 actor와 깊이 인코더를 Adam(학습률 1e-3) 하나로 함께 갱신한다. 깊이 잠재를 교사의 scandots 잠재에 맞추는 손실은
주석 처리되어 있다. 원저자는 행동 감독만 쓴다고 답했다(이슈 #19). 그래서 로그의 깊이 인코더 손실은 늘 0이다(이슈 #26). GRU 은닉 상태는 반복마다 기울기만 끊고,
에피소드가 바뀌어도 비우지 않는다. 원저자는 학습에 영향이 없었다고 답했다(이슈 #12).

MTS는 이 두 줄이다. [legged_robot.py L151](https://github.com/chengxuxin/extreme-parkour/blob/d2ffe27ba59a3229fad22a9fc94c38010bb1f519/legged_gym/legged_gym/envs/base/legged_robot.py#L151)과
[on_policy_runner.py L270](https://github.com/chengxuxin/extreme-parkour/blob/d2ffe27ba59a3229fad22a9fc94c38010bb1f519/rsl_rl/rsl_rl/runners/on_policy_runner.py#L270)의 원문이고,
저장소 루트 라이선스는 CC BY-NC 4.0(© 2023 Xuxin Cheng, Kexin Shi, Deepak Pathak)이다. 두 파일의 머리말은 legged_gym·rsl_rl의 BSD-3이다.

```python
self.extras["delta_yaw_ok"] = self.delta_yaw < 0.6
obs_student[infos["delta_yaw_ok"], 6:8] = yaw.detach()[infos["delta_yaw_ok"]]
```

`self.delta_yaw`는 정답 웨이포인트 방향에서 로봇 yaw를 뺀 값이다([L389](https://github.com/chengxuxin/extreme-parkour/blob/d2ffe27ba59a3229fad22a9fc94c38010bb1f519/legged_gym/legged_gym/envs/base/legged_robot.py#L389)).
판정에 예측 yaw가 들어가지 않고 절댓값도 없다. 그래서 학생은 정답 방향이 로봇 왼쪽으로 0.6 rad 이상 벗어난 스텝에서만 정답 yaw를 보고, 나머지 스텝에서는 늘 자기 예측을 본다.
논문의 식은 예측과 정답의 차이를 잰다. 이슈 #56(2025-02-09)이 같은 점을 지적했고 답은 없다. 학생 actor의 속도 칸에는 증류 내내 참 속도가 들어간다.
관측을 복사하고 yaw 칸만 바꾸기 때문이다.

**⑦ 내보내기**([save_jit.py L34–L114](https://github.com/chengxuxin/extreme-parkour/blob/d2ffe27ba59a3229fad22a9fc94c38010bb1f519/legged_gym/legged_gym/scripts/save_jit.py#L34-L114)).
증류 체크포인트에서 학생 actor와 속도 추정기를 읽어 모듈 하나로 묶고 TorchScript로 trace한다. 입력은 관측 753개와 깊이 잠재 32개다. 추정기가 속도 칸을 채운 뒤
actor가 이력 잠재로 행동을 낸다. 깊이 인코더는 trace하지 않고 가중치만 따로 저장한다. 그래서 배포 쪽은 깊이 인코더 클래스를 다시 만들어 불러야 한다.
공저자는 실물에서 깊이 10 Hz와 행동 50 Hz를 두 프로세스로 돌리기 때문에 둘을 따로 저장한다고 답했다(이슈 #34, 2024-07-31). 같은 답에서 실물 영상은 스테레오가 만드는
가장자리 흰 띠(20–30픽셀)를 자르고 58 × 87로 줄였다고 했다. README 5단계의 예시처럼 1단계 실행 id를 주면 학생 가중치가 없어 KeyError로 멈춘다(이슈 #24).

**⑧ 시뮬 평가**([evaluate.py L65–L216](https://github.com/chengxuxin/extreme-parkour/blob/d2ffe27ba59a3229fad22a9fc94c38010bb1f519/legged_gym/legged_gym/scripts/evaluate.py#L65-L216)).
로봇 256대를 1,500스텝(30 s) 굴리고, 도달한 웨이포인트 수를 7로 나눈 평균과 스텝당 가장자리 위의 발 수 평균을 출력한다. 표 2의 지표와 같다. 다만 네 지형을 각 25%로 깔고
칸마다 난이도를 0–1에서 무작위로 뽑는다. 본문의 '난이도 순으로 이은 코스'와 다르다. 표 2를 이 스크립트로 냈는지는 확인하지 못했다(같은 질문인 이슈 #32에 답이 없다).

**논문과 다른 점.**

| 항목 | 논문 | 코드 기본값(d2ffe27) |
|---|---|---|
| 방향 입력 | 다음 웨이포인트 방향 하나 | 현재와 다음 웨이포인트의 yaw 오차 둘, 0.1 s마다 갱신, 관측 이력에서는 0 |
| 진행 보상 | 식 (2) | 식 (2)를 명령 속도로 나눔(가중 1.5), yaw 추종 항 추가(가중 0.5) |
| 가장자리 벌점 | 가장자리 5 cm 안에 닿은 발 | x 방향 수직면 둘레 한 칸(5 cm)만, 지형 레벨 4 이상에서만 |
| 물구나무 | 식 (4), 스위치 W | 보상 없음. 2비트 플래그는 평지 걷기 지형 표시이고, 자세 벌점을 그 지형에서만 켠다 |
| 지형 | 넷 | 다섯(평지 걷기 포함) 각 20%. 증류 때는 평지 5%, 데모 코스 15% |
| 승급·강등 | 지형 길이 절반, 기대 거리 절반 | 기대 거리의 0.8배 초과 승급, 0.4배 미만 강등 |
| MTS 판정 | 예측과 정답의 yaw 차이 0.6 미만 | 정답 방향과 로봇 yaw의 차이(부호 있음) 0.6 미만 |
| 증류 손실 | 행동은 DAgger, 방향은 BC(behavior cloning) | 행동 L2 + yaw L2. 잠재 회귀 손실은 주석 처리 |
| 깊이 지연 | 실물 0.08 s 고정 | 10 Hz로 그리고 한 주기 전(0.1 s) 장을 준다 |
| 고유수용·행동 지연 | 실물 고유수용 0.016 s 고정 | 행동 지연 20 ms. 처음부터 학습하면 8,000반복 뒤부터 |
| 깊이 전처리 | 왼쪽 죽은 픽셀을 자르고 58 × 87 | 좌우 4·아래 2픽셀을 자르고 58 × 87, 잡음 0 |
| 시뮬 평가 코스 | 난이도 순으로 이은 코스 | 칸마다 무작위 난이도 |
| env 수 | 값 없음 | 교사 6,144, 학생 192(공저자 답변은 4,096과 128) |
| 실물 시험과 학습 지형 | 계단 0.50 m, 경사로 37°까지 시험 | 학습 지형 최댓값은 단 0.45 m, 기울기 약 28° |

**버그·주의.**

- **높음.** MTS 판정이 논문 식과 다르다(⑥, 이슈 #56). 논문 결과가 어느 판정으로 나왔는지는 확인하지 못했다. 학생은 증류 내내 참 속도를 보다가, 내보낸 그래프에서는
  추정 속도를 받는다(⑥·⑦). 원저자는 play.py가 참 속도를 쓴다는 지적을 인정하고, 학습 롤아웃과 save_jit.py는 추정 속도를 쓴다고 답했다(이슈 #8). 증류 루프는 그 답에 들어 있지 않다.
  실물 배포 코드가 없다(이슈 #31). 이슈에 올라온 실물 배포 보고는 모두 논문 수준에 못 미친다. Go2에서 일부 장애물은 넘지만 논문 수준은 아니라는 보고(이슈 #34, 2025-04-23),
  실물과 MuJoCo에서 간격을 못 넘는다는 보고(같은 이슈, 2026-02–03), 실물 성공률이 약 40%라는 보고(이슈 #66)가 있다. 모두 제3자 보고이고 재현하지 않았다.
- **중간.** PPO 갱신이 롤아웃과 다른 입력으로 확률을 다시 계산한다(④). Isaac Gym Preview 전용이다. Isaac Lab으로 옮긴 커뮤니티 구현
  [CAI23sbP/Isaaclab_Parkour](https://github.com/CAI23sbP/Isaaclab_Parkour)(Go2, GPL-3.0, ★339, 마지막 커밋 2025-12-04)가 있고, 원저자가 이슈 #61에서 반겼다.
  이식본의 MuJoCo sim2sim 배포는 별도 저장소 [CAI23sbP/go2_parkour_deploy](https://github.com/CAI23sbP/go2_parkour_deploy)(GPL-3.0, ★71, 마지막 커밋 2025-09-09)에 있다.
  실물 배포 코드는 두 저장소의 README 모두 할 일로 남겨 두었다.
  GPU 메모리는 원저자가 16 GB 이상을 권했고(이슈 #22), 12 GB GPU에서 증류가 메모리 부족으로 멈춘 보고가 있다(이슈 #23). 깊이 렌더링에는 그래픽 장치가 필요하다.
  화면 없는 클라우드 서버에서 증류가 세그폴트로 멈춘다는 보고(이슈 #52)와, Ubuntu 22.04에서 오류 999가 나는데 `VK_ICD_FILENAMES`로 풀었다는 보고(이슈 #10)가 있다.
  학습 스크립트는 W&B(Weights & Biases) 엔티티 'parkour'를 하드코딩했다([train.py L59](https://github.com/chengxuxin/extreme-parkour/blob/d2ffe27ba59a3229fad22a9fc94c38010bb1f519/legged_gym/legged_gym/scripts/train.py#L59)). 원저자는 W&B 오류에 `--no_wandb`를 쓰라고 답했다(이슈 #14).
  README 5단계의 내보내기 예시는 잘못된 실행 id를 쓴다(⑦). 라이선스가 비상업이다.
- **낮음.** 관측 잡음 함수는 정의만 있고 불리지 않는다([L440](https://github.com/chengxuxin/extreme-parkour/blob/d2ffe27ba59a3229fad22a9fc94c38010bb1f519/legged_gym/legged_gym/envs/base/legged_robot.py#L440)). 그래서 play.py와 evaluate.py의 `add_noise = True`는 효과가 없다.
  깊이 잡음(`dis_noise`) 기본값은 0이다. 몸통 접촉 종료를 설정하지만 종료 판정에 쓰지 않는다. yaw 오차를 $[-\pi, \pi]$로 감싸지 않는다.
  play.py는 추정기를 불러 놓고 쓰지 않으며, `--use_jit` 경로는 save_jit.py가 만든 모듈과 호출 인자가 맞지 않는다. 최대 반복 수 기본값이 50,000이라 README의 반복 수에서
  멈추려면 `--max_iterations`를 준다. visualize.py는 원저자가 쓸모없는 옛 파일이라고 했다(이슈 #5). `--task go1`로 고르는 Go1 설정이 등록돼 있지만,
  원저자는 Go1 지원을 아직 넣지 않았고 극한 지형에서 예상과 다르게 동작한다고 답했다(이슈 #2). Go1의 최대 토크가 23.7 N·m로 A1(약 33 N·m)보다 작다는 것이 그 이유다. 그 이슈에는 Go1과 Go2에서 뒷다리 하나를 든 세 다리 걸음새가 학습된다는 보고가 이어진다.

**프로젝트 페이지의 브라우저 데모.** 프로젝트 페이지는 2026-09-24부터 정책을 브라우저에서 돌린다(페이지 저장소 커밋 9699af1). 소스는
[chengxuxin/chengxuxin.github.io의 _parkour 폴더](https://github.com/chengxuxin/chengxuxin.github.io/tree/f73c1d113230c04f8ee55bf91f562d3ff3e7ec01/_parkour)(MIT)에 있다.
돌리는 것은 논문의 A1 깊이 학생이 아니다. Isaac Lab 이식본(Isaaclab_Parkour)이 재현한 Go2 교사 정책이다(커밋 메시지). 물리는 MuJoCo 3.14 WASM이고, 정책은 순수 JS forward로 돈다.
웹 워커가 지형 넷을 즉석에서 만들고, 속도 명령은 0.3–0.8 m/s다. 정책 파일(1,104,220바이트)은 이 저장소 구조의 actor와 추정기 파라미터 276,055개를 float32로 담은 크기와 같다.
내려받는 양은 약 14 MB이고, 그 가운데 mujoco.wasm이 10.3 MB다.

**travplan에 주는 것.** 이 저장소에서 가져올 것은 코드가 아니라 설계와 숫자다. 증류 루프(⑥)의 순서는 TP-0055에,
지형에서 미리 계산하는 가장자리 마스크(②)는 MPPI 비용 항에, 진행 보상의 형태(②)는 TP-0066에 옮길 수 있다. 비상업 라이선스라 파일을 들이지 않고 구조만 새로 쓴다. 옮길 때는 ⑥의 두 함정(MTS 판정, 학생이 보는 참 속도)을 피한다.

</details>

**travplan에 주는 것.**

1. **특권 교사에서 온보드 학생으로(TP-0055).** 2단계를 travplan에 옮기면 이렇다. 교사는 GT TravMap을 보는 Planner D이고, 학생은 같은 가중치에서 시작해 L1 belief를 본다.
   롤아웃은 학생 출력으로 굴리고(DAgger), 정답은 같은 상태에서 교사가 낸 출력이다. Extreme Parkour는 잠재 회귀 없이 행동 손실만으로 깊이 인코더까지 학습했다(이슈 #19).
   지도 잡음이 정밀한 동작을 망친다는 근거도 같은 논문에 있다. 잡음 낀 높이 지도로 학습한 교사(Noisy)는 시뮬 도달이 0.98에서 0.82로, 가장자리 위반이 0.03에서 0.20으로
   나빠졌다. 잡음 모델은 Agarwal 외를 따랐다고만 적혀 있다. 학생이 스스로 예측하는 입력을 둔다면(예: belief에서 학습한 subgoal이나 빈칸 보정) MTS 문턱을 함께 둔다.
   예측이 정답에서 크게 벗어난 스텝에만 정답을 보여 주면 초기 증류가 무너지지 않는다. 문턱은 논문 식대로 예측과 정답의 차이로 잰다. 이 저장소에서 배울 함정도 하나 있다.
   학생이 증류 때 본 입력과 배포 때 받는 입력이 같아야 한다. TP-0055에서는 학생을 배포와 같은 권장 L1 설정의 belief로 증류해야 한다.
2. **방향은 지도 위에서 이미 풀려 있다(GuidancePlanner, Planner D).** Extreme Parkour가 방향 증류를 만든 이유는 실물에 웨이포인트가 없어서다. travplan은 배포 때도
   Guidance가 TravMap 위의 Dijkstra로 1초마다 subgoal을 낸다. 그래서 방향 예측 망은 지금 스택에 필요 없다. 쓸 만한 숫자는 둘이다. 표 3에서 스스로 예측한 방향(0.92)이
   정답 방향(0.94)과 거의 같았고, 실물에서 사람이 준 방향(NoDir)은 기울어진 경사로를 한 번도 넘지 못했다. 그리고 교사는 현재와 다음 웨이포인트의 방향을 둘 다 본다.
   Planner D는 지금 subgoal 하나를 받으므로, 다음 subgoal을 하나 더 주는 것은 값싼 입력 확장이다. 효과는 재지 않은 가설이다.
3. **가장자리 벌점은 바퀴 접지점에(TravMap STEP 채널).** 이 논문에서 가장 옮길 만한 숫자는 가장자리 벌점의 절제 결과다. 벌점을 빼도 시뮬 도달은 거의 같았다(0.99 대 0.98).
   그러나 가장자리 위반은 0.03에서 0.08로 늘었고, 실물의 가장 넓은 간격에서는 4/5가 0/5로 떨어졌다. 성공률로는 보이지 않던 위험이 실물에서 드러난 것이다.
   travplan의 MPPI 비용은 몸체 중심 한 점에서 TravMap을 읽는다(`terrain_attitude`). 채널은 footprint만큼 팽창돼 있지만, 바퀴 네 개의 접지점이 STEP 가장자리 띠 위에
   있는지는 따로 보지 않는다. 옮기는 방법은 둘이다. 첫째, MPPI rollout의 스텝마다 바퀴 접지점 넷에서 STEP 값이나 높이 기울기로 만든 가장자리 마스크를 읽는 `CostTerm`을 더한다.
   바퀴는 연석을 건너야 하므로 닿는 것 자체가 아니라 가장자리 띠에 머물거나 나란히 달리는 시간을 벌한다. 둘째, 벤치마크에 MEV 같은 지표(스텝당 가장자리 띠 위 바퀴 수)를 더한다.
   NoClear처럼 성공률이 같아도 이 지표는 달라질 수 있다. 코드는 벌점을 지형 레벨 4 이상에서만 켠다. 이유는 적혀 있지 않지만, travplan의 레벨 0–3에도 같은 단계적 적용을
   시험할 수 있다.
4. **하나의 진행 보상과 지형 커리큘럼(TP-0066, TP-0039).** 진행 보상은 목표 방향 속도 성분을 명령 속도에서 자른 값이다. 다섯 지형을 이 항과 yaw 추종 항, 작은 정규화 항들로
   학습했고, 기술별 항은 없다. 이 항을 몸체 좌표 속도 추종으로 바꾸면(NoInner) 허들은 돌아가고 계단 MXD는 0.14로 떨어졌다. 상한이 있어 과속에는 보상이 없다.
   Planner D RL 후학습(TP-0066)의 진행 항은 지금 GT cost-to-go가 줄어든 양이고 상한이 없다(`scripts/rl_finetune_planner_d.py`의 `reward`).
   그 항을 손볼 때 Guidance 경로 방향에 대한 같은 형태로 둘 수 있다. 지형 커리큘럼은 B.14.1이 지형 레벨 표집(TP-0039·TP-0073)에 제안한
   게임식 규칙과 같고, F.3의 LP-ACRL이나 F.6.1의 보상 문턱 커리큘럼과 나란한 후보다. 다만 실제 문턱은 논문의 절반이 아니라 코드의 0.8배와 0.4배다.
5. **Playground의 학습 Controller(TP-0128).** TinyPolicy(가중치 1,675개)의 입력은 앞쪽 cost 격자 35칸과 경로 전방 점 넷이 중심이다. Extreme Parkour 교사의 scandots 132점,
   웨이포인트 방향 둘과 같은 짜임이다. TinyPolicy는 GT 지도로 배우고 belief 지도에서 돈다(E.12). 1번의 증류가 그 격차를 다루는 직접적인 방법이다.
   프로젝트 페이지의 브라우저 데모(코드 토글 끝)는 Playground 사족 프로필에 접촉 동역학을 넣고 싶을 때의 선례다. 파라미터 276,055개 정책과 MuJoCo WASM을 약 14 MB로 돌린다.
   데모 코드는 MIT지만 정책은 GPL-3.0 저장소(Isaaclab_Parkour)의 재현에서 나왔고 가중치 라이선스는 따로 적혀 있지 않다. 그래서 travplan에는 들이지 않는다.
6. **지연은 줄이기보다 고정한다(TP-0150).** Extreme Parkour는 실물에서 깊이 지연을 0.08 s, 고유수용 지연을 0.016 s로 고정했다. 일찍 끝난 처리는 남은 시간만큼 기다린다.
   논문이 밝힌 이유는 떨림(jitter)을 막는 것이다. travplan은 plant의 지연을 MPPI rollout에 넣었다(TP-0150, `mppi_plant_lag`). 인식 쪽(L1 지도 갱신)의 지연도 같은 방식으로
   상수에 맞추면, rollout과 학습 정책이 가정한 지연이 실제 지연과 같아진다. 다만 Extreme Parkour도 시뮬은 한 주기(0.1 s) 늦은 장을 주고 실물은 0.08 s로 맞춰,
   둘이 정확히 같지는 않다.

**옮기지 않는 것.** 깊이 영상에서 관절로 바로 가는 구조는 들이지 않는다. travplan의 모듈은 TravMap과 요청·결과 타입만 주고받는다는 규칙이 있고, 스워브는 모듈 역기구학을
모델로 풀어 관절 RL이 필요 없다(F.7). 점프와 물구나무는 바퀴 배달로봇에 쓸 데가 없다. 방향 예측 문제도 travplan에는 없다. Extreme Parkour에는 목적지도 지도도 없지만
travplan에는 둘 다 있다. 코드는 CC BY-NC 4.0이라 읽고 구조만 옮긴다.

### F.7 장단점 비교 — travplan 관점에서

지금까지의 갈래를 한 표로 모은다. 마지막 열이 판단이다.

| 방식 | 센서 요구 | 지형 정보가 틀릴 때 | 학습 비용 | 실물 검증 | travplan 적합도 |
|---|---|---|---|---|---|
| **외수용 격자 + 수동 커리큘럼**<br>(Rudin, Miki) | 높이 지도 필요 | 같이 틀린다 | 중간 | 강함 | 지형 레벨 개념의 출처. 이미 TP-0039로 들어와 있다 |
| **외수용 격자 + 자동 커리큘럼**<br>(LP-ACRL) | 높이 지도 필요 | 같이 틀린다 | **가장 적음**(1,500 vs 3,000+) | ANYmal D 3.0 m/s | ==**높음** — 우리가 지금 균등 표집을 쓴다(F.3)== |
| **고유수용만**<br>(DreamWaQ, DreamRiser) | 관절·IMU만 | **면역** | 적음 | 대회 1위, 실외 장거리 | 낮음 — travplan은 이미 지도를 만든다. 다만 **지도 실패 시 폴백**의 사고방식은 가져올 값이 있다 |
| **신뢰도 필터로 융합**<br>(DreamWaQ++) | 점군 + 고유수용 | **믿을 만할 때만 쓴다** | 큼(두 흐름) | 계단 97.8%, Go1 셋(센서 구성 상이) | ==**높음** — TP-0055(L1에서 40/40 → 32/40)에 그대로 대응== |
| **카메라 직접**<br>(Extreme Parkour, F.6.2) | 깊이 카메라 | 해당 없음(지도를 안 만듦) | 큼(두 단계, RTX 3090 한 장 20시간 미만) | 저가 A1 파쿠르, 가장 어려운 단계 5번 중 3–4번 성공 | 낮음 — 구조는 어긋난다(TravMap이 공통 표현). 가져올 것은 증류 순서와 가장자리 벌점이다 |
| **궤적 생성기 + RL 파라미터**<br>(Shi 2023) | 지도 | 생성기가 받쳐 준다 | 중간 | 징검다리 25.5 cm | 중간 — Planner D의 "제어 공간 생성"과 구조가 닮았다 |
| **확률 제약 MPC**<br>(RIVeR) | 상태 추정 | 제약을 그만큼 조인다 | 없음(학습 아님) | 7.5 kg 미지 하중 | ==**높음** — TP-0069·0076이 가려는 곳의 실물 선례== |
| **RL 보강 MPC** | 상태 추정 + 학습 | MPC가 제약을 지킨다 | 중간 | 시뮬 위주 | 중간 — TP-0068 + TP-0071의 조합과 같은 그림 |

**세 줄로 줄이면 이렇다.**

1. **바로 쓸 것은 LP-ACRL의 표집과 DreamWaQ++의 신뢰도 필터다.** 앞은 우리가 균등 표집을 쓰고 있어서,
   뒤는 L1 지도 잡음에서 정책이 무너져서다. 둘 다 travplan에 이미 열린 TODO(TP-0073·0075, TP-0055)를 겨냥한다.
2. **확률 제약 MPC는 Controller 트랙의 실물 근거다.** 손으로 맞춘 조이기를 이겼다는 결과가, 지금 0.15 m로 고정해 둔
   TP-0071의 여유를 TP-0069로 옮길 이유가 된다.
3. ==**관절 RL 자체는 여전히 범위 밖이다.**== 스워브는 모듈 역기구학을 모델로 풀 수 있어(비동축은 고정점 반복 3회) 배울 것이 없다. 이 계열에서 가져오는 것은
   **학습 절차**(커리큘럼, 증류, 신뢰도 게이트)이지 정책이 아니다.

### F.8 휴머노이드 전신 제어: GR00T-WholeBodyControl의 분리형 WBC

**한 줄로.** NVIDIA의 [GR00T-WholeBodyControl](https://github.com/NVlabs/GR00T-WholeBodyControl)은 Unitree G1(29 자유도)의 전신 제어기 묶음이다.
코드는 Apache 2.0, 가중치는 NVIDIA Open Model License다. GR00T N1.5–N1.7 계열 모델이 이 제어기 위에서 움직인다.
==그중 **분리형 WBC**(decoupled WBC)가 travplan의 Planner → Controller 구조와 같은 모양이다.== 상위가 속도를 명령하고 하위 학습 정책이 걷는다.

| 층 | 무엇을 받나 | 무엇을 내나 | 주기 |
|---|---|---|---|
| 상위(내비게이션·텔레오퍼레이션) | — | `navigate_cmd`(vx, vy, ωz), `base_height_command`, 상체 목표 자세 | — |
| 하체 RL 정책(`G1GearWbcPolicy`) | 명령 × `cmd_scale`(2, 2, 0.25), 골반 높이, 몸통 rpy 명령, 각속도·중력 방향, 관절 29개의 위치·속도, 이전 행동 15개. 6스텝 이력을 이어 붙인다(설정 `num_obs` 570) | 다리 12 + 허리 3 관절 목표(행동 × 0.25 + 기본 자세) → PD | 50 Hz(시뮬 2 ms × 10) |
| 상체 정책 | 목표 자세 웨이포인트 | 보간한 팔 관절 | 열린 루프 |

- **서기와 걷기를 다른 정책이 맡는다.** 명령의 크기가 0.05보다 작으면 서기 정책(`policy_1`), 아니면 걷기 정책(`policy_2`)이다.
- **걸음 시계가 관측에 들어간다.** `gait_indices += 0.02 · freq_cmd`(기본 1.5 Hz)이고 두 발 위상차는 0.5다. 골반 높이 명령의 기본값은 0.74 m다.
- **안전 장치.** 키보드 내비게이션 정책의 기본 한계는 0.5 m/s·0.5 rad/s다. 텔레오퍼레이션 명령이 끊기면 정지 명령으로 보간한다.
- **SONIC(같은 저장소).** 분리형과 달리 사람 동작 모션 캡처를 따라 하도록 학습한 단일 정책이다. 원본 약 700시간을 G1에 리타기팅하고 걸러 낸 611시간으로 학습했고, 그 일부가 BONES-SEED(동작 142,220개, 288시간)로 공개됐다.
  미래 참조 10프레임을 받아 50 Hz로 전신을 낸다. 프레임 간격은 로봇 동작 명령이 0.1 s(1 s 앞), 사람 동작 명령이 0.02 s(0.2 s 앞)다. 내비게이션보다 동작 생성 쪽이라 travplan과 거리가 있다(Planner 문서 B.16.1).

**travplan에 주는 것.** 다리 로봇을 쓰게 되면 travplan의 Controller(MPPI·NMPC)는 이 하체 정책 **위에** 앉는다.
그때 Controller가 명령한 속도는 곧바로 몸체 속도가 되지 않는다. ==하체 정책의 닫힌 루프(추종 지연, 서기 전환)를 Controller의 예측 모델에 넣어야 한다.==
Playground에서 이를 쟀다(E.13, TP-0135). 하체 지연(0.4 s 가정)을 아는 MPPI는 10번 중 10번 도달했고, 모르는 MPPI는 6번이었다.

---

<!-- tab: 최근 연구 비교 -->

## E.16 최근 연구 비교 (2025–2026)

**여기 모은 2025–2026년 연구는 대부분 MPPI 최적화기보다 rollout이 믿는 것을 고쳤다.** ==고친 것은 셋이다. 시작 상태, 동역학, 불확실성이 실제와 맞도록 했다.==
지연은 초기 상태 분포(CLIS-MPPI)나 되먹임 이득(Feedback-MPPI)으로 다룬다. 동역학 불일치는 이력 문맥(OptCar, Continual VND)이나 계수 갱신(FE-RLS)으로 줄인다.
불확실성은 보정 평가(DUCCT-MPPI)와 닫힌 형태 전파(접촉 최댓값)로 다룬다. 안전 필터 쪽은 MPPI 표본을 그대로 감시기로 쓰는 연구가 늘었다(표본 안전 필터, Exact-Safe MPPI).
travplan이 `mppi_plant_lag`로 얻은 교훈과 같은 방향이다. rollout이 plant의 지연을 몰라서 치명 실패가 났고, 알게 하자 줄었다(TP-0149·0150).

| 이름(연·발표) | 자리 | 입력·불확실성 | 방법의 핵심 | 최적화·학습 신호 | 로봇·실험 | 코드 | 절 |
|---|---|---|---|---|---|---|---|
| CLIS-MPPI (2026, CDC 2026) | MPPI 샘플링 | 실행 지연 분포 | 초기 상태 샘플, rollout 회귀 되먹임 이득 | MPPI | UR5e 팔 실물, 방법마다 5회 | 확인하지 못했다 | E.1 |
| Feedback-MPPI (2025, RA-L 2026) | MPPI 되먹임 | 없음 | rollout 미분으로 국소 이득, 풀이 사이를 메운다 | MPPI + 자동 미분 | 쿼드로터 실물, 4족은 시뮬 | 공개(JAX) | E.1 |
| ProxPI (2026) | MPPI prior | 학습 prior | prior를 샘플 평균이 아니라 근접 비용으로 | MPPI | 실물·시뮬 5로봇 | 확인하지 못했다 | B.5 |
| OT-MPC (2026) | MPPI 최적화기 | 없음 | 가중 평균 대신 엔트로피 최적 수송 | 비용만 | 시뮬뿐 | 없음 | E.11 |
| DRA-MPPI (2025, IROS 2025) | 확률 제약 | 보행자 예측 혼합 분포 | 몬테카를로 결합 충돌 확률 | MPPI | Jackal + 보행자 실물 | 확인하지 못했다 | C.2 |
| DR2-MPPI (2026-11, IEEE 투고) | 위험 비용 | 장애물 자세 표본 10개 | 경험 CVaR + Wasserstein 반경의 닫힌 형태 여유 | MPPI | 지상 차량·Crazyflie 시뮬 100회, Crazyflie 실물 5회 | 확인하지 못했다 | C.2 |
| 예측 오차로 조인 MPC (2026-11, ECC 2027 투고) | 제약 조임 | Koopman 예측 잔차 20개 | 잔차 2차 모멘트로 Markov 여유, 장애물 묶기 | 선형 MPC(QP) | Husky Gazebo 짝 300 seed, 접촉 30에서 4 | 확인하지 못했다 | C.2 |
| DUCCT-MPPI (2026, IROS 2026 투고) | 확률 제약, 보정 | 위치 추정 + 보행자 예측 | UT 튜브와 몬테카를로 위험, Brier 점수·로그 손실 | MPPI | TurtleBot3 시뮬 | 확인하지 못했다 | C.2 |
| Data-Driven Sampling SMPC (2024, ICRA 2025) | 확률 제약 | GP 잔차 | GP 잔차 위의 확률 제약을 MPPI로 | MPPI | 스키드 스티어 실물 | 확인하지 못했다 | E.10 |
| 접촉 최댓값 전파 (2026, ICRA 2027 투고) | 위험 비용 | 고도 σ | 바퀴 접촉 최댓값의 Clark 모멘트, 가우시안 CVaR | 해석 계산 + 보정 법칙 | 로버 고도 데이터 오프라인 | 공개 예정 | E.10 |
| HDVIO2.0 (2025, T-RO 2025) | 학습 동역학(추정) | 외력을 가우시안 상태로 | 물리 모델 + TCN 잔차를 VIO에 | 지도학습(힘 라벨 없음) | 쿼드로터 실물 | 공개(GPL-3.0) | E.3 |
| Continual VND (2026) | 학습 동역학 | 이력 0.4 s의 잠재 | 잠재 조건 잔차, 재생 버퍼 | 미분 가능 시뮬 정책 | 쿼드로터 실물 | 확인하지 못했다 | E.4 |
| OptCar (2026, CoRL 2026) | 학습 동역학 | 이력 약 5 s의 문맥 토큰 | 범용 모델을 한 차량에 특화 | 지도학습, 실제 + 합성 | 1/5 오프로드 차량 실물, 6 m/s | 프로젝트 페이지만 | E.4 |
| FE-RLS (2025, RA-L 투고) | 온라인 적응 | 스트리밍 주행 데이터 | 신경 ODE 기저의 계수를 RLS로 | 오프라인 기저 + RLS | Jackal 실물, 잔디·얼음 | 확인하지 못했다 | E.4 |
| Poisson 안전 함수 (2025) | 외부 안전 필터 | 점유 지도 | Poisson 방정식으로 h를 만든 CBF-QP | QP | Go2·G1 실물 | 확인하지 못했다 | C.4 |
| 표본 안전 필터 (2026) | 외부 안전 필터 | 없음 | 안전 표본이 없을 때만 백업, 시나리오 상한 | Stein 변분 MPC | 시뮬뿐 | 확인하지 못했다 | C.4 |
| Exact-Safe MPPI (2026, ACC 2027 투고) | MPPI 안의 안전 | 없음 | 정확한 최솟값과 δ-활성 CBF-QP | MPPI + 샘플별 QP | 이중 적분기 시뮬 | 공개 | C.4 |
| VF-MPPI (2026-10, arXiv) | MPPI 비용 | 고도 지도, 모르는 칸 없음 | 지도 cost 대신 RL 추종기의 가치 함수 | MPPI + PPO, 몬테카를로로 critic 보정 | BeamNG 64회 55→86 %, 시뮬뿐 | 확인하지 못했다 | E.1 |
| SpatialBEV (2026-10, CoRL 2026) | 동역학 모델 | BEV 기하·시각 특징 | 예측한 자리의 BEV 특징을 스텝마다 다시 읽는다 | LSTM 궤적 회귀 | ATV 실차 8–10 m/s, 오프라인 오차 −17.1 %, 평균 CTE는 개선 없음 | 확인하지 못했다 | E.4 |
| RACER (2026-10, arXiv) | 동역학 잔차 | 없음 | 명령 층 잔차, 시뮬 사전학습 + 실물 약 400 전이 저랭크 조정 | DIAL-MPC, MSE | Go2-W 실물 조건당 3회, 2.0 m/s 이상 0→3바퀴 | 확인하지 못했다 | E.4 |
| LLA-MPPI (2026-10, arXiv) | 동역학 선택 | 후보 시뮬레이터 묶음 | 창 안 예측 오차로 rollout 모델을 고른다 | MPPI, 사전 학습 없음 | Go2 시뮬 200회 25.5→97.5 %, 실물 시연 | 공개 예정 | E.4 |
| Laguerre-MPPI (2026, 프리프린트) | MPPI 샘플링 | 없음 | 제어열을 Laguerre 기저 계수로 뽑아 탐색 차원을 줄인다 | MPPI | 이중 적분기·진동자 시뮬 | 확인하지 못했다 | E.1 |
| SS-MPPI (2026, L4DC 2027 투고) | MPPI 샘플링 | 없음 | 탐색 공분산 = 되먹임 이득, 안정화 부분공간은 표본 없이 푼다 | MPPI + 국소 최소화 | 진자 시뮬, Genesis Go2 | 확인하지 못했다 | E.1 |
| 신뢰도 조절 안전 필터 (2026, 프리프린트) | 외부 안전 필터 | 정책 신뢰도(관측 재구성 오차) | 오토인코더 재구성 오차로 백업 CBF의 γ를 조절 | 백업 CBF | F1TENTH 시뮬 | 확인하지 못했다 | C.4 |
| 근시가 아닌 안전 필터 (2026, 프리프린트) | 외부 안전 필터 | 없음 | 학습한 개입 비용-to-go를 완화 제약으로, 누적 개입 −49.5 % | CBF-QP + 학습 가치 | 쿼드로터 단순 모델 시뮬 | 확인하지 못했다 | C.4 |
| AECP (2026, 프리프린트) | RL 정책의 안전 비용 | 보행자 예측 잔차(방향 있음) | 타원 conformal 영역 + 에피소드 CVaR로 Lagrange 벌점 조절 | PPO-Lagrangian + DtACI | CrowdNav류 시뮬, 실물 Mecanum 1대 | 확인하지 못했다 | C.5 |
| 도달-회피 CBVF (2026, 프리프린트) | 외부 안전 필터 | 예측 행동열(입자) | 지평 끝에 최악 안전 집합을 요구하는 도달-회피 가치 함수를 barrier로 | 학습 HJ 가치 + 확률 제약 필터 | 시뮬, 사람 1·5·10명 | 확인하지 못했다 | C.5 |
| CERT-Replan (2026, 프리프린트) | 재계획 트리거 | 장애물 예측 잔차(온라인 conformal) | 지평 위험 CVaR가 예산을 넘으면 계획 방식을 바꾼다 | MPC + 한 스텝 CVaR DPCBF | 시뮬, ROSbot 2 Pro(가상 장애물) | 확인하지 못했다 | C.5 |

### 공통점

1. **최적화기는 두고 rollout을 고친다.** CLIS-MPPI는 시작 상태를, OptCar·FE-RLS·Continual VND는 동역학을, 접촉 최댓값 전파는 비용을 바꾼다.
   MPPI의 가중 평균은 그대로 쓴다. travplan의 "`mppi.py`는 건드리지 않는다" 규칙과 맞는다. 예외도 있다. OT-MPC는 가중 평균 단계를 바꾼다.
   Feedback-MPPI와 CLIS-MPPI의 되먹임 이득은 실행 단계를, Exact-Safe MPPI의 샘플별 QP는 표본 자체를 바꾼다. 셋 다 rollout이 믿는 것은 그대로 둔다.
   Laguerre-MPPI는 표본 분포의 모양을 바꾼다. 가중 평균은 그대로라, travplan에서는 SMPPI처럼 잡음 생성만 바꾸는 하위 클래스가 된다.
   SS-MPPI는 표본마다 Gauss–Newton 단계를 풀어 잔차 꼴의 비용과 Jacobian이 필요하다.
2. **물리 모델 위에 작은 학습 몫을 얹는다.** HDVIO2.0과 Continual VND는 강체 물리에 잔차를 더한다. OptCar는 보정한 자전거 모델로 합성 데이터를 만든다.
   FE-RLS는 기저 3–8개의 계수만 바꾼다. 큰 블랙박스 동역학을 처음부터 배우는 연구는 없다.
3. **짧은 이력이 숨은 조건을 나른다.** OptCar는 약 5초, Continual VND는 0.4초 이력을 문맥으로 압축한다. FE-RLS는 스트리밍 RLS로 계수를 바꾼다.
   셋 다 배포 중에 신경망 가중치는 바꾸지 않는다.
4. **표본이 곧 안전 판정이다.** DRA-MPPI와 DUCCT-MPPI는 충돌 확률을 몬테카를로로 잰다. 표본 안전 필터는 "안전한 표본이 하나라도 있나"로 개입을 정한다.
   Exact-Safe MPPI는 표본마다 CBF-QP를 건다. 해석적 위험 모델 없이 rollout 수로 확률을 잰다.

### 차이점

1. **지연을 어디에 넣나.** 고전 기준선은 상태 예측기다. 계획 시작 상태를 이미 보낸 명령으로 명령이 걸릴 시각까지 굴린다.
   동역학 안에 넣는 쪽은 travplan `mppi_plant_lag`와 Continual VND(이력)다. 지연이 결정적일 때 정확하지만 흔들리는 지연은 잡지 못한다.
   시작 상태 분포에 넣는 쪽은 CLIS-MPPI다. 흔들림을 잡지만 rollout이 넓게 퍼져 보수적이 된다. 실행 뒤 되먹임으로 메우는 쪽은 Feedback-MPPI와 CLIS-MPPI의 이득이다.
   계산은 싸지만, 미분 이득(Feedback-MPPI)은 비평활 비용에서 의미를 잃는다.
2. **무엇으로 적응하나.** 문맥 전방 추론(OptCar, Continual VND)은 빠르고 안정적이지만 큰 사전학습이 필요하다. 계수 RLS(FE-RLS)는 사전 지식 없이 몇 초 안에
   적응하지만 기저 밖의 현상은 잡지 못한다. GP 잔차(Data-Driven Sampling SMPC, travplan MPC 문서 M.3.6)는 분산을 주지만 확장성이 걸림돌이다(E.9).
3. **불확실성을 믿나, 재나.** DRA-MPPI, Data-Driven Sampling SMPC, 접촉 최댓값 전파는 입력 σ가 맞다고 보고 전파만 정확히 한다. DUCCT-MPPI는 그 가정을
   Brier 점수와 로그 손실로 잰다. 접촉 최댓값 전파의 저자도 지도 σ가 실제 오차의 20–21%만 덮는다는 것을 보였다. σ가 틀리면 정확한 전파는 이득이 없다.
4. **안전을 어디서 거나.** 비용으로 거는 쪽(DRA-MPPI, DUCCT-MPPI의 벌점)은 보장이 없지만 매끄럽게 타협한다. 외부 필터(Poisson 안전 함수, 표본 안전 필터)는
   명목 제어기와 분리되고, 보장은 모델이 맞는 범위 안에서 성립한다. MPPI 안의 CBF(GS-MPPI, Exact-Safe MPPI)는 모든 rollout을 안전하게 만든다.
   GS-MPPI는 닫힌 형태라 싸지만 soft-min 합성에서 틈이 닫히고, Exact-Safe MPPI는 틈을 지키는 대신 표본마다 QP를 푼다.
5. **실물로 검증했나.** 바퀴 지상 로봇 실물은 OptCar, FE-RLS, DRA-MPPI, Data-Driven Sampling SMPC 넷뿐이다. CLIS-MPPI는 팔 5회, Feedback-MPPI·HDVIO2.0·Continual VND는
   쿼드로터다. DUCCT-MPPI, 표본 안전 필터, Exact-Safe MPPI, OT-MPC, 그리고 2026-11 전후의 Laguerre-MPPI, SS-MPPI, 두 안전 필터(신뢰도 조절, 근시가 아닌)는 시뮬레이션뿐이다.

### travplan에 주는 의미

**가져올 것.** 셋이다.
- **지연을 시작 상태로.** TP-0032의 L0 지연(PR #234, 미병합)은 Controller가 아직 모른다. 에피소드마다 0–3 스텝에서 뽑고 에피소드 안에서는 일정하다.
  알고 있는 명령 기록은 상태 예측기처럼 결정적으로 굴리고, 모르는 지연 스텝 수만 rollout마다 이산값으로 뽑는다. CLIS-MPPI의 가우시안 섭동은 지연이 매 스텝 흔들릴 때의 몫인데, 그런 지연은 지금 시뮬에 없다.
- **위험 보정.** 확률 제약(`chance.py`)이나 `SIGMA` 조임을 더 손보기 전에, 실행 스텝 위험이 실제 사건과 맞는지 잰다. `RiskCost`는 비용을 내므로 확률 출력부터 정의하고, 충돌이 드물어 근접 사건까지 센다.
- **표본 백업 감시.** 제동 꼬리를 붙인 MPPI 표본 중 치명 셀을 피해 정지할 수 있는 것이 없을 때만, 저장해 둔 안전한 정지열로 바꾼다. C.4 예측 안전 필터의 표본판이다.

**가져오지 않을 것.**
- Feedback-MPPI의 미분 이득. travplan 비용은 치명 셀과 이진 충돌이라 기울기가 거의 0이고, MPPI는 이미 매 주기 다시 푼다.
- MPPI 안의 CBF. Exact-Safe MPPI는 768 rollout × 40스텝마다 QP를 풀어야 해서 PyTorch MPPI 예산 밖이다. GS-MPPI는 닫힌 형태라 한꺼번에 계산되지만, 치명 셀이 많은 TravMap에서는 soft-min 합성이 좁은 틈을 닫는다. CBF는 Poisson $h$ 하나를 Controller 뒤에 붙이는 쪽으로 간다.
- OptCar식 대규모 사전학습. plant 식이 정확한 L0·L1 벤치마크에서는 필요 없다. Isaac Sim이나 실물 로그가 생기면 다시 본다.
- SS-MPPI의 부분공간 분할. 계산 블록이 잔차 꼴 비용의 Jacobian과 DARE 종단 가중을 요구하는데, travplan의 치명·이진 `CostTerm`에는 없다. 운동학 plant는 "작은 탐색이 폐루프를 불안정하게 한다"는 조건($\rho(A) > 1$)에도 들지 않는다. Laguerre-MPPI는 표본을 줄여야 하는 Orin 판에서 다시 본다.

**시도 순서(TP 후보).**
1. **지연 실패의 출처 가리기.** TP-0170보다 먼저 `--latency 0 0 3`(제어 지연만) 스모크 한 판을 돌려, `--latency 2 2 3`의 치명 3/12가 제어 지연에서 오는지 본다. PR #234가 병합돼야 main에서 돌릴 수 있다.
2. **지연을 아는 MPPI.** TP-0170에 붙인다. 명령 기록을 결정적으로 굴리는 상태 예측기 판과, 지연 스텝 수를 rollout마다 0–3에서 뽑는 혼합 판을 `mppi`와 2층 짝 비교한다. 판정은 치명 수와 짝 비교 성공이다. 매 스텝 흔들리는 지연(CLIS-MPPI의 자리)은 시뮬 기능을 더한 뒤의 일이다.
3. **위험 보정 지표.** 실행 스텝에서 보행자와 겹치는 표본의 가중 비율을 `RiskCost`의 확률 출력으로 정의하고, `chance.py`의 z 값은 꼬리 확률로 바꿔 에피소드 로그에 남긴다. TP-0154 묶음에서 간격 문턱 아래의 근접 사건까지 세어 신뢰도 도표를 그린다. 충돌 8건의 원인은 이미 갈렸으므로(TP-0160·0162), 묻는 것은 레벨 0 도달 감소(116에서 107/120)가 과소신 멈춤인가이다.
4. **표본 백업 감시.** rollout마다 제동 꼬리를 붙여 "정지 가능한 안전 표본 수"를 스텝마다 기록하고, 0일 때만 저장한 안전 정지열을 쓰는 선택 옵션을 plant 레벨 3에서 짝 비교한다. 치명이 줄고 시간 초과(TP-0151)가 늘지 않아야 한다.
5. **접촉 최댓값 σ 전파.** 바퀴 접촉 높이를 Clark 접기로 계산한 pitch CVaR `CostTerm`. 그 전에 L1 `SIGMA`가 실제 고도 오차를 얼마나 덮는지(지도 품질 지표)를 잰다.

---

<!-- tab: 작업 기록 -->

## E.15 DreamWaQ 비공식 구현 넷 — 작동하는 문맥 z는 없었고, 바퀴-다리 M20 정책은 z 없이도 계단을 오른다 (TP-0155)

**한 줄로.** ==코드를 읽은 비공식 구현 넷에서 문맥 z가 작동하는 구현을 하나도 찾지 못했다.== 넷 가운데 DreamWaQ식 가중치를 싣는 유일한 저장소(yusongmin1,
바퀴-다리 Lynx M20)의 정책은 MuJoCo에서 20 cm 계단 10단을 오르내린다. 그런데 z를 0이나 큰 잡음으로, 속도 추정을 0이나 참값으로
바꿔도 결과가 같다. 평지에서는 다리를 거의 고정한 채 바퀴로 구른다. Walk These Ways Go2 정책은 MuJoCo에서 넘어지지 않는다. 다만 속도 추종이
관절 수동 감쇠 하나에 따라 명령의 약 40%와 약 100% 사이를 오간다. 코드 분석은 F.6.1에 있다.

![TP-0155 실측 요약](assets/figs/tp0155_dreamwaq_checks.webp)
*그림 — TP-0155 실측 요약. (a) M20 체크포인트의 actor 첫 층 열 노름이다. z 입력 열은 관측 입력 열의 약 1/200이다. (b) 평지 전진 1.0 m/s 명령에서 z나 속도 추정을 지운 다섯 변형의 실측 속도(측정 1)다. 계단도 다섯 변형 모두 통과했다. (c) Walk These Ways Go2 정책의 명령 대비 실측 전진 속도를 관절 감쇠, frictionloss, Kd 설정별로 그렸다. 그림은 `python -m scripts.make_evidence_figures --only tp0155`로 다시 만든다.*

### 무엇을 했나

학습 없이 아래 여덟 가지를 CPU에서 했다(2026-10-06). 학습하지 않은 이유는 '정직하게 적어 둘 것' 1에 있다.
sim2sim은 학습에 쓰지 않은 다른 시뮬레이터에서 정책을 돌려 보는 검증이다. ONNX는 신경망 교환 형식이고, MJCF는 MuJoCo의 XML 로봇 모델 형식이다.

| 점검 | 대상 | 방법 |
|---|---|---|
| 모듈 점검 | 넷 모두 | Isaac Gym을 스텁으로 바꾸고 저장소 모듈을 그대로 import했다. 차원, 파라미터 수, 손실, 기울기 경로를 쟀다 |
| 러너 실행 | go2_dreamwaq, yusongmin1 | 실제 러너의 `learn()`을 돌렸다. go2_dreamwaq는 무작위 스텁 환경(64 env, 2반복), yusongmin1은 버퍼 의미를 옮긴 모의 환경(1반복)이다 |
| PPO 갱신 한 번 | walk-these-ways-go2, yusongmin1, wanghg1992 | 합성 롤아웃으로 `update()`를 돌렸다. wanghg1992는 옵티마이저 스텝을 끈 건식 실행이다 |
| 합성 붕괴 점검 | go2_dreamwaq | CENet 클래스와 `update()`를 고치지 않고, 숨은 요인이 있는 합성 데이터에 돌렸다 |
| 가중치 감식 | yusongmin1, walk-these-ways-go2 | 체크포인트의 행·열 노름, ONNX 그래프, TorchScript 동일성 |
| TensorBoard 판독 | yusongmin1 | 동봉 기록 19,153반복 |
| MuJoCo sim2sim | yusongmin1, walk-these-ways-go2 | M20은 저장소의 MJCF와 ONNX, Go2는 mujoco_menagerie의 unitree_go2와 직접 만든 하네스 |
| 실물 로그 재생 | walk-these-ways-go2 | 동봉된 실물 로그 452스텝을 동봉 정책으로 다시 계산했다 |

MuJoCo 하네스는 저장소마다 두 번 독립으로 만들어 쟀다. 두 측정이 다른 곳은 둘 다 적는다.

### 결과 ① M20 정책(yusongmin1)의 MuJoCo sim2sim

M20 정책은 평지와 계단에서 넘어지지 않았고, z와 속도 추정을 지워도 결과가 같았다.

**평지 명령 추종.** 9 s 중 4–9 s 평균이고, 체크포인트의 평균 경로 기준이다. ONNX 표본 경로도 0.005 안에서 같았다. 낙상은 없었고, 기울기는 최대 5.1°,
기저 높이는 0.486–0.527 m였다.

| 명령 | 측정 1 | 측정 2 |
|---|---|---|
| 전진 0.3 m/s | 0.317 | 0.319 |
| 전진 0.6 m/s | 0.611 | 0.611 |
| 전진 1.0 m/s | 0.963 | 0.971 |
| 전진 1.2 m/s | 1.146 | 1.149 |
| 후진 0.5 m/s | −0.488 | −0.489 |
| 측면 0.3 m/s | 0.271 | 0.268 |
| 요 0.5 rad/s | 0.494 | 0.487 |
| 영명령(크리프) | 0.040 | 0.039 |

영명령에서 몸체가 0.04 m/s로 미끄러지고 바퀴가 천천히 돈다. 저장소 이슈 #4와 같은 증상이다.

**계단.** 저장소 장면(20 cm × 30 cm 계단 10단, 2.0 m 높이 층계참, 내려가는 계단 10단)이다. 층계참 도달은 기저 높이 2.4 m 이상,
하강 완료는 x 9.6 m 이상으로 쟀다. 측정 1은 5번 모두, 측정 2는 6번 모두 넘어지지 않고 오르내렸다.

| 실행 | 성공 | 층계참 도달 | 하강 완료 | 최대 기울기 |
|---|---|---|---|---|
| 측정 1, 전진 0.5 m/s(표본 seed 0–2, 평균) | 4/4 | 11.38–11.48 s | 20.86–21.10 s | 24.5–25.2° |
| 측정 1, 전진 1.0 m/s(표본) | 1/1 | 6.68 s | 11.94 s | — |
| 측정 2, 전진 0.5 m/s(표본 seed 0–2, 평균) | 4/4 | 10.58–10.70 s | 20.06–20.26 s | 24.3–24.9° |
| 측정 2, 전진 1.0 m/s | 2/2 | 5.82–5.84 s | 10.9 s | — |

최대 기저 높이는 모두 2.51 m였고, 0.5 m/s 명령에서 오르는 동안의 전진 속도는 0.506–0.514 m/s였다. 측정 2가 약 0.8 s 빨랐고, 원인은 확인하지 못했다.

**z와 속도 추정을 지워도 같다.** ==z를 0이나 큰 잡음으로, 속도 추정을 0이나 참값으로 바꿔도 어느 시험에서도 결과가 달라지지 않았다.==
평균 정책에서 그 입력만 바꿨다. 변형은 기준, z = 0, z = 3·N(0, 1), 속도 추정 = 0, 속도 추정 = 참값의 다섯이다.

| 시험 | 측정 1 | 측정 2 |
|---|---|---|
| 평지 전진 1.0 m/s | 0.962–0.970 | 0.969–0.977 |
| 계단 전진 0.5 m/s | 다섯 모두 층계참과 하강 완료 | 다섯 모두 층계참과 하강 완료 |
| 바닥 마찰 0.3 | 0.96–0.99(0.2와 함께) | 0.960–0.966 |
| 바닥 마찰 0.2 | 위와 같음 | 0.971–0.995 |
| 측면 0.8 m/s 밀기 | 측면 속도 최대 0.81, RMS 0.128–0.129(변형 셋) | 4 s에 밀기. 최대 0.81–0.82, 2 s RMS 0.160–0.162 |

**다리와 바퀴를 언제 쓰나.** 평지에서는 다리를 거의 고정하고 바퀴로 구른다. 계단에서만 다리를 쓴다.

| 구간 | 다리 관절 속도 평균 | 바퀴 |
|---|---|---|
| 평지 전진 1.0 m/s | 0.02 rad/s | −10.8 rad/s. 반지름 0.09 m로 0.97 m/s, 순수 구름이다 |
| 계단 오르기 | 1.52 rad/s, 기본 자세에서 최대 1.32 rad | — |

**속도 추정과 확률 잠재.** 속도 추정의 RMSE는 평지 혼합 명령에서 x·y·z 각각 0.117·0.059·0.054 m/s였다(측정 2는 0.126·0.063·0.052).
x에는 −0.065 m/s의 편향이 있었다. 계단에서는 0.178·0.283·0.280(측정 2는 0.173·0.286·0.273)이었다. 정상 주행 내내 속도 로그분산은 하한 −5에 붙어 있었고,
z의 평균은 절댓값 0.021 이하, 로그분산은 0.018 이하였다. 사후분포가 사전분포 N(0, I)와 같다는 뜻이다. ONNX 표본 경로의 행동 잡음은 정상 주행에서
관절마다 표준편차 0.02 이하였다. 그러나 배포 스크립트처럼 관절각 0, 높이 1 m에서 떨어뜨린 직후의 첫 정책 스텝(0.04 s)에서는 속도 로그분산이 +2.8까지
올랐다. 이때 행동 표준편차는 바퀴 0.44, 다리 0.13으로 수십 배 커졌다. 0.06 s부터는 정상으로 돌아왔다.

### 결과 ② Walk These Ways Go2 정책의 MuJoCo sim2sim과 실물 로그 재생

**넘어지지 않는다.** 저장소의 runs/pretrain-go2 정책은 trot 0–2.0 m/s, pronk·bound·pace 0.5 m/s, 30 ms 지연을 더한 trot 1.0 m/s에서 모두 넘어지지 않았다.
좌우 표류는 0.03 m/s, 요 표류는 0.06 rad/s 이하였다. 두 측정이 같은 값을 냈다.

**추종은 관절 수동 감쇠에 민감하다.** trot 명령에 대한 전진 속도(m/s)다. 관절 감쇠와 frictionloss(관절 건마찰)는 Menagerie MJCF의 관절 기본값이고,
Kd는 PD의 속도 이득이다. 비율은 명령 1.0–2.0 m/s에서 실측을 명령으로 나눈 평균이다.

| 관절 감쇠 · frictionloss · Kd | 0.5 | 1.0 | 1.5 | 2.0 | 비율 |
|---|---|---|---|---|---|
| 2.0 · 0.2 · 0.5(Menagerie 기본) | 0.20 | 0.40 | 0.60 | 0.77 | 약 40% |
| 2.0 · 0 · 0.5 | 0.22 | 0.42 | 0.62 | 0.79 | 약 41% |
| 1.0 · 0.1 · 0.5 | 0.31 | 0.59 | 0.88 | 1.13 | 약 58% |
| 0 · 0.2 · 0.5 | 0.53 | 1.00 | 1.48 | 1.90 | 약 98% |
| 0 · 0 · 0.5 | 0.56 | 1.03 | 1.52 | 1.94 | 약 100% |
| 0 · 0 · 0.8 | 0.46 | 0.85 | 1.25 | 1.61 | 약 83% |

==추종을 약 40%에서 약 100%로 바꾸는 변수는 Menagerie Go2의 관절 수동 감쇠(2.0 N·m·s/rad)다.== 이 항은 학습(액추에이터 망)에도 배포 PD 명령에도 없다. 학습이 Kp·Kd를
무작위화하지 않으므로, 정책이 감쇠 변화에 약한 것은 예상과 맞다. 그래서 이 실험은 '액추에이터 망으로 학습하고 PD로 배포한다'는 불일치를
따로 떼어 보지 못한다. 그 불일치에 가장 가까운 대리 실험은 수동 감쇠 0에서 Kd 0.5와 0.8을 비교한 것이고, 차이는 약 17%다.
저장소 이슈 #25(실물 미끄러짐과 표류)와의 인과는 확인하지 못했다. 원본 Go1 정책도 Go2 모델 위에서 걷는다(기본값, 1.0 m/s 명령에 0.40).
`scripts/tmp`의 정책은 모든 명령에서 0.00 m/s로 서 있다. 물리 200 Hz, 30 ms 지연, 배포 순서의 걸음 시계는 결과를 바꾸지 않았다.

**실물 로그 재생.** 동봉된 실물 로그(452스텝, 9.0 s, 제자리 pronk 444스텝과 bound 8스텝)를 runs/pretrain-go2 정책에 다시 넣었다.
기록된 latent는 5.8e-6, 행동은 3.3e-6 안에서 재현됐다. 실물에 올라간 것이 바로 이 체크포인트다. `scripts/tmp` 정책과 원본 Go1 정책은 오차 3.6–6.8로
재현하지 못한다. 학습에 쓴 Go1 구동기 망을 위치 오차 $e$와 관절 속도 $v$로 프로브하면 최소제곱 맞춤이 $\tau = -19.29\,e - 0.817\,v + 0.024$다. Kp 약 19, 감쇠 약 0.8 N·m·s/rad처럼 동작한다.

**2차원 '마찰' 추정은 물리량이 아니다.** 실물 로그 9 s 동안 비정규화한 마찰 추정은 −0.05에서 2.29 사이를 오갔다(평균 0.65).
반발은 음수까지 내려갔다(−0.33에서 0.09). 학습 범위는 마찰 0.1–3.0, 반발 0–0.4다. MuJoCo에서는 바닥이 같아도 걸음새에 따라 값이 바뀐다.

| 설정 | trot | pronk | bound | pace |
|---|---|---|---|---|
| Menagerie 기본(감쇠 2.0) | 2.01 | 1.03 | 2.11 | 0.36 |
| 감쇠 0, frictionloss 0 | 1.77 | 0.35 | 2.30 | 1.82 |

순위까지 뒤집힌다. 시뮬 안에서도 이 목표는 로봇 형상(발 포함)의 마찰계수이고 지형 마찰(1.0)과 결합되므로, MuJoCo 발 마찰 0.8과 같은 척도가 아니다.
그래도 같은 바닥에서 걸음새와 감쇠에 따라 값이 크게 바뀐다는 결론은 그대로다. TravMap의 지면 성질 채널이나 σ 게이트 입력으로 쓸 수 없다.

### 결과 ③ 문맥 z의 붕괴

**선형-가우시안 근사의 규칙.** 복원 MSE를 차원 평균으로, KL(Kullback–Leibler)을 차원 합으로 더하면 요인 k는 다음 조건에서만 z에 실린다.

$$ \beta < 2\lambda_k $$

$\lambda_k$는 요인 k가 복원 목표 한 차원에 평균으로 더하는 분산이다. 관측을 분산 1로 정규화하면 $\lambda_k \le 1$이므로, β가 2 이상이면 이 근사에서는
어떤 요인도 실리지 않는다. 규칙은 독립 요인마다 따로 적용된다. 율-왜곡 이론에서 가우시안이 가장 불리한 분포이므로, 드물고 꼬리가 두꺼운 요인은
원리상 2λ보다 큰 β에서도 실릴 수 있다. go2_dreamwaq의 β 일정에서는 70회 갱신 뒤 β가 2를 넘고, Go2 5,000반복의 98.6%가 그 구간이다.

**규칙의 시험.** go2_dreamwaq의 CENet 클래스와 `update()`를 고치지 않고, 2차원 숨은 요인을 선형으로 45차원에 펴고 잡음을 더한 데이터에 돌렸다.
요인의 몫은 $\lambda = 0.173, 0.227$이라 예측 문턱은 0.347, 0.453이다. 로코모션 데이터가 아니다.

| 설정 | KL(nats) | 활성 차원 | 복원 MSE | z를 사전분포 표본으로 바꾼 복원 |
|---|---|---|---|---|
| 저장소 일정(β 1에서 4로) | 0.0001 | 0/16 | 0.669 | 0.669 |
| β 1 고정 | 0.0003 | 0/16 | 0.669 | — |
| β 0.680 고정 | 0.0003 | 0/16 | 0.669 | 0.669 |
| β 0.272 고정 | 0.25 | 1/16 | 0.587 | 0.744 |
| β 0.022(이식본의 평균 KL β 0.35를 합 KL로 바꾼 값) | 2.90 | 2/16 | 0.322 | 1.041 |

z가 붕괴하면 디코더가 z를 쓰지 않으므로, z를 사전분포 표본으로 바꿔도 복원이 같다. 붕괴했을 때는 속도 추정 헤드가 숨은 요인의 일부를 대신
실었다(속도 MSE 0.019 대 0.001). 이진 요인으로 바꿔도 저장소 일정에서는 0/16이었다. 규칙대로 β 0.272에서는 실렸고 0.680에서는 붕괴했다.

**체크포인트와 기록.**

| 근거 | 수치 | 성격 |
|---|---|---|
| yusongmin1 main 체크포인트(18,000반복) | z 평균·로그분산 헤드 행 노름 0.0006–0.0016, 편향 0.0005 이하 | 직접 감식 |
| 같은 체크포인트의 actor 첫 층 | 열 노름: 속도 추정 0.72, z 0.047, 명령 9.7, 각속도 11.6, 중력 13.2, 관절 9.9–10.0 | 직접 감식 |
| yusongmin1 `highplatform` 체크포인트(14,000반복) | z 헤드 0.0009 이하, z 열 0.062 대 관측 열 7.5 | 직접 감식 |
| yusongmin1 TensorBoard | KL 0.0646(반복 0), 0.00114(10), 5.0e-5(1,000), 1.65e-4(18,000) | 동봉 기록 |
| 1sznkaveesh/DreamWaQ(go2_dreamwaq 코드로 학습) | 500반복 KL 0.037 nats, 활성 0/16, 사후 σ 평균 0.9996, z를 0으로 고정해도 행동 변화 약 4% | 제3자 보고 |
| go2_dreamwaq Isaac Lab 이식본 | 평균 KL β 1에서 붕괴(약 300반복), β 0.35 기본값에서 두 번 중 한 번 재발 | 코드 주석, 근거 로그 없음 |

yusongmin1의 기록에서 보상은 반복 0의 0.08에서 18,000반복 54.1로 올랐고, 지형 레벨은 최고 6.15/9였다. 같은 기간 KL은 반복 100 이후 95%가
0.0005 아래였다. 1sznkaveesh/DreamWaQ도 보상(1.84에서 13.59)과 지형 레벨(0에서 6.22)은 올랐다고 보고한다. 붕괴는 보상 곡선에 보이지 않는다.

### 결과 ④ PPO 갱신 때의 재표집

롤아웃 때 뽑은 z와 속도 표본을 저장하지 않으면, 같은 가중치에서도 PPO 확률 비율이 흔들린다. 가중치를 고정하고 표본만 다시 뽑아 쟀다.
적응 학습률은 KL이 0.02(목표 0.01의 두 배)를 넘으면 학습률을 1.5로 나눈다.

| 저장소 | 상태 | 클립 범위 밖 비율 | 적응 학습률이 보는 KL |
|---|---|---|---|
| wanghg1992 | 초기화(초기화 5종) | 75–80% | 0.26–0.33 |
| wanghg1992 | 사후 표준편차 0.3 흉내 | 33–41% | 0.025–0.034 |
| wanghg1992 | 사후 표준편차 0.1 흉내 | 3.4% | 0.0039 |
| yusongmin1 | 무작위 초기화(seed 0–2) | 35–42% | 0.026–0.035 |
| yusongmin1 | 학습된 가중치, MuJoCo 입력 2,850스텝 | 0.04% 이하 | 0.00086 |

잠재를 결정적으로 두면 비율은 정확히 1이다. wanghg1992에서 학습률은 5e-4에서 미니배치마다 1.5로 나뉘어, 첫 반복의 10번째 미니배치에서 하한 1e-5에
닿는다(계산). 사후 표준편차가 0.3 이상인 동안 하한에 머문다. yusongmin1의 동봉 기록에서도 학습률이 반복 0에서 하한 1e-5였고, 10반복에 6.6e-3까지
오른 뒤 10,000–18,000반복의 30%를 하한에서 보냈다. 이 기록과 재표집의 인과는 학습 없이 확인하지 못했다.

### 결과 ⑤ 모듈 점검에서 확인한 것

모듈을 직접 돌려 F.6.1의 코드 분석 가운데 아래 항목을 확인했다.

| 저장소 | 확인한 것 |
|---|---|
| go2_dreamwaq | CENet 57,456 파라미터, actor 입력 64, critic 입력 238. 같은 입력을 두 번 넣으면 z가 다르다(표본). AdaBoot에서 참 속도를 받은 env 비율은 스텝마다 0 또는 1뿐이다. critic의 속도 칸은 모든 스텝에서 actor와 같다. GAE에 넘긴 값은 마지막 스텝의 step 이전 critic 관측이다. EstimatorNet 러너의 라벨은 24스텝 모두 같다. 리셋 직후 이력에 이전 에피소드 4프레임이 남는다 |
| go2_dreamwaq | 발밑 지형 조회는 yaw 90°에서 네 발 중 둘, 180°에서 넷 모두 틀린다. yaw를 고르게 뽑은 2,000자세에서 조회 위치 오차는 평균 0.30 m였고, 디딤면 0.31 m 계단에서 발의 56.1%가 엉뚱한 높이를 읽었다 |
| go2_dreamwaq | 가장 어려운 지형 행은 경사 12.2°, 계단 0.124 m로 원본 legged_gym(19.8°, 0.212 m)보다 낮다. Base 대조군의 절대 높이 보상은 바르게 선 로봇에도 평균 0.036, 최대 1.166의 벌점을 준다. 스텝 보상으로 최대 −0.023이고 추종 보상의 최대 +0.03과 맞먹는다(지형 생성기는 다시 구현해 계산했다) |
| yusongmin1 | 체크포인트가 저장소 클래스에 strict로 실린다(570,816 파라미터). ONNX 상수 20개가 체크포인트와 같고, 배치 2에서 실패한다. KL 항의 입력 형태가 [B]와 [B, B]다. 모의 환경 학습 한 번에서 저장된 속도 라벨만 다음 스텝 값이었다 |
| wanghg1992 | 930,476 파라미터이고 PPO 옵티마이저가 VAE 446,227개를 함께 갱신한다. 복원 손실의 기울기는 속도 헤드에 0.0이다. 설정대로 만든 지형 100타일이 모두 ±5 cm 요철이고, SciPy 1.15.3에서는 지형 생성이 NotImplementedError로 멈춘다 |
| walk-these-ways-go2 | 추정기 571,010, actor 1,242,508, critic 1,241,089 파라미터. 정책 손실의 기울기가 추정기에 닿고, 적응 학습률은 PPO 학습률만 바꾼다. `scripts/tmp` 가중치는 초기화 분포 그대로다(첫 층 표준편차 0.0128 대 기본 초기화 0.0126) |

### 정직하게 적어 둘 것

1. ==학습은 하지 않았다.== Isaac Gym이 설치되어 있지 않다. 학습 동역학에 대한 주장(KL 추이, 학습률 하한)은 동봉 TensorBoard 기록, 정적 분석,
   초기화 상태의 측정에 근거한다.
2. MuJoCo는 이 정책들을 학습한 시뮬레이터가 아니다(Isaac Gym, PhysX). sim2sim 수치는 다른 물리 엔진에서의 거동이고 실물 성능을 말하지 않는다.
   M20의 MJCF는 저장소 것이지만 URDF와 다르다. 다리 관절 12개의 범위 부호가 뒤집혀 있고 링크 질량도 다르다.
3. MuJoCo 수치는 장면마다 seed 하나다. ONNX 표본 경로만 seed 0–2를 돌렸다.
4. Walk These Ways 하네스는 직접 만들었다. 저장소에 sim2sim이 없다(이슈 #26). Menagerie Go2의 관절 감쇠 2.0과 frictionloss 0.2가 실물 Go2에
   가까운지는 확인하지 못했다. 그래서 '약 40%'를 실물의 추종률로 읽을 수 없다.
5. 제3자 수치(1sznkaveesh/DreamWaQ, Isaac Lab 이식본의 주석과 README, 저장소 이슈의 실물 거동)는 보고이고 재현하지 않았다.
6. 라이선스 때문에 제3자 코드와 가중치를 travplan에 커밋하지 않았다. yusongmin1과 wanghg1992에는 라이선스가 없고, go2_dreamwaq는 폴더마다 다르다.
7. 감쇠 분기가 실물에서 어떻게 동작하는지는 명령이 끊겼을 때 Go2 펌웨어가 무엇을 하는지에 달렸다. 실물이 없어 확인하지 못했다.

### 재현

하네스와 점검 스크립트는 travplan 저장소에 넣지 않았다. 라이선스가 없는 저장소의 코드와 가중치를 불러 쓰기 때문이다. 다시 하려면 아래 설정으로
같은 하네스를 만든다. 대상 커밋은 go2_dreamwaq 8f287e4, walk-these-ways-go2 d003207, yusongmin1 27ef380, wanghg1992 a27fd94다.

**M20(yusongmin1).** 저장소의 M20 MJCF와 계단 장면(위 표의 계단, 25–55 cm 상자 7개)을 쓰고, 평지 시험은 바닥만 남긴 장면을 쓴다. 물리는 5 ms,
정책은 50 Hz다. PD는 학습과 같다(다리 Kp 80·Kd 2와 위치 배율 0.25, 바퀴 Kd 0.6과 속도 배율 5). 관측은 57차원 6프레임(342차원)이다.
배포 스크립트처럼 관절각 0, 높이 1 m에서 떨어뜨리며 시작하고, 첫 네 서브스텝은 관절 상태 0으로 PD를 돈다. ONNX(onnxruntime CPU)의 표본 경로와
체크포인트의 평균 경로를 둘 다 돌린다. 절제는 평균 정책에서 z나 속도 입력만 바꾸고, 마찰 시험은 바닥 마찰을 0.3과 0.2로, 밀기 시험은 4 s에
측면 0.8 m/s를 더한다.

**Walk These Ways Go2.** mujoco_menagerie의 unitree_go2(커밋 f054586a)와 MuJoCo 3.14를 쓴다. 물리 1 kHz, 관절 PD Kp 20·Kd 0.5(실물 배포가 보내는 이득)를
ctrlrange로 자르고, 정책은 50 Hz다. 관측은 70차원과 30스텝 이력을 다시 만들고, 걸음 시계는 Walk These Ways의 식(주파수와 위상 셋)을 따른다.
관절은 이름으로 짝짓는다. 학습처럼 0.2 m/s 이하 명령은 0으로 둔다. 1 s 정지 뒤 10 s 명령을 주고 마지막 5 s를 평균한다. 감쇠와 frictionloss는
MJCF의 관절 기본값을 바꿔 시험한다. 실물 로그 재생은 저장소의 logs/example_experiment 아래 log.pkl을 runs/pretrain-go2의 두 TorchScript에 넣어
기록된 latent·행동과 비교한다.

**CPU 점검.** 각 저장소 모듈을 Isaac Gym 스텁과 함께 import한다(PyTorch CPU). PPO 재표집 측정은 가중치를 고정하고 배치 4,096에서 표본만 다시 뽑아
확률 비율과 KL을 잰다.

## E.14 Playground의 MPOT Planner — Dijkstra와 같은 도달률, 매끄러운 경로, 국소 최솟값 하나 (TP-0136)

**한 줄로.** ==MPOT의 Sinkhorn Step(E.11)을 브라우저에 옮겨 **Planner** 자리에 놓았다.== 경로 16개를 함께 옮겨 가장 싼 것을 고른다.
기본 인식에서 Dijkstra(Guidance)와 같은 20/20이다. 연석 레벨 2에서는 경로가 매끄러워 더 빨리 도착한다.
레벨 3의 좁은 경사로(1.1 m)에서는 국소 최솟값에 갇혀 한 번(seed 0) 시간 초과가 났다.
TP-0130이 Controller 자리에서 "같은 예산의 MPPI를 넘지 못한다"고 본 것과 다른 질문이다. 전역 경로에서는 OT 최적화가 Dijkstra와 비슷하게 돌고, 국소성의 대가가 보인다.

### 무엇을 만들었나(`docs/playground/js/mpot.js`)

| 단계 | 원본(`mpot/ot/sinkhorn_step.py`) | 여기 |
|---|---|---|
| 상태 | 웨이포인트의 위치·속도(4D), GP 등속 prior | 위치(2D), 이웃과의 2차 차분 + 길이 |
| 방향 | 무작위 회전한 정다면체 꼭짓점(cube·orthoplex·simplex) | 무작위 회전한 orthoplex(직교 4방향) |
| 비용 | probe 점의 충돌·GP 비용 평균 | probe 5개의 칸 가중치(1 + 4·cost + 0.5·σ, 치명 20) + 매끄러움 평균 |
| OT | `scale_cost_matrix` 뒤 균등 주변분포 엔트로피 OT(ε ≈ 0.01), Sinkhorn | 같다(로그 영역, 25회) |
| 갱신 | barycentric projection, 시작·목표 고정 | 같다 |
| 반경 | `step_radius`·`probe_radius`에 (1 − ε) 일정 | 0.3·0.6 m에서 반복마다 3%씩 줄인다 |
| 입자 | 목표당 33개, 웨이포인트 64개 | 16개, 40개. 재계획은 이전 입자에서 20회 |

### 결과(Playground, 스워브 + MPPI)

| 설정 | Guidance | MPOT |
|---|---|---|
| 원형 시야, 6 지형 × seed 0–1 | 12/12 | 12/12 |
| 기본 인식(가림 + 상한 + prior), 4 지형 × seed 0–4 | 20/20 | 20/20 |
| curb_ramp 레벨 2, seed 0–2 | 24.1 · 24.0 · 22.2 s | **21.9 · 17.2 · 16.7 s** |
| curb_ramp 레벨 3, seed 0–2 | 27.6 · 28.0 · 24.3 s | **시간 초과** · 28.8 · 25.7 s |
| 계획 시간(데스크톱) | 5 ms | 처음 83 ms, 재계획 26 ms |

레벨 3 seed 0에서는 이렇게 갇혔다. 입자는 아직 못 본 칸(cost 0.5)을 지나 목표로 곧게 간다. 연석이 보이면 연석 앞에 모이고, 경사로 쪽으로 넘어갈 비용 언덕을 넘지 못한다.
Dijkstra는 같은 지도에서 전역 최단을 내므로 경사로를 찾는다. ==균등 주변분포의 OT는 걸음 방향을 고르게 쓰게 할 뿐, 입자가 닿는 범위는 시작 굽힘(진폭 1.2 m)과 걸음 반경이 정한다.==

### 정직하게 적어 둘 것

- 상태에 속도가 없어 원본의 GP prior와 다르다. 매끄러움은 2차 차분으로만 준다.
- 반경 감쇠, 입자·웨이포인트 수, 비용 가중치는 이 페이지에 맞춘 값이다. 원본의 하이퍼파라미터를 그대로 쓰지 않았다.
- 파이썬 벤치마크에는 넣지 않았다. 결과는 JS 재구성 지형에서 낸 것이다.

## E.13 Playground 휴머노이드와 GR00T 분리형 WBC — 위에 앉은 MPPI는 하체 지연을 알아야 한다 (TP-0135)

**한 줄로.** ==Playground에 G1급 휴머노이드를 넣었다. 걷기는 GR00T 분리형 WBC(F.8)의 닫힌 루프 거동을 본뜬다.== 그 위의 MPPI가 하체의 추종 지연을 모르면
예측과 실제가 어긋나 포트홀 둘레로 들어간다. 롤아웃에 같은 지연과 서기 전환을 넣으면 시나리오 5개 × seed 10번 주행이 6번 → **10번** 도달로 바뀐다.

### 무엇을 만들었나

- **휴머노이드(`docs/playground/js/robots.js`).**
  - 명령 한계 0.5 m/s·0.5 rad/s, 걸음 1.5 Hz, 골반 0.74 m(이상 GR00T 기본값).
  - 턱 15 cm·경사 20°(대표값), 시간 한계 90 s.
  - 몸통은 곧게 선다. 머리 센서는 지형 기울기가 아니라 걸음새 흔들림만 탄다(`rpy_cmd = 0`).
- **하체 정책 근사(`wbcTrack`).** 명령 크기 < 0.05면 서기, 아니면 1차 지연(시정수 0.4 s, **가정**)으로 명령을 따른다. 서 있는 동안 걸음 시계도 멈춘다.
- **발 디딤(`footTouchdowns`).**
  - 걸음 시계가 반 주기를 넘을 때 발이 닿는다. 위치는 엉덩이 + Raibert 보정이다.
  - 디딘 칸이 경사 30° 또는 턱 한계를 넘으면 '나쁜 디딤'으로 센다. 사족 보행은 트롯 대각선 쌍으로 같은 기록을 남긴다.
  - 실패 판정은 바꾸지 않았다.
- **머리 LiDAR.** G1은 Livox MID-360(수직 −7°~+52°)을 머리에 뒤집어 단다. 그래서 L1 간이의 수직 시야를 −52°~+7°, 높이 1.2 m로 뒀다.
- **WBC를 아는 MPPI(`control.js`의 `lag`·`lagStand`).** 롤아웃에서 명령이 같은 1차 지연·서기 전환을 거쳐 몸체 속도가 된다.
  평균은 몸체 속도가 아니라 명령으로 낸다. `lag = 0`이면 이전 코드와 비트 단위로 같다(기존 시연 20개 결과 그대로).

### 결과

**지연이 원인이다.** 같은 6번 주행(bumps_potholes s0–s2·s4, random_mix s1, curb_ramp s1, 원형 시야)에서 하체 지연을 모르는 MPPI의 도달 수는 이렇다.

| 하체 시정수 | 0(즉시) | 0.2 s | 0.4 s |
|---|---|---|---|
| 도달 | 6/6 | 3/6 | 2/6 |

**롤아웃에 지연을 넣으면 회복한다.** 시나리오 5개 × seed 10번(시정수 0.4 s, 원형 시야)의 결과다.

| MPPI | 도달 | 실패 |
|---|---|---|
| 하체 지연을 안다(기본) | **10/10** | — |
| 모른다 | 6/10 | 치명 셀 진입 4(bumps s0·s2·s4, random_mix s1) |

**휴머노이드는 지형이 다르게 보인다.**
- 깊이 12 cm 포트홀은 턱 한계 15 cm 안이라 휴머노이드에게 치명이 아니다.
  가림·그림자 처리 없음, bumps seed 0–9에서 센서 0.3 m와 1.2 m 모두 9/10이다. 같은 설정의 스워브는 0.3 m에서 3/10, 1.0 m에서 9/10이다.
- 기본 인식(가림 + 상한 + prior)에서 7개 시나리오 × seed 0–2의 21번이 모두 도달했다(시간 한계 90 s). down_curb s2는 64.9 s라 스워브의 60 s 한계였다면 시간 초과였다.
- 일반 LiDAR(±15°, 10° 숙임)를 1.2 m에 달면 2.6 m 안이 비어 L1 간이 bumps s4가 90 s 시간 초과다. 뒤집은 MID-360 시야로는 5개 지형 모두 도달한다.

### 정직하게 적어 둘 것

- 관절 수준 정책이 아니다. 시정수 0.4 s와 서기 문턱 0.05가 실제 G1 정책의 추종을 대신한다. 실제 지연은 정책과 명령 보간에 따라 다르다.
- 발 디딤은 기록만 하고 실패 판정에 쓰지 않는다. 디딤 위치로 traversability를 다시 정의하는 일(다리 로봇은 좁은 틈을 디뎌 넘는다)은 아직 하지 않았다.
- 휴머노이드에는 학습 정책(ES, E.12) 가중치가 없다. 그 Controller를 고르면 pure pursuit로 떨어진다.

## E.12 Playground의 학습 Controller와 지도 없는 대조군 (TP-0128·TP-0129)

**한 줄로.** ==1,675개 가중치짜리 MLP를 진화 전략으로 학습해 브라우저에 넣었다.== 제어 시간이 MPPI의
**1/180**(0.02 ms 대 3.6–4.8 ms)인데, ==사족에서는 MPPI와 같은 12/12에 도달 시간이 오히려 짧고(13.3 s 대 16.0 s),
바퀴에서는 8/12로 진다.== 그리고 같은 정책에서 **지도 입력만 끄면** 바퀴는 0/12로 무너지고 사족은 8/12를 지킨다 —
==F.4가 적은 "다리는 눈 없이도 걷는다"가 travplan 지형에서 이렇게 보인다.==

### 무엇을 만들었나

| 조각 | 파일 | 하는 일 |
|---|---|---|
| 정책 | `travplan/control/tiny_policy.py` | 관측 50개 → tanh MLP(24, 16) → 몸체 twist 3개. `Controller` 프로토콜 구현체이기도 하다 |
| 학습 | `scripts/train_playground_policy.py` | pure pursuit 회귀로 시작점을 잡고, OpenAI-ES로 250세대 |
| 내보내기 | `scripts/export_playground_policy.py` | 가중치를 `js/policy_weights.js`로 굽고 **황금 벡터**를 만든다 |
| 브라우저 | `docs/playground/js/policy.js` | 위 관측과 forward를 그대로 옮긴 것. **학습은 하지 않는다** |
| 확인 | `scripts/check_policy.mjs` | 황금 벡터 대조 + 폐루프 스윕 |

**관측 50개가 전부다.** 앞쪽 7 × 5 격자의 belief cost 35개, 그 35칸의 평균 σ 1개, 경로 전방 네 점(호 0.5/1/2/3 m)의
몸체 좌표 8개, 남은 경로 1개, 현재 twist 3개, ==몸이 느끼는 pitch·roll 2개(IMU, 지도가 아니다)==.
MPPI가 롤아웃 256 × 40스텝으로 보는 것을 이 정책은 **50개 숫자 한 번**으로 본다.

### 왜 ES인가 — 보상이 벤치마크의 판정 그 자체라서

목적함수가 "도달했나, 몇 초 걸렸나, GT cost를 얼마나 밟았나, 넘어졌나"다. ==이것은 가중치의 계단 함수라
기울기가 없다.== ES는 에피소드 수익만 있으면 되므로 시뮬레이터를 미분 가능하게 만들 필요가 없다.

**다음 후보 학습기.** PolyStep(배경 0.2b ①b)은 고전 제어의 RL 정책 탐색에서 OpenAI-ES와 같고, INT8·이진 양자화 정책에서도 성능을 지킨다고 보고한다. 이 정책도 브라우저용으로 작게 만든 것이라, 학습기를 바꿔 볼 자리다. 강화학습 문서 R.3의 진화 전략 토글도 보라.

속도는 두 가지로 샀다. ① GT 지도 위에서는 ==Dijkstra 경로가 변하지 않으므로== 지형마다 **한 번만** 계획하고,
에피소드는 (35칸 샘플 + 2k MAC + 적분)으로 줄었다. ② 개체 48개를 **한 배치로** 굴린다(`einsum('pd,pdh->ph')`).
그래서 한 세대가 롤아웃 48번이 아니라 **롤아웃 1번** 값이다 — 250세대 × 20지형이 CPU에서 **2.5–9분**이다
(네 조합을 `OMP_NUM_THREADS=4`로 동시에 돌린 벽시계 시간이다).

### 결과 ① 파이썬(GT 지도, 4 시나리오 × seed)

학습 seed 3–7(20지형), 평가 seed 0–2(12지형, 벤치마크와 같은 seed).

| 정책 | 학습 seed, warm start | 학습 seed, ES 뒤 | **평가 seed, ES 뒤** |
|---|---|---|---|
| 스워브, 지도 봄 | 13/20 | 19/20 | **10/12** |
| 스워브, ==지도 없음== | 2/20 | 3/20 | **3/12** |
| 사족, 지도 봄 | 13/20 | 18/20 | **10/12** |
| 사족, ==지도 없음== | 13/20 | 14/20 | **8/12** |

==pure pursuit 시작점에서 ES가 얹는 것은 스워브 +6, 사족 +5다(20지형 기준).== 지도 없는 스워브만 ES가
거의 아무것도 못 한다(2 → 3) — **입력에 없는 것을 최적화로 만들어 낼 수는 없다.**

### 결과 ② 브라우저(가림 켠 belief 지도, 4 시나리오 × seed 0–2)

`node scripts/check_policy.mjs --sweep`. ==학습은 GT 지도로 했는데 여기서는 belief 지도다 — 학습 때보다 어렵다.==

| 로봇 | Controller | 도달 | 제어 시간 | 평균 도달 | 실패 |
|---|---|---|---|---|---|
| 스워브 | MPPI | **12/12** | 3.86 ms | 16.4 s | — |
| 스워브 | pure pursuit | 4/12 | 0.01 ms | 17.0 s | lethal 8 |
| 스워브 | ==학습 정책== | 8/12 | **0.02 ms** | **10.1 s** | lethal 4 |
| 스워브 | ==학습, 지도 없음== | **0/12** | 0.02 ms | — | lethal 12 |
| 사족 | MPPI | **12/12** | 3.62 ms | 16.0 s | — |
| 사족 | pure pursuit | 8/12 | 0.01 ms | 15.5 s | lethal 4 |
| 사족 | ==학습 정책== | **12/12** | **0.02 ms** | **13.3 s** | — |
| 사족 | ==학습, 지도 없음== | 8/12 | 0.02 ms | 12.5 s | lethal 4 |

==사족에서는 학습 정책이 MPPI와 같은 12/12이고 평균 도달이 2.7 s 짧다.== 제어 시간은 **약 1/180**이다.
바퀴에서는 8/12로 MPPI에 진다 — 아래 "정직하게 적어 둘 것" ①이 이유다.
"지도 없음"은 그 정책의 **지형 입력 36개를 0으로 주고 경로 대신 목표 직선만 준 것**이고, 나머지는 같다.

⚠️ **이 제어 시간은 한 번 틀렸다가 고친 값이다.** 처음에는 0.14–0.16 ms로 적었는데, `sim.js`의 객체 리터럴이
속성 순서대로 평가돼 화면에 그릴 궤적을 만드는 `predict()` 20스텝 롤아웃까지 `ms` 안에 들어가 있었다.
명령을 낸 시각에서 끊으니 0.02 ms다(MPPI의 `nominal`은 평균 갱신의 일부라 그쪽은 포함이 맞다 — 그 비대칭이
버그였다). 성공 수·도달 시간은 바뀌지 않았다. MPPI 쪽 벽시계는 기계 부하에 흔들린다(2026-10-02~06에 3.6–4.8 ms 관측).

### 결과 ③ 저장소 벤치마크 — 브라우저의 8/12가 파이썬에서도 그대로 나온다

`TinyPolicyController`는 `Controller` 프로토콜 구현체라 `run_benchmark.py`에 `tiny`로 꽂힌다.
==Playground가 아니라 저장소의 운동학 시뮬에서, L0 인식과 Python 난수 지형으로 다시 돌린 것이다.==

```
PYTHONPATH=. python scripts/run_benchmark.py --stacks guidance+tiny guidance+mppi --seeds 0 1 2
```

| 스택 | 도달 | 성공 시 도달 시간 | 제어 시간 | 실패 |
|---|---|---|---|---|
| `guidance+mppi` | **12/12** | 15.9 s | 12.4 ms | — |
| `guidance+tiny` | 8/12 | **11.8 s** | **0.49 ms** | lethal 4 (curb_ramp s0, bumps s0·s1, random_mix s2) |

브라우저에서 잰 8/12와 **성공 수가 같고 실패 유형도 모두 `lethal`로 같다.** 두 환경은 지형 난수·인식
설정·재계획 주기가 모두 다른데 같은 비율로, 같은 방식으로 진다 — **정책의 성질이지 어느 한 하네스의
성질이 아니다.**

⚠️ 다만 **어느 에피소드가 지는지는 같지 않다.** 파이썬은 curb_ramp s0 · bumps s0 · bumps s1 · random_mix s2이고
브라우저는 bumps s0을 10.1 s에 통과한다. ==난수가 달라 seed가 같아도 지형이 다르므로 에피소드 단위 일치는
애초에 기대할 수 없다==(Playground README 5절). 같다고 말할 수 있는 것은 **성공 수와 실패 유형**까지다.
⚠️ **이 제어 시간도 한 번 틀렸다가 고친 값이다.** 처음에는 0.18 ms로 적었는데, 그것은 벤치마크 루프 값이
아니라 **에피소드에서 뽑은 요청 하나를 2000번 다시 먹인** 마이크로 벤치마크였다(캐시가 더워진 값이다).
원인은 `TinyPolicyController`가 `control_ms`를 `info`에 넣지 않은 것이다 — `eval/runner.py`는 Controller가
스스로 신고한 값만 모으므로 `guidance+tiny`의 `control_ms_mean`이 12행 모두 정확히 0.0으로 기록돼 있었고,
그 빈자리를 문서가 따로 잰 숫자로 메우고 있었다. 신고를 넣고 다시 재니 **0.49 ms**다(1,257회 호출 평균).
내역은 `observe()` 0.09 ms + `act()` 0.01 ms + 나머지가 torch·numpy 변환이라, 파이썬 쪽은 호출당 오버헤드가
지배한다. 같은 가중치가 브라우저에서는 0.02 ms다.

**그래서 정직한 비율은 약 1/25다**(0.49 ms 대 12.4 ms). 브라우저 쪽 1/180과 다른 것은 정책이 달라서가
아니라 **파이썬 호출 오버헤드** 때문이다.

### TP-0129 — 지도는 바퀴에게만 필수다

위 표의 네 줄만 떼어 보면 결론이 하나다.

| 로봇 | 지도 봄 | 지도 없음 | 지도가 사 주는 것 |
|---|---|---|---|
| 스워브(바퀴) | 8/12 | **0/12** | ==성공 전부== |
| 사족 보행 | 12/12 | 8/12 | 12개 중 4개 |

**왜 갈리나.** 사족의 `max_step_m`은 0.20 m라 15 cm 연석이 비용 0.64로 **지나갈 수 있는 땅**이고, 바퀴는
0.08 m라 **같은 연석이 치명**이다(`js/robots.js`와 `tiny_policy.ROBOTS`가 같은 표를 쓴다). 그래서 사족은
직선으로 밀고 가도 대부분 통과하고, 바퀴는 경로가 없으면 첫 연석에서 끝난다. ==지도가 비싼 쪽은
**기동력이 낮은 쪽**이다.==

⚠️ **이 비교의 한계를 분명히 적는다.**
- 다리 동역학이 없다. 사족은 몸체를 twist로 움직이고 걸음새 흔들림만 더한 것이라(Playground README 5절),
  "넘어간다"가 실제 발디딤으로 검증된 것이 아니다. ==DreamWaQ의 결론을 재현한 것이 아니라, 그 전제가
  travplan 지형에서 어떤 모양인지를 보인 것이다.==
- 지도 없는 쪽은 **목표 직선**을 받는다. 방향 지시까지 없애면 그것은 locomotion이 아니라 탐색 문제가 된다.
- 치명 판정은 여전히 GT 지도이고, 그 GT는 로봇별 한계로 만든 것이다(A.13.5의 순환 문제가 여기도 있다).

### 파이썬과 브라우저가 같은 숫자를 내는가 — 황금 벡터로 고정했다

지형은 맞출 수 없다. ==파이썬과 JS의 난수가 달라 seed가 같아도 지형이 다르다== (Playground README 5절).
그래서 **지형 대신 배열을 공유한다.** 두 쪽이 공식으로 다시 만드는 합성 지도
(`cost = ((r*7 + c*13) % 97) / 96`) 위에서 자세 6개 × 정책 4개의 관측 50개와 출력을 맞춘다.

```
$ node scripts/check_policy.mjs
golden: 24/24 cases match python, worst |diff| 5.00e-13
```

==처음에는 2e-8이 어긋났다.== 원인은 알고리즘이 아니라 **저장 정밀도**였다 — 검사 하네스가 지도를
`Float32Array`로 담아 공식 값 자체가 달랐다. Float64로 바꾸니 5e-13이 됐다. 진짜 Playground는 Float32를
쓰므로, 이 수치는 "같은 입력에 같은 계산"을 보장하지 "같은 지도"를 보장하지 않는다.

### 정직하게 적어 둘 것

1. ==**바퀴에서는 MPPI를 이기지 못한다.**== 8/12 대 12/12다. 롤아웃이 없으니 "지금 보이는 50개"로만
   결정하고, 실패 4건이 모두 `lethal`이다. 연석 시연(`TP-0128-limit`)에서 보이듯 경사로를 지나친 뒤
   되돌아가는 행동이 나오지 않는다 — 그 행동에는 앞을 굴려 보는 과정이 필요하다.
2. **대신 제어 시간이 짧다.** 브라우저 0.02 ms 대 3.6–4.8 ms(약 1/180), 저장소 벤치마크 0.49 ms 대 12.4 ms(약 1/25)
   (파이썬 쪽은 torch·numpy 호출 비용이 지배한다). ==Orin에서 제어 예산이 모자랄 때 어느 쪽을 깎을지의
   자료가 된다== — MPPI의 K를 줄이는 것과 이 정책으로 갈아타는 것이 같은 축의 선택지다.
3. **학습과 실행의 지도가 다르다.** GT로 배우고 belief로 돈다. ==그런데 방향이 한쪽이 아니다== — 스워브는
   파이썬 10/12가 브라우저 8/12로 내려가고, 사족은 10/12가 12/12로 올라간다. 두 환경은 지도 말고도
   재계획 주기·가림·시작 자세가 달라서, ==이 차이를 지도 탓으로 분해해 재지는 않았다.==
4. **보행자가 없다.** 학습 환경에 동적 장애물이 없으므로 보행자를 켜면 이 정책은 피하지 못한다.
5. **자세 입력의 train/test 불일치.** 학습에서는 지도 기울기로 구한 자세를, Playground에서는 4점 접지 +
   걸음새 흔들림이 섞인 자세를 준다. 둘 다 "몸이 느끼는 자세"지만 같은 값은 아니다.

### 재현

```bash
# 정책 넷(로봇 둘 × 지도 봄/없음). --log는 세대별 기록을 남긴다(results/는 git에 없다)
for cfg in "swerve::tiny-swerve" "swerve:--blind:tiny-swerve-blind" \
           "quadruped::tiny-quadruped" "quadruped:--blind:tiny-quadruped-blind"; do
  IFS=: read -r robot flag name <<< "$cfg"
  PYTHONPATH=. python scripts/train_playground_policy.py --robot "$robot" $flag \
      --gens 250 --pop 48 --train-seeds 3 4 5 6 7 \
      --out "travplan/control/policies/$name.json" --log "results/tp0128-$name.json"
done
PYTHONPATH=. python scripts/export_playground_policy.py       # policy_weights.js + golden.json
node scripts/check_policy.mjs --sweep                          # 황금 벡터 + 브라우저 폐루프 표
PYTHONPATH=. python scripts/run_benchmark.py --stacks guidance+tiny guidance+mppi \
    --seeds 0 1 2 --out results/tp0128_bench                   # 저장소 벤치마크
pytest -q tests/test_tiny_policy.py
```

커밋된 것은 스윕 표 `results/p2-playground-policy.tsv`와 가중치 `travplan/control/policies/*.json`이다
(세대별 `--log` 기록은 `results/`가 `.gitignore`라 남지 않는다).
