import type { Metadata } from "next";
import { GUIDE_PHOTOS } from "@/lib/guide-photos";
import type { Lang } from "@/lib/i18n";
import { GARDA_PATH, GARDA_TEXT } from "@/lib/lake-garda";
import { pageMetadata } from "@/lib/metadata";
import { SPOTS_PATH, SPOTS_TEXT } from "@/lib/pumpfoil-spots";
import { SILVAPLANA_PATH, SILVAPLANA_TEXT } from "@/lib/silvaplana";
import { WETSUIT_PATH, WETSUIT_TEXT } from "@/lib/wetsuit";
import { BOARD_SIZE_PATH, BOARD_SIZE_TEXT } from "@/lib/windsurf-board-size";
import { SAIL_SIZE_PATH, SAIL_SIZE_TEXT } from "@/lib/windsurf-sail-size";
import { WINDSURF_SPOTS_PATH, WINDSURF_SPOTS_PUBLISHED, WINDSURF_SPOTS_TEXT, WINDSURF_SPOTS_UPDATED } from "@/lib/windsurf-spots";
import { WINDSURF_PATH, WINDSURF_TEXT } from "@/lib/windsurfing";
import { WING_SPOTS_PATH, WING_SPOTS_TEXT } from "@/lib/wingfoil-spots";
import SpotGuideView from "@/views/SpotGuideView";

export function windsurfSpotsMetadata(lang: Lang): Metadata {
  const { title, description } = WINDSURF_SPOTS_TEXT[lang];
  return pageMetadata({ lang, path: WINDSURF_SPOTS_PATH, title, description, type: "article" });
}

export default function WindsurfSpotsView({ lang }: { lang: Lang }) {
  const t = WINDSURF_SPOTS_TEXT[lang];

  return (
    <SpotGuideView
      lang={lang}
      path={WINDSURF_SPOTS_PATH}
      parent={{ name: WINDSURF_TEXT[lang].name, path: WINDSURF_PATH }}
      published={WINDSURF_SPOTS_PUBLISHED}
      updated={WINDSURF_SPOTS_UPDATED}
      about={lang === "de" ? ["Windsurfen", "Schweiz"] : ["Windsurfing", "Switzerland"]}
      text={t}
      spotsPhoto={GUIDE_PHOTOS.lakeSilvaplana}
      spotsPhotoAt="Silvaplana"
      local={{ heading: t.localHeading, paragraphs: t.local, sources: t.sources }}
      more={[
        { href: WINDSURF_PATH, label: WINDSURF_TEXT[lang].name },
        { href: SILVAPLANA_PATH, label: SILVAPLANA_TEXT[lang].name },
        { href: GARDA_PATH, label: GARDA_TEXT[lang].name },
        { href: WING_SPOTS_PATH, label: WING_SPOTS_TEXT[lang].name },
        { href: SPOTS_PATH, label: SPOTS_TEXT[lang].name },
        { href: WETSUIT_PATH, label: WETSUIT_TEXT[lang].name },
        { href: SAIL_SIZE_PATH, label: SAIL_SIZE_TEXT[lang].name },
        { href: BOARD_SIZE_PATH, label: BOARD_SIZE_TEXT[lang].name },
      ]}
    />
  );
}
