# 목표

> 한 줄 요지: 결정 카드·자율 처리 실적 표를 ① 기준서에 정의하고 ② 견본과 검사 스크립트로 굳힌 뒤 ③ PR 검사에 붙이는 것. 1회차 목표 G-1~G-3 은 아래 참고 줄로 남김

| 번호 | 목표 | 측정 기준 | 기한 | 상태 |
|---|---|---|---|---|
| G-4 | 결정 카드와 자율 처리 실적 표가 보고 기준서에 정의됨 | `standards/report.md` 에 `## ⑧ 결정 카드`·`## ⑨ 자율 처리 실적 표` 두 절이 있고, 결정 카드 칸 10개·실적 표 칸 4개와 구분 값 4개가 표로 정해짐 (B-012·B-013 완료 조건의 확인 명령으로 측정) | 2회차 | 미착수 |
| G-5 | 두 형식의 견본과 검사 스크립트가 있음 | `node scripts/check-report-standard.mjs templates/report-formats/decision-card.example.json templates/report-formats/autonomy.example.json` 이 종료 코드 0, `node scripts/check-report-standard.test.mjs` 가 시험 8건 이상 모두 통과 (B-014·B-015) | 2회차 | 미착수 |
| G-6 | PR 검사가 형식을 자동으로 지킴 | 견본 JSON 이나 검사 스크립트를 바꾸는 PR 에 `report-standard` 검사가 붙고 성공함 (B-016, 상 등급이라 건우님 결정 후) | 2회차, 건우님 결정 후 | 미착수 |

- 1회차 참고: G-1(작업 방법 안내)·G-2(`docs/` 링크)는 완료. G-3(README 표·설명과 실제 파일 일치)은 이슈 #6·#7·#17 이 2026-11-30 에 닫혀 대부분 완료이고, README "PR 자동 검사" 표의 `sync-skills.yml` 행 누락 1건만 남음 (2회차 범위 밖, 다음 정합 회차 후보)
- 목표는 최대 3건
- 상태 값: 완료 · 진행 중 · 미착수
