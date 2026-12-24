import type { Metadata } from "next";
import Link from "next/link";
import ArticleVideo from "@/components/ArticleVideo";
import WingfoilDiagram from "@/components/wingfoil/WingfoilDiagram";
import { FOILING_PATH, FOILING_TEXT } from "@/lib/foiling";
import { formatDate, localizedPath, type Lang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { PUMPFOIL_NAME, PUMPFOIL_PATH } from "@/lib/pumpfoil";
import { guideJsonLd } from "@/lib/pumpfoil-jsonld";
import { jsonLdHtml } from "@/lib/site";
import { getVideoPage } from "@/lib/videos";
import { WINGFOIL_PATH, WINGFOIL_PUBLISHED, WINGFOIL_SOURCE, WINGFOIL_TEXT, WINGFOIL_UPDATED } from "@/lib/wingfoil";

const H2 = "font-display text-3xl tracking-wide text-ink sm:text-4xl";
const P = "mt-5 max-w-2xl text-pretty leading-relaxed text-graphite";
const SECTION = "mt-16 border-t border-hairline pt-12";
const LINK = "text-ink underline underline-offset-4 hover:text-red";

const RACE_SLUG = "x-15-wingfoil-racing";

const COPY = {
  de: { home: "Startseite", crumb: "Brotkrumennavigation", iqfoil: "Was ist iQFOiL?", videos: "Alle Foil-Videos", album: "Bilder: ENSIS Demo Days am Comersee" },
  en: { home: "Home", crumb: "Breadcrumb", iqfoil: "What is iQFOiL?", videos: "All foil videos", album: "Photos: ENSIS Demo Days on Lake Como" },
} satisfies Record<Lang, Record<string, string>>;

export function wingfoilMetadata(lang: Lang): Metadata {
  const { title, description } = WINGFOIL_TEXT[lang];
  return pageMetadata({ lang, path: WINGFOIL_PATH, title, description, type: "article" });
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

export default function WingfoilView({ lang }: { lang: Lang }) {
  const t = WINGFOIL_TEXT[lang];
  const c = COPY[lang];
  const race = getVideoPage(RACE_SLUG);
  const more = [
    { href: FOILING_PATH, label: FOILING_TEXT[lang].name },
    { href: PUMPFOIL_PATH, label: PUMPFOIL_NAME[lang] },
    { href: "/iqfoil", label: c.iqfoil },
    { href: "/videos", label: c.videos },
    { href: "/media/cremia-2026", label: c.album },
  ];
  const jsonLd = guideJsonLd({
    lang,
    path: WINGFOIL_PATH,
    title: t.title,
    description: t.description,
    name: t.name,
    published: WINGFOIL_PUBLISHED,
    updated: WINGFOIL_UPDATED,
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
              <li className="text-ink">{t.name}</li>
            </ol>
          </nav>

          <h1 className="max-w-4xl font-display text-4xl leading-[0.95] tracking-wide text-ink sm:text-5xl lg:text-6xl">
            {t.heading}
          </h1>
          <p className="mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-ink">{t.lead}</p>
          <p className={P}>{t.about}</p>

          <section className={SECTION}>
            <h2 className={H2}>{t.whatHeading}</h2>
            <p className={P}>{t.what[0]}</p>
            <WingfoilDiagram lang={lang} />
            <p className={P}>{t.what[1]}</p>
          </section>

          <section className={SECTION}>
            <h2 className={H2}>{t.compareHeading}</h2>
            <Points items={t.compare} />
          </section>

          <section className={SECTION}>
            <h2 className={H2}>{t.stepsHeading}</h2>
            <p className={P}>{t.stepsIntro}</p>
            <ol className="mt-8 max-w-2xl space-y-6">
              {t.steps.map(([title, text], index) => (
                <li key={title} className="grid grid-cols-[2.25rem,1fr] gap-x-3">
                  <span aria-hidden className="font-mono text-sm tabular-nums text-red">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-body text-base font-medium text-ink">{title}</h3>
                    <p className="mt-1 text-pretty leading-relaxed text-graphite">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className={SECTION}>
            <h2 className={H2}>{t.mistakesHeading}</h2>
            <Points items={t.mistakes} />
          </section>

          <section className={SECTION}>
            <h2 className={H2}>{t.kitHeading}</h2>
            <p className={P}>{t.kitIntro}</p>
            <Points items={t.kit} />
          </section>

          <section className={SECTION}>
            <h2 className={H2}>{t.safetyHeading}</h2>
            <Points items={t.safety} />
            <p className="mt-8 max-w-2xl leading-relaxed text-ink">{t.safetyNote}</p>
          </section>

          <section className={SECTION}>
            <h2 className={H2}>{t.raceHeading}</h2>
            {t.race.map((text) => (
              <p key={text} className={P}>
                {text}
              </p>
            ))}
            {race ? <ArticleVideo lang={lang} video={race.video} /> : null}
            <p className={P}>
              <Link href={localizedPath(`/videos/${RACE_SLUG}`, lang)} className={LINK}>
                {t.raceLink}
              </Link>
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
            <p className="mt-10 max-w-2xl text-sm leading-relaxed text-graphite">
              <a href={WINGFOIL_SOURCE[lang]} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ink">
                {t.sources}
              </a>
            </p>
            <p className="mt-6 font-mono text-xs uppercase tracking-widest2 text-graphite/70">
              {t.updated} {formatDate(WINGFOIL_UPDATED, lang)}
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
