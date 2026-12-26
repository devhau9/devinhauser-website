/**
 * Regeltests der Kursseite /pumpfoil/kurse (Vorschau, seit 26.12.2026).
 * Ausführen aus dem Repository-Wurzelverzeichnis: `npm test`
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

import { COURSES_TEXT, coursePreviewEnabled, coursesMailto } from "../src/lib/pumpfoil-courses.ts";

const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), "utf8");
const { de, en } = COURSES_TEXT;

test("Vorschau: ohne Schalter 404, noindex, nirgends verlinkt", () => {
  assert.equal(coursePreviewEnabled(), process.env.COURSE_PREVIEW === "1");
  for (const dir of ["(de)", "(en)/en"]) assert.match(read(`src/app/${dir}/pumpfoil/kurse/page.tsx`), /if \(!coursePreviewEnabled\(\)\) notFound\(\);/);
  assert.match(read("src/views/PumpfoilCoursesView.tsx"), /noindex: true/);
  for (const file of ["src/app/sitemap.ts", "src/components/Footer.tsx", "src/views/pumpfoil/PumpfoilDe.tsx", "src/views/pumpfoil/PumpfoilEn.tsx"]) assert.doesNotMatch(read(file), /COURSES_PATH|pumpfoil\/kurse/, file);
});

test("kein Preis, kein Ort, keine Qualifikation, kein Kurs-Markup", () => {
  for (const t of [de, en]) {
    const text = JSON.stringify(t);
    assert.doesNotMatch(text, /CHF|Fr\.|€|Zürichsee|Zugersee|Silvaplana|Lake Zurich|Lake Zug/);
    assert.doesNotMatch(text, /zertifiziert|diplomiert|certified|qualified|garantiert|guarantee/i);
    assert.ok(t.status.some(([, value]) => /noch offen|not decided/.test(value)));
  }
  assert.doesNotMatch(read("src/views/PumpfoilCoursesView.tsx"), /"@type"|Offer\b.*schema/);
  assert.doesNotMatch(JSON.stringify(de), /ß/);
});

test("Titel, Beschreibung und Sprachen passen, E-Mail ist vorausgefüllt", () => {
  for (const t of [de, en]) {
    assert.ok(`${t.title} | Devin Hauser`.length <= 60, t.title);
    assert.ok(t.description.length >= 120 && t.description.length <= 160, String(t.description.length));
  }
  for (const key of ["status", "offers", "flow", "levels", "need", "safety", "faq", "join"] as const) assert.equal(de[key].length, en[key].length, key);
  assert.equal(de.mail.body.length, en.mail.body.length);
  assert.match(coursesMailto("a@b.ch", "de"), /^mailto:a@b\.ch\?subject=Interesse%20an%20Pumpfoil-Kursen/);
});
