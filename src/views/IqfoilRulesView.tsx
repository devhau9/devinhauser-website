import type { Metadata } from "next";
import Link from "next/link";
import { GLOSSARY_PATH, GLOSSARY_TEXT } from "@/lib/foil-glossar";
import { formatDate, localizedPath, type Lang } from "@/lib/i18n";
import { IQFOIL_RULES_PATH, IQFOIL_RULES_PUBLISHED, IQFOIL_RULES_TEXT, IQFOIL_RULES_UPDATED } from "@/lib/iqfoil-rules";
import { pageMetadata } from "@/lib/metadata";
import { guideJsonLd } from "@/lib/pumpfoil-jsonld";
import { RESULTS_PATH } from "@/lib/results";
import { jsonLdHtml } from "@/lib/site";
import { WINDFOIL_PATH, WINDFOIL_TEXT } from "@/lib/windfoil";

const H2 = "font-display text-3xl tracking-wide text-ink sm:text-4xl";
const P = "mt-5 max-w-2xl text-pretty leading-relaxed text-graphite";
const SECTION = "mt-16 border-t border-hairline pt-12";
const LINK = "text-ink underline underline-offset-4 hover:text-red";

const COPY = {
  de: { home: "Startseite", crumb: "Brotkrumennavigation", results: "Meine Resultate" },
  en: { home: "Home", crumb: "Breadcrumb", results: "My results" },
} satisfies Record<Lang, Record<string, string>>;

export function iqfoilRulesMetadata(lang: Lang): Metadata {
  const { title, description } = IQFOIL_RULES_TEXT[lang];
  return pageMetadata({ lang, path: IQFOIL_RULES_PATH, title, description, type: "article" });
}

function RulesTable({ heading, table }: { heading: string; table: { head: string[]; rows: string[][]; note: string } }) {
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
              {cells.map((cell, index) => (
                <td key={index} className="py-3 pr-3 tabular-nums text-graphite">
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

/** Klassenregeln: Material, Ausrüstung, Formate, Wertung und Finalserie. */
export default function IqfoilRulesView({ lang }: { lang: Lang }) {
  const t = IQFOIL_RULES_TEXT[lang];
  const c = COPY[lang];
  const more = [
    { href: "/iqfoil", label: t.parent },
    { href: WINDFOIL_PATH, label: WINDFOIL_TEXT[lang].name },
    { href: GLOSSARY_PATH, label: GLOSSARY_TEXT[lang].name },
    { href: RESULTS_PATH, label: c.results },
  ];
  const jsonLd = guideJsonLd({
    lang,
    path: IQFOIL_RULES_PATH,
    parent: { name: t.parent, path: "/iqfoil" },
    title: t.title,
    description: t.description,
    name: t.name,
    published: IQFOIL_RULES_PUBLISHED,
    updated: IQFOIL_RULES_UPDATED,
    about: ["iQFOiL", "Windsurfing"],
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
                <Link href={localizedPath("/iqfoil", lang)} className="hover:text-ink">
                  {t.parent}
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

          {t.sections.map(({ heading, texts, table, points }) => (
            <section key={heading} className={SECTION}>
              <h2 className={H2}>{heading}</h2>
              {texts.map((text) => (
                <p key={text} className={P}>
                  {text}
                </p>
              ))}
              {table && <RulesTable heading={heading} table={table} />}
              {points && <Points items={points} />}
            </section>
          ))}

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
              {t.updated} {formatDate(IQFOIL_RULES_UPDATED, lang)}
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
