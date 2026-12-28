import type { Lang } from "./i18n";

/**
 * Material, Steg und Preise auf /pumpfoil (seit 26.12.2026). Eigene Datei,
 * weil die Zahlen aus fremden Quellen stammen und veralten können. Es sind
 * Preise für MATERIAL in Shops. Preise für Lektionen bleiben verboten, das
 * prüft tests/pumpfoil.test.ts.
 *
 * QUELLEN (alle gelesen am 26.12.2026):
 *   Flügel 1700 bis 2100 cm² bei 80 kg, Mast 75 bis 82 cm, Board 10 bis
 *   15 Liter und rund 3'4", Steg 10 bis 70 cm     Benjamin May, surf Magazin
 *   Grosses Wingfoil-Board ungeeignet             Duotone, Pump Foiling FAQ
 *   Etwas grösseres Board für den Anfang          boot Düsseldorf
 *   Flügel nach Gewicht, Setpreise                Startersets im Kite-Shop
 *   Setpreis CHF 1970.50                          Surfside Shop
 */
export const GEAR_CHECKED = "2026-12-26";

type GearText = {
  sizeHeading: string;
  sizeIntro: string;
  sizeHead: [string, string];
  sizeRows: [string, string][];
  sizeNote: string;
  points: [string, string][];
  dockHeading: string;
  dockIntro: string;
  dock: [string, string][];
  priceHeading: string;
  price: string[];
  sourcesHeading: string;
  sources: { label: string; href: string }[];
};

const MAY = {
  de: "https://www.surf-magazin.de/wingsurfen/how-to/fahrtechnik/pumpfoilen-benjamin-may-zeigt-technik-und-tricks-zum-starten/",
  en: "https://www.surf-magazin.de/en/wingsurfing/how-to/tutorials/pump-foiling-benjamin-may-shows-technique-and-tricks-for-starting/",
};
const DUOTONE = "https://www.duotonesports.com/en/foiling/boards/pump-boards";
const BOOT = "https://origin-www.boot.com/en/Media_News/Topic_Surf_Sport/Beginner/Pumpfoiling_for_beginners";
const KITE_SHOP = "https://kite-shop.ch/pump-foil-sets";
const SURFSIDE = "https://surfside-shop.ch/slingshot-pumpfoil-set-2026-allround-dockstart-paket-pumpfoi+set+1-p.html";

export const GEAR_TEXT: Record<Lang, GearText> = {
  de: {
    sizeHeading: "Welche Pumpfoil-Grösse passt zu dir?",
    sizeIntro: "Am wichtigsten ist der Frontflügel. Je schwerer du bist, desto mehr Fläche brauchst du. So sind Startersets nach Körpergewicht eingeteilt:",
    sizeHead: ["Dein Gewicht", "Frontflügel"],
    sizeRows: [
      ["bis 80 kg", "1800 cm²"],
      ["70 bis 100 kg", "1880 cm²"],
      ["75 bis 110 kg", "2100 cm²"],
    ],
    sizeNote: "Angaben zu drei Startersets verschiedener Marken. Pumpfoiler Benjamin May empfiehlt bei 80 kg zum Start 1700 bis 2100 cm².",
    points: [
      ["Mast", "75 bis 82 cm. Lieber etwas kürzer als zu lang, denn damit spürst du das Foil direkter."],
      ["Board", "Rund 1 Meter lang, mit 10 bis 15 Litern. Am Anfang darf es etwas grösser sein, dann triffst du es bei der Landung leichter."],
      ["Kann ich mein Wingfoil-Board nehmen?", "Ein grosses eignet sich nicht. Es ist zum Starten und Pumpen zu lang und zu breit. Einen Wingfoil-Frontflügel mit 1600 bis 2100 cm² kannst du dagegen brauchen."],
    ],
    dockHeading: "Welcher Steg eignet sich?",
    dockIntro: "Nicht jeder Steg passt für den Dockstart. Darauf kommt es an:",
    dock: [
      ["Höhe", "10 bis 70 cm über dem Wasser."],
      ["Anlauf", "Platz für drei bis vier grosse Schritte, falls du mit Anlauf startest."],
      ["Darunter", "Keine Pfosten am Rand, an denen der Flügel anschlagen kann."],
      ["Wasser", "Deutlich tiefer, als dein Mast lang ist, dazu glatt und möglichst ohne Wind."],
    ],
    priceHeading: "Was kostet ein Pumpfoil-Set?",
    price: [
      "Neue Komplettsets kosteten am 26. Dezember 2026 in zwei Schweizer Shops rund CHF 1950 bis 2900. Dazu kommen Helm, Prallschutzweste und je nach Wasser ein Neoprenanzug.",
      "Günstiger wird es gebraucht. Prüfe dann Schrauben, Kanten und Risse am Mast. Miete zuerst, wenn du kannst. So merkst du, ob dir die Grösse passt.",
    ],
    sourcesHeading: "Quellen zu Material und Steg",
    sources: [
      { label: "surf Magazin: Benjamin May zeigt Technik und Tricks zum Starten", href: MAY.de },
      { label: "Duotone: Pump Foiling FAQ (Englisch)", href: DUOTONE },
      { label: "boot Düsseldorf: Pumpfoiling für Einsteiger (Englisch)", href: BOOT },
      { label: "Andy's Kite Shop: Pumpfoil-Sets", href: KITE_SHOP },
      { label: "Surfside Shop: Pumpfoil-Set", href: SURFSIDE },
    ],
  },
  en: {
    sizeHeading: "Pump foil size guide for beginners",
    sizeIntro: "The front wing matters most. The heavier you are, the more area you need. This is how starter sets are matched to body weight:",
    sizeHead: ["Your weight", "Front wing"],
    sizeRows: [
      ["up to 80 kg (176 lb)", "1800 cm²"],
      ["70 to 100 kg (154 to 220 lb)", "1880 cm²"],
      ["75 to 110 kg (165 to 243 lb)", "2100 cm²"],
    ],
    sizeNote: "Figures for three starter sets from different brands. Pump foiler Benjamin May recommends 1700 to 2100 cm² to start with at 80 kg.",
    points: [
      ["Mast", "75 to 82 cm. If in doubt, go a little shorter, because you feel the foil more directly."],
      ["Board", "About 1 metre long, with 10 to 15 litres. At the start it can be a little bigger, so it is easier to land on."],
      ["Can I use my wing foil board?", "A big one is not suitable. It is too long and too wide for starting and pumping. A wing foil front wing of 1600 to 2100 cm² will work, though."],
    ],
    dockHeading: "What makes a good dock?",
    dockIntro: "Not every dock works for a dock start. This is what counts:",
    dock: [
      ["Height", "10 to 70 cm above the water."],
      ["Run-up", "Room for three to four big steps, if you use a run-up."],
      ["Underneath", "No posts along the edge that the wing could hit."],
      ["Water", "Flat, with as little wind as possible, and much deeper than your mast is long."],
    ],
    priceHeading: "How much does a pump foil cost?",
    price: [
      "On 26 December 2026, new complete sets cost around CHF 1950 to 2900 in two Swiss shops. You also need a helmet, an impact vest and, depending on the water, a wetsuit.",
      "Used gear is cheaper. Check the screws and edges, and look for cracks in the mast. Rent first if you can, to find out whether the size suits you.",
    ],
    sourcesHeading: "Sources for gear and docks",
    sources: [
      { label: "surf Magazin: Benjamin May shows technique and tricks for starting", href: MAY.en },
      { label: "Duotone: Pump Foiling FAQ", href: DUOTONE },
      { label: "boot Düsseldorf: Pumpfoiling for beginners", href: BOOT },
      { label: "Andy's Kite Shop: pump foil sets (in German)", href: KITE_SHOP },
      { label: "Surfside Shop: pump foil set (in German)", href: SURFSIDE },
    ],
  },
};
