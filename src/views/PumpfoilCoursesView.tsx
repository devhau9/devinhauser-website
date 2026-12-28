import type { Metadata } from "next";
import Link from "next/link";
import ArticleVideo from "@/components/ArticleVideo";
import { formatDate, localizedPath, type Lang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { PUMPFOIL_PATH } from "@/lib/pumpfoil";
import { COURSES_PATH, COURSES_TEXT, COURSES_UPDATED, coursesMailto } from "@/lib/pumpfoil-courses";
import { CONTACT_EMAIL, breadcrumbJsonLd, jsonLdHtml } from "@/lib/site";
import { getVideoPage } from "@/lib/videos";

const H2 = "font-display text-3xl tracking-wide text-ink sm:text-4xl";
const P = "mt-5 max-w-2xl text-pretty leading-relaxed text-graphite";
const SECTION = "mt-16 border-t border-hairline pt-12";
const LINK = "text-ink underline underline-offset-4 hover:text-red";
const LABEL = "font-mono text-xs uppercase tracking-widest2 text-graphite/70";

const COPY = {
  de: { home: "Startseite", crumb: "Brotkrumennavigation" },
  en: { home: "Home", crumb: "Breadcrumb" },
} satisfies Record<Lang, Record<string, string>>;

export function coursesMetadata(lang: Lang): Metadata {
  const { title, description } = COURSES_TEXT[lang];
  return pageMetadata({ lang, path: COURSES_PATH, title, description });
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

function Steps({ items }: { items: [string, string][] }) {
  return (
    <ol className="mt-8 max-w-2xl space-y-6">
      {items.map(([title, text], index) => (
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
  );
}

/** Kursseite zum Interesse melden. Bewusst ohne strukturierte Kursdaten, solange nichts buchbar ist. */
export default function PumpfoilCoursesView({ lang }: { lang: Lang }) {
  const t = COURSES_TEXT[lang];
  const c = COPY[lang];
  const video = getVideoPage("learn-pump-foiling")?.video;
  const cta = (
    <a
      href={coursesMailto(CONTACT_EMAIL, lang)}
      className="inline-block rounded-sm bg-red px-7 py-3.5 text-center font-mono text-xs uppercase tracking-widest2 text-white transition-transform hover:-translate-y-0.5"
    >
      {t.cta}
    </a>
  );

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdHtml(
            breadcrumbJsonLd([
              { name: c.home, path: localizedPath("/", lang) },
              { name: t.parent, path: localizedPath(PUMPFOIL_PATH, lang) },
              { name: t.name, path: localizedPath(COURSES_PATH, lang) },
            ])
          ),
        }}
      />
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
          <div className="mt-8">{cta}</div>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-graphite">{t.ctaNote}</p>

          <section className={SECTION}>
            <h2 className={H2}>{t.statusHeading}</h2>
            <dl className="card-surface mt-8 max-w-2xl space-y-4 p-6 sm:p-8">
              {t.status.map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-hairline pb-4 last:border-b-0 last:pb-0"
                >
                  <dt className={LABEL}>{label}</dt>
                  <dd className="font-body text-base text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className={SECTION}>
            <h2 className={H2}>{t.offersHeading}</h2>
            <p className={P}>{t.offersIntro}</p>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {t.offers.map((offer) => (
                <div key={offer.title} className="card-surface p-6 sm:p-8">
                  <p className={LABEL}>{offer.meta}</p>
                  <h3 className="mt-3 font-display text-2xl tracking-wide text-ink">{offer.title}</h3>
                  <p className="mt-3 text-pretty leading-relaxed text-graphite">{offer.text}</p>
                  <ul className="mt-5 list-disc space-y-2 pl-5 leading-relaxed text-graphite marker:text-red">
                    {offer.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className={SECTION}>
            <h2 className={H2}>{t.flowHeading}</h2>
            <p className={P}>{t.flowIntro}</p>
            <Steps items={t.flow} />
          </section>

          <section className={SECTION}>
            <h2 className={H2}>{t.levelsHeading}</h2>
            <p className={P}>{t.levelsIntro}</p>
            <Points items={t.levels} />
          </section>

          <section className={SECTION}>
            <h2 className={H2}>{t.needHeading}</h2>
            <Points items={t.need} />
          </section>

          <section className={SECTION}>
            <h2 className={H2}>{t.safetyHeading}</h2>
            <Points items={t.safety} />
          </section>

          <section className={SECTION}>
            <h2 className={H2}>{t.aboutHeading}</h2>
            <p className={P}>{t.about}</p>
          </section>

          {video ? (
            <section className={SECTION}>
              <h2 className={H2}>{t.videoHeading}</h2>
              <p className={P}>{t.video}</p>
              <ArticleVideo lang={lang} video={video} />
            </section>
          ) : null}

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
            <h2 className={H2}>{t.joinHeading}</h2>
            {t.join.map((text) => (
              <p key={text} className={P}>
                {text}
              </p>
            ))}
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
              {cta}
              <a href={`mailto:${CONTACT_EMAIL}`} className="break-all font-mono text-sm text-ink underline underline-offset-4 hover:text-red">
                {CONTACT_EMAIL}
              </a>
            </div>
            <p className="mt-6">
              <Link href={localizedPath("/privacy-policy", lang)} className={LINK}>
                {t.privacyLink}
              </Link>
            </p>
          </section>

          <section className={SECTION}>
            <h2 className={H2}>{t.readHeading}</h2>
            <ul className="mt-6 space-y-3">
              {t.read.map(({ href, label }) => (
                <li key={href}>
                  <Link href={localizedPath(href, lang)} className={LINK}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className={`mt-10 ${LABEL}`}>
              {t.updated} {formatDate(COURSES_UPDATED, lang)}
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
