import type { Lang } from "./i18n";
import type { WindfoilText } from "./windfoil";

/**
 * Windsurf-Lernseite für Einsteiger (seit 25.12.2026): Texte und Daten für
 * Route, Sitemap und Tests. Bewusst nur mit `import type`: Die Tests laden
 * diese Datei direkt.
 *
 * QUELLEN (gelesen am 28.12.2026, ausser wo ein anderes Datum steht):
 *   Schotstart, Volumen, Wind     surf Magazin, «Der Schotstart»
 *   Lenken mit dem Segel          surf Magazin, «Anluven und Abfallen»
 *   Wende                         surf Magazin, «Die Basis-Wende»
 *   Segel, Platzwahl, Sturz,
 *   Kurs oder allein              surf Magazin, Fragen und Antworten
 *   Selbstrettung                 surf Magazin, «Verhalten im Notfall»
 *   Notzeichen                    BSV Art. 58 Bst. f, gleich wie international
 *                                 (Kollisionsverhütungsregeln, Anlage IV, Zeichen k)
 *   Kursdauer                     RYA (8 bis 10 Std.), VDWS (12 bis 14 Std.),
 *                                 Badhuus Gunten (6 Std.)
 *   Erste Meter, Alter 7 bis 70,
 *   Kursziel 1 bis 4 Beaufort     VDWS, deutsche Einsteigerseite. Die englische
 *                                 nennt weder die erste Stunde noch das Alter.
 *   Trapez und Fussschlaufen      VDWS-Geschäftsführer Dirk Muschenich im surf
 *                                 Magazin (20 bis 30 Std.), IKSURF («Jahre» bei
 *                                 manchen)
 *   Kitesurfen                    IKSURF, Vergleich mit Windsurfen
 *   Windtabelle                   DE MeteoSchweiz (November 2023), EN Royal
 *                                 Meteorological Society (auch mit mph). Beide
 *                                 nennen dieselben Knoten und km/h.
 *   Vordere Hand, Umdrehen,
 *   nicht direkt gegen den Wind   ASVZ, Handbuch Windsurfen (V3 2025), Seiten 10,
 *                                 12 und 15
 *   Ablandiger Wind, Gewitter     ASVZ, Handbuch Windsurfen (V3 2025), Seite 21
 *   Blinklichter am See           MeteoSchweiz, Blog vom Juni 2025
 *   Vortritt                      BSV Art. 44 Abs. 1 Bst. f und Abs. 3
 *   Schulen in der Schweiz        Websites der Schulen (wie in windsurf-spots.ts)
 *                                 und Karte des Verbands SWAV. Genannt sind nur
 *                                 Orte, deren Schule selbst Windsurfkurse
 *                                 ausschreibt.
 *   Name und Adresse am Board     BSV Art. 16 Abs. 3 (Fassung vom 1.1.2022, gilt)
 *   Schwimmhilfe ab 300 m         BSV Art. 134 Abs. 4bis und Art. 134a. Bis
 *                                 25.12.2026 stand hier «immer Pflicht», das war
 *                                 zu streng.
 *   Schwimmhilfe am Bodensee      Bodensee-Schifffahrts-Ordnung Art. 13.20 Abs. 5
 *                                 (Fassung vom 1.5.2022, gilt): Pflicht für
 *                                 Segelsurfbretter ohne Abstand zum Ufer. Ersetzt
 *                                 das Merkblatt der Kantonspolizei Thurgau, das
 *                                 am 28.12.2026 nicht erreichbar war.
 *
 * NICHT BEHAUPTET: Lektionen, Kursort, Preise, Qualifikation, Resultate und
 * eine Lerndauer, die für alle gilt. Jede Stundenzahl nennt ihre Quelle.
 */
export const WINDSURF_PATH = "/windsurfing";
export const WINDSURF_PUBLISHED = "2026-12-25";
export const WINDSURF_UPDATED = "2026-12-28";

export type WindsurfText = Omit<WindfoilText, "jibeLink">;

const SURF_DE = "https://www.surf-magazin.de/windsurfen";
const SURF_EN = "https://www.surf-magazin.de/en/windsurfing";
const SOURCE_START = {
  de: `${SURF_DE}/how-to/fahrtechnik/windsurf-basics-der-schotstart-schritt-fuer-schritt-erklaert/`,
  en: `${SURF_EN}/how-to/driving-technique/windsurfing-basics-the-sheet-start-explained-step-by-step/`,
};
const SOURCE_STEER = {
  de: `${SURF_DE}/how-to/fahrtechnik/windsurf-basics-anluven-und-abfallen-mit-segel-steuerung/`,
  en: `${SURF_EN}/how-to/driving-technique/windsurfing-basics-luffing-and-dropping-with-sail-control/`,
};
const SOURCE_TACK = {
  de: `${SURF_DE}/how-to/fahrtechnik/windsurf-basics-die-basis-wende-beim-windsurfen/`,
  en: `${SURF_EN}/how-to/driving-technique/windsurfing-basics-the-basic-tack-in-windsurfing/`,
};
const SOURCE_FAQ = {
  de: `${SURF_DE}/szene-und-events/windsurfen-die-wichtigsten-fragen-und-antworten-fuer-einsteiger/`,
  en: `${SURF_EN}/scene-and-events/windsurfing-the-most-important-questions-and-answers-for-beginners/`,
};
const SOURCE_EMERGENCY = {
  de: `${SURF_DE}/szene-und-events/sicherheit-beim-windsurfen-so-verhaltst-du-dich-in-einem-notfall-richtig/`,
  en: `${SURF_EN}/scene-and-events/windsurfing-safety-how-to-behave-correctly-in-an-emergency/`,
};
const SOURCE_INTERVIEW = {
  de: `${SURF_DE}/szene-und-events/vdws-geschaeftsfuehrer-dirk-muschenich-der-puls-muss-hochgehen-so-koennte-die-windsurf-schulung-revolutioniert-werden/`,
  en: `${SURF_EN}/scene-and-events/vdws-managing-director-dirk-muschenich-the-pulse-has-to-go-up-this-could-revolutionise-windsurfing-training/`,
};
const SOURCE_BEAUFORT = {
  de: "https://www.meteoschweiz.admin.ch/dam/jcr:f348b5a7-dbac-431f-8539-689dc898afcb/Beaufort_Tabelle_de.pdf",
  en: "https://www.rmets.org/metmatters/beaufort-wind-scale",
};
const SOURCE_VDWS = "https://www.vdws.de/windsurfing/einsteiger";
const SOURCE_RYA = "https://www.rya.org.uk/course-finder/start-windsurfing/";
const SOURCE_GUNTEN = "https://www.badhuus-gunten.ch/windsurfen/windsurfkurse/";
const SOURCE_SWAV = "https://www.windsurf.ch/schulen/";
const SOURCE_KITE = "https://www.iksurfmag.com/wiki/is-kitesurfing-harder-than-windsurfing/";
const SOURCE_ASVZ =
  "https://asvz.ch/sites/default/files/imce/documents/_SPORTARTEN/Windsurfen/HandbuchWindsurfen_V3_2025.pdf";
const SOURCE_STORM =
  "https://www.meteoschweiz.admin.ch/ueber-uns/meteoschweiz-blog/de/2025/06/der-sturmwarndienst-auf-schweizer-seen.html";
const SOURCE_BSV = "https://www.fedlex.admin.ch/eli/cc/1979/337_337_337/de";
const SOURCE_BSO = "https://www.fedlex.admin.ch/eli/cc/1976/1338_1338_1338/de";

export const WINDSURF_TEXT: Record<Lang, WindsurfText> = {
  de: {
    title: "Windsurfen lernen: Anleitung für Anfänger",
    description:
      "Windsurfen lernen in 6 Schritten: Segel aufholen, anfahren, lenken, wenden. Dazu Wind in Knoten, Material, Lerndauer und die Regeln in der Schweiz.",
    name: "Windsurfen lernen",
    heading: "WINDSURFEN LERNEN",
    lead: "Um Windsurfen zu lernen, brauchst du ein grosses Board, ein kleines Segel und wenig Wind, höchstens etwa 10 Knoten. Zuerst lernst du drei Dinge: starten, lenken und umdrehen. Am einfachsten geht das in einem Einsteigerkurs. Er dauert je nach Schule etwa 6 bis 14 Stunden.",
    about:
      "Ich bin Devin Hauser aus der Schweiz und fahre iQFOiL, die olympische Windsurf-Klasse mit Foil.",
    whatHeading: "So funktioniert Windsurfen",
    what: [
      "Windsurfen ist Segeln im Stehen auf einem Board. Das Segel steckt auf einem Mast, der unten beweglich mit dem Board verbunden ist. Du hältst das Segel am Gabelbaum, der Stange auf beiden Seiten, und kannst es in alle Richtungen kippen. Der Wind im Segel zieht dich übers Wasser.",
      "Ein Ruder gibt es nicht, du lenkst mit dem Segel. Kippst du es nach hinten, dreht das Board zum Wind hin. Kippst du es nach vorn, dreht es vom Wind weg. Schwert und Finne unter dem Board sorgen dafür, dass du nicht seitlich abtreibst.",
    ],
    compareHeading: "Windsurfen, Windfoil, Wingfoil oder Kitesurfen?",
    compare: [
      ["Windsurfen", "Das Segel ist mit dem Board verbunden, das Board fährt auf dem Wasser. Du kannst ohne Vorkenntnisse anfangen."],
      ["Windfoil", "Gleiches Segel, aber statt der Finne ein Foil. Das Board fliegt über dem Wasser. Dafür solltest du schon sicher windsurfen. So [lernst du Windfoilen](/windfoil)."],
      ["Wingfoil", "Du hältst einen aufblasbaren Wing frei in den Händen. Er ist nicht mit dem Board verbunden. So [lernst du Wingfoil](/wingfoil)."],
      ["Kitesurfen", "Ein Schirm an langen Leinen zieht dich, du steuerst ihn mit einer Stange. Der Anfang ist schwieriger als beim Windsurfen, weil du zuerst den Schirm beherrschen musst. Dafür fährst du früher mit Trapez, einem Gurt um die Hüfte, und mit Fussschlaufen."],
    ],
    stepsHeading: "Windsurfen lernen in 6 Schritten",
    stepsIntro: "Such dir einen Tag mit wenig Wind und eine Stelle mit glattem Wasser, an der du stehen kannst. Der Wind soll zum Ufer hin wehen, damit er dich nicht hinaustreibt.",
    steps: [
      ["Aufs Board und Balance finden", "Leg das Board quer zum Wind, das Segel liegt auf der Seite, zu der der Wind weht. Steig auf und stell die Füsse links und rechts vom Mastfuss auf die Mittellinie."],
      ["Segel aufholen", "Nimm die Aufholleine, das Seil am Gabelbaum. Geh leicht in die Knie und halte den Rücken gerade. Zieh das Segel zuerst nur ein Stück heraus. Warte, bis Board und Segel im rechten Winkel stehen, und hol es dann ganz hoch."],
      ["Grundstellung", "Die vordere Hand hält den Mast unter dem Gabelbaum, der Arm bleibt gestreckt. Das Segel flattert frei. In dieser Stellung kannst du jederzeit ausruhen und neu anfangen."],
      ["Anfahren", "Stell den hinteren Fuss einen Schritt zurück und zieh den Mast vor dir senkrecht. Erst jetzt greift die hintere Hand an den Gabelbaum und zieht das Segel langsam zu dir. Dein Gewicht geht aufs hintere Bein. Sobald du ruhig fährst, wechselt auch die vordere Hand vom Mast an den Gabelbaum."],
      ["Lenken", "Segel nach hinten kippen heisst zum Wind hin drehen, das nennt man anluven. Segel nach vorn kippen heisst vom Wind weg drehen, das nennt man abfallen. Übe beides mit kleinen Bewegungen."],
      ["Wenden und zurückfahren", "Direkt gegen den Wind kannst du nicht fahren. Fahr darum quer zum Wind, dreh um und fahr quer zum Wind zurück. Zum Umdrehen greifst du wieder an den Mast und kippst das Segel nach hinten, bis das Board in den Wind dreht. Geh mit kleinen Schritten vorn um den Mast herum auf die andere Seite und fahr dort wieder an. Das nennt man [Wende](/windsurfing/tack). So kommst du zurück, ohne weit abzutreiben."],
    ],
    mistakesHeading: "Häufige Fehler",
    mistakes: [
      ["Das Board dreht gleich in den Wind", "Der Mast stand beim Anfahren nicht senkrecht. Geh zurück in die Grundstellung, such dir einen festen Punkt am Ufer und starte nochmals."],
      ["Das Segel zieht dich nach vorn", "Lehn dich mit dem Körper dagegen. Wird es zu viel, lass die hintere Hand locker. Das Segel öffnet sich, und der Druck ist weg."],
      ["Mit dem Rücken ziehen", "Beim Aufholen arbeiten die Beine und dein Gewicht. Der Rücken bleibt gerade."],
      ["Kleines Board, grosses Segel, viel Wind", "Alles drei macht den Anfang unnötig schwer. Leih zuerst Einsteigermaterial aus und warte auf einen Tag mit wenig Wind."],
    ],
    extra: [
      {
        id: "wind",
        after: "steps",
        heading: "Welcher Wind ist ideal für Anfänger?",
        texts: [
          "Ideal sind 1 bis 3 Beaufort, also bis etwa 10 Knoten oder 19 km/h. Achte in der Vorhersage auch auf die Böen, sie sind stärker als der Mittelwert.",
          "Am Ufer helfen dir Blätter und Fahnen beim Schätzen. Siehst du viele Schaumkronen, ist es für die ersten Stunden zu windig.",
        ],
        table: {
          head: ["Beaufort", "Knoten", "km/h", "Woran du es erkennst"],
          rows: [
            ["1", "1 bis 3", "1 bis 5", "Nur Rauch zeigt die Windrichtung"],
            ["2", "4 bis 6", "6 bis 11", "Du spürst den Wind im Gesicht, Blätter bewegen sich"],
            ["3", "7 bis 10", "12 bis 19", "Blätter bewegen sich ständig, Fahnen wehen"],
            ["4", "11 bis 16", "20 bis 28", "Staub fliegt auf, kleine Äste bewegen sich"],
          ],
          note: "Stärke 4 ist etwas für später. Am Ende eines Einsteigerkurses solltest du dein Material bei 1 bis 4 Beaufort im Griff haben, schreibt der deutsche Schulverband VDWS.",
        },
      },
      {
        id: "how-long",
        after: "mistakes",
        heading: "Wie lange dauert es, Windsurfen zu lernen?",
        texts: [
          "Für die Grundlagen rechnen Schulen und Verbände mit einem Kurs von etwa 6 bis 14 Stunden. Wie schnell du lernst, hängt vom Wind, vom Material und davon ab, wie oft du aufs Wasser gehst.",
        ],
        points: [
          ["Die ersten Meter", "Laut dem deutschen Schulverband VDWS klappt das in der Schule oft schon nach einer Stunde, wenn der Wind schwach und das Wasser glatt ist."],
          ["Starten, lenken und zurückkommen", "Das ist das Ziel im Einsteigerkurs. Beim britischen Verband RYA dauert er 8 bis 10 Stunden, der VDWS rechnet mit 12 bis 14. Es geht auch kürzer: In Gunten am Thunersee dauert der Basiskurs 6 Stunden. Weitere Schulen findest du bei den [Windsurf-Spots in der Schweiz](/windsurfing/spots-schweiz)."],
          ["Trapez und Fussschlaufen", "Dafür brauchst du mehr Geduld. Der Geschäftsführer des VDWS spricht von 20 bis 30 Stunden, manche brauchen deutlich länger."],
        ],
      },
    ],
    kitHeading: "Welches Material brauchst du?",
    kitIntro: "Im Kurs bekommst du alles gestellt. Kaufen würde ich erst, wenn du weisst, dass du dabeibleibst.",
    kit: [
      ["Board", "Gross und kippstabil. Als Faustregel gilt: Dein Gewicht in Kilo plus 100 ergibt das kleinste Volumen in Litern. Bei 70 kg sind das 170 Liter. Gut ist ein Schwert, das du einklappen kannst."],
      ["Segel", "Leicht und klein, für Erwachsene etwa 3 bis 5 Quadratmeter. Kaufst du später ein eigenes, hilft dir die [Tabelle nach Gewicht](/windsurfing/sail-size)."],
      ["Kleidung", "Ein [Neoprenanzug in der richtigen Dicke](/windsurfing/wetsuit) schützt vor Kälte und Schürfungen. Schuhe helfen auf steinigem Grund."],
      ["Schutz", "Eine Schwimmhilfe nach der Norm EN ISO 12402-5. Eine Prallschutzweste ohne diese Norm gilt in der Schweiz nicht als Schwimmhilfe. Ein Helm ist sinnvoll, weil der Mast auf dich fallen kann."],
    ],
    safetyHeading: "Sicherheit und Regeln in der Schweiz",
    safety: [
      ["Nie bei ablandigem Wind", "Weht der Wind vom Ufer weg, treibt er dich hinaus. Schon schwacher Wind ist dann schneller, als du zurückpaddeln kannst, auch wenn das Wasser vom Ufer aus ruhig aussieht. Für den Anfang soll er zum Ufer hin wehen, gerade oder schräg."],
      ["Beim Sturz", "Halte den Gabelbaum mit einer Hand fest und streck den Arm. So fällt dir der Mast nicht auf den Kopf."],
      ["Bleib beim Board", "Es trägt dich, schwimm also nie ohne Board los. Bei wenig Wind legst du das Segel hinten aufs Board und paddelst vorn auf dem Bauch zurück. Bei starkem Wind bleibst du auf dem Board und lässt das Segel im Wasser. Es bremst wie ein Anker."],
      ["Notzeichen geben", "Knie dich aufs Board und streck beide Arme zur Seite. Heb und senk die gestreckten Arme langsam und immer wieder, bis dich jemand sieht. Das Zeichen gilt international."],
      ["Gewitter und Sturmwarnung", "Zieht ein Gewitter auf, geh sofort an Land. An vielen Schweizer Seen warnen zudem orange Blinklichter: Etwa 40 Mal pro Minute heisst starker Wind, etwa 90 Mal Sturm. Geh als Anfänger in beiden Fällen sofort ans Ufer. Verlass dich aber nicht nur auf die Lichter, Gewitter kommen manchmal ohne Warnung."],
      ["Schwimmhilfe", "Weiter als 300 Meter vom Ufer und auf Flüssen musst du mindestens eine Schwimmhilfe mit 50 Newton Auftrieb dabeihaben (EN ISO 12402-5). Auf dem Bodensee gilt das schon ab dem Ufer. Trag sie am besten immer."],
      ["Name und Adresse aufs Board", "Beides muss gut sichtbar darauf stehen. Schreib am besten auch die Handynummer dazu, damit niemand unnötig nach dir sucht."],
      ["Verbotene Zonen", "Naturschutzgebiete, viele Badezonen und markierte Fahrrinnen sind tabu. Sperren an mehreren Seen findest du bei den [Windsurf-Spots in der Schweiz](/windsurfing/spots-schweiz). Frag trotzdem vor Ort nach, wo du starten darfst."],
      ["Im Notfall", "Sanitätsnotruf 144, allgemeiner Notruf 112."],
    ],
    safetyNote: "Diese Seite ist eine Orientierung. Sie ersetzt keinen Kurs bei einer Wassersportschule.",
    raceHeading: "Wie es nachher weitergeht",
    race: [
      "Klappen Start und Wende, kommen [Gleiten](/windsurfing/planing), Trapez und Fussschlaufen. Danach steht dir auch das Windfoilen offen, eine der [Foil-Sportarten](/foiling): gleiches Segel, aber das Board fliegt.",
      "So bin ich bei iQFOiL gelandet. Im Video erkläre ich, warum ein Windsurfboard mit Foil überhaupt über dem Wasser fliegt.",
    ],
    raceLink: "Windfoil lernen",
    faqHeading: "Häufige Fragen",
    faq: [
      { q: "Ist Windsurfen schwer zu lernen?", a: "Der Anfang geht einfacher, als viele denken, wenn Board und Wind passen. Am meisten Übung brauchen das Gleichgewicht und das Gefühl für das Segel.", structured: true },
      { q: "Kann ich mir Windsurfen selber beibringen?", a: "Möglich ist es, aber in einer Surfschule geht es einfacher und schneller. Versuchst du es ohne Kurs, geh mit jemandem, der schon gut windsurft, nimm ein grosses Board und bleib dort, wo du stehen kannst.", structured: true },
      { q: "Ist Windsurfen gefährlich?", a: "Bei wenig Wind und am richtigen Ort ist es ein recht sicherer Sport. Halte beim Sturz den Gabelbaum fest, damit dir der Mast nicht auf den Kopf fällt, und bleib immer beim Board.", structured: true },
      { q: "Kann ich mit 50 noch Windsurfen lernen?", a: "Ja. Der deutsche Schulverband VDWS schreibt, dass es jeder von 7 bis 70 lernen kann, der sicher schwimmt. Fang mit leichtem Material bei wenig Wind an.", structured: true },
      { q: "Ab welchem Alter kann man windsurfen?", a: "Ich war sieben. Wichtiger als das Alter ist, dass ein Kind sicher schwimmt und ein kleines, leichtes Segel hat.", structured: false },
      { q: "Wo lerne ich am besten Windsurfen?", a: "Dort, wo das Wasser glatt ist, du weit hinaus stehen kannst und der Wind schwach zum Ufer weht. Treibst du ab, gehst du einfach zu Fuss zurück. Eine Schule findest du über die Suche des deutschen Schulverbands VDWS, in der Schweiz über die Karte des Schulverbands SWAV.", structured: true },
      { q: "Wo kann ich in der Schweiz Windsurfen lernen?", a: "An vielen Seen. Windsurfschulen gibt es zum Beispiel in Flüelen am Urnersee, in Murten, in Nottwil am Sempachersee, in Gunten am Thunersee und in Sils Maria im Engadin. In Sils Maria weht der Wind vom Ufer weg, geh dort am Anfang nur mit der Schule hinaus. Weitere Schulen zeigt der Schweizer Schulverband SWAV auf einer Karte, etwa in Davos und auf der Lenzerheide. Die Kurse laufen vor allem im Sommer.", structured: true },
      { q: "Muss ich in der Schweiz eine Schwimmweste tragen?", a: "Weiter als 300 Meter vom Ufer und auf Flüssen musst du mindestens eine Schwimmhilfe mit 50 Newton Auftrieb dabeihaben, auf dem Bodensee schon ab dem Ufer. Trag sie am besten immer. Auf anderen Grenzseen können eigene Regeln gelten.", structured: true },
      { q: "Was ist die wichtigste Regel beim Windsurfen?", a: "Für Anfänger ist es diese: Geh nie hinaus, wenn der Wind vom Ufer weg weht. Er treibt dich schneller ab, als du zurückpaddeln kannst. Auf Schweizer Seen weichst du ausserdem allen anderen Schiffen aus, und Kursschiffe haben immer Vortritt.", structured: true },
      { q: "Ist Windsurfen olympisch?", a: "Ja. Die olympische Klasse heisst iQFOiL und wird mit Foil gefahren.", structured: true },
    ],
    moreHeading: "Weiter zum Thema",
    sources: [
      { label: "Der Schotstart (surf Magazin)", href: SOURCE_START.de },
      { label: "Anluven und Abfallen (surf Magazin)", href: SOURCE_STEER.de },
      { label: "Die Basis-Wende (surf Magazin)", href: SOURCE_TACK.de },
      { label: "Fragen und Antworten für Einsteiger (surf Magazin)", href: SOURCE_FAQ.de },
      { label: "Verhalten im Notfall (surf Magazin)", href: SOURCE_EMERGENCY.de },
      { label: "Interview mit VDWS-Geschäftsführer Dirk Muschenich (surf Magazin)", href: SOURCE_INTERVIEW.de },
      { label: "Einsteigerkurs Windsurfen (VDWS)", href: SOURCE_VDWS },
      { label: "Einsteigerkurs Windsurfen (RYA, Englisch)", href: SOURCE_RYA },
      { label: "Basiskurs in Gunten am Thunersee (Badhuus)", href: SOURCE_GUNTEN },
      { label: "Karte der Schweizer Windsurfschulen (SWAV)", href: SOURCE_SWAV },
      { label: "Kitesurfen und Windsurfen im Vergleich (IKSURF, Englisch)", href: SOURCE_KITE },
      { label: "Beaufortskala in Knoten und km/h (MeteoSchweiz, PDF)", href: SOURCE_BEAUFORT.de },
      { label: "Handbuch Windsurfen (ASVZ, PDF)", href: SOURCE_ASVZ },
      { label: "Sturmwarndienst auf Schweizer Seen (MeteoSchweiz)", href: SOURCE_STORM },
      { label: "Binnenschifffahrtsverordnung, Art. 16, 44, 58, 134 und 134a (Bund)", href: SOURCE_BSV },
      { label: "Bodensee-Schifffahrts-Ordnung, Art. 13.20 (Bund)", href: SOURCE_BSO },
    ],
    updated: "Zuletzt überarbeitet am",
  },
  en: {
    title: "How to Start Windsurfing: A Beginner's Guide",
    description:
      "How to start windsurfing in 6 steps, from getting on the board to turning around. With the best wind in knots, board size and how long it takes to learn.",
    name: "How to windsurf",
    heading: "HOW TO START WINDSURFING",
    lead: "To start windsurfing you need a big board, a small sail and light wind, up to about 10 knots. First you learn three things: getting going, steering and turning around. The easiest way to do that is to take a beginner course. It takes about 6 to 14 hours, depending on the school.",
    about:
      "I'm Devin Hauser from Switzerland, and I race iQFOiL, the Olympic windsurfing class on foils.",
    whatHeading: "What is windsurfing and how does it work?",
    what: [
      "Windsurfing is sailing while you stand on a board. The sail sits on a mast, and a flexible joint connects the mast to the board. You hold the sail by the boom, the bar that runs along both sides, and you can tilt it in any direction. The wind in the sail pulls you across the water.",
      "There is no rudder. You steer with the sail. Tilt it back and the board turns towards the wind. Tilt it forward and the board turns away from the wind. The daggerboard and the fin under the board stop you from drifting sideways.",
    ],
    compareHeading: "Windsurfing, windfoiling, wingfoiling or kitesurfing?",
    compare: [
      ["Windsurfing", "The sail is attached to the board and the board rides on the water. You can start without any experience."],
      ["Windfoiling", "The same kind of sail, but with a foil instead of the fin. The board flies above the water. You should already be a confident windsurfer. Here is [how to start windfoiling](/windfoil)."],
      ["Wingfoiling", "You hold an inflatable wing freely in your hands. It is not attached to the board. Here is [how to start wingfoiling](/wingfoil)."],
      ["Kitesurfing", "A kite on long lines pulls you, and you steer it with a bar. The start is harder than in windsurfing, because you have to control the kite first. In return, you ride with a harness around your waist and with footstraps sooner."],
    ],
    stepsHeading: "How to learn windsurfing in 6 steps",
    stepsIntro: "Pick a day with light wind and a spot with flat water where you can still stand. The wind should blow towards the shore, so that it doesn't carry you out.",
    steps: [
      ["Get on the board and find your balance", "Place the board across the wind, with the sail lying on the side the wind blows towards. Climb on and place one foot on each side of the mast foot, on the centre line."],
      ["Pull up the sail", "Take the uphaul, the rope on the boom. Bend your knees a little and keep your back straight. At first, pull the sail out of the water only a little. Wait until the board and the sail are at right angles, then pull it all the way up."],
      ["The basic position", "Your front hand holds the mast below the boom, with a straight arm. The sail flaps freely. You can always come back to this position, rest and start again."],
      ["Get going", "Move your back foot one step back and bring the mast upright in front of you. Only now do you take the boom with your back hand and slowly pull the sail in. Your weight goes onto your back leg. Once you are moving steadily, take the boom with your front hand too."],
      ["Steer", "Tilting the sail back turns you towards the wind, which is called heading up. Tilting it forward turns you away from the wind, which is called bearing away. Practise both with small movements."],
      ["Tack and sail back", "You can't sail straight into the wind. So sail across the wind, turn around and sail back across the wind. To turn, hold the mast again and tilt the sail back until the board turns into the wind. Take small steps around the front of the mast to the other side and get going again there. This is called a [tack](/windsurfing/tack). It gets you back without drifting far downwind."],
    ],
    mistakesHeading: "Common mistakes",
    mistakes: [
      ["The board turns into the wind at once", "The mast was not upright when you got going. Go back to the basic position, pick a fixed point on the shore and start again."],
      ["The sail pulls you forward", "Lean against it with your body. If it gets too much, let the sail out with your back hand. The sail opens and the pressure is gone."],
      ["Pulling with your back", "Use your legs and your body weight to pull up the sail. Your back stays straight."],
      ["Small board, big sail, strong wind", "All three make the start harder than it needs to be. Rent beginner equipment first and wait for a day with light wind."],
    ],
    extra: [
      {
        id: "wind",
        after: "steps",
        heading: "What is the best wind speed for beginners?",
        texts: [
          "The ideal wind is force 1 to 3 on the Beaufort scale, so up to about 10 knots (12 mph or 19 km/h). Check the gusts in the forecast too, because they are stronger than the average.",
          "On the shore, leaves and flags help you judge the wind. If you see a lot of waves with white tops, it is too windy for your first sessions.",
        ],
        table: {
          head: ["Beaufort", "Knots", "mph (km/h)", "What you see"],
          rows: [
            ["1", "1 to 3", "1 to 3 (1 to 5)", "Only smoke shows the wind direction"],
            ["2", "4 to 6", "4 to 7 (6 to 11)", "You feel the wind on your face, leaves rustle"],
            ["3", "7 to 10", "8 to 12 (12 to 19)", "Leaves and small twigs keep moving, light flags stretch out"],
            ["4", "11 to 16", "13 to 18 (20 to 28)", "Dust and loose paper blow about, small branches move"],
          ],
          note: "Force 4 is for later. By the end of a beginner course you should be in control of your equipment in force 1 to 4, says the German school association VDWS.",
        },
      },
      {
        id: "how-long",
        after: "mistakes",
        heading: "How long does it take to learn windsurfing?",
        texts: [
          "For the basics, schools and associations plan for a course of about 6 to 14 hours. How fast you learn depends on the wind, the equipment and how often you get on the water.",
        ],
        points: [
          ["Your first metres", "According to the German school association VDWS, you can often do this after an hour at a school, if the wind is light and the water is flat."],
          ["Starting, steering and getting back", "That is the goal of a beginner course. With the RYA in Britain it takes 8 to 10 hours, while VDWS plans 12 to 14. It can be shorter too: in Gunten on Lake Thun, Switzerland, the basic course takes 6 hours. You will find more Swiss schools under [windsurfing spots in Switzerland](/windsurfing/spots-schweiz)."],
          ["Harness and footstraps", "This takes more patience. The managing director of VDWS talks about 20 to 30 hours, and some people need much longer."],
        ],
      },
    ],
    kitHeading: "What equipment do you need?",
    kitIntro: "On a course you get everything you need. I would only buy once you know you will stick with it.",
    kit: [
      ["Board", "Big and stable. The rule of thumb: your weight in kilos plus 100 gives the smallest volume in litres. At 70 kg (154 lb) that is 170 litres. A daggerboard that folds away is useful."],
      ["Sail", "Light and small, about 3 to 5 square metres for adults. When you buy your own later, use the [sail size chart by weight](/windsurfing/sail-size)."],
      ["Clothing", "A [wetsuit of the right thickness](/windsurfing/wetsuit) protects you from cold and scrapes. Shoes help on a stony bottom."],
      ["Protection", "A buoyancy aid that meets the standard EN ISO 12402-5. In Switzerland an impact vest without this standard does not count as a buoyancy aid. A helmet makes sense, because the mast can fall on you."],
    ],
    safetyHeading: "Safety, and the rules in Switzerland",
    safety: [
      ["Never in offshore wind", "Wind that blows away from the shore carries you out. Even a light wind then pushes you out faster than you can paddle back, although the water looks calm from the beach. For your first sessions it should blow towards the shore, straight on or at an angle."],
      ["When you fall", "Hold on to the boom with one hand and straighten your arm. That keeps the mast from landing on your head."],
      ["Stay with your board", "It keeps you afloat, so never swim off without it. In light wind, lay the sail on the back of the board, lie on your front and paddle back. In strong wind, stay on the board and leave the sail in the water. It slows you down like an anchor."],
      ["Signal for help", "Kneel on the board and stretch both arms out to the sides. Keep them straight and raise and lower them slowly, again and again, until someone sees you. It is an international signal."],
      ["Thunderstorms and storm warnings", "If a thunderstorm is coming, get ashore at once. On many Swiss lakes, flashing orange lights warn you too: about 40 times a minute means strong wind, about 90 times a storm. As a beginner, go back to shore straight away in both cases. But don't rely on the lights alone, because thunderstorms sometimes come without a warning."],
      ["Buoyancy aid", "More than 300 metres from shore and on rivers you must have one with you in Switzerland. It needs at least 50 newtons of buoyancy (EN ISO 12402-5). On Lake Constance this applies right from the shore. It is best to always wear one."],
      ["Name and address on the board", "In Switzerland both must be clearly visible on it. Add your mobile number too, so that nobody searches for you when you are already safe on land."],
      ["No-go areas", "Nature reserves, many bathing areas and marked channels are off limits. You will find closures on several lakes under [windsurfing spots in Switzerland](/windsurfing/spots-schweiz). Still ask locally where you are allowed to launch."],
      ["In an emergency", "Call 144 for an ambulance in Switzerland, or 112 anywhere in Europe."],
    ],
    safetyNote: "This page is only a guide. It does not replace a course at a water sports school.",
    raceHeading: "Where to go next",
    race: [
      "Once you can start and tack, [planing](/windsurfing/planing), the harness and the footstraps come next. After that you can also try windfoiling, one of the [foiling sports](/foiling). It uses the same kind of sail, but the board flies.",
      "That is how I ended up in iQFOiL. In the video I explain why a windsurf board with a foil flies above the water at all.",
    ],
    raceLink: "How to windfoil",
    faqHeading: "Frequently asked questions",
    faq: [
      { q: "Is windsurfing hard to learn?", a: "The start is easier than many people think, as long as the board and the wind are right. Balance and a feeling for the sail take the most practice.", structured: true },
      { q: "Can you teach yourself to windsurf?", a: "It is possible, but a windsurfing school is easier and faster. If you try it without a course, go with someone who already windsurfs well, use a big board and stay where you can stand.", structured: true },
      { q: "Is windsurfing dangerous?", a: "In light wind and at the right spot it is a fairly safe sport. Hold on to the boom when you fall, so that the mast doesn't land on your head, and always stay with your board.", structured: true },
      { q: "Can you learn to windsurf at 50?", a: "Yes. The German school association VDWS says that anyone from 7 to 70 can learn it, as long as they can swim well. Start with light equipment in light wind.", structured: true },
      { q: "At what age can you start windsurfing?", a: "I was seven. More important than age is that a child can swim well and has a small, light sail.", structured: false },
      { q: "Where is the best place to learn windsurfing?", a: "Somewhere with flat water, a large area where you can stand, and a light wind that blows towards the shore. If you drift off, you simply walk back. VDWS and the RYA both have a school search on their websites.", structured: true },
      { q: "Where can I learn windsurfing in Switzerland?", a: "On many lakes. There are windsurfing schools in Flüelen on Lake Uri, in Murten, in Nottwil on Lake Sempach, in Gunten on Lake Thun and in Sils Maria in the Engadin, for example. In Sils Maria the wind blows away from the shore, so as a beginner only go out there with the school. The Swiss school association SWAV shows more schools on a map, such as in Davos and Lenzerheide. Most courses run in summer.", structured: true },
      { q: "Do I have to wear a life jacket in Switzerland?", a: "More than 300 metres from shore and on rivers you must have at least a 50 newton buoyancy aid with you. On Lake Constance this applies right from the shore. It is best to always wear one. Other border lakes may have their own rules.", structured: true },
      { q: "What is the most important rule in windsurfing?", a: "For beginners it is this one: never go out when the wind blows away from the shore. It carries you out faster than you can paddle back. On Swiss lakes you also give way to all other vessels, and scheduled passenger boats always have priority.", structured: true },
      { q: "Is windsurfing an Olympic sport?", a: "Yes. The Olympic class is called iQFOiL and is raced on foils.", structured: true },
    ],
    moreHeading: "More to read",
    sources: [
      { label: "The sheet start (surf Magazin)", href: SOURCE_START.en },
      { label: "Heading up and bearing away (surf Magazin)", href: SOURCE_STEER.en },
      { label: "The basic tack (surf Magazin)", href: SOURCE_TACK.en },
      { label: "Questions and answers for beginners (surf Magazin)", href: SOURCE_FAQ.en },
      { label: "What to do in an emergency (surf Magazin)", href: SOURCE_EMERGENCY.en },
      { label: "Interview with VDWS managing director Dirk Muschenich (surf Magazin)", href: SOURCE_INTERVIEW.en },
      { label: "Windsurfing beginner course (VDWS, in German)", href: SOURCE_VDWS },
      { label: "Start Windsurfing course (RYA)", href: SOURCE_RYA },
      { label: "Basic course in Gunten on Lake Thun (Badhuus, in German)", href: SOURCE_GUNTEN },
      { label: "Map of Swiss windsurfing schools (SWAV, in German)", href: SOURCE_SWAV },
      { label: "Kitesurfing and windsurfing compared (IKSURF)", href: SOURCE_KITE },
      { label: "Beaufort scale in knots, mph and km/h (Royal Meteorological Society)", href: SOURCE_BEAUFORT.en },
      { label: "Windsurfing handbook (ASVZ, PDF in German)", href: SOURCE_ASVZ },
      { label: "Storm warnings on Swiss lakes (MeteoSwiss, in German)", href: SOURCE_STORM },
      { label: "Inland navigation ordinance, Art. 16, 44, 58, 134 and 134a (Swiss government, in German)", href: SOURCE_BSV },
      { label: "Lake Constance navigation rules, Art. 13.20 (Swiss government, in German)", href: SOURCE_BSO },
    ],
    updated: "Last updated on",
  },
};
