import type { Lang } from "./i18n";
import type { FaqItem } from "./pumpfoil";

/**
 * Texte der Seite /foil-racing: Devins eigenes Windsurf-Spiel im Browser.
 *
 * BELEGT (gelesen am 25.12.2026 auf foilracing3d.com):
 * - Startmenü: sechs Reviere (Silvaplana, Garda, Lanzarote, Cádiz, Kiel,
 *   Hyères), Course Race, Slalom, Classic Slalom, Multiplayer, Leaderboard.
 * - how-to-play.html: Wind je Revier, Steuerung, Startregeln, Wende, Halse,
 *   Geist, Rangliste, Level, Konto freiwillig.
 * - multiplayer-windsurf-game.html: privater Raum bis 12 Fahrer mit Code aus
 *   vier Buchstaben; öffentliche Rennen in Silvaplana, Samstag und Sonntag
 *   19–22 Uhr, alle 30 Minuten, bis 50 Fahrer.
 * - press.html: Spiel auf Englisch, Küsten und Gelände aus offenen Karten- und
 *   Höhendaten im Massstab 1:1.
 *
 * BEWUSST NICHT im Text: Spielerzahlen, Bewertungen, Downloads (nicht belegt).
 */

export const FOIL_RACING_PATH = "/foil-racing";
export const FOIL_RACING_UPDATED = "2026-12-28";
export const GAME_URL = "https://foilracing3d.com/";

export const VENUE_IDS = ["silvaplana", "gardasee", "lanzarote", "cadiz", "kiel", "hyeres"] as const;
export type VenueId = (typeof VENUE_IDS)[number];

/** Eigene (englische) Seite je Revier auf foilracing3d.com, alle geprüft am 25.12.2026. */
const VENUE_SLUG: Record<VenueId, string> = {
  silvaplana: "silvaplana",
  gardasee: "lake-garda",
  lanzarote: "lanzarote",
  cadiz: "cadiz",
  kiel: "kiel",
  hyeres: "hyeres",
};
export const venueUrl = (id: VenueId) => `${GAME_URL}${VENUE_SLUG[id]}-windsurf-game.html`;

/** Eigene Bildschirmfotos aus dem Spiel, auf 3:2 zugeschnitten. */
export const venueImage = (id: VenueId) => ({
  src: `/images/foil-racing/revier-${id}.jpg`,
  ...(id === "kiel" || id === "hyeres" ? { width: 540, height: 360 } : { width: 720, height: 480 }),
});

type Venue = { name: string; place: string; wind: string; text: string; alt: string };

export type FoilRacingText = {
  title: string;
  description: string;
  subtitle: string;
  lead: string;
  facts: { label: string; value: string }[];
  venuesHeading: string;
  venuesIntro: string;
  /** Linktext unter jedem Revier, davor steht der Name des Reviers. */
  venueLink: string;
  venues: Record<VenueId, Venue>;
  modesHeading: string;
  modes: [string, string][];
  stepsHeading: string;
  steps: [string, string][];
  controlsHeading: string;
  controls: [string, string][];
  turnsHeading: string;
  turns: [string, string][];
  faqHeading: string;
  faq: FaqItem[];
  updated: string;
};

export const FOIL_RACING_TEXT: Record<Lang, FoilRacingText> = {
  de: {
    title: "Foil Racing 3D: Gratis Windsurf-Spiel",
    description:
      "Foil Racing 3D ist mein Windsurf-Spiel: sechs Reviere von Silvaplana bis Kiel, Regatta und Slalom, allein oder online. Gratis im Browser, ohne Download.",
    subtitle: "Das Windsurf-Spiel im Browser",
    lead: "Ich habe ein Windsurf-Foil-Spiel gebaut. Du startest auf die Sekunde, liest den Wind und fährst Wenden und Halsen um die Bojen, allein oder gegen andere. Gratis im Browser, auf Handy und Laptop, ohne Download.",
    facts: [
      { label: "Reviere", value: "Silvaplana, Gardasee, Lanzarote, Cádiz, Kiel, Hyères" },
      { label: "Modi", value: "Course Race, Slalom, Classic Slalom" },
      { label: "Mehrspieler", value: "Privater Raum bis 12 Fahrer. Öffentliche Rennen Sa und So, 19–22 Uhr" },
      { label: "Kosten", value: "Gratis, ohne Anmeldung" },
    ],
    venuesHeading: "Sechs Reviere",
    venuesIntro:
      "Küsten und Berge stammen aus offenen Karten- und Höhendaten im Massstab 1:1. Wind, Böen und Wellen sind simuliert, es ist kein Live-Wetter.",
    venueLink: "im Spiel (Englisch)",
    venues: {
      silvaplana: {
        name: "Silvaplana",
        place: "Schweiz",
        wind: "18 Knoten Malojawind",
        text: "Kurze Wellen, dafür dreht der Wind alle 80 Sekunden. Wende, wenn er gegen dich dreht.",
        alt: "Windsurfer kurz vor dem Start auf dem Silvaplanersee, mit Startlinie und Startschiff, Bild aus Foil Racing 3D",
      },
      gardasee: {
        name: "Gardasee",
        place: "Italien",
        wind: "20 Knoten Ora",
        text: "Der Wind ist gleichmässiger, die Wellen sind höher. Das Course Race führt um einen Trapezkurs.",
        alt: "Foil-Windsurfer mit rotem Segel vor Häusern und Bergen am Gardasee, Bild aus Foil Racing 3D",
      },
      lanzarote: {
        name: "Lanzarote",
        place: "Spanien",
        wind: "25 Knoten Passat",
        text: "Offener Atlantik mit langen Wellen und Dünung. Die Wellenkämme können das Board berühren.",
        alt: "Foil-Windsurfer auf dem Weg nach Luv vor der Küste von Lanzarote, Bild aus Foil Racing 3D",
      },
      cadiz: {
        name: "Cádiz",
        place: "Spanien",
        wind: "35 Knoten Poniente",
        text: "Böen über 40 Knoten und steile Wellen. Das schwierigste Revier: Hier musst du das Tempo kontrollieren.",
        alt: "Foil-Windsurfer nach der Halse an einer orangen Boje in der Bucht von Cádiz, Bild aus Foil Racing 3D",
      },
      kiel: {
        name: "Kiel",
        place: "Deutschland",
        wind: "20 Knoten Westwind",
        text: "Böiger Wind vom Land und kurze, steile Wellen. Du fährst vor dem Olympiahafen Schilksee.",
        alt: "Foil-Windsurfer auf der Kieler Förde vor Schilksee, Bild aus Foil Racing 3D",
      },
      hyeres: {
        name: "Hyères",
        place: "Frankreich",
        wind: "25 Knoten Mistral",
        text: "Harte Böen über 30 Knoten und grosse Winddreher. Nahe am Hafen sind die Wellen kleiner.",
        alt: "Foil-Windsurfer in der Bucht von Hyères vor dem Hafen, Bild aus Foil Racing 3D",
      },
    },
    modesHeading: "Drei Rennen, allein oder online",
    modes: [
      ["Course Race", "Regatta gegen den Wind und mit dem Wind um die Bojen, mit Start, Wenden und Halsen."],
      ["Slalom", "Ein kurzes Sprintrennen."],
      ["Classic Slalom", "Slalom mit vier Halsen, die Strecken liegen quer zum Wind."],
      ["Allein", "Du fährst gegen die Zeit und gegen den Geist der besten Fahrt. Deine Zeit kannst du in der Rangliste speichern."],
      ["Mit Freunden", "Erstelle einen privaten Raum und teile den Code aus vier Buchstaben. Bis 12 Fahrer passen hinein."],
      ["Öffentliche Rennen", "Samstag und Sonntag von 19 bis 22 Uhr Schweizer Zeit in Silvaplana, alle 30 Minuten ein Start, bis 50 Fahrer."],
    ],
    stepsHeading: "Dein erstes Rennen in 4 Schritten",
    steps: [
      ["Revier wählen", "Öffne foilracing3d.com, wähle ein Revier und tippe auf Course Race, Slalom oder Classic Slalom. Der Countdown läuft sofort."],
      ["Pumpen", "Tippe auf PUMP, bis du schnell genug bist. Ab etwa 10 Knoten hebt das Board aufs Foil ab."],
      ["Böen nutzen", "Dunkle, gekräuselte Flächen auf dem Wasser sind Böen. Fahr hinein, dort bist du schneller."],
      ["Erste Boje finden", "Fahr erst nach dem Startsignal über die Linie. Das gelbe Zeichen und die Kurskarte zeigen dir die nächste Boje."],
    ],
    controlsHeading: "Steuerung",
    controls: [
      ["Handy und Tablet", "Links und rechts steuerst du mit den zwei Pfeiltasten auf dem Bildschirm. PUMP pumpt, Brake bremst."],
      ["Laptop", "Pfeiltasten oder A und D steuern, Leertaste pumpt, S halten bremst. B zeigt die Kurskarte, N die Windkarte, R startet ein Rennen allein neu."],
      ["Kamera", "Ziehen dreht den Blick, mit zwei Fingern oder dem Mausrad zoomst du. Doppelt tippen setzt die Kamera zurück."],
    ],
    turnsHeading: "Wende, Halse und schnellster Winkel",
    turns: [
      ["Wende", "Dreh in den Wind. Sobald aus PUMP die Taste RIGG wird, tippe darauf. Dann abfallen und sofort pumpen."],
      ["Halse", "Nimm viel Tempo mit, fahr einen weiten, runden Bogen und pumpe gleich danach."],
      ["Winkel", "Gegen den Wind fährst du etwa 50 Grad zum Wind. Mit dem Wind sind es etwa 130 Grad bei leichtem Wind und 135 Grad ab rund 20 Knoten."],
      ["Fehlstart", "Bei der schwarzen Flagge oder der Flagge U bist du draussen. Bei der Flagge P musst du zurück hinter die Linie."],
    ],
    faqHeading: "Häufige Fragen",
    faq: [
      { structured: true, q: "Ist Foil Racing 3D wirklich gratis?", a: "Ja. Das Spiel läuft gratis im Browser. Du musst nichts herunterladen und dich nicht anmelden. Ein Konto ist freiwillig: Es schützt deinen Namen in der Rangliste und speichert deinen Stand für andere Geräte." },
      { structured: true, q: "Kann ich das Windsurf-Spiel auf dem Handy spielen?", a: "Ja, auf Handy, Tablet und Laptop. Auf dem Handy steuerst du mit Tasten auf dem Bildschirm, am Laptop mit der Tastatur." },
      { structured: true, q: "Kann ich online gegen Freunde fahren?", a: "Ja. Tippe auf Multiplayer, erstelle einen privaten Raum und schicke deinen Freunden den Code. Bis 12 Fahrer können mitfahren." },
      { structured: true, q: "Gibt es das Spiel auf Deutsch?", a: "Die Menüs im Spiel sind auf Englisch. Eine Anleitung auf Deutsch gibt es hier und auf foilracing3d.com." },
      { structured: true, q: "Wie realistisch ist das Spiel?", a: "Board, Segel und Rennen sind dem olympischen Windsurfen mit Foil (iQFOiL) nachempfunden, die Startregeln den Wettfahrtregeln Segeln. Das Spiel ist unabhängig und gehört nicht zur iQFOiL-Klasse." },
      { structured: true, q: "Wer hat Foil Racing 3D gemacht?", a: "Ich, Devin Hauser. Ich bin iQFOiL- und Wingfoil-Racer aus der Schweiz, meine Segelnummer ist SUI 134." },
    ],
    updated: "Zuletzt aktualisiert:",
  },
  en: {
    title: "Foil Racing 3D: Free Windsurf Game",
    description:
      "Foil Racing 3D is my free windsurfing game: six venues from Silvaplana to Kiel, course racing and slalom, solo or online. Plays in your browser.",
    subtitle: "The windsurfing game in your browser",
    lead: "I built a windsurf foil game. Time your start, read the wind, then tack and jibe around the marks, alone or against others. Free in your browser, on phone and laptop, no download.",
    facts: [
      { label: "Venues", value: "Silvaplana, Lake Garda, Lanzarote, Cádiz, Kiel, Hyères" },
      { label: "Modes", value: "Course Race, Slalom, Classic Slalom" },
      { label: "Multiplayer", value: "Private room for up to 12 riders. Public races Sat and Sun, 19:00–22:00 Swiss time" },
      { label: "Price", value: "Free, no sign-up" },
    ],
    venuesHeading: "Six venues",
    venuesIntro:
      "Coastlines and mountains come from open map and elevation data at 1:1 scale. Wind, gusts and waves are simulated, not live weather.",
    venueLink: "in the game",
    venues: {
      silvaplana: {
        name: "Silvaplana",
        place: "Switzerland",
        wind: "18 knots of Maloja wind",
        text: "Short waves, but the wind shifts every 80 seconds. Tack when it turns against you.",
        alt: "Windsurfer just before the start on Lake Silvaplana, with start line and committee boat, image from Foil Racing 3D",
      },
      gardasee: {
        name: "Lake Garda",
        place: "Italy",
        wind: "20 knots of Ora",
        text: "The wind is steadier and the waves are higher. Course races use a trapezoid course.",
        alt: "Foil windsurfer with a red sail in front of houses and mountains on Lake Garda, image from Foil Racing 3D",
      },
      lanzarote: {
        name: "Lanzarote",
        place: "Spain",
        wind: "25 knots of trade wind",
        text: "Open Atlantic with long waves and swell. The wave crests can touch your board.",
        alt: "Foil windsurfer sailing upwind off the coast of Lanzarote, image from Foil Racing 3D",
      },
      cadiz: {
        name: "Cádiz",
        place: "Spain",
        wind: "35 knots of Poniente",
        text: "Gusts above 40 knots and steep waves. This is the hardest venue: keep your speed under control.",
        alt: "Foil windsurfer after a jibe at an orange mark in the Bay of Cádiz, image from Foil Racing 3D",
      },
      kiel: {
        name: "Kiel",
        place: "Germany",
        wind: "20 knots of westerly",
        text: "Gusty wind off the land and short, steep chop. You race right off the Olympic harbour at Schilksee.",
        alt: "Foil windsurfer on the Kiel Fjord off Schilksee, image from Foil Racing 3D",
      },
      hyeres: {
        name: "Hyères",
        place: "France",
        wind: "25 knots of Mistral",
        text: "Hard gusts above 30 knots and big shifts. The water is flatter close to the harbour.",
        alt: "Foil windsurfer in the Bay of Hyères off the harbour, image from Foil Racing 3D",
      },
    },
    modesHeading: "Three races, solo or online",
    modes: [
      ["Course Race", "A regatta upwind and downwind around the marks, with a proper start, tacks and jibes."],
      ["Slalom", "A short sprint race."],
      ["Classic Slalom", "Slalom with four jibes on reaching legs."],
      ["Solo", "You race the clock and the ghost of the best run. You can save your time to the leaderboard."],
      ["With friends", "Create a private room and share the four-letter code. Up to 12 riders can join."],
      ["Public races", "Saturday and Sunday from 19:00 to 22:00 Swiss time in Silvaplana, with a start every 30 minutes and up to 50 riders."],
    ],
    stepsHeading: "Your first race in 4 steps",
    steps: [
      ["Pick a venue", "Open foilracing3d.com, choose a venue and tap Course Race, Slalom or Classic Slalom. The countdown starts right away."],
      ["Pump", "Tap PUMP until you are fast enough. From about 10 knots the board lifts onto the foil."],
      ["Use the gusts", "Dark, rippled patches on the water are gusts. Sail into them to go faster."],
      ["Find the first mark", "Only cross the line after the start signal. The yellow marker and the course map show you the next mark."],
    ],
    controlsHeading: "Controls",
    controls: [
      ["Phone and tablet", "Steer with the left and right buttons on the screen. PUMP pumps, Brake slows you down."],
      ["Laptop", "Arrow keys or A and D steer, Space pumps, hold S to brake. B shows the course map, N the wind map, R restarts a solo race."],
      ["Camera", "Drag to look around, pinch or scroll to zoom. Double-tap to reset the view."],
    ],
    turnsHeading: "Tack, jibe and the fastest angle",
    turns: [
      ["Tack", "Head up into the wind. When the PUMP button turns into RIGG, tap it. Then bear away and pump right away."],
      ["Jibe", "Carry your speed into the turn, sail a wide, smooth arc and pump straight after."],
      ["Angle", "Upwind you sail at about 50 degrees to the wind. Downwind it is about 130 degrees in light wind and 135 degrees from around 20 knots."],
      ["False start", "Under the black flag or the U flag you are out. Under the P flag you have to go back behind the line."],
    ],
    faqHeading: "Common questions",
    faq: [
      { structured: true, q: "Is Foil Racing 3D really free?", a: "Yes. The game runs free in your browser. There is nothing to download and no sign-up. An account is optional: it protects your name on the leaderboard and saves your progress for your other devices." },
      { structured: true, q: "Can I play the windsurfing game on my phone?", a: "Yes, on phone, tablet and laptop. On a phone you steer with buttons on the screen, on a laptop with the keyboard." },
      { structured: true, q: "Can I race my friends online?", a: "Yes. Tap Multiplayer, create a private room and send your friends the code. Up to 12 riders can race together." },
      { structured: true, q: "Which languages does the game support?", a: "The menus in the game are in English. There are guides in English, German, French, Italian and Spanish on foilracing3d.com." },
      { structured: true, q: "How realistic is the game?", a: "Board, sail and race formats are modelled on Olympic windsurf foiling (iQFOiL), and the start rules on the Racing Rules of Sailing. It is an independent game and not affiliated with the iQFOiL class." },
      { structured: true, q: "Who made Foil Racing 3D?", a: "I did. I'm Devin Hauser, an iQFOiL and wingfoil racer from Switzerland. My sail number is SUI 134." },
    ],
    updated: "Last updated:",
  },
};
