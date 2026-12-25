/**
 * Regeltests der Windsurf-Lernseite (seit 25.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";

import { WINDSURF_PATH, WINDSURF_TEXT, WINDSURF_UPDATED } from "../src/lib/windsurfing.ts";

const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");

describe("Windsurf-Lernseite", () => {
  test("Titel und Beschreibung passen in die Suchergebnisse", () => {
    for (const lang of ["de", "en"] as const) {
      const { title, description } = WINDSURF_TEXT[lang];
      assert.ok(`${title} | Devin Hauser`.length <= 60, title);
      assert.ok(description.length >= 120 && description.length <= 160, `${lang} ${description.length}`);
    }
    assert.match(WINDSURF_UPDATED, /^\d{4}-\d{2}-\d{2}$/);
  });

  test("DE und EN sind parallel aufgebaut, kein Eszett", () => {
    const { de, en } = WINDSURF_TEXT;
    for (const key of ["what", "compare", "steps", "mistakes", "kit", "safety", "race", "faq", "sources"] as const) {
      assert.equal(de[key].length, en[key].length, key);
    }
    assert.deepEqual(de.faq.map((f) => f.structured), en.faq.map((f) => f.structured));
    assert.doesNotMatch(JSON.stringify(de), /ß/);
  });

  test("Zahlen im Titel stimmen, keine Preise oder Versprechen", () => {
    for (const lang of ["de", "en"] as const) {
      const t = WINDSURF_TEXT[lang];
      assert.match(t.stepsHeading, new RegExp(`\\b${t.steps.length}\\b`));
      assert.match(t.description, new RegExp(`\\b${t.steps.length}\\b`));
      assert.doesNotMatch(JSON.stringify(t), /CHF|€|garantiert|guaranteed|zertifiziert|certified|2028/i);
    }
  });

  test("Schwimmhilfe: Pflicht mit Abstand zum Ufer, wie in Art. 134 BSV", () => {
    assert.match(JSON.stringify(WINDSURF_TEXT.de), /Weiter als 300 Meter vom Ufer und auf Flüssen/);
    assert.match(JSON.stringify(WINDSURF_TEXT.en), /More than 300 metres from shore and on rivers/);
  });

  test("Sitemap, beide Routen und die Nachbarseiten kennen die Seite", () => {
    assert.equal(WINDSURF_PATH, "/windsurfing");
    assert.match(read("src/app/sitemap.ts"), /path: WINDSURF_PATH, lastModified: WINDSURF_UPDATED/);
    for (const [dir, lang] of [["(de)", "de"], ["(en)/en", "en"]]) {
      assert.match(read(`src/app/${dir}/windsurfing/page.tsx`), new RegExp(`lang="${lang}"`));
    }
    for (const file of ["WindfoilView", "WingVsWindView", "FoilGlossaryView", "VideosView", "iqfoil/IqfoilDe", "iqfoil/IqfoilEn"]) {
      assert.match(read(`src/views/${file}.tsx`), /WINDSURF_PATH/, file);
    }
  });
});
