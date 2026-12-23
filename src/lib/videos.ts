import type { Lang } from "./i18n";

/**
 * Eigene YouTube-Videos, die auf dieser Website eingebettet sind.
 *
 * Titel, Dauer und Datum stehen exakt so, wie YouTube sie öffentlich ausgibt.
 * Ändert Devin einen Titel auf YouTube, hier nachziehen.
 *
 * Bewusst nur mit `import type`: Die Tests laden diese Datei direkt.
 */
export type SiteVideo = {
  id: string;
  title: string;
  /** Anzeige wie «5:15». */
  duration: string;
  isoDuration: string;
  uploadDate: string;
  poster: { src: string; width: number; height: number };
  description: Record<Lang, string>;
};

// BELEGT (geprüft 12.11.2026, ca. 23:40 Zürich):
// - oEmbed (youtube.com/oembed, url=youtu.be/BU6nU6cB2lo): öffentlich auf dem
//   Kanal @devin.hauser, Titel exakt «How Does a Windsurf Foil Board Fly Above
//   Water?».
// - Videoseite: isPrivate false, isUnlisted false; uploadDate/datePublished
//   2026-11-12T14:34:07-08:00 (= 12.11.2026, 23:34 Zürich).
// - Dauer: approxDurationMs 315 320 (5:15,32), lengthSeconds 315; der Player
//   zeigt 5:15. Die Metaangabe der Seite rundet auf PT5M16S — hier bewusst
//   PT5M15S wie die tatsächliche Länge und der Master (5:15,32).
//
// Vorschaubild: Thumbnail A v03 aus dem eigenen Projekt «07-How-a-Foil-Flies»
// (T7, PB_How_a_Foil_Flies_THUMB_A_v03_4K.jpg), auf 1600×900 verkleinert, ohne
// Metadaten — kein Abruf von YouTube-Servern. Das Bild stammt aus den eigenen
// Aufnahmen. Öffentliche Verwendung von Devin am 12.11.2026, 23:45, im Chat
// ausdrücklich bestätigt («ja darf verwendet werden»).
export const VIDEO_FOIL_FLIES: SiteVideo = {
  id: "BU6nU6cB2lo",
  title: "How Does a Windsurf Foil Board Fly Above Water?",
  duration: "5:15",
  isoDuration: "PT5M15S",
  uploadDate: "2026-11-12T14:34:07-08:00",
  poster: { src: "/images/video/how-a-foil-flies-2026.jpg", width: 1600, height: 900 },
  description: {
    de: "Erklärvideo von Devin Hauser: wie ein Windsurf-Foilboard über dem Wasser fliegt.",
    en: "Explainer by Devin Hauser: how a windsurf foil board flies above the water.",
  },
};

// BELEGT (Videoseite, geprüft 23.12.2026): öffentlich, nicht «unlisted»,
// lengthSeconds 187, uploadDate 2026-12-13T09:43:32-08:00.
// Vorschaubild: selbst gezeichnete Grafik, bewusst NICHT das YouTube-Thumbnail
// (zeigt Personen; Freigabe für die Website nicht belegt).
export const VIDEO_PUMPFOIL_STEPS: SiteVideo = {
  id: "ZtCKBrGfHEg",
  title: "How to Learn Pump Foiling in 5 Easy Steps",
  duration: "3:07",
  isoDuration: "PT3M7S",
  uploadDate: "2026-12-13T09:43:32-08:00",
  poster: { src: "/images/video/pumpfoil-5-steps-2026.jpg", width: 1600, height: 900 },
  description: {
    de: "Pumpfoil lernen in fünf Schritten: Bauchstart, Start auf den Füssen, Gleiten, erste Pumps und alles zusammen. Von Devin Hauser.",
    en: "Learn pump foiling in five steps: belly start, starting on your feet, gliding, the first pumps and putting it together. By Devin Hauser.",
  },
};
