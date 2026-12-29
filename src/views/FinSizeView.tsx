import type { Metadata } from "next";
import FinSizeCalculator from "@/components/windsurfing/FinSizeCalculator";
import type { Lang } from "@/lib/i18n";
import { IQFOIL_EQUIPMENT_PATH, IQFOIL_EQUIPMENT_TEXT } from "@/lib/iqfoil-equipment";
import { pageMetadata } from "@/lib/metadata";
import { WINDFOIL_PATH, WINDFOIL_TEXT } from "@/lib/windfoil";
import { BOARD_SIZE_PATH, BOARD_SIZE_TEXT } from "@/lib/windsurf-board-size";
import { FIN_SIZE_PATH, FIN_SIZE_PUBLISHED, FIN_SIZE_TEXT, FIN_SIZE_UPDATED } from "@/lib/windsurf-fin-size";
import { PLANING_PATH, PLANING_TEXT } from "@/lib/windsurf-planing";
import { SAIL_SIZE_PATH, SAIL_SIZE_TEXT } from "@/lib/windsurf-sail-size";
import { WINDSURF_PATH } from "@/lib/windsurfing";
import IqfoilGuideView from "@/views/IqfoilGuideView";

export function finSizeMetadata(lang: Lang): Metadata {
  const { title, description } = FIN_SIZE_TEXT[lang];
  return pageMetadata({ lang, path: FIN_SIZE_PATH, title, description, type: "article" });
}

/** Finnenlänge nach Segel und Board, mit Rechner. */
export default function FinSizeView({ lang }: { lang: Lang }) {
  const t = FIN_SIZE_TEXT[lang];

  return (
    <IqfoilGuideView
      lang={lang}
      path={FIN_SIZE_PATH}
      parentPath={WINDSURF_PATH}
      about={["Windsurf fin", "Windsurfing"]}
      published={FIN_SIZE_PUBLISHED}
      updated={FIN_SIZE_UPDATED}
      text={t}
      top={
        <section className="mt-12">
          <h2 className="font-display text-3xl tracking-wide text-ink sm:text-4xl">{t.calc.heading}</h2>
          <FinSizeCalculator lang={lang} text={t.calc} />
        </section>
      }
      more={[
        { href: SAIL_SIZE_PATH, label: SAIL_SIZE_TEXT[lang].name },
        { href: BOARD_SIZE_PATH, label: BOARD_SIZE_TEXT[lang].name },
        { href: PLANING_PATH, label: PLANING_TEXT[lang].name },
        { href: WINDSURF_PATH, label: t.parent },
        { href: WINDFOIL_PATH, label: WINDFOIL_TEXT[lang].name },
        { href: IQFOIL_EQUIPMENT_PATH, label: IQFOIL_EQUIPMENT_TEXT[lang].name },
      ]}
    />
  );
}
