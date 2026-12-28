/**
 * Regeltests der Seite Windsurf-Spots Schweiz (seit 28.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";

import { splitGuideText } from "../src/lib/guide.ts";
import { WINDSURF_SPOTS_PUBLISHED, WINDSURF_SPOTS_TEXT, WINDSURF_SPOTS_UPDATED } from "../src/lib/windsurf-spots.ts";

const LANGS = ["de", "en"] as const;
const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");

/** Pfade aller Links im Satz, in der Reihenfolge der Seite. */
const linkPaths = (lang: (typeof LANGS)[number]) => {
  const t = WINDSURF_SPOTS_TEXT[lang];
  return [...t.spots.map((s) => s.text), ...t.choose.map(([, text]) => text), ...t.rules.map(([, text]) => text), ...t.local.flat()]
    .flatMap(splitGuideText)
    .flatMap((part) => (typeof part === "string" ? [] : [part.path]));
};

describe("Windsurf-Spots Schweiz", () => {
  test("Titel und Beschreibung passen in die Suchergebnisse", () => {
    for (const lang of LANGS) {
      const { title, description } = WINDSURF_SPOTS_TEXT[lang];
      assert.ok(`${title} | Devin Hauser`.length <= 60, title);
      assert.ok(description.length >= 120 && description.length <= 160, `${lang} ${description.length}`);
    }
    for (const date of [WINDSURF_SPOTS_PUBLISHED, WINDSURF_SPOTS_UPDATED]) assert.match(date, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(WINDSURF_SPOTS_UPDATED >= WINDSURF_SPOTS_PUBLISHED);
  });

  test("DE und EN sind parallel aufgebaut, kein Eszett, keine Gedankenstriche", () => {
    const { de, en } = WINDSURF_SPOTS_TEXT;
    for (const key of ["spots", "choose", "rules", "local", "sources", "faq"] as const) {
      assert.equal(de[key].length, en[key].length, key);
    }
    assert.deepEqual(de.spots.map((s) => s.name), en.spots.map((s) => s.name));
    assert.deepEqual(de.spots.map((s) => s.source.href), en.spots.map((s) => s.source.href));
    assert.deepEqual(de.sources.map((s) => s.href), en.sources.map((s) => s.href));
    assert.doesNotMatch(JSON.stringify(de), /ß/);
    assert.doesNotMatch(JSON.stringify(WINDSURF_SPOTS_TEXT), /[–—]/);
  });

  test("die Zahl der Orte stimmt überall", () => {
    assert.equal(WINDSURF_SPOTS_TEXT.de.spots.length, 7);
    assert.match(WINDSURF_SPOTS_TEXT.de.title, /\b7 Orte\b/);
    assert.match(WINDSURF_SPOTS_TEXT.en.title, /\b7 Places\b/);
    for (const key of ["description", "tableHeading"] as const) {
      assert.match(WINDSURF_SPOTS_TEXT.de[key], /sieben/i, key);
      assert.match(WINDSURF_SPOTS_TEXT.en[key], /seven/i, key);
    }
  });

  test("jeder Ort hat eine Quelle, keine Preise, Telefonnummern oder Rangliste", () => {
    for (const lang of LANGS) {
      const t = WINDSURF_SPOTS_TEXT[lang];
      for (const { source, name } of t.spots) assert.match(source.href, /^https:\/\//, name);
      for (const { href } of t.sources) assert.match(href, /^https:\/\//);
      const text = JSON.stringify(t);
      assert.doesNotMatch(text, /CHF|€|\+41|0\d{2} \d{3}|\bbeste[rn]? (Spot|Ort)|best (spot|place)|Partner|2028|2032/i);
      // Devin gibt keine Kurse. Alle Kurse gehören zu einer genannten Schule.
      assert.doesNotMatch(text, /\b(mein|unser)e?[nmr]? (Kurs|Lektion|Schule)|\b(my|our) (course|lesson|school)/i);
    }
  });

  test("jedes Verbot nennt Ort, Zeitraum und Behörde", () => {
    const { de, en } = WINDSURF_SPOTS_TEXT;
    for (const [title, text] of de.local.slice(0, -1)) {
      assert.match(title, /^[^,]+, (1\. Juni bis 30\. September|das ganze Jahr)$/);
      assert.match(text, /Kantons (Uri|Aargau)|Kantone/);
    }
    for (const [title, text] of en.local.slice(0, -1)) {
      assert.match(title, /^[^,]+, (1 June to 30 September|all year)$/);
      assert.match(text, /canton/);
    }
    // Je See eine Überschrift, damit man seinen See schnell findet.
    for (const lake of ["Urnersee", "Zürichsee", "Walensee", "Hallwilersee", "Klingnauer Stausee"]) {
      assert.ok(de.local.some((item) => Array.isArray(item) && item[0].startsWith(`${lake},`)), lake);
    }
    const names = ["Isleten", "Flüelen", "Gruonbach", "Harderband", "Seedorf", "Wollishofen", "Tiefenbrunnen", "Frauenwinkel", "Ufenau", "Hurden", "Weesen", "Walenstadt", "Ägelmoos"];
    for (const name of names) {
      assert.ok(de.local.join(" ").includes(name), `de ${name}`);
      assert.ok(en.local.join(" ").includes(name), `en ${name}`);
    }
  });

  test("die Verbote stützen sich auf amtliche Quellen, am Schluss gelten die Tafeln", () => {
    for (const lang of LANGS) {
      const hrefs = WINDSURF_SPOTS_TEXT[lang].sources.map((s) => s.href).join(" ");
      for (const source of ["rechtsbuch.ur.ch/app/de/texts_of_law/50.2115", "rechtsbuch.ur.ch/app/de/texts_of_law/10.5110", "747_2", "997.111", "1979/337_337_337", "1976/1338_1338_1338"]) {
        assert.ok(hrefs.includes(source), `${lang} ${source}`);
      }
    }
    assert.match(String(WINDSURF_SPOTS_TEXT.de.local.at(-1)), /nicht vollständig.*Tafeln/);
    assert.match(String(WINDSURF_SPOTS_TEXT.en.local.at(-1)), /not complete.*signs/);
  });

  test("Schwimmhilfe: 300 Meter, Flüsse und die strengere Regel am Bodensee", () => {
    assert.match(WINDSURF_SPOTS_TEXT.de.rules.flat().join(" "), /Weiter als 300 Meter vom Ufer und auf Flüssen.*Bodensee.*schon ab dem Ufer/);
    assert.match(WINDSURF_SPOTS_TEXT.en.rules.flat().join(" "), /More than 300 metres from shore and on rivers.*Lake Constance.*right from the shore/);
  });

  test("Links im Satz führen in beiden Sprachen auf dieselben bestehenden Seiten", () => {
    const paths = linkPaths("de");
    assert.deepEqual(paths, linkPaths("en"));
    assert.ok(paths.length >= 3);
    for (const target of paths) {
      for (const dir of ["(de)", "(en)/en"]) assert.ok(fs.existsSync(path.join(process.cwd(), "src/app", dir, target, "page.tsx")), `${dir}${target}`);
    }
    for (const lang of LANGS) {
      const t = WINDSURF_SPOTS_TEXT[lang];
      assert.match(t.spots[0].text, /\]\(\/windsurfing\/silvaplana\)/);
      // Diese Felder gibt die Ansicht als reinen Text aus oder sie gehen in die Suchergebnisse.
      const plain = [t.title, t.description, t.name, t.heading, t.lead, t.about, t.rulesIntro, ...t.spots.map((s) => s.start), ...t.choose.map(([title]) => title), ...t.rules.map(([title]) => title), ...t.faq.flatMap(({ q, a }) => [q, a])];
      for (const text of plain) assert.doesNotMatch(text, /\]\(/, text);
    }
  });

  test("Sitemap und beide Routen kennen die Seite, die Ansicht verweist auf die verwandten Seiten", () => {
    for (const [dir, lang] of [["(de)", "de"], ["(en)/en", "en"]]) {
      assert.match(read(`src/app/${dir}/windsurfing/spots-schweiz/page.tsx`), new RegExp(`lang="${lang}"`));
    }
    assert.match(read("src/app/sitemap.ts"), /path: WINDSURF_SPOTS_PATH, lastModified: WINDSURF_SPOTS_UPDATED/);
    const view = read("src/views/WindsurfSpotsView.tsx");
    for (const name of ["WINDSURF_PATH", "SILVAPLANA_PATH", "GARDA_PATH", "WING_SPOTS_PATH", "SPOTS_PATH", "WETSUIT_PATH", "SAIL_SIZE_PATH", "BOARD_SIZE_PATH"]) {
      assert.match(view, new RegExp(`href: ${name}\\b`), name);
    }
  });
});
