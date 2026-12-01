# 백로그

> 한 줄 요지: 8회차 보충 3건. 7회차 항목 B-017~B-019 는 PR #49·#50·#51 로 병합 완료되어 다시 넣지 않음. 2회차 잔여 B-012·B-013·B-016 은 이슈 #36·#37·#40 으로 열려 있어 다시 넣지 않음. 새 항목 B-020~B-022 는 보고 표준 주변 문서의 연결·이름 혼동·변경 이력 공백을 메우는 하 등급 문서 보충이며 서로 다른 파일이라 순서와 무관하게 단독 병합 가능함. 기획 승인 전에는 하 등급을 포함해 어떤 항목도 이슈로 등록하지 않음. 형식은 `planning/README.md` 3절을 따름.

## B-020 docs: 기획 검토 경로의 결정 카드 절에 보고 견본과의 구분 문장을 더한다
- 등급: tier:low
- 목표: 작업자가 `docs/plan-review.md` 의 결정 카드(기획 PR 용 세 문장 형식)와 보고용 결정 카드(견본 JSON 형식)를 같은 것으로 오해하지 않음
- 배경: 같은 "결정 카드"라는 이름이 두 형식에 쓰임. `docs/plan-review.md` 3절은 문제·해결안·다음 단계·결정 요청 4줄이고, `templates/report-formats/decision-card.example.json` 은 보고용 형식임. 현재 `docs/plan-review.md` 에는 두 형식의 관계를 밝힌 문장이 없음. 보고 기준서의 결정 카드 절(이슈 #36·#37)은 아직 main 에 없으므로 이 문장은 견본 파일만 가리킴
- 완료 조건:
  - [ ] 고칠 대상은 `docs/plan-review.md` 한 파일뿐임. 확인: `git diff --name-only origin/main...HEAD` 출력이 `docs/plan-review.md` 한 줄
  - [ ] 3절 "세 문장 규칙" 글머리 바로 아래에 글머리 한 줄을 더함. 내용은 "이 절의 결정 카드는 기획 PR 본문 전용 4줄 형식이며, 보고용 결정 카드의 칸 구성은 `templates/report-formats/decision-card.example.json` 견본을 따름"이라는 뜻. 기존 문장은 바꾸지 않음. 확인: `grep -c 'decision-card.example.json' docs/plan-review.md` 출력이 `1`
  - [ ] 언급한 견본이 실제로 있음. 확인: `ls templates/report-formats/decision-card.example.json` 이 오류 없이 파일명을 출력함
  - [ ] 삭제된 줄이 없음. 확인: `git diff origin/main...HEAD -- docs/plan-review.md | grep -c '^-[^-]'` 출력이 `0`
- 범위 밖: `standards/report.md` 수정(이슈 #36·#37), 결정 카드 검사 스크립트 변경, 3절 코드 블록 수정
- 근거: 계획 P-9 / 목표 G-4

## B-021 docs: 견본 폴더에 보고 양식 견본 안내 문서를 더한다
- 등급: tier:low
- 목표: 새 작업자가 `templates/report-formats/` 를 열었을 때 JSON 다섯 개가 각각 무엇이고 어떻게 검사하는지 한 장으로 알 수 있음
- 배경: 이 폴더에는 JSON 5개(`test-status.json`, `test-status.data.example.json`, `terms.example.json`, `decision-card.example.json`, `autonomy.example.json`)만 있고 안내 문서가 없음. 같은 `templates/` 의 `webapp-environment/` 에는 `README.md` 가 있어 일관되지 않음. 검사 스크립트 `scripts/check-report-standard.mjs` 와 짝이 되는 견본이 둘이라는 설명이 어디에도 모여 있지 않음
- 완료 조건:
  - [ ] 새로 만드는 파일은 `templates/report-formats/README.md` 한 개뿐이고 다른 파일은 바꾸지 않음. 확인: `git diff --name-status origin/main...HEAD` 출력이 `A	templates/report-formats/README.md` 한 줄
  - [ ] 안내 문서에 JSON 5개를 파일명별로 한 줄씩 설명하는 표가 있음. 각 줄의 설명은 해당 파일을 읽어 확인한 내용만 적음. 확인: `grep -c '\.json' templates/report-formats/README.md` 출력이 `5` 이상
  - [ ] 두 견본(`decision-card.example.json`, `autonomy.example.json`)은 검사 스크립트로 검증한다는 안내와 실행 명령 한 줄이 있음. 확인: `grep -c 'check-report-standard.mjs' templates/report-formats/README.md` 출력이 `1` 이상
  - [ ] 안내 문서의 모든 파일 참조가 실제로 있음. 확인: `ls templates/report-formats scripts/check-report-standard.mjs` 가 오류 없이 목록을 출력함
  - [ ] 명령 실행 결과를 확인함. 확인: `node scripts/check-report-standard.mjs templates/report-formats/decision-card.example.json templates/report-formats/autonomy.example.json` 종료 코드가 `0`
- 범위 밖: 기존 JSON 파일과 검사 스크립트 변경, 결정 카드·실적 표 칸 정의(기준서 이슈 #36·#37), README 구조 표 수정
- 근거: 계획 P-10 / 목표 G-5

## B-022 docs: README 변경 이력에 2026-11-30~12-01 정합 병합 줄을 더한다
- 등급: tier:low
- 목표: README 끝의 변경 이력을 읽는 사람이 2026-11-27 이후의 README 정합 병합을 한눈에 알 수 있음
- 배경: 변경 이력 절의 마지막 줄이 2026-11-27 이고, 그 뒤 README 를 고친 병합 PR(#28 구조 표 현황판 행, #29 검사 실패 흐름, #35 독립 검토 원칙 행, #49 scripts 행, #50 동기화 봇 행, #51 보고 기준서 링크)이 이력에 없음
- 완료 조건:
  - [ ] 고칠 대상은 `README.md` 한 파일뿐임. 확인: `git diff --name-only origin/main...HEAD` 출력이 `README.md` 한 줄
  - [ ] 변경 이력 절 맨 아래에 줄 3개를 더함. 한 줄은 `- 2026-11-30 — ` 로 시작해 #28·#29 를, 한 줄은 `- 2026-12-01 — ` 로 시작해 #35 를, 한 줄은 `- 2026-12-01 — ` 로 시작해 #49·#50·#51 을 한 문장씩 설명함. 기존 줄은 바꾸지 않음. 확인: `grep -c '^- 2026-12-01 — ' README.md` 출력이 `2` 이상
  - [ ] 각 PR 번호가 실제 병합된 PR 임. 확인: `git log --oneline origin/main | grep -c 'Merge pull request #\(28\|29\|35\|49\|50\|51\) '` 출력이 `6`
  - [ ] 삭제된 줄이 없음. 확인: `git diff origin/main...HEAD -- README.md | grep -c '^-[^-]'` 출력이 `0`
  - [ ] 새 문장에 회사명·내부 주소·사람 이름이 없음. 확인: 추가된 줄을 직접 읽어 확인함
- 범위 밖: 2026-11-27 의 기존 이력 줄 수정이나 삭제, README 다른 절 수정
- 근거: 계획 P-11 / 목표 G-3
