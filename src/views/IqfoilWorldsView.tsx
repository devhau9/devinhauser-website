import type { Metadata } from "next";
import GuideLinks from "@/components/guide/GuideLinks";
import type { Lang } from "@/lib/i18n";
import { IQFOIL_CALENDAR_PATH, IQFOIL_CALENDAR_TEXT } from "@/lib/iqfoil-calendar";
import { IQFOIL_EQUIPMENT_PATH, IQFOIL_EQUIPMENT_TEXT } from "@/lib/iqfoil-equipment";
import { IQFOIL_RULES_PATH, IQFOIL_RULES_TEXT } from "@/lib/iqfoil-rules";
import {
  IQFOIL_WORLDS_PATH,
  IQFOIL_WORLDS_PUBLISHED,
  IQFOIL_WORLDS_TEXT,
  IQFOIL_WORLDS_UPDATED,
} from "@/lib/iqfoil-worlds";
import { pageMetadata } from "@/lib/metadata";
import { WINDFOIL_PATH, WINDFOIL_TEXT } from "@/lib/windfoil";
import IqfoilGuideView from "@/views/IqfoilGuideView";

export function iqfoilWorldsMetadata(lang: Lang): Metadata {
  const { title, description } = IQFOIL_WORLDS_TEXT[lang];
  return pageMetadata({ lang, path: IQFOIL_WORLDS_PATH, title, description, type: "article" });
}

/**
 * Die nächste iQFOiL-WM: Termine, Ablauf, Zuschauen. Die Adresse trägt kein
 * Jahr, damit sie für die folgenden Weltmeisterschaften bleiben kann.
 *
 * Bewusst ohne Event-Markup: Google lässt es nur für Anlässe zu, die alle
 * buchen können. An der WM starten Länder mit Startplätzen.
 */
export default function IqfoilWorldsView({ lang }: { lang: Lang }) {
  const t = IQFOIL_WORLDS_TEXT[lang];

  return (
    <IqfoilGuideView
      lang={lang}
      path={IQFOIL_WORLDS_PATH}
      about={["iQFOiL", "World Sailing Championships"]}
      published={IQFOIL_WORLDS_PUBLISHED}
      updated={IQFOIL_WORLDS_UPDATED}
      text={t}
      top={<GuideLinks {...t.links} />}
      more={[
        { href: IQFOIL_CALENDAR_PATH, label: IQFOIL_CALENDAR_TEXT[lang].name },
        { href: "/iqfoil", label: t.parent },
        { href: IQFOIL_RULES_PATH, label: IQFOIL_RULES_TEXT[lang].name },
        { href: IQFOIL_EQUIPMENT_PATH, label: IQFOIL_EQUIPMENT_TEXT[lang].name },
        { href: WINDFOIL_PATH, label: WINDFOIL_TEXT[lang].name },
      ]}
    />
  );
}
