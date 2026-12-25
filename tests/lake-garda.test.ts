/**
 * Regeltests der Seite Windsurfen am Gardasee (seit 25.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

import { GARDA_TEXT } from "../src/lib/lake-garda.ts";

const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");
const { de, en } = GARDA_TEXT;

test("Titel und Beschreibung passen, DE und EN parallel", () => {
  for (const { title, description } of [de, en]) {
    assert.ok(`${title} | Devin Hauser`.length <= 60, title);
    assert.ok(description.length >= 120 && description.length <= 160, String(description.length));
  }
  for (const key of ["spots", "choose", "rules", "local", "sources", "faq"] as const) assert.equal(de[key].length, en[key].length, key);
  assert.doesNotMatch(JSON.stringify(de), /ß/);
  for (const t of [de, en]) assert.doesNotMatch(JSON.stringify(t), /CHF|€|\+39|2028/i);
});

test("Abstände der Trentiner Regeln stimmen in beiden Sprachen", () => {
  for (const t of [de, en]) assert.deepEqual(t.rules.map(([title]) => title.match(/^\d+/)?.[0]).filter(Boolean), ["60", "200", "100"]);
});

test("Resultat Campione stimmt mit src/lib/results.ts überein", () => {
  assert.match(read("src/lib/results.ts"), /placement: "8\.", suffix: "von 42", event: "iQFOiL International Games", context: "Campione 2023 · U17"/);
  assert.match(de.about, /Achter von 42 in der U17/);
  assert.match(en.about, /8th of 42 in the U17/);
});

test("Routen, Sitemap und Nachbarseiten kennen die Seite", () => {
  for (const [dir, lang] of [["(de)", "de"], ["(en)/en", "en"]]) assert.match(read(`src/app/${dir}/windsurfing/lake-garda/page.tsx`), new RegExp(`lang="${lang}"`));
  assert.match(read("src/app/sitemap.ts"), /path: GARDA_PATH, lastModified: GARDA_UPDATED/);
  for (const file of ["components/Footer", "views/WindsurfingView", "views/WingfoilSpotsView", "views/WindfoilView", "views/SilvaplanaView", "views/FoilRacingView"]) assert.match(read(`src/${file}.tsx`), /GARDA_PATH/, file);
});
