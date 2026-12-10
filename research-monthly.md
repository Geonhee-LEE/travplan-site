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
