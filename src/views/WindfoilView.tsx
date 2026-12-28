import type { Metadata } from "next";
import FoilDiagram from "@/components/iqfoil/FoilDiagram";
import { GLOSSARY_PATH, GLOSSARY_TEXT } from "@/lib/foil-glossar";
import { FOILING_PATH, FOILING_TEXT } from "@/lib/foiling";
import { GUIDE_PHOTOS } from "@/lib/guide-photos";
import type { Lang } from "@/lib/i18n";
import { IQFOIL_CALENDAR_PATH, IQFOIL_CALENDAR_TEXT } from "@/lib/iqfoil-calendar";
import { IQFOIL_RULES_PATH, IQFOIL_RULES_TEXT } from "@/lib/iqfoil-rules";
import { GARDA_PATH, GARDA_TEXT } from "@/lib/lake-garda";
import { pageMetadata } from "@/lib/metadata";
import { SILVAPLANA_PATH, SILVAPLANA_TEXT } from "@/lib/silvaplana";
import { getVideoPage } from "@/lib/videos";
import { HARNESS_PATH, HARNESS_TEXT } from "@/lib/harness-lines";
import { WETSUIT_PATH, WETSUIT_TEXT } from "@/lib/wetsuit";
import { BOARD_SIZE_PATH, BOARD_SIZE_TEXT } from "@/lib/windsurf-board-size";
import { WINDSURF_TACK_PATH, WINDSURF_TACK_TEXT } from "@/lib/windsurf-tack";
import { WINDSURF_JIBE_PATH, WINDSURF_JIBE_TEXT } from "@/lib/windsurf-jibe";
import { WATER_START_PATH, WATER_START_TEXT } from "@/lib/windsurf-water-start";
import { PLANING_PATH, PLANING_TEXT } from "@/lib/windsurf-planing";
import { SAIL_SIZE_PATH, SAIL_SIZE_TEXT } from "@/lib/windsurf-sail-size";
import { WINDFOIL_PATH, WINDFOIL_PUBLISHED, WINDFOIL_TEXT, WINDFOIL_UPDATED } from "@/lib/windfoil";
import { WINDSURF_PATH, WINDSURF_TEXT } from "@/lib/windsurfing";
import { VERSUS_PATH, VERSUS_TEXT } from "@/lib/wing-vs-wind";
import { WINGFOIL_PATH, WINGFOIL_TEXT } from "@/lib/wingfoil";
import { WING_TACK_PATH, WING_TACK_TEXT } from "@/lib/wingfoil-tack";
import { WING_JIBE_PATH, WING_JIBE_TEXT } from "@/lib/wingfoil-jibe";
import { WING_SPOTS_PATH, WING_SPOTS_TEXT } from "@/lib/wingfoil-spots";
import SailGuideView from "@/views/SailGuideView";

const LIGHT_WIND_SLUG = "foil-light-wind";

const COPY = {
  de: { iqfoil: "Was ist iQFOiL?", flies: "Wie fliegt ein Foilboard?", touchdown: "Foil-Halse ohne Aufsetzen", videos: "Alle Foil-Videos", album: "Bilder: Schweizermeisterschaft Silvaplana" },
  en: { iqfoil: "What is iQFOiL?", flies: "How does a foil board fly?", touchdown: "Foil jibe without touching down", videos: "All foil videos", album: "Photos: Swiss Championship Silvaplana" },
} satisfies Record<Lang, Record<string, string>>;

export function windfoilMetadata(lang: Lang): Metadata {
  const { title, description } = WINDFOIL_TEXT[lang];
  return pageMetadata({ lang, path: WINDFOIL_PATH, title, description, type: "article" });
}

export default function WindfoilView({ lang }: { lang: Lang }) {
  const t = WINDFOIL_TEXT[lang];
  const c = COPY[lang];

  return (
    <SailGuideView
      lang={lang}
      path={WINDFOIL_PATH}
      published={WINDFOIL_PUBLISHED}
      updated={WINDFOIL_UPDATED}
      about={["Windfoiling", "Windsurfing", "Hydrofoiling"]}
      text={t}
      diagram={<FoilDiagram lang={lang} subject="windfoil" />}
      photos={{ what: GUIDE_PHOTOS.windfoil }}
      video={getVideoPage(LIGHT_WIND_SLUG)?.video}
      nextLinks={[
        { href: `/videos/${LIGHT_WIND_SLUG}`, label: t.raceLink },
        { href: "/videos/foil-jibe", label: t.jibeLink },
      ]}
      more={[
        { href: WINDSURF_PATH, label: WINDSURF_TEXT[lang].name },
        { href: PLANING_PATH, label: PLANING_TEXT[lang].name },
        { href: WATER_START_PATH, label: WATER_START_TEXT[lang].name },
        { href: WINDSURF_TACK_PATH, label: WINDSURF_TACK_TEXT[lang].name },
        { href: WINDSURF_JIBE_PATH, label: WINDSURF_JIBE_TEXT[lang].name },
        { href: BOARD_SIZE_PATH, label: BOARD_SIZE_TEXT[lang].name },
        { href: SAIL_SIZE_PATH, label: SAIL_SIZE_TEXT[lang].name },
        { href: HARNESS_PATH, label: HARNESS_TEXT[lang].name },
        { href: WETSUIT_PATH, label: WETSUIT_TEXT[lang].name },
        { href: VERSUS_PATH, label: VERSUS_TEXT[lang].name },
        { href: WING_SPOTS_PATH, label: WING_SPOTS_TEXT[lang].name },
        { href: WING_JIBE_PATH, label: WING_JIBE_TEXT[lang].name },
        { href: WING_TACK_PATH, label: WING_TACK_TEXT[lang].name },
        { href: GLOSSARY_PATH, label: GLOSSARY_TEXT[lang].name },
        { href: "/iqfoil", label: c.iqfoil },
        { href: IQFOIL_RULES_PATH, label: IQFOIL_RULES_TEXT[lang].name },
        { href: IQFOIL_CALENDAR_PATH, label: IQFOIL_CALENDAR_TEXT[lang].name },
        { href: FOILING_PATH, label: FOILING_TEXT[lang].name },
        { href: WINGFOIL_PATH, label: WINGFOIL_TEXT[lang].name },
        { href: "/videos/how-a-foil-board-flies", label: c.flies },
        { href: "/videos/foil-jibe-without-touchdown", label: c.touchdown },
        { href: "/videos", label: c.videos },
        { href: SILVAPLANA_PATH, label: SILVAPLANA_TEXT[lang].name },
        { href: GARDA_PATH, label: GARDA_TEXT[lang].name },
        { href: "/media/silvaplana-sm-2026", label: c.album },
      ]}
      sources={t.sources}
    />
  );
}
