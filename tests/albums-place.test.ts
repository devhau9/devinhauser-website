/**
 * Orts- und Sportangaben der Alben auf Deutsch und Englisch (seit 24.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";

import { PLACE_EN, albumPlace, albumSport } from "../src/lib/album-place.ts";

const DIR = path.join(process.cwd(), "content", "albums");
const albums = fs
  .readdirSync(DIR)
  .filter((file) => !file.startsWith(".") && file.endsWith(".json"))
  .map((file) => JSON.parse(fs.readFileSync(path.join(DIR, file), "utf8")) as { slug: string; location: string; sport: string });

/** Eigennamen, die in beiden Sprachen gleich heissen. */
const SAME = new Set([
  "Arzachena", "Brest", "Cádiz", "Cremia", "Embrun", "Hautes-Alpes", "Lanzarote", "Portimão", "Algarve",
  "Portugal", "Sa Ràpita", "Mallorca", "Sferracavallo", "Palermo", "Graubünden",
]);

describe("Ort und Sport der Alben", () => {
  test("jeder Ortsteil ist übersetzt oder ein bekannter Eigenname", () => {
    assert.ok(albums.length > 0);
    for (const { slug, location } of albums) {
      for (const part of location.split(", ")) assert.ok(part in PLACE_EN || SAME.has(part), `${slug}: ${part}`);
    }
  });

  test("Englisch übersetzt, Deutsch unverändert", () => {
    assert.equal(albumPlace("Silvaplanersee, Graubünden, Schweiz", "en"), "Lake Silvaplana, Graubünden, Switzerland");
    assert.equal(albumPlace("Lanzarote, Spanien", "de"), "Lanzarote, Spanien");
  });

  test("iQFOiL steht überall richtig geschrieben", () => {
    for (const { sport } of albums) assert.doesNotMatch(albumSport(sport), /IQFoil|IQFOIL|Iqfoil/);
  });
});
