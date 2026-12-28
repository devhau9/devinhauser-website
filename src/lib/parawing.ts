import type { Lang } from "./i18n";
import type { WingfoilText } from "./wingfoil";

/**
 * Parawing-Lernseite (seit 25.12.2026): Texte und Daten für Route, Sitemap und
 * Tests. Bewusst nur mit `import type`: Die Tests laden diese Datei direkt.
 *
 * QUELLEN (alle gelesen am 25.12.2026):
 *   Leinen, Packen, Leash, Boardform   surf Magazin, Interview mit Balz Müller
 *   Start, Fehler, Grösse im Vergleich MACkite, «Tips for Learning How to Parawing»
 *   Reihenfolge, Landübung, Wind       SROKA, «How to get started in parawing»
 *
 * Am 28.12.2026 geändert: englischer Titel, Überschrift des Vergleichs (so wird
 * gesucht: «parawing oder wingfoil», «parawing vs wing foil») und die Links im
 * ersten Schritt. Der Inhalt ist gleich geblieben.
 *
 * Bewusst OHNE Zahlen zu Fläche, Volumen, Wind und Lerndauer: Die Quellen
 * nennen dort verschiedene Werte. Wo sie sich widersprechen (Einstieg ohne
 * Foil-Erfahrung), steht die vorsichtigere Fassung.
 * NICHT BEHAUPTET: Lektionen, Kursort, Preise, Qualifikation, Resultate, Material.
 */
export const PARAWING_PATH = "/parawing";
export const PARAWING_PUBLISHED = "2026-12-25";
export const PARAWING_UPDATED = "2026-12-28";

export type ParawingText = Omit<WingfoilText, "sources"> & {
  sources: { label: string; href: string }[];
};

const SOURCE_SURF = {
  de: "https://www.surf-magazin.de/wingsurfen/how-to/tipps-und-tricks/basics-parawingen-material-start-and-savety-tipps-von-balz-mueller/",
  en: "https://www.surf-magazin.de/en/wingsurfing/how-to/tips-and-tricks/basics-parawings-material-start-and-safety-tips-from-balz-mueller/",
};
const SOURCE_MACKITE = "https://www.mackiteboarding.com/news/tips-for-learning-how-to-parawing/";
const SOURCE_SROKA = "https://srokacompany.com/en/blogs/news/how-to-get-started-in-parawing-the-complete-guide";

export const PARAWING_TEXT: Record<Lang, ParawingText> = {
  de: {
    title: "Parawing lernen: Anleitung zum Einstieg",
    description:
      "Was ist ein Parawing, und wie lernst du es? Unterschied zum Wing, die ersten Schritte an Land und auf dem Wasser, häufige Fehler, Material und Sicherheit.",
    name: "Parawing lernen",
    heading: "PARAWING LERNEN",
    lead: "Ein Parawing ist ein kleiner Schirm aus Stoff, den du an einer kurzen Stange hältst. Er zieht dich aufs Foil. Danach packst du ihn zusammen und fährst mit freien Händen weiter, zum Beispiel auf Windwellen. Am leichtesten lernst du es, wenn du schon foilen kannst.",
    about:
      "Ich bin Devin Hauser, iQFOiL- und Wingfoil-Racer aus der Schweiz. Neben den Rennen bin ich auch mit dem Parawing auf dem Wasser, zum Beispiel auf dem Urnersee.",
    whatHeading: "Was ist ein Parawing?",
    what: [
      "Ein Parawing hat keine aufblasbaren Teile. Der Wind füllt den Stoff, und kurze Leinen verbinden ihn mit der Stange in deiner Hand. Die Leinen zur Vorderkante heissen A-Leinen, sie tragen den grössten Teil der Last. Manche nennen das Sportgerät auch Pocket Wing.",
      "Der grosse Vorteil ist das Packmass. Bist du auf dem Foil, faltest du den Schirm zusammen und verstaust ihn, zum Beispiel in einer Tasche am Körper. Dann trägt dich nur noch die Welle oder dein Pumpen. Brauchst du wieder Zug, lässt du ihn aufgehen.",
    ],
    compareHeading: "Parawing oder Wingfoil? Und der Kite?",
    compare: [
      ["Parawing", "Lässt sich während der Fahrt verstauen. Er zieht nach vorn und hebt dich kaum an. Dafür können sich Leinen verdrehen."],
      ["Wing", "Behält seine Form und hat keine Leinen. Beim Start kannst du dich am Wing etwas hochziehen. Zum Hin- und Herfahren ist er praktischer."],
      ["Kite", "Fliegt an langen Leinen weit über dir und hängt an deinem Trapez, einem Gurt um die Hüfte. Der Parawing fliegt nah bei dir."],
    ],
    stepsHeading: "Parawing lernen in 6 Schritten",
    stepsIntro: "Such dir einen Tag mit gleichmässigem Wind und glattem Wasser. Nimm dir die ersten Schritte wirklich an Land vor, das spart auf dem Wasser viel Kraft.",
    steps: [
      ["Zuerst foilen können", "Wer schon [Wingfoil](/wingfoil) oder [Pumpfoil](/pumpfoil) fährt, muss nur noch den Schirm lernen. Ohne Foil-Erfahrung lernst du zwei schwierige Dinge gleichzeitig."],
      ["An Land fliegen", "Lass den Parawing auf einer freien Fläche aufgehen, halte ihn ruhig und lenke ihn nach links und rechts. So spürst du, wo er zieht und wo er zusammenfällt."],
      ["Packen und wieder öffnen", "Üb das Zusammenfalten so oft, bis es ohne Hinschauen geht. Knüll ihn auch einmal absichtlich zusammen und sortiere die Leinen wieder."],
      ["Auf dem Wasser starten", "Knie auf dem Board und halte die Stange am farbig markierten Ende nach oben. Öffne zuerst die Enden des Schirms etwas und lass ihn dann los, statt ihn hochzuwerfen."],
      ["Hin und her fahren", "Fahr zuerst nur geradeaus, halte den Schirm stabil und übe den Neustart nach einem Sturz. Erst wenn das klappt, geht es aufs Foil."],
      ["Aufs Foil kommen", "Fall etwas weiter ab als mit dem Wing und lass den Schirm arbeiten. Er hebt dich nicht hoch, das Tempo des Boards muss reichen. Ein paar Pumpbewegungen helfen."],
    ],
    mistakesHeading: "Häufige Fehler",
    mistakes: [
      ["An der Stange ziehen", "Wer den Schirm wie einen Kite zu sich zieht, bremst ihn aus. Er fällt nach hinten und landet im Wasser."],
      ["Zu kleiner Schirm", "Zum Abheben brauchst du genug Zug. Nimm etwa die Grösse, die du bei gleichem Wind als Wing nehmen würdest, höchstens etwas kleiner."],
      ["Zu kleines Board", "Dann bist du nur mit dem Gleichgewicht beschäftigt und hast keine Hand frei für den Schirm."],
      ["Zu früh weit hinausfahren", "Eine Fahrt mit dem Wind ist verlockend, aber der Rückweg gegen den Wind ist mit dem Parawing schwieriger. Bleib nahe am Ufer, bis der Neustart sitzt."],
      ["Hektik bei verdrehten Leinen", "Meist ist es nur eine einzige Drehung. Bleib ruhig und löse sie über die Stange. Wickle die Leinen nie um den Schirm."],
    ],
    kitHeading: "Ausrüstung für den Einstieg",
    kitIntro: "Zahlen findest du hier bewusst keine, weil sie von Gewicht, Wind und Können abhängen. Lass dich beraten und teste, bevor du kaufst.",
    kit: [
      ["Parawing", "Etwa so gross wie der Wing, den du beim gleichen Wind nehmen würdest. Mit genug Zug kommst du leichter aufs Foil."],
      ["Board", "Ein längeres, schmales Board kommt früh ins Laufen und macht den Start einfacher als ein kurzes Wingboard."],
      ["Foil", "Eines, mit dem du auch bei wenig Wind gut abhebst. Ein kleines, schnelles Foil macht den Anfang schwer."],
      ["Leash", "Eine glatte Leash zum Board. An einer Spiralleash verhängen sich die Leinen leicht."],
      ["Schutz", "Helm und Prallschutzweste, dazu je nach Wassertemperatur ein Neoprenanzug."],
    ],
    safetyHeading: "Sicherheit",
    safety: [
      ["Nie bei ablandigem Wind", "Er treibt dich vom Ufer weg. Klappt der Neustart nicht, kommst du aus eigener Kraft kaum zurück."],
      ["Mit dem Board verbunden bleiben", "Das Board hält dich über Wasser, der nasse Schirm nicht. Darum gehört die Leash immer dazu."],
      ["Nicht alleine", "Geh zu zweit und sag jemandem an Land, wohin du fährst und wann du zurück bist."],
      ["Einen Plan B haben", "Überleg vor dem Start, wo du an Land kommst, wenn der Wind einschläft. Ein Handy in einer wasserdichten Hülle hilft."],
      ["Regeln am See", "Sie unterscheiden sich je nach See und Gemeinde. Frag vor dem ersten Mal nach, wo du mit dem Parawing starten darfst."],
      ["Im Notfall", "Sanitätsnotruf 144, allgemeiner Notruf 112."],
    ],
    safetyNote: "Diese Seite ist eine Orientierung. Sie ersetzt keinen Kurs bei einer Wassersportschule.",
    raceHeading: "Parawing auf dem Urnersee",
    race: [
      "So sieht eine Session aus meiner Sicht aus. Das Video ist ungeschnitten, mit allem, was dazugehört.",
      "Auf der Videoseite findest du zwei weitere Parawing-Videos, eines davon mit Sturz und Neustart.",
    ],
    raceLink: "Alle Foil-Videos",
    faqHeading: "Häufige Fragen",
    faq: [
      { q: "Was ist der Unterschied zwischen Parawing und Wing?", a: "Ein Wing ist aufblasbar und behält seine Form. Ein Parawing ist nur aus Stoff und Leinen. Dafür kannst du ihn während der Fahrt zusammenfalten und verstauen.", structured: true },
      { q: "Ist Parawing schwieriger als Wingfoil?", a: "Für die meisten ja. Leinen, Packen und Neustart kommen dazu, und der Schirm hebt dich beim Start kaum an. Wer neu anfängt, lernt darum besser zuerst Wingfoil.", structured: true },
      { q: "Kann man Parawing ohne Foil-Erfahrung lernen?", a: "Möglich ist es, aber deutlich mühsamer. Mit Erfahrung aus Wingfoil oder Pumpfoil kannst du dich ganz auf den Schirm konzentrieren.", structured: true },
      { q: "Welche Grösse brauche ich beim Parawing?", a: "Nimm für den Anfang etwa die gleiche Grösse wie beim Wing im gleichen Wind. Mit einem zu kleinen Schirm fehlt der Zug zum Abheben.", structured: true },
      { q: "Kann man mit dem Parawing Höhe laufen?", a: "Ja, aber schräg gegen den Wind zu fahren ist schwieriger als mit einem Wing, vor allem mit zu viel Zug. Seine Stärke ist das Fahren mit dem Wind.", structured: true },
      { q: "Ist ein Parawing ein Kite?", a: "Nein. Er sieht ähnlich aus, fliegt aber an kurzen Leinen nah bei dir, und du hältst ihn in der Hand. Ob auf deinem See trotzdem Kite-Regeln gelten, fragst du am besten vor Ort.", structured: true },
    ],
    moreHeading: "Weiter zum Thema",
    sources: [
      { label: "Basics Parawingen mit Balz Müller (surf Magazin)", href: SOURCE_SURF.de },
      { label: "Tipps zum Parawing-Lernen (MACkite, Englisch)", href: SOURCE_MACKITE },
      { label: "Einstieg ins Parawing (SROKA, Englisch)", href: SOURCE_SROKA },
    ],
    updated: "Zuletzt überarbeitet am",
  },
  en: {
    title: "Parawing Foiling: How to Get Started",
    description:
      "What is a parawing and how do you learn it? How it differs from a wing, your first steps on land and on the water, common mistakes, gear and safety.",
    name: "How to parawing",
    heading: "HOW TO PARAWING",
    lead: "A parawing is a small fabric canopy you hold by a short bar. It pulls you up onto the foil. Then you pack it away and ride on with your hands free, for example on wind swell. It is easiest to learn if you can already foil.",
    about:
      "I'm Devin Hauser, an iQFOiL and wingfoil racer from Switzerland. Away from racing I also go out with a parawing, for example on Lake Uri.",
    whatHeading: "What is a parawing?",
    what: [
      "A parawing has no inflatable parts. The wind fills the fabric, and short lines connect it to the bar in your hand. The lines to the leading edge are called A-lines and carry most of the load. Some people call it a pocket wing.",
      "Its big advantage is how small it packs. Once you are on the foil you fold the canopy and stow it, for example in a bag on your body. From then on only the wave or your own pumping carries you. When you need power again, you let it open.",
    ],
    compareHeading: "Parawing vs wing foil vs kite",
    compare: [
      ["Parawing", "Can be stowed while you ride. It pulls you forward and gives you hardly any lift. The lines can twist, though."],
      ["Wing", "Keeps its shape and has no lines. You can pull yourself up on it a little at the start. It is more practical for riding back and forth."],
      ["Kite", "Flies far above you on long lines that are attached to the harness you wear. A parawing flies close to you."],
    ],
    stepsHeading: "Learn to parawing in 6 steps",
    stepsIntro: "Pick a day with steady wind and flat water. Do the first steps on land. It saves you a lot of energy on the water.",
    steps: [
      ["Learn to foil first", "If you already [wingfoil](/wingfoil) or [pump foil](/pumpfoil), the canopy is the only new thing. Without foiling experience you are learning two hard things at once."],
      ["Fly it on land", "Let the parawing open in a clear space, hold it steady and steer it left and right. You will feel where it pulls and where it collapses."],
      ["Pack it and open it again", "Practise folding it until you can do it without looking. Bundle it up on purpose too, and sort the lines out again."],
      ["Launch it on the water", "Kneel on the board and keep the colour-marked end of the bar pointing up. Open the tips of the canopy a little first, then let go instead of throwing it up."],
      ["Ride back and forth", "Ride straight at first, keep the canopy stable and practise relaunching after a fall. Only when that works is it time to foil."],
      ["Get onto the foil", "Bear away a little more than you would with a wing and let the canopy work. It does not lift you, so you need enough board speed to take off. A few pumps help."],
    ],
    mistakesHeading: "Common mistakes",
    mistakes: [
      ["Pulling on the bar", "If you pull the canopy towards you like a kite, you stall it. It drops back and lands in the water."],
      ["Canopy too small", "You need enough pull to take off. Choose roughly the size of wing you would use in the same wind, or just slightly smaller."],
      ["Board too small", "Then you are busy keeping your balance and have no hand free for the canopy."],
      ["Going too far too soon", "Riding downwind is tempting, but getting back upwind is harder with a parawing. Stay close to shore until your relaunch is solid."],
      ["Rushing when lines twist", "Most of the time it is a single twist. Stay calm and undo it with the bar. Never wrap the lines around the canopy."],
    ],
    kitHeading: "Gear for getting started",
    kitIntro: "There are no numbers here on purpose, because they depend on your weight, the wind and your skill. Get advice and test before you buy.",
    kit: [
      ["Parawing", "About the same size as the wing you would use in the same wind. With enough pull it is easier to get onto the foil."],
      ["Board", "A longer, narrow board gets moving early and makes the start easier than a short wing board."],
      ["Foil", "One that takes off easily in light wind too. A small, fast foil makes it harder to get started."],
      ["Leash", "A smooth leash to the board. The lines catch easily on a coiled one."],
      ["Protection", "A helmet and an impact vest, plus a wetsuit to suit the water temperature."],
    ],
    safetyHeading: "Safety",
    safety: [
      ["Never in offshore wind", "It pushes you away from the shore. If the relaunch fails, you will struggle to get back on your own."],
      ["Stay attached to your board", "The board keeps you afloat, a wet canopy does not. That is why you always wear a leash."],
      ["Not alone", "Go with someone, and tell a person on land where you are going and when you will be back."],
      ["Have a plan B", "Before you start, decide where you can get ashore if the wind drops. A phone in a waterproof case helps."],
      ["Local rules", "They differ from lake to lake and town to town. Before your first session, ask where you may launch with a parawing."],
      ["In an emergency", "Call 144 for an ambulance in Switzerland, or 112 anywhere in Europe."],
    ],
    safetyNote: "This page is a starting point. It does not replace a lesson at a watersports school.",
    raceHeading: "Parawinging on Lake Uri",
    race: [
      "This is what a session looks like from my point of view. The video is uncut, with nothing left out.",
      "The video page has two more parawing videos, one of them with a crash and relaunch.",
    ],
    raceLink: "All foil videos",
    faqHeading: "Frequently asked questions",
    faq: [
      { q: "What is the difference between a parawing and a wing?", a: "A wing is inflatable and keeps its shape. A parawing is only fabric and lines. In return you can fold it up and stow it while you ride.", structured: true },
      { q: "Is parawinging harder than wingfoiling?", a: "For most people, yes. There are lines, packing and relaunching to learn, and the canopy hardly lifts you at the start. If you are new, learn to wingfoil first.", structured: true },
      { q: "Can you learn to parawing without foiling experience?", a: "It is possible but much harder. With experience from wingfoiling or pump foiling you can focus entirely on the canopy.", structured: true },
      { q: "What size parawing do I need?", a: "To start with, choose roughly the same size as your wing in the same wind. A canopy that is too small does not have the pull to get you flying.", structured: true },
      { q: "Can you ride upwind with a parawing?", a: "Yes, but it is harder than with a wing, especially when you are overpowered. Its strength is riding downwind.", structured: true },
      { q: "Is a parawing a kite?", a: "No. It looks similar, but it flies close to you on short lines and you hold it in your hand. Ask locally whether kite rules still apply to it on your lake.", structured: true },
    ],
    moreHeading: "More on foiling",
    sources: [
      { label: "Parawing basics with Balz Müller (surf Magazin)", href: SOURCE_SURF.en },
      { label: "Tips for learning how to parawing (MACkite)", href: SOURCE_MACKITE },
      { label: "How to get started in parawing (SROKA)", href: SOURCE_SROKA },
    ],
    updated: "Last updated on",
  },
};
