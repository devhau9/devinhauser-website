import { keepNumbers } from "@/lib/guide";
import type { Lang } from "@/lib/i18n";
import { GEAR_TEXT } from "@/lib/pumpfoil-gear";

const H2 = "font-display text-3xl tracking-wide text-ink sm:text-4xl";
const P = "mt-5 max-w-2xl text-pretty leading-relaxed text-graphite";
const SECTION = "mt-16 scroll-mt-24 border-t border-hairline pt-12";

function Points({ items }: { items: [string, string][] }) {
  return (
    <dl className="mt-6 max-w-2xl space-y-5">
      {items.map(([title, text]) => (
        <div key={title}>
          <dt className="font-body text-base font-medium text-ink">{title}</dt>
          <dd className="mt-1 text-pretty leading-relaxed text-graphite">{text}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Grössen, Steg und Materialpreise auf der Pumpfoil-Lernseite. Zahlen aus src/lib/pumpfoil-gear.ts. */
export default function PumpfoilGear({ lang, ids }: { lang: Lang; ids: { size: string; dock: string; price: string } }) {
  const t = GEAR_TEXT[lang];

  return (
    <>
      <section id={ids.size} className={SECTION}>
        <h2 className={H2}>{t.sizeHeading}</h2>
        <p className={P}>{t.sizeIntro}</p>
        <table className="mt-8 w-full max-w-2xl border-collapse text-left">
          <caption className="sr-only">{t.sizeHeading}</caption>
          <thead>
            <tr className="border-b border-ink">
              {t.sizeHead.map((label) => (
                <th key={label} scope="col" className="py-3 pr-4 text-sm font-medium text-graphite">
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {t.sizeRows.map(([weight, area]) => (
              <tr key={weight} className="border-b border-hairline">
                <th scope="row" className="py-3 pr-4 font-medium text-ink">
                  {keepNumbers(weight)}
                </th>
                <td className="py-3 tabular-nums text-graphite">{keepNumbers(area)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-graphite">{t.sizeNote}</p>
        <Points items={t.points} />
      </section>

      <section id={ids.price} className={SECTION}>
        <h2 className={H2}>{t.priceHeading}</h2>
        {t.price.map((text) => (
          <p key={text} className={P}>
            {text}
          </p>
        ))}
      </section>

      <section id={ids.dock} className={SECTION}>
        <h2 className={H2}>{t.dockHeading}</h2>
        <p className={P}>{t.dockIntro}</p>
        <Points items={t.dock} />
        <p className="mt-10 max-w-2xl text-sm font-medium text-ink">{t.sourcesHeading}</p>
        <ul className="mt-2 max-w-2xl space-y-1 text-sm leading-relaxed text-graphite">
          {t.sources.map(({ label, href }) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ink">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
