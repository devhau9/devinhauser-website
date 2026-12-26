import type { Metadata } from "next";
import Link from "next/link";
import WingSizeCalculator from "@/components/wingfoil/WingSizeCalculator";
import { GLOSSARY_PATH, GLOSSARY_TEXT } from "@/lib/foil-glossar";
import { formatDate, localizedPath, type Lang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { PARAWING_PATH, PARAWING_TEXT } from "@/lib/parawing";
import { guideJsonLd } from "@/lib/pumpfoil-jsonld";
import { jsonLdHtml } from "@/lib/site";
import { VERSUS_PATH, VERSUS_TEXT } from "@/lib/wing-vs-wind";
import { HARNESS_PATH, HARNESS_TEXT } from "@/lib/harness-lines";
import { BOARD_SIZE_PATH, BOARD_SIZE_TEXT } from "@/lib/windsurf-board-size";
import { SAIL_SIZE_PATH, SAIL_SIZE_TEXT } from "@/lib/windsurf-sail-size";
import { WINGFOIL_PATH, WINGFOIL_TEXT } from "@/lib/wingfoil";
import { WING_TACK_PATH, WING_TACK_TEXT } from "@/lib/wingfoil-tack";
import { WING_JIBE_PATH, WING_JIBE_TEXT } from "@/lib/wingfoil-jibe";
import { WING_SIZE_PATH, WING_SIZE_PUBLISHED, WING_SIZE_TEXT, WING_SIZE_UPDATED } from "@/lib/wingfoil-size";
import { WING_SPOTS_PATH, WING_SPOTS_TEXT } from "@/lib/wingfoil-spots";

const H2 = "font-display text-3xl tracking-wide text-ink sm:text-4xl";
const P = "mt-5 max-w-2xl text-pretty leading-relaxed text-graphite";
const SECTION = "mt-16 border-t border-hairline pt-12";
const LINK = "text-ink underline underline-offset-4 hover:text-red";

const COPY = {
  de: { home: "Startseite", crumb: "Brotkrumennavigation" },
  en: { home: "Home", crumb: "Breadcrumb" },
} satisfies Record<Lang, Record<string, string>>;

export function wingSizeMetadata(lang: Lang): Metadata {
  const { title, description } = WING_SIZE_TEXT[lang];
  return pageMetadata({ lang, path: WING_SIZE_PATH, title, description, type: "article" });
}

function SizeTable({ heading, table }: { heading: string; table: { head: string[]; rows: string[][]; note: string } }) {
  return (
    <>
      <table className="mt-8 w-full max-w-3xl border-collapse text-left text-sm sm:text-base">
        <caption className="sr-only">{heading}</caption>
        <thead>
          <tr className="border-b border-ink align-bottom">
            {table.head.map((label) => (
              <th key={label} scope="col" className="py-3 pr-3 text-sm font-medium text-graphite">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map(([first, ...cells]) => (
            <tr key={first} className="border-b border-hairline align-top">
              <th scope="row" className="py-3 pr-3 font-medium text-ink">
                {first}
              </th>
              {cells.map((cell) => (
                <td key={cell} className="py-3 pr-3 tabular-nums text-graphite">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-graphite">{table.note}</p>
    </>
  );
}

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

/** Grössenratgeber mit Rechner: Wing, Board und Foil nach Gewicht. */
export default function WingSizeView({ lang }: { lang: Lang }) {
  const t = WING_SIZE_TEXT[lang];
  const c = COPY[lang];
  const wingfoil = WINGFOIL_TEXT[lang].name;
  const tables = [
    { heading: t.wingHeading, texts: t.wing, table: t.wingTable },
    { heading: t.boardHeading, texts: t.board, table: t.boardTable },
    { heading: t.foilHeading, texts: t.foil, table: t.foilTable },
  ];
  const more = [
    { href: WINGFOIL_PATH, label: wingfoil },
    { href: WING_SPOTS_PATH, label: WING_SPOTS_TEXT[lang].name },
    { href: HARNESS_PATH, label: HARNESS_TEXT[lang].name },
    { href: BOARD_SIZE_PATH, label: BOARD_SIZE_TEXT[lang].name },
    { href: SAIL_SIZE_PATH, label: SAIL_SIZE_TEXT[lang].name },
    { href: WING_JIBE_PATH, label: WING_JIBE_TEXT[lang].name },
    { href: WING_TACK_PATH, label: WING_TACK_TEXT[lang].name },
    { href: VERSUS_PATH, label: VERSUS_TEXT[lang].name },
    { href: PARAWING_PATH, label: PARAWING_TEXT[lang].name },
    { href: GLOSSARY_PATH, label: GLOSSARY_TEXT[lang].name },
  ];
  const jsonLd = guideJsonLd({
    lang,
    path: WING_SIZE_PATH,
    parent: { name: wingfoil, path: WINGFOIL_PATH },
    title: t.title,
    description: t.description,
    name: t.name,
    published: WING_SIZE_PUBLISHED,
    updated: WING_SIZE_UPDATED,
    about: ["Wing foiling", "Hydrofoiling"],
    faq: t.faq,
  });

  return (
    <main>
      {jsonLd.map((data, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(data) }} />
      ))}
      <article className="section-pad !pt-24 sm:!pt-28 md:!pt-40 lg:!pt-48 bg-white">
        <div className="mx-auto max-w-content">
          <nav aria-label={c.crumb} className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-widest2 text-graphite/70">
              <li>
                <Link href={localizedPath("/", lang)} className="hover:text-ink">
                  {c.home}
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href={localizedPath(WINGFOIL_PATH, lang)} className="hover:text-ink">
                  {wingfoil}
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-ink">{t.name}</li>
            </ol>
          </nav>

          <h1 className="max-w-4xl font-display text-4xl leading-[0.95] tracking-wide text-ink sm:text-5xl lg:text-6xl">
            {t.heading}
          </h1>
          <p className="mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-ink">{t.lead}</p>

          <section className="mt-12">
            <h2 className={H2}>{t.calc.heading}</h2>
            <WingSizeCalculator lang={lang} text={t.calc} />
            <p className={P}>{t.about}</p>
          </section>

          {tables.map(({ heading, texts, table }) => (
            <section key={heading} className={SECTION}>
              <h2 className={H2}>{heading}</h2>
              {texts.map((text) => (
                <p key={text} className={P}>
                  {text}
                </p>
              ))}
              <SizeTable heading={heading} table={table} />
            </section>
          ))}

          <section className={SECTION}>
            <h2 className={H2}>{t.ownHeading}</h2>
            <p className={P}>{t.ownIntro}</p>
            <Points items={t.own} />
            <p className={P}>{t.ownNote}</p>
          </section>

          <section className={SECTION}>
            <h2 className={H2}>{t.mastHeading}</h2>
            <Points items={t.mast} />
          </section>

          <section className={SECTION}>
            <h2 className={H2}>{t.mistakesHeading}</h2>
            <Points items={t.mistakes} />
          </section>

          <section className={SECTION}>
            <h2 className={H2}>{t.faqHeading}</h2>
            <dl className="mt-8 max-w-2xl divide-y divide-hairline border-y border-hairline">
              {t.faq.map(({ q, a }) => (
                <div key={q} className="py-6">
                  <dt className="font-body text-base font-medium text-ink">{q}</dt>
                  <dd className="mt-2 text-pretty leading-relaxed text-graphite">{a}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className={SECTION}>
            <h2 className={H2}>{t.moreHeading}</h2>
            <ul className="mt-6 max-w-2xl space-y-3">
              {more.map(({ href, label }) => (
                <li key={href}>
                  <Link href={localizedPath(href, lang)} className={LINK}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="mt-10 font-body text-sm font-medium text-ink">{t.sourcesHeading}</h3>
            <ul className="mt-2 max-w-2xl space-y-1 text-sm text-graphite">
              {t.sources.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="inline-block py-1 underline underline-offset-4 hover:text-ink">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 font-mono text-xs uppercase tracking-widest2 text-graphite/70">
              {t.updated} {formatDate(WING_SIZE_UPDATED, lang)}
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
