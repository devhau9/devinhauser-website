import type { Lang } from "./i18n";
import type { WingfoilText } from "./wingfoil";

/**
 * Windfoil-Lernseite (seit 24.12.2026): Texte und Daten für Route, Sitemap und
 * Tests. Bewusst nur mit `import type`: Die Tests laden diese Datei direkt.
 *
 * QUELLEN (gelesen am 24.12.2026, für den Vergleich mit dem Windsurfen und die
 * Antwort zu «foil ready» am 28.12.2026 ergänzt):
 *   Ablauf, Material, Fehler      surf Magazin (drei Ratgeber, siehe SOURCE_SURF_…)
 *   Weniger Wind, kleineres       surf Magazin, Foil Basics «Materialhandling an Land
 *   Segel, ruhiger als mit Finne  und die ersten Starts»
 *   «Foil ready», Segel für die   surf Magazin, Interview Bernd Flessner
 *   ersten Flüge, kleine Bewegungen
 *   Aufrechter Stand, Halse,      foilsurfen.de, Fragen und Antworten der Startseite
 *   andere Namen des Sports
 *   Schwerer als Windsurfen,      windfoilen.nl, «Learn to wind foil»
 *   empfindlicher als mit Finne
 *   Am Gabelbaum festhalten       Starboard, «Master Your First Flight»
 *   Vorkenntnisse                 RYA, Kurs «Windsurfing Foiling First Flights»
 *   Leichtwind und Halse          Devins eigene Videos (src/lib/transcripts.ts)
 *   Zu grosses Segel, Fliegen     surf Magazin, «Windsurf-Foilen lernen»
 *   am ersten Tag
 *   Schwimmhilfe                  BSV Art. 134 und 134a, am Bodensee Bodensee-
 *                                 Schifffahrts-Ordnung Art. 13.20 Abs. 5
 *
 * Bewusst OHNE Zahlen zu Segel, Board, Foil, Wind und Lerndauer: Die Quellen
 * nennen dort verschiedene Werte, und es hängt von Gewicht und Spot ab.
 * NICHT BEHAUPTET: Lektionen, Kursort, Preise, Qualifikation, Resultate.
 */
export const WINDFOIL_PATH = "/windfoil";
export const WINDFOIL_PUBLISHED = "2026-12-24";
export const WINDFOIL_UPDATED = "2026-12-30";

export type WindfoilText = Omit<WingfoilText, "sources"> & {
  /** Zweiter Link unter dem Video im Abschnitt «Nächste Schritte». */
  jibeLink: string;
  sources: { label: string; href: string }[];
};

const SOURCE_SURF_DAY = {
  de: "https://www.surf-magazin.de/windsurfen/how-to/tipps-und-tricks/ratgeber-windsurf-foilen-lernen-von-null-auf-foil-an-einem-tag/",
  en: "https://www.surf-magazin.de/en/windsurfing/how-to/tips-and-tricks/guide-learn-to-foil-windsurf-from-zero-to-foil-in-one-day/",
};
const SOURCE_SURF_BASICS = {
  de: "https://www.surf-magazin.de/windsurfen/how-to/fahrtechnik/foil-basics-materialhandling-an-land-und-die-ersten-starts-auf-dem-foil/",
  en: "https://www.surf-magazin.de/en/windsurfing/how-to/driving-technique/foil-basics-material-handling-on-land-and-the-first-starts-on-the-foil/",
};
const SOURCE_SURF_KIT = {
  de: "https://www.surf-magazin.de/windsurfen/szene-und-events/fahrtechnik-foil-basics-teil-1/",
  en: "https://www.surf-magazin.de/en/windsurfing/scene-and-events/foil-basics-important-terms-foil-types-and-the-right-equipment-for-foil-windsurfing/",
};
const SOURCE_FLESSNER = {
  de: "https://www.surf-magazin.de/windsurfen/how-to/fahrtechnik/foil-fahrtechnik-mit-bernd-flessner-das-richtige-material-und-die-ersten-meter-auf-dem-foil/",
  en: "https://www.surf-magazin.de/en/windsurfing/how-to/tutorials/foil-riding-technique-with-bernd-flessner-the-right-kit-and-your-first-few-metres-on-the-foil/",
};
const SOURCE_FOILSURFEN = "https://www.foilsurfen.de/";
const SOURCE_WINDFOILEN = "https://www.windfoilen.nl/en/information-about-wind-foiling/learn-to-wind-foil/";
const SOURCE_STARBOARD = "https://star-board.com/blogs/windsurfing-how-to/how-to-foil-master-your-first-flight";
const SOURCE_RYA = "https://www.rya.org.uk/course-finder/windsurfing-foiling-first-flights/";
const SOURCE_BSV = "https://www.fedlex.admin.ch/eli/cc/1979/337_337_337/de";
const SOURCE_BSO = "https://www.fedlex.admin.ch/eli/cc/1976/1338_1338_1338/de";

export const WINDFOIL_TEXT: Record<Lang, WindfoilText> = {
  de: {
    title: "Windfoilen lernen: Anleitung für Windsurfer",
    description:
      "Windfoilen heisst: windsurfen mit Foil. Was anders ist als beim Windsurfen, was du können musst, die ersten Flüge in 5 Schritten, Material und Sicherheit.",
    name: "Windfoil lernen",
    heading: "WINDFOIL LERNEN",
    lead: "Windfoilen ist Windsurfen mit einem Foil statt einer Finne. Mit genug Tempo hebt das Foil dein Board aus dem Wasser. Wenn du schon windsurfst, kennst du das Segel. Neu ist vor allem eines: Du steuerst die Flughöhe mit den Füssen.",
    about:
      "Ich bin Devin Hauser aus der Schweiz und fahre iQFOiL, die olympische Windsurf-Klasse mit Foil.",
    whatHeading: "Was ist Windfoilen?",
    what: [
      "Beim Windfoilen steht das Segel mit einem Mast auf dem Board, genau wie beim normalen [Windsurfen](/windsurfing). Der Unterschied steckt unter dem Board: Statt der Finne sitzt dort das Foil, ein langer Mast mit einem grossen Flügel vorn und einem kleinen hinten. Manche sagen auch Windsurf-Foilen, Foil-Windsurfen oder Foilsurfen.",
      "Sobald du Tempo hast, strömt Wasser am vorderen Flügel vorbei und erzeugt Auftrieb. Das Board steigt, der Widerstand sinkt, und es wird leise. Du fliegst, aber der Flügel arbeitet weiter unter Wasser. So funktionieren alle [Foil-Sportarten](/foiling).",
    ],
    compareHeading: "Was ist der Unterschied zwischen Windfoilen und Windsurfen?",
    compare: [
      ["Auf oder über dem Wasser", "Mit der Finne gleitet das Board auf dem Wasser, und du spürst jede Welle. Mit dem Foil ist es in der Luft, und nur Mast und Flügel bleiben im Wasser. Das fühlt sich viel ruhiger an."],
      ["Wind und Segel", "Fürs Fliegen mit dem Foil brauchst du weniger Wind als fürs Gleiten mit der Finne. Sobald du sicher bist, reicht auch ein kleineres Segel."],
      ["Gleichgewicht", "Mit der Finne lehnst du dich gegen das Segel. Auf dem Foil stehst du aufrechter über dem Board und steuerst mit deinem Gewicht auch die Höhe."],
      ["Halse", "Auf dem Foil steuerst du in der Kurve Richtung, Tempo und Flughöhe gleichzeitig. Bis die erste Halse im Flug gelingt, braucht es darum viel Übung."],
      ["Nicht verwechseln mit Wingfoil", "Beim [Wingfoil](/wingfoil) gibt es kein Segel am Board. Du hältst einen aufblasbaren Wing frei in den Händen."],
    ],
    stepsHeading: "Windfoil lernen in 5 Schritten",
    stepsIntro: "Such dir für den Anfang gleichmässigen Wind und möglichst glattes Wasser. Viele kurze Versuche bringen mehr als ein langer Kampf.",
    steps: [
      ["Zuerst sicher windsurfen", "Du solltest starten und zum Ausgangspunkt zurückkommen können, ohne lange nachzudenken. Wer schon [im Gleiten](/windsurfing/planing) und in den Fussschlaufen fährt, hat es deutlich einfacher."],
      ["Das Material an Land kennenlernen", "Trag Board und Rigg getrennt ans Wasser. Zieh Schuhe an und schau dir an, wo Mast und Flügel sind. Beim Aufsteigen und Schwimmen bleiben die Füsse weg davon."],
      ["Tempo aufbauen, noch ohne Trapez", "Fall etwas ab und bring das Board ins Laufen, mit ein paar Pumpbewegungen, wenn nötig. Steh aufrecht und bleib vorerst aus dem Trapez, damit du schnell reagieren kannst."],
      ["Kurz abheben, kontrolliert landen", "Sobald das Board steigt, kommt mehr Gewicht auf den vorderen Fuss. Flieg tief und nur kurz, setz sanft auf und beschleunige wieder. Das wiederholst du, bis es ruhig wird."],
      ["Länger fliegen", "Jetzt hältst du die Höhe über eine längere Strecke, mit kleinen Bewegungen statt grossen Korrekturen. Danach kommen Trapez, zweite Fussschlaufe und Kurven."],
    ],
    mistakesHeading: "Häufige Fehler",
    mistakes: [
      ["Zu viel Druck hinten", "Wer sich zurücklehnt und den hinteren Fuss belastet, schiesst nach oben. Kommt der Flügel an die Oberfläche, reisst der Auftrieb ab und das Board fällt."],
      ["Zu grosses Segel", "Zieht dich das Segel beim Dichtholen stark nach vorn, ist es zu gross. Es soll gerade reichen, damit du mit ein paar leichten Pumpbewegungen abhebst."],
      ["Zu früh ins Trapez", "Eingehängt kannst du auf ein steigendes Board schlecht reagieren. Zuerst muss die Höhe stimmen."],
      ["Pumpen vor der Böe", "Bei wenig Wind ist das Timing wichtiger als die Kraft. Warte, bis der Wind da ist, und fall dann deutlich ab."],
      ["Blick aufs Board", "Schau dorthin, wo du hinfahren willst. Das beruhigt den ganzen Körper."],
    ],
    kitHeading: "Ausrüstung für den Einstieg",
    kitIntro: "Zahlen findest du hier bewusst keine, weil sie von Gewicht, Wind und Können abhängen. Lass dich beraten und teste, bevor du kaufst.",
    kit: [
      ["Board", "Ein breites, eher kurzes Foilboard mit genug Volumen. Dein altes Windsurfboard geht nur mit einem verstärkten Finnenkasten."],
      ["Foil", "Ein grosser Frontflügel hebt früh ab und fliegt ruhig. Ein Mast aus Aluminium reicht zum Lernen."],
      ["Segel", "Leicht und handlich, aber gross genug, dass du bei den ersten Flügen ohne viel Pumpen in Fahrt kommst."],
      ["Schutz", "Helm, Prallschutzweste und Schuhe, dazu je nach Wassertemperatur ein Neoprenanzug."],
    ],
    safetyHeading: "Sicherheit",
    safety: [
      ["Am Gabelbaum festhalten", "Beim Sturz nicht loslassen. So bleibt dein Körper weg vom Foil."],
      ["Genug Wassertiefe", "Das Foil geht tiefer als eine Finne und darf den Grund nie berühren. Steig rechtzeitig vom Board, solange das Wasser noch tief genug ist."],
      ["Wind prüfen", "Am besten weht er dem Ufer entlang oder schräg darauf zu. Bei ablandigem Wind oder Gewitter bleibst du an Land."],
      ["Abstand halten", "Ein Foilboard hat keine Bremse. Halte viel Abstand zu Schwimmenden, Booten und anderen auf dem Wasser."],
      ["Regeln am See", "Sie unterscheiden sich je nach See und Gemeinde. Frag vor dem ersten Mal nach, wo du starten darfst. Sperren an mehreren Seen stehen bei den [Windsurf-Spots in der Schweiz](/windsurfing/spots-schweiz). Weiter als 300 Meter vom Ufer und auf Flüssen brauchst du eine genormte Schwimmhilfe, auf dem Bodensee schon ab dem Ufer."],
      ["Im Notfall", "Sanitätsnotruf 144, allgemeiner Notruf 112."],
    ],
    safetyNote: "Diese Seite ist eine Orientierung. Sie ersetzt keinen Kurs bei einer Wassersportschule.",
    raceHeading: "Die nächsten Schritte",
    race: [
      "Wenn du sicher geradeaus fliegst, kommen zwei Dinge: bei wenig Wind aufs Foil kommen und die Halse. Zu beidem habe ich ein Video gemacht, mit den Schritten zum Nachlesen.",
      "Wer Rennen fahren will, landet im Windfoil bei iQFOiL. Dort geht es zusätzlich um Start, Taktik und saubere Manöver. Welches Board und welches Segel in deinem Alter gilt, steht beim [iQFOiL-Material](/iqfoil/equipment).",
    ],
    raceLink: "Bei wenig Wind aufs Windfoil kommen",
    jibeLink: "Foil-Halse lernen: Schritt für Schritt",
    faqHeading: "Häufige Fragen",
    faq: [
      { q: "Ist Windfoilen schwerer als Windsurfen?", a: "Ja, etwas. Es braucht mehr Gleichgewicht, weil du zusätzlich die Flughöhe hältst, und das Foil reagiert empfindlicher als eine Finne. Wenn du schon sicher windsurfst, kommen die ersten kurzen Flüge trotzdem oft schnell.", structured: true },
      { q: "Kann ich Windfoilen lernen, ohne windsurfen zu können?", a: "Sinnvoll ist es nicht. Lerne zuerst, Segel und Board auf dem Wasser zu beherrschen. Der britische Segelverband RYA verlangt zum Beispiel für seinen Windfoil-Schnupperkurs, dass du sicher in beiden Fussschlaufen fährst.", structured: true },
      { q: "Braucht man fürs Windfoilen weniger Wind?", a: "Ja. Das Foil hebt das Board schon bei wenig Tempo aus dem Wasser. Darum fliegst du mit einem Foil oft schon, wenn Boards mit Finne noch nicht gleiten.", structured: true },
      { q: "Was ist besser, Windfoil oder Wingfoil?", a: "Das hängt davon ab, was du schon kannst. Kommst du vom Windsurfen, ist Windfoil der kürzere Weg. Fängst du neu an, ist Wingfoil oft einfacher, weil du den Wing zuerst an Land üben kannst.", structured: true },
      { q: "Ist Windfoil dasselbe wie iQFOiL?", a: "Nein. Windfoil heisst jedes Windsurfen mit Foil. iQFOiL ist eine Rennklasse davon, mit einheitlichem Material, und sie ist olympisch.", structured: true },
      { q: "Passt ein Foil unter mein Windsurfboard?", a: "Nur wenn der Finnenkasten dafür verstärkt ist, oft mit «foil ready» angeschrieben. Sonst kann er brechen. «Foil ready» heisst aber nur, dass der Kasten die Kräfte aushält. Ein Board, das fürs Foilen gebaut ist, lässt sich am Anfang meist leichter kontrollieren.", structured: true },
      { q: "Warum sitzt das Foil so weit hinten am Board?", a: "Weil der Mast dort steckt, wo beim Windsurfboard sonst die Finne sitzt. Der grosse Flügel liegt unter Wasser aber ein Stück weiter vorn. Dort entsteht der Auftrieb, und mit deinem Gewicht hältst du das Board im Gleichgewicht.", structured: true },
      { q: "Wie lange dauert es, bis ich fliege?", a: "Das hängt von deinem Können, vom Wind und vom Material ab. Das surf Magazin schreibt, dass mit passendem Material sogar Windsurfer ohne viel Gleiterfahrung schon am ersten Tag abheben können. Versprechen lässt sich das nicht.", structured: false },
    ],
    moreHeading: "Weiter zum Thema",
    sources: [
      { label: "Windsurf-Foilen lernen (surf Magazin)", href: SOURCE_SURF_DAY.de },
      { label: "Foil Basics: Material und erste Starts (surf Magazin)", href: SOURCE_SURF_BASICS.de },
      { label: "Foil Basics: Begriffe und passendes Material (surf Magazin)", href: SOURCE_SURF_KIT.de },
      { label: "Das richtige Material und die ersten Meter, Interview mit Bernd Flessner (surf Magazin)", href: SOURCE_FLESSNER.de },
      { label: "Foilsurfen lernen: Haltung, Halse und Vorkenntnisse (foilsurfen.de)", href: SOURCE_FOILSURFEN },
      { label: "Windfoilen im Vergleich mit Windsurfen (windfoilen.nl, Englisch)", href: SOURCE_WINDFOILEN },
      { label: "Der erste Flug (Starboard, Englisch)", href: SOURCE_STARBOARD },
      { label: "Windfoil-Schnupperkurs, Voraussetzungen (RYA, Englisch)", href: SOURCE_RYA },
      { label: "Binnenschifffahrtsverordnung, Art. 134 und 134a (Bund)", href: SOURCE_BSV },
      { label: "Bodensee-Schifffahrts-Ordnung, Art. 13.20 (Bund)", href: SOURCE_BSO },
    ],
    updated: "Zuletzt überarbeitet am",
  },
  en: {
    title: "Windfoiling: What It Is and How to Learn It",
    description:
      "Windfoiling is windsurfing on a hydrofoil. How it differs from windsurfing, how hard it is, the skills you need and your first flights in 5 clear steps.",
    name: "How to windfoil",
    heading: "HOW TO WINDFOIL",
    lead: "Windfoiling is windsurfing with a foil instead of a fin. With enough speed the foil lifts your board out of the water. If you already windsurf, you know the sail. The new part is controlling your flying height with your feet.",
    about:
      "I'm Devin Hauser from Switzerland, and I race iQFOiL, the Olympic windsurfing class on foils.",
    whatHeading: "What is windfoiling?",
    what: [
      "In windfoiling the sail is attached to the board with a mast, just as in normal [windsurfing](/windsurfing). The difference is under the board: instead of the fin there is a foil. That is a long mast with a big wing at the front and a small one at the back. You will also see it called wind foiling, windsurf foiling or foil windsurfing.",
      "Once you have speed, water flows past the front wing and creates lift. The board rises, the drag drops and it goes quiet. You are flying, but the wing is still working under water. All [foiling sports](/foiling) work this way.",
    ],
    compareHeading: "What is the difference between windfoiling and windsurfing?",
    compare: [
      ["On the water or above it", "With a fin the board planes on the surface and you feel every bit of chop. With a foil the board is in the air, and only the mast and the wings stay in the water. It feels much smoother."],
      ["Wind and sail", "You need less wind to fly on a foil than to plane on a fin. Once you are confident, a smaller sail is enough too."],
      ["Balance", "With a fin you lean against the sail. On a foil you stand more upright over the board, and you also control your height with your weight."],
      ["Jibing", "On a foil you control direction, speed and flying height at the same time through the turn. That is why your first foiling jibe takes a lot of practice."],
      ["Not the same as wingfoiling", "In [wingfoiling](/wingfoil) there is no sail on the board. You hold an inflatable wing freely in your hands."],
    ],
    stepsHeading: "Learn to windfoil in 5 steps",
    stepsIntro: "Start in steady wind and on water that is as flat as possible. Many short attempts teach you more than one long struggle.",
    steps: [
      ["Be a confident windsurfer first", "You should be able to start, stay upwind and get back without thinking about it. If you already [plane in the footstraps](/windsurfing/planing), it is a lot easier."],
      ["Get to know the kit on land", "Carry the board and the rig to the water separately. Wear shoes and look at where the mast and the wings are. Keep your feet away from them when you climb on or swim."],
      ["Build speed, without the harness", "Bear away a little and get the board moving, with a few pumps if you need them. Stand upright and stay out of the harness for now, so you can react quickly."],
      ["Lift off briefly, land under control", "As soon as the board rises, put more weight on your front foot. Fly low and only for a moment, touch down gently and speed up again. Repeat until it feels calm."],
      ["Fly for longer", "Now hold your height over a longer distance, with small movements instead of big corrections. After that come the harness, the second footstrap and turns."],
    ],
    mistakesHeading: "Common mistakes",
    mistakes: [
      ["Too much weight at the back", "Lean back and load the back foot, and you shoot up. When the wing reaches the surface it loses its lift and the board drops."],
      ["A sail that is too big", "If the sail pulls you forward hard when you sheet in, it is too big. It should be just big enough to get you flying with a few light pumps."],
      ["Hooking in too early", "In the harness it is hard to react to a rising board. Get the height under control first."],
      ["Pumping before the gust", "In light wind, timing matters more than strength. Wait until the gust reaches you, then bear away properly."],
      ["Looking at the board", "Look at where you want to go. It calms your whole body down."],
    ],
    kitHeading: "Equipment to start with",
    kitIntro: "There are no numbers here on purpose, because they depend on your weight, the wind and your level. Get advice and test before you buy.",
    kit: [
      ["Board", "A wide, fairly short foil board with enough volume. Your old windsurf board only works if its fin box is reinforced."],
      ["Foil", "A big front wing lifts off early and flies steadily. An aluminium mast is fine for learning."],
      ["Sail", "Light and easy to handle, but big enough to get you moving on your first flights without much pumping."],
      ["Protection", "A helmet, an impact vest and shoes, plus a wetsuit depending on the water temperature."],
    ],
    safetyHeading: "Safety",
    safety: [
      ["Hold on to the boom", "Don't let go when you crash. It keeps your body away from the foil."],
      ["Enough water depth", "The foil reaches deeper than a fin and must never touch the bottom. Step off the board in good time, while the water is still deep enough."],
      ["Check the wind", "Ideally it blows along the shore or at an angle towards it. In offshore wind or thunderstorms, stay on land."],
      ["Keep your distance", "A foil board has no brake. Stay well away from swimmers, boats and other riders."],
      ["Know the local rules", "They differ from place to place. Before your first session, ask where you are allowed to launch. My guide to [windsurfing spots in Switzerland](/windsurfing/spots-schweiz) lists closures on several lakes. In Switzerland you need an approved buoyancy aid more than 300 metres from shore and on rivers, and on Lake Constance right from the shore."],
      ["In an emergency", "Call 144 for an ambulance in Switzerland, or 112 anywhere in Europe."],
    ],
    safetyNote: "This page is only a guide. It does not replace a course at a water sports school.",
    raceHeading: "Where to go next",
    race: [
      "Once you can fly in a straight line, two things come next: getting on the foil in light wind, and the jibe. I made a video about each, with the steps written out.",
      "If you want to race, windfoiling leads you to iQFOiL. Racing adds starts, tactics and clean manoeuvres. The page on [iQFOiL equipment](/iqfoil/equipment) shows which board and sail you need at your age.",
    ],
    raceLink: "How to get on foil in light wind",
    jibeLink: "How to foil jibe: step by step",
    faqHeading: "Frequently asked questions",
    faq: [
      { q: "Is windfoiling harder than windsurfing?", a: "Yes, a little. It takes more balance, because you also have to hold your flying height, and a foil is more sensitive than a fin. Even so, confident windsurfers often manage their first short flights quickly.", structured: true },
      { q: "Can I learn to windfoil without windsurfing first?", a: "It makes little sense. Learn to handle the sail and the board on the water first. For example, the British sailing association RYA asks you to be comfortable sailing in both footstraps before you join its windfoil taster course.", structured: true },
      { q: "Do you need less wind for windfoiling?", a: "Yes. The foil lifts the board out of the water at low speed. That is why you are often flying on a foil while boards with fins are not planing yet.", structured: true },
      { q: "Which is better, windfoil or wingfoil?", a: "That depends on what you can already do. If you come from windsurfing, windfoiling is the shorter route. If you are starting from scratch, wingfoiling is often easier, because you can practise with the wing on land first.", structured: true },
      { q: "Is windfoiling the same as iQFOiL?", a: "No. Windfoiling means any kind of windsurfing with a foil. iQFOiL is one racing class within it, with standard equipment, and it is Olympic.", structured: true },
      { q: "Can I put a foil on my windsurf board?", a: "Only if the fin box is reinforced for it, often labelled foil ready. Otherwise it can break. Foil ready only means that the box can take the load, though. A board built for foiling is usually easier to control at the start.", structured: true },
      { q: "Why does the foil sit so far back on the board?", a: "Because the mast goes where a windsurf board normally has its fin. Under the water, though, the big wing sits a little further forward. That is where the lift comes from, and you balance the board with your weight.", structured: true },
      { q: "How long does it take before I fly?", a: "It depends on your level, the wind and the equipment. According to the German surf Magazin, even windsurfers without much planing experience can take off on their first day if the equipment is right. That is not a promise, though.", structured: false },
    ],
    moreHeading: "More on foiling",
    sources: [
      { label: "Learning to windsurf foil (surf Magazin)", href: SOURCE_SURF_DAY.en },
      { label: "Foil basics: equipment and first starts (surf Magazin)", href: SOURCE_SURF_BASICS.en },
      { label: "Foil basics: terms and suitable equipment (surf Magazin)", href: SOURCE_SURF_KIT.en },
      { label: "The right equipment and your first metres, interview with Bernd Flessner (surf Magazin)", href: SOURCE_FLESSNER.en },
      { label: "Learning to windfoil: stance, jibe and skills you need (foilsurfen.de, in German)", href: SOURCE_FOILSURFEN },
      { label: "Windfoiling compared with windsurfing (windfoilen.nl)", href: SOURCE_WINDFOILEN },
      { label: "Master your first flight (Starboard)", href: SOURCE_STARBOARD },
      { label: "Windfoil taster course, requirements (RYA)", href: SOURCE_RYA },
      { label: "Inland navigation ordinance, Art. 134 and 134a (Swiss government, in German)", href: SOURCE_BSV },
      { label: "Lake Constance navigation rules, Art. 13.20 (Swiss government, in German)", href: SOURCE_BSO },
    ],
    updated: "Last updated on",
  },
};
