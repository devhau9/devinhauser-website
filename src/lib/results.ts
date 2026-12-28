import type { Lang } from "./i18n";

/**
 * Resultate für die Startseite (Highlights) und die Seite /resultate.
 *
 * NUR hier pflegen. Neue Zeile nur mit offizieller Rangliste als Beleg, immer
 * in beiden Sprachen, immer mit der Feldgrösse der jeweiligen Wertung. Welche
 * Resultate öffentlich erscheinen, entscheidet Devin.
 */
// ─────────────────────────────────────────────────────────────────────────────
// FAKTENKORREKTUR 22.08.2026 — GEGEN DEN KANONISCHEN FACT FREEZE
// ─────────────────────────────────────────────────────────────────────────────
// Massgeblich ist "10 Public Website Fact Freeze.md" im REVIEW-Ordner, nicht
// eine Herleitung im Code. Regel dieses Gates: Eine Zahl gilt NICHT als
// belegt, weil sie sich aus einer Liste zusammenzaehlen laesst.
//
// ENTFERNT — Resultatzeilen:
//   Wingfoil-WM 2020, 5.        2020 fand keine Wingfoil-WM statt.
//   Wingfoil-WM 2021 U16, 5.    war eine EM, ohne veroeffentlichte Platzierung.
//   Wingfoil-EM 2024 U19, 6.    Ort und Teilnehmerzahl in der Masterliste
//                               als "ZU PRUEFEN" gefuehrt, kein Haekchen in
//                               der Verifikationstabelle. Gleiche Gruppe wie
//                               die beiden Zeilen darueber.
//
// ENTFERNT — der komplette Kennzahlenblock:
//   "5 WM-Teilnahmen" · "2 WM-Top-5" · "7 EM-Teilnahmen"
//   · "6+ Nationale Podestplaetze"
//   Alle vier sind Zusammenzaehlungen. Der Vault haelt ausdruecklich fest,
//   dass die aggregierten Zahlen der Website "nirgends hergeleitet" sind.
//   Es wurde KEIN Ersatzwert eingesetzt — auch nicht die rechnerisch
//   naheliegenden 3 oder 6. Lieber keine Zahl als eine ungepruefte.
//
// KORRIGIERT:
//   Silvaplana 2025   Feldgroesse "von 13" ergaenzt; DE-Kategorie von
//                     "Elite" auf "Senior" angeglichen (EN sagte bereits
//                     Senior, die Verifikation fuehrt "Senior").
//   Campione 2023     Feldgroesse "von 42" ergaenzt.
//   St. Prex 2024     ERSETZT. Verifiziert ist nicht ein Einzelevent in
//                     St. Prex, sondern das Swiss-Windsurfing-JAHRESRANKING
//                     2024: 2. von 12 im U19 und 4. von 39 gesamt. Die alte
//                     Zeile vermischte beides und nannte den 2. Rang
//                     faelschlich "Gesamt".
//
// NICHT ERGAENZT: Die vier weiteren verifizierten Resultate (Brest 37/149,
// Torbole 18/73, Arzachena 32/100, Portimao 69/95). Ob die Liste auf alle
// acht waechst, ist Devins Entscheidung A2 aus "11 Devin Quick Decisions.md"
// — nicht die des Codes. ENTSCHIEDEN 25.12.2026: Brest und Arzachena stehen auf
// /resultate (`pageOnly`), nicht auf der Startseite.
//
// ─────────────────────────────────────────────────────────────────────────────
// ERGAENZUNG 02.09.2026 — SCHWEIZERMEISTERSCHAFT SILVAPLANA 2026
// ─────────────────────────────────────────────────────────────────────────────
// Zwei Zeilen neu, beide direkt in der offiziellen Ergebnisquelle geprueft
// (manage2sail, Event 2d6d3d67-4c05-4f02-8f42-e6786f26ba34, "SM / SC Windsurf
// 2026", Endstand veroeffentlicht 01.09.2026 18:03):
//   Wertung "iQFOiL"   27 Gemeldete, SUI 134 auf Rang 2
//   Wertung "Overall"  45 Gemeldete, SUI 134 auf Rang 3
// Swiss Sailing bestaetigt in der Verbandsmeldung "Devin Hauser (SUI 134)" auf
// Rang 3 der Overall-Wertung. Kein bestehendes Resultat wurde entfernt.
//
// KEIN TITEL: "Vize-Schweizermeister" steht hier bewusst NICHT. Swiss Sailing
// nennt als Schweizermeister Loic Huguenin (SUI 91) und als Zweiten Justas
// Katkus (SUI 60); Devin ist Dritter. Die manage2sail-Wertung "iQFOiL" ist
// zudem eine GEMISCHTE Materialwertung — Inversin, Liebig, Favre, Grosso und
// Coldebella stehen darin — und damit nicht die Titelwertung "iQFOiL Herren".
// Rang 2 ist also ein belegter Rang, aber kein belegter Titel.
//
// ÜBERSETZUNG: Es wurde ausschliesslich die Beschriftung übersetzt. Zahlen,
// Platzierungen, Orte, Jahre und Kategorien sind unverändert aus der
// Masterliste übernommen — es kommt kein einziges neues oder gerundetes
// Resultat hinzu.

export const RESULTS_PATH = "/resultate";
export const RESULTS_PUBLISHED = "2026-12-25";
export const RESULTS_UPDATED = "2026-12-25";

/** Alben ohne Wertung: erscheinen in der Galerie, aber nicht als Regatta. */
export const NOT_A_REGATTA = ["cremia-2026"];

export type SelectedResult = {
  placement: string;
  suffix: string;
  event: string;
  context: string;
  year: number;
  /** Slug des passenden Galerie-Albums. */
  album?: string;
  /** Nur auf /resultate, nicht auf der Startseite (Entscheid Devin, 25.12.2026). */
  pageOnly?: boolean;
};

export const RESULTS: Record<Lang, SelectedResult[]> = {
  de: [
    { placement: "2.", suffix: "von 27", event: "Schweizermeisterschaft Silvaplana 2026", context: "iQFOiL", year: 2026, album: "silvaplana-sm-2026" },
    { placement: "3.", suffix: "von 45", event: "Schweizermeisterschaft Silvaplana 2026", context: "Overall", year: 2026, album: "silvaplana-sm-2026" },
    { placement: "5.", suffix: "von 13", event: "iQFOiL International Games", context: "Silvaplana 2025 · Senior", year: 2025, album: "silvaplana-2025" },
    { placement: "8.", suffix: "von 42", event: "iQFOiL International Games", context: "Campione 2023 · U17", year: 2023 },
    { placement: "16.", suffix: "von 45", event: "iQFOiL International Games", context: "Cádiz 2025 · U19", year: 2025, album: "cadiz-2025" },
    { placement: "32.", suffix: "von 100", event: "iQFOiL Youth & Junior Europeans", context: "Arzachena 2025 · U19", year: 2025, album: "arzachena-2025", pageOnly: true },
    { placement: "37.", suffix: "von 149", event: "iQFOiL Youth & Junior Worlds", context: "Brest 2025 · U19", year: 2025, album: "brest-2025", pageOnly: true },
    { placement: "2.", suffix: "von 12", event: "Swiss Windsurfing Jahresranking", context: "2024 · U19", year: 2024 },
    { placement: "4.", suffix: "von 39", event: "Swiss Windsurfing Jahresranking", context: "2024 · Gesamt", year: 2024 },
  ],
  en: [
    { placement: "2nd", suffix: "of 27", event: "Swiss Championship Silvaplana 2026", context: "iQFOiL", year: 2026, album: "silvaplana-sm-2026" },
    { placement: "3rd", suffix: "of 45", event: "Swiss Championship Silvaplana 2026", context: "Overall", year: 2026, album: "silvaplana-sm-2026" },
    { placement: "5th", suffix: "of 13", event: "iQFOiL International Games", context: "Silvaplana 2025 · Senior", year: 2025, album: "silvaplana-2025" },
    { placement: "8th", suffix: "of 42", event: "iQFOiL International Games", context: "Campione 2023 · U17", year: 2023 },
    { placement: "16th", suffix: "of 45", event: "iQFOiL International Games", context: "Cádiz 2025 · U19", year: 2025, album: "cadiz-2025" },
    { placement: "32nd", suffix: "of 100", event: "iQFOiL Youth & Junior Europeans", context: "Arzachena 2025 · U19", year: 2025, album: "arzachena-2025", pageOnly: true },
    { placement: "37th", suffix: "of 149", event: "iQFOiL Youth & Junior Worlds", context: "Brest 2025 · U19", year: 2025, album: "brest-2025", pageOnly: true },
    { placement: "2nd", suffix: "of 12", event: "Swiss Windsurfing annual ranking", context: "2024 · U19", year: 2024 },
    { placement: "4th", suffix: "of 39", event: "Swiss Windsurfing annual ranking", context: "2024 · Overall", year: 2024 },
  ],
};

type ResultsText = {
  name: string;
  title: string;
  description: string;
  heading: string;
  lead: string;
  about: string;
  resultsHeading: string;
  photos: string;
  readHeading: string;
  read: [string, string][];
  regattasHeading: string;
  regattasIntro: string;
  sourcesHeading: string;
  sources: { label: string; href: string }[];
  moreHeading: string;
  more: { href: string; label: string }[];
  updated: string;
};

const MANAGE2SAIL = "event/2d6d3d67-4c05-4f02-8f42-e6786f26ba34";
/** Deutsche Fassung. Ohne `?lang=de` öffnet sich die französische. */
export const TEAM_PROFILE = "https://www.swiss-sailing-team.ch/nachwuchs/devin-hauser/?lang=de";

export const RESULTS_TEXT: Record<Lang, ResultsText> = {
  de: {
    name: "Resultate",
    title: "Resultate und Regatten im iQFOiL",
    description:
      "Resultate von Devin Hauser (SUI 134): Platz 3 von 45 an der Schweizermeisterschaft Windsurfen 2026, dazu weitere iQFOiL-Regatten mit Bildern.",
    heading: "DEVIN HAUSER: RESULTATE UND REGATTEN",
    lead: "Meine Segelnummer ist SUI 134. An der Schweizermeisterschaft 2026 auf dem Silvaplanersee wurde ich Dritter von 45 in der Overall-Wertung und Zweiter von 27 in der Wertung iQFOiL.",
    about:
      "Hier findest du ausgewählte Resultate und die Regatten, von denen es Bilder in der Galerie gibt.",
    resultsHeading: "Ausgewählte Resultate",
    photos: "Bilder ansehen",
    readHeading: "So liest du die Zahlen",
    read: [
      ["Rang und Feld", "«2. von 27» heisst: Platz 2 in einer Wertung mit 27 Plätzen. Ohne die Grösse des Feldes sagt ein Rang wenig aus."],
      ["Wertung", "An einer Regatta kann es mehrere Wertungen geben. Darum steht die Schweizermeisterschaft 2026 zweimal in der Liste: einmal iQFOiL, einmal Overall."],
      ["U17, U19 und Senior", "U17 und U19 sind Nachwuchskategorien. Senior ist die Kategorie darüber."],
      ["Jahresranking", "Das Ranking von Swiss Windsurfing gilt für eine ganze Saison, nicht für eine einzelne Regatta."],
    ],
    regattasHeading: "Regatten mit Bildern",
    regattasIntro: "Zu jeder Regatta gibt es ein eigenes Album mit Datum, Ort und Fotograf.",
    sourcesHeading: "Offizielle Quellen",
    sources: [
      { label: "Rangliste der Schweizermeisterschaft 2026 bei manage2sail", href: `https://www.manage2sail.com/de-CH/${MANAGE2SAIL}` },
      { label: "Mein Profil beim Swiss Sailing Team", href: TEAM_PROFILE },
    ],
    moreHeading: "Mehr dazu",
    more: [
      { href: "/iqfoil", label: "Was ist iQFOiL? So läuft eine Regatta ab" },
      { href: "/#sponsoring", label: "Partner werden" },
      { href: "/media", label: "Alle Alben in der Galerie" },
    ],
    updated: "Zuletzt aktualisiert:",
  },
  en: {
    name: "Results",
    title: "iQFOiL Results and Regattas",
    description:
      "Results of Devin Hauser (SUI 134): 3rd of 45 at the 2026 Swiss Windsurfing Championship, plus more iQFOiL regattas with photo galleries.",
    heading: "DEVIN HAUSER: RESULTS AND REGATTAS",
    lead: "My sail number is SUI 134. At the 2026 Swiss Championship on Lake Silvaplana I finished 3rd of 45 in the overall ranking and 2nd of 27 in the iQFOiL ranking.",
    about: "This page shows selected results and the regattas with photos in the gallery.",
    resultsHeading: "Selected results",
    photos: "View photos",
    readHeading: "How to read the numbers",
    read: [
      ["Rank and fleet", "“2nd of 27” means 2nd place in a ranking with 27 places. A rank says little without the size of the fleet."],
      ["Ranking", "One regatta can have several rankings. That is why the 2026 Swiss Championship is listed twice: once for iQFOiL, once overall."],
      ["U17, U19 and Senior", "U17 and U19 are youth categories. Senior is the category above them."],
      ["Annual ranking", "The Swiss Windsurfing ranking covers a whole season, not a single regatta."],
    ],
    regattasHeading: "Regattas with photos",
    regattasIntro: "Each regatta has its own album with date, place and photographer.",
    sourcesHeading: "Official sources",
    sources: [
      { label: "2026 Swiss Championship results on manage2sail", href: `https://www.manage2sail.com/en-US/${MANAGE2SAIL}` },
      { label: "My Swiss Sailing Team profile (in German)", href: TEAM_PROFILE },
    ],
    moreHeading: "More to see",
    more: [
      { href: "/iqfoil", label: "What is iQFOiL? How a regatta works" },
      { href: "/#sponsoring", label: "Become a partner" },
      { href: "/media", label: "All albums in the gallery" },
    ],
    updated: "Last updated:",
  },
};
