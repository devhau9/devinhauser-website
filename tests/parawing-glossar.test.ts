/**
 * Regeltests der Parawing-Lernseite und des Foil-Glossars (seit 25.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";

import { GLOSSARY_TEXT } from "../src/lib/foil-glossar.ts";
import { PARAWING_TEXT } from "../src/lib/parawing.ts";
import { VIDEO_PAGES, VIDEO_PARAWING } from "../src/lib/videos.ts";

const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");
const LANGS = ["de", "en"] as const;
const FORBIDDEN = /CHF|€|garantiert|guaranteed|zertifiziert|certified|2028/i;
const NUMBERS = /\d+\s*(m²|qm|cm|Liter|litres|Knoten|knots|kn\b|Prozent|percent|%|Stunden|hours|Tage|days)/i;

for (const [name, text] of [["Parawing", PARAWING_TEXT], ["Glossar", GLOSSARY_TEXT]] as const) {
  test(`${name}: Titel und Beschreibung passen in die Suchergebnisse, keine Masse oder Versprechen`, () => {
    for (const lang of LANGS) {
      const { title, description } = text[lang];
      assert.ok(`${title} | Devin Hauser`.length <= 60, title);
      assert.ok(description.length >= 120 && description.length <= 160, `${lang} ${description.length}`);
      assert.doesNotMatch(JSON.stringify(text[lang]), FORBIDDEN);
      assert.doesNotMatch(JSON.stringify(text[lang]), NUMBERS);
    }
    assert.doesNotMatch(JSON.stringify(text.de), /ß/);
  });
}

describe("Parawing-Lernseite", () => {
  test("DE und EN sind parallel aufgebaut", () => {
    const { de, en } = PARAWING_TEXT;
    for (const key of ["what", "compare", "steps", "mistakes", "kit", "safety", "race", "faq", "sources"] as const) {
      assert.equal(de[key].length, en[key].length, key);
    }
  });

  test("Titel und Vergleich nennen die gesuchten Begriffe, Schritt 1 verlinkt die Foil-Einstiege", () => {
    assert.match(PARAWING_TEXT.en.title, /^Parawing Foiling/);
    assert.match(PARAWING_TEXT.de.compareHeading, /Parawing oder Wingfoil/);
    assert.match(PARAWING_TEXT.en.compareHeading, /Parawing vs wing foil/);
    for (const lang of LANGS) {
      for (const target of ["/wingfoil", "/pumpfoil"]) assert.ok(PARAWING_TEXT[lang].steps[0][1].includes(`](${target})`), `${lang} ${target}`);
    }
  });

  test("Überschrift nennt die richtige Zahl Schritte, Video hat ein lokales Vorschaubild", () => {
    for (const lang of LANGS) assert.ok(PARAWING_TEXT[lang].stepsHeading.includes(String(PARAWING_TEXT[lang].steps.length)));
    assert.ok(fs.existsSync(path.join(process.cwd(), "public", VIDEO_PARAWING.poster.src)));
  });
});

describe("Foil-Glossar", () => {
  test("gleiche Begriffe, Reihenfolge und Links in beiden Sprachen", () => {
    const shape = (lang: "de" | "en") => GLOSSARY_TEXT[lang].groups.map((g) => [g.id, g.terms.map((t) => [t.id, t.link?.href])]);
    assert.deepEqual(shape("de"), shape("en"));
  });

  test("Sprungmarken sind eindeutig, Links führen auf bestehende Seiten", () => {
    const groups = GLOSSARY_TEXT.de.groups;
    const ids = groups.flatMap((g) => [g.id, ...g.terms.map((t) => t.id)]);
    assert.equal(new Set(ids).size, ids.length);
    for (const href of groups.flatMap((g) => g.terms.map((t) => t.link?.href)).filter((h) => h !== undefined)) {
      const slug = href.match(/^\/videos\/(.+)$/)?.[1];
      if (slug) assert.ok(VIDEO_PAGES.some((p) => p.slug === slug), href);
      else assert.ok(fs.existsSync(path.join(process.cwd(), `src/app/(de)${href}/page.tsx`)), href);
    }
  });
});

test("Sitemap, Routen und Nachbarseiten kennen beide Seiten", () => {
  const sitemap = read("src/app/sitemap.ts");
  assert.match(sitemap, /path: PARAWING_PATH, lastModified: PARAWING_UPDATED/);
  assert.match(sitemap, /path: GLOSSARY_PATH, lastModified: GLOSSARY_UPDATED/);
  for (const [dir, lang] of [["(de)", "de"], ["(en)/en", "en"]]) {
    for (const route of ["parawing", "foil-glossar"]) assert.match(read(`src/app/${dir}/${route}/page.tsx`), new RegExp(`lang="${lang}"`));
  }
  for (const file of ["WingfoilView", "VideosView"]) assert.match(read(`src/views/${file}.tsx`), /PARAWING_PATH/, file);
  for (const file of ["FoilingView", "WingfoilView", "WindfoilView", "VideosView", "ParawingView"]) assert.match(read(`src/views/${file}.tsx`), /GLOSSARY_PATH/, file);
});
