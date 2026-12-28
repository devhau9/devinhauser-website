import type { Lang } from "./i18n";
import type { ParawingText } from "./parawing";

/**
 * Wasserstart beim Windsurfen (seit 26.12.2026): Texte und Daten für Route,
 * Sitemap und Tests. Bewusst nur mit `import type`: Die Tests laden diese
 * Datei direkt.
 *
 * QUELLEN (alle gelesen am 26.12.2026, erneut am 28.12.2026, surf Magazin):
 *   Ablauf, Gewicht + 50 bis 60 Liter        «So gelingt der Wasserstart»
 *   Ausrichten, Gewicht + 30 bis 50 Liter    «Segel und Board ausrichten»
 *   15 bis 25 Knoten, 5 Fehler               «Diese 5 Fehler», Video-Tutorial
 *   4 bis 5 Windstärken, stehtiefes Wasser   «So gelingt dir der Wasserstart»
 *   Beachstart, knietiefes Wasser            «Der Beachstart»
 *   Leichtwind, Griff an Mast und Segel      Lennart Neubauer, Video
 * Dazu die Pflicht zur Schwimmhilfe: BSV Art. 134 Abs. 4bis und Art. 134a auf
 * Fedlex, gelesen am 28.12.2026 (Fassung vom 1.1.2022, noch in Kraft). Auf dem
 * Bodensee gilt sie auch nah am Ufer: Bodensee-Schifffahrts-Ordnung Art. 13.20
 * Abs. 5, gelesen am 28.12.2026 (Fassung vom 1.5.2022).
 *
 * NICHT BEHAUPTET: wie Devin selbst startet [FEHLT NOCH].
 */
export const WATER_START_PATH = "/windsurfing/water-start";
export const WATER_START_PUBLISHED = "2026-12-26";
export const WATER_START_UPDATED = "2026-12-28";

const DE = "https://www.surf-magazin.de/windsurfen/how-to/fahrtechnik/";
const EN = "https://www.surf-magazin.de/en/windsurfing/how-to/tutorials/";

export const WATER_START_TEXT: Record<Lang, ParawingText> = {
  de: {
    title: "Wasserstart beim Windsurfen: 6 Schritte",
    description:
      "Wasserstart beim Windsurfen lernen: Anleitung in sechs Schritten, wie viel Wind du brauchst, häufige Fehler und der Beachstart als einfache Vorstufe.",
    name: "Wasserstart lernen",
    heading: "WASSERSTART BEIM WINDSURFEN",
    lead: "Beim Wasserstart zieht dich der Wind aufs Board. Leg das Board quer zum Wind, zieh das Segel über den Kopf nach vorn und stell den hinteren Fuss aufs Board. Halte die Arme lang und warte, bis das Segel dich hochzieht. Üb das zuerst dort, wo du stehen kannst.",
    about:
      "Ich bin Devin Hauser und fahre iQFOiL, die olympische Windsurf-Klasse auf dem Foil. Hier findest du den Wasserstart Schritt für Schritt, vom ersten Üben im flachen Wasser bis zum Start bei wenig Wind.",
    whatHeading: "Was bringt dir der Wasserstart?",
    what: [
      "Du musst das Segel nicht mehr aus dem Wasser holen. Das spart viel Kraft, auch bei Wellen. Ausserdem kannst du kleinere Boards fahren, auf denen du beim Aufholen umkippen würdest.",
      "Das Schwierige ist meist nicht das Aufsteigen. Mehr Mühe macht es, Segel und Board nach einem Sturz richtig hinzulegen. Darum übst du am besten beides einzeln.",
    ],
    compareHeading: "Schotstart, Beachstart oder Wasserstart?",
    compare: [
      ["Schotstart", "Du stehst auf dem Board und ziehst das Segel an der Leine hoch. So startest du, wenn du [windsurfen lernst](/windsurfing). Du brauchst dafür ein grosses Board."],
      ["Beachstart", "Du stehst im knietiefen Wasser, hältst das Segel über dem Kopf und steigst direkt auf. Das ist die beste Vorstufe, denn der Ablauf ist fast gleich."],
      ["Wasserstart", "Du schwimmst neben dem Board und lässt dich vom Segel hochziehen. Damit kommst du überall wieder aufs Board, wenn genug Wind weht."],
    ],
    stepsHeading: "Der Wasserstart in 6 Schritten",
    stepsIntro: "Üb zuerst in Wasser, in dem du stehen kannst. Klappt es dort sicher, geh ins Tiefe.",
    steps: [
      ["Segel hinlegen", "Fass den Mast oberhalb des Gabelbaums und schwimm damit gegen den Wind, bis er quer zum Wind liegt. Das Ende des Gabelbaums soll oben schwimmen."],
      ["Board quer zum Wind stellen", "Die hintere Hand stützt sich hinten auf dem Board ab und hält es auf Kurs. Der Mast zeigt zum Heck."],
      ["Segel über den Kopf ziehen", "Zieh den Mast mit der vorderen Hand schwungvoll gegen den Wind und nach vorn. Drück ihn nicht nur nach oben. Jetzt schwebt das Segel, und du greifst mit beiden Händen an den Gabelbaum."],
      ["Hinteren Fuss aufs Board", "Leg ihn mit der Innenseite auf. Dreht das Board zum Wind, schieb das Segel etwas nach vorn. Dreht es zu weit weg, neig es nach hinten."],
      ["Hochziehen lassen", "Warte auf eine Böe und halte die Arme lang. Beug das hintere Bein und zieh das Board unter dich. Mit dem vorderen Bein schwimmst du mit."],
      ["Vorderen Fuss aufsetzen", "Erst wenn das Segel aufrecht steht. Stell den Fuss direkt hinter den Mast und fahr los."],
    ],
    mistakesHeading: "Häufige Fehler beim Wasserstart",
    mistakes: [
      ["Das Board dreht in den Wind", "Du drückst das Segel nach oben, und das Ende des Gabelbaums bleibt im Wasser hängen. Zieh den Mast stattdessen nach vorn über den Kopf."],
      ["Du ziehst dich mit den Armen hoch", "So kippst du das Segel zu dir, und der Zug ist weg. Halte die Arme lang. Der Wind zieht dich, nicht du dich."],
      ["Der vordere Fuss kommt zu früh", "Mit beiden Füssen auf dem Board brauchst du viel mehr Wind. Setz ihn erst ganz am Schluss auf."],
      ["Du sinkst kurz vor dem Ziel zurück", "Meist fehlt Geduld. Warte auf die nächste Böe und halte das Segel so aufrecht wie möglich."],
      ["Der Gabelbaum hängt zu tief", "Manche stellen ihn tief ein, damit er auf dem Heck aufliegt. Das hilft beim Start, bremst aber beim Fahren."],
    ],
    kitHeading: "Wind, Wasser und Material",
    kitIntro: "Mit zu wenig Wind lernst du den Wasserstart kaum. Such dir einen Tag mit gleichmässigem Wind.",
    kit: [
      ["Wind", "Etwa 15 bis 20 Knoten. Das passt zu beiden Angaben im surf Magazin: 4 bis 5 Windstärken und 15 bis 25 Knoten."],
      ["Wasser", "So tief, dass du noch stehen kannst, und möglichst ohne grosse Wellen."],
      ["Segel", "Leicht und ohne Camber, also ohne Klammern am Mast. Cambersegel füllen sich mit Wasser und werden schwer."],
      ["Board", "Gross genug, dass du notfalls noch das Segel aufholen kannst. Die Ratgeber nennen dein Gewicht in Kilo plus 30 bis 60 Liter."],
    ],
    safetyHeading: "Sicher üben",
    safety: [
      ["Beim Board bleiben", "Nach einem Sturz zuerst das Board festhalten. Es trägt dich, auch wenn du müde bist."],
      ["Kräfte einteilen", "Schwimmen mit dem Segel ist anstrengend. Mach Pause, bevor du nicht mehr kannst."],
      ["Schwimmhilfe tragen", "Sie gibt dir Auftrieb, während du das Segel ausrichtest. In der Schweiz ist sie weiter als 300 Meter vom Ufer und auf Flüssen Pflicht, auf dem Bodensee schon ab dem Ufer."],
    ],
    safetyNote: "Üb nicht allein und nicht bei ablandigem Wind, der dich vom Ufer wegtreibt. Lässt der Wind nach, brauchst du eine Möglichkeit, zurückzukommen.",
    raceHeading: "Tipps für Fortgeschrittene",
    race: [
      "Bei wenig Wind hilft ein anderer Griff: Fass nicht den Gabelbaum an, sondern den Mast und die Unterkante des Segels. So steht das Segel aufrechter und fängt mehr Wind. Freestyle-Weltmeister Lennart Neubauer zeigt in einem Video, dass das sogar mit weniger als 10 Knoten geht.",
      "Stürzt du bei der [Wende](/windsurfing/tack), halte das Segel fest und lass dich auf die Seite fallen, von der der Wind kommt. Dann liegt alles fast richtig für den nächsten Start. Nach einer missglückten [Halse](/windsurfing/jibe) musst du das Segel oft zuerst umdrehen.",
    ],
    raceLink: "Weiter geht es mit dem Gleiten",
    faqHeading: "Häufige Fragen",
    faq: [
      { q: "Wie viel Wind braucht man für den Wasserstart?", a: "Zum Lernen etwa 15 bis 20 Knoten, also 4 bis 5 Windstärken. Geübte schaffen es auch mit weniger.", structured: true },
      { q: "Warum dreht mein Board beim Wasserstart in den Wind?", a: "Meist hängt das Ende des Gabelbaums im Wasser. Zieh den Mast mit Schwung über den Kopf nach vorn, statt das Segel nur hochzudrücken.", structured: true },
      { q: "Was ist der Unterschied zwischen Beachstart und Wasserstart?", a: "Beim Beachstart stehst du im knietiefen Wasser und steigst direkt auf. Beim Wasserstart schwimmst du, und das Segel zieht dich hoch.", structured: true },
      { q: "Wann soll ich den Wasserstart lernen?", a: "Wenn du sicher fährst und wendest und auf ein kleineres Board umsteigen willst. Fang mit dem Beachstart an.", structured: true },
    ],
    moreHeading: "Weiterlesen",
    sources: [
      { label: "surf Magazin: So gelingt der Wasserstart", href: `${DE}fahrtechnik-so-gelingt-der-wasserstart-beim-windsurfen/` },
      { label: "surf Magazin: Segel und Board ausrichten", href: `${DE}fahrtechnik-so-richtest-du-segel-und-board-fuer-den-wasserstart-aus/` },
      { label: "surf Magazin: Diese 5 Fehler beim Wasserstart", href: `${DE}video-tutorial-wasserstart-diese-5-fehler-solltest-du-nicht-machen/` },
      { label: "surf Magazin: So gelingt dir der Wasserstart (4 bis 5 Windstärken)", href: `${DE}windsurf-fahrtechnik-so-gelingt-dir-der-wasserstart/` },
      { label: "surf Magazin: Der Beachstart", href: `${DE}fahrtechnik-der-beachstart-beim-windsurfen-starten-ohne-segelaufholen/` },
      { label: "surf Magazin: Wasserstart unter zehn Knoten mit Lennart Neubauer", href: `${DE}fahrtechnik-video-wasserstart-unter-zehn-knoten-lennart-neubauer-zeigt-wie-es-geht/` },
      { label: "Binnenschifffahrtsverordnung, Art. 134 und 134a (Bund)", href: "https://www.fedlex.admin.ch/eli/cc/1979/337_337_337/de" },
      { label: "Bodensee-Schifffahrts-Ordnung, Art. 13.20 (Bund)", href: "https://www.fedlex.admin.ch/eli/cc/1976/1338_1338_1338/de" },
    ],
    updated: "Aktualisiert am",
  },
  en: {
    title: "Windsurf Water Start: 6 Steps and Mistakes",
    description:
      "Learn the windsurf water start in six simple steps: how much wind you need, common mistakes, light wind tips and the beach start as an easy first stage.",
    name: "Windsurf water start",
    heading: "HOW TO WATER START A WINDSURFER",
    lead: "In a water start the wind pulls you onto the board. Place the board across the wind, pull the sail forward over your head and put your back foot on the board. Keep your arms long and wait for the sail to lift you. Practise it first where you can stand.",
    about:
      "I'm Devin Hauser and I race iQFOiL, the Olympic windsurfing class on a foil. This guide takes you through the water start step by step, from your first tries in shallow water to starting in light wind.",
    whatHeading: "Why learn the water start?",
    what: [
      "You no longer have to pull the sail out of the water. That saves a lot of energy, in waves too. You can also ride smaller boards that would tip over while you uphaul.",
      "The hard part is usually not getting up. It takes more effort to get the sail and board into the right position after a fall. That is why it helps to practise the two separately.",
    ],
    compareHeading: "Uphaul, beach start or water start?",
    compare: [
      ["Uphauling", "You stand on the board and pull the sail up with a rope. This is how you start when you [learn to windsurf](/windsurfing). You need a big board for it."],
      ["Beach start", "You stand in knee-deep water, hold the sail over your head and step straight on. It is the best first stage, because the moves are almost the same."],
      ["Water start", "You float next to the board and let the sail lift you. It gets you back on the board anywhere, as long as there is enough wind."],
    ],
    stepsHeading: "The water start in 6 steps",
    stepsIntro: "Practise in water where you can stand first. Once it works there, move to deep water.",
    steps: [
      ["Position the sail", "Hold the mast above the boom and swim into the wind with it until it lies across the wind. The end of the boom should float on the surface."],
      ["Place the board across the wind", "Your back hand rests on the tail of the board and keeps it on course. The mast points towards the tail."],
      ["Pull the sail over your head", "Use your front hand to swing the mast into the wind and forward. Don't just push it up. The sail now floats above you, and you put both hands on the boom."],
      ["Back foot on the board", "Lay it on with the inside of the foot. If the board turns towards the wind, push the sail forward a little. If it turns too far away, tilt the sail back."],
      ["Let the sail lift you", "Wait for a gust and keep your arms long. Bend your back leg and pull the board under you. Kick with your front leg to help."],
      ["Front foot on last", "Only when the sail is upright. Put the foot right behind the mast and sail away."],
    ],
    mistakesHeading: "Common water start mistakes",
    mistakes: [
      ["The board turns into the wind", "You are pushing the sail up while the end of the boom is stuck in the water. Pull the mast forward over your head instead."],
      ["You pull yourself up with your arms", "That tips the sail towards you and the power is gone. Keep your arms long. The wind lifts you, you don't lift yourself."],
      ["The front foot comes too early", "With both feet on the board you need much more wind. Put it on at the very end."],
      ["You sink back just before the end", "Usually you need more patience. Wait for the next gust and keep the sail as upright as you can."],
      ["The boom is too low", "Some people set it low so that it rests on the tail. That helps with the start but slows you down when you sail."],
    ],
    kitHeading: "Wind, water and gear",
    kitIntro: "It is hard to learn the water start in very light wind. Pick a day with steady wind.",
    kit: [
      ["Wind", "About 15 to 20 knots. That fits both surf Magazin guides: one says force 4 to 5, the other 15 to 25 knots."],
      ["Water", "Shallow enough to stand in, and without big waves if possible."],
      ["Sail", "Light and without cams, the clips on the mast. Sails with cams fill with water and get heavy."],
      ["Board", "Big enough that you can still uphaul if you have to. The guides say your weight in kilos plus 30 to 60 litres."],
    ],
    safetyHeading: "Practise safely",
    safety: [
      ["Stay with your board", "After a fall, hold on to the board first. It keeps you afloat even when you are tired."],
      ["Save your energy", "Swimming with the sail is hard work. Take a break before you run out of strength."],
      ["Wear a buoyancy aid", "It keeps you up while you position the sail. In Switzerland it is mandatory more than 300 metres from the shore and on rivers, and on Lake Constance right from the shore."],
    ],
    safetyNote: "Don't practise alone or in offshore wind, which pushes you away from the shore. If the wind drops, you need a way to get back.",
    raceHeading: "Tips for better riders",
    race: [
      "In light wind a different grip helps: hold the mast and the bottom edge of the sail instead of the boom. The sail then stands more upright and catches more wind. Freestyle world champion Lennart Neubauer shows in a video that this works even in less than 10 knots.",
      "If you fall while [tacking](/windsurfing/tack), hold on to the sail and drop to the side the wind is coming from. Everything is then almost in place for the next start. After a failed [jibe](/windsurfing/jibe) you often have to turn the sail over first.",
    ],
    raceLink: "Next step: how to plane",
    faqHeading: "Common questions",
    faq: [
      { q: "How much wind do you need for a water start?", a: "About 15 to 20 knots to learn it, which is roughly force 4 to 5. Skilled riders can do it in less.", structured: true },
      { q: "Why does my board turn into the wind when I water start?", a: "Usually the end of the boom is stuck in the water. Swing the mast forward over your head instead of just pushing the sail up.", structured: true },
      { q: "What is the difference between a beach start and a water start?", a: "In a beach start you stand in knee-deep water and step straight on. In a water start you float and the sail lifts you up.", structured: true },
      { q: "When should I learn the water start?", a: "Once you can sail and tack safely and want to move to a smaller board. Begin with the beach start.", structured: true },
    ],
    moreHeading: "Read more",
    sources: [
      { label: "surf Magazin: How to do the water start (in German)", href: `${DE}fahrtechnik-so-gelingt-der-wasserstart-beim-windsurfen/` },
      { label: "surf Magazin: Positioning sail and board", href: `${EN}riding-technique-how-to-align-your-sail-and-board-for-the-water-start/` },
      { label: "surf Magazin: 5 water start mistakes", href: `${EN}video-tutorial-water-start-you-should-not-make-these-5-mistakes/` },
      { label: "surf Magazin: The water start in force 4 to 5 (in German)", href: `${DE}windsurf-fahrtechnik-so-gelingt-dir-der-wasserstart/` },
      { label: "surf Magazin: The beach start", href: `${EN}riding-technique-the-beach-start-in-windsurfing-starting-without-raising-the-sail/` },
      { label: "surf Magazin: Water start under ten knots with Lennart Neubauer (in German)", href: `${DE}fahrtechnik-video-wasserstart-unter-zehn-knoten-lennart-neubauer-zeigt-wie-es-geht/` },
      { label: "Inland navigation ordinance, Art. 134 and 134a (Swiss government, German)", href: "https://www.fedlex.admin.ch/eli/cc/1979/337_337_337/de" },
      { label: "Lake Constance navigation rules, Art. 13.20 (Swiss government, German)", href: "https://www.fedlex.admin.ch/eli/cc/1976/1338_1338_1338/de" },
    ],
    updated: "Updated on",
  },
};
