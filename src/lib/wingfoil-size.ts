import type { Lang } from "./i18n";
import type { FaqItem } from "./pumpfoil";

/**
 * Wingfoil-Grössen (seit 25.12.2026): Rechenregeln, Texte und Daten für Route,
 * Sitemap und Tests. Bewusst nur mit `import type`: Die Tests laden diese
 * Datei direkt.
 *
 * QUELLEN (gelesen am 25.12.2026):
 *   Wing nach Gewicht und Revier           surf Magazin, Wing-Ratgeber
 *   Board nach Gewicht und Vorerfahrung    surf Magazin, Board-Ratgeber
 *   Frontflügel                            surf Magazin, Foil-Ratgeber
 *   Mastlänge                              surf Magazin, 11.09.2023; Abweichung
 *                                          für Anfänger (60 bis 70 cm): MACkite
 *   Erfahrungen mit dem 5er-Wing           surf Magazin, sechs Fahrer nach ihren Grössen gefragt
 *   Gewicht + 20 bzw. + 30 bis 40 Liter    MACkite, Windance (Händler)
 * Dazu gelesen am 28.12.2026:
 *   Wing nach dem Wind des Tages           Windance, «Wing Size by Wind Chart»
 *   Aspect Ratio, Länge des Foils          surf Magazin, Foil-Ratgeber
 *   Windbereich eines Wings                surf Magazin, Wing-Ratgeber: Der Bereich
 *                                          ist 10 bis 15 Knoten BREIT. Gemeint ist
 *                                          nicht Wind von 10 bis 15 Knoten.
 *
 * Alle Werte sind Richtwerte dieser Quellen, keine eigenen Messungen. Nur der
 * Abschnitt `own` nennt Devins eigenes Material (Angaben Devin, 25.12.2026).
 * Marken und Einsatzbereiche nach Wind hat er nicht genannt: nicht ergänzen.
 */
export const WING_SIZE_PATH = "/wingfoil/size-guide";
export const WING_SIZE_PUBLISHED = "2026-12-25";
export const WING_SIZE_UPDATED = "2026-12-30";

export const WEIGHT_MIN = 40;
export const WEIGHT_MAX = 120;
export const WEIGHT_START = 75;

export type Spot = "lake" | "coast";
export type Level = "new" | "sport" | "foil" | "pro";
export type Range = [from: number, to: number];

export const SPOTS: Spot[] = ["lake", "coast"];
export const LEVELS: Level[] = ["new", "sport", "foil", "pro"];

/** Wing in m²; `below` ist die Obergrenze der Gewichtsklasse in kg (exklusiv). */
export const WING_ROWS: { below: number; lake: Range; coast: Range }[] = [
  { below: 60, lake: [4.5, 5], coast: [4, 4.5] },
  { below: 75, lake: [5, 5.5], coast: [4.5, 5] },
  { below: 95, lake: [5.5, 6.5], coast: [5, 5.5] },
  { below: Infinity, lake: [6, 7], coast: [5.5, 6.5] },
];

/** Wing in m² nach dem Wind des Tages in Knoten, für Einsteiger unter und ab 75 kg (Windance). */
export const WIND_ROWS: { wind: Range; light: Range; heavy: Range }[] = [
  { wind: [12, 16], light: [4.5, 5.5], heavy: [5, 6.5] },
  { wind: [16, 20], light: [4, 5], heavy: [4.5, 6] },
  { wind: [20, 25], light: [3, 4.5], heavy: [3.5, 5] },
];

/** Frontflügel in cm². */
export const FOIL_ROWS: { below: number; learn: Range; skilled: Range }[] = [
  { below: 70, learn: [1300, 1500], skilled: [900, 1200] },
  { below: 85, learn: [1500, 1700], skilled: [1000, 1300] },
  { below: Infinity, learn: [1700, 2000], skilled: [1200, 1500] },
];

/** Liter, die zum Körpergewicht dazukommen. */
export const BOARD_EXTRA: Record<Level, Range> = {
  new: [70, 80],
  sport: [40, 50],
  foil: [30, 40],
  pro: [-5, 5],
};

export function wingSizes(weight: number, spot: Spot, level: Level): { wing: Range; board: Range; foil: Range } {
  const wing = WING_ROWS.find((row) => weight < row.below)!;
  const foil = FOIL_ROWS.find((row) => weight < row.below)!;
  const [from, to] = BOARD_EXTRA[level];
  return {
    wing: wing[spot],
    board: [weight + from, weight + to],
    foil: level === "pro" ? foil.skilled : foil.learn,
  };
}

export const formatRange = ([from, to]: Range, lang: Lang) => {
  const n = (value: number) => (lang === "de" ? String(value).replace(".", ",") : String(value));
  return `${n(from)}–${n(to)}`;
};

type Pair = [title: string, text: string];
type Table = { head: string[]; rows: string[][]; note: string };

export type WingSizeText = {
  /** Titel-Fragment, das Layout hängt « | Devin Hauser» an. */
  title: string;
  description: string;
  name: string;
  heading: string;
  lead: string;
  about: string;
  calc: {
    heading: string;
    weight: string;
    spot: string;
    spots: Record<Spot, string>;
    level: string;
    levels: Record<Level, string>;
    wing: string;
    board: string;
    foil: string;
    litres: string;
    rent: string;
    note: string;
  };
  wingHeading: string;
  wing: string[];
  wingTable: Table;
  windHeading: string;
  wind: string[];
  windTable: Table;
  boardHeading: string;
  board: string[];
  boardTable: Table;
  foilHeading: string;
  foil: string[];
  foilTable: Table;
  ownHeading: string;
  ownIntro: string;
  own: Pair[];
  ownNote: string;
  mastHeading: string;
  mast: Pair[];
  mistakesHeading: string;
  mistakes: Pair[];
  faqHeading: string;
  faq: FaqItem[];
  moreHeading: string;
  sourcesHeading: string;
  sources: { label: string; href: string }[];
  updated: string;
};

const SURF = "https://www.surf-magazin.de";
const HREF = {
  wing: `${SURF}/wingsurfen/how-to/tipps-und-tricks/wingsurfen-lernen-das-richtige-material/`,
  wingEn: `${SURF}/en/wingsurfing/how-to/tips-and-tricks/learning-to-wing-surf-size-grips-valve-system-how-to-find-the-right-wing/`,
  board: `${SURF}/wingsurfen/how-to/fahrtechnik/wingsurfen-lernen-die-passende-brettgroesse/`,
  foil: `${SURF}/wingsurfen/how-to/tipps-und-tricks/wingsurfen-lernen-so-findest-du-das-passende-foil/`,
  foilEn: `${SURF}/en/wingsurfing/how-to/tips-and-tricks/learn-to-wingsurf-how-to-find-the-right-foil-basics-and-advice/`,
  mast: "https://www.surf-magazin.de/wingsurfen/how-to/fahrtechnik/welche-mastlaenge-zum-foilen-sinn-macht/",
  mastEn: `${SURF}/en/wingsurfing/how-to/tutorials/foils-for-wingsurfing-which-length-makes-sense-for-a-foil-mast/`,
  mackiteMast: "https://www.mackiteboarding.com/news/what-size-mast-for-wing-foiling-a-complete-guide/",
  riders: `${SURF}/wingsurfen/how-to/tipps-und-tricks/welche-groessenabstufung-bei-wings-sinn-macht/`,
  mackite: "https://www.mackiteboarding.com/news/what-size-wing-foil-board-is-right-for-you/",
  windance: "https://www.windance.com/blogs/wing-foiling/wing-foil-board-size-chart",
  windanceWind: "https://www.windance.com/blogs/wing-foiling/wing-size-by-wind-chart",
};

/** Englische Leser rechnen oft in Pfund, darum stehen beide Einheiten da. */
export const pounds = (kg: number) => Math.round(kg * 2.20462);

function weightLabel(rows: { below: number }[], index: number, lang: Lang): string {
  const { below } = rows[index];
  if (index === 0) return lang === "de" ? `unter ${below} kg` : `under ${below} kg (${pounds(below)} lb)`;
  const from = rows[index - 1].below;
  if (below === Infinity) return lang === "de" ? `ab ${from} kg` : `${from} kg (${pounds(from)} lb) and up`;
  const to = below - 1;
  return lang === "de" ? `${from} bis ${to} kg` : `${from} to ${to} kg (${pounds(from)} to ${pounds(to)} lb)`;
}

const wingRows = (lang: Lang) =>
  WING_ROWS.map((row, i) => [weightLabel(WING_ROWS, i, lang), `${formatRange(row.lake, lang)} m²`, `${formatRange(row.coast, lang)} m²`]);
const windRows = (lang: Lang) =>
  WIND_ROWS.map((row) => [
    `${formatRange(row.wind, lang)} ${lang === "de" ? "Knoten" : "knots"}`,
    `${formatRange(row.light, lang)} m²`,
    `${formatRange(row.heavy, lang)} m²`,
  ]);
const foilRows = (lang: Lang) =>
  FOIL_ROWS.map((row, i) => [weightLabel(FOIL_ROWS, i, lang), `${formatRange(row.learn, lang)} cm²`, `${formatRange(row.skilled, lang)} cm²`]);

export const WING_SIZE_TEXT: Record<Lang, WingSizeText> = {
  de: {
    title: "Wingfoil-Grösse berechnen: Wing, Board, Foil",
    description:
      "Welche Wing-Grösse, wie viel Liter Board und welches Foil passen zu deinem Gewicht? Rechner und Tabellen für Anfänger und Fortgeschrittene.",
    name: "Wingfoil-Grössen berechnen",
    heading: "WELCHE WINGFOIL-GRÖSSE BRAUCHST DU?",
    lead: "Fängst du mit 75 kg auf dem See an, passt ein Wing von 5,5 bis 6,5 m². Dazu nimmst du ein Board mit 115 bis 125 Litern und einen Frontflügel von 1500 bis 1700 cm². Die Liter gelten, wenn du schon einen Wassersport kannst. Deine eigenen Werte bekommst du im Rechner.",
    about:
      "Ich bin Devin Hauser aus der Schweiz und fahre Rennen im iQFOiL und im Wingfoil. Die Zahlen hier sind Richtwerte aus Fachratgebern, die Quellen stehen am Schluss. Ein Shop oder eine Schule an deinem Spot kann sie mit dir verfeinern.",
    calc: {
      heading: "Dein Grössenrechner",
      weight: "Dein Gewicht",
      spot: "Wo fährst du?",
      spots: { lake: "See, meist 6 bis 15 Knoten", coast: "Küste, meist 12 bis über 20 Knoten" },
      level: "Was kannst du schon?",
      levels: {
        new: "Noch kein Wassersport",
        sport: "Windsurfen, Kiten, Surfen oder SUP",
        foil: "Foilen mit Windsurf oder Kite",
        pro: "Wingfoil mit Halse und Wende",
      },
      wing: "Wing",
      board: "Board",
      foil: "Frontflügel",
      litres: "Liter",
      rent: "So ein grosses Board brauchst du nur am Anfang. Miete es zuerst oder nimm einen Kurs.",
      note: "Richtwerte für eine einzige Wing-Grösse. Aufblasbares Board: 10 bis 20 Liter mehr nehmen.",
    },
    wingHeading: "Wing-Grösse nach Gewicht",
    wing: [
      "Zwei Dinge zählen am meisten: dein Gewicht und der Wind an deinem Spot. Je schwerer du bist und je schwächer der Wind ist, desto grösser muss der Wing sein.",
      "Auf dem See ist der Wind oft schwächer als an der Küste. Darum brauchst du auf dem See einen etwas grösseren Wing.",
      "Es gibt auch eine eigene [Parawing-Tabelle nach Gewicht und Wind](/parawing/size-guide).",
    ],
    wingTable: {
      head: ["Gewicht", "See, 6 bis 15 Knoten", "Küste, 12 bis über 20 Knoten"],
      rows: wingRows("de"),
      note: "Gedacht für alle, die nur einen Wing kaufen und damit bei möglichst vielen Windstärken fahren wollen.",
    },
    windHeading: "Welcher Wing bei wie viel Wind?",
    wind: [
      "Hast du mehrere Wings zur Auswahl, zum Beispiel im Kurs oder beim Mieten, richtest du dich nach dem Wind des Tages.",
      "Diese Werte stammen vom US-Händler Windance. Sie sind etwas anders abgestuft als die Tabelle oben, liegen aber im selben Bereich.",
    ],
    windTable: {
      head: ["Wind", "Unter 75 kg", "Ab 75 kg"],
      rows: windRows("de"),
      note: "Richtwerte für den Anfang. Unter 12 Knoten nennt Windance nur Grössen für Geübte, weil du dann einen grossen Wing und ein Foil brauchst, das früh abhebt. Weht es auf deinem See meist schwächer, nimm die Werte aus der ersten Tabelle und dazu einen grossen Frontflügel. Über 20 Knoten gehst du erst hinaus, wenn du sicher in beide Richtungen foilst.",
    },
    boardHeading: "Wie viel Liter braucht dein Board?",
    board: [
      "Das Volumen rechnest du aus deinem Gewicht in Kilo plus einem Zuschlag. Wie gross der Zuschlag ist, hängt davon ab, was du schon kannst.",
      "Die Ratgeber sind sich nicht einig. Der US-Händler MACkite rechnet für das erste Board mit Gewicht plus 20 Liter, Windance mit plus 30 bis 40. Das surf Magazin rechnet je nach Erfahrung mit plus 30 bis 80. Mehr Liter machen den Anfang leichter. Ein kleineres Board passt dir dafür länger.",
    ],
    boardTable: {
      head: ["Was du schon kannst", "Rechnung", "Beispiel mit 80 kg"],
      rows: [
        ["Noch kein Wassersport", "Gewicht + 70 bis 80", "150–160 Liter, besser mieten"],
        ["Anderer Wassersport", "Gewicht + 40 bis 50", "120–130 Liter"],
        ["Foilen mit Windsurf oder Kite", "Gewicht + 30 bis 40", "110–120 Liter"],
        ["Wingfoil mit Halse und Wende", "Gewicht − 5 bis + 5", "75–85 Liter"],
      ],
      note: "Regeln des surf Magazins. Aufblasbare Boards 10 bis 20 Liter grösser wählen.",
    },
    foilHeading: "Foil-Grösse nach Gewicht",
    foil: [
      "Mit der Foil-Grösse ist die Fläche des Frontflügels gemeint. Ein grosser Flügel hebt dich schon bei wenig Tempo aus dem Wasser und liegt ruhig. Ein kleiner ist schneller und wendiger, verlangt aber mehr Tempo beim Start.",
      "Neben der Fläche zählt auch die Form. Was die Aspect Ratio ist, erklärt das [Foil-Glossar](/foil-glossar). Welche Aspect Ratio für den Anfang passt, steht unten bei den Fragen.",
    ],
    foilTable: {
      head: ["Gewicht", "Anfang oder wenig Wind", "Wenn du sicher fährst"],
      rows: foilRows("de"),
      note: "Linke Spalte für 8 bis 15 Knoten Wind, rechte für 10 bis 20 Knoten.",
    },
    ownHeading: "Was ich selbst fahre",
    ownIntro: "Ich wiege 89 kg und fahre Wingfoil-Rennen. Das ist mein Material:",
    own: [
      ["Wing: 4,5 / 5,5 / 6,5 / 7,4 m²", "Vier Grössen, je etwa einen Quadratmeter auseinander. Je weniger Wind, desto grösser der Wing."],
      ["Board: 86 oder 100 Liter", "Das kleine hat etwa so viele Liter, wie ich Kilo wiege. Das grosse hat 14 Liter mehr."],
      ["Frontflügel: 540 cm²", "Das ist viel kleiner als in der Tabelle oben. So ein Flügel ist schnell, braucht aber viel Tempo, bis er dich trägt."],
    ],
    ownNote: "Bitte nicht für den Anfang kopieren. Nach den Tabellen oben passt mit 89 kg am Anfang ein Frontflügel von 1700 bis 2000 cm². Beim Board sind es je nach Erfahrung 119 bis 169 Liter.",
    mastHeading: "Wie lang soll der Mast sein?",
    mast: [
      ["50 bis 70 cm", "Für Spots mit wenig Wassertiefe. Im Kurs bekommst du manchmal noch kürzere Masten, damit du dich an die Höhe gewöhnst."],
      ["75 bis 90 cm", "Passt an fast allen Spots, egal wie gut du fährst. Als Anfänger kaufst du am besten 75 bis 85 cm: So bleibt dir mehr Zeit, die Flughöhe zu korrigieren."],
      ["85 bis 95 cm", "Für steile Wellen und Rennen. Das Board schlägt weniger auf die Wellen, und das Foil bleibt eher im Wasser."],
    ],
    mistakesHeading: "4 Fehler beim Kauf",
    mistakes: [
      ["Das Board zu klein kaufen", "Es wackelt und sinkt ein. Du brauchst deine Kraft fürs Stehen statt fürs Fliegen."],
      ["Gleich ein Riesenboard kaufen", "Nach wenigen Wochen kann es dir zu gross sein. Miete für den Anfang und kaufe eine Nummer kleiner."],
      ["Nur auf den Wing schauen", "Wing und Foil arbeiten zusammen. Mit einem grösseren Frontflügel kommst du mit weniger Wing aus."],
      ["Für den stärksten Tag kaufen", "Nimm die Grösse für den Wind, den du am häufigsten hast."],
    ],
    faqHeading: "Häufige Fragen",
    faq: [
      { q: "Welche Wing-Grösse ist für Anfänger richtig?", a: "Das hängt von deinem Gewicht und vom Wind an deinem Spot ab. Auf dem See passen mit 60 bis 74 kg etwa 5 bis 5,5 m². Mit 75 bis 94 kg sind es 5,5 bis 6,5 m². An der Küste weht meist mehr Wind. Dort genügen je nach Gewicht 4,5 bis 5,5 m². Viele fangen mit 5 m² an. Das surf Magazin hat erfahrene Hobbyfahrer nach ihren Wing-Grössen gefragt. Zwei mit 90 Kilo würden als ersten Wing 5 m² nehmen, ein dritter begann mit rund 6,4 m².", structured: true },
      { q: "Wie viel Liter soll ein Wingfoil-Board für Anfänger haben?", a: "Dein Gewicht in Kilo plus 40 bis 50 Liter, wenn du schon einen anderen Wassersport kannst. Mit 80 kg sind das 120 bis 130 Liter. Ganz ohne Erfahrung sind 70 bis 80 Liter Zuschlag angenehm, am besten gemietet.", structured: true },
      { q: "Welche Foil-Grösse passt zu meinem Gewicht?", a: "Unter 70 kg passt am Anfang ein Frontflügel von 1300 bis 1500 cm². Von 70 bis 84 kg sind es 1500 bis 1700 cm². Ab 85 kg sind es 1700 bis 2000 cm².", structured: true },
      { q: "Welche Aspect Ratio passt für Anfänger?", a: "Eine niedrige bis mittlere. Die Aspect Ratio sagt, wie lang und schmal der Frontflügel ist. Laut surf Magazin hebt ein Frontflügel mit einer Aspect Ratio unter 6,5 schon bei wenig Tempo ab und passt gut für den Einstieg. Zwischen 6,5 und 9 liegen die Allrounder. Über 9 gleitet er weit, verlangt aber mehr Übung. Auch die Länge zählt. Miss von der Vorderkante des Frontflügels bis zur Hinterkante des Stabilisators. Ab 65 cm liegt das Foil ruhiger und verzeiht Fehler.", structured: true },
      { q: "Welche Mastlänge ist beim Wingfoilen für Anfänger gut?", a: "Das surf Magazin rät zu 75 bis 85 cm, auch für Anfänger. Der US-Händler MACkite empfiehlt für den Start 60 bis 70 cm, weil du näher am Wasser bleibst. Bei wenig Wassertiefe brauchst du auf jeden Fall einen kürzeren Mast.", structured: true },
      { q: "Reicht ein einziger Wing?", a: "Am Anfang ja. Zwischen dem schwächsten und dem stärksten Wind, den ein Wing abdeckt, liegen laut surf Magazin 10 bis 15 Knoten. Das geht, weil du ihn in Böen neutral stellen kannst. Später lohnt sich ein zweiter, zum Beispiel 4 m² zu deinem 5er.", structured: true },
      { q: "Ist ein aufblasbares Board gut?", a: "Es ist leicht zu transportieren und praktisch bei grossen Volumen. Bei wenig Wind kommt es etwas schlechter ins Gleiten. Wähle es 10 bis 20 Liter grösser als ein festes Board.", structured: true },
    ],
    moreHeading: "Weiterlesen",
    sourcesHeading: "Quellen",
    sources: [
      { label: "surf Magazin: Den passenden Wing finden", href: HREF.wing },
      { label: "surf Magazin: Die passende Brettgrösse", href: HREF.board },
      { label: "surf Magazin: Das passende Foil", href: HREF.foil },
      { label: "surf Magazin: Welche Mastlänge ist sinnvoll?", href: HREF.mast },
      { label: "MACkite: Mastlänge (englisch)", href: HREF.mackiteMast },
      { label: "surf Magazin: Welche Wing-Grössen Sinn machen", href: HREF.riders },
      { label: "MACkite: Boardgrösse (englisch)", href: HREF.mackite },
      { label: "Windance: Boardvolumen (englisch)", href: HREF.windance },
      { label: "Windance: Wing-Grösse nach Wind (englisch)", href: HREF.windanceWind },
    ],
    updated: "Stand",
  },
  en: {
    title: "Wing Foil Size Calculator and Chart by Weight",
    description:
      "What size wing, board and front wing do you need? Free wing foil size calculator plus charts by weight and wind, for beginners and confident riders.",
    name: "Wing foil size calculator",
    heading: "WHAT WING FOIL SIZE DO YOU NEED?",
    lead: "If you weigh 75 kg (165 lb) and are learning on a lake, a wing of 5.5 to 6.5 m² is about right. Add a board of 115 to 125 litres and a front wing of 1500 to 1700 cm². The litres apply if you already do another water sport. Use the calculator to get your own numbers.",
    about:
      "I'm Devin Hauser from Switzerland, and I race iQFOiL and wingfoil. The numbers here are guide values from specialist guides, with the sources listed at the end. A shop or school at your spot can help you fine-tune them.",
    calc: {
      heading: "Your size calculator",
      weight: "Your weight",
      spot: "Where do you ride?",
      spots: { lake: "Lake, mostly 6 to 15 knots", coast: "Coast, mostly 12 to 20+ knots" },
      level: "What can you already do?",
      levels: {
        new: "No water sports yet",
        sport: "Windsurfing, kiting, surfing or SUP",
        foil: "Windfoiling or kitefoiling",
        pro: "Wing foiling with jibes and tacks",
      },
      wing: "Wing",
      board: "Board",
      foil: "Front wing",
      litres: "litres",
      rent: "You only need a board this big at the very start. Rent it first or take a lesson.",
      note: "Guide values for a single wing size. Inflatable board: add another 10 to 20 litres.",
    },
    wingHeading: "Wing size chart by weight",
    wing: [
      "Two things matter most: your weight and the wind at your spot. The heavier you are and the lighter the wind, the bigger the wing has to be.",
      "Lakes often have less wind than the coast. That is why you need a slightly bigger wing on a lake.",
      "There is also a separate [parawing size chart by weight and wind](/parawing/size-guide).",
    ],
    wingTable: {
      head: ["Weight", "Lake, 6 to 15 knots", "Coast, 12 to 20+ knots"],
      rows: wingRows("en"),
      note: "For riders who buy only one wing and want to use it in as many wind strengths as possible.",
    },
    windHeading: "Wing size by wind speed",
    wind: [
      "If you have several wings to choose from, for example in a lesson or when renting, go by the wind on the day.",
      "These figures come from the US shop Windance. The steps differ a little from the chart above, but they are in the same range.",
    ],
    windTable: {
      head: ["Wind", `Under 75 kg (${pounds(75)} lb)`, `75 kg (${pounds(75)} lb) and up`],
      rows: windRows("en"),
      note: "Guide values for beginners. Below 12 knots Windance only gives sizes for advanced riders, because you then need a big wing and a foil that lifts early. If your lake usually has less wind than that, use the first chart and a large front wing. Above 20 knots, wait until you can foil confidently in both directions.",
    },
    boardHeading: "How many litres should your board have?",
    board: [
      "Take your weight in kilos and add some litres on top. How many depends on what you can already do.",
      "The guides don't agree. For a first board, the US shop MACkite uses weight plus 20 litres and Windance plus 30 to 40. The German surf Magazin adds 30 to 80, depending on experience. More litres make the start easier. Fewer litres mean the board will suit you for longer.",
    ],
    boardTable: {
      head: ["What you can already do", "Formula", `Example at 80 kg (${pounds(80)} lb)`],
      rows: [
        ["No water sports yet", "Weight + 70 to 80", "150–160 litres, best rented"],
        ["Another water sport", "Weight + 40 to 50", "120–130 litres"],
        ["Windfoiling or kitefoiling", "Weight + 30 to 40", "110–120 litres"],
        ["Wing foiling with jibes and tacks", "Weight − 5 to + 5", "75–85 litres"],
      ],
      note: "Rules of thumb from surf Magazin. Choose inflatable boards 10 to 20 litres bigger.",
    },
    foilHeading: "Foil size chart by weight",
    foil: [
      "Foil size means the area of the front wing. A big one lifts you at low speed and feels calm. A small one is faster and more agile, but it needs more speed to take off.",
      "The shape counts as well as the area. The [foiling glossary](/foil-glossar) explains the term aspect ratio. The questions below say which aspect ratio suits beginners.",
    ],
    foilTable: {
      head: ["Weight", "Beginner or light wind", "Once you ride confidently"],
      rows: foilRows("en"),
      note: "Left column for 8 to 15 knots of wind, right column for 10 to 20 knots.",
    },
    ownHeading: "What I ride myself",
    ownIntro: "I weigh 89 kg (196 lb) and race wingfoil. This is my gear:",
    own: [
      ["Wing: 4.5, 5.5, 6.5 and 7.4 m²", "Four sizes, each about one square metre apart. The less wind, the bigger the wing."],
      ["Board: 86 or 100 litres", "The small one has about as many litres as I weigh in kilos. The big one has 14 litres more."],
      ["Front wing: 540 cm²", "That is much smaller than in the chart above. A wing like this is fast, but it needs a lot of speed before it carries you."],
    ],
    ownNote: "Please do not copy this as a beginner. Going by the charts above, a front wing of 1700 to 2000 cm² suits a beginner weighing 89 kg. The board should have 119 to 169 litres, depending on experience.",
    mastHeading: "Wing foil mast length: how long should it be?",
    mast: [
      ["50 to 70 cm", "For spots with shallow water. Schools sometimes use even shorter masts to help you get used to the height."],
      ["75 to 90 cm", "Works at almost every spot, whatever your level. For beginners, 75 to 85 cm is the best buy: it gives you more time to correct your height."],
      ["85 to 95 cm", "For steep waves and racing. The board hits the waves less often and the foil is more likely to stay in the water."],
    ],
    mistakesHeading: "4 buying mistakes",
    mistakes: [
      ["Buying a board that is too small", "It wobbles and sinks. You spend your energy on standing instead of flying."],
      ["Buying a giant board straight away", "It can feel too big after a few weeks. Rent at first, then buy one size smaller."],
      ["Looking only at the wing", "Wing and foil work together. With a bigger front wing on the foil, you can use a smaller wing in your hands."],
      ["Buying for the windiest day", "Pick the size for the wind you get most often."],
    ],
    faqHeading: "Frequently asked questions",
    faq: [
      { q: "What wing size is right for beginners?", a: "That depends on your weight and the wind at your spot. On a lake, take about 5 to 5.5 m² at 60 to 74 kg (132 to 163 lb). At 75 to 94 kg (165 to 207 lb), take 5.5 to 6.5 m². The coast usually has more wind. There, 4.5 to 5.5 m² is enough, depending on your weight. Many riders start with 5 m². The German surf Magazin asked some experienced recreational riders about their wing sizes. Two riders of 90 kg (198 lb) would take 5 m² as their first wing, and a third started with about 6.4 m².", structured: true },
      { q: "What volume should a beginner wing foil board have?", a: "Your weight in kilos plus 40 to 50 litres if you already do another water sport. At 80 kg (176 lb) that is 120 to 130 litres. With no experience at all, 70 to 80 extra litres feel comfortable, ideally on a rented board.", structured: true },
      { q: "What foil size do I need for my weight?", a: "Under 70 kg (154 lb), start with a front wing of 1300 to 1500 cm². From 70 to 84 kg (154 to 185 lb), take 1500 to 1700 cm². From 85 kg (187 lb) up, take 1700 to 2000 cm².", structured: true },
      { q: "What aspect ratio is best for beginners?", a: "A low to medium one. Aspect ratio tells you how long and narrow the front wing is. According to surf Magazin, a front wing with an aspect ratio below 6.5 takes off at low speed and is a good choice for beginners. The all-rounders sit between 6.5 and 9. Above 9 it glides far but takes more practice. Length counts too. Measure from the front edge of the front wing to the back edge of the stabiliser. At 65 cm or more, the foil flies more steadily and forgives mistakes.", structured: true },
      { q: "What is the best wing foil mast length for beginners?", a: "The German surf Magazin recommends 75 to 85 cm, even for beginners. The US shop MACkite suggests 60 to 70 cm at the start, because you stay closer to the water. In shallow water you need a shorter mast in any case.", structured: true },
      { q: "Is one wing enough?", a: "At the start, yes. According to surf Magazin there are 10 to 15 knots between the lightest and the strongest wind one wing can handle. That works because you can hold it neutral in gusts. Later a second one is worth buying, for example a 4 m² to go with your 5 m².", structured: true },
      { q: "Is an inflatable board any good?", a: "It is easy to transport and practical at high volumes. In light wind it gets going a little less easily. Choose one that is 10 to 20 litres bigger than a hard board.", structured: true },
    ],
    moreHeading: "Read on",
    sourcesHeading: "Sources",
    sources: [
      { label: "surf Magazin: Finding the right wing", href: HREF.wingEn },
      { label: "surf Magazin: Board size (German)", href: HREF.board },
      { label: "surf Magazin: Finding the right foil", href: HREF.foilEn },
      { label: "surf Magazin: What length of foil mast makes sense?", href: HREF.mastEn },
      { label: "MACkite: Mast size", href: HREF.mackiteMast },
      { label: "surf Magazin: Which wing sizes make sense (German)", href: HREF.riders },
      { label: "MACkite: Board size", href: HREF.mackite },
      { label: "Windance: Board volume", href: HREF.windance },
      { label: "Windance: Wing size by wind", href: HREF.windanceWind },
    ],
    updated: "Updated",
  },
};
