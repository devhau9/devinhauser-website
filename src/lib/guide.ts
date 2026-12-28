/**
 * Gemeinsame Bausteine der Lernseiten (seit 28.12.2026): Zusatzabschnitte mit
 * Tabelle und Links im Satz. Bewusst ohne Importe: Die Tests laden die
 * Textdateien und diese Datei direkt.
 */
export type Pair = [title: string, text: string];

export type GuideTable = {
  /** Erste Spalte = Zeilenüberschrift. */
  head: string[];
  rows: string[][];
  /** Herkunft oder Einschränkung der Zahlen, steht unter der Tabelle. */
  note?: string;
};

/** Für schmale Spalten: «12 bis 19», «132 lb» und «23 °C» brechen nicht mitten im Wert um. */
export const keepNumbers = (text: string) =>
  text.replace(/(\d) (bis|to) (?=\d)/g, "$1\u00a0$2\u00a0").replace(/(\d) (?=(?:kg|lb|°[CF])\b)/g, "$1\u00a0");

/** Zusätzlicher Abschnitt einer Lernseite, nur wo eine Seite mehr zu sagen hat als die Vorlage. */
export type GuideSection = {
  /** Sprungmarke, in beiden Sprachen gleich. Der Sprachumschalter nimmt sie mit. */
  id: string;
  /** Der Abschnitt folgt direkt nach diesem Abschnitt der Vorlage. */
  after: "what" | "compare" | "steps" | "mistakes" | "kit" | "safety";
  heading: string;
  texts?: string[];
  points?: Pair[];
  table?: GuideTable;
};

/** Verkleinertes Foto unter /public/images/guides, siehe src/lib/guide-photos.ts. */
export type GuidePhotoData = {
  src: string;
  width: number;
  height: number;
  alt: { de: string; en: string };
  caption: { de: string; en: string };
  /** Wortgleich wie im Album. Steht immer sichtbar unter dem Bild. */
  credit: string;
  /** Das Foto im Album, aus dem die verkleinerte Kopie stammt. */
  source: string;
};

/**
 * Link im Satz: `[Linktext](/pfad)`, Pfad immer deutsch und ohne Sprachpräfix.
 * Nur in Absätzen und Punkten. NIE in title, description, name, heading, lead
 * oder faq: Diese Felder gehen in Suchergebnisse und strukturierte Daten.
 * tests/guide-links.test.ts prüft beides.
 */
const LINK = /\[([^\]]+)\]\((\/[a-z0-9/-]*)\)/g;

export type GuideTextPart = string | { label: string; path: string };

export function splitGuideText(text: string): GuideTextPart[] {
  const parts: GuideTextPart[] = [];
  let end = 0;
  for (const match of text.matchAll(LINK)) {
    if (match.index > end) parts.push(text.slice(end, match.index));
    parts.push({ label: match[1], path: match[2] });
    end = match.index + match[0].length;
  }
  if (end < text.length) parts.push(text.slice(end));
  return parts;
}
