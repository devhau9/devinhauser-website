/**
 * Regeltests des iQFOiL-Regelratgebers /iqfoil/rules (seit 25.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

import { IQFOIL_RULES_TEXT } from "../src/lib/iqfoil-rules.ts";

const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");
const { de, en } = IQFOIL_RULES_TEXT;

test("Materialtabelle hält die Werte der Klassenregeln 2026 ein", () => {
  const [d, e] = [de, en].map((t) => t.sections[0].table!.rows);
  assert.deepEqual(d.slice(0, 2), [["Segel", "8,0 m²", "7,3 m²"], ["Finne", "68 cm", "66 cm"]]);
  assert.deepEqual(e.slice(0, 2), [["Sail", "8.0 m²", "7.3 m²"], ["Fin", "68 cm", "66 cm"]]);
  // Nur Segel und Finne unterscheiden sich, so steht es auch im Text.
  for (const rows of [d, e]) assert.equal(rows.filter(([, men, women]) => men !== women).length, 2);
});

test("Titel und Beschreibung passen, DE und EN parallel, kein Olympiajahr", () => {
  for (const t of [de, en]) {
    assert.ok(`${t.title} | Devin Hauser`.length <= 60, t.title);
    assert.ok(t.description.length >= 120 && t.description.length <= 160, String(t.description.length));
    assert.doesNotMatch(JSON.stringify(t), /CHF|€|2028|Los Angeles/i);
  }
  assert.doesNotMatch(JSON.stringify(de), /ß/);
  assert.equal(de.faq.length, en.faq.length);
  assert.deepEqual(de.sources.map((s) => s.href), en.sources.map((s) => s.href));
  const shape = (t: typeof de) => t.sections.map((s) => [s.texts.length, s.table?.rows.length ?? 0, s.points?.length ?? 0]);
  assert.deepEqual(shape(de), shape(en));
});

test("Routen, Sitemap und Nachbarseiten kennen die Seite", () => {
  for (const [dir, lang] of [["(de)", "de"], ["(en)/en", "en"]]) assert.match(read(`src/app/${dir}/iqfoil/rules/page.tsx`), new RegExp(`lang="${lang}"`));
  assert.match(read("src/app/sitemap.ts"), /path: IQFOIL_RULES_PATH, lastModified: IQFOIL_RULES_UPDATED/);
  for (const file of ["components/Footer", "views/WindfoilView", "views/FoilGlossaryView", "views/iqfoil/IqfoilDe", "views/iqfoil/IqfoilEn"]) assert.match(read(`src/${file}.tsx`), /IQFOIL_RULES_PATH/, file);
});
