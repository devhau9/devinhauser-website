import type { Metadata } from "next";
import Link from "next/link";
import { FOILING_PATH, FOILING_TEXT } from "@/lib/foiling";
import { formatDate, localizedPath, type Lang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { PUMPFOIL_NAME, PUMPFOIL_PATH } from "@/lib/pumpfoil";
import { guideJsonLd } from "@/lib/pumpfoil-jsonld";
import { RULES_URL, SPOTS_PATH, SPOTS_PUBLISHED, SPOTS_TEXT, SPOTS_UPDATED } from "@/lib/pumpfoil-spots";
import { CONTACT_EMAIL, jsonLdHtml } from "@/lib/site";
import { WINGFOIL_PATH } from "@/lib/wingfoil";

const H2 = "font-display text-3xl tracking-wide text-ink sm:text-4xl";
const P = "mt-5 max-w-2xl text-pretty leading-relaxed text-graphite";
const SECTION = "mt-16 border-t border-hairline pt-12";
const LINK = "text-ink underline underline-offset-4 hover:text-red";
const TH = "py-3 pr-4 font-mono text-xs uppercase tracking-widest2 text-graphite/70";

const COPY = {
  de: { home: "Startseite", crumb: "Brotkrumennavigation", source: "Website", wingfoil: "Wingfoil lernen", videos: "Alle Foil-Videos", album: "Bilder: Silvaplana" },
  en: { home: "Home", crumb: "Breadcrumb", source: "Website", wingfoil: "How to wingfoil", videos: "All foil videos", album: "Photos: Silvaplana" },
} satisfies Record<Lang, Record<string, string>>;

export function pumpfoilSpotsMetadata(lang: Lang): Metadata {
  const { title, description } = SPOTS_TEXT[lang];
  return pageMetadata({ lang, path: SPOTS_PATH, title, description, type: "article" });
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

const anchor = (name: string) => name.toLowerCase();

export default function PumpfoilSpotsView({ lang }: { lang: Lang }) {
  const t = SPOTS_TEXT[lang];
  const c = COPY[lang];
  const more = [
    { href: PUMPFOIL_PATH, label: PUMPFOIL_NAME[lang] },
    { href: WINGFOIL_PATH, label: c.wingfoil },
    { href: FOILING_PATH, label: FOILING_TEXT[lang].name },
    { href: "/videos", label: c.videos },
    { href: "/media/silvaplana-2025", label: c.album },
  ];
  const jsonLd = guideJsonLd({
    lang,
    path: SPOTS_PATH,
    parent: { name: PUMPFOIL_NAME[lang], path: PUMPFOIL_PATH },
    title: t.title,
    description: t.description,
    name: t.name,
    published: SPOTS_PUBLISHED,
    updated: SPOTS_UPDATED,
    about: [lang === "de" ? "Pumpfoil" : "Pump foiling", lang === "de" ? "Schweiz" : "Switzerland"],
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
                <Link href={localizedPath(PUMPFOIL_PATH, lang)} className="hover:text-ink">
                  {PUMPFOIL_NAME[lang]}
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
          <p className={P}>{t.about}</p>

          <section className={SECTION}>
            <h2 className={H2}>{t.tableHeading}</h2>
            <div className="mt-6 max-w-2xl">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-hairline">
                    {t.columns.map((column) => (
                      <th key={column} scope="col" className={TH}>
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {t.spots.map(({ name, lake, start }) => (
                    <tr key={name} className="border-b border-hairline align-top">
                      <th scope="row" className="py-3 pr-4 font-medium">
                        <a href={`#${anchor(name)}`} className={LINK}>
                          {name}
                        </a>
                        <span className="mt-1 block font-normal text-graphite">{lake}</span>
                      </th>
                      <td className="py-3 text-graphite">{start}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className={SECTION}>
            <h2 className={H2}>{t.spotsHeading}</h2>
            <div className="mt-8 max-w-2xl space-y-10">
              {t.spots.map(({ name, lake, text, source }) => (
                <div key={name} id={anchor(name)} className="scroll-mt-28">
                  <h3 className="font-display text-2xl tracking-wide text-ink">
                    {name}, {lake}
                  </h3>
                  <p className="mt-3 text-pretty leading-relaxed text-graphite">{text}</p>
                  <p className="mt-3 text-sm">
                    <a href={source.href} target="_blank" rel="noopener noreferrer" className={LINK}>
                      {c.source}: {source.label}
                    </a>
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className={SECTION}>
            <h2 className={H2}>{t.chooseHeading}</h2>
            <Points items={t.choose} />
          </section>

          <section id="regeln" className={`${SECTION} scroll-mt-28`}>
            <h2 className={H2}>{t.rulesHeading}</h2>
            <p className={P}>{t.rulesIntro}</p>
            <Points items={t.rules} />
          </section>

          <section className={SECTION}>
            <h2 className={H2}>{t.zurichHeading}</h2>
            {t.zurich.map((text) => (
              <p key={text} className={P}>
                {text}
              </p>
            ))}
            <p className="mt-6 max-w-2xl text-sm">
              <a href={RULES_URL} target="_blank" rel="noopener noreferrer" className={LINK}>
                {t.rulesSource}
              </a>
            </p>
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
            <p className={P}>
              {t.missing}{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className={`${LINK} break-all`}>
                {CONTACT_EMAIL}
              </a>
            </p>
            <p className="mt-10 font-mono text-xs uppercase tracking-widest2 text-graphite/70">
              {t.updated} {formatDate(SPOTS_UPDATED, lang)}
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
