/**
 * Regeltests der Seite /windsurfing/water-start (seit 26.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

import { WATER_START_TEXT } from "../src/lib/windsurf-water-start.ts";

const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");
const { de, en } = WATER_START_TEXT;

test("Titel und Beschreibung passen, DE und EN sind parallel", () => {
  for (const t of [de, en]) {
    assert.ok(`${t.title} | Devin Hauser`.length <= 60, t.title);
    assert.ok(t.description.length >= 120 && t.description.length <= 160, String(t.description.length));
    assert.equal(t.steps.length, 6);
    assert.equal(t.sources.length, 8);
    // Die Pflicht zur Schwimmhilfe steht nur mit dem Gesetzestext da.
    assert.match(JSON.stringify(t.safety), /300 (Meter|metres)/);
    assert.ok(t.sources.some(({ href }) => href.startsWith("https://www.fedlex.admin.ch/")));
    assert.ok(t.faq.every((item) => item.structured));
  }
  for (const key of ["what", "compare", "steps", "mistakes", "kit", "safety", "race", "faq"] as const) assert.equal(de[key].length, en[key].length, key);
  assert.doesNotMatch(JSON.stringify(de), /ß/);
});

test("Zahlen stimmen in beiden Sprachen überein, Leichtwind-Tipp nennt Lennart Neubauer", () => {
  const numbers = (text: string) => (text.match(/\d+/g) ?? []).map(Number);
  for (const key of ["what", "steps", "kit", "race", "faq"] as const) assert.deepEqual(numbers(JSON.stringify(de[key])), numbers(JSON.stringify(en[key])), key);
  assert.match(de.race[0], /Lennart Neubauer/);
  assert.match(en.race[0], /Lennart Neubauer/);
});

test("Links im Satz: je Ziel einer, in beiden Sprachen an derselben Stelle", () => {
  for (const t of [de, en]) {
    const targets = [...JSON.stringify(t).matchAll(/\]\((\/[a-z0-9/-]*)\)/g)].map((match) => match[1]);
    assert.deepEqual(targets, ["/windsurfing", "/windsurfing/tack", "/windsurfing/jibe"]);
  }
});

test("Routen, Sitemap und Nachbarseiten kennen die Seite", () => {
  for (const [dir, lang] of [["(de)", "de"], ["(en)/en", "en"]]) assert.match(read(`src/app/${dir}/windsurfing/water-start/page.tsx`), new RegExp(`lang="${lang}"`));
  assert.match(read("src/app/sitemap.ts"), /path: WATER_START_PATH, lastModified: WATER_START_UPDATED/);
  for (const file of ["views/WindsurfingView", "views/WindfoilView", "views/HarnessLinesView", "views/SailSizeView", "views/BoardSizeView", "views/SilvaplanaView", "views/LakeGardaView", "views/WindsurfJibeView", "views/WindsurfTackView", "views/PlaningView"]) assert.match(read(`src/${file}.tsx`), /WATER_START_PATH/, file);
});
