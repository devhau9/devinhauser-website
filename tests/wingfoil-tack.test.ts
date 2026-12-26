/**
 * Regeltests der Wenden-Seite /wingfoil/tack (seit 26.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

import { WING_TACK_TEXT } from "../src/lib/wingfoil-tack.ts";

const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");
const { de, en } = WING_TACK_TEXT;

test("Titel und Beschreibung passen, DE und EN sind parallel", () => {
  for (const t of [de, en]) {
    assert.ok(`${t.title} | Devin Hauser`.length <= 60, t.title);
    assert.ok(t.description.length >= 120 && t.description.length <= 160, String(t.description.length));
    assert.equal(t.steps.length, 6);
    assert.ok(t.faq.every((item) => item.structured));
  }
  for (const key of ["what", "compare", "steps", "mistakes", "kit", "safety", "race", "faq"] as const) assert.equal(de[key].length, en[key].length, key);
  // Das surf Magazin hat eine deutsche und eine englische Fassung, die übrigen Quellen sind gleich.
  assert.match(de.sources[0].href, /surf-magazin\.de\/wingsurfen\//);
  assert.match(en.sources[0].href, /surf-magazin\.de\/en\/wingsurfing\//);
  assert.deepEqual(de.sources.slice(1).map((s) => s.href), en.sources.slice(1).map((s) => s.href));
});

test("keine erfundenen Zahlen, kein ß, Fusswechsel ist Paula Novotna zugeschrieben", () => {
  for (const t of [de, en]) {
    const { sources, ...text } = t;
    assert.ok(sources.length >= 3);
    assert.doesNotMatch(JSON.stringify(text), /\d+\s?(km\/h|kn|Knoten|knots|m²|Stunden|hours)|CHF|€/i);
  }
  assert.doesNotMatch(JSON.stringify(de), /ß/);
  assert.match(de.race[1], /rät Weltmeisterin Paula Novotna/);
  assert.match(en.race[1], /world champion Paula Novotna suggests/);
});

test("Routen, Sitemap und Nachbarseiten kennen die Seite", () => {
  for (const [dir, lang] of [["(de)", "de"], ["(en)/en", "en"]]) assert.match(read(`src/app/${dir}/wingfoil/tack/page.tsx`), new RegExp(`lang="${lang}"`));
  assert.match(read("src/app/sitemap.ts"), /path: WING_TACK_PATH, lastModified: WING_TACK_UPDATED/);
  for (const file of ["components/Footer", "views/WingfoilView", "views/WindfoilView", "views/ParawingView", "views/WingSizeView", "views/WingfoilSpotsView", "views/WingfoilJibeView", "views/WindsurfTackView"]) assert.match(read(`src/${file}.tsx`), /WING_TACK_PATH/, file);
});
