"use client";

import { useState } from "react";
import { CalcBox, CalcChoice, CalcRange } from "@/components/guide/CalcFields";
import type { Lang } from "@/lib/i18n";
import {
  formatParawing,
  PARAWING_LEVELS,
  PARAWING_WEIGHT,
  PARAWING_WINDS,
  parawingHint,
  parawingSizes,
  type ParawingLevel,
  type ParawingSizeText,
  type ParawingWind,
} from "@/lib/parawing-size";

/** Rechnet nur im Browser, es werden keine Eingaben gespeichert oder gesendet. */
export default function ParawingSizeCalculator({ lang, text: t }: { lang: Lang; text: ParawingSizeText["calc"] }) {
  const [weight, setWeight] = useState<number>(PARAWING_WEIGHT.start);
  const [wind, setWind] = useState<ParawingWind>("16-20");
  const [level, setLevel] = useState<ParawingLevel>("first");
  const { wing, board, foil } = parawingSizes(weight, wind, level);
  const hint = parawingHint(wind, level);

  return (
    <CalcBox
      inputs={
        <>
          <CalcRange
            id="parawing-weight"
            label={t.weight}
            value={weight}
            display={`${weight} kg${lang === "en" ? ` (${Math.round(weight * 2.20462)} lb)` : ""}`}
            min={PARAWING_WEIGHT.min}
            max={PARAWING_WEIGHT.max}
            onChange={setWeight}
          />
          <CalcChoice name="parawing-wind" legend={t.wind} options={PARAWING_WINDS} labels={t.winds} value={wind} onChange={setWind} />
          <CalcChoice name="parawing-level" legend={t.level} options={PARAWING_LEVELS} labels={t.levels} value={level} onChange={setLevel} />
        </>
      }
      results={[
        { label: t.wing, value: formatParawing(wing, lang), unit: "m²" },
        { label: t.board, value: formatParawing(board, lang), unit: t.litres },
        { label: t.foil, value: formatParawing(foil, lang), unit: "cm²" },
      ]}
    >
      {hint ? <p className="mt-6 leading-relaxed">{t.hints[hint]}</p> : null}
      <p className="mt-6 text-sm leading-relaxed text-slate-light">{t.note}</p>
    </CalcBox>
  );
}
