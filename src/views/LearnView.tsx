import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import GuideText from "@/components/guide/GuideText";
import { GUIDE_PHOTOS } from "@/lib/guide-photos";
import { UI, localizedPath, type Lang } from "@/lib/i18n";
import { LEARN_GROUPS, LEARN_PATH, LEARN_PUBLISHED, LEARN_TEXT, LEARN_UPDATED } from "@/lib/learn";
import { pageMetadata } from "@/lib/metadata";
import { SITE_URL, absoluteUrl, breadcrumbJsonLd, isoDateTime, jsonLdHtml } from "@/lib/site";

const HOME: Record<Lang, string> = { de: "Startseite", en: "Home" };
const H2 = "font-display text-3xl tracking-wide text-ink sm:text-4xl";

export function learnMetadata(lang: Lang): Metadata {
  const { title, description } = LEARN_TEXT[lang];
  return pageMetadata({ lang, path: LEARN_PATH, title, description });
}

/** Übersicht aller Lernseiten, Ziel von «Lernen» in der Navigation. */
export default function LearnView({ lang }: { lang: Lang }) {
  const t = LEARN_TEXT[lang];
  const url = absoluteUrl(localizedPath(LEARN_PATH, lang));
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": url,
      url,
      name: t.title,
      description: t.description,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      datePublished: isoDateTime(LEARN_PUBLISHED),
      dateModified: isoDateTime(LEARN_UPDATED),
      inLanguage: lang,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: LEARN_GROUPS.flatMap(({ items }) => items).map(({ path, label }, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: label[lang],
          url: absoluteUrl(localizedPath(path, lang)),
        })),
      },
    },
    breadcrumbJsonLd([
      { name: HOME[lang], path: localizedPath("/", lang) },
      { name: t.name, path: localizedPath(LEARN_PATH, lang) },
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
        <p className="eyebrow mb-5">{t.eyebrow}</p>
        <h1 className="max-w-4xl font-display text-4xl leading-[0.95] tracking-wide text-ink sm:text-5xl lg:text-6xl">
          {t.heading}
        </h1>
        <p className="mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-ink">{t.lead}</p>

        <section className="mt-14 border-t border-hairline pt-12">
          <h2 className={H2}>{t.startHeading}</h2>
          <ul className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {t.start.map(({ photo, path, label, text }) => {
              const image = GUIDE_PHOTOS[photo];
              return (
                <li key={path} className="min-w-0">
                  <Link href={localizedPath(path, lang)} className="group block">
                    <span className="relative block aspect-[3/2] overflow-hidden rounded-2xl bg-ink-soft">
                      <Image
                        src={image.src}
                        alt=""
                        fill
                        unoptimized
                        // Erste sichtbare Reihe, darum nicht verzögert laden (wie in MediaIndexView).
                        loading="eager"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                      />
                    </span>
                    <h3 className="mt-5 text-balance font-display text-2xl tracking-wide text-ink transition-colors group-hover:text-red">
                      {label}
                    </h3>
                    <p className="mt-2 text-pretty leading-relaxed text-graphite">{text}</p>
                  </Link>
                  <p className="mt-2 text-xs text-graphite">{image.credit}</p>
                </li>
              );
            })}
          </ul>
          <p className="mt-10 max-w-2xl text-pretty leading-relaxed text-graphite">
            <GuideText lang={lang} text={t.compare} />
          </p>
        </section>

        <section className="mt-16 border-t border-hairline pt-12">
          <h2 className={H2}>{t.allHeading}</h2>
          <div className="mt-10 grid gap-x-12 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {LEARN_GROUPS.map(({ id, heading, items }) => (
              <div key={id} className="min-w-0">
                <h3 className="font-display text-2xl tracking-wide text-ink">{heading[lang]}</h3>
                <ul className="mt-4 divide-y divide-hairline border-t border-hairline">
                  {items.map(({ path, label, text }) => (
                    <li key={path} className="py-3">
                      <Link href={localizedPath(path, lang)} className="font-medium text-ink underline underline-offset-4 hover:text-red">
                        {label[lang]}
                      </Link>
                      <p className="mt-1 text-pretty text-sm leading-relaxed text-graphite">{text[lang]}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
