/**
 * Regeltests der Seite /iqfoil/equipment (seit 30.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

import { IQFOIL_EQUIPMENT_TEXT } from "../src/lib/iqfoil-equipment.ts";
import { IQFOIL_RULES_TEXT } from "../src/lib/iqfoil-rules.ts";
import { RESULTS } from "../src/lib/results.ts";

const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");
const { de, en } = IQFOIL_EQUIPMENT_TEXT;
const plain = (text: string) => text.replace(/\u2060/g, "").replace(/\u00a0/g, " ");
/** Nur die Zahlen einer Zelle, Komma und Punkt gleich behandelt. */
const numbers = (text: string): string[] => plain(text).replace(/(\d),(\d)/g, "$1.$2").match(/\d+(?:\.\d+)?/g) ?? [];
const table = (t: typeof de, index: number) => t.sections[index].table!.rows.map((row) => row.map(plain));
const row = (t: typeof de, index: number, name: string) => table(t, index).find(([first]) => first === name)!;

test("Tabellen nennen in beiden Sprachen dieselben Zahlen", () => {
  for (const [index, section] of de.sections.entries()) {
    const other = en.sections[index];
    assert.equal(section.table?.rows.length, other.table?.rows.length, section.heading);
    if (!section.table) continue;
    const [deCells, enCells] = [table(de, index), table(en, index)].map((rows) => rows.map((cells) => cells.map(numbers)));
    // «höchstens 14» und "14 at most" stehen anders herum, die Zahlen bleiben gleich.
    assert.deepEqual(deCells, enCells, section.heading);
  }
});

test("Material nach Altersklasse passt zur Regelseite", () => {
  const rules = JSON.stringify(IQFOIL_RULES_TEXT.de);
  assert.deepEqual(row(de, 0, "Segel Männer (m²)").slice(2), ["8,0", "8,0"]);
  assert.deepEqual(row(de, 0, "Segel Frauen (m²)").slice(2), ["7,3", "7,3"]);
  assert.deepEqual(row(de, 0, "Finne Männer (cm)").slice(1), ["56", "56", "68"]);
  assert.deepEqual(row(de, 0, "Finne Frauen (cm)").slice(1), ["56", "56", "66"]);
  assert.deepEqual(row(de, 0, "Frontflügel (cm²)").slice(1), ["800", "900", "900"]);
  assert.deepEqual(row(de, 0, "Heckflügel (cm²)").slice(1), Array(3).fill("255 (−2°)"));
  assert.deepEqual(row(de, 0, "Fuselage (cm)").slice(1), Array(3).fill("95 plus oder 115 plus"));
  assert.deepEqual(row(de, 0, "Trapez, höchstens (kg)").slice(1), ["2,5", "2,5", "4"]);
  for (const value of ["8,0", "7,3", "68", "66", "900", "255 (−2°)", "95 plus oder 115 plus", "höchstens 4 kg schwer. In U17 und U19 sind es höchstens 2,5 kg"]) assert.ok(rules.includes(value), value);
});

test("Der Alumast bleibt beim Wechsel in die U19 nicht übrig", () => {
  assert.match(plain(de.faq[3].a), /Foilmast nur, wenn er aus Carbon ist/);
  assert.match(plain(en.faq[3].a), /foil mast only if it is carbon/);
  assert.ok(table(de, 4)[0][1].includes("Foilmast aus Carbon") && table(en, 4)[0][1].includes("carbon foil mast"));
});

test("Jahrgänge 2027 passen zum Alter am 31. Dezember", () => {
  const rows = table(de, 1);
  assert.deepEqual(rows.map(([name]) => name), ["U15", "U17", "U19", "U23"]);
  for (const [name, age, born] of rows) {
    const [limit] = numbers(age).map(Number);
    assert.equal(limit, Number(name.slice(1)) - 1, name);
    assert.equal(2027 - Number(numbers(born)[0]), limit, name);
  }
});

test("Boardmasse stehen in Einleitung, Tabelle, Text und Antwort gleich", () => {
  for (const t of [de, en]) {
    const cells = table(t, 2);
    const answer = plain(t.faq[1].a);
    for (const column of [1, 2]) {
      // Länge, Breite, Volumen und Mindestgewicht
      for (const index of [1, 2, 3, 6]) assert.ok(numbers(answer).includes(numbers(cells[index][column])[0]), cells[index][column]);
      for (const index of [1, 2, 3]) assert.ok(numbers(t.lead).includes(numbers(cells[index][column])[0]), cells[index][column]);
    }
    const text = numbers(t.sections[2].texts[0]);
    for (const value of ["11.60", "11.10", "12.15", "11.65"]) assert.ok(text.includes(value), value);
  }
});

test("Über Devin steht nur, was auch bei den Resultaten steht", () => {
  const results = JSON.stringify(RESULTS);
  for (const [year, group] of [["2023", "U17"], ["2025", "U19"]]) {
    assert.ok(de.sections[1].texts[1].includes(`${year} in der ${group}`));
    assert.ok(en.sections[1].texts[1].includes(`the ${group} in ${year}`));
    assert.ok(results.includes(year) && results.includes(group), `${year} ${group}`);
  }
});

test("Titel, Beschreibung und Sprache passen, keine Preise", () => {
  for (const t of [de, en]) {
    assert.ok(`${t.title} | Devin Hauser`.length <= 60, t.title);
    assert.ok(t.description.length >= 120 && t.description.length <= 160, String(t.description.length));
    assert.doesNotMatch(JSON.stringify(t), /CHF|€|EUR|2028|Los Angeles/);
    assert.ok(t.heading.startsWith("iQFOiL"));
  }
  assert.doesNotMatch(JSON.stringify(de), /ß/);
  assert.equal(de.sections.length, en.sections.length);
  assert.deepEqual(de.sections.map((s) => s.points?.length), en.sections.map((s) => s.points?.length));
  assert.equal(de.faq.length, en.faq.length);
  // Gleiche Quellen in gleicher Reihenfolge. Nur ein Artikel des surf Magazins hat eine eigene englische Adresse.
  const other = de.sources.filter((s, index) => s.href !== en.sources[index].href);
  assert.deepEqual(other.map((s) => new URL(s.href).host), ["www.surf-magazin.de"]);
  assert.equal(de.sources.length, en.sources.length);
});

test("Routen, Sitemap und Nachbarseiten stimmen", () => {
  for (const [dir, lang] of [["(de)", "de"], ["(en)/en", "en"]]) assert.match(read(`src/app/${dir}/iqfoil/equipment/page.tsx`), new RegExp(`lang="${lang}"`));
  assert.match(read("src/app/sitemap.ts"), /path: IQFOIL_EQUIPMENT_PATH, lastModified: IQFOIL_EQUIPMENT_UPDATED/);
  for (const file of ["iqfoil-rules", "windfoil", "windsurf-sail-size", "windsurf-board-size"]) assert.equal(read(`src/lib/${file}.ts`).match(/\]\(\/iqfoil\/equipment\)/g)?.length, 2, file);
  for (const file of ["IqfoilRulesView", "IqfoilWorldsView"]) assert.match(read(`src/views/${file}.tsx`), /href: IQFOIL_EQUIPMENT_PATH/, file);
  for (const file of ["IqfoilDe", "IqfoilEn"]) assert.match(read(`src/views/iqfoil/${file}.tsx`), /iqfoil\/equipment|IQFOIL_EQUIPMENT_PATH/, file);
});
