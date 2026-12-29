/**
 * Regeltests der gemeinsamen Bausteine der Lernseiten (seit 28.12.2026):
 * Links im Satz, Zusatzabschnitte, Fotos und Autorenangabe.
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";

import { effectiveRights } from "../src/lib/albums.ts";
import { FOILING_TEXT } from "../src/lib/foiling.ts";
import { GUIDE_AUTHOR } from "../src/lib/guide-author.ts";
import { GUIDE_PHOTOS } from "../src/lib/guide-photos.ts";
import { keepNumbers, splitGuideText, type GuideSection } from "../src/lib/guide.ts";
import { HARNESS_TEXT } from "../src/lib/harness-lines.ts";
import { IQFOIL_CALENDAR_TEXT } from "../src/lib/iqfoil-calendar.ts";
import { IQFOIL_EQUIPMENT_TEXT } from "../src/lib/iqfoil-equipment.ts";
import { IQFOIL_RULES_TEXT } from "../src/lib/iqfoil-rules.ts";
import { IQFOIL_WORLDS_TEXT } from "../src/lib/iqfoil-worlds.ts";
import { GARDA_TEXT } from "../src/lib/lake-garda.ts";
import { PARAWING_SIZE_TEXT } from "../src/lib/parawing-size.ts";
import { PARAWING_TEXT } from "../src/lib/parawing.ts";
import { SPOTS_TEXT } from "../src/lib/pumpfoil-spots.ts";
import { RESULTS } from "../src/lib/results.ts";
import { SILVAPLANA_TEXT } from "../src/lib/silvaplana.ts";
import { WETSUIT_TEXT } from "../src/lib/wetsuit.ts";
import { WINDFOIL_TEXT } from "../src/lib/windfoil.ts";
import { BOARD_SIZE_TEXT } from "../src/lib/windsurf-board-size.ts";
import { FIN_SIZE_TEXT } from "../src/lib/windsurf-fin-size.ts";
import { WINDSURF_JIBE_TEXT } from "../src/lib/windsurf-jibe.ts";
import { PLANING_TEXT } from "../src/lib/windsurf-planing.ts";
import { SAIL_SIZE_TEXT } from "../src/lib/windsurf-sail-size.ts";
import { WINDSURF_SPOTS_TEXT } from "../src/lib/windsurf-spots.ts";
import { WINDSURF_TACK_TEXT } from "../src/lib/windsurf-tack.ts";
import { WATER_START_TEXT } from "../src/lib/windsurf-water-start.ts";
import { WINDSURF_TEXT } from "../src/lib/windsurfing.ts";
import { VERSUS_TEXT } from "../src/lib/wing-vs-wind.ts";
import { WING_JIBE_TEXT } from "../src/lib/wingfoil-jibe.ts";
import { WING_SIZE_TEXT } from "../src/lib/wingfoil-size.ts";
import { WING_SPOTS_TEXT } from "../src/lib/wingfoil-spots.ts";
import { WING_TACK_TEXT } from "../src/lib/wingfoil-tack.ts";
import { WINGFOIL_TEXT } from "../src/lib/wingfoil.ts";

const root = process.cwd();
const langs = ["de", "en"] as const;

/** Felder, die die jeweilige Ansicht durch GuideText oder GuidePoints schickt. Überall sonst stünde die Klammer im Text. */
const SAIL = ["what", "compare", "steps", "mistakes", "kit", "safety", "race", "extra"];
const TABLES = ["sections"];
const SPOT = ["spots", "choose", "rules", "local", "zurich"];

const GUIDES: [name: string, text: Record<"de" | "en", unknown>, linkFields: string[]][] = [
  ["windsurfing", WINDSURF_TEXT, SAIL],
  ["wingfoil", WINGFOIL_TEXT, SAIL],
  ["windfoil", WINDFOIL_TEXT, SAIL],
  ["parawing", PARAWING_TEXT, SAIL],
  ["windsurf-tack", WINDSURF_TACK_TEXT, SAIL],
  ["windsurf-jibe", WINDSURF_JIBE_TEXT, SAIL],
  ["windsurf-planing", PLANING_TEXT, SAIL],
  ["windsurf-water-start", WATER_START_TEXT, SAIL],
  ["wingfoil-jibe", WING_JIBE_TEXT, SAIL],
  ["wingfoil-tack", WING_TACK_TEXT, SAIL],
  ["foiling", FOILING_TEXT, ["about", "how", "sailing", "boats", "types", "hard", "hardPoints", "start", "olympic", "swiss"]],
  ["wing-vs-wind", VERSUS_TEXT, ["detail", "both", "trySteps"]],
  ["wingfoil-size", WING_SIZE_TEXT, ["about", "wing", "board", "foil", "own", "mast", "mistakes"]],
  ["harness-lines", HARNESS_TEXT, TABLES],
  ["iqfoil-calendar", IQFOIL_CALENDAR_TEXT, TABLES],
  ["iqfoil-equipment", IQFOIL_EQUIPMENT_TEXT, TABLES],
  ["iqfoil-rules", IQFOIL_RULES_TEXT, TABLES],
  ["iqfoil-worlds", IQFOIL_WORLDS_TEXT, TABLES],
  ["parawing-size", PARAWING_SIZE_TEXT, TABLES],
  ["wetsuit", WETSUIT_TEXT, TABLES],
  ["windsurf-board-size", BOARD_SIZE_TEXT, TABLES],
  ["windsurf-fin-size", FIN_SIZE_TEXT, TABLES],
  ["windsurf-sail-size", SAIL_SIZE_TEXT, TABLES],
  ["lake-garda", GARDA_TEXT, SPOT],
  ["pumpfoil-spots", SPOTS_TEXT, SPOT],
  ["silvaplana", SILVAPLANA_TEXT, SPOT],
  ["wingfoil-spots", WING_SPOTS_TEXT, SPOT],
  ["windsurf-spots", WINDSURF_SPOTS_TEXT, SPOT],
];

type Leaf = { field: string; keys: (string | number)[]; value: string };

function leaves(value: unknown, keys: (string | number)[] = []): Leaf[] {
  if (typeof value === "string") return [{ field: String(keys[0]), keys, value }];
  if (Array.isArray(value)) return value.flatMap((item, index) => leaves(item, [...keys, index]));
  if (value && typeof value === "object") return Object.entries(value).flatMap(([key, item]) => leaves(item, [...keys, key]));
  return [];
}

const linksOf = (text: unknown) =>
  leaves(text).flatMap(({ value }) => splitGuideText(value).filter((part) => typeof part !== "string"));

function routeExists(target: string) {
  const album = target.match(/^\/media\/([a-z0-9-]+)$/);
  if (album) return fs.existsSync(path.join(root, "content/albums", `${album[1]}.json`));
  const video = target.match(/^\/videos\/([a-z0-9-]+)$/);
  if (video) return fs.readFileSync(path.join(root, "src/lib/videos.ts"), "utf8").includes(`slug: "${video[1]}"`);
  return fs.existsSync(path.join(root, "src/app/(de)", target, "page.tsx")) && fs.existsSync(path.join(root, "src/app/(en)/en", target, "page.tsx"));
}

describe("Links im Satz", () => {
  test("keepNumbers hält Bereiche und Einheiten in Tabellen zusammen", () => {
    assert.equal(keepNumbers("12 bis 19 °C"), "12\u00a0bis\u00a019\u00a0°C");
    assert.equal(keepNumbers("60 to 74 kg (132 to 163 lb)"), "60\u00a0to\u00a074\u00a0kg (132\u00a0to\u00a0163\u00a0lb)");
    assert.equal(keepNumbers("Kurse bis 4 Personen"), "Kurse bis 4 Personen");
  });

  test("splitGuideText trennt Text und Links", () => {
    assert.deepEqual(splitGuideText("Ohne Link."), ["Ohne Link."]);
    assert.deepEqual(splitGuideText("Mit [Wende](/windsurfing/tack) zurück."), [
      "Mit ",
      { label: "Wende", path: "/windsurfing/tack" },
      " zurück.",
    ]);
    assert.deepEqual(splitGuideText("[Foiling](/foiling)"), [{ label: "Foiling", path: "/foiling" }]);
  });

  for (const [name, text, linkFields] of GUIDES) {
    test(`${name}: Links nur dort, wo die Ansicht sie darstellt, und nur auf bestehende Seiten`, () => {
      for (const lang of langs) {
        for (const { field, keys, value } of leaves(text[lang])) {
          if (!/\]\(|\[[^\]]*\]/.test(value)) continue;
          assert.ok(linkFields.includes(field), `${lang}.${keys.join(".")}: hier wird kein Link dargestellt`);
          const plain = ["heading", "name", "lake", "start", "id", "table", "source"];
          assert.ok(!keys.slice(1).some((key) => plain.includes(String(key))), `${lang}.${keys.join(".")}: wird ohne Links ausgegeben`);
          const parts = splitGuideText(value);
          assert.ok(!parts.some((part) => typeof part === "string" && /\]\(|\[/.test(part)), `${lang}.${keys.join(".")}: Klammern nicht als Link erkannt`);
          for (const part of parts) {
            if (typeof part === "string") continue;
            assert.ok(routeExists(part.path), `${lang}.${keys.join(".")}: ${part.path} gibt es nicht`);
            assert.ok(!part.path.startsWith("/en"), "Pfad ohne Sprachpräfix schreiben");
            assert.doesNotMatch(part.label, /^(hier|here|mehr|more|link|diese Seite|this page)$/i, `${lang}: nichtssagender Linktext`);
          }
        }
      }
      // Jeder Link steht in beiden Sprachen.
      assert.deepEqual(
        linksOf(text.de).map((part) => (part as { path: string }).path).sort(),
        linksOf(text.en).map((part) => (part as { path: string }).path).sort(),
      );
    });
  }

  test("Stichwörter der Punkte und Schritte enthalten keine Links", () => {
    for (const [name, text] of GUIDES) {
      for (const lang of langs) {
        for (const { keys, value } of leaves(text[lang])) {
          // Paare: [Feld, Index, 0] = Stichwort, [Feld, Index, 1] = Text.
          if (keys[keys.length - 1] !== 0 || typeof keys[keys.length - 2] !== "number") continue;
          assert.doesNotMatch(value, /\]\(/, `${name} ${lang}.${keys.join(".")}`);
        }
      }
    }
  });
});

describe("Zusatzabschnitte", () => {
  test("Sprungmarken sind eindeutig, in beiden Sprachen gleich und kollidieren nicht mit der Vorlage", () => {
    const reserved = ["what", "compare", "steps", "mistakes", "kit", "safety", "next", "faq"];
    for (const [name, text] of GUIDES) {
      const extra = langs.map((lang) => ((text[lang] as { extra?: GuideSection[] }).extra ?? []));
      assert.deepEqual(extra[0].map(({ id, after }) => [id, after]), extra[1].map(({ id, after }) => [id, after]), name);
      const ids = extra[0].map(({ id }) => id);
      assert.equal(new Set([...ids, ...reserved]).size, ids.length + reserved.length, `${name}: ${ids}`);
      for (const id of ids) assert.match(id, /^[a-z][a-z0-9-]*$/);
      extra[0].forEach((section, index) => {
        const other = extra[1][index];
        assert.equal(section.texts?.length, other.texts?.length, `${name} ${section.id} texts`);
        assert.equal(section.points?.length, other.points?.length, `${name} ${section.id} points`);
        assert.equal(section.table?.rows.length, other.table?.rows.length, `${name} ${section.id} table`);
        for (const { table } of [section, other]) {
          if (!table) continue;
          assert.ok(table.head.length <= 4, `${name} ${section.id}: mehr als 4 Spalten passen nicht aufs Handy`);
          for (const row of table.rows) assert.equal(row.length, table.head.length, `${name} ${section.id}: ${row[0]}`);
        }
      });
    }
  });
});

describe("Fotos der Lernseiten", () => {
  const albums = path.join(root, "content/albums");

  for (const [name, photo] of Object.entries(GUIDE_PHOTOS)) {
    test(`${name}: Datei, Credit und Bildtexte stimmen`, () => {
      const file = path.join(root, "public", photo.src);
      assert.ok(fs.existsSync(file), photo.src);
      assert.ok(fs.statSync(file).size < 200_000, `${photo.src}: über 200 KB`);

      const [, , albumSlug] = photo.source.split("/");
      const album = JSON.parse(fs.readFileSync(path.join(albums, `${albumSlug}.json`), "utf8"));
      const original = album.images.find((image: { src: string }) => image.src === photo.source);
      assert.ok(original, `${photo.source} steht nicht im Album`);
      assert.equal(photo.credit, original.credit ?? album.credit, "Credit wortgleich wie im Album");
      assert.equal(effectiveRights(album, original), "licensed-use", "nur Fotos mit Freigabe für diese Website");
      assert.equal(album.noindex ?? false, false, "nur Fotos aus einem veröffentlichten Album");

      for (const lang of langs) {
        assert.ok(photo.alt[lang].length >= 40 && photo.alt[lang].length <= 160, `${lang} alt ${photo.alt[lang].length}`);
        assert.ok(photo.caption[lang].length >= 20, lang);
      }
      assert.doesNotMatch(photo.alt.de + photo.caption.de, /ß/);
      // Freigabe gilt nur für diese Website: nicht als Vorschaubild und nicht im Markup.
      for (const other of ["src/lib/share-images.ts", "src/app/sitemap.ts", "src/lib/pumpfoil-jsonld.ts"]) {
        assert.ok(!fs.readFileSync(path.join(root, other), "utf8").includes("images/guides"), other);
      }
    });
  }

  test("der Credit steht sichtbar bei jedem Foto", () => {
    const source = (file: string) => fs.readFileSync(path.join(root, file), "utf8");
    assert.match(source("src/components/guide/GuidePhoto.tsx"), /<figcaption[^>]*>[\s\S]*\{photo\.credit\}[\s\S]*<\/figcaption>/);
    assert.match(source("src/views/LearnView.tsx"), /\{image\.credit\}/);
  });

  test("im Ordner liegt keine Datei ohne Eintrag", () => {
    const known = Object.values(GUIDE_PHOTOS).map(({ src }) => path.basename(src));
    const files = fs.readdirSync(path.join(root, "public/images/guides"));
    assert.deepEqual(files.filter((file) => !known.includes(file)), ["devin-hauser-portrait.webp"]);
  });
});

describe("Autorenangabe", () => {
  test("nennt den Rang aus den Resultaten und keinen Jahrgang", () => {
    const overall = { de: "Overall", en: "Overall" };
    for (const lang of langs) {
      const result = RESULTS[lang].find(({ year, context }) => year === 2026 && context === overall[lang]);
      assert.ok(result);
      const { text } = GUIDE_AUTHOR[lang];
      assert.ok(text.includes(result.suffix.replace(/\D/g, "")), `${lang}: Feldgrösse ${result.suffix}`);
      assert.match(text, lang === "de" ? /Dritter/ : /3rd/);
      assert.equal(result.placement, lang === "de" ? "3." : "3rd");
      assert.doesNotMatch(text, /200\d|Jahrgang|born/i);
    }
  });
});
