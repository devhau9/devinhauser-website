/**
 * Regeltests der Seite Windsurfen in Silvaplana (seit 25.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";

import { SILVAPLANA_PHOTO, SILVAPLANA_TEXT } from "../src/lib/silvaplana.ts";

const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");

describe("Windsurfen in Silvaplana", () => {
  test("Titel und Beschreibung passen in die Suchergebnisse", () => {
    for (const lang of ["de", "en"] as const) {
      const { title, description } = SILVAPLANA_TEXT[lang];
      assert.ok(`${title} | Devin Hauser`.length <= 60, title);
      assert.ok(description.length >= 120 && description.length <= 160, `${lang} ${description.length}`);
    }
  });

  test("DE und EN sind parallel aufgebaut, kein Eszett", () => {
    const { de, en } = SILVAPLANA_TEXT;
    for (const key of ["spots", "choose", "rules", "local", "sources", "faq"] as const) {
      assert.equal(de[key].length, en[key].length, key);
    }
    assert.doesNotMatch(JSON.stringify(de), /ß/);
  });

  test("keine Preise, Telefonnummern oder Partnerschaften", () => {
    for (const lang of ["de", "en"] as const) {
      assert.doesNotMatch(JSON.stringify(SILVAPLANA_TEXT[lang]), /CHF|€|\+41|Partner|2028/i);
    }
  });

  test("Resultate stimmen mit src/lib/results.ts überein", () => {
    const results = read("src/lib/results.ts");
    assert.match(results, /placement: "2\.", suffix: "von 27", event: "Schweizermeisterschaft Silvaplana 2026"/);
    assert.match(results, /placement: "3\.", suffix: "von 45", event: "Schweizermeisterschaft Silvaplana 2026"/);
    assert.match(SILVAPLANA_TEXT.de.about, /Zweiter von 27 .* Dritter von 45/);
    assert.match(SILVAPLANA_TEXT.en.about, /2nd of 27 .* 3rd of 45/);
  });

  test("Bild ist da und trägt den Credit aus dem Album", () => {
    assert.ok(fs.existsSync(path.join(process.cwd(), "public", SILVAPLANA_PHOTO.src)));
    const { credit } = JSON.parse(read("content/albums/silvaplana-2025.json"));
    for (const lang of ["de", "en"] as const) assert.ok(SILVAPLANA_TEXT[lang].photo.caption.includes(credit));
  });

  test("Sitemap, beide Routen und die Nachbarseiten kennen die Seite", () => {
    assert.match(read("src/app/sitemap.ts"), /path: SILVAPLANA_PATH, lastModified: SILVAPLANA_UPDATED/);
    for (const [dir, lang] of [["(de)", "de"], ["(en)/en", "en"]]) {
      assert.match(read(`src/app/${dir}/windsurfing/silvaplana/page.tsx`), new RegExp(`lang="${lang}"`));
    }
    for (const file of ["WindsurfingView", "WindfoilView", "WingfoilSpotsView", "PumpfoilSpotsView", "AlbumView"]) {
      assert.match(read(`src/views/${file}.tsx`), /SILVAPLANA_PATH/, file);
    }
  });
});
