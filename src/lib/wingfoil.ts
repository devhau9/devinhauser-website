import type { GuideSection, Pair } from "./guide";
import type { Lang } from "./i18n";
import type { FaqItem } from "./pumpfoil";

/**
 * Wingfoil-Lernseite (seit 23.12.2026): Texte und Daten für Route, Sitemap
 * und Tests. Bewusst nur mit `import type`: Die Tests laden diese Datei direkt.
 *
 * QUELLENLAGE: Allgemeines Grundwissen zum Einstieg, abgeglichen mit
 * surf-magazin.de («Die häufigsten Fehler beim Wingsurfen lernen», gelesen
 * 23.12.2026). Bewusst OHNE Zahlen zu Wing, Board, Foil, Wind und Lerndauer:
 * Das hängt von Gewicht, Material und Spot ab. Über Devin steht hier nur, was
 * auf der Website bereits steht (Startseite, iQFOiL-Seite, Alben).
 *
 * NICHT BEHAUPTET: Lektionen, Kursort, Preise, Qualifikation, Resultate.
 */
export const WINGFOIL_PATH = "/wingfoil";
export const WINGFOIL_PUBLISHED = "2026-12-23";
export const WINGFOIL_UPDATED = "2026-12-25";

export type WingfoilText = {
  /** Titel-Fragment, das Layout hängt « | Devin Hauser» an. */
  title: string;
  description: string;
  /** Brotkrume und Linktext. */
  name: string;
  heading: string;
  lead: string;
  about: string;
  whatHeading: string;
  what: string[];
  compareHeading: string;
  compare: Pair[];
  stepsHeading: string;
  stepsIntro: string;
  steps: Pair[];
  mistakesHeading: string;
  mistakes: Pair[];
  kitHeading: string;
  kitIntro: string;
  kit: Pair[];
  safetyHeading: string;
  safety: Pair[];
  safetyNote: string;
  raceHeading: string;
  race: string[];
  raceLink: string;
  faqHeading: string;
  faq: FaqItem[];
  /** Zusatzabschnitte zwischen den Abschnitten der Vorlage. */
  extra?: GuideSection[];
  moreHeading: string;
  sources: string;
  updated: string;
};

export const WINGFOIL_TEXT: Record<Lang, WingfoilText> = {
  de: {
    title: "Wingfoil lernen: Anleitung für Anfänger",
    description:
      "Was ist Wingfoil und wie lernst du es? Die ersten Schritte, häufige Fehler, Material und Sicherheit, einfach erklärt von Wingfoil-Racer Devin Hauser.",
    name: "Wingfoil lernen",
    heading: "WINGFOIL LERNEN",
    lead: "Beim Wingfoilen hältst du einen aufblasbaren Flügel in den Händen und fliegst auf einem Board mit Foil über das Wasser. Am einfachsten lernst du es in Etappen: zuerst den Wing an Land, dann auf einem grossen Board, erst danach mit Foil.",
    about:
      "Ich bin Devin Hauser, iQFOiL- und Wingfoil-Racer aus der Schweiz. Mit dem Wingfoilen habe ich früh begonnen und war schon in den ersten Jahren der internationalen Regatten dabei.",
    whatHeading: "Was ist Wingfoil?",
    what: [
      "Wingfoil besteht aus drei Teilen: Wing, Board und Foil. Der Wing ist ein aufblasbarer Flügel ohne Leinen. Du hältst ihn direkt an Griffen oder an einer Stange. Er fängt den Wind ein und zieht dich nach vorn.",
      "Unter dem Board sitzt das Foil, ein Mast mit Frontflügel und Stabilisator. Mit genug Tempo erzeugt der Frontflügel Auftrieb und hebt das Board aus dem Wasser. Dann gleitest du fast ohne Widerstand und brauchst deutlich weniger Kraft im Wing.",
    ],
    compareHeading: "Wingfoil, Windfoil oder Pumpfoil?",
    compare: [
      ["Wingfoil", "Du hältst den Wing frei in den Händen. Auf der Welle oder zwischen zwei Manövern kannst du ihn einfach neutral wehen lassen."],
      ["Windfoil", "Das Segel ist mit einem Mast am Board befestigt, wie beim Windsurfen. iQFOiL ist die olympische Klasse davon."],
      ["Pumpfoil", "Kein Wing, kein Segel, kein Wind. Das Tempo kommt allein aus deiner Pumpbewegung."],
    ],
    stepsHeading: "Wingfoil lernen in 5 Schritten",
    stepsIntro: "Lerne eins nach dem anderen. Wer Wing, Board und Foil gleichzeitig übt, macht es sich unnötig schwer.",
    steps: [
      ["Den Wing an Land kennenlernen", "Halte den Wing über dem Kopf und spüre, wann er zieht und wann er neutral weht. Übe auch, ihn umzudrehen, wenn er auf dem Rücken liegt."],
      ["Auf ein grosses Board ohne Foil", "Ein breites SUP- oder Windsurfboard kippt kaum. Starte auf den Knien, steh dann auf und fahre in beide Richtungen, bis du sicher zum Ausgangspunkt zurückkommst."],
      ["Auf das Foilboard wechseln", "Nimm am Anfang ein Board mit viel Volumen und einen grossen Frontflügel. Fahre zuerst bewusst ohne abzuheben, damit du das neue Gleichgewicht spürst."],
      ["Die ersten kurzen Flüge", "Baue Tempo auf und belaste den hinteren Fuss nur leicht. Sobald das Board steigt, bringst du das Gewicht wieder nach vorn. Kurz und flach fliegen reicht."],
      ["Länger fliegen, dann halsen", "Halte zuerst eine ruhige Flughöhe auf gerader Strecke. Danach kommen Kurven und Halsen, am Anfang ruhig noch mit dem Board auf dem Wasser."],
    ],
    mistakesHeading: "Häufige Fehler",
    mistakes: [
      ["Die Übungen an Land auslassen", "Wer den Wing erst auf dem Wasser kennenlernt, kämpft mit allem gleichzeitig."],
      ["Zu kleines Board", "Es wackelt, geht unter und treibt ab. Mehr Volumen bringt am Anfang mehr Fahrzeit."],
      ["Falscher Spot", "Kabbeliges Wasser macht das Aufstehen schwer. Ablandiger Wind treibt dich vom Ufer weg."],
      ["Zu viel Druck auf dem hinteren Fuss", "Das Board schiesst hoch, das Foil kommt an die Oberfläche und verliert den Auftrieb."],
      ["Blick aufs Board", "Schau nach vorn, dorthin, wo du hinfahren willst. Das hilft Gleichgewicht und Richtung."],
      ["Wing und Foil zu nah beieinander", "Die Flügel des Foils können das Tuch beschädigen. Trage den Wing auf der Seite, die vom Wind abgewandt ist, und das Board auf der anderen."],
    ],
    kitHeading: "Ausrüstung für den Einstieg",
    kitIntro: "Welche Grössen passen, hängt von deinem Gewicht, dem Wind und deinem Können ab. Darum stehen hier keine Zahlen. Lass dich beraten und teste, bevor du kaufst.",
    kit: [
      ["Wing", "Eine mittlere Grösse, die zu deinem Gewicht und dem Wind an deinem Spot passt, reicht für den Anfang."],
      ["Board", "Lieber zu gross als zu klein. Es soll dich im Stand gut tragen."],
      ["Foil", "Ein grosser Frontflügel trägt schon bei wenig Tempo und verzeiht mehr."],
      ["Schutz", "Helm, Prallschutzweste und je nach Wasser ein Neoprenanzug. Dazu eine Leash für das Board und eine für den Wing."],
    ],
    safetyHeading: "Sicherheit",
    safety: [
      ["Wind prüfen", "Am besten weht er seitlich oder schräg zum Ufer. Bei ablandigem Wind oder Gewitter bleibst du an Land."],
      ["Genug Wassertiefe", "Das Foil darf den Grund nie berühren."],
      ["Abstand halten", "Zu Schwimmenden, Booten und anderen auf dem Wasser. Die Flügel sind hart und haben scharfe Kanten."],
      ["Weg vom Foil fallen", "Lass dich flach ins Wasser fallen und schütze den Kopf."],
      ["Regeln am See", "Sie unterscheiden sich je nach See und Gemeinde. Frag vor dem ersten Mal nach, wo du starten darfst."],
      ["Im Notfall", "Sanitätsnotruf 144, allgemeiner Notruf 112."],
    ],
    safetyNote: "Diese Seite ist eine Orientierung. Sie ersetzt keinen Kurs bei einer Wassersportschule.",
    raceHeading: "Wingfoil Racing",
    race: [
      "Im Rennen fahren alle denselben Kurs um Bojen. Start, Tempo, Taktik und saubere Manöver entscheiden. In der X-15-Klasse haben alle das gleiche Board, das gleiche Foil und die gleiche Auswahl an Wings.",
      "Für mich ist Wingfoil Racing eine wertvolle Ergänzung zum iQFOiL-Training. Olympisch ist Wingfoil nicht, die olympische Windsurfklasse ist iQFOiL.",
    ],
    raceLink: "X-15 Wingfoil-Racing erklärt",
    faqHeading: "Häufige Fragen",
    faq: [
      { q: "Ist Wingfoilen schwer zu lernen?", a: "Der Wing selbst ist schnell verstanden. Anspruchsvoll wird es mit dem Foil, weil es auf kleine Gewichtsverlagerungen reagiert. Darum lohnt es sich, beides getrennt zu üben.", structured: true },
      { q: "Brauche ich Erfahrung im Windsurfen oder Kitesurfen?", a: "Nein. Wer schon mit Wind gefahren ist, lernt oft schneller, eine Bedingung ist es aber nicht. Sicher schwimmen musst du können.", structured: true },
      { q: "Was ist der Unterschied zwischen Wingfoil und Wingsurfen?", a: "Wingsurfen ist der Oberbegriff für das Fahren mit dem Wing, auch auf einem Board ohne Foil. Beim Wingfoilen ist ein Foil unter dem Board. Oft werden beide Wörter für dasselbe benutzt.", structured: true },
      { q: "Ist Wingfoil olympisch?", a: "Nein. Die olympische Windsurfklasse ist iQFOiL, dort fährt man mit einem Segel, das am Board befestigt ist.", structured: true },
      { q: "Welches Board passt für Anfänger?", a: "Eines mit viel Volumen, das dich auch im Stand trägt. Für die ersten Versuche mit dem Wing geht auch ein breites SUP ohne Foil.", structured: true },
      { q: "Wie lange dauert es, bis ich fliege?", a: "Das ist sehr unterschiedlich und hängt von Erfahrung, Wind, Material und Anleitung ab. Eine seriöse allgemeine Zahl gibt es nicht.", structured: false },
    ],
    moreHeading: "Weiter zum Thema",
    sources: "Zum Nachlesen: Die häufigsten Fehler beim Wingsurfen lernen (surf Magazin)",
    updated: "Zuletzt überarbeitet am",
  },
  en: {
    title: "How to Wingfoil: A Beginner's Guide",
    description:
      "What is wingfoiling and how do you learn it? First steps, common mistakes, equipment and safety, explained by Swiss wingfoil racer Devin Hauser.",
    name: "How to wingfoil",
    heading: "HOW TO WINGFOIL",
    lead: "In wingfoiling you hold an inflatable wing in your hands and fly above the water on a board with a foil. The easiest way to learn is in stages: first the wing on land, then on a big board, and only then with the foil.",
    about:
      "I'm Devin Hauser, an iQFOiL and wingfoil racer from Switzerland. I started wingfoiling early and was already racing in the first years of international competition.",
    whatHeading: "What is wingfoiling?",
    what: [
      "Wingfoiling takes three things: a wing, a board and a foil. The wing is inflatable and has no lines. You hold it directly by its handles or a boom. It catches the wind and pulls you forward.",
      "The foil sits under the board: a mast with a front wing and a stabiliser. With enough speed the front wing creates lift and raises the board out of the water. From then on there is very little drag, and you need much less power from the wing.",
    ],
    compareHeading: "Wingfoil, windfoil or pump foil?",
    compare: [
      ["Wingfoil", "You hold the wing freely in your hands. On a wave or between manoeuvres you can simply let it fly neutral."],
      ["Windfoil", "The sail is attached to the board with a mast, as in windsurfing. iQFOiL is the Olympic class of it."],
      ["Pump foil", "No wing, no sail, no wind. All the speed comes from your own pumping."],
    ],
    stepsHeading: "Learn to wingfoil in 5 steps",
    stepsIntro: "Learn one thing at a time. Practising wing, board and foil all at once makes it harder than it needs to be.",
    steps: [
      ["Get to know the wing on land", "Hold the wing above your head and feel when it pulls and when it flies neutral. Practise turning it over when it is lying on its back too."],
      ["Use a big board without a foil", "A wide SUP or windsurf board hardly tips. Start on your knees, then stand up and ride in both directions until you can reliably get back to where you started."],
      ["Move to a foil board", "Choose a board with plenty of volume and a large front wing. Ride it without lifting off at first, so you can feel the new balance."],
      ["Take your first short flights", "Build up speed and put only a little weight on your back foot. As soon as the board rises, bring your weight forward again. Short and low is enough."],
      ["Fly longer, then jibe", "First hold a steady height in a straight line. Turns and jibes come after that, and it is fine to do them with the board on the water to begin with."],
    ],
    mistakesHeading: "Common mistakes",
    mistakes: [
      ["Skipping the practice on land", "If you meet the wing for the first time on the water, you are fighting with everything at once."],
      ["A board that is too small", "It wobbles, sinks and drifts. More volume gives you more riding time at the start."],
      ["The wrong spot", "Choppy water makes it hard to stand up. Offshore wind pushes you away from land."],
      ["Too much pressure on the back foot", "The board shoots up, the foil reaches the surface and loses its lift."],
      ["Looking at the board", "Look ahead to where you want to go. It helps your balance and your direction."],
      ["Wing and foil too close together", "The foil can damage the canopy. Carry the wing on your downwind side and the board on the other."],
    ],
    kitHeading: "Equipment to start with",
    kitIntro: "The right sizes depend on your weight, the wind and your level, so there are no numbers here. Get advice and test before you buy.",
    kit: [
      ["Wing", "One medium size that suits your weight and the wind at your spot is enough to begin with."],
      ["Board", "Too big is better than too small. It should carry you comfortably when you stand still."],
      ["Foil", "A large front wing lifts at low speed and forgives more."],
      ["Protection", "A helmet, an impact vest and, depending on the water, a wetsuit. Add one leash for the board and one for the wing."],
    ],
    safetyHeading: "Safety",
    safety: [
      ["Check the wind", "Ideally it blows along the shore or at an angle towards it. In offshore wind or thunderstorms, stay on land."],
      ["Enough water depth", "The foil must never touch the bottom."],
      ["Keep your distance", "From swimmers, boats and other riders. The foil's wings are hard and have sharp edges."],
      ["Fall away from the foil", "Fall flat into the water and protect your head."],
      ["Know the local rules", "They differ from place to place. Before your first session, ask where you are allowed to launch."],
      ["In an emergency", "Call 144 for an ambulance in Switzerland, or 112 anywhere in Europe."],
    ],
    safetyNote: "This page is for orientation. It does not replace a course at a water sports school.",
    raceHeading: "Wingfoil racing",
    race: [
      "In a race everyone sails the same course around marks. Starts, speed, tactics and clean manoeuvres decide it. In the X-15 class everyone has the same board, the same foil and the same range of wings.",
      "For me, wingfoil racing is a valuable addition to my iQFOiL training. Wingfoiling is not Olympic; the Olympic windsurfing class is iQFOiL.",
    ],
    raceLink: "X-15 wingfoil racing explained",
    faqHeading: "Frequently asked questions",
    faq: [
      { q: "Is wingfoiling hard to learn?", a: "The wing itself is quick to understand. The foil is the demanding part, because it reacts to small shifts of weight. That is why it pays to practise the two separately.", structured: true },
      { q: "Do I need windsurfing or kitesurfing experience?", a: "No. If you have used the wind before, you will often learn faster, but it is not a requirement. You do need to be a confident swimmer.", structured: true },
      { q: "What is the difference between wingfoiling and wingsurfing?", a: "Wingsurfing covers all riding with a wing, including on a board without a foil. In wingfoiling there is a foil under the board. The two words are often used for the same thing.", structured: true },
      { q: "Is wingfoiling an Olympic sport?", a: "No. The Olympic windsurfing class is iQFOiL, where the sail is attached to the board.", structured: true },
      { q: "Which board is right for beginners?", a: "One with plenty of volume that carries you even when you stand still. For your first attempts with the wing, a wide SUP without a foil works too.", structured: true },
      { q: "How long does it take before I fly?", a: "It varies a lot and depends on experience, wind, equipment and coaching. There is no honest general figure for it.", structured: false },
    ],
    moreHeading: "More on foiling",
    sources: "Further reading: The most common mistakes when learning to wingfoil (surf Magazin)",
    updated: "Last updated on",
  },
};

export const WINGFOIL_SOURCE: Record<Lang, string> = {
  de: "https://www.surf-magazin.de/wingsurfen/how-to/fahrtechnik/die-5-haeufigsten-fehler-beim-wingsurfen-lernen/",
  en: "https://www.surf-magazin.de/en/wingsurfing/how-to/tutorials/wingfoil-start-these-are-the-most-common-mistakes-when-learning-to-wingsurf/",
};
