/**
 * Regeltests der Übersicht /learn und der Fusszeile (seit 28.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";

import { GUIDE_PHOTOS } from "../src/lib/guide-photos.ts";
import { LEARN_GROUPS, LEARN_PATH, LEARN_TEXT } from "../src/lib/learn.ts";

const root = process.cwd();
const read = (file: string) => fs.readFileSync(path.join(root, file), "utf8");
const langs = ["de", "en"] as const;
const items = LEARN_GROUPS.flatMap((group) => group.items);

/** Seiten ohne Anleitung: rechtliche Seiten, Vorschauen, Resultate, Spiel, Galerie. */
const NO_GUIDE = ["/", "/copyright", "/imprint", "/privacy-policy", "/partner-portal", "/resultate", "/foil-racing", "/media", "/pumpfoil/kurse", LEARN_PATH];

/** Alle festen Adressen aus dem Ordner src/app, ohne Seiten mit Platzhalter wie [slug]. */
function routes(dir: string, base = ""): string[] {
  return fs.readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap((entry) => {
    if (entry.isDirectory()) return entry.name.startsWith("[") ? [] : routes(`${dir}/${entry.name}`, `${base}/${entry.name}`);
    return entry.name === "page.tsx" ? [base || "/"] : [];
  });
}

describe("Liste der Lernseiten", () => {
  test("enthält jede Lernseite genau einmal, in beiden Sprachen", () => {
    const listed = items.map((item) => item.path).sort();
    assert.equal(new Set(listed).size, listed.length);
    assert.deepEqual(listed, routes("src/app/(de)").filter((route) => !NO_GUIDE.includes(route)).sort());
    assert.deepEqual(routes("src/app/(en)/en").sort(), routes("src/app/(de)").sort());
  });

  test("Texte sind kurz, eindeutig und ohne Verstösse gegen die Schreibregeln", () => {
    for (const lang of langs) {
      assert.equal(new Set(items.map((item) => item.label[lang])).size, items.length);
      assert.equal(new Set(items.map((item) => item.text[lang])).size, items.length);
      for (const { path: href, label, text } of items) {
        assert.ok(label[lang].length <= 30, `${href} ${lang}: ${label[lang]}`);
        assert.ok(text[lang].length <= 60 && text[lang].endsWith("."), `${href} ${lang}: ${text[lang]}`);
      }
    }
    assert.doesNotMatch(JSON.stringify([LEARN_TEXT, LEARN_GROUPS]), /ß|IQFoil|IQFOIL|CHF|€|2028|2032/);
  });

  test("genannte Schrittzahlen stimmen mit den Seiten überein", async () => {
    const { WINDSURF_TEXT } = await import("../src/lib/windsurfing.ts");
    const { WINDFOIL_TEXT } = await import("../src/lib/windfoil.ts");
    const { WING_JIBE_TEXT } = await import("../src/lib/wingfoil-jibe.ts");
    const words = { de: { 5: "fünf", 6: "sechs" }, en: { 5: "five", 6: "six" } } as const;
    const pages = [
      ["/windsurfing", WINDSURF_TEXT, 6],
      ["/windfoil", WINDFOIL_TEXT, 5],
      ["/wingfoil/jibe", WING_JIBE_TEXT, 6],
    ] as const;
    for (const [href, text, count] of pages) {
      for (const lang of langs) {
        assert.equal(text[lang].steps.length, count, `${href} ${lang}`);
        assert.match(items.find((item) => item.path === href)?.text[lang].toLowerCase() ?? "", new RegExp(words[lang][count]));
      }
    }
  });
});

describe("Übersicht /learn", () => {
  test("Titel und Beschreibung passen in die Suchergebnisse", () => {
    for (const lang of langs) {
      const { title, description } = LEARN_TEXT[lang];
      assert.ok(`${title} | Devin Hauser`.length <= 60, title);
      assert.ok(description.length >= 120 && description.length <= 160, `${lang} ${description.length}`);
      assert.doesNotMatch(title, /lernen|learn|how to/i);
    }
  });

  test("die drei Einstiege zeigen auf bestehende Seiten und Fotos, in beiden Sprachen gleich", () => {
    assert.deepEqual(LEARN_TEXT.de.start.map(({ path: href, photo }) => [href, photo]), LEARN_TEXT.en.start.map(({ path: href, photo }) => [href, photo]));
    for (const lang of langs) {
      for (const { path: href, photo, label } of LEARN_TEXT[lang].start) {
        assert.equal(items.find((item) => item.path === href)?.label[lang], label);
        assert.ok(GUIDE_PHOTOS[photo], photo);
      }
      assert.match(LEARN_TEXT[lang].compare, /\[[^\]]+\]\(\/wingfoil-windfoil\)/);
    }
  });

  test("steht in Navigation, Fusszeile und Sitemap", () => {
    assert.match(read("src/lib/i18n.ts"), /localizedPath\("\/learn", lang\)/);
    const footer = read("src/components/Footer.tsx");
    assert.match(footer, /LEARN_GROUPS\.map/);
    assert.match(footer, /localizedPath\(LEARN_PATH, lang\)/);
    // Nicht in LEARN_GROUPS: Diese drei hängt die Fusszeile an die Gruppen «racing» und «videos» an.
    for (const line of ["path: RESULTS_PATH", "path: FOIL_RACING_PATH", 'path: "/media"']) assert.ok(footer.includes(line), line);
    for (const id of ["racing", "videos"]) assert.ok(LEARN_GROUPS.some((group) => group.id === id), id);
    assert.match(read("src/app/sitemap.ts"), /path: LEARN_PATH/);
  });
});
