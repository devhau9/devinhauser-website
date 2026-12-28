import { keepNumbers, type GuideTable as GuideTableData } from "@/lib/guide";

/** Tabelle einer Lernseite: erste Spalte ist die Zeilenüberschrift, Hinweis zur Herkunft darunter. */
export default function GuideTable({ heading, table }: { heading: string; table: GuideTableData }) {
  return (
    <>
      {/* Schmale Handys: enge Spalten und Silbentrennung. Reicht das nicht, scrollt die Tabelle, nie die ganze Seite. */}
      <div className="mt-8 max-w-3xl overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm [hyphenate-limit-chars:10] max-sm:hyphens-auto sm:text-base">
          <caption className="sr-only">{heading}</caption>
          <thead>
            <tr className="border-b border-ink align-bottom">
              {table.head.map((label) => (
                <th key={label} scope="col" className="py-3 pr-2 text-xs font-medium text-graphite last:pr-0 sm:pr-3 sm:text-sm">
                  {keepNumbers(label)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map(([first, ...cells]) => (
              <tr key={first} className="border-b border-hairline align-top">
                <th scope="row" className="py-3 pr-2 font-medium text-ink sm:pr-3">
                  {keepNumbers(first)}
                </th>
                {cells.map((cell, index) => (
                  <td key={index} className="py-3 pr-2 tabular-nums text-graphite last:pr-0 sm:pr-3">
                    {keepNumbers(cell)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.note ? <p className="mt-4 max-w-2xl text-sm leading-relaxed text-graphite">{table.note}</p> : null}
    </>
  );
}
