import type { Lang } from "./i18n";
import type { ParawingText } from "./parawing";

/**
 * Wingfoil-Wende (seit 26.12.2026): Texte und Daten für Route, Sitemap und
 * Tests. Bewusst nur mit `import type`: Die Tests laden diese Datei direkt.
 *
 * QUELLEN (alle gelesen am 26.12.2026):
 *   Zwei Varianten, drei Knackpunkte,
 *   Toeside für den Anfang leichter       surf Magazin, «3 Tipps zur Wende»
 *   Ablauf Toeside zu Heelside            Tonic Mag, «The Toe to Heel Tack»
 *   Ablauf Heelside zu Toeside            Tonic Mag, «The Heel to Toe Tack»
 *   Wende mit Fusswechsel, Pumpen         Paula Novotna in Sailing World
 *
 * Bewusst OHNE Zahlen zu Tempo, Wind und Lerndauer: Die Quellen nennen keine.
 * NICHT BEHAUPTET: welche Wende Devin selbst fährt [FEHLT NOCH].
 */
export const WING_TACK_PATH = "/wingfoil/tack";
export const WING_TACK_PUBLISHED = "2026-12-26";
export const WING_TACK_UPDATED = "2026-12-26";

const SURF = "https://www.surf-magazin.de/";
const HREF = {
  tips: `${SURF}wingsurfen/how-to/fahrtechnik/video-tutorial-die-3-besten-tipps-zur-wende-beim-wingfoilen/`,
  tipsEn: `${SURF}en/wingsurfing/how-to/tutorials/video-tutorial-the-3-best-tips-for-tacking-when-wingfoiling/`,
  toeHeel: "https://www.tonicmag.com/technique/wing-foil/the-toe-to-heel-tack",
  heelToe: "https://www.tonicmag.com/technique/wing-foil/the-heel-to-toe-tack/",
  novotna: "https://www.sailingworld.com/how-to/steps-to-better-wingfoil-tacks/",
};

export const WING_TACK_TEXT: Record<Lang, ParawingText> = {
  de: {
    title: "Wingfoil-Wende lernen: Schritte und Fehler",
    description:
      "So lernst du die Wende auf dem Wingfoil: sechs Schritte, die leichtere Variante für den Anfang, häufige Fehler und einfache Übungen fürs Wasser.",
    name: "Wingfoil-Wende lernen",
    heading: "WINGFOIL-WENDE LERNEN",
    lead: "Für die Wingfoil-Wende holst du Tempo, hebst den Wing über den Kopf, bis er nicht mehr zieht, und drehst das Board durch den Wind. Dann greifst du um und drehst weiter, bis der Wing auf der neuen Seite wieder Zug hat. Am leichtesten geht es zuerst aus der Switch-Position.",
    about:
      "Ich bin Devin Hauser, iQFOiL- und Wingfoil-Racer aus der Schweiz. Hier findest du die Wende Schritt für Schritt. Wenn du noch keine Halse kannst, fang mit der Halse an.",
    whatHeading: "Was ist eine Wende?",
    what: [
      "Bei der Wende drehst du durch den Wind auf die andere Seite. Du gewinnst dabei sogar etwas Höhe, während du bei der Halse welche verlierst. Darum hilft dir die Wende, wenn du gegen den Wind zurück musst.",
      "Sie ist schwieriger als die Halse. In der Mitte zieht der Wing nicht, und du fährst direkt gegen den Wind. Du lebst also ganz vom Tempo, das du mitbringst.",
    ],
    compareHeading: "Welche Wende zuerst?",
    compare: [
      ["Toeside zu Heelside", "Du startest switch, also mit verdrehten Füssen, und lenkst über die Zehen. Danach stehst du normal. Das ist für die meisten die leichteste Variante, und die Füsse bleiben, wo sie sind."],
      ["Heelside zu Toeside", "Du startest in deiner normalen Position und lenkst über die Fersen. Danach fährst du switch weiter. Dafür musst du switch schon sicher fahren."],
      ["Mit Fusswechsel", "Du startest normal, wechselst in der Kurve die Füsse und fährst normal weiter. Das ist die schwierigste Variante."],
    ],
    stepsHeading: "Die Wingfoil-Wende in 6 Schritten",
    stepsIntro: "Das ist die leichtere Variante aus der Switch-Position. Bist du noch nie switch gefahren, üb zuerst das.",
    steps: [
      ["Tempo holen", "Fahr leicht gegen den Wind, aber nicht zu steil. Steh auf beiden Füssen gleich stark, damit das Board ruhig bleibt."],
      ["Wing anheben", "Öffne den Wing etwas und führ ihn langsam nach vorn und oben, bis er über dir schwebt. Er darf dich dabei nicht zurückziehen."],
      ["In den Wind drehen", "Lass die hintere Hand los und schau dorthin, wo der Wind herkommt. Beug die Knie und gib Druck auf die Zehen."],
      ["Wing vor dir halten", "Schieb ihn mit der vorderen Hand nach vorn, nicht hinter den Kopf. Dreh weiter, bis er sich leicht anfühlt. Dann zeigt das Board in den Wind."],
      ["Umgreifen", "Schieb den Wing vor dem Gesicht auf die andere Seite. Die freie Hand greift zu, erst dann lässt die andere los."],
      ["Weiterdrehen, dann Zug geben", "Nimm den hinteren Griff, ohne dich umzuschauen. Dreh weiter, bis der Wing nach vorn zeigt. Erst jetzt ziehst du ihn dicht und belastest den vorderen Fuss."],
    ],
    mistakesHeading: "Häufige Fehler bei der Wende",
    mistakes: [
      ["Das Board bleibt im Wind stehen", "Du warst zu langsam oder bist schon vorher zu steil gegen den Wind gefahren. Hol mehr Schwung und lenk gleichmässig."],
      ["Der Wing zieht dich zurück", "Du hebst ihn an, solange er noch Zug hat. Öffne ihn zuerst und führ ihn dann nach oben."],
      ["Du ziehst zu früh dicht", "Der Drang ist gross, sobald du beide Griffe hast. Warte, bis du weit genug gedreht hast, sonst setzt das Board auf."],
      ["Die Nase steigt, und das Foil verliert Auftrieb", "Dein Gewicht ist hinten, oft weil du nach dem Griff schaust. Schau nach vorn und belaste den vorderen Fuss."],
      ["Der Wing kommt nicht auf die andere Seite", "Er steht noch gegen den Wind. Warte, bis Board und Wing in dieselbe Richtung zeigen. Dann ist er leicht."],
    ],
    kitHeading: "So übst du die Wende",
    kitIntro: "Üb die Teile einzeln. Am Anfang wirst du meist aufsetzen, sobald du den hinteren Griff nimmst. Das ist normal.",
    kit: [
      ["An Land", "Halte den Wing über dich, dreh dich langsam durch den Wind und greif um. So lernst du, wann er leicht wird."],
      ["Switch mit wenig Zug", "Fahr switch und halte den Wing hoch. Du sollst stehen können, ohne dich am Wing festzuhalten."],
      ["In den Wind lenken", "Dreh ein Stück gegen den Wind und wieder zurück, noch ohne umzugreifen."],
      ["Wende mit Aufsetzen", "Setz das Board in der Mitte bewusst ab und mach die Wende fertig. Später fliegst du immer weiter durch."],
    ],
    safetyHeading: "Material und Sicherheit",
    safety: [
      ["Genug Board", "Nimm eines, auf das du leicht wieder hinaufkommst. Du fällst am Anfang oft."],
      ["Nicht zu viel Wind", "Bist du voll angepowert, reisst dich der Wing zurück. Wähl einen Tag, an dem du alles im Griff hast."],
      ["Helm und Prallschutzweste", "Beides schützt dich, wenn du auf Board oder Foil triffst. Schau vor jeder Wende, ob die Seite zum Wind frei ist."],
    ],
    safetyNote: "Kannst du noch nicht sicher geradeaus foilen, üb zuerst das und danach die Halse.",
    raceHeading: "Aus der normalen Position und mit Fusswechsel",
    race: [
      "Startest du normal, lenkst du über die Fersen. Der Wing bleibt dabei länger in beiden Händen, weil er dich stützt. Lass die hintere Hand erst los, wenn das Board durch den Wind gedreht hat. Dreh dann Kopf und Schultern nach vorn und zieh den Wing über den Kopf.",
      "Für die Wende mit Fusswechsel rät Weltmeisterin Paula Novotna: Nimm den hinteren Fuss vorher aus der Schlaufe und stell ihn weiter in die Mitte. Die Füsse wechselst du, während du umgreifst. Fehlt dir danach Tempo, helfen ein paar Pumpbewegungen.",
    ],
    raceLink: "Wingfoil-Racing: So läuft ein X-15-Rennen",
    faqHeading: "Häufige Fragen",
    faq: [
      { q: "Soll ich zuerst die Wende oder die Halse lernen?", a: "Für die meisten ist die Halse einfacher. Bei der Wende verlierst du in der Mitte den Zug und brauchst mehr Tempo.", structured: true },
      { q: "Was heisst Toeside und Heelside?", a: "Toeside heisst, du lenkst über die Zehen und stehst switch. Heelside heisst, du stehst normal und lenkst über die Fersen.", structured: true },
      { q: "Welche Wingfoil-Wende ist am einfachsten?", a: "Meist die von Toeside zu Heelside. Du musst die Füsse nicht wechseln und kommst in deiner normalen Position heraus.", structured: true },
      { q: "Warum setzt mein Board bei der Wende auf?", a: "Entweder fehlt Tempo, oder du ziehst den Wing zu früh dicht. Dreh zuerst fertig und halte das Gewicht vorn.", structured: true },
    ],
    moreHeading: "Weiterlesen",
    sources: [
      { label: "surf Magazin: Die 3 besten Tipps zur Wingfoil-Wende", href: HREF.tips },
      { label: "Tonic Mag: The Toe to Heel Tack (Englisch)", href: HREF.toeHeel },
      { label: "Tonic Mag: The Heel to Toe Tack (Englisch)", href: HREF.heelToe },
      { label: "Sailing World: Wingfoil-Wenden mit Paula Novotna (Englisch)", href: HREF.novotna },
    ],
    updated: "Aktualisiert am",
  },
  en: {
    title: "Wing Foil Tack: 6 Steps, Tips and Mistakes",
    description:
      "Learn the wing foil tack in six clear steps: the easier version to start with, toeside and heelside explained, common mistakes and simple drills.",
    name: "How to tack a wing foil",
    heading: "HOW TO TACK A WING FOIL",
    lead: "To tack a wing foil, build speed, lift the wing above your head until it stops pulling and turn the board through the wind. Then change hands and keep turning until the wing has power again on the new side. It is easiest to start from the switch stance.",
    about:
      "I'm Devin Hauser, an iQFOiL and wingfoil racer from Switzerland. This guide takes you through the tack step by step. If you can't jibe yet, start with the jibe.",
    whatHeading: "What is a tack?",
    what: [
      "In a tack you turn through the wind onto the other side. You even gain a little ground upwind, while a jibe costs you some. That is why the tack helps when you need to get back upwind.",
      "It is harder than the jibe. Halfway through, the wing doesn't pull and you are heading straight into the wind. You rely completely on the speed you bring in.",
    ],
    compareHeading: "Which tack should you learn first?",
    compare: [
      ["Toeside to heelside", "You start in switch, with your feet the other way round, and steer with your toes. You come out in your normal stance. It is the easiest version for most riders, and your feet stay where they are."],
      ["Heelside to toeside", "You start in your normal stance and steer with your heels. You then ride away in switch, so you need to be comfortable riding that way."],
      ["With a foot switch", "You start in your normal stance, change feet during the turn and ride away in your normal stance. This is the hardest version."],
    ],
    stepsHeading: "The wing foil tack in 6 steps",
    stepsIntro: "This is the easier version, starting in switch. If you have never ridden switch, practise that first.",
    steps: [
      ["Build speed", "Ride slightly upwind, but not too close to the wind. Stand evenly on both feet so the board stays calm."],
      ["Lift the wing", "Open the wing a little and guide it slowly forward and up until it floats above you. It must not pull you back."],
      ["Turn into the wind", "Let go with your back hand and look to where the wind comes from. Bend your knees and press on your toes."],
      ["Keep the wing in front", "Push it forward with your front hand, not behind your head. Keep turning until it feels light. The board now points into the wind."],
      ["Change hands", "Push the wing across in front of your face. Your free hand grabs the handle, and only then does the other one let go."],
      ["Keep turning, then power up", "Take the back handle without looking round. Keep turning until the wing points forward. Only now pull it in and put weight on your front foot."],
    ],
    mistakesHeading: "Common tacking mistakes",
    mistakes: [
      ["The board stops in the wind", "You were too slow, or already too close to the wind before the turn. Bring more speed and steer evenly."],
      ["The wing pulls you back", "You are lifting it while it still has power. Open it first, then guide it up."],
      ["You power up too early", "The urge is strong once you have both handles. Wait until you have turned far enough, or the board touches down."],
      ["The nose rises and the foil loses lift", "Your weight is at the back, often because you are looking for the handle. Look forward and press on your front foot."],
      ["The wing won't go to the other side", "It is still pushing against the wind. Wait until board and wing point the same way. Then it feels light."],
    ],
    kitHeading: "How to practise the tack",
    kitIntro: "Practise the parts one by one. At first you will usually touch down when you take the back handle. That is normal.",
    kit: [
      ["On the beach", "Hold the wing above you, turn slowly through the wind and change hands. You will feel when it gets light."],
      ["Switch with little power", "Ride switch with the wing held high. You should be able to stand without hanging on to the wing."],
      ["Steer into the wind", "Turn a little way upwind and back again, without changing hands yet."],
      ["Tack with a touchdown", "Set the board down on purpose halfway and finish the tack. Later you will fly a little further each time."],
    ],
    safetyHeading: "Gear and safety",
    safety: [
      ["Enough board", "Choose one you can climb back onto easily. You will fall a lot at first."],
      ["Not too much wind", "If you have too much power, the wing yanks you back. Pick a day when you feel in control."],
      ["Helmet and impact vest", "Both protect you if you hit the board or the foil. Before every tack, check that the upwind side is clear."],
    ],
    safetyNote: "If you can't foil in a straight line reliably yet, work on that first, and then on the jibe.",
    raceHeading: "From your normal stance and with a foot switch",
    race: [
      "If you start in your normal stance, you steer with your heels. You keep the wing in both hands for longer, because it supports you. Only let go with the back hand once the board has turned through the wind. Then turn your head and shoulders forward and pull the wing over your head.",
      "For the tack with a foot switch, world champion Paula Novotna suggests taking your back foot out of the strap beforehand and placing it closer to the middle. Change your feet while you change hands. If you lack speed afterwards, a few pumps help.",
    ],
    raceLink: "Wingfoil racing: how an X-15 race works",
    faqHeading: "Common questions",
    faq: [
      { q: "Should I learn the tack or the jibe first?", a: "For most riders the jibe is easier. In a tack you lose power halfway through and need more speed.", structured: true },
      { q: "What do toeside and heelside mean?", a: "Toeside means you steer with your toes and ride switch. Heelside means you stand normally and steer with your heels.", structured: true },
      { q: "Which wing foil tack is the easiest?", a: "Usually toeside to heelside. You don't have to change your feet and you come out in your normal stance.", structured: true },
      { q: "Why does my board touch down when I tack?", a: "Either you lack speed or you pull the wing in too early. Finish the turn first and keep your weight forward.", structured: true },
    ],
    moreHeading: "Read more",
    sources: [
      { label: "surf Magazin: The 3 best tips for the wingfoil tack", href: HREF.tipsEn },
      { label: "Tonic Mag: The Toe to Heel Tack", href: HREF.toeHeel },
      { label: "Tonic Mag: The Heel to Toe Tack", href: HREF.heelToe },
      { label: "Sailing World: Steps to better wingfoil tacks, by Paula Novotna", href: HREF.novotna },
    ],
    updated: "Updated on",
  },
};
