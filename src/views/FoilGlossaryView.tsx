import type { Metadata } from "next";
import Link from "next/link";
import GuideAuthor from "@/components/guide/GuideAuthor";
import { GLOSSARY_PATH, GLOSSARY_PUBLISHED, GLOSSARY_TEXT, GLOSSARY_UPDATED } from "@/lib/foil-glossar";
import { FOILING_PATH, FOILING_TEXT } from "@/lib/foiling";
import { formatDate, localizedPath, type Lang } from "@/lib/i18n";
import { IQFOIL_RULES_PATH, IQFOIL_RULES_TEXT } from "@/lib/iqfoil-rules";
import { pageMetadata } from "@/lib/metadata";
import { PARAWING_PATH, PARAWING_TEXT } from "@/lib/parawing";
import { PUMPFOIL_NAME, PUMPFOIL_PATH } from "@/lib/pumpfoil";
import { SITE_URL, breadcrumbJsonLd, isoDateTime, jsonLdHtml, personRef } from "@/lib/site";
import { WINDFOIL_PATH, WINDFOIL_TEXT } from "@/lib/windfoil";
import { WINDSURF_PATH, WINDSURF_TEXT } from "@/lib/windsurfing";
import { WINGFOIL_PATH, WINGFOIL_TEXT } from "@/lib/wingfoil";

const H2 = "font-display text-3xl tracking-wide text-ink sm:text-4xl";
const P = "mt-5 max-w-2xl text-pretty leading-relaxed text-graphite";
const SECTION = "mt-16 scroll-mt-28 border-t border-hairline pt-12";
const LINK = "text-ink underline underline-offset-4 hover:text-red";

const COPY = {
  de: { home: "Startseite", crumb: "Brotkrumennavigation", videos: "Alle Foil-Videos" },
  en: { home: "Home", crumb: "Breadcrumb", videos: "All foil videos" },
} satisfies Record<Lang, Record<string, string>>;

export function glossaryMetadata(lang: Lang): Metadata {
  const { title, description } = GLOSSARY_TEXT[lang];
  return pageMetadata({ lang, path: GLOSSARY_PATH, title, description, type: "article" });
}

/** Nachschlageseite: jeder Begriff hat eine eigene Sprungmarke und steht als DefinedTerm im Markup. */
export default function FoilGlossaryView({ lang }: { lang: Lang }) {
  const t = GLOSSARY_TEXT[lang];
  const c = COPY[lang];
  const url = `${SITE_URL}${localizedPath(GLOSSARY_PATH, lang)}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "DefinedTermSet",
      "@id": `${url}#glossar`,
      name: t.name,
      description: t.description,
      url,
      inLanguage: lang,
      author: personRef(lang),
      datePublished: isoDateTime(GLOSSARY_PUBLISHED),
      dateModified: isoDateTime(GLOSSARY_UPDATED),
      hasDefinedTerm: t.groups.flatMap(({ terms }) =>
        terms.map(({ id, term, text }) => ({ "@type": "DefinedTerm", "@id": `${url}#${id}`, url: `${url}#${id}`, name: term, description: text }))
      ),
    },
    breadcrumbJsonLd([
      { name: c.home, path: localizedPath("/", lang) },
      { name: t.name, path: localizedPath(GLOSSARY_PATH, lang) },
    ]),
  ];
  const more = [
    { href: FOILING_PATH, label: FOILING_TEXT[lang].name },
    { href: WINGFOIL_PATH, label: WINGFOIL_TEXT[lang].name },
    { href: WINDSURF_PATH, label: WINDSURF_TEXT[lang].name },
    { href: WINDFOIL_PATH, label: WINDFOIL_TEXT[lang].name },
    { href: IQFOIL_RULES_PATH, label: IQFOIL_RULES_TEXT[lang].name },
    { href: PUMPFOIL_PATH, label: PUMPFOIL_NAME[lang] },
    { href: PARAWING_PATH, label: PARAWING_TEXT[lang].name },
    { href: "/videos", label: c.videos },
  ];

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
              <li className="text-ink">{t.name}</li>
            </ol>
          </nav>

          <h1 className="max-w-4xl font-display text-4xl leading-[0.95] tracking-wide text-ink sm:text-5xl lg:text-6xl">
            {t.heading}
          </h1>
          <p className="mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-ink">{t.lead}</p>
          <p className={P}>{t.about}</p>

          <nav aria-label={t.jump} className="mt-10 max-w-2xl">
            <p className="font-body text-base font-medium text-ink">{t.jump}</p>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-3">
              {t.groups.map(({ id, heading }) => (
                <li key={id}>
                  <a href={`#${id}`} className={LINK}>
                    {heading}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {t.groups.map((group) => (
            <section key={group.id} id={group.id} className={SECTION}>
              <h2 className={H2}>{group.heading}</h2>
              <dl className="mt-8 max-w-2xl divide-y divide-hairline border-y border-hairline">
                {group.terms.map(({ id, term, text, link }) => (
                  <div key={id} id={id} className="scroll-mt-28 py-6">
                    <dt className="font-body text-base font-medium text-ink">{term}</dt>
                    <dd className="mt-2 text-pretty leading-relaxed text-graphite">
                      {text}
                      {link ? (
                        <>
                          {" "}
                          <Link href={localizedPath(link.href, lang)} className={LINK}>
                            {link.label}
                          </Link>
                        </>
                      ) : null}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}

          <GuideAuthor lang={lang} />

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
                  <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ink">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 font-mono text-xs uppercase tracking-widest2 text-graphite/70">
              {t.updated} {formatDate(GLOSSARY_UPDATED, lang)}
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
