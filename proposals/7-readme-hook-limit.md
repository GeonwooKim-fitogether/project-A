# 제안서: README 허용 목록 절의 훅 설명을 실제 상태에 맞게 고친다

- 이슈: https://github.com/GeonwooKim-fitogether/project-A/issues/7
- 등급: tier:critical (권한 설명 문장이라 상 등급 낱말 기준에 닿는다. 애매하면 한 등급 올린다는 규칙에 따라 상으로 둔다)
- 이 제안서를 고르는 이유: 상 등급은 병합하지 않고 건우님이 적용을 결정한다. 대상 파일(README.md)은 이 PR 에서 고치지 않는다.

## 왜 필요한가 (근거)

README 의 "남아 있는 한계 하나" 절(241행, 243행)은 두 가지를 말한다.

1. "지금 구성에서 데이터를 지우는 SQL 은 묻지 않고 실행됩니다."
2. 쿼리문을 읽어 판단하는 훅은 "지금은 그 방식을 쓰지 않고 있습니다."

실제 상태는 다르다.

- `.claude/hooks/sql-write-guard.py` 가 존재한다.
- `.claude/settings.json` 의 `PreToolUse` 에 두 곳으로 등록돼 있다. 하나는 `Bash|PowerShell` 매처, 다른 하나는 `mcp__.+__(execute_sql|apply_migration)|mcp__github__actions_run_trigger` 매처다.
- 규칙 문서 `.claude/rules/db-write-permission.md` 는 이 훅이 조회는 통과시키고 쓰기는 일회용 열쇠 없이는 막는다고 정한다.

따라서 README 의 두 문장은 현재 상태와 반대다.

## 바꿀 파일과 위치

`README.md` 의 "### 남아 있는 한계 하나" 절, 241행과 243행.

## 적용할 정확한 변경

```diff
--- a/README.md
+++ b/README.md
@@ -238,9 +238,9 @@
 
 ### 남아 있는 한계 하나
 
-MCP 도구의 규칙은 **도구 단위로만** 걸 수 있고, 도구에 넘기는 값으로는 가를 수 없습니다. 그래서 `execute_sql` 하나 안에서 `select`(조회)와 `delete`·`drop`(삭제)을 구분하지 못합니다. **지금 구성에서 데이터를 지우는 SQL 은 묻지 않고 실행됩니다.**
+MCP 도구의 규칙은 **도구 단위로만** 걸 수 있고, 도구에 넘기는 값으로는 가를 수 없습니다. 그래서 `execute_sql` 하나 안에서 `select`(조회)와 `delete`·`drop`(삭제)을 허용 목록만으로는 구분하지 못합니다.
 
-이것까지 막으려면 설정만으로는 안 되고, 쿼리문을 읽어 조회인지 판단하는 `PreToolUse` 훅을 붙여야 합니다. 지금은 그 방식을 쓰지 않고 있습니다.
+이 틈은 `.claude/hooks/sql-write-guard.py` 훅이 메웁니다. 이 훅은 `.claude/settings.json` 의 `PreToolUse` 에 등록돼 있어, 쓰기 SQL 은 사람이 승인하기 전까지 막힙니다. 동작과 승인 절차는 [데이터베이스 쓰기 규칙](.claude/rules/db-write-permission.md)을 봅니다.
 
 ### 추가 / 수정
 
```

## 적용 방법

- 건우님이 저장소 루트에서 이 diff 블록만 `proposals/7-readme-hook-limit.diff` 같은 파일로 저장해 `git apply` 로 적용하거나, README.md 241행과 243행에 위의 새 문장을 직접 붙여넣는다.
- 훅 설명은 규칙 문서 링크로 대신했고 규칙 내용은 다시 적지 않았다.

## 건우님 결정 카드: 표와 JSON 예시가 설정과 어긋난 곳

이슈 완료 조건 3번에 따라 확인한 결과다. 이 제안서의 diff 는 이 부분을 고치지 않는다.

### 결정 요청: README 의 허용 규칙 표와 JSON 예시를 실제 설정에 맞출지

- **트리거**: 보안·권한 설명이라 건우님 결정 대상이다.
- **무엇이 걸려 있나**: 읽는 사람이 README 를 보고 새 저장소에 설정을 베끼면 실제보다 좁거나 다른 권한이 들어간다. 위험은 낮고 되돌리기는 쉽다.
- **어긋난 곳**:

| 위치 | README 내용 | 실제 `.claude/settings.json` |
|---|---|---|
| "지금 들어 있는 규칙" 표 | allow 는 `mcp__Supabase__execute_sql`, `mcp__github` 둘, ask 는 github 도구 다섯 | allow 에 `mcp__supabase-readonly`, git·gh 명령(Bash·PowerShell), `Edit(./**)` 등 수십 개가 더 있다 |
| 같은 표 | ask 는 github 도구 다섯뿐 | ask 에 main 푸시, 강제 푸시, 브랜치 삭제, `gh repo`·`gh api`·`gh secret`, `Edit(/.claude/**)` 등이 더 있다 |
| 237행 | `apply_migration` 은 allow 에 없어 사람에게 묻는다 | allow 에 없는 것은 맞지만, 훅이 쓰기를 막는 판정을 따로 한다 |
| "기존 repo에 지금 바로 적용하기" JSON | 위 표의 두 allow 와 다섯 ask | 위와 같은 이유로 실제보다 좁은 예시다 |

- **옵션**:

| 옵션 | 비용 | 위험 | 되돌리기 |
|---|---|---|---|
| A. 이 이슈에서는 한계 절만 고치고 표·JSON 은 후속 이슈로 둔다 | 공수 작음 | 표가 당분간 실제보다 좁다 | 쉬움 |
| B. 표와 JSON 예시도 실제 설정에 맞춰 다시 쓴다 | 공수 중간 | 예시를 베끼는 사람에게 넓은 권한이 퍼질 수 있다 | 쉬움 |

- **추천**: A. 이 이슈의 범위는 한계 절이고, 표·JSON 은 "어느 규칙까지 예시로 보여 줄지"가 정해져야 한다. 전문 검증: README 와 `.claude/settings.json` 을 직접 대조했다.
- **무응답 시 기본 행동**: 한계 절 변경만 적용 대상으로 두고 표·JSON 은 건드리지 않는다.

## 영향과 되돌리는 방법

- 영향: README 두 문단의 문장만 바뀐다. 동작, 설정, 훅은 바뀌지 않는다.
- 되돌리기: 적용한 커밋을 `git revert` 한다.

## 위험

- 거의 없다. 다만 README 가 권한 구성을 설명하는 문서이므로, 문장이 실제와 다시 어긋나지 않게 훅이나 설정을 바꾸는 PR 에서 함께 확인해야 한다.
