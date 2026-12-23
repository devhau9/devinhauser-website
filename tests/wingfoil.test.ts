/**
 * Regeltests der Wingfoil-Lernseite und der Verlinkung (seit 23.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";

import { VIDEO_PAGES } from "../src/lib/videos.ts";
import { WINGFOIL_TEXT, WINGFOIL_UPDATED } from "../src/lib/wingfoil.ts";

const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");

describe("Wingfoil-Lernseite", () => {
  test("Titel und Beschreibung passen in die Suchergebnisse", () => {
    for (const lang of ["de", "en"] as const) {
      const { title, description } = WINGFOIL_TEXT[lang];
      assert.ok(`${title} | Devin Hauser`.length <= 60, title);
      assert.ok(description.length >= 120 && description.length <= 160, `${lang} ${description.length}`);
    }
    assert.match(WINGFOIL_UPDATED, /^\d{4}-\d{2}-\d{2}$/);
  });

  test("DE und EN sind parallel aufgebaut, kein Eszett", () => {
    const { de, en } = WINGFOIL_TEXT;
    for (const key of ["compare", "steps", "mistakes", "kit", "safety", "race", "faq", "what"] as const) {
      assert.equal(de[key].length, en[key].length, key);
    }
    assert.deepEqual(de.faq.map((f) => f.structured), en.faq.map((f) => f.structured));
    assert.doesNotMatch(JSON.stringify(de), /ß/);
  });

  test("keine Lektionen, Preise, Grössen, Resultate oder Versprechen", () => {
    for (const lang of ["de", "en"] as const) {
      const text = JSON.stringify(WINGFOIL_TEXT[lang]);
      assert.doesNotMatch(text, /CHF|€|garantiert|guaranteed|zertifiziert|certified|LA 2028/i);
      assert.doesNotMatch(text, /\d+\s*(m²|qm|Liter|litres|Knoten|knots|kn\b|Stunden|hours|Tage|days|Platz|place)/i);
    }
  });
});

describe("Sitemap und strukturierte Daten", () => {
  test("Lehrvideos stehen mit ihrer Seite in der Sitemap", () => {
    const sitemap = read("src/app/sitemap.ts");
    assert.match(sitemap, /video: page\.video/);
    assert.match(sitemap, /video: VIDEO_PUMPFOIL_STEPS/);
    assert.match(sitemap, /path: WINGFOIL_PATH, lastModified: WINGFOIL_UPDATED/);
  });

  test("Datumsangaben der Seiten haben eine Uhrzeit mit Zeitzone", () => {
    for (const file of ["src/views/HomeView.tsx", "src/lib/pumpfoil-jsonld.ts", "src/app/(de)/iqfoil/page.tsx", "src/app/(en)/en/iqfoil/page.tsx"]) {
      const dates = [...read(file).matchAll(/^\s+date(?:Created|Modified|Published): (.*),$/gm)].map((m) => m[1]);
      assert.equal(dates.length, 2, file);
      for (const value of dates) assert.match(value, /^isoDateTime\(/, `${file}: ${value}`);
    }
  });

  test("jede Videoseite verweist auf eine Lernseite", () => {
    for (const { slug, guide } of VIDEO_PAGES) assert.ok(["/iqfoil", "/wingfoil"].includes(guide), slug);
  });
});
