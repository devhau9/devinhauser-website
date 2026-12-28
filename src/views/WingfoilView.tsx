import type { Metadata } from "next";
import WingfoilDiagram from "@/components/wingfoil/WingfoilDiagram";
import { GLOSSARY_PATH, GLOSSARY_TEXT } from "@/lib/foil-glossar";
import { PARAWING_PATH, PARAWING_TEXT } from "@/lib/parawing";
import { FOILING_PATH, FOILING_TEXT } from "@/lib/foiling";
import { GUIDE_PHOTOS } from "@/lib/guide-photos";
import type { Lang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { PUMPFOIL_NAME, PUMPFOIL_PATH } from "@/lib/pumpfoil";
import { getVideoPage } from "@/lib/videos";
import { WINDFOIL_PATH, WINDFOIL_TEXT } from "@/lib/windfoil";
import { VERSUS_PATH, VERSUS_TEXT } from "@/lib/wing-vs-wind";
import { HARNESS_PATH, HARNESS_TEXT } from "@/lib/harness-lines";
import { WETSUIT_PATH, WETSUIT_TEXT } from "@/lib/wetsuit";
import { WINGFOIL_PATH, WINGFOIL_PUBLISHED, WINGFOIL_SOURCE, WINGFOIL_TEXT, WINGFOIL_UPDATED } from "@/lib/wingfoil";
import { WING_TACK_PATH, WING_TACK_TEXT } from "@/lib/wingfoil-tack";
import { WING_JIBE_PATH, WING_JIBE_TEXT } from "@/lib/wingfoil-jibe";
import { WING_SIZE_PATH, WING_SIZE_TEXT } from "@/lib/wingfoil-size";
import { WING_SPOTS_PATH, WING_SPOTS_TEXT } from "@/lib/wingfoil-spots";
import SailGuideView from "@/views/SailGuideView";

const RACE_SLUG = "x-15-wingfoil-racing";

const COPY = {
  de: { sizes: "Welche Wing-, Board- und Foil-Grösse passt? Zum Rechner", iqfoil: "Was ist iQFOiL?", videos: "Alle Foil-Videos", album: "Bilder: ENSIS Demo Days am Comersee" },
  en: { sizes: "Which wing, board and foil size fits you? Open the calculator", iqfoil: "What is iQFOiL?", videos: "All foil videos", album: "Photos: ENSIS Demo Days on Lake Como" },
} satisfies Record<Lang, Record<string, string>>;

export function wingfoilMetadata(lang: Lang): Metadata {
  const { title, description } = WINGFOIL_TEXT[lang];
  return pageMetadata({ lang, path: WINGFOIL_PATH, title, description, type: "article" });
}

export default function WingfoilView({ lang }: { lang: Lang }) {
  const t = WINGFOIL_TEXT[lang];
  const c = COPY[lang];

  return (
    <SailGuideView
      lang={lang}
      path={WINGFOIL_PATH}
      published={WINGFOIL_PUBLISHED}
      updated={WINGFOIL_UPDATED}
      about={["Wing foiling", "Hydrofoiling"]}
      text={t}
      diagram={<WingfoilDiagram lang={lang} />}
      photos={{ steps: GUIDE_PHOTOS.wingNeutral, safety: GUIDE_PHOTOS.carryWingAndBoard }}
      video={getVideoPage(RACE_SLUG)?.video}
      kitLink={{ href: WING_SIZE_PATH, label: c.sizes }}
      nextLinks={[{ href: `/videos/${RACE_SLUG}`, label: t.raceLink }]}
      more={[
        { href: VERSUS_PATH, label: VERSUS_TEXT[lang].name },
        { href: WING_SIZE_PATH, label: WING_SIZE_TEXT[lang].name },
        { href: HARNESS_PATH, label: HARNESS_TEXT[lang].name },
        { href: WETSUIT_PATH, label: WETSUIT_TEXT[lang].name },
        { href: WING_JIBE_PATH, label: WING_JIBE_TEXT[lang].name },
        { href: WING_TACK_PATH, label: WING_TACK_TEXT[lang].name },
        { href: WING_SPOTS_PATH, label: WING_SPOTS_TEXT[lang].name },
        { href: FOILING_PATH, label: FOILING_TEXT[lang].name },
        { href: WINDFOIL_PATH, label: WINDFOIL_TEXT[lang].name },
        { href: PUMPFOIL_PATH, label: PUMPFOIL_NAME[lang] },
        { href: PARAWING_PATH, label: PARAWING_TEXT[lang].name },
        { href: GLOSSARY_PATH, label: GLOSSARY_TEXT[lang].name },
        { href: "/iqfoil", label: c.iqfoil },
        { href: "/videos", label: c.videos },
        { href: "/media/cremia-2026", label: c.album },
      ]}
      sources={[{ href: WINGFOIL_SOURCE[lang], label: t.sources }]}
    />
  );
}
