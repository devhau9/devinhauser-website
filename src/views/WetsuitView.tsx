import type { Metadata } from "next";
import { HARNESS_PATH, HARNESS_TEXT } from "@/lib/harness-lines";
import type { Lang } from "@/lib/i18n";
import { GARDA_PATH, GARDA_TEXT } from "@/lib/lake-garda";
import { pageMetadata } from "@/lib/metadata";
import { SILVAPLANA_PATH, SILVAPLANA_TEXT } from "@/lib/silvaplana";
import { WETSUIT_PATH, WETSUIT_PUBLISHED, WETSUIT_TEXT, WETSUIT_UPDATED } from "@/lib/wetsuit";
import { BOARD_SIZE_PATH, BOARD_SIZE_TEXT } from "@/lib/windsurf-board-size";
import { SAIL_SIZE_PATH, SAIL_SIZE_TEXT } from "@/lib/windsurf-sail-size";
import { WINDSURF_PATH } from "@/lib/windsurfing";
import { WINGFOIL_PATH, WINGFOIL_TEXT } from "@/lib/wingfoil";
import { WING_SPOTS_PATH, WING_SPOTS_TEXT } from "@/lib/wingfoil-spots";
import IqfoilGuideView from "@/views/IqfoilGuideView";

export function wetsuitMetadata(lang: Lang): Metadata {
  const { title, description } = WETSUIT_TEXT[lang];
  return pageMetadata({ lang, path: WETSUIT_PATH, title, description, type: "article" });
}

/** Neoprenanzug nach Wassertemperatur, mit Monatswerten für vier Seen. */
export default function WetsuitView({ lang }: { lang: Lang }) {
  const t = WETSUIT_TEXT[lang];

  return (
    <IqfoilGuideView
      lang={lang}
      path={WETSUIT_PATH}
      parentPath={WINDSURF_PATH}
      about={["Wetsuit", "Windsurfing", "Wing foiling"]}
      published={WETSUIT_PUBLISHED}
      updated={WETSUIT_UPDATED}
      text={t}
      more={[
        { href: WINDSURF_PATH, label: t.parent },
        { href: WINGFOIL_PATH, label: WINGFOIL_TEXT[lang].name },
        { href: SILVAPLANA_PATH, label: SILVAPLANA_TEXT[lang].name },
        { href: GARDA_PATH, label: GARDA_TEXT[lang].name },
        { href: WING_SPOTS_PATH, label: WING_SPOTS_TEXT[lang].name },
        { href: BOARD_SIZE_PATH, label: BOARD_SIZE_TEXT[lang].name },
        { href: SAIL_SIZE_PATH, label: SAIL_SIZE_TEXT[lang].name },
        { href: HARNESS_PATH, label: HARNESS_TEXT[lang].name },
      ]}
    />
  );
}
