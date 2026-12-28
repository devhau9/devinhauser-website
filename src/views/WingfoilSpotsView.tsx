import type { Metadata } from "next";
import { FOILING_PATH, FOILING_TEXT } from "@/lib/foiling";
import type { Lang } from "@/lib/i18n";
import { GARDA_PATH, GARDA_TEXT } from "@/lib/lake-garda";
import { pageMetadata } from "@/lib/metadata";
import { SPOTS_PATH, SPOTS_TEXT } from "@/lib/pumpfoil-spots";
import { SILVAPLANA_PATH, SILVAPLANA_TEXT } from "@/lib/silvaplana";
import { WINDFOIL_PATH, WINDFOIL_TEXT } from "@/lib/windfoil";
import { WETSUIT_PATH, WETSUIT_TEXT } from "@/lib/wetsuit";
import { WINDSURF_SPOTS_PATH, WINDSURF_SPOTS_TEXT } from "@/lib/windsurf-spots";
import { WINGFOIL_PATH, WINGFOIL_TEXT } from "@/lib/wingfoil";
import { WING_TACK_PATH, WING_TACK_TEXT } from "@/lib/wingfoil-tack";
import { WING_JIBE_PATH, WING_JIBE_TEXT } from "@/lib/wingfoil-jibe";
import { WING_SIZE_PATH, WING_SIZE_TEXT } from "@/lib/wingfoil-size";
import { WING_SPOTS_PATH, WING_SPOTS_PUBLISHED, WING_SPOTS_TEXT, WING_SPOTS_UPDATED } from "@/lib/wingfoil-spots";
import SpotGuideView from "@/views/SpotGuideView";

const COPY = {
  de: { race: "X-15: So funktioniert Wingfoil-Racing", album: "Bilder: Silvaplana" },
  en: { race: "X-15: how wingfoil racing works", album: "Photos: Silvaplana" },
} satisfies Record<Lang, Record<string, string>>;

export function wingfoilSpotsMetadata(lang: Lang): Metadata {
  const { title, description } = WING_SPOTS_TEXT[lang];
  return pageMetadata({ lang, path: WING_SPOTS_PATH, title, description, type: "article" });
}

export default function WingfoilSpotsView({ lang }: { lang: Lang }) {
  const t = WING_SPOTS_TEXT[lang];
  const c = COPY[lang];

  return (
    <SpotGuideView
      lang={lang}
      path={WING_SPOTS_PATH}
      parent={{ name: WINGFOIL_TEXT[lang].name, path: WINGFOIL_PATH }}
      published={WING_SPOTS_PUBLISHED}
      updated={WING_SPOTS_UPDATED}
      about={lang === "de" ? ["Wingfoil", "Schweiz"] : ["Wing foiling", "Switzerland"]}
      text={t}
      local={{ heading: t.localHeading, paragraphs: t.local, sources: t.sources }}
      more={[
        { href: WINGFOIL_PATH, label: WINGFOIL_TEXT[lang].name },
        { href: WING_JIBE_PATH, label: WING_JIBE_TEXT[lang].name },
        { href: WING_TACK_PATH, label: WING_TACK_TEXT[lang].name },
        { href: WING_SIZE_PATH, label: WING_SIZE_TEXT[lang].name },
        { href: WETSUIT_PATH, label: WETSUIT_TEXT[lang].name },
        { href: WINDSURF_SPOTS_PATH, label: WINDSURF_SPOTS_TEXT[lang].name },
        { href: SPOTS_PATH, label: SPOTS_TEXT[lang].name },
        { href: WINDFOIL_PATH, label: WINDFOIL_TEXT[lang].name },
        { href: FOILING_PATH, label: FOILING_TEXT[lang].name },
        { href: "/videos/x-15-wingfoil-racing", label: c.race },
        { href: SILVAPLANA_PATH, label: SILVAPLANA_TEXT[lang].name },
        { href: GARDA_PATH, label: GARDA_TEXT[lang].name },
        { href: "/media/silvaplana-2025", label: c.album },
      ]}
    />
  );
}
