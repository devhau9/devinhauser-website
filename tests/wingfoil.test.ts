/**
 * Regeltests der Wingfoil-Lernseite und der Verlinkung (seit 23.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";

import { GLOSSARY_TEXT } from "../src/lib/foil-glossar.ts";
import { TRANSCRIPTS } from "../src/lib/transcripts.ts";
import { ALL_VIDEO_PAGES, SESSION_VIDEOS, VIDEO_PARAWING, toSeconds } from "../src/lib/videos.ts";
import { BOARD_EXTRA, WING_ROWS, WING_SIZE_TEXT, formatRange } from "../src/lib/wingfoil-size.ts";
import { WINGFOIL_TEXT, WINGFOIL_UPDATED } from "../src/lib/wingfoil.ts";

const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");

const WIND_QUESTION = { de: "Wie viel Wind brauche ich zum Lernen?", en: "How much wind do I need to learn?" };
const BOARD_QUESTION = { de: "Welches Board passt für Anfänger?", en: "Which board is right for beginners?" };

function answer(lang: "de" | "en", question: string | RegExp): string {
  const hits = WINGFOIL_TEXT[lang].faq.filter(({ q }) => (typeof question === "string" ? q === question : question.test(q)));
  assert.equal(hits.length, 1, String(question));
  return hits[0].a;
}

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
    for (const key of ["compare", "steps", "mistakes", "kit", "safety", "race", "faq", "what", "sources"] as const) {
      assert.equal(de[key].length, en[key].length, key);
    }
    const shape = ({ extra }: typeof de) => extra?.map((s) => [s.id, s.after, s.texts?.length, s.points?.length, s.table?.rows.map((r) => r.length)]);
    assert.deepEqual(shape(de), shape(en));
    assert.deepEqual(de.sources.map((s) => s.href).slice(1), en.sources.map((s) => s.href).slice(1), "nur surf Magazin hat je Sprache eine eigene Adresse");
    assert.deepEqual(de.faq.map((f) => f.structured), en.faq.map((f) => f.structured));
    assert.doesNotMatch(JSON.stringify(de), /ß/);
  });

  test("keine Lektionen, Preise, Resultate oder Versprechen, Grössen nur in drei Feldern", () => {
    for (const lang of ["de", "en"] as const) {
      const text = WINGFOIL_TEXT[lang];
      const all = JSON.stringify(text);
      assert.doesNotMatch(all, /CHF|€|garantiert|guaranteed|zertifiziert|certified|LA 2028/i);
      assert.doesNotMatch(all, /\d+\s*(Stunden|hours|Tage|days|Platz|place)/i);
      // Ausrüstung und die Fragen zu Wind und Board nennen belegte Werte, weil Leser genau danach suchen. Sonst nirgends.
      const faq = text.faq.filter(({ q }) => q !== WIND_QUESTION[lang] && q !== BOARD_QUESTION[lang]);
      assert.equal(faq.length, text.faq.length - 2);
      assert.doesNotMatch(JSON.stringify({ ...text, kit: [], faq }), /\d+\s*(m²|qm|Liter|litres|Knoten|knots|kn\b)/i);
    }
  });

  test("Grössen stimmen mit dem Grössenratgeber überein", () => {
    for (const lang of ["de", "en"] as const) {
      const words = (cell: string) => cell.replace("–", lang === "de" ? " bis " : " to ");
      const { wingTable, boardTable, foilTable } = WING_SIZE_TEXT[lang];
      const cells = [
        [...wingTable.rows[1].slice(0, 2), ...wingTable.rows[2].slice(0, 2), formatRange([WING_ROWS[1].coast[0], WING_ROWS[2].coast[1]], lang)],
        [boardTable.rows[1][2], formatRange([80 + BOARD_EXTRA.new[0], 80 + BOARD_EXTRA.new[1]], lang)],
        foilTable.rows[1].slice(0, 2),
      ];
      cells.forEach((row, i) => {
        const text = WINGFOIL_TEXT[lang].kit[i][1];
        for (const cell of row) assert.ok(text.includes(words(cell)), `${cell} fehlt in: ${text}`);
      });
      const board = answer(lang, BOARD_QUESTION[lang]);
      for (const level of ["sport", "new"] as const) assert.ok(board.includes(words(formatRange(BOARD_EXTRA[level], lang))), board);
    }
  });

  test("Lerndauer: gleiche Spanne im Text und in der Tabelle, kein Versprechen", () => {
    for (const [lang, text, cell] of [["de", /drei bis zehn Sessions .*kein Versprechen/, "3 bis 10 Sessions"], ["en", /three to ten sessions .*not a promise/, "3 to 10 sessions"]] as const) {
      const section = WINGFOIL_TEXT[lang].extra?.find(({ id }) => id === "learning-time");
      assert.match(section?.texts?.[0] ?? "", text);
      assert.equal(section?.table?.rows[1][1], cell);
    }
  });

  test("X-15: Material je Kategorie vorgeschrieben, nicht für alle gleich", () => {
    // Klassenregeln ab 1.1.2026: Foil und Wing-Grössen hängen von der Kategorie ab.
    const page = ALL_VIDEO_PAGES.find(({ slug }) => slug === "x-15-wingfoil-racing")!;
    for (const [lang, division] of [["de", /Kategorie/], ["en", /division/]] as const) {
      const term = GLOSSARY_TEXT[lang].groups.flatMap((group) => group.terms).find(({ id }) => id === "x-15")!;
      const { answer: intro, faq } = page.text[lang];
      for (const text of [WINGFOIL_TEXT[lang].race[0], intro, faq[0].a, term.text]) assert.match(text, division);
      assert.doesNotMatch(JSON.stringify([WINGFOIL_TEXT[lang], page.text[lang], GLOSSARY_TEXT[lang]]), /Auswahl an Wings|range of wings/);
    }
  });

  test("Olympia: noch nicht, mit Frist, ohne Jahr künftiger Spiele", () => {
    assert.match(answer("de", /olympisch/), /^Nein, noch nicht\..*lehnte .* ab.*noch nicht: .*bis Ende Mai 2027/);
    assert.match(answer("en", /Olympic/), /^No, not yet\..*rejected a proposal.*not final yet: .*by the end of May 2027/);
    assert.doesNotMatch(JSON.stringify(WINGFOIL_TEXT), /\b20(28|32|36)\b/);
  });

  test("Helm: die Studie zeigt keinen Schutz, also steht keiner da", () => {
    assert.match(answer("de", /Helm/), /konnte die Studie nicht zeigen/);
    assert.match(answer("en", /helmet/), /The study could not show/);
  });
});

describe("Sitemap und strukturierte Daten", () => {
  test("Lehrvideos stehen mit ihrer Seite in der Sitemap", () => {
    const sitemap = read("src/app/sitemap.ts");
    assert.match(sitemap, /video: page\.video/);
    assert.match(sitemap, /path: WINGFOIL_PATH, lastModified: WINGFOIL_UPDATED/);
  });

  test("Datumsangaben der Seiten haben eine Uhrzeit mit Zeitzone", () => {
    for (const file of ["src/views/HomeView.tsx", "src/lib/pumpfoil-jsonld.ts", "src/app/(de)/iqfoil/page.tsx", "src/app/(en)/en/iqfoil/page.tsx"]) {
      const dates = [...read(file).matchAll(/^\s+date(?:Created|Modified|Published): (.*),$/gm)].map((m) => m[1]);
      assert.equal(dates.length, 2, file);
      for (const value of dates) assert.match(value, /^isoDateTime\(/, `${file}: ${value}`);
    }
  });

  test("jedes Video nennt Datum, Uhrzeit und Zeitzone der Veröffentlichung", () => {
    for (const { title, uploadDate } of [VIDEO_PARAWING, ...ALL_VIDEO_PAGES.map(({ video }) => video)]) {
      assert.match(uploadDate, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/, title);
    }
  });

  test("jede Videoseite verweist auf eine Lernseite", () => {
    for (const { slug, guide } of ALL_VIDEO_PAGES) assert.ok(["/windfoil", "/wingfoil", "/pumpfoil"].includes(guide), slug);
  });

  test("jedes Lehrvideo hat ein Transkript mit aufsteigenden Zeiten innerhalb der Dauer", () => {
    assert.deepEqual(Object.keys(TRANSCRIPTS).sort(), ALL_VIDEO_PAGES.map(({ slug }) => slug).sort());
    for (const { slug, video } of ALL_VIDEO_PAGES) {
      const times = TRANSCRIPTS[slug].map(({ at }) => toSeconds(at));
      assert.deepEqual(times, [...new Set(times)].sort((a, b) => a - b), slug);
      assert.ok(times[times.length - 1] < toSeconds(video.duration), slug);
      // Hörfehler der YouTube-Automatik
      assert.doesNotMatch(JSON.stringify(TRANSCRIPTS[slug]), /IQ foil|gybe|\[music\]|\[snorts\]|\bmass\b/i);
    }
  });

  test("Sessions: eindeutige YouTube-IDs, nicht doppelt zu den Lehrvideos", () => {
    const ids = [...SESSION_VIDEOS.map(({ id }) => id), ...ALL_VIDEO_PAGES.map(({ video }) => video.id)];
    assert.equal(new Set(ids).size, ids.length);
    for (const id of ids) assert.match(id, /^[\w-]{11}$/);
  });
});
