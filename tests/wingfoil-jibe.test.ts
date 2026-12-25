/**
 * Regeltests der Halsen-Seite /wingfoil/jibe (seit 25.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

import { WING_JIBE_TEXT } from "../src/lib/wingfoil-jibe.ts";

const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");
const { de, en } = WING_JIBE_TEXT;

test("Titel und Beschreibung passen, DE und EN sind parallel", () => {
  for (const t of [de, en]) {
    assert.ok(`${t.title} | Devin Hauser`.length <= 60, t.title);
    assert.ok(t.description.length >= 120 && t.description.length <= 160, String(t.description.length));
    assert.equal(t.steps.length, 6);
    assert.ok(t.faq.every((item) => item.structured));
  }
  for (const key of ["what", "compare", "steps", "mistakes", "kit", "safety", "race", "faq"] as const) assert.equal(de[key].length, en[key].length, key);
  assert.deepEqual(de.sources.map((s) => s.href), en.sources.map((s) => s.href));
});

test("keine erfundenen Zahlen, kein ß, Video klar als Windsurf-Foil benannt", () => {
  for (const t of [de, en]) {
    const { sources, ...text } = t;
    assert.ok(sources.length >= 3);
    assert.doesNotMatch(JSON.stringify(text), /\d+\s?(km\/h|kn|Knoten|knots|m²|Stunden|hours)|CHF|€/i);
  }
  assert.doesNotMatch(JSON.stringify(de), /ß/);
  assert.match(de.race[0], /iQFOiL-Board, also mit Windsurf-Segel/);
  assert.match(en.race[0], /iQFOiL board, so with a windsurf sail/);
});

test("Routen, Sitemap und Nachbarseiten kennen die Seite", () => {
  for (const [dir, lang] of [["(de)", "de"], ["(en)/en", "en"]]) assert.match(read(`src/app/${dir}/wingfoil/jibe/page.tsx`), new RegExp(`lang="${lang}"`));
  assert.match(read("src/app/sitemap.ts"), /path: WING_JIBE_PATH, lastModified: WING_JIBE_UPDATED/);
  for (const file of ["components/Footer", "views/WingfoilView", "views/WindfoilView", "views/ParawingView", "views/WingSizeView", "views/WingfoilSpotsView"]) assert.match(read(`src/${file}.tsx`), /WING_JIBE_PATH/, file);
});
