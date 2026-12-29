"use client";

import type { ReactNode } from "react";

const LABEL = "font-body text-base font-medium text-ink";

/** Schieberegler mit sichtbarem Wert, gemeinsame Vorlage aller Rechner. */
export function CalcRange({ id, label, value, display, min, max, step = 1, onChange }: {
  id: string;
  label: string;
  value: number;
  /** Wert mit Einheit, so wie er neben dem Regler steht. */
  display: string;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className={LABEL}>
          {label}
        </label>
        <span className="tabular-nums text-ink">{display}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={display}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-2 h-11 w-full cursor-pointer accent-red"
      />
    </div>
  );
}

export function CalcChoice<T extends string>({ name, legend, options, labels, value, onChange }: {
  name: string;
  legend: string;
  options: readonly T[];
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

/** Rahmen: links die Eingaben, rechts das Ergebnis. Es wird nichts gespeichert oder gesendet. */
export function CalcBox({ inputs, results, children }: {
  inputs: ReactNode;
  results: { label: string; value: string; unit: string }[];
  /** Hinweise unter dem Ergebnis. */
  children?: ReactNode;
}) {
  return (
    <div className="mt-8 grid max-w-5xl overflow-hidden rounded-lg border border-hairline md:grid-cols-2">
      <div className="space-y-7 bg-offwhite p-6 sm:p-8">{inputs}</div>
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
        {children}
      </div>
    </div>
  );
}
