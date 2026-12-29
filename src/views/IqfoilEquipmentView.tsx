import type { Metadata } from "next";
import type { Lang } from "@/lib/i18n";
import {
  IQFOIL_EQUIPMENT_PATH,
  IQFOIL_EQUIPMENT_PUBLISHED,
  IQFOIL_EQUIPMENT_TEXT,
  IQFOIL_EQUIPMENT_UPDATED,
} from "@/lib/iqfoil-equipment";
import { IQFOIL_CALENDAR_PATH, IQFOIL_CALENDAR_TEXT } from "@/lib/iqfoil-calendar";
import { IQFOIL_RULES_PATH, IQFOIL_RULES_TEXT } from "@/lib/iqfoil-rules";
import { pageMetadata } from "@/lib/metadata";
import { WINDFOIL_PATH, WINDFOIL_TEXT } from "@/lib/windfoil";
import { BOARD_SIZE_PATH, BOARD_SIZE_TEXT } from "@/lib/windsurf-board-size";
import { SAIL_SIZE_PATH, SAIL_SIZE_TEXT } from "@/lib/windsurf-sail-size";
import IqfoilGuideView from "@/views/IqfoilGuideView";

export function iqfoilEquipmentMetadata(lang: Lang): Metadata {
  const { title, description } = IQFOIL_EQUIPMENT_TEXT[lang];
  return pageMetadata({ lang, path: IQFOIL_EQUIPMENT_PATH, title, description, type: "article" });
}

/** iQFOiL-Material für Erwachsene, Youth und Junior, mit Massen und Hinweisen zum Gebrauchtkauf. */
export default function IqfoilEquipmentView({ lang }: { lang: Lang }) {
  const t = IQFOIL_EQUIPMENT_TEXT[lang];

  return (
    <IqfoilGuideView
      lang={lang}
      path={IQFOIL_EQUIPMENT_PATH}
      about={["iQFOiL", "Windsurfing equipment"]}
      published={IQFOIL_EQUIPMENT_PUBLISHED}
      updated={IQFOIL_EQUIPMENT_UPDATED}
      text={t}
      more={[
        { href: "/iqfoil", label: t.parent },
        { href: IQFOIL_RULES_PATH, label: IQFOIL_RULES_TEXT[lang].name },
        { href: IQFOIL_CALENDAR_PATH, label: IQFOIL_CALENDAR_TEXT[lang].name },
        { href: WINDFOIL_PATH, label: WINDFOIL_TEXT[lang].name },
        { href: BOARD_SIZE_PATH, label: BOARD_SIZE_TEXT[lang].name },
        { href: SAIL_SIZE_PATH, label: SAIL_SIZE_TEXT[lang].name },
      ]}
    />
  );
}
