import type { Lang } from "./i18n";
import type { ParawingText } from "./parawing";

/**
 * Gleiten beim Windsurfen (seit 26.12.2026): Texte und Daten für Route,
 * Sitemap und Tests. Bewusst nur mit `import type`: Die Tests laden diese
 * Datei direkt.
 *
 * QUELLEN (alle gelesen am 26.12.2026, erneut am 28.12.2026, surf Magazin):
 *   Gewicht + 60, Gabelbaum beim Fahren auf
 *   Schulterhöhe, an Land höher,
 *   3-Bein-Prinzip, Pumpen mit dem Körper    «Gleiten: alle Tipps», Manuel Vogel
 *   Ablauf in 3 Phasen, Segeltrimm,
 *   + 60–70 bzw. + 40–50 Liter               «Wiedereinsteiger-Serie»
 *   Schritt in die Schlaufen                 «So kommt ihr sicher in die Fussschlaufen»
 *   Fächeln statt Pumpen                     Vincent Langer, «Früher ins Gleiten»,
 *                                            05.09.2026: «25-facher Deutscher Meister»
 *   Longboard gleitet mit Schwert oben       «Alle Board-Gruppen erklärt»
 *   Ab 4 Beaufort, 11 Knoten                 wie auf /windsurfing/sail-size
 *
 * NICHT BEHAUPTET: ab welchem Wind Devin selbst gleitet [FEHLT NOCH].
 */
export const PLANING_PATH = "/windsurfing/planing";
export const PLANING_PUBLISHED = "2026-12-26";
export const PLANING_UPDATED = "2026-12-30";

const DE = "https://www.surf-magazin.de/windsurfen/how-to/";
const EN = "https://www.surf-magazin.de/en/windsurfing/how-to/";

export const PLANING_TEXT: Record<Lang, ParawingText> = {
  de: {
    title: "Windsurfen: So kommst du ins Gleiten",
    description:
      "Ins Gleiten kommen beim Windsurfen: ab wie viel Knoten es geht, sechs Schritte bis in die Fussschlaufen, häufige Fehler und das richtige Material.",
    name: "Gleiten beim Windsurfen",
    heading: "INS GLEITEN KOMMEN BEIM WINDSURFEN",
    lead: "Mit einer Finne beginnt das Gleiten für die meisten bei etwa 11 Knoten Wind. Fahr leicht vom Wind weg, häng dich ins Trapez und bring dein Gewicht über den Mastfuss nach vorn. In die Fussschlaufen gehst du erst, wenn das Board wirklich gleitet.",
    about:
      "Ich bin Devin Hauser und fahre iQFOiL, die olympische Windsurf-Klasse auf dem Foil. Hier findest du, wie du mit einem normalen Board ins Gleiten kommst. Am Schluss erkläre ich, was auf dem Foil anders ist.",
    whatHeading: "Was heisst Gleiten?",
    what: [
      "Fährst du langsam, schiebt dein Board eine Welle vor sich her. Wirst du schnell genug, kommt es über diese Welle und rutscht oben auf dem Wasser. Das ist Gleiten.",
      "Der schwierigste Moment ist der Übergang. Bist du einmal im Gleiten, bremst das Wasser weniger und dein Fahrtwind hilft mit. Darum bleibst du oft auch dann im Gleiten, wenn der Wind wieder etwas nachlässt.",
    ],
    compareHeading: "Ab wie viel Wind gleitest du?",
    compare: [
      ["Unter 11 Knoten", "Mit einer Finne reicht es meist nicht. Der Tag ist ideal, um Wende, Halse und Pumpen zu üben."],
      ["Ab etwa 11 Knoten", "Das sind 4 Windstärken. Mit einem grossen Board und einem [grossen Segel](/windsurfing/sail-size) geht es für die meisten los."],
      ["Mit einem Foil", "Auf dem [Windfoil](/windfoil) brauchst du weniger Wind, weil das Foil das Board schon bei wenig Tempo aus dem Wasser hebt."],
    ],
    stepsHeading: "Gleiten in 6 Schritten",
    stepsIntro: "Halte das Board die ganze Zeit flach auf dem Wasser. Das ist wichtiger als Kraft.",
    steps: [
      ["Leicht vom Wind weg fahren", "Quer zum Wind und ein wenig davon weg bist du am schnellsten. Dort ist die Chance am grössten."],
      ["Einhaken und nach vorn schauen", "Häng dich ins Trapez. Dreh den Oberkörper und den vorderen Fuss in Fahrtrichtung. Der vordere Fuss steht zwischen Mastfuss und Schlaufen."],
      ["Gewicht auf den Mastfuss bringen", "Lehn dich leicht nach vorn und lass dein Gewicht im Trapez hängen. So drückst du über den Mast auf das vordere Board. Der Mast ist jetzt dein drittes Bein."],
      ["Warten, bis das Board gleitet", "Streck das vordere Bein und schieb das Board nach vorn. Geh noch nicht in die Schlaufen, auch wenn es schneller wird."],
      ["Vorderer Fuss in die Schlaufe", "Zieh ihn mit der Ferse zur Schlaufe und spür sie, statt hinunterzuschauen. Dann schlüpfst du mit einem Schritt hinein. Das Gewicht bleibt im Trapez."],
      ["Hinterer Fuss in die Schlaufe", "Erst wenn du ruhig gleitest. Schieb den Fuss von der Seite vor die Schlaufe und dreh ihn mit dem grossen Zeh voran hinein."],
    ],
    mistakesHeading: "Häufige Fehler beim Angleiten",
    mistakes: [
      ["Das Board dreht in den Wind", "Der häufigste Fehler: Beim Schritt in die Schlaufe steht dein ganzes Gewicht auf dem hinteren Bein. Das Heck sinkt ein und bremst. Häng mehr Gewicht ins Trapez."],
      ["Du gehst zu früh in die Schlaufen", "Dann stirbt das Gleiten, bevor es richtig beginnt. Am Anfang reicht auch nur der vordere Fuss."],
      ["Der vordere Fuss steht quer", "So drückt das Segel zur Seite statt nach vorn, und du treibst ab. Dreh den Fuss nach vorn."],
      ["Das Segel ist zu flach gezogen", "Zieh zuerst unten am Mast kräftig, hinten am Gabelbaum nur mässig. Das Segel darf den Gabelbaum fast berühren."],
      ["Du drückst das Board nach unten", "Wer beim Pumpen stark in die Knie geht, drückt das Board ins Wasser. Halte die Beine ruhig."],
    ],
    kitHeading: "Material, das dir hilft",
    kitIntro: "Beim Gleitenlernen macht das Material viel aus. Es muss nicht neu sein, nur passend.",
    kit: [
      ["Board", "Ein Freerideboard mit mindestens deinem Gewicht in Kilo plus 60 Liter. Kannst du den [Wasserstart](/windsurfing/water-start) sicher, reichen 40 bis 50 Liter mehr als dein Gewicht."],
      ["Fussschlaufen", "Weit vorne und innen montieren und eher gross einstellen, damit du leicht hinein- und herauskommst."],
      ["Gabelbaum", "Beim Fahren ist Schulterhöhe ideal. Stell ihn an Land höher ein, denn im Gleiten stehst du weiter hinten und aussen. Dazu längere Trapeztampen, damit dein Gewicht nach unten zieht."],
      ["Segel", "Freeridesegel ohne Camber, also ohne Klammern am Mast. Sie sind leichter zu pumpen und zu drehen."],
      ["Finne", "Eine etwas längere Finne hilft beim Angleiten. Welche zu Segel und Board passt, zeigt der [Finnenrechner](/windsurfing/fin-size)."],
    ],
    safetyHeading: "Sicher schnell werden",
    safety: [
      ["Schleudersturz", "Bei viel Wind kann dich das Segel nach vorn reissen. Dreh leicht zum Wind, bevor du den hinteren Fuss in die Schlaufe setzt. Dann ist das Risiko viel kleiner."],
      ["Helm und Weste", "Trag beides, denn im Gleiten fällst du schneller und härter."],
      ["Freie Bahn", "Du brauchst mehr Platz als beim Üben mit wenig Wind. Schau früh, wer vor dir fährt oder schwimmt."],
    ],
    safetyNote: "Übe das Gleiten dort, wo der Wind zum Ufer oder dem Ufer entlang weht. So kommst du auch zurück, wenn der Wind nachlässt.",
    raceHeading: "Pumpen, Fächeln und Foilen",
    race: [
      "Fehlt nur wenig Wind, kannst du nachhelfen. Beim Pumpen ziehst du das Segel kräftig zu dir und lässt es langsamer zurück. Beim Fächeln bleibst du im Trapez und bewegst vor allem die hintere Hand schnell hin und her. Die Fachleute sind sich nicht einig: Manuel Vogel vom surf Magazin rät zum Pumpen mit dem ganzen Körper. Der vielfache Deutsche Meister Vincent Langer findet Fächeln für die meisten besser, weil es weniger Kraft braucht.",
      "Auf dem Foil geht es nicht ums Gleiten, sondern ums Abheben. Mein Video zeigt, wie das bei wenig Wind klappt.",
    ],
    raceLink: "Bei wenig Wind aufs Foil: Video und Schritte",
    faqHeading: "Häufige Fragen",
    faq: [
      { q: "Ab wie viel Knoten kommt man beim Windsurfen ins Gleiten?", a: "Mit Finne für die meisten ab etwa 11 Knoten, das sind 4 Windstärken. Es hängt auch von deinem Gewicht, dem Segel und dem Board ab.", structured: true },
      { q: "Warum dreht mein Board beim Angleiten in den Wind?", a: "Meist steht zu viel Gewicht auf dem hinteren Bein. Das Heck sinkt ein, und das Board dreht. Häng dein Gewicht ins Trapez und lehn dich leicht nach vorn.", structured: true },
      { q: "Kann ein Board mit Schwert gleiten?", a: "Ja, wenn du das Schwert einklappst. Longboards sind aber vor allem bei wenig Wind stark.", structured: true },
      { q: "Wann gehe ich in die Fussschlaufen?", a: "Erst wenn das Board ruhig gleitet. Zuerst kommt der vordere Fuss, danach der hintere.", structured: true },
    ],
    moreHeading: "Weiterlesen",
    sources: [
      { label: "surf Magazin: Gleiten, alle Tipps für den ersten Gleitrausch", href: `${DE}fahrtechnik/fahrtechnik-gleiten-alle-tipps-fuer-den-ersten-gleitrausch-auf-dem-shortboard/` },
      { label: "surf Magazin: Gleiten, Trapez und Schlaufen für Wiedereinsteiger", href: `${DE}fahrtechnik/wiedereinsteiger-serie-gleiten-trapez-und-surfen-in-den-schlaufen/` },
      { label: "surf Magazin: So kommt ihr sicher in die Fussschlaufen", href: `${DE}fahrtechnik/fahrtechnik-so-kommt-ihr-sicher-in-die-fussschlaufen/` },
      { label: "surf Magazin: Früher ins Gleiten mit Vincent Langer", href: `${DE}fahrtechnik/fahrtechnik-so-kommt-ihr-frueher-ins-gleiten-tipps-and-tricks-von-vincent-langer/` },
      { label: "surf Magazin: Alle Board-Gruppen erklärt", href: `${DE}tipps-und-tricks/kaufberatung-and-basics-welches-brett-zum-windsurfen-alle-board-gruppen-erklaert/` },
    ],
    updated: "Aktualisiert am",
  },
  en: {
    title: "How to Plane on a Windsurf Board: 6 Steps",
    description:
      "How to get planing on a windsurf board: how much wind you need, six steps into the footstraps, the most common mistakes and the gear that helps.",
    name: "How to plane on a windsurf board",
    heading: "HOW TO PLANE ON A WINDSURF BOARD",
    lead: "With a fin, most people start planing in about 11 knots of wind. Turn slightly away from the wind, hang in the harness and bring your weight forward through the mast base. Only step into the footstraps once the board is really planing.",
    about:
      "I'm Devin Hauser and I race iQFOiL, the Olympic windsurfing class on a foil. This guide shows you how to get planing on a normal board. At the end I explain what is different on a foil.",
    whatHeading: "What does planing mean?",
    what: [
      "When you sail slowly, your board pushes a wave in front of it. Once you are fast enough, it climbs over that wave and skims across the top of the water. That is planing.",
      "The hardest part is the moment in between. Once you are planing, the water slows you down less and the wind from your own speed helps. That is why you often keep planing even when the wind drops a little.",
    ],
    compareHeading: "How much wind do you need to plane?",
    compare: [
      ["Below 11 knots", "With a fin that is usually not enough. It is an ideal day to practise tacks, jibes and pumping."],
      ["From about 11 knots", "That is force 4. With a big board and a [big sail](/windsurfing/sail-size), this is where it starts for most people."],
      ["On a foil", "You need less wind on a [windfoil](/windfoil), because the foil lifts the board out of the water at low speed."],
    ],
    stepsHeading: "Planing in 6 steps",
    stepsIntro: "Keep the board flat on the water the whole time. That matters more than strength.",
    steps: [
      ["Turn slightly away from the wind", "You are fastest when you sail across the wind and a little away from it. That gives you the best chance."],
      ["Hook in and look forward", "Hang in the harness. Turn your upper body and your front foot towards where you are going. The front foot goes between the mast base and the straps."],
      ["Put weight on the mast base", "Lean forward a little and let your weight hang in the harness. This presses the front of the board down through the mast. The mast is now your third leg."],
      ["Wait until the board planes", "Straighten your front leg and push the board forward. Don't go for the straps yet, even if you speed up."],
      ["Front foot into the strap", "Slide it back until your heel touches the strap, and feel for it instead of looking down. Then slip in with one step. Your weight stays in the harness."],
      ["Back foot into the strap", "Only when you are planing steadily. Slide the foot in front of the strap from the side and turn it in, big toe first."],
    ],
    mistakesHeading: "Common planing mistakes",
    mistakes: [
      ["The board turns into the wind", "The most common mistake: when you step into the strap, all your weight is on the back leg. The tail sinks and brakes. Hang more weight in the harness."],
      ["You go for the straps too early", "The board then slows down before it really planes. At the start, just the front foot is fine."],
      ["Your front foot points sideways", "The sail then pushes you sideways instead of forward and you drift. Turn the foot forward."],
      ["The sail is pulled too flat", "First pull hard at the bottom of the mast, then only moderately at the end of the boom. The sail may almost touch the boom."],
      ["You push the board down", "If you bend your knees a lot while pumping, you press the board into the water. Keep your legs quiet."],
    ],
    kitHeading: "Gear that helps you",
    kitIntro: "Gear makes a big difference when you learn to plane. It doesn't have to be new, it just has to fit.",
    kit: [
      ["Board", "A freeride board with at least your weight in kilos plus 60 litres. If you can [water start](/windsurfing/water-start) safely, 40 to 50 litres more than your weight is enough."],
      ["Footstraps", "Mount them far forward and towards the middle, and set them rather large so you get in and out easily."],
      ["Boom", "Shoulder height is ideal while you are sailing. Set it higher on land, because you stand further back and further out when you are planing. Add longer harness lines, so your weight pulls down."],
      ["Sail", "A freeride sail without cams, the clips on the mast. It is easier to pump and to turn."],
      ["Fin", "A slightly longer fin helps you get planing. The [fin size calculator](/windsurfing/fin-size) shows which one suits your sail and board."],
    ],
    safetyHeading: "Get fast safely",
    safety: [
      ["Catapult falls", "In strong wind the sail can throw you forward. Turn slightly towards the wind before you put your back foot in the strap. The risk is then much smaller."],
      ["Helmet and vest", "Wear both, because you fall faster and harder when you are planing."],
      ["Clear water", "You need more room than in light wind. Look early for anyone sailing or swimming ahead of you."],
    ],
    safetyNote: "Practise planing where the wind blows towards or along the shore. Then you will get back even if the wind drops.",
    raceHeading: "Pumping, fanning and foiling",
    race: [
      "If the wind is just a little too light, you can help. To pump, you pull the sail towards you hard and let it go back more slowly. To fan, you stay in the harness and mainly move your back hand quickly to and fro. The experts don't agree: Manuel Vogel from surf Magazin recommends pumping with your whole body. Vincent Langer, who has won many German titles, thinks fanning is better for most people, because it takes less strength.",
      "On a foil it is not about planing but about taking off. My video shows how to do that in light wind.",
    ],
    raceLink: "Getting on foil in light wind: video and steps",
    faqHeading: "Common questions",
    faq: [
      { q: "How many knots do you need to plane on a windsurf board?", a: "With a fin, about 11 knots for most people, which is force 4. It also depends on your weight, your sail and your board.", structured: true },
      { q: "Why does my board turn into the wind when I start planing?", a: "Usually there is too much weight on your back leg. The tail sinks and the board turns. Hang your weight in the harness and lean forward a little.", structured: true },
      { q: "Can a board with a daggerboard plane?", a: "Yes, if you fold the daggerboard up. But longboards are at their best in light wind.", structured: true },
      { q: "When should I step into the footstraps?", a: "Only when the board is planing steadily. The front foot goes first, then the back foot.", structured: true },
    ],
    moreHeading: "Read more",
    sources: [
      { label: "surf Magazin: Tips for your first time planing", href: `${EN}driving-technique/gliding-technique-all-the-tips-for-your-first-glide-on-the-shortboard/` },
      { label: "surf Magazin: Planing, harness and straps for returners", href: `${EN}driving-technique/re-entry-series-gliding-trapeze-and-surfing-in-the-straps/` },
      { label: "surf Magazin: How to get safely into the footstraps", href: `${EN}tutorials/riding-technique-how-to-get-safely-into-the-foot-straps/` },
      { label: "surf Magazin: How to plane earlier with Vincent Langer", href: `${EN}tutorials/riding-technique-how-to-start-gliding-sooner-tips-and-tricks-from-vincent-langer/` },
      { label: "surf Magazin: All board types explained (in German)", href: `${DE}tipps-und-tricks/kaufberatung-and-basics-welches-brett-zum-windsurfen-alle-board-gruppen-erklaert/` },
    ],
    updated: "Updated on",
  },
};
