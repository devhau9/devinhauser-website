import type { Lang } from "./i18n";
import type { ParawingText } from "./parawing";

/**
 * Windsurf-Wende (seit 26.12.2026): Texte und Daten für Route, Sitemap und
 * Tests. Bewusst nur mit `import type`: Die Tests laden diese Datei direkt.
 *
 * QUELLEN (alle gelesen am 26.12.2026, erneut am 28.12.2026, surf Magazin):
 *   Basiswende, 2 bis 3 Beaufort,
 *   Gewicht + 100 Liter, Fehler           «Die Basis-Wende», Manuel Vogel
 *   Schnelle Wende, Schienbein, 2 Schritte,
 *   Wende gegen Halse                     «Die schnelle Wende auf kleinen Boards»
 *   Wende im Gleiten                      «Die schnelle Wende, Schritt für Schritt»
 *   Wende auf dem Foil                    Max Körner, iQFOiL-Fahrtechnik
 *
 * NICHT BEHAUPTET: ob und wie Devin selbst die Foil-Wende fährt [FEHLT NOCH].
 */
export const WINDSURF_TACK_PATH = "/windsurfing/tack";
export const WINDSURF_TACK_PUBLISHED = "2026-12-26";
export const WINDSURF_TACK_UPDATED = "2026-12-28";

const DE = "https://www.surf-magazin.de/windsurfen/how-to/fahrtechnik/";
const EN = "https://www.surf-magazin.de/en/windsurfing/how-to/";

export const WINDSURF_TACK_TEXT: Record<Lang, ParawingText> = {
  de: {
    title: "Windsurf-Wende lernen: Schritte und Fehler",
    description:
      "Wende beim Windsurfen lernen: sechs einfache Schritte für Anfänger, der richtige Moment für den Seitenwechsel, häufige Fehler und die Foil-Wende.",
    name: "Windsurf-Wende lernen",
    heading: "WENDE LERNEN BEIM WINDSURFEN",
    lead: "Für die Wende kippst du das Segel nach hinten, bis das Board gegen den Wind dreht. Berührt die Unterkante des Segels dein hinteres Schienbein, gehst du mit zwei schnellen Schritten vorn um den Mast. Dann kippst du das Segel nach vorn und fährst in die andere Richtung weiter.",
    about:
      "Ich bin Devin Hauser und fahre iQFOiL, die olympische Windsurf-Klasse auf dem Foil. Hier findest du die Wende Schritt für Schritt, vom ersten Versuch auf dem grossen Board bis zur Wende im Flug.",
    whatHeading: "Was ist eine Wende?",
    what: [
      "Bei der Wende drehst du um 180 Grad durch den Wind. In der Mitte zeigt die Spitze des Boards genau dorthin, wo der Wind herkommt.",
      "Der grosse Vorteil: Du treibst nicht ab, sondern gewinnst ein paar Meter gegen den Wind. Bei der [Halse](/windsurfing/jibe) verlierst du dagegen schnell 20 Meter. Darum lernst du die Wende im Kurs meist zuerst.",
    ],
    compareHeading: "Welche Wende zuerst?",
    compare: [
      ["Basiswende", "Das Board bleibt im Wind fast stehen. Du schwenkst das Segel über das Heck und gehst mit vielen kleinen Schritten um den Mast. Ideal für die ersten Versuche."],
      ["Schnelle Wende", "Du wechselst mit nur zwei Schritten auf die andere Seite und fährst sofort weiter. Diese Technik behältst du, solange du windsurfst."],
      ["Wende im Gleiten", "Du lenkst mit den Füssen über die Kante und wechselst die Seite, solange das Board noch [gleitet](/windsurfing/planing). So trägt dich auch ein kleines Board."],
    ],
    stepsHeading: "Die Wende in 6 Schritten",
    stepsIntro: "Das ist die Schnelle Wende bei wenig Wind. Fehlt dir noch die Sicherheit, mach bei Schritt 4 ruhig mehrere kleine Schritte.",
    steps: [
      ["Schwung holen", "Nimm Fahrt auf und schieb die hintere Hand am Gabelbaum etwas nach vorn Richtung Mast."],
      ["Segel nach hinten kippen", "Kipp das Segel am Körper vorbei nach hinten, bis das Ende des Gabelbaums zum Wasser zeigt. Das Board dreht zum Wind. Stell den vorderen Fuss vor den Mast."],
      ["Warten, bis das Segel dein Schienbein berührt", "Lass die Arme lang und zieh das Segel hinten übers Heck. Berührt die Unterkante dein hinteres Schienbein, hat das Board weit genug gedreht."],
      ["Mit zwei Schritten um den Mast", "Zieh den hinteren Fuss nach vorn, Ferse an Ferse. Stell den anderen Fuss sofort auf der neuen Seite nach hinten. Die Hände wechseln gleichzeitig."],
      ["Segel nach vorn und dicht", "Schieb den Mast Richtung Bug und zieh mit der hinteren Hand kräftig dicht. Jetzt dreht das Board vom Wind weg."],
      ["Losfahren", "Sobald das Board Fahrt aufnimmt, gehst du mit beiden Füssen hinter den Mast in deine normale Position."],
    ],
    mistakesHeading: "Häufige Fehler bei der Wende",
    mistakes: [
      ["Du hast keinen Platz zum Wechseln", "Deine Arme sind angezogen, und der Mast steht zu aufrecht. Streck die Arme, bis du um den Mast herum bist."],
      ["Der Wind drückt von der falschen Seite ins Segel", "Du hast zu früh gewechselt, und das Board steht noch nicht im Wind. Warte auf die Berührung am Schienbein."],
      ["Das Segel schlägt nach dem Wechsel zurück", "Es ist zu offen. Greif am Gabelbaum breiter und zieh mit der hinteren Hand kräftig dicht."],
      ["Die Spitze taucht unter", "Du stehst zu lange vor dem Mast. Stell den zweiten Fuss sofort wieder nach hinten."],
      ["Du fällst nach hinten ins Wasser", "Auch hier fehlt meist Platz. Halte das Segel weit nach hinten geneigt und bleib mit den Füssen nah am Mast."],
    ],
    kitHeading: "Material und Wind zum Üben",
    kitIntro: "Die Wende übst du am besten bei wenig Wind. Warte also nicht am Strand auf mehr.",
    kit: [
      ["Wind", "2 bis 3 Windstärken und glattes Wasser."],
      ["Board", "Gross und kippstabil. Als Faustregel gilt dein Gewicht in Kilo plus 100 Liter. Ein Schwert hilft dir, nicht abzutreiben."],
      ["Segel", "Mittelgross und nicht zu schwer."],
      ["Übung an Land", "Geh die zwei Schritte zuerst im Sand oder auf der Wiese durch, bis du nicht mehr hinschauen musst."],
    ],
    safetyHeading: "Sicher üben",
    safety: [
      ["Freie Fahrt", "Schau vor jeder Wende auf die Seite, zu der du drehst, und hinter dich. Andere rechnen nicht damit, dass du bremst."],
      ["Kopf schützen", "Beim Wechsel stehst du direkt neben dem Mast. Ein Helm ist beim Lernen sinnvoll."],
      ["Rückweg", "Übe die Wende, bevor du weit hinausfährst. Sie bringt dich gegen den Wind zurück."],
    ],
    safetyNote: "Kommst du allein nicht weiter, hilft eine Lektion in einer Windsurfschule. Von aussen sieht man sofort, ob du zu früh wechselst.",
    raceHeading: "Die Wende auf dem Foil",
    race: [
      "Im iQFOiL ist die Wende ein Schlüsselmanöver. Wer sie durchfliegt, behält mehr Tempo und gewinnt mehr Höhe. 2021 zeigte Harry Joyner aus Australien in einem Video eine Wende, die ganz auf dem Foil blieb. Im Rennen bleibt sie ein Risiko: Ein Sturz kostet viel mehr Zeit als ein kurzes Aufsetzen.",
      "So beschreibt es Max Körner, der auch iQFOiL fährt: Mit viel Tempo gegen den Wind fahren, das Board über die Kante in den Wind drehen und das Segel hinten ablegen, damit genug Gewicht auf dem Foil bleibt. Dann schnell um den Mast, nach hinten gehen und wieder vom Wind weg drehen. Er sagt auch, dass es sehr viele Stunden Training braucht.",
    ],
    raceLink: "Windfoil lernen: So kommst du aufs Foil",
    faqHeading: "Häufige Fragen",
    faq: [
      { q: "Was ist der Unterschied zwischen Wende und Halse?", a: "Bei der Wende drehst du durch den Wind und gewinnst etwas Höhe. Bei der Halse drehst du vom Wind weg und verlierst Höhe.", structured: true },
      { q: "Wann wechsle ich bei der Wende die Seite?", a: "Bei wenig Wind erst, wenn die Unterkante des Segels dein hinteres Schienbein berührt. Im Gleiten wechselst du früher, solange das Board noch Tempo hat.", structured: true },
      { q: "Kann ich die Wende bei wenig Wind üben?", a: "Ja, das ist sogar am besten. 2 bis 3 Windstärken und ein grosses Board reichen.", structured: true },
      { q: "Warum gelingt die Wende auf einem kleinen Board nicht?", a: "Ein kleines Board sinkt ein, wenn es stehen bleibt. Darum wechselst du dort die Seite, solange es noch gleitet, und machst nur zwei schnelle Schritte.", structured: true },
    ],
    moreHeading: "Weiterlesen",
    sources: [
      { label: "surf Magazin: Die Basis-Wende", href: `${DE}windsurf-basics-die-basis-wende-beim-windsurfen/` },
      { label: "surf Magazin: Die schnelle Wende auf kleinen Boards", href: `${DE}fahrtechnik-die-schnelle-wende-auf-kleinen-boards/` },
      { label: "surf Magazin: Die schnelle Wende, Schritt für Schritt", href: `${DE}windsurf-basics-die-wende-schritt-fuer-schritt-erklaert/` },
      { label: "surf Magazin: Max Körner erklärt die Foil-Wende", href: `${DE}iqfoil-fahrtechnik-die-schnelle-wende-auf-dem-foil-max-koerner-erklaert-den-schluessel-move/` },
    ],
    updated: "Aktualisiert am",
  },
  en: {
    title: "How to Tack a Windsurfer: Steps and Mistakes",
    description:
      "Learn the windsurf tack in six simple steps: when to change sides, how to move around the mast, common beginner mistakes and the tack on a foil.",
    name: "How to tack a windsurfer",
    heading: "HOW TO TACK A WINDSURFER",
    lead: "To tack, tilt the sail back until the board turns into the wind. When the bottom edge of the sail touches your back shin, take two quick steps around the front of the mast. Then tilt the sail forward and sail away in the other direction.",
    about:
      "I'm Devin Hauser and I race iQFOiL, the Olympic windsurfing class on a foil. This guide takes you through the tack step by step, from your first try on a big board to tacking in the air.",
    whatHeading: "What is a tack?",
    what: [
      "In a tack you turn 180 degrees through the wind. Halfway through, the nose of the board points exactly where the wind comes from.",
      "The big advantage: you don't drift away, you gain a few metres upwind. In a [jibe](/windsurfing/jibe) you quickly lose 20 metres. That is why most courses teach the tack first.",
    ],
    compareHeading: "Which tack should you learn first?",
    compare: [
      ["Basic tack", "The board almost stops, facing the wind. You swing the sail over the tail and walk around the mast in many small steps. Ideal for your first tries."],
      ["Fast tack", "You change sides in just two steps and sail away at once. You will use this technique for the rest of your windsurfing life."],
      ["Planing tack", "You steer with your feet on the rail and change sides while the board is still [planing](/windsurfing/planing). That way even a small board carries you."],
    ],
    stepsHeading: "The windsurf tack in 6 steps",
    stepsIntro: "This is the fast tack in light wind. If you don't feel steady yet, take several small steps in step 4.",
    steps: [
      ["Get moving", "Build some speed and slide your back hand a little forward on the boom, towards the mast."],
      ["Tilt the sail back", "Tilt the sail back past your body until the end of the boom points to the water. The board turns towards the wind. Put your front foot in front of the mast."],
      ["Wait until the sail touches your shin", "Keep your arms long and pull the sail over the tail. When its bottom edge touches your back shin, the board has turned far enough."],
      ["Two steps around the mast", "Bring your back foot forward, heel to heel. Move the other foot back on the new side straight away. Your hands change at the same time."],
      ["Sail forward and closed", "Push the mast towards the nose and pull in hard with your back hand. The board now turns away from the wind."],
      ["Sail away", "As soon as the board picks up speed, move both feet behind the mast into your normal position."],
    ],
    mistakesHeading: "Common tacking mistakes",
    mistakes: [
      ["You have no room to change sides", "Your arms are bent and the mast is too upright. Keep your arms long until you are around the mast."],
      ["The wind hits the wrong side of the sail", "You changed too early and the board is not facing the wind yet. Wait until the sail touches your shin."],
      ["The sail flips back after you change", "It is too open. Take a wider grip on the boom and pull in hard with your back hand."],
      ["The nose goes under", "You stay in front of the mast for too long. Put the second foot back straight away."],
      ["You fall backwards into the water", "Again, there is usually too little room. Keep the sail tilted well back and your feet close to the mast."],
    ],
    kitHeading: "Gear and wind for practising",
    kitIntro: "Light wind is best for learning to tack. So don't sit on the beach waiting for more.",
    kit: [
      ["Wind", "Force 2 to 3 and flat water."],
      ["Board", "Big and stable. As a rule of thumb, take your weight in kilos plus 100 litres. A daggerboard keeps you from drifting."],
      ["Sail", "Medium sized and not too heavy."],
      ["Drill on land", "Walk through the two steps on sand or grass first, until you don't have to look at your feet."],
    ],
    safetyHeading: "Practise safely",
    safety: [
      ["Clear water", "Before every tack, look to the side you are turning to and behind you. Others don't expect you to slow down."],
      ["Protect your head", "You stand right next to the mast when you change sides. A helmet makes sense while you are learning."],
      ["The way back", "Practise tacking before you sail far out. It is what gets you back upwind."],
    ],
    safetyNote: "If you get stuck, a lesson at a windsurf school helps. From the outside it is easy to see if you change sides too early.",
    raceHeading: "Tacking on a foil",
    race: [
      "In iQFOiL the tack is a key move. If you fly all the way through, you keep more speed and gain more ground upwind. In 2021 Harry Joyner from Australia showed a tack on video that stayed on the foil the whole way. In a race it is still a risk: a fall costs far more time than a short touchdown.",
      "Max Körner, who also races iQFOiL, describes it like this: sail upwind with plenty of speed, turn the board into the wind with the rail and lay the sail down at the back, so that enough weight stays on the foil. Then get around the mast quickly, move back and turn away from the wind again. He also says it takes a great many hours of training.",
    ],
    raceLink: "How to windfoil: getting on the foil",
    faqHeading: "Common questions",
    faq: [
      { q: "What is the difference between a tack and a jibe?", a: "In a tack you turn through the wind and gain a little ground upwind. In a jibe you turn away from the wind and lose ground.", structured: true },
      { q: "When do I change sides in a tack?", a: "In light wind, only when the bottom edge of the sail touches your back shin. When planing you change earlier, while the board still has speed.", structured: true },
      { q: "Can I practise tacking in light wind?", a: "Yes, that is actually the best time. Force 2 to 3 and a big board are enough.", structured: true },
      { q: "Why can't I tack on a small board?", a: "A small board sinks when it stops. So you change sides while it is still planing and take only two quick steps.", structured: true },
    ],
    moreHeading: "Read more",
    sources: [
      { label: "surf Magazin: The basic tack", href: `${EN}driving-technique/windsurfing-basics-the-basic-tack-in-windsurfing/` },
      { label: "surf Magazin: The fast tack on small boards", href: `${EN}tutorials/riding-technique-the-fast-tack-on-small-boards/` },
      { label: "surf Magazin: The fast tack step by step (in German)", href: `${DE}windsurf-basics-die-wende-schritt-fuer-schritt-erklaert/` },
      { label: "surf Magazin: Max Körner explains the foil tack", href: `${EN}tutorials/iqfoil-riding-technique-the-fast-tack-on-the-foil-max-koerner-explains-the-key-move/` },
    ],
    updated: "Updated on",
  },
};
