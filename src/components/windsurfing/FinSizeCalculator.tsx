"use client";

import { useState } from "react";
import { CalcBox, CalcChoice, CalcRange } from "@/components/guide/CalcFields";
import type { Lang } from "@/lib/i18n";
import {
  FIN_BOARDS,
  FIN_POWERS,
  FIN_RULE,
  FIN_WEIGHT,
  finSizes,
  formatFin,
  formatSail,
  sailFits,
  type FinBoard,
  type FinPower,
  type FinRange,
  type FinSizeText,
} from "@/lib/windsurf-fin-size";

const inRange = (value: number, [from, to]: FinRange) => value >= from && value <= to;

/** Rechnet nur im Browser, es werden keine Eingaben gespeichert oder gesendet. */
export default function FinSizeCalculator({ lang, text: t }: { lang: Lang; text: FinSizeText["calc"] }) {
  const [board, setBoard] = useState<FinBoard>("freeride");
  const [sail, setSail] = useState(FIN_RULE.freeride.start.sail);
  const [width, setWidth] = useState(FIN_RULE.freeride.start.width);
  const [weight, setWeight] = useState<number>(FIN_WEIGHT.start);
  const [power, setPower] = useState<FinPower>("fits");
  const rule = FIN_RULE[board];
  const { fin, weed } = finSizes(board, sail, width, weight, power);
  const atLimit = power !== "fits" && fin[0] === finSizes(board, sail, width, weight, "fits").fin[0];

  /** Passen Segel und Breite zum neuen Board, bleiben sie stehen. Sonst gelten dessen Startwerte. */
  const chooseBoard = (next: FinBoard) => {
    const { sails, widths, width: perCm, start } = FIN_RULE[next];
    setBoard(next);
    if (inRange(sail, sails) && (perCm === 0 || inRange(width, widths))) return;
    setSail(start.sail);
    setWidth(start.width);
  };

  return (
    <CalcBox
      inputs={
        <>
          <CalcChoice name="fin-board" legend={t.board} options={FIN_BOARDS} labels={t.boards} value={board} onChange={chooseBoard} />
          <CalcRange
            id="fin-sail"
            label={t.sail}
            value={sail}
            display={`${formatSail(sail, lang)} m²`}
            min={rule.sails[0]}
            max={rule.sails[1]}
            step={0.1}
            onChange={setSail}
          />
          {rule.width > 0 ? (
            <CalcRange id="fin-width" label={t.width} value={width} display={`${width} cm`} min={rule.widths[0]} max={rule.widths[1]} onChange={setWidth} />
          ) : null}
          <CalcRange
            id="fin-weight"
            label={t.weight}
            value={weight}
            display={`${weight} kg${lang === "en" ? ` (${Math.round(weight * 2.20462)} lb)` : ""}`}
            min={FIN_WEIGHT.min}
            max={FIN_WEIGHT.max}
            onChange={setWeight}
          />
          <CalcChoice name="fin-power" legend={t.power} options={FIN_POWERS} labels={t.powers} value={power} onChange={setPower} />
        </>
      }
      results={[
        { label: t.fin, value: formatFin(fin), unit: "cm" },
        { label: t.weed, value: formatFin(weed), unit: "cm" },
      ]}
    >
      {rule.width > 0 && !sailFits(board, sail, width) ? <p className="mt-6 leading-relaxed">{t.unfit}</p> : null}
      {atLimit ? <p className="mt-6 leading-relaxed">{t.limit}</p> : null}
      {fin[1] > 50 ? <p className="mt-6 leading-relaxed">{t.long}</p> : null}
      <p className="mt-6 text-sm leading-relaxed text-slate-light">{t.note}</p>
    </CalcBox>
  );
}
