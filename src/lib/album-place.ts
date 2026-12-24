import type { Lang } from "./i18n";

/**
 * Orts- und Sportangaben der Alben je Sprache.
 *
 * In `content/albums/*.json` stehen Ort und Sport nur auf Deutsch. Bis
 * 24.12.2026 zeigten die englischen Seiten deshalb «Lanzarote, Spanien».
 * Eigennamen ohne Eintrag bleiben unverändert. Kommt ein Album mit einem neuen
 * deutschen Ortsnamen dazu, hier ergänzen (siehe tests/albums-place.test.ts).
 */
export const PLACE_EN: Record<string, string> = {
  Schweiz: "Switzerland",
  Spanien: "Spain",
  Italien: "Italy",
  Frankreich: "France",
  Sardinien: "Sardinia",
  Sizilien: "Sicily",
  Bretagne: "Brittany",
  Comersee: "Lake Como",
  Silvaplanersee: "Lake Silvaplana",
};

export function albumPlace(location: string, lang: Lang): string {
  if (lang === "de") return location;
  return location
    .split(", ")
    .map((part) => PLACE_EN[part] ?? part)
    .join(", ");
}

/** Klassenname immer in der offiziellen Schreibweise. */
export function albumSport(sport: string): string {
  return sport.replace(/iqfoil/gi, "iQFOiL").replace("Windsurf-Foil", "Windfoil");
}
