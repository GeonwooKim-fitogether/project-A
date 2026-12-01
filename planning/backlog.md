# 백로그

> 한 줄 요지: README 저장소 구조 표의 `standards/` 누락과 워크플로 행 설명 보충, 자율 루프 절의 실패·재시도 흐름 보충을 더하는 3건. 형식은 `planning/README.md` 3절을 따름.

## B-009 docs: README 저장소 구조 표에 빠진 standards 폴더 행을 더한다
- 등급: tier:low
- 목표: 저장소 최상위 폴더 `standards/` 가 README 저장소 구조 표에서 설명되고 기준서 5개 파일로 링크됨
- 배경: README "저장소 구조" 표는 11개 폴더를 설명하지만 `standards/`(보고·디자인·기획·품질 기준서와 목록 `README.md`)는 없음. 이 폴더는 `planning/README.md` 8절과 `docs/existing-project-onboard.md` 에서 품질 기준서로 언급되지만 README 에서는 어디서도 링크되지 않음
- 완료 조건:
  - [ ] README "저장소 구조" 표에 `standards/` 행 1개 추가: 한 줄 설명(보고·디자인·기획·품질 기준서)과 `standards/README.md` 링크
  - [ ] 설명은 `standards/README.md` 1절의 기준서 목록을 읽고 적음
  - [ ] 기존 행의 형식(폴더·무엇이 들어 있나·자세히 열)을 따름
- 범위 밖: `standards/` 문서 변경, 기존 11개 행 수정, 기준서 상태(초안) 변경
- 근거: 계획 P-1 / 목표 G-3

## B-010 docs: README 저장소 구조 표의 workflows 행에 현황판 게시를 더한다
- 등급: tier:low
- 목표: `.github/workflows/` 행의 설명이 실제 워크플로 8개의 종류를 빠뜨리지 않음
- 배경: README "저장소 구조" 표의 `.github/workflows/` 행은 "PR 검사, 동기화 봇, 브랜치 정리"만 적지만, 같은 폴더의 `integration-board.yml` 은 열린 PR 상태를 모아 현황판을 게시하는 워크플로이며 README "PR 자동 검사" 표에는 이미 등재되어 있음
- 완료 조건:
  - [ ] `.github/workflows/` 행 설명에 현황판 게시를 한 구절로 추가
  - [ ] 추가한 구절이 "PR 자동 검사" 표의 `integration-board.yml` 행 설명과 어긋나지 않음
  - [ ] `.github/workflows/` 의 워크플로 파일 8개가 이 행 또는 "PR 자동 검사" 표 중 한 곳에서 설명됨을 확인함
- 범위 밖: 동기화 봇(`sync-skills.yml`) 설명 정정(이슈 #6 범위), 워크플로 파일 변경, "PR 자동 검사" 표의 기존 행 수정
- 근거: 계획 P-2 / 목표 G-3

## B-011 docs: README 자율 루프 절에 검사 실패 시 재시도와 멈춤 흐름을 더한다
- 등급: tier:low
- 목표: 새 작업자가 "검사가 실패하면 루프가 어떻게 움직이는가"를 README 만 읽고 설명할 수 있음
- 배경: README "자율 루프 작업 흐름" 절은 정상 경로 6단계와 되돌림 한 줄만 설명함. 실패 경로(첫 실패 시 원인을 고쳐 1회 재시도, 같은 검사가 다시 실패하면 멈추고 `needs-attention` 라벨과 세 문장 댓글로 보고)는 `standards/quality.md` ④절과 `.claude/rules/escalation-criteria.md` 1절에만 있음
- 완료 조건:
  - [ ] README 자율 루프 절 끝(되돌림 문단 다음)에 실패 시 흐름 한 문단 추가: 1회 재시도, 재실패 시 멈춤, `needs-attention` 라벨, 세 문장 댓글
  - [ ] 문단 끝에 `standards/quality.md` 와 `.claude/rules/escalation-criteria.md` 링크 추가
  - [ ] 문단 내용이 두 문서의 해당 절과 어긋나지 않음
- 범위 밖: 기존 6단계 문장 수정, 두 문서 변경, 독립 검증 단계 설명(설계 중이라 확정 전)
- 근거: 계획 P-3 / 목표 G-3
