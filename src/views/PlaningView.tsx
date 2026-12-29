import type { Metadata } from "next";
import { GLOSSARY_PATH, GLOSSARY_TEXT } from "@/lib/foil-glossar";
import { HARNESS_PATH, HARNESS_TEXT } from "@/lib/harness-lines";
import { GUIDE_PHOTOS } from "@/lib/guide-photos";
import type { Lang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { getVideoPage } from "@/lib/videos";
import { WINDFOIL_PATH, WINDFOIL_TEXT } from "@/lib/windfoil";
import { BOARD_SIZE_PATH, BOARD_SIZE_TEXT } from "@/lib/windsurf-board-size";
import { WINDSURF_JIBE_PATH, WINDSURF_JIBE_TEXT } from "@/lib/windsurf-jibe";
import { PLANING_PATH, PLANING_PUBLISHED, PLANING_TEXT, PLANING_UPDATED } from "@/lib/windsurf-planing";
import { FIN_SIZE_PATH, FIN_SIZE_TEXT } from "@/lib/windsurf-fin-size";
import { SAIL_SIZE_PATH, SAIL_SIZE_TEXT } from "@/lib/windsurf-sail-size";
import { WATER_START_PATH, WATER_START_TEXT } from "@/lib/windsurf-water-start";
import { WINDSURF_TACK_PATH, WINDSURF_TACK_TEXT } from "@/lib/windsurf-tack";
import { WINDSURF_PATH, WINDSURF_TEXT } from "@/lib/windsurfing";
import SailGuideView from "@/views/SailGuideView";

const LIGHT_WIND_SLUG = "foil-light-wind";

export function planingMetadata(lang: Lang): Metadata {
  const { title, description } = PLANING_TEXT[lang];
  return pageMetadata({ lang, path: PLANING_PATH, title, description, type: "article" });
}

/** Gleiten mit Finne; das Video zeigt das Abheben auf dem Foil bei wenig Wind. */
export default function PlaningView({ lang }: { lang: Lang }) {
  const t = PLANING_TEXT[lang];

  return (
    <SailGuideView
      lang={lang}
      path={PLANING_PATH}
      parent={{ href: WINDSURF_PATH, label: WINDSURF_TEXT[lang].name }}
      published={PLANING_PUBLISHED}
      updated={PLANING_UPDATED}
      about={["Windsurfing"]}
      text={t}
      photos={{ race: GUIDE_PHOTOS.notPlaning }}
      video={getVideoPage(LIGHT_WIND_SLUG)?.video}
      kitLink={{ href: HARNESS_PATH, label: HARNESS_TEXT[lang].name }}
      nextLinks={[{ href: `/videos/${LIGHT_WIND_SLUG}`, label: t.raceLink }]}
      more={[
        { href: WINDSURF_PATH, label: WINDSURF_TEXT[lang].name },
        { href: WATER_START_PATH, label: WATER_START_TEXT[lang].name },
        { href: WINDSURF_TACK_PATH, label: WINDSURF_TACK_TEXT[lang].name },
        { href: WINDSURF_JIBE_PATH, label: WINDSURF_JIBE_TEXT[lang].name },
        { href: BOARD_SIZE_PATH, label: BOARD_SIZE_TEXT[lang].name },
        { href: SAIL_SIZE_PATH, label: SAIL_SIZE_TEXT[lang].name },
        { href: FIN_SIZE_PATH, label: FIN_SIZE_TEXT[lang].name },
        { href: HARNESS_PATH, label: HARNESS_TEXT[lang].name },
        { href: WINDFOIL_PATH, label: WINDFOIL_TEXT[lang].name },
        { href: GLOSSARY_PATH, label: GLOSSARY_TEXT[lang].name },
      ]}
      sources={t.sources}
    />
  );
}
