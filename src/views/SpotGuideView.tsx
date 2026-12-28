import Image from "next/image";
import Link from "next/link";
import GuideAuthor from "@/components/guide/GuideAuthor";
import GuidePhoto from "@/components/guide/GuidePhoto";
import GuidePoints from "@/components/guide/GuidePoints";
import GuideText from "@/components/guide/GuideText";
import { GuideTocAside, GuideTocInline } from "@/components/guide/GuideToc";
import type { GuidePhotoData, Pair } from "@/lib/guide";
import { formatDate, localizedPath, type Lang } from "@/lib/i18n";
import { guideJsonLd } from "@/lib/pumpfoil-jsonld";
import type { SpotsText } from "@/lib/pumpfoil-spots";
import { CONTACT_EMAIL, jsonLdHtml } from "@/lib/site";

const H2 = "font-display text-3xl tracking-wide text-ink sm:text-4xl";
const H3 = "font-display text-2xl tracking-wide text-ink";
const P = "mt-5 max-w-2xl text-pretty leading-relaxed text-graphite";
const SECTION = "mt-16 scroll-mt-16 border-t border-hairline pt-12";
const LINK = "text-ink underline underline-offset-4 hover:text-red";
const TH = "py-3 pr-4 font-mono text-xs uppercase tracking-widest2 text-graphite/70";

const COPY = {
  de: { home: "Startseite", crumb: "Brotkrumennavigation", source: "Website" },
  en: { home: "Home", crumb: "Breadcrumb", source: "Website" },
} satisfies Record<Lang, Record<string, string>>;

type Props = {
  lang: Lang;
  path: string;
  parent: { name: string; path: string };
  published: string;
  updated: string;
  about: string[];
  text: Omit<SpotsText, "zurichHeading" | "zurich">;
  /** Bild unter der Einleitung. Bewusst `unoptimized`: fertig verkleinerte Datei. */
  photo?: { src: string; width: number; height: number; alt: string; caption: string };
  /** Zweites Bild, unter den einzelnen Orten. */
  spotsPhoto?: GuidePhotoData;
  /** Name des Ortes, den `spotsPhoto` zeigt. Dann steht das Bild direkt dort statt am Schluss. */
  spotsPhotoAt?: string;
  /** Abschnitt mit Regeln einzelner Orte, darunter die Quellen. Ein Paar aus Titel und Text bekommt eine eigene Überschrift. */
  local: { heading: string; paragraphs: (string | Pair)[]; sources: { label: string; href: string }[] };
  more: { href: string; label: string }[];
};

const anchor = (name: string) => name.toLowerCase().replace(/ü/g, "ue").replace(/\s+/g, "-");

/** Gemeinsamer Aufbau aller Spot-Seiten (Pumpfoil, Wingfoil, Windsurfen, Silvaplana, Gardasee). Texte kommen aus src/lib. */
export default function SpotGuideView({ lang, path, parent, published, updated, about, text: t, photo, spotsPhoto, spotsPhotoAt, local, more }: Props) {
  const c = COPY[lang];
  const jsonLd = guideJsonLd({
    lang,
    path,
    parent,
    title: t.title,
    description: t.description,
    name: t.name,
    published,
    updated,
    about,
    faq: t.faq,
  });

  // Sprungmarken sind in beiden Sprachen gleich: Der Sprachumschalter nimmt sie mit.
  const toc = [
    { id: "overview", label: t.tableHeading },
    { id: "places", label: t.spotsHeading },
    { id: "choose", label: t.chooseHeading },
    { id: "regeln", label: t.rulesHeading },
    { id: "local", label: local.heading },
    { id: "faq", label: t.faqHeading },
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
              <li>
                <Link href={localizedPath(parent.path, lang)} className="hover:text-ink">
                  {parent.name}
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
              <p className={P}>{t.about}</p>
              <GuideTocInline lang={lang} items={toc} />
              {photo ? (
                <figure className="mt-10 max-w-2xl">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    unoptimized
                    className="h-auto w-full rounded-2xl"
                  />
                  <figcaption className="mt-3 text-sm text-graphite">{photo.caption}</figcaption>
                </figure>
              ) : null}

              <section id="overview" className={SECTION}>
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

              <section id="places" className={SECTION}>
                <h2 className={H2}>{t.spotsHeading}</h2>
                <div className="mt-8 max-w-2xl space-y-10">
                  {t.spots.map(({ name, lake, text, source }) => (
                    <div key={name} id={anchor(name)} className="scroll-mt-28">
                      <h3 className={H3}>
                        {name}, {lake}
                      </h3>
                      <p className="mt-3 text-pretty leading-relaxed text-graphite">
                        <GuideText lang={lang} text={text} />
                      </p>
                      <p className="mt-3 text-sm">
                        <a href={source.href} target="_blank" rel="noopener noreferrer" className={LINK}>
                          {c.source}: {source.label}
                        </a>
                      </p>
                      {spotsPhoto && name === spotsPhotoAt ? <GuidePhoto lang={lang} photo={spotsPhoto} /> : null}
                    </div>
                  ))}
                </div>
                {spotsPhoto && !spotsPhotoAt ? <GuidePhoto lang={lang} photo={spotsPhoto} /> : null}
              </section>

              <section id="choose" className={SECTION}>
                <h2 className={H2}>{t.chooseHeading}</h2>
                <GuidePoints lang={lang} items={t.choose} />
              </section>

              <section id="regeln" className={SECTION}>
                <h2 className={H2}>{t.rulesHeading}</h2>
                <p className={P}>{t.rulesIntro}</p>
                <GuidePoints lang={lang} items={t.rules} />
              </section>

              <section id="local" className={SECTION}>
                <h2 className={H2}>{local.heading}</h2>
                {local.paragraphs.map((item) => {
                  if (typeof item === "string") {
                    return (
                      <p key={item} className={P}>
                        <GuideText lang={lang} text={item} />
                      </p>
                    );
                  }
                  const [title, text] = item;
                  return (
                    <div key={title} className="mt-8 max-w-2xl">
                      <h3 className={H3}>{title}</h3>
                      <p className="mt-3 text-pretty leading-relaxed text-graphite">
                        <GuideText lang={lang} text={text} />
                      </p>
                    </div>
                  );
                })}
                <ul className="mt-6 max-w-2xl space-y-2 text-sm">
                  {local.sources.map(({ href, label }) => (
                    <li key={href}>
                      <a href={href} target="_blank" rel="noopener noreferrer" className={LINK}>
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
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

              {/* Um Hinweise bittet die Seite schon selbst, siehe t.missing. */}
              <GuideAuthor lang={lang} contact={false} />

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
                  <a href={`mailto:${CONTACT_EMAIL}`} className={`${LINK} break-words`}>
                    {CONTACT_EMAIL}
                  </a>
                </p>
                <p className="mt-10 font-mono text-xs uppercase tracking-widest2 text-graphite/70">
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
