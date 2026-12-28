import type { ReactNode } from "react";
import Link from "next/link";
import ArticleVideo from "@/components/ArticleVideo";
import GuideAuthor from "@/components/guide/GuideAuthor";
import GuidePhoto from "@/components/guide/GuidePhoto";
import GuidePoints from "@/components/guide/GuidePoints";
import GuideTable from "@/components/guide/GuideTable";
import GuideText from "@/components/guide/GuideText";
import { GuideTocAside, GuideTocInline } from "@/components/guide/GuideToc";
import type { GuidePhotoData, GuideSection } from "@/lib/guide";
import { formatDate, localizedPath, type Lang } from "@/lib/i18n";
import { guideJsonLd } from "@/lib/pumpfoil-jsonld";
import { jsonLdHtml } from "@/lib/site";
import type { SiteVideo } from "@/lib/videos";
import type { WingfoilText } from "@/lib/wingfoil";

const H2 = "font-display text-3xl tracking-wide text-ink sm:text-4xl";
const P = "mt-5 max-w-2xl text-pretty leading-relaxed text-graphite";
const SECTION = "mt-16 scroll-mt-16 border-t border-hairline pt-12";
const LINK = "text-ink underline underline-offset-4 hover:text-red";

const COPY = {
  de: { home: "Startseite", crumb: "Brotkrumennavigation", sources: "Quellen" },
  en: { home: "Home", crumb: "Breadcrumb", sources: "Sources" },
} satisfies Record<Lang, Record<string, string>>;

type PageLink = { href: string; label: string };

/** Abschnitt der Vorlage, unter dem ein Foto stehen kann. */
type PhotoSlot = "what" | "steps" | "kit" | "safety" | "race";

function ExtraSection({ lang, section }: { lang: Lang; section: GuideSection }) {
  const { id, heading, texts, points, table } = section;
  return (
    <section id={id} className={SECTION}>
      <h2 className={H2}>{heading}</h2>
      {texts?.map((text) => (
        <p key={text} className={P}>
          <GuideText lang={lang} text={text} />
        </p>
      ))}
      {table ? <GuideTable heading={heading} table={table} /> : null}
      {points ? <GuidePoints lang={lang} items={points} /> : null}
    </section>
  );
}

/** Gemeinsamer Aufbau der Lernseiten zu Windsurfen, Wingfoil, Windfoil und Parawing, auch für Halse, Wende, Wasserstart und Gleiten. */
export default function SailGuideView({
  lang,
  path,
  parent,
  published,
  updated,
  about,
  text: t,
  diagram,
  photos = {},
  video,
  kitLink,
  nextLinks,
  more,
  sources,
}: {
  lang: Lang;
  path: string;
  /** Übergeordnete Seite in der Brotkrume, falls es eine gibt. */
  parent?: PageLink;
  published: string;
  updated: string;
  /** Themen für das Article-Markup. */
  about: string[];
  text: Omit<WingfoilText, "sources">;
  diagram?: ReactNode;
  /** Fotos am Ende des Abschnitts, bei `steps` unter der Einleitung, bei `race` vor dem Video. */
  photos?: Partial<Record<PhotoSlot, GuidePhotoData>>;
  /** Video und Links im letzten Textabschnitt (`race`). */
  video?: SiteVideo;
  /** Weiterführender Link unter dem Materialabschnitt. */
  kitLink?: PageLink;
  nextLinks: PageLink[];
  more: PageLink[];
  sources: PageLink[];
}) {
  const c = COPY[lang];
  const jsonLd = guideJsonLd({
    lang,
    path,
    title: t.title,
    description: t.description,
    name: t.name,
    parent: parent && { name: parent.label, path: parent.href },
    published,
    updated,
    about,
    faq: t.faq,
  });

  const extras = (after: GuideSection["after"]) => (t.extra ?? []).filter((section) => section.after === after);
  const extra = (after: GuideSection["after"]) =>
    extras(after).map((section) => <ExtraSection key={section.id} lang={lang} section={section} />);
  const photo = (slot: PhotoSlot) => (photos[slot] ? <GuidePhoto lang={lang} photo={photos[slot]} /> : null);

  // Sprungmarken sind in beiden Sprachen gleich: Der Sprachumschalter nimmt sie mit.
  const toc = [
    { id: "what", label: t.whatHeading },
    ...extras("what"),
    { id: "compare", label: t.compareHeading },
    ...extras("compare"),
    { id: "steps", label: t.stepsHeading },
    ...extras("steps"),
    { id: "mistakes", label: t.mistakesHeading },
    ...extras("mistakes"),
    { id: "kit", label: t.kitHeading },
    ...extras("kit"),
    { id: "safety", label: t.safetyHeading },
    ...extras("safety"),
    { id: "next", label: t.raceHeading },
    { id: "faq", label: t.faqHeading },
  ].map((item) => ("label" in item ? item : { id: item.id, label: item.heading }));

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
              {parent ? (
                <>
                  <li>
                    <Link href={localizedPath(parent.href, lang)} className="hover:text-ink">
                      {parent.label}
                    </Link>
                  </li>
                  <li aria-hidden>/</li>
                </>
              ) : null}
              <li className="text-ink">{t.name}</li>
            </ol>
          </nav>

          <h1 className="max-w-4xl font-display text-4xl leading-[0.95] tracking-wide text-ink sm:text-5xl lg:text-6xl">
            {t.heading}
          </h1>

          <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_16rem] xl:gap-16">
            <div className="min-w-0">
              <p className="mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-ink">{t.lead}</p>
              <p className={P}>{t.about}</p>
              <GuideTocInline lang={lang} items={toc} />

              <section id="what" className={SECTION}>
                <h2 className={H2}>{t.whatHeading}</h2>
                <p className={P}>
                  <GuideText lang={lang} text={t.what[0]} />
                </p>
                {diagram}
                {t.what.slice(1).map((text) => (
                  <p key={text} className={P}>
                    <GuideText lang={lang} text={text} />
                  </p>
                ))}
                {photo("what")}
              </section>
              {extra("what")}

              <section id="compare" className={SECTION}>
                <h2 className={H2}>{t.compareHeading}</h2>
                <GuidePoints lang={lang} items={t.compare} />
              </section>
              {extra("compare")}

              <section id="steps" className={SECTION}>
                <h2 className={H2}>{t.stepsHeading}</h2>
                <p className={P}>{t.stepsIntro}</p>
                {photo("steps")}
                <ol className="mt-8 max-w-2xl space-y-6">
                  {t.steps.map(([title, text], index) => (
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
              {extra("steps")}

              <section id="mistakes" className={SECTION}>
                <h2 className={H2}>{t.mistakesHeading}</h2>
                <GuidePoints lang={lang} items={t.mistakes} />
              </section>
              {extra("mistakes")}

              <section id="kit" className={SECTION}>
                <h2 className={H2}>{t.kitHeading}</h2>
                <p className={P}>{t.kitIntro}</p>
                <GuidePoints lang={lang} items={t.kit} />
                {kitLink ? (
                  <p className={P}>
                    <Link href={localizedPath(kitLink.href, lang)} className={LINK}>
                      {kitLink.label}
                    </Link>
                  </p>
                ) : null}
                {photo("kit")}
              </section>
              {extra("kit")}

              <section id="safety" className={SECTION}>
                <h2 className={H2}>{t.safetyHeading}</h2>
                <GuidePoints lang={lang} items={t.safety} />
                <p className="mt-8 max-w-2xl leading-relaxed text-ink">{t.safetyNote}</p>
                {photo("safety")}
              </section>
              {extra("safety")}

              <section id="next" className={SECTION}>
                <h2 className={H2}>{t.raceHeading}</h2>
                {t.race.map((text) => (
                  <p key={text} className={P}>
                    <GuideText lang={lang} text={text} />
                  </p>
                ))}
                {photo("race")}
                {video ? <ArticleVideo lang={lang} video={video} /> : null}
                {nextLinks.map(({ href, label }) => (
                  <p key={href} className={P}>
                    <Link href={localizedPath(href, lang)} className={LINK}>
                      {label}
                    </Link>
                  </p>
                ))}
              </section>

              <section id="faq" className={SECTION}>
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
                <h3 className="mt-10 font-body text-sm font-medium text-ink">{c.sources}</h3>
                <ul className="mt-2 max-w-2xl space-y-1 text-sm leading-relaxed text-graphite">
                  {sources.map(({ label, href }) => (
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
            <GuideTocAside lang={lang} items={toc} />
          </div>
        </div>
      </article>
    </main>
  );
}
