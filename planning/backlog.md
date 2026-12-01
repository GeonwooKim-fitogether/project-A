# 백로그

> 한 줄 요지: 7회차 보충 3건. 2회차 항목 B-012~B-016 은 B-014·B-015 가 병합(#43·#44)되고 B-012·B-013·B-016 이 이슈 #36·#37·#40 으로 열려 있어 다시 넣지 않음. 새 항목 B-017~B-019 는 README 한 파일만 고치는 정합 보충이며 같은 파일이라 위에서부터 한 건씩 착수함. 기획 승인 전에는 하 등급을 포함해 어떤 항목도 이슈로 등록하지 않음. 형식은 `planning/README.md` 3절을 따름.

## B-017 docs: README scripts 행에 보고 표준 검사 스크립트를 더한다
- 등급: tier:low
- 목표: 새 작업자가 README 구조 표만 보고 `scripts/` 에 검사 스크립트가 둘이라는 것을 알 수 있음
- 배경: README 저장소 구조 표의 `scripts/` 행은 "예: README 스킬 표 드리프트 검사"만 적음. PR #44 로 `scripts/check-report-standard.mjs` 와 시험 파일이 병합돼 행의 설명이 실제 폴더와 어긋남
- 완료 조건:
  - [ ] 고칠 대상은 `README.md` 한 파일뿐임. 확인: `git diff --name-only origin/main...HEAD` 출력이 `README.md` 한 줄
  - [ ] 구조 표의 `scripts/` 행 설명에 "결정 카드·자율 처리 실적 표 보고 데이터 형식 검사"를 더함. 행의 다른 칸과 표의 다른 행은 바꾸지 않음. 확인: `grep -c 'check-report-standard' README.md` 출력이 `1` 이상
  - [ ] 언급한 파일이 실제로 있음. 확인: `ls scripts/check-report-standard.mjs` 가 오류 없이 파일명을 출력함
  - [ ] 삭제된 줄이 `scripts/` 행 한 줄뿐임. 확인: `git diff origin/main...HEAD -- README.md | grep -c '^-[^-]'` 출력이 `1`
- 범위 밖: `scripts/` 폴더의 파일 변경, 다른 README 절 수정, PR 검사 표(B-018)
- 근거: 계획 P-6 / 목표 G-3

## B-018 docs: README PR 자동 검사 표에 동기화 봇 행을 더한다
- 등급: tier:low
- 목표: `.github/workflows/` 의 워크플로 파일 8개가 모두 README 의 PR 자동 검사 표 또는 같은 절 안에서 설명됨
- 배경: 표에는 7개 파일이 행으로 있으나 `sync-skills.yml` 은 행이 없음(본문 138~142행에 따로 설명됨). 1회차 목표 G-3 에 남은 마지막 1건임. B-017 이 병합된 뒤 착수함(같은 파일)
- 완료 조건:
  - [ ] 고칠 대상은 `README.md` 한 파일뿐임. 확인: `git diff --name-only origin/main...HEAD` 출력이 `README.md` 한 줄
  - [ ] "PR 자동 검사" 표 맨 아래에 `sync-skills.yml` 행 1개를 더함. 설명은 "수동 실행 전용 동기화 봇, PR 에서는 돌지 않음"이라는 뜻이고 상태 칸은 "수동"임. 기존 행은 바꾸지 않음. 확인: `grep -c '^| `sync-skills.yml`' README.md` 출력이 `1`
  - [ ] 표의 기존 행이 그대로임. 확인: `git diff origin/main...HEAD -- README.md | grep -c '^-[^-]'` 출력이 `0`
  - [ ] 새 행의 파일명이 실제로 있음. 확인: `ls .github/workflows/sync-skills.yml` 가 오류 없이 파일명을 출력함
- 범위 밖: `.github/workflows/` 변경, 본문 138~142행 수정, 보고 표준 검사 행(B-016 이 병합된 뒤 별도 판단)
- 근거: 계획 P-7 / 목표 G-3

## B-019 docs: README 보고 양식 규칙 행에 보고 기준서 링크를 더한다
- 등급: tier:low
- 목표: 보고 양식 규칙(`.claude/rules/report-format.md`)을 읽은 작업자가 README 에서 보고 기준서(`standards/report.md`)로 한 번에 건너갈 수 있음
- 배경: README 는 `standards/report.md` 를 구조 표의 `standards/` 행(폴더 단위)으로만 가리키고 파일 링크는 없음. 보고 규칙 행과 기준서는 같은 보고 주제인데 서로 연결돼 있지 않음. B-018 이 병합된 뒤 착수함(같은 파일)
- 완료 조건:
  - [ ] 고칠 대상은 `README.md` 한 파일뿐임. 확인: `git diff --name-only origin/main...HEAD` 출력이 `README.md` 한 줄
  - [ ] 공용 규칙 표의 `report-format.md` 행 설명 끝에 "보고 기준서: [`standards/report.md`](standards/report.md)" 한 문장을 더함. 행의 기존 문장은 바꾸지 않음. 확인: `grep -c '\](standards/report.md)' README.md` 출력이 `1`
  - [ ] 링크 대상이 실제로 있음. 확인: `ls standards/report.md` 가 오류 없이 파일명을 출력함
  - [ ] 삭제된 줄이 해당 행 한 줄뿐임. 확인: `git diff origin/main...HEAD -- README.md | grep -c '^-[^-]'` 출력이 `1`
- 범위 밖: `standards/` 폴더 파일 변경, `.claude/rules/` 변경, 결정 카드·실적 표 절(이슈 #36·#37)
- 근거: 계획 P-8 / 목표 G-3
