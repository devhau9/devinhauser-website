import type { Lang } from "./i18n";

// Vorschaubilder fuer geteilte Links (WhatsApp, LinkedIn, Google Discover):
// je Seite und Sprache ein eigenes Bild mit dem Thema als Titel, 1200 x 630.
// Vorher zeigten 82 von 96 Seiten dasselbe Foto.
//
// MOTIVE: nur Material, das die Website schon als eigenes ausliefert: die selbst
// gezeichneten Video-Grafiken, das Parawing-Standbild aus dem eigenen Video, das
// bisherige Standardfoto und das eigene Silvaplana-Bild (IQF-02, siehe Goals.tsx).
// Albumfotos von Fotografen bleiben draussen, siehe AlbumView.

export const SHARE_IMAGE_SIZE = { width: 1200, height: 630 };

/** Kanonischer Pfad -> Dateiname ohne Sprache in /public/images/share. */
export const SHARE_IMAGES: Record<string, string> = {
  "/iqfoil": "iqfoil",
  "/iqfoil/rules": "iqfoil-rules",
  "/iqfoil/calendar": "iqfoil-calendar",
  "/iqfoil/world-championship": "iqfoil-world-championship",
  "/iqfoil/equipment": "iqfoil-equipment",
  "/resultate": "resultate",
  "/media": "media",
  "/videos": "videos",
  "/learn": "learn",
  "/foiling": "foiling",
  "/foil-glossar": "foil-glossar",
  "/windsurfing": "windsurfing",
  "/windsurfing/water-start": "windsurfing-water-start",
  "/windsurfing/planing": "windsurfing-planing",
  "/windsurfing/tack": "windsurfing-tack",
  "/windsurfing/jibe": "windsurfing-jibe",
  "/windsurfing/board-size": "windsurfing-board-size",
  "/windsurfing/sail-size": "windsurfing-sail-size",
  "/windsurfing/fin-size": "windsurfing-fin-size",
  "/windsurfing/harness-lines": "windsurfing-harness-lines",
  "/windsurfing/wetsuit": "windsurfing-wetsuit",
  "/windsurfing/silvaplana": "windsurfing-silvaplana",
  "/windsurfing/lake-garda": "windsurfing-lake-garda",
  "/windsurfing/spots-schweiz": "windsurfing-spots-schweiz",
  "/windfoil": "windfoil",
  "/wingfoil": "wingfoil",
  "/wingfoil/size-guide": "wingfoil-size-guide",
  "/wingfoil/tack": "wingfoil-tack",
  "/wingfoil/jibe": "wingfoil-jibe",
  "/wingfoil/spots-schweiz": "wingfoil-spots-schweiz",
  "/wingfoil-windfoil": "wingfoil-windfoil",
  "/pumpfoil": "pumpfoil",
  "/pumpfoil/spots-schweiz": "pumpfoil-spots-schweiz",
  "/pumpfoil/kurse": "pumpfoil-kurse",
  "/parawing": "parawing",
  "/parawing/size-guide": "parawing-size-guide",
};

/** Eigenes Vorschaubild einer Seite, sonst undefined (dann gilt das Standardbild). */
export function shareImage(path: string, lang: Lang): string | undefined {
  const name = SHARE_IMAGES[path];
  return name ? `/images/share/${name}-${lang}.jpg` : undefined;
}
