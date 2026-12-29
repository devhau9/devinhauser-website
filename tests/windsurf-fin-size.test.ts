/**
 * Regeltests der Seite /windsurfing/fin-size (seit 30.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

import { IQFOIL_EQUIPMENT_TEXT } from "../src/lib/iqfoil-equipment.ts";
import { FIN_BOARDS, FIN_CHARTS, FIN_POWERS, FIN_RULE, FIN_SIZE_TEXT, FIN_WEIGHT, finSizes, formatFin, sailFits } from "../src/lib/windsurf-fin-size.ts";

const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");
const { de, en } = FIN_SIZE_TEXT;
const plain = (text: string) => text.replace(/\u2060/g, "").replace(/\u00a0/g, " ");

test("Finnenrechner: geprüfte Beispiele", () => {
  const cases: [...Parameters<typeof finSizes>, string, string][] = [
    ["freeride", 7, 75, 80, "fits", "39–43", "30–36"],
    ["freeride", 7, 75, 80, "less", "41–45", "32–38"],
    ["freeride", 7, 75, 80, "more", "37–41", "29–35"],
    ["freeride", 6.2, 65, 70, "fits", "32–36", "25–30"],
    ["freeride", 9.5, 85, 110, "less", "51–55", "40–48"],
    ["freeride", 5, 60, 50, "more", "24–28", "20–23"],
    ["slalom", 7, 70, 80, "fits", "36–40", "30–34"],
    ["slalom", 7.8, 70, 90, "fits", "38–42", "32–36"],
    ["slalom", 9.4, 85, 95, "fits", "47–51", "39–44"],
    ["freemove", 5.4, 60, 65, "fits", "26–30", "22–25"],
    ["freemove", 5.5, 62, 80, "fits", "28–32", "24–27"],
    ["freemove", 7.7, 70, 110, "less", "39–43", "33–37"],
    ["freemove", 4.7, 58, 60, "fits", "23–27", "20–23"],
    ["freemove", 4.7, 58, 60, "more", "21–25", "19–21"],
    ["wave", 4.7, 55, 80, "fits", "20–24", "18–22"],
    ["wave", 4.2, 55, 70, "fits", "18–22", "17–20"],
    ["wave", 3.3, 55, 50, "more", "16–20", "15–18"],
    ["wave", 3.7, 55, 60, "fits", "16–20", "15–18"],
    ["wave", 3.7, 55, 60, "less", "17–21", "16–19"],
    ["wave", 5.8, 55, 100, "more", "23–27", "21–25"],
  ];
  for (const [board, sail, width, kg, power, fin, weed] of cases) {
    const result = finSizes(board, sail, width, kg, power);
    assert.deepEqual([plain(formatFin(result.fin)), plain(formatFin(result.weed))], [fin, weed], `${board} ${sail} ${width} ${kg} ${power}`);
  }
});

test("Mehr Segel, Breite oder Gewicht gibt nie eine kürzere Finne, zu viel Zug nie eine längere", () => {
  const steps = ([from, to]: readonly [number, number], step: number) => Array.from({ length: Math.round((to - from) / step) + 1 }, (_, i) => from + i * step);
  for (const board of FIN_BOARDS) {
    const { sails, widths } = FIN_RULE[board];
    for (const sail of steps(sails, 0.5)) {
      for (const width of steps(widths, 5)) {
        for (const kg of steps([FIN_WEIGHT.min, FIN_WEIGHT.max], 10)) {
          const [less, fits, more] = FIN_POWERS.map((power) => finSizes(board, sail, width, kg, power));
          for (const { fin, weed } of [less, fits, more]) {
            assert.equal(fin[1] - fin[0], 4);
            assert.ok(weed[0] < weed[1] && weed[0] <= fin[0] && weed[1] <= fin[1], `${board} ${sail} ${width} ${kg}`);
          }
          assert.ok(less.fin[0] >= fits.fin[0] && fits.fin[0] >= more.fin[0]);
          // Ohne Wirkung bleibt der Zug nur am Rand der Tafeln, dort steht im Rechner der Hinweis `limit`.
          if (less.fin[0] === fits.fin[0]) assert.equal(fits.fin[1], FIN_RULE[board].mids[1] + 2);
          if (more.fin[0] === fits.fin[0]) assert.equal(fits.fin[0], FIN_RULE[board].mids[0] - 2);
          for (const [a, b, c] of [[sail + 0.5, width, kg], [sail, width + 5, kg], [sail, width, kg + 10]]) assert.ok(finSizes(board, a, b, c, "fits").fin[0] >= fits.fin[0]);
        }
      }
    }
  }
});

test("Tabellen, Formeln und Text nennen dieselben Zahlen wie der Rechner", () => {
  for (const [index, { sails, columns }] of FIN_CHARTS.entries()) {
    const [deRows, enRows] = [de, en].map((t) => t.sections[index].table!.rows.map((row) => row.map(plain)));
    assert.deepEqual(deRows.map((row) => row.slice(1)), enRows.map((row) => row.slice(1)));
    for (const [r, sail] of sails.entries()) {
      for (const [c, { board, width }] of columns.entries()) {
        const expected = sailFits(board, sail, width) ? `${plain(formatFin(finSizes(board, sail, width, 80, "fits").fin))} cm` : "–";
        assert.equal(deRows[r][c + 1], expected, `${sail} ${board} ${width}`);
      }
    }
  }
  const [freeride, slalom] = [finSizes("freeride", 7, 75, 80, "fits").fin, finSizes("slalom", 7, 70, 80, "fits").fin];
  for (const text of [de.lead, de.faq[0].a]) assert.ok(text.includes(`${freeride[0]} bis ${freeride[1]} cm`), text);
  for (const text of [en.lead, en.faq[0].a]) assert.ok(text.includes(`${freeride[0]} to ${freeride[1]} cm`), text);
  assert.ok(de.faq[0].a.includes(`${slalom[0]} bis ${slalom[1]} cm`));
  assert.ok(en.faq[0].a.includes(`${slalom[0]} to ${slalom[1]} cm`));

  const n = (value: number, comma: boolean) => (comma ? String(value).replace(".", ",") : String(value));
  for (const [t, comma] of [[de, true], [en, false]] as const) {
    const formulas = t.sections[3].points!.slice(0, 4).map(([, text]) => plain(text));
    for (const [i, board] of (["freeride", "slalom", "freemove"] as const).entries()) {
      const { sail, width, base } = FIN_RULE[board];
      assert.equal(formulas[i], `${n(sail, comma)} × S + ${n(width, comma)} × B − ${n(-base, comma)}`);
    }
    assert.equal(formulas[3], `${n(FIN_RULE.wave.sail, comma)} × S + ${FIN_RULE.wave.base}`);
  }
});

test("Striche in den Tabellen und Hinweis im Rechner: Segel, die kaum zur Boardbreite passen", () => {
  // x = Länge, - = Strich, eine Zeichenkette je Spalte.
  const expected = [["xxxxx---", "xxxxxxxx", "--xxxxxx"], ["xxxx--", "-xxxx-", "--xxxx"], ["-xxxxx-", "--xxxxx", "xxxxx--"]];
  for (const [index, { sails, columns }] of FIN_CHARTS.entries()) {
    assert.deepEqual(columns.map(({ board, width }) => sails.map((sail) => (sailFits(board, sail, width) ? "x" : "-")).join("")), expected[index]);
  }
  for (const board of FIN_BOARDS) assert.ok(sailFits(board, FIN_RULE[board].start.sail, FIN_RULE[board].start.width), `Startwerte ${board}`);
  assert.ok(!sailFits("freeride", 9.5, 60) && !sailFits("slalom", 5, 93));
  assert.match(read("src/components/windsurfing/FinSizeCalculator.tsx"), /!sailFits\(board, sail, width\) \? <p[^>]*>\{t\.unfit\}/);
});

test("Gegenprobe mit der Slalomtafel 2026 von JP: im Schnitt unter 1 cm, höchstens 3 cm daneben", () => {
  const chart: [width: number, fin: number, from: number, to: number][] = [
    [62.5, 32, 5.3, 5.6], [62.5, 34, 5.6, 7.4], [67, 34, 5.6, 6.5], [67, 36, 6.5, 7.4], [67, 38, 8.2, 8.2], [72, 38, 6.5, 7.4], [72, 40, 7.4, 8.2], [72, 42, 8.2, 8.2],
    [76, 40, 6.5, 8.2], [76, 42, 7.4, 8.2], [76, 44, 8.2, 8.7], [85, 42, 7.4, 8.2], [85, 44, 8.2, 9], [85, 46, 8.2, 9],
  ];
  const { sail: perSail, width: perCm, base } = FIN_RULE.slalom;
  const off: number[] = [];
  for (const width of new Set(chart.map(([w]) => w))) {
    for (let tenth = 53; tenth <= 90; tenth++) {
      const fins = chart.filter(([w, , from, to]) => w === width && tenth >= Math.round(from * 10) && tenth <= Math.round(to * 10)).map(([, fin]) => fin);
      if (fins.length) off.push(Math.min(...fins.map((fin) => Math.abs((perSail * tenth) / 10 + perCm * width + base - fin))));
    }
  }
  const mean = off.reduce((sum, value) => sum + value, 0) / off.length;
  assert.ok(off.length > 80 && mean > 0.6 && mean < 1, String(mean));
  assert.ok(Math.max(...off) > 2.5 && Math.max(...off) <= 3, String(Math.max(...off)));
  assert.match(JSON.stringify(de), /im Schnitt knapp 1 cm daneben, höchstens 3 cm/);
  assert.match(JSON.stringify(en), /just under 1 cm off on average and 3 cm at most/);
});

test("iQFOiL: gleiche Finnen wie auf der Material-Seite", () => {
  const rows = IQFOIL_EQUIPMENT_TEXT.de.sections[0].table!.rows;
  const [men, women] = ["Finne Männer (cm)", "Finne Frauen (cm)"].map((part) => rows.find(([name]) => name === part)!);
  assert.deepEqual([men.slice(1), women.slice(1)], [["56", "56", "68"], ["56", "56", "66"]]);
  assert.match(JSON.stringify(de.sections), /68 cm für Männer und 66 cm für Frauen vor\. In der U17 und U19 sind es 56 cm für alle/);
  assert.match(JSON.stringify(en.sections), /68 cm for men and 66 cm for women\. In the U17 and U19 it is 56 cm for everyone/);
});

test("Titel, Beschreibung und Sprache passen", () => {
  for (const t of [de, en]) {
    assert.ok(`${t.title} | Devin Hauser`.length <= 60, t.title);
    assert.ok(t.description.length >= 120 && t.description.length <= 160, String(t.description.length));
    assert.doesNotMatch(JSON.stringify(t), /CHF|€|2028|Los Angeles/);
  }
  assert.doesNotMatch(JSON.stringify(de), /ß/);
  assert.equal(de.sections.length, en.sections.length);
  assert.equal(de.faq.length, en.faq.length);
  // Gleiche Quellen in gleicher Reihenfolge, auf Englisch wenn möglich in der englischen Fassung.
  const hosts = (t: typeof de) => t.sources.map(({ href }) => new URL(href).host);
  assert.deepEqual(hosts(de), hosts(en));
  assert.doesNotMatch(JSON.stringify(en.sources), /\/windsurfen\/|in German|in French/);
  for (const [, kg, lb] of JSON.stringify(en).matchAll(/(\d+) kg \((\d+) lb\)/g)) assert.equal(Number(lb), Math.round(Number(kg) * 2.20462), `${kg} kg`);
});

test("Routen, Sitemap und Nachbarseiten stimmen", () => {
  for (const [dir, lang] of [["(de)", "de"], ["(en)/en", "en"]]) assert.match(read(`src/app/${dir}/windsurfing/fin-size/page.tsx`), new RegExp(`lang="${lang}"`));
  assert.match(read("src/app/sitemap.ts"), /path: FIN_SIZE_PATH, lastModified: FIN_SIZE_UPDATED/);
  for (const file of ["windsurf-planing", "windsurf-sail-size", "windsurf-board-size"]) assert.equal(read(`src/lib/${file}.ts`).match(/\]\(\/windsurfing\/fin-size\)/g)?.length, 2, file);
  for (const file of ["WindsurfingView", "PlaningView", "SailSizeView", "BoardSizeView"]) assert.match(read(`src/views/${file}.tsx`), /href: FIN_SIZE_PATH/, file);
});
