/**
 * Regeltests des iQFOiL-Kalenders /iqfoil/calendar (seit 25.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

import { IQFOIL_CALENDAR_TEXT } from "../src/lib/iqfoil-calendar.ts";

const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");
const { de, en } = IQFOIL_CALENDAR_TEXT;

const MONTHS = {
  de: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
};

/** «26. März–3. April» und «26 March–3 April» → [3.26, 4.03]; offene Termine → null. */
function range(text: string, lang: "de" | "en"): [number, number] | null {
  const parts = text.split("–").map((part) => ({
    day: Number(part.match(/\d+/)?.[0]),
    month: MONTHS[lang].findIndex((name) => part.includes(name)) + 1,
  }));
  if (parts.length !== 2) return null;
  const [a, b] = parts;
  return [(a.month || b.month) + a.day / 100, b.month + b.day / 100];
}

test("DE und EN nennen dieselben Termine, in zeitlicher Reihenfolge", () => {
  de.sections.forEach((section, index) => {
    if (!section.table) return;
    const d = section.table.rows.map(([date]) => range(date, "de"));
    const e = en.sections[index].table!.rows.map(([date]) => range(date, "en"));
    assert.deepEqual(d, e);
    const dated = d.filter((r) => r !== null);
    for (const [from, to] of dated) assert.ok(from >= 1 && from < to, `${from}–${to}`);
    assert.deepEqual(dated.map(([from]) => from), dated.map(([from]) => from).sort((x, y) => x - y));
    // Erste Spalte dient als React-Key.
    assert.equal(new Set(section.table.rows.map(([date]) => date)).size, section.table.rows.length);
    const tbc = (rows: string[][], word: string) => rows.map((row) => row[1].includes(word));
    assert.deepEqual(tbc(section.table.rows, "provisorisch"), tbc(en.sections[index].table!.rows, "provisional"));
  });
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
  for (const [dir, lang] of [["(de)", "de"], ["(en)/en", "en"]]) assert.match(read(`src/app/${dir}/iqfoil/calendar/page.tsx`), new RegExp(`lang="${lang}"`));
  assert.match(read("src/app/sitemap.ts"), /path: IQFOIL_CALENDAR_PATH, lastModified: IQFOIL_CALENDAR_UPDATED/);
  for (const file of ["components/Footer", "views/IqfoilRulesView", "views/WindfoilView", "views/SilvaplanaView", "views/LakeGardaView", "views/iqfoil/IqfoilDe", "views/iqfoil/IqfoilEn"]) assert.match(read(`src/${file}.tsx`), /IQFOIL_CALENDAR_PATH/, file);
});
