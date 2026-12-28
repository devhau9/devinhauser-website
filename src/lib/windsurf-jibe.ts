import type { Lang } from "./i18n";
import type { ParawingText } from "./parawing";

/**
 * Windsurf-Halse (seit 25.12.2026): Texte und Daten für Route, Sitemap und
 * Tests. Bewusst nur mit `import type`: Die Tests laden diese Datei direkt.
 *
 * QUELLEN (alle gelesen am 25.12.2026, erneut am 28.12.2026, surf Magazin,
 * Manuel Vogel):
 *   Ablauf der Schnellen Halse, 5 bis 12
 *   Knoten, Gewicht + 70 Liter, Fehler      «Die perfekte Halse», 26.12.2022
 *   Basishalse, 2 bis 3 Beaufort            «Die Basis-Halse», 12.03.2023
 *   Powerhalse, 4 bis 6 Beaufort, Fehler    «So lernst du die Powerhalse», 31.08.2023
 *   Tempo vor der Kurve auf dem Foil        Devins Video «How to Foil Jibe»
 *
 * NICHT BEHAUPTET: wie Devin selbst die Halse mit Finne fährt [FEHLT NOCH].
 * Sein Video zeigt die Halse auf dem Foil, das steht so auf der Seite.
 */
export const WINDSURF_JIBE_PATH = "/windsurfing/jibe";
export const WINDSURF_JIBE_PUBLISHED = "2026-12-25";
export const WINDSURF_JIBE_UPDATED = "2026-12-28";

const DE = "https://www.surf-magazin.de/windsurfen/how-to/fahrtechnik/";
const EN = "https://www.surf-magazin.de/en/windsurfing/how-to/driving-technique/";

export const WINDSURF_JIBE_TEXT: Record<Lang, ParawingText> = {
  de: {
    title: "Windsurf-Halse lernen: Schritte und Fehler",
    description:
      "Halse beim Windsurfen lernen: sechs einfache Schritte für Anfänger, der Unterschied zur Wende, häufige Fehler und der Weg zur Powerhalse.",
    name: "Windsurf-Halse lernen",
    heading: "HALSE LERNEN BEIM WINDSURFEN",
    lead: "Für die Halse kippst du das Segel nach vorn, bis das Board vom Wind weg dreht. Zeigt es genau mit dem Wind, wechselst du die Füsse. Erst wenn du fast ganz herum bist, lässt du das Segel auf die neue Seite umschlagen. Üb das zuerst bei wenig Wind auf einem grossen Board.",
    about:
      "Ich bin Devin Hauser und fahre iQFOiL, die olympische Windsurf-Klasse auf dem Foil. Hier findest du die Halse Schritt für Schritt. Mein Video weiter unten zeigt sie auf dem Foil.",
    whatHeading: "Halse oder Wende: Was ist der Unterschied?",
    what: [
      "Beides sind Drehungen um 180 Grad. Bei der Wende drehst du durch den Wind, bei der Halse vom Wind weg. In der Mitte der Halse kommt der Wind genau von hinten.",
      "Mit der Wende kommst du gegen den Wind voran. Mit der Halse verlierst du Höhe, du landest also weiter in Windrichtung. Lern zuerst das [Lenken mit dem Segel](/windsurfing) und die [Wende](/windsurfing/tack), dann die Halse.",
    ],
    compareHeading: "Welche Halse zuerst?",
    compare: [
      ["Basishalse", "Du lässt das Segel genau vor dem Wind über den Bug schwenken. Das ist die einfachste Variante für grosse Boards und wenig Wind."],
      ["Schnelle Halse", "Du behältst beide Hände am Gabelbaum und lässt das Segel erst am Schluss umschlagen. So hast du immer etwas zum Festhalten, auch bei kleinen Wellen."],
      ["Powerhalse", "Du fährst sie im [Gleiten](/windsurfing/planing) und lenkst mit den Füssen über die Kante. Der Schluss ist fast gleich wie bei der Schnellen Halse."],
    ],
    stepsHeading: "Die Halse in 6 Schritten",
    stepsIntro: "Das ist die Schnelle Halse. Willst du es noch einfacher, lass das Segel schon nach Schritt 4 über den Bug schwenken. Das ist dann die Basishalse.",
    steps: [
      ["Schwung holen und schauen", "Nimm Fahrt auf und prüf, ob auf der Seite frei ist, zu der der Wind weht. Schieb die hintere Hand am Gabelbaum etwas nach hinten und setz den hinteren Fuss zurück."],
      ["Segel nach vorn kippen", "Kipp das Segel am Körper vorbei nach vorn. Der Mast geht Richtung Wasser, das Ende des Gabelbaums zeigt nach oben. Das Board dreht vom Wind weg."],
      ["Dichthalten und zurücklehnen", "Jetzt zieht das Segel stärker. Halte es mit der hinteren Hand dicht und verlagere dein Gewicht aufs hintere Bein. Das Board wird schneller."],
      ["Füsse wechseln", "Lässt der Zug nach, fährst du genau mit dem Wind. Das ist dein Zeichen: Zieh den vorderen Fuss nach hinten, Ferse an Ferse, und stell den anderen nach vorn."],
      ["Weiterdrehen", "Neig den Mast zur Aussenseite der Kurve. Das Segel steht jetzt noch verkehrt herum, und das Board dreht in die neue Richtung weiter."],
      ["Segel umschlagen lassen", "Bist du fast ganz herum, schieb die vordere Hand zum Mast und lass die hintere los. Zieh das Segel nah zum Körper und greif überkreuz auf die neue Seite."],
    ],
    mistakesHeading: "Häufige Fehler bei der Halse",
    mistakes: [
      ["Das Board dreht nicht", "Dein Segel ist zu offen. Schieb die hintere Hand weiter zurück und halte dicht, während du das Segel nach vorn kippst."],
      ["Es zieht dich nach vorn", "Der Zug steigt beim Drehen, das ist normal. Mach vorher einen grossen Schritt zurück und lehn den Oberkörper nach hinten."],
      ["Das Segel fällt am Schluss ins Wasser", "Es ist zu weit weg von dir. Schieb die vordere Hand zuerst zum Mast und zieh das Segel nah an den Körper, bis der Mast aufrecht steht."],
      ["Du lässt das Segel zu früh umschlagen", "Das Board hat erst halb gedreht, wird wacklig und das Heck sinkt ein. Dreh zuerst mit dem Segel fertig."],
      ["Der Bogen wird riesig", "Setz das hintere Bein weiter zurück und belaste das Heck. Das Board dreht dann viel enger."],
    ],
    kitHeading: "Material und Wind zum Üben",
    kitIntro: "Warte nicht auf viel Wind. Die meisten Teile der Halse lernst du bei wenig Wind schneller.",
    kit: [
      ["Wind", "5 bis 12 Knoten reichen. Am besten ist das Wasser dabei glatt."],
      ["Board", "Möglichst gross, mindestens dein Gewicht in Kilo plus 70 Liter. Ein Schwert oder eine Finne in der Mitte hilft. Je welliger es ist, desto grösser."],
      ["Segel", "Mittelgross und leicht. Segel mit Cambern, also Klammern am Mast, sind zum Lernen schwerer zu bewegen."],
      ["Übung", "Fahr nach dem Fusswechsel absichtlich ein Stück mit verkehrtem Segel weiter. Das hilft dir später auch bei der Powerhalse."],
    ],
    safetyHeading: "Sicher üben",
    safety: [
      ["Freie Seite", "Du drehst in einem grossen Bogen mit dem Wind. Schau vor jeder Halse, ob dort jemand fährt oder schwimmt."],
      ["Rückweg", "Jede Halse bringt dich weiter in Windrichtung. Fahr rechtzeitig wieder gegen den Wind zurück."],
      ["Kopf schützen", "Der Mast kann auf dich fallen. Ein Helm ist beim Lernen sinnvoll."],
    ],
    safetyNote: "Klappt es allein nicht, lohnt sich eine Lektion in einer Windsurfschule. Von aussen sieht man den Fehler meist sofort.",
    raceHeading: "Powerhalse und Foil-Halse",
    race: [
      "Sitzt die Halse bei wenig Wind, kommt die Powerhalse. Ideal sind 4 bis 6 Windstärken, glattes Wasser und ein grosses Freerideboard. Hol zuerst viel Tempo, häng dich aus dem Trapez aus und stell den hinteren Fuss auf die Innenkante. Streck den vorderen Arm, halte hinten dicht und schieb die Knie nach vorn. So zieht dich das Segel in die Kurve. Kommst du vor dem Wind aus dem Gleiten, fahr sie einfach als Schnelle Halse fertig.",
      "Mein Video zeigt die Halse auf dem Foil. Eine Regel ist dieselbe: Ohne Tempo vor der Kurve klappt sie nicht.",
    ],
    raceLink: "Foil-Halse lernen: Video und alle Schritte",
    faqHeading: "Häufige Fragen",
    faq: [
      { q: "Soll ich zuerst die Halse oder die Wende lernen?", a: "Zuerst die Wende. Mit ihr kommst du gegen den Wind zurück. Kannst du sicher lenken und wenden, bist du bereit für die Halse.", structured: true },
      { q: "Wie viel Wind brauche ich, um die Halse zu üben?", a: "5 bis 12 Knoten reichen für den Anfang. Für die Powerhalse sind 4 bis 6 Windstärken ideal, weil du dafür gleiten musst.", structured: true },
      { q: "Wann wechsle ich bei der Halse die Füsse?", a: "Wenn du genau mit dem Wind fährst. Das merkst du daran, dass der Zug im Segel nachlässt.", structured: true },
      { q: "Warum schaffe ich die Powerhalse nicht im Gleiten?", a: "Meist fehlt das Tempo, oder das Segel ist in der Kurve zu offen. Dann kippst du nach hinten und das Board bremst. Halte hinten dicht und lass dich vom Segel nach vorn in die Kurve ziehen.", structured: true },
    ],
    moreHeading: "Weiterlesen",
    sources: [
      { label: "surf Magazin: Die perfekte Halse beim Windsurfen", href: `${DE}fahrtechnik-die-perfekte-halse-beim-windsurfen-so-wird-s-gemacht/` },
      { label: "surf Magazin: Die Basis-Halse", href: `${DE}windsurf-basics-die-basis-halse-beim-windsurfen/` },
      { label: "surf Magazin: So lernst du die Powerhalse", href: `${DE}video-tutorial-so-lernst-du-die-powerhalse-beim-windsurfen/` },
    ],
    updated: "Aktualisiert am",
  },
  en: {
    title: "How to Jibe a Windsurfer: Steps and Mistakes",
    description:
      "Learn the windsurf jibe (gybe) in six simple steps: jibe vs tack, when to change your feet, common mistakes and how to move on to the power jibe.",
    name: "How to jibe a windsurfer",
    heading: "HOW TO JIBE A WINDSURFER",
    lead: "To jibe, tilt the sail forward until the board turns away from the wind. When it points straight downwind, change your feet. Only when you are almost all the way round do you let the sail flip to the new side. Practise it first in light wind on a big board.",
    about:
      "I'm Devin Hauser and I race iQFOiL, the Olympic windsurfing class on a foil. This guide takes you through the jibe step by step. My video further down shows it on a foil.",
    whatHeading: "Jibe vs tack: what is the difference?",
    what: [
      "Both are 180 degree turns. In a tack you turn through the wind, in a jibe (or gybe) you turn away from it. Halfway through a jibe the wind comes from directly behind you.",
      "Tacking takes you upwind. Jibing loses ground, so you end up further downwind. Learn to [steer with the sail](/windsurfing) and to [tack](/windsurfing/tack) first, then the jibe.",
    ],
    compareHeading: "Which jibe should you learn first?",
    compare: [
      ["Basic jibe", "You let the sail swing over the nose while going straight downwind. It is the easiest version for big boards and light wind."],
      ["Fast jibe", "You keep both hands on the boom and let the sail flip only at the very end. You always have something to hold on to, even in small waves."],
      ["Power jibe", "You do it while [planing](/windsurfing/planing) and steer with your feet on the rail. The ending is almost the same as in the fast jibe."],
    ],
    stepsHeading: "The windsurf jibe in 6 steps",
    stepsIntro: "This is the fast jibe. If you want it even simpler, let the sail swing over the nose right after step 4. That is the basic jibe.",
    steps: [
      ["Get moving and look", "Build some speed and check that the water downwind is clear. Slide your back hand a little further back on the boom and move your back foot back too."],
      ["Tilt the sail forward", "Tilt the sail forward past your body. The mast goes towards the water and the end of the boom points up. The board turns away from the wind."],
      ["Sheet in and lean back", "Now the sail pulls harder. Keep it closed with your back hand and shift your weight onto your back leg. The board speeds up."],
      ["Change your feet", "When the pull fades you are heading straight downwind. That is your signal: pull the front foot back, heel to heel, and put the other one forward."],
      ["Keep turning", "Tilt the mast towards the outside of the turn. The sail is still the wrong way round, and the board keeps turning in the new direction."],
      ["Flip the sail", "When you are almost all the way round, slide your front hand to the mast and let go with the back hand. Pull the sail close to your body and cross over to the new side of the boom."],
    ],
    mistakesHeading: "Common jibe mistakes",
    mistakes: [
      ["The board does not turn", "Your sail is too open. Move your back hand further back and keep the sail closed while you tilt it forward."],
      ["You get pulled forward", "The pull grows as you turn, and that is normal. Take a big step back first and lean your upper body back."],
      ["The sail drops into the water at the end", "It is too far away from you. Slide your front hand to the mast first and pull the sail close until the mast is upright."],
      ["You flip the sail too early", "The board has only turned halfway, gets wobbly and the tail sinks. Finish the turn with the sail first."],
      ["The turn is huge", "Move your back leg further back and put weight on the tail. The board then turns much tighter."],
    ],
    kitHeading: "Gear and wind for practising",
    kitIntro: "Don't wait for strong wind. You learn most parts of the jibe faster in light wind.",
    kit: [
      ["Wind", "5 to 12 knots is enough. Flat water makes it easiest."],
      ["Board", "As big as possible, at least your weight in kilos plus 70 litres. A daggerboard or centre fin helps. The choppier it is, the bigger the board."],
      ["Sail", "Medium sized and light. Sails with cams, the clips on the mast, are harder to handle while you are learning."],
      ["Drill", "After the foot change, keep sailing for a while with the sail the wrong way round. It will help you with the power jibe later."],
    ],
    safetyHeading: "Practise safely",
    safety: [
      ["Clear water", "You turn in a wide arc with the wind. Before every jibe, check that nobody is sailing or swimming there."],
      ["The way back", "Every jibe takes you further downwind. Start working your way back upwind in good time."],
      ["Protect your head", "The mast can fall on you. A helmet makes sense while you are learning."],
    ],
    safetyNote: "If you get stuck, a lesson at a windsurf school is worth it. From the outside the mistake is usually easy to see.",
    raceHeading: "Power jibe and foil jibe",
    race: [
      "Once the jibe works in light wind, the power jibe is next. Force 4 to 6, flat water and a big freeride board are ideal. Build a lot of speed first, unhook from the harness and put your back foot on the inside rail. Straighten your front arm, keep the sail closed with your back hand and push your knees forward, so the sail pulls you into the turn. If you stop planing halfway, just finish it as a fast jibe.",
      "My video shows the jibe on a foil. One rule is the same: without speed before the turn, it won't work.",
    ],
    raceLink: "How to foil jibe: video and all the steps",
    faqHeading: "Common questions",
    faq: [
      { q: "Should I learn to tack or jibe first?", a: "Learn to tack first. It gets you back upwind. Once you can steer and tack safely, you are ready for the jibe.", structured: true },
      { q: "How much wind do I need to practise jibing?", a: "5 to 12 knots is enough to start. For the power jibe, force 4 to 6 is ideal, because you need to be planing.", structured: true },
      { q: "When do I change my feet in a windsurf jibe?", a: "When you are heading straight downwind. You can feel it because the pull in the sail fades.", structured: true },
      { q: "Why do I stop planing in the power jibe?", a: "Usually you start too slowly or the sail is too open in the turn. You then fall back and the board slows down. Keep the sail closed and let it pull you forward into the turn.", structured: true },
    ],
    moreHeading: "Read more",
    sources: [
      { label: "surf Magazin: The perfect jibe when windsurfing", href: `${EN}riding-technique-the-perfect-jibe-when-windsurfing-here-s-how-to-do-it/` },
      { label: "surf Magazin: The basic jibe", href: `${EN}windsurfing-basics-the-basic-jibe-for-windsurfing/` },
      { label: "surf Magazin: How to learn the power jibe", href: `${EN}riding-technique-how-to-learn-the-power-jibe-when-windsurfing/` },
    ],
    updated: "Updated on",
  },
};
