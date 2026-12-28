/**
 * Regeltests des Grössenratgebers /wingfoil/size-guide (seit 25.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

import { BOARD_EXTRA, LEVELS, SPOTS, WEIGHT_MAX, WEIGHT_MIN, WIND_ROWS, WING_ROWS, WING_SIZE_TEXT, formatRange, pounds, wingSizes, type Range } from "../src/lib/wingfoil-size.ts";

const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");

test("Rechner hält die Werte der Quellen und die Klassengrenzen ein", () => {
  assert.deepEqual(wingSizes(75, "lake", "sport"), { wing: [5.5, 6.5], board: [115, 125], foil: [1500, 1700] });
  assert.deepEqual(wingSizes(59, "coast", "foil"), { wing: [4, 4.5], board: [89, 99], foil: [1300, 1500] });
  assert.deepEqual(wingSizes(60, "lake", "new"), { wing: [5, 5.5], board: [130, 140], foil: [1300, 1500] });
  assert.deepEqual(wingSizes(85, "coast", "pro"), { wing: [5, 5.5], board: [80, 90], foil: [1200, 1500] });
  assert.deepEqual(wingSizes(95, "lake", "sport").wing, [6, 7]);
});

test("Schwerer heisst nie kleiner, See nie kleiner als Küste", () => {
  for (const level of LEVELS)
    for (let kg = WEIGHT_MIN; kg < WEIGHT_MAX; kg++) {
      for (const spot of SPOTS) {
        const [a, b] = [wingSizes(kg, spot, level), wingSizes(kg + 1, spot, level)];
        for (const key of ["wing", "board", "foil"] as const) assert.ok(b[key][0] >= a[key][0] && b[key][1] >= a[key][1] && a[key][0] < a[key][1], `${key} ${kg}`);
      }
      assert.ok(wingSizes(kg, "lake", level).wing[0] >= wingSizes(kg, "coast", level).wing[0]);
    }
});

test("Einleitung und Beispieltabelle stimmen mit dem Rechner überein", () => {
  for (const lang of ["de", "en"] as const) {
    const t = WING_SIZE_TEXT[lang];
    const { wing, board, foil } = wingSizes(75, "lake", "sport");
    for (const range of [wing, board, foil]) assert.ok(t.lead.includes(formatRange(range, lang).replace("–", lang === "de" ? " bis " : " to ")), t.lead);
    LEVELS.forEach((level, i) => {
      const [from, to] = BOARD_EXTRA[level];
      assert.ok(t.boardTable.rows[i][2].startsWith(`${80 + from}–${80 + to}`), level);
    });
  }
});

test("Wing nach Wind: mehr Wind heisst kleiner, und die Werte passen zur Tabelle nach Gewicht", () => {
  WIND_ROWS.slice(1).forEach((row, i) => {
    assert.equal(row.wind[0], WIND_ROWS[i].wind[1]);
    for (const key of ["light", "heavy"] as const) assert.ok(row[key][0] < WIND_ROWS[i][key][0] && row[key][1] < WIND_ROWS[i][key][1]);
  });
  // Zwei Quellen, zwei Abstufungen: Jede Gewichtsklasse muss sich mit der passenden Spalte überschneiden.
  const overlap = (a: Range, b: Range) => a[0] <= b[1] && b[0] <= a[1];
  for (const { below, lake, coast } of WING_ROWS) {
    const key = below <= 75 ? "light" : "heavy";
    assert.ok(overlap(lake, WIND_ROWS[0][key]) && overlap(coast, WIND_ROWS[1][key]), String(below));
  }
  for (const { windTable } of Object.values(WING_SIZE_TEXT)) assert.equal(windTable.rows.length, WIND_ROWS.length);
});

test("Windbereich eines Wings ist eine Breite, nicht Wind von 10 bis 15 Knoten", () => {
  const answer = (lang: "de" | "en", question: RegExp) => WING_SIZE_TEXT[lang].faq.find(({ q }) => question.test(q))!.a;
  assert.match(answer("de", /einziger Wing/), /Zwischen dem schwächsten und dem stärksten Wind.* 10 bis 15 Knoten/);
  assert.match(answer("en", /one wing/), /10 to 15 knots between the lightest and the strongest wind/);
});

test("Englische Gewichte stehen auch in Pfund und sind richtig umgerechnet", () => {
  const { wingTable, foilTable } = WING_SIZE_TEXT.en;
  for (const [label] of [...wingTable.rows, ...foilTable.rows]) assert.match(label, / kg \(.* lb\)/);
  const pairs = [...JSON.stringify(WING_SIZE_TEXT.en).matchAll(/(\d+)(?: to (\d+))? kg \((\d+)(?: to (\d+))? lb\)/g)];
  assert.ok(pairs.length >= 8);
  for (const [text, from, to, fromLb, toLb] of pairs) {
    assert.equal(pounds(Number(from)), Number(fromLb), text);
    if (to) assert.equal(pounds(Number(to)), Number(toLb), text);
  }
});

test("Eigenes Material: Angaben Devin, Vergleich mit dem Rechner stimmt", () => {
  const { foil } = wingSizes(89, "lake", "new");
  const litres = [wingSizes(89, "lake", "foil").board[0], wingSizes(89, "lake", "new").board[1]];
  for (const lang of ["de", "en"] as const) {
    const t = WING_SIZE_TEXT[lang];
    const text = JSON.stringify(t.own);
    for (const value of ["4,5", "5,5", "6,5", "7,4"]) assert.ok(text.includes(lang === "de" ? value : value.replace(",", ".")), value);
    assert.match(text, /86 (oder|or) 100/);
    assert.match(text, /540 cm²/);
    for (const [from, to] of [foil, litres]) assert.ok(t.ownNote.includes(`${from} ${lang === "de" ? "bis" : "to"} ${to}`), t.ownNote);
  }
});

test("Titel und Beschreibung passen, DE und EN parallel, keine Preise", () => {
  const { de, en } = WING_SIZE_TEXT;
  for (const t of [de, en]) {
    assert.ok(`${t.title} | Devin Hauser`.length <= 60, t.title);
    assert.ok(t.description.length >= 120 && t.description.length <= 160, String(t.description.length));
    assert.doesNotMatch(JSON.stringify(t), /CHF|€|garantiert|guaranteed|2028/i);
    assert.ok(t.mistakesHeading.startsWith(String(t.mistakes.length)));
  }
  assert.doesNotMatch(JSON.stringify(de), /ß/);
  for (const key of ["wing", "wind", "board", "foil", "own", "mast", "mistakes", "faq", "sources"] as const) assert.equal(de[key].length, en[key].length, key);
});

test("Routen, Sitemap, Fusszeile und Nachbarseiten kennen die Seite", () => {
  for (const [dir, lang] of [["(de)", "de"], ["(en)/en", "en"]]) assert.match(read(`src/app/${dir}/wingfoil/size-guide/page.tsx`), new RegExp(`lang="${lang}"`));
  assert.match(read("src/app/sitemap.ts"), /path: WING_SIZE_PATH, lastModified: WING_SIZE_UPDATED/);
  for (const file of ["views/WingfoilView", "views/WingVsWindView", "views/ParawingView", "views/WingfoilSpotsView"]) assert.match(read(`src/${file}.tsx`), /WING_SIZE_PATH/, file);
});
