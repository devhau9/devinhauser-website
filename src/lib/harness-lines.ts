import type { Lang } from "./i18n";
import type { IqfoilRulesText } from "./iqfoil-rules";

/**
 * Trapeztampen: Länge und Position (seit 25.12.2026). Bewusst nur mit
 * `import type`: Die Tests laden diese Datei direkt.
 *
 * QUELLEN (alle gelesen am 25.12.2026, erneut am 28.12.2026):
 *   Länge nach Körpergrösse, Position   surf Magazin, Manuel Vogel, 26.05.2025
 *   Unterarm-Check, Ein- und Aushaken   surf Magazin, Manuel Vogel, 23.03.2024
 *   Länge nach Segelgrösse, Kontrolle   surf Magazin, Interview Andrea Cucchi, 29.10.2023
 *   Wingfoil                            surf Magazin, Manuel Vogel, 04.07.2024
 *   Windfoil, Iachino und Isaac         Severne, Simon Bornhoft
 *
 * Alle Zentimeter sind aus Inch umgerechnet (× 2,54, gerundet); der Test
 * rechnet nach. Ein älterer surf-Artikel (2017) nennt leicht andere Längen,
 * hier gilt der neuere.
 *
 * NICHT BEHAUPTET: welche Tampenlänge Devin fährt [FEHLT NOCH].
 */
export const HARNESS_PATH = "/windsurfing/harness-lines";
export const HARNESS_PUBLISHED = "2026-12-25";
export const HARNESS_UPDATED = "2026-12-28";

const SURF = "https://www.surf-magazin.de/";
const HREF = {
  setup: `${SURF}windsurfen/how-to/tipps-und-tricks/ratgeber-so-stellst-du-deine-trapeztampen-richtig-ein/`,
  technique: `${SURF}windsurfen/how-to/fahrtechnik/fahrtechnik-trapezsurfen-kraftsparendes-windsurfen-mit-haken/`,
  length: `${SURF}windsurfen/how-to/tipps-und-tricks/laenge-der-trapeztampen-die-ideale-laenge-fuer-finne-und-foil/`,
  wing: `${SURF}wingsurfen/how-to/fahrtechnik/basics-wingfoilen-mit-trapez-diese-tampen-and-trapeze-machen-sinn/`,
  severne: "https://www.severnesails.com/everything-you-need-to-know-about-your-harness-lines-hang-in-there-part-4-windsurf-foiling/",
};

export const HARNESS_TEXT: Record<Lang, IqfoilRulesText> = {
  de: {
    title: "Trapeztampen: Länge und Position einstellen",
    description:
      "Wie lang müssen Trapeztampen sein und wo gehören sie hin? Tabellen nach Körpergrösse und Segel, für Windsurfen, Windfoilen und Wingfoilen.",
    name: "Trapeztampen einstellen",
    parent: "Windsurfen lernen",
    heading: "TRAPEZTAMPEN: LÄNGE UND POSITION",
    lead: "Zum Windsurfen passen je nach Körpergrösse Trapeztampen von 24 bis 32 Inch. Ihre Mitte gehört genau an den Druckpunkt des Segels, also zwischen deine Hände. Zum Wingfoilen sind sie länger, meist 30 bis 42 Inch.",
    sections: [
      {
        heading: "Trapeztampen: Länge nach Körpergrösse",
        texts: ["Die Länge steht bei Trapeztampen immer in Inch. 1 Inch sind 2,54 cm."],
        table: {
          head: ["Deine Grösse", "Inch", "Zentimeter"],
          rows: [
            ["unter 1,65 m", "24–26", "61–66 cm"],
            ["1,65 bis 1,80 m", "26–28", "66–71 cm"],
            ["über 1,80 m", "28–32", "71–81 cm"],
          ],
          note: "Richtwerte des surf Magazins für das Windsurfen mit Finne. Schneller Test: Der Tampen reicht vom Handgelenk bis zum Ellenbogen. Mit einem Sitztrapez brauchst du etwas längere Tampen, weil der Haken tiefer sitzt.",
        },
      },
      {
        heading: "So findest du die richtige Position",
        texts: ["Das geht am besten an Land, mit fertig getrimmtem Segel."],
        points: [
          ["1. Segel in den Wind stellen", "Zieh das Segel ganz dicht, bis du richtig Zug spürst."],
          ["2. Hände ausgleichen", "Greif so, dass beide Arme gleich stark ziehen. Genau zwischen deinen Händen liegt jetzt der Druckpunkt."],
          ["3. Tampen montieren", "Dort gehört die Mitte des Tampens hin. Die beiden Klettverschlüsse sitzen ein bis zwei Handbreit auseinander."],
          ["4. Auf dem Wasser prüfen", "Zieht die hintere Hand stärker, schieb den Tampen etwas nach hinten. Zieht die vordere Hand stärker, schieb ihn nach vorne."],
        ],
      },
      {
        heading: "Jedes Segel und jede Person braucht eine eigene Einstellung",
        texts: [
          "Vier Handbreit ab Mast passt nicht immer. Mehr Wind und mehr Gewicht verschieben den Druckpunkt nach hinten. Eine Person mit 65 kg hat den Tampen darum weiter vorne als eine Person mit 85 kg, die dasselbe Segel bei mehr Wind fährt.",
          "Teilst du dein Material, nimm Variotampen. Ihre Länge kannst du verstellen.",
        ],
      },
      {
        heading: "Trapeztampen nach Segelgrösse",
        texts: [
          "Kurze Tampen geben mehr Power, lange geben mehr Kontrolle. Bei viel Wind und kleinem Segel fährst du sie darum länger. Diese Werte empfiehlt Andrea Cucchi, Worldcup-Racer und Chef von Point-7, einer Person mit 1,80 m für Slalom mit Finne.",
        ],
        table: {
          head: ["Segel", "Inch", "Zentimeter"],
          rows: [
            ["9,0 m²", "24–30", "61–76 cm"],
            ["8,5 m²", "26–32", "66–81 cm"],
            ["7,8 m²", "28–34", "71–86 cm"],
            ["7,0 m² und kleiner", "30–36", "76–91 cm"],
          ],
          note: "Verstellbereich von Variotampen. Für Freeride bei leichtem Wind empfiehlt er bei 8,5 m² und 7,8 m² eine Nummer kürzer.",
        },
      },
      {
        heading: "Trapeztampen zum Foilen",
        texts: [
          "Ich bin Devin Hauser und fahre iQFOiL und Wingfoil. Beim Foilen kommt es stark darauf an, wie schnell du unterwegs bist. Am Anfang sind kurze Tampen einfacher, im Rennen sind sie sehr lang.",
        ],
        table: {
          head: ["Wofür", "Inch", "Zentimeter"],
          rows: [
            ["Windfoil, erste Versuche", "1–2 kürzer als mit Finne", "3–5 cm kürzer"],
            ["Windfoil, Freeride", "etwa wie mit Finne", "etwa wie mit Finne"],
            ["Windfoil-Rennen, Mateus Isaac", "28–34", "71–86 cm"],
            ["Windfoil-Rennen, Matteo Iachino", "34–44", "86–112 cm"],
            ["Wingfoil", "30–42", "76–107 cm"],
          ],
          note: "Windfoil: Severne. Wingfoil: surf Magazin, Tipp dort: ein Variotampen von 30 bis 40 Inch. Beide Racer stellen die Tampen bei mehr Wind länger ein.",
        },
      },
      {
        heading: "Brauchst du zum Wingfoilen ein Trapez?",
        texts: [
          "Zum gemütlichen Fahren nicht. Ein Wing ist leicht, und ohne Trapez bist du bei Manövern freier. Für Rennen, Speed und lange Strecken gegen den Wind lohnt es sich. Dein Wing braucht dafür feste Griffe oder einen durchgehenden Boom, sonst lässt sich der Tampen nur schlecht befestigen.",
        ],
      },
      {
        heading: "Sicher ein- und aushaken",
        texts: [],
        points: [
          ["Einhaken", "Fahr quer zum Wind und zieh das Segel dicht. Zieh dann den Gabelbaum zu dir und schieb die Hüfte vor. Die Schultern bleiben hinten."],
          ["Hängen", "Leg dein Gewicht langsam ins Trapez. Die Arme sind gestreckt und locker."],
          ["Aushaken", "Gleiche Bewegung wie beim Einhaken: Gabelbaum heranziehen, Hüfte vor. Der Tampen fällt von selbst aus dem Haken. Mach das vor jeder Wende und Halse."],
          ["Bei einem Sturz nach vorne", "Lass die Hände am Gabelbaum und die Füsse auf dem Board. Spann den Körper an wie bei einem Liegestütz."],
        ],
      },
      {
        heading: "Häufige Fehler",
        texts: [],
        points: [
          ["Zu kurze Tampen", "Dann montierst du auch den Gabelbaum zu tief, und das Board gleitet schlechter an. Eingehakt solltest du die Arme ganz strecken können."],
          ["Gabelbaum zu tief", "Er gehört mindestens auf Schulterhöhe. Mit längeren Tampen kommt er etwas höher."],
          ["Auf einen Schlag lang", "Verlängere lieber in kleinen Schritten, zum Beispiel 1 cm pro Session, und stell den Gabelbaum gleich viel höher."],
        ],
      },
    ],
    faqHeading: "Häufige Fragen",
    faq: [
      { q: "Welche Länge brauchen Trapeztampen beim Windsurfen?", a: "Unter 1,65 m Körpergrösse 24 bis 26 Inch, von 1,65 bis 1,80 m 26 bis 28 Inch und über 1,80 m 28 bis 32 Inch.", structured: true },
      { q: "Wo müssen die Trapeztampen am Gabelbaum sitzen?", a: "Mit der Mitte genau am Druckpunkt des Segels. Zieh das Segel an Land dicht: Der Druckpunkt liegt zwischen deinen Händen, wenn beide Arme gleich stark ziehen.", structured: true },
      { q: "Wie lang sind Trapeztampen beim Wingfoilen?", a: "Meist 30 bis 42 Inch, also länger als beim Windsurfen. Bist du unsicher, nimm einen Variotampen mit 30 bis 40 Inch.", structured: true },
      { q: "Hüfttrapez oder Sitztrapez?", a: "Für den Anfang ein Hüfttrapez. Der Haken sitzt höher, das macht das Ein- und Aushaken einfacher. Ein Sitztrapez entlastet bei langen Sessions den Rücken.", structured: true },
    ],
    moreHeading: "Weiterlesen",
    sourcesHeading: "Quellen",
    sources: [
      { label: "surf Magazin: Trapeztampen richtig einstellen", href: HREF.setup },
      { label: "surf Magazin: Trapezsurfen, Technik", href: HREF.technique },
      { label: "surf Magazin: Länge für Finne und Foil, Interview mit Andrea Cucchi", href: HREF.length },
      { label: "surf Magazin: Wingfoilen mit Trapez", href: HREF.wing },
      { label: "Severne: Trapeztampen zum Windfoilen (Englisch)", href: HREF.severne },
    ],
    updated: "Aktualisiert am",
  },
  en: {
    title: "Windsurf Harness Lines: Length and Position",
    description:
      "How long should harness lines be and where do they go on the boom? Simple charts for windsurfing, windfoiling and wing foiling, in inches and cm.",
    name: "Harness line length and position",
    parent: "How to windsurf",
    heading: "HARNESS LINES: LENGTH AND POSITION",
    lead: "For windsurfing, harness lines of 24 to 32 inches fit most people, depending on height. Their centre belongs at the sail's balance point, right between your hands. For wing foiling they are longer, mostly 30 to 42 inches.",
    sections: [
      {
        heading: "Harness line length by height",
        texts: ["Harness lines are always sold in inches. 1 inch is 2.54 cm."],
        table: {
          head: ["Your height", "Inches", "Centimetres"],
          rows: [
            ["under 1.65 m (5'5\")", "24–26", "61–66 cm"],
            ["1.65 to 1.80 m (5'5\" to 5'11\")", "26–28", "66–71 cm"],
            ["over 1.80 m (5'11\")", "28–32", "71–81 cm"],
          ],
          note: "Guide values from surf Magazin for windsurfing with a fin. Quick test: the line reaches from your wrist to your elbow. With a seat harness you need slightly longer lines, because the hook sits lower.",
        },
      },
      {
        heading: "How to find the right position",
        texts: ["This is easiest on land, with the sail fully trimmed."],
        points: [
          ["1. Hold the sail in the wind", "Sheet in fully until you feel a proper pull."],
          ["2. Balance your hands", "Hold the boom so that both arms pull equally. The balance point is now right between your hands."],
          ["3. Fit the lines", "The centre of the line goes there. Put the two straps one to two hand widths apart."],
          ["4. Check on the water", "If your back hand pulls harder, move the line back a little. If your front hand pulls harder, move it forward."],
        ],
      },
      {
        heading: "Every sail and every rider needs their own setting",
        texts: [
          "Four hand widths from the mast is not always right. More wind and more body weight move the balance point back. So a rider of 65 kg has the lines further forward than a rider of 85 kg who uses the same sail in stronger wind.",
          "If you share your gear, use adjustable lines, so you can change the length.",
        ],
      },
      {
        heading: "Harness line length by sail size",
        texts: [
          "Short lines give more power, long lines give more control. That is why you use longer ones in strong wind with a small sail. World Cup racer and Point-7 boss Andrea Cucchi recommends these values for a rider of 1.80 m (5'11\") in fin slalom.",
        ],
        table: {
          head: ["Sail", "Inches", "Centimetres"],
          rows: [
            ["9.0 m²", "24–30", "61–76 cm"],
            ["8.5 m²", "26–32", "66–81 cm"],
            ["7.8 m²", "28–34", "71–86 cm"],
            ["7.0 m² and smaller", "30–36", "76–91 cm"],
          ],
          note: "Range of adjustable lines. For freeriding in light wind he recommends one size shorter for 8.5 m² and 7.8 m².",
        },
      },
      {
        heading: "Harness lines for foiling",
        texts: [
          "I am Devin Hauser and I race iQFOiL and wing foil. In foiling, a lot depends on how fast you go. Short lines are easier at the start, but in racing they are very long.",
        ],
        table: {
          head: ["What for", "Inches", "Centimetres"],
          rows: [
            ["Windfoil, first tries", "1–2 shorter than with a fin", "3–5 cm shorter"],
            ["Windfoil, freeride", "about the same as with a fin", "about the same as with a fin"],
            ["Windfoil racing, Mateus Isaac", "28–34", "71–86 cm"],
            ["Windfoil racing, Matteo Iachino", "34–44", "86–112 cm"],
            ["Wing foil", "30–42", "76–107 cm"],
          ],
          note: "Windfoil: Severne. Wing foil: surf Magazin, which suggests an adjustable line of 30 to 40 inches. Both racers use longer lines in stronger wind.",
        },
      },
      {
        heading: "Do you need a harness for wing foiling?",
        texts: [
          "Not for relaxed riding. A wing is light, and you move more freely without a harness. It is worth it for racing, speed and long rides upwind. Your wing needs rigid handles or a full boom for this, otherwise the line is hard to attach well.",
        ],
      },
      {
        heading: "Hooking in and out safely",
        texts: [],
        points: [
          ["Hooking in", "Sail across the wind and sheet in. Then pull the boom towards you and push your hips forward. Keep your shoulders back."],
          ["Hanging", "Shift your weight into the harness slowly. Your arms are straight and relaxed."],
          ["Hooking out", "The same movement as hooking in: pull the boom in, hips forward. The line drops out of the hook by itself. Do this before every tack and jibe."],
          ["If you get pulled forward", "Keep your hands on the boom and your feet on the board. Tense your body as in a push-up."],
        ],
      },
      {
        heading: "Common mistakes",
        texts: [],
        points: [
          ["Lines too short", "Then you also set the boom too low, and the board is slower to plane. When hooked in, you should be able to straighten your arms fully."],
          ["Boom too low", "It should be at least at shoulder height. With longer lines it goes a little higher."],
          ["Going long all at once", "Take small steps, for example 1 cm per session, and raise the boom by the same amount."],
        ],
      },
    ],
    faqHeading: "Common questions",
    faq: [
      { q: "What length harness lines do I need for windsurfing?", a: "24 to 26 inches if you are under 1.65 m (5'5\"), 26 to 28 inches from 1.65 to 1.80 m (5'11\"), and 28 to 32 inches if you are taller.", structured: true },
      { q: "Where do harness lines go on the boom?", a: "With their centre right at the sail's balance point. Sheet in on land: when both arms pull equally, the balance point is between your hands.", structured: true },
      { q: "How long should wing foil harness lines be?", a: "Mostly 30 to 42 inches, so longer than for windsurfing. If you are not sure, get an adjustable line of 30 to 40 inches.", structured: true },
      { q: "Waist harness or seat harness?", a: "Start with a waist harness. The hook sits higher, which makes hooking in and out easier. A seat harness takes load off your back on long sessions.", structured: true },
    ],
    moreHeading: "Read more",
    sourcesHeading: "Sources",
    sources: [
      { label: "surf Magazin: setting up harness lines (in German)", href: HREF.setup },
      { label: "surf Magazin: harness technique (in German)", href: HREF.technique },
      { label: "surf Magazin: length for fin and foil, interview with Andrea Cucchi (in German)", href: HREF.length },
      { label: "surf Magazin: wing foiling with a harness (in German)", href: HREF.wing },
      { label: "Severne: harness lines for windsurf foiling", href: HREF.severne },
    ],
    updated: "Updated on",
  },
};
