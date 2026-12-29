import type { Metadata } from "next";
import ParawingSizeCalculator from "@/components/parawing/ParawingSizeCalculator";
import { GLOSSARY_PATH, GLOSSARY_TEXT } from "@/lib/foil-glossar";
import type { Lang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { PARAWING_PATH } from "@/lib/parawing";
import {
  PARAWING_SIZE_PATH,
  PARAWING_SIZE_PUBLISHED,
  PARAWING_SIZE_TEXT,
  PARAWING_SIZE_UPDATED,
} from "@/lib/parawing-size";
import { PUMPFOIL_NAME, PUMPFOIL_PATH } from "@/lib/pumpfoil";
import { WETSUIT_PATH, WETSUIT_TEXT } from "@/lib/wetsuit";
import { WINGFOIL_PATH, WINGFOIL_TEXT } from "@/lib/wingfoil";
import { WING_SIZE_PATH, WING_SIZE_TEXT } from "@/lib/wingfoil-size";
import IqfoilGuideView from "@/views/IqfoilGuideView";

export function parawingSizeMetadata(lang: Lang): Metadata {
  const { title, description } = PARAWING_SIZE_TEXT[lang];
  return pageMetadata({ lang, path: PARAWING_SIZE_PATH, title, description, type: "article" });
}

/** Parawing-Grösse nach Gewicht und Wind, mit Rechner. */
export default function ParawingSizeView({ lang }: { lang: Lang }) {
  const t = PARAWING_SIZE_TEXT[lang];

  return (
    <IqfoilGuideView
      lang={lang}
      path={PARAWING_SIZE_PATH}
      parentPath={PARAWING_PATH}
      about={["Parawing", "Hydrofoiling"]}
      published={PARAWING_SIZE_PUBLISHED}
      updated={PARAWING_SIZE_UPDATED}
      text={t}
      top={
        <section className="mt-12">
          <h2 className="font-display text-3xl tracking-wide text-ink sm:text-4xl">{t.calc.heading}</h2>
          <ParawingSizeCalculator lang={lang} text={t.calc} />
        </section>
      }
      more={[
        { href: PARAWING_PATH, label: t.parent },
        { href: WING_SIZE_PATH, label: WING_SIZE_TEXT[lang].name },
        { href: WINGFOIL_PATH, label: WINGFOIL_TEXT[lang].name },
        { href: PUMPFOIL_PATH, label: PUMPFOIL_NAME[lang] },
        { href: WETSUIT_PATH, label: WETSUIT_TEXT[lang].name },
        { href: GLOSSARY_PATH, label: GLOSSARY_TEXT[lang].name },
      ]}
    />
  );
}
