import type { Metadata } from "next";
import Link from "next/link";
import { brandText } from "@/components/BrandText";
import { albumPlace } from "@/lib/album-place";
import { getListedAlbums, localized } from "@/lib/albums";
import { UI, formatDate, localizedPath, type Lang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import {
  NOT_A_REGATTA,
  RESULTS,
  RESULTS_PATH,
  RESULTS_PUBLISHED,
  RESULTS_TEXT,
  RESULTS_UPDATED,
} from "@/lib/results";
import { SITE_URL, absoluteUrl, breadcrumbJsonLd, isoDateTime, jsonLdHtml } from "@/lib/site";

const H2 = "font-display text-3xl tracking-wide text-ink sm:text-4xl";
const P = "mt-5 max-w-2xl text-pretty leading-relaxed text-graphite";
const SECTION = "mt-16 border-t border-hairline pt-12";
const LINK = "text-ink underline underline-offset-4 hover:text-red";

const HOME: Record<Lang, string> = { de: "Startseite", en: "Home" };

export function resultsMetadata(lang: Lang): Metadata {
  const { title, description } = RESULTS_TEXT[lang];
  return pageMetadata({ lang, path: RESULTS_PATH, title, description });
}

/** Neueste zuerst; innerhalb eines Jahres bleibt die Reihenfolge aus results.ts. */
function byYear<T>(items: T[], year: (item: T) => number): [number, T[]][] {
  const years = [...new Set(items.map(year))].sort((a, b) => b - a);
  return years.map((y) => [y, items.filter((item) => year(item) === y)]);
}

export default function ResultsView({ lang }: { lang: Lang }) {
  const t = RESULTS_TEXT[lang];
  const url = absoluteUrl(localizedPath(RESULTS_PATH, lang));
  const albums = getListedAlbums();
  const slugs = new Set(albums.map(({ slug }) => slug));
  const regattas = albums.filter(({ slug }) => !NOT_A_REGATTA.includes(slug));

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": url,
      url,
      name: t.title,
      description: t.description,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#person` },
      datePublished: isoDateTime(RESULTS_PUBLISHED),
      dateModified: isoDateTime(RESULTS_UPDATED),
      inLanguage: lang,
    },
    breadcrumbJsonLd([
      { name: HOME[lang], path: localizedPath("/", lang) },
      { name: t.name, path: localizedPath(RESULTS_PATH, lang) },
    ]),
  ];

  return (
    <main className="section-pad !pt-24 sm:!pt-28 md:!pt-40 lg:!pt-48 bg-white">
      {jsonLd.map((data, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(data) }} />
      ))}
      <div className="mx-auto max-w-content">
        <nav aria-label={UI[lang].breadcrumbLabel} className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-widest2 text-graphite/70">
            <li>
              <Link href={localizedPath("/", lang)} className="-my-2 inline-flex min-h-[44px] items-center py-2 hover:text-ink">
                {HOME[lang]}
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
          <h2 className={H2}>{t.resultsHeading}</h2>
          <div className="mt-8 max-w-2xl space-y-10">
            {byYear(RESULTS[lang], (r) => r.year).map(([year, results]) => (
              <div key={year}>
                <h3 className="font-mono text-sm tracking-widest2 text-graphite">{year}</h3>
                <ul className="mt-3 divide-y divide-hairline border-y border-hairline">
                  {results.map((r) => (
                    <li key={`${r.event}-${r.context}`} className="flex items-baseline gap-5 py-5">
                      <span className="w-20 shrink-0 sm:w-24">
                        <span className="font-display text-2xl tracking-wide text-red sm:text-3xl">{r.placement}</span>{" "}
                        <span className="mt-0.5 block font-mono text-xs uppercase tracking-widest2 text-graphite/70">
                          {r.suffix}
                        </span>
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-ink">{r.event}</span>
                        <span className="mt-0.5 block font-mono text-xs uppercase tracking-widest2 text-graphite/70">
                          {brandText(r.context)}
                        </span>
                        {r.album && slugs.has(r.album) ? (
                          <Link
                            href={localizedPath(`/media/${r.album}`, lang)}
                            aria-label={`${t.photos}: ${r.event}, ${r.context}`}
                            className={`${LINK} mt-1 inline-flex min-h-[44px] items-center text-sm`}
                          >
                            {t.photos}
                          </Link>
                        ) : null}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>{t.readHeading}</h2>
          <dl className="mt-6 max-w-2xl space-y-5">
            {t.read.map(([title, text]) => (
              <div key={title}>
                <dt className="font-medium text-ink">{title}</dt>
                <dd className="mt-1 text-pretty leading-relaxed text-graphite">{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        {regattas.length > 0 ? (
          <section className={SECTION}>
            <h2 className={H2}>{t.regattasHeading}</h2>
            <p className={P}>{t.regattasIntro}</p>
            <div className="mt-8 max-w-2xl space-y-10">
              {byYear(regattas, (a) => Number(a.date.slice(0, 4))).map(([year, items]) => (
                <div key={year}>
                  <h3 className="font-mono text-sm tracking-widest2 text-graphite">{year}</h3>
                  <ul className="mt-3 divide-y divide-hairline border-y border-hairline">
                    {items.map((album) => (
                      <li key={album.slug} className="py-4">
                        <Link href={localizedPath(`/media/${album.slug}`, lang)} className={LINK}>
                          {localized(album.title, lang)}
                        </Link>
                        <span className="mt-1 block text-sm text-graphite">
                          {formatDate(album.date, lang)} · {albumPlace(album.location, lang)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <section className={SECTION}>
          <h2 className={H2}>{t.sourcesHeading}</h2>
          <ul className="mt-6 max-w-2xl space-y-3">
            {t.sources.map(({ href, label }) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noopener noreferrer" className={LINK}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className={SECTION}>
          <h2 className={H2}>{t.moreHeading}</h2>
          <ul className="mt-6 max-w-2xl space-y-3">
            {t.more.map(({ href, label }) => (
              <li key={href}>
                <Link href={localizedPath(href, lang)} className={LINK}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-10 font-mono text-xs uppercase tracking-widest2 text-graphite/70">
            {t.updated} {formatDate(RESULTS_UPDATED, lang)}
          </p>
        </section>
      </div>
    </main>
  );
}
