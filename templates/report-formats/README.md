# 보고 양식 견본

이 폴더에는 보고 양식·용어표·결정 카드·자율 처리 실적의 견본 JSON 다섯 개가 있다. 쓰는 저장소는 견본을 복사해 자기 저장소에 맞게 고친다. 이 문서는 파일마다 무엇인지와, 어떤 것을 스크립트로 검사하는지를 한곳에 모은다.

## 파일 다섯 개

| 파일 | 무엇인가 |
|---|---|
| `test-status.json` | 시험별 현황 표의 양식. 칸 이름(대분류·중분류·내용·합의·진행), 대분류 여덟 개의 순서, 합의·진행 칸에 쓸 수 있는 값, 한 칸의 줄 수 상한이 들어 있다. 쓰는 저장소는 `.claude/report-formats/test-status.json` 으로 복사한다 |
| `test-status.data.example.json` | 위 양식에 채워 넣는 값 파일의 견본. 표 생성기(`report-render.py`)에 넘기는 입력이며, 양식 이름·버전·시험 이름·결론과 행 목록으로 이루어진다 |
| `terms.example.json` | 용어표 견본. 정한 말(`agreed`), 쓰지 않기로 한 말과 대신 쓸 말(`banned`), 검사에서 뺄 경로(`exclude`)가 들어 있다. 쓰는 저장소는 `.claude/terms.json` 으로 복사한다 |
| `decision-card.example.json` | 결정 카드 한 장의 견본. 제목, 영향 표시, 이유, 질문, 선택지, 추천, 자율 처리 칸(멈춘 이유와 다음부터 적용할 규칙)이 들어 있다 |
| `autonomy.example.json` | 자율 처리 실적 표의 견본. 처리 종류 네 가지(자동 완료, 사람 개입 후 완료, 사람 결정 후 완료, 사람 결정에서 멈춤)별로 건수와 비고, 마지막에 한 줄 요약이 들어 있다 |

## 어떻게 검사하나

검사 스크립트 `scripts/check-report-standard.mjs` 와 짝이 되는 견본은 둘이다. `decision-card.example.json` 과 `autonomy.example.json` 이다. 스크립트는 결정 카드의 필수 칸, 선택지 두 개 이상, 추천 정확히 하나, 실적 행의 종류와 건수 형식을 본다. 나머지 세 파일은 이 스크립트의 검사 대상이 아니다.

저장소 루트에서 다음 한 줄로 실행한다.

```
node scripts/check-report-standard.mjs templates/report-formats/decision-card.example.json templates/report-formats/autonomy.example.json
```

문제가 없으면 "✓ 보고 표준 정합" 으로 시작하는 한 줄이 나오고 종료 코드가 0이다. 문제가 있으면 문제 줄이 나오고 종료 코드가 1이다.

## 참고

같은 `templates/` 아래의 `webapp-environment/` 도 자체 `README.md` 로 안내한다.
