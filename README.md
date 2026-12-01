# 사내 Claude Tools 🛠️

> 통합 현황판: 이 저장소의 GitHub Pages 주소(Settings ▸ Pages)에서 봄. 이 저장소의 PR 흐름만 보여 줌

> **작업 등급** — PR 을 하·중·상 중 어느 등급으로 보고 누가 병합하는지는 [자율 병합 등급 규칙](.claude/rules/autonomy-tiers.md)에 있습니다.

사내 팀의 **Claude Code 공용 자산 창고 + 새 프로젝트 템플릿**입니다.
"공용 자산"은 스킬·규칙·에이전트·커맨드 네 가지를 말합니다. 이 repo 하나가 아래 다섯 가지 역할을 합니다:

1. **스킬 창고** — 모든 공용 스킬이 `.claude/skills/` 에 들어있습니다. 스킬은 여기서만 편집합니다.
2. **공용 규칙 창고** — 모든 프로젝트가 함께 지켜야 하는 규칙(예: 채팅·문서 어투 규칙)이 `.claude/rules/` 에 들어있습니다. 규칙도 여기서만 편집합니다. `.claude/rules/*.md` 는 세션 시작 시 Claude Code가 **자동으로 읽습니다**(CLAUDE.md와 같은 우선순위). 그래서 파일만 내려가면 별도 설정 없이 바로 적용됩니다. 어떤 규칙이 있는지는 아래 [공용 규칙](#-공용-규칙) 표에 있습니다.
3. **공용 에이전트 창고** — 모든 프로젝트에서 불러 쓰는 서브에이전트가 `.claude/agents/` 에 들어있습니다. 예를 들어 `doc-clarifier` 는 안 읽히는 마크다운 문서를 구조적·논리적·시각적으로 다시 써 주는 편집자 에이전트입니다. `.claude/agents/*.md` 는 서브에이전트로 **자동 등록**되므로, 파일만 내려가면 바로 부를 수 있습니다.
4. **공용 커맨드 창고** — 세션에서 `/이름` 으로 직접 부르는 지휘·게이트 도구가 `.claude/commands/` 에 들어있습니다. 에이전트가 "불려 오는 전문가"라면 커맨드는 **메인 세션이 직접 맡는 역할**이라, 서브에이전트를 실제로 띄워 여러 전문가를 지휘하거나 PR·머지를 관문으로 검사할 수 있습니다. `.claude/commands/*.md` 는 슬래시 커맨드로 자동 등록됩니다. 어떤 커맨드가 있는지는 아래 [포함된 커맨드](#-포함된-커맨드) 표에 있습니다.
5. **프로젝트 템플릿** — 이 repo에서 **"Use this template"** 으로 새 프로젝트를 시작하면,
   스킬·규칙·에이전트·커맨드가 그대로 따라가 **클라우드·로컬 어디서든 자동 로드**됩니다.

> 💡 Claude Code 웹/클라우드에는 플러그인·마켓플레이스 기능이 없습니다. 그래서 스킬을
> **파일 자체로 repo에 넣는(vendor)** 이 방식이 클라우드·로컬 모두에서 동작하는 정공법입니다.

---

## 🚀 새 프로젝트 시작하기

1. 이 repo에서 초록색 **`Use this template`** ▸ **`Create a new repository`** 클릭
2. 새 repo를 Claude Code(웹·데스크톱·터미널)로 열기
3. 끝. 세션 시작 시 네 가지가 모두 자동으로 붙습니다.
   - **스킬**: `/` 를 눌러 `humanizer`, `superpower` 등이 보이면 성공.
   - **규칙**: `.claude/rules/*.md` 가 세션 시작 시 자동 로드됩니다(예: 채팅·문서 어투 규칙).
   - **에이전트**: `.claude/agents/*.md` 가 서브에이전트로 자동 등록됩니다(예: `doc-clarifier`).
   - **커맨드**: `.claude/commands/*.md` 가 슬래시 커맨드로 자동 등록됩니다(예: `/orchestrate`).

> 로컬에서 쓸 거면 만든 repo를 `git clone` 하면 됩니다. `.claude/skills/`·`.claude/rules/`·`.claude/agents/`
> 가 그대로 따라오니 로컬 Claude Code에서도 똑같이 자동 로드됩니다. 별도 설치·명령어 없음.

---

## 🗺️ 저장소 구조

최상위 폴더마다 무엇이 들어 있는지 한눈에 보는 표입니다. 오른쪽 열의 링크를 따라가면 그 폴더를 자세히 설명한 절이 나옵니다.

| 폴더 | 무엇이 들어 있나 | 자세히 |
|---|---|---|
| `.claude/skills/` | 모든 프로젝트가 함께 쓰는 공용 스킬 | [스킬 목록](#-스킬-목록) |
| `.claude/rules/` | 세션 시작 시 자동으로 읽히는 공용 규칙(코어)과 `reference/` 부록 | [공용 규칙](#-공용-규칙) |
| `.claude/agents/` | 서브에이전트로 자동 등록되는 공용 에이전트 | [포함된 규칙·에이전트](#-포함된-규칙에이전트) |
| `.claude/commands/` | 세션에서 `/이름` 으로 부르는 지휘·게이트 커맨드 | [포함된 커맨드](#-포함된-커맨드) |
| `.claude/workflows/` | 커맨드와 검사가 부르는 워크플로 스크립트(예: 자산 그래프 검사기, PR 게이트 검사기) | [PR 자동 검사](#-pr-자동-검사-github-actions) |
| `.claude/hooks/` | 도구 호출 직전에 규칙을 실제로 강제하는 훅과 그 시험 | [공용 규칙](#-공용-규칙) |
| `docs/` | 시스템층 설계 문서(`docs/system-layer/`), 검증 설계, 교훈 기록 등 | [시스템층 설계 문서](#-시스템층-설계-문서) |
| `planning/` | 기획 1~8단계 산출물(목적·목표·로드맵·계획·백로그) | [`planning/README.md`](planning/README.md) |
| `standards/` | 보고·디자인·기획·품질 기준서 네 개와 목록 문서(모든 봇과 작업 담당의 공통 잣대, 현재 초안) | [`standards/README.md`](standards/README.md) |
| `scripts/` | 저장소 점검용 스크립트(예: README 스킬 표 드리프트 검사, 결정 카드·자율 처리 실적 표 보고 데이터 형식 검사 `check-report-standard.mjs`) | [스킬 목록](#-스킬-목록) |
| `templates/` | 새 저장소가 복사해 쓰는 견본(워크플로 호출부, 보고 양식, 웹앱 환경 표준) | [PR 자동 검사](#-pr-자동-검사-github-actions) |
| `.github/workflows/` | GitHub Actions 워크플로(PR 검사, 동기화 봇, 브랜치 정리, 통합 현황판 게시) | [PR 자동 검사](#-pr-자동-검사-github-actions) |

---

## 📚 스킬 목록 <!-- 포함된 스킬: scripts/check-readme-skills.mjs 가 이 표지로 스킬 표를 찾는다 -->

| 스킬 | 무엇을 해주나요 |
|------|----------------|
| `agent-memory` | 세션 작업을 로컬에 저장하고 다음 세션에서 필요한 맥락만 복원 |
| `andrepathy` | AI의 흔한 코딩 실수 4가지를 막는 코딩 규칙 |
| `claude-video` | 영상을 빠르게 분석·요약·질의응답 (채팅, 파일 없음) |
| `claude-video-learning` | 영상을 **교육자료**로 — 영상별 폴더에 가로 PDF + 인터랙티브 HTML, 핵심 도식을 벡터(SVG)로 재구성 |
| `ceo-brief` | 의사결정자 보고의 형식 정본 — 5장 두괄식(첫 화면 하나에 결론·핵심 수치·장별 흐름·대표 도표, 나머지 장은 접어 두고 펼쳐 보기. 장마다 결론 헤드라인 → 도표 → 근거, 문단 대신 도표와 짧은 구), 변화 보고에는 As-Is/To-Be 플로차트, 마지막 장은 결정 카드로 끝나는 자체완결 HTML 브리프. 메인 세션·kimpm·doc-clarifier·/orchestrate 가 총괄 대상 보고를 만들 때 이 규격을 따른다 |
| `design-taste-frontend` | 안티슬롭 프론트엔드 — 브리핑을 읽고 방향을 정해 '템플릿 티' 없는 랜딩·포트폴리오·리디자인을 생성 (커뮤니티 Taste 스킬) |
| `drbfm-qa` | 개정 전/후 스키매틱을 비교해 변경점을 도출하고 사내 표준 양식(개선 내용 정의 + As Is/To Be 회로도 + CheckList 11항목 자동 점검)의 DRBFM-QA HTML 생성 |
| `find-skill` | 목적에 맞는 스킬을 카탈로그에서 찾아줌 |
| `firmware-map` | 펌웨어/임베디드 C 코드베이스를 인터랙티브 HTML로 시각화 |
| `frontend-design` | 'AI 슬롭' 디자인을 막고 세련된 UI 결과물 유도 |
| `grill-me` | 코드 짜기 전 요구를 끝까지 캐물어 결정할 게 없어질 때까지 파고드는 취조 세션 진입점 (`grilling` 호출) |
| `grilling` | 계획·설계를 한 번에 하나씩 질문하며 물고 늘어져 공유된 이해에 도달 (grill-me의 실제 엔진) |
| `hardware-map` | 회로도(스키매틱) PDF를 기능 블록·버스 관계도 + 블록 상세 + 회로도·전 부품 역할표를 담은 인터랙티브 HTML로 생성 (DRBFM 회로 리뷰·비전문가 이해용) |
| `humanizer` | AI 문체를 제거하고 자연스러운 사람 말투로 재작성 |
| `integration-board` | 여러 팀의 일이 아직 하나의 제품으로 맞물리는지 한 장으로 보여 주는 통합 현황판 HTML 생성. 고정 엔진 + 프로젝트 config + 회차 data 구조라 **판이 매번 같고**, 판정·건수는 사람이 적는 게 아니라 엔진이 계산한다. 처음 쓴다면 [사용 안내서](.claude/skills/integration-board/USER-GUIDE.html)(보드를 만드는 법)를, 다 만들어진 보드를 앞에 두고 무엇을 결정할지 모르겠으면 [읽는 법](.claude/skills/integration-board/READING-GUIDE.html)(총괄용 3~5분 절차)을 브라우저로 열어 보라. **사실을 손으로 옮기지 않고 사건마다 자동으로 갱신·게시**할 수도 있다 — [자동 수집](.claude/skills/integration-board/reference/board-collect.md) 참고. |
| `ponytail` | 과잉 코드 억제 — "이미 있나 / 한 줄로 되나" 사다리로 가장 게으른(최소) 구현을 강제 |
| `progress-dashboard` | 프로젝트의 결정 로그·워크리스트·git을 읽어 Director 대시보드(스윔레인 보드)로 진행상황을 단일 HTML로 렌더. 내용은 프로젝트별 `dashboard.config.json`로 교체 |
| `qa-swarm` | 이해관계자 페르소나(L1·L2)를 subagent로 띄워 앱을 직접 써보게 하며 놓친 엣지·막힘·다자 마찰을 발견하는 QA 하네스 |
| `remotion` | React 기반 영상 제작의 타이밍·싱크 오류 교정 |
| `skill-creator` | 새 스킬을 코드·테스트·패키징까지 자동 생성 |
| `superpower` | 스펙→계획→테스트를 강제하는 시니어 개발 워크플로 |
| `understand` | 코드베이스 의존성 지식 그래프 생성 및 시각화 |
| `webapp-testing` | 로컬 웹앱을 Playwright로 구동·테스트·스크린샷·로그 확인 |
| `workflow-designer` | 업무·시스템 흐름을 점검해 시각화. 도메인 이름만 주면(예: PLM·웨어러블) 질문·조사를 거쳐 비전문가용 다층 워크플로로 풀어 아티팩트로 보여줌 |

> 아래 스킬은 커뮤니티 오픈소스를 그대로 들여온(vendored) 것입니다(모두 MIT, 각 폴더에 원본 LICENSE 포함): `design-taste-frontend`([Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill)), `ponytail`([DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail)), `grill-me`·`grilling`([mattpocock/skills](https://github.com/mattpocock/skills)).

---

## 📦 포함된 규칙·에이전트

스킬 외에 공용 규칙과 에이전트도 함께 배포됩니다.

| 종류 | 이름 | 무엇을 해주나요 |
|------|------|----------------|
| 규칙 | `communication.md` | 채팅·문서를 압축된 기호 대신 한 번에 읽히는 문장으로 쓰게 하는 어투 규칙. 세션 시작 시 자동 로드 |
| 에이전트 | `doc-clarifier` | 안 읽히는 마크다운을 구조적·논리적·시각적으로 다시 써 주는 편집자. "이 문서 정리해 줘"로 호출 |
| 에이전트 | `kimpm` | 필요할 때 불러쓰는 시니어 PM 파트너. 목표를 못 박고, 세 내장 능력 — "깊은 심의"(결정)·"깊은 설명"(다섯 사상가의 사고 렌즈)·"깊은 보고"(목적에 맞춘, 소제목만 훑어도 스토리가 서는 구조적·시각적 보고) — 으로 일하며, 팀 스킬을 지휘해 완결성 있는 결과를 냄. 글보다 표·도식·그래프, 그 분야 세계 상위 제품을 레퍼런스로 삼음. "KimPM 불러줘"로 호출 |
| 에이전트 | `kimdesigner` | 필요할 때 불러쓰는 시니어 프로덕트 디자이너 파트너. CSS만 써 놓고 끝내지 않고, 화면을 실제로 렌더해 스크린샷을 눈으로 본 뒤 다섯 렌즈(레이아웃·간격, 타이포·위계, 색·대비, 상호작용·상태, 일관성)로 진단해 고치는 "시각 반복 루프"로 완성도를 냄. 초기 디자인은 `frontend-design`(디자인 방향)과 `superpower`(스펙·계획)를 함께 씀. 화면 글자는 단어·숫자만(설명 문장 0개 목표), 그 분야 세계 상위 제품을 레퍼런스로 삼음. "이 화면 디자인 봐줘 / 다듬어줘"로 호출 |
| 에이전트 | `kimdeveloper` | 필요할 때 불러쓰는 시니어 개발자 파트너. 코드만 쏟아내고 끝내지 않고, 설계로 열고(`superpower`·`grill-me`로 스펙·요구 취조) 절제해 구현하고(`andrepathy`·`ponytail`로 과잉 억제) 실제로 빌드·실행·테스트해 동작을 확인한 뒤 닫는 "구현 루프"를 돎. 디자이너의 프로토타입을 픽셀이 아니라 의도로 재현하고, 코드베이스의 스택·규약을 먼저 읽어 그 위에서 짬. "이거 구현해줘 / 이 시안대로 만들어줘"로 호출 |
| 에이전트 | `kimqa` | 필요할 때 불러쓰는 시니어 QA(품질보증) 파트너. "통과했다"로 끝내지 않고, 시작 전에 무엇이 품질인지 먼저 물어 기준을 세운 뒤 `qa-swarm`으로 실제 사용자처럼 써보며 막힘·엣지·다자 마찰을 찾음 — Layer 1(넓이, 정보 없는 첫 사용자)·Layer 2(깊이, 작정한 전문가). 무엇을 확인했고 무엇을 못 했는지 커버리지 장부로 정직하게 남김. 코드 레벨 검증은 kimdeveloper, 하드웨어 설계 품질은 drbfm-qa의 몫이라 kimqa는 다루지 않음. "이거 QA 해줘 / 품질 검증해줘"로 호출 |
| 에이전트 | `planner` | CC-기획. 시드 목적 한 줄·기존 기획 문서·개발 중 발견한 문제·수정 의견을 받아 기획 1~8단계(목적·목표·로드맵·계획·검토·백로그) 문서를 `planning/` 에 쓰고 갱신해 PR 하나 크기의 백로그 항목을 만듦. 코드 변경·이슈 등록·병합은 하지 않음. "기획 돌려줘 / 백로그 채워줘"로 호출 |
| 에이전트 | `improver` | CC-개선. 재시도·가드 차단·도구 거부·비용·사람 개입 같은 운영 신호를 읽고 문서·프롬프트·스크립트·기준서의 작은 개선을 PR 하나 크기로 제안·작성함. 설정·훅·규칙·권한·비밀정보는 직접 고치지 않고 제안서만 남기며, 로드맵 변경은 기획에 넘김 |
| 에이전트 | `requirements` | CC-요구사항. 배분된 이슈를 개발이 바로 착수할 수 있는 사양(목적·수용 기준·범위·제약)으로 확정하고, 개발 세션과 기술 제약·대안을 주고받아 사양을 조정함. 코드를 작성하거나 PR을 병합하지 않음. "요구사항 정리 / 수용 기준 확정"으로 호출 |
| 에이전트 | `hw-developer` | CC-HW개발. 배분된 이슈와 사양을 받아 대상 하드웨어(착용형 본체·주변 장치·PCB/PCBA)의 작업 묶음을 만들고, HW검증과 시험 결과·재현 조건을 주고받으며 수정본을 다시 제출함. 사양을 단독 확정하거나 PR을 병합하지 않음. "HW 개발 / 시험 계획 작성"으로 호출 |
| 에이전트 | `hw-verifier` | CC-HW검증. HW개발이 올린 작업 묶음을 별도 세션에서 수용 기준과 시험 계획대로 재현·측정하고, 결함은 재현 조건과 함께 개발에 돌려보낸 뒤 수정본을 다시 검증함. 설계를 고치거나 PR을 병합하지 않음. 시험 성적서·현장 검증 자료를 읽을 때 호출 |
| 에이전트 | `sw-verifier` | CC-SW검증. SW개발이 올린 PR을 별도 세션에서 수용 기준대로 재현·시험하고, 결함은 재현 조건과 함께 개발에 돌려보낸 뒤 수정본을 다시 검증함. 코드를 고치거나 PR을 병합하지 않음. 자동 루프가 반영 직전에 호출 |

---

## 🧭 포함된 커맨드

커맨드는 세션에서 `/이름` 으로 직접 부르는 도구입니다. 에이전트와의 차이는 **누가 그 역할을 맡느냐**입니다. 에이전트는 메인 세션이 별도로 띄우는 서브에이전트라 또 다른 서브에이전트를 띄우지 못하는데, 커맨드는 **메인 세션 자신이 그 역할을 맡으므로** 서브에이전트를 실제로 띄워 여러 전문가를 지휘할 수 있습니다. 그래서 지휘·게이트 성격의 도구는 에이전트가 아니라 커맨드로 만들었습니다.

| 커맨드 | 무엇을 해주나요 |
|------|----------------|
| [`/orchestrate`](.claude/commands/orchestrate.md) | **KimLead — 팀 총괄(세로축).** 큰 요청 하나를 단계로 분해해 Kim 전문가들(`kimpm`·`kimdesigner`·`kimdeveloper`·`kimqa`·`doc-clarifier`)을 실제로 호출해 지휘하고, 앞 단계의 산출을 다음 단계에 물려주며, 판돈 큰 산출은 적대 검증 게이트를 거쳐 결과를 하나로 통합해 정직하게 마감합니다. 처음 쓴다면 [KimLead 사용가이드](docs/system-layer/kimlead-guide.md)를 먼저 읽으세요 — 언제 부르고 언제 부르지 않는지, 무엇이 돌아오는지, 사람이 판단해야 하는 것이 무엇인지를 사용자 관점으로 정리해 두었습니다. |
| [`/kimorchestrator`](.claude/commands/kimorchestrator.md) | **KimOrchestrator — 시스템 오케스트레이터(가로축).** 아무것도 새로 만들지 않고, 여러 파트를 가로지르는 정합(척추·데이터 모델·디자인·파트 간 흐름·머지 순서)을 상시 지킵니다. 시스템층 장치(스윕·게이트·머지 게이트·현황판·계약 레지스트리)를 부려 예외와 갈림길만 사람에게 올립니다. 처음 쓴다면 [KimOrchestrator 사용가이드](docs/system-layer/kimorchestrator-guide.md)를 먼저 읽으세요 — 무엇을 대신 정하고 무엇이 사람에게 올라오는지, 어떤 장치를 언제 부리는지, 그리고 지시문이 가리키지만 이 repo에는 없는 참조 두 개(계약 레지스트리·문서 거버넌스)를 그때 무엇으로 대신 판정하는지를 사용자 관점으로 정리해 두었습니다. |
| [`/pr-gate`](.claude/commands/pr-gate.md) | **PR 크로스컷 게이트.** PR 하나를 시스템 관점 네 축으로 검토합니다 — 바꾼 것에 맞는 문서를 같이 갱신했나, 척추를 어기지 않나, 다른 파트가 쓰는 공유물을 건드리나, 만든 것이 화면에 실제로 연결되고 실환경에 적용됐나. 이 중 **기계로 판정 가능한 부분은 `pr-gate-check.yml`이 PR마다 자동으로** 돌고(아래 PR 자동 검사 참고), 판단이 필요한 잔여만 이 커맨드로 봅니다. |
| [`/sysreport`](.claude/commands/sysreport.md) | **통합 현황판 + 결정 큐.** 파트별로 흩어진 팀 보고를 모아 시스템 전체 현황판 하나와 결정 큐 하나로 종합합니다. 중복 결정은 합치고, 파트끼리 충돌하는 결정은 최우선으로 올려 총괄이 볼 것을 두 개로 줄입니다. |
| [`/plan`](.claude/commands/plan.md) | **기획 1~8단계 실행.** CC-기획(`planner`)을 불러 `planning/` 의 기획 문서를 쓰거나 갱신합니다. 인자로 시드 목적 한 줄 또는 수정 의견을 받고, 결과가 `planning/` 안에만 있는지와 백로그 형식을 확인한 뒤 세 문장으로 보고합니다. 기획 PR 생성과 이슈 등록은 이 커맨드가 하지 않습니다. |
| [`/merge-gate`](.claude/commands/merge-gate.md) | **머지 게이트.** 오래된 base에서 딴 브랜치를 최신화 없이 머지해 **남의 최신 작업이 조용히 되돌아가는 사고**를 막습니다. 최신화 확인, `/pr-gate` 재실행, 계약 충돌 교차 탐지, 되돌림 사전 시뮬레이션을 거친 뒤 머지 큐로 하나씩 직렬 머지합니다. |

> 커맨드도 스킬·규칙·에이전트와 똑같이 **이 repo의 `.claude/commands/` 에서만** 관리합니다. 동기화 봇(`.github/workflows/sync-skills.yml`)이 `.claude/commands/` 와 `.claude/workflows/` 도 봇을 수동으로 돌리면 함께 내려옵니다.

---

## 🔄 스킬 추가 / 수정 / 삭제 (관리자용)

스킬은 **이 repo의 `.claude/skills/` 에서만** 관리합니다.

- **수정**: `.claude/skills/<스킬>/SKILL.md` 를 고치고 커밋.
- **추가**: `.claude/skills/<새스킬>/SKILL.md` 를 만들고 커밋.
- **삭제**: 해당 폴더를 지우고 커밋.

### 하위 프로젝트는 어떻게 최신이 되나 (수동 실행 전용)
이 템플릿에는 `.github/workflows/sync-skills.yml`(자가 동기화 봇)이 들어있습니다.
**지금은 자동 실행이 꺼져 있고**, 그 repo의 Actions 탭에서 직접 실행해야 이 창고의
`.claude/skills/` · `.claude/rules/` · `.claude/agents/` · `.claude/commands/` · `.claude/workflows/` 와
[공용 도구 허용 목록](#-공용-도구-허용-목록-관리자용)을 자기 repo로 받아옵니다.
자동 실행을 끈 이유는 공개 저장소라 자동 동기화를 하면, 회사 내용이 들어 있는 원본 템플릿을 그대로 가져오게 되기 때문입니다(`sync-skills.yml` 21행 주석).

> ⚠️ **동기화 봇은 `.claude/` 만 내려보냅니다.** `.github/workflows/` 와 각 repo의 `CLAUDE.md` 는
> 동기화 대상이 아니라 저장소별로 관리합니다 — GitHub 이 봇의 토큰으로는 워크플로 파일을 고치는
> 푸시를 거절하기 때문입니다. 그래서 **PR 검사(`pr-gate-check.yml`)는 복사하지 않고 불러 씁니다**:
> 저장소에는 `templates/workflows/pr-checks.yml` 을 복사한 10줄짜리 호출부만 두고, 본체는 창고의
> 파일을 `workflow_call` 로 가리킵니다. 창고를 고치면 다음 실행부터 모든 저장소에 반영됩니다.
> `gate / gate` 를 머지 필수 검사로 건 저장소는 짝 파일 `templates/workflows/pr-checks-bot-ready.yml` 도
> 함께 복사합니다 — 동기화 봇이 연 초안 PR 이 Ready 가 될 때 검사를 돌리는 호출부입니다.
> 그 밖의 워크플로(정리 봇·동기화 봇)는 여전히 저장소마다 **직접 넣어야** 합니다("Use this template"로
> 새로 만든 repo는 함께 물려받습니다). 봇은 돌 때마다 창고와 다른 워크플로를 경고로 알립니다.

## 🚦 PR 자동 검사 (GitHub Actions)

PR이 열리거나 갱신될 때 자동으로 도는 검사들입니다. 사람이 매번 기억해서 확인하던 규칙을 검사로 격상한 것입니다.

| 워크플로 | 무엇을 검사하나 | 상태 |
|---|---|---|
| `pr-gate-check.yml` | **브랜치·PR 검사 (한 잡)** — 2026-10-02 에 셋을 합쳤다. ① **크로스컷 게이트 (결정론적)**: [`/pr-gate`](.claude/commands/pr-gate.md)의 네 축에서 기계로 판정 가능한 전부 — 문서 갱신 매트릭스 · 척추 컬럼 · 계약 레지스트리 · 배선·적용(고아 코드 · 진입점 · 적용 꼬리표 · 죽은 스위치). ② **브랜치 이름·PR 제목 형식** — 위반은 별도 체크 `naming` 으로만 빨갛게(머지를 막지 않음). ③ **브랜치 겹침 알림** — 같은 파일을 만지는 다른 브랜치. ④ **검사 실행 가능 여부** — PR 이 base 와 충돌해 `pull_request` 검사가 아예 안 도는 상태를 빨간 체크로 알린다. LLM·시크릿 불필요. **아래 저장소는 이 파일을 복사하지 않고 `workflow_call` 로 부른다** — 호출부 견본 `templates/workflows/pr-checks.yml` | 게이트 1단계(경고, `strict` 입력으로 차단) / 이름·겹침: 알림 / 충돌: 빨강 |
| `file-registry.yml` | 파일 등록부에 없는 새 파일(반발산 게이트) | 1단계(경고) |
| `readme-skills.yml` | 스킬 폴더가 추가됐는데 README 표에 행이 없는 드리프트 (창고 전용) | 차단 |
| `asset-graph.yml` | **자산 그래프 정합** — "함께 움직여야 하는" 자산 묶음(예: db-write 규칙 + 훅 + 설정)이 반쪽만 있는지, 문서가 가리키는 파일이 없는 죽은 참조인지, 규칙이 README 표에 빠졌는지를 `.claude/workflows/asset-graph.json`(정본 그래프) 기준으로 검사한다. 검사기는 `.claude/workflows/asset-graph-check.mjs`이고 동기화 봇이 하위 저장소로도 내려보낸다 | 1단계(경고) |
| `environment-standard-check.yml` | **웹앱 환경 표준** — 환경 규칙·로컬 PostgreSQL Compose·환경변수 계약·DB 변경 요청서가 함께 있는지와 문법을 검사한다. AI/API 호출 없음 | 차단 |
| `branch-pr-policy.yml` | **브랜치·PR 정리** — 머지되면 head 브랜치를 지우고, 매주 main 에 머지된 채 남은 브랜치를 지우며 14일 이상 방치된 열린 PR 을 잡 요약에 나열한다. (PR 이 열릴 때의 이름·제목 형식 검사는 2026-10-02 에 `pr-gate-check.yml` 로 옮겼다.) API 키 불필요 | 정리: 자동 |
| `integration-board.yml` | **통합 현황판 게시** — 열린 PR 의 충돌·정체 일수·실패한 검사 같은 사실을 GitHub 에서 모아 현황판을 GitHub Pages 에 게시한다. main 에 푸시될 때, 다른 검사 워크플로가 끝날 때, 30분마다, 수동 실행(`workflow_dispatch`) 때 돈다. PR 사건에는 일부러 매달지 않았다(검토 전 코드로 게시 권한 작업을 돌리지 않기 위해) | 게시: 자동 |
| `sync-skills.yml` | **동기화 봇** — 수동 실행 전용이라 PR 에서는 돌지 않는다(자세한 설명은 위 동기화 봇 절 참고) | 수동 |

### 게이트가 두 경로로 나뉘어 있는 이유

크로스컷 게이트는 **기계 검사와 판단 검사로 갈라져** 있습니다. 이 구분을 알아야 "초록불인데 왜 통과가 아닌가"를 오해하지 않습니다.

- **기계 검사(`pr-gate-check.yml`, 자동, 비용 없음).** 네 축에서 기계로 판정 가능한 것을 전부 봅니다. 두뇌는 `.claude/workflows/pr-gate-check.mjs` 하나이고 워크플로는 그것을 부르는 얇은 호출부입니다. `.claude/` 안에 있으므로 동기화 봇이 파생 저장소로 내려보냅니다.
- **판단 검사(`/pr-gate`, 사람이 세션에서 호출).** 기계가 판정할 수 없는 잔여를 봅니다 — "이것이 계약 자체를 바꾸는 변경인가", "UI 재설계가 시안 수용 기준에 맞는가", 발견의 심각도 가늠. 세션 안에서 도니 **추가 비용이 없습니다.**

**왜 이렇게 갈랐나.** 처음에는 게이트 전체를 Claude를 API로 부르는 워크플로로 자동화했는데, 그 방식은 PR마다 **별도 API 비용**이 듭니다. 그런데 네 축이 검사하는 것의 대부분은 애초에 LLM이 필요 없었습니다 — 축 A의 기준(`doc-governance.md` §2)과 축 C의 기준(`contract-registry.md`)이 이미 기계가 읽는 마크다운 표이고, 축 D에 대해서는 `pr-gate.md` 스스로가 "이 결함은 고아 코드 패턴으로 나타나고 검색으로 판정 가능하다"고 적고 있었습니다. 그래서 기계가 할 수 있는 것은 기계에 맡겼습니다.

**검사 기준의 정본은 `.claude/commands/pr-gate.md` 하나**입니다. 기준을 바꿀 때는 그 문서를 고치고 스크립트를 맞춥니다. 오탐률을 확인한 뒤 워크플로의 `--strict` 를 켜 **2단계(차단)** 로 올립니다.

## 📏 공용 규칙

모든 프로젝트가 함께 지키는 규칙입니다. 세션 시작 시 자동으로 로드되므로, 아래 표의 규칙은 어느 저장소에서든 이미 적용돼 있습니다.

| 규칙 | 무엇을 정하나 |
|---|---|
| [`communication.md`](.claude/rules/communication.md) | **채팅·문서 어투** — 압축된 기호 나열 대신 완전한 문장으로, 결론을 먼저, 처음 보는 사람이 한 번에 이해하게 쓴다. 진행 상태를 부르는 세 단계 어휘(작업완료·검토대기·배포완료)와 완료 선언에 붙이는 노출 증명도 여기서 정한다. |
| [`migration-naming.md`](.claude/rules/migration-naming.md) | **마이그레이션 파일명** — 데이터베이스 구조를 바꾸는 새 SQL 파일의 이름은 순번(`0090_...`)이 아니라 만든 시각(`YYYYMMDDHHMMSS_...`)으로 짓는다. 여러 세션이 병렬로 작업할 때 같은 번호를 집어 가는 충돌을 **git 이 잡지 못하기 때문**이다. |
| [`db-write-permission.md`](.claude/rules/db-write-permission.md) | **데이터베이스 쓰기 승인** — 조회(`select`)는 확인 없이 실행하고, 데이터나 구조를 바꾸는 SQL 은 사용자가 그 쿼리를 보고 승인하기 전까지 실행하지 않는다. 부탁이 아니라 훅(`sql-write-guard.py`)이 실제로 막으며, 승인은 일회용 열쇠 파일로 표현된다. 커넥터는 이름이 아니라 끝말(`__execute_sql`·`__apply_migration`)로 알아본다 — 데스크톱 앱은 커넥터 이름이 UUID 다. 저장소가 `.claude/dev-db.json` 에 적은 개발 DB 는 세션에 위임돼 열쇠 없이 바뀌고, 적용 직후 짝 훅(`dev-verify-reminder.py`)이 세션이 끝까지 할 검증 목록을 넣는다. Supabase 에 연결된 저장소에 적용된다. |
| [`environment-separation.md`](.claude/rules/environment-separation.md) | **환경 분리** — local·development·staging·production의 역할과 쓰기 권한을 나누고, 운영 변경은 마이그레이션·백업/복구 계획·사람 승인이 모두 있을 때만 실행한다. 운영 자격증명과 실제 데이터의 비운영 반출도 금지한다. |
| [`upstream-first.md`](.claude/rules/upstream-first.md) | **공용 파일은 창고에서 고친다** — 고치기 전에 창고에 같은 경로의 파일이 있는지 확인하고, 있으면 그 저장소가 아니라 창고에서 고쳐 동기화로 내려보낸다. 아래에서 고치면 봇이 조용히 덮어쓰거나(동기화되는 파일) 저장소끼리 영구히 갈라진다(`.github/workflows/`). 이미 고쳐 버렸을 때의 역이식 절차도 여기서 정한다. |
| [`stake-calibration.md`](.claude/rules/stake-calibration.md) | **판돈 규칙** — 엔진의 크기를 일의 크기에 맞춘다. 기본값은 요구를 만족하는 최저 티어(T0 직접 처리 ~ T3 스웜 검증)이고, 티어 상향은 명시 트리거(비가역·파급·목록형 검증·사용자의 "철저히")가 있을 때만이다. 쉬운 일에 무거운 엔진을 켜는 과잉을 막는 정본. |
| [`escalation.md`](.claude/rules/escalation.md) | **에스컬레이션 규칙** — 언제 멈추고 언제 계속하나. 작은 결정은 기본값을 채택해 계속 진행하며 결정 큐에 1행만 남기고, 사람 관문 트리거(보안·라이브 DB·비가역 구조·범위 초과·비용·공개) 여섯에 해당하는 결정만 결정 카드 한 장으로 즉시 올린다. |
| [`past-decisions.md`](.claude/rules/past-decisions.md) | **지난 결정 규칙** — 무언가를 그만 쓰기로 정했으면 파일을 치우는 것으로 끝내지 않는다. 그것을 다시 만들어 내는 도구와 그것이 돌아올 자리를 저장소의 폐기 목록(`.claude/retired.json`)에 적고, 훅(`retired-guard.py`)이 그 둘을 실제로 차단한다. 착수 전에 결정 로그를 **파일 이름이 아니라 주제로** 한 번 검색하는 절차도 여기서 정한다. |
| [`branch-pr-naming.md`](.claude/rules/branch-pr-naming.md) | **브랜치·PR 규칙 — 세션 하나 = 브랜치 하나 = PR 하나.** 브랜치는 `<종류>/<영문-슬러그>`, PR 제목은 `<종류>: <한 문장>` 이고 요지가 앞 40자 안에 들어간다. 세션은 시작할 때 이름과 제목을 함께 제안해 승인받고, 그 브랜치 하나에서만 일하며, 만든 직후 Draft PR 을 연다. 한 요청을 여러 PR 로 쪼개지 않고 머지된 브랜치를 다시 쓰지 않는다. 글로만 있던 v1 이 지켜지지 않은 실측(창고 브랜치 50개 중 머지된 채 남은 것 24개, 한 브랜치에서 PR 7개)에서 v2 가 나왔고, 훅(`branch-guard.py`)이 실제로 차단한다. |
| [`lessons-backport.md`](.claude/rules/lessons-backport.md) | **교훈 백포트** — 작업 중 발견한 체계의 어색함을 그 저장소의 `docs/lessons.md`에 3줄로 기록하고, 수확 워크플로(`backport-harvest.js`)가 걷어 4분류 초안을 만들며, 사람의 승인을 거친 것만 창고에 반영한다. 사례 1건으로는 규칙을 만들지 않는다(N건 누적 후 격상). |
| [`parallel-work.md`](.claude/rules/parallel-work.md) | **병렬 진행** — 기계가 일하는 시간(시험 · 빌드 · 내려받기)에 다음 단계를 준비한다. 오래 도는 일은 시작 전에 조건 · 재료 · 알려진 함정 대비 · 사람 손을 다 정하고, 시작한 뒤에는 사람 확인 없이 끝까지 돌게 하며, 사람 손이 필요한 일은 기계 시간과 겹치게 둔다. 셀 시험이 12시 예정에서 17시로 밀린 사고(2026-11-02)에서 나왔다. |
| [`essence-first.md`](.claude/rules/essence-first.md) | **본질 우선** — 기획·화면·코드 전에 규칙을 식 한 줄로 쓰고 실제 같은 숫자로 끝까지 계산해 확인받는다. 값의 주인은 하나, 상위는 하위를 합치고 자기 것만 붙인다. 사용자가 "이게 뭐지?"라고 물으면 문구가 아니라 규칙을 의심한다. 서비스B 표준원가 Loss율 화면이 네 번 반려된 사고(2026-11-11)에서 나왔다. |
| [`state-before-action.md`](.claude/rules/state-before-action.md) | **상태 먼저** — 머지·PR·배포·발송 전에 지금 상태를 조회한다. 이미 된 일은 다시 하지 않고, 배포 PR 은 하나를 이어 쓰며, 기다릴 때는 무엇을 언제까지 기다리는지 먼저 말한다. 하위 세션에 넘길 때 열린 PR·머지하는 사람·보고할 곳을 싣는다. 서비스B 재고 이동 배포 중 중복 머지 시도와 중복 배포 PR 계획(2026-11-11)에서 나왔다. |
| [`company-ui-standard.md`](.claude/rules/company-ui-standard.md) | **사내 공통 화면 기준 v1** — 사내 웹앱(서비스A·서비스B·서비스C, 앞으로 만들 앱 포함)은 같은 값으로 그린다. 서체는 Pretendard, 누르는 것과 고른 것은 잉크 `#0a1316`, 링크와 작은 표식은 진한 청록 `#12747e`, 상태는 일곱 톤의 채운 배지, 모서리 4px, 카드 그림자 없음. 개인용 작업에는 강요하지 않는다. 2026-11-06 사용자가 그림을 보며 확정했고, 앱별 정본 위치와 이 기준을 지키게 하는 색 리터럴 톱니 검사도 여기서 정한다. |
| [`report-format.md`](.claude/rules/report-format.md) | **보고 양식** · 보고는 사용자와 합의한 양식(표 틀)과 합의한 말로만 쓴다. 대상 하나에 표 하나, 칸 하나에 값 하나, 칸에는 핵심어와 숫자만, 순서는 목적 · 목표 · 조건 · 절차 · 기준 · 결과 · 이슈 · 다음, 합의와 진행은 따로 표시하는 등 원칙 14개를 정한다. 저장소의 용어표(`.claude/terms.json`)와 양식 파일(`.claude/report-formats/`)을 훅(`terms-guard.py` · `report-format-guard.py`)이 대조해 금지어와 양식 밖의 표를 실제로 막고, 양식은 합의해야 생기고 합의해야 바뀐다(버전 · PR). 견본은 `templates/report-formats/`. 레일 QC 보고서에서 같은 지적이 하루에 여러 번 반복되고 장비 운전이 0회였던 일(2026-11-13)에서 나왔다. 보고 기준서: [`standards/report.md`](standards/report.md) |
| [`autonomy-tiers.md`](.claude/rules/autonomy-tiers.md) | **자율 병합 등급** — PR 은 항상 Claude 가 열고 병합은 변경의 등급으로 가른다. 하(문서·설정·테스트)는 검사 통과 후 자동 병합, 중(일반 기능·버그 수정)은 CC-리드가 검토해 병합하고 보고, 상(DB 구조·실환경 쓰기·운영 배포·인증·권한·시크릿·돈)은 Draft PR 로만 두고 사람이 결정한다. 문제가 되면 되돌림 PR 로 바로 원복한다. |
| [`escalation-criteria.md`](.claude/rules/escalation-criteria.md) | **에스컬레이션 기준** — project-A 자율 루프에서 언제 멈추고 건우님을 부르나. 크리티컬(DB·배포·권한·시크릿·돈·외부 메시지·삭제)과 검사 두 번 실패·원복 막힘·범위 애매함·가드 차단은 멈추고 세 문장으로 보고한다. 하·중은 자율로 처리하고 문제가 되면 원복한다. |
| [`adversarial-gates.md`](.claude/rules/adversarial-gates.md) | **독립 검토 원칙** — 기준서가 먼저 있어야 하위 작업을 시작하고, 상위 승인 뒤에만 하위를 착수한다. 열린 자동 PR은 1건 이하로 두고, 완료 정의를 지키며, 치명 1건이나 같은 결함 2회면 배분을 멈춘다. 권한이 넓은 변경일수록 검토를 강하게 한다. |

### 규칙 추가 / 수정 (관리자용)

규칙도 스킬과 똑같이 **이 repo의 `.claude/rules/` 에서만** 관리합니다.

- **수정/추가**: `.claude/rules/<규칙>.md` 를 고치거나 새로 만들고 커밋. 새로 만들었으면 **위 표에 한 행을 함께 추가**합니다(표에 없는 규칙은 아무도 이 규칙이 있다는 것을 모릅니다 — 이 배선은 `asset-graph.yml` 검사가 자동으로 잡습니다).
- 파일 하나가 한 주제를 담습니다(예: `communication.md` = 채팅·문서 어투 규칙).
- **규칙은 2층입니다.** `.claude/rules/` 바로 아래의 코어는 규범만 담아 짧게 유지하고(세션 시작 시 매번 자동 로드되어 모든 세션이 그 길이만큼 컨텍스트 비용을 내므로), 규칙이 태어난 사고와 상세 논증은 `.claude/rules/reference/`의 부록으로 내립니다(자동 로드되지 않고, 코어가 링크합니다). 새 규칙을 쓸 때도 이 층을 지킵니다.
- 위 동기화 봇을 수동으로 돌리면 `.claude/rules/` 도 함께 내려옵니다.
- 규칙 파일은 세션 시작 시 자동 로드되므로, `CLAUDE.md`에 `@`로 불러오는 줄을 넣지 않아도 됩니다.

## 🤖 공용 에이전트 (관리자용)

서브에이전트도 **이 repo의 `.claude/agents/` 에서만** 관리합니다.

- **수정/추가**: `.claude/agents/<이름>.md` 를 고치거나 새로 만들고 커밋. 파일 맨 위 frontmatter(`name`·`description`·`tools`)로 언제 불릴지와 쓸 도구를 정합니다.
- 예: `doc-clarifier` — 사용자가 "이 문서 이해가 안 된다 / 정리해 줘"라고 할 때 불러, 안 읽히는 마크다운을 다시 써 주는 편집자.
- 위 동기화 봇을 수동으로 돌리면 `.claude/agents/` 도 함께 내려옵니다. 에이전트 파일은 서브에이전트로 자동 등록되어 바로 부를 수 있습니다.

## 🔐 공용 도구 허용 목록 (관리자용)

Claude가 어떤 도구를 쓸 때 **"이 도구를 써도 될까요?" 창을 띄우지 않고 바로 실행하게 하는 목록**입니다. `.claude/settings.json` 의 `permissions` 칸에서 정합니다.

### 세 종류의 규칙과 우선순위

권한 규칙은 세 종류이고, 판정은 **`deny` → `ask` → `allow`** 순서로 먼저 걸리는 것이 이깁니다. 이 순서를 알아야 "전체를 열어 두고 위험한 것만 되돌려 잠그는" 구성이 왜 되는지 이해할 수 있습니다.

| 종류 | 무슨 뜻인가 | 언제 쓰나 |
|---|---|---|
| `allow` | 묻지 않고 바로 실행한다 | 반복되는 조회처럼 매번 확인할 필요가 없는 것 |
| `ask` | **항상 사람에게 묻는다.** `allow` 에 더 넓은 규칙이 있어도 `ask` 가 이긴다 | 되돌리기 어렵거나 밖으로 나가는 동작. 사람 확인은 필요하지만 **하긴 해야 하는 것** |
| `deny` | 아예 못 쓰게 한다. 도구 이름만 적으면 Claude의 도구 목록에서 사라진다 | 이 저장소에서 절대 쓸 일이 없는 것 |

**`ask` 와 `deny` 를 헷갈리면 안 됩니다.** "허락받고 하게 하고 싶다"는 `ask` 입니다. `deny` 로 적으면 사람이 허락하고 싶어도 그 자리에서 할 수 없어, GitHub 화면에 직접 들어가 손으로 해야 합니다.

### 지금 들어 있는 규칙

| 규칙 | 종류 | 무엇이 해당되나 |
|---|---|---|
| `mcp__Supabase__execute_sql` | `allow` | Supabase 커넥터에서 SQL 을 실행하는 도구. 조회 한 번마다 창이 떠서 작업이 사람의 클릭을 계속 기다리며 멈춰 있었습니다. 묻지 않고 실행되지만, 쓰기 SQL 은 아래 `sql-write-guard.py` 훅이 따로 막습니다. |
| `mcp__github` | `allow` | GitHub MCP 서버의 도구 전체(PR·이슈·커밋·CI 조회, PR 열기, 리뷰 코멘트 등). 서버 이름만 적으면 그 서버의 도구가 모두 해당됩니다. |
| `mcp__supabase-readonly` | `allow` | 읽기 전용 Supabase MCP 서버(`--read-only`)의 도구 전체. 조회만 할 수 있어 창 없이 엽니다. |
| `Bash(git add *)` · `PowerShell(git add *)`<br>`Bash(git commit *)` · `PowerShell(git commit *)`<br>`Bash(git checkout *)` · `PowerShell(git checkout *)`<br>`Bash(git switch *)` · `PowerShell(git switch *)`<br>`Bash(git branch *)` · `PowerShell(git branch *)`<br>`Bash(git branch)` · `PowerShell(git branch)`<br>`Bash(git pull *)` · `PowerShell(git pull *)`<br>`Bash(git pull)` · `PowerShell(git pull)`<br>`Bash(git fetch *)` · `PowerShell(git fetch *)`<br>`Bash(git fetch)` · `PowerShell(git fetch)`<br>`Bash(git status *)` · `PowerShell(git status *)`<br>`Bash(git status)` · `PowerShell(git status)`<br>`Bash(git diff *)` · `PowerShell(git diff *)`<br>`Bash(git diff)` · `PowerShell(git diff)`<br>`Bash(git log *)` · `PowerShell(git log *)`<br>`Bash(git revert *)` · `PowerShell(git revert *)`<br>`Bash(git push *)` · `PowerShell(git push *)` | `allow` | **작업 브랜치에서의 git 일상 명령.** 셸이 `Bash` 든 `PowerShell` 이든 같은 명령이 열리도록 두 형태를 함께 넣었습니다. `git push *` 는 열려 있지만 main 푸시·강제 푸시·삭제 푸시는 아래 `ask` 가 되돌려 잠급니다. |
| `Bash(gh issue *)` · `PowerShell(gh issue *)`<br>`Bash(gh pr create *)` · `PowerShell(gh pr create *)`<br>`Bash(gh pr view *)` · `PowerShell(gh pr view *)`<br>`Bash(gh pr list *)` · `PowerShell(gh pr list *)`<br>`Bash(gh pr merge *)` · `PowerShell(gh pr merge *)`<br>`Bash(gh pr checks *)` · `PowerShell(gh pr checks *)`<br>`Bash(gh pr ready *)` · `PowerShell(gh pr ready *)`<br>`Bash(gh pr edit *)` · `PowerShell(gh pr edit *)`<br>`Bash(gh pr diff *)` · `PowerShell(gh pr diff *)`<br>`Bash(gh run *)` · `PowerShell(gh run *)` | `allow` | **GitHub CLI 의 이슈·PR·Actions 실행 명령.** 자율 루프가 이슈를 읽고 PR 을 열고 검사를 기다려 병합하는 데 씁니다. `gh pr merge` 의 `--admin`(보호 규칙 무시), 이슈·실행 삭제는 아래 `ask` 가 되돌려 잠급니다. |
| `PowerShell(Get-Content *)`<br>`PowerShell(Start-Sleep *)` | `allow` | PowerShell 에서 파일 읽기와 대기. 검사가 끝나기를 기다릴 때 씁니다. |
| `Edit(./**)` | `allow` | 저장소 안 파일 고치기. 단 `.claude/` 아래는 아래 `ask` 가 되돌려 잠급니다. |
| `mcp__github__create_or_update_file`<br>`mcp__github__delete_file`<br>`mcp__github__enable_pr_auto_merge`<br>`mcp__github__merge_pull_request`<br>`mcp__github__push_files` | `ask` | **MCP 로 하는 파일 푸시·파일 삭제·자동 병합 켜기·PR 머지.** 위에서 서버 전체를 열었지만 이 다섯은 되돌리기 어렵거나 main 을 바꾸는 동작이라 되돌려 잠갔습니다. `ask` 가 `allow` 보다 우선하므로 매번 사람에게 묻습니다. |
| `Bash(git push * main)` · `PowerShell(git push * main)`<br>`Bash(git push * main *)` · `PowerShell(git push * main *)`<br>`Bash(git push * *:main)` · `PowerShell(git push * *:main)`<br>`Bash(git push * refs/heads/main*)` · `PowerShell(git push * refs/heads/main*)` | `ask` | **main 으로 바로 푸시.** main 은 PR 로만 바꿉니다. |
| `Bash(git push --force*)` · `PowerShell(git push --force*)`<br>`Bash(git push -f*)` · `PowerShell(git push -f*)`<br>`Bash(git push * --force*)` · `PowerShell(git push * --force*)`<br>`Bash(git push * -f)` · `PowerShell(git push * -f)`<br>`Bash(git push * -f *)` · `PowerShell(git push * -f *)`<br>`Bash(git push * +*)` · `PowerShell(git push * +*)` | `ask` | **강제 푸시.** 남의 커밋을 덮어쓸 수 있어 매번 묻습니다. |
| `Bash(git push * --delete*)` · `PowerShell(git push * --delete*)`<br>`Bash(git push origin :*)` · `PowerShell(git push origin :*)`<br>`Bash(git branch -D *)` · `PowerShell(git branch -D *)`<br>`Bash(git branch -d *)` · `PowerShell(git branch -d *)`<br>`Bash(git branch --delete*)` · `PowerShell(git branch --delete*)` | `ask` | **원격·로컬 브랜치 삭제.** |
| `Bash(gh pr merge * --admin*)` · `PowerShell(gh pr merge * --admin*)`<br>`Bash(gh issue delete*)` · `PowerShell(gh issue delete*)`<br>`Bash(gh run delete*)` · `PowerShell(gh run delete*)` | `ask` | **보호 규칙을 무시한 병합, 이슈·Actions 실행 기록 삭제.** |
| `Bash(gh repo *)` · `PowerShell(gh repo *)`<br>`Bash(gh api *)` · `PowerShell(gh api *)`<br>`Bash(gh secret *)` · `PowerShell(gh secret *)` | `ask` | **저장소 설정·공개 범위, 임의 API 호출, 시크릿.** 범위가 넓거나 밖에 보이는 변경이라 매번 묻습니다. |
| `Edit(/.claude/**)` | `ask` | **`.claude/` 아래 설정·훅·규칙 고치기.** 권한과 훅을 바꾸는 일이라 매번 묻습니다. |

`.claude/settings.json` 의 실제 목록과 이 표는 한 줄씩 같습니다. `deny` 칸은 비어 있습니다. `apply_migration`(데이터베이스 구조 변경)은 애초에 `allow` 에 넣지 않았으므로 기본 동작대로 사람에게 묻고, 그에 더해 아래 훅이 쓰기를 따로 막습니다.

### 남아 있는 한계 하나

MCP 도구의 규칙은 **도구 단위로만** 걸 수 있고, 도구에 넘기는 값으로는 가를 수 없습니다. 그래서 `execute_sql` 하나 안에서 `select`(조회)와 `delete`·`drop`(삭제)을 허용 목록만으로는 구분하지 못합니다.

이 틈은 `.claude/hooks/sql-write-guard.py` 훅이 메웁니다. 이 훅은 `.claude/settings.json` 의 `PreToolUse` 에 등록돼 있어, 쓰기 SQL 은 사람이 승인하기 전까지 막힙니다. 동작과 승인 절차는 [데이터베이스 쓰기 규칙](.claude/rules/db-write-permission.md)을 봅니다.

### 추가 / 수정

- 창고의 `.claude/settings.json` 의 `permissions.allow` 배열에 도구 이름을 넣고 커밋합니다. 새로 넣었으면 **위 표에 한 행을 함께 추가**합니다.
- 동기화 봇은 이 파일을 **통째로 덮어쓰지 않고 `permissions.allow` 칸만 합집합으로 합칩니다.** 하위 repo가 자기 훅이나 자기만의 허용 규칙을 갖고 있어도 그대로 살아남습니다.
- 합집합이라는 성질 때문에 **봇을 수동으로 돌렸을 때 권한을 넓히는 변경만 퍼지고, 좁히는 변경은 퍼지지 않습니다.** 창고에서 허용 규칙을 지워도 하위 repo에는 남아 있으므로, 되돌릴 때는 각 repo 에서 직접 지워야 합니다.

### 기존 repo에 지금 바로 적용하기

동기화 봇 자체(`.github/workflows/sync-skills.yml`)는 동기화 대상이 아니라 저장소별로 관리합니다. 그래서 **이미 만들어진 repo 는 그 파일을 이 창고의 최신판으로 갱신한 뒤 Actions 에서 수동으로 실행해야** 허용 목록이 내려옵니다. 그 전에 당장 창을 없애려면 해당 repo 의 `.claude/settings.json` 에 아래 `permissions` 칸을 직접 넣고 커밋하면 됩니다. 이 예시는 이 저장소의 실제 `.claude/settings.json` 의 `permissions` 칸과 같습니다.

```json
{
  "permissions": {
    "allow": [
      "mcp__Supabase__execute_sql",
      "mcp__github",
      "mcp__supabase-readonly",
      "Bash(git add *)",
      "PowerShell(git add *)",
      "Bash(git commit *)",
      "PowerShell(git commit *)",
      "Bash(git checkout *)",
      "PowerShell(git checkout *)",
      "Bash(git switch *)",
      "PowerShell(git switch *)",
      "Bash(git branch *)",
      "PowerShell(git branch *)",
      "Bash(git branch)",
      "PowerShell(git branch)",
      "Bash(git pull *)",
      "PowerShell(git pull *)",
      "Bash(git pull)",
      "PowerShell(git pull)",
      "Bash(git fetch *)",
      "PowerShell(git fetch *)",
      "Bash(git fetch)",
      "PowerShell(git fetch)",
      "Bash(git status *)",
      "PowerShell(git status *)",
      "Bash(git status)",
      "PowerShell(git status)",
      "Bash(git diff *)",
      "PowerShell(git diff *)",
      "Bash(git diff)",
      "PowerShell(git diff)",
      "Bash(git log *)",
      "PowerShell(git log *)",
      "Bash(git revert *)",
      "PowerShell(git revert *)",
      "Bash(git push *)",
      "PowerShell(git push *)",
      "Bash(gh issue *)",
      "PowerShell(gh issue *)",
      "Bash(gh pr create *)",
      "PowerShell(gh pr create *)",
      "Bash(gh pr view *)",
      "PowerShell(gh pr view *)",
      "Bash(gh pr list *)",
      "PowerShell(gh pr list *)",
      "Bash(gh pr merge *)",
      "PowerShell(gh pr merge *)",
      "Bash(gh pr checks *)",
      "PowerShell(gh pr checks *)",
      "Bash(gh pr ready *)",
      "PowerShell(gh pr ready *)",
      "Bash(gh pr edit *)",
      "PowerShell(gh pr edit *)",
      "Bash(gh pr diff *)",
      "PowerShell(gh pr diff *)",
      "Bash(gh run *)",
      "PowerShell(gh run *)",
      "PowerShell(Get-Content *)",
      "PowerShell(Start-Sleep *)",
      "Edit(./**)"
    ],
    "ask": [
      "mcp__github__create_or_update_file",
      "mcp__github__delete_file",
      "mcp__github__enable_pr_auto_merge",
      "mcp__github__merge_pull_request",
      "mcp__github__push_files",
      "Bash(git push * main)",
      "PowerShell(git push * main)",
      "Bash(git push * main *)",
      "PowerShell(git push * main *)",
      "Bash(git push * *:main)",
      "PowerShell(git push * *:main)",
      "Bash(git push * refs/heads/main*)",
      "PowerShell(git push * refs/heads/main*)",
      "Bash(git push --force*)",
      "PowerShell(git push --force*)",
      "Bash(git push -f*)",
      "PowerShell(git push -f*)",
      "Bash(git push * --force*)",
      "PowerShell(git push * --force*)",
      "Bash(git push * -f)",
      "PowerShell(git push * -f)",
      "Bash(git push * -f *)",
      "PowerShell(git push * -f *)",
      "Bash(git push * +*)",
      "PowerShell(git push * +*)",
      "Bash(git push * --delete*)",
      "PowerShell(git push * --delete*)",
      "Bash(git push origin :*)",
      "PowerShell(git push origin :*)",
      "Bash(git branch -D *)",
      "PowerShell(git branch -D *)",
      "Bash(git branch -d *)",
      "PowerShell(git branch -d *)",
      "Bash(git branch --delete*)",
      "PowerShell(git branch --delete*)",
      "Bash(gh pr merge * --admin*)",
      "PowerShell(gh pr merge * --admin*)",
      "Bash(gh issue delete*)",
      "PowerShell(gh issue delete*)",
      "Bash(gh run delete*)",
      "PowerShell(gh run delete*)",
      "Bash(gh repo *)",
      "PowerShell(gh repo *)",
      "Bash(gh api *)",
      "PowerShell(gh api *)",
      "Bash(gh secret *)",
      "PowerShell(gh secret *)",
      "Edit(/.claude/**)"
    ]
  }
}
```

`allow` 만 베끼고 `ask` 를 빠뜨리면 안 됩니다. 그러면 서버 전체가 열린 채 되돌려 잠그는 부분이 빠져, PR 머지와 파일 삭제까지 묻지 않고 실행됩니다.

이미 돌고 있는 세션은 브랜치를 갈아타지 않는 한 이 파일을 갖고 있지 않습니다. **설정은 그 세션이 체크아웃한 작업 폴더의 파일에서 읽히므로, main 에 넣은 것만으로는 이미 다른 브랜치에서 일하던 세션에 닿지 않습니다.** 그 세션에서는 저장소 루트에 같은 내용을 직접 만들어 주면 되고, 재시작은 필요 없습니다(설정 변경은 즉시 반영됩니다).

---

## 🧩 기존 repo에 스킬 넣기

템플릿에서 시작하지 않은 기존 repo라면, 이 repo의 `.claude/skills/`·`.claude/rules/`·`.claude/agents/` 폴더와
`.github/workflows/sync-skills.yml` 을 복사해 커밋하면 동일하게 동작합니다(수동 실행 전용이라 필요할 때 Actions 에서 직접 돌림).
(Claude Code 세션이면 "claude-tools의 .claude/skills·rules·agents를 이 repo에 복사해줘" 라고 시키면 됩니다.)

---

## 📐 시스템층 설계 문서

창고 자체(팀 규칙·게이트·오케스트레이션)의 설계와 개선 계획은 `docs/system-layer/` 에 둡니다.

- [CEO 조종석 가이드](docs/system-layer/ceo-cockpit-guide.html) — **처음 쓰는 사람(특히 의사결정자)을 위한 사용 가이드.** 첫 5분 시작 절차, 그대로 복사해 치는 상황별 레시피 8개, 보고 상태별로 무엇이라 답하면 되는지, 개입 지점 5개가 표시된 시스템 지도. 브라우저로 연다.
- [완료 기준 교정 계획](docs/system-layer/completion-standard-plan.md) — 팀 전체의 완료 기준을 "코드가 있고 테스트가 통과한다"에서 "사용자가 화면에서 직접 볼 수 있다(노출 증명)"로 바꾸는 검토 결과와 8단계 개발 계획.
- [머지 게이트 설계](docs/system-layer/merge-gate-design.md) — 파트 브랜치가 main에 머지되기 직전에 되돌림(rollback)을 막는 장치의 설계.
- [세션 = 브랜치 = PR 기획서](docs/system-layer/session-branch-pr-plan.md) — 요청 하나를 세션 하나, 브랜치 하나, PR 하나로 묶는 브랜치·PR 정책이 왜 필요한지와 설계 근거를 정리한 기획서.
- [웹앱 환경·데이터베이스 운영 표준](docs/webapp-environment-standard.md) — 웹앱의 로컬·개발·운영 환경을 나누고 데이터베이스 변경을 안전하게 적용하는 운영 표준.
- [교훈 기록](docs/lessons.md) — 작업 중 발견한 체계의 어색함이나 사고를 3줄로 쌓아 두는 기록. 수확 워크플로가 읽어 간다.
- [기존 프로젝트 진입](docs/existing-project-onboard.md) — 이미 있는 저장소를 읽어 현재 상태 기준의 목적·로드맵·서비스 등급 초안을 만들고, 확정 전에는 대상 저장소에 쓰지 않는 진입 절차.
- [HW 개발 구역 설계](docs/hw-dev-verification-design.md) — 하드웨어 개발 담당과 검증 담당을 정의하고, 두 담당이 시험 결과와 재현 조건을 직접 주고받는 인계를 설계한 문서.
- [SW 개발 구역 설계](docs/sw-dev-verification-design.md) — 요구사항 담당과 SW 검증 담당을 정의하고, 자동 루프가 PR 을 병합하기 전에 별도 세션이 독립 검증하는 단계를 설계한 문서.
- [개발 마일스톤](docs/milestones.md) — 건우님의 판단이 있어야 다음으로 갈 수 있는 지점(마일스톤)이 무엇이고, 어떻게 1:1 검토로 바로 올라가는지 정한 규격.
- [기획 검토 경로](docs/plan-review.md) — 기획 PR 을 결정 카드로 건우님에게 전하고, 승인·수정·보류 답을 라벨 하나로 PR 에 반영해 기획과 자율 루프로 되돌리는 경로.
- [프로세스 개선](docs/process-improvement.md) — 재시도·차단·지적·비용 신호를 모아 정기적으로 개선 PR 을 올리고, 반영 경로와 주간 보고 지표를 정한 문서.
- [보고서 다듬기 규격](docs/report-polish.md) — 작업 세션의 결과를 건우님이 한눈에 읽는 보고서로 바꾸는 처리 흐름과 고정 틀을 정한 규격.

---

## 🗂️ 기획 폴더

기획 1~8단계(생각 공급 → 목적 → 목표 → 로드맵 → 계획 → 검토 → 백로그 → 배분)의 산출물은 [`planning/`](planning/README.md) 폴더에 있습니다. 흐름 전체와 검토·승인 방법은 [`planning/README.md`](planning/README.md)에 정리돼 있습니다. 문서마다 맡은 역할은 다음과 같습니다.

- [`purpose.md`](planning/purpose.md) — 목적: 왜 하는가와 성공 판단 기준
- [`goals.md`](planning/goals.md) — 목표: 측정 기준이 있는 목표 3건 이내
- [`roadmap.md`](planning/roadmap.md) — 로드맵: 단계·순서·완료 기준
- [`plan.md`](planning/plan.md) — 계획: 이번 회차에 착수할 작업 묶음
- [`backlog.md`](planning/backlog.md) — 백로그: PR 하나 크기의 작업 항목이며 이슈 등록의 원천
- [`service-grade.md`](planning/service-grade.md) — 서비스 등급: 이 저장소의 서비스 등급(S·A·B) 확정 기록이며 자동 루프가 유효 등급 하한으로 읽음
- [`templates/`](planning/templates/) — 양식: 각 문서의 빈 양식을 모아 둔 고정 폴더

---

## 🔁 자율 루프 작업 흐름

이슈 하나가 병합까지 가는 순서는 다음과 같습니다.

1. CC-기획이 기획 PR 을 엽니다. 모든 항목은 건우님이 기획 PR 에서 승인한 뒤 다음 단계로 갑니다 ([`planning/README.md`](planning/README.md) 4절).
2. 항목이 `auto` 라벨과 등급 라벨(`tier:low`·`tier:mid`·`tier:critical`)이 붙은 이슈로 등록됩니다. `tier:critical` 항목은 `auto` 라벨 없이 이슈만 등록됩니다.
3. 자율 루프가 이슈 하나당 세션 하나를 열어 브랜치 하나를 만들고 Draft PR 을 엽니다.
4. 세션이 변경을 커밋하고 푸시한 뒤, 변경 내용으로 등급을 다시 판정합니다.
5. 등급에 따라 병합이 갈립니다. 하(문서·설정·테스트)는 검사가 통과하면 바로 병합하고, 중(일반 기능·버그 수정)은 CC-리드가 diff 를 검토해 병합하며, 상은 Draft PR 로만 두고 건우님이 결정합니다.
6. 결과는 작업 이슈의 댓글 세 문장(문제, 한 일 또는 제안, 다음 단계와 필요한 허락)으로 보고됩니다.

병합한 변경이 문제를 일으키면 되돌림 PR 을 열어 먼저 원복하고 바로 보고합니다.

검사가 실패하면 먼저 원인을 고치고 같은 검사를 1회만 다시 돌립니다. 같은 검사가 다시 실패하면 세 번째를 돌리지 않고 멈추며, 작업 이슈나 PR 에 `needs-attention` 라벨을 붙이고 세 문장 댓글(문제, 한 일, 다음 단계와 필요한 허락)로 건우님에게 보고합니다. 이때 PR 은 그대로 두고, 닫거나 삭제하는 판단은 건우님이 합니다. 자세한 기준은 [품질 기준서](standards/quality.md) ④절과 [에스컬레이션 기준](.claude/rules/escalation-criteria.md) 1절을 따릅니다.

상 등급에 해당하는 변경 목록과 판정 방법은 [자율 병합 등급 규칙](.claude/rules/autonomy-tiers.md)을, 멈추고 건우님을 부르는 경우는 [에스컬레이션 기준](.claude/rules/escalation-criteria.md)을 따릅니다.

---

## 📌 참고: product-user-guide 스킬

제품 유저가이드 PDF 생성 스킬(`product-user-guide`)은 폰트 등 약 9MB라 모든 프로젝트에
따라붙지 않도록 이 템플릿에서 제외했습니다. 필요하면 이 repo의 git 히스토리(마켓플레이스 구조 시절)
에서 가져오거나 별도 repo로 분리해 쓰세요.

---

## 📝 변경 이력

- 2026-11-27 — README 상단에 작업 등급 규칙 링크를 더했습니다 (구 저장소 PR #4).
- 2026-11-27 — README 끝에 변경 이력 절을 더했습니다 (구 저장소 PR #6).
- 2026-11-27 — PowerShell 명령에도 허용 규칙과 가드 훅을 적용했습니다 (구 저장소 PR #7).
- 2026-11-27 — 변경 이력 절에 PR #6·#7 줄을 더했습니다 (구 저장소 PR #9).
- 2026-11-27 — 자동 루프에 독립 검증 단계를 연결하는 경로를 시험했습니다.
- 2026-11-27 — 검증 실패 경로 시험을 기록함
- 2026-11-30 — README 구조 표에 현황판 행을 더하고 검사 실패 시 흐름을 설명했습니다 (PR #28, #29).
- 2026-12-01 — README 규칙 표에 독립 검토 원칙 행을 더했습니다 (PR #35).
- 2026-12-01 — README 에 scripts 행, 동기화 봇 행, 보고 기준서 링크를 더했습니다 (PR #49, #50, #51).
