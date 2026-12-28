import type { Metadata } from "next";
import Link from "next/link";
import ArticleVideo from "@/components/ArticleVideo";
import GuideAuthor from "@/components/guide/GuideAuthor";
import GuidePhoto from "@/components/guide/GuidePhoto";
import GuideText from "@/components/guide/GuideText";
import { GLOSSARY_PATH, GLOSSARY_TEXT } from "@/lib/foil-glossar";
import { FOILING_PATH, FOILING_TEXT } from "@/lib/foiling";
import { GUIDE_PHOTOS } from "@/lib/guide-photos";
import { formatDate, localizedPath, type Lang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { guideJsonLd } from "@/lib/pumpfoil-jsonld";
import { jsonLdHtml } from "@/lib/site";
import { getVideoPage } from "@/lib/videos";
import { BOARD_SIZE_PATH, BOARD_SIZE_TEXT } from "@/lib/windsurf-board-size";
import { SAIL_SIZE_PATH, SAIL_SIZE_TEXT } from "@/lib/windsurf-sail-size";
import { WINDFOIL_PATH, WINDFOIL_TEXT } from "@/lib/windfoil";
import { WINDSURF_PATH, WINDSURF_TEXT } from "@/lib/windsurfing";
import { VERSUS_PATH, VERSUS_PUBLISHED, VERSUS_TEXT, VERSUS_UPDATED } from "@/lib/wing-vs-wind";
import { WINGFOIL_PATH, WINGFOIL_TEXT } from "@/lib/wingfoil";
import { WING_SIZE_PATH, WING_SIZE_TEXT } from "@/lib/wingfoil-size";
import { WING_SPOTS_PATH, WING_SPOTS_TEXT } from "@/lib/wingfoil-spots";

const H2 = "font-display text-3xl tracking-wide text-ink sm:text-4xl";
const P = "mt-5 max-w-2xl text-pretty leading-relaxed text-graphite";
const SECTION = "mt-16 border-t border-hairline pt-12";
const LINK = "text-ink underline underline-offset-4 hover:text-red";

const WING_SLUG = "x-15-wingfoil-racing";
const WIND_SLUG = "foil-light-wind";

const COPY = {
  de: { home: "Startseite", crumb: "Brotkrumennavigation", iqfoil: "Was ist iQFOiL?" },
  en: { home: "Home", crumb: "Breadcrumb", iqfoil: "What is iQFOiL?" },
} satisfies Record<Lang, Record<string, string>>;

export function versusMetadata(lang: Lang): Metadata {
  const { title, description } = VERSUS_TEXT[lang];
  return pageMetadata({ lang, path: VERSUS_PATH, title, description, type: "article" });
}

/** Entscheidungshilfe: Wingfoil und Windfoil im direkten Vergleich. */
export default function WingVsWindView({ lang }: { lang: Lang }) {
  const t = VERSUS_TEXT[lang];
  const c = COPY[lang];
  const videos = [
    { slug: WING_SLUG, label: t.wingVideo },
    { slug: WIND_SLUG, label: t.windVideo },
  ];
  const choices = [
    { ...t.chooseWing, href: WINGFOIL_PATH, label: WINGFOIL_TEXT[lang].name },
    { ...t.chooseWind, href: WINDFOIL_PATH, label: WINDFOIL_TEXT[lang].name },
  ];
  const more = [
    { href: WINDSURF_PATH, label: WINDSURF_TEXT[lang].name },
    { href: BOARD_SIZE_PATH, label: BOARD_SIZE_TEXT[lang].name },
    { href: SAIL_SIZE_PATH, label: SAIL_SIZE_TEXT[lang].name },
    { href: WINGFOIL_PATH, label: WINGFOIL_TEXT[lang].name },
    { href: WINDFOIL_PATH, label: WINDFOIL_TEXT[lang].name },
    { href: WING_SIZE_PATH, label: WING_SIZE_TEXT[lang].name },
    { href: WING_SPOTS_PATH, label: WING_SPOTS_TEXT[lang].name },
    { href: "/iqfoil", label: c.iqfoil },
    { href: FOILING_PATH, label: FOILING_TEXT[lang].name },
    { href: GLOSSARY_PATH, label: GLOSSARY_TEXT[lang].name },
  ];
  const jsonLd = guideJsonLd({
    lang,
    path: VERSUS_PATH,
    title: t.title,
    description: t.description,
    name: t.name,
    published: VERSUS_PUBLISHED,
    updated: VERSUS_UPDATED,
    about: ["Wing foiling", "Windfoiling"],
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
            {/* Auf dem Handy steht das Thema als eigene Zeile über den beiden Spalten.
                Die Rollen erhalten die Tabelle für Screenreader, weil CSS sonst ihre Bedeutung aufhebt. */}
            <table role="table" className="mt-8 block w-full max-w-3xl table-fixed border-collapse text-left sm:table">
              <thead role="rowgroup" className="block sm:table-header-group">
                <tr role="row" className="grid grid-cols-2 border-b border-ink sm:table-row">
                  <th role="columnheader" scope="col" className="sr-only sm:not-sr-only sm:w-1/4 sm:py-3 sm:pr-4 sm:font-mono sm:text-xs sm:uppercase sm:tracking-widest2 sm:text-graphite">
                    {t.tableHead[0]}
                  </th>
                  {t.tableHead.slice(1).map((label) => (
                    <th key={label} role="columnheader" scope="col" className="py-3 pr-4 font-mono text-xs uppercase tracking-widest2 text-graphite">
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody role="rowgroup" className="block sm:table-row-group">
                {t.table.map(([topic, wing, wind]) => (
                  <tr key={topic} role="row" className="grid grid-cols-2 border-b border-hairline py-3 align-top sm:table-row sm:py-0">
                    <th role="rowheader" scope="row" className="col-span-2 pb-1 font-medium text-ink sm:py-3 sm:pr-4">
                      {topic}
                    </th>
                    <td role="cell" className="pr-4 text-graphite sm:py-3">{wing}</td>
                    <td role="cell" className="pr-4 text-graphite sm:py-3">{wind}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-10 grid max-w-3xl gap-8 sm:grid-cols-2">
              <GuidePhoto lang={lang} photo={GUIDE_PHOTOS.wingfoil} className="" />
              <GuidePhoto lang={lang} photo={GUIDE_PHOTOS.windfoilRedSail} className="" />
            </div>
          </section>

          <section className={SECTION}>
            <h2 className={H2}>{t.chooseHeading}</h2>
            <div className="mt-8 grid max-w-3xl gap-10 sm:grid-cols-2">
              {choices.map(({ title, points, href, label }) => (
                <div key={href}>
                  <h3 className="font-body text-base font-medium text-ink">{title}</h3>
                  <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-graphite">
                    {points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <p className="mt-4">
                    <Link href={localizedPath(href, lang)} className={LINK}>
                      {label}
                    </Link>
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className={SECTION}>
            <h2 className={H2}>{t.detailHeading}</h2>
            <div className="mt-8 max-w-2xl space-y-6">
              {t.detail.map(([title, text]) => (
                <div key={title}>
                  <h3 className="font-body text-base font-medium text-ink">{title}</h3>
                  <p className="mt-1 text-pretty leading-relaxed text-graphite">
                    <GuideText lang={lang} text={text} />
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className={SECTION}>
            <h2 className={H2}>{t.bothHeading}</h2>
            {t.both.map((text) => (
              <p key={text} className={P}>
                <GuideText lang={lang} text={text} />
              </p>
            ))}
            {videos.map(({ slug, label }) => {
              const page = getVideoPage(slug);
              return page ? (
                <div key={slug}>
                  <ArticleVideo lang={lang} video={page.video} />
                  <p className={P}>
                    <Link href={localizedPath(`/videos/${slug}`, lang)} className={LINK}>
                      {label}
                    </Link>
                  </p>
                </div>
              ) : null;
            })}
          </section>

          <section className={SECTION}>
            <h2 className={H2}>{t.tryHeading}</h2>
            <p className={P}>{t.tryIntro}</p>
            <ol className="mt-8 max-w-2xl space-y-6">
              {t.trySteps.map(([title, text], index) => (
                <li key={title} className="grid grid-cols-[2.25rem,1fr] gap-x-3">
                  <span aria-hidden className="font-mono text-sm tabular-nums text-red">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-body text-base font-medium text-ink">{title}</h3>
                    <p className="mt-1 text-pretty leading-relaxed text-graphite">
                      <GuideText lang={lang} text={text} />
                    </p>
                  </div>
                </li>
              ))}
            </ol>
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
                  <a href={href} target="_blank" rel="noopener noreferrer" className="inline-block py-1 underline underline-offset-4 hover:text-ink">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 font-mono text-xs uppercase tracking-widest2 text-graphite/70">
              {t.updated} {formatDate(VERSUS_UPDATED, lang)}
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
