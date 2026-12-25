"use client";

import { useState } from "react";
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

const LABEL = "font-body text-base font-medium text-ink";

function Choice<T extends string>({ name, legend, options, labels, value, onChange }: {
  name: string;
  legend: string;
  options: T[];
  labels: Record<T, string>;
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <fieldset>
      <legend className={LABEL}>{legend}</legend>
      <div className="mt-2">
        {options.map((option) => (
          <label key={option} className="flex min-h-11 cursor-pointer items-center gap-3 text-graphite">
            <input type="radio" name={name} value={option} checked={value === option} onChange={() => onChange(option)} className="h-5 w-5 shrink-0 accent-red" />
            {labels[option]}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Rechnet nur im Browser, es werden keine Eingaben gespeichert oder gesendet. */
export default function WingSizeCalculator({ lang, text: t }: { lang: Lang; text: WingSizeText["calc"] }) {
  const [weight, setWeight] = useState(WEIGHT_START);
  const [spot, setSpot] = useState<Spot>("lake");
  const [level, setLevel] = useState<Level>("sport");
  const sizes = wingSizes(weight, spot, level);
  const results = [
    { label: t.wing, value: formatRange(sizes.wing, lang), unit: "m²" },
    { label: t.board, value: formatRange(sizes.board, lang), unit: t.litres },
    { label: t.foil, value: formatRange(sizes.foil, lang), unit: "cm²" },
  ];

  return (
    <div className="mt-8 grid max-w-5xl overflow-hidden rounded-lg border border-hairline md:grid-cols-2">
      <div className="space-y-7 bg-offwhite p-6 sm:p-8">
        <div>
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor="wing-weight" className={LABEL}>
              {t.weight}
            </label>
            <span className="tabular-nums text-ink">
              {weight} kg{lang === "en" ? ` (${Math.round(weight * 2.20462)} lb)` : ""}
            </span>
          </div>
          <input
            id="wing-weight"
            type="range"
            min={WEIGHT_MIN}
            max={WEIGHT_MAX}
            value={weight}
            aria-valuetext={`${weight} kg`}
            onChange={(event) => setWeight(Number(event.target.value))}
            className="mt-2 h-11 w-full cursor-pointer accent-red"
          />
        </div>
        <Choice name="wing-spot" legend={t.spot} options={SPOTS} labels={t.spots} value={spot} onChange={setSpot} />
        <Choice name="wing-level" legend={t.level} options={LEVELS} labels={t.levels} value={level} onChange={setLevel} />
      </div>
      <div aria-live="polite" className="flex flex-col justify-center bg-ink p-6 text-white sm:p-8">
        <dl className="space-y-6">
          {results.map(({ label, value, unit }) => (
            <div key={label}>
              <dt className="text-sm text-slate-light">{label}</dt>
              <dd className="mt-1 font-display text-4xl tracking-wide sm:text-5xl">
                {value} <span className="font-body text-lg tracking-normal text-slate-light">{unit}</span>
              </dd>
            </div>
          ))}
        </dl>
        {level === "new" ? <p className="mt-6 leading-relaxed">{t.rent}</p> : null}
        <p className="mt-6 text-sm leading-relaxed text-slate-light">{t.note}</p>
      </div>
    </div>
  );
}
