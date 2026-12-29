/**
 * Regeltests der Seite /parawing/size-guide (seit 30.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

import { formatParawing, PARAWING_LEVELS, PARAWING_ROWS, PARAWING_SIZE_TEXT, PARAWING_WEIGHT, PARAWING_WINDS, parawingHint, parawingSizes } from "../src/lib/parawing-size.ts";

const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");
const { de, en } = PARAWING_SIZE_TEXT;
const weights = Array.from({ length: PARAWING_WEIGHT.max - PARAWING_WEIGHT.min + 1 }, (_, i) => PARAWING_WEIGHT.min + i);

test("Parawing-Rechner: geprüfte Beispiele", () => {
  assert.deepEqual(parawingSizes(75, "16-20", "first"), { wing: [4, 5], board: [85, 115], foil: [1100, 1400] });
  assert.deepEqual(parawingSizes(75, "20-25", "sure"), { wing: [2.5, 4], board: [65, 85], foil: [800, 1100] });
  assert.deepEqual(parawingSizes(60, "12-16", "first"), { wing: [4, 5], board: [70, 100], foil: [1000, 1200] });
  assert.deepEqual(parawingSizes(89, "16-20", "sure"), { wing: [4.5, 5.5], board: [79, 99], foil: [1000, 1200] });
  assert.deepEqual(parawingSizes(100, "25-30", "sure").wing, [2.5, 4]);
});

test("Mehr Wind gibt nie mehr Fläche, mehr Gewicht nie weniger", () => {
  for (const level of PARAWING_LEVELS) {
    for (const kg of weights) {
      const rows = PARAWING_WINDS.map((wind) => parawingSizes(kg, wind, level));
      for (const [i, { wing, board, foil }] of rows.entries()) {
        assert.ok(wing[0] < wing[1] && board[0] < board[1] && foil[0] < foil[1]);
        if (i) assert.ok(wing[0] < rows[i - 1].wing[0] && wing[1] < rows[i - 1].wing[1], `${kg} kg`);
        if (kg > PARAWING_WEIGHT.min) {
          const lighter = parawingSizes(kg - 1, PARAWING_WINDS[i], level);
          assert.ok(wing[0] >= lighter.wing[0] && wing[1] >= lighter.wing[1] && foil[0] >= lighter.foil[0] && foil[1] >= lighter.foil[1], `${kg} kg`);
        }
      }
    }
  }
  // Wer schon sicher fährt, braucht nie mehr Board oder Foil als bei den ersten Versuchen.
  for (const kg of weights) {
    const [first, sure] = PARAWING_LEVELS.map((level) => parawingSizes(kg, "16-20", level));
    assert.ok(sure.board[1] <= first.board[0] && sure.foil[1] <= first.foil[0], `${kg} kg`);
  }
});

test("Hinweise: nur 16 bis 20 Knoten kommen ohne Hinweis aus", () => {
  assert.deepEqual(PARAWING_WINDS.map((wind) => parawingHint(wind, "first")), ["light", null, "strong", "tooStrong"]);
  assert.deepEqual(PARAWING_WINDS.map((wind) => parawingHint(wind, "sure")), ["lightSure", null, "smaller", "smaller"]);
});

test("Tabellen und Text nennen dieselben Zahlen wie der Rechner", () => {
  for (const [t, lang, word] of [[de, "de", "bis"], [en, "en", "to"]] as const) {
    const [sizes, , , , , boards, foils] = t.sections.map(({ table }) => table);
    for (const [r, wind] of PARAWING_WINDS.entries()) {
      assert.ok(sizes!.rows[r][0].startsWith(wind.replace("-", "–")));
      for (const [c, { from, to }] of PARAWING_ROWS.entries()) {
        for (const kg of [from, to]) assert.equal(sizes!.rows[r][c + 1], `${formatParawing(parawingSizes(kg, wind, "sure").wing, lang)} m²`);
      }
    }
    for (const [r, { from, to }] of PARAWING_ROWS.entries()) {
      for (const kg of [from, to]) assert.deepEqual(foils!.rows[r].slice(1), PARAWING_LEVELS.map((level) => `${formatParawing(parawingSizes(kg, "16-20", level).foil, lang)} cm²`));
    }
    for (const [r, level] of PARAWING_LEVELS.entries()) assert.ok(boards!.rows[r][2].startsWith(formatParawing(parawingSizes(75, "16-20", level).board, lang)));

    const words = (kg: number, wind: "12-16" | "16-20" | "20-25") => `${formatParawing(parawingSizes(kg, wind, "sure").wing, lang).replace("–", ` ${word} `)} m²`;
    assert.ok(t.lead.includes(words(75, "16-20")) && t.lead.includes(words(75, "20-25")), t.lead);
    for (const wind of ["12-16", "16-20", "20-25"] as const) assert.ok(t.faq[0].a.includes(words(80, wind)), t.faq[0].a);
    assert.ok(t.sections[0].texts[1].includes(words(89, "16-20")), t.sections[0].texts[1]);
    assert.ok(t.faq[5].a.includes(`1100 ${word} 1400 cm²`));
  }
});

test("Titel, Beschreibung und Sprache passen", () => {
  for (const t of [de, en]) {
    assert.ok(`${t.title} | Devin Hauser`.length <= 60, t.title);
    assert.ok(t.description.length >= 120 && t.description.length <= 160, String(t.description.length));
    assert.doesNotMatch(JSON.stringify(t), /CHF|€|2028|Los Angeles/);
  }
  assert.doesNotMatch(JSON.stringify(de), /ß/);
  assert.equal(de.sections.length, en.sections.length);
  assert.equal(de.faq.length, en.faq.length);
  assert.equal(new Set(de.sources.map((s) => s.href)).size, de.sources.length);
  assert.deepEqual(de.sources.map((s) => new URL(s.href).host), en.sources.map((s) => new URL(s.href).host));
  assert.match(en.sections[0].table!.note!, /110–148, 150–181 and 183–220 lb/);
  for (const [, kg, lb] of JSON.stringify(en).matchAll(/(\d+) kg \((\d+) lb\)/g)) assert.equal(Number(lb), Math.round(Number(kg) * 2.20462), `${kg} kg`);
});

test("Routen, Sitemap und Nachbarseiten stimmen", () => {
  for (const [dir, lang] of [["(de)", "de"], ["(en)/en", "en"]]) assert.match(read(`src/app/${dir}/parawing/size-guide/page.tsx`), new RegExp(`lang="${lang}"`));
  assert.match(read("src/app/sitemap.ts"), /path: PARAWING_SIZE_PATH, lastModified: PARAWING_SIZE_UPDATED/);
  assert.equal(read("src/lib/parawing.ts").match(/\]\(\/parawing\/size-guide\)/g)?.length, 2);
  for (const file of ["ParawingView", "WingSizeView"]) assert.match(read(`src/views/${file}.tsx`), /href: PARAWING_SIZE_PATH/, file);
});
