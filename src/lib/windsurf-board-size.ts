import type { Lang } from "./i18n";
import type { IqfoilRulesText } from "./iqfoil-rules";

/**
 * Windsurfboard: Volumen nach Körpergewicht (seit 25.12.2026). Bewusst nur mit
 * `import type`: Die Tests laden diese Datei direkt.
 *
 * QUELLEN (alle gelesen am 25.12.2026, surf Magazin):
 *   Gewicht + 100 für den Anfang          «Volumen, Breite, Länge», 20.09.2024
 *   Gewicht + 80 bis 110 (Longboard),
 *   Gewicht + 50 bis 80 (Freeride)        «Mein erstes Windsurf-Board», 21.07.2023
 *   Geübte: Gewicht + 50, Aufsteiger + 80 «Freeride 160 Liter», Test
 *   Bretttypen, Wave = Gewicht, Foil + 30
 *   bis 50; nennt + 40 bis 50 schon fürs
 *   Gleitenlernen (Abweichung steht im
 *   Text)                                 «Alle Board-Gruppen erklärt», 10.05.2025
 *   Kinder: auch + 100, später + 40–50    «Windsurf-Boards für Kinder»
 *   Grosse Boards sind nicht langsam      Boardgrössen im Vergleich (Freeride)
 *
 * Die Tabelle nach Gewicht ist aus diesen Zuschlägen gerechnet. Devins 89 kg
 * stehen schon öffentlich auf der Website.
 *
 * NICHT BEHAUPTET: welches Board Devin ausserhalb des iQFOiL fährt [FEHLT NOCH].
 */
export const BOARD_SIZE_PATH = "/windsurfing/board-size";
export const BOARD_SIZE_PUBLISHED = "2026-12-25";
export const BOARD_SIZE_UPDATED = "2026-12-30";

/** Liter, die zum Körpergewicht in kg dazukommen. */
export const EXTRA_LITRES = { start: 100, planing: [50, 80], skilled: [40, 50] } as const;

const WEIGHTS = [50, 60, 70, 80, 90, 100];
const range = (kg: number, [from, to]: readonly [number, number]) => `${kg + from}\u2060–\u2060${kg + to}\u00a0l`;
const weightRows = (label: (kg: number) => string) =>
  WEIGHTS.map((kg) => [label(kg), `${kg + EXTRA_LITRES.start}\u00a0l`, range(kg, EXTRA_LITRES.planing), range(kg, EXTRA_LITRES.skilled)]);

const TIPS = "https://www.surf-magazin.de/windsurfen/how-to/tipps-und-tricks/";
const HREF = {
  volume: `${TIPS}volumen-breite-lange-was-bedeuten-die-angaben-zur-board-grosse/`,
  first: "https://www.surf-magazin.de/windsurfen/szene-und-events/mein-erstes-board/",
  types: `${TIPS}kaufberatung-and-basics-welches-brett-zum-windsurfen-alle-board-gruppen-erklaert/`,
  test: "https://www.surf-magazin.de/windsurfen/boards/freeride/freeride-160-liter-elf-boards-fuer-aufsteiger-und-leichtwind-im-test/",
  kids: "https://www.surf-magazin.de/windsurfen/boards/kinderboards/windsurf-boards-fuer-kinder-die-besten-bretter-fuer-den-nachwuchs-vom-windsup-bis-zum-waveboard/",
  big: "https://www.surf-magazin.de/en/windsurfing/how-to/tips-and-tricks/comparing-board-sizes-don-t-be-afraid-of-big-boards-freeride-edition/",
};

export const BOARD_SIZE_TEXT: Record<Lang, IqfoilRulesText> = {
  de: {
    title: "Windsurfboard-Grösse nach Gewicht: Tabelle",
    description:
      "Wie viel Liter braucht dein Windsurfboard? Tabelle von 50 bis 100 kg für Anfänger, Aufsteiger und Geübte, dazu alle Boardtypen einfach erklärt.",
    name: "Windsurfboard-Grösse",
    parent: "Windsurfen lernen",
    heading: "WIE VIEL LITER BRAUCHT DEIN WINDSURFBOARD?",
    lead: "Rechne am Anfang dein Gewicht in Kilo plus 100. Mit 70 kg brauchst du also mindestens 170 Liter. Übst du das Gleiten, reichen plus 50 bis 80 Liter. Kannst du es gut, sind es noch plus 40 bis 50 Liter.",
    sections: [
      {
        heading: "Windsurfboard-Grösse: Tabelle nach Gewicht",
        texts: ["Die Grösse eines Windsurfboards gibt man in Litern an. Mehr Liter heisst: Das Board trägt dich besser und kippt weniger."],
        table: {
          head: ["Gewicht", "Anfang", "Gleiten üben", "Geübt"],
          rows: weightRows((kg) => `${kg}\u00a0kg`),
          note: "Gerechnet mit den Faustregeln des surf Magazins. «Anfang» ist das Minimum. «Gleiten üben» und «Geübt» gelten für Freerideboards ohne Schwert. Bist du unsicher, nimm die grössere Zahl.",
        },
      },
      {
        heading: "So rechnest du deine Grösse aus",
        texts: [
          "Ich bin Devin Hauser, fahre iQFOiL und wiege 89 kg. Würde ich heute neu anfangen, bräuchte ich mindestens 189 Liter. Auf einem Freerideboard wären es für mich 129 bis 139 Liter.",
        ],
        points: [
          ["Du fängst gerade an", "Gewicht plus 100 Liter. Das Board braucht ein Schwert oder eine Finne in der Mitte, sonst treibst du seitlich ab."],
          ["Du kannst fahren und wenden", "Auf einem Longboard mit Schwert passen Gewicht plus 80 bis 110 Liter. Das ist ideal für Seen mit wenig Wind."],
          ["Du lernst gleiten", "Gewicht plus 50 bis 80 Liter, auf einem Freerideboard. Nimm am Anfang eher plus 80. Die Ratgeber sind sich hier nicht ganz einig: Einer nennt schon jetzt plus 40 bis 50 Liter."],
          ["Du fährst sicher in den Schlaufen", "Gewicht plus 40 bis 50 Liter. Kannst du die meisten Manöver, darf es auch weniger sein."],
        ],
      },
      {
        heading: "Welcher Boardtyp passt zu dir?",
        texts: [
          "Die Liter allein reichen nicht. Ein Waveboard mit 115 Litern fährt sich ganz anders als ein Freerideboard mit 115 Litern.",
          "Auch die Breite zählt. Mit ihr rechnest du die passende [Finnenlänge](/windsurfing/fin-size) aus.",
        ],
        table: {
          head: ["Typ", "Grösse", "Für wen"],
          rows: [
            ["Longboard mit Schwert", "Gewicht + 80 bis 110\u00a0l", "Anfang, wenig Wind, Familie"],
            ["Freeride", "100 bis 170\u00a0l", "Gleiten lernen und geniessen"],
            ["Freerace, Slalom", "100 bis 150\u00a0l", "Tempo, nur wenn du sicher gleitest"],
            ["Freemove", "über 105\u00a0l", "Manöver, kleine Wellen, Wasserstart nötig"],
            ["Wave", "etwa dein Gewicht", "Brandung und Sprünge"],
            ["Foilboard", "Gewicht + 30 bis 50\u00a0l", "Einstieg ins Windfoilen"],
          ],
          note: "Angaben des surf Magazins. Bei Freerace und Slalom ist oft die Breite wichtiger als das Volumen.",
        },
      },
      {
        heading: "Ist ein grosses Board langsam?",
        texts: [
          "Nein. Im Test des surf Magazins kam das grosse Freerideboard früher ins Gleiten und blieb länger im Gleiten. Auch die Halse ging mit dem Modell mit 159 Litern leichter als mit dem mit 129 Litern.",
          "Ein kleineres Board dreht dafür schneller. Das lohnt sich, wenn du schon sicher fährst.",
        ],
      },
      {
        heading: "Welches Board zum Windfoilen?",
        texts: [
          "Rechne für den Einstieg ins [Windfoilen](/windfoil) Gewicht plus 30 bis 50 Liter. Das Board sollte länger als 2 Meter sein und ein breites Heck haben. Je breiter das Heck, desto ruhiger fliegst du.",
          "Willst du dein normales Board nehmen, prüfe zuerst, ob der Finnenkasten für ein Foil verstärkt ist. Auf dem Board steht dann zum Beispiel «foil ready». Sonst kann der Kasten brechen.",
        ],
      },
      {
        heading: "Windsurfboards für Kinder",
        texts: [
          "Auch hier gilt am Anfang Gewicht plus 100. Ein Kind mit 35 kg braucht also 130 bis 140 Liter. Sitzen Wasserstart und Schlaufen, reichen 40 bis 50 Liter mehr als das Gewicht.",
          "An iQFOiL-Regatten ist das Board vorgeschrieben: In U17 und U19 fahren alle eines mit rund 150 Litern. Mehr dazu steht beim [iQFOiL-Material](/iqfoil/equipment).",
        ],
      },
      {
        heading: "Gebraucht kaufen: darauf achten",
        texts: ["Kauf nicht direkt nach dem ersten Kurs. Leih zuerst, denn dein Board wird dir schnell zu gross."],
        points: [
          ["Deck prüfen", "Drück mit beiden Daumen zwischen Fussschlaufen und Mastspur. Ist es dort weich, lass das Board stehen."],
          ["Risse und Löcher", "Offene Stellen sind ein Grund, nicht zu kaufen. Hart reparierte Stellen sind kein Problem."],
          ["Baujahr", "Freerideboards vor 2006 sind oft schmaler und kippen eher. Beim Longboard spielt das Alter kaum eine Rolle."],
          ["Mastspur", "Dein Mastfuss muss passen. Für sehr alte Systeme gibt es keine Teile mehr."],
        ],
      },
    ],
    faqHeading: "Häufige Fragen",
    faq: [
      { q: "Welche Windsurfboard-Grösse brauche ich?", a: "Als Anfänger dein Gewicht in Kilo plus 100 Liter. Zum Gleitenlernen Gewicht plus 50 bis 80 Liter, als geübter Freerider plus 40 bis 50 Liter.", structured: true },
      { q: "Wie viel Liter bei 80 kg?", a: "Am Anfang mindestens 180 Liter. Zum Gleitenlernen 130 bis 160 Liter und als geübter Freerider 120 bis 130 Liter.", structured: true },
      { q: "Was passiert, wenn das Board zu klein ist?", a: "Es kippt und taucht unter, sobald du langsam fährst. Aufstehen und Wenden werden viel schwerer. Nimm im Zweifel das grössere Board.", structured: true },
      { q: "Kann ich mit einem SUP windsurfen?", a: "Ja, wenn es ein Gewinde für den Mastfuss und eine Finne in der Mitte oder ein Schwert hat. Ohne Mittelfinne treibst du zu stark ab.", structured: true },
    ],
    moreHeading: "Weiterlesen",
    sourcesHeading: "Quellen",
    sources: [
      { label: "surf Magazin: Volumen, Breite, Länge", href: HREF.volume },
      { label: "surf Magazin: Mein erstes Windsurf-Board", href: HREF.first },
      { label: "surf Magazin: Alle Board-Gruppen erklärt", href: HREF.types },
      { label: "surf Magazin: Elf Freerideboards um 160 Liter im Test", href: HREF.test },
      { label: "surf Magazin: Windsurf-Boards für Kinder", href: HREF.kids },
      { label: "surf Magazin: Grosse und kleine Freerideboards im Vergleich (Englisch)", href: HREF.big },
    ],
    updated: "Aktualisiert am",
  },
  en: {
    title: "Windsurf Board Size Chart by Weight",
    description:
      "How many litres does your windsurf board need? A simple volume chart from 50 to 100 kg for beginners, improvers and skilled riders, plus board types.",
    name: "Windsurf board size chart",
    parent: "How to windsurf",
    heading: "WINDSURF BOARD SIZE CHART BY WEIGHT",
    lead: "As a beginner, take your weight in kilos and add 100. At 70 kg (154 lb) you need at least 170 litres. While you learn to plane, add 50 to 80 litres. Once you are good at it, 40 to 50 litres are enough.",
    sections: [
      {
        heading: "Windsurf board volume vs weight chart",
        texts: ["The size of a windsurf board is given in litres. More litres means the board carries you better and tips less."],
        table: {
          head: ["Weight", "Beginner", "Learning to plane", "Skilled"],
          rows: weightRows((kg) => `${kg}\u00a0kg (${Math.round(kg * 2.20462)}\u00a0lb)`),
          note: "Calculated with the rules of thumb from surf Magazin. \"Beginner\" is the minimum. \"Learning to plane\" and \"Skilled\" are for freeride boards without a daggerboard. If you are not sure, take the bigger number.",
        },
      },
      {
        heading: "How to work out your board size",
        texts: [
          "I am Devin Hauser, I race iQFOiL and weigh 89 kg (196 lb). If I started from zero today, I would need at least 189 litres. On a freeride board it would be 129 to 139 litres for me.",
        ],
        points: [
          ["You are just starting", "Your weight plus 100 litres. The board needs a daggerboard or a centre fin, otherwise you drift sideways."],
          ["You can sail and tack", "On a longboard with a daggerboard, your weight plus 80 to 110 litres works well. That is ideal for lakes with light wind."],
          ["You are learning to plane", "Your weight plus 50 to 80 litres, on a freeride board. Start closer to plus 80. Guides do not fully agree here: one already suggests plus 40 to 50 litres."],
          ["You are comfortable in the footstraps", "Your weight plus 40 to 50 litres. If you can do most manoeuvres, you can go smaller."],
        ],
      },
      {
        heading: "Which type of board suits you?",
        texts: [
          "Litres alone are not enough. A 115 litre wave board feels completely different from a 115 litre freeride board.",
          "The width matters too. You need it to work out the right [fin length](/windsurfing/fin-size).",
        ],
        table: {
          head: ["Type", "Size", "Who it is for"],
          rows: [
            ["Longboard with daggerboard", "weight + 80 to 110\u00a0l", "Starting out, light wind, families"],
            ["Freeride", "100 to 170\u00a0l", "Learning and enjoying planing"],
            ["Freerace, slalom", "100 to 150\u00a0l", "Speed, only if you plane with ease"],
            ["Freemove", "over 105\u00a0l", "Manoeuvres, small waves, water start needed"],
            ["Wave", "about your weight", "Surf and jumps"],
            ["Foil board", "weight + 30 to 50\u00a0l", "Getting into windfoiling"],
          ],
          note: "Values from surf Magazin. For freerace and slalom, width often matters more than volume.",
        },
      },
      {
        heading: "Are big boards slow?",
        texts: [
          "No. In surf Magazin's test the big freeride board started planing earlier and kept planing for longer. Jibing was also easier on the 159 litre model than on the 129 litre one.",
          "A smaller board turns faster, though. That pays off once you are a confident rider.",
        ],
      },
      {
        heading: "Which board for windfoiling?",
        texts: [
          "To start [windfoiling](/windfoil), take your weight plus 30 to 50 litres. The board should be longer than 2 metres and have a wide tail. The wider the tail, the steadier you fly.",
          "If you want to use your normal board, first check that its fin box is reinforced for a foil. The board will then say something like \"foil ready\". If not, the box can break.",
        ],
      },
      {
        heading: "Windsurf boards for kids",
        texts: [
          "The rule of weight plus 100 works here too. A child of 35 kg (77 lb) needs 130 to 140 litres. Once the water start and footstraps work, 40 to 50 litres more than their weight is enough.",
          "iQFOiL racing leaves no choice: everyone in U17 and U19 uses a board of about 150 litres. The page on [iQFOiL equipment](/iqfoil/equipment) has the details.",
        ],
      },
      {
        heading: "Buying used: what to check",
        texts: ["Do not buy right after your first course. Rent first, because you will soon outgrow your board."],
        points: [
          ["Check the deck", "Press with both thumbs between the footstraps and the mast track. If it is soft there, leave the board."],
          ["Cracks and holes", "Open damage is a reason not to buy. Repaired spots that are hard are no problem."],
          ["Year", "Freeride boards from before 2006 are often narrower and tip more easily. For longboards the age hardly matters."],
          ["Mast track", "Your mast base has to fit. There are no parts left for very old systems."],
        ],
      },
    ],
    faqHeading: "Common questions",
    faq: [
      { q: "What size windsurf board do I need?", a: "As a beginner, your weight in kilos plus 100 litres. To learn planing, your weight plus 50 to 80 litres, and as a skilled freerider plus 40 to 50 litres.", structured: true },
      { q: "What volume for 80 kg (176 lb)?", a: "At least 180 litres as a beginner. 130 to 160 litres to learn planing, and 120 to 130 litres as a skilled freerider.", structured: true },
      { q: "What happens if the board is too small?", a: "It tips and sinks as soon as you go slowly. Getting up and tacking become much harder. If in doubt, take the bigger board.", structured: true },
      { q: "Can I windsurf on a SUP?", a: "Yes, if it has a thread for the mast base and a centre fin or daggerboard. Without a centre fin you drift sideways too much.", structured: true },
    ],
    moreHeading: "Read more",
    sourcesHeading: "Sources",
    sources: [
      { label: "surf Magazin: volume, width, length (in German)", href: HREF.volume },
      { label: "surf Magazin: my first windsurf board (in German)", href: HREF.first },
      { label: "surf Magazin: all board types explained (in German)", href: HREF.types },
      { label: "surf Magazin: eleven freeride boards around 160 litres tested (in German)", href: HREF.test },
      { label: "surf Magazin: windsurf boards for kids (in German)", href: HREF.kids },
      { label: "surf Magazin: big and small freeride boards compared", href: HREF.big },
    ],
    updated: "Updated on",
  },
};
