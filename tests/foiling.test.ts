/**
 * Regeltests der Übersichtsseite «Was ist Foiling?» (seit 24.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";

import { FOILING_TEXT, FOILING_UPDATED } from "../src/lib/foiling.ts";

const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");
const langs = ["de", "en"] as const;

/** Herausgeber einer Quelle, zum Beispiel «wikipedia.org». */
const publisher = ({ href }: { href: string }) => new URL(href).hostname.split(".").slice(-2).join(".");

describe("Übersicht Foiling", () => {
  test("Titel und Beschreibung passen in die Suchergebnisse", () => {
    for (const lang of ["de", "en"] as const) {
      const { title, description } = FOILING_TEXT[lang];
      assert.ok(`${title} | Devin Hauser`.length <= 60, title);
      assert.ok(description.length >= 120 && description.length <= 160, `${lang} ${description.length}`);
    }
    assert.match(FOILING_UPDATED, /^\d{4}-\d{2}-\d{2}$/);
  });

  test("DE und EN sind parallel aufgebaut, kein Eszett", () => {
    const { de, en } = FOILING_TEXT;
    for (const key of ["how", "sailing", "boats", "types", "hardPoints", "start", "olympic", "swiss", "faq", "sources"] as const) {
      assert.equal(de[key].length, en[key].length, key);
    }
    assert.deepEqual(de.types.map((t) => t.link?.href), en.types.map((t) => t.link?.href));
    // Verglichen wird der Herausgeber statt der Adresse: surf Magazin und Wikipedia
    // haben für jede Sprache eine eigene Seite, und jede Sprache verlinkt ihre.
    assert.deepEqual(de.sources.map(publisher), en.sources.map(publisher));
    assert.doesNotMatch(JSON.stringify(de), /ß/);
  });

  test("keine Preise, Masse, Angebote oder ein künftiges Olympiajahr", () => {
    for (const lang of ["de", "en"] as const) {
      const text = JSON.stringify(FOILING_TEXT[lang]);
      assert.doesNotMatch(text, /CHF|€|garantiert|guaranteed|zertifiziert|certified|2028|2032|Los Angeles|Brisbane/i);
      assert.doesNotMatch(text, /\d+\s*(m²|qm|km\/h|Knoten|knots|kn\b|Stunden|hours|Franken)/i);
    }
  });

  test("E-Foils gelten überall als verboten in der Schweiz", () => {
    assert.match(FOILING_TEXT.de.swiss.join(" "), /in der Schweiz verboten/);
    assert.match(FOILING_TEXT.en.swiss.join(" "), /banned in Switzerland/);
    assert.match(read("src/views/pumpfoil/PumpfoilDe.tsx"), /E-Foil, das in der Schweiz verboten ist/);
  });

  test("E-Foil-Antwort nennt Stand und Quelle", () => {
    const answer = (lang: "de" | "en") => FOILING_TEXT[lang].faq.find(({ q }) => /E-Foil/i.test(q))?.a ?? "";
    assert.match(answer("de"), /^Nein\. .*in der Schweiz verboten, Stand \S+ 20\d\d\. Laut Bundesamt für Verkehr/);
    assert.match(answer("en"), /^No\. As of \S+ 20\d\d, .*banned in Switzerland\. According to the Federal Office of Transport/);
    for (const lang of langs) {
      assert.ok(FOILING_TEXT[lang].sources.some(({ href }) => href.startsWith("https://www.bav.admin.ch/")), lang);
    }
  });

  // Nach dem Entscheid von World Sailing Text und Test zusammen nachführen.
  test("Wingfoil gilt als noch nicht olympisch, der Entscheid als offen", () => {
    assert.match(FOILING_TEXT.de.olympic.join(" "), /noch nicht olympisch.*für spätere Spiele.*bis Ende Mai 2027/);
    assert.match(FOILING_TEXT.en.olympic.join(" "), /not Olympic yet.*for later Games.*by the end of May 2027/);
  });

  test("«Wie schwer ist Foilen?» steht auf der Seite, wer mit Segel anfängt, findet zum Windsurfen", () => {
    assert.match(read("src/views/FoilingView.tsx"), /t\.hardHeading[\s\S]*t\.hardPoints[\s\S]*t\.startHeading/);
    for (const lang of langs) {
      assert.match(FOILING_TEXT[lang].start.flat().join(" "), /\]\(\/windsurfing\)/, lang);
    }
  });

  test("Sitemap, beide Routen und die Lernseiten kennen die Übersicht", () => {
    assert.match(read("src/app/sitemap.ts"), /path: FOILING_PATH, lastModified: FOILING_UPDATED/);
    for (const [dir, lang] of [["(de)", "de"], ["(en)/en", "en"]]) {
      assert.match(read(`src/app/${dir}/foiling/page.tsx`), new RegExp(`lang="${lang}"`));
    }
    for (const file of ["WingfoilView", "PumpfoilSpotsView", "VideosView", "pumpfoil/PumpfoilDe", "pumpfoil/PumpfoilEn", "iqfoil/IqfoilDe", "iqfoil/IqfoilEn"]) {
      assert.match(read(`src/views/${file}.tsx`), /FOILING_PATH/, file);
    }
  });
});
