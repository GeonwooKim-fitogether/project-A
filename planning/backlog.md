# 백로그

> 한 줄 요지: 9회차 보충 3건. 8회차 항목 B-020~B-022 는 이슈 #54·#55·#56 으로 열려 있고 2회차 잔여 B-012·B-013·B-016 도 이슈 #36·#37·#40 으로 열려 있어 다시 넣지 않음. 새 항목 B-023~B-025 는 `proposals/` 폴더 안내 공백과 기획 폴더 안내의 서식 결함을 메우는 하 등급 문서 보충이며 서로 다른 파일이라 순서와 무관하게 단독 병합 가능함. 기획 승인 전에는 하 등급을 포함해 어떤 항목도 이슈로 등록하지 않음. 형식은 `planning/README.md` 3절을 따름.

## B-023 docs: README 저장소 구조 표에 제안서 폴더 행을 더한다
- 등급: tier:low
- 목표: 새 작업자가 README 구조 표만 보고 `proposals/` 폴더의 용도를 알고, `scripts/` 행에서 검사 스크립트의 시험 파일도 찾을 수 있음
- 배경: 저장소 루트에 `proposals/` 폴더(`36-report-decision-card.md` 한 개)가 있으나 `README.md` 에는 `proposals` 라는 낱말이 없음. 같은 구조 표의 `scripts/` 행은 `check-report-standard.mjs` 만 적고 짝인 `scripts/check-report-standard.test.mjs` 는 적지 않음. `proposals/` 는 직접 고칠 수 없는 파일(기준서 등)을 바꾸는 방법을 diff 와 함께 남기는 제안서 보관 폴더임(`.claude/agents/improver.md` 14행의 "제안서만 남긴다"와 `proposals/36-report-decision-card.md` 머리말로 확인)
- 완료 조건:
  - [ ] 고칠 대상은 `README.md` 한 파일뿐임. 확인: `git diff --name-only origin/main...HEAD` 출력이 `README.md` 한 줄
  - [ ] 저장소 구조 표의 `standards/` 행 바로 아래에 `proposals/` 행을 더함. 두 번째 칸은 "직접 고칠 수 없는 파일(기준서 등)의 변경을 diff 와 함께 남겨 두는 제안서(`<이슈 번호>-<슬러그>.md`)", 세 번째 칸은 `proposals/` 폴더 링크. 확인: `grep -c 'proposals/' README.md` 출력이 `1` 이상
  - [ ] `scripts/` 행 두 번째 칸에 `check-report-standard.test.mjs` 를 한 번 언급함. 기존 문구는 그대로 두고 덧붙이기만 함. 확인: `grep -c 'check-report-standard.test.mjs' README.md` 출력이 `1` 이상
  - [ ] 언급한 경로가 실제로 있음. 확인: `ls proposals/36-report-decision-card.md scripts/check-report-standard.test.mjs` 가 오류 없이 두 파일명을 출력함
  - [ ] 삭제된 줄은 고친 `scripts/` 행 한 줄뿐임. 확인: `git diff origin/main...HEAD -- README.md | grep -c '^-[^-]'` 출력이 `1`
  - [ ] 새 문장에 상 목록 낱말(권한·인증·배포 등)과 회사명·내부 주소·사람 이름이 없음. 확인: 추가된 줄을 직접 읽어 확인함
- 범위 밖: 변경 이력 절 수정(이슈 #56), 구조 표의 다른 행 수정, `proposals/` 안 파일 변경
- 근거: 계획 P-12 / 목표 G-3

## B-024 docs: 기획 폴더 안내의 6절과 7절 사이에 빈 줄을 더한다
- 등급: tier:low
- 목표: `planning/README.md` 를 읽는 사람이 6절 마지막 글머리와 7절 제목을 서로 다른 블록으로 읽음
- 배경: `planning/README.md` 83행 `- 수집·반영은 PC 1 의 Run-Planner.ps1 ...` 바로 다음 줄 84행이 `## 7. 기존 프로젝트 진입 (흐름도 0)` 이고 사이에 빈 줄이 없음. 다른 절 제목은 모두 앞에 빈 줄이 있음
- 완료 조건:
  - [ ] 고칠 대상은 `planning/README.md` 한 파일뿐임. 확인: `git diff --name-only origin/main...HEAD` 출력이 `planning/README.md` 한 줄
  - [ ] `## 7. 기존 프로젝트 진입 (흐름도 0)` 줄 바로 앞에 빈 줄 한 줄을 더함. 다른 줄은 바꾸지 않음. 확인: `git diff --stat origin/main...HEAD` 가 `1 insertion(+)` 이고 삭제가 없음
  - [ ] 삭제된 줄이 없음. 확인: `git diff origin/main...HEAD -- planning/README.md | grep -c '^-[^-]'` 출력이 `0`
- 범위 밖: 7절 이후 문장 수정, 다른 절의 서식 정리, `planning/templates/` 수정
- 근거: 계획 P-13 / 목표 G-3

## B-025 docs: 프로세스 개선 문서 반영 경로 절에 제안서 보관 위치 문장을 더한다
- 등급: tier:low
- 목표: 개선 담당이 직접 고치지 못하는 파일의 제안서를 어디에 남기는지 `docs/process-improvement.md` 만 읽고 알 수 있음
- 배경: `docs/process-improvement.md` 의 반영 경로 절은 "결정 카드로만 올린다"고만 적고 제안서 보관 위치는 밝히지 않음. 실제 제안서는 `proposals/` 폴더에 `<이슈 번호>-<슬러그>.md` 로 있음(`proposals/36-report-decision-card.md`). 이 문서에서 `proposals` 는 검색되지 않음
- 완료 조건:
  - [ ] 고칠 대상은 `docs/process-improvement.md` 한 파일뿐임. 확인: `git diff --name-only origin/main...HEAD` 출력이 `docs/process-improvement.md` 한 줄
  - [ ] `## 반영 경로` 절 마지막 문단 뒤에 한 문장 이내의 문단 하나를 더함. 내용은 "직접 고칠 수 없는 파일의 개선안은 `proposals/<이슈 번호>-<슬러그>.md` 제안서로 남기며, 예로 `proposals/36-report-decision-card.md` 가 있음"이라는 뜻. 확인: `grep -c 'proposals/' docs/process-improvement.md` 출력이 `1` 이상
  - [ ] 언급한 예시 파일이 실제로 있음. 확인: `ls proposals/36-report-decision-card.md` 가 오류 없이 파일명을 출력함
  - [ ] 삭제된 줄이 없음. 확인: `git diff origin/main...HEAD -- docs/process-improvement.md | grep -c '^-[^-]'` 출력이 `0`
  - [ ] 새 문장에 상 목록 낱말(권한·인증·배포 등)과 회사명·내부 주소·사람 이름이 없음. 확인: 추가된 줄을 직접 읽어 확인함. 변경 줄 앞뒤 맥락 줄에 있는 낱말 때문에 등급 판정이 `tier:mid` 로 올라가면 그 판정을 따름
- 범위 밖: 반영 경로 절의 기존 문장 수정, 신호·주간 보고 절 수정, `proposals/` 안 파일 변경
- 근거: 계획 P-14 / 목표 G-3
