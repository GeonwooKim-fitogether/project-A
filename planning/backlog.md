# 백로그

> 한 줄 요지: README 에 빠진 `/plan` 커맨드, 기획·개발 구역 에이전트 6개, 기획 폴더 문서 링크를 더하는 3건. 형식은 `planning/README.md` 3절을 따름.

## B-006 docs: README 커맨드 표에 빠진 /plan 행을 더한다
- 등급: tier:low
- 목표: `.claude/commands/` 의 커맨드 6개 전부가 README 커맨드 표에서 설명됨
- 배경: `.claude/commands/` 에 `plan.md` 가 있으나 README "포함된 커맨드" 표(5개 행)에 `/plan` 행이 없음. 이 커맨드는 CC-기획을 불러 `planning/` 의 기획 1~8단계 문서를 쓰거나 갱신하며, 인자로 시드 목적 한 줄 또는 수정 의견을 받음
- 완료 조건:
  - [ ] README "포함된 커맨드" 표에 `/plan` 행 1개 추가: `.claude/commands/plan.md` 링크와 한 줄 설명(기획 1~8단계 문서 작성·갱신, 인자는 시드 목적 또는 수정 의견)
  - [ ] 기존 행의 형식(커맨드·무엇을 해주나요 열)을 따르고 설명은 `plan.md` 의 머리말과 첫 절을 읽고 적음
  - [ ] `.claude/commands/` 의 커맨드 파일 6개 전부가 README 표에 있음을 확인함
- 범위 밖: 표의 기존 행 수정, `.claude/commands/plan.md` 변경, 표 아래 동기화 봇 안내 문장(이슈 #6 범위)
- 근거: 계획 P-1 / 목표 G-3

## B-007 docs: README 에이전트 표에 빠진 기획·개발 구역 에이전트 6개를 더한다
- 등급: tier:low
- 목표: `.claude/agents/` 의 에이전트 11개 전부가 README "포함된 규칙·에이전트" 표에서 설명됨
- 배경: `.claude/agents/` 에 `planner.md`, `improver.md`, `requirements.md`, `hw-developer.md`, `hw-verifier.md`, `sw-verifier.md` 6개가 있으나 README 표에는 `doc-clarifier`·`kimpm`·`kimdesigner`·`kimdeveloper`·`kimqa` 5개만 있음
- 완료 조건:
  - [ ] README 에이전트 표에 위 6개 행 추가: 각 행은 `종류`=에이전트, 이름, 한 줄 설명(각 파일 머리말 `description` 의 역할과 하지 않는 일 기준)으로 적음
  - [ ] 기존 행의 형식(종류·이름·무엇을 해주나요 열)을 따름
  - [ ] `.claude/agents/` 의 에이전트 파일 11개 전부가 README 표에 있음을 확인함
- 범위 밖: 에이전트 파일 변경, 기존 5개 행 수정, 설계 문서(`docs/hw-dev-verification-design.md`·`docs/sw-dev-verification-design.md`) 변경
- 근거: 계획 P-2 / 목표 G-3

## B-008 docs: README 기획 폴더 절에 서비스 등급 문서와 양식 폴더 링크를 더한다
- 등급: tier:low
- 목표: `planning/` 아래 문서와 폴더 전부를 README 기획 폴더 절에서 찾을 수 있음
- 배경: README "기획 폴더" 절은 `purpose.md`·`goals.md`·`roadmap.md`·`plan.md`·`backlog.md` 5개만 나열하지만, `planning/` 에는 `service-grade.md`(이 저장소의 서비스 등급 확정 기록)와 `templates/`(각 문서의 빈 양식)도 있음
- 완료 조건:
  - [ ] README 기획 폴더 절 목록에 `planning/service-grade.md` 링크와 한 줄 설명(서비스 등급 확정 기록) 추가
  - [ ] 같은 목록에 `planning/templates/` 설명 한 줄 추가(각 문서의 빈 양식)
  - [ ] 한 줄 설명은 `planning/README.md` 2절·8절을 읽고 적음
- 범위 밖: `planning/service-grade.md` 의 등급 값 변경, `planning/README.md` 변경
- 근거: 계획 P-3 / 목표 G-3
