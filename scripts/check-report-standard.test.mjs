// check-report-standard.mjs 시험. 사용: node scripts/check-report-standard.test.mjs
import { readFileSync } from "node:fs";
import { checkData } from "./check-report-standard.mjs";

const load = (p) => JSON.parse(readFileSync(new URL(`../${p}`, import.meta.url), "utf8"));
const cardSample = () => load("templates/report-formats/decision-card.example.json");
const autonomySample = () => load("templates/report-formats/autonomy.example.json");

let failed = 0;
function run(name, data, expectBlocked, needle) {
  const problems = checkData("t.json", data);
  const ok = expectBlocked
    ? problems.length > 0 && (!needle || problems.some((p) => p.includes(needle)))
    : problems.length === 0;
  if (!ok) failed += 1;
  console.log(`${ok ? "통과" : "실패"}: ${name}${ok ? "" : ` -> ${JSON.stringify(problems)}`}`);
}

run("견본: 결정 카드", cardSample(), false);
run("견본: 자율 처리 실적", autonomySample(), false);

let d = cardSample();
delete d.decisions[0].reply;
run("reply 없음", d, true, "reply 없음");

d = cardSample();
delete d.decisions[0].autonomy.rule;
run("autonomy.rule 없음", d, true, "autonomy.rule 없음");

d = cardSample();
d.decisions[0].impact = "중간 정도";
run("impact 표식 없음", d, true, "impact");

d = cardSample();
delete d.decisions[0].impact;
run("impact 없음", d, true, "impact 없음");

d = cardSample();
d.decisions[0].options[1].rec = true;
run("rec 두 개", d, true, "rec 가 2개");

d = autonomySample();
d.autonomy.rows[0].kind = "알 수 없음";
run("실적 kind 가 정한 값 밖", d, true, "kind");

d = autonomySample();
d.autonomy.rows[0].count = "한 건";
run("count 가 숫자 아님", d, true, "count");

if (failed > 0) {
  console.log(`✗ ${failed}건 실패`);
  process.exit(1);
}
console.log("✓ 모두 통과");
