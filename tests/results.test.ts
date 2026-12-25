/**
 * Regeltests der Resultate (src/lib/results.ts), Startseite und /resultate.
 * Welche Resultate öffentlich erscheinen, entscheidet Devin.
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";

import { NOT_A_REGATTA, RESULTS, RESULTS_TEXT } from "../src/lib/results.ts";

const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");

describe("Ausgewählte Resultate", () => {
  test("DE und EN führen dieselben neun Resultate, sieben davon auf der Startseite", () => {
    const key = (lang: "de" | "en") =>
      RESULTS[lang].map((r) => [parseInt(r.placement, 10), r.suffix.match(/\d+/)?.[0], r.year, r.album, r.pageOnly]);
    assert.equal(RESULTS.de.length, 9);
    assert.equal(RESULTS.de.filter((r) => !r.pageOnly).length, 7);
    assert.deepEqual(key("de"), key("en"));
  });

  test("Resultat der U23-WM 2026 auf Wunsch von Devin nicht öffentlich", () => {
    for (const file of ["src/lib/results.ts", "src/components/Highlights.tsx", "src/views/ResultsView.tsx"]) {
      assert.doesNotMatch(read(file), /Puck|U23-WM|U23 iQFOiL World/i, file);
    }
  });

  test("Rang passt ins Feld, verlinkte Alben gibt es", () => {
    for (const r of RESULTS.de) {
      assert.ok(parseInt(r.placement, 10) <= Number(r.suffix.match(/\d+/)?.[0]), r.event);
      assert.ok(`${r.event} ${r.context}`.includes(String(r.year)), r.event);
      if (r.album) assert.ok(fs.existsSync(path.join(process.cwd(), `content/albums/${r.album}.json`)), r.album);
    }
    for (const slug of NOT_A_REGATTA) assert.ok(fs.existsSync(path.join(process.cwd(), `content/albums/${slug}.json`)));
  });

  test("Startseite und Seite lesen dieselbe Liste", () => {
    assert.match(read("src/components/Highlights.tsx"), /RESULTS\[lang\]\.filter\(\(r\) => !r\.pageOnly\)\.map/);
    assert.match(read("src/views/ResultsView.tsx"), /RESULTS\[lang\]/);
  });

  test("Texte: Länge für die Suchergebnisse, Schweizer Schreibweise, kein Titel behauptet", () => {
    for (const lang of ["de", "en"] as const) {
      const t = RESULTS_TEXT[lang];
      assert.ok(`${t.title} | Devin Hauser`.length <= 60, t.title);
      assert.ok(t.description.length >= 110 && t.description.length <= 160, `${t.description.length}`);
      assert.doesNotMatch(JSON.stringify(t), /ß|Vize|runner-up|vice|\bchampion\b|2028/i);
    }
  });
});

describe("Albumtitel in den Suchergebnissen", () => {
  test("je Sprache verschieden, eindeutig, höchstens 62 Zeichen, mit Jahr", () => {
    const seen = new Set<string>();
    const dir = path.join(process.cwd(), "content/albums");
    const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json") && !f.startsWith("."));
    for (const file of files) {
      const album = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
      for (const lang of ["de", "en"]) {
        const title: string = album.seoTitle?.[lang] ?? "";
        assert.ok(title && `${title} | Devin Hauser`.length <= 62, `${file} ${lang}: ${title}`);
        assert.ok(title.includes(album.date.slice(0, 4)), title);
        assert.ok(!seen.has(title), title);
        seen.add(title);
      }
    }
  });
});
