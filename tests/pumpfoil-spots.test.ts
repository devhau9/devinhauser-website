/**
 * Regeltests der Seite Pumpfoil-Spots Schweiz (seit 24.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";

import { FOILING_TEXT } from "../src/lib/foiling.ts";
import { SPOTS_SOURCES, SPOTS_TEXT, SPOTS_UPDATED } from "../src/lib/pumpfoil-spots.ts";

const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");

describe("Pumpfoil-Spots Schweiz", () => {
  test("Titel und Beschreibung passen in die Suchergebnisse", () => {
    for (const lang of ["de", "en"] as const) {
      const { title, description } = SPOTS_TEXT[lang];
      assert.ok(`${title} | Devin Hauser`.length <= 60, title);
      assert.ok(description.length >= 120 && description.length <= 160, `${lang} ${description.length}`);
    }
    assert.match(SPOTS_UPDATED, /^\d{4}-\d{2}-\d{2}$/);
  });

  test("DE und EN sind parallel aufgebaut, kein Eszett", () => {
    const { de, en } = SPOTS_TEXT;
    for (const key of ["spots", "choose", "rules", "zurich", "faq"] as const) {
      assert.equal(de[key].length, en[key].length, key);
    }
    assert.deepEqual(de.spots.map((s) => s.name), en.spots.map((s) => s.name));
    assert.doesNotMatch(JSON.stringify(de), /ß/);
  });

  test("jeder Ort hat eine Quelle, keine Preise, Telefonnummern oder Rangliste", () => {
    for (const lang of ["de", "en"] as const) {
      const t = SPOTS_TEXT[lang];
      for (const spot of t.spots) assert.match(spot.source.href, /^https:\/\//, spot.name);
      const text = JSON.stringify(t);
      assert.doesNotMatch(text, /CHF|€|\+41|0\d{2} \d{3}|\bbeste[rn]? (Spot|Ort)|best (spot|place)|Partner/i);
    }
  });

  test("Zürich: Kurse stehen in der Überschrift, die Quellen sind sichtbar", () => {
    assert.match(SPOTS_TEXT.de.zurichHeading, /lernen in Zürich.*Kurse/);
    assert.match(SPOTS_TEXT.en.zurichHeading, /Learn to pump foil in Zurich.*lessons/);
    assert.equal(SPOTS_SOURCES.de.length, SPOTS_SOURCES.en.length);
    for (const lang of ["de", "en"] as const) {
      const hrefs = SPOTS_SOURCES[lang].map(({ href }) => href).join(" ");
      for (const host of ["www.stadt-zuerich.ch", "pumpfoilers.ch", "www.bav.admin.ch"]) assert.ok(hrefs.includes(`https://${host}/`), `${lang} ${host}`);
    }
    assert.match(read("src/views/PumpfoilSpotsView.tsx"), /sources: SPOTS_SOURCES\[lang\]/);
  });

  // /foiling beantwortet dieselbe Frage. Beide Seiten müssen dasselbe sagen und denselben Stand nennen.
  test("E-Foil: verboten, gleicher Stand wie auf /foiling, kein Jahr für eine Änderung", () => {
    const facts = { de: ["Nein", "verboten", "Dezember 2026"], en: ["No", "banned", "December 2026"] };
    for (const lang of ["de", "en"] as const) {
      for (const { faq } of [SPOTS_TEXT[lang], FOILING_TEXT[lang]]) {
        const answer = faq.find(({ q }) => /e-foils/i.test(q))?.a ?? "";
        for (const fact of facts[lang]) assert.ok(answer.includes(fact), `${fact}: ${answer}`);
        assert.deepEqual(answer.match(/20\d{2}/g), ["2026"], answer);
      }
    }
  });

  test("Sitemap, beide Routen und die Lernseite kennen die Seite", () => {
    assert.match(read("src/app/sitemap.ts"), /path: SPOTS_PATH, lastModified: SPOTS_UPDATED/);
    for (const [dir, lang] of [["(de)", "de"], ["(en)/en", "en"]]) {
      assert.match(read(`src/app/${dir}/pumpfoil/spots-schweiz/page.tsx`), new RegExp(`lang="${lang}"`));
    }
    for (const file of ["De", "En"]) assert.match(read(`src/views/pumpfoil/Pumpfoil${file}.tsx`), /localizedPath\(SPOTS_PATH/);
  });
});
