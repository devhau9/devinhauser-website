/**
 * Regeltests der Windfoil-Lernseite und der deutschen Videotexte (seit 24.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";

import { TRANSCRIPTS } from "../src/lib/transcripts.ts";
import { TRANSCRIPTS_DE } from "../src/lib/transcripts-de.ts";
import { WINDFOIL_TEXT, WINDFOIL_UPDATED } from "../src/lib/windfoil.ts";

const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");

describe("Windfoil-Lernseite", () => {
  test("Titel und Beschreibung passen in die Suchergebnisse", () => {
    for (const lang of ["de", "en"] as const) {
      const { title, description } = WINDFOIL_TEXT[lang];
      assert.ok(`${title} | Devin Hauser`.length <= 60, title);
      assert.ok(description.length >= 120 && description.length <= 160, `${lang} ${description.length}`);
    }
    assert.match(WINDFOIL_UPDATED, /^\d{4}-\d{2}-\d{2}$/);
  });

  test("DE und EN sind parallel aufgebaut, kein Eszett", () => {
    const { de, en } = WINDFOIL_TEXT;
    for (const key of ["what", "compare", "steps", "mistakes", "kit", "safety", "race", "faq", "sources"] as const) {
      assert.equal(de[key].length, en[key].length, key);
    }
    assert.deepEqual(de.faq.map((f) => f.structured), en.faq.map((f) => f.structured));
    assert.doesNotMatch(JSON.stringify(de), /ß/);
  });

  test("keine Lektionen, Preise, Grössen, Resultate oder Versprechen", () => {
    for (const lang of ["de", "en"] as const) {
      const text = JSON.stringify(WINDFOIL_TEXT[lang]);
      assert.doesNotMatch(text, /CHF|€|garantiert|guaranteed|zertifiziert|certified|2028/i);
      assert.doesNotMatch(text, /\d+\s*(m²|qm|cm|Liter|litres|Knoten|knots|kn\b|Prozent|percent|%|Stunden|hours|Tage|days|Platz|place)/i);
    }
  });

  test("Links zum Windsurfen, zu den Foil-Arten und zum Gleiten stehen im Text", () => {
    for (const lang of ["de", "en"] as const) {
      const { what, steps } = WINDFOIL_TEXT[lang];
      assert.match(what.join(" "), /\]\(\/windsurfing\)[\s\S]*\]\(\/foiling\)/, lang);
      assert.match(steps[0][1], /\]\(\/windsurfing\/planing\)/, lang);
    }
  });

  test("Schaubild: Frontflügel vor dem Mast, Heckflügel dahinter", () => {
    const [, front, mast, rear] =
      read("src/components/iqfoil/FoilDiagram.tsx").match(/FOIL = \{ front: (\d+), mast: (\d+), rear: (\d+) \}/) ?? [];
    // Die Fahrt geht nach rechts, ein grösserer Wert liegt also weiter vorn.
    assert.ok(Number(front) > Number(mast) && Number(mast) > Number(rear), `${front} > ${mast} > ${rear}`);
  });

  test("Sitemap, beide Routen und die Nachbarseiten kennen die Seite", () => {
    assert.match(read("src/app/sitemap.ts"), /path: WINDFOIL_PATH, lastModified: WINDFOIL_UPDATED/);
    for (const [dir, lang] of [["(de)", "de"], ["(en)/en", "en"]]) {
      assert.match(read(`src/app/${dir}/windfoil/page.tsx`), new RegExp(`lang="${lang}"`));
    }
    for (const file of ["WingfoilView", "VideosView", "iqfoil/IqfoilDe", "iqfoil/IqfoilEn"]) {
      assert.match(read(`src/views/${file}.tsx`), /WINDFOIL_PATH/, file);
    }
  });
});

describe("Deutsche Videotexte", () => {
  test("jede Übersetzung hat dieselben Abschnitte und Zeiten wie das Original", () => {
    assert.deepEqual(Object.keys(TRANSCRIPTS_DE).sort(), Object.keys(TRANSCRIPTS).sort());
    for (const [slug, parts] of Object.entries(TRANSCRIPTS)) {
      const de = TRANSCRIPTS_DE[slug];
      assert.deepEqual(de.map((p) => p.at), parts.map((p) => p.at), slug);
      de.forEach((part, i) => {
        // Nichts weggelassen: Deutsch ist nie viel kürzer als das Original.
        const ratio = part.text.length / parts[i].text.length;
        assert.ok(ratio > 0.8 && ratio < 1.5, `${slug} ${part.at}: ${ratio.toFixed(2)}`);
      });
    }
    assert.doesNotMatch(JSON.stringify(TRANSCRIPTS_DE), /ß/);
  });
});
