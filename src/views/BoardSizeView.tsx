import type { Metadata } from "next";
import { HARNESS_PATH, HARNESS_TEXT } from "@/lib/harness-lines";
import type { Lang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { WINDFOIL_PATH, WINDFOIL_TEXT } from "@/lib/windfoil";
import { BOARD_SIZE_PATH, BOARD_SIZE_PUBLISHED, BOARD_SIZE_TEXT, BOARD_SIZE_UPDATED } from "@/lib/windsurf-board-size";
import { WINDSURF_TACK_PATH, WINDSURF_TACK_TEXT } from "@/lib/windsurf-tack";
import { WINDSURF_JIBE_PATH, WINDSURF_JIBE_TEXT } from "@/lib/windsurf-jibe";
import { WATER_START_PATH, WATER_START_TEXT } from "@/lib/windsurf-water-start";
import { PLANING_PATH, PLANING_TEXT } from "@/lib/windsurf-planing";
import { FIN_SIZE_PATH, FIN_SIZE_TEXT } from "@/lib/windsurf-fin-size";
import { SAIL_SIZE_PATH, SAIL_SIZE_TEXT } from "@/lib/windsurf-sail-size";
import { WINDSURF_PATH } from "@/lib/windsurfing";
import { WING_SIZE_PATH, WING_SIZE_TEXT } from "@/lib/wingfoil-size";
import IqfoilGuideView from "@/views/IqfoilGuideView";

export function boardSizeMetadata(lang: Lang): Metadata {
  const { title, description } = BOARD_SIZE_TEXT[lang];
  return pageMetadata({ lang, path: BOARD_SIZE_PATH, title, description, type: "article" });
}

/** Windsurfboard: Volumen nach Körpergewicht und Können. */
export default function BoardSizeView({ lang }: { lang: Lang }) {
  const t = BOARD_SIZE_TEXT[lang];

  return (
    <IqfoilGuideView
      lang={lang}
      path={BOARD_SIZE_PATH}
      parentPath={WINDSURF_PATH}
      about={["Windsurf board", "Windsurfing"]}
      published={BOARD_SIZE_PUBLISHED}
      updated={BOARD_SIZE_UPDATED}
      text={t}
      more={[
        { href: WINDSURF_PATH, label: t.parent },
        { href: PLANING_PATH, label: PLANING_TEXT[lang].name },
        { href: WATER_START_PATH, label: WATER_START_TEXT[lang].name },
        { href: WINDSURF_TACK_PATH, label: WINDSURF_TACK_TEXT[lang].name },
        { href: WINDSURF_JIBE_PATH, label: WINDSURF_JIBE_TEXT[lang].name },
        { href: SAIL_SIZE_PATH, label: SAIL_SIZE_TEXT[lang].name },
        { href: FIN_SIZE_PATH, label: FIN_SIZE_TEXT[lang].name },
        { href: HARNESS_PATH, label: HARNESS_TEXT[lang].name },
        { href: WINDFOIL_PATH, label: WINDFOIL_TEXT[lang].name },
        { href: WING_SIZE_PATH, label: WING_SIZE_TEXT[lang].name },
      ]}
    />
  );
}
