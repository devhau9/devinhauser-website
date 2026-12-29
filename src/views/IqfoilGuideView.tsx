import Link from "next/link";
import type { ReactNode } from "react";
import GuideAuthor from "@/components/guide/GuideAuthor";
import GuidePhoto from "@/components/guide/GuidePhoto";
import GuidePoints from "@/components/guide/GuidePoints";
import GuideTable from "@/components/guide/GuideTable";
import GuideText from "@/components/guide/GuideText";
import type { GuidePhotoData } from "@/lib/guide";
import { formatDate, localizedPath, type Lang } from "@/lib/i18n";
import type { IqfoilRulesText } from "@/lib/iqfoil-rules";
import { guideJsonLd } from "@/lib/pumpfoil-jsonld";
import { jsonLdHtml } from "@/lib/site";

const H2 = "font-display text-3xl tracking-wide text-ink sm:text-4xl";
const P = "mt-5 max-w-2xl text-pretty leading-relaxed text-graphite";
const SECTION = "mt-16 border-t border-hairline pt-12";
const LINK = "text-ink underline underline-offset-4 hover:text-red";

const COPY = {
  de: { home: "Startseite", crumb: "Brotkrumennavigation" },
  en: { home: "Home", crumb: "Breadcrumb" },
} satisfies Record<Lang, Record<string, string>>;

type Props = {
  lang: Lang;
  path: string;
  /** Übergeordnete Seite in der Brotkrume; ihr Name steht in `text.parent`. */
  parentPath?: string;
  /** Themen für das Article-Markup. */
  about?: string[];
  published: string;
  updated: string;
  text: IqfoilRulesText;
  /** Foto unter der Einleitung. */
  photo?: GuidePhotoData;
  /** Rechner oder Eckdaten direkt unter der Einleitung, vor dem ersten Abschnitt. */
  top?: ReactNode;
  more: { href: string; label: string }[];
};

/** Gemeinsamer Aufbau der Seiten mit Tabellen (iQFOiL-Regeln und Kalender, Segel- und Boardgrösse, Neopren, Trapeztampen). Texte kommen aus src/lib. */
export default function IqfoilGuideView({
  lang,
  path,
  parentPath = "/iqfoil",
  about = ["iQFOiL", "Windsurfing"],
  published,
  updated,
  text: t,
  photo,
  top,
  more,
}: Props) {
  const c = COPY[lang];
  const jsonLd = guideJsonLd({
    lang,
    path,
    parent: { name: t.parent, path: parentPath },
    title: t.title,
    description: t.description,
    name: t.name,
    published,
    updated,
    about,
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
                <Link href={localizedPath(parentPath, lang)} className="hover:text-ink">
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
          {photo ? <GuidePhoto lang={lang} photo={photo} /> : null}
          {top}

          {t.sections.map(({ heading, texts, table, points }) => (
            <section key={heading} className={SECTION}>
              <h2 className={H2}>{heading}</h2>
              {texts.map((text) => (
                <p key={text} className={P}>
                  <GuideText lang={lang} text={text} />
                </p>
              ))}
              {table && <GuideTable heading={heading} table={table} />}
              {points && <GuidePoints lang={lang} items={points} />}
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
              {t.updated} {formatDate(updated, lang)}
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
