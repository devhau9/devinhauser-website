import type { Metadata } from "next";
import { GUIDE_PHOTOS } from "@/lib/guide-photos";
import type { Lang } from "@/lib/i18n";
import { IQFOIL_CALENDAR_PATH, IQFOIL_CALENDAR_TEXT } from "@/lib/iqfoil-calendar";
import { GARDA_PATH, GARDA_TEXT } from "@/lib/lake-garda";
import { pageMetadata } from "@/lib/metadata";
import { SPOTS_PATH, SPOTS_TEXT } from "@/lib/pumpfoil-spots";
import { RESULTS_PATH } from "@/lib/results";
import { SILVAPLANA_PATH, SILVAPLANA_PHOTO, SILVAPLANA_PUBLISHED, SILVAPLANA_TEXT, SILVAPLANA_UPDATED } from "@/lib/silvaplana";
import { WETSUIT_PATH, WETSUIT_TEXT } from "@/lib/wetsuit";
import { BOARD_SIZE_PATH, BOARD_SIZE_TEXT } from "@/lib/windsurf-board-size";
import { WINDSURF_SPOTS_PATH, WINDSURF_SPOTS_TEXT } from "@/lib/windsurf-spots";
import { WINDSURF_TACK_PATH, WINDSURF_TACK_TEXT } from "@/lib/windsurf-tack";
import { WINDSURF_JIBE_PATH, WINDSURF_JIBE_TEXT } from "@/lib/windsurf-jibe";
import { WATER_START_PATH, WATER_START_TEXT } from "@/lib/windsurf-water-start";
import { PLANING_PATH, PLANING_TEXT } from "@/lib/windsurf-planing";
import { SAIL_SIZE_PATH, SAIL_SIZE_TEXT } from "@/lib/windsurf-sail-size";
import { WINDSURF_PATH, WINDSURF_TEXT } from "@/lib/windsurfing";
import { WING_SPOTS_PATH, WING_SPOTS_TEXT } from "@/lib/wingfoil-spots";
import SpotGuideView from "@/views/SpotGuideView";

const COPY = {
  de: { sm: "Bilder: Schweizermeisterschaft Silvaplana 2026", games: "Bilder: iQFOiL International Games Silvaplana 2025", results: "Meine Resultate", game: "Silvaplana im Spiel: Foil Racing 3D" },
  en: { sm: "Photos: Swiss Championship Silvaplana 2026", games: "Photos: iQFOiL International Games Silvaplana 2025", results: "My results", game: "Silvaplana in the game: Foil Racing 3D" },
} satisfies Record<Lang, Record<string, string>>;

export function silvaplanaMetadata(lang: Lang): Metadata {
  const { title, description } = SILVAPLANA_TEXT[lang];
  return pageMetadata({ lang, path: SILVAPLANA_PATH, title, description, type: "article" });
}

export default function SilvaplanaView({ lang }: { lang: Lang }) {
  const t = SILVAPLANA_TEXT[lang];
  const c = COPY[lang];

  return (
    <SpotGuideView
      lang={lang}
      path={SILVAPLANA_PATH}
      parent={{ name: WINDSURF_TEXT[lang].name, path: WINDSURF_PATH }}
      published={SILVAPLANA_PUBLISHED}
      updated={SILVAPLANA_UPDATED}
      about={lang === "de" ? ["Windsurfen", "Silvaplanersee"] : ["Windsurfing", "Lake Silvaplana"]}
      text={t}
      photo={{ ...SILVAPLANA_PHOTO, ...t.photo }}
      spotsPhoto={GUIDE_PHOTOS.lakeSilvaplana}
      local={{ heading: t.localHeading, paragraphs: t.local, sources: t.sources }}
      more={[
        { href: WINDSURF_SPOTS_PATH, label: WINDSURF_SPOTS_TEXT[lang].name },
        { href: WINDSURF_PATH, label: WINDSURF_TEXT[lang].name },
        { href: PLANING_PATH, label: PLANING_TEXT[lang].name },
        { href: WATER_START_PATH, label: WATER_START_TEXT[lang].name },
        { href: WINDSURF_TACK_PATH, label: WINDSURF_TACK_TEXT[lang].name },
        { href: WINDSURF_JIBE_PATH, label: WINDSURF_JIBE_TEXT[lang].name },
        { href: BOARD_SIZE_PATH, label: BOARD_SIZE_TEXT[lang].name },
        { href: SAIL_SIZE_PATH, label: SAIL_SIZE_TEXT[lang].name },
        { href: WETSUIT_PATH, label: WETSUIT_TEXT[lang].name },
        { href: GARDA_PATH, label: GARDA_TEXT[lang].name },
        { href: WING_SPOTS_PATH, label: WING_SPOTS_TEXT[lang].name },
        { href: SPOTS_PATH, label: SPOTS_TEXT[lang].name },
        { href: "/media/silvaplana-sm-2026", label: c.sm },
        { href: "/media/silvaplana-2025", label: c.games },
        { href: IQFOIL_CALENDAR_PATH, label: IQFOIL_CALENDAR_TEXT[lang].name },
        { href: RESULTS_PATH, label: c.results },
        { href: "/foil-racing", label: c.game },
      ]}
    />
  );
}
