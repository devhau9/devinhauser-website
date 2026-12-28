/**
 * Regeltests der Seite /windsurfing/tack (seit 26.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

import { WINDSURF_TACK_TEXT } from "../src/lib/windsurf-tack.ts";

const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");
const { de, en } = WINDSURF_TACK_TEXT;

test("Titel und Beschreibung passen, DE und EN sind parallel", () => {
  for (const t of [de, en]) {
    assert.ok(`${t.title} | Devin Hauser`.length <= 60, t.title);
    assert.ok(t.description.length >= 120 && t.description.length <= 160, String(t.description.length));
    assert.equal(t.steps.length, 6);
    assert.equal(t.sources.length, 4);
    assert.ok(t.faq.every((item) => item.structured));
  }
  for (const key of ["what", "compare", "steps", "mistakes", "kit", "safety", "race", "faq"] as const) assert.equal(de[key].length, en[key].length, key);
  assert.doesNotMatch(JSON.stringify(de), /ß/);
});

test("Zahlen stimmen in beiden Sprachen überein, Foil-Wende ist Max Körner zugeschrieben", () => {
  const numbers = (text: string) => (text.match(/\d+/g) ?? []).map(Number);
  for (const key of ["what", "steps", "kit", "race", "faq"] as const) assert.deepEqual(numbers(JSON.stringify(de[key])), numbers(JSON.stringify(en[key])), key);
  assert.match(de.race[1], /beschreibt es Max Körner/);
  assert.match(en.race[1], /Max Körner, who also races iQFOiL, describes/);
});

test("Links im Satz: je Ziel einer, in beiden Sprachen an derselben Stelle", () => {
  for (const t of [de, en]) {
    const targets = [...JSON.stringify(t).matchAll(/\]\((\/[a-z0-9/-]*)\)/g)].map((match) => match[1]);
    assert.deepEqual(targets, ["/windsurfing/jibe", "/windsurfing/planing"]);
  }
});

test("Routen, Sitemap und Nachbarseiten kennen die Seite", () => {
  for (const [dir, lang] of [["(de)", "de"], ["(en)/en", "en"]]) assert.match(read(`src/app/${dir}/windsurfing/tack/page.tsx`), new RegExp(`lang="${lang}"`));
  assert.match(read("src/app/sitemap.ts"), /path: WINDSURF_TACK_PATH, lastModified: WINDSURF_TACK_UPDATED/);
  for (const file of ["views/WindsurfingView", "views/WindfoilView", "views/HarnessLinesView", "views/SailSizeView", "views/BoardSizeView", "views/SilvaplanaView", "views/LakeGardaView", "views/WindsurfJibeView"]) assert.match(read(`src/${file}.tsx`), /WINDSURF_TACK_PATH/, file);
});
