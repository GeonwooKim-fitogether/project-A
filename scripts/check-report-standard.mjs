#!/usr/bin/env node
// 결정 카드와 자율 처리 실적 표의 형식 검사
//
// 사용: node scripts/check-report-standard.mjs <파일.json> [...]
// 문제가 있으면 "파일: 카드 <id>: <칸> 없음" 같은 줄을 출력하고 종료 코드 1,
// 없으면 "✓" 로 시작하는 한 줄을 출력하고 종료 코드 0.
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const CARD_TEXT_FIELDS = ["title", "why", "where", "question", "recommend", "reply", "impact"];
const IMPACT_MARKS = ["🔴", "🟡", "🟢"];
const KINDS = ["자동 완료", "사람 개입 후 완료", "사람 결정 후 완료", "사람 결정에서 멈춤"];

const blank = (v) => typeof v !== "string" || v.trim() === "";
const isObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);

function checkCard(file, card, index, out) {
  const label = isObject(card) && card.id !== undefined && card.id !== "" ? card.id : `#${index + 1}`;
  const say = (msg) => out.push(`${file}: 카드 ${label}: ${msg}`);
  if (!isObject(card)) return say("카드가 객체가 아님");

  if (card.id === undefined || card.id === null || card.id === "") say("id 없음");
  for (const k of CARD_TEXT_FIELDS) if (blank(card[k])) say(`${k} 없음`);

  if (!blank(card.impact) && !IMPACT_MARKS.some((m) => card.impact.startsWith(m))) {
    say("impact 가 🔴·🟡·🟢 로 시작하지 않음");
  }

  if (!Array.isArray(card.options) || card.options.length < 2) {
    say("options 가 2개 미만");
  } else {
    card.options.forEach((o, i) => {
      if (!isObject(o)) return say(`options[${i}] 가 객체가 아님`);
      if (blank(o.label)) say(`options[${i}].label 없음`);
      if (blank(o.result)) say(`options[${i}].result 없음`);
    });
    const recs = card.options.filter((o) => isObject(o) && o.rec === true).length;
    if (recs !== 1) say(`rec 가 ${recs}개 (하나여야 함)`);
  }

  if (!isObject(card.autonomy)) {
    say("autonomy 없음");
  } else {
    if (blank(card.autonomy.stopped)) say("autonomy.stopped 없음");
    if (blank(card.autonomy.rule)) say("autonomy.rule 없음");
  }
}

function checkAutonomy(file, autonomy, out) {
  const say = (msg) => out.push(`${file}: 실적 ${msg}`);
  if (!isObject(autonomy) || !Array.isArray(autonomy.rows)) return say("rows 없음");
  autonomy.rows.forEach((row, i) => {
    const r = `행 ${i + 1}: `;
    if (!isObject(row)) return say(`${r}행이 객체가 아님`);
    if (!KINDS.includes(row.kind)) say(`${r}kind 가 정한 값 밖 (${JSON.stringify(row.kind)})`);
    if (typeof row.count !== "number" || !Number.isFinite(row.count)) say(`${r}count 가 숫자 아님`);
  });
}

// 입력 하나를 검사해 문제 줄 배열을 돌려준다. 비어 있으면 통과.
export function checkData(file, data) {
  const out = [];
  if (!isObject(data)) return [`${file}: 최상위가 객체가 아님`];
  if (data.decisions !== undefined) {
    if (!Array.isArray(data.decisions)) out.push(`${file}: decisions 가 배열이 아님`);
    else data.decisions.forEach((c, i) => checkCard(file, c, i, out));
  }
  if (data.autonomy !== undefined) checkAutonomy(file, data.autonomy, out);
  if (data.decisions === undefined && data.autonomy === undefined) {
    out.push(`${file}: decisions 도 autonomy 도 없음`);
  }
  return out;
}

function main(files) {
  if (files.length === 0) {
    console.error("사용: node scripts/check-report-standard.mjs <파일.json> [...]");
    return 1;
  }
  const problems = [];
  for (const file of files) {
    let data;
    try {
      data = JSON.parse(readFileSync(file, "utf8"));
    } catch (e) {
      problems.push(`${file}: 읽을 수 없음 (${e.message})`);
      continue;
    }
    problems.push(...checkData(file, data));
  }
  if (problems.length > 0) {
    for (const p of problems) console.log(p);
    return 1;
  }
  console.log(`✓ 보고 표준 정합 — 파일 ${files.length}개`);
  return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exit(main(process.argv.slice(2)));
}
