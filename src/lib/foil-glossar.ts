import type { Lang } from "./i18n";

/**
 * Foil-Glossar (seit 25.12.2026): Texte und Daten für Route, Sitemap und Tests.
 * Bewusst nur mit `import type`: Die Tests laden diese Datei direkt.
 *
 * QUELLEN (alle gelesen am 25.12.2026): GONG «Foil Glossary», REAL Watersports
 * «Anatomy of a Foil», surf Magazin «Foil Basics», MACkite «Foil Terminology».
 * X-15: Klassenregeln (World Sailing, Änderungen ab 1.1.2026, gelesen am
 * 28.12.2026). Das Material ist je Kategorie vorgeschrieben, nicht für alle gleich.
 * Übrige Fahr- und Rennbegriffe sind allgemeines Segel- und Foil-Grundwissen.
 *
 * REGELN: Jeder Begriff hat eine feste `id` (Sprungmarke, in beiden Sprachen
 * gleich, nie ändern). Der erste Satz beantwortet die Frage allein, damit er
 * auch ohne den Rest stimmt. Keine Masse, Preise oder Marken.
 */
export const GLOSSARY_PATH = "/foil-glossar";
export const GLOSSARY_PUBLISHED = "2026-12-25";
export const GLOSSARY_UPDATED = "2026-12-30";

export type GlossaryLink =
  | "/foiling" | "/iqfoil" | "/windfoil" | "/wingfoil" | "/wingfoil/tack" | "/pumpfoil" | "/parawing"
  | "/videos/how-a-foil-board-flies" | "/videos/foil-jibe" | "/videos/foil-light-wind" | "/videos/x-15-wingfoil-racing";

export type GlossaryTerm = {
  id: string;
  term: string;
  text: string;
  link?: { href: GlossaryLink; label: string };
};

export type GlossaryText = {
  title: string;
  description: string;
  name: string;
  heading: string;
  lead: string;
  about: string;
  jump: string;
  groups: { id: string; heading: string; terms: GlossaryTerm[] }[];
  moreHeading: string;
  sourcesHeading: string;
  sources: { label: string; href: string }[];
  updated: string;
};

const SOURCE_GONG = "https://www.gong-galaxy.com/en/blogs/magazine/lexique-du-foil";
const SOURCE_REAL = "https://www.realwatersports.com/blogs/news/anatomy-of-a-foil-understanding-the-basic-parts-of-a-hydrofoil";
const SOURCE_SURF = "https://www.surf-magazin.de/windsurfen/szene-und-events/fahrtechnik-foil-basics-teil-1/";
const SOURCE_MACKITE = "https://www.mackiteboarding.com/news/wake-foiling-terminology-explained/";
const SOURCE_X15 = "https://media.sailing.org/sailing/wp-content/uploads/2025/12/24165908/X-15_CRC_2026-01-01-1.pdf";

export const GLOSSARY_TEXT: Record<Lang, GlossaryText> = {
  de: {
    title: "Foil-Glossar: Begriffe einfach erklärt",
    description:
      "Mast, Fuselage, Aspect Ratio, Ventilation, Touchdown: Die wichtigsten Begriffe aus Wingfoil, Windfoil, Pumpfoil und Foil-Racing, kurz und einfach erklärt.",
    name: "Foil-Glossar",
    heading: "FOIL-GLOSSAR",
    lead: "Beim Foilen fallen viele englische Wörter. Hier findest du die wichtigsten Begriffe in einem Satz erklärt, mit dem, was sie für dich auf dem Wasser bedeuten.",
    about: "Ich bin Devin Hauser, iQFOiL- und Wingfoil-Racer aus der Schweiz. So erkläre ich die Wörter, die ich beim Training und im Rennen brauche.",
    jump: "Direkt zu",
    groups: [
      {
        id: "material",
        heading: "Material",
        terms: [
          { id: "foil", term: "Foil (Hydrofoil)", text: "Das Foil ist der Flügel unter dem Board, der es aus dem Wasser hebt. Gemeint ist meist das ganze Teil: Mast, Fuselage, Frontflügel und Stabilisator.", link: { href: "/videos/how-a-foil-board-flies", label: "Wie fliegt ein Foilboard?" } },
          { id: "mast", term: "Mast", text: "Der Mast verbindet das Board mit dem Foil. Ein langer Mast gibt dir mehr Spielraum in Wellen, ein kurzer kommt schneller aus dem Wasser und braucht weniger Tiefe." },
          { id: "fuselage", term: "Fuselage", text: "Die Fuselage ist das Längsrohr, das Frontflügel und Stabilisator verbindet. Eine lange Fuselage fliegt ruhiger, eine kurze dreht leichter." },
          { id: "front-wing", term: "Frontflügel (Front Wing)", text: "Der Frontflügel ist der grosse Flügel vorn und erzeugt den Hauptteil des Auftriebs. Gross hebt er früh ab, klein ist er schneller." },
          { id: "stabilizer", term: "Stabilisator (Heckflügel, Stab, Tail Wing)", text: "Der Stabilisator ist der kleine Flügel hinten und hält das Foil im Gleichgewicht. Ein grösserer fliegt stabiler, ein kleinerer reagiert schneller." },
          { id: "shim", term: "Shim", text: "Ein Shim ist ein dünner Keil am Stabilisator, mit dem du seinen Winkel änderst. Schon eine kleine Änderung verschiebt den Druck zwischen vorderem und hinterem Fuss." },
          { id: "mast-plate", term: "Mastplatte und Track", text: "Mit der Mastplatte schraubst du das Foil in zwei Schienen am Board, die Tracks. Schiebst du es nach vorn, hebt das Board früher ab, nach hinten fliegt es ruhiger." },
          { id: "tuttle-box", term: "Tuttle Box", text: "Die Tuttle Box ist ein Kasten im Board, in den der Mast von unten gesteckt und verschraubt wird. Sie kommt vor allem beim Windfoil vor. Der Kasten muss für Foils verstärkt sein.", link: { href: "/windfoil", label: "Windfoil lernen" } },
          { id: "wing", term: "Wing", text: "Der Wing ist der aufblasbare Flügel, den du beim Wingfoilen frei in den Händen hältst.", link: { href: "/wingfoil", label: "Wingfoil lernen" } },
          { id: "parawing", term: "Parawing", text: "Ein Parawing ist ein kleiner Schirm aus Stoff an kurzen Leinen, den du während der Fahrt zusammenfalten und verstauen kannst.", link: { href: "/parawing", label: "Parawing lernen" } },
          { id: "boom", term: "Boom (Gabelbaum)", text: "Der Boom ist die Stange, an der du Segel oder Wing hältst. Beim Windsurfen heisst er auf Deutsch Gabelbaum." },
          { id: "leash", term: "Leash", text: "Die Leash ist die Leine zwischen dir und dem Board oder dem Wing. Sie sorgt dafür, dass dein Material nach einem Sturz bei dir bleibt." },
          { id: "volume", term: "Volumen", text: "Das Volumen sagt in Litern, wie viel Auftrieb ein Board im Stehen hat. Viel Volumen trägt dich auch ohne Fahrt, mit wenig sinkst du ein und musst im Wasser starten." },
        ],
      },
      {
        id: "form",
        heading: "Form und Masse",
        terms: [
          { id: "surface-area", term: "Fläche", text: "Die Fläche gibt die Grösse des Frontflügels an, meist in Quadratzentimetern. Mehr Fläche hebt dich bei weniger Tempo, bremst aber, wenn du schnell fahren willst." },
          { id: "wingspan", term: "Spannweite (Span)", text: "Die Spannweite ist der Abstand von einer Flügelspitze zur anderen. Mehr Spannweite gleitet besser, dreht aber träger." },
          { id: "chord", term: "Flächentiefe (Chord)", text: "Die Flächentiefe ist die Breite des Flügels von vorn nach hinten. Ein tiefer Flügel hebt früh und verzeiht mehr, erzeugt aber mehr Widerstand." },
          { id: "aspect-ratio", term: "Aspect Ratio (Streckung)", text: "Die Aspect Ratio beschreibt, wie lang und schmal ein Flügel ist. High Aspect heisst lang und schmal: Das gleitet weit und ist schnell. Low Aspect heisst kurz und breit: Das ist gutmütig und wendig." },
          { id: "dihedral", term: "Dihedral und Anhedral", text: "Beim Dihedral zeigen die Flügelspitzen nach oben, beim Anhedral nach unten. Die Form beeinflusst, wie stabil das Foil in der Kurve liegt." },
          { id: "angle-of-attack", term: "Anstellwinkel", text: "Der Anstellwinkel ist der Winkel, in dem das Wasser auf den Flügel trifft. Mehr Winkel gibt mehr Auftrieb, zu viel lässt die Strömung abreissen." },
          { id: "rake", term: "Rake", text: "Rake heisst, wie stark Mast und Foil gegenüber dem Board geneigt sind. Damit stellst du ein, wie viel Druck du auf dem vorderen Fuss brauchst." },
        ],
      },
      {
        id: "physik",
        heading: "Was im Wasser passiert",
        terms: [
          { id: "lift", term: "Auftrieb (Lift)", text: "Auftrieb ist die Kraft, die dein Board aus dem Wasser hebt. Er wächst mit dem Tempo, mit der Flügelfläche und mit dem Anstellwinkel." },
          { id: "drag", term: "Widerstand (Drag)", text: "Widerstand ist alles, was dich bremst. Sobald das Board aus dem Wasser kommt, sinkt er stark. Darum fühlt sich Foilen so leicht an." },
          { id: "stall", term: "Stall (Strömungsabriss)", text: "Beim Stall reisst die Strömung am Flügel ab, und der Auftrieb bricht ein. Das passiert, wenn du zu langsam oder der Winkel zu steil ist." },
          { id: "ventilation", term: "Ventilation", text: "Bei der Ventilation zieht das Foil Luft von der Oberfläche an, und der Auftrieb ist plötzlich weg. Oft beginnt es, wenn eine Flügelspitze aus dem Wasser schaut." },
          { id: "cavitation", term: "Kavitation", text: "Bei der Kavitation bilden sich am Flügel Dampfblasen, weil der Druck im Wasser sehr tief wird. Das ist vor allem bei sehr hohem Tempo ein Thema. Anders als bei der Ventilation kommt keine Luft von oben." },
          { id: "apparent-wind", term: "Scheinbarer Wind", text: "Der scheinbare Wind ist der Wind, den du während der Fahrt spürst: der echte Wind und dein Fahrtwind zusammen. Je schneller du fährst, desto mehr kommt er von vorn." },
        ],
      },
      {
        id: "fahren",
        heading: "Fahren und Manöver",
        terms: [
          { id: "take-off", term: "Take-off (Abheben)", text: "Der Take-off ist der Moment, in dem das Board das Wasser verlässt. Du brauchst dafür genug Tempo und musst sofort mehr Gewicht nach vorn bringen.", link: { href: "/videos/foil-light-wind", label: "Bei wenig Wind aufs Foil kommen" } },
          { id: "pumping", term: "Pumpen", text: "Pumpen heisst, mit den Beinen im Rhythmus zu be- und entlasten, damit das Foil Tempo bekommt. Beim Pumpfoil hält dich das allein in der Luft.", link: { href: "/pumpfoil", label: "Pumpfoil lernen" } },
          { id: "glide", term: "Glide (Gleiten)", text: "Der Glide ist die Strecke, die dein Foil ohne neuen Antrieb weiterfliegt. Je besser der Glide, desto weniger musst du pumpen." },
          { id: "dockstart", term: "Dockstart", text: "Beim Dockstart springst du von einem Steg auf das fahrende Board und fliegst sofort los.", link: { href: "/pumpfoil", label: "Pumpfoil lernen in 5 Schritten" } },
          { id: "touchdown", term: "Touchdown", text: "Beim Touchdown setzt das Board kurz auf dem Wasser auf. Das kostet Tempo, muss aber nicht das Ende des Flugs sein." },
          { id: "breach", term: "Breach", text: "Beim Breach kommt der Frontflügel aus dem Wasser. Der Auftrieb ist weg, und das Board fällt. Bring früh genug Gewicht nach vorn, dann bleibt er unten." },
          { id: "foil-jibe", term: "Halse (Jibe)", text: "Bei der Halse drehst du mit dem Wind im Rücken auf den anderen Bug. Auf dem Foil ist das Ziel, dabei durchzufliegen.", link: { href: "/videos/foil-jibe", label: "Foil-Halse lernen" } },
          { id: "tack", term: "Wende (Tack)", text: "Bei der Wende drehst du durch den Wind auf den anderen Bug. Anders als bei der Halse verlierst du dabei keine Höhe, brauchst aber viel Restschwung.", link: { href: "/wingfoil/tack", label: "Wingfoil-Wende lernen" } },
          { id: "switch", term: "Switch", text: "Switch fährst du, wenn deine Füsse anders stehen als gewohnt. Nach einer Halse ohne Fusswechsel fährst du automatisch switch." },
          { id: "heelside-toeside", term: "Heelside und Toeside", text: "Heelside heisst, du fährst oder drehst über die Fersen. Toeside heisst, es geht über die Zehen." },
          { id: "downwind", term: "Downwind", text: "Downwind heisst, mit dem Wind zu fahren und dabei von einer Windwelle zur nächsten zu gleiten. Du startest an einem Ort und kommst an einem anderen an." },
          { id: "bump", term: "Bump", text: "Ein Bump ist eine kleine Windwelle, die dich ein Stück mitträgt. Beim Downwind verbindest du einen Bump mit dem nächsten." },
        ],
      },
      {
        id: "racing",
        heading: "Racing",
        terms: [
          { id: "iqfoil", term: "iQFOiL", text: "iQFOiL ist die olympische Windsurf-Klasse mit Foil. In jeder Altersklasse fahren alle das gleiche Board und das gleiche Foil.", link: { href: "/iqfoil", label: "Was ist iQFOiL?" } },
          { id: "x-15", term: "X-15", text: "X-15 ist eine Rennklasse im Wingfoil mit Einheitsmaterial. Board, Foil und Wing-Grössen sind für jede Kategorie vorgeschrieben.", link: { href: "/videos/x-15-wingfoil-racing", label: "X-15 Wingfoil-Racing erklärt" } },
          { id: "one-design", term: "One Design", text: "One Design heisst, dass alle mit gleichem Material starten. So entscheidet, wer besser fährt, und nicht, wer besseres Material hat." },
          { id: "windward-leeward", term: "Luv und Lee", text: "Luv ist die Seite, von der der Wind kommt. Lee ist die Seite, zu der er weht." },
          { id: "upwind", term: "Upwind (Höhe laufen)", text: "Upwind fährst du schräg gegen den Wind. Direkt dagegen geht es nicht, darum fährst du im Zickzack und machst dazwischen eine Wende." },
          { id: "vmg", term: "VMG", text: "VMG steht für «Velocity Made Good» und sagt, wie schnell du genau gegen den Wind oder mit dem Wind vorankommst. Mehr Tempo hilft gegen den Wind wenig, wenn du dafür zu tief fährst." },
          { id: "layline", term: "Layline", text: "Die Layline ist die gedachte Linie, auf der du die nächste Boje ohne weiteres Manöver erreichst. Drehst du zu früh, brauchst du zwei Manöver mehr." },
        ],
      },
    ],
    moreHeading: "Weiter zum Thema",
    sourcesHeading: "Quellen",
    sources: [
      { label: "Foil Basics: wichtige Begriffe (surf Magazin)", href: SOURCE_SURF },
      { label: "Foil Glossary (GONG, Englisch)", href: SOURCE_GONG },
      { label: "Anatomy of a Foil (REAL Watersports, Englisch)", href: SOURCE_REAL },
      { label: "Foil Terminology (MACkite, Englisch)", href: SOURCE_MACKITE },
      { label: "Klassenregeln der X-15, Änderungen ab 1.1.2026 (World Sailing, PDF, Englisch)", href: SOURCE_X15 },
    ],
    updated: "Zuletzt überarbeitet am",
  },
  en: {
    title: "Foiling Glossary: Foil Terms Explained",
    description:
      "Mast, fuselage, aspect ratio, ventilation, touchdown: the key terms from wingfoiling, windfoiling, pump foiling and foil racing, explained in plain words.",
    name: "Foiling glossary",
    heading: "FOILING GLOSSARY",
    lead: "Foiling comes with a lot of jargon. Here are the key terms, each explained in one sentence, plus what they mean for you on the water.",
    about: "I'm Devin Hauser, an iQFOiL and wingfoil racer from Switzerland. This is how I explain the words I use in training and racing.",
    jump: "Jump to",
    groups: [
      {
        id: "material",
        heading: "Gear",
        terms: [
          { id: "foil", term: "Foil (hydrofoil)", text: "The foil is the wing under the board that lifts it out of the water. People usually mean the whole unit: mast, fuselage, front wing and stabiliser.", link: { href: "/videos/how-a-foil-board-flies", label: "How does a foil board fly?" } },
          { id: "mast", term: "Mast", text: "The mast connects the board to the foil. A long mast gives you more room in waves. A short one leaves the water sooner and needs less depth." },
          { id: "fuselage", term: "Fuselage", text: "The fuselage is the bar that joins the front wing and the stabiliser. A long fuselage flies more steadily, a short one turns more easily." },
          { id: "front-wing", term: "Front wing", text: "The front wing is the large wing at the front and creates most of the lift. A big one takes off early, a small one is faster." },
          { id: "stabilizer", term: "Stabiliser (rear wing, stab, tail wing)", text: "The stabiliser is the small wing at the back that keeps the foil balanced. A larger one is steadier, a smaller one reacts faster." },
          { id: "shim", term: "Shim", text: "A shim is a thin wedge at the stabiliser that changes its angle. Even a small change shifts the pressure between your front and back foot." },
          { id: "mast-plate", term: "Mast plate and tracks", text: "The mast plate bolts the foil into two rails in the board, the tracks. Slide it forward and the board lifts earlier. Slide it back and it flies more calmly." },
          { id: "tuttle-box", term: "Tuttle box", text: "A tuttle box is a slot in the board that takes the top of the mast, held by screws. It is mostly used in windfoiling. The box has to be reinforced for foils.", link: { href: "/windfoil", label: "How to windfoil" } },
          { id: "wing", term: "Wing", text: "The wing is the inflatable wing you hold freely in your hands when you wingfoil.", link: { href: "/wingfoil", label: "How to wingfoil" } },
          { id: "parawing", term: "Parawing", text: "A parawing is a small fabric canopy on short lines that you can fold up and stow while you ride.", link: { href: "/parawing", label: "How to parawing" } },
          { id: "boom", term: "Boom", text: "The boom is the bar you hold the sail or the wing by." },
          { id: "leash", term: "Leash", text: "The leash is the line between you and your board or wing. It keeps your gear with you after a fall." },
          { id: "volume", term: "Volume", text: "Volume tells you in litres how much a board floats. High volume carries you even when you are not moving. With little volume you sink and have to start in the water." },
        ],
      },
      {
        id: "form",
        heading: "Shape and size",
        terms: [
          { id: "surface-area", term: "Surface area", text: "Surface area is the size of the front wing, usually given in square centimetres. More area lifts you at lower speed but slows you down when you want to go fast." },
          { id: "wingspan", term: "Wingspan", text: "Wingspan is the distance from one wing tip to the other. More span glides better but turns more slowly." },
          { id: "chord", term: "Chord", text: "The chord is the width of the wing from front to back. A deep wing lifts early and is more forgiving, but creates more drag." },
          { id: "aspect-ratio", term: "Aspect ratio", text: "Aspect ratio describes how long and narrow a wing is. High aspect means long and narrow: it glides far and is fast. Low aspect means short and wide: it is forgiving and turns easily." },
          { id: "dihedral", term: "Dihedral and anhedral", text: "With dihedral the wing tips point up, with anhedral they point down. The shape affects how stable the foil feels in a turn." },
          { id: "angle-of-attack", term: "Angle of attack", text: "The angle of attack is the angle at which the water meets the wing. More angle gives more lift, too much makes the flow break away." },
          { id: "rake", term: "Rake", text: "Rake is how far the mast and foil are tilted relative to the board. It sets how much pressure you need on your front foot." },
        ],
      },
      {
        id: "physik",
        heading: "What happens in the water",
        terms: [
          { id: "lift", term: "Lift", text: "Lift is the force that raises your board out of the water. It grows with speed, wing area and angle of attack." },
          { id: "drag", term: "Drag", text: "Drag is everything that slows you down. It falls sharply once the board leaves the water, which is why foiling feels so light." },
          { id: "stall", term: "Stall", text: "In a stall the flow breaks away from the wing and the lift collapses. It happens when you are too slow or the angle is too steep." },
          { id: "ventilation", term: "Ventilation", text: "Ventilation means the foil sucks in air from the surface and suddenly loses its lift. It often starts when a wing tip pokes out of the water." },
          { id: "cavitation", term: "Cavitation", text: "In cavitation, vapour bubbles form on the wing because the pressure in the water drops very low. It is mainly an issue at very high speed. Unlike ventilation, no air comes in from above." },
          { id: "apparent-wind", term: "Apparent wind", text: "Apparent wind is the wind you feel while riding: the real wind and the wind from your own speed combined. The faster you go, the more it comes from the front." },
        ],
      },
      {
        id: "fahren",
        heading: "Riding and manoeuvres",
        terms: [
          { id: "take-off", term: "Take-off", text: "Take-off is the moment the board leaves the water. You need enough speed and have to move your weight forward straight away.", link: { href: "/videos/foil-light-wind", label: "Getting on foil in light wind" } },
          { id: "pumping", term: "Pumping", text: "Pumping means loading and unloading the foil with your legs in a rhythm to gain speed. In pump foiling that alone keeps you in the air.", link: { href: "/pumpfoil", label: "Learn to pump foil" } },
          { id: "glide", term: "Glide", text: "Glide is how far your foil keeps flying without new power. The better the glide, the less you have to pump." },
          { id: "dockstart", term: "Dock start", text: "In a dock start you jump from a dock onto the moving board and fly straight away.", link: { href: "/pumpfoil", label: "Learn to pump foil in 5 steps" } },
          { id: "touchdown", term: "Touchdown", text: "In a touchdown the board briefly touches the water. It costs you speed but does not have to end the flight." },
          { id: "breach", term: "Breach", text: "In a breach the front wing comes out of the water. The lift is gone and the board drops. Move your weight forward early enough and it stays down." },
          { id: "foil-jibe", term: "Jibe (gybe)", text: "In a jibe you turn onto the other tack with the wind behind you. On a foil the goal is to keep flying all the way through.", link: { href: "/videos/foil-jibe", label: "Learn the foil jibe" } },
          { id: "tack", term: "Tack", text: "In a tack you turn through the wind onto the other side. Unlike in a jibe you lose no ground upwind, but you need plenty of momentum.", link: { href: "/wingfoil/tack", label: "How to tack a wing foil" } },
          { id: "switch", term: "Switch", text: "You ride switch when your feet are the other way round from normal. After a jibe without changing your feet you end up riding switch." },
          { id: "heelside-toeside", term: "Heelside and toeside", text: "Heelside means you ride or turn over your heels. Toeside means over your toes." },
          { id: "downwind", term: "Downwind", text: "Downwind means riding with the wind and gliding from one bump to the next. You start in one place and finish in another." },
          { id: "bump", term: "Bump", text: "A bump is a small wind wave that carries you for a while. On a downwinder you link one bump to the next." },
        ],
      },
      {
        id: "racing",
        heading: "Racing",
        terms: [
          { id: "iqfoil", term: "iQFOiL", text: "iQFOiL is the Olympic windsurfing class on foils. Within each age group, everyone races the same board and the same foil.", link: { href: "/iqfoil", label: "What is iQFOiL?" } },
          { id: "x-15", term: "X-15", text: "X-15 is a one-design wingfoil racing class. The board, the foil and the wing sizes are fixed for each division.", link: { href: "/videos/x-15-wingfoil-racing", label: "X-15 wingfoil racing explained" } },
          { id: "one-design", term: "One design", text: "One design means everyone starts with the same equipment. The better rider wins, not the better gear." },
          { id: "windward-leeward", term: "Windward and leeward", text: "Windward is the side the wind comes from. Leeward is the side it blows towards." },
          { id: "upwind", term: "Upwind", text: "Upwind you ride at an angle towards the wind. You cannot go straight into it, so you zigzag and tack in between." },
          { id: "vmg", term: "VMG", text: "VMG stands for velocity made good and tells you how fast you are really moving straight upwind or downwind. Going upwind, more speed helps little if you have to sail too low for it." },
          { id: "layline", term: "Layline", text: "The layline is the imaginary line on which you reach the next mark without another manoeuvre. Turn too early and you need two extra ones." },
        ],
      },
    ],
    moreHeading: "More on foiling",
    sourcesHeading: "Sources",
    sources: [
      { label: "Foil basics: key terms (surf Magazin, in German)", href: SOURCE_SURF },
      { label: "Foil Glossary (GONG)", href: SOURCE_GONG },
      { label: "Anatomy of a Foil (REAL Watersports)", href: SOURCE_REAL },
      { label: "Foil Terminology (MACkite)", href: SOURCE_MACKITE },
      { label: "X-15 class rules, changes from 1 January 2026 (World Sailing, PDF)", href: SOURCE_X15 },
    ],
    updated: "Last updated on",
  },
};
