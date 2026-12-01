# 백로그

> 한 줄 요지: 2회차 "보고 양식 표준 다듬기" 5건. 기준서 두 절(B-012·B-013) → 견본(B-014) → 검사 스크립트(B-015) → PR 검사 연결(B-016, 상 등급) 순서. 이슈 #6 교훈에 따라 항목마다 고칠 대상 파일과 확인 명령을 완료 조건에 적음. 기획 승인 전에는 하 등급을 포함해 어떤 항목도 이슈로 등록하지 않음. 형식은 `planning/README.md` 3절을 따름.

## B-012 docs: 보고 기준서에 결정 카드 절을 더한다
- 등급: tier:low
- 목표: 결정이 필요한 보고마다 같은 칸이 같은 순서로 채워지도록, 결정 카드의 칸 10개가 `standards/report.md` 에 정의됨
- 배경: 기준서의 결정 요청은 "최대 한 줄"뿐이고 `docs/plan-review.md` 의 결정 카드는 세 문장만 정함. 2026-11-30 부터 보고에 쓰는 결정 카드는 아래 10칸을 쓰지만 저장소 문서에는 없음
- 완료 조건:
  - [ ] 고칠 대상은 `standards/report.md` 한 파일뿐임. 확인: `git diff --name-only origin/main...HEAD` 출력이 `standards/report.md` 한 줄
  - [ ] ⑦ 점검표 절 바로 앞에 `## ⑧ 결정 카드` 절을 새로 넣고, 기존 ①~⑦ 절의 문장은 바꾸지 않음. 확인: `grep -c '^## ⑧ 결정 카드' standards/report.md` 출력이 `1`, `git diff origin/main...HEAD -- standards/report.md | grep -c '^-[^-]'` 출력이 `0`
  - [ ] 절 안에 칸 표 1개(열: 순서·칸 이름·JSON 키·필수·쓰는 법)를 두고 행 10개를 이 순서로 적음: 번호(`id`, 보고 표의 번호와 같음), 제목(`title`), 중요도(`impact`, 🔴·🟡·🟢 로 시작), 왜 하는가(`why`), 지금 어디쯤인가(`where`, 흐름 그림은 `where_chain` 선택), 결정할 것(`question`, 한 문장), 선택지와 고르면 일어나는 일(`options` 의 `label`·`result`, 추천 하나에 `rec`), 추천과 이유(`recommend`), 자율 가능 범위(`autonomy` 의 `stopped`=멈춘 이유, `rule`=이 기준을 정하면 다음부터 사람 없이 처리되는 것), 회신 문구(`reply`, 건우님이 그대로 복사해 답할 짧은 말)
  - [ ] 확인: ``for k in id title impact why where question options recommend autonomy reply; do grep -q "\`$k\`" standards/report.md || echo "없음: $k"; done`` 출력이 비어 있음
  - [ ] 표 아래에 짧은 예시 카드 1개(일반 문서 수정 과제, 선택지 2개)를 마크다운으로 넣음. 내부 주소·고객 정보·미공개 사양은 넣지 않음
  - [ ] ② 고정 보고 틀의 "의사결정 요청 (없으면 "없음")" 줄은 그대로 두고, ⑧ 절 첫 문단에 "의사결정 요청 한 줄 아래에 결정 카드를 붙인다"고 적어 연결함
- 범위 밖: `.claude/rules/report-format.md`·`.claude/hooks/`·`.claude/settings.json`·`docs/plan-review.md` 변경, ①~⑦ 절 수정, 실적 표(B-013)
- 근거: 계획 P-1 / 목표 G-4

## B-013 docs: 보고 기준서에 자율 처리 실적 표 절을 더한다
- 등급: tier:low
- 목표: 자율 루프가 사람 없이 끝낸 것과 사람 판단에서 멈춘 것을 매 보고에서 같은 칸과 같은 구분으로 셀 수 있음
- 배경: 2026-11-30 보고부터 자율 처리 실적 표(구분·이슈·PR·건수·내용)를 붙였으나 구분 값과 세는 기준이 문서로 정해져 있지 않음. 자율 범위를 넓힐 근거가 되는 숫자라 기준이 흔들리면 비교가 안 됨
- 완료 조건:
  - [ ] 고칠 대상은 `standards/report.md` 한 파일뿐임. 확인: `git diff --name-only origin/main...HEAD` 출력이 `standards/report.md` 한 줄
  - [ ] `## ⑧ 결정 카드` 절 다음, ⑦ 점검표 절 앞에 `## ⑨ 자율 처리 실적 표` 절을 넣음. 확인: `grep -c '^## ⑨ 자율 처리 실적 표' standards/report.md` 출력이 `1`
  - [ ] 칸 4개를 이 순서로 정의함: 구분(`kind`), 이슈·PR(`items`), 건수(`count`, 이슈 수), 내용(`note`). 확인: ``for k in kind items count note; do grep -q "\`$k\`" standards/report.md || echo "없음: $k"; done`` 출력이 비어 있음
  - [ ] 구분 값 4개를 이 순서와 표식으로 정함: 🟢 자동 완료(사람 개입 없음), 🟡 사람 개입 후 완료(이슈 내용을 사람이 고친 뒤 자동으로 끝남), 🟡 사람 결정 후 완료(등급·적용 여부를 사람이 정한 뒤 끝남), 🔴 사람 결정에서 멈춤. 확인: `for k in '자동 완료' '사람 개입 후 완료' '사람 결정 후 완료' '사람 결정에서 멈춤'; do grep -q "$k" standards/report.md || echo "없음: $k"; done` 출력이 비어 있음
  - [ ] 세는 기준 3줄을 적음: GitHub 에서 확인한 값만 쓴다, 표 제목에 확인 시각(KST)을 적는다, 한 이슈는 한 구분에만 센다
  - [ ] 기존 ①~⑧ 절 문장은 바꾸지 않음. 확인: `git diff origin/main...HEAD -- standards/report.md | grep -c '^-[^-]'` 출력이 `0`
- 범위 밖: 결정 카드 절(B-012) 수정, 규칙·훅·설정 변경, 실제 보고 데이터 작성
- 근거: 계획 P-2 / 목표 G-4

## B-014 chore: 결정 카드와 실적 표 견본 JSON 을 더한다
- 등급: tier:low
- 목표: 보고를 만드는 작업 담당이 칸을 기억이 아니라 견본에서 복사해 쓸 수 있음
- 배경: 기준서(B-012·B-013)는 칸을 글로 정하지만, 보고 데이터는 JSON 으로 만듦. 견본이 없으면 칸 이름(예: `stopped`·`rule`)을 매번 다르게 씀
- 완료 조건:
  - [ ] 새 파일 2개만 더함: `templates/report-formats/decision-card.example.json`, `templates/report-formats/autonomy.example.json`. 확인: `git diff --name-only origin/main...HEAD` 출력이 이 두 줄
  - [ ] `decision-card.example.json` 은 `{"decisions":[...]}` 모양에 카드 1개, B-012 의 칸 10개(키 이름 그대로)를 모두 채움. 선택지 2개, 그중 하나만 `"rec": true`
  - [ ] `autonomy.example.json` 은 `{"autonomy":{"title":...,"rows":[...],"summary":...}}` 모양에 B-013 의 구분 값 4개를 한 행씩 채움. 각 행은 `impact`·`kind`·`items`·`count`·`note` 키를 가짐
  - [ ] 두 파일 모두 JSON 으로 읽힘. 확인: `python3 -m json.tool templates/report-formats/decision-card.example.json > /dev/null && python3 -m json.tool templates/report-formats/autonomy.example.json > /dev/null && echo ok` 출력이 `ok`
  - [ ] 예시 값은 일반적인 문서 수정 과제로만 씀. 확인: `grep -nE 'https?://|drive\.google|script\.google|@' templates/report-formats/*.example.json` 출력이 비어 있음
- 범위 밖: 기존 `templates/report-formats/` 파일 3개 변경, `.claude/report-formats/` 추가, 검사 스크립트(B-015)
- 근거: 계획 P-3 / 목표 G-5

## B-015 chore: 결정 카드와 실적 표 형식 검사 스크립트를 더한다
- 등급: tier:low
- 목표: 칸이 빠지거나 값이 틀린 보고 데이터를 사람이 보기 전에 스크립트가 찾아냄
- 배경: 형식 검사가 없으면 B-012~B-014 의 표준은 다시 글로만 남음. `scripts/check-readme-skills.mjs` 처럼 저장소 안 Node 스크립트로 두면 PR 검사(B-016)에 그대로 붙일 수 있음
- 완료 조건:
  - [ ] 새 파일 2개만 더함: `scripts/check-report-standard.mjs`, `scripts/check-report-standard.test.mjs`. 외부 패키지를 쓰지 않고 Node 내장 모듈은 `node:` 접두어로만 가져옴. 확인: `git diff --name-only origin/main...HEAD` 출력이 이 두 줄, `grep -Ec "from '[^.n]|from 'n[^o]" scripts/check-report-standard.mjs scripts/check-report-standard.test.mjs` 의 두 줄이 모두 `:0` 으로 끝남
  - [ ] 사용법: `node scripts/check-report-standard.mjs <파일.json> [...]`. 입력에 `decisions` 가 있으면 카드마다 B-012 의 필수 칸 10개(선택인 `where_chain` 은 제외, `autonomy` 는 `stopped`·`rule` 둘 다 있어야 함)가 비어 있지 않은지, `impact` 가 🔴·🟡·🟢 로 시작하는지, `options` 가 2개 이상이고 `rec` 가 하나뿐인지 봄. `autonomy` 가 있으면 행마다 `kind` 가 B-013 구분 값 4개 중 하나인지, `count` 가 숫자인지 봄
  - [ ] 문제가 있으면 `파일: 카드 <id>: <칸> 없음` 같은 한 줄씩 출력하고 종료 코드 1, 없으면 `✓` 로 시작하는 한 줄과 종료 코드 0
  - [ ] 확인 1: `node scripts/check-report-standard.mjs templates/report-formats/decision-card.example.json templates/report-formats/autonomy.example.json; echo $?` 마지막 줄이 `0`
  - [ ] 확인 2: `node scripts/check-report-standard.test.mjs; echo $?` 마지막 줄이 `0`. 시험은 8건 이상이며 통과 입력 2건(견본 두 파일)과 막혀야 하는 입력 6건(`reply` 없음, `autonomy.rule` 없음, `impact` 표식 없음, `rec` 두 개, 실적 `kind` 가 정한 값 밖, `count` 가 숫자 아님)을 포함함
- 범위 밖: `.github/workflows/` 변경(B-016), 훅 추가, 저장소 밖 보고 생성기 변경, 견본 JSON 수정(필요하면 이 항목을 멈추고 B-014 로 되돌림)
- 근거: 계획 P-4 / 목표 G-5

## B-016 chore: PR 검사에 보고 표준 검사를 붙인다
- 등급: tier:critical
- 목표: 견본 JSON 이나 검사 스크립트를 바꾸는 PR 마다 `report-standard` 검사가 자동으로 돌아 형식이 깨진 채 병합되지 않음
- 배경: `.github/workflows/` 의 신설·변경은 `autonomy-tiers.md` 1절 상 목록(Actions 비용·경로)에 닿아 상 등급임. 그래서 착수 여부를 건우님이 정함
- 완료 조건:
  - [ ] 새 파일 1개만 더함: `.github/workflows/report-standard.yml`. 확인: `git diff --name-only origin/main...HEAD` 출력이 이 한 줄
  - [ ] 트리거는 `pull_request` 이고 `paths` 를 `templates/report-formats/*.example.json`·`scripts/check-report-standard*.mjs`·`standards/report.md` 로 좁힘. 잡 이름은 `report-standard`, 단계는 체크아웃과 `node scripts/check-report-standard.test.mjs`, `node scripts/check-report-standard.mjs templates/report-formats/decision-card.example.json templates/report-formats/autonomy.example.json` 두 명령뿐임
  - [ ] 확인: 이 PR 의 검사 목록에 `report-standard` 가 성공으로 보임 (`gh pr checks <번호>`)
- 범위 밖: 기존 워크플로 8개 변경, 저장소 비밀값·환경 변수 추가, 다른 저장소 전파
- 근거: 계획 P-5 / 목표 G-6
