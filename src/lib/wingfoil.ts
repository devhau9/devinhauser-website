import type { GuideSection, Pair } from "./guide";
import type { Lang } from "./i18n";
import type { FaqItem } from "./pumpfoil";

/**
 * Wingfoil-Lernseite (seit 23.12.2026): Texte und Daten für Route, Sitemap
 * und Tests. Bewusst nur mit `import type`: Die Tests laden diese Datei direkt.
 *
 * QUELLEN (alle gelesen am 28.12.2026):
 *   Häufige Fehler, Wind zum Lernen     surf Magazin, Ratgeber
 *   Lerndauer                           Northern Kites (Schule), Slingshot und
 *                                       SROKA (Hersteller), RYA
 *   Vergleich mit Kiten                 Northern Kites
 *   Vergleich mit Windsurfen, Wind,     RYA, «Winging»
 *   SUP mit Mittelfinne
 *   Höhe laufen                         SROKA
 *   Toeside                             Tonic Mag
 *   Grössen in `kit`, Board-Frage       src/lib/wingfoil-size.ts, Quellen dort
 *   Prallschutzweste ohne Zulassung     surf Magazin, 23.06.2023
 *   Schwimmhilfe                        BSV Art. 134 Abs. 4bis und Art. 134a. Sie
 *                                       nennt nur das Segelbrett, nicht den Wing.
 *                                       Am Bodensee: Bodensee-Schifffahrts-
 *                                       Ordnung Art. 13.20 Abs. 5
 *   Selber beibringen, Helm             Studie, Open Access J Sports Med 2023.
 *                                       Sie zeigt NICHT, dass ein Helm schützt.
 *   X-15: Material je Kategorie         Klassenregeln, Änderungen ab 1.1.2026
 *   Wingfoil statt Kite, Frist          World Sailing, 23.11.2026, und Sail-World
 *   bis Ende Mai 2027                   301998 (Kurzadresse, im langen Pfad steht
 *                                       das Jahr künftiger Spiele)
 *   Kurse in der Schweiz                Websites der sechs Schulen, verlinkt auf
 *                                       /wingfoil/spots-schweiz
 *
 * Grössen, Liter und Knoten stehen nur in `kit` und in den Fragen zu Wind und
 * Board. So prüft es auch tests/wingfoil.test.ts.
 * Über Devin steht hier nur, was auf der Website bereits steht.
 *
 * NACHFÜHREN: Olympia-Frage nach dem Entscheid von World Sailing (bis Ende Mai
 * 2027). NICHT BEHAUPTET: eigene Lektionen, Preise, Qualifikation, Resultate.
 */
export const WINGFOIL_PATH = "/wingfoil";
export const WINGFOIL_PUBLISHED = "2026-12-23";
export const WINGFOIL_UPDATED = "2026-12-28";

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
  sources: { label: string; href: string }[];
  updated: string;
};

const SOURCE_MISTAKES = {
  de: "https://www.surf-magazin.de/wingsurfen/how-to/fahrtechnik/die-5-haeufigsten-fehler-beim-wingsurfen-lernen/",
  en: "https://www.surf-magazin.de/en/wingsurfing/how-to/tutorials/wingfoil-start-these-are-the-most-common-mistakes-when-learning-to-wingsurf/",
};
const SOURCE_NORTHERN_KITES = "https://www.northernkites.co.uk/blogs/blog/how-long-does-it-take-to-learn-to-wing-foil";
const SOURCE_SLINGSHOT = "https://slingshotsports.com/blogs/news/a-beginner-s-guide-to-wing-foiling";
const SOURCE_SROKA_LEARN = "https://srokacompany.com/en/blogs/news/how-to-learn-wing-foiling";
const SOURCE_SROKA_UPWIND = "https://srokacompany.com/en/blogs/news/3-tips-for-going-upwind-on-a-wing-foil";
const SOURCE_RYA = "https://www.rya.org.uk/get-started/boardsports/winging-what-is-it-and-how-do-i-get-started/";
const SOURCE_TOESIDE = "https://www.tonicmag.com/technique/wing-foil/riding-toe-side/";
const SOURCE_VEST =
  "https://www.surf-magazin.de/wingsurfen/how-to/tipps-und-tricks/zubehoer-prallschutzwesten-sicherheit-und-kaelteschutz-fuer-wassersportler/";
const SOURCE_BSV = "https://www.fedlex.admin.ch/eli/cc/1979/337_337_337/de";
const SOURCE_BSO = "https://www.fedlex.admin.ch/eli/cc/1976/1338_1338_1338/de";
const SOURCE_STUDY = "https://pmc.ncbi.nlm.nih.gov/articles/PMC10617402/";
const SOURCE_X15 = "https://media.sailing.org/sailing/wp-content/uploads/2025/12/24165908/X-15_CRC_2026-01-01-1.pdf";
const SOURCE_COUNCIL = "https://www.sailing.org/2026/11/23/world-sailing-council-unanimously-approves-new-para-classification-rules/";
const SOURCE_KITE = "https://www.sail-world.com/news/301998/";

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
      ["Windfoil", "Das Segel ist mit einem Mast am Board befestigt, wie beim Windsurfen. iQFOiL ist die olympische Klasse davon. Was besser zu dir passt, steht im [Vergleich Wingfoil oder Windfoil](/wingfoil-windfoil)."],
      ["Pumpfoil", "Kein Wing, kein Segel, kein Wind. Das Tempo kommt allein aus deinen Beinen: Du drückst das Board im Rhythmus nach unten und lässt es wieder steigen. Das heisst Pumpen. So [lernst du Pumpfoil](/pumpfoil)."],
    ],
    stepsHeading: "Wingfoil lernen in 5 Schritten",
    stepsIntro: "Geh erst zum nächsten Schritt, wenn der vorherige sicher klappt.",
    steps: [
      ["Den Wing an Land kennenlernen", "Halte den Wing über dem Kopf und spüre, wann er zieht und wann er neutral weht. Übe auch, ihn umzudrehen, wenn er auf dem Rücken liegt."],
      ["Auf ein grosses Board ohne Foil", "Ein breites SUP- oder Windsurfboard kippt kaum. Starte auf den Knien, steh dann auf und fahre in beide Richtungen, bis du sicher zum Ausgangspunkt zurückkommst."],
      ["Auf das Foilboard wechseln", "Nimm am Anfang ein Board mit viel Volumen und einen grossen Frontflügel. Fahre zuerst bewusst ohne abzuheben, damit du das neue Gleichgewicht spürst."],
      ["Die ersten kurzen Flüge", "Baue Tempo auf und belaste den hinteren Fuss nur leicht. Sobald das Board steigt, bringst du das Gewicht wieder nach vorn. Kurz und flach fliegen reicht."],
      ["Länger fliegen, dann halsen", "Halte zuerst eine ruhige Flughöhe auf gerader Strecke. Danach kommen Kurven und [Halsen](/wingfoil/jibe), am Anfang ruhig noch mit dem Board auf dem Wasser."],
    ],
    extra: [
      {
        id: "learning-time",
        after: "steps",
        heading: "Wie lange dauert es, Wingfoil zu lernen?",
        texts: [
          "Rechne mit etwa drei bis zehn Sessions bis zu den ersten kurzen Flügen. Das sind Erfahrungswerte, kein Versprechen.",
        ],
        table: {
          head: ["Was du kannst", "Richtwert", "Quelle"],
          rows: [
            ["Hin und zurück fahren, noch ohne zu fliegen", "1 bis 4 Sessions", "Northern Kites, Slingshot"],
            ["Erste kurze Flüge", "3 bis 10 Sessions", "Northern Kites, Slingshot, SROKA"],
            ["Länger auf dem Foil bleiben", "6 bis 15 Sessions", "Northern Kites, Slingshot"],
            ["Sicher schräg gegen den Wind fahren und halsen", "fast eine Saison", "Northern Kites"],
          ],
          note: "Northern Kites ist eine britische Schule, Slingshot und SROKA sind Hersteller. SROKA rechnet mit zwei Stunden pro Session. Der britische Segelverband RYA nennt rund vier Stunden, bis du ohne Foil hin und zurück kommst.",
        },
        points: [
          ["Was es schneller macht", "Glattes Wasser, gleichmässiger Wind, ein grosses Board mit grossem Frontflügel und wenig Pause zwischen den Sessions. Wer schon windsurft, kitet oder surft, kommt meistens schneller voran."],
        ],
      },
      {
        id: "upwind-toeside",
        after: "safety",
        heading: "Nach den ersten Flügen: Höhe laufen und Toeside",
        texts: ["Fliegst du sicher geradeaus, lernst du als Nächstes, gegen den Wind zurück zum Start zu kommen. Das nennt man Höhe laufen."],
        points: [
          ["So läufst du Höhe", "Drück auf die Fersen, bis das Board leicht gegen den Wind kippt. Stell den hinteren Fuss näher zur Mitte und halte die Hände auf Schulterhöhe. Bleib aufrecht und nimm die Schultern leicht zurück."],
          ["Nicht zu steil gegen den Wind", "Sonst wirst du langsam, bis das Board aufsetzt. Dreh ein wenig vom Wind weg und hol zuerst wieder Tempo."],
          ["Im Zickzack zurück", "Genau gegen den Wind fährt kein Board. Fahr schräg gegen ihn und wechsle mit einer Halse oder einer [Wingfoil-Wende](/wingfoil/tack) die Seite. So gewinnst du Stück für Stück Höhe."],
          ["Toeside fahren", "Nach einer Halse ohne Fusswechsel stehst du andersherum und steuerst über die Fussballen. Geh in die Knie und drück sie nach vorn, statt auf den Zehenspitzen zu balancieren."],
          ["Nicht in der Hüfte einknicken", "Sonst rutscht dein Gewicht auf die Fersen, und du verlierst Gleichgewicht und Zug. Bleib aufrecht, richte den Wing zuerst nach vorn und zieh erst danach die hintere Hand heran, damit du mehr Zug bekommst."],
        ],
      },
    ],
    mistakesHeading: "Häufige Fehler",
    mistakes: [
      ["Die Übungen an Land auslassen", "Wer den Wing erst auf dem Wasser kennenlernt, kämpft mit allem gleichzeitig."],
      ["Zu kleines Board", "Es wackelt, geht unter und treibt ab. Mehr Volumen bringt am Anfang mehr Fahrzeit."],
      ["Falscher Spot", "Unruhiges Wasser macht das Aufstehen schwer. Ablandiger Wind treibt dich vom Ufer weg."],
      ["Zu viel Druck auf dem hinteren Fuss", "Das Board schiesst hoch, das Foil kommt an die Oberfläche und verliert den Auftrieb."],
      ["Blick aufs Board", "Schau nach vorn, dorthin, wo du hinfahren willst. So hältst du das Gleichgewicht und die Richtung leichter."],
      ["Wing und Foil zu nah beieinander", "Die Flügel des Foils können das Tuch beschädigen. Trage den Wing auf der Seite, die vom Wind abgewandt ist, und das Board auf der anderen."],
    ],
    kitHeading: "Ausrüstung für den Einstieg",
    kitIntro: "Das sind Richtwerte für den Anfang. Deine eigenen bekommst du im Grössenratgeber: Der Rechner fragt nach Gewicht, Spot und Erfahrung, und die Quellen stehen auch dort. Miete oder teste das Material, bevor du kaufst.",
    kit: [
      ["Wing", "Auf dem See passen mit 60 bis 74 kg etwa 5 bis 5,5 m². Mit 75 bis 94 kg sind es 5,5 bis 6,5 m². An der Küste weht meist mehr Wind. Dort genügen je nach Gewicht 4,5 bis 5,5 m²."],
      ["Board", "Lieber zu gross als zu klein. Wiegst du 80 kg und machst zum ersten Mal Wassersport, nimm 150 bis 160 Liter, am besten gemietet. Kannst du schon einen anderen Wassersport, genügen 120 bis 130 Liter."],
      ["Foil", "Ein grosser Frontflügel trägt schon bei wenig Tempo und verzeiht mehr. Mit 70 bis 84 kg passen 1500 bis 1700 cm²."],
      ["Schutz", "Helm, Prallschutzweste und je nach Wasser ein Neoprenanzug. Die meisten Prallschutzwesten sind nicht als Schwimmweste zugelassen. Brauchst du eine Schwimmhilfe, achte auf die Norm EN ISO 12402-5. Eine Leash sichert das Board, eine zweite den Wing."],
    ],
    safetyHeading: "Sicherheit",
    safety: [
      ["Wind prüfen", "Am besten weht er dem Ufer entlang oder schräg darauf zu. Bei ablandigem Wind oder Gewitter bleibst du an Land."],
      ["Genug Wassertiefe", "Das Foil darf den Grund nie berühren."],
      ["Abstand halten", "Zu Schwimmenden, Booten und anderen auf dem Wasser. Die Flügel sind hart und haben scharfe Kanten."],
      ["Weg vom Foil fallen", "Lass dich flach ins Wasser fallen und schütze den Kopf."],
      ["Regeln am See", "Sie sind je nach See und Gemeinde anders. Frag darum vor dem ersten Mal nach, wo du starten darfst. Für Segelbretter, also Windsurfboards, gilt in der Schweiz: Weiter als 300 Meter vom Ufer und auf Flüssen musst du eine genormte Schwimmhilfe dabeihaben. Auf dem Bodensee gilt das schon ab dem Ufer. Die Verordnung des Bundes nennt den Wing nicht, halte dich trotzdem daran. Sechs Orte findest du bei den [Wingfoil-Spots in der Schweiz](/wingfoil/spots-schweiz)."],
      ["Im Notfall", "Sanitätsnotruf 144, allgemeiner Notruf 112."],
    ],
    safetyNote: "Diese Seite ist eine Orientierung. Sie ersetzt keinen Kurs bei einer Wassersportschule.",
    raceHeading: "Wingfoil Racing",
    race: [
      "Im Rennen fahren alle denselben Kurs um Bojen. Start, Tempo, Taktik und saubere Manöver entscheiden. In der X-15-Klasse ist das Material für jede Kategorie vorgeschrieben: ein Einheitsboard, ein Foil mit mehreren erlaubten Frontflügeln und festgelegte Wing-Grössen.",
      "Für mich ist Wingfoil Racing eine wertvolle Ergänzung zum iQFOiL-Training. Olympisch ist Wingfoil noch nicht.",
    ],
    raceLink: "X-15 Wingfoil-Racing erklärt",
    faqHeading: "Häufige Fragen",
    faq: [
      { q: "Ist Wingfoilen schwer zu lernen?", a: "Den Wing hast du schnell im Griff. Schwierig ist das Foil, weil es auf jede kleine Gewichtsverlagerung reagiert. Übst du beides getrennt, auf glattem Wasser und mit einem grossen Board, geht es deutlich leichter.", structured: true },
      { q: "Kann man sich Wingfoilen selber beibringen?", a: "Ja, am ehesten, wenn du schon windsurfst oder kitest. In einer Umfrage unter 415 Wingfoilern hatten es 85 Prozent allein oder mit Freunden gelernt. Fast alle kannten aber schon einen anderen Surfsport. Ohne diese Erfahrung nimm besser einen Kurs. Dort lernst du auch, wie du richtig fällst, und das Material ist dabei.", structured: true },
      { q: "Brauche ich Erfahrung im Windsurfen oder Kitesurfen?", a: "Nein. Sie hilft dir, ist aber keine Bedingung. Sicher schwimmen musst du können.", structured: true },
      { q: "Wo kann ich in der Schweiz Wingfoilen lernen?", a: "Kurse gibt es zum Beispiel in Silvaplana, in Flüelen am Urnersee, am Alpnachersee, in Murten, in Nottwil am Sempachersee und in Gunten am Thunersee. In Murten, Nottwil und Gunten beginnst du ohne Foil, das macht den Einstieg einfacher.", structured: true },
      { q: "Wie viel Wind brauche ich zum Lernen?", a: "Ohne Foil reichen laut dem britischen Segelverband RYA schon 5 Knoten, für die ersten Flüge nennt er 10 bis 15. Das surf Magazin rät zum Lernen allgemein zu 8 bis 15 Knoten. Wichtig ist, dass der Wind gleichmässig weht und das Wasser glatt ist.", structured: true },
      { q: "Welches Board passt für Anfänger?", a: "Eines, das dich auch im Stand trägt. Kannst du schon einen anderen Wassersport, rechne dein Gewicht in Kilo plus 40 bis 50 Liter. Ganz ohne Erfahrung sind es plus 70 bis 80 Liter, so ein grosses Board mietest du am besten. Für die ersten Versuche ohne Foil geht auch ein breites SUP, am besten mit einer Mittelfinne gegen das Abtreiben.", structured: true },
      { q: "Ist Wingfoil leichter als Windsurfen?", a: "Der Anfang ist für viele leichter: Der Wing wiegt wenig, und du musst kein Segel aus dem Wasser ziehen. Mit dem Foil wird es anspruchsvoller, weil du dann auch das Fliegen lernst. Bei sehr wenig Wind kann der Wing sogar mühsamer sein als ein Segel, weil du ihn fast ohne Zug über dem Kopf halten musst.", structured: true },
      { q: "Wingfoil oder Kitesurfen: Was lernt man schneller?", a: "Die ersten Meter gehen mit dem Wing schneller, oft schon in der ersten Session. Beim Kiten lernst du zuerst, den Schirm zu steuern. Bis du mit dem Wing auf dem Foil fliegst, dauert es aber länger, als bis du auf einem normalen Kiteboard fährst. Laut der britischen Schule Northern Kites bist du nach einer Saison bei beidem etwa gleich weit.", structured: true },
      { q: "Was ist der Unterschied zwischen Wingfoil und Wingsurfen?", a: "Wingsurfen ist der Oberbegriff für das Fahren mit dem Wing, auch auf einem Board ohne Foil. Beim Wingfoilen ist ein Foil unter dem Board. Oft werden beide Wörter für dasselbe benutzt.", structured: true },
      { q: "Warum trägt man beim Wingfoilen einen Helm?", a: "Board und Foil sind hart, und am Anfang fällst du oft. In einer Umfrage unter 415 Wingfoilern kam gut die Hälfte der Verletzungen vom Kontakt mit dem eigenen Material. Am häufigsten traf es Füsse und Unterschenkel. Verletzungen am Kopf waren selten, darunter aber zwei Brüche und eine Gehirnerschütterung. Dass ein Helm davor schützt, konnte die Studie nicht zeigen. Die Autoren empfehlen ihn trotzdem.", structured: true },
      { q: "Ist Wingfoil olympisch?", a: "Nein, noch nicht. Die olympische Windsurfklasse ist iQFOiL. Im November 2026 lehnte der Rat des Weltverbands World Sailing den Vorschlag ab, die Kite-Wettbewerbe für spätere Spiele durch Wingfoil zu ersetzen. Endgültig ist das noch nicht: Ein neuer Entscheid soll bis Ende Mai 2027 fallen.", structured: true },
    ],
    moreHeading: "Weiter zum Thema",
    sources: [
      { label: "Die häufigsten Fehler beim Wingsurfen lernen (surf Magazin)", href: SOURCE_MISTAKES.de },
      { label: "Wie lange dauert es, Wingfoilen zu lernen? (Schule Northern Kites, Englisch)", href: SOURCE_NORTHERN_KITES },
      { label: "Wingfoil für Einsteiger (Hersteller Slingshot, Englisch)", href: SOURCE_SLINGSHOT },
      { label: "Wingfoilen lernen (Hersteller SROKA, Englisch)", href: SOURCE_SROKA_LEARN },
      { label: "Der Einstieg ins Wingsurfen und Wingfoilen (RYA, Englisch)", href: SOURCE_RYA },
      { label: "Höhe laufen mit dem Wingfoil (Hersteller SROKA, Englisch)", href: SOURCE_SROKA_UPWIND },
      { label: "Toeside fahren (Tonic Mag, Englisch)", href: SOURCE_TOESIDE },
      { label: "Prallschutzwesten: Schutz und Auftrieb (surf Magazin)", href: SOURCE_VEST },
      { label: "Binnenschifffahrtsverordnung, Art. 134 und 134a (Bund)", href: SOURCE_BSV },
      { label: "Bodensee-Schifffahrts-Ordnung, Art. 13.20 (Bund)", href: SOURCE_BSO },
      { label: "Studie zu Verletzungen beim Wingfoilen (Open Access Journal of Sports Medicine, Englisch)", href: SOURCE_STUDY },
      { label: "Klassenregeln der X-15, Änderungen ab 1.1.2026 (World Sailing, PDF, Englisch)", href: SOURCE_X15 },
      { label: "Beschlüsse des Rats, November 2026 (World Sailing, Englisch)", href: SOURCE_COUNCIL },
      { label: "Rat lehnt Wingfoil statt Kite ab (Sail-World, Englisch)", href: SOURCE_KITE },
    ],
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
      ["Windfoil", "The sail is attached to the board with a mast, as in windsurfing. iQFOiL is the Olympic windfoil class. To see which one suits you, read [wingfoil vs windfoil](/wingfoil-windfoil)."],
      ["Pump foil", "No wing, no sail, no wind. All the speed comes from your legs: you press the board down and let it rise again in a steady rhythm. This is called pumping. Here is how to [learn to pump foil](/pumpfoil)."],
    ],
    stepsHeading: "Learn to wingfoil in 5 steps",
    stepsIntro: "Only move on once you can do the previous step reliably.",
    steps: [
      ["Get to know the wing on land", "Hold the wing above your head and feel when it pulls and when it flies neutral. Also practise turning it over when it is lying on its back."],
      ["Use a big board without a foil", "A wide SUP or windsurf board hardly tips. Start on your knees, then stand up and ride in both directions until you can reliably get back to where you started."],
      ["Move to a foil board", "Choose a board with plenty of volume and a large front wing. Ride it without lifting off at first, so you can feel the new balance."],
      ["Take your first short flights", "Build up speed and put only a little weight on your back foot. As soon as the board rises, bring your weight forward again. Short and low is enough."],
      ["Fly longer, then jibe", "First hold a steady height in a straight line. Turns and [jibes](/wingfoil/jibe) come after that, and it is fine to do them with the board on the water to begin with."],
    ],
    extra: [
      {
        id: "learning-time",
        after: "steps",
        heading: "How long does it take to learn wing foiling?",
        texts: [
          "Expect about three to ten sessions before your first short flights. These are rules of thumb, not a promise.",
        ],
        table: {
          head: ["What you can do", "Rough figure", "Source"],
          rows: [
            ["Ride back and forth, not flying yet", "1 to 4 sessions", "Northern Kites, Slingshot"],
            ["First short flights", "3 to 10 sessions", "Northern Kites, Slingshot, SROKA"],
            ["Stay on the foil for longer", "6 to 15 sessions", "Northern Kites, Slingshot"],
            ["Ride upwind and jibe with confidence", "most of a season", "Northern Kites"],
          ],
          note: "Northern Kites is a British school, while Slingshot and SROKA are brands. SROKA counts two hours per session. The RYA, the British sailing association, says around four hours until you can ride there and back without a foil.",
        },
        points: [
          ["What speeds it up", "Flat water, steady wind, a big board with a large front wing and short gaps between sessions. If you already windsurf, kitesurf or surf, you will usually progress faster."],
        ],
      },
      {
        id: "upwind-toeside",
        after: "safety",
        heading: "After your first flights: riding upwind and toeside",
        texts: ["Once you can fly in a straight line, the next thing to learn is getting back to where you started, against the wind. This is called riding upwind."],
        points: [
          ["How to ride upwind", "Press on your heels until the board tilts slightly towards the wind. Move your back foot closer to the centre and keep your hands at shoulder height. Stay upright, with your shoulders slightly back."],
          ["Don't aim too close to the wind", "Otherwise you slow down until the board touches down. Turn away from the wind a little and get your speed back first."],
          ["Zigzag back", "No board rides straight into the wind. Ride at an angle to it, then change sides with a jibe or a [wing foil tack](/wingfoil/tack). You gain ground bit by bit."],
          ["Riding toeside", "After a jibe without a foot switch you stand the other way round and steer with the balls of your feet. Bend your knees and ankles forward instead of balancing on tiptoe."],
          ["Don't bend at the waist", "Otherwise your weight slides onto your heels, and you lose your balance and the pull. Stay upright and point the wing forward first. Only then pull your back hand in for more power."],
        ],
      },
    ],
    mistakesHeading: "Common mistakes",
    mistakes: [
      ["Skipping the practice on land", "If your first time with a wing is on the water, you have to deal with everything at once."],
      ["A board that is too small", "It wobbles, sinks and drifts. More volume gives you more riding time at the start."],
      ["The wrong spot", "Choppy water makes it hard to stand up. Offshore wind pushes you away from land."],
      ["Too much pressure on the back foot", "The board shoots up, the foil reaches the surface and loses its lift."],
      ["Looking at the board", "Look ahead to where you want to go. It helps your balance and your direction."],
      ["Wing and foil too close together", "The foil can damage the canopy. Carry the wing on your downwind side and the board on the other."],
    ],
    kitHeading: "Equipment to start with",
    kitIntro: "These are rough figures to start with. For your own, use the size guide: its calculator asks for your weight, your spot and your experience, and the sources are listed there too. Rent or test the equipment before you buy.",
    kit: [
      ["Wing", "On a lake, take about 5 to 5.5 m² at 60 to 74 kg (132 to 163 lb). At 75 to 94 kg (165 to 207 lb), take 5.5 to 6.5 m². The coast usually has more wind. There, 4.5 to 5.5 m² is enough, depending on your weight."],
      ["Board", "Too big is better than too small. If you weigh 80 kg (176 lb) and are new to water sports, take a board of 150 to 160 litres, ideally rented. If you already do another water sport, 120 to 130 litres is enough."],
      ["Foil", "A large front wing lifts at low speed and forgives more. At 70 to 84 kg (154 to 185 lb), 1500 to 1700 cm² fits well."],
      ["Protection", "A helmet, an impact vest and, depending on the water, a wetsuit. Most impact vests are not approved as life jackets. If you need a buoyancy aid, look for the standard EN ISO 12402-5. One leash secures the board, a second one the wing."],
    ],
    safetyHeading: "Safety",
    safety: [
      ["Check the wind", "Ideally it blows along the shore or at an angle towards it. In offshore wind or thunderstorms, stay on land."],
      ["Enough water depth", "The foil must never touch the bottom."],
      ["Keep your distance", "From swimmers, boats and other riders. The foil's wings are hard and have sharp edges."],
      ["Fall away from the foil", "Fall flat into the water and protect your head."],
      ["Know the local rules", "They differ from place to place, so ask where you are allowed to launch before your first session. In Switzerland, windsurfers must carry an approved buoyancy aid more than 300 metres from shore and on rivers. On Lake Constance this applies right from the shore. The federal navigation rules do not mention wings, but follow the same rule anyway. My guide to [wingfoil spots in Switzerland](/wingfoil/spots-schweiz) covers six places."],
      ["In an emergency", "Call 144 for an ambulance in Switzerland, or 112 anywhere in Europe."],
    ],
    safetyNote: "This page is only a guide. It does not replace a course at a water sports school.",
    raceHeading: "Wingfoil racing",
    race: [
      "In a race everyone sails the same course around marks. Starts, speed, tactics and clean manoeuvres decide it. In the X-15 class the equipment is fixed for each division: a one-design board, a foil with several permitted front wings, and set wing sizes.",
      "For me, wingfoil racing is a valuable addition to my iQFOiL training. Wingfoiling is not Olympic yet.",
    ],
    raceLink: "X-15 wingfoil racing explained",
    faqHeading: "Frequently asked questions",
    faq: [
      { q: "How difficult is wing foiling?", a: "You soon get the hang of the wing. The foil is the hard part, because it reacts to every small shift of your weight. If you practise the two separately, on flat water and with a big board, it gets a lot easier.", structured: true },
      { q: "Can you teach yourself to wingfoil?", a: "Yes, especially if you already windsurf or kitesurf. In a survey of 415 wingfoilers, 85 percent had learned on their own or with friends. Almost all of them already knew another surf sport, though. Without that experience, take a course. You also learn how to fall properly, and the equipment is included.", structured: true },
      { q: "Do I need windsurfing or kitesurfing experience?", a: "No. It helps, but it is not a requirement. You do need to be a confident swimmer.", structured: true },
      { q: "Where can I learn to wingfoil in Switzerland?", a: "There are lessons in Silvaplana, in Flüelen on Lake Uri, on Lake Alpnach, in Murten, in Nottwil on Lake Sempach and in Gunten on Lake Thun, for example. In Murten, Nottwil and Gunten you start without a foil, which makes the first steps easier.", structured: true },
      { q: "How much wind do I need to learn?", a: "Without a foil, 5 knots is enough, according to the RYA, the British sailing association. For your first flights it says 10 to 15. The German surf Magazin recommends 8 to 15 knots for learning in general. What matters is that the wind is steady and the water is flat.", structured: true },
      { q: "Which board is right for beginners?", a: "One that carries you even when you stand still. If you already do another water sport, take your weight in kilos plus 40 to 50 litres. With no experience at all, make it plus 70 to 80 litres, and rent a board that big. For your first attempts without a foil, a wide SUP works too, ideally with a centre fin to stop you drifting.", structured: true },
      { q: "Is wingfoiling easier than windsurfing?", a: "The start is easier for many people: the wing is light, and there is no sail to pull out of the water. With the foil it gets harder, because you also have to learn to fly. In very light wind a wing can even be more tiring than a sail, because you hold it above your head with hardly any pull.", structured: true },
      { q: "Wingfoiling or kitesurfing: which is quicker to learn?", a: "The first metres come quicker with a wing, often in your first session. In kitesurfing you first learn to control the kite. On the other hand, getting up on the foil takes longer than learning to ride a normal kiteboard. According to Northern Kites, a British school, the two are about even after one season.", structured: true },
      { q: "What is the difference between wingfoiling and wingsurfing?", a: "Wingsurfing covers all riding with a wing, including on a board without a foil. In wingfoiling there is a foil under the board. The two words are often used for the same thing.", structured: true },
      { q: "Why wear a helmet for wingfoiling?", a: "The board and the foil are hard, and you fall a lot at the start. In a survey of 415 wingfoilers, just over half of the injuries came from contact with the rider's own equipment. Feet and lower legs were hit most often. Head injuries were rare, but they included two fractures and one concussion. The study could not show that a helmet prevents them. The authors still recommend wearing one.", structured: true },
      { q: "Is wingfoiling an Olympic sport?", a: "No, not yet. The Olympic windsurfing class is iQFOiL. In November 2026 the Council of World Sailing, the sport's world governing body, rejected a proposal to replace the kite events with wingfoiling for later Games. That is not final yet: a new decision is due by the end of May 2027.", structured: true },
    ],
    moreHeading: "More on foiling",
    sources: [
      { label: "The most common mistakes when learning to wingfoil (surf Magazin)", href: SOURCE_MISTAKES.en },
      { label: "How long does it take to learn to wing foil? (Northern Kites, a school)", href: SOURCE_NORTHERN_KITES },
      { label: "A beginner's guide to wing foiling (Slingshot, a manufacturer)", href: SOURCE_SLINGSHOT },
      { label: "How to learn wing foiling (SROKA, a manufacturer)", href: SOURCE_SROKA_LEARN },
      { label: "How to get started in winging (RYA)", href: SOURCE_RYA },
      { label: "Going upwind on a wing foil (SROKA, a manufacturer)", href: SOURCE_SROKA_UPWIND },
      { label: "Riding toeside (Tonic Mag)", href: SOURCE_TOESIDE },
      { label: "Impact vests: protection and buoyancy (surf Magazin, in German)", href: SOURCE_VEST },
      { label: "Inland navigation ordinance, Art. 134 and 134a (Swiss government, German)", href: SOURCE_BSV },
      { label: "Lake Constance navigation rules, Art. 13.20 (Swiss government, German)", href: SOURCE_BSO },
      { label: "Study on sports injuries while wingfoiling (Open Access Journal of Sports Medicine)", href: SOURCE_STUDY },
      { label: "X-15 class rules, changes from 1 January 2026 (World Sailing, PDF)", href: SOURCE_X15 },
      { label: "Council decisions, November 2026 (World Sailing)", href: SOURCE_COUNCIL },
      { label: "Council rejects wingfoiling instead of kiting (Sail-World)", href: SOURCE_KITE },
    ],
    updated: "Last updated on",
  },
};
