import type { Metadata } from "next";
import { GLOSSARY_PATH, GLOSSARY_TEXT } from "@/lib/foil-glossar";
import type { Lang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { getVideoPage } from "@/lib/videos";
import { WINDFOIL_PATH, WINDFOIL_TEXT } from "@/lib/windfoil";
import { WINDSURF_JIBE_PATH, WINDSURF_JIBE_TEXT } from "@/lib/windsurf-jibe";
import { WINGFOIL_PATH, WINGFOIL_TEXT } from "@/lib/wingfoil";
import { WING_JIBE_PATH, WING_JIBE_PUBLISHED, WING_JIBE_TEXT, WING_JIBE_UPDATED } from "@/lib/wingfoil-jibe";
import { WING_SIZE_PATH, WING_SIZE_TEXT } from "@/lib/wingfoil-size";
import { WING_SPOTS_PATH, WING_SPOTS_TEXT } from "@/lib/wingfoil-spots";
import { WING_TACK_PATH, WING_TACK_TEXT } from "@/lib/wingfoil-tack";
import SailGuideView from "@/views/SailGuideView";

const JIBE_SLUG = "foil-jibe";

const COPY = {
  de: { touchdown: "Foil-Halse ohne Aufsetzen", race: "Wingfoil-Racing in der X-15-Klasse", videos: "Alle Foil-Videos" },
  en: { touchdown: "Foil jibe without touching down", race: "X-15 wingfoil racing explained", videos: "All foil videos" },
} satisfies Record<Lang, Record<string, string>>;

export function wingfoilJibeMetadata(lang: Lang): Metadata {
  const { title, description } = WING_JIBE_TEXT[lang];
  return pageMetadata({ lang, path: WING_JIBE_PATH, title, description, type: "article" });
}

export default function WingfoilJibeView({ lang }: { lang: Lang }) {
  const t = WING_JIBE_TEXT[lang];
  const c = COPY[lang];

  return (
    <SailGuideView
      lang={lang}
      path={WING_JIBE_PATH}
      parent={{ href: WINGFOIL_PATH, label: WINGFOIL_TEXT[lang].name }}
      published={WING_JIBE_PUBLISHED}
      updated={WING_JIBE_UPDATED}
      about={["Wing foiling", "Hydrofoiling"]}
      text={t}
      video={getVideoPage(JIBE_SLUG)?.video}
      nextLinks={[
        { href: `/videos/${JIBE_SLUG}`, label: t.raceLink },
        { href: "/videos/foil-jibe-without-touchdown", label: c.touchdown },
      ]}
      more={[
        { href: WINGFOIL_PATH, label: WINGFOIL_TEXT[lang].name },
        { href: WING_TACK_PATH, label: WING_TACK_TEXT[lang].name },
        { href: WING_SIZE_PATH, label: WING_SIZE_TEXT[lang].name },
        { href: WING_SPOTS_PATH, label: WING_SPOTS_TEXT[lang].name },
        { href: WINDSURF_JIBE_PATH, label: WINDSURF_JIBE_TEXT[lang].name },
        { href: WINDFOIL_PATH, label: WINDFOIL_TEXT[lang].name },
        { href: "/videos/x-15-wingfoil-racing", label: c.race },
        { href: GLOSSARY_PATH, label: GLOSSARY_TEXT[lang].name },
        { href: "/videos", label: c.videos },
      ]}
      sources={t.sources}
    />
  );
}
