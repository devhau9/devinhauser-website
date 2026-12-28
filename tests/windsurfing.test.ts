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
const numbers = (cell: string) => (cell.match(/\d+/g) ?? []).map(Number);

function section(lang: "de" | "en", id: string) {
  const found = WINDSURF_TEXT[lang].extra?.find((item) => item.id === id);
  assert.ok(found, `${lang}: Abschnitt ${id} fehlt`);
  return found;
}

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
    // Bodensee: Art. 13.20 Abs. 5 der Bodensee-Schifffahrts-Ordnung kennt für Segelsurfbretter keinen Mindestabstand.
    assert.match(JSON.stringify(WINDSURF_TEXT.de.safety), /Auf dem Bodensee gilt das schon ab dem Ufer/);
    assert.match(JSON.stringify(WINDSURF_TEXT.en.safety), /On Lake Constance this applies right from the shore/);
  });

  test("Titel und Überschriften: Englisch auf «start windsurfing», Deutsch wie bisher", () => {
    // Seit 28.12.2026. Frühestens nach vier Wochen mit den Zahlen der Search Console wieder ändern.
    const { de, en } = WINDSURF_TEXT;
    assert.equal(en.title, "How to Start Windsurfing: A Beginner's Guide");
    assert.equal(en.heading, "HOW TO START WINDSURFING");
    assert.equal(en.whatHeading, "What is windsurfing and how does it work?");
    assert.equal(en.stepsHeading, "How to learn windsurfing in 6 steps");
    // Der Name steht in den internen Links und in der Brotkrume und hält die Suchanfrage «how to windsurf».
    assert.equal(en.name, "How to windsurf");
    assert.equal(de.title, "Windsurfen lernen: Anleitung für Anfänger");
    assert.equal(de.heading, "WINDSURFEN LERNEN");
  });

  test("Windtabelle: Knoten, km/h und mph passen zusammen und sind in beiden Sprachen gleich", () => {
    const de = section("de", "wind");
    const en = section("en", "wind");
    assert.deepEqual(de.table?.head.slice(0, 3), ["Beaufort", "Knoten", "km/h"]);
    assert.deepEqual(en.table?.head.slice(0, 3), ["Beaufort", "Knots", "mph (km/h)"]);
    const rows = (de.table?.rows ?? []).map(([force, knots, kmh], index) => {
      const [forceEn, knotsEn, mphKmh] = en.table?.rows[index] ?? [];
      const mph = numbers(mphKmh).slice(0, 2);
      assert.deepEqual([numbers(forceEn), numbers(knotsEn), numbers(mphKmh).slice(2)], [numbers(force), numbers(knots), numbers(kmh)]);
      // Die Wetterdienste runden je Stufe auf ganze Werte: höchstens 2 km/h und 1 mph neben der Umrechnung.
      numbers(knots).forEach((value, end) => {
        assert.ok(Math.abs(value * 1.852 - numbers(kmh)[end]) <= 2, `${value} Knoten, ${kmh} km/h`);
        assert.ok(Math.abs(value * 1.151 - mph[end]) <= 1, `${value} Knoten, ${mph} mph`);
      });
      return { force: Number(force), knots: numbers(knots), kmh: numbers(kmh), mph };
    });
    assert.deepEqual(rows.map(({ force }) => force), [1, 2, 3, 4]);
    rows.slice(1).forEach(({ knots }, index) => assert.equal(knots[0], rows[index].knots[1] + 1, "lückenlose Stufen"));
    // Der Satz über der Tabelle nennt die obere Grenze von Stärke 3.
    const [, , three] = rows;
    assert.ok(de.texts?.[0].includes(`1 bis 3 Beaufort, also bis etwa ${three.knots[1]} Knoten oder ${three.kmh[1]} km/h`));
    assert.ok(en.texts?.[0].includes(`force 1 to 3 on the Beaufort scale, so up to about ${three.knots[1]} knots (${three.mph[1]} mph or ${three.kmh[1]} km/h)`));
  });

  test("Lerndauer: jede Stundenzahl hat ihre Stelle und ihre Quelle, der Einstieg nennt dieselbe Spanne", () => {
    const expected = {
      de: { points: [/VDWS[^.]*nach einer Stunde/, /RYA[^.]*8 bis 10 Stunden/, /VDWS[^.]*12 bis 14/, /Gunten[^.]*6 Stunden/, /VDWS[^.]*20 bis 30 Stunden/], lead: /etwa 6 bis 14 Stunden/ },
      en: { points: [/VDWS[^.]*after an hour/, /RYA[^.]*8 to 10 hours/, /VDWS[^.]*12 to 14/, /Gunten[^.]*6 hours/, /VDWS[^.]*20 to 30 hours/], lead: /about 6 to 14 hours/ },
    };
    for (const lang of ["de", "en"] as const) {
      const text = JSON.stringify(section(lang, "how-long").points);
      for (const pattern of expected[lang].points) assert.match(text, pattern);
      assert.match(WINDSURF_TEXT[lang].lead, expected[lang].lead);
      const hrefs = WINDSURF_TEXT[lang].sources.map(({ href }) => href).join(" ");
      for (const host of ["vdws.de", "rya.org.uk", "badhuus-gunten.ch", "muschenich"]) assert.ok(hrefs.includes(host), `${lang}: ${host}`);
    }
  });

  test("Sicherheit: beim Board bleiben, Notzeichen und Sturmwarnung", () => {
    const de = JSON.stringify(WINDSURF_TEXT.de.safety);
    const en = JSON.stringify(WINDSURF_TEXT.en.safety);
    for (const pattern of [/nie ohne Board los/, /gestreckten Arme langsam und immer wieder/, /40 Mal pro Minute heisst starker Wind, etwa 90 Mal Sturm/, /in beiden Fällen sofort ans Ufer/]) assert.match(de, pattern);
    for (const pattern of [/never swim off without it/, /raise and lower them slowly, again and again/, /40 times a minute means strong wind, about 90 times a storm/, /back to shore straight away in both cases/]) assert.match(en, pattern);
  });

  test("Quellen: höchstens 16, jede nur einmal, fremde Sprache ist angeschrieben", () => {
    const foreign = { de: /rya\.org\.uk|iksurfmag|rmets/, en: /vdws\.de|badhuus|windsurf\.ch|asvz|meteoschweiz|fedlex/ };
    const mark = { de: /Englisch/, en: /in German/ };
    for (const lang of ["de", "en"] as const) {
      const { sources } = WINDSURF_TEXT[lang];
      assert.ok(sources.length <= 16, `${lang}: ${sources.length} Quellen`);
      assert.equal(new Set(sources.map(({ href }) => href)).size, sources.length);
      for (const { label, href } of sources) {
        assert.match(href, /^https:\/\//);
        assert.equal(mark[lang].test(label), foreign[lang].test(href), label);
        if (href.includes("surf-magazin.de")) assert.equal(href.includes("/en/"), lang === "en", label);
      }
    }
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
