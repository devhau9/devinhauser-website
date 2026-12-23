/**
 * Regeltests für den Partner-Nachtrag vom 12.10.2026 (Trockentech AG,
 * GHB Ground-Engineering AG) — und für die Unterstützer, die bewusst NOCH
 * NICHT auf der Website stehen (Logo oder Nennungsfreigabe fehlt).
 *
 * Grundlage: Originalmails, Vault «WEBSITE — PARTNER-NACHTRAG — 2026-10-12».
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */

import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";

const ROOT = process.cwd();
const SOURCE = fs.readFileSync(path.join(ROOT, "src/components/Partners.tsx"), "utf8");
const CODE = SOURCE.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");

// Wer ausdrücklich nicht genannt werden möchte, steht auch in diesem öffentlichen
// Test nicht im Klartext: Geprüft wird jedes Wort gegen den SHA-256 des
// kleingeschriebenen Namens.
const OHNE_NENNUNG = new Set([
  "8195f0dd302f467e2eaf10359028cebe55908db00b67f017e40c040192d4466c",
  "320fa17fcfe5a882f64b66283452d98a0fae616d959926cf159738fdf3f23d00",
]);

function nennungen(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^\p{L}\p{N}-]+/u)
    .filter((w) => OHNE_NENNUNG.has(crypto.createHash("sha256").update(w).digest("hex")));
}

function quelltexte(dir: string): string[] {
  return fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap((d) => {
    const rel = path.join(dir, d.name);
    if (d.isDirectory()) return quelltexte(rel);
    return /\.(tsx?|mjs|js|json|md|css)$/.test(d.name) ? [rel] : [];
  });
}

function entry(name: string): string {
  const start = CODE.indexOf(`name: "${name}"`);
  assert.ok(start > 0, `${name} fehlt`);
  const open = CODE.lastIndexOf("{", start);
  return CODE.slice(open, CODE.indexOf("}", start) + 1);
}

describe("Partner-Nachtrag 12.10.2026", () => {
  test("Trockentech AG: eigenes Logo, direkter offizieller Link, Alt-Text", () => {
    const e = entry("Trockentech AG");
    assert.match(e, /src: "\/logos\/trockentech\.png"/);
    assert.match(e, /href: "https:\/\/www\.trockentech\.ch"/);
    assert.match(e, /alt: "Trockentech AG logo"/);
  });

  test("GHB Ground-Engineering AG: Link auf ghb.swiss, nie auf die Casino-Domain", () => {
    const e = entry("GHB Ground-Engineering AG");
    assert.match(e, /href: "https:\/\/www\.ghb\.swiss"/);
    assert.match(e, /alt: "GHB Ground-Engineering AG logo"/);
    assert.doesNotMatch(SOURCE.replace(/\/\/.*$/gm, ""), /georges-bovier/);
  });

  test("keine Weiterleitungs-Links, keine Beträge, keine Sponsor-Bezeichnung", () => {
    // Nur Partnerdaten und Texte — Tailwind-Klassen wie «duration-200» zählen nicht.
    const data = CODE.slice(CODE.indexOf("const PARTNERS"), CODE.indexOf("const NOTE_PADDING"));
    assert.ok(data.length > 500, "Partnerdaten gefunden");
    assert.doesNotMatch(CODE, /google\.com\/url|[?&]q=http/);
    assert.doesNotMatch(data, /CHF|Franken|\b1['’]?000\b|\b500\b|\b300\b|\b200\b/);
    assert.doesNotMatch(CODE, /name: "[^"]*Sponsor/i);
  });

  test("Unterstützer ohne Nennungswunsch: nirgends in src/ und tests/, auch nicht in Kommentaren", () => {
    for (const file of quelltexte("src").concat(quelltexte("tests"))) {
      assert.deepEqual(nennungen(fs.readFileSync(path.join(ROOT, file), "utf8")), [], file);
    }
  });

  test("Gradmann und Komeo: Original-Logo, offizieller Link, Alt-Text (14.10.2026)", () => {
    const gradmann = entry("Unternehmensberatung Gradmann");
    assert.match(gradmann, /src: "\/logos\/gradmann\.png"/);
    assert.match(gradmann, /href: "https:\/\/www\.gradmann\.ch"/);
    assert.match(gradmann, /alt: "Unternehmensberatung Gradmann logo"/);
    const komeo = entry("Komeo AG");
    assert.match(komeo, /group: "equipment"/);
    assert.match(komeo, /src: "\/logos\/komeo\.png"/);
    assert.match(komeo, /href: "https:\/\/www\.komeo\.ch"/);
    assert.match(komeo, /alt: "Komeo AG logo"/);
  });

  test("Textkarten 13.10.2026: geprüfter Name, offizieller Link, kein Logo", () => {
    const expected: [string, string, string][] = [
      ["Business Solution Group AG", "sponsors", "https://www.bsgroup.ch"],
      ["KID Sanitär & Heizung GmbH", "sponsors", "https://www.kid-sanitaer.ch"],
      ["Swiss Foiling Federation", "network", "https://www.swiss-foiling.ch/"],
    ];
    for (const [name, group, href] of expected) {
      const e = entry(name);
      assert.match(e, /src: null/, name);
      assert.ok(e.includes(`group: "${group}"`), name);
      assert.ok(e.includes(`href: "${href}"`), name);
      assert.doesNotMatch(e, /alt:/, name);
    }
  });

  test("Fitnesspark nicht als Partner (Devin 17.10.2026), Logodatei entfernt", () => {
    assert.doesNotMatch(CODE, /Fitnesspark|fitnesspark/);
    assert.equal(fs.existsSync(path.join(ROOT, "public/logos/fitnesspark-migros.png")), false);
  });

  test("Swiss Olympic – Talent Card: Netzwerk, kein Sponsor, kein Preis", () => {
    const e = entry("Swiss Olympic – Talent Card");
    assert.match(e, /group: "network"/);
    assert.match(e, /src: "\/logos\/swiss-olympic\.svg"/);
    assert.match(e, /alt: "Swiss Olympic logo"/);
    assert.match(e, /note: \{ de: "Talent Card", en: "Talent Card" \}/);
    assert.doesNotMatch(e, /CHF|Fr\.|Abo|Sponsor/);
    const svg = fs.readFileSync(path.join(ROOT, "public/logos/swiss-olympic.svg"), "utf8");
    assert.doesNotMatch(svg, /<script|\son\w+=|foreignObject|href="http/i);
  });

  test("R. Meuli Elektro AG: Firmenlogo und Firmenlink, keine Person genannt", () => {
    const e = entry("R. Meuli Elektro AG");
    assert.match(e, /src: "\/logos\/meuli-elektro\.png"/);
    assert.match(e, /href: "https:\/\/www\.meulielektro\.ch"/);
    assert.match(e, /alt: "R\. Meuli Elektro AG logo"/);
    assert.doesNotMatch(CODE, /Schmidli|Siegrist/);
  });

  test("Steinauer Immobilien AG: Logo vom 15.10.2026, offizieller Link, Alt-Text", () => {
    const e = entry("Steinauer Immobilien AG");
    assert.match(e, /src: "\/logos\/steinauer-immobilien\.png"/);
    assert.match(e, /group: "sponsors"/);
    assert.match(e, /href: "https:\/\/www\.steinauer-immo\.ch"/);
    assert.match(e, /alt: "Steinauer Immobilien AG logo"/);
  });

  test("Micco und Arctic Plunge: eigenes Logo, offizieller Link, Alt-Text", () => {
    const micco = entry("Micco Fugen- und Bauabdichtungen GmbH");
    assert.match(micco, /src: "\/logos\/micco-fugen\.png"/);
    assert.match(micco, /href: "https:\/\/www\.micco-fugen\.ch"/);
    assert.match(micco, /alt: "Micco Fugen- und Bauabdichtungen GmbH logo"/);
    const arctic = entry("Arctic Plunge");
    assert.match(arctic, /src: "\/logos\/arctic-plunge\.svg"/);
    assert.match(arctic, /href: "https:\/\/www\.arcticplunge\.ch"/);
    const svg = fs.readFileSync(path.join(ROOT, "public/logos/arctic-plunge.svg"), "utf8");
    assert.doesNotMatch(svg, /<script|\son\w+=|foreignObject|href="http/i);
  });

  test("Künzle Druck AG: Original-SVG vom 23.10.2026, unverändert, ohne Skript", () => {
    const e = entry("Künzle Druck AG");
    assert.match(e, /src: "\/logos\/kuenzle-druck\.svg"/);
    assert.match(e, /group: "equipment"/);
    assert.match(e, /href: "https:\/\/www\.kuenzledruck\.ch"/);
    assert.match(e, /alt: "Künzle Druck AG logo"/);
    const bytes = fs.readFileSync(path.join(ROOT, "public/logos/kuenzle-druck.svg"));
    assert.equal(crypto.createHash("sha256").update(bytes).digest("hex"), "edd324b4ec311980313461ecd544f54ca3c064d1187b170cbacc00c2d3cd1357");
    assert.doesNotMatch(bytes.toString("utf8"), /<script|\son\w+=|foreignObject|href=/i);
  });

  test("P. Müller Consulting: Original-Logo vom 21.10.2026 statt Website-Zeichen", () => {
    const e = entry("P. Müller Consulting");
    assert.match(e, /src: "\/logos\/pmc-zuerich\.png"/);
    assert.match(e, /group: "sponsors"/);
    assert.match(e, /href: "https:\/\/pmc\.zuerich"/);
    assert.match(e, /alt: "P\. Müller Consulting \(PMC Zürich\) logo"/);
    assert.equal(fs.existsSync(path.join(ROOT, "public/logos/pm-consulting.svg")), false);
    const hash = crypto.createHash("sha256").update(fs.readFileSync(path.join(ROOT, "public/logos/pmc-zuerich.png"))).digest("hex");
    assert.equal(hash, "dac203c1d43f99aaee642b6547a257512f8cbdc23c6f45efc4ce4681c8416b1a");
  });

  test("Amore Mio GmbH: Original-Logo vom 26.10.2026, Sponsoren & Gönner, kein Betrag", () => {
    const e = entry("Amore Mio GmbH");
    assert.match(e, /src: "\/logos\/amore-mio\.png"/);
    assert.match(e, /group: "sponsors"/);
    assert.match(e, /href: "https:\/\/www\.amoremio\.ch"/);
    assert.match(e, /alt: "Amore Mio GmbH logo"/);
    const hash = crypto.createHash("sha256").update(fs.readFileSync(path.join(ROOT, "public/logos/amore-mio.png"))).digest("hex");
    assert.equal(hash, "7f0643a4b3aae9fbab1be5c29ea52e0fb5de3f421ff08e799463a9505a677409");
  });

  test("Betschart AG: Original-Logo vom 29.10.2026 ohne Adressblock, Link wie Mailsignatur", () => {
    const e = entry("Betschart AG");
    assert.match(e, /src: "\/logos\/betschart-ag\.png"/);
    assert.match(e, /group: "sponsors"/);
    assert.match(e, /href: "https:\/\/www\.spenglereibetschart\.ch"/);
    assert.match(e, /alt: "Betschart AG logo"/);
    const hash = crypto.createHash("sha256").update(fs.readFileSync(path.join(ROOT, "public/logos/betschart-ag.png"))).digest("hex");
    assert.equal(hash, "1608a5abd3cbd6e946d103aa92fa3461e034f8b09e4f4569994e51fc2636bae7");
  });

  test("Mäder Kräuter und M. Hartmann Gartenbau AG (20.12.2026): Logo, Sponsoren & Gönner, verlinkt", () => {
    const maeder = entry("Mäder Kräuter");
    assert.match(maeder, /group: "sponsors"/);
    assert.match(maeder, /src: "\/logos\/maeder-kraeuter\.svg"/);
    assert.match(maeder, /href: "https:\/\/www\.maeder-kraeuter\.ch\/"/);
    assert.match(maeder, /alt: "Mäder Kräuter logo"/);
    const svg = fs.readFileSync(path.join(ROOT, "public/logos/maeder-kraeuter.svg"));
    assert.equal(crypto.createHash("sha256").update(svg).digest("hex"), "e6087948907e7f6e3dfd864a90ee6534013d1d36a93d8c9926775ed6cb2d2262");
    assert.doesNotMatch(svg.toString("utf8"), /<script|\son\w+=|foreignObject|href=/i);

    const hartmann = entry("M. Hartmann Gartenbau AG");
    assert.match(hartmann, /group: "sponsors"/);
    assert.match(hartmann, /src: "\/logos\/hartmann-gartenbau\.png"/);
    assert.match(hartmann, /href: "https:\/\/www\.hartmann-gartenbau\.ch\/"/);
    assert.match(hartmann, /alt: "M\. Hartmann Gartenbau AG logo"/);
    const png = fs.readFileSync(path.join(ROOT, "public/logos/hartmann-gartenbau.png"));
    assert.equal(crypto.createHash("sha256").update(png).digest("hex"), "1d866ac419b60b21673a10acc01d6e36ca826ccbcddef2b213a8b91fe8111e03");

    // Beide Karten sind Links: die Karte rendert <a target="_blank" rel="noopener …"> für jeden Eintrag mit href.
    assert.match(CODE, /target="_blank"\s+rel="noopener noreferrer"/);
  });

  test("Agosti AG (21.12.2026): Logo aus PDF der Firma, Sponsoren & Gönner, verlinkt", () => {
    const agosti = entry("Agosti AG");
    assert.match(agosti, /group: "sponsors"/);
    assert.match(agosti, /src: "\/logos\/agosti\.png"/);
    assert.match(agosti, /href: "https:\/\/www\.agosti\.ch"/);
    assert.match(agosti, /alt: "Agosti AG Die Malermeister logo"/);
    const png = fs.readFileSync(path.join(ROOT, "public/logos/agosti.png"));
    assert.equal(crypto.createHash("sha256").update(png).digest("hex"), "435add1b807532fd7a2366f09c3f96de1543451ce679b9158c0aa0f366768a4b");
  });

  test("Salo Clean (23.12.2026): Original-Logo der Firma, Sponsoren & Gönner, verlinkt", () => {
    const salo = entry("Salo Clean");
    assert.match(salo, /group: "sponsors"/);
    assert.match(salo, /src: "\/logos\/salo-clean\.png"/);
    assert.match(salo, /href: "https:\/\/www\.salo-clean\.ch"/);
    assert.match(salo, /alt: "Salo Clean logo"/);
    const png = fs.readFileSync(path.join(ROOT, "public/logos/salo-clean.png"));
    assert.equal(crypto.createHash("sha256").update(png).digest("hex"), "166d227033517796240d2050577966766d0124022289617a6278b31a58e8a062");
  });

  test("Logodateien existieren und tragen keine EXIF-Daten", () => {
    for (const file of ["trockentech.png", "ghb-ground-engineering.png", "micco-fugen.png", "meuli-elektro.png", "gradmann.png", "komeo.png", "steinauer-immobilien.png", "pmc-zuerich.png", "amore-mio.png", "betschart-ag.png", "hartmann-gartenbau.png", "agosti.png", "salo-clean.png"]) {
      const bytes = fs.readFileSync(path.join(ROOT, "public/logos", file));
      assert.ok(bytes.length > 1000, file);
      assert.equal(bytes.includes(Buffer.from("Exif")), false, `${file}: EXIF`);
    }
  });
});
