/**
 * Regeltests der Seite Wingfoil-Spots Schweiz (seit 24.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";

import { WING_SPOTS_TEXT, WING_SPOTS_UPDATED } from "../src/lib/wingfoil-spots.ts";

const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");

describe("Wingfoil-Spots Schweiz", () => {
  test("Titel und Beschreibung passen in die Suchergebnisse", () => {
    for (const lang of ["de", "en"] as const) {
      const { title, description } = WING_SPOTS_TEXT[lang];
      assert.ok(`${title} | Devin Hauser`.length <= 60, title);
      assert.ok(description.length >= 120 && description.length <= 160, `${lang} ${description.length}`);
    }
    assert.match(WING_SPOTS_UPDATED, /^\d{4}-\d{2}-\d{2}$/);
  });

  test("DE und EN sind parallel aufgebaut, kein Eszett", () => {
    const { de, en } = WING_SPOTS_TEXT;
    for (const key of ["spots", "choose", "rules", "local", "sources", "faq"] as const) {
      assert.equal(de[key].length, en[key].length, key);
    }
    assert.deepEqual(de.spots.map((s) => s.name), en.spots.map((s) => s.name));
    assert.doesNotMatch(JSON.stringify(de), /ß/);
  });

  test("jeder Ort hat eine Quelle, keine Preise, Telefonnummern oder Rangliste", () => {
    for (const lang of ["de", "en"] as const) {
      const t = WING_SPOTS_TEXT[lang];
      for (const spot of t.spots) assert.match(spot.source.href, /^https:\/\//, spot.name);
      const text = JSON.stringify(t);
      assert.doesNotMatch(text, /CHF|€|\+41|0\d{2} \d{3}|\bbeste[rn]? (Spot|Ort)|best (spot|place)|Partner|2028/i);
    }
  });

  test("Sitemap, beide Routen und die Lernseite kennen die Seite", () => {
    assert.match(read("src/app/sitemap.ts"), /path: WING_SPOTS_PATH, lastModified: WING_SPOTS_UPDATED/);
    for (const [dir, lang] of [["(de)", "de"], ["(en)/en", "en"]]) {
      assert.match(read(`src/app/${dir}/wingfoil/spots-schweiz/page.tsx`), new RegExp(`lang="${lang}"`));
    }
    for (const file of ["WingfoilView", "WindfoilView", "FoilingView", "PumpfoilSpotsView"]) {
      assert.match(read(`src/views/${file}.tsx`), /WING_SPOTS_PATH/, file);
    }
  });

  test("Sperren am Urnersee: Daten, Orte und amtliche Quelle in beiden Sprachen", () => {
    const { de, en } = WING_SPOTS_TEXT;
    assert.match(de.local[0].join(": "), /^Urnersee: Vom 1\. Juni bis 30\. September.*Isleten.*Strandbad Flüelen.*Den Wing nennen die Reglemente nicht/);
    assert.match(en.local[0].join(": "), /^Lake Uri: From 1 June to 30 September.*Isleten.*Flüelen lido.*do not mention wings/);
    for (const t of [de, en]) {
      assert.match(t.local[0][1], /Gruonbachstrand.*Harderband/);
      assert.match(t.local[0][1], /\]\(\/windsurfing\/spots-schweiz\)/);
      assert.ok(t.sources.some(({ href }) => href === "https://rechtsbuch.ur.ch/app/de/texts_of_law/50.2115"));
      assert.ok(t.sources.some(({ href }) => href === "https://rechtsbuch.ur.ch/app/de/texts_of_law/10.5110"));
    }
  });

  test("sagt offen, dass der Bund den Wing nicht einordnet", () => {
    assert.match(WING_SPOTS_TEXT.de.rulesIntro, /nennt den Wing nicht/);
    assert.match(WING_SPOTS_TEXT.en.rulesIntro, /does not mention wings/);
  });
});
