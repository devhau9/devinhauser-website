import type { Metadata } from "next";
import { GLOSSARY_PATH, GLOSSARY_TEXT } from "@/lib/foil-glossar";
import { HARNESS_PATH, HARNESS_TEXT } from "@/lib/harness-lines";
import type { Lang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { WINDFOIL_PATH, WINDFOIL_TEXT } from "@/lib/windfoil";
import { BOARD_SIZE_PATH, BOARD_SIZE_TEXT } from "@/lib/windsurf-board-size";
import { WINDSURF_JIBE_PATH, WINDSURF_JIBE_TEXT } from "@/lib/windsurf-jibe";
import { WATER_START_PATH, WATER_START_TEXT } from "@/lib/windsurf-water-start";
import { PLANING_PATH, PLANING_TEXT } from "@/lib/windsurf-planing";
import { SAIL_SIZE_PATH, SAIL_SIZE_TEXT } from "@/lib/windsurf-sail-size";
import { WINDSURF_TACK_PATH, WINDSURF_TACK_PUBLISHED, WINDSURF_TACK_TEXT, WINDSURF_TACK_UPDATED } from "@/lib/windsurf-tack";
import { WINDSURF_PATH, WINDSURF_TEXT } from "@/lib/windsurfing";
import { WING_TACK_PATH, WING_TACK_TEXT } from "@/lib/wingfoil-tack";
import SailGuideView from "@/views/SailGuideView";

export function windsurfTackMetadata(lang: Lang): Metadata {
  const { title, description } = WINDSURF_TACK_TEXT[lang];
  return pageMetadata({ lang, path: WINDSURF_TACK_PATH, title, description, type: "article" });
}

/** Windsurf-Wende; der letzte Abschnitt behandelt die Wende auf dem Foil. */
export default function WindsurfTackView({ lang }: { lang: Lang }) {
  const t = WINDSURF_TACK_TEXT[lang];

  return (
    <SailGuideView
      lang={lang}
      path={WINDSURF_TACK_PATH}
      parent={{ href: WINDSURF_PATH, label: WINDSURF_TEXT[lang].name }}
      published={WINDSURF_TACK_PUBLISHED}
      updated={WINDSURF_TACK_UPDATED}
      about={["Windsurfing"]}
      text={t}
      kitLink={{ href: BOARD_SIZE_PATH, label: BOARD_SIZE_TEXT[lang].name }}
      nextLinks={[
        { href: WINDFOIL_PATH, label: t.raceLink },
        { href: WINDSURF_JIBE_PATH, label: WINDSURF_JIBE_TEXT[lang].name },
      ]}
      more={[
        { href: WINDSURF_PATH, label: WINDSURF_TEXT[lang].name },
        { href: WINDSURF_JIBE_PATH, label: WINDSURF_JIBE_TEXT[lang].name },
        { href: PLANING_PATH, label: PLANING_TEXT[lang].name },
        { href: WATER_START_PATH, label: WATER_START_TEXT[lang].name },
        { href: BOARD_SIZE_PATH, label: BOARD_SIZE_TEXT[lang].name },
        { href: SAIL_SIZE_PATH, label: SAIL_SIZE_TEXT[lang].name },
        { href: HARNESS_PATH, label: HARNESS_TEXT[lang].name },
        { href: WINDFOIL_PATH, label: WINDFOIL_TEXT[lang].name },
        { href: WING_TACK_PATH, label: WING_TACK_TEXT[lang].name },
        { href: GLOSSARY_PATH, label: GLOSSARY_TEXT[lang].name },
      ]}
      sources={t.sources}
    />
  );
}
