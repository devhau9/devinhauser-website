import type { Pair } from "./guide";
import type { Lang } from "./i18n";
import type { FaqItem } from "./pumpfoil";

/**
 * Übersichtsseite «Was ist Foiling?» (seit 24.12.2026): Texte und Daten für
 * Route, Sitemap und Tests. Bewusst nur mit `import type`: Die Tests laden
 * diese Datei direkt.
 *
 * QUELLEN (alle gelesen am 28.12.2026):
 *   Disziplinen und ihr Antrieb   Duotone Wing & Foiling Helpcenter
 *   Aufbau, Aufgabe der Flügel    Wikipedia, Foilboard
 *   «Tragflügel», foilende Boote  Wikipedia, Tragflügelboot (de), Sailing hydrofoil (en)
 *   Motte, AC72, AC75             Wikipedia
 *   F50                           SailGP
 *   Surffoil: Schwierigkeit       Duotone (Prone Foiling); Vaikobi (Vergleich mit Surfen)
 *   Kleine Bewegungen, Übung      surf Magazin, Interview Bernd Flessner
 *   Windfoil: Vorkenntnisse       RYA, Kurs «Windsurfing Foiling First Flights»
 *   Wing: handlich, erst ohne     surf Magazin, Ratgeber «Windsurf-Foilen lernen»
 *   Foil auf grossem Board
 *   Pumpfoil: Start vom Steg      Tonic Mag, Dock Starting
 *   Olympische Klassen mit Foil   World Sailing, Paris 2024
 *   Wingfoil statt Kite           World Sailing, Sitzung des Rats vom November 2026;
 *                                 Sail-World 301998 (Kurzadresse, im langen Pfad steht
 *                                 das Jahr künftiger Spiele)
 *   E-Foil-Verbot in der Schweiz  Bundesamt für Verkehr, dazu Art. 121 Abs. 5 BSV
 *   Neue Regeln geplant           Bundeskanzlei und EFV, Auszug «Ziele des Bundesrates 2027», S. 92
 *
 * NACHFÜHREN: Olympia-Absatz nach dem Entscheid von World Sailing (bis Ende Mai
 * 2027), E-Foil-Antwort, sobald die neue Binnenschifffahrtsverordnung (BSV) gilt.
 *
 * Bewusst OHNE Zahlen zu Tempo, Wind, Preis und Lerndauer: Sie hängen von
 * Material, Gewicht und Spot ab. NICHT BEHAUPTET: Kurse, Angebote, Resultate.
 */
export const FOILING_PATH = "/foiling";
export const FOILING_PUBLISHED = "2026-12-24";
export const FOILING_UPDATED = "2026-12-28";

export type FoilType = {
  name: string;
  /** Was es dafür braucht, kurz für die Tabelle. */
  needs: string;
  /** Woher das Tempo kommt, kurz für die Tabelle. */
  drive: string;
  text: string;
  /** Eigene Seite zum Thema, falls es eine gibt. */
  link?: { href: "/wingfoil" | "/windfoil" | "/pumpfoil" | "/parawing"; label: string };
};

export type FoilingText = {
  /** Titel-Fragment, das Layout hängt « | Devin Hauser» an. */
  title: string;
  description: string;
  name: string;
  heading: string;
  lead: string;
  about: string;
  howHeading: string;
  how: string[];
  howLink: string;
  sailingHeading: string;
  sailing: string[];
  boats: Pair[];
  tableHeading: string;
  tableHead: [string, string];
  typesHeading: string;
  types: FoilType[];
  hardHeading: string;
  hard: string;
  hardPoints: Pair[];
  startHeading: string;
  startIntro: string;
  start: Pair[];
  olympicHeading: string;
  olympic: string[];
  swissHeading: string;
  swiss: string[];
  swissLink: string;
  faqHeading: string;
  faq: FaqItem[];
  moreHeading: string;
  sourcesHeading: string;
  sources: { label: string; href: string }[];
  updated: string;
};

const SOURCE_TYPES =
  "https://duotone-wing-and-foiling-helpcenter.gorgias.help/en-US/what-are-the-differences-between-the-various-foil-disciplines---wing--prone--kite--windsurf--downwind--wake--pump--sup-463016";
const SOURCE_FOILBOARD = "https://en.wikipedia.org/wiki/Foilboard";
const SOURCE_BOATS = {
  de: "https://de.wikipedia.org/wiki/Tragfl%C3%BCgelboot",
  en: "https://en.wikipedia.org/wiki/Sailing_hydrofoil",
};
const SOURCE_MOTH = "https://en.wikipedia.org/wiki/Moth_(dinghy)";
const SOURCE_AC72 = "https://en.wikipedia.org/wiki/AC72";
const SOURCE_AC75 = "https://en.wikipedia.org/wiki/AC75";
const SOURCE_F50 = "https://mediahub.sailgp.com/news/24/beginners-guide-f50-foiling-catamaran/";
const SOURCE_PRONE = "https://duotone-wing-and-foiling-helpcenter-copy.gorgias.help/en-US/how-difficult-is-prone-foiling-1798060";
const SOURCE_SURFING = "https://www.vaikobi.com/blogs/news/foil-surfing-what-is-it-and-how-does-it-work";
const SOURCE_FLESSNER = {
  de: "https://www.surf-magazin.de/windsurfen/how-to/fahrtechnik/foil-fahrtechnik-mit-bernd-flessner-das-richtige-material-und-die-ersten-meter-auf-dem-foil/",
  en: "https://www.surf-magazin.de/en/windsurfing/how-to/tutorials/foil-riding-technique-with-bernd-flessner-the-right-kit-and-your-first-few-metres-on-the-foil/",
};
const SOURCE_SURF_DAY = {
  de: "https://www.surf-magazin.de/windsurfen/how-to/tipps-und-tricks/ratgeber-windsurf-foilen-lernen-von-null-auf-foil-an-einem-tag/",
  en: "https://www.surf-magazin.de/en/windsurfing/how-to/tips-and-tricks/guide-learn-to-foil-windsurf-from-zero-to-foil-in-one-day/",
};
const SOURCE_RYA = "https://www.rya.org.uk/course-finder/windsurfing-foiling-first-flights/";
const SOURCE_DOCK = "https://www.tonicmag.com/articles/issue26/dock-starting-why-pumping-is-the-master-skill-for-every-foiler/";
const SOURCE_OLYMPIC = "https://paris2024.sailing.org/2024/07/09/what-are-the-new-olympic-sailing-classes-at-paris-2024/";
const SOURCE_COUNCIL = "https://www.sailing.org/2026/11/23/world-sailing-council-unanimously-approves-new-para-classification-rules/";
const SOURCE_KITE = "https://www.sail-world.com/news/301998/";
const SOURCE_EFOIL = "https://www.bav.admin.ch/de/freizeitschifffahrt";
const SOURCE_REVISION = "https://www.efd.admin.ch/dam/de/sd-web/f7XO6yGUAltF/auszug-2027-bund.pdf";

export const FOILING_TEXT: Record<Lang, FoilingText> = {
  de: {
    title: "Was ist Foilen? Foiling einfach erklärt",
    description:
      "Foilen heisst: auf einem Hydrofoil über dem Wasser fahren. So funktioniert Foiling, so schwer ist es, und diese Arten gibt es, mit Segel, Wing oder ohne Wind.",
    name: "Was ist Foiling?",
    heading: "WAS IST FOILING?",
    lead: "Foilen, auf Englisch Foiling, ist ein Wassersport: Ein Flügel unter Wasser hebt dein Board oder Boot an, und du fährst über dem Wasser statt darauf. Der Flügel heisst Hydrofoil, kurz Foil. Er trägt dich, sobald du genug Tempo hast. Die Foil-Sportarten unterscheiden sich vor allem darin, woher dieses Tempo kommt: vom Wind, von Wellen, von einem Boot oder von deinen Beinen.",
    about: "Ich bin Devin Hauser, iQFOiL- und Wingfoil-Racer aus der Schweiz. Hier bekommst du die Übersicht. Zu Wingfoil, Windfoil, Pumpfoil, Parawing und iQFOiL gibt es eigene Seiten.",
    howHeading: "Wie funktioniert ein Hydrofoil?",
    how: [
      "Mit Foil meint man beim Board meist das ganze Teil: Mast, Fuselage, Frontflügel und Stabilisator. Die Fuselage ist das Längsrohr unten am Mast. Vorn sitzt daran der grosse Frontflügel, hinten der kleinere Stabilisator. Fährt das Board, strömt Wasser am Frontflügel vorbei und erzeugt Auftrieb, ähnlich wie Luft bei einem Flugzeugflügel. Der Stabilisator hält das Board ruhig.",
      "Ist der Auftrieb gross genug, steigt das Board aus dem Wasser. Nur noch Mast und Flügel bleiben drin. Das bremst viel weniger, darum ist Foilen leise und fühlt sich leicht an.",
    ],
    howLink: "Wie fliegt ein Foilboard? Schritt für Schritt",
    sailingHeading: "Was ist Foiling beim Segeln?",
    sailing: [
      "Auch Segelboote können foilen. Das Prinzip ist dasselbe wie beim Board: Unter dem Rumpf sitzen Flügel, und mit genug Tempo heben sie das ganze Boot aus dem Wasser. Der Antrieb bleibt der Wind im Segel.",
      "Der Rumpf bremst dann nicht mehr. Darum ist ein foilendes Boot viel schneller als dasselbe Boot im Wasser. Dafür muss die Crew die Flughöhe ständig korrigieren.",
    ],
    boats: [
      ["Motte (International Moth)", "Eine kleine Jolle für eine Person. Ab 2000 kamen Foils an Schwert und Ruder dazu. Motten ohne Foil gibt es noch, sie sind aber viel langsamer."],
      ["America's Cup", "2013 flogen die Katamarane der Klasse AC72 zum ersten Mal im Cup auf Foils. Heute segeln die Teams den AC75, ein foilendes Boot mit nur einem Rumpf."],
      ["SailGP", "Alle Teams fahren das gleiche Boot, den F50, einen foilenden Katamaran."],
      ["Nacra 17", "Der olympische Katamaran mit Foils, gesegelt von einer Frau und einem Mann."],
    ],
    tableHeading: "Alle Foil-Arten auf einen Blick",
    tableHead: ["Foil-Art", "Antrieb"],
    typesHeading: "Die Foil-Arten im Einzelnen",
    types: [
      { name: "Wingfoil", needs: "Braucht Wind", drive: "Wing in den Händen", text: "Du hältst einen aufblasbaren Wing frei in den Händen. Er ist nicht mit dem Board verbunden und hat keine langen Leinen.", link: { href: "/wingfoil", label: "Wingfoil lernen" } },
      { name: "Windfoil", needs: "Braucht Wind", drive: "Segel am Board", text: "Windsurfen mit Foil. Das Segel steht mit einem Mast auf dem Board. iQFOiL ist die olympische Klasse davon.", link: { href: "/windfoil", label: "Windfoil lernen" } },
      { name: "Parawing", needs: "Braucht Wind", drive: "Kleiner Schirm in der Hand", text: "Der Schirm zieht dich aufs Foil. Danach faltest du ihn zusammen und fährst mit freien Händen weiter.", link: { href: "/parawing", label: "Parawing lernen" } },
      { name: "Kitefoil", needs: "Braucht Wind", drive: "Lenkdrachen an Leinen", text: "Ein Kite zieht dich über lange Leinen. Er hängt an deinem Trapez, einem Gurt um die Hüfte. Du steuerst ihn mit einer Stange." },
      { name: "Pumpfoil", needs: "Ohne Wind und Wellen", drive: "Deine Beine", text: "Du startest meist von einem Steg. Dann halten deine Beine das Tempo: Du drückst das Board im Rhythmus nach unten und lässt es wieder steigen. Das heisst Pumpen.", link: { href: "/pumpfoil", label: "Pumpfoil lernen" } },
      { name: "Surffoil", needs: "Braucht Wellen", drive: "Kraft der Welle", text: "Wellenreiten mit einem Foil unter dem Board, auch Prone Foil genannt. Du paddelst mit den Armen an, die Welle bringt dich ins Fliegen." },
      { name: "SUP-Foil und Downwind", needs: "Wellen oder Windwellen", drive: "Paddel und Welle", text: "Beim SUP-Foil stehst du auf dem Board und startest mit dem Paddel. Beim Downwind fährst du mit dem Wind von einer Windwelle zur nächsten." },
      { name: "Wakefoil", needs: "Braucht ein Boot", drive: "Boot und Heckwelle", text: "Du startest hinter einem Boot. Es bringt dich auf Tempo, danach trägt dich die Heckwelle." },
      { name: "E-Foil", needs: "In der Schweiz verboten", drive: "Elektromotor", text: "Ein Motor am Foil sorgt für das Tempo, du steuerst es mit einer Fernbedienung." },
    ],
    hardHeading: "Wie schwer ist Foilen?",
    hard: "Foilen braucht Übung. Wie viel, hängt davon ab, welche Foil-Art du wählst und was du schon kannst. Neu ist überall dasselbe: Du musst zusätzlich die Flughöhe halten. Das Foil reagiert schon, wenn du dein Gewicht nur wenig verschiebst. Kleine, ruhige Bewegungen reichen meist.",
    hardPoints: [
      ["Ist Foilen schwerer als Surfen?", "In der Welle ja. Du musst anpaddeln und aufstehen wie beim Surfen und dazu das Foil im Gleichgewicht halten. Surffoil gilt als eine der schwierigsten Foil-Arten."],
      ["Windfoil", "Gut machbar, wenn du schon sicher in den Fussschlaufen windsurfst. Ohne diese Basis lernst du Segel und Foil gleichzeitig, und das ist deutlich schwerer."],
      ["Wingfoil", "Du kannst es aufteilen: zuerst den Wing an Land üben, dann auf einem grossen Board ohne Foil fahren, erst danach mit Foil."],
      ["Pumpfoil", "Der Start vom Steg gehört zum Schwierigsten beim Foilen. Danach kommt das ganze Tempo aus deinen Beinen, und das ist streng."],
      ["Was es leichter macht", "Glattes Wasser, ein stabiles Board und kurze Flüge. Tempo aufbauen, kurz abheben, kontrolliert aufsetzen und wieder von vorn."],
    ],
    startHeading: "Womit anfangen?",
    startIntro: "Es gibt keine beste Foil-Art für alle. Entscheidend ist, was du vor der Haustür hast.",
    start: [
      ["Du hast einen See mit Wind", "[Wingfoil](/wingfoil) passt gut. Das Material ist handlich, und windsurfen musst du dafür nicht können."],
      ["Du windsurfst schon", "[Windfoil](/windfoil) ist der kürzeste Weg, denn das Segel kennst du schon."],
      ["Du hast einen Steg und keinen Wind", "[Pumpfoil](/pumpfoil) geht auch bei Flaute und auf glattem Wasser. Du brauchst nur Board, Foil und Schutzausrüstung."],
      ["Du bist noch nie auf einem Board gestanden", "Nimm zuerst einen Kurs mit Leihmaterial. So merkst du, was dir liegt, bevor du etwas kaufst. Willst du mit einem Segel anfangen, lies zuerst, [wie du windsurfen lernst](/windsurfing)."],
    ],
    olympicHeading: "Foiling an Olympia",
    olympic: [
      "An den Spielen 2024 in Paris gab es drei Segelklassen mit Foil: iQFOiL beim Windsurfen, Formula Kite beim Kiten und den Katamaran Nacra 17. iQFOiL und Formula Kite waren in Paris zum ersten Mal dabei.",
      "Wingfoil ist noch nicht olympisch, Pumpfoil auch nicht. Im November 2026 lehnte der Rat des Weltverbands World Sailing den Vorschlag ab, die Kite-Wettbewerbe für spätere Spiele durch Wingfoil zu ersetzen. Endgültig ist das noch nicht: Ein neuer Entscheid soll bis Ende Mai 2027 fallen. Internationale Regatten im Wingfoil gibt es schon, zum Beispiel in der Klasse X-15.",
    ],
    swissHeading: "Foilen in der Schweiz",
    swiss: [
      "Wingfoil, Windfoil und Pumpfoil kommen ohne Motor aus. Wo du starten darfst, hängt von See, Kanton und Gemeinde ab. Frag vor dem ersten Mal vor Ort nach.",
      "E-Foils und motorisierte Surfbretter sind in der Schweiz verboten.",
    ],
    swissLink: "Pumpfoil-Spots und Regeln in der Schweiz",
    faqHeading: "Häufige Fragen",
    faq: [
      { q: "Was bedeutet Foilen?", a: "Foilen heisst: Ein Board oder ein Boot fährt über dem Wasser, getragen von einem Flügel, der unter Wasser liegt. Foilen und Foiling bedeuten dasselbe. Das Wort kommt vom englischen Hydrofoil.", structured: true },
      { q: "Was heisst Foil auf Deutsch?", a: "Tragflügel oder Tragfläche. Ein Boot mit solchen Flügeln heisst Tragflügelboot. Im Boardsport sagt man fast immer Foil. Das ist die Kurzform von Hydrofoil und bedeutet dasselbe.", structured: true },
      { q: "Welche Foil-Art ist am einfachsten?", a: "Das hängt davon ab, was du schon kannst. Wer windsurft, lernt Windfoil oft schnell. Ohne Vorkenntnisse ist Wingfoil ein guter Einstieg, weil du Wing und Foil getrennt üben kannst.", structured: true },
      { q: "Kann man ohne Segel, Wind oder Motor foilen?", a: "Ja. Beim Pumpfoil hältst du das Tempo nur mit den Beinen, und beim Surffoil schiebt dich die Welle. Wakefoil geht auch ohne Wind, braucht aber ein Boot.", structured: true },
      { q: "Ist Foilen gefährlich?", a: "Die Flügel sind hart und haben scharfe Kanten. Trag Helm und Prallschutzweste, fahr nur in genug tiefem Wasser und halte Abstand zu anderen.", structured: true },
      { q: "Sind E-Foils in der Schweiz erlaubt?", a: "Nein. E-Foils sind in der Schweiz verboten, Stand Dezember 2026. Laut Bundesamt für Verkehr dürfen Surfbretter keinen Motor haben, egal ob mit oder ohne Foil. Der Bund will die Schifffahrtsverordnung überarbeiten, und dabei geht es auch um neue Wassersportgeräte. Ob sich für E-Foils etwas ändert, ist offen.", structured: true },
    ],
    moreHeading: "Weiter zum Thema",
    sourcesHeading: "Quellen",
    sources: [
      { label: "Die Foil-Disziplinen im Vergleich (Duotone, Englisch)", href: SOURCE_TYPES },
      { label: "Foilboard: Aufbau und Auftrieb (Wikipedia, Englisch)", href: SOURCE_FOILBOARD },
      { label: "Tragflügelboot (Wikipedia)", href: SOURCE_BOATS.de },
      { label: "Motte (Wikipedia, Englisch)", href: SOURCE_MOTH },
      { label: "AC72 (Wikipedia, Englisch)", href: SOURCE_AC72 },
      { label: "AC75 (Wikipedia, Englisch)", href: SOURCE_AC75 },
      { label: "Der F50 erklärt (SailGP, Englisch)", href: SOURCE_F50 },
      { label: "Wie schwierig ist Prone Foiling? (Duotone, Englisch)", href: SOURCE_PRONE },
      { label: "Foil-Surfen im Vergleich mit Surfen (Vaikobi, Englisch)", href: SOURCE_SURFING },
      { label: "Die ersten Meter auf dem Foil, Interview mit Bernd Flessner (surf Magazin)", href: SOURCE_FLESSNER.de },
      { label: "Windsurf-Foilen lernen, mit Abschnitt zum Wing (surf Magazin)", href: SOURCE_SURF_DAY.de },
      { label: "Windfoil-Schnupperkurs, Voraussetzungen (RYA, Englisch)", href: SOURCE_RYA },
      { label: "Pumpfoil: der Start vom Steg (Tonic Mag, Englisch)", href: SOURCE_DOCK },
      { label: "Die neuen Segelklassen in Paris 2024 (World Sailing, Englisch)", href: SOURCE_OLYMPIC },
      { label: "Beschlüsse des Rats, November 2026 (World Sailing, Englisch)", href: SOURCE_COUNCIL },
      { label: "Rat lehnt Wingfoil statt Kite ab (Sail-World, Englisch)", href: SOURCE_KITE },
      { label: "Freizeitschifffahrt: Motorverbot für Surfbretter (Bundesamt für Verkehr)", href: SOURCE_EFOIL },
      { label: "Geplante Revision der Schifffahrtsverordnung (Bundeskanzlei und Finanzverwaltung, PDF, S. 92)", href: SOURCE_REVISION },
    ],
    updated: "Zuletzt überarbeitet am",
  },
  en: {
    title: "What Is Foiling? Hydrofoil Sports Explained",
    description:
      "Foiling means riding above the water on a hydrofoil. How it works in sailing, windsurfing and wing foiling, how hard it is and which type to start with.",
    name: "What is foiling?",
    heading: "WHAT IS FOILING?",
    lead: "Foiling, also called hydrofoiling, is a water sport where a wing under the water lifts your board or boat, so you ride above the surface instead of on it. The wing is called a hydrofoil, or foil for short. It carries you once you have enough speed. What separates the foiling sports is mainly where that speed comes from: wind, waves, a boat or your own legs.",
    about: "I'm Devin Hauser, an iQFOiL and wingfoil racer from Switzerland. This page is the overview. Wingfoiling, windfoiling, pump foiling, parawinging and iQFOiL each have a page of their own.",
    howHeading: "How does a hydrofoil work?",
    how: [
      "On a board, foil usually means the whole unit: mast, fuselage, front wing and stabiliser. The fuselage is the bar at the bottom of the mast. It holds the large front wing at the front and the smaller stabiliser at the back. As the board moves, water flows past the front wing and creates lift, much like air does on an aircraft wing. The stabiliser keeps the board steady.",
      "Once there is enough lift, the board rises out of the water. Only the mast and the wings stay in. That means far less drag, which is why foiling feels quiet and light.",
    ],
    howLink: "How does a foil board fly? Step by step",
    sailingHeading: "What is foiling in sailing?",
    sailing: [
      "Sailing boats can foil too. The principle is the same as on a board: there are wings under the hull, and with enough speed they lift the whole boat out of the water. The power still comes from the wind in the sail.",
      "The hull then no longer causes drag, so a foiling boat is much faster than the same boat sitting in the water. But the crew has to keep adjusting the flying height.",
    ],
    boats: [
      ["International Moth", "A small dinghy for one person. From 2000 the class began to use foils on the daggerboard and rudder. Moths without foils are still sailed, but they are much slower."],
      ["America's Cup", "In 2013 the AC72 catamarans were the first boats to foil in the Cup. Today the teams sail the AC75, a foiling boat with a single hull."],
      ["SailGP", "Every team sails the same boat, the F50, which is a foiling catamaran."],
      ["Nacra 17", "The Olympic catamaran on foils, sailed by one woman and one man."],
    ],
    tableHeading: "All types of foiling at a glance",
    tableHead: ["Type", "Power"],
    typesHeading: "The types of foiling in detail",
    types: [
      { name: "Wingfoil", needs: "Needs wind", drive: "Wing in your hands", text: "You hold an inflatable wing freely in your hands. It is not attached to the board and has no long lines.", link: { href: "/wingfoil", label: "How to wingfoil" } },
      { name: "Windfoil", needs: "Needs wind", drive: "Sail on the board", text: "Windsurfing with a foil. The sail is attached to the board with a mast. iQFOiL is the Olympic windfoil class.", link: { href: "/windfoil", label: "How to windfoil" } },
      { name: "Parawing", needs: "Needs wind", drive: "Small canopy in your hand", text: "The canopy pulls you onto the foil. Then you fold it up and ride on with your hands free.", link: { href: "/parawing", label: "How to parawing" } },
      { name: "Kitefoil", needs: "Needs wind", drive: "Kite on lines", text: "A kite pulls you on long lines. It is attached to the harness you wear, and you steer it with a bar." },
      { name: "Pump foil", needs: "No wind, no waves", drive: "Your legs", text: "You usually start from a dock. Then your legs keep up the speed: you press the board down and let it rise again in a steady rhythm. This is called pumping.", link: { href: "/pumpfoil", label: "Learn to pump foil" } },
      { name: "Surf foil", needs: "Needs waves", drive: "The wave", text: "Surfing waves with a foil under the board, also called foil surfing or prone foiling. You paddle in with your arms and the wave gets you flying." },
      { name: "SUP foil and downwind", needs: "Waves or wind swell", drive: "Paddle and wave", text: "On a SUP foil you stand on the board and start with the paddle. In downwind foiling you ride with the wind from one bump to the next." },
      { name: "Wake foil", needs: "Needs a boat", drive: "Boat and its wake", text: "You start behind a boat. It gets you up to speed, and then its wake carries you." },
      { name: "E-foil", needs: "Banned in Switzerland", drive: "Electric motor", text: "A motor on the foil provides the speed and you control it with a remote." },
    ],
    hardHeading: "How hard is foiling?",
    hard: "Foiling takes practice. How much depends on the type you choose and on what you can already do. The new part is the same in all of them: you also have to hold your flying height. The foil reacts to even a small shift of weight, so small, calm movements are usually enough.",
    hardPoints: [
      ["Is foiling harder than surfing?", "On a wave, yes. You have to paddle in and pop up as in surfing, and balance the foil on top of that. Surf foiling is seen as one of the hardest types of foiling."],
      ["Windfoiling", "Quite doable if you already windsurf confidently in the footstraps. Without that base you learn the sail and the foil at the same time, which is much harder."],
      ["Wingfoiling", "You can split it up: practise with the wing on land first, then ride a big board without a foil, and only then add the foil."],
      ["Pump foiling", "The start from a dock is one of the hardest things to do on a foil. After that all the speed comes from your legs, and that is hard work."],
      ["What makes it easier", "Flat water, a stable board and short flights. Build speed, lift off briefly, touch down under control and start again."],
    ],
    startHeading: "Which one should you start with?",
    startIntro: "There is no single best type for everyone. What matters is what you have on your doorstep.",
    start: [
      ["You have a lake with wind", "[Wingfoiling](/wingfoil) is a good fit. The gear is easy to carry, and you don't need to know how to windsurf."],
      ["You already windsurf", "[Windfoiling](/windfoil) is the shortest route, because you already know the sail."],
      ["You have a dock and no wind", "[Pump foiling](/pumpfoil) also works without wind and on flat water. All you need is a board, a foil and protective gear."],
      ["You have never stood on a board", "Take a course with rental equipment first. You will find out what suits you before you buy anything. If you want to start with a sail, read [how to start windsurfing](/windsurfing) first."],
    ],
    olympicHeading: "Foiling at the Olympics",
    olympic: [
      "At the 2024 Games in Paris there were three sailing classes on foils: iQFOiL in windsurfing, Formula Kite in kiteboarding and the Nacra 17 catamaran. For iQFOiL and Formula Kite it was the first time.",
      "Wingfoiling is not Olympic yet, and neither is pump foiling. In November 2026 the Council of World Sailing, the sport's world governing body, rejected a proposal to replace the kite events with wingfoiling for later Games. That is not final yet: a new decision is due by the end of May 2027. Wingfoiling already has international racing, for example in the X-15 class.",
    ],
    swissHeading: "Foiling in Switzerland",
    swiss: [
      "Wingfoiling, windfoiling and pump foiling need no motor. Where you may launch depends on the lake, the canton and the municipality. Ask locally before your first session.",
      "E-foils and motorised surfboards are banned in Switzerland.",
    ],
    swissLink: "Pump foil spots and rules in Switzerland",
    faqHeading: "Frequently asked questions",
    faq: [
      { q: "What does foiling mean?", a: "Foiling means that a board or a boat rides above the water, carried by a wing that is under the surface. The word comes from hydrofoil, the name of that wing.", structured: true },
      { q: "What is the difference between a foil and a hydrofoil?", a: "There is none. Hydrofoil is the full word for the wing under water and foil is the short form. Foiling is the sport you do with it.", structured: true },
      { q: "Which type of foiling is easiest?", a: "It depends on what you can already do. Windsurfers often pick up windfoiling quickly. Without experience, wingfoiling is a good way in, because you can practise the wing and the foil separately.", structured: true },
      { q: "Can you foil without wind, a sail or a motor?", a: "Yes. In pump foiling your legs alone keep up the speed, and in surf foiling the wave pushes you. Wake foiling also works without wind, but it needs a boat.", structured: true },
      { q: "Is foiling dangerous?", a: "The wings are hard and have sharp edges. Wear a helmet and an impact vest, ride only where the water is deep enough and keep your distance from others.", structured: true },
      { q: "Are e-foils allowed in Switzerland?", a: "No. As of December 2026, e-foils are still banned in Switzerland. According to the Federal Office of Transport, surfboards may not have a motor, with or without a foil. The Swiss government plans to revise the rules for lakes and rivers, and that includes new kinds of water sports equipment. It is not yet clear whether anything will change for e-foils.", structured: true },
    ],
    moreHeading: "More on foiling",
    sourcesHeading: "Sources",
    sources: [
      { label: "The foiling disciplines compared (Duotone)", href: SOURCE_TYPES },
      { label: "Foilboard: parts and lift (Wikipedia)", href: SOURCE_FOILBOARD },
      { label: "Sailing boats on hydrofoils (Wikipedia)", href: SOURCE_BOATS.en },
      { label: "International Moth (Wikipedia)", href: SOURCE_MOTH },
      { label: "AC72 (Wikipedia)", href: SOURCE_AC72 },
      { label: "AC75 (Wikipedia)", href: SOURCE_AC75 },
      { label: "The F50 explained (SailGP)", href: SOURCE_F50 },
      { label: "How difficult is prone foiling? (Duotone)", href: SOURCE_PRONE },
      { label: "Foil surfing compared with surfing (Vaikobi)", href: SOURCE_SURFING },
      { label: "First metres on the foil, interview with Bernd Flessner (surf Magazin)", href: SOURCE_FLESSNER.en },
      { label: "Learning to windsurf foil, with a section on the wing (surf Magazin)", href: SOURCE_SURF_DAY.en },
      { label: "Windfoil taster course, requirements (RYA)", href: SOURCE_RYA },
      { label: "Pump foiling: starting from a dock (Tonic Mag)", href: SOURCE_DOCK },
      { label: "The new Olympic sailing classes at Paris 2024 (World Sailing)", href: SOURCE_OLYMPIC },
      { label: "Council decisions, November 2026 (World Sailing)", href: SOURCE_COUNCIL },
      { label: "Council rejects wingfoiling instead of kiting (Sail-World)", href: SOURCE_KITE },
      { label: "Leisure boating: motor ban for surfboards (Federal Office of Transport, in German)", href: SOURCE_EFOIL },
      { label: "Planned revision of the navigation rules (Federal Chancellery and Finance Administration, PDF in German, p. 92)", href: SOURCE_REVISION },
    ],
    updated: "Last updated on",
  },
};
