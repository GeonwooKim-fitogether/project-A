# Physical AI 스포츠·로봇 사례 비교

- **무엇이 보이나:** 스포츠·로봇 사례 10건 가운데 사람 움직임 자료를 직접 쌓는 곳은 착용형 선수 분석(S13)뿐이고, 나머지는 로봇 실행 쪽에 치우쳐 있다. 사람 영상으로 로봇을 학습시키는 흐름(S17, S18)은 이 자료의 가치를 키운다.
- **당사 위치:** 당사는 경기장 규모의 착용형 위치·관성 자료와 측위 품질 정량화 경험(S22)을 가졌으나, 물리 실행(로봇·장치 제어) 역량은 없다. 지도에서 "자료 보유, 실행 없음" 자리에 있다.
- **권고:** 로봇을 직접 만들지 않고, 사람 움직임 자료를 로봇 학습용으로 제공하는 쪽(S17, S18, S19에 가까운 사례)을 먼저 검토한다.

## 1. 사례 10건 비교표

| 번호 | 사례 | 분야 | 무엇을 했나 | 쓰는 데이터 | 센서 | 현장 사용 단계 | 당사와의 거리 | 출처 |
|---|---|---|---|---|---|---|---|---|
| 1 | 탁구 로봇 | 로봇 | 사람 29명과 대결해 45% 승(초보 100%, 중급 55%, 상급 0%) | 사람끼리 친 경기 자료 일부, 시뮬레이션 강화학습 | 공개 자료에 명시 없음 | 연구 | 중간 | S8, S9 |
| 2 | 농구 로봇 | 로봇 | 자유투 2,020회 연속 성공(기네스 기록) | 공개 자료에 명시 없음 | 공개 자료에 명시 없음 | 연구(기록 시연) | 멂 | S10 |
| 3 | 레이싱 AI | 로봇 | 심층 강화학습으로 게임 속 최정상 선수들을 이김 | 공개 자료에 명시 없음 | 공개 자료에 명시 없음 | 연구 | 멂 | S11 |
| 4 | 반자동 오프사이드 | 스포츠 | AI 가 카메라 자료와 공 안의 관성 자료를 합쳐 판정 보조 | 선수 신체 점 29개 추적(초당 50회), 공 관성 신호(초당 500회) | 지붕 카메라 12대, 공 내장 관성 센서 | 상용(2022 월드컵) | 가까움 | S12 |
| 5 | 착용형 선수 분석 | 스포츠 | 점프·태클·던지기 동작을 찾아내고 경기당 최대 600개 지표 생성 | 실시간 10Hz 자료, 경기 뒤 100Hz 관성 자료 | 착용형 관성 센서 장치 | 상용 | 가까움 | S13 |
| 6 | 휴머노이드 로봇 대회 | 로봇 | 16개국 280팀, 26종목 경쟁. 100m 우승 21.50초, 5대5 축구는 대학 팀 우승 | 원격 조종 자료가 많음 | 공개 자료에 명시 없음 | 시범(대회) | 중간 | S14, S15 |
| 7 | 로보컵 휴머노이드 축구 | 로봇 | 소·중·대 3개 부문을 처음 통합해 인천에서 개최(2026-06-30~07-06) | 공개 자료에 명시 없음 | 공개 자료에 명시 없음 | 연구(대회) | 중간 | S16 |
| 8 | 사람 영상 학습 | 로봇 | 1인칭 사람 영상만으로 제어 모델을 미리 학습, 로봇 시범 없이 말 명령 이동에 성공했다고 발표 | 가정·상업 공간의 1인칭 사람 영상 | 영상 카메라 | 연구 | 가까움 | S17 |
| 9 | 사람 영상 학습 전환 | 로봇 | 학습 자료 수집을 동작 포착 장비·원격 조종에서 작업자 카메라 5대 영상으로 전환 | 작업자 헬멧·배낭 카메라 영상 | 카메라 5대 | 시범 | 중간 | S18 |
| 10 | 대형 행동 모델 | 플랫폼 | 4.5억 매개변수 모델 하나로 걷기와 손 작업을 함께 제어 | 원격 조종 시범 자료 | 공개 자료에 명시 없음 | 연구 | 중간 | S19 |

## 2. 당사 위치

아래 좌표는 표의 근거로 정한 추정이며, 측정값이 아니다.

```mermaid
quadrantChart
    title Physical AI 사례 지도
    x-axis 물리 실행 낮음 --> 높음
    y-axis 사람 움직임 데이터 낮음 --> 높음
    quadrant-1 실행과 자료 모두 강함
    quadrant-2 자료 강함, 실행 약함
    quadrant-3 둘 다 약함
    quadrant-4 실행 강함, 자료 약함
    탁구 로봇: [0.85, 0.35]
    농구 로봇: [0.90, 0.10]
    레이싱 AI: [0.40, 0.15]
    반자동 오프사이드: [0.20, 0.70]
    착용형 선수 분석: [0.10, 0.90]
    휴머노이드 대회: [0.80, 0.25]
    로보컵 축구: [0.80, 0.20]
    사람 영상 학습: [0.65, 0.75]
    영상 학습 전환: [0.55, 0.70]
    대형 행동 모델: [0.85, 0.40]
    당사: [0.10, 0.85]
```

## 3. 읽는 법

- 가까운 사례(S12, S13)는 같은 종류의 센서 자료를 쓴다. 이미 현장에서 쓰이므로, 자료 품질과 지표 설계에서 배울 점이 많다.
- 사람 영상 학습 사례(S17, S18)는 사람 움직임 자료가 로봇 학습 재료가 될 수 있음을 보여 준다. 다만 영상만으로는 물리 접촉 정보가 부족할 수 있다는 지적이 있어(S18), 관성 자료가 이를 보완할 여지가 있다.
- 당사가 가진 것: 경기장 규모의 착용형 GNSS·관성 자료, 그리고 경기장 구조가 자료 품질에 주는 영향을 정량화한 경험(S22).
- 당사에 없는 것: 로봇 몸체와 제어 기술, 그리고 로봇 시범 자료. 탁구·농구 로봇(S8, S10)과는 거리가 멀다.

## 출처

- [S8] 학습형 탁구 로봇 연구 — https://deepmind.google/research/publications/107741/
- [S9] 탁구 로봇의 약점 보도 — https://techcrunch.com/2024/08/08/google-deepmind-develops-a-solidly-amateur-table-tennis-robot/
- [S10] 농구 자유투 로봇 기네스 기록 — https://guinnessworldrecords.com/world-records/519716-most-consecutive-basketball-free-throws-by-a-humanoid-robot-assisted
- [S11] 레이싱 AI 최정상 선수 승리(Nature) — https://www.nature.com/articles/s41586-021-04357-7
- [S12] FIFA 반자동 오프사이드 기술 — https://inside.fifa.com/innovation/media-releases/semi-automated-offside-technology-to-be-used-at-fifa-world-cup-2022-tm
- [S13] 착용형 장치 기반 선수 분석 — https://aws.amazon.com/blogs/iot/the-data-behind-the-win-how-catapult-and-aws-iot-are-transforming-pro-sports/
- [S14] 제1회 세계 휴머노이드 로봇 대회 — https://www.therobotreport.com/inaugural-world-humanoid-robot-games-step-into-the-spotlight/
- [S15] 같은 대회 종목별 결과 — https://www.euronews.com/video/2025/08/18/watch-robots-sprint-and-play-football-at-first-world-games-in-beijing
- [S16] 로보컵 2026 휴머노이드 축구 리그 — https://hsl.robocup.org/robocup-2026/
- [S17] 사람 영상 사전 학습 — https://www.figure.ai/news/project-go-big
- [S18] 옵티머스 학습 자료 수집 방식 전환 — https://www.businessinsider.com/tesla-musk-optimus-humanoid-robot-training-motion-capture-cameras-2025-8
- [S19] 대형 행동 모델 — https://bostondynamics.com/blog/large-behavior-models-atlas-find-new-footing/
- [S22] 경기장 구조와 착용형 GNSS 자료 품질 공동 연구 — https://inside.fifa.com/innovation/news/fifa-quality-programme-announces-renewal-of-fitogether-as-a-fifa-preferred
