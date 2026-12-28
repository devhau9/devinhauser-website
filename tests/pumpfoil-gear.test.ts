/**
 * Regeltests für Grössen, Steg und Materialpreise auf /pumpfoil (seit 26.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

import { GEAR_CHECKED, GEAR_TEXT } from "../src/lib/pumpfoil-gear.ts";

const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");
const { de, en } = GEAR_TEXT;
const numbers = (text: string) => (text.replace(/\([^)]*lb\)/g, "").match(/\d+/g) ?? []).map(Number);

test("DE und EN nennen dieselben Zahlen", () => {
  for (const key of ["sizeRows", "points", "dock", "price"] as const) assert.deepEqual(numbers(JSON.stringify(de[key])), numbers(JSON.stringify(en[key])), key);
  for (const [label] of en.sizeRows) {
    const kg = (label.match(/(\d+)(?= to|(?= kg))/g) ?? []).map(Number);
    const lb = (label.match(/\(([^)]+)\)/)![1].match(/\d+/g) ?? []).map(Number);
    assert.deepEqual(lb, kg.slice(0, lb.length).map((n) => Math.round(n * 2.20462)), label);
  }
  assert.doesNotMatch(JSON.stringify(de), /ß/);
});

test("Preise gelten nur für Material, mit Datum und Shops als Quelle", () => {
  assert.equal(GEAR_CHECKED, "2026-12-26");
  assert.match(de.price[0], /26\. Dezember 2026 in zwei Schweizer Shops/);
  assert.match(en.price[0], /26 December 2026.*two Swiss shops/);
  for (const t of [de, en]) {
    assert.doesNotMatch(t.price.join(" "), /Lektion|Kurs|lesson|course/i);
    assert.equal(t.sources.length, 5);
    assert.ok(t.sources.every(({ href }) => href.startsWith("https://")));
  }
});

test("beide Sprachseiten zeigen den Abschnitt und verlinken ihn", () => {
  for (const [file, ids] of [["PumpfoilDe", ["groesse", "preis", "steg"]], ["PumpfoilEn", ["size", "cost", "dock"]]] as const) {
    const source = read(`src/views/pumpfoil/${file}.tsx`);
    assert.match(source, /<PumpfoilGear lang=/);
    for (const id of ids) assert.match(source, new RegExp(`id: "${id}"`), `${file} ${id}`);
  }
});
