import type { MetadataRoute } from "next";
import { IQFOIL_UPDATED, SITE_URL, absoluteUrl } from "@/lib/site";
import { ALBUM_REPORTS, ALBUM_REPORTS_UPDATED, ALBUM_TEXT_FIXED } from "@/lib/album-reports";
import { getPublicAlbums } from "@/lib/albums";
import { getPublishedStories, storyPath } from "@/lib/stories";
import { FOILING_PATH, FOILING_UPDATED } from "@/lib/foiling";
import { GLOSSARY_PATH, GLOSSARY_UPDATED } from "@/lib/foil-glossar";
import { LANGS, localizedPath, type Lang } from "@/lib/i18n";
import { LEARN_PATH, LEARN_UPDATED } from "@/lib/learn";
import { PARAWING_PATH, PARAWING_UPDATED } from "@/lib/parawing";
import { PARAWING_SIZE_PATH, PARAWING_SIZE_UPDATED } from "@/lib/parawing-size";
import { PUMPFOIL_PATH, PUMPFOIL_UPDATED } from "@/lib/pumpfoil";
import { COURSES_PATH, COURSES_UPDATED } from "@/lib/pumpfoil-courses";
import { SPOTS_PATH, SPOTS_UPDATED } from "@/lib/pumpfoil-spots";
import { RESULTS_PATH, RESULTS_UPDATED } from "@/lib/results";
import { FOIL_RACING_PATH, FOIL_RACING_UPDATED } from "@/lib/foil-racing";
import { VIDEOS_UPDATED, VIDEO_PAGES, VIDEO_PARAWING, toSeconds, type SiteVideo } from "@/lib/videos";
import { WINDFOIL_PATH, WINDFOIL_UPDATED } from "@/lib/windfoil";
import { GARDA_PATH, GARDA_UPDATED } from "@/lib/lake-garda";
import { SILVAPLANA_PATH, SILVAPLANA_UPDATED } from "@/lib/silvaplana";
import { HARNESS_PATH, HARNESS_UPDATED } from "@/lib/harness-lines";
import { WETSUIT_PATH, WETSUIT_UPDATED } from "@/lib/wetsuit";
import { BOARD_SIZE_PATH, BOARD_SIZE_UPDATED } from "@/lib/windsurf-board-size";
import { WINDSURF_TACK_PATH, WINDSURF_TACK_UPDATED } from "@/lib/windsurf-tack";
import { WATER_START_PATH, WATER_START_UPDATED } from "@/lib/windsurf-water-start";
import { PLANING_PATH, PLANING_UPDATED } from "@/lib/windsurf-planing";
import { WINDSURF_JIBE_PATH, WINDSURF_JIBE_UPDATED } from "@/lib/windsurf-jibe";
import { SAIL_SIZE_PATH, SAIL_SIZE_UPDATED } from "@/lib/windsurf-sail-size";
import { FIN_SIZE_PATH, FIN_SIZE_UPDATED } from "@/lib/windsurf-fin-size";
import { WINDSURF_SPOTS_PATH, WINDSURF_SPOTS_UPDATED } from "@/lib/windsurf-spots";
import { WINDSURF_PATH, WINDSURF_UPDATED } from "@/lib/windsurfing";
import { VERSUS_PATH, VERSUS_UPDATED } from "@/lib/wing-vs-wind";
import { WINGFOIL_PATH, WINGFOIL_UPDATED } from "@/lib/wingfoil";
import { IQFOIL_CALENDAR_PATH, IQFOIL_CALENDAR_UPDATED } from "@/lib/iqfoil-calendar";
import { IQFOIL_EQUIPMENT_PATH, IQFOIL_EQUIPMENT_UPDATED } from "@/lib/iqfoil-equipment";
import { IQFOIL_RULES_PATH, IQFOIL_RULES_UPDATED } from "@/lib/iqfoil-rules";
import { IQFOIL_WORLDS_PATH, IQFOIL_WORLDS_UPDATED } from "@/lib/iqfoil-worlds";
import { WING_TACK_PATH, WING_TACK_UPDATED } from "@/lib/wingfoil-tack";
import { WING_JIBE_PATH, WING_JIBE_UPDATED } from "@/lib/wingfoil-jibe";
import { WING_SIZE_PATH, WING_SIZE_UPDATED } from "@/lib/wingfoil-size";
import { WING_SPOTS_PATH, WING_SPOTS_UPDATED } from "@/lib/wingfoil-spots";

/**
 * Sitemap — beide Sprachen, mit gegenseitigen `alternate`-Verweisen.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * WAS SICH GEGENUEBER DER EINSPRACHIGEN FASSUNG AENDERT
 * ─────────────────────────────────────────────────────────────────────────────
 * Jede Seite erscheint jetzt ZWEIMAL — einmal `/pfad`, einmal `/en/pfad` — und
 * jeder Eintrag nennt ueber `alternates.languages` beide Fassungen plus
 * `x-default`. Google verlangt fuer eine funktionierende Sprachzuordnung, dass
 * die Verweise WECHSELSEITIG sind: Die deutsche Seite muss die englische
 * nennen und umgekehrt. Ein einseitiger Verweis wird stillschweigend ignoriert
 * — der haeufigste Grund, warum hreflang „nicht funktioniert".
 *
 * Dieselben Angaben stehen zusaetzlich als `<link rel="alternate">` im
 * Seitenkopf (siehe src/lib/metadata.ts). Beides zusammen ist Absicht und kein
 * Versehen: Der Seitenkopf wirkt sofort, die Sitemap auch fuer Seiten, die
 * noch nicht gecrawlt wurden.
 *
 * ZWEI DINGE, DIE BEWUSST GLEICH GEBLIEBEN SIND:
 *
 * 1. `lastModified` ist NICHT `new Date()`. Ein bei jedem Build neu gesetztes
 *    Aenderungsdatum sagt Suchmaschinen bei jedem Deploy, dass sich ALLE Seiten
 *    geaendert haetten — auch wenn sich nichts geaendert hat. Das entwertet das
 *    Signal. Stattdessen: ein gepflegtes Datum je Route, bei Alben das
 *    tatsaechliche Albumdatum.
 *
 * 2. /partner-portal bleibt draussen (per Metadata auf `noindex`), /media
 *    erscheint erst, sobald mindestens ein Album existiert.
 */

type Entry = {
  /** Kanonischer (deutscher) Pfad ohne Sprachpraefix. */
  path: string;
  lastModified: string;
  changeFrequency: "weekly" | "monthly" | "yearly";
  priority: number;
  /** Hauptvideo der Seite. Nur dort, wo das Video der eigentliche Inhalt ist. */
  video?: SiteVideo;
};

// Die Daten sind aus `git log -1 -- <Quelldateien der Route>` abgeleitet und
// werden bei inhaltlichen Aenderungen von Hand nachgefuehrt (12.09.2026,
// zuletzt 02.10.2026):
//   /               prep/pumpfoil  Link auf /pumpfoil unter „Über mich"   2026-10-02
//   /               partner/baer   Partnerkarte Heinz Bär AG            2026-10-08
//   /               prep/partner   Trockentech AG, GHB Ground-Engineering AG  2026-10-12
//   /               prep/puck      Resultatliste überarbeitet          2026-10-04
//   /               prep/inhalt    Partner werden, Video, ohne Newsletter  2026-10-31
//   /               prep/seo-4     Texte überarbeitet                  2026-12-24
//   /, /resultate   prep/seo-6     Resultate-Seite neu (RESULTS_UPDATED)  2026-12-25
//   /               prep/seo-29    Links auf /windsurfing und /windfoil  2026-12-28
//   /learn          prep/seo-29    Übersicht aller Ratgeber neu (LEARN_UPDATED)  2026-12-28
//   /iqfoil/world-championship, /iqfoil/equipment, /windsurfing/fin-size,
//   /parawing/size-guide  prep/seo-30  neu, dazu Links von den Nachbarseiten  2026-12-29
//   /windsurfing/spots-schweiz  prep/seo-29  Spots und Verbote neu (WINDSURF_SPOTS_UPDATED)  2026-12-28
//   Lernseiten      prep/seo-29    Texte, Fotos und Autorenangabe (…_UPDATED)  2026-12-28
//   /wingfoil       prep/seo-2     Lernseite neu (WINGFOIL_UPDATED)    2026-12-23
//   /pumpfoil/spots-schweiz  prep/seo-3  Spots und Regeln neu (SPOTS_UPDATED)  2026-12-24
//   /iqfoil, /videos, /foil-racing  prep/texte-2  Texte überarbeitet  2026-12-24
//   /windfoil       prep/seo-5     Lernseite neu (WINDFOIL_UPDATED)    2026-12-24
//   /foiling        prep/seo-4     Übersicht neu (FOILING_UPDATED)     2026-12-24
//   /parawing, /foil-glossar  prep/seo-7  neu, /foiling ergänzt     2026-12-25
//   /foil-racing, /videos  prep/seo-11  ausgebaut (FOIL_RACING_UPDATED, VIDEOS_UPDATED)  2026-12-25
//   /wingfoil-windfoil  prep/seo-8  Vergleich neu (VERSUS_UPDATED)  2026-12-25
//   /windsurfing/water-start prep/seo-26  Wasserstart neu (WATER_START_UPDATED) 2026-12-26
//   /windsurfing/planing     prep/seo-25  Gleiten neu (PLANING_UPDATED)        2026-12-26
//   /windsurfing/tack        prep/seo-24  Wende neu (WINDSURF_TACK_UPDATED)     2026-12-26
//   /windsurfing/jibe        prep/seo-23  Halse neu (WINDSURF_JIBE_UPDATED)     2026-12-25
//   /windsurfing/board-size  prep/seo-22  Boardgrösse neu (BOARD_SIZE_UPDATED)  2026-12-25
//   /windsurfing/harness-lines  prep/seo-21  Trapeztampen neu (HARNESS_UPDATED)  2026-12-25
//   /windsurfing/wetsuit  prep/seo-20  Neopren-Tabelle neu (WETSUIT_UPDATED)  2026-12-25
//   /windsurfing/sail-size  prep/seo-18  Segelgrösse neu (SAIL_SIZE_UPDATED)  2026-12-25
//   /wingfoil/tack  prep/seo-27  Wende neu (WING_TACK_UPDATED)  2026-12-26
//   /wingfoil/jibe  prep/seo-17  Halse neu (WING_JIBE_UPDATED)  2026-12-25
//   /wingfoil/size-guide  prep/seo-13  Grössenrechner neu (WING_SIZE_UPDATED)  2026-12-25
//   /windsurfing/lake-garda  prep/seo-15  Gardasee neu (GARDA_UPDATED)  2026-12-25
//   /iqfoil/calendar  prep/seo-16  Kalender 2027 neu (IQFOIL_CALENDAR_UPDATED)  2026-12-25
//   /iqfoil/rules   prep/seo-14  Regeln und Material neu (IQFOIL_RULES_UPDATED)  2026-12-25
//   /iqfoil         prep/pumpfoil  Querverweis auf /pumpfoil           2026-10-02
//   /pumpfoil       prep/pumpfoil  Lernseite neu (PUMPFOIL_UPDATED)    2026-10-02
//   /privacy-policy prep/inhalt  YouTube statt Newsletter-Ankündigung 2026-10-31
//   /imprint        d4b5fc1  finale DE/EN-Copy                 2026-08-28
//   /copyright      a63dd0d  Launch-Grundlage                  2026-08-22
const STATIC_ENTRIES: Entry[] = [
  { path: "/", lastModified: "2026-12-28", changeFrequency: "monthly", priority: 1 },
  { path: RESULTS_PATH, lastModified: RESULTS_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: LEARN_PATH, lastModified: LEARN_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: FOIL_RACING_PATH, lastModified: FOIL_RACING_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: "/iqfoil", lastModified: IQFOIL_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: FOILING_PATH, lastModified: FOILING_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: PUMPFOIL_PATH, lastModified: PUMPFOIL_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: COURSES_PATH, lastModified: COURSES_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: SPOTS_PATH, lastModified: SPOTS_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: HARNESS_PATH, lastModified: HARNESS_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: WETSUIT_PATH, lastModified: WETSUIT_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: WATER_START_PATH, lastModified: WATER_START_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: PLANING_PATH, lastModified: PLANING_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: WINDSURF_TACK_PATH, lastModified: WINDSURF_TACK_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: WINDSURF_JIBE_PATH, lastModified: WINDSURF_JIBE_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: BOARD_SIZE_PATH, lastModified: BOARD_SIZE_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: SAIL_SIZE_PATH, lastModified: SAIL_SIZE_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: FIN_SIZE_PATH, lastModified: FIN_SIZE_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: WINDSURF_PATH, lastModified: WINDSURF_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: WINDSURF_SPOTS_PATH, lastModified: WINDSURF_SPOTS_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: GARDA_PATH, lastModified: GARDA_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: SILVAPLANA_PATH, lastModified: SILVAPLANA_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: WINDFOIL_PATH, lastModified: WINDFOIL_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: WINGFOIL_PATH, lastModified: WINGFOIL_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: IQFOIL_CALENDAR_PATH, lastModified: IQFOIL_CALENDAR_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: IQFOIL_WORLDS_PATH, lastModified: IQFOIL_WORLDS_UPDATED, changeFrequency: "weekly", priority: 0.9 },
  { path: IQFOIL_RULES_PATH, lastModified: IQFOIL_RULES_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: IQFOIL_EQUIPMENT_PATH, lastModified: IQFOIL_EQUIPMENT_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: WING_TACK_PATH, lastModified: WING_TACK_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: WING_JIBE_PATH, lastModified: WING_JIBE_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: WING_SIZE_PATH, lastModified: WING_SIZE_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: WING_SPOTS_PATH, lastModified: WING_SPOTS_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: VERSUS_PATH, lastModified: VERSUS_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: PARAWING_PATH, lastModified: PARAWING_UPDATED, changeFrequency: "monthly", priority: 0.8, video: VIDEO_PARAWING },
  { path: PARAWING_SIZE_PATH, lastModified: PARAWING_SIZE_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: GLOSSARY_PATH, lastModified: GLOSSARY_UPDATED, changeFrequency: "monthly", priority: 0.7 },
  { path: "/videos", lastModified: VIDEOS_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  ...VIDEO_PAGES.map((page): Entry => ({
    path: `/videos/${page.slug}`,
    lastModified: VIDEOS_UPDATED,
    changeFrequency: "yearly",
    priority: 0.7,
    video: page.video,
  })),
  { path: "/privacy-policy", lastModified: "2026-10-31", changeFrequency: "yearly", priority: 0.3 },
  { path: "/imprint", lastModified: "2026-08-28", changeFrequency: "yearly", priority: 0.3 },
  { path: "/copyright", lastModified: "2026-08-22", changeFrequency: "yearly", priority: 0.3 },
];

/** Wechselseitige Sprachverweise fuer einen kanonischen Pfad. */
function alternates(path: string) {
  return {
    languages: {
      de: `${SITE_URL}${localizedPath(path, "de")}`,
      en: `${SITE_URL}${localizedPath(path, "en")}`,
      "x-default": `${SITE_URL}${localizedPath(path, "en")}`,
    },
  };
}

/** Next.js setzt Sitemap-Texte unverändert ins XML, deshalb hier maskieren. */
const xml = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Videoeintrag, damit Google die Seite als Fundort des Videos erkennt. */
function videoEntry(video: SiteVideo, lang: Lang) {
  return {
    title: xml(video.title),
    description: xml(video.description[lang]),
    thumbnail_loc: absoluteUrl(video.poster.src),
    player_loc: `https://www.youtube-nocookie.com/embed/${video.id}`,
    duration: toSeconds(video.duration),
    publication_date: video.uploadDate,
  };
}

function expand(entry: Entry): MetadataRoute.Sitemap {
  return LANGS.map((lang) => ({
    url: `${SITE_URL}${localizedPath(entry.path, lang)}`,
    lastModified: new Date(entry.lastModified),
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
    alternates: alternates(entry.path),
    ...(entry.video ? { videos: [videoEntry(entry.video, lang)] } : {}),
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const albums = getPublicAlbums();
  const entries: MetadataRoute.Sitemap = STATIC_ENTRIES.flatMap(expand);

  if (albums.length > 0) {
    entries.push(
      ...expand({
        path: "/media",
        lastModified: albums[0].date,
        changeFrequency: "weekly",
        priority: 0.7,
      })
    );

    for (const album of albums) {
      entries.push(
        ...expand({
          path: `/media/${album.slug}`,
          lastModified:
            ALBUM_TEXT_FIXED[album.slug] ??
            (album.slug in ALBUM_REPORTS && album.date < ALBUM_REPORTS_UPDATED ? ALBUM_REPORTS_UPDATED : album.date),
          changeFrequency: "yearly",
          priority: 0.6,
        })
      );
    }
  }

  // Geschichten: ausschliesslich veröffentlichte. Entwürfe stehen nie hier —
  // auch nicht, wenn die lokale Vorschau (STORY_PREVIEW=1) läuft.
  for (const story of getPublishedStories()) {
    entries.push(
      ...expand({
        path: storyPath(story.slug),
        lastModified: story.updated,
        changeFrequency: "yearly",
        priority: 0.6,
      })
    );
  }

  return entries;
}
