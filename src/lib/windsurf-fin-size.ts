import type { Lang } from "./i18n";
import type { IqfoilRulesText } from "./iqfoil-rules";

/**
 * Windsurf-Finne: Länge nach Segel, Boardbreite und Gewicht (seit 30.12.2026).
 * Rechenregel, Texte und Daten für Route, Sitemap und Tests. Bewusst nur mit
 * `import type`: Die Tests laden diese Datei direkt.
 *
 * DIE FORMEL IST EINE EIGENE NÄHERUNG. Sie steht so in keiner Quelle, sondern
 * ist aus den Tafeln der Hersteller gerechnet und auf einfache Zahlen gerundet.
 *
 * QUELLEN (gelesen am 29. und 30.12.2026):
 *   Länge nach Segel und Breite         Select (Tafeln), Maui Ultra Fins (Slalom, Ride, X-Wave)
 *   Serienfinnen, Breite, Segel         Severne (Fox, Dyno), JP, Patrik (Händlerseite)
 *   Gegenprobe mit fremden Daten        JP-Slalomtafel 2026: im Schnitt 0,8, höchstens 3 cm daneben.
 *                                       Freemove bis 61 cm: JP 2024 im Schnitt 2,4 cm tiefer, Severne
 *                                       Dyno 2,2 und 2,5 cm höher (steht in der Notiz)
 *   Gewicht (1 cm je 10 kg)             Mittelweg aus Boards, Select, Maui Ultra Fins, surf Magazin
 *   Zu wenig, zu viel Zug (2 cm)        Select, Liquid
 *   Seegras 10 bis 25 Prozent kürzer    surf Magazin, Select, Maui Ultra Fins; JP auf Slalomboards
 *                                       nur 4 bis 8 Prozent (steht in der Notiz)
 *   Zeichen, Spin-out, Obergrenze       surf Magazin, Boards, Unifiber
 *   Drei und vier Finnen (Wave)         Select, Tafeln für 75 bis 89 kg
 *   Deltafinne, 10 bis 30 cm            Maui Ultra Fins (Delta-XT-50)
 *   Finnenkästen                        surf Magazin (28.10.2024), Unifiber
 *   Schrauben (M6, Länge)               Maui Ultra Fins, gleich bei GunSails (Power Box, Tuttle, Mini Tuttle)
 *   US Box oft M4, Slot Box oft M5      Unifiber, gleich bei JP; Maui Ultra Fins nennt auch dort M6
 *   iQFOiL 68, 66 und 56 cm             Klassenregeln Elite ab 01.01.2027, Youth und Junior 2026
 *
 * NICHT BEHAUPTET: welche Finne Devin fährt [FEHLT NOCH], «erster Finnenrechner»
 * (es gibt andere, aber ohne Boardbreite), eine feste Zahl für weggelassene
 * Seitenfinnen (je nach Board 2 bis 12 cm).
 */
export const FIN_SIZE_PATH = "/windsurfing/fin-size";
export const FIN_SIZE_PUBLISHED = "2026-12-30";
export const FIN_SIZE_UPDATED = "2026-12-30";

export type FinBoard = "freeride" | "slalom" | "freemove" | "wave";
export type FinPower = "less" | "fits" | "more";
export type FinRange = [from: number, to: number];

export const FIN_BOARDS: FinBoard[] = ["freeride", "slalom", "freemove", "wave"];
export const FIN_POWERS: FinPower[] = ["less", "fits", "more"];
export const FIN_WEIGHT = { min: 50, max: 110, start: 80 } as const;

type Rule = {
  /** Mitte in cm bei 80 kg = sail × Segel in m² + width × Boardbreite in cm + base. */
  sail: number;
  width: number;
  base: number;
  /** cm mehr bei zu wenig, weniger bei zu viel Zug. */
  power: number;
  /** Länge der Seegrasfinne im Verhältnis zur normalen. */
  weed: FinRange;
  /** Bereich, den die Tafeln der Hersteller abdecken. */
  sails: FinRange;
  widths: FinRange;
  mids: FinRange;
  /** Segel in m² × 10 ÷ Boardbreite in cm. Ausserhalb passt das Segel kaum zum Board. Grenzen so, dass
   *  fast alle Paare aus den Tafeln der Hersteller noch darin liegen. */
  fit: FinRange;
  start: { sail: number; width: number };
};

export const FIN_RULE: Record<FinBoard, Rule> = {
  freeride: { sail: 2.5, width: 0.4, base: -7, power: 2, weed: [0.75, 0.9], sails: [5, 9.5], widths: [60, 85], mids: [26, 53], fit: [0.71, 1.23], start: { sail: 7, width: 75 } },
  slalom: { sail: 2, width: 0.35, base: -1, power: 2, weed: [0.8, 0.9], sails: [5, 10], widths: [55, 93], mids: [26, 57], fit: [0.82, 1.32], start: { sail: 7, width: 70 } },
  freemove: { sail: 2, width: 0.35, base: -2.5, power: 2, weed: [0.8, 0.9], sails: [4.2, 7.7], widths: [55, 70], mids: [21, 41], fit: [0.67, 1.17], start: { sail: 5.5, width: 62 } },
  // Für Waveboards nennen die Finnenhersteller keine Breite, darum hier ohne `fit`-Grenze.
  wave: { sail: 2.5, width: 0, base: 10, power: 1, weed: [0.85, 1], sails: [3.3, 6.2], widths: [55, 55], mids: [18, 26], fit: [0, 2], start: { sail: 4.7, width: 55 } },
};

const SIGN: Record<FinPower, number> = { less: 1, fits: 0, more: -1 };
/** Auf drei Stellen runden, sonst kippt zum Beispiel 40,5 wegen der Gleitkommazahlen. */
const clean = (value: number) => Math.round(value * 1000) / 1000;
const cm = (value: number) => Math.round(clean(value));

export function finSizes(board: FinBoard, sail: number, width: number, kg: number, power: FinPower): { fin: FinRange; weed: FinRange } {
  const rule = FIN_RULE[board];
  const within = (value: number) => Math.min(rule.mids[1], Math.max(rule.mids[0], value));
  // Zuerst der Wert ohne Zug in die Grenzen, sonst bliebe der Zug bei leichten und schweren Leuten ohne Wirkung.
  const base = within(rule.sail * sail + rule.width * width + rule.base + (kg - 80) / 10);
  const mid = clean(within(base + SIGN[power] * rule.power));
  return { fin: [cm(mid - 2), cm(mid + 2)], weed: [cm(mid * rule.weed[0]), cm(mid * rule.weed[1])] };
}

/** Passt das Segel zur Boardbreite? Sonst zeigt die Tabelle einen Strich und der Rechner einen Hinweis. */
export function sailFits(board: FinBoard, sail: number, width: number) {
  const { fit, sails } = FIN_RULE[board];
  const ratio = clean((sail * 10) / width);
  return sail >= sails[0] && sail <= sails[1] && ratio >= fit[0] && ratio <= fit[1];
}

export const formatFin = ([from, to]: FinRange) => `${from}\u2060–\u2060${to}`;
export const formatSail = (sail: number, lang: Lang) => (lang === "de" ? sail.toFixed(1).replace(".", ",") : sail.toFixed(1));

type Column = { board: FinBoard; width: number };

/** Segel je Zeile, Board je Spalte. */
const chart = (lang: Lang, sails: number[], columns: Column[]) =>
  sails.map((sail) => [
    `${formatSail(sail, lang)}\u00a0m²`,
    ...columns.map(({ board, width }) => (sailFits(board, sail, width) ? `${formatFin(finSizes(board, sail, width, 80, "fits").fin)}\u00a0cm` : "–")),
  ]);

export const FIN_CHARTS: { sails: number[]; columns: Column[] }[] = [
  {
    sails: [5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9],
    columns: [
      { board: "freeride", width: 65 },
      { board: "freeride", width: 75 },
      { board: "freeride", width: 85 },
    ],
  },
  {
    sails: [5.6, 6.2, 7, 7.8, 8.6, 9.4],
    columns: [
      { board: "slalom", width: 60 },
      { board: "slalom", width: 70 },
      { board: "slalom", width: 80 },
    ],
  },
  {
    sails: [3.7, 4.2, 4.7, 5.2, 5.8, 6.4, 7],
    columns: [
      { board: "freemove", width: 58 },
      { board: "freemove", width: 64 },
      { board: "wave", width: 55 },
    ],
  },
];

const chartRows = (index: number, lang: Lang) => chart(lang, FIN_CHARTS[index].sails, FIN_CHARTS[index].columns);

/** Normale Finne in cm, daneben die Seegrasfinne für Freeride und für Slalom. */
const weedRows = [30, 34, 38, 42, 46, 50].map((fin) => [
  `${fin}\u00a0cm`,
  ...(["freeride", "slalom"] as const).map((board) => `${formatFin([cm(fin * FIN_RULE[board].weed[0]), cm(fin * FIN_RULE[board].weed[1])])}\u00a0cm`),
]);

const SURF = "https://www.surf-magazin.de/windsurfen/zubehoer/finnen/";
const SURF_EN = "https://www.surf-magazin.de/en/windsurfing/windsurfing-accessories/finns/";
const HREF = {
  select: "https://www.select-hydrofoils.com/en/fin-selectors/",
  selectBoards: "https://www.select-hydrofoils.com/wp-content/uploads/2025/01/boards_and_fins_guide.pdf",
  selectFaq: "https://www.select-hydrofoils.com/en/faq/",
  mauiSlalom: "https://www.mauiultrafins.shop/Slalom",
  mauiRide: "https://www.mauiultrafins.shop/Ride",
  mauiScrews: "https://www.mauiultrafins.shop/Schrauben",
  mauiDelta: "https://www.mauiultrafins.shop/Delta-XT-50",
  jpSlalom: "https://jp-australia.com/wp-content/uploads/2025/10/Chart-fin-sail-boards-26-slalom.pdf",
  jpFreemove: "https://jp-australia.com/wp-content/uploads/2023/12/Chart-fin-sail-boards-24-FSW.pdf",
  severne: "https://www.severnesails.com/boards/fox/",
  severneDyno: "https://www.severnesails.com/boards/dyno/",
  patrik: "https://www.nzsailing.com/patrik-slalom-boards-great-value-676352",
  surfBasics: `${SURF}finnen-basics-so-findest-du-die-richtige-finne-fuer-freeride-und-freerace/`,
  surfTuning: `${SURF}freerideboards-so-tunst-du-dein-brett-sinnvoll-mit-einer-kleineren-finne/`,
  surfFreemove: `${SURF}singlefin-thruster-seegras-so-findest-du-die-richtige-finnenlaenge-fuer-dein-freestyle-waveboard/`,
  surfWeed: `${SURF}freeride-wave-freestyle-so-findest-du-die-passende-seegrasfinne/`,
  surfBoxes: `${SURF}finnenboxen-alle-finnen-systeme-im-ueberblick/`,
  unifiber: "https://www.unifiber.net/pages/knowledge-windsurfing-fins-guide",
  screwUs: "https://www.unifiber.net/products/us-box-screw-m4-x-20-with-square-nut",
  screwSlot: "https://www.unifiber.net/products/cobra-slot-box-fin-screw",
  boards: "https://boards.co.uk/features/the-boards-myth-buster.html/8",
  seniorRules: "https://www.sailing.org/wp-content/uploads/2022/03/iQF_CR_2027-01-JAN2027-final-draft.pdf",
  youthRules: "https://www.sailing.org/wp-content/uploads/2022/02/IQFYJ_CR_2025-05May-06.pdf",
};
/** Dieselben Seiten in der englischen Fassung des Herausgebers. */
const HREF_EN: typeof HREF = {
  ...HREF,
  mauiSlalom: "https://www.mauiultrafins.shop/Slalom_1",
  mauiRide: "https://www.mauiultrafins.shop/Ride_1",
  mauiScrews: "https://www.mauiultrafins.shop/Screw",
  mauiDelta: "https://www.mauiultrafins.shop/Delta-XT-50_1",
  surfBasics: `${SURF_EN}fin-basics-how-to-find-the-right-fin-for-freeride-and-freerace/`,
  surfTuning: `${SURF_EN}freeride-boards-how-to-tune-your-board-sensibly-with-a-smaller-fin/`,
  surfFreemove: `${SURF_EN}singlefin-thruster-seagrass-how-to-find-the-right-fin-length-for-your-freestyle-waveboard/`,
  surfWeed: `${SURF_EN}freeride-wave-freestyle-how-to-find-the-right-seegras-fin/`,
  surfBoxes: `${SURF_EN}fin-boxes-all-fin-systems-at-a-glance/`,
};

export type FinSizeText = IqfoilRulesText & {
  calc: {
    heading: string;
    board: string;
    boards: Record<FinBoard, string>;
    sail: string;
    width: string;
    weight: string;
    power: string;
    powers: Record<FinPower, string>;
    fin: string;
    weed: string;
    /** Hinweis, wenn das Segel kaum zur Boardbreite passt. */
    unfit: string;
    /** Hinweis, sobald der obere Wert über 50 cm liegt. */
    long: string;
    /** Der Zug ändert nichts mehr, weil der Wert schon am Rand der Tafeln liegt. */
    limit: string;
    note: string;
  };
};

export const FIN_SIZE_TEXT: Record<Lang, FinSizeText> = {
  de: {
    title: "Windsurf-Finne: Rechner für die Finnenlänge",
    description:
      "Welche Finne passt zu deinem Windsurfboard? Rechner für die Länge in cm nach Segel, Boardbreite und Gewicht, dazu Seegrasfinnen und Finnenkästen.",
    name: "Windsurf-Finnengrösse",
    parent: "Windsurfen lernen",
    heading: "WELCHE FINNENLÄNGE BRAUCHST DU?",
    lead: "Auf einem 75 cm breiten Freerideboard mit 7,0 m² Segel passt eine Finne von etwa 39 bis 43 cm. Das gilt für 80 kg. Je grösser das Segel, je breiter das Board und je schwerer du bist, desto länger wird die Finne. Deinen Wert zeigt der Rechner.",
    calc: {
      heading: "Rechne deine Finne aus",
      board: "Dein Board",
      boards: { freeride: "Freeride oder Freerace", slalom: "Slalom", freemove: "Freemove oder Freestyle-Wave, eine Finne", wave: "Wave, eine Finne" },
      sail: "Dein Segel",
      width: "Breiteste Stelle des Boards",
      weight: "Dein Gewicht",
      power: "Wie viel Zug hast du mit diesem Segel?",
      powers: { less: "Eher zu wenig", fits: "Passt", more: "Eher zu viel" },
      fin: "Finnenlänge",
      weed: "Als Seegrasfinne",
      unfit: "Dieses Segel passt kaum zu dieser Boardbreite. Der Wert ist darum unsicher.",
      long: "Eine Power Box ist meist nur für Finnen bis etwa 50 cm gebaut. Schau nach, welchen Finnenkasten dein Board hat.",
      limit: "Der Wert bleibt hier gleich, weil die Tabellen der Hersteller nicht weiter reichen.",
      note: "Richtwert, auf etwa 2 bis 3 cm genau. Die Finne sollte höchstens so lang sein, wie dein Board 30 cm vor dem Heck breit ist.",
    },
    sections: [
      {
        heading: "Finnenlänge nach Segel und Boardbreite",
        texts: [
          "Die Tabelle gilt für Freeride- und Freeraceboards und ein Gewicht von 80 kg. Die Breite misst du an der breitesten Stelle des Boards.",
          "Welches Segel zu deinem Gewicht und zum Wind passt, steht bei der [Segelgrösse](/windsurfing/sail-size). Welche Boardtypen es gibt und wie viele Liter du brauchst, steht bei der [Boardgrösse](/windsurfing/board-size).",
        ],
        table: {
          head: ["Segel", "Board 65 cm", "Board 75 cm", "Board 85 cm"],
          rows: chartRows(0, "de"),
          note: "Ein Strich heisst: Dieses Segel passt kaum zu dieser Boardbreite. Eigene Näherung aus den Tabellen der Finnenhersteller Select und Maui Ultra Fins, geprüft an den Serienfinnen von Severne und JP. Ab 78 cm Breite liegt Select im Schnitt 3 cm über dieser Tabelle, Maui Ultra Fins 2 cm darunter.",
        },
      },
      {
        heading: "Finnenlänge für Slalomboards",
        texts: ["Viele Slalomboards werden ohne Finne verkauft. Dann musst du die Länge selbst wählen. Auch diese Werte gelten für 80 kg."],
        table: {
          head: ["Segel", "Board 60 cm", "Board 70 cm", "Board 80 cm"],
          rows: chartRows(1, "de"),
          note: "Eigene Näherung aus den Tabellen von Select und Maui Ultra Fins, geprüft an den Angaben der Boardhersteller Patrik und JP. Für Boards ab 75 cm Breite nennt Select im Schnitt 2 bis 6 cm mehr als Maui Ultra Fins. Die Werte hier liegen dazwischen.",
        },
      },
      {
        heading: "Finnenlänge für Freemove und Wave",
        texts: [
          "Zu Freemove zählen hier auch Boards, die Freestyle-Wave oder Freewave heissen. Die Werte gelten für eine einzelne Finne und 80 kg. Die Finnenhersteller nennen für Waveboards keine Breite, darum gibt es für Wave nur eine Spalte. Hat dein Waveboard 90 Liter oder mehr, nimm eher die längere Finne.",
        ],
        table: {
          head: ["Segel", "Freemove 58 cm", "Freemove 64 cm", "Wave"],
          rows: chartRows(2, "de"),
          note: "Eigene Näherung. Für 57 bis 61 cm breite Freemoveboards liegt JP im Schnitt gut 2 cm unter dieser Tabelle, Severne beim Dyno gut 2 cm darüber.",
        },
        points: [
          ["Freemove mit drei Finnen", "Auf 58 bis 62 cm breiten Boards ist die mittlere Finne ab Werk 19 bis 25,5 cm lang. Die äusseren haben 8 bis 12,5 cm."],
          ["Ohne Seitenfinnen", "Dann brauchst du in der Mitte eine längere Finne, je nach Board 2 bis 12 cm mehr. Nimm den Wert des Boardherstellers oder die Tabelle."],
          ["Waveboard mit drei Finnen", "Select nennt für 75 bis 89 kg in der Mitte 14 bis 25 cm und aussen 9 bis 13 cm. Bei auflandigem Wind ist die mittlere 2 bis 6 cm länger als bei Wind quer zum Strand."],
          ["Waveboard mit vier Finnen", "Für dasselbe Gewicht nennt Select vorne 10 bis 12 cm und hinten 13 bis 16 cm."],
        ],
      },
      {
        heading: "So rechnest du selbst",
        texts: ["S ist dein Segel in m², B die Breite deines Boards in cm. Heraus kommt die Finnenlänge in cm."],
        points: [
          ["Freeride und Freerace", "2,5 × S + 0,4 × B − 7"],
          ["Slalom", "2 × S + 0,35 × B − 1"],
          ["Freemove mit einer Finne", "2 × S + 0,35 × B − 2,5"],
          ["Wave mit einer Finne", "2,5 × S + 10"],
          ["Gewicht", "Pro 10 kg über oder unter 80 kg rund 1 cm mehr oder weniger."],
          ["Ohne Segelgrösse", "Boardbreite × 0,55. So lang ist etwa die Finne, mit der Freerideboards verkauft werden, meist auf 3 cm genau."],
        ],
      },
      {
        heading: "Stimmt die Regel «Segel mal 5 plus 4»?",
        texts: [
          "Oft liest du diese Regel. Gedacht ist sie für Freerideboards mit 115 bis 170 Litern. Für Freemove- und Waveboards mit 75 bis 115 Litern heisst sie «mal 5 plus 2».",
          "In der Grundform fehlt die Boardbreite. Auf einem 75 cm breiten Freerideboard mit 7,0 m² passt die Regel. Für 82 cm Breite und 7,2 m² ergibt sie 40 cm, Select nennt 47 cm. Auf schmalen Slalomboards ist es umgekehrt: Für 55 cm Breite und 7,0 m² ergibt «mal 5 plus 4» 39 cm, Maui Ultra Fins nennt 32 cm.",
        ],
      },
      {
        heading: "Wind, Gewicht und Grenzen",
        texts: [],
        points: [
          ["Viel Wind", "Du fährst ein kleineres Segel, und das steckt schon im Rechner. Hast du auch damit zu viel Zug, nimm die Finne 2 cm kürzer, auf Waveboards 1 cm. Im Rechner wählst du dafür «Eher zu viel»."],
          ["Wenig Wind", "Mit 2 cm mehr, auf Waveboards mit 1 cm, kommst du früher ins [Gleiten](/windsurfing/planing) und besser gegen den Wind voran. Im Rechner wählst du dafür «Eher zu wenig»."],
          ["Ab 90 kg", "Das surf Magazin rät zu einer Finne, die 3 bis 5 cm länger ist als die mitgelieferte. Maui Ultra Fins rät bei Freeride- und Slalomfinnen pro 10 kg mehr zur nächsten Grösse, das sind 2 cm. Der Rechner zählt nur rund 1 cm dazu, nimm darum eher den oberen Wert."],
          ["Obergrenze", "Miss die Breite deines Boards 30 cm vor dem Heck. Länger sollte die Finne nicht sein."],
          ["Zweite Finne", "Wähle sie 3 bis 5 cm kürzer oder länger als die erste. Ein grösserer Abstand bringt mit denselben Segeln kaum noch etwas."],
        ],
      },
      {
        heading: "Finne zu gross oder zu klein: So merkst du es",
        texts: [],
        points: [
          ["Zu gross", "Der Druck auf dem hinteren Bein wird immer stärker. In einer Böe steigt die Kante auf der Windseite, und du kannst das Board kaum noch halten."],
          ["Zu klein", "Das Board liegt auf der Kante der Windseite und schlägt in die Wellen. Du gleitest später an und bleibst im Windloch früher stehen."],
          ["Spin-out", "Das Heck rutscht plötzlich seitlich weg. Meist liegt es daran, wie du das Board belastest oder das Segel trimmst. Passiert es oft, vor allem auf dem Weg gegen den Wind, probiere eine etwas grössere Finne."],
        ],
      },
      {
        heading: "Seegrasfinne: wie viel kürzer?",
        texts: [
          "Seegrasfinnen sind 40 bis 50 Grad nach hinten geneigt, damit das Gras abrutscht. Bei gleicher Länge haben sie viel mehr Fläche und bremsen. Nimm sie darum kürzer als deine normale Finne: auf Freeride- und Freeraceboards 10 bis 25 Prozent, auf Slalom- und Freemoveboards 10 bis 20 Prozent.",
          "Wiegst du unter 75 kg, nimm aus der Tabelle eher die kürzere Länge. Wiegst du über 85 kg und fährst ein grosses Segel, nimm eher die längere.",
        ],
        table: {
          head: ["Normale Finne", "Freeride, Freerace", "Slalom, Freemove"],
          rows: weedRows,
          note: "JP nimmt auf Slalomboards fast gleich lange Seegrasfinnen, im Schnitt nur 4 bis 8 Prozent kürzer. Bei einer einzelnen Wavefinne von 18 bis 26 cm zieht das surf Magazin 1 bis 5 cm ab, Maui Ultra Fins 0 bis 2 cm.",
        },
        points: [
          ["Gabelbaum und Mastfuss", "Bei einer Seegrasfinne rät Maui Ultra Fins: Stell den Gabelbaum 2 bis 3 cm höher und schieb den Mastfuss etwas nach hinten."],
          ["Sehr seichtes Wasser", "Dafür gibt es Deltafinnen. Sie sind kurz und haben viel Fläche. Bei Maui Ultra Fins sind sie 10 bis 30 cm lang."],
        ],
      },
      {
        heading: "Finnenkästen erkennen",
        texts: ["Die Finne muss auch in den Kasten deines Boards passen. Schau dir den Kopf der alten Finne an, also den Teil, der im Board steckt. Zähl auch die Schrauben."],
        table: {
          head: ["Kasten", "Erkennen", "Schrauben", "Wofür"],
          rows: [
            ["Power Box", "Kopf rundum keilförmig", "1 von oben", "Finnen bis etwa 50 cm"],
            ["Tuttle", "Seiten gerade, vorne und hinten schräg", "2 von oben", "Slalom, Freerace"],
            ["Deep Tuttle", "wie Tuttle, Kopf höher", "2 lange von oben", "lange Finnen, Foils"],
            ["US Box", "langer Schlitz, Finne verschiebbar", "1 von unten", "Wave, ältere Boards"],
            ["Slot Box", "Kerben am Kopf", "2 von unten", "kleine Wavefinnen"],
            ["Mini Tuttle", "kleiner Kopf ohne Kerben", "1 kurze von oben", "Seitenfinnen"],
          ],
          note: "Mit den richtigen Schrauben passt eine Tuttle-Finne auch in eine Deep-Tuttle-Box.",
        },
        points: [
          ["Schrauben", "Power Box, Tuttle und Mini Tuttle brauchen M6-Schrauben. Bei der US Box sind es oft M4, bei der Slot Box oft M5. Die Zahl ist der Durchmesser in mm. Für Power Box und Tuttle gibt es Schrauben mit 40 bis 100 mm Länge, für Mini Tuttle mit 20 mm. Miss vor dem Kauf Länge und Durchmesser der alten Schraube. Bei Power Box und Tuttle gehören unter jede Schraube zwei Unterlagsscheiben. Die weiche aus Kunststoff oder Gummi liegt auf dem Board, die aus Metall darüber."],
          ["Starbox", "Bei Waveboards von Starboard und Severne gibt es für die Seitenfinnen auch die Starbox. Sie hat ebenfalls zwei Schrauben von unten. Slot-Box-Finnen passen dort erst, wenn du vorne eine Kerbe sägst."],
          ["Trim Box", "Du findest sie nur bei älteren Boards, vor allem von Fanatic und BIC. Sie gleicht der Power Box, aber der Finnenkopf hat mehrere Gewinde. So lässt sich die Finne nach vorne oder hinten setzen. Power-Box-Finnen kannst du laut surf Magazin mit einem Adapter anpassen."],
        ],
      },
      {
        heading: "Und im iQFOiL?",
        texts: [
          "iQFOiL ist die olympische Windsurfklasse. Dort wählt niemand die Finne nach dem Segel. In der Elite und der U23 schreiben die Klassenregeln 68 cm für Männer und 66 cm für Frauen vor. In der U17 und U19 sind es 56 cm für alle. Das Board der Elite ist 95 cm breit und passt darum in keine der Tabellen.",
          "Ob mit Foil oder Finne gefahren wird, steht in der Ausschreibung und den Segelanweisungen. Alle Masse findest du beim [iQFOiL-Material](/iqfoil/equipment).",
        ],
      },
      {
        heading: "Wie genau ist der Rechner?",
        texts: [
          "Rechne mit 2 bis 3 cm Unterschied, also etwa einer Finnengrösse. Auch die Hersteller sind sich nicht einig. Für ein 80 cm breites Slalomboard mit 7,8 m² nennt Maui Ultra Fins 40 cm, Select 43 bis 47 cm. Verglichen mit der Slalomtabelle 2026 von JP liegt die Formel im Schnitt knapp 1 cm daneben, höchstens 3 cm.",
          "Zwei gleich lange Finnen können sich verschieden anfühlen, weil die Fläche anders ist. Nennt der Hersteller deines Boards eine Länge, nimm zuerst diese.",
        ],
      },
    ],
    faqHeading: "Häufige Fragen",
    faq: [
      { q: "Welche Finne brauche ich für ein 7,0er-Segel?", a: "Auf einem 75 cm breiten Freerideboard etwa 39 bis 43 cm, auf einem 70 cm breiten Slalomboard etwa 36 bis 40 cm. Das gilt für 80 kg.", structured: true },
      { q: "Reichen zwei Finnen?", a: "Für vier Segel oft ja. Auf einem 75 cm breiten Freerideboard decken 38 und 42 cm die Segel von 5,3 bis 7,5 m² ab.", structured: true },
      { q: "Lieber eine zu grosse oder eine zu kleine Finne?", a: "Im Zweifel die etwas grössere. Damit gleitest du früher an und kommst besser gegen den Wind voran. Bei viel Wind ist die kleinere besser, weil das Board ruhiger bleibt.", structured: true },
      { q: "Wie viel kürzer muss eine Seegrasfinne sein?", a: "Auf Freerideboards 10 bis 25 Prozent. Statt 40 cm nimmst du also 30 bis 36 cm. Auf Slalom- und Freemoveboards sind es 10 bis 20 Prozent.", structured: true },
      { q: "Wie misst man die Länge einer Finne?", a: "Senkrecht vom Boden des Boards bis zur Spitze. Miss nicht der gebogenen Kante entlang. Der Kopf im Finnenkasten zählt nicht mit.", structured: true },
      { q: "Passt eine Tuttle-Finne in eine Deep-Tuttle-Box?", a: "Ja, mit den richtigen Schrauben. Der untere Teil der beiden Köpfe ist fast gleich.", structured: true },
      { q: "Kann ich eine Slalomfinne auf ein Freerideboard schrauben?", a: "Ja, wenn der Kopf der Finne in den Kasten passt. Laut dem Hersteller Select geht das auf Boards mit 100 bis 145 Litern. Die Halsen werden etwas schwieriger. Unter 100 Litern ist es heikler.", structured: true },
    ],
    moreHeading: "Weiterlesen",
    sourcesHeading: "Quellen",
    sources: [
      { label: "Select: Tafeln nach Board, Gewicht und Segel (Englisch)", href: HREF.select },
      { label: "Select: Finnen für 200 Boards (PDF, Englisch)", href: HREF.selectBoards },
      { label: "Select: Häufige Fragen zu Finnen (Englisch)", href: HREF.selectFaq },
      { label: "Maui Ultra Fins: Slalomfinne mit Tafel", href: HREF.mauiSlalom },
      { label: "Maui Ultra Fins: Freeridefinne mit Tafel", href: HREF.mauiRide },
      { label: "Maui Ultra Fins: Deltafinne für sehr flaches Wasser", href: HREF.mauiDelta },
      { label: "Maui Ultra Fins: Finnenschrauben und ihre Längen", href: HREF.mauiScrews },
      { label: "JP Australia: Finnentafel Slalom 2026 (PDF, Englisch)", href: HREF.jpSlalom },
      { label: "JP Australia: Finnentafel Freestyle Wave 2024 (PDF, Englisch)", href: HREF.jpFreemove },
      { label: "Severne: Boardbreite, Segel und Finne beim Fox (Englisch)", href: HREF.severne },
      { label: "Severne: Boardbreite, Segel und Finnen beim Dyno (Englisch)", href: HREF.severneDyno },
      { label: "Patrik: Slalomboards, Breite und Finne (Händlerseite, Englisch)", href: HREF.patrik },
      { label: "surf Magazin: Die richtige Finne für Freeride und Freerace", href: HREF.surfBasics },
      { label: "surf Magazin: Freerideboards mit einer anderen Finne tunen", href: HREF.surfTuning },
      { label: "surf Magazin: Finnenlänge für Freestyle-Waveboards", href: HREF.surfFreemove },
      { label: "surf Magazin: Die passende Seegrasfinne", href: HREF.surfWeed },
      { label: "surf Magazin: Alle Finnenboxen im Überblick", href: HREF.surfBoxes },
      { label: "Unifiber: Finnen und Finnenkästen (Englisch)", href: HREF.unifiber },
      { label: "Unifiber: Schraube für die US Box, M4 (Englisch)", href: HREF.screwUs },
      { label: "Unifiber: Schraube für die Slot Box, M5 (Englisch)", href: HREF.screwSlot },
      { label: "Boards: Die Regel «Segel mal 5» (Englisch)", href: HREF.boards },
      { label: "World Sailing: iQFOiL-Klassenregeln ab Januar 2027 (PDF, Englisch)", href: HREF.seniorRules },
      { label: "World Sailing: iQFOiL-Klassenregeln Youth und Junior (PDF, Englisch)", href: HREF.youthRules },
    ],
    updated: "Aktualisiert am",
  },
  en: {
    title: "Windsurf Fin Size Calculator and Chart",
    description:
      "What size fin do you need for windsurfing? Calculator by sail size, board width and weight, a chart in cm, weed fins and fin box types explained.",
    name: "Windsurf fin size chart",
    parent: "How to windsurf",
    heading: "WHAT SIZE WINDSURF FIN DO YOU NEED?",
    lead: "On a freeride board 75 cm wide with a 7.0 m² sail, a fin of about 39 to 43 cm is right. That is for a rider of 80 kg (176 lb). The bigger the sail, the wider the board and the heavier you are, the longer the fin. The calculator gives you your own number.",
    calc: {
      heading: "Work out your fin size",
      board: "Your board",
      boards: { freeride: "Freeride or freerace", slalom: "Slalom", freemove: "Freemove or freestyle wave, single fin", wave: "Wave, single fin" },
      sail: "Your sail",
      width: "Widest point of the board",
      weight: "Your weight",
      power: "How much power do you have with this sail?",
      powers: { less: "Not quite enough", fits: "About right", more: "Too much" },
      fin: "Fin length",
      weed: "As a weed fin",
      unfit: "This sail hardly suits a board of that width, so the figure is less reliable.",
      long: "A Power Box is usually only built for fins up to about 50 cm. Check which fin box your board has.",
      limit: "The figure stays the same here because the makers' charts go no further.",
      note: "A guide value, accurate to about 2 to 3 cm. The fin should be no longer than the width of your board 30 cm from the tail.",
    },
    sections: [
      {
        heading: "Windsurf fin size chart by sail and board width",
        texts: [
          "This chart is for freeride and freerace boards and a rider of 80 kg (176 lb). Measure the width at the widest point of the board.",
          "To find a sail for your weight and the wind, see the [sail size chart](/windsurfing/sail-size). The [board size chart](/windsurfing/board-size) explains the types of board and how many litres you need.",
        ],
        table: {
          head: ["Sail", "Board 65 cm", "Board 75 cm", "Board 85 cm"],
          rows: chartRows(0, "en"),
          note: "A dash means that this sail hardly suits a board of that width. My own estimate from the charts of the fin makers Select and Maui Ultra Fins, checked against the stock fins of Severne and JP. For boards 78 cm wide or more, Select is on average 3 cm above this chart and Maui Ultra Fins 2 cm below it.",
        },
      },
      {
        heading: "Fin size for slalom boards",
        texts: ["Many slalom boards are sold without a fin, so you have to choose the length yourself. These figures are for 80 kg (176 lb) too."],
        table: {
          head: ["Sail", "Board 60 cm", "Board 70 cm", "Board 80 cm"],
          rows: chartRows(1, "en"),
          note: "My own estimate from the charts of Select and Maui Ultra Fins, checked against figures from the board makers Patrik and JP. For boards 75 cm wide or more, Select gives on average 2 to 6 cm more than Maui Ultra Fins. The figures here lie in between.",
        },
      },
      {
        heading: "Fin size for freemove (bump and jump) and wave boards",
        texts: [
          "Freemove here also includes boards sold as freestyle wave or freewave. The figures are for a single fin and 80 kg (176 lb). The fin makers give no width for wave boards, so there is only one column for them. If your wave board has 90 litres or more, go for the longer fin.",
        ],
        table: {
          head: ["Sail", "Freemove 58 cm", "Freemove 64 cm", "Wave"],
          rows: chartRows(2, "en"),
          note: "My own estimate. For freemove boards 57 to 61 cm wide, JP is on average just over 2 cm below this chart. Severne's figures for the Dyno are just over 2 cm above it.",
        },
        points: [
          ["Freemove with three fins", "On boards 58 to 62 cm wide, the stock centre fin is 19 to 25.5 cm long. The side fins are 8 to 12.5 cm."],
          ["Without side fins", "You then need a longer fin in the middle, 2 to 12 cm more depending on the board. Use the board maker's figure or the chart."],
          ["Wave board with three fins", "For riders of 75 to 89 kg (165 to 196 lb), Select gives 14 to 25 cm in the middle. The side fins are 9 to 13 cm. In onshore wind the centre fin is 2 to 6 cm longer than in side-shore wind."],
          ["Wave board with four fins", "For the same weight, Select gives 10 to 12 cm at the front and 13 to 16 cm at the back."],
        ],
      },
      {
        heading: "How to work it out yourself",
        texts: ["S is your sail in m² and B is the width of your board in cm. The result is the fin length in cm."],
        points: [
          ["Freeride and freerace", "2.5 × S + 0.4 × B − 7"],
          ["Slalom", "2 × S + 0.35 × B − 1"],
          ["Freemove, single fin", "2 × S + 0.35 × B − 2.5"],
          ["Wave, single fin", "2.5 × S + 10"],
          ["Weight", "Add or take away about 1 cm for every 10 kg (22 lb) above or below 80 kg (176 lb)."],
          ["Without a sail size", "Board width × 0.55. That is roughly the fin that freeride boards are sold with, usually within 3 cm."],
        ],
      },
      {
        heading: "Is the rule “sail size times 5 plus 4” right?",
        texts: [
          "You will often read this rule. It was made for freeride boards of 115 to 170 litres. For freemove and wave boards of 75 to 115 litres it is “times 5 plus 2”.",
          "In its basic form it leaves out the board width. On a freeride board 75 cm wide with a 7.0 m² sail the rule works. For a board 82 cm wide with a 7.2 m² sail it gives 40 cm, while Select says 47 cm. On narrow slalom boards it is the other way round. With 55 cm and 7.0 m², “times 5 plus 4” gives 39 cm, while Maui Ultra Fins says 32 cm.",
        ],
      },
      {
        heading: "Wind, weight and limits",
        texts: [],
        points: [
          ["Strong wind", "You use a smaller sail, and the calculator already takes that into account. If you still have too much power, take a fin that is 2 cm shorter, or 1 cm on a wave board. In the calculator, choose “Too much” for this."],
          ["Light wind", "With 2 cm more, or 1 cm on a wave board, you start [planing](/windsurfing/planing) earlier and get upwind more easily. In the calculator, choose “Not quite enough” for this."],
          ["Heavier riders", "Over 90 kg (198 lb), the German surf Magazin recommends a fin 3 to 5 cm longer than the one that came with the board. For freeride and slalom fins, Maui Ultra Fins goes up one size, or 2 cm, for every extra 10 kg (22 lb). The calculator only adds about 1 cm, so take the upper figure."],
          ["Upper limit", "Measure the width of your board 30 cm from the tail. The fin should be no longer than that."],
          ["Second fin", "Choose one that is 3 to 5 cm shorter or longer than the first. A bigger step hardly helps if you use the same sails."],
        ],
      },
      {
        heading: "How to tell if your fin is too big or too small",
        texts: [],
        points: [
          ["Too big", "The pressure on your back leg keeps growing. In a gust the windward edge lifts and you can hardly hold the board down."],
          ["Too small", "The board rides on its windward edge and slaps into the chop. You start planing later and stop sooner in a lull."],
          ["Spin-out", "The tail suddenly slides sideways. The cause is usually how you put your weight on the board or how you trim the sail. If it happens a lot, above all when you sail upwind, try a slightly bigger fin."],
        ],
      },
      {
        heading: "Weed fins: how much shorter?",
        texts: [
          "Weed fins are swept back by 40 to 50 degrees so that the weed slides off. At the same length they have much more area, and that slows you down. So your weed fin should be shorter than your normal fin. Take 10 to 25 per cent off on freeride and freerace boards, and 10 to 20 per cent on slalom and freemove boards.",
          "If you weigh under 75 kg (165 lb), take the shorter length from the table. Over 85 kg (187 lb) with a big sail, take the longer one.",
        ],
        table: {
          head: ["Normal fin", "Freeride, freerace", "Slalom, freemove"],
          rows: weedRows,
          note: "On slalom boards JP uses weed fins that are almost as long, on average only 4 to 8 per cent shorter. On a single wave fin of 18 to 26 cm, surf Magazin takes off 1 to 5 cm. Maui Ultra Fins takes off 0 to 2 cm.",
        },
        points: [
          ["Boom and mast base", "With a weed fin, Maui Ultra Fins recommends setting the boom 2 to 3 cm higher. Move the mast base back a little too."],
          ["Very shallow water", "Delta fins are made for this. They are short and have a lot of area. Maui Ultra Fins makes them from 10 to 30 cm long."],
        ],
      },
      {
        heading: "Windsurf fin box types",
        texts: ["The fin also has to fit the box in your board. Look at the head of your old fin, the part that sits inside the board. Count the screws too."],
        table: {
          head: ["Box", "How to spot it", "Screws", "Used for"],
          rows: [
            ["Power Box", "Head tapered on all sides", "1 from above", "Fins up to about 50 cm"],
            ["Tuttle", "Straight sides, front and back at an angle", "2 from above", "Slalom, freerace"],
            ["Deep Tuttle", "Like Tuttle, taller head", "2 long, from above", "Long fins, foils"],
            ["US Box", "Long slot, fin can slide", "1 from below", "Wave, older boards"],
            ["Slot Box", "Notches in the head", "2 from below", "Small wave fins"],
            ["Mini Tuttle", "Small head without notches", "1 short, from above", "Side fins"],
          ],
          note: "A Tuttle fin also fits a Deep Tuttle box if you use the right screws.",
        },
        points: [
          ["Screws", "Power Box, Tuttle and Mini Tuttle take M6 screws. A US Box often takes M4, a Slot Box often M5. The number is the diameter in mm. For Power Box and Tuttle, screws come in lengths of 40 to 100 mm, for Mini Tuttle it is 20 mm. Measure the length and diameter of your old screw before you buy a new one. With Power Box and Tuttle, every screw needs two washers. The soft one, made of plastic or rubber, goes against the board. The metal one goes on top of it."],
          ["Starbox", "Wave boards from Starboard and Severne can also have a Starbox for the side fins. It has two screws from below as well. Slot Box fins only fit once you have cut a notch at the front."],
          ["Trim Box", "You only find it on older boards, mostly from Fanatic and BIC. It is similar to a Power Box, but the fin head has several threads. That lets you set the fin further forwards or back. According to surf Magazin, Power Box fins can be made to fit with an adapter."],
        ],
      },
      {
        heading: "What about iQFOiL?",
        texts: [
          "iQFOiL is the Olympic windsurfing class. Nobody there picks a fin to match the sail. For seniors and the U23, the class rules set 68 cm for men and 66 cm for women. In the U17 and U19 it is 56 cm for everyone. The senior board is 95 cm wide, so it does not fit any of the charts.",
          "The notice of race and the sailing instructions say whether a foil or a fin is used. You will find all the sizes under [iQFOiL equipment](/iqfoil/equipment).",
        ],
      },
      {
        heading: "How accurate is the calculator?",
        texts: [
          "Allow for 2 to 3 cm either way, which is about one fin size. Even the makers disagree. For a slalom board 80 cm wide with a 7.8 m² sail, Maui Ultra Fins says 40 cm and Select 43 to 47 cm. Compared with JP's 2026 slalom chart, the formula is just under 1 cm off on average and 3 cm at most.",
          "Two fins of the same length can feel different because their area is not the same. If the maker of your board names a length, try that first.",
        ],
      },
    ],
    faqHeading: "Common questions",
    faq: [
      { q: "What size fin do I need for a 7.0 sail?", a: "About 39 to 43 cm on a freeride board 75 cm wide, and about 36 to 40 cm on a slalom board 70 cm wide. That is for 80 kg (176 lb).", structured: true },
      { q: "Are two fins enough?", a: "For four sails, often yes. On a freeride board 75 cm wide, 38 and 42 cm cover sails from 5.3 to 7.5 m².", structured: true },
      { q: "Is it better to have a fin that is too big or too small?", a: "If in doubt, take the slightly bigger one. You start planing earlier and get upwind more easily. In strong wind the smaller one is better because the board stays calmer.", structured: true },
      { q: "How much shorter should a weed fin be?", a: "On freeride boards 10 to 25 per cent. Instead of 40 cm you take 30 to 36 cm. On slalom and freemove boards it is 10 to 20 per cent.", structured: true },
      { q: "How do you measure the length of a fin?", a: "Straight down from the bottom of the board to the tip. Do not measure along the curved edge. The head inside the fin box does not count.", structured: true },
      { q: "Does a Tuttle fin fit a Deep Tuttle box?", a: "Yes, with the right screws. The lower part of the two heads is almost the same.", structured: true },
      { q: "Can I use a slalom fin on a freeride board?", a: "Yes, if the head of the fin fits the box. According to the fin maker Select, it works on boards of 100 to 145 litres. Jibes get a little harder. Below 100 litres it is trickier.", structured: true },
    ],
    moreHeading: "Read more",
    sourcesHeading: "Sources",
    sources: [
      { label: "Select: charts by board, weight and sail", href: HREF.select },
      { label: "Select: fins for 200 boards (PDF)", href: HREF.selectBoards },
      { label: "Select: questions about fins", href: HREF.selectFaq },
      { label: "Maui Ultra Fins: slalom fin with chart", href: HREF_EN.mauiSlalom },
      { label: "Maui Ultra Fins: freeride fin with chart", href: HREF_EN.mauiRide },
      { label: "Maui Ultra Fins: delta fin for very shallow water", href: HREF_EN.mauiDelta },
      { label: "Maui Ultra Fins: fin screws and their lengths", href: HREF_EN.mauiScrews },
      { label: "JP Australia: slalom fin chart 2026 (PDF)", href: HREF.jpSlalom },
      { label: "JP Australia: freestyle wave fin chart 2024 (PDF)", href: HREF.jpFreemove },
      { label: "Severne: board width, sail and fin of the Fox", href: HREF.severne },
      { label: "Severne: board width, sail and fins of the Dyno", href: HREF.severneDyno },
      { label: "Patrik: slalom boards, width and fin (dealer page)", href: HREF.patrik },
      { label: "surf Magazin: the right fin for freeride and freerace", href: HREF_EN.surfBasics },
      { label: "surf Magazin: tuning freeride boards with a different fin", href: HREF_EN.surfTuning },
      { label: "surf Magazin: fin length for freestyle wave boards", href: HREF_EN.surfFreemove },
      { label: "surf Magazin: the right weed fin", href: HREF_EN.surfWeed },
      { label: "surf Magazin: all fin boxes at a glance", href: HREF_EN.surfBoxes },
      { label: "Unifiber: fins and fin boxes", href: HREF.unifiber },
      { label: "Unifiber: screw for the US Box, M4", href: HREF.screwUs },
      { label: "Unifiber: screw for the Slot Box, M5", href: HREF.screwSlot },
      { label: "Boards: the “sail size times 5” rule", href: HREF.boards },
      { label: "World Sailing: iQFOiL Class Rules from January 2027 (PDF)", href: HREF.seniorRules },
      { label: "World Sailing: iQFOiL Youth and Junior Class Rules (PDF)", href: HREF.youthRules },
    ],
    updated: "Updated on",
  },
};
