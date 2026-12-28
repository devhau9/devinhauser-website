import type { Lang } from "./i18n";

/**
 * Autorenangabe unter den Lernseiten (seit 28.12.2026). Nur Angaben, die schon
 * auf der Website stehen: Startseite «Über mich» und src/lib/results.ts. Der
 * Rang wird in tests/guide-links.test.ts gegen die Resultate geprüft. Kommt
 * ein besseres Resultat dazu, hier und dort anpassen.
 */
export const GUIDE_AUTHOR: Record<
  Lang,
  { heading: string; text: string; sources: string; contact: string; results: string; about: string; profile: string }
> = {
  de: {
    heading: "Wer das schreibt",
    text: "Devin Hauser, SUI 134. Ich stand mit sieben zum ersten Mal auf einem Windsurfbrett und fahre heute iQFOiL und Wingfoil, international in der U23- und der Senior-Kategorie. An der Schweizermeisterschaft Windsurfen 2026 wurde ich Dritter von 45 in der Overall-Wertung.",
    sources: "Die Quellen stehen unten auf der Seite. Stimmt etwas nicht mehr?",
    contact: "Schreib mir",
    results: "Resultate",
    about: "Über mich",
    profile: "Profil beim Swiss Sailing Team",
  },
  en: {
    heading: "Who writes this",
    text: "Devin Hauser, SUI 134. I was seven when I first stood on a windsurf board. Today I race iQFOiL and wingfoil, internationally in the U23 and senior fleets. At the 2026 Swiss Windsurfing Championship I finished 3rd of 45 overall.",
    sources: "The sources are listed at the bottom of the page. Is something out of date?",
    contact: "Write to me",
    results: "Results",
    about: "About me",
    profile: "Swiss Sailing Team profile (in German)",
  },
};
