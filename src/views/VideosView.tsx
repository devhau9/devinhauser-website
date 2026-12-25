import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { GLOSSARY_PATH, GLOSSARY_TEXT } from "@/lib/foil-glossar";
import { PARAWING_PATH, PARAWING_TEXT } from "@/lib/parawing";
import { FOILING_PATH, FOILING_TEXT } from "@/lib/foiling";
import { localizedPath, type Lang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { PUMPFOIL_NAME, PUMPFOIL_PATH } from "@/lib/pumpfoil";
import { SOCIAL_PROFILES, absoluteUrl, breadcrumbJsonLd, jsonLdHtml } from "@/lib/site";
import { SESSION_VIDEOS, VIDEO_PAGES } from "@/lib/videos";
import { WINDFOIL_PATH, WINDFOIL_TEXT } from "@/lib/windfoil";
import { WINDSURF_PATH, WINDSURF_TEXT } from "@/lib/windsurfing";
import { WINGFOIL_PATH, WINGFOIL_TEXT } from "@/lib/wingfoil";

const COPY = {
  de: {
    title: "Foil-Videos: Anleitungen und Erklärungen",
    meta: "Foilen lernen mit Videos von Devin Hauser: Foil-Halse, Start bei wenig Wind, Pumpfoil, Wingfoil-Racing. Jede Anleitung auch als Text zum Nachlesen.",
    eyebrow: "Videos",
    heading: "FOILEN LERNEN MIT VIDEOS",
    lead: "Halse, Start bei wenig Wind, Pumpfoil, Wingfoil-Racing: In diesen Videos zeige ich Schritt für Schritt, wie es geht. Ich spreche Englisch, die Anleitung zu jedem Video steht hier auf Deutsch.",
    more: "Neue Videos erscheinen auf meinem YouTube-Kanal.",
    channel: "Kanal ansehen",
    sessions: "Sessions ohne Kommentar",
    sessionsText: "So sieht Foilen vom Board aus, ohne Erklärung. Die Videos öffnen auf YouTube.",
    guides: "Zum Nachlesen",
    iqfoil: "Was ist iQFOiL?",
    home: "Startseite",
    crumb: "Brotkrumennavigation",
  },
  en: {
    title: "Foil Videos: Tutorials and Explainers",
    meta: "Learn to foil with videos by Devin Hauser: foil jibe, light wind starts, pump foiling and wingfoil racing. Every tutorial also as a written guide.",
    eyebrow: "Videos",
    heading: "LEARN TO FOIL WITH VIDEOS",
    lead: "Foil jibes, light wind starts, pump foiling, wingfoil racing: in these videos I show how it works, step by step. Every video comes with the steps written out, so you can read them again before your next session.",
    more: "New videos are published on my YouTube channel.",
    channel: "Visit the channel",
    sessions: "Sessions without commentary",
    sessionsText: "This is what foiling looks like from the board, without commentary. The videos open on YouTube.",
    guides: "Written guides",
    iqfoil: "What is iQFOiL?",
    home: "Home",
    crumb: "Breadcrumb",
  },
} satisfies Record<Lang, Record<string, string>>;

export function videosMetadata(lang: Lang): Metadata {
  return pageMetadata({ lang, path: "/videos", title: COPY[lang].title, description: COPY[lang].meta });
}

export default function VideosView({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  const channel = SOCIAL_PROFILES.find((href) => href.includes("youtube"));
  const cards = VIDEO_PAGES.map(({ slug, video, text }) => ({
    href: `/videos/${slug}`,
    video,
    title: text[lang].title,
    text: video.description[lang],
  }));

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdHtml(
            breadcrumbJsonLd([
              { name: c.home, path: localizedPath("/", lang) },
              { name: "Videos", path: localizedPath("/videos", lang) },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdHtml({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: c.title,
            itemListElement: cards.map(({ href, title }, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: title,
              url: absoluteUrl(localizedPath(href, lang)),
            })),
          }),
        }}
      />
      <div className="section-pad !pt-24 sm:!pt-28 md:!pt-40 lg:!pt-48 bg-white">
        <div className="mx-auto max-w-content">
          <nav aria-label={c.crumb} className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-widest2 text-graphite/70">
              <li>
                <Link href={localizedPath("/", lang)} className="hover:text-ink">
                  {c.home}
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-ink">Videos</li>
            </ol>
          </nav>
          <p className="eyebrow mb-5">{c.eyebrow}</p>
          <h1 className="max-w-4xl font-display text-4xl leading-[0.95] tracking-wide text-ink sm:text-5xl lg:text-6xl">
            {c.heading}
          </h1>
          <p className="mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-ink">{c.lead}</p>

          <ul className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map(({ href, video, title, text }) => (
              <li key={href} className="min-w-0">
                <Link href={localizedPath(href, lang)} className="group block">
                  <span className="relative block aspect-video overflow-hidden rounded-2xl bg-ink-soft">
                    <Image
                      src={video.poster.src}
                      alt=""
                      fill
                      unoptimized={video.poster.unoptimized}
                      sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                    <span className="absolute bottom-3 right-3 rounded bg-ink/85 px-2 py-1 font-mono text-xs tabular-nums text-white">
                      {video.duration}
                    </span>
                  </span>
                  <h2 className="mt-5 text-balance font-display text-2xl tracking-wide text-ink transition-colors group-hover:text-red">
                    {title}
                  </h2>
                  <p className="mt-2 text-pretty text-sm leading-relaxed text-graphite">{text}</p>
                </Link>
              </li>
            ))}
          </ul>

          <section className="mt-16 border-t border-hairline pt-10">
            <h2 className="font-display text-3xl tracking-wide text-ink">{c.sessions}</h2>
            <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-graphite">{c.sessionsText}</p>
            <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
              {SESSION_VIDEOS.map(({ id, duration, title }) => (
                <li key={id} className="border-b border-hairline">
                  <a
                    href={`https://www.youtube.com/watch?v=${id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-baseline justify-between gap-4 py-3 text-ink hover:text-red"
                  >
                    <span className="min-w-0">{title[lang]}</span>
                    <span className="shrink-0 font-mono text-xs tabular-nums text-graphite">{duration} ↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-16 border-t border-hairline pt-10">
            <h2 className="font-display text-3xl tracking-wide text-ink">{c.guides}</h2>
            <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
              {[
                { href: FOILING_PATH, label: FOILING_TEXT[lang].name },
                { href: WINDSURF_PATH, label: WINDSURF_TEXT[lang].name },
                { href: WINDFOIL_PATH, label: WINDFOIL_TEXT[lang].name },
                { href: WINGFOIL_PATH, label: WINGFOIL_TEXT[lang].name },
                { href: PUMPFOIL_PATH, label: PUMPFOIL_NAME[lang] },
                { href: PARAWING_PATH, label: PARAWING_TEXT[lang].name },
                { href: "/iqfoil", label: c.iqfoil },
                { href: GLOSSARY_PATH, label: GLOSSARY_TEXT[lang].name },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={localizedPath(href, lang)} className="text-ink underline underline-offset-4 hover:text-red">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {channel ? (
            <p className="mt-10 text-graphite">
              {c.more}{" "}
              <a
                href={channel}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink underline underline-offset-4 hover:text-red"
              >
                {c.channel} ↗
              </a>
            </p>
          ) : null}
        </div>
      </div>
    </main>
  );
}
