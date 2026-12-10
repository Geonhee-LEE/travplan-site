<!-- doc: 월간 리서치 | 7 -->
# 월간 리서치

<!-- tab: 2026-11 -->

## 2026-11 새 연구

**2026-11에는 열 편을 골랐다. 가장 먼저 쓸 수 있는 것은 EGT의 라벨 정의다.** traversability를 칸의 성질이 아니라 "차량과 Controller 쌍이 경로를 따라간 비율"로 정하면, plant 레벨 3 시간 초과(TP-0151)처럼 칸 cost로는 보이지 않는 실패를 라벨로 셀 수 있다. 벤치마크를 스택 단위로 돌리므로 이 라벨은 학습 없이 모을 수 있다.
보행자 쪽에서는 DR2-MPPI와 예측 오차로 조인 MPC가 같은 교훈을 준다. 안전 여유를 키우는 시험은 충돌 수만이 아니라 도달과 멈춤을 함께 짝 비교해야 한다.

| 이름 | 한 줄 요약 | 실험 | 넣은 절 | 링크 |
|---|---|---|---|---|
| EGT | 차량·Controller 쌍의 실행 궤적 분포를 예측해, 경로를 실제로 따라갈 확률로 traversability를 정한다 | Gazebo 650회, Jackal 정성 시연 | 인식 A.10.1 | [논문](https://arxiv.org/abs/2611.09270) |
| BEV-Diffusion | 카메라 두 프레임에서 BEV 지도, 불확실성, 경로를 한 망으로 내고 불확실한 곳에서 경로를 자른다 | 바퀴 4족 120 m, 작은 4족 실내 | Planner B.3 | [논문](https://arxiv.org/abs/2611.24155) |
| PlanNudge | 얼린 확산 Planner 뒤에 속도·곡률 조정 정책만 off-policy RL로 배운다 | nuPlan 시뮬뿐 | Planner B.3 | [논문](https://arxiv.org/abs/2611.29123) · [프로젝트](https://zerlinwang.github.io/plannudge/) |
| WayTrace | 웹 지도 길 안내를 VLM 명령으로 바꾸고, 영상 위에 그린 길을 RL 정책이 따른다 | B2W 실물 최장 1.37 km, Isaac 취리히 | Planner B.14.3 | [논문](https://arxiv.org/abs/2611.05129) · [프로젝트](https://way-trace.github.io) |
| ROAM | VLM 의미 위험을 높이 지도 층으로 넣어 RL 내비·보행 정책이 본다 | ANYmal D 하이킹 10.1 km, Science Robotics | Planner B.14.3 | [논문](https://arxiv.org/abs/2611.25215) · [코드](https://github.com/leggedrobotics/roam) |
| DR2-MPPI | 장애물 예측이 틀릴 몫을 CVaR 위의 닫힌 형태 여유로 더한다 | 시뮬 조건당 100회, Crazyflie 실물 5회 | Controller C.2 | [논문](https://arxiv.org/abs/2611.37322) |
| 예측 오차로 조인 MPC | 지난 예측 잔차로 군중 MPC 제약의 여유를 온라인으로 정한다 | Gazebo 짝 300 seed | Controller C.2 | [논문](https://arxiv.org/abs/2611.15781) |
| Planner·Controller 짝 대조 | 같은 코드의 시뮬과 실물에서 추종기 순위는 맞고, Planner 효과는 어긋났다 | QCar 실물 30회, 시뮬 30회 | 시뮬레이션 S.6.4 | [논문](https://arxiv.org/abs/2611.24800) · [코드](https://github.com/HWUD-AIMBeyonD/qcar) |
| Failure-Boundary Profiles | 지나감과 멈춤을 인증한 장면군으로, 점수가 가리는 실패 방식을 드러낸다 | CARLA, Isaac Sim | 시뮬레이션 S.6.5 | [논문](https://arxiv.org/abs/2611.06453) · [코드](https://github.com/speedym/failure-boundary-profiles) |
| 단일 보드 깊이 | Pi 5와 정수 NPU에서 ViT 깊이를 합성곱 학생으로 증류해 카메라를 거리 센서로 쓴다 | Gaussian splat HIL, 실물 주행 기록 | 센서 배치 H.4 | [논문](https://arxiv.org/abs/2611.32718) · [코드](https://github.com/itaim18/DANIEL) |

**이번 달의 흐름.** 첫째, 라벨과 평가의 단위가 칸에서 "스택이 실제로 한 일"로 옮겨 갔다. EGT는 traversability를 차량·Controller 쌍의 실행으로 정의했고, Planner·Controller 짝 대조는 시뮬 순위를 조합 단위로 검증했다. Failure-Boundary Profiles는 점수가 멈춤과 밀고 지나감을 가리지 못한다고 보였다. 셋 다 travplan의 비교 단위가 스택이라는 결정과 같은 쪽이다.
둘째, 위험 여유를 키우는 연구가 둘 나왔고, 둘 다 충돌 수만으로는 판정할 수 없다는 근거를 함께 냈다. DR2-MPPI는 여유를 맞춘 기준선도 충돌이 0회였고, 예측 오차로 조인 MPC는 도달 시간을 평균 0.68 s 더 썼다.
셋째, ETH RSL의 두 연구(WayTrace, ROAM)는 VLM을 경로가 아니라 명령이나 지도 층을 내는 느린 위층에 두고, 아래층은 학습한 RL 정책에 맡겼다. ROAM의 개입은 주로 분할 오류에서 나왔고, WayTrace의 실패는 주로 VLM이 명령을 내는 시점에서 나왔다.

**코드.** 2026-12-01 기준으로 코드가 공개된 것은 Planner·Controller 짝 대조(Apache-2.0), Failure-Boundary Profiles(MIT), 단일 보드 깊이(MIT, 모델과 데이터는 CC BY-NC 4.0)다. ROAM도 저장소가 공개되어 있다(MIT, 2026-12-10 확인).
WayTrace와 PlanNudge는 공개 예정이고, 나머지는 공개를 확인하지 못했다. 고른 열 편 모두 arXiv에 2026-11에 처음 올라왔다. ROAM은 Science Robotics 게재본이 있지만 발행일은 확인하지 못했다.

<!-- tab: 2026-10 -->

## 2026-10 새 연구

**2026-10에는 열 편을 골랐다. 가장 먼저 쓸 수 있는 것은 LLA-MPPI의 "후보 모델 묶음에서 고르기"다.** 실물 스워브의 조향 한계와 지연을 모르는 travplan의 문제에 구조가 맞고, 후보를 `LagSlipSwerveModel`의 파라미터 묶음으로 두면 운동학 벤치마크에서 바로 짝 비교할 수 있다.
나머지 아홉 편은 지금의 판단을 확인하거나 시험 조건을 정해 준다. 보행자 충돌 쪽은 DRIP가 벌점 포화(TP-0160)의 대안을 보여 주지만, 학습 모델을 들이기 전에 비학습 연속 간격 항과 먼저 비교한다.

| 이름 | 한 줄 요약 | 실험 | 넣은 절 | 링크 |
|---|---|---|---|---|
| ProTrav | 고도 GP의 지형 표본으로 cost 분포를 얻어 UCB로 MPPI에 넣는다 | Gazebo, 실물 시연 | 인식 A.10.3 | [논문](https://arxiv.org/abs/2610.30839) |
| TravSUITE | 인페인팅과 IRL로 BEV 기하·의미·속도·cost를 라벨 없이 함께 배운다 | ATV 실차 | 인식 A.10.3 | [논문](https://arxiv.org/abs/2610.32130) |
| VF-MPPI | 비용 지도 대신 RL 추종기의 가치 함수를 MPPI 비용으로 쓴다 | BeamNG 시뮬뿐 | Controller E.1 | [논문](https://arxiv.org/abs/2610.38731) |
| SpatialBEV | 예측한 자리의 BEV 특징을 스텝마다 읽는 학습 동역학 | ATV 실차, CoRL 2026 | Controller E.4 | [논문](https://arxiv.org/abs/2610.22900) |
| RACER | 명령 층 잔차를 시뮬레이션으로 배우고 실물 약 400 전이로 저랭크 조정한다 | Go2-W 실물 | Controller E.4 | [논문](https://arxiv.org/abs/2610.07409) |
| LLA-MPPI | 시뮬레이터 묶음에서 최근 예측 오차로 rollout 모델을 고른다 | Go2 시뮬, 실물 시연 | Controller E.4 | [논문](https://arxiv.org/abs/2610.10465) |
| Flow matching + 경로 추종 MPC | 생성 경로를 MPC가 고쳐 따라가고, MPC 해에서 다시 생성한다 | MuJoCo 시뮬뿐 | Planner B.8.2 | [논문](https://arxiv.org/abs/2610.29377) |
| Flow matching 1스텝 연구 | 큰 VLA는 Euler 1스텝으로도 성공률이 거의 같고, 작은 모델은 예외다 | 시뮬, Franka 실물, CoRL 2026 | Planner B.8.2 | [논문](https://arxiv.org/abs/2610.30735) |
| DRIP | 추적 없이 후보 궤적별 최소 간격 분포로 군중 위험을 매긴다 | PEDSIM, 실내 실물 | Planner B.9 | [논문](https://arxiv.org/abs/2610.40050) · [코드](https://github.com/dont-risk-it-planner/drip) |
| I2O2I-Nav | 실내·실외·실내 장거리 임무를 단계별 실패로 평가한다 | Isaac Sim, 운동학 에이전트 | 시뮬레이션 S.2.7 | [논문](https://arxiv.org/abs/2610.18307) |

**이번 달의 흐름.** 첫째, 비용을 지형만의 값으로 보지 않는 연구가 늘었다. VF-MPPI는 비용을 제어기의 가치로 바꿨고, ProTrav와 TravSUITE는 비용을 값 하나가 아니라 분포로 다룬다. ProTrav의 위험은 cost의 평균과 표준편차로 만든 $\mu_c + \kappa_\delta \sigma_c$다.
둘째, 샘플링 Controller의 개선은 rollout 모델 쪽에 몰렸다. RACER와 SpatialBEV는 모델을 배우고, LLA-MPPI는 후보 가운데 고른다. 이 흐름은 `mppi_plant_lag`가 얻은 결과와 같은 쪽이다. 다만 SpatialBEV는 예측 오차가 줄어도 실차 평균 추종 오차가 나아지지 않았으므로, 채택 기준은 여전히 폐루프 짝 비교다.
셋째, 초록의 숫자는 조건을 함께 봐야 한다. ProTrav의 "기준선 40 % 미만"은 RRT*이고 같은 cost의 MPPI는 산악에서 100 %다. SpatialBEV의 "25.3 %"는 가장 나은 기준선이 아니라 Vanilla BEV와 비교한 값이다.

**코드.** 2026-11-01 기준 코드가 있는 것은 DRIP 하나다(라이선스 없음). LLA-MPPI와 I2O2I-Nav는 공개 예정이고, 1스텝 연구는 데이터를 공개했다. 나머지는 공개를 확인하지 못했다. 고른 열 편 모두 arXiv에 2026-10에 처음 올라왔다.
