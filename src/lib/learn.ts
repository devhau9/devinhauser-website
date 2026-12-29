/**
 * Alle Lernseiten nach Thema geordnet (seit 28.12.2026). Die Übersicht /learn
 * und die Fusszeile lesen dieselbe Liste, damit keine Seite an einer Stelle
 * fehlt. tests/learn.test.ts vergleicht sie mit den Routen im Ordner src/app.
 *
 * Neue Lernseite: hier eintragen, dann steht sie an beiden Orten.
 *
 * Bewusst ohne Importe aus den Textdateien: Der Test lädt diese Datei direkt.
 * Pfade darum als Text, immer deutsch und ohne /en.
 */
type Bilingual = { de: string; en: string };

export type LearnItem = {
  path: string;
  /** Linktext, auch in der Fusszeile. */
  label: Bilingual;
  /** Ein Satz dazu, was auf der Seite steht. Nur auf /learn. */
  text: Bilingual;
};

export type LearnGroup = { id: string; heading: Bilingual; items: LearnItem[] };

export const LEARN_PATH = "/learn";
export const LEARN_PUBLISHED = "2026-12-28";
export const LEARN_UPDATED = "2026-12-30";

/**
 * Titel ohne «lernen»: Die Übersicht soll nicht mit /windsurfing und /foiling
 * um dieselbe Suche streiten.
 */
export const LEARN_TEXT = {
  de: {
    title: "Windsurfen und Foilen: alle Ratgeber",
    description:
      "Alle Anleitungen von iQFOiL-Racer Devin Hauser auf einen Blick: Windsurfen, Windfoil, Wingfoil und Pumpfoil, dazu Grössentabellen, Spots und Regeln.",
    name: "Alle Ratgeber",
    eyebrow: "Lernen",
    heading: "ALLE RATGEBER",
    lead: "Hier findest du alle meine Anleitungen zum Windsurfen und Foilen. Ich bin Devin Hauser, iQFOiL- und Wingfoil-Racer aus der Schweiz.",
    startHeading: "Womit fängst du an?",
    start: [
      {
        photo: "carryRig",
        path: "/windsurfing",
        label: "Windsurfen lernen",
        text: "Du bist neu auf dem Wasser. Mit einem grossen Board und wenig Wind lernst du zuerst stehen, steuern und wenden.",
      },
      {
        photo: "wingfoil",
        path: "/wingfoil",
        label: "Wingfoil lernen",
        text: "Du willst foilen, auch wenn du noch nie windsurfen warst. Zuerst übst du mit dem Wing an Land, dann auf einem grossen Board ohne Foil.",
      },
      {
        photo: "windfoil",
        path: "/windfoil",
        label: "Windfoil lernen",
        text: "Du windsurfst schon. Das Segel kennst du also, neu ist das Foil unter dem Board.",
      },
    ],
    compare: "Wenn du zwischen Wingfoil und Windfoil schwankst, hilft dir der [Vergleich der beiden](/wingfoil-windfoil). Welche Foil-Arten es sonst gibt und womit du am besten anfängst, steht in der [Übersicht zum Foilen](/foiling).",
    allHeading: "Alle Seiten nach Thema",
  },
  en: {
    title: "Windsurfing and Foiling Guides",
    description:
      "All guides by iQFOiL racer Devin Hauser in one place: windsurfing, windfoiling, wingfoiling and pump foiling, plus size charts, spots and racing rules.",
    name: "All guides",
    eyebrow: "Learn",
    heading: "ALL GUIDES",
    lead: "All my windsurfing and foiling guides in one place. I'm Devin Hauser, an iQFOiL and wingfoil racer from Switzerland.",
    startHeading: "Where do you start?",
    start: [
      {
        photo: "carryRig",
        path: "/windsurfing",
        label: "How to windsurf",
        text: "You are new to the water. On a big board in light wind you first learn to stand, steer and tack.",
      },
      {
        photo: "wingfoil",
        path: "/wingfoil",
        label: "How to wingfoil",
        text: "You want to foil, even if you have never windsurfed. You practise with the wing on land first, then on a big board without a foil.",
      },
      {
        photo: "windfoil",
        path: "/windfoil",
        label: "How to windfoil",
        text: "You already windsurf. So you know the sail, and the new part is the foil under the board.",
      },
    ],
    compare: "If you can't decide between wingfoil and windfoil, the [comparison of the two](/wingfoil-windfoil) will help. The [overview of foiling](/foiling) covers the other types and helps you choose where to start.",
    allHeading: "All pages by topic",
  },
} as const;

export const LEARN_GROUPS: LearnGroup[] = [
  {
    id: "windsurfing",
    heading: { de: "Windsurfen", en: "Windsurfing" },
    items: [
      {
        path: "/windsurfing",
        label: { de: "Windsurfen lernen", en: "How to windsurf" },
        text: { de: "Sechs Schritte, vom Aufsteigen bis zur Wende.", en: "Six steps, from getting on the board to your first tack." },
      },
      {
        path: "/windsurfing/tack",
        label: { de: "Windsurf-Wende", en: "How to tack a windsurfer" },
        text: { de: "Durch den Wind drehen, ohne abzutreiben.", en: "Turn through the wind without drifting away." },
      },
      {
        path: "/windsurfing/jibe",
        label: { de: "Windsurf-Halse", en: "How to jibe a windsurfer" },
        text: { de: "Mit dem Wind drehen, zuerst bei wenig Wind.", en: "Turn away from the wind, in light wind first." },
      },
      {
        path: "/windsurfing/planing",
        label: { de: "Gleiten beim Windsurfen", en: "How to plane" },
        text: { de: "So kommst du ins Gleiten und in die Fussschlaufen.", en: "How to get planing and into the footstraps." },
      },
      {
        path: "/windsurfing/water-start",
        label: { de: "Wasserstart", en: "Water start" },
        text: { de: "Das Segel zieht dich aufs Board.", en: "Let the sail pull you onto the board." },
      },
    ],
  },
  {
    id: "foiling",
    heading: { de: "Foilen", en: "Foiling" },
    items: [
      {
        path: "/foiling",
        label: { de: "Was ist Foiling?", en: "What is foiling?" },
        text: { de: "Wie ein Foil funktioniert und welche Arten es gibt.", en: "How a foil works and which types there are." },
      },
      {
        path: "/windfoil",
        label: { de: "Windfoil lernen", en: "How to windfoil" },
        text: { de: "Vom Windsurfboard aufs Foil, in fünf Schritten.", en: "From windsurf board to foil in five steps." },
      },
      {
        path: "/pumpfoil",
        label: { de: "Pumpfoil lernen", en: "Learn to pump foil" },
        text: { de: "Foilen ohne Wind, vom Steg aus.", en: "Foiling without wind, from a dock." },
      },
      {
        path: "/parawing",
        label: { de: "Parawing lernen", en: "How to parawing" },
        text: { de: "Mit dem kleinen Schirm aufs Foil.", en: "Getting onto the foil with a small canopy." },
      },
      {
        path: "/foil-glossar",
        label: { de: "Foil-Glossar", en: "Foiling glossary" },
        text: { de: "Alle Begriffe kurz erklärt.", en: "Every term explained briefly." },
      },
    ],
  },
  {
    id: "wingfoil",
    heading: { de: "Wingfoil", en: "Wingfoil" },
    items: [
      {
        path: "/wingfoil",
        label: { de: "Wingfoil lernen", en: "How to wingfoil" },
        text: { de: "Zuerst der Wing an Land, dann das Foil.", en: "First the wing on land, then the foil." },
      },
      {
        path: "/wingfoil/jibe",
        label: { de: "Wingfoil-Halse", en: "Wing foil jibe" },
        text: { de: "Sechs Schritte, mit oder ohne Fusswechsel.", en: "Six steps, with or without a foot switch." },
      },
      {
        path: "/wingfoil/tack",
        label: { de: "Wingfoil-Wende", en: "Wing foil tack" },
        text: { de: "Schwieriger als die Halse, dafür treibst du weniger ab.", en: "Harder than the jibe, but you gain ground upwind." },
      },
      {
        path: "/wingfoil-windfoil",
        label: { de: "Wingfoil oder Windfoil?", en: "Wingfoil vs windfoil" },
        text: { de: "Der Vergleich, wenn du dich nicht entscheiden kannst.", en: "The comparison, if you can't decide." },
      },
    ],
  },
  {
    id: "gear",
    heading: { de: "Material und Grössen", en: "Gear and sizes" },
    items: [
      {
        path: "/windsurfing/board-size",
        label: { de: "Windsurfboard-Grösse", en: "Windsurf board size chart" },
        text: { de: "Wie viel Liter du bei deinem Gewicht brauchst.", en: "How many litres you need for your weight." },
      },
      {
        path: "/windsurfing/sail-size",
        label: { de: "Windsurf-Segelgrösse", en: "Windsurf sail size chart" },
        text: { de: "Tabelle nach Gewicht und Wind.", en: "A table by weight and wind." },
      },
      {
        path: "/windsurfing/fin-size",
        label: { de: "Windsurf-Finnengrösse", en: "Windsurf fin size chart" },
        text: { de: "Rechner für die Länge nach Segel und Board.", en: "Work out the fin length from your sail and board." },
      },
      {
        path: "/windsurfing/harness-lines",
        label: { de: "Trapeztampen", en: "Harness lines" },
        text: { de: "So findest du die richtige Länge und Position.", en: "How to find the right length and position." },
      },
      {
        path: "/windsurfing/wetsuit",
        label: { de: "Neopren-Tabelle", en: "Wetsuit temperature guide" },
        text: { de: "Welche Dicke bei welcher Wassertemperatur.", en: "Which thickness for which water temperature." },
      },
      {
        path: "/wingfoil/size-guide",
        label: { de: "Wingfoil-Grössen", en: "Wing foil size chart" },
        text: { de: "Rechner für Wing, Board und Foil.", en: "Calculator for wing, board and foil." },
      },
      {
        path: "/parawing/size-guide",
        label: { de: "Parawing-Grösse", en: "Parawing size chart" },
        text: { de: "Welche Grösse bei welchem Wind und Gewicht.", en: "The right size for your wind and weight." },
      },
      {
        path: "/iqfoil/equipment",
        label: { de: "iQFOiL-Material", en: "iQFOiL equipment" },
        text: { de: "Was U17, U19 und Erwachsene brauchen.", en: "What U17, U19 and adult riders need." },
      },
    ],
  },
  {
    id: "spots",
    heading: { de: "Spots", en: "Spots" },
    items: [
      {
        path: "/windsurfing/silvaplana",
        label: { de: "Windsurfen in Silvaplana", en: "Windsurfing in Silvaplana" },
        text: { de: "Mein Sommersee: Malojawind, Einstiege und Regeln.", en: "My summer lake: Maloja wind, launch areas and rules." },
      },
      {
        path: "/windsurfing/spots-schweiz",
        label: { de: "Windsurf-Spots Schweiz", en: "Windsurfing spots Switzerland" },
        text: { de: "Sieben Orte und wo Windsurfen verboten ist.", en: "Seven places and where windsurfing is banned." },
      },
      {
        path: "/windsurfing/lake-garda",
        label: { de: "Windsurfen am Gardasee", en: "Windsurfing on Lake Garda" },
        text: { de: "Pelèr am Morgen, Ora am Nachmittag, dazu die Regeln.", en: "Pelèr in the morning, Ora in the afternoon, plus rules." },
      },
      {
        path: "/wingfoil/spots-schweiz",
        label: { de: "Wingfoil-Spots Schweiz", en: "Wingfoil spots Switzerland" },
        text: { de: "Wo du in der Schweiz wingfoilen kannst.", en: "Where you can wingfoil in Switzerland." },
      },
      {
        path: "/pumpfoil/spots-schweiz",
        label: { de: "Pumpfoil-Spots Schweiz", en: "Pump foil spots Switzerland" },
        text: { de: "Stege und Seen, dazu die Regeln.", en: "Docks and lakes, plus the rules." },
      },
    ],
  },
  {
    id: "racing",
    heading: { de: "iQFOiL und Rennen", en: "iQFOiL and racing" },
    items: [
      {
        path: "/iqfoil",
        label: { de: "Was ist iQFOiL?", en: "What is iQFOiL?" },
        text: { de: "Die olympische Windsurfklasse einfach erklärt.", en: "The Olympic windsurfing class explained." },
      },
      {
        path: "/iqfoil/rules",
        label: { de: "iQFOiL-Regeln", en: "iQFOiL rules" },
        text: { de: "Was erlaubt ist und wie Rennen ablaufen.", en: "What is allowed and how races work." },
      },
      {
        path: "/iqfoil/calendar",
        label: { de: "iQFOiL-Kalender 2027", en: "iQFOiL calendar 2027" },
        text: { de: "Daten und Orte der Regatten.", en: "Dates and venues of the regattas." },
      },
      {
        path: "/iqfoil/world-championship",
        label: { de: "iQFOiL-WM 2027", en: "iQFOiL Worlds 2027" },
        text: { de: "Daten, Ablauf und wo du zuschauen kannst.", en: "Dates, format and where to watch." },
      },
    ],
  },
  {
    id: "videos",
    heading: { de: "Videos", en: "Videos" },
    items: [
      {
        path: "/videos",
        label: { de: "Foil-Videos", en: "Foil videos" },
        text: { de: "Meine Anleitungen als Video, mit Text.", en: "My tutorials on video, with the steps written out." },
      },
    ],
  },
];
