/**
 * Regeltests der Seite /windsurfing/board-size (seit 25.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

import { BOARD_SIZE_TEXT } from "../src/lib/windsurf-board-size.ts";
import { WINDSURF_TEXT } from "../src/lib/windsurfing.ts";

const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");
const { de, en } = BOARD_SIZE_TEXT;
const plain = (text: string) => text.replace(/\u2060/g, "").replace(/\u00a0/g, " ");
const numbers = (text: string) => (text.match(/\d+/g) ?? []).map(Number);

test("Boardgrösse: Tabelle, Text und Lernseite rechnen gleich", () => {
  const [deRows, enRows] = [de, en].map((t) => t.sections[0].table!.rows.map((r) => r.map(plain)));
  assert.deepEqual(deRows.map((r) => r.slice(1)), enRows.map((r) => r.slice(1)));
  assert.deepEqual(deRows.find(([kg]) => kg === "80 kg"), ["80 kg", "180 l", "130–160 l", "120–130 l"]);
  assert.match(JSON.stringify(de.faq), /mindestens 180 Liter\. Zum Gleitenlernen 130 bis 160 Liter und als geübter Freerider 120 bis 130 Liter/);
  assert.match(JSON.stringify(en.faq), /180 litres as a beginner\. 130 to 160 litres to learn planing, and 120 to 130 litres/);
  for (const [label] of enRows) {
    const [kg, lb] = numbers(label);
    assert.equal(lb, Math.round(kg * 2.20462));
  }
  assert.match(JSON.stringify(WINDSURF_TEXT.de), /plus 100/);
  const types = [de, en].map((t) => t.sections[2].table!.rows.map((r) => numbers(r[1])));
  assert.deepEqual(types[0], types[1]);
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

test("Routen, Sitemap und Nachbarseiten stimmen", () => {
  for (const [dir, lang] of [["(de)", "de"], ["(en)/en", "en"]]) assert.match(read(`src/app/${dir}/windsurfing/board-size/page.tsx`), new RegExp(`lang="${lang}"`));
  assert.match(read("src/app/sitemap.ts"), /path: BOARD_SIZE_PATH, lastModified: BOARD_SIZE_UPDATED/);
  assert.match(read("src/views/WindsurfingView.tsx"), /kitLink=\{\{ href: BOARD_SIZE_PATH/);
  for (const file of ["components/Footer", "views/WindfoilView", "views/SilvaplanaView", "views/LakeGardaView", "views/WetsuitView", "views/HarnessLinesView", "views/SailSizeView", "views/WingSizeView", "views/WingVsWindView"]) assert.match(read(`src/${file}.tsx`), /BOARD_SIZE_PATH/, file);
});
