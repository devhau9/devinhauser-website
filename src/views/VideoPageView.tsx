import type { Metadata } from "next";
import Link from "next/link";
import ArticleVideo from "@/components/ArticleVideo";
import { FOILING_PATH } from "@/lib/foiling";
import { localizedPath, type Lang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd, jsonLdHtml } from "@/lib/site";
import { PUMPFOIL_NAME } from "@/lib/pumpfoil";
import { SPOTS_PATH, SPOTS_TEXT } from "@/lib/pumpfoil-spots";
import { WINDFOIL_TEXT } from "@/lib/windfoil";
import { WINGFOIL_TEXT } from "@/lib/wingfoil";
import { WING_SPOTS_PATH, WING_SPOTS_TEXT } from "@/lib/wingfoil-spots";
import { TRANSCRIPTS } from "@/lib/transcripts";
import { TRANSCRIPTS_DE } from "@/lib/transcripts-de";
import { VIDEO_PAGES, toSeconds, type VideoPage } from "@/lib/videos";

const H2 = "font-display text-3xl tracking-wide text-ink sm:text-4xl";
const SECTION = "mt-16 border-t border-hairline pt-12";

const COPY = {
  de: {
    home: "Startseite",
    crumb: "Brotkrumennavigation",
    language: "Video auf Englisch, Anleitung hier auf Deutsch.",
    jump: "Im Video ab",
    transcript: "Ganzer Text zum Video",
    transcriptNote: "Alles, was ich im Video sage, auf Deutsch übersetzt. Die Zeiten öffnen das Video an dieser Stelle.",
    transcriptOpen: "Text auf Deutsch lesen",
    transcriptOriginal: "Englisches Original",
    faq: "Häufige Fragen",
    by: "Von",
    about: "Schweizer iQFOiL- und Wingfoil-Racer.",
    more: "Mehr zum Foilen",
    all: "Alle Videos",
    foiling: "Was ist Foiling?",
    iqfoil: "Was ist iQFOiL?",
  },
  en: {
    home: "Home",
    crumb: "Breadcrumb",
    language: "Video in English, with the steps written out below.",
    jump: "In the video from",
    transcript: "Full transcript",
    transcriptNote: "Everything I say in the video, word for word. The times open the video at that point.",
    transcriptOpen: "Read the transcript",
    transcriptOriginal: "German translation",
    faq: "Frequently asked questions",
    by: "By",
    about: "Swiss iQFOiL and wingfoil racer.",
    more: "More on foiling",
    all: "All videos",
    foiling: "What is foiling?",
    iqfoil: "What is iQFOiL?",
  },
} satisfies Record<Lang, Record<string, string>>;

export function videoPageMetadata({ slug, video, text }: VideoPage, lang: Lang): Metadata {
  return pageMetadata({
    lang,
    path: `/videos/${slug}`,
    title: text[lang].title,
    description: text[lang].meta,
    image: video.poster.src,
  });
}

export default function VideoPageView({ page, lang }: { page: VideoPage; lang: Lang }) {
  const c = COPY[lang];
  const t = page.text[lang];
  const transcript = (lang === "de" ? TRANSCRIPTS_DE : TRANSCRIPTS)[page.slug];
  const otherLang: Lang = lang === "de" ? "en" : "de";
  // Lernseite zum Video und die nächste passende Seite dazu.
  const guides = {
    "/windfoil": [
      { href: "/windfoil", label: WINDFOIL_TEXT[lang].name },
      { href: "/iqfoil", label: c.iqfoil },
    ],
    "/wingfoil": [
      { href: "/wingfoil", label: WINGFOIL_TEXT[lang].name },
      { href: WING_SPOTS_PATH, label: WING_SPOTS_TEXT[lang].name },
    ],
    "/pumpfoil": [
      { href: "/pumpfoil", label: PUMPFOIL_NAME[lang] },
      { href: SPOTS_PATH, label: SPOTS_TEXT[lang].name },
    ],
  }[page.guide];
  const others = VIDEO_PAGES.filter(({ slug }) => slug !== page.slug);

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdHtml(
            breadcrumbJsonLd([
              { name: c.home, path: localizedPath("/", lang) },
              { name: "Videos", path: localizedPath("/videos", lang) },
              { name: t.title, path: localizedPath(`/videos/${page.slug}`, lang) },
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
                <Link href={localizedPath("/videos", lang)} className="hover:text-ink">
                  Videos
                </Link>
              </li>
            </ol>
          </nav>

          <h1 className="max-w-4xl text-balance font-display text-4xl leading-[0.95] tracking-wide text-ink sm:text-5xl lg:text-6xl">
            {t.heading}
          </h1>
          <ArticleVideo lang={lang} video={page.video} priority />
          <p className="mt-3 text-sm text-graphite">{c.language}</p>
          <p className="mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-ink">{t.answer}</p>

          <section className={SECTION}>
            <h2 className={H2}>{t.stepsHeading}</h2>
            <ol className="mt-8 max-w-2xl space-y-8">
              {t.steps.map((step, index) => (
                <li key={step.title} className="grid grid-cols-[2.25rem,1fr] gap-x-3">
                  <span aria-hidden className="font-mono text-sm tabular-nums text-red">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-body text-base font-medium text-ink">{step.title}</h3>
                    <p className="mt-1 text-pretty leading-relaxed text-graphite">{step.text}</p>
                    <a
                      href={`https://www.youtube.com/watch?v=${page.video.id}&t=${toSeconds(step.at)}s`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm text-graphite underline underline-offset-4 hover:text-red"
                    >
                      {c.jump} {step.at} ↗
                    </a>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {t.extra ? (
            <section className={SECTION}>
              <h2 className={H2}>{t.extra.heading}</h2>
              <ul className="mt-6 max-w-2xl list-disc space-y-3 pl-5 text-pretty leading-relaxed text-graphite marker:text-red">
                {t.extra.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ) : null}

          <section className={SECTION}>
            <h2 className={H2}>{c.faq}</h2>
            <dl className="mt-6 max-w-2xl space-y-6">
              {t.faq.map(({ q, a }) => (
                <div key={q}>
                  <dt className="font-medium text-ink">{q}</dt>
                  <dd className="mt-1 text-pretty leading-relaxed text-graphite">{a}</dd>
                </div>
              ))}
            </dl>
          </section>

          {transcript ? (
            <section id="transcript" className={`${SECTION} scroll-mt-24`}>
              <h2 className={H2}>{c.transcript}</h2>
              <p className="mt-6 max-w-2xl text-pretty leading-relaxed text-graphite">
                {c.transcriptNote}{" "}
                <Link
                  href={`${localizedPath(`/videos/${page.slug}`, otherLang)}#transcript`}
                  hrefLang={otherLang}
                  className="text-ink underline underline-offset-4 hover:text-red"
                >
                  {c.transcriptOriginal}
                </Link>
              </p>
              {/* Zugeklappt, damit die Kurzanleitung im Vordergrund bleibt. Der
                  Text steht trotzdem im HTML und ist für Suchmaschinen lesbar. */}
              <details className="mt-6 max-w-2xl">
                <summary className="cursor-pointer font-medium text-ink hover:text-red">{c.transcriptOpen}</summary>
                <div className="mt-6 space-y-5">
                  {transcript.map(({ at, text }) => (
                    <div key={at} className="grid grid-cols-[2.75rem,1fr] gap-x-3">
                      <a
                        href={`https://www.youtube.com/watch?v=${page.video.id}&t=${toSeconds(at)}s`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pt-1 font-mono text-sm tabular-nums text-graphite underline underline-offset-4 hover:text-red"
                      >
                        {at}
                      </a>
                      <p className="min-w-0 text-pretty leading-relaxed text-graphite">{text}</p>
                    </div>
                  ))}
                </div>
              </details>
            </section>
          ) : null}

          <section className={SECTION}>
            <h2 className={H2}>{c.more}</h2>
            <ul className="mt-6 max-w-2xl space-y-3">
              {guides.map(({ href, label }) => (
                <li key={href}>
                  <Link href={localizedPath(href, lang)} className="text-ink underline underline-offset-4 hover:text-red">
                    {label}
                  </Link>
                </li>
              ))}
              {others.map(({ slug, text }) => (
                <li key={slug}>
                  <Link
                    href={localizedPath(`/videos/${slug}`, lang)}
                    className="text-ink underline underline-offset-4 hover:text-red"
                  >
                    {text[lang].title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={localizedPath(FOILING_PATH, lang)}
                  className="text-ink underline underline-offset-4 hover:text-red"
                >
                  {c.foiling}
                </Link>
              </li>
              <li>
                <Link
                  href={localizedPath("/videos", lang)}
                  className="text-ink underline underline-offset-4 hover:text-red"
                >
                  {c.all}
                </Link>
              </li>
            </ul>
            <p className="mt-10 max-w-2xl text-sm leading-relaxed text-graphite">
              {c.by}{" "}
              <Link href={localizedPath("/", lang)} className="text-ink underline underline-offset-4 hover:text-red">
                Devin Hauser
              </Link>
              , {c.about}
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
