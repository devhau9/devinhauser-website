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
 *   • keine Dauer bis zum ersten Flug und kein Erfolgsversprechen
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
      "Pumpfoil lernen in 5 Schritten: So startest du vom Steg, welche Grösse zu deinem Gewicht passt, was ein Set kostet und welche Fehler du vermeidest.",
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
   * `true` = zusaetzlich als FAQPage-JSON-LD ausgeliefert. Fragen ohne
   * belastbare Antwort (Lerndauer) und die Frage nach Lektionen (Angebot
   * existiert noch nicht) stehen sichtbar auf der Seite, aber nicht im Markup.
   */
  structured: boolean;
};

export const PUMPFOIL_FAQ: Record<Lang, FaqItem[]> = {
  de: [
    {
      q: "Brauche ich Wind oder Wellen?",
      a: "Nein. Beim Pumpfoil kommt der Antrieb allein aus deiner Pumpbewegung. Ruhiges, flaches Wasser ist für den Einstieg sogar am besten.",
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
      q: "Wie lange dauert es, bis ich fliege?",
      a: "Das ist sehr unterschiedlich und hängt von Erfahrung, Fitness, Material und Anleitung ab. Eine seriöse allgemeine Zahl gibt es dafür nicht.",
      structured: false,
    },
    {
      q: "Brauche ich einen Steg?",
      a: "Für den Einstieg ist ein Steg der übliche Weg. Starts vom Ufer oder aus tiefem Wasser sind möglich, aber anspruchsvoller. Nutze nur Stege, auf denen das erlaubt ist.",
      structured: true,
    },
    {
      q: "Ist Pumpfoil gefährlich?",
      a: "Das grösste Risiko ist das Foil selbst: harte Flügel mit scharfen Kanten unter dem Board. Genug Wassertiefe, Abstand zu anderen, Helm und Prallschutzweste senken das Risiko.",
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
      q: "How long does it take before I fly?",
      a: "It varies a lot and depends on experience, fitness, equipment and coaching. There is no honest general figure for it.",
      structured: false,
    },
    {
      q: "Do I need a dock?",
      a: "A dock is the usual way to start. Starting from the shore or from deep water is possible but harder. Only use docks where this is allowed.",
      structured: true,
    },
    {
      q: "Is pump foiling dangerous?",
      a: "The biggest risk is the foil itself: hard wings with sharp edges under the board. Enough water depth, distance from others, a helmet and an impact vest reduce the risk.",
      structured: true,
    },
    {
      q: "Can I book lessons with you?",
      a: "Not yet. One-to-one lessons are being planned. The lessons page shows where things stand, and you can register your interest there.",
      structured: false,
    },
  ],
};
