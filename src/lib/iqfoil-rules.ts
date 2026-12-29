import type { Lang } from "./i18n";
import type { FaqItem } from "./pumpfoil";

/**
 * iQFOiL-Regeln (seit 25.12.2026): Texte und Daten für Route, Sitemap und
 * Tests. Bewusst nur mit `import type`: Die Tests laden diese Datei direkt.
 *
 * QUELLEN (im Original gelesen am 25.12.2026):
 *   Material, Pflichtausrüstung, U23       Class Rules 2026, gültig ab 11.08.2026
 *   Trapez, zweites Segel, Schlaufen       Youth & Junior Class Rules, gültig ab 06.05.2026
 *   in U17 und U19                         (C.3.3(i), C.6.2(b), C.7.1(a)); gelesen am 30.12.2026
 *   Formate, Wind, Gruppen, Wertung        Class Racing Policies vom 05.07.2025
 *   Finalserie der WM 2026                 World Sailing 07.09.2026, Sailweb 11.09.2026
 *   Termine 2027                           World Sailing Events in 2027
 *   Startplätze Fortaleza                  Qualification System vom 10.07.2026: 40 Prozent
 *                                          nur in den Wettbewerben, die dort gefahren
 *                                          werden. Bis 29.12.2026 stand hier
 *                                          fälschlich der Anteil an allen Plätzen.
 *
 * Der Abschnitt Medal Series in den Racing Policies (Top 8) ist dort als «under
 * revision» markiert; die WM 2026 wurde mit den besten zehn gefahren. Darum
 * steht hier das Format der WM 2026, ausdrücklich als solches.
 */
export const IQFOIL_RULES_PATH = "/iqfoil/rules";
export const IQFOIL_RULES_PUBLISHED = "2026-12-25";
export const IQFOIL_RULES_UPDATED = "2026-12-30";

type Pair = [title: string, text: string];
type Table = { head: string[]; rows: string[][]; note: string };
type Section = { heading: string; texts: string[]; table?: Table; points?: Pair[] };

export type IqfoilRulesText = {
  /** Titel-Fragment, das Layout hängt « | Devin Hauser» an. */
  title: string;
  description: string;
  name: string;
  parent: string;
  heading: string;
  lead: string;
  sections: Section[];
  faqHeading: string;
  faq: FaqItem[];
  moreHeading: string;
  sourcesHeading: string;
  sources: { label: string; href: string }[];
  updated: string;
};

const HREF = {
  rules: "https://www.sailing.org/wp-content/uploads/2025/04/iQF_CR_2026-08AUG-11.pdf",
  youthRules: "https://www.sailing.org/wp-content/uploads/2022/02/IQFYJ_CR_2025-05May-06.pdf",
  policies: "https://www.iqfoilclassofficial.org/_files/ugd/297cf0_68270a37800b4a41b4b149cab8d9e5af.pdf",
  worlds: "https://www.sailing.org/2026/09/07/2026-musto-iqfoil-world-championships-the-worlds-best-arrive-in-weymouth-and-portland-for-the-seasons-biggest-title/",
  medal: "https://www.sailweb.co.uk/2026/09/11/musto-iqfoil-world-championships-noah-lyons-and-tamar-steinberg-lead-into-medal-series/",
  events: "https://www.sailing.org/wp-content/uploads/2026/11/World-Sailing-Events-2027.pdf",
  quota: "https://www.sailing.org/wp-content/uploads/2026/06/WSC-Fortaleza-2027-Qualification-System_10-July-2026.pdf",
};

export const IQFOIL_RULES_TEXT: Record<Lang, IqfoilRulesText> = {
  de: {
    title: "iQFOiL-Regeln 2026: Formate, Wind und Punkte",
    description:
      "Rennformate, Windgrenzen, Punkte, Finalserie und Pflichtausrüstung: die iQFOiL-Regeln 2026 einfach erklärt, dazu Segel und Finne für Männer und Frauen.",
    name: "iQFOiL-Regeln",
    parent: "Was ist iQFOiL?",
    heading: "iQFOiL-REGELN EINFACH ERKLÄRT",
    lead: "In der U23 und der Elite fahren im iQFOiL alle dasselbe Board und dasselbe Foil. Männer fahren 8,0 m² Segel, Frauen 7,3 m². Gefahren werden Course Racing, Sprint Racing und Marathon. An der WM 2026 kamen die besten zehn in die Finalserie. Hier steht, was die Regeln erlauben und wie ein Event abläuft.",
    sections: [
      {
        heading: "Das Material: Männer und Frauen",
        texts: [
          "iQFOiL ist eine Einheitsklasse. Board, Foil, Finne, Mast, Gabelbaum und Segel dürfen nur von lizenzierten Herstellern kommen. Zwischen Männern und Frauen unterscheiden sich zwei Teile: das Segel und die Finne.",
          "Diese Seite gilt für die U23 und die Elite. Youth (U19) und Junior (U17) fahren ein kleineres Board und haben zum Teil andere Grenzen. Alle Grössen nach Alter stehen auf der Seite [iQFOiL-Material](/iqfoil/equipment).",
        ],
        table: {
          head: ["Teil", "Männer", "Frauen"],
          rows: [
            ["Segel", "8,0 m²", "7,3 m²"],
            ["Finne", "68 cm", "66 cm"],
            ["Board", "iQFOiL 95", "iQFOiL 95"],
            ["Foilmast", "95 cm", "95 cm"],
            ["Frontflügel", "900", "900"],
            ["Heckflügel", "255 (−2°)", "255 (−2°)"],
            ["Fuselage", "95 plus oder 115 plus", "95 plus oder 115 plus"],
            ["Mast", "490 cm", "490 cm"],
            ["Gabelbaum", "210–250 cm", "210–250 cm"],
          ],
          note: "Stand: Klassenregeln vom 11. August 2026. In der U23 gilt dasselbe Material wie bei der Elite.",
        },
      },
      {
        heading: "Was du an einem Event einsetzen darfst",
        texts: ["Du meldest dein Material für den Event an. Ersatz gibt es nur mit Erlaubnis des technischen Komitees, zum Beispiel wenn etwas verloren geht oder nicht mehr zu reparieren ist."],
        points: [
          ["Je ein Stück", "Ein Board, ein Segel, ein Mast, ein Gabelbaum, eine Finne und ein Foil. Beim Foil darfst du beide Fuselages anmelden, die lange und die kurze. Eine genügt. In der U17 sind dazu ein zweites, kleineres Segel und ein zweiter Mast erlaubt."],
          ["Fünf Winkel zum Einstellen", "Zwischen Heckflügel und Fuselage passt ein Keil: −1, −0,5, 0, +0,5 oder +1. Damit änderst du, wie viel Auftrieb das Foil gibt."],
          ["Zwei bis acht Fussschlaufen", "Mindestens zwei müssen montiert sein, höchstens acht. In U17 und U19 sind es mindestens vier."],
          ["Foil oder Finne", "Welches von beiden gefahren wird, regeln Ausschreibung und Segelanweisungen."],
          ["Reparaturen", "Sie brauchen in der Regel eine schriftliche Bewilligung und dürfen Form und Eigenschaften nicht verändern."],
        ],
      },
      {
        heading: "Was du am Körper trägst",
        texts: ["Drei Dinge sind Pflicht: Helm, Prallschutzweste und Pfeife. Für das Gewicht der Ausrüstung gibt es klare Grenzen."],
        points: [
          ["Helm", "Er muss eine anerkannte Norm erfüllen, zum Beispiel EN 1385. Mindestens 300 cm² der Aussenseite müssen leuchtend farbig sein."],
          ["Prallschutzweste", "Sie ist auf dem Wasser immer Pflicht und muss ISO 12402-5 oder eine gleichwertige Norm erfüllen."],
          ["Trapez", "Erlaubt, aber höchstens 4 kg schwer. In U17 und U19 sind es höchstens 2,5 kg."],
          ["Gesamtgewicht", "Kleider und Ausrüstung dürfen zusammen höchstens 6 kg wiegen. Auch die leere Trinkflasche zählt dazu."],
        ],
      },
      {
        heading: "Die Rennformate und der Wind",
        texts: [
          "Welches Format gefahren wird, entscheidet vor allem der Wind. Unter 5 Knoten im Schnitt startet kein Rennen. Zwischen 9 und 15 Knoten ist Course und Sprint möglich, dann schaut die Rennleitung auf das Verhältnis der bisherigen Rennen.",
        ],
        table: {
          head: ["Format", "Wind im Schnitt", "So wird gefahren"],
          rows: [
            ["Course Racing", "über 9 Knoten", "ganze Gruppe zusammen, gegen den Wind und zurück"],
            ["Sprint Racing", "5 bis 15 Knoten", "kurze Läufe mit höchstens 24 Boards"],
            ["Marathon", "über 10 Knoten", "ein langes Rennen, zählt doppelt"],
          ],
          note: "Fliegt das ganze Feld länger als 20 Sekunden nicht mehr, wird das Rennen abgebrochen. Stand: Class Racing Policies vom 5. Juli 2025.",
        },
      },
      {
        heading: "Gruppen und Punkte",
        texts: ["Wer am wenigsten Punkte hat, liegt vorne. Bei grossen Feldern wird zuerst in Gruppen gefahren."],
        points: [
          ["Gruppen", "Unter 60 Startenden gibt es eine Gruppe, zwischen 80 und 120 zwei, über 160 drei. Nach der Qualifikation geht es in Gold, Silber und allenfalls Bronze weiter."],
          ["Course Racing", "Platz gleich Punkte: Rang 1 gibt 1 Punkt, Rang 10 gibt 10."],
          ["Sprint Racing", "Fährt das Feld in Läufen, zählen 1, 3, 5, 7 Punkte und so weiter. Rang 5 im Lauf gibt also 9 Punkte."],
          ["Rennen pro Tag", "Normal sind höchstens vier. Bei Rückstand sind fünf möglich."],
          ["Streichresultate", "Wie viele schlechte Rennen du streichen darfst, steht in der Ausschreibung des Events."],
        ],
      },
      {
        heading: "Die Finalserie an der WM 2026",
        texts: [
          "Am letzten Tag zählt fast alles neu. In Weymouth kamen die besten zehn weiter. Je besser dein Rang vorher, desto weniger Rennen musst du überstehen.",
        ],
        table: {
          head: ["Rang vorher", "Einstieg", "Wer weiterkommt"],
          rows: [
            ["6 bis 10", "Viertelfinal", "die ersten zwei"],
            ["3 bis 5", "Halbfinal", "die ersten zwei"],
            ["1 und 2", "Final, je mit einem Matchpunkt", "zwei Matchpunkte gewinnen"],
          ],
          note: "Im Final sind es vier Boards. Wer vorher Erster oder Zweiter war, braucht nur noch einen Sieg. Die anderen beiden brauchen zwei. Das Format kann je nach Event anders sein. Es gelten immer die Ausschreibung und die Segelanweisungen.",
        },
      },
      {
        heading: "Was 2027 ansteht",
        texts: [
          "Die nächste WM ist vom 17. bis 22. Januar 2027 in Fortaleza, Brasilien, als Teil der World Sailing Championships. Dort werden auch die ersten iQFOiL-Startplätze für die nächsten Olympischen Spiele vergeben. Programm, Rennformate und Links zum Livestream findest du auf der Seite [iQFOiL-WM 2027](/iqfoil/world-championship).",
        ],
      },
    ],
    faqHeading: "Häufige Fragen",
    faq: [
      { q: "Gibt es im iQFOiL ein ideales Gewicht?", a: "Die Klassenregeln nennen weder ein Mindest- noch ein Höchstgewicht für Fahrerinnen und Fahrer. Begrenzt ist nur, was du trägst: höchstens 6 kg Kleider und Ausrüstung. Ich selbst wiege 89 kg.", structured: true },
      { q: "Wie gross ist das Segel im iQFOiL?", a: "8,0 m² bei den Männern und 7,3 m² bei den Frauen. Das gilt bei jedem Wind, denn pro Event ist nur ein Segel erlaubt. In der U17 sind es 5,0, 6,0 und 7,0 m², höchstens zwei Grössen pro Event.", structured: true },
      { q: "Welches Board wird im iQFOiL gefahren?", a: "Das iQFOiL 95 in der Bauweise Carbon Reflex, für Männer und Frauen dasselbe. Trocken und ohne Fussschlaufen wiegt es mindestens 11,10 kg. In U17 und U19 wird das kleinere iQFOiL 85 gefahren.", structured: true },
      { q: "Ab wie viel Wind wird iQFOiL gefahren?", a: "Ab durchschnittlich 5 Knoten darf ein Rennen starten. Bei so wenig Wind wird Sprint gefahren. Course Racing braucht mehr als 9 Knoten.", structured: true },
      { q: "Wie funktioniert das Medal Race im iQFOiL?", a: "An der WM 2026 gab es Viertelfinal, Halbfinal und Final. Ränge 6 bis 10 starteten im Viertelfinal, 3 bis 5 im Halbfinal, 1 und 2 direkt im Final. Wer zuerst zwei Matchpunkte hatte, war Weltmeister oder Weltmeisterin.", structured: true },
      { q: "Wer darf in der U23 starten?", a: "Alle, die am 31. Dezember des Wettkampfjahres noch keine 23 Jahre alt sind.", structured: true },
    ],
    moreHeading: "Weiterlesen",
    sourcesHeading: "Quellen",
    sources: [
      { label: "World Sailing: iQFOiL Class Rules 2026 (PDF, Englisch)", href: HREF.rules },
      { label: "World Sailing: iQFOiL Youth & Junior Class Rules 2026 (PDF, Englisch)", href: HREF.youthRules },
      { label: "iQFOiL Class: Class Racing Policies 2025 (PDF, Englisch)", href: HREF.policies },
      { label: "World Sailing: Format der WM 2026 (Englisch)", href: HREF.worlds },
      { label: "Sailweb: Medal Series der WM 2026 (Englisch)", href: HREF.medal },
      { label: "World Sailing: Events 2027 (PDF, Englisch)", href: HREF.events },
      { label: "World Sailing: Qualifikation für Fortaleza 2027 (PDF, Englisch)", href: HREF.quota },
    ],
    updated: "Aktualisiert am",
  },
  en: {
    title: "iQFOiL Rules 2026: Formats, Wind and Scoring",
    description:
      "Race formats, wind limits, scoring, the medal series and mandatory gear: the 2026 iQFOiL rules explained simply, plus sail and fin for men and women.",
    name: "iQFOiL rules",
    parent: "What is iQFOiL?",
    heading: "iQFOiL RULES EXPLAINED",
    lead: "In iQFOiL, all U23 and senior riders race the same board and the same foil. Men use an 8.0 m² sail, women 7.3 m². The formats are course racing, sprint racing and the marathon. At the 2026 Worlds the top ten reached the medal series. Here is what the rules allow and how an event works.",
    sections: [
      {
        heading: "The equipment: men and women",
        texts: [
          "iQFOiL is a one-design class. Board, foil, fin, mast, boom and sail may only come from licensed manufacturers. Two parts differ between men and women: the sail and the fin.",
          "This page covers U23 and senior riders. Youth (U19) and junior (U17) riders use a smaller board, and some of their limits differ. All sizes by age are on the page [iQFOiL equipment](/iqfoil/equipment).",
        ],
        table: {
          head: ["Part", "Men", "Women"],
          rows: [
            ["Sail", "8.0 m²", "7.3 m²"],
            ["Fin", "68 cm", "66 cm"],
            ["Board", "iQFOiL 95", "iQFOiL 95"],
            ["Foil mast", "95 cm", "95 cm"],
            ["Front wing", "900", "900"],
            ["Tail wing", "255 (−2°)", "255 (−2°)"],
            ["Fuselage", "95 plus or 115 plus", "95 plus or 115 plus"],
            ["Mast", "490 cm", "490 cm"],
            ["Boom", "210–250 cm", "210–250 cm"],
          ],
          note: "As of the class rules dated 11 August 2026. The U23 division uses the same equipment as the seniors.",
        },
      },
      {
        heading: "What you may use at an event",
        texts: ["You register your equipment for the event. Replacements need approval from the technical committee, for example when something is lost or damaged beyond repair."],
        points: [
          ["One of each", "One board, one sail, one mast, one boom, one fin and one foil. For the foil you may register both fuselages, the long one and the short one. One is enough. U17 riders may add a second, smaller sail and a second mast."],
          ["Five angles to tune", "A spacer fits between the tail wing and the fuselage: −1, −0.5, 0, +0.5 or +1. It changes how much lift the foil gives."],
          ["Two to eight foot straps", "At least two must be fitted, eight at most. In U17 and U19 the minimum is four."],
          ["Foil or fin", "The notice of race and the sailing instructions decide which one is used."],
          ["Repairs", "They generally need written approval and must not change the shape or characteristics."],
        ],
      },
      {
        heading: "What you wear",
        texts: ["Three things are mandatory: helmet, impact vest and whistle. There are clear limits on how much your gear may weigh."],
        points: [
          ["Helmet", "It must meet a recognised standard such as EN 1385. At least 300 cm² of the outside must be brightly coloured."],
          ["Impact vest", "Mandatory at all times on the water. It must meet ISO 12402-5 or an equivalent standard."],
          ["Harness", "Allowed, but 4 kg at most. In U17 and U19 the limit is 2.5 kg."],
          ["Total weight", "Clothing and equipment may weigh 6 kg at most in total. The empty drinking container counts too."],
        ],
      },
      {
        heading: "Race formats and wind",
        texts: [
          "The wind largely decides which format is raced. Below an average of 5 knots no race starts. Between 9 and 15 knots both course and sprint are possible, and the race committee looks at the balance of races so far.",
        ],
        table: {
          head: ["Format", "Average wind", "How it is raced"],
          rows: [
            ["Course racing", "above 9 knots", "whole group together, upwind and back"],
            ["Sprint racing", "5 to 15 knots", "short heats with 24 boards at most"],
            ["Marathon", "above 10 knots", "one long race that counts twice"],
          ],
          note: "If the whole fleet stops foiling for more than 20 seconds, the race is abandoned. As of the Class Racing Policies dated 5 July 2025.",
        },
      },
      {
        heading: "Groups and points",
        texts: ["The lowest score wins. Large fleets race in groups first."],
        points: [
          ["Groups", "Fewer than 60 entries means one group, 80 to 120 means two, more than 160 means three. After qualifying the fleet splits into gold, silver and sometimes bronze."],
          ["Course racing", "Your place is your score: 1st is 1 point, 10th is 10."],
          ["Sprint racing", "When the fleet races in heats, the scores are 1, 3, 5, 7 and so on. 5th in a heat is therefore 9 points."],
          ["Races per day", "Normally four at most. Five are possible when the event is behind schedule."],
          ["Discards", "The notice of race says how many bad results you may drop."],
        ],
      },
      {
        heading: "The medal series at the 2026 Worlds",
        texts: [
          "On the last day almost everything starts again. In Weymouth the top ten went through. The better your rank before, the fewer races you have to survive.",
        ],
        table: {
          head: ["Rank before", "Starts in", "Who advances"],
          rows: [
            ["6 to 10", "Quarter-final", "the first two"],
            ["3 to 5", "Semi-final", "the first two"],
            ["1 and 2", "Final, with one match point each", "two match points win"],
          ],
          note: "Four boards race the final. Whoever was first or second before needs only one more win. The other two need two. The format can differ between events. The notice of race and the sailing instructions always decide.",
        },
      },
      {
        heading: "What is coming in 2027",
        texts: [
          "The next Worlds are in Fortaleza, Brazil, from 17 to 22 January 2027, as part of the World Sailing Championships. The first iQFOiL places for the next Olympic Games are decided there too. The page [iQFOiL Worlds 2027](/iqfoil/world-championship) has the schedule, the race formats and links to the live streams.",
        ],
      },
    ],
    faqHeading: "Common questions",
    faq: [
      { q: "Is there an ideal weight for iQFOiL?", a: "The class rules set neither a minimum nor a maximum weight for riders. Only what you wear is limited: 6 kg of clothing and equipment at most. I weigh 89 kg myself.", structured: true },
      { q: "What size is the iQFOiL sail?", a: "8.0 m² for men and 7.3 m² for women. That applies in every wind, because only one sail is allowed per event. In U17 the sizes are 5.0, 6.0 and 7.0 m², at most two of them per event.", structured: true },
      { q: "Which board is used in iQFOiL?", a: "The iQFOiL 95 in Carbon Reflex construction, the same for men and women. Dry and without foot straps it weighs at least 11.10 kg. U17 and U19 riders use the smaller iQFOiL 85.", structured: true },
      { q: "How much wind does iQFOiL need?", a: "A race may start from an average of 5 knots. In wind that light, sprint racing is used. Course racing needs more than 9 knots.", structured: true },
      { q: "How does the iQFOiL medal race work?", a: "The 2026 Worlds had a quarter-final, a semi-final and a final. Ranks 6 to 10 started in the quarter-final, 3 to 5 in the semi-final, and 1 and 2 went straight to the final. The first to reach two match points became world champion.", structured: true },
      { q: "Who can race in the U23 division?", a: "Everyone who is still under 23 on 31 December of the competition year.", structured: true },
    ],
    moreHeading: "Read on",
    sourcesHeading: "Sources",
    sources: [
      { label: "World Sailing: iQFOiL Class Rules 2026 (PDF)", href: HREF.rules },
      { label: "World Sailing: iQFOiL Youth & Junior Class Rules 2026 (PDF)", href: HREF.youthRules },
      { label: "iQFOiL Class: Class Racing Policies 2025 (PDF)", href: HREF.policies },
      { label: "World Sailing: format of the 2026 Worlds", href: HREF.worlds },
      { label: "Sailweb: medal series at the 2026 Worlds", href: HREF.medal },
      { label: "World Sailing: events in 2027 (PDF)", href: HREF.events },
      { label: "World Sailing: qualification for Fortaleza 2027 (PDF)", href: HREF.quota },
    ],
    updated: "Updated on",
  },
};
