import type { Metadata } from "next";
import Link from "next/link";
import ArticleVideo from "@/components/ArticleVideo";
import GuideAuthor from "@/components/guide/GuideAuthor";
import GuidePhoto from "@/components/guide/GuidePhoto";
import GuidePoints from "@/components/guide/GuidePoints";
import GuideText from "@/components/guide/GuideText";
import { GuideTocAside, GuideTocInline } from "@/components/guide/GuideToc";
import { GLOSSARY_PATH, GLOSSARY_TEXT } from "@/lib/foil-glossar";
import { FOILING_PATH, FOILING_PUBLISHED, FOILING_TEXT, FOILING_UPDATED } from "@/lib/foiling";
import { GUIDE_PHOTOS } from "@/lib/guide-photos";
import { formatDate, localizedPath, type Lang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { guideJsonLd } from "@/lib/pumpfoil-jsonld";
import { SPOTS_PATH } from "@/lib/pumpfoil-spots";
import { jsonLdHtml } from "@/lib/site";
import { VIDEO_FOIL_FLIES } from "@/lib/videos";
import { WINDSURF_PATH, WINDSURF_TEXT } from "@/lib/windsurfing";
import { VERSUS_PATH, VERSUS_TEXT } from "@/lib/wing-vs-wind";
import { WING_SIZE_PATH, WING_SIZE_TEXT } from "@/lib/wingfoil-size";
import { WING_SPOTS_PATH, WING_SPOTS_TEXT } from "@/lib/wingfoil-spots";

const H2 = "font-display text-3xl tracking-wide text-ink sm:text-4xl";
const P = "mt-5 max-w-2xl text-pretty leading-relaxed text-graphite";
const SECTION = "mt-16 scroll-mt-16 border-t border-hairline pt-12";
const LINK = "text-ink underline underline-offset-4 hover:text-red";

const FLIES_PATH = "/videos/how-a-foil-board-flies";

const COPY = {
  de: { home: "Startseite", crumb: "Brotkrumennavigation", videos: "Alle Foil-Videos", iqfoil: "Was ist iQFOiL?", light: "Foilen bei wenig Wind", race: "X-15 Wingfoil-Racing erklärt", game: "Foil Racing 3D: das Spiel", versus: "Wingfoil oder Windfoil? Der direkte Vergleich" },
  en: { home: "Home", crumb: "Breadcrumb", videos: "All foil videos", iqfoil: "What is iQFOiL?", light: "Foiling in light wind", race: "X-15 wingfoil racing explained", game: "Foil Racing 3D: the game", versus: "Wingfoil vs windfoil: the direct comparison" },
} satisfies Record<Lang, Record<string, string>>;

export function foilingMetadata(lang: Lang): Metadata {
  const { title, description } = FOILING_TEXT[lang];
  return pageMetadata({ lang, path: FOILING_PATH, title, description, type: "article" });
}

/** Übersichtsseite: erklärt Foiling und führt zu den einzelnen Lernseiten. */
export default function FoilingView({ lang }: { lang: Lang }) {
  const t = FOILING_TEXT[lang];
  const c = COPY[lang];
  // Sprungmarken sind in beiden Sprachen gleich: Der Sprachumschalter nimmt sie mit.
  const toc = [
    { id: "types", label: t.tableHeading },
    { id: "how", label: t.howHeading },
    { id: "sailing", label: t.sailingHeading },
    { id: "details", label: t.typesHeading },
    { id: "hard", label: t.hardHeading },
    { id: "start", label: t.startHeading },
    { id: "olympics", label: t.olympicHeading },
    { id: "switzerland", label: t.swissHeading },
    { id: "faq", label: t.faqHeading },
  ];
  const more = [
    { href: WINDSURF_PATH, label: WINDSURF_TEXT[lang].name },
    { href: VERSUS_PATH, label: VERSUS_TEXT[lang].name },
    { href: WING_SIZE_PATH, label: WING_SIZE_TEXT[lang].name },
    { href: WING_SPOTS_PATH, label: WING_SPOTS_TEXT[lang].name },
    { href: GLOSSARY_PATH, label: GLOSSARY_TEXT[lang].name },
    { href: "/iqfoil", label: c.iqfoil },
    { href: "/videos", label: c.videos },
    { href: "/videos/foil-light-wind", label: c.light },
    { href: "/videos/x-15-wingfoil-racing", label: c.race },
    { href: "/foil-racing", label: c.game },
  ];
  const jsonLd = guideJsonLd({
    lang,
    path: FOILING_PATH,
    title: t.title,
    description: t.description,
    name: t.name,
    published: FOILING_PUBLISHED,
    updated: FOILING_UPDATED,
    about: ["Hydrofoiling", "Hydrofoil", "Sailing hydrofoil"],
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

          <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_16rem] xl:gap-16">
            <div className="min-w-0">
              <p className="mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-ink">{t.lead}</p>
              <p className={P}>
                <GuideText lang={lang} text={t.about} />
              </p>
              <GuidePhoto lang={lang} photo={GUIDE_PHOTOS.devinFoiling} eager />
              <GuideTocInline lang={lang} items={toc} />

              <section id="types" className={SECTION}>
                <h2 className={H2}>{t.tableHeading}</h2>
                <table className="mt-8 w-full max-w-2xl border-collapse text-left">
                  <thead>
                    <tr className="border-b border-ink">
                      {t.tableHead.map((label) => (
                        <th key={label} scope="col" className="py-3 pr-4 font-mono text-xs uppercase tracking-widest2 text-graphite">
                          {label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {t.types.map(({ name, needs, drive, link }) => (
                      <tr key={name} className="border-b border-hairline align-top">
                        <th scope="row" className="py-3 pr-4 font-medium text-ink">
                          {link ? (
                            <Link href={localizedPath(link.href, lang)} className={LINK}>
                              {name}
                            </Link>
                          ) : (
                            name
                          )}
                          <span className="mt-1 block font-normal text-graphite">{needs}</span>
                        </th>
                        <td className="py-3 text-graphite">{drive}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>

              <section id="how" className={SECTION}>
                <h2 className={H2}>{t.howHeading}</h2>
                <p className={P}>
                  <GuideText lang={lang} text={t.how[0]} />
                </p>
                <GuidePhoto lang={lang} photo={GUIDE_PHOTOS.foilUpsideDown} className="my-10 max-w-2xl" />
                {t.how.slice(1).map((text) => (
                  <p key={text} className={P}>
                    <GuideText lang={lang} text={text} />
                  </p>
                ))}
                <ArticleVideo lang={lang} video={VIDEO_FOIL_FLIES} />
                <p className={P}>
                  <Link href={localizedPath(FLIES_PATH, lang)} className={LINK}>
                    {t.howLink}
                  </Link>
                </p>
              </section>

              <section id="sailing" className={SECTION}>
                <h2 className={H2}>{t.sailingHeading}</h2>
                {t.sailing.map((text) => (
                  <p key={text} className={P}>
                    <GuideText lang={lang} text={text} />
                  </p>
                ))}
                <GuidePoints lang={lang} items={t.boats} />
              </section>

              <section id="details" className={SECTION}>
                <h2 className={H2}>{t.typesHeading}</h2>
                <div className="mt-8 max-w-2xl space-y-8">
                  {t.types.map(({ name, text, link }) => (
                    <div key={name}>
                      <h3 className="font-display text-2xl tracking-wide text-ink">{name}</h3>
                      <p className="mt-2 text-pretty leading-relaxed text-graphite">
                        <GuideText lang={lang} text={text} />
                      </p>
                      {link ? (
                        <p className="mt-2">
                          <Link href={localizedPath(link.href, lang)} className={LINK}>
                            {link.label}
                          </Link>
                        </p>
                      ) : null}
                    </div>
                  ))}
                </div>
              </section>

              <section id="hard" className={SECTION}>
                <h2 className={H2}>{t.hardHeading}</h2>
                <p className={P}>
                  <GuideText lang={lang} text={t.hard} />
                </p>
                <GuidePoints lang={lang} items={t.hardPoints} />
              </section>

              <section id="start" className={SECTION}>
                <h2 className={H2}>{t.startHeading}</h2>
                <p className={P}>{t.startIntro}</p>
                <GuidePoints lang={lang} items={t.start} />
                <p className={P}>
                  <Link href={localizedPath(VERSUS_PATH, lang)} className={LINK}>
                    {c.versus}
                  </Link>
                </p>
              </section>

              <section id="olympics" className={SECTION}>
                <h2 className={H2}>{t.olympicHeading}</h2>
                {t.olympic.map((text) => (
                  <p key={text} className={P}>
                    <GuideText lang={lang} text={text} />
                  </p>
                ))}
              </section>

              <section id="switzerland" className={SECTION}>
                <h2 className={H2}>{t.swissHeading}</h2>
                {t.swiss.map((text) => (
                  <p key={text} className={P}>
                    <GuideText lang={lang} text={text} />
                  </p>
                ))}
                <p className={P}>
                  <Link href={localizedPath(SPOTS_PATH, lang)} className={LINK}>
                    {t.swissLink}
                  </Link>
                </p>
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
                  {t.updated} {formatDate(FOILING_UPDATED, lang)}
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
