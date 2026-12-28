import type { Metadata } from "next";
import { FOILING_PATH, FOILING_TEXT } from "@/lib/foiling";
import type { Lang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { PUMPFOIL_NAME, PUMPFOIL_PATH } from "@/lib/pumpfoil";
import { SPOTS_PATH, SPOTS_PUBLISHED, SPOTS_SOURCES, SPOTS_TEXT, SPOTS_UPDATED } from "@/lib/pumpfoil-spots";
import { WINDSURF_SPOTS_PATH, WINDSURF_SPOTS_TEXT } from "@/lib/windsurf-spots";
import { WINGFOIL_PATH, WINGFOIL_TEXT } from "@/lib/wingfoil";
import { WING_SPOTS_PATH, WING_SPOTS_TEXT } from "@/lib/wingfoil-spots";
import { SILVAPLANA_PATH, SILVAPLANA_TEXT } from "@/lib/silvaplana";
import SpotGuideView from "@/views/SpotGuideView";

const COPY = {
  de: { videos: "Alle Foil-Videos", album: "Bilder: Silvaplana" },
  en: { videos: "All foil videos", album: "Photos: Silvaplana" },
} satisfies Record<Lang, Record<string, string>>;

export function pumpfoilSpotsMetadata(lang: Lang): Metadata {
  const { title, description } = SPOTS_TEXT[lang];
  return pageMetadata({ lang, path: SPOTS_PATH, title, description, type: "article" });
}

export default function PumpfoilSpotsView({ lang }: { lang: Lang }) {
  const t = SPOTS_TEXT[lang];
  const c = COPY[lang];

  return (
    <SpotGuideView
      lang={lang}
      path={SPOTS_PATH}
      parent={{ name: PUMPFOIL_NAME[lang], path: PUMPFOIL_PATH }}
      published={SPOTS_PUBLISHED}
      updated={SPOTS_UPDATED}
      about={lang === "de" ? ["Pumpfoil", "Schweiz"] : ["Pump foiling", "Switzerland"]}
      text={t}
      local={{ heading: t.zurichHeading, paragraphs: t.zurich, sources: SPOTS_SOURCES[lang] }}
      more={[
        { href: PUMPFOIL_PATH, label: PUMPFOIL_NAME[lang] },
        { href: WING_SPOTS_PATH, label: WING_SPOTS_TEXT[lang].name },
        { href: WINDSURF_SPOTS_PATH, label: WINDSURF_SPOTS_TEXT[lang].name },
        { href: WINGFOIL_PATH, label: WINGFOIL_TEXT[lang].name },
        { href: FOILING_PATH, label: FOILING_TEXT[lang].name },
        { href: "/videos", label: c.videos },
        { href: SILVAPLANA_PATH, label: SILVAPLANA_TEXT[lang].name },
        { href: "/media/silvaplana-2025", label: c.album },
      ]}
    />
  );
}
