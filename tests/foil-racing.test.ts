/**
 * Regeltests der Spielseite /foil-racing und des Video-Wegweisers (seit 25.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";

import { FOIL_RACING_TEXT, VENUE_IDS, venueImage } from "../src/lib/foil-racing.ts";
import { VIDEO_PAGES } from "../src/lib/videos.ts";

const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");
const LANGS = ["de", "en"] as const;

describe("Foil Racing 3D", () => {
  test("Titel und Beschreibung passen in die Suchergebnisse", () => {
    for (const lang of LANGS) {
      const { title, description } = FOIL_RACING_TEXT[lang];
      assert.ok(`${title} | Devin Hauser`.length <= 60, title);
      assert.ok(description.length >= 120 && description.length <= 160, `${lang} ${description.length}`);
    }
  });

  test("DE und EN sind parallel aufgebaut, Schweizer Schreibweise", () => {
    const { de, en } = FOIL_RACING_TEXT;
    for (const key of ["facts", "modes", "steps", "controls", "turns", "faq"] as const) {
      assert.equal(de[key].length, en[key].length, key);
    }
    assert.doesNotMatch(JSON.stringify(de), /ß/);
  });

  test("jedes Revier hat Text, Bild und steht in den Eckdaten", () => {
    assert.equal(VENUE_IDS.length, 6);
    for (const id of VENUE_IDS) {
      assert.ok(fs.existsSync(path.join(process.cwd(), "public", venueImage(id).src)), id);
      for (const lang of LANGS) {
        const venue = FOIL_RACING_TEXT[lang].venues[id];
        assert.match(venue.wind, /^\d+ (Knoten|knots)/);
        assert.ok(FOIL_RACING_TEXT[lang].facts[0].value.includes(venue.name), venue.name);
      }
    }
  });

  test("keine unbelegten Zahlen, kein Olympiajahr, keine App", () => {
    for (const lang of LANGS) {
      assert.doesNotMatch(JSON.stringify(FOIL_RACING_TEXT[lang]), /2028|App Store|Bewertung|rating|Spieler weltweit|players worldwide/i);
    }
  });
});

describe("Video-Wegweiser", () => {
  test("nennt jedes Video genau einmal je Sprache", () => {
    const view = read("src/views/VideosView.tsx");
    for (const { slug } of VIDEO_PAGES) {
      assert.equal(view.split(`slug: "${slug}"`).length - 1, 2, slug);
    }
  });
});
