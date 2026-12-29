import type { Metadata } from "next";
import { GLOSSARY_PATH, GLOSSARY_TEXT } from "@/lib/foil-glossar";
import { FOILING_PATH, FOILING_TEXT } from "@/lib/foiling";
import type { Lang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { PARAWING_PATH, PARAWING_PUBLISHED, PARAWING_TEXT, PARAWING_UPDATED } from "@/lib/parawing";
import { PARAWING_SIZE_PATH, PARAWING_SIZE_TEXT } from "@/lib/parawing-size";
import { PUMPFOIL_NAME, PUMPFOIL_PATH } from "@/lib/pumpfoil";
import { VIDEO_PARAWING } from "@/lib/videos";
import { VERSUS_PATH, VERSUS_TEXT } from "@/lib/wing-vs-wind";
import { WETSUIT_PATH, WETSUIT_TEXT } from "@/lib/wetsuit";
import { WINGFOIL_PATH, WINGFOIL_TEXT } from "@/lib/wingfoil";
import { WING_TACK_PATH, WING_TACK_TEXT } from "@/lib/wingfoil-tack";
import { WING_JIBE_PATH, WING_JIBE_TEXT } from "@/lib/wingfoil-jibe";
import { WING_SIZE_PATH, WING_SIZE_TEXT } from "@/lib/wingfoil-size";
import { WING_SPOTS_PATH, WING_SPOTS_TEXT } from "@/lib/wingfoil-spots";
import SailGuideView from "@/views/SailGuideView";

export function parawingMetadata(lang: Lang): Metadata {
  const { title, description } = PARAWING_TEXT[lang];
  return pageMetadata({ lang, path: PARAWING_PATH, title, description, type: "article" });
}

export default function ParawingView({ lang }: { lang: Lang }) {
  const t = PARAWING_TEXT[lang];

  return (
    <SailGuideView
      lang={lang}
      path={PARAWING_PATH}
      published={PARAWING_PUBLISHED}
      updated={PARAWING_UPDATED}
      about={["Parawing", "Hydrofoiling"]}
      text={t}
      video={VIDEO_PARAWING}
      nextLinks={[{ href: "/videos", label: t.raceLink }]}
      more={[
        { href: PARAWING_SIZE_PATH, label: PARAWING_SIZE_TEXT[lang].name },
        { href: WINGFOIL_PATH, label: WINGFOIL_TEXT[lang].name },
        { href: WING_JIBE_PATH, label: WING_JIBE_TEXT[lang].name },
        { href: WING_TACK_PATH, label: WING_TACK_TEXT[lang].name },
        { href: VERSUS_PATH, label: VERSUS_TEXT[lang].name },
        { href: PUMPFOIL_PATH, label: PUMPFOIL_NAME[lang] },
        { href: WING_SIZE_PATH, label: WING_SIZE_TEXT[lang].name },
        { href: WETSUIT_PATH, label: WETSUIT_TEXT[lang].name },
        { href: WING_SPOTS_PATH, label: WING_SPOTS_TEXT[lang].name },
        { href: FOILING_PATH, label: FOILING_TEXT[lang].name },
        { href: GLOSSARY_PATH, label: GLOSSARY_TEXT[lang].name },
      ]}
      sources={t.sources}
    />
  );
}
