/**
 * Regeltests der Pumpfoil-Lernseite (seit 02.10.2026).
 *
 * Getestet werden die Stellen, an denen die Seite etwas BEHAUPTEN koennte, was
 * Stand heute nicht stimmt: ein Kursort, ein Preis, eine Qualifikation, ein
 * buchbares Angebot im Markup. Eine solche Zeile faellt im Browser nicht als
 * Fehler auf — die Seite sieht normal aus. Deshalb steht es hier.
 *
 * Ausfuehren aus dem Repository-Wurzelverzeichnis: `node --test tests/`
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";

import {
  PUMPFOIL_FAQ,
  PUMPFOIL_META,
  PUMPFOIL_NAME,
  PUMPFOIL_PATH,
  PUMPFOIL_SOURCES,
  PUMPFOIL_UPDATED,
} from "../src/lib/pumpfoil.ts";

const ROOT = process.cwd();
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");

const VIEW_DE = "src/views/pumpfoil/PumpfoilDe.tsx";
const VIEW_EN = "src/views/pumpfoil/PumpfoilEn.tsx";
const DIAGRAM = "src/components/pumpfoil/PumpfoilDiagram.tsx";
const DATA = "src/lib/pumpfoil.ts";
const JSONLD = "src/lib/pumpfoil-jsonld.ts";
const ROUTES = ["src/app/(de)/pumpfoil/page.tsx", "src/app/(en)/en/pumpfoil/page.tsx"];

/** Sichtbarer Text einer Quelldatei ohne Kommentare — Kommentare duerfen erklaeren, was NICHT drinsteht. */
function withoutComments(source: string): string {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
    .replace(/^\s*\/\/.*$/gm, "");
}

const PAGE_TEXT = [VIEW_DE, VIEW_EN, DIAGRAM, DATA].map((f) => withoutComments(read(f))).join("\n");

describe("Pumpfoil-Lernseite", () => {
  test("Pfad und Datum: /pumpfoil, echtes Aenderungsdatum, keine Build-Zeit", () => {
    assert.equal(PUMPFOIL_PATH, "/pumpfoil");
    assert.match(PUMPFOIL_UPDATED, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(PUMPFOIL_UPDATED, "2026-12-28");
    const sitemap = read("src/app/sitemap.ts");
    assert.match(
      sitemap,
      /\{ path: PUMPFOIL_PATH, lastModified: PUMPFOIL_UPDATED,/,
      "Sitemap fuehrt /pumpfoil mit dem gepflegten Datum"
    );
    assert.doesNotMatch(withoutComments(sitemap), /new Date\(\)/, "kein Build-Datum in der Sitemap");
  });

  test("Titel und Beschreibung passen in die Suchergebnisse", () => {
    for (const lang of ["de", "en"] as const) {
      const { title, description } = PUMPFOIL_META[lang];
      // Das Layout haengt " | Devin Hauser" (15 Zeichen) an.
      assert.ok(title.length + 15 <= 60, `${lang} Titel ${title.length + 15} Zeichen`);
      assert.ok(description.length >= 120 && description.length <= 160, `${lang} Beschreibung ${description.length} Zeichen`);
      assert.ok(PUMPFOIL_NAME[lang].length > 0);
    }
    assert.match(PUMPFOIL_META.de.title, /^Pumpfoil lernen/);
    assert.match(PUMPFOIL_META.en.title, /pump foil/i);
  });

  test("Schweizer Hochdeutsch: kein Eszett", () => {
    const de = [
      PUMPFOIL_META.de.title,
      PUMPFOIL_META.de.description,
      ...PUMPFOIL_FAQ.de.flatMap((f) => [f.q, f.a]),
      read(VIEW_DE),
    ].join("\n");
    assert.doesNotMatch(de, /ß/);
  });

  test("FAQ: DE und EN parallel, Markup nur fuer belastbare Antworten", () => {
    assert.equal(PUMPFOIL_FAQ.de.length, PUMPFOIL_FAQ.en.length);
    assert.deepEqual(
      PUMPFOIL_FAQ.de.map((f) => f.structured),
      PUMPFOIL_FAQ.en.map((f) => f.structured)
    );
    for (const lang of ["de", "en"] as const) {
      for (const item of PUMPFOIL_FAQ[lang]) {
        // Lerndauer und Lektionen: sichtbar ja, im FAQPage-Markup nein.
        if (/lange|long|Lektion|lesson/i.test(item.q)) {
          assert.equal(item.structured, false, item.q);
        }
      }
      // Einzige Antwort mit Zahlen ist seit 28.12.2026 die Lerndauer: Leser fragen
      // danach, und die Zahlen stehen dort als Aussage genannter Quellen. Darum
      // muessen beide Namen dabeistehen, und die Antwort bleibt kurz.
      const dauer = PUMPFOIL_FAQ[lang].filter((item) => /wie lange|how long/i.test(item.q));
      assert.equal(dauer.length, 1, `${lang}: genau eine Frage zur Lerndauer`);
      for (const quelle of [/SROKA/, /Pumpfoilers\.ch/]) assert.match(dauer[0].a, quelle, dauer[0].q);
      assert.ok(dauer[0].a.split(/[.!?](?:\s|$)/).filter(Boolean).length <= 4, `${lang}: Lerndauer in hoechstens vier Saetzen`);
      // Sonst keine Zahl in den Antworten — auch kein Preis.
      for (const item of PUMPFOIL_FAQ[lang]) {
        if (item !== dauer[0]) assert.doesNotMatch(item.a, /\d/, item.q);
      }
    }
  });

  test("Quellen zum Lernen: in beiden Sprachen gleich und auf der Seite sichtbar", () => {
    assert.equal(PUMPFOIL_SOURCES.de.items.length, PUMPFOIL_SOURCES.en.items.length);
    for (const [lang, view] of [["de", VIEW_DE], ["en", VIEW_EN]] as const) {
      const { items } = PUMPFOIL_SOURCES[lang];
      for (const { href } of items) assert.match(href, /^https:\/\//);
      for (const quelle of [/SROKA/, /Pumpfoilers\.ch/]) assert.ok(items.some(({ label }) => quelle.test(label)), `${lang} ${quelle}`);
      // Die Einleitung der fuenf Schritte verlinkt den ersten Eintrag.
      assert.match(items[0].label, /mobilesport\.ch/);
      assert.match(read(view), new RegExp(`PUMPFOIL_SOURCES\\.${lang}\\.items\\.map`), view);
    }
  });

  test("keine unbelegten Behauptungen im Seitentext", () => {
    const verboten: [RegExp, string][] = [
      [/CHF|Fr\.\s*\d|€|EUR\b/, "Preis/Waehrung"],
      [/\bBuchs\b|Dielsdorf|Furttal/, "Wohnort — keine Wohngemeinde auf der Website"],
      [/Silvaplan|Engadin|St\.? ?Moritz|Zürichsee|Zuerichsee|Zugersee|Lake Zurich|Lake Zug/i, "Kursort — Region steht nur auf /pumpfoil/kurse"],
      [/zertifiziert|certified|VDWS|J\+S|Brevet|SLRG/i, "Qualifikation — keine belegt"],
      [/garantiert|guaranteed|in \d+ (Tagen|Stunden|days|hours)/i, "Erfolgs- oder Dauerversprechen"],
      [/Bewertung|review|Sterne|stars|Öffnungszeit|opening hours/i, "Bewertungen/Oeffnungszeiten"],
      [/<form|type="submit"|onSubmit/, "keine Buchungs- oder Formularfunktion"],
    ];
    for (const [muster, grund] of verboten) {
      assert.doesNotMatch(PAGE_TEXT, muster, grund);
    }
  });

  test("Markup: kein Angebot, kein Kurs, kein Ort", () => {
    const quellen = [JSONLD, ...ROUTES].map(read).join("\n");
    assert.doesNotMatch(
      quellen,
      /"@type":\s*"(Course|CourseInstance|Event|SportsEvent|LocalBusiness|SportsActivityLocation|Organization|Offer|AggregateOffer|Product|Review|AggregateRating|Place)"/,
      "kein Angebots-, Kurs-, Orts- oder Bewertungs-Markup"
    );
    assert.doesNotMatch(withoutComments(read(JSONLD)), /openingHours|priceRange|offers|aggregateRating|location/);
    for (const typ of ["Article", "BreadcrumbList", "FAQPage"]) {
      assert.match(read(JSONLD), new RegExp(`"@type": "${typ}"|breadcrumbJsonLd`), typ);
    }
  });

  test("E-Mail-Weg: keine Antwortzusage, keine Warteliste, Verweis auf die Kursseite", () => {
    // Devin kann nicht allen Interessenten zuverlaessig antworten. Deshalb keine
    // pauschale Zusage. Der Stand der Planung steht nur auf der Kursseite.
    assert.doesNotMatch(
      PAGE_TEXT,
      /melde ich mich|ich melde mich|melde mich bei|get back to you|I will (contact|reply|write to) you|I'll get back|Platz auf der Warteliste|place on the waiting list|added to (a|the) waiting list/i,
      "keine Antwort- oder Wartelisten-Zusage"
    );
    for (const view of [VIEW_DE, VIEW_EN]) assert.match(read(view), /localizedPath\(COURSES_PATH, "(de|en)"\)/, view);
    assert.match(read(VIEW_DE), /Buchbar ist noch nichts/);
    assert.match(read(VIEW_EN), /Nothing can be booked yet/);
  });

  test("interne Links: Startseite, iQFOiL-Seite und 404 verweisen auf /pumpfoil", () => {
    for (const f of [
      "src/components/About.tsx",
      "src/views/iqfoil/IqfoilDe.tsx",
      "src/views/iqfoil/IqfoilEn.tsx",
      "src/views/NotFoundView.tsx",
    ]) {
      assert.match(read(f), /localizedPath\(PUMPFOIL_PATH, (lang|"de"|"en")\)/, f);
    }
  });

  test("Bilder: nur das eigene Schaubild, kein Foto", () => {
    for (const view of [VIEW_DE, VIEW_EN]) {
      const source = read(view);
      assert.doesNotMatch(source, /next\/image|<img|\.jpe?g|\.png|\.webp/i, view);
      assert.match(source, /<PumpfoilDiagram lang="(de|en)" \/>/, view);
    }
  });
});
