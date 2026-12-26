import type { Metadata } from "next";
import { GLOSSARY_PATH, GLOSSARY_TEXT } from "@/lib/foil-glossar";
import { HARNESS_PATH, HARNESS_TEXT } from "@/lib/harness-lines";
import type { Lang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { WINDFOIL_PATH, WINDFOIL_TEXT } from "@/lib/windfoil";
import { BOARD_SIZE_PATH, BOARD_SIZE_TEXT } from "@/lib/windsurf-board-size";
import { WINDSURF_JIBE_PATH, WINDSURF_JIBE_TEXT } from "@/lib/windsurf-jibe";
import { PLANING_PATH, PLANING_TEXT } from "@/lib/windsurf-planing";
import { SAIL_SIZE_PATH, SAIL_SIZE_TEXT } from "@/lib/windsurf-sail-size";
import { WINDSURF_TACK_PATH, WINDSURF_TACK_TEXT } from "@/lib/windsurf-tack";
import { WATER_START_PATH, WATER_START_PUBLISHED, WATER_START_TEXT, WATER_START_UPDATED } from "@/lib/windsurf-water-start";
import { WINDSURF_PATH, WINDSURF_TEXT } from "@/lib/windsurfing";
import SailGuideView from "@/views/SailGuideView";

export function waterStartMetadata(lang: Lang): Metadata {
  const { title, description } = WATER_START_TEXT[lang];
  return pageMetadata({ lang, path: WATER_START_PATH, title, description, type: "article" });
}

/** Wasserstart beim Windsurfen, mit dem Beachstart als Vorstufe. */
export default function WaterStartView({ lang }: { lang: Lang }) {
  const t = WATER_START_TEXT[lang];

  return (
    <SailGuideView
      lang={lang}
      path={WATER_START_PATH}
      parent={{ href: WINDSURF_PATH, label: WINDSURF_TEXT[lang].name }}
      published={WATER_START_PUBLISHED}
      updated={WATER_START_UPDATED}
      about={["Windsurfing"]}
      text={t}
      kitLink={{ href: BOARD_SIZE_PATH, label: BOARD_SIZE_TEXT[lang].name }}
      nextLinks={[{ href: PLANING_PATH, label: t.raceLink }]}
      more={[
        { href: WINDSURF_PATH, label: WINDSURF_TEXT[lang].name },
        { href: WINDSURF_TACK_PATH, label: WINDSURF_TACK_TEXT[lang].name },
        { href: WINDSURF_JIBE_PATH, label: WINDSURF_JIBE_TEXT[lang].name },
        { href: PLANING_PATH, label: PLANING_TEXT[lang].name },
        { href: BOARD_SIZE_PATH, label: BOARD_SIZE_TEXT[lang].name },
        { href: SAIL_SIZE_PATH, label: SAIL_SIZE_TEXT[lang].name },
        { href: HARNESS_PATH, label: HARNESS_TEXT[lang].name },
        { href: WINDFOIL_PATH, label: WINDFOIL_TEXT[lang].name },
        { href: GLOSSARY_PATH, label: GLOSSARY_TEXT[lang].name },
      ]}
      sources={t.sources}
    />
  );
}
