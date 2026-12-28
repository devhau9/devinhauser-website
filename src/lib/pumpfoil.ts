import type { Lang } from "./i18n";

/**
 * Pumpfoil-Lernseite — gemeinsame Daten fuer Route, Sitemap und Tests.
 *
 * Angelegt am 02.10.2026. Bewusst OHNE Wert-Importe (nur `import type`):
 * Die Regeltests in tests/pumpfoil.test.ts laden diese Datei direkt mit
 * `node --test`, und Node loest die Pfad-Aliase und endungslosen Importe des
 * Anwendungscodes nicht auf. Alles, was Route, Sitemap und Test gemeinsam
 * brauchen, steht deshalb hier und nirgends doppelt.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * WAS DIESE SEITE NICHT BEHAUPTET
 * ─────────────────────────────────────────────────────────────────────────────
 * Lektionen bei Devin sind geplant, aber kein buchbares Angebot. Der Stand der
 * Planung steht nur auf /pumpfoil/kurse (src/lib/pumpfoil-courses.ts). Hier gilt:
 *   • kein Kursort — auch nicht Silvaplana (Trainingsrevier) und nicht der
 *     Wohnort; die Zielregion fragt Devin erst noch ab
 *   • keine Preise, Termine, Bewertungen, Oeffnungszeiten
 *   • keine Lehrqualifikation (im Vault ist keine belegt)
 *   • kein Course-, Event-, LocalBusiness- oder Offer-Markup
 *   • kein Erfolgsversprechen. Zur Lerndauer nur, was eine genannte Quelle
 *     sagt, als Aussage dieser Quelle (seit 28.12.2026, siehe PUMPFOIL_SOURCES)
 * Die Tests pruefen diese Punkte im Quelltext der Seite.
 */

/** Kanonischer (deutscher) Pfad ohne Sprachpraefix — gilt fuer DE und EN. */
export const PUMPFOIL_PATH = "/pumpfoil";

/**
 * Echtes Datum der letzten inhaltlichen Aenderung dieser Seite.
 * Speist Sitemap (`lastModified`), Article-JSON-LD und den sichtbaren
 * Stand-Vermerk. Bei jeder Textaenderung von Hand nachfuehren.
 */
export const PUMPFOIL_UPDATED = "2026-12-28";

/** Erstveröffentlichung — bleibt stehen, wenn der Inhalt überarbeitet wird. */
export const PUMPFOIL_PUBLISHED = "2026-10-02";

/** Titel-FRAGMENT (das Layout haengt " | Devin Hauser" an) und Beschreibung. */
export const PUMPFOIL_META: Record<Lang, { title: string; description: string }> = {
  de: {
    title: "Pumpfoil lernen: Anleitung für Anfänger",
    description:
      "Pumpfoil lernen in 5 Schritten: wie du vom Steg startest, welche Grösse zu deinem Gewicht passt, was ein Set kostet und welche Fehler du vermeidest.",
  },
  en: {
    title: "Learn to Pump Foil: A Beginner's Guide",
    description:
      "Learn to pump foil in 5 steps: how to start from a dock, which size fits your weight, what a set costs and the beginner mistakes you can avoid.",
  },
};

/** Sichtbarer Name der Seite — Brotkrume und BreadcrumbList. */
export const PUMPFOIL_NAME: Record<Lang, string> = {
  de: "Pumpfoil lernen",
  en: "Learn to pump foil",
};

export type FaqItem = {
  q: string;
  a: string;
  /**
   * `true` = zusaetzlich als FAQPage-JSON-LD ausgeliefert. Die Lerndauer
   * (Zahlen fremder Quellen, je nach Mensch sehr verschieden) und die Frage
   * nach Lektionen (Angebot existiert noch nicht) stehen sichtbar auf der
   * Seite, aber nicht im Markup.
   */
  structured: boolean;
};

export const PUMPFOIL_FAQ: Record<Lang, FaqItem[]> = {
  de: [
    {
      q: "Brauche ich Wind oder Wellen?",
      a: "Nein. Beim Pumpfoil kommt der Antrieb allein aus deiner Pumpbewegung. Ruhiges, glattes Wasser ist für den Einstieg sogar am besten.",
      structured: true,
    },
    {
      q: "Kann ich Pumpfoil ohne Vorerfahrung lernen?",
      a: "Ja, wenn du sicher schwimmen kannst und eine gewisse Grundfitness mitbringst. Erfahrung auf einem Board hilft beim Gleichgewicht, ist aber keine Bedingung.",
      structured: true,
    },
    {
      q: "Ist Pumpfoilen schwer?",
      a: "Der Anfang ist anspruchsvoll, weil Start, Gleichgewicht und Rhythmus zusammenkommen. Leichter wird es, wenn du die Teile einzeln übst: zuerst gleiten, dann pumpen.",
      structured: true,
    },
    {
      q: "Welches Foil passt für Anfänger?",
      a: "Ein grösserer Frontflügel, der schon bei wenig Tempo trägt. Kleine, schnelle Flügel sind für Geübte. Am besten testest du Material, bevor du kaufst.",
      structured: true,
    },
    {
      q: "Wie lange dauert es, Pumpfoil zu lernen?",
      a: "Das hängt von Erfahrung, Fitness, Material und Anleitung ab, und wer schon foilt, ist im Vorteil. Laut der Foilmarke SROKA fliegen die meisten schon in den ersten Sessions ein paar Meter. Bis fünfzig Meter gelingen, braucht es laut der Marke meist drei bis fünf Sessions. In einer Umfrage der Schweizer Schule Pumpfoilers.ch von 2026 waren es im Schnitt rund 360 Versuche, bis 30 Sekunden am Stück klappten.",
      structured: false,
    },
    {
      q: "Brauche ich einen Steg?",
      a: "Für den Einstieg ist ein Steg der übliche Weg. Starts vom Ufer oder aus tiefem Wasser sind möglich, aber anspruchsvoller. Nutze nur Stege, auf denen das erlaubt ist.",
      structured: true,
    },
    {
      q: "Ist Pumpfoil gefährlich?",
      a: "Das grösste Risiko ist das Foil selbst: harte Flügel mit scharfen Kanten unter dem Board. Fahr nur in genug tiefem Wasser, halte Abstand zu anderen und trag Helm und Prallschutzweste.",
      structured: true,
    },
    {
      q: "Kann ich bei dir Lektionen buchen?",
      a: "Noch nicht. Einzellektionen sind in Planung. Den Stand findest du auf der Kursseite, dort kannst du auch dein Interesse melden.",
      structured: false,
    },
  ],
  en: [
    {
      q: "Do I need wind or waves?",
      a: "No. In pump foiling, the only propulsion is your own pumping. Calm, flat water is actually the best place to start.",
      structured: true,
    },
    {
      q: "Can I learn to pump foil without any experience?",
      a: "Yes, as long as you are a confident swimmer and reasonably fit. Experience on any kind of board helps with balance, but it is not a requirement.",
      structured: true,
    },
    {
      q: "Is pump foiling hard?",
      a: "The beginning is demanding because the start, balance and rhythm all come together. It gets easier if you practise the parts separately: glide first, then pump.",
      structured: true,
    },
    {
      q: "Which foil is right for beginners?",
      a: "A larger front wing that already lifts at low speed. Small, fast wings are for experienced riders. Ideally, test equipment before you buy.",
      structured: true,
    },
    {
      q: "How long does it take to learn to pump foil?",
      a: "It depends on experience, fitness, equipment and coaching, and if you already foil, you have a head start. According to the foil brand SROKA, most riders fly a few metres in their very first sessions. Reaching fifty metres usually takes three to five sessions, the brand says. In a 2026 survey by the Swiss school Pumpfoilers.ch, it took people around 360 attempts on average before they could pump for 30 seconds in one go.",
      structured: false,
    },
    {
      q: "Do I need a dock?",
      a: "A dock is the usual way to start. Starting from the shore or from deep water is possible but harder. Only use docks where this is allowed.",
      structured: true,
    },
    {
      q: "Is pump foiling dangerous?",
      a: "The biggest risk is the foil itself: hard wings with sharp edges under the board. Ride only where the water is deep enough, keep your distance from others and wear a helmet and an impact vest.",
      structured: true,
    },
    {
      q: "Can I book lessons with you?",
      a: "Not yet. One-to-one lessons are being planned. The lessons page shows where things stand, and you can register your interest there.",
      structured: false,
    },
  ],
};

/**
 * Quellen zum Lernen, sichtbar unter den haeufigen Fragen. Alle gelesen am
 * 28.12.2026:
 *   • mobilesport.ch, Einsteigerlektion vom 02.07.2025 (Quelle: Studierender
 *     der EHSM): Grundbewegungen an Land, dann «Koordinieren und Gleiten» im
 *     Wasser, unter anderem baeuchlings, dann «Dockstart und Pumpen».
 *   • Pumpfoilers.ch, Umfrage vom 13.12.2026, 298 Teilnehmer aus 26 Laendern:
 *     im Schnitt 361 Versuche bis zu 30 Sekunden am Stueck. Die deutsche
 *     Fassung nennt an einer Stelle 388, sonst wie die englische 361. Die
 *     Schule selbst mahnt zur Vorsicht, kaum jemand zaehlt genau mit.
 *   • SROKA, Ratgeber vom 15.09.2026: ein paar Meter in den ersten Sessions,
 *     fuenfzig Meter am Stueck meist nach drei bis fuenf Sessions, Vorteil fuer
 *     alle, die schon foilen.
 * Die Quellen zu Groesse, Preis und Steg stehen in src/lib/pumpfoil-gear.ts.
 */
export const PUMPFOIL_SOURCES: Record<Lang, { heading: string; items: { label: string; href: string }[] }> = {
  de: {
    heading: "Quellen zum Lernen",
    items: [
      {
        label: "mobilesport.ch: Pumpfoil-Lektion für Einsteiger",
        href: "https://www.mobilesport.ch/pumpfoil-de/pumpfoil-richtig-einsteigen/",
      },
      {
        label: "Pumpfoilers.ch: Pumpfoil-Umfrage 2026",
        href: "https://pumpfoilers.ch/blog/pumpfoiling-umfrage-2026/",
      },
      {
        label: "SROKA: Pumpfoil-Ratgeber (Englisch)",
        href: "https://srokacompany.com/en/blogs/news/pump-foil-the-complete-guide-to-get-started-and-progress",
      },
    ],
  },
  en: {
    heading: "Sources on learning",
    items: [
      {
        label: "mobilesport.ch: Pump foil lesson for beginners (in German)",
        href: "https://www.mobilesport.ch/pumpfoil-de/pumpfoil-richtig-einsteigen/",
      },
      {
        label: "Pumpfoilers.ch: Pump foil survey 2026",
        href: "https://pumpfoilers.ch/en/pumpfoiling-survey-2026/",
      },
      {
        label: "SROKA: Pump foil guide",
        href: "https://srokacompany.com/en/blogs/news/pump-foil-the-complete-guide-to-get-started-and-progress",
      },
    ],
  },
};
