/**
 * Regeltests der Seite /windsurfing/harness-lines (seit 25.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

import { HARNESS_TEXT } from "../src/lib/harness-lines.ts";

const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");
const { de, en } = HARNESS_TEXT;
const numbers = (text: string) => (text.match(/\d+/g) ?? []).map(Number);
const rows = (t: typeof de) => t.sections.flatMap((s) => s.table?.rows ?? []);

test("Trapeztampen: DE und EN gleich, Zentimeter richtig umgerechnet", () => {
  assert.equal(rows(de).length, 12);
  assert.deepEqual(rows(de).map((r) => r.slice(1).map(numbers)), rows(en).map((r) => r.slice(1).map(numbers)));
  for (const [label, inch, cm] of rows(de)) assert.deepEqual(numbers(cm), numbers(inch).map((i) => Math.round(i * 2.54)), label);
});

test("Titel, Beschreibung und Sprache passen", () => {
  for (const t of [de, en]) {
    assert.ok(`${t.title} | Devin Hauser`.length <= 60, t.title);
    assert.ok(t.description.length >= 120 && t.description.length <= 160, String(t.description.length));
    assert.doesNotMatch(JSON.stringify(t), /CHF|€|2028/);
  }
  assert.doesNotMatch(JSON.stringify(de), /ß/);
  assert.equal(de.sections.length, en.sections.length);
  assert.equal(de.faq.length, en.faq.length);
  assert.deepEqual(de.sources.map((s) => s.href), en.sources.map((s) => s.href));
});

test("Titel (EN) nennt die Sportart, die Beschreibung nur vorhandene Einheiten", () => {
  assert.match(en.title, /^Windsurf Harness Lines/);
  assert.match(en.description, /in inches and cm/);
  for (const { table } of en.sections) if (table) assert.deepEqual(table.head.slice(1), ["Inches", "Centimetres"]);
});

test("Routen, Sitemap und Nachbarseiten stimmen", () => {
  for (const [dir, lang] of [["(de)", "de"], ["(en)/en", "en"]]) assert.match(read(`src/app/${dir}/windsurfing/harness-lines/page.tsx`), new RegExp(`lang="${lang}"`));
  assert.match(read("src/app/sitemap.ts"), /path: HARNESS_PATH, lastModified: HARNESS_UPDATED/);
  for (const file of ["views/WindsurfingView", "views/WindfoilView", "views/WingfoilView", "views/SailSizeView", "views/WetsuitView", "views/WingSizeView", "views/IqfoilRulesView"]) assert.match(read(`src/${file}.tsx`), /HARNESS_PATH/, file);
});
