import type { Lang } from "./i18n";
import type { ParawingText } from "./parawing";

/**
 * Wingfoil-Halse (seit 25.12.2026): Texte und Daten für Route, Sitemap und
 * Tests. Bewusst nur mit `import type`: Die Tests laden diese Datei direkt.
 *
 * QUELLEN (alle gelesen am 25.12.2026):
 *   Ablauf, Fusswechsel, Fehler, Sicherheit   AFS, «How to jibe in wing foiling»
 *   Zehendruck, Üben in Etappen, Wing flach   Wing Daily, Text Jürgen Schall
 *   Varianten mit und ohne Fusswechsel        Wingpassion, «Die Halse»
 *   Tempo vor der Kurve                       Devins Video «How to Foil Jibe»
 *
 * Bewusst OHNE Zahlen zu Tempo, Wind und Lerndauer.
 * NICHT BEHAUPTET: wie Devin selbst die Wingfoil-Halse fährt [FEHLT NOCH].
 * Sein Video zeigt die Halse auf dem Windsurf-Foil, das steht so auf der Seite.
 */
export const WING_JIBE_PATH = "/wingfoil/jibe";
export const WING_JIBE_PUBLISHED = "2026-12-25";
export const WING_JIBE_UPDATED = "2026-12-25";

const HREF = {
  afs: "https://afs-foiling.com/blog/how-to-do-a-wingfoil-jibe",
  daily: "https://www.wingdaily.de/wing-fahrtechnik-video-wingfoil-halse-20251211.htm",
  passion: "https://wingpassion.de/lernen/basis-manoever/wing-halsen",
};

export const WING_JIBE_TEXT: Record<Lang, ParawingText> = {
  de: {
    title: "Wingfoil-Halse lernen: Schritte, Fusswechsel",
    description:
      "So lernst du die Halse auf dem Wingfoil: sechs Schritte, der richtige Moment für den Fusswechsel, häufige Fehler und Übungen für Land und Wasser.",
    name: "Wingfoil-Halse lernen",
    heading: "WINGFOIL-HALSE LERNEN",
    lead: "Für die Wingfoil-Halse nimmst du Tempo auf, fährst eine gleichmässige Kurve vom Wind weg und hebst den Wing flach über den Kopf. Dann greifst du um und fährst auf der neuen Seite weiter. Den Fusswechsel lässt du am Anfang weg und machst ihn erst nach der Kurve.",
    about:
      "Ich bin Devin Hauser, iQFOiL- und Wingfoil-Racer aus der Schweiz. Hier findest du den Ablauf Schritt für Schritt. Mein Video weiter unten zeigt die Foil-Halse mit dem Windsurf-Segel.",
    whatHeading: "Was ist eine Halse?",
    what: [
      "Bei der Halse wechselst du die Fahrtrichtung und drehst dabei vom Wind weg. In der Mitte der Kurve kommt der Wind genau von hinten. Danach fährst du auf der anderen Seite zurück.",
      "Weil du mit dem Wind drehst, verlierst du etwas Höhe. Plane also Platz nach Lee ein, das ist die Seite, zu der der Wind hinweht.",
    ],
    compareHeading: "Mit oder ohne Fusswechsel?",
    compare: [
      ["Ohne Fusswechsel", "Du behältst die Füsse, wie sie sind, und fährst nach der Kurve switch weiter. Das ist der einfachste Einstieg, weil du dich nur um Kurve und Wing kümmerst."],
      ["Fusswechsel nach der Halse", "Du fährst zuerst switch aus der Kurve, holst wieder Tempo und wechselst dann die Füsse. Das ist die übliche Variante."],
      ["Fusswechsel vor der Halse", "Du wechselst auf der Geraden und fährst switch in die Kurve. Danach stehst du sofort richtig. Das hilft bei wenig Wind, der Wechsel davor ist aber schwierig."],
    ],
    stepsHeading: "Die Wingfoil-Halse in 6 Schritten",
    stepsIntro: "Das ist die Halse mit Fusswechsel nach der Kurve. Bei den ersten Versuchen lässt du Schritt 5 weg.",
    steps: [
      ["Tempo aufnehmen", "Fahr quer zum Wind und stabil auf dem Foil. Das Tempo trägt dich durch die ganze Kurve."],
      ["Kurve einleiten", "Schau zuerst, ob nach Lee alles frei ist. Dann gibst du mit gebeugten Knien weich Druck auf die Zehen. Das Board dreht vom Wind weg, und der Zug im Wing nimmt ab."],
      ["Wing flach über den Kopf", "Heb den Wing an, bis er fast flach über dir liegt, mit der Vorderkante zum Wind. So zieht er kaum noch, und du siehst, wohin du fährst."],
      ["Umgreifen", "Erst wenn der Wing nicht mehr zieht: Die hintere Hand greift nach vorn, dann geht die vordere Hand nach hinten."],
      ["Füsse wechseln", "Bleib tief und in der Mitte des Boards. Zieh den hinteren Fuss etwas zum vorderen und tausche sie mit kleinen Schritten. Nicht springen."],
      ["Wieder Zug aufbauen", "Richte dich auf und hol den Wing langsam dicht. Hast du Tempo verloren, helfen ein paar Pumpbewegungen."],
    ],
    mistakesHeading: "Häufige Fehler bei der Halse",
    mistakes: [
      ["Das Board setzt mitten in der Kurve auf", "Meist fehlt das Tempo vor der Kurve. Hol mehr Schwung und fahr einen gleichmässigen Bogen."],
      ["Der Wing zieht dich aus dem Gleichgewicht", "Er hat beim Umgreifen noch Zug. Heb ihn zuerst fast flach über den Kopf."],
      ["Du fällst beim Fusswechsel", "Der Schritt war zu gross oder kam im falschen Moment. Fahr vorerst switch weiter und übe den Wechsel einzeln."],
      ["Das Board wird unruhig", "Du stehst zu aufrecht oder lehnst dich zu weit hinaus. Beug die Knie und halte den Schwerpunkt tief."],
      ["Du kommst ohne Richtung aus der Kurve", "Du schaust auf Hände oder Füsse. Schau dorthin, wo du hinfahren willst."],
    ],
    kitHeading: "So übst du die Halse",
    kitIntro: "Teile das Manöver auf und übe jeden Teil für sich. Am besten geht das auf flachem Wasser, denn schon kleine Wellen stören.",
    kit: [
      ["An Land", "Dreh den Wing flach über dem Kopf und übe das Umgreifen. Stell dich dabei auch einmal in der Switch-Position hin."],
      ["S-Kurven", "Fahr kleine Bögen vom Wind weg und wieder zurück. So lernst du, das Board mit Zehen und Fersen zu steuern."],
      ["Gleiten mit flachem Wing", "Fahr vom Wind weg, heb den Wing flach über den Kopf und foile, bis das Board von selbst aufsetzt."],
      ["Halse mit Aufsetzen", "Setz das Board in der Kurve kontrolliert ab, fahr die Halse fertig und starte neu. Mit jedem Versuch fliegst du ein Stück weiter."],
      ["Fusswechsel auf der Geraden", "Wechsle die Füsse ohne Kurve. Zuerst mit dem Board auf dem Wasser, später im Flug."],
    ],
    safetyHeading: "Sicher üben",
    safety: [
      ["Helm und Prallschutzweste", "Beim Üben fällst du oft. Beides schützt dich, wenn du auf Board oder Foil triffst."],
      ["Kein ablandiger Wind", "Er treibt dich vom Ufer weg. Gut ist Wind, der dem Ufer entlang weht."],
      ["Platz lassen", "Schau vor jeder Halse nach hinten und nach Lee. Andere rechnen nicht damit, dass du plötzlich abdrehst."],
    ],
    safetyNote: "Wenn du noch nicht sicher geradeaus foilst, übe zuerst das. In einer Wingfoil-Schule lernst du die Halse mit direktem Feedback.",
    raceHeading: "Video: die Foil-Halse",
    race: [
      "In diesem Video zeige ich die Halse auf dem iQFOiL-Board, also mit Windsurf-Segel. Die Hände arbeiten dort anders als am Wing. Die wichtigste Regel ist aber dieselbe: Die meisten Halsen gehen schon vor der Kurve schief, weil das Tempo fehlt.",
    ],
    raceLink: "Alle Schritte zum Video: Foil-Halse lernen",
    faqHeading: "Häufige Fragen",
    faq: [
      { q: "Soll ich zuerst die Halse oder die Wende lernen?", a: "Für die meisten ist die Halse der bessere Anfang. Bei der Wende drehst du durch den Wind. Dafür brauchst du mehr Tempo und musst schneller umgreifen.", structured: true },
      { q: "Wann wechsle ich bei der Wingfoil-Halse die Füsse?", a: "Am Anfang erst nach der Kurve, wenn du switch fährst und wieder Tempo hast. Klappt die Kurve jedes Mal, kannst du den Wechsel beim Ausfahren einbauen.", structured: true },
      { q: "Warum setzt mein Board in der Halse auf?", a: "Meist, weil du zu langsam in die Kurve fährst. In der Kurve zieht der Wing kaum, du lebst also vom Tempo, das du mitbringst.", structured: true },
      { q: "Was heisst switch fahren?", a: "Deine Füsse stehen umgekehrt als gewohnt: Der Fuss, der sonst vorne ist, steht hinten. Nach einer Halse ohne Fusswechsel fährst du automatisch switch.", structured: true },
    ],
    moreHeading: "Weiterlesen",
    sources: [
      { label: "AFS: How to jibe in wing foiling (Englisch)", href: HREF.afs },
      { label: "Wing Daily: Wingfoil-Halse", href: HREF.daily },
      { label: "Wingpassion: Die Halse beim Wingfoilen", href: HREF.passion },
    ],
    updated: "Aktualisiert am",
  },
  en: {
    title: "Wing Foil Jibe: Steps, Foot Switch, Mistakes",
    description:
      "Learn the wing foil jibe (gybe): six clear steps, when to switch your feet, the most common mistakes and simple drills for the beach and the water.",
    name: "How to jibe a wing foil",
    heading: "HOW TO JIBE A WING FOIL",
    lead: "To jibe a wing foil, build speed, carve a steady turn away from the wind and lift the wing flat above your head. Then change hands and ride away on the new side. For your first jibes, leave the foot switch until after the turn.",
    about:
      "I'm Devin Hauser, an iQFOiL and wingfoil racer from Switzerland. This guide takes you through the move step by step. My video further down shows the foil jibe with a windsurf sail.",
    whatHeading: "What is a jibe?",
    what: [
      "A jibe, also spelled gybe, is a change of direction in which you turn away from the wind. Halfway through, the wind comes from directly behind you. Then you ride back on the other side.",
      "Because you turn with the wind, you lose a little ground downwind. Leave yourself enough room on that side.",
    ],
    compareHeading: "With or without a foot switch?",
    compare: [
      ["No foot switch", "You keep your feet where they are and ride away in switch. It is the easiest way to start, because you only think about the turn and the wing."],
      ["Switching after the jibe", "You come out of the turn in switch, get your speed back and then change feet. This is the most common version."],
      ["Switching before the jibe", "You change feet on the straight and enter the turn in switch. You then come out in your normal stance. That helps in light wind, but the switch itself is tricky."],
    ],
    stepsHeading: "The wing foil jibe in 6 steps",
    stepsIntro: "This is the jibe with the foot switch after the turn. On your first attempts, skip step 5.",
    steps: [
      ["Build speed", "Ride across the wind, stable on the foil. That speed carries you through the whole turn."],
      ["Start the carve", "First check that the water downwind is clear. Then bend your knees and press gently on your toes. The board turns away from the wind and the pull in the wing fades."],
      ["Wing flat above your head", "Lift the wing until it is almost flat above you, leading edge towards the wind. It barely pulls now, and you can see where you are going."],
      ["Change hands", "Only once the wing stops pulling: your back hand moves to the front handle, then your front hand moves to the back handle."],
      ["Switch your feet", "Stay low and centred on the board. Slide your back foot towards the front one, then swap them with small steps. Don't jump."],
      ["Power up again", "Stand up and sheet in gradually. If you lost speed, a few pumps help you stay on the foil."],
    ],
    mistakesHeading: "Common jibe mistakes",
    mistakes: [
      ["The board touches down mid-turn", "Usually you came in too slowly. Bring more speed and keep the arc steady."],
      ["The wing pulls you off balance", "It still has power when you change hands. Lift it almost flat above your head first."],
      ["You fall during the foot switch", "The step was too big or came at the wrong moment. Ride away in switch for now and practise the change on its own."],
      ["The board feels unstable", "You are standing too tall or leaning too far. Bend your knees and stay low."],
      ["You leave the turn without direction", "You are looking at your hands or feet. Look where you want to go."],
    ],
    kitHeading: "How to practise the jibe",
    kitIntro: "Split the move into parts and work on them one at a time. Flat water is best, because even small waves get in the way.",
    kit: [
      ["On the beach", "Turn the wing flat above your head and practise changing hands. Try standing in the switch position too."],
      ["S-turns", "Ride small curves away from the wind and back again. They teach you to steer with your toes and heels."],
      ["Gliding with a flat wing", "Turn away from the wind, lift the wing flat above your head and keep foiling until the board touches down by itself."],
      ["Jibe with a touchdown", "Set the board down under control during the turn, finish the jibe and take off again. Fly a little further each time."],
      ["Foot switch on the straight", "Change your feet without turning. Start with the board on the water, then try it in the air."],
    ],
    safetyHeading: "Practise safely",
    safety: [
      ["Helmet and impact vest", "You will fall a lot while learning. Both protect you if you hit the board or the foil."],
      ["No offshore wind", "It pushes you away from the shore. Choose wind that blows along the beach."],
      ["Leave space", "Look behind you and downwind before every jibe. Others don't expect you to turn suddenly."],
    ],
    safetyNote: "If you can't foil in a straight line reliably yet, work on that first. A wingfoil school can give you direct feedback on your jibe.",
    raceHeading: "Video: the foil jibe",
    race: [
      "In this video I show the jibe on an iQFOiL board, so with a windsurf sail. Your hands do a different job there than on a wing. But the main rule is the same: most jibes go wrong before the turn even starts, because the speed is missing.",
    ],
    raceLink: "All the steps from the video: how to foil jibe",
    faqHeading: "Common questions",
    faq: [
      { q: "Should I learn the jibe or the tack first?", a: "For most riders the jibe is the better start. In a tack you turn through the wind, which needs more speed and a faster hand change.", structured: true },
      { q: "When do I switch my feet in a wing foil jibe?", a: "At first, only after the turn, once you are riding in switch and have your speed back. When you make the turn every time, add the switch on the way out.", structured: true },
      { q: "Why does my board touch down in the jibe?", a: "Usually because you enter the turn too slowly. The wing barely pulls during the turn, so you rely on the speed you bring in.", structured: true },
      { q: "What does riding switch mean?", a: "Your feet are the other way round from normal: the foot that is usually in front is at the back. After a jibe without a foot switch you ride switch automatically.", structured: true },
    ],
    moreHeading: "Read more",
    sources: [
      { label: "AFS: How to jibe in wing foiling", href: HREF.afs },
      { label: "Wing Daily: the wingfoil jibe (German)", href: HREF.daily },
      { label: "Wingpassion: jibing on a wing foil (German)", href: HREF.passion },
    ],
    updated: "Updated on",
  },
};
