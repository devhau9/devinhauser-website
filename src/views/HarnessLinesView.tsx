import type { Metadata } from "next";
import { GUIDE_PHOTOS } from "@/lib/guide-photos";
import { HARNESS_PATH, HARNESS_PUBLISHED, HARNESS_TEXT, HARNESS_UPDATED } from "@/lib/harness-lines";
import type { Lang } from "@/lib/i18n";
import { IQFOIL_RULES_PATH, IQFOIL_RULES_TEXT } from "@/lib/iqfoil-rules";
import { pageMetadata } from "@/lib/metadata";
import { WETSUIT_PATH, WETSUIT_TEXT } from "@/lib/wetsuit";
import { WINDFOIL_PATH, WINDFOIL_TEXT } from "@/lib/windfoil";
import { BOARD_SIZE_PATH, BOARD_SIZE_TEXT } from "@/lib/windsurf-board-size";
import { WINDSURF_TACK_PATH, WINDSURF_TACK_TEXT } from "@/lib/windsurf-tack";
import { WINDSURF_JIBE_PATH, WINDSURF_JIBE_TEXT } from "@/lib/windsurf-jibe";
import { WATER_START_PATH, WATER_START_TEXT } from "@/lib/windsurf-water-start";
import { PLANING_PATH, PLANING_TEXT } from "@/lib/windsurf-planing";
import { SAIL_SIZE_PATH, SAIL_SIZE_TEXT } from "@/lib/windsurf-sail-size";
import { WINDSURF_PATH } from "@/lib/windsurfing";
import { WINGFOIL_PATH, WINGFOIL_TEXT } from "@/lib/wingfoil";
import IqfoilGuideView from "@/views/IqfoilGuideView";

export function harnessMetadata(lang: Lang): Metadata {
  const { title, description } = HARNESS_TEXT[lang];
  return pageMetadata({ lang, path: HARNESS_PATH, title, description, type: "article" });
}

/** Trapeztampen: Länge und Position für Windsurfen, Windfoilen und Wingfoilen. */
export default function HarnessLinesView({ lang }: { lang: Lang }) {
  const t = HARNESS_TEXT[lang];

  return (
    <IqfoilGuideView
      lang={lang}
      path={HARNESS_PATH}
      parentPath={WINDSURF_PATH}
      about={["Harness lines", "Windsurfing", "Windfoiling", "Wing foiling"]}
      published={HARNESS_PUBLISHED}
      updated={HARNESS_UPDATED}
      text={t}
      photo={GUIDE_PHOTOS.harnessLine}
      more={[
        { href: WINDSURF_PATH, label: t.parent },
        { href: PLANING_PATH, label: PLANING_TEXT[lang].name },
        { href: WATER_START_PATH, label: WATER_START_TEXT[lang].name },
        { href: WINDSURF_TACK_PATH, label: WINDSURF_TACK_TEXT[lang].name },
        { href: WINDSURF_JIBE_PATH, label: WINDSURF_JIBE_TEXT[lang].name },
        { href: BOARD_SIZE_PATH, label: BOARD_SIZE_TEXT[lang].name },
        { href: SAIL_SIZE_PATH, label: SAIL_SIZE_TEXT[lang].name },
        { href: WINDFOIL_PATH, label: WINDFOIL_TEXT[lang].name },
        { href: WINGFOIL_PATH, label: WINGFOIL_TEXT[lang].name },
        { href: IQFOIL_RULES_PATH, label: IQFOIL_RULES_TEXT[lang].name },
        { href: WETSUIT_PATH, label: WETSUIT_TEXT[lang].name },
      ]}
    />
  );
}
