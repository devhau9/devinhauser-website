import type { Metadata } from "next";
import type { Lang } from "@/lib/i18n";
import {
  IQFOIL_CALENDAR_PATH,
  IQFOIL_CALENDAR_PUBLISHED,
  IQFOIL_CALENDAR_TEXT,
  IQFOIL_CALENDAR_UPDATED,
} from "@/lib/iqfoil-calendar";
import { IQFOIL_RULES_PATH, IQFOIL_RULES_TEXT } from "@/lib/iqfoil-rules";
import { IQFOIL_WORLDS_PATH, IQFOIL_WORLDS_TEXT } from "@/lib/iqfoil-worlds";
import { GARDA_PATH, GARDA_TEXT } from "@/lib/lake-garda";
import { pageMetadata } from "@/lib/metadata";
import { RESULTS_PATH } from "@/lib/results";
import { SILVAPLANA_PATH, SILVAPLANA_TEXT } from "@/lib/silvaplana";
import IqfoilGuideView from "@/views/IqfoilGuideView";

export function iqfoilCalendarMetadata(lang: Lang): Metadata {
  const { title, description } = IQFOIL_CALENDAR_TEXT[lang];
  return pageMetadata({ lang, path: IQFOIL_CALENDAR_PATH, title, description, type: "article" });
}

/** Termine 2027: international, Youth und Junior, Schweiz. */
export default function IqfoilCalendarView({ lang }: { lang: Lang }) {
  const t = IQFOIL_CALENDAR_TEXT[lang];

  return (
    <IqfoilGuideView
      lang={lang}
      path={IQFOIL_CALENDAR_PATH}
      published={IQFOIL_CALENDAR_PUBLISHED}
      updated={IQFOIL_CALENDAR_UPDATED}
      text={t}
      more={[
        { href: IQFOIL_WORLDS_PATH, label: IQFOIL_WORLDS_TEXT[lang].name },
        { href: "/iqfoil", label: t.parent },
        { href: IQFOIL_RULES_PATH, label: IQFOIL_RULES_TEXT[lang].name },
        { href: SILVAPLANA_PATH, label: SILVAPLANA_TEXT[lang].name },
        { href: GARDA_PATH, label: GARDA_TEXT[lang].name },
        { href: RESULTS_PATH, label: lang === "de" ? "Meine Resultate" : "My results" },
      ]}
    />
  );
}
