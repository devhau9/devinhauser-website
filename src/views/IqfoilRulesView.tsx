import type { Metadata } from "next";
import { GLOSSARY_PATH, GLOSSARY_TEXT } from "@/lib/foil-glossar";
import { GUIDE_PHOTOS } from "@/lib/guide-photos";
import { HARNESS_PATH, HARNESS_TEXT } from "@/lib/harness-lines";
import type { Lang } from "@/lib/i18n";
import { IQFOIL_CALENDAR_PATH, IQFOIL_CALENDAR_TEXT } from "@/lib/iqfoil-calendar";
import { IQFOIL_EQUIPMENT_PATH, IQFOIL_EQUIPMENT_TEXT } from "@/lib/iqfoil-equipment";
import { IQFOIL_RULES_PATH, IQFOIL_RULES_PUBLISHED, IQFOIL_RULES_TEXT, IQFOIL_RULES_UPDATED } from "@/lib/iqfoil-rules";
import { IQFOIL_WORLDS_PATH, IQFOIL_WORLDS_TEXT } from "@/lib/iqfoil-worlds";
import { pageMetadata } from "@/lib/metadata";
import { RESULTS_PATH } from "@/lib/results";
import { SAIL_SIZE_PATH, SAIL_SIZE_TEXT } from "@/lib/windsurf-sail-size";
import { WINDFOIL_PATH, WINDFOIL_TEXT } from "@/lib/windfoil";
import IqfoilGuideView from "@/views/IqfoilGuideView";

export function iqfoilRulesMetadata(lang: Lang): Metadata {
  const { title, description } = IQFOIL_RULES_TEXT[lang];
  return pageMetadata({ lang, path: IQFOIL_RULES_PATH, title, description, type: "article" });
}

/** Klassenregeln: Material, Ausrüstung, Formate, Wertung und Finalserie. */
export default function IqfoilRulesView({ lang }: { lang: Lang }) {
  const t = IQFOIL_RULES_TEXT[lang];

  return (
    <IqfoilGuideView
      lang={lang}
      path={IQFOIL_RULES_PATH}
      published={IQFOIL_RULES_PUBLISHED}
      updated={IQFOIL_RULES_UPDATED}
      text={t}
      photo={GUIDE_PHOTOS.riggingArea}
      more={[
        { href: "/iqfoil", label: t.parent },
        { href: IQFOIL_EQUIPMENT_PATH, label: IQFOIL_EQUIPMENT_TEXT[lang].name },
        { href: IQFOIL_CALENDAR_PATH, label: IQFOIL_CALENDAR_TEXT[lang].name },
        { href: IQFOIL_WORLDS_PATH, label: IQFOIL_WORLDS_TEXT[lang].name },
        { href: WINDFOIL_PATH, label: WINDFOIL_TEXT[lang].name },
        { href: SAIL_SIZE_PATH, label: SAIL_SIZE_TEXT[lang].name },
        { href: HARNESS_PATH, label: HARNESS_TEXT[lang].name },
        { href: GLOSSARY_PATH, label: GLOSSARY_TEXT[lang].name },
        { href: RESULTS_PATH, label: lang === "de" ? "Meine Resultate" : "My results" },
      ]}
    />
  );
}
