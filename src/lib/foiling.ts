import type { Lang } from "./i18n";
import type { FaqItem } from "./pumpfoil";

/**
 * Übersichtsseite «Was ist Foiling?» (seit 24.12.2026): Texte und Daten für
 * Route, Sitemap und Tests. Bewusst nur mit `import type`: Die Tests laden
 * diese Datei direkt.
 *
 * QUELLEN (alle gelesen am 24.12.2026):
 *   Disziplinen und ihr Antrieb   Duotone Wing & Foiling Helpcenter
 *   Olympische Klassen mit Foil   World Sailing, Paris 2024
 *   E-Foil-Verbot in der Schweiz  Stadt Zürich, Seite Pumpfoiling (RULES_URL)
 * Segelboote auf Foils (gelesen am 27.12.2026, Anlass: Google zeigt die Seite
 * für «what is foiling in sailing» und «foil sailing»):
 *   Motte, AC72, AC75             Wikipedia
 *   F50                           SailGP
 *
 * Bewusst OHNE Zahlen zu Tempo, Wind, Preis und Lerndauer: Sie hängen von
 * Material, Gewicht und Spot ab. NICHT BEHAUPTET: Kurse, Angebote, Resultate.
 */
export const FOILING_PATH = "/foiling";
export const FOILING_PUBLISHED = "2026-12-24";
export const FOILING_UPDATED = "2026-12-27";

type Pair = [title: string, text: string];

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
const SOURCE_OLYMPIC = "https://paris2024.sailing.org/2024/07/09/what-are-the-new-olympic-sailing-classes-at-paris-2024/";
const SOURCE_EFOIL = "https://www.stadt-zuerich.ch/de/stadtleben/sport-und-erholung/gewaesser/pumpfoiling.html";
const SOURCE_MOTH = "https://en.wikipedia.org/wiki/Moth_(dinghy)";
const SOURCE_AC72 = "https://en.wikipedia.org/wiki/AC72";
const SOURCE_AC75 = "https://en.wikipedia.org/wiki/AC75";
const SOURCE_F50 = "https://mediahub.sailgp.com/news/24/beginners-guide-f50-foiling-catamaran/";

export const FOILING_TEXT: Record<Lang, FoilingText> = {
  de: {
    title: "Was ist Foiling? Alle Foil-Arten erklärt",
    description:
      "Foiling heisst: auf einem Hydrofoil über dem Wasser fahren. So funktioniert es beim Segeln, Windsurfen, Wingfoilen und Pumpfoilen, und so fängst du an.",
    name: "Was ist Foiling?",
    heading: "WAS IST FOILING?",
    lead: "Foiling heisst: Unter dem Board sitzt ein Flügel im Wasser, das Hydrofoil. Mit genug Tempo hebt er das Board aus dem Wasser, und du fliegst darüber. Die Foil-Sportarten unterscheiden sich vor allem darin, woher das Tempo kommt: vom Wind, von Wellen, von einem Boot oder von deinen Beinen.",
    about: "Ich bin Devin Hauser, iQFOiL- und Wingfoil-Racer aus der Schweiz. Hier bekommst du die Übersicht. Zu Wingfoil, Windfoil, Pumpfoil, Parawing und iQFOiL gibt es eigene Seiten.",
    howHeading: "Wie funktioniert ein Hydrofoil?",
    how: [
      "Ein Foil besteht aus einem Mast, einem grossen Frontflügel und einem kleineren Stabilisator dahinter. Fährt das Board, strömt Wasser an den Flügeln vorbei und erzeugt Auftrieb, ähnlich wie Luft bei einem Flugzeugflügel.",
      "Ist der Auftrieb gross genug, steigt das Board aus dem Wasser. Nur noch Mast und Flügel bleiben drin. Das bremst viel weniger, darum fühlt sich Foilen leise und leicht an.",
    ],
    howLink: "Wie fliegt ein Foilboard? Schritt für Schritt",
    sailingHeading: "Was ist Foiling beim Segeln?",
    sailing: [
      "Auch Segelboote können foilen. Das Prinzip ist dasselbe wie beim Board: Unter dem Rumpf sitzen Flügel, und mit genug Tempo heben sie das ganze Boot aus dem Wasser. Der Antrieb bleibt der Wind im Segel.",
      "Der Rumpf bremst dann nicht mehr. Darum ist ein foilendes Boot viel schneller als dasselbe Boot im Wasser. Dafür muss die Crew die Flughöhe ständig ausgleichen.",
    ],
    boats: [
      ["Motte (International Moth)", "Eine kleine Jolle für eine Person. Seit 2000 fährt die Klasse mit Foils an Schwert und Ruder."],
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
      { name: "Kitefoil", needs: "Braucht Wind", drive: "Lenkdrachen an Leinen", text: "Ein Kite zieht dich über lange Leinen. Du bist mit einem Trapez verbunden und steuerst den Kite mit einer Stange." },
      { name: "Pumpfoil", needs: "Ohne Wind und Wellen", drive: "Deine Beine", text: "Du startest meist von einem Steg und hältst das Tempo mit deiner Pumpbewegung.", link: { href: "/pumpfoil", label: "Pumpfoil lernen" } },
      { name: "Surffoil", needs: "Braucht Wellen", drive: "Kraft der Welle", text: "Ein kleines Board mit Foil, auch Prone Foil genannt. Du paddelst mit den Armen an, die Welle bringt dich ins Fliegen." },
      { name: "SUP-Foil und Downwind", needs: "Wellen oder Windwellen", drive: "Paddel und Welle", text: "Beim SUP-Foil stehst du auf dem Board und startest mit dem Paddel. Beim Downwind fährst du mit dem Wind von einer Windwelle zur nächsten." },
      { name: "Wakefoil", needs: "Braucht ein Boot", drive: "Boot und Heckwelle", text: "Du startest hinter einem Boot. Es bringt dich auf Tempo, danach trägt dich die Heckwelle." },
      { name: "E-Foil", needs: "In der Schweiz verboten", drive: "Elektromotor", text: "Ein Motor am Foil sorgt für das Tempo, du steuerst es mit einer Fernbedienung. Auf Schweizer Gewässern ist das nicht erlaubt." },
    ],
    startHeading: "Womit anfangen?",
    startIntro: "Es gibt keine beste Foil-Art für alle. Entscheidend ist, was du vor der Haustür hast.",
    start: [
      ["Du hast einen See mit Wind", "Wingfoil passt gut. Den Wing kannst du zuerst an Land und auf einem Board ohne Foil üben."],
      ["Du windsurfst schon", "Windfoil ist der kürzeste Weg. Segel und Stand kennst du, neu ist nur das Foil."],
      ["Du hast einen Steg und keinen Wind", "Pumpfoil braucht am wenigsten Material. Dafür sind Start und Pumpen körperlich streng."],
      ["Du bist noch nie auf einem Board gestanden", "Nimm zuerst einen Kurs mit Leihmaterial. So merkst du, was dir liegt, bevor du etwas kaufst."],
    ],
    olympicHeading: "Foiling an Olympia",
    olympic: [
      "An den Spielen 2024 in Paris gab es drei Segelklassen mit Foil: iQFOiL beim Windsurfen, Formula Kite beim Kiten und den Katamaran Nacra 17. iQFOiL und Formula Kite waren in Paris zum ersten Mal dabei.",
      "Wingfoil und Pumpfoil sind nicht olympisch. Im Wingfoil gibt es aber internationale Regatten, zum Beispiel in der Klasse X-15.",
    ],
    swissHeading: "Foilen in der Schweiz",
    swiss: [
      "Wingfoil, Windfoil und Pumpfoil kommen ohne Motor aus. Wo du starten darfst, regeln die einzelnen Seen, Kantone und Gemeinden. Frag vor dem ersten Mal vor Ort nach.",
      "E-Foils und motorisierte Surfbretter sind in der Schweiz verboten.",
    ],
    swissLink: "Pumpfoil-Spots und Regeln in der Schweiz",
    faqHeading: "Häufige Fragen",
    faq: [
      { q: "Was bedeutet Foiling?", a: "Foiling kommt vom englischen Wort Hydrofoil, dem Flügel unter Wasser. Es heisst, dass ein Board oder ein Boot auf diesem Flügel über dem Wasser fährt statt darauf.", structured: true },
      { q: "Was ist der Unterschied zwischen Foil und Hydrofoil?", a: "Keiner. Hydrofoil ist das vollständige Wort für den Flügel unter Wasser, Foil die Kurzform. Foiling oder Foilen heisst der Sport damit.", structured: true },
      { q: "Welche Foil-Art ist am einfachsten?", a: "Das hängt davon ab, was du schon kannst. Wer windsurft, lernt Windfoil oft schnell. Ohne Vorkenntnisse ist Wingfoil ein guter Einstieg, weil du Wing und Foil getrennt üben kannst.", structured: true },
      { q: "Kann man ohne Wind foilen?", a: "Ja. Beim Pumpfoil hältst du das Tempo mit den Beinen. Surffoil nutzt Wellen und Wakefoil ein Boot.", structured: true },
      { q: "Ist Foilen gefährlich?", a: "Die Flügel sind hart und haben scharfe Kanten. Trag Helm und Prallschutzweste, fahr nur in genug tiefem Wasser und halte Abstand zu anderen.", structured: true },
      { q: "Sind E-Foils in der Schweiz erlaubt?", a: "Nein. E-Foils und motorisierte Surfbretter sind in der Schweiz verboten.", structured: true },
    ],
    moreHeading: "Weiter zum Thema",
    sourcesHeading: "Quellen",
    sources: [
      { label: "Die Foil-Disziplinen im Vergleich (Duotone, Englisch)", href: SOURCE_TYPES },
      { label: "Die neuen Segelklassen in Paris 2024 (World Sailing, Englisch)", href: SOURCE_OLYMPIC },
      { label: "Pumpfoiling: Regeln (Stadt Zürich)", href: SOURCE_EFOIL },
      { label: "Motte (Wikipedia, Englisch)", href: SOURCE_MOTH },
      { label: "AC72 (Wikipedia, Englisch)", href: SOURCE_AC72 },
      { label: "AC75 (Wikipedia, Englisch)", href: SOURCE_AC75 },
      { label: "Der F50 erklärt (SailGP, Englisch)", href: SOURCE_F50 },
    ],
    updated: "Zuletzt überarbeitet am",
  },
  en: {
    title: "What Is Foiling? Hydrofoil Sports Explained",
    description:
      "Foiling means riding above the water on a hydrofoil. How it works in sailing, windsurfing, wing foiling and pump foiling, and which one to start with.",
    name: "What is foiling?",
    heading: "WHAT IS FOILING?",
    lead: "In foiling, a wing called a hydrofoil sits in the water under your board. With enough speed it lifts the board clear of the surface and you fly above the water. What separates the foiling sports is mainly where the speed comes from: wind, waves, a boat or your own legs.",
    about: "I'm Devin Hauser, an iQFOiL and wingfoil racer from Switzerland. This page is the overview. Wingfoiling, windfoiling, pump foiling, parawinging and iQFOiL each have a page of their own.",
    howHeading: "How does a hydrofoil work?",
    how: [
      "A foil has a mast, a large front wing and a smaller stabiliser behind it. As the board moves, water flows past the wings and creates lift, much like air does on an aircraft wing.",
      "Once there is enough lift, the board rises out of the water. Only the mast and the wings stay in. That means far less drag, which is why foiling feels quiet and light.",
    ],
    howLink: "How does a foil board fly? Step by step",
    sailingHeading: "What is foiling in sailing?",
    sailing: [
      "Sailing boats can foil too. The principle is the same as on a board: there are wings under the hull, and with enough speed they lift the whole boat out of the water. The power still comes from the wind in the sail.",
      "The hull then no longer causes drag, so a foiling boat is much faster than the same boat sitting in the water. In return the crew has to keep adjusting the flying height.",
    ],
    boats: [
      ["International Moth", "A small dinghy for one person. The class has used foils on the daggerboard and rudder since 2000."],
      ["America's Cup", "In 2013 the AC72 catamarans were the first boats to foil in the Cup. Today the teams sail the AC75, a foiling boat with a single hull."],
      ["SailGP", "Every team sails the same boat, the F50, which is a foiling catamaran."],
      ["Nacra 17", "The Olympic catamaran on foils, sailed by one woman and one man."],
    ],
    tableHeading: "All types of foiling at a glance",
    tableHead: ["Type", "Power"],
    typesHeading: "The types of foiling in detail",
    types: [
      { name: "Wingfoil", needs: "Needs wind", drive: "Wing in your hands", text: "You hold an inflatable wing freely in your hands. It is not attached to the board and has no long lines.", link: { href: "/wingfoil", label: "How to wingfoil" } },
      { name: "Windfoil", needs: "Needs wind", drive: "Sail on the board", text: "Windsurfing with a foil. The sail stands on the board with its own mast. iQFOiL is the Olympic class of it.", link: { href: "/windfoil", label: "How to windfoil" } },
      { name: "Parawing", needs: "Needs wind", drive: "Small canopy in your hand", text: "The canopy pulls you onto the foil. Then you fold it up and ride on with your hands free.", link: { href: "/parawing", label: "How to parawing" } },
      { name: "Kitefoil", needs: "Needs wind", drive: "Kite on lines", text: "A kite pulls you on long lines. You are attached with a harness and steer the kite with a bar." },
      { name: "Pump foil", needs: "No wind, no waves", drive: "Your legs", text: "You usually start from a dock and keep up the speed with your own pumping.", link: { href: "/pumpfoil", label: "Learn to pump foil" } },
      { name: "Surf foil", needs: "Needs waves", drive: "The wave", text: "A small board with a foil, also called prone foiling. You paddle in with your arms and the wave gets you flying." },
      { name: "SUP foil and downwind", needs: "Waves or wind swell", drive: "Paddle and wave", text: "On a SUP foil you stand on the board and start with the paddle. In downwind foiling you ride with the wind from one bump to the next." },
      { name: "Wake foil", needs: "Needs a boat", drive: "Boat and its wake", text: "You start behind a boat. It gets you up to speed, and then its wake carries you." },
      { name: "E-foil", needs: "Banned in Switzerland", drive: "Electric motor", text: "A motor on the foil provides the speed and you control it with a remote. It is not allowed on Swiss waters." },
    ],
    startHeading: "Which one should you start with?",
    startIntro: "There is no single best type for everyone. What matters is what you have on your doorstep.",
    start: [
      ["You have a lake with wind", "Wingfoiling is a good fit. You can practise with the wing on land first, then on a board without a foil."],
      ["You already windsurf", "Windfoiling is the shortest route. You know the sail and the stance, so only the foil is new."],
      ["You have a dock and no wind", "Pump foiling needs the least equipment. The start and the pumping are hard physical work, though."],
      ["You have never stood on a board", "Take a course with rental equipment first. You will find out what suits you before you buy anything."],
    ],
    olympicHeading: "Foiling at the Olympics",
    olympic: [
      "At the 2024 Games in Paris there were three sailing classes on foils: iQFOiL in windsurfing, Formula Kite in kiteboarding and the Nacra 17 catamaran. For iQFOiL and Formula Kite it was the first time.",
      "Wingfoiling and pump foiling are not Olympic. Wingfoiling does have international racing, for example in the X-15 class.",
    ],
    swissHeading: "Foiling in Switzerland",
    swiss: [
      "Wingfoiling, windfoiling and pump foiling need no motor. Where you may launch is decided by each lake, canton and municipality. Ask locally before your first session.",
      "E-foils and motorised surfboards are banned in Switzerland.",
    ],
    swissLink: "Pump foil spots and rules in Switzerland",
    faqHeading: "Frequently asked questions",
    faq: [
      { q: "What does foiling mean?", a: "Foiling comes from hydrofoil, the wing under water. It means that a board or a boat rides above the water on that wing instead of on the surface.", structured: true },
      { q: "What is the difference between a foil and a hydrofoil?", a: "There is none. Hydrofoil is the full word for the wing under water and foil is the short form. Foiling is the sport you do with it.", structured: true },
      { q: "Which type of foiling is easiest?", a: "It depends on what you can already do. Windsurfers often pick up windfoiling quickly. Without experience, wingfoiling is a good way in, because you can practise the wing and the foil separately.", structured: true },
      { q: "Can you foil without wind?", a: "Yes. In pump foiling your legs keep up the speed. Surf foiling uses waves and wake foiling uses a boat.", structured: true },
      { q: "Is foiling dangerous?", a: "The wings are hard and have sharp edges. Wear a helmet and an impact vest, ride only where the water is deep enough and keep your distance from others.", structured: true },
      { q: "Are e-foils allowed in Switzerland?", a: "No. E-foils and motorised surfboards are banned in Switzerland.", structured: true },
    ],
    moreHeading: "More on foiling",
    sourcesHeading: "Sources",
    sources: [
      { label: "The foiling disciplines compared (Duotone)", href: SOURCE_TYPES },
      { label: "The new Olympic sailing classes at Paris 2024 (World Sailing)", href: SOURCE_OLYMPIC },
      { label: "Pump foiling rules (City of Zurich, in German)", href: SOURCE_EFOIL },
      { label: "International Moth (Wikipedia)", href: SOURCE_MOTH },
      { label: "AC72 (Wikipedia)", href: SOURCE_AC72 },
      { label: "AC75 (Wikipedia)", href: SOURCE_AC75 },
      { label: "The F50 explained (SailGP)", href: SOURCE_F50 },
    ],
    updated: "Last updated on",
  },
};
