"use client";

import { useState } from "react";
import { CalcBox, CalcChoice, CalcRange } from "@/components/guide/CalcFields";
import type { Lang } from "@/lib/i18n";
import {
  LEVELS,
  SPOTS,
  WEIGHT_MAX,
  WEIGHT_MIN,
  WEIGHT_START,
  formatRange,
  wingSizes,
  type Level,
  type Spot,
  type WingSizeText,
} from "@/lib/wingfoil-size";

/** Rechnet nur im Browser, es werden keine Eingaben gespeichert oder gesendet. */
export default function WingSizeCalculator({ lang, text: t }: { lang: Lang; text: WingSizeText["calc"] }) {
  const [weight, setWeight] = useState(WEIGHT_START);
  const [spot, setSpot] = useState<Spot>("lake");
  const [level, setLevel] = useState<Level>("sport");
  const sizes = wingSizes(weight, spot, level);

  return (
    <CalcBox
      inputs={
        <>
          <CalcRange
            id="wing-weight"
            label={t.weight}
            value={weight}
            display={`${weight} kg${lang === "en" ? ` (${Math.round(weight * 2.20462)} lb)` : ""}`}
            min={WEIGHT_MIN}
            max={WEIGHT_MAX}
            onChange={setWeight}
          />
          <CalcChoice name="wing-spot" legend={t.spot} options={SPOTS} labels={t.spots} value={spot} onChange={setSpot} />
          <CalcChoice name="wing-level" legend={t.level} options={LEVELS} labels={t.levels} value={level} onChange={setLevel} />
        </>
      }
      results={[
        { label: t.wing, value: formatRange(sizes.wing, lang), unit: "m²" },
        { label: t.board, value: formatRange(sizes.board, lang), unit: t.litres },
        { label: t.foil, value: formatRange(sizes.foil, lang), unit: "cm²" },
      ]}
    >
      {level === "new" ? <p className="mt-6 leading-relaxed">{t.rent}</p> : null}
      <p className="mt-6 text-sm leading-relaxed text-slate-light">{t.note}</p>
    </CalcBox>
  );
}
