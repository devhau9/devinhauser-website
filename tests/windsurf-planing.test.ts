/**
 * Regeltests der Seite /windsurfing/planing (seit 26.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

import { PLANING_TEXT } from "../src/lib/windsurf-planing.ts";

const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");
const { de, en } = PLANING_TEXT;

test("Titel und Beschreibung passen, DE und EN sind parallel", () => {
  for (const t of [de, en]) {
    assert.ok(`${t.title} | Devin Hauser`.length <= 60, t.title);
    assert.ok(t.description.length >= 120 && t.description.length <= 160, String(t.description.length));
    assert.equal(t.steps.length, 6);
    assert.equal(t.sources.length, 5);
    assert.ok(t.faq.every((item) => item.structured));
  }
  for (const key of ["what", "compare", "steps", "mistakes", "kit", "safety", "race", "faq"] as const) assert.equal(de[key].length, en[key].length, key);
  assert.doesNotMatch(JSON.stringify(de), /ß/);
});

test("Zahlen stimmen in beiden Sprachen überein, beide Meinungen zum Pumpen stehen da", () => {
  const numbers = (text: string) => (text.match(/\d+/g) ?? []).map(Number);
  for (const key of ["what", "steps", "kit", "race", "faq"] as const) assert.deepEqual(numbers(JSON.stringify(de[key])), numbers(JSON.stringify(en[key])), key);
  assert.match(de.race[0], /Manuel Vogel.*Vincent Langer/);
  assert.match(en.race[0], /Manuel Vogel.*Vincent Langer/);
});

test("Links im Satz: je Ziel einer, in beiden Sprachen an derselben Stelle", () => {
  for (const t of [de, en]) {
    const targets = [...JSON.stringify(t).matchAll(/\]\((\/[a-z0-9/-]*)\)/g)].map((match) => match[1]);
    assert.deepEqual(targets, ["/windsurfing/sail-size", "/windfoil", "/windsurfing/water-start", "/windsurfing/fin-size"]);
  }
});

test("Routen, Sitemap und Nachbarseiten kennen die Seite", () => {
  for (const [dir, lang] of [["(de)", "de"], ["(en)/en", "en"]]) assert.match(read(`src/app/${dir}/windsurfing/planing/page.tsx`), new RegExp(`lang="${lang}"`));
  assert.match(read("src/app/sitemap.ts"), /path: PLANING_PATH, lastModified: PLANING_UPDATED/);
  for (const file of ["views/WindsurfingView", "views/WindfoilView", "views/HarnessLinesView", "views/SailSizeView", "views/BoardSizeView", "views/SilvaplanaView", "views/LakeGardaView", "views/WindsurfJibeView", "views/WindsurfTackView"]) assert.match(read(`src/${file}.tsx`), /PLANING_PATH/, file);
});
