/**
 * Regeltests zur Auffindbarkeit (seit 23.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";

import { metaDescription } from "../src/lib/meta-description.ts";
import { ALL_VIDEO_PAGES, PRIVATE_VIDEO_SLUGS, VIDEO_PAGES, toSeconds } from "../src/lib/videos.ts";

const ROOT = process.cwd();
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");
const SITE = read("src/lib/site.ts");

describe("Meta-Beschreibung", () => {
  test("ein Punkt in einer Adresse beendet keinen Satz", () => {
    const text =
      "Privacy Policy for www.devinhauser.com — how Devin Hauser collects, uses and protects visitor data, including Google Analytics, cookies, contact channels and the Partner Portal, in detail.";
    const out = metaDescription(text);
    assert.ok(out.startsWith("Privacy Policy for www.devinhauser.com"), out);
    assert.ok(out.length <= 160);
  });

  test("eine Ordnungszahl beendet keinen Satz", () => {
    const text = `${"Wort ".repeat(18)}vom 19. bis 24. August auf dem See, mit vielen Booten und noch mehr Wind als am Vortag erwartet.`;
    assert.doesNotMatch(metaDescription(text), /\d{1,2}\.$/);
  });

  test("kurze Texte bleiben unverändert, lange enden am Satz", () => {
    assert.equal(metaDescription("Kurz und gut."), "Kurz und gut.");
    const satz = "Dieser erste Satz ist lang genug, um allein als Beschreibung der Seite zu stehen, ja.";
    assert.equal(metaDescription(`${satz} ${"Rest ".repeat(40)}`), satz);
  });
});

describe("Startseite in den Suchergebnissen", () => {
  test("Titel höchstens 60, Beschreibung höchstens 160 Zeichen, mit Name und Windsurfer", () => {
    const block = (name: string) => SITE.match(new RegExp(`${name}[^=]*= \\{([\\s\\S]*?)\\n\\};`))?.[1] ?? "";
    const werte = (name: string) => [...block(name).matchAll(/^\s+(?:de|en): "(.*)",$/gm)].map((m) => m[1]);
    const titel = werte("SITE_TITLE");
    const texte = werte("SITE_DESCRIPTION");
    assert.equal(titel.length, 2);
    assert.equal(texte.length, 2);
    for (const t of titel) assert.ok(t.length <= 60 && /^Devin Hauser/.test(t) && /Windsurfer/.test(t), `${t.length} ${t}`);
    for (const t of texte) assert.ok(t.length <= 160 && /Devin Hauser/.test(t), `${t.length} ${t}`);
  });
});

describe("Profile, Videos, interne Links", () => {
  test("sameAs nennt keine Seite mit Wohngemeinde oder Geburtsdatum", () => {
    assert.match(SITE, /sameAs: \[\.\.\.SOCIAL_PROFILES, LINKEDIN_PROFILE, \.\.\.ATHLETE_PROFILES\]/);
    assert.doesNotMatch(SITE, /sporthilfe\.ch/);
  });

  test("eingebettete Videos: gültige Daten und lokales Vorschaubild", () => {
    for (const v of ALL_VIDEO_PAGES.map((p) => p.video)) {
      assert.match(v.id, /^[\w-]{11}$/);
      const [min, s] = v.duration.split(":").map(Number);
      assert.equal(v.isoDuration, `PT${min}M${s}S`);
      assert.ok(!Number.isNaN(Date.parse(v.uploadDate)));
      assert.ok(fs.existsSync(path.join(ROOT, "public", v.poster.src)), v.poster.src);
    }
  });

  // Seitenkopf und Sitemap müssen dieselbe Standardfassung nennen, sonst widersprechen sie sich.
  test("x-default zeigt in Seitenkopf und Sitemap auf die englische Fassung", () => {
    assert.match(read("src/lib/i18n.ts"), /"x-default": localizedPath\(canonicalPath, "en"\)/);
    assert.match(read("src/app/sitemap.ts"), /"x-default": `\$\{SITE_URL\}\$\{localizedPath\(path, "en"\)\}`/);
  });

  // Google empfiehlt beim Autor Name und Adresse und verlangt bei creator und ProfilePage einen Namen.
  test("Autor, Herausgeber und Video-Creator stehen mit Name und Adresse im Markup", () => {
    const files = ["src/lib/pumpfoil-jsonld.ts", "src/app/(de)/iqfoil/page.tsx", "src/app/(en)/en/iqfoil/page.tsx", "src/views/FoilGlossaryView.tsx", "src/views/FoilRacingView.tsx"];
    for (const file of files) assert.match(read(file), /author: personRef\((lang|LANG)\)/, file);
    assert.match(SITE, /creator: personRef\(lang\)/);
    assert.match(read("src/views/HomeView.tsx"), /mainEntity: personRef\(lang\)/);
    assert.match(SITE, /export function personRef\(lang: Lang\) \{\s*return \{\s*"@type": "Person",\s*"@id": `\$\{SITE_URL\}\/#person`,\s*name: SITE_NAME,\s*url: /);
  });

  test("iQFOiL-Seiten: Beschreibung passt in die Suchergebnisse, Schweiz-Abschnitt vorhanden", () => {
    for (const [file, id] of [["De", "schweiz"], ["En", "switzerland"]]) {
      const src = read(`src/views/iqfoil/Iqfoil${file}.tsx`);
      const d = src.match(/_DESCRIPTION =\s*"(.*?)"/)?.[1] ?? "";
      assert.ok(d.length >= 120 && d.length <= 160, `${file} ${d.length}`);
      assert.ok(src.includes(`id="${id}"`));
    }
  });
});

describe("Videoseiten", () => {
  test("Adressen, Titel und Beschreibungen sind eindeutig und passen in die Suchergebnisse", () => {
    const titel = new Set<string>();
    for (const { slug, text, video } of ALL_VIDEO_PAGES) {
      assert.match(slug, /^[a-z0-9-]+$/);
      for (const lang of ["de", "en"] as const) {
        const t = text[lang];
        assert.ok(`${t.title} | Devin Hauser`.length <= 60, `${slug} ${lang}: ${t.title}`);
        assert.ok(t.meta.length >= 110 && t.meta.length <= 160, `${slug} ${lang}: ${t.meta.length}`);
        titel.add(t.title);
        for (const step of t.steps) assert.ok(toSeconds(step.at) < toSeconds(video.duration), `${slug} ${step.at}`);
        assert.doesNotMatch(JSON.stringify(t), /ß/);
      }
      assert.deepEqual(text.de.steps.map((s) => s.at), text.en.steps.map((s) => s.at));
    }
    assert.equal(titel.size, ALL_VIDEO_PAGES.length * 2);
    assert.equal(new Set(ALL_VIDEO_PAGES.map((p) => p.slug)).size, ALL_VIDEO_PAGES.length);
  });

  test("private Videos stehen nirgends, ihre Adresse leitet vorübergehend weiter", () => {
    const config = read("next.config.mjs");
    for (const { slug, guide } of ALL_VIDEO_PAGES) {
      const isPrivate = PRIVATE_VIDEO_SLUGS.includes(slug);
      assert.equal(VIDEO_PAGES.some((p) => p.slug === slug), !isPrivate, slug);
      for (const prefix of ["", "/en"]) {
        const rule = `{ source: "${prefix}/videos/${slug}", destination: "${prefix}${guide}", permanent: false }`;
        assert.equal(config.includes(rule), isPrivate, `${prefix}/videos/${slug}`);
      }
    }
    for (const slug of PRIVATE_VIDEO_SLUGS) assert.ok(ALL_VIDEO_PAGES.some((p) => p.slug === slug), slug);
  });
});
