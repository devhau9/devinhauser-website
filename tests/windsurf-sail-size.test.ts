/**
 * Regeltests der Seite /windsurfing/sail-size (seit 25.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

import { IQFOIL_RULES_TEXT } from "../src/lib/iqfoil-rules.ts";
import { SAIL_SIZE_TEXT } from "../src/lib/windsurf-sail-size.ts";

const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");
const { de, en } = SAIL_SIZE_TEXT;
/** Zahlen vor m² in Reihenfolge, unabhängig vom Dezimalzeichen. */
const sizes = (cell: string) => (cell.includes("m²") ? (cell.replace(/,/g, ".").match(/\d+(\.\d+)?/g) ?? []).map(Number) : []);

test("Tabellen: DE und EN gleich, Spannen aufsteigend, mehr Wind heisst kleineres Segel", () => {
  const tables = (t: typeof de) => t.sections.flatMap((s) => (s.table ? [s.table.rows.map((row) => sizes(row.at(-1)!))] : []));
  assert.deepEqual(tables(de), tables(en));
  const [byWeight, byWind] = tables(de);
  for (const [from, to] of [...byWeight, ...byWind.slice(1)]) assert.ok(from < to);
  assert.deepEqual(byWeight.map(([from]) => from), byWeight.map(([from]) => from).sort((a, b) => a - b));
  assert.deepEqual(byWind.slice(1).map(([from]) => from), byWind.slice(1).map(([from]) => from).sort((a, b) => b - a));
});

test("Titel und Beschreibung passen, iQFOiL-Werte wie im Reglement, kein ß", () => {
  for (const t of [de, en]) {
    assert.ok(`${t.title} | Devin Hauser`.length <= 60, t.title);
    assert.ok(t.description.length >= 120 && t.description.length <= 160, String(t.description.length));
    assert.doesNotMatch(JSON.stringify(t), /CHF|€|2028/);
  }
  assert.doesNotMatch(JSON.stringify(de), /ß/);
  assert.equal(de.faq.length, en.faq.length);
  assert.deepEqual(de.sources.map((s) => s.href), en.sources.map((s) => s.href));
  assert.match(JSON.stringify(IQFOIL_RULES_TEXT.de), /8,0 m²","7,3 m²/);
  assert.match(JSON.stringify(de), /immer 8,0 m², Frauen immer 7,3 m²/);
  assert.match(JSON.stringify(en), /always use 8\.0 m² and women always use 7\.3 m²/);
});

test("Routen, Sitemap, Brotkrume und Nachbarseiten stimmen", () => {
  for (const [dir, lang] of [["(de)", "de"], ["(en)/en", "en"]]) assert.match(read(`src/app/${dir}/windsurfing/sail-size/page.tsx`), new RegExp(`lang="${lang}"`));
  assert.match(read("src/app/sitemap.ts"), /path: SAIL_SIZE_PATH, lastModified: SAIL_SIZE_UPDATED/);
  assert.match(read("src/views/SailSizeView.tsx"), /parentPath=\{WINDSURF_PATH\}/);
  for (const file of ["components/Footer", "views/WindsurfingView", "views/WindfoilView", "views/SilvaplanaView", "views/LakeGardaView", "views/WingVsWindView", "views/IqfoilRulesView", "views/WingSizeView"]) assert.match(read(`src/${file}.tsx`), /SAIL_SIZE_PATH/, file);
});
