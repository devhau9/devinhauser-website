/**
 * Regeltests der Seite /windsurfing/wetsuit (seit 25.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

import { LAKE_TEMPERATURES, WETSUIT_TEXT } from "../src/lib/wetsuit.ts";

const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");
const { de, en } = WETSUIT_TEXT;
const numbers = (text: string) => (text.match(/\d+/g) ?? []).map(Number);

test("Neopren-Tabelle: DE und EN gleich, Fahrenheit richtig umgerechnet", () => {
  const [deRows, enRows] = [de, en].map((t) => t.sections[0].table!.rows);
  assert.equal(deRows.length, enRows.length);
  deRows.forEach((row, i) => {
    for (const col of [0, 1]) {
      const celsius = numbers(row[col]);
      const all = numbers(enRows[i][col]);
      assert.deepEqual(all.slice(0, celsius.length), celsius);
      assert.deepEqual(all.slice(celsius.length), celsius.map((c) => Math.round((c * 9) / 5 + 32)));
    }
    assert.equal(row[2].match(/\d\/\d/)?.[0], enRows[i][2].match(/\d\/\d/)?.[0]);
  });
});

test("Seen: zwölf plausible Monatswerte, in beiden Tabellen gleich, Quelle genannt", () => {
  for (const [lake, values] of Object.entries(LAKE_TEMPERATURES)) {
    assert.equal(values.length, 12, lake);
    for (const value of values) assert.ok(value >= 0 && value <= 27, `${lake} ${value}`);
    assert.ok(Math.max(...values) === Math.max(values[6], values[7]), lake);
  }
  const [deLakes, enLakes] = [de, en].map((t) => t.sections[1].table!);
  assert.deepEqual(deLakes.rows.map((r) => r.slice(1)), enLakes.rows.map((r) => r.slice(1)));
  for (const table of [deLakes, enLakes]) {
    assert.equal(table.head.length, table.rows[0].length);
    assert.match(table.note, /Alplakes, Eawag \(CC BY 4\.0\)/);
  }
});

test("Titel, Beschreibung und Sprache passen", () => {
  for (const t of [de, en]) {
    assert.ok(`${t.title} | Devin Hauser`.length <= 60, t.title);
    assert.ok(t.description.length >= 120 && t.description.length <= 160, String(t.description.length));
    assert.doesNotMatch(JSON.stringify(t), /CHF|€|2028/);
  }
  assert.doesNotMatch(JSON.stringify(de), /ß/);
  assert.equal(de.faq.length, en.faq.length);
  assert.deepEqual(de.sources.map((s) => s.href), en.sources.map((s) => s.href));
});

test("Titel und Beschreibung (EN) versprechen nur, was auf der Seite steht", () => {
  assert.match(en.title, /^Wetsuit Thickness Chart/);
  assert.match(en.description, /°C and °F .*four lakes/);
  // °C und °F in jeder Zeile der Dickentabelle, vier Seen mit je zwölf Monaten.
  for (const row of en.sections[0].table!.rows) for (const cell of row.slice(0, 2)) assert.match(cell, /°C.*°F/);
  assert.equal(en.sections[1].table!.head.length - 1, 4);
  assert.equal(en.sections[1].table!.rows.length, 12);
});

test("Routen, Sitemap und Nachbarseiten stimmen", () => {
  for (const [dir, lang] of [["(de)", "de"], ["(en)/en", "en"]]) assert.match(read(`src/app/${dir}/windsurfing/wetsuit/page.tsx`), new RegExp(`lang="${lang}"`));
  assert.match(read("src/app/sitemap.ts"), /path: WETSUIT_PATH, lastModified: WETSUIT_UPDATED/);
  for (const file of ["views/WindsurfingView", "views/WindfoilView", "views/WingfoilView", "views/SilvaplanaView", "views/LakeGardaView", "views/WingfoilSpotsView", "views/ParawingView", "views/SailSizeView"]) assert.match(read(`src/${file}.tsx`), /WETSUIT_PATH/, file);
});
