import type { Lang } from "./i18n";
import type { WingfoilText } from "./wingfoil";

/**
 * Windfoil-Lernseite (seit 24.12.2026): Texte und Daten für Route, Sitemap und
 * Tests. Bewusst nur mit `import type`: Die Tests laden diese Datei direkt.
 *
 * QUELLEN (alle gelesen am 24.12.2026):
 *   Ablauf, Material, Fehler      surf Magazin (drei Ratgeber, siehe SOURCES)
 *   Am Gabelbaum festhalten       Starboard, «Master Your First Flight»
 *   Vorkenntnisse                 RYA, Kurs «Windsurfing Foiling First Flights»
 *   Leichtwind und Halse          Devins eigene Videos (src/lib/transcripts.ts)
 *
 * Bewusst OHNE Zahlen zu Segel, Board, Foil, Wind und Lerndauer: Die Quellen
 * nennen dort verschiedene Werte, und es hängt von Gewicht und Spot ab.
 * NICHT BEHAUPTET: Lektionen, Kursort, Preise, Qualifikation, Resultate.
 */
export const WINDFOIL_PATH = "/windfoil";
export const WINDFOIL_PUBLISHED = "2026-12-24";
export const WINDFOIL_UPDATED = "2026-12-25";

export type WindfoilText = Omit<WingfoilText, "sources"> & {
  /** Zweiter Link unter dem Video im Abschnitt «Nächste Schritte». */
  jibeLink: string;
  sources: { label: string; href: string }[];
};

const SOURCE_SURF_DAY = {
  de: "https://www.surf-magazin.de/windsurfen/how-to/tipps-und-tricks/ratgeber-windsurf-foilen-lernen-von-null-auf-foil-an-einem-tag/",
  en: "https://www.surf-magazin.de/en/windsurfing/how-to/tips-and-tricks/guide-learn-to-foil-windsurf-from-zero-to-foil-in-one-day/",
};
const SOURCE_SURF_BASICS =
  "https://www.surf-magazin.de/windsurfen/how-to/fahrtechnik/foil-basics-materialhandling-an-land-und-die-ersten-starts-auf-dem-foil/";
const SOURCE_SURF_KIT = "https://www.surf-magazin.de/windsurfen/szene-und-events/fahrtechnik-foil-basics-teil-1/";
const SOURCE_STARBOARD = "https://star-board.com/blogs/windsurfing-how-to/how-to-foil-master-your-first-flight";
const SOURCE_RYA = "https://www.rya.org.uk/course-finder/windsurfing-foiling-first-flights/";

export const WINDFOIL_TEXT: Record<Lang, WindfoilText> = {
  de: {
    title: "Windfoil lernen: Anleitung für Windsurfer",
    description:
      "Windsurfen mit Foil lernen: was du können musst, die ersten Flüge in 5 Schritten, häufige Fehler, Material und Sicherheit, erklärt von Devin Hauser.",
    name: "Windfoil lernen",
    heading: "WINDFOIL LERNEN",
    lead: "Windfoilen ist Windsurfen mit einem Foil statt einer Finne. Mit genug Tempo hebt das Foil dein Board aus dem Wasser. Wenn du schon windsurfst, kennst du Segel und Stand. Neu ist vor allem eines: die Flughöhe mit den Füssen steuern.",
    about:
      "Ich bin Devin Hauser aus der Schweiz. Mit sieben stand ich das erste Mal auf einem Windsurfboard, heute fahre ich iQFOiL, die olympische Windsurf-Klasse mit Foil.",
    whatHeading: "Was ist Windfoil?",
    what: [
      "Beim Windfoil steht das Segel mit einem Mast auf dem Board, genau wie beim normalen Windsurfen. Der Unterschied steckt unter dem Board: Statt der Finne sitzt dort das Foil, ein langer Mast mit einem grossen Flügel vorn und einem kleinen hinten.",
      "Sobald du Tempo hast, strömt Wasser am vorderen Flügel vorbei und erzeugt Auftrieb. Das Board steigt, der Widerstand sinkt, und es wird leise. Du fliegst, aber der Flügel arbeitet weiter unter Wasser.",
    ],
    compareHeading: "Windfoil, Windsurfen oder Wingfoil?",
    compare: [
      ["Windsurfen mit Finne", "Das Board gleitet auf dem Wasser. Dafür braucht es mehr Wind als mit einem Foil, und du spürst jede Welle."],
      ["Windfoil", "Gleiches Segel-Prinzip, aber das Board fliegt über dem Wasser. Dafür musst du die Höhe die ganze Zeit ausgleichen."],
      ["Wingfoil", "Du hältst einen aufblasbaren Wing frei in den Händen. Er ist nicht mit dem Board verbunden."],
      ["iQFOiL", "Die olympische Rennklasse im Windfoil. Alle fahren dasselbe Material."],
    ],
    stepsHeading: "Windfoil lernen in 5 Schritten",
    stepsIntro: "Such dir für den Anfang gleichmässigen Wind und möglichst flaches Wasser. Viele kurze Versuche bringen mehr als ein langer Kampf.",
    steps: [
      ["Zuerst sicher windsurfen", "Du solltest ohne Nachdenken starten, Höhe halten und zurückkommen. Wer schon im Gleiten und in den Fussschlaufen fährt, hat es deutlich einfacher."],
      ["Das Material an Land kennenlernen", "Trag Board und Rigg getrennt ans Wasser. Zieh Schuhe an und schau dir an, wo Mast und Flügel sind. Beim Aufsteigen und Schwimmen bleiben die Füsse weg davon."],
      ["Tempo aufbauen, noch ohne Trapez", "Fall etwas ab und bring das Board ins Laufen, mit ein paar Pumpbewegungen, wenn nötig. Steh aufrecht und bleib vorerst aus dem Trapez, damit du schnell reagieren kannst."],
      ["Kurz abheben, kontrolliert landen", "Sobald das Board steigt, kommt mehr Gewicht auf den vorderen Fuss. Flieg tief und nur kurz, setz sanft auf und beschleunige wieder. Das wiederholst du, bis es ruhig wird."],
      ["Länger fliegen", "Jetzt hältst du die Höhe über eine längere Strecke, mit kleinen Bewegungen statt grossen Korrekturen. Danach kommen Trapez, zweite Fussschlaufe und Kurven."],
    ],
    mistakesHeading: "Häufige Fehler",
    mistakes: [
      ["Zu viel Druck hinten", "Wer sich zurücklehnt und den hinteren Fuss belastet, schiesst nach oben. Kommt der Flügel an die Oberfläche, reisst der Auftrieb ab und das Board fällt."],
      ["Zu grosses Segel", "Es zieht mehr, als du am Anfang brauchst, und macht dich langsam in den Bewegungen."],
      ["Zu früh ins Trapez", "Eingehängt kannst du auf ein steigendes Board schlecht reagieren. Zuerst muss die Höhe stimmen."],
      ["Pumpen vor der Böe", "Bei wenig Wind ist das Timing wichtiger als die Kraft. Warte, bis der Wind da ist, und fall dann deutlich ab."],
      ["Blick aufs Board", "Schau dorthin, wo du hinfahren willst. Das beruhigt den ganzen Körper."],
    ],
    kitHeading: "Ausrüstung für den Einstieg",
    kitIntro: "Zahlen findest du hier bewusst keine, weil Gewicht, Wind und Können den Unterschied machen. Lass dich beraten und teste, bevor du kaufst.",
    kit: [
      ["Board", "Ein breites, eher kurzes Foilboard mit genug Volumen. Dein altes Windsurfboard geht nur, wenn der Finnenkasten «foil ready» ist, also für ein Foil verstärkt."],
      ["Foil", "Ein grosser Frontflügel hebt früh ab und fliegt ruhig. Ein Mast aus Aluminium reicht zum Lernen."],
      ["Segel", "Leicht, handlich und eher klein. Du brauchst weniger Segelfläche als mit der Finne."],
      ["Schutz", "Helm, Prallschutzweste und Schuhe, dazu je nach Wassertemperatur ein Neoprenanzug."],
    ],
    safetyHeading: "Sicherheit",
    safety: [
      ["Am Gabelbaum festhalten", "Beim Sturz nicht loslassen. So bleibt dein Körper weg vom Foil."],
      ["Genug Wassertiefe", "Das Foil geht tiefer als eine Finne und darf den Grund nie berühren. Geh früh genug vom Foil, bevor es flach wird."],
      ["Wind prüfen", "Am besten weht er seitlich oder schräg zum Ufer. Bei ablandigem Wind oder Gewitter bleibst du an Land."],
      ["Abstand halten", "Ein Foilboard hat keine Bremse. Halte viel Abstand zu Schwimmenden, Booten und anderen auf dem Wasser."],
      ["Regeln am See", "Sie unterscheiden sich je nach See und Gemeinde. Frag vor dem ersten Mal nach, wo du starten darfst."],
      ["Im Notfall", "Sanitätsnotruf 144, allgemeiner Notruf 112."],
    ],
    safetyNote: "Diese Seite ist eine Orientierung. Sie ersetzt keinen Kurs bei einer Wassersportschule.",
    raceHeading: "Die nächsten Schritte",
    race: [
      "Wenn du sicher geradeaus fliegst, kommen zwei Dinge: bei wenig Wind aufs Foil kommen und die Halse. Zu beidem habe ich ein Video gemacht, mit den Schritten zum Nachlesen.",
      "Wer Rennen fahren will, landet im Windfoil bei iQFOiL. Dort geht es zusätzlich um Start, Taktik und saubere Manöver.",
    ],
    raceLink: "Bei wenig Wind aufs Windfoil kommen",
    jibeLink: "Foil-Halse lernen: Schritt für Schritt",
    faqHeading: "Häufige Fragen",
    faq: [
      { q: "Ist Windfoilen schwer?", a: "Wenn du sicher windsurfst, kommst du oft schnell zu ersten kurzen Flügen. Ruhig auf einer Höhe zu bleiben, braucht mehr Übung.", structured: true },
      { q: "Kann ich Windfoilen lernen, ohne windsurfen zu können?", a: "Sinnvoll ist es nicht. Lerne zuerst Segel und Board auf dem Wasser zu beherrschen. Die RYA verlangt für ihren Windfoil-Schnupperkurs zum Beispiel, dass man sicher in beiden Fussschlaufen fährt.", structured: true },
      { q: "Braucht man fürs Windfoilen weniger Wind?", a: "Ja. Das Foil hebt das Board schon bei wenig Tempo aus dem Wasser. Darum fliegst du mit einem Foil oft schon, wenn Boards mit Finne noch nicht gleiten.", structured: true },
      { q: "Was ist besser, Windfoil oder Wingfoil?", a: "Beides hat seinen Platz. Windsurfst du schon, ist Windfoil der kürzere Weg. Fängst du neu an, ist Wingfoil oft einfacher, weil du den Wing zuerst an Land üben kannst.", structured: true },
      { q: "Ist Windfoil dasselbe wie iQFOiL?", a: "Nein. Windfoil heisst jedes Windsurfen mit Foil. iQFOiL ist eine Rennklasse davon, mit einheitlichem Material, und sie ist olympisch.", structured: true },
      { q: "Passt ein Foil unter mein Windsurfboard?", a: "Nur wenn der Finnenkasten dafür verstärkt ist, oft mit «foil ready» angeschrieben. Sonst kann er brechen. Frag im Zweifel beim Hersteller des Boards nach.", structured: true },
      { q: "Warum sitzt das Foil so weit hinten am Board?", a: "Das sieht nur so aus. Hinten steckt der Mast, dort, wo beim Windsurfboard sonst die Finne sitzt. Der grosse Flügel sitzt unter Wasser ein Stück weiter vorn. Dort entsteht der Auftrieb, und mit deinem Gewicht hältst du das Board im Gleichgewicht.", structured: true },
      { q: "Wie lange dauert es, bis ich fliege?", a: "Das hängt von deinem Können, vom Wind und vom Material ab. Eine Zahl, die für alle stimmt, gibt es nicht.", structured: false },
    ],
    moreHeading: "Weiter zum Thema",
    sources: [
      { label: "Windsurf-Foilen lernen (surf Magazin)", href: SOURCE_SURF_DAY.de },
      { label: "Foil Basics: Material und erste Starts (surf Magazin)", href: SOURCE_SURF_BASICS },
      { label: "Foil Basics: Begriffe und passendes Material (surf Magazin)", href: SOURCE_SURF_KIT },
      { label: "Der erste Flug (Starboard, Englisch)", href: SOURCE_STARBOARD },
      { label: "Windfoil-Schnupperkurs, Voraussetzungen (RYA, Englisch)", href: SOURCE_RYA },
    ],
    updated: "Zuletzt überarbeitet am",
  },
  en: {
    title: "How to Windfoil: A Guide for Windsurfers",
    description:
      "Learn windsurf foiling: the skills you need first, your first flights in 5 steps, common mistakes, equipment and safety, explained by Devin Hauser.",
    name: "How to windfoil",
    heading: "HOW TO WINDFOIL",
    lead: "Windfoiling is windsurfing with a foil instead of a fin. With enough speed the foil lifts your board out of the water. If you already windsurf, you know the sail and the stance. The new part is controlling your flying height with your feet.",
    about:
      "I'm Devin Hauser from Switzerland. I was seven when I first stood on a windsurf board. Today I race iQFOiL, the Olympic windsurfing class on foils.",
    whatHeading: "What is windfoiling?",
    what: [
      "On a windfoil the sail stands on the board with a mast, just as in normal windsurfing. The difference is under the board: instead of the fin there is a foil, a long mast with a big wing at the front and a small one at the back.",
      "Once you have speed, water flows past the front wing and creates lift. The board rises, the drag drops and it goes quiet. You are flying, but the wing is still working under water.",
    ],
    compareHeading: "Windfoil, windsurfing or wingfoil?",
    compare: [
      ["Windsurfing with a fin", "The board planes on top of the water. That takes more wind than a foil does, and you feel every bit of chop."],
      ["Windfoil", "The same sail principle, but the board flies above the water. In return you have to keep adjusting your height."],
      ["Wingfoil", "You hold an inflatable wing freely in your hands. It is not attached to the board."],
      ["iQFOiL", "The Olympic racing class in windfoiling. Everyone uses the same equipment."],
    ],
    stepsHeading: "Learn to windfoil in 5 steps",
    stepsIntro: "Start in steady wind and on water that is as flat as possible. Many short attempts teach you more than one long struggle.",
    steps: [
      ["Be a confident windsurfer first", "You should be able to start, stay upwind and get back without thinking about it. If you already plane in the footstraps, it is a lot easier."],
      ["Get to know the kit on land", "Carry the board and the rig to the water separately. Wear shoes and look at where the mast and the wings are. Keep your feet away from them when you climb on or swim."],
      ["Build speed, without the harness", "Bear away a little and get the board moving, with a few pumps if you need them. Stand upright and stay out of the harness for now, so you can react quickly."],
      ["Lift off briefly, land under control", "As soon as the board rises, put more weight on your front foot. Fly low and only for a moment, touch down gently and speed up again. Repeat until it feels calm."],
      ["Fly for longer", "Now hold your height over a longer distance, with small movements instead of big corrections. After that come the harness, the second footstrap and turns."],
    ],
    mistakesHeading: "Common mistakes",
    mistakes: [
      ["Too much weight at the back", "Lean back and load the back foot, and you shoot up. When the wing reaches the surface it loses its lift and the board drops."],
      ["A sail that is too big", "It pulls more than you need at the start and slows down your movements."],
      ["Hooking in too early", "In the harness it is hard to react to a rising board. Get the height under control first."],
      ["Pumping before the gust", "In light wind, timing matters more than strength. Wait until the wind is there, then bear away properly."],
      ["Looking at the board", "Look at where you want to go. It calms your whole body down."],
    ],
    kitHeading: "Equipment to start with",
    kitIntro: "There are no numbers here on purpose, because your weight, the wind and your level make the difference. Get advice and test before you buy.",
    kit: [
      ["Board", "A wide, fairly short foil board with enough volume. Your old windsurf board only works if its fin box is \"foil ready\", which means reinforced for a foil."],
      ["Foil", "A big front wing lifts off early and flies steadily. An aluminium mast is fine for learning."],
      ["Sail", "Light, easy to handle and on the small side. You need less sail than with a fin."],
      ["Protection", "A helmet, an impact vest and shoes, plus a wetsuit depending on the water temperature."],
    ],
    safetyHeading: "Safety",
    safety: [
      ["Hold on to the boom", "Don't let go when you crash. It keeps your body away from the foil."],
      ["Enough water depth", "The foil reaches deeper than a fin and must never touch the bottom. Come off the foil in good time before it gets shallow."],
      ["Check the wind", "Ideally it blows along the shore or at an angle towards it. In offshore wind or thunderstorms, stay on land."],
      ["Keep your distance", "A foil board has no brake. Stay well away from swimmers, boats and other riders."],
      ["Know the local rules", "They differ from place to place. Before your first session, ask where you are allowed to launch."],
      ["In an emergency", "Call 144 for an ambulance in Switzerland, or 112 anywhere in Europe."],
    ],
    safetyNote: "This page is for orientation. It does not replace a course at a water sports school.",
    raceHeading: "Where to go next",
    race: [
      "Once you can fly in a straight line, two things come next: getting on the foil in light wind, and the jibe. I made a video about each, with the steps written out.",
      "If you want to race, windfoiling leads you to iQFOiL. There, starts, tactics and clean manoeuvres come on top.",
    ],
    raceLink: "How to get on foil in light wind",
    jibeLink: "How to foil jibe: step by step",
    faqHeading: "Frequently asked questions",
    faq: [
      { q: "Is windfoiling hard?", a: "If you are a confident windsurfer, your first short flights often come quickly. Staying at one steady height takes more practice.", structured: true },
      { q: "Can I learn to windfoil without windsurfing first?", a: "It makes little sense. Learn to handle the sail and the board on the water first. For its windfoil taster course, for example, the RYA asks you to be comfortable sailing in both footstraps.", structured: true },
      { q: "Do you need less wind for windfoiling?", a: "Yes. The foil lifts the board out of the water at low speed. That is why you are often flying on a foil while boards with fins are not planing yet.", structured: true },
      { q: "Which is better, windfoil or wingfoil?", a: "Both have their place. If you already windsurf, windfoiling is the shorter route. If you are starting from scratch, wingfoiling is often easier, because you can practise with the wing on land first.", structured: true },
      { q: "Is windfoiling the same as iQFOiL?", a: "No. Windfoiling is any windsurfing with a foil. iQFOiL is one racing class within it, with standard equipment, and it is Olympic.", structured: true },
      { q: "Can I put a foil on my windsurf board?", a: "Only if the fin box is reinforced for it, often labelled foil ready. Otherwise it can break. If you are not sure, ask the board's manufacturer.", structured: true },
      { q: "Why does the foil sit so far back on the board?", a: "It only looks that way. The mast is at the back, where a windsurf board normally has its fin. The big wing sits a little further forward under water. That is where the lift comes from, and you balance the board with your weight.", structured: true },
      { q: "How long does it take before I fly?", a: "It depends on your level, the wind and the equipment. There is no figure that is true for everyone.", structured: false },
    ],
    moreHeading: "More on foiling",
    sources: [
      { label: "Learning to windsurf foil (surf Magazin)", href: SOURCE_SURF_DAY.en },
      { label: "Foil basics: equipment and first starts (surf Magazin, in German)", href: SOURCE_SURF_BASICS },
      { label: "Foil basics: terms and suitable equipment (surf Magazin, in German)", href: SOURCE_SURF_KIT },
      { label: "Master your first flight (Starboard)", href: SOURCE_STARBOARD },
      { label: "Windfoil taster course, requirements (RYA)", href: SOURCE_RYA },
    ],
    updated: "Last updated on",
  },
};
