import type { Lang } from "./i18n";
import type { FaqItem } from "./pumpfoil";

/**
 * Vergleichsseite «Wingfoil oder Windfoil?» (seit 25.12.2026): Texte und Daten
 * für Route, Sitemap und Tests. Bewusst nur mit `import type`: Die Tests laden
 * diese Datei direkt.
 *
 * QUELLEN (die ersten beiden gelesen am 25.12.2026, die für Olympia am 28.12.2026):
 *   Transport, Aufbau, Tempo, Kontrolle,   surf Magazin, direkter Vergleich
 *   Abheben, Rückweg ohne Wind             zweier Redaktoren auf dem Wasser
 *   Einstieg mit und ohne Vorkenntnisse,   SROKA (Hersteller, Angaben
 *   leichteres Material                    vorsichtig übernommen)
 *   Wingfoil statt Kite an Olympia,        World Sailing, 23.11.2026, und Sail-World
 *   Frist bis Ende Mai 2027                301998 (Kurzadresse, im langen Pfad steht
 *                                          das Jahr künftiger Spiele)
 *
 * NACHFÜHREN: Olympia-Frage nach dem Entscheid von World Sailing (bis Ende Mai 2027).
 *
 * Bewusst OHNE Zahlen zu Wind, Tempo, Grössen, Preis und Lerndauer: Sie hängen
 * von Material, Gewicht und Spot ab. NICHT BEHAUPTET: Kurse, Resultate, Material.
 */
export const VERSUS_PATH = "/wingfoil-windfoil";
export const VERSUS_PUBLISHED = "2026-12-25";
export const VERSUS_UPDATED = "2026-12-28";

type Pair = [title: string, text: string];

export type VersusText = {
  /** Titel-Fragment, das Layout hängt « | Devin Hauser» an. */
  title: string;
  description: string;
  name: string;
  heading: string;
  lead: string;
  about: string;
  tableHeading: string;
  tableHead: [string, string, string];
  table: [topic: string, wing: string, wind: string][];
  chooseHeading: string;
  chooseWing: { title: string; points: string[] };
  chooseWind: { title: string; points: string[] };
  detailHeading: string;
  detail: Pair[];
  bothHeading: string;
  both: string[];
  wingVideo: string;
  windVideo: string;
  tryHeading: string;
  tryIntro: string;
  trySteps: Pair[];
  faqHeading: string;
  faq: FaqItem[];
  moreHeading: string;
  sourcesHeading: string;
  sources: { label: string; href: string }[];
  updated: string;
};

const SOURCE_SURF = "https://www.surf-magazin.de/en/windsurfing/scene-and-events/take-off-speed-handling-windsurf-foiling-or-wing-foiling-the-duel/";
const SOURCE_SROKA = "https://srokacompany.com/en/blogs/news/wing-foil-vs-wind-foil-which-water-sport-should-you-choose";
const SOURCE_COUNCIL = "https://www.sailing.org/2026/11/23/world-sailing-council-unanimously-approves-new-para-classification-rules/";
const SOURCE_KITE = "https://www.sail-world.com/news/301998/";

export const VERSUS_TEXT: Record<Lang, VersusText> = {
  de: {
    title: "Wingfoil oder Windfoil? Der Vergleich",
    description:
      "Wingfoil oder Windfoil: Was ist leichter zu lernen, was ist schneller, was passt zu dir? Der ehrliche Vergleich von Devin Hauser, der beides fährt.",
    name: "Wingfoil oder Windfoil?",
    heading: "WINGFOIL ODER WINDFOIL?",
    lead: "Kurz gesagt: Kannst du schon windsurfen, ist Windfoil der kürzere Weg. Fängst du bei null an, ist Wingfoil meist der einfachere Einstieg, weil das Material leichter ist und du Wing und Foil getrennt üben kannst. Fliegen wirst du mit beidem.",
    about:
      "Ich bin Devin Hauser aus der Schweiz. Ich fahre Rennen im iQFOiL, der olympischen Windfoil-Klasse, und im Wingfoil. Hier geht es nicht um Marken, sondern darum, was zu dir passt.",
    tableHeading: "Der Vergleich auf einen Blick",
    tableHead: ["Thema", "Wingfoil", "Windfoil"],
    table: [
      ["Antrieb", "Aufblasbarer Wing, frei in den Händen", "Segel, mit einem Mast am Board"],
      ["Einstieg", "Einfacher ohne Vorkenntnisse", "Einfacher, wenn du windsurfst"],
      ["Transport", "Wenig Teile, eine Hand bleibt frei", "Mehr Teile: Segel, Mast, Gabelbaum"],
      ["Aufbau", "Pumpe anschliessen, Wing aufpumpen", "Auftakeln, braucht Übung"],
      ["Tempo", "Schnell genug für viel Spass", "Bei gutem Wind meist schneller"],
      ["Böen", "Wing öffnen, der Druck ist weg", "Du musst das Board unten halten"],
      ["Wind schläft ein", "Mühsam, der Wing trägt sich nicht mehr", "Entspannter zurück, das Board trägt dich"],
      ["Olympisch", "Noch nicht", "Ja, mit iQFOiL"],
    ],
    chooseHeading: "Was passt zu dir?",
    chooseWing: {
      title: "Nimm Wingfoil, wenn …",
      points: [
        "du noch nie auf einem Windsurfboard gestanden bist.",
        "du wenig Platz im Auto oder in der Wohnung hast.",
        "du gern in Wellen fährst und die Hände auch einmal frei haben willst.",
        "dein Wind böig ist und du den Zug schnell loswerden möchtest.",
      ],
    },
    chooseWind: {
      title: "Nimm Windfoil, wenn …",
      points: [
        "du schon windsurfst und Segel und Stand kennst.",
        "dir Tempo wichtig ist.",
        "du an deinem See oft einen langen Rückweg hast, wenn der Wind nachlässt.",
        "dich Regatten im iQFOiL reizen, der olympischen Klasse.",
      ],
    },
    detailHeading: "Die Unterschiede im Detail",
    detail: [
      ["Lernen", "Beim Windfoil bringt dir jede Stunde [Windsurfen](/windsurfing) etwas. Ohne diese Basis lernst du Segel und Foil fast gleichzeitig, und das ist streng. Den Umgang mit dem Wing lernst du dagegen schnell an Land. Danach übst du auf einem grossen Board ohne Foil."],
      ["Früh abheben", "Hier streiten sich die Leute am liebsten. Im direkten Vergleich des surf Magazins war es bei wenig Wind praktisch unentschieden. Entscheidend sind das Foil, das Board und deine Technik, nicht der Name der Sportart."],
      ["Tempo", "Im gleichen Test zog der Windfoiler auf der Geraden davon. Mit dem Segel kannst du viel Druck aufs Board bringen und ein kleineres, schnelleres Foil fahren."],
      ["Kontrolle", "Ein Wing hat einen grossen Windbereich. Wird es zu viel, öffnest du ihn oder lässt ihn neutral wehen. Beim Windfoil arbeitest du mehr mit dem ganzen Körper gegen das steigende Board."],
      ["Wenn der Wind weg ist", "Auf einem grossen Windfoil-Board kommst du auch langsam noch nach Hause. Auf einem kleinen Wingboard mit schlaffem Wing wird es schnell anstrengend. Bleib am Anfang darum nahe am Ufer, egal mit welchem Material."],
    ],
    bothHeading: "Warum nicht beides?",
    both: [
      "Das Fliegen selbst ist bei beiden ähnlich. Wer die Flughöhe mit den Füssen steuern kann, nimmt dieses Gefühl mit. Für mich ist Wingfoil eine wertvolle Ergänzung zum iQFOiL-Training.",
      "So sehen beide auf dem Wasser aus: zuerst Wingfoil im Rennen, danach Windfoil bei wenig Wind.",
    ],
    wingVideo: "X-15 Wingfoil-Racing erklärt",
    windVideo: "Bei wenig Wind aufs Windfoil kommen",
    tryHeading: "So findest du es in 3 Schritten heraus",
    tryIntro: "Kauf nichts, bevor du es ausprobiert hast. Das spart am meisten Geld.",
    trySteps: [
      ["Schau, was es an deinem See gibt", "Gibt es eine Schule mit Leihmaterial, und was unterrichtet sie? Das entscheidet oft mehr als jede Tabelle."],
      ["Probier beides an einem Tag mit wenig Wind", "Den Wing an Land und auf einem grossen Board, das Segel auf einem normalen Windsurfboard ohne Foil. Achte darauf, was sich natürlicher anfühlt."],
      ["Erst dann aufs Foil", "Nimm für die ersten Flüge einen Kurs. Helm und Prallschutzweste gehören bei beiden dazu."],
    ],
    faqHeading: "Häufige Fragen",
    faq: [
      { q: "Was ist der Unterschied zwischen Wingfoil und Windfoil?", a: "Beim Wingfoil hältst du einen aufblasbaren Wing frei in den Händen. Beim Windfoil steht ein Segel mit einem Mast auf dem Board, wie beim Windsurfen. Das Foil unter dem Board funktioniert bei beiden gleich.", structured: true },
      { q: "Was ist einfacher zu lernen, Wingfoil oder Windfoil?", a: "Wer schon windsurft, lernt Windfoil meist schneller. Ohne Vorkenntnisse ist Wingfoil in der Regel der einfachere Einstieg.", structured: true },
      { q: "Was ist schneller, Wingfoil oder Windfoil?", a: "Bei gutem Wind ist Windfoil meist schneller, weil du mit dem Segel mehr Druck aufs Board bringst. Das Foil und dein Können machen aber einen grossen Unterschied.", structured: true },
      { q: "Was braucht weniger Wind?", a: "Beide fliegen schon bei wenig Wind, wenn das Material dafür gemacht ist. Ein klarer Sieger lässt sich nicht nennen, Foilgrösse, Board und Technik zählen mehr.", structured: true },
      { q: "Kann ich dasselbe Foil und Board für beides benutzen?", a: "Manchmal, aber nur wenn der Hersteller es dafür freigibt. Beim Windfoil wirken über den Mastfuss und das Segel andere Kräfte auf Board und Foil. Frag im Fachgeschäft nach, bevor du kombinierst.", structured: true },
      { q: "Muss ich zuerst windsurfen lernen?", a: "Für Windfoil ja, das macht den Einstieg viel leichter. Für Wingfoil nicht, dort hilft Windsurfen, ist aber keine Bedingung.", structured: true },
      { q: "Ist Wingfoil oder Windfoil olympisch?", a: "Windfoil ja, die Klasse heisst iQFOiL. Wingfoil noch nicht. Im November 2026 lehnte der Rat des Weltverbands World Sailing den Vorschlag ab, die Kite-Wettbewerbe für spätere Spiele durch Wingfoil zu ersetzen. Endgültig ist das noch nicht: Ein neuer Entscheid soll bis Ende Mai 2027 fallen.", structured: true },
    ],
    moreHeading: "Weiter zum Thema",
    sourcesHeading: "Quellen",
    sources: [
      { label: "Windsurf-Foilen gegen Wingfoilen, das Duell (surf Magazin, Englisch)", href: SOURCE_SURF },
      { label: "Wingfoil und Windfoil im Vergleich (Hersteller SROKA, Englisch)", href: SOURCE_SROKA },
      { label: "Beschlüsse des Rats, November 2026 (World Sailing, Englisch)", href: SOURCE_COUNCIL },
      { label: "Rat lehnt Wingfoil statt Kite ab (Sail-World, Englisch)", href: SOURCE_KITE },
    ],
    updated: "Zuletzt überarbeitet am",
  },
  en: {
    title: "Wingfoil vs Windfoil: Which One to Choose?",
    description:
      "Wingfoil or windfoil: which is easier to learn, which is faster and which one suits you? An honest comparison by Devin Hauser, who races both.",
    name: "Wingfoil vs windfoil",
    heading: "WINGFOIL VS WINDFOIL",
    lead: "In short: if you can already windsurf, windfoiling is the shorter route. If you are starting from zero, wingfoiling is usually the easier way in, because the gear is lighter and you can practise the wing and the foil separately. You will fly with either of them.",
    about:
      "I'm Devin Hauser from Switzerland. I race iQFOiL, the Olympic windfoil class, and I race wingfoil too. This is not about brands, only about what suits you.",
    tableHeading: "The comparison at a glance",
    tableHead: ["Topic", "Wingfoil", "Windfoil"],
    table: [
      ["Power", "Inflatable wing, held in your hands", "Sail with a mast on the board"],
      ["Getting started", "Easier without experience", "Easier if you windsurf"],
      ["Transport", "Few parts, one hand stays free", "More parts: sail, mast, boom"],
      ["Setting up", "Attach the pump and inflate", "Rigging, takes practice"],
      ["Speed", "Fast enough for plenty of fun", "Usually faster in good wind"],
      ["Gusts", "Open the wing and the pull is gone", "You have to hold the board down"],
      ["Wind dies", "Tiring, the wing no longer holds itself up", "Calmer trip back, the board carries you"],
      ["Olympic", "Not yet", "Yes, with iQFOiL"],
    ],
    chooseHeading: "Which one suits you?",
    chooseWing: {
      title: "Choose wingfoiling if …",
      points: [
        "you have never stood on a windsurf board.",
        "you have little space in your car or at home.",
        "you like riding waves and want your hands free now and then.",
        "your wind is gusty and you want to be able to dump the power quickly.",
      ],
    },
    chooseWind: {
      title: "Choose windfoiling if …",
      points: [
        "you already windsurf and know the sail and the stance.",
        "speed matters to you.",
        "you often have a long way back on your lake when the wind drops.",
        "you are drawn to iQFOiL racing, the Olympic class.",
      ],
    },
    detailHeading: "The differences in detail",
    detail: [
      ["Learning", "Every hour of [windsurfing](/windsurfing) helps you with windfoiling. Without that base you learn the sail and the foil at almost the same time, which is hard work. With a wing, on the other hand, you quickly learn the basics on land. Then you practise on a big board without a foil."],
      ["Taking off early", "This is what people love to argue about. In a side-by-side test by the German surf Magazin it was practically a draw in light wind. The foil, the board and your technique decide it, not the name of the sport."],
      ["Speed", "In the same test the windfoiler pulled away on the straight. With a sail you can put a lot of pressure on the board and ride a smaller, faster foil."],
      ["Control", "A wing has a wide wind range. If it gets too much, you open it or let it fly neutral. On a windfoil you use your whole body more to keep the rising board down."],
      ["When the wind is gone", "On a big windfoil board you can still get home slowly. On a small wing board with a limp wing it soon gets tiring. So stay close to shore at first, whatever gear you are on."],
    ],
    bothHeading: "Why not both?",
    both: [
      "The flying itself is similar in both. Once you can control your height with your feet, you take that feeling with you. For me, wingfoiling is a valuable addition to my iQFOiL training.",
      "This is what both look like on the water: first wingfoil racing, then windfoiling in light wind.",
    ],
    wingVideo: "X-15 wingfoil racing explained",
    windVideo: "How to get on foil in light wind",
    tryHeading: "Find out in 3 steps",
    tryIntro: "Don't buy anything before you have tried it. That saves the most money.",
    trySteps: [
      ["See what your lake offers", "Is there a school with rental gear, and what does it teach? That often decides more than any table."],
      ["Try both on a day with light wind", "The wing on land and on a big board, the sail on a normal windsurf board without a foil. Notice which one feels more natural."],
      ["Only then go for the foil", "Take a lesson for your first flights. A helmet and an impact vest are part of both sports."],
    ],
    faqHeading: "Frequently asked questions",
    faq: [
      { q: "What is the difference between wingfoil and windfoil?", a: "In wingfoiling you hold an inflatable wing freely in your hands. In windfoiling the sail is attached to the board with a mast, as in windsurfing. The foil under the board works the same way in both.", structured: true },
      { q: "Is wingfoiling or windfoiling easier to learn?", a: "Windsurfers usually learn windfoiling faster. Without experience, wingfoiling is generally the easier way in.", structured: true },
      { q: "Is windfoiling faster than wingfoiling?", a: "In good wind it usually is, because the sail lets you put more pressure on the board. The foil and your skill make a big difference, though.", structured: true },
      { q: "Which one needs less wind?", a: "Both fly in light wind if the gear is made for it. There is no clear winner. Foil size, board and technique count for more.", structured: true },
      { q: "Can I use the same foil and board for both?", a: "Sometimes, but only if the manufacturer approves it. In windfoiling, the mast base and the sail put different loads on the board and the foil. Ask a specialist shop before you combine them.", structured: true },
      { q: "Do I have to learn to windsurf first?", a: "For windfoiling, yes, it makes the start much easier. For wingfoiling, no. Windsurfing helps but it is not a requirement.", structured: true },
      { q: "Is wingfoiling or windfoiling an Olympic sport?", a: "Windfoiling is, and the class is called iQFOiL. Wingfoiling is not Olympic yet. In November 2026 the Council of World Sailing, the sport's world governing body, rejected a proposal to replace the kite events with wingfoiling for later Games. That is not final yet: a new decision is due by the end of May 2027.", structured: true },
    ],
    moreHeading: "More on foiling",
    sourcesHeading: "Sources",
    sources: [
      { label: "Windsurf foiling or wing foiling, the duel (surf Magazin)", href: SOURCE_SURF },
      { label: "Wing foil and wind foil compared (SROKA, a manufacturer)", href: SOURCE_SROKA },
      { label: "Council decisions, November 2026 (World Sailing)", href: SOURCE_COUNCIL },
      { label: "Council rejects wingfoiling instead of kiting (Sail-World)", href: SOURCE_KITE },
    ],
    updated: "Last updated on",
  },
};
