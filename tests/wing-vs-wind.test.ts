/**
 * Regeltests der Vergleichsseite /wingfoil-windfoil (seit 25.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

import { VERSUS_TEXT } from "../src/lib/wing-vs-wind.ts";

const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");

test("Titel und Beschreibung passen, keine Masse, Preise oder Versprechen", () => {
  for (const text of Object.values(VERSUS_TEXT)) {
    assert.ok(`${text.title} | Devin Hauser`.length <= 60, text.title);
    assert.ok(text.description.length >= 120 && text.description.length <= 160, String(text.description.length));
    assert.doesNotMatch(JSON.stringify(text), /CHF|€|garantiert|guaranteed|zertifiziert|certified|2028/i);
    assert.doesNotMatch(JSON.stringify(text), /\d+\s*(m²|cm|Liter|litres|Knoten|knots|km\/h|Prozent|percent|%|Stunden|hours)/i);
  }
  assert.doesNotMatch(JSON.stringify(VERSUS_TEXT.de), /ß/);
});

test("DE und EN sind parallel aufgebaut", () => {
  const { de, en } = VERSUS_TEXT;
  for (const key of ["table", "detail", "both", "trySteps", "faq", "sources"] as const) assert.equal(de[key].length, en[key].length, key);
  for (const key of ["chooseWing", "chooseWind"] as const) assert.equal(de[key].points.length, en[key].points.length, key);
  for (const t of [de, en]) assert.ok(t.tryHeading.includes(String(t.trySteps.length)));
});

test("Olympia: Wingfoil noch nicht, mit Frist, ohne Jahr künftiger Spiele", () => {
  for (const [lang, topic, cell, text] of [
    ["de", "Olympisch", "Noch nicht", /Wingfoil noch nicht\..*lehnte .* ab.*noch nicht: .*bis Ende Mai 2027/],
    ["en", "Olympic", "Not yet", /not Olympic yet\..*rejected a proposal.*not final yet: .*by the end of May 2027/],
  ] as const) {
    const { table, faq } = VERSUS_TEXT[lang];
    assert.equal(table.find(([name]) => name === topic)?.[1], cell);
    assert.match(faq.find(({ q }) => /olymp/i.test(q))?.a ?? "", text);
  }
  assert.doesNotMatch(JSON.stringify(VERSUS_TEXT), /\b20(28|32|36)\b/);
});

test("Routen, Sitemap, Fusszeile und Nachbarseiten kennen die Seite", () => {
  for (const [dir, lang] of [["(de)", "de"], ["(en)/en", "en"]]) assert.match(read(`src/app/${dir}/wingfoil-windfoil/page.tsx`), new RegExp(`lang="${lang}"`));
  assert.match(read("src/app/sitemap.ts"), /path: VERSUS_PATH, lastModified: VERSUS_UPDATED/);
  for (const file of ["views/FoilingView", "views/WingfoilView", "views/WindfoilView", "views/ParawingView"]) assert.match(read(`src/${file}.tsx`), /VERSUS_PATH/, file);
});
