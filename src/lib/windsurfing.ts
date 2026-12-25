import type { Lang } from "./i18n";
import type { WindfoilText } from "./windfoil";

/**
 * Windsurf-Lernseite für Einsteiger (seit 25.12.2026): Texte und Daten für
 * Route, Sitemap und Tests. Bewusst nur mit `import type`: Die Tests laden
 * diese Datei direkt.
 *
 * QUELLEN (alle gelesen am 25.12.2026):
 *   Schotstart, Volumen, Wind     surf Magazin, «Der Schotstart»
 *   Lenken mit dem Segel          surf Magazin, «Anluven und Abfallen»
 *   Wende                         surf Magazin, «Die Basis-Wende»
 *   Segel, Kurs, Sicherheit       surf Magazin, Fragen und Antworten
 *   Schwimmhilfe, Name am Board   Kantonspolizei Thurgau, Stand Januar 2025
 *                                 (nennt BSV Art. 134a und Art. 16)
 *   Pflicht ab 300 m vom Ufer     BSV Art. 134 Abs. 4bis und Art. 134a, Wortlaut
 *                                 auf Fedlex (Stand 1.1.2022). Bis 25.12.2026
 *                                 stand hier «immer Pflicht», das war zu streng.
 *   Kursdauer                     RYA, «Start Windsurfing»
 *
 * NICHT BEHAUPTET: Lektionen, Kursort, Preise, Qualifikation, Resultate und
 * eine Lerndauer, die für alle gilt.
 */
export const WINDSURF_PATH = "/windsurfing";
export const WINDSURF_PUBLISHED = "2026-12-25";
export const WINDSURF_UPDATED = "2026-12-25";

export type WindsurfText = Omit<WindfoilText, "jibeLink">;

const SURF = "https://www.surf-magazin.de";
const SOURCE_START = {
  de: `${SURF}/windsurfen/how-to/fahrtechnik/windsurf-basics-der-schotstart-schritt-fuer-schritt-erklaert/`,
  en: `${SURF}/en/windsurfing/how-to/driving-technique/windsurfing-basics-the-sheet-start-explained-step-by-step/`,
};
const SOURCE_STEER = `${SURF}/windsurfen/how-to/fahrtechnik/windsurf-basics-anluven-und-abfallen-mit-segel-steuerung/`;
const SOURCE_TACK = `${SURF}/windsurfen/how-to/fahrtechnik/windsurf-basics-die-basis-wende-beim-windsurfen/`;
const SOURCE_FAQ = `${SURF}/windsurfen/szene-und-events/windsurfen-die-wichtigsten-fragen-und-antworten-fuer-einsteiger/`;
const SOURCE_BSV = "https://www.fedlex.admin.ch/eli/cc/1979/337_337_337/de";
const SOURCE_KAPO =
  "https://kapo.tg.ch/public/upload/assets/170438/MB%20Mindestausr%C3%BCstung%20Segelbretter%20und%20Drachensegelbretter.pdf?fp=1";
const SOURCE_RYA = "https://www.rya.org.uk/course-finder/start-windsurfing/";

export const WINDSURF_TEXT: Record<Lang, WindsurfText> = {
  de: {
    title: "Windsurfen lernen: Anleitung für Anfänger",
    description:
      "Windsurfen lernen in 6 Schritten: Segel aufholen, anfahren, lenken und wenden. Dazu Material, Sicherheit und Regeln in der Schweiz, von Devin Hauser.",
    name: "Windsurfen lernen",
    heading: "WINDSURFEN LERNEN",
    lead: "Beim Windsurfen stehst du auf einem Board und hältst ein Segel, das dich mit dem Wind übers Wasser zieht. Für den Anfang brauchst du ein grosses Board, ein kleines Segel und wenig Wind. Dann lernst du drei Dinge: starten, lenken und umdrehen.",
    about:
      "Ich bin Devin Hauser aus der Schweiz. Mit sieben stand ich das erste Mal auf einem Windsurfboard, heute fahre ich iQFOiL, die olympische Windsurf-Klasse mit Foil.",
    whatHeading: "So funktioniert Windsurfen",
    what: [
      "Das Segel steckt auf einem Mast, und der Mast ist unten beweglich mit dem Board verbunden. Du kannst ihn in alle Richtungen kippen. Gehalten wird das Segel am Gabelbaum, der Stange auf beiden Seiten.",
      "Ein Ruder gibt es nicht, du lenkst mit dem Segel. Kippst du es nach hinten, dreht das Board zum Wind hin. Kippst du es nach vorn, dreht es vom Wind weg. Schwert und Finne unter dem Board sorgen dafür, dass du nicht seitlich abtreibst.",
    ],
    compareHeading: "Windsurfen, Windfoil oder Wingfoil?",
    compare: [
      ["Windsurfen", "Das Segel ist mit dem Board verbunden, das Board fährt auf dem Wasser. Du kannst ohne Vorkenntnisse anfangen."],
      ["Windfoil", "Gleiches Segel, aber statt der Finne ein Foil. Das Board fliegt über dem Wasser. Dafür solltest du schon sicher windsurfen."],
      ["Wingfoil", "Du hältst einen aufblasbaren Wing frei in den Händen. Er ist nicht mit dem Board verbunden."],
    ],
    stepsHeading: "Windsurfen lernen in 6 Schritten",
    stepsIntro: "Am besten geht es bei 1 bis 3 Beaufort, auf glattem Wasser und dort, wo du stehen kannst.",
    steps: [
      ["Aufs Board und Balance finden", "Leg das Board quer zum Wind, das Segel liegt auf der Seite, zu der der Wind weht. Steig auf und stell die Füsse links und rechts vom Mastfuss auf die Mittellinie."],
      ["Segel aufholen", "Nimm die Aufholleine, geh leicht in die Knie und halte den Rücken gerade. Zieh das Segel zuerst nur ein Stück heraus. Warte, bis Board und Segel im rechten Winkel stehen, und hol es dann ganz hoch."],
      ["Grundstellung", "Die vordere Hand hält den Mast unter dem Gabelbaum, der Arm bleibt gestreckt. Das Segel flattert frei. In dieser Stellung kannst du jederzeit ausruhen und neu anfangen."],
      ["Anfahren", "Stell den hinteren Fuss einen Schritt zurück und zieh den Mast vor dir senkrecht. Erst jetzt greift die hintere Hand an den Gabelbaum und zieht das Segel langsam zu dir. Dein Gewicht geht aufs hintere Bein."],
      ["Lenken", "Segel nach hinten kippen heisst zum Wind hin drehen, das nennt man anluven. Segel nach vorn kippen heisst vom Wind weg drehen, das nennt man abfallen. Übe beides mit kleinen Bewegungen."],
      ["Wenden und zurückfahren", "Kipp das Segel nach hinten, bis das Board in den Wind dreht. Geh mit kleinen Schritten vorn um den Mast herum auf die andere Seite und fahr dort wieder an. Mit der Wende kommst du zurück, ohne weit abzutreiben."],
    ],
    mistakesHeading: "Häufige Fehler",
    mistakes: [
      ["Das Board dreht gleich in den Wind", "Der Mast stand beim Anfahren nicht senkrecht. Geh zurück in die Grundstellung, such dir einen festen Punkt am Ufer und starte nochmals."],
      ["Das Segel zieht dich nach vorn", "Lehn dich mit dem Körper dagegen. Wird es zu viel, lass die hintere Hand locker. Das Segel öffnet sich, und der Druck ist weg."],
      ["Mit dem Rücken ziehen", "Beim Aufholen arbeiten die Beine und dein Gewicht. Der Rücken bleibt gerade."],
      ["Zu kleines Board oder zu grosses Segel", "Beides macht den Anfang unnötig schwer. Leih zuerst Einsteigermaterial aus."],
      ["Zu viel Wind", "Starker Wind und Wellen helfen dir am Anfang nicht. Warte auf einen ruhigen Tag."],
    ],
    kitHeading: "Welches Material brauchst du?",
    kitIntro: "Im Kurs bekommst du alles gestellt. Kaufen würde ich erst, wenn du weisst, dass du dabei bleibst.",
    kit: [
      ["Board", "Gross und kippstabil. Als Faustregel gilt: dein Gewicht in Kilo plus 100 ergibt das kleinste Volumen in Litern. Bei 70 kg sind das 170 Liter. Gut ist ein Schwert, das du einklappen kannst."],
      ["Segel", "Leicht und klein, für Erwachsene etwa 3 bis 5 Quadratmeter."],
      ["Kleidung", "Ein Neoprenanzug schützt vor Kälte und Schürfungen. Schuhe helfen auf steinigem Grund."],
      ["Schutz", "Eine Schwimmhilfe oder Prallschutzweste mit Auftrieb. Ein Helm ist sinnvoll, weil der Mast auf dich fallen kann."],
    ],
    safetyHeading: "Sicherheit und Regeln in der Schweiz",
    safety: [
      ["Schwimmhilfe", "Weiter als 300 Meter vom Ufer und auf Flüssen ist sie Pflicht, mindestens eine Schwimmhilfe mit 50 Newton nach EN ISO 12402-5. Die Kantonspolizei Thurgau nennt sie als Mindestausrüstung, ohne Abstand zum Ufer. Trag sie darum am besten immer."],
      ["Name und Adresse aufs Board", "Beides muss gut sichtbar darauf stehen. Die Polizei empfiehlt zusätzlich die Handynummer, damit niemand unnötig nach dir sucht."],
      ["Nie bei ablandigem Wind", "Weht der Wind vom Ufer weg, treibt er dich hinaus. Für den Anfang soll er zum Ufer oder schräg dazu wehen."],
      ["Beim Sturz", "Halte den Gabelbaum mit einer Hand fest und streck den Arm. So fällt dir der Mast nicht auf den Kopf."],
      ["Bleib beim Board", "Es trägt dich. Kommst du nicht mehr zurück, leg dich darauf und mach auf dich aufmerksam, statt loszuschwimmen."],
      ["Verbotene Zonen", "Naturschutzgebiete, viele Badezonen und markierte Fahrrinnen sind tabu. Frag vor Ort nach, wo du starten darfst."],
      ["Im Notfall", "Sanitätsnotruf 144, allgemeiner Notruf 112."],
    ],
    safetyNote: "Diese Seite ist eine Orientierung. Sie ersetzt keinen Kurs bei einer Wassersportschule.",
    raceHeading: "Wie es nachher weitergeht",
    race: [
      "Klappen Start und Wende, kommen Gleiten, Trapez und Fussschlaufen. Danach steht dir auch das Foil offen: gleiches Segel, aber das Board fliegt.",
      "So bin ich bei iQFOiL gelandet. Im Video erkläre ich, warum ein Windsurfboard mit Foil überhaupt über dem Wasser fliegt.",
    ],
    raceLink: "Windfoil lernen",
    faqHeading: "Häufige Fragen",
    faq: [
      { q: "Ist Windsurfen schwer zu lernen?", a: "Der Anfang geht einfacher, als viele denken, wenn Board und Wind passen. Am meisten Übung brauchen das Gleichgewicht und das Gefühl für das Segel.", structured: true },
      { q: "Wie viel Wind brauche ich zum Lernen?", a: "Wenig. Ideal sind 1 bis 3 Beaufort und glattes Wasser. Mehr Wind macht es am Anfang nur anstrengender.", structured: true },
      { q: "Wie gross soll das Board für Anfänger sein?", a: "Rechne dein Gewicht in Kilo plus 100. Das ergibt das kleinste Volumen in Litern. Mit 70 kg nimmst du also mindestens 170 Liter.", structured: true },
      { q: "Wie lenkt man beim Windsurfen?", a: "Mit dem Segel. Kippst du es nach hinten, dreht das Board zum Wind hin. Kippst du es nach vorn, dreht es vom Wind weg.", structured: true },
      { q: "Brauche ich einen Kurs?", a: "Zwingend ist er nicht, aber du lernst schneller und hast passendes Material. Der Einsteigerkurs der britischen RYA dauert zum Beispiel 8 bis 10 Stunden.", structured: true },
      { q: "Muss ich in der Schweiz eine Schwimmweste tragen?", a: "Weiter als 300 Meter vom Ufer und auf Flüssen musst du mindestens eine Schwimmhilfe mit 50 Newton dabeihaben. Trag sie auch näher am Ufer. Auf Grenzseen wie dem Bodensee können strengere Regeln gelten.", structured: true },
      { q: "Ab welchem Alter kann man windsurfen?", a: "Ich war sieben. Wichtiger als das Alter ist, dass ein Kind sicher schwimmt und ein kleines, leichtes Segel hat.", structured: false },
      { q: "Ist Windsurfen olympisch?", a: "Ja. Die olympische Klasse heisst iQFOiL und wird mit Foil gefahren.", structured: true },
    ],
    moreHeading: "Weiter zum Thema",
    sources: [
      { label: "Der Schotstart (surf Magazin)", href: SOURCE_START.de },
      { label: "Anluven und Abfallen (surf Magazin)", href: SOURCE_STEER },
      { label: "Die Basis-Wende (surf Magazin)", href: SOURCE_TACK },
      { label: "Fragen und Antworten für Einsteiger (surf Magazin)", href: SOURCE_FAQ },
      { label: "Binnenschifffahrtsverordnung, Art. 134 und 134a (Bund)", href: SOURCE_BSV },
      { label: "Mindestausrüstung für Segelbretter (Kantonspolizei Thurgau, PDF)", href: SOURCE_KAPO },
      { label: "Einsteigerkurs Windsurfen (RYA, Englisch)", href: SOURCE_RYA },
    ],
    updated: "Zuletzt überarbeitet am",
  },
  en: {
    title: "How to Windsurf: A Beginner's Guide",
    description:
      "Learn to windsurf in 6 steps: pull up the sail, get going, steer and turn around. Plus equipment, safety and common mistakes, explained by Devin Hauser.",
    name: "How to windsurf",
    heading: "HOW TO WINDSURF",
    lead: "In windsurfing you stand on a board and hold a sail that pulls you across the water with the wind. To start, you need a big board, a small sail and light wind. Then you learn three things: getting going, steering and turning around.",
    about:
      "I'm Devin Hauser from Switzerland. I was seven when I first stood on a windsurf board. Today I race iQFOiL, the Olympic windsurfing class on foils.",
    whatHeading: "How windsurfing works",
    what: [
      "The sail sits on a mast, and a flexible joint connects the mast to the board. You can tilt it in any direction. You hold the sail by the boom, the bar that runs along both sides.",
      "There is no rudder, you steer with the sail. Tilt it back and the board turns towards the wind. Tilt it forward and the board turns away from the wind. The daggerboard and the fin under the board stop you from drifting sideways.",
    ],
    compareHeading: "Windsurfing, windfoiling or wingfoiling?",
    compare: [
      ["Windsurfing", "The sail is attached to the board and the board rides on the water. You can start without any experience."],
      ["Windfoiling", "The same kind of sail, but with a foil instead of the fin. The board flies above the water. You should already be a confident windsurfer."],
      ["Wingfoiling", "You hold an inflatable wing freely in your hands. It is not attached to the board."],
    ],
    stepsHeading: "Learn to windsurf in 6 steps",
    stepsIntro: "It works best in 1 to 3 Beaufort, on flat water and where you can still stand.",
    steps: [
      ["Get on the board and find your balance", "Place the board across the wind, with the sail lying on the side the wind blows towards. Climb on and put your feet left and right of the mast foot, on the centre line."],
      ["Pull up the sail", "Take the uphaul, the rope on the boom. Bend your knees a little and keep your back straight. First pull the sail out only a bit. Wait until board and sail are at a right angle, then pull it all the way up."],
      ["The basic position", "Your front hand holds the mast below the boom, with a straight arm. The sail flaps freely. You can always come back to this position, rest and start again."],
      ["Get going", "Take one step back with your rear foot and bring the mast upright in front of you. Only now does your back hand take the boom and slowly pull the sail in. Your weight goes onto your back leg."],
      ["Steer", "Tilting the sail back turns you towards the wind, which is called heading up. Tilting it forward turns you away from the wind, which is called bearing away. Practise both with small movements."],
      ["Tack and sail back", "Tilt the sail back until the board turns into the wind. Take small steps around the front of the mast to the other side and get going again there. The tack brings you back without drifting far downwind."],
    ],
    mistakesHeading: "Common mistakes",
    mistakes: [
      ["The board turns into the wind at once", "The mast was not upright when you got going. Go back to the basic position, pick a fixed point on the shore and start again."],
      ["The sail pulls you forward", "Lean against it with your body. If it gets too much, ease your back hand. The sail opens and the pressure is gone."],
      ["Pulling with your back", "Use your legs and your body weight to pull up the sail. Your back stays straight."],
      ["A board that is too small or a sail that is too big", "Both make the start harder than it needs to be. Rent beginner equipment first."],
      ["Too much wind", "Strong wind and waves don't help you at the start. Wait for a calm day."],
    ],
    kitHeading: "What equipment do you need?",
    kitIntro: "On a course you get everything you need. I would only buy once you know you will stick with it.",
    kit: [
      ["Board", "Big and stable. The rule of thumb: your weight in kilos plus 100 gives the smallest volume in litres. At 70 kg that is 170 litres. A daggerboard that folds away is useful."],
      ["Sail", "Light and small, about 3 to 5 square metres for adults."],
      ["Clothing", "A wetsuit protects you from cold and scrapes. Shoes help on a stony bottom."],
      ["Protection", "A buoyancy aid, or an impact vest with buoyancy. A helmet makes sense, because the mast can fall on you."],
    ],
    safetyHeading: "Safety, and the rules in Switzerland",
    safety: [
      ["Buoyancy aid", "More than 300 metres from shore and on rivers it is mandatory in Switzerland, at least a 50 newton buoyancy aid to EN ISO 12402-5. The Thurgau cantonal police list it as minimum equipment without any distance. So it is best to always wear one."],
      ["Name and address on the board", "In Switzerland both must be clearly visible on it. The police also suggest adding your mobile number, so that nobody searches for you without need."],
      ["Never in offshore wind", "Wind that blows away from the shore carries you out. For your first sessions it should blow towards the shore or at an angle to it."],
      ["When you fall", "Keep hold of the boom with one hand and stretch your arm. That keeps the mast from landing on your head."],
      ["Stay with your board", "It keeps you afloat. If you can't get back, lie down on it and signal for help instead of swimming off."],
      ["No-go areas", "Nature reserves, many bathing areas and marked channels are off limits. Ask locally where you are allowed to launch."],
      ["In an emergency", "Call 144 for an ambulance in Switzerland, or 112 anywhere in Europe."],
    ],
    safetyNote: "This page is for orientation. It does not replace a course at a water sports school.",
    raceHeading: "Where to go next",
    race: [
      "Once you can start and tack, planing, the harness and the footstraps come next. After that, foiling is open to you too: the same kind of sail, but the board flies.",
      "That is how I ended up in iQFOiL. In the video I explain why a windsurf board with a foil flies above the water at all.",
    ],
    raceLink: "How to windfoil",
    faqHeading: "Frequently asked questions",
    faq: [
      { q: "Is windsurfing hard to learn?", a: "The start is easier than many people think, as long as the board and the wind are right. Balance and a feeling for the sail take the most practice.", structured: true },
      { q: "How much wind do I need to learn?", a: "Not much. Ideal are 1 to 3 Beaufort and flat water. More wind only makes the start harder work.", structured: true },
      { q: "What size board does a beginner need?", a: "Take your weight in kilos and add 100. That gives the smallest volume in litres. At 70 kg you need at least 170 litres.", structured: true },
      { q: "How do you steer a windsurf board?", a: "With the sail. Tilt it back and the board turns towards the wind. Tilt it forward and it turns away from the wind.", structured: true },
      { q: "Do I need lessons?", a: "They are not essential, but you learn faster and get the right equipment. The RYA beginner course in Britain, for example, takes 8 to 10 hours.", structured: true },
      { q: "Do I have to wear a life jacket in Switzerland?", a: "More than 300 metres from shore and on rivers you must have at least a 50 newton buoyancy aid with you. Wear one closer to shore too. Border lakes such as Lake Constance may have stricter rules.", structured: true },
      { q: "At what age can you start windsurfing?", a: "I was seven. More important than age is that a child can swim well and has a small, light sail.", structured: false },
      { q: "Is windsurfing an Olympic sport?", a: "Yes. The Olympic class is called iQFOiL and is raced on foils.", structured: true },
    ],
    moreHeading: "More to read",
    sources: [
      { label: "The sheet start (surf Magazin)", href: SOURCE_START.en },
      { label: "Heading up and bearing away (surf Magazin, in German)", href: SOURCE_STEER },
      { label: "The basic tack (surf Magazin, in German)", href: SOURCE_TACK },
      { label: "Questions and answers for beginners (surf Magazin, in German)", href: SOURCE_FAQ },
      { label: "Inland navigation ordinance, Art. 134 and 134a (Swiss government, German)", href: SOURCE_BSV },
      { label: "Minimum equipment for sailboards (Thurgau cantonal police, PDF in German)", href: SOURCE_KAPO },
      { label: "Start Windsurfing course (RYA)", href: SOURCE_RYA },
    ],
    updated: "Last updated on",
  },
};
