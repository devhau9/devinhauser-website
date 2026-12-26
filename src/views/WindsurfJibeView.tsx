import type { Metadata } from "next";
import { GLOSSARY_PATH, GLOSSARY_TEXT } from "@/lib/foil-glossar";
import { HARNESS_PATH, HARNESS_TEXT } from "@/lib/harness-lines";
import type { Lang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { getVideoPage } from "@/lib/videos";
import { WINDFOIL_PATH, WINDFOIL_TEXT } from "@/lib/windfoil";
import { BOARD_SIZE_PATH, BOARD_SIZE_TEXT } from "@/lib/windsurf-board-size";
import { WINDSURF_JIBE_PATH, WINDSURF_JIBE_PUBLISHED, WINDSURF_JIBE_TEXT, WINDSURF_JIBE_UPDATED } from "@/lib/windsurf-jibe";
import { WATER_START_PATH, WATER_START_TEXT } from "@/lib/windsurf-water-start";
import { PLANING_PATH, PLANING_TEXT } from "@/lib/windsurf-planing";
import { SAIL_SIZE_PATH, SAIL_SIZE_TEXT } from "@/lib/windsurf-sail-size";
import { WINDSURF_TACK_PATH, WINDSURF_TACK_TEXT } from "@/lib/windsurf-tack";
import { WINDSURF_PATH, WINDSURF_TEXT } from "@/lib/windsurfing";
import { WING_JIBE_PATH, WING_JIBE_TEXT } from "@/lib/wingfoil-jibe";
import SailGuideView from "@/views/SailGuideView";

const JIBE_SLUG = "foil-jibe";

export function windsurfJibeMetadata(lang: Lang): Metadata {
  const { title, description } = WINDSURF_JIBE_TEXT[lang];
  return pageMetadata({ lang, path: WINDSURF_JIBE_PATH, title, description, type: "article" });
}

/** Windsurf-Halse mit Finne; das Video zeigt die Halse auf dem Foil. */
export default function WindsurfJibeView({ lang }: { lang: Lang }) {
  const t = WINDSURF_JIBE_TEXT[lang];

  return (
    <SailGuideView
      lang={lang}
      path={WINDSURF_JIBE_PATH}
      parent={{ href: WINDSURF_PATH, label: WINDSURF_TEXT[lang].name }}
      published={WINDSURF_JIBE_PUBLISHED}
      updated={WINDSURF_JIBE_UPDATED}
      about={["Windsurfing"]}
      text={t}
      video={getVideoPage(JIBE_SLUG)?.video}
      kitLink={{ href: BOARD_SIZE_PATH, label: BOARD_SIZE_TEXT[lang].name }}
      nextLinks={[{ href: `/videos/${JIBE_SLUG}`, label: t.raceLink }]}
      more={[
        { href: WINDSURF_PATH, label: WINDSURF_TEXT[lang].name },
        { href: PLANING_PATH, label: PLANING_TEXT[lang].name },
        { href: WATER_START_PATH, label: WATER_START_TEXT[lang].name },
        { href: WINDSURF_TACK_PATH, label: WINDSURF_TACK_TEXT[lang].name },
        { href: BOARD_SIZE_PATH, label: BOARD_SIZE_TEXT[lang].name },
        { href: SAIL_SIZE_PATH, label: SAIL_SIZE_TEXT[lang].name },
        { href: HARNESS_PATH, label: HARNESS_TEXT[lang].name },
        { href: WINDFOIL_PATH, label: WINDFOIL_TEXT[lang].name },
        { href: WING_JIBE_PATH, label: WING_JIBE_TEXT[lang].name },
        { href: GLOSSARY_PATH, label: GLOSSARY_TEXT[lang].name },
      ]}
      sources={t.sources}
    />
  );
}
