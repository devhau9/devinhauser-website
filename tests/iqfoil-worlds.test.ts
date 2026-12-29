/**
 * Regeltests der WM-Seite /iqfoil/world-championship (seit 29.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

import { IQFOIL_CALENDAR_TEXT } from "../src/lib/iqfoil-calendar.ts";
import { IQFOIL_RULES_TEXT } from "../src/lib/iqfoil-rules.ts";
import { IQFOIL_WORLDS_TEXT } from "../src/lib/iqfoil-worlds.ts";

const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");
const { de, en } = IQFOIL_WORLDS_TEXT;

/** «letzter Start bis etwa 17 Uhr», «from 11:00» → 17, 11; ohne Uhrzeit → null. */
const hour = (text: string) => {
  const match = text.match(/(\d{1,2})(?::00| Uhr)/);
  return match ? Number(match[1]) : null;
};

test("Zeiten: Schweiz ist vier, UK drei Stunden später als Fortaleza", () => {
  for (const [t, shift, plus] of [[de, 4, "plus 4 Stunden"], [en, 3, "plus 3 hours"]] as const) {
    const rows = t.sections[0].table!.rows;
    let checked = 0;
    for (const [date, , there, here] of rows) {
      const from = hour(there);
      if (from === null) {
        assert.equal(here, plus, date);
        continue;
      }
      assert.equal(hour(here), from + shift, date);
      checked += 1;
    }
    assert.equal(checked, rows.length - 1);
  }
  // Erster Renntag: 11 Uhr dort. Einleitung, Tabelle und Fragen rechnen gleich.
  assert.match(de.lead, /vor 15 Uhr Schweizer Zeit/);
  assert.match(en.lead, /before 14:00 UK time/);
  assert.match(JSON.stringify(de.faq), /11 Uhr dort ist 15 Uhr hier/);
  assert.match(JSON.stringify(en.faq), /11:00 there is 14:00 in the UK and 15:00 in Switzerland/);
});

test("Renntage stehen auf WM-Seite, Kalender und Regelseite gleich", () => {
  for (const t of [de, IQFOIL_CALENDAR_TEXT.de]) assert.match(t.lead, /17\. bis 22\. Januar/);
  for (const t of [en, IQFOIL_CALENDAR_TEXT.en]) assert.match(t.lead, /17 to 22 January/);
  assert.match(JSON.stringify(IQFOIL_RULES_TEXT.de), /WM ist vom 17\. bis 22\. Januar 2027/);
  assert.match(JSON.stringify(IQFOIL_RULES_TEXT.en), /from 17 to 22 January 2027/);
  assert.equal(IQFOIL_CALENDAR_TEXT.de.sections[0].table!.rows[0][0], "17.–22. Januar");
  // 40 Prozent gilt nur je Wettbewerb in Fortaleza, nicht für alle Olympiaplätze.
  assert.doesNotMatch(JSON.stringify(IQFOIL_RULES_TEXT), /40 (?:Prozent|per\s?cent)/);
});

test("Olympiaplätze: die ersten im iQFOiL, nicht die ersten überhaupt", () => {
  // An den Asienspielen im Oktober 2026 gab es schon Plätze, auch im Segeln.
  assert.match(JSON.stringify(de), /im iQFOiL die ersten Startplätze/);
  assert.match(JSON.stringify(en), /The first iQFOiL places/);
  assert.match(JSON.stringify(IQFOIL_RULES_TEXT.de), /die ersten iQFOiL-Startplätze/);
  assert.match(JSON.stringify(IQFOIL_RULES_TEXT.en), /The first iQFOiL places/);
  for (const t of [IQFOIL_WORLDS_TEXT, IQFOIL_CALENDAR_TEXT, IQFOIL_RULES_TEXT]) assert.doesNotMatch(JSON.stringify(t), /la-?28/i);
});

test("Direkte Links sind offiziell und in beiden Sprachen gleich", () => {
  assert.deepEqual(de.links.items.map((i) => i.href), en.links.items.map((i) => i.href));
  assert.equal(new Set(de.links.items.map((i) => i.href)).size, de.links.items.length);
  for (const { href } of de.links.items) {
    assert.match(href, /^https:\/\/(?:fortaleza2027\.sailing\.org|www\.youtube\.com\/@(?:WorldSailingTV|iqfoilclass))\//);
  }
});

test("Seite behauptet nichts über Devins Start und nennt keine anderen Schweizer Namen", () => {
  for (const t of [de, en]) assert.doesNotMatch(JSON.stringify(t), /Devin|Hauser|Pol(?:en|and)|Puck/);
  const swiss = de.sections.flatMap((s) => s.points ?? []).find(([title]) => title === "Schweiz");
  assert.equal(swiss?.[1], "Vier Männer und eine Frau sind gemeldet. Die Namen findest du auf den offiziellen Startlisten. Die Links dazu stehen oben auf dieser Seite.");
});

test("Titel und Beschreibung passen, DE und EN parallel, kein Olympiajahr", () => {
  for (const t of [de, en]) {
    assert.ok(`${t.title} | Devin Hauser`.length <= 60, t.title);
    assert.ok(t.description.length >= 120 && t.description.length <= 160, String(t.description.length));
    assert.doesNotMatch(JSON.stringify(t), /CHF|€|2028|Los Angeles/i);
  }
  assert.doesNotMatch(JSON.stringify(de), /ß/);
  assert.equal(de.faq.length, en.faq.length);
  assert.deepEqual(de.sources.map((s) => s.href), en.sources.map((s) => s.href));
  const shape = (t: typeof de) => t.sections.map((s) => [s.texts.length, s.table?.rows.length ?? 0, s.points?.length ?? 0]);
  assert.deepEqual(shape(de), shape(en));
});

test("Routen, Sitemap und Nachbarseiten kennen die Seite", () => {
  for (const [dir, lang] of [["(de)", "de"], ["(en)/en", "en"]]) assert.match(read(`src/app/${dir}/iqfoil/world-championship/page.tsx`), new RegExp(`lang="${lang}"`));
  assert.match(read("src/app/sitemap.ts"), /path: IQFOIL_WORLDS_PATH, lastModified: IQFOIL_WORLDS_UPDATED/);
  for (const file of ["views/IqfoilCalendarView", "views/IqfoilRulesView", "views/iqfoil/IqfoilDe", "views/iqfoil/IqfoilEn"]) assert.match(read(`src/${file}.tsx`), /IQFOIL_WORLDS_PATH/, file);
  // Google erlaubt Event-Markup nur für Anlässe, die alle buchen können.
  assert.doesNotMatch(read("src/views/IqfoilWorldsView.tsx"), /SportsEvent|"@type": "Event"/);
});
