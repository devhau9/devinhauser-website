/** Regeltests der Regattaberichte in den Alben (src/lib/album-reports.ts). */
import assert from "node:assert/strict";
import { describe, test } from "node:test";

import { ALBUM_REPORTS } from "../src/lib/album-reports.ts";
import { getAllAlbums } from "../src/lib/albums.ts";
import { NOT_A_REGATTA } from "../src/lib/results.ts";

describe("Regattaberichte", () => {
  test("gehören zu einem Album, das eine Regatta zeigt", () => {
    const slugs = getAllAlbums().map(({ slug }) => slug);
    for (const slug of Object.keys(ALBUM_REPORTS)) {
      assert.ok(slugs.includes(slug), slug);
      assert.ok(!NOT_A_REGATTA.includes(slug), slug);
    }
  });

  test("DE und EN gleich aufgebaut, mit Quelle, ohne Eszett und Olympiajahr", () => {
    for (const [slug, report] of Object.entries(ALBUM_REPORTS)) {
      assert.equal(report.de.facts.length, report.en.facts.length, slug);
      assert.equal(report.de.text.length, report.en.text.length, slug);
      assert.ok(report.sources.length > 0, slug);
      for (const { href } of report.sources) assert.match(href, /^https:\/\//, slug);
      assert.doesNotMatch(JSON.stringify(report), /ß|2028|Puck/i, slug);
      const numbers = (lang: "de" | "en") => (JSON.stringify(report[lang]).replace(/(\d),(\d{3})/g, "$1$2").match(/\b\d{2,4}\b/g) ?? []).filter((n) => Number(n) > 31).sort();
      assert.deepEqual(numbers("de"), numbers("en"), slug);
    }
  });

  test("Regatten tragen ihren offiziellen Namen", () => {
    const title = (slug: string) => getAllAlbums().find((a) => a.slug === slug)?.title.de ?? "";
    assert.equal(title("lanzarote-2026"), "Lanzarote International iQFOiL Games 2026");
    assert.equal(title("portimao-2025"), "iQFOiL U23 Worlds Portimão 2025");
  });
});
