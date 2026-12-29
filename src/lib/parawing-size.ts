import type { Lang } from "./i18n";
import type { IqfoilRulesText } from "./iqfoil-rules";

/**
 * Parawing-Grösse nach Gewicht und Wind (seit 30.12.2026): Zahlen, Texte und
 * Daten für Route, Sitemap und Tests. Bewusst nur mit `import type`: Die Tests
 * laden diese Datei direkt.
 *
 * `/parawing` erklärt den Einstieg und bleibt ohne Zahlen, die Zahlen stehen
 * nur hier. Der Rechner schlägt in derselben Tabelle nach, die auf der Seite steht.
 *
 * QUELLEN (gelesen am 29. und 30.12.2026):
 *   Grösse nach Gewicht und Wind   Duotone (Finder 2025 und 2026), SROKA (80 kg), parawingfoil.com
 *   Gegenprobe                     Windangaben zu 22 einlagigen Modellen von 14 Herstellern,
 *                                  umgerechnet auf 60, 75 und 90 kg
 *   Unterer Wert ab 20 Knoten      0,5 m² tiefer als im ersten Entwurf: Dort lagen die
 *                                  Hersteller meist darunter, und zu viel Zug ist das grössere Problem
 *   Windbereich 3, 4 und 5 m²      je neun aktuelle Modelle; Ränder: Cabrinha, Eleveight, Flysurfer, Ozone, SROKA
 *   Parawing und Wing              MACkite (21.12.2026), Duotone, surf Magazin
 *   Wind zum Lernen, Mindestwind   MACkite, SROKA, Code Foils, parawingfoil.com, Gong; F-One weicht ab
 *   Board und Frontflügel          Duotone, Naish, SROKA, Windance, MACkite, Code Foils, parawingfoil.com
 *   Üben an Land                   F-One (Handbuch), MACkite
 *
 * NICHT BEHAUPTET: welches Material Devin fährt [FEHLT NOCH], eigene Messungen,
 * eine Zahl für doppellagige Schirme (die Tabelle von Flysurfer dazu ist zweifelhaft).
 */
export const PARAWING_SIZE_PATH = "/parawing/size-guide";
export const PARAWING_SIZE_PUBLISHED = "2026-12-30";
export const PARAWING_SIZE_UPDATED = "2026-12-30";

export type ParawingWind = "12-16" | "16-20" | "20-25" | "25-30";
export type ParawingLevel = "first" | "sure";
export type ParawingHint = "light" | "lightSure" | "strong" | "tooStrong" | "smaller";
export type ParawingRange = [from: number, to: number];

export const PARAWING_WINDS: ParawingWind[] = ["12-16", "16-20", "20-25", "25-30"];
export const PARAWING_LEVELS: ParawingLevel[] = ["first", "sure"];
export const PARAWING_WEIGHT = { min: 50, max: 100, start: 75 } as const;

/** Schirm in m², Frontflügel in cm²; `from` und `to` sind die Gewichtsklasse in kg. */
export const PARAWING_ROWS: {
  from: number;
  to: number;
  wing: Record<ParawingWind, ParawingRange>;
  foil: Record<ParawingLevel, ParawingRange>;
}[] = [
  { from: 50, to: 67, wing: { "12-16": [4, 5], "16-20": [3, 4], "20-25": [2, 3.5], "25-30": [1.5, 3] }, foil: { first: [1000, 1200], sure: [750, 900] } },
  { from: 68, to: 82, wing: { "12-16": [5, 6], "16-20": [4, 5], "20-25": [2.5, 4], "25-30": [2, 3.5] }, foil: { first: [1100, 1400], sure: [800, 1100] } },
  { from: 83, to: 100, wing: { "12-16": [5.5, 6.5], "16-20": [4.5, 5.5], "20-25": [3.5, 5], "25-30": [2.5, 4] }, foil: { first: [1300, 1500], sure: [1000, 1200] } },
];

/** Liter, die zum Körpergewicht dazukommen. */
export const PARAWING_BOARD: Record<ParawingLevel, ParawingRange> = { first: [10, 40], sure: [-10, 10] };

export function parawingSizes(weight: number, wind: ParawingWind, level: ParawingLevel): { wing: ParawingRange; board: ParawingRange; foil: ParawingRange } {
  const row = PARAWING_ROWS.find(({ to }) => weight <= to) ?? PARAWING_ROWS[PARAWING_ROWS.length - 1];
  const [from, to] = PARAWING_BOARD[level];
  return { wing: row.wing[wind], board: [weight + from, weight + to], foil: row.foil[level] };
}

/** Ohne Hinweis bleiben nur 16 bis 20 Knoten: Darunter zählt das Material, darüber im Zweifel die kleinere Grösse. */
export function parawingHint(wind: ParawingWind, level: ParawingLevel): ParawingHint | null {
  if (wind === "16-20") return null;
  if (level === "sure") return wind === "12-16" ? "lightSure" : "smaller";
  return wind === "12-16" ? "light" : wind === "20-25" ? "strong" : "tooStrong";
}

export const formatParawing = ([from, to]: ParawingRange, lang: Lang) => {
  const n = (value: number) => (lang === "de" ? String(value).replace(".", ",") : String(value));
  return `${n(from)}–${n(to)}`;
};

const knots = (wind: ParawingWind) => wind.replace("-", "–");
const pounds = (kg: number) => Math.round(kg * 2.20462);
/** Gewichtsklassen in Pfund für die englische Notiz unter der Tabelle. */
const poundRanges = PARAWING_ROWS.map(({ from, to }) => `${pounds(from)}–${pounds(to)}`);

const sizeTable = (lang: Lang) => ({
  head: ["Wind", ...PARAWING_ROWS.map(({ from, to }) => `${from}–${to} kg`)],
  rows: PARAWING_WINDS.map((wind) => [
    `${knots(wind)} ${lang === "de" ? "Knoten" : "knots"}`,
    ...PARAWING_ROWS.map((row) => `${formatParawing(row.wing[wind], lang)} m²`),
  ]),
});

const foilRows = (lang: Lang) =>
  PARAWING_ROWS.map(({ from, to, foil }) => [`${from}–${to} kg`, `${formatParawing(foil.first, lang)} cm²`, `${formatParawing(foil.sure, lang)} cm²`]);

const boardExample = (level: ParawingLevel) => formatParawing(parawingSizes(PARAWING_WEIGHT.start, "16-20", level).board, "de");

const MACKITE = "https://www.mackiteboarding.com";
const SROKA = "https://srokacompany.com/en/blogs/news";
const PARAWINGFOIL = "https://parawingfoil.com";
const HREF = {
  sroka: `${SROKA}/what-parawing-size-to-choose-2026-guide-sroka`,
  srokaLight: `${SROKA}/parawing-and-light-wind-how-many-knots-kts-do-you-need-to-navigate`,
  srokaFoil: `${SROKA}/which-foil-to-choose-for-parawing`,
  brm: "https://boardridingmaui.com/pages/brm-wind-chart",
  guide: `${PARAWINGFOIL}/guides/parawing-size-guide/`,
  guideBoards: `${PARAWINGFOIL}/guides/best-foil-boards/`,
  guideFirst: `${PARAWINGFOIL}/best-parawing-for-beginners/`,
  guideLight: `${PARAWINGFOIL}/guides/light-wind-parawingfoiling/`,
  mackiteSize: `${MACKITE}/news/what-size-parawing-should-you-ride/`,
  mackiteLearn: `${MACKITE}/news/tips-for-learning-how-to-parawing/`,
  mackiteSetup: `${MACKITE}/news/how-to-build-your-parawing-setup-one-wing-or-a-full-quiver/`,
  codeFoils: `${MACKITE}/news/parawinging-tips-from-code-foils/`,
  naish: `${MACKITE}/2026-naish-hatch-parawing/`,
  eleveight: `${MACKITE}/2027-eleveight-chute-pocket-wing/`,
  cabrinha: `${MACKITE}/2027-cabrinha-nomad-parawing/`,
  ozone: `${MACKITE}/2026-ozone-powerpack-parawing/`,
  ozoneChart: `${MACKITE}/2025-ozone-pocket-rocket-parawing/`,
  gong: "https://www.gong-galaxy.com/en-us/blogs/magazine/gear-what-is-the-minimum-wind-for-lowkite",
  windance: "https://www.windance.com/blogs/news/which-parawing-should-you-buy-every-brand-we-stock-compared",
  fone: "https://www.f-one.world/en/index.php?controller=attachment&id_attachment=13&view=1",
};
const duotone = (lang: Lang) => ({
  stash: `https://www.duotonesports.com/${lang}/products/duotone-stash-2026-42260-3550`,
  kit: `https://www.duotonesports.com/${lang}/products/duotone-stash-2025-42250-3550`,
  unit: `https://www.duotonesports.com/${lang}/products/duotone-unit-2026-42260-3519`,
  faq: `https://www.duotonesports.com/${lang}/wing-foiling/parawings/parawings`,
});
const DUOTONE_FOIL = {
  de: "https://duotone-wing-and-foiling-helpcenter-copy.gorgias.help/de-DE/was-ist-die-passende-foilgrosse-um-parawingen-zu-erlernen-copy-2434668",
  en: "https://duotone-wing-and-foiling-helpcenter-copy.gorgias.help/en-US/what-is-the-right-foil-size-for-learning-to-parawing-copy-2434668",
};
const FLYSURFER = { de: "https://flysurfer.com/de/produkte/parawings", en: "https://flysurfer.com/products/parawings" };
const SURF = {
  de: "https://www.surf-magazin.de/wingsurfen/how-to/tipps-und-tricks/basics-parawingen-material-start-and-savety-tipps-von-balz-mueller/",
  en: "https://www.surf-magazin.de/en/wingsurfing/how-to/tips-and-tricks/basics-parawings-material-start-and-safety-tips-from-balz-mueller/",
};

export type ParawingSizeText = IqfoilRulesText & {
  calc: {
    heading: string;
    weight: string;
    wind: string;
    winds: Record<ParawingWind, string>;
    level: string;
    levels: Record<ParawingLevel, string>;
    wing: string;
    board: string;
    foil: string;
    litres: string;
    hints: Record<ParawingHint, string>;
    note: string;
  };
};

export const PARAWING_SIZE_TEXT: Record<Lang, ParawingSizeText> = {
  de: {
    title: "Welche Parawing-Grösse? Tabelle und Rechner",
    description:
      "Welche Parawing-Grösse passt zu deinem Gewicht und zum Wind? Tabelle von 50 bis 100 kg und Rechner, dazu Board, Foil und der Vergleich mit dem Wing.",
    name: "Parawing-Grösse",
    parent: "Parawing lernen",
    heading: "WELCHE PARAWING-GRÖSSE BRAUCHST DU?",
    lead: "Mit rund 75 kg passt bei 16 bis 20 Knoten Wind ein Parawing mit 4 bis 5 m². Bei 20 bis 25 Knoten sind es 2,5 bis 4 m². Wiegst du 15 kg weniger oder mehr, ändert sich die Grösse um einen halben bis einen ganzen Quadratmeter. Der Rechner zeigt dir deine Werte, auch für Board und Foil.",
    calc: {
      heading: "Dein Parawing-Rechner",
      weight: "Dein Gewicht",
      wind: "Wie viel Wind hast du?",
      winds: { "12-16": "12 bis 16 Knoten", "16-20": "16 bis 20 Knoten", "20-25": "20 bis 25 Knoten", "25-30": "25 bis 30 Knoten" },
      level: "Wie weit bist du?",
      levels: { first: "Erste Versuche mit dem Parawing", sure: "Ich fahre sicher" },
      wing: "Parawing",
      board: "Board",
      foil: "Frontflügel",
      litres: "Liter",
      hints: {
        light: "Für die ersten Versuche ist etwas mehr Wind besser, am besten gleichmässige 17 bis 20 Knoten.",
        lightSure: "Bei so wenig Wind hilft ein grösseres Foil als hier angezeigt. SROKA nennt für sehr Geübte mit 80 kg bis 1400 cm². Auch ein längeres Board mit mehr Litern hebt früher ab.",
        strong: "Für die ersten Versuche ist das schon viel Wind. Besser sind gleichmässige 17 bis 20 Knoten.",
        tooStrong: "Für die ersten Versuche ist das zu viel Wind. Warte auf gleichmässige 17 bis 20 Knoten.",
        smaller: "Ab 20 Knoten gehen die Angaben weit auseinander. Nimm im Zweifel die kleinere Grösse.",
      },
      note: "Richtwerte für konstanten Wind und einlagige Parawings, also mit nur einer Stoffschicht. Bei starken Böen gelten sie nicht. Du solltest schon foilen können.",
    },
    sections: [
      {
        heading: "Parawing-Grösse: Tabelle nach Gewicht und Wind",
        texts: [
          "Such die Spalte mit deinem Gewicht und dann die Zeile mit deinem Wind. Gemeint ist der Wind, der konstant weht, nicht die stärkste Böe. Die Tabelle gilt für einlagige Parawings und für Leute, die schon foilen können, zum Beispiel vom [Wingfoilen](/wingfoil).",
          "Ich bin Devin Hauser und fahre Rennen im iQFOiL und im Wingfoil. Daneben bin ich auch mit dem Parawing auf dem Wasser. Mit meinen 89 kg ergibt die Tabelle bei 16 bis 20 Knoten 4,5 bis 5,5 m². Die Zahlen sind Richtwerte aus den Quellen am Schluss, keine eigenen Messungen.",
        ],
        table: {
          ...sizeTable("de"),
          note: "Zusammengefasst aus Angaben von Duotone, SROKA und parawingfoil.com und verglichen mit den Windangaben zu 22 Modellen von 14 Herstellern. Unter 50 und über 100 kg gibt es zu wenig Angaben.",
        },
        points: [
          ["Eher der kleinere Wert", "Wenn du am gleichen Ort hin und her fährst. Dann musst du gegen den Wind zurück, und das geht mit zu viel Zug schlecht."],
          ["Eher der grössere Wert", "Wenn dein Board klein oder kurz ist. Dann brauchst du mehr Zug, bis du abhebst. Auf dem Foil ist das aber schnell zu viel. MACkite rät darum für die ersten Versuche zu einem grösseren Board. Damit reicht ein etwas kleinerer Parawing."],
          ["Am unteren Rand deiner Gewichtsklasse", "Nimm den kleineren Wert. Mit 50 kg darf es noch etwas weniger sein. Duotone nennt dort 3,4 m² für 11 bis 16 Knoten und 2,8 m² für 17 bis 21 Knoten."],
          ["Mit viel Übung", "Dann reicht oft weniger. Der Hersteller BRM (Boardriding Maui) zeigt das Winddiagramm eines sehr geübten Fahrers mit 77 kg. Auf einem Board mit 90 Litern nimmt er bei 16 bis 20 Knoten nur 3,4 m²."],
          ["Viel Wind", "Die Zeile mit 25 bis 30 Knoten gilt nur für Leute, die den Parawing schon sicher fahren. Für die ersten Versuche ist das zu viel Wind. Auch SROKA und F-One sehen so viel Wind nur für Erfahrene vor."],
          ["Starke Böen", "Dann stimmt die Tabelle nicht mehr. Laut MACkite kannst du den Zug kaum wegnehmen, solange der Parawing offen ist. Das Handbuch von F-One verlangt gleichmässigen Wind ohne Böen."],
        ],
      },
      {
        heading: "Windbereich beim Parawing: Wie genau sind die Zahlen?",
        texts: [
          "Rechne mit einem halben Quadratmeter Spielraum nach oben und unten. Genauer geht es nicht, weil die Hersteller für die gleiche Grösse verschiedene Windbereiche angeben. Bei 4 und 5 m² liegen die Untergrenzen nur 3 bis 5 Knoten auseinander. Bei den Obergrenzen sind es bis zu 12.",
        ],
        table: {
          head: ["Grösse", "Untergrenze", "Obergrenze"],
          rows: [
            ["3 m²", "15–23 Knoten", "28–40 Knoten"],
            ["4 m²", "14–17 Knoten", "23–35 Knoten"],
            ["5 m²", "10–15 Knoten", "20–32 Knoten"],
          ],
          note: "Angaben zu je neun aktuellen einlagigen Modellen. Die tiefsten und die höchsten Werte stammen von Cabrinha, Eleveight, Flysurfer, Ozone und SROKA. Ältere Modelle enden oft früher: Der Duotone Stash 2025 mit 4 m² ist nur für 12 bis 18 Knoten angegeben.",
        },
        points: [
          ["Die Obergrenze ist hoch angesetzt", "Der Ratgeber parawingfoil.com zieht davon 3 bis 5 Knoten ab. Auch in den Diagrammen von Ozone und BRM ist der beste Bereich viel schmaler als der ganze."],
          ["Ab 20 Knoten im Zweifel kleiner", "Dort gehen die Angaben am weitesten auseinander. Darum sind die Spannen in der ersten Tabelle dort auch breiter."],
          ["Die Tabelle zu deinem Modell zählt mehr", "Schau nach, für welches Gewicht sie gilt. Meistens sind es 75 oder 80 kg. Wiegst du 10 kg weniger, nimm rund einen halben Quadratmeter weniger. Wiegst du 10 kg mehr, nimm rund einen halben mehr."],
        ],
      },
      {
        heading: "Parawing oder Wing: Brauchst du die gleiche Grösse?",
        texts: [
          "Ungefähr ja, aber die Ratschläge gehen auseinander. parawingfoil.com schreibt, dass sich Wing-Grössen nicht direkt übertragen lassen. Die Seite verweist auf Tabellen nach Hersteller und Gewicht. Der US-Händler MACkite gibt ein Beispiel: Nimmst du sonst einen Wing mit 5 m², passt über 15 Knoten ein Parawing mit 4,3 m². Bei wenig Wind nahm ein Tester von MACkite einen Parawing mit 5,7 m². Andere mit ähnlichem Gewicht fuhren einen Wing mit 5 m².",
          "Der Hersteller Duotone hat für beide einen Grössenfinder. Zwischen 11 und 33 Knoten liegen der Parawing Stash und der Wing Unit in gut 8 von 10 Fällen höchstens einen halben Quadratmeter auseinander. Bei wenig Wind nennt Duotone für den Parawing aber die kleinere Grösse, MACkite die gleiche oder eine grössere.",
          "Deine Wing-Grösse findest du mit dem [Wingfoil-Rechner](/wingfoil/size-guide). Er fragt nach See oder Küste statt nach den Knoten und hat andere Gewichtsklassen. Vergleiche die beiden Ergebnisse darum nicht eins zu eins.",
        ],
        table: {
          head: ["Wann", "Parawing statt Wing", "Quelle"],
          rows: [
            ["Über 15 Knoten", "0,5–1\u00a0m² kleiner", "MACkite"],
            ["Unter 15 Knoten", "gleich oder mindestens 0,5\u00a0m² grösser", "MACkite"],
            ["11 bis 16 Knoten", "rund 0,5\u00a0m² kleiner", "Duotone"],
            ["Erste Versuche", "0,5\u00a0m² kleiner bis 0,5\u00a0m² grösser", "MACkite, Duotone"],
            ["Allgemein", "etwa gleich gross", "surf Magazin"],
          ],
          note: "Der grösste Stash 2026 hat 5,6 m². Auch darum nennt Duotone bei wenig Wind für den Parawing eine kleinere Grösse als für den Wing.",
        },
        points: [
          ["Bei viel Wind kleiner", "Ein Parawing zieht dich nach vorn, nicht nach oben. Sobald du fliegst, wirst du schneller, und der Zug nimmt noch zu."],
          ["Bei wenig Wind", "MACkite rät zur gleichen Grösse oder zu etwas mehr Fläche. Einen Wing kannst du beim Start kräftig pumpen, also auf und ab bewegen. Ein Parawing gibt dabei nach."],
        ],
      },
      {
        heading: "Parawing für Anfänger: Welche Grösse zuerst?",
        texts: [
          "Zwischen 70 und 90 kg fängst du am besten mit 4 oder 5 m² an. Bist du eher leicht oder weht es stärker, nimm 4 m². Bist du eher schwer oder weht es schwächer, nimm 5 m². Gut sind gleichmässige 17 bis 20 Knoten. MACkite, SROKA, Code Foils und parawingfoil.com nennen Werte, die dazu passen.",
          "Das Handbuch von F-One ist vorsichtiger. In seiner Windtabelle sind 7 bis 10 Knoten gut für Anfänger, und 17 bis 21 Knoten sind schon etwas für Könner. Anfänger sollen ihr Material im unteren Teil des Windbereichs fahren.",
          "Die einzelnen Schritte stehen unter [Parawing lernen](/parawing).",
        ],
        points: [
          ["Zuerst am Ufer öffnen", "Kannst du mit dem offenen Parawing nicht allein rückwärts gehen, zieht er zu stark. Dann packst du ihn wieder ein. So steht es im Handbuch von F-One. Zum Üben am Ufer reicht laut MACkite auch ein Tag mit schwächerem Wind."],
          ["Im Zweifel grösser oder kleiner?", "Die Quellen sind sich nicht einig. Duotone und parawingfoil.com raten am Anfang eher zu etwas mehr Fläche, damit du abhebst. MACkite warnt auch vor zu viel Zug, weil er auf dem Foil noch zunimmt. Flysurfer rät zur kleineren Grösse, vor allem an Land."],
          ["Kein böiger Wind", "Warte auf gleichmässigen Wind. Eine starke Böe kannst du mit dem Parawing kaum ausgleichen."],
        ],
      },
      {
        heading: "Ab wie viel Wind kannst du Parawing fahren?",
        texts: [
          "Für die ersten Versuche brauchst du etwa 15 Knoten. Kannst du es gut, geht es mit 5 m² und einem grossen Foil ab 10 bis 12 Knoten. SROKA nennt für sehr Geübte sogar 8 bis 10 Knoten. Der Hersteller Gong hält das Abheben bei 8 Knoten für unrealistisch.",
        ],
        table: {
          head: ["Was du schon kannst", "Mindestwind mit 5 m²"],
          rows: [
            ["Erste Versuche", "15 Knoten"],
            ["Geübt", "12 Knoten"],
            ["Sehr geübt", "8–10 Knoten"],
          ],
          note: "Ungefähre Werte von SROKA für 80 kg.",
        },
        points: [
          ["Kleinere Parawings", "Sie brauchen mehr Wind. Laut SROKA hebt ein sehr geübter Fahrer mit 80 kg mit 4 m² bei rund 13 Knoten ab. Mit 3 m² sind es rund 20 Knoten. Dazu gehören ein Board und ein Foil, die früh abheben. Mit weniger Übung oder einem kurzen Board brauchst du noch mehr Wind."],
          ["Langes Board", "Laut SROKA hebt es bei bis zu 5 Knoten weniger Wind ab als ein kurzes."],
          ["Nicht am Limit losfahren", "Fällt der Wind unter diese Werte, hebst du nicht mehr ab. Der Parawing trägt dich im Wasser nicht, und du treibst mit dem Board ab. Fahr darum nicht bei ablandigem Wind und nicht allein. Mehr zur Sicherheit steht unter [Parawing lernen](/parawing)."],
        ],
      },
      {
        heading: "Parawing-Board: Wie viele Liter brauchst du?",
        texts: [
          "Für die ersten Versuche nimmst du mehr Liter, als du Kilo wiegst. Fährst du sicher, reichen etwa so viele Liter wie Kilo. Gut passt ein mittellanges Board von rund 170 bis 200 cm. Ein kurzes Wingboard braucht mehr Wind oder einen grösseren Parawing.",
        ],
        table: {
          head: ["Was du schon kannst", "Rechnung", "Beispiel mit 75 kg"],
          rows: [
            ["Erste Versuche", "Gewicht +\u00a010 bis 40", `${boardExample("first")} Liter`],
            ["Du fährst sicher", "Gewicht −\u00a010 bis +\u00a010", `${boardExample("sure")} Liter`],
          ],
          note: "Zusammengefasst aus Duotone, Naish, SROKA, Windance, MACkite und parawingfoil.com. MACkite und parawingfoil.com rechnen schon am Anfang mit etwa deinem Gewicht.",
        },
      },
      {
        heading: "Parawing-Foil: Welche Fläche passt?",
        texts: [
          "Gemeint ist die Fläche des Frontflügels. Nimm zum Lernen das Foil, mit dem du beim Wingfoilen bei wenig Wind abhebst. Die Werte sind kleiner als im [Wingfoil-Rechner](/wingfoil/size-guide) für Einsteiger, weil du hier schon foilen kannst.",
          "Auch die Form zählt. Duotone nennt eine Aspect Ratio von 9 bis 12, MACkite 7 bis 9. Was das heisst, erklärt das [Foil-Glossar](/foil-glossar).",
        ],
        table: {
          head: ["Gewicht", "Erste Versuche", "Du fährst sicher"],
          rows: foilRows("de"),
          note: "Zusammengefasst aus Duotone, SROKA, Naish, Windance, MACkite, Code Foils und parawingfoil.com. Für sichere Fahrer unter 68 und über 82 kg nennt nur Duotone Werte nach Gewicht.",
        },
      },
      {
        heading: "Einlagig oder doppellagig: Was ist der Unterschied?",
        texts: ["Ein einlagiger Parawing (single skin) hat nur eine Stoffschicht. Ein doppellagiger (double skin) hat eine obere und eine untere. Die Tabelle oben gilt für einlagige."],
        points: [
          ["Einlagig", "Zieht laut Duotone bei gleicher Fläche stärker, lässt sich kleiner packen und saugt kein Wasser auf. parawingfoil.com empfiehlt diese Bauart für den ersten Parawing."],
          ["Doppellagig", "Fliegt ruhiger und kommt besser gegen den Wind. Für den gleichen Wind brauchst du mehr Fläche. Wie viel, steht in der Tabelle des Herstellers."],
          ["Hybrid", "Liegt dazwischen. Auch hier nimmst du die Tabelle des Herstellers."],
        ],
      },
    ],
    faqHeading: "Häufige Fragen",
    faq: [
      { q: "Welche Parawing-Grösse brauche ich mit 80\u00a0kg?", a: "Nimm 5 bis 6 m² bei 12 bis 16 Knoten und 4 bis 5 m² bei 16 bis 20 Knoten. Bei 20 bis 25 Knoten sind es 2,5 bis 4 m². Das gilt für einlagige Parawings und konstanten Wind.", structured: true },
      { q: "Welchen Windbereich hat ein Parawing mit 4\u00a0m²?", a: "Bei neun verglichenen aktuellen Modellen beginnt er bei 14 bis 17 Knoten und endet bei 23 bis 35 Knoten. Die Obergrenze ist oft hoch angesetzt.", structured: true },
      { q: "Welche Parawing-Grösse ist für Anfänger richtig?", a: "Mit 70 bis 90 kg meistens 4 oder 5 m², bei gleichmässigen 17 bis 20 Knoten. Bist du viel leichter, passt eher ein Parawing mit 3 bis 4 m². Bist du schwerer, nimmst du 5 m².", structured: true },
      { q: "Wie viele Parawings brauche ich?", a: "Einer genügt, wenn der Wind bei dir meist ähnlich stark ist. Für 75 bis 85 kg und 15 bis 25 Knoten nennt parawingfoil.com 4 bis 4,5 m². Hast du oft 10 bis über 25 Knoten, sind zwei besser. Zum Beispiel einer mit 5 bis 6 m² und einer mit 3 bis 3,5 m². Wiegst du weniger oder mehr, gelten die Grössen aus der Tabelle.", structured: true },
      { q: "Kann ich mein Wingboard zum Parawingen nehmen?", a: "Ja, wenn es genug Liter hat. Ein kurzes Board braucht mehr Wind oder einen grösseren Parawing. Für die ersten Versuche sind 10 bis 40 Liter mehr als dein Gewicht in Kilo gut.", structured: true },
      { q: "Kann ich mein Foil vom Wingfoilen nehmen?", a: "Ja. Nimm das Foil, mit dem du bei wenig Wind abhebst. Mit rund 75 kg sind das für die ersten Versuche 1100 bis 1400 cm².", structured: true },
      { q: "Was passiert, wenn der Parawing zu gross ist?", a: "Er zieht dich mit dem Wind weg, und du kommst kaum mehr zurück. Öffne ihn darum zuerst am Ufer. Kannst du damit nicht allein rückwärts gehen, ist er für diesen Wind zu gross.", structured: true },
    ],
    moreHeading: "Weiterlesen",
    sourcesHeading: "Quellen",
    sources: [
      { label: "Duotone: Stash 2026 mit Grössenfinder", href: duotone("de").stash },
      { label: "Duotone: Stash 2025, Board und Foil nach Gewicht", href: duotone("de").kit },
      { label: "Duotone: Wing Unit 2026 mit Grössenfinder", href: duotone("de").unit },
      { label: "Duotone: Fragen zum Parawing", href: duotone("de").faq },
      { label: "Duotone: Foilgrösse zum Lernen", href: DUOTONE_FOIL.de },
      { label: "SROKA: Parawing-Grösse (Englisch)", href: HREF.sroka },
      { label: "SROKA: Parawing bei wenig Wind (Englisch)", href: HREF.srokaLight },
      { label: "SROKA: Foil zum Parawing (Englisch)", href: HREF.srokaFoil },
      { label: "BRM: Winddiagramm eines Fahrers (Englisch)", href: HREF.brm },
      { label: "parawingfoil.com: Grössenratgeber (Englisch)", href: HREF.guide },
      { label: "parawingfoil.com: Boards und Foils (Englisch)", href: HREF.guideBoards },
      { label: "parawingfoil.com: Der erste Parawing (Englisch)", href: HREF.guideFirst },
      { label: "parawingfoil.com: Wenig Wind (Englisch)", href: HREF.guideLight },
      { label: "MACkite: Parawing oder Wing, welche Grösse (Englisch)", href: HREF.mackiteSize },
      { label: "MACkite: Parawing lernen (Englisch)", href: HREF.mackiteLearn },
      { label: "MACkite: Ein oder mehrere Parawings (Englisch)", href: HREF.mackiteSetup },
      { label: "MACkite: Tipps von Code Foils (Englisch)", href: HREF.codeFoils },
      { label: "Windance: Board und Foil nach Gewicht (Englisch)", href: HREF.windance },
      { label: "Gong: Mindestwind (Englisch)", href: HREF.gong },
      { label: "Naish Hatch: Board und Foil, bei MACkite (Englisch)", href: HREF.naish },
      { label: "Eleveight Chute: Windbereiche, bei MACkite (Englisch)", href: HREF.eleveight },
      { label: "Cabrinha Nomad: Windbereiche, bei MACkite (Englisch)", href: HREF.cabrinha },
      { label: "Ozone PowerPack: Windbereiche, bei MACkite (Englisch)", href: HREF.ozone },
      { label: "Ozone Pocket Rocket: Winddiagramm, bei MACkite (Englisch)", href: HREF.ozoneChart },
      { label: "Flysurfer: POW² mit Windbereichen", href: `${FLYSURFER.de}/pow2/` },
      { label: "Flysurfer: ZAP, Rat zur Grösse", href: `${FLYSURFER.de}/zap/` },
      { label: "F-One: Handbuch (PDF, Englisch)", href: HREF.fone },
      { label: "surf Magazin: Basics Parawingen", href: SURF.de },
    ],
    updated: "Aktualisiert am",
  },
  en: {
    title: "Parawing Size Chart by Weight and Wind",
    description:
      "What size parawing do you need? Size chart by rider weight for 12 to 30 knots, a calculator, plus board volume, foil size and parawing vs wing size.",
    name: "Parawing size chart",
    parent: "How to parawing",
    heading: "WHAT SIZE PARAWING DO YOU NEED?",
    lead: "At around 75 kg (165 lb), a parawing of 4 to 5 m² suits 16 to 20 knots of wind. In 20 to 25 knots you need 2.5 to 4 m². If you weigh 15 kg (33 lb) less or more, the size changes by 0.5 to 1 m². The calculator gives you your own numbers, including board and foil.",
    calc: {
      heading: "Your parawing calculator",
      weight: "Your weight",
      wind: "How much wind is there?",
      winds: { "12-16": "12 to 16 knots", "16-20": "16 to 20 knots", "20-25": "20 to 25 knots", "25-30": "25 to 30 knots" },
      level: "What is your level?",
      levels: { first: "First sessions with a parawing", sure: "I ride confidently" },
      wing: "Parawing",
      board: "Board",
      foil: "Front wing",
      litres: "litres",
      hints: {
        light: "For your first sessions, a little more wind is better. A steady 17 to 20 knots is best.",
        lightSure: "In wind this light, a bigger foil than shown here helps. For very experienced riders of 80 kg (176 lb), SROKA gives up to 1400 cm². A longer board with more litres also takes off earlier.",
        strong: "That is already a lot of wind for your first sessions. A steady 17 to 20 knots is better.",
        tooStrong: "That is too much wind for your first sessions. Wait for a steady 17 to 20 knots.",
        smaller: "Above 20 knots the figures differ a lot. If in doubt, take the smaller size.",
      },
      note: "Guide values for steady wind and single skin parawings, which have only one layer of fabric. They don't apply in strong gusts. You should already be able to foil.",
    },
    sections: [
      {
        heading: "Parawing size chart by weight and wind",
        texts: [
          "Find the column with your weight, then the row with your wind. That means the steady wind, not the strongest gust. The chart is for single skin parawings and for people who can already foil, for example from [wing foiling](/wingfoil).",
          "I'm Devin Hauser, and I race iQFOiL and wingfoil. I also go out with a parawing. At my 89 kg (196 lb), the chart gives 4.5 to 5.5 m² for 16 to 20 knots. The numbers are guide values from the sources listed at the end, not my own measurements.",
        ],
        table: {
          ...sizeTable("en"),
          note: `In pounds, the columns are ${poundRanges[0]}, ${poundRanges[1]} and ${poundRanges[2]} lb. Compiled from figures by Duotone, SROKA and parawingfoil.com, and compared with the wind ranges of 22 models from 14 makers. Below 50 kg and above 100 kg there is too little data.`,
        },
        points: [
          ["Go for the smaller value", "If you ride back and forth at the same spot. You have to get back upwind, and that is hard with too much pull."],
          ["Go for the bigger value", "If your board is small or short. You then need more pull to take off. Once you are on the foil, though, that is quickly too much. For your first sessions, MACkite therefore recommends a bigger board. A slightly smaller parawing is then enough."],
          ["At the lower end of your weight class", "Take the smaller value. At 50 kg (110 lb) it can be a little less still. Duotone gives 3.4 m² for 11 to 16 knots and 2.8 m² for 17 to 21 knots."],
          ["With a lot of practice", "You often need less then. The maker BRM (Boardriding Maui) shows the wind chart of a very experienced rider of 77 kg (170 lb). On a 90 litre board, that rider takes only 3.4 m² for 16 to 20 knots."],
          ["Strong wind", "The row for 25 to 30 knots is only for people who already ride a parawing confidently. It is too much wind for your first sessions. SROKA and F-One also see that much wind as something for experienced riders only."],
          ["Strong gusts", "The chart no longer works then. According to MACkite, you can hardly take the power off while the parawing is open. The F-One manual asks for steady wind without gusts."],
        ],
      },
      {
        heading: "Parawing wind range: how accurate are these numbers?",
        texts: [
          "Allow half a square metre either way. It can't be more exact than that, because makers give different wind ranges for the same size. For 4 and 5 m² their lower limits are only 3 to 5 knots apart. The upper limits differ by up to 12.",
        ],
        table: {
          head: ["Size", "Lower limit", "Upper limit"],
          rows: [
            ["3 m²", "15–23 knots", "28–40 knots"],
            ["4 m²", "14–17 knots", "23–35 knots"],
            ["5 m²", "10–15 knots", "20–32 knots"],
          ],
          note: "Figures for nine current single skin models in each size. The lowest and highest figures come from Cabrinha, Eleveight, Flysurfer, Ozone and SROKA. Older models often stop earlier: the 2025 Duotone Stash in 4 m² is only rated for 12 to 18 knots.",
        },
        points: [
          ["The upper limit is optimistic", "The guide parawingfoil.com takes 3 to 5 knots off it. In the charts from Ozone and BRM, the best range is also much narrower than the full one."],
          ["Above 20 knots, smaller if in doubt", "That is where the figures differ most. It is also why the ranges in the first chart are wider there."],
          ["The chart for your model counts more", "Check which weight it is for. Usually it is 75 or 80 kg (165 or 176 lb). If you weigh 10 kg (22 lb) less, take about half a square metre less. If you weigh 10 kg more, take about half a square metre more."],
        ],
      },
      {
        heading: "Parawing vs wing size: do you need the same?",
        texts: [
          "Roughly, yes, but the advice differs. parawingfoil.com says wing sizes don't carry over directly. It points to charts by brand and rider weight instead. The US shop MACkite gives an example: if you would normally use a 5 m² wing, take a 4.3 m² parawing in more than 15 knots. In light wind, one of its two testers took 5.7 m² while others of a similar weight were on 5 m² wings.",
          "The maker Duotone has a size finder for both. Between 11 and 33 knots, the Stash parawing and the Unit wing are usually close. In just over 8 out of 10 cases they are no more than half a square metre apart. In light wind, though, Duotone gives the smaller size for the parawing, while MACkite says the same or bigger.",
          "The [wing foil size calculator](/wingfoil/size-guide) gives you your wing size. It asks for lake or coast instead of knots and uses different weight classes. So don't compare the two results directly.",
        ],
        table: {
          head: ["When", "Parawing instead of wing", "Source"],
          rows: [
            ["Above 15 knots", "0.5–1\u00a0m² smaller", "MACkite"],
            ["Below 15 knots", "same or at least 0.5\u00a0m² bigger", "MACkite"],
            ["11 to 16 knots", "about 0.5\u00a0m² smaller", "Duotone"],
            ["First sessions", "0.5\u00a0m² smaller to 0.5\u00a0m² bigger", "MACkite, Duotone"],
            ["In general", "about the same", "surf Magazin"],
          ],
          note: "The biggest 2026 Stash is 5.6 m². That is one reason why Duotone's light-wind size is smaller for the parawing than for the wing. surf Magazin is a German magazine.",
        },
        points: [
          ["Smaller in strong wind", "A parawing pulls you forward, not up. Once you are flying you get faster, and the pull grows even more."],
          ["In light wind", "MACkite recommends the same size or a little more area. You can pump a wing hard to take off, but a parawing gives way when you pump it."],
        ],
      },
      {
        heading: "Parawing for beginners: which size first?",
        texts: [
          "Between 70 and 90 kg (154 and 198 lb), start with 4 or 5 m². If you are on the lighter side or the wind is stronger, take 4 m². If you are heavier or the wind is lighter, take 5 m². A steady 17 to 20 knots works well. MACkite, SROKA, Code Foils and parawingfoil.com give figures that match this.",
          "The F-One manual is more cautious. Its wind table calls 7 to 10 knots good for beginners and puts 17 to 21 knots at expert level. It tells beginners to use their gear in the lower part of its wind range.",
          "The individual steps are in [how to parawing](/parawing).",
        ],
        points: [
          ["Open it on the shore first", "If you can't walk backwards on your own with the parawing open, it pulls too hard. Pack it away again. That is what the F-One manual says. According to MACkite, a day with lighter wind is fine for practising on the shore."],
          ["Bigger or smaller if unsure?", "The sources disagree. Duotone and parawingfoil.com lean towards a slightly bigger size at first, so that you get on the foil. MACkite also warns about too much pull, because it builds once you are flying. Flysurfer recommends the smaller size, especially on land."],
          ["No gusty wind", "Wait for steady wind. With a parawing you can hardly make up for a strong gust."],
        ],
      },
      {
        heading: "How much wind do you need for parawinging?",
        texts: [
          "For your first sessions you need about 15 knots. Once you are good at it, 10 to 12 knots is enough with 5 m² and a large foil. SROKA even gives 8 to 10 knots for very experienced riders. The maker Gong considers taking off in 8 knots unrealistic.",
        ],
        table: {
          head: ["Your level", "Minimum wind with 5 m²"],
          rows: [
            ["First sessions", "15 knots"],
            ["Experienced", "12 knots"],
            ["Very experienced", "8–10 knots"],
          ],
          note: "Approximate figures from SROKA for 80 kg (176 lb).",
        },
        points: [
          ["Smaller parawings", "They need more wind. According to SROKA, a very experienced rider of 80 kg (176 lb) takes off with 4 m² in about 13 knots. With 3 m² it is about 20. That takes a board and a foil that take off early. With less practice or a short board, you need even more wind."],
          ["Long board", "According to SROKA, it takes off in up to 5 knots less wind than a short one."],
          ["Don't head out at the limit", "If the wind drops below these values, you can't take off any more. The parawing does not keep you afloat, and you drift with your board. So don't go out in offshore wind, and don't go alone. There is more about safety in [how to parawing](/parawing)."],
        ],
      },
      {
        heading: "Parawing board size: how many litres?",
        texts: [
          "For your first sessions, take more litres than you weigh in kilos. Once you ride confidently, about as many litres as kilos is enough. A mid-length board of about 170 to 200 cm (5'6\" to 6'6\") works well. A short wing board needs more wind or a bigger parawing.",
        ],
        table: {
          head: ["Your level", "Formula", "Example at 75 kg"],
          rows: [
            ["First sessions", "Weight +\u00a010 to 40", `${boardExample("first")} litres`],
            ["You ride confidently", "Weight −\u00a010 to +\u00a010", `${boardExample("sure")} litres`],
          ],
          note: "75 kg is 165 lb. Compiled from Duotone, Naish, SROKA, Windance, MACkite and parawingfoil.com. MACkite and parawingfoil.com recommend about as many litres as you weigh in kilos, even for your first sessions.",
        },
      },
      {
        heading: "Parawing foil size by weight",
        texts: [
          "Foil size here means the area of the front wing. To learn, use the foil you take off with in light wind when wing foiling. The values are smaller than in the [wing foil size calculator](/wingfoil/size-guide) for beginners. This table assumes that you can already foil.",
          "The shape counts as well. Duotone gives an aspect ratio of 9 to 12, MACkite 7 to 9. The [foiling glossary](/foil-glossar) explains what that means.",
        ],
        table: {
          head: ["Weight", "First sessions", "You ride confidently"],
          rows: foilRows("en"),
          note: "Compiled from Duotone, SROKA, Naish, Windance, MACkite, Code Foils and parawingfoil.com. For confident riders under 68 and over 82 kg, only Duotone gives figures by weight.",
        },
      },
      {
        heading: "Single skin or double skin: what is the difference?",
        texts: ["A single skin parawing has only one layer of fabric. A double skin one has an upper and a lower layer. The chart above is for single skin."],
        points: [
          ["Single skin", "According to Duotone, it pulls harder for the same area, packs smaller and does not soak up water. parawingfoil.com recommends it for your first parawing."],
          ["Double skin", "Flies more steadily and goes upwind better. For the same wind you need more area. The maker's chart tells you how much."],
          ["Hybrid", "Sits between the two. Use the maker's chart here too."],
        ],
      },
    ],
    faqHeading: "Common questions",
    faq: [
      { q: "What size parawing do I need at 80\u00a0kg (176\u00a0lb)?", a: "Take 5 to 6 m² in 12 to 16 knots and 4 to 5 m² in 16 to 20 knots. In 20 to 25 knots it is 2.5 to 4 m². That applies to single skin parawings and steady wind.", structured: true },
      { q: "What wind range does a 4\u00a0m² parawing have?", a: "Among nine current models it starts at 14 to 17 knots and ends at 23 to 35 knots. The upper limit is often optimistic.", structured: true },
      { q: "What size parawing is right for beginners?", a: "At 70 to 90 kg (154 to 198 lb), usually 4 or 5 m² in a steady 17 to 20 knots. If you are much lighter, 3 to 4 m² suits you better. If you are heavier, take 5 m².", structured: true },
      { q: "How many parawings do I need?", a: "One is enough if the wind at your spot is usually about the same. For 75 to 85 kg (165 to 187 lb) and 15 to 25 knots, parawingfoil.com suggests 4 to 4.5 m². If you often have anything from 10 to over 25 knots, two are better. For example, one of 5 to 6 m² and one of 3 to 3.5 m². If you weigh less or more, use the sizes in the chart.", structured: true },
      { q: "Can I use my wing board for parawinging?", a: "Yes, if it has enough litres. A short board needs more wind or a bigger parawing. For your first sessions, 10 to 40 litres more than your weight in kilos is good.", structured: true },
      { q: "Can I use my wing foiling foil?", a: "Yes. Use the one that takes off in light wind. At around 75 kg (165 lb) that is 1100 to 1400 cm² for your first sessions.", structured: true },
      { q: "What happens if the parawing is too big?", a: "It drags you downwind, and you can hardly get back. So open it on the shore first. If you can't walk backwards on your own with it, it is too big for that wind.", structured: true },
    ],
    moreHeading: "Read more",
    sourcesHeading: "Sources",
    sources: [
      { label: "Duotone: Stash 2026 with size finder", href: duotone("en").stash },
      { label: "Duotone: Stash 2025, board and foil by weight", href: duotone("en").kit },
      { label: "Duotone: Unit 2026 wing with size finder", href: duotone("en").unit },
      { label: "Duotone: parawing questions", href: duotone("en").faq },
      { label: "Duotone: foil size for learning", href: DUOTONE_FOIL.en },
      { label: "SROKA: parawing size", href: HREF.sroka },
      { label: "SROKA: parawinging in light wind", href: HREF.srokaLight },
      { label: "SROKA: foils for parawinging", href: HREF.srokaFoil },
      { label: "BRM: one rider's wind chart", href: HREF.brm },
      { label: "parawingfoil.com: size guide", href: HREF.guide },
      { label: "parawingfoil.com: boards and foils", href: HREF.guideBoards },
      { label: "parawingfoil.com: the first parawing", href: HREF.guideFirst },
      { label: "parawingfoil.com: light wind", href: HREF.guideLight },
      { label: "MACkite: parawing size compared with a wing", href: HREF.mackiteSize },
      { label: "MACkite: learning to parawing", href: HREF.mackiteLearn },
      { label: "MACkite: one parawing or several", href: HREF.mackiteSetup },
      { label: "MACkite: tips from Code Foils", href: HREF.codeFoils },
      { label: "Windance: board and foil by weight", href: HREF.windance },
      { label: "Gong: minimum wind", href: HREF.gong },
      { label: "Naish Hatch: board and foil, at MACkite", href: HREF.naish },
      { label: "Eleveight Chute: wind ranges, at MACkite", href: HREF.eleveight },
      { label: "Cabrinha Nomad: wind ranges, at MACkite", href: HREF.cabrinha },
      { label: "Ozone PowerPack: wind ranges, at MACkite", href: HREF.ozone },
      { label: "Ozone Pocket Rocket: wind chart, at MACkite", href: HREF.ozoneChart },
      { label: "Flysurfer: POW² with wind ranges", href: `${FLYSURFER.en}/pow2/` },
      { label: "Flysurfer: ZAP, advice on size", href: `${FLYSURFER.en}/zap/` },
      { label: "F-One: manual (PDF)", href: HREF.fone },
      { label: "surf Magazin: parawing basics", href: SURF.en },
    ],
    updated: "Updated on",
  },
};
