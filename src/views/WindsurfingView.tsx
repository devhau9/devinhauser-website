import type { Metadata } from "next";
import WindsurfDiagram from "@/components/windsurfing/WindsurfDiagram";
import { GLOSSARY_PATH, GLOSSARY_TEXT } from "@/lib/foil-glossar";
import { FOIL_RACING_PATH } from "@/lib/foil-racing";
import { FOILING_PATH, FOILING_TEXT } from "@/lib/foiling";
import { GUIDE_PHOTOS } from "@/lib/guide-photos";
import type { Lang } from "@/lib/i18n";
import { GARDA_PATH, GARDA_TEXT } from "@/lib/lake-garda";
import { pageMetadata } from "@/lib/metadata";
import { SILVAPLANA_PATH, SILVAPLANA_TEXT } from "@/lib/silvaplana";
import { getVideoPage } from "@/lib/videos";
import { HARNESS_PATH, HARNESS_TEXT } from "@/lib/harness-lines";
import { WETSUIT_PATH, WETSUIT_TEXT } from "@/lib/wetsuit";
import { BOARD_SIZE_PATH, BOARD_SIZE_TEXT } from "@/lib/windsurf-board-size";
import { WINDSURF_SPOTS_PATH, WINDSURF_SPOTS_TEXT } from "@/lib/windsurf-spots";
import { WINDSURF_TACK_PATH, WINDSURF_TACK_TEXT } from "@/lib/windsurf-tack";
import { WINDSURF_JIBE_PATH, WINDSURF_JIBE_TEXT } from "@/lib/windsurf-jibe";
import { WATER_START_PATH, WATER_START_TEXT } from "@/lib/windsurf-water-start";
import { PLANING_PATH, PLANING_TEXT } from "@/lib/windsurf-planing";
import { SAIL_SIZE_PATH, SAIL_SIZE_TEXT } from "@/lib/windsurf-sail-size";
import { WINDFOIL_PATH, WINDFOIL_TEXT } from "@/lib/windfoil";
import { WINDSURF_PATH, WINDSURF_PUBLISHED, WINDSURF_TEXT, WINDSURF_UPDATED } from "@/lib/windsurfing";
import { WINGFOIL_PATH, WINGFOIL_TEXT } from "@/lib/wingfoil";
import SailGuideView from "@/views/SailGuideView";

const FLIES_SLUG = "how-a-foil-board-flies";

const COPY = {
  de: { iqfoil: "Was ist iQFOiL?", flies: "Wie fliegt ein Foilboard?", videos: "Alle Foil-Videos", album: "Bilder: Schweizermeisterschaft Silvaplana", game: "Windsurf-Spiel im Browser: Foil Racing 3D" },
  en: { iqfoil: "What is iQFOiL?", flies: "How does a foil board fly?", videos: "All foil videos", album: "Photos: Swiss Championship Silvaplana", game: "Windsurf game in your browser: Foil Racing 3D" },
} satisfies Record<Lang, Record<string, string>>;

export function windsurfingMetadata(lang: Lang): Metadata {
  const { title, description } = WINDSURF_TEXT[lang];
  return pageMetadata({ lang, path: WINDSURF_PATH, title, description, type: "article" });
}

export default function WindsurfingView({ lang }: { lang: Lang }) {
  const t = WINDSURF_TEXT[lang];
  const c = COPY[lang];

  return (
    <SailGuideView
      lang={lang}
      path={WINDSURF_PATH}
      published={WINDSURF_PUBLISHED}
      updated={WINDSURF_UPDATED}
      about={["Windsurfing"]}
      text={t}
      diagram={<WindsurfDiagram lang={lang} />}
      photos={{ kit: GUIDE_PHOTOS.carryRig, race: GUIDE_PHOTOS.beforeStart }}
      video={getVideoPage(FLIES_SLUG)?.video}
      kitLink={{ href: BOARD_SIZE_PATH, label: BOARD_SIZE_TEXT[lang].name }}
      nextLinks={[
        { href: WINDSURF_SPOTS_PATH, label: WINDSURF_SPOTS_TEXT[lang].name },
        { href: WINDSURF_TACK_PATH, label: WINDSURF_TACK_TEXT[lang].name },
        { href: WINDSURF_JIBE_PATH, label: WINDSURF_JIBE_TEXT[lang].name },
        { href: PLANING_PATH, label: PLANING_TEXT[lang].name },
        { href: WATER_START_PATH, label: WATER_START_TEXT[lang].name },
        { href: WINDFOIL_PATH, label: t.raceLink },
        { href: `/videos/${FLIES_SLUG}`, label: c.flies },
      ]}
      more={[
        { href: FOILING_PATH, label: FOILING_TEXT[lang].name },
        { href: WINDFOIL_PATH, label: WINDFOIL_TEXT[lang].name },
        { href: WINDSURF_TACK_PATH, label: WINDSURF_TACK_TEXT[lang].name },
        { href: WINDSURF_JIBE_PATH, label: WINDSURF_JIBE_TEXT[lang].name },
        { href: PLANING_PATH, label: PLANING_TEXT[lang].name },
        { href: WATER_START_PATH, label: WATER_START_TEXT[lang].name },
        { href: BOARD_SIZE_PATH, label: BOARD_SIZE_TEXT[lang].name },
        { href: SAIL_SIZE_PATH, label: SAIL_SIZE_TEXT[lang].name },
        { href: HARNESS_PATH, label: HARNESS_TEXT[lang].name },
        { href: WETSUIT_PATH, label: WETSUIT_TEXT[lang].name },
        { href: WINGFOIL_PATH, label: WINGFOIL_TEXT[lang].name },
        { href: "/iqfoil", label: c.iqfoil },
        { href: GLOSSARY_PATH, label: GLOSSARY_TEXT[lang].name },
        { href: "/videos", label: c.videos },
        { href: WINDSURF_SPOTS_PATH, label: WINDSURF_SPOTS_TEXT[lang].name },
        { href: SILVAPLANA_PATH, label: SILVAPLANA_TEXT[lang].name },
        { href: GARDA_PATH, label: GARDA_TEXT[lang].name },
        { href: "/media/silvaplana-sm-2026", label: c.album },
        { href: FOIL_RACING_PATH, label: c.game },
      ]}
      sources={t.sources}
    />
  );
}
