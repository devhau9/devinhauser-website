import Image from "next/image";
import Link from "next/link";
import { formatDate, localizedPath, type Lang } from "@/lib/i18n";
import { GARDA_PATH, GARDA_TEXT } from "@/lib/lake-garda";
import { pageMetadata } from "@/lib/metadata";
import {
  FOIL_RACING_PATH,
  FOIL_RACING_TEXT,
  FOIL_RACING_UPDATED,
  GAME_URL,
  VENUE_IDS,
  venueImage,
  venueUrl,
} from "@/lib/foil-racing";
import { SILVAPLANA_PATH, SILVAPLANA_TEXT } from "@/lib/silvaplana";
import { SITE_URL, absoluteUrl, breadcrumbJsonLd, isoDateTime, jsonLdHtml } from "@/lib/site";
import { WINDSURF_PATH, WINDSURF_TEXT } from "@/lib/windsurfing";

// Foil Racing 3D: Devins eigenes Windsurf-Foil-Spiel im Browser.
// Texte und Belege: src/lib/foil-racing.ts.
//
// BILDER: eigene Bildschirmfotos aus dem Spiel (20. und 21.12.2026),
// zugeschnitten. Bewusst `unoptimized`: fertige, kleine JPGs (30–150 KB) und
// keine neuen Vercel-Bildtransformationen, solange das Kontingent knapp ist.
// Das Foto vom Silvaplanersee ist das bestehende Galeriebild mit Credit
// «© Sailing Energy» (licensed-use, siehe content/albums/silvaplana-2025.json).

const GUIDE_URL: Record<Lang, string> = {
  de: `${GAME_URL}windsurf-spiel.html`,
  en: `${GAME_URL}how-to-play.html`,
};

const HERO = { src: "/images/foil-racing/startbild.jpg", width: 900, height: 600 };
const RACE_SHOT = { src: "/images/foil-racing/rennen.jpg", width: 1200, height: 800 };
const PHOTO = { src: "/media/silvaplana-2025/2025-08-19_silvaplana_iqfoil_001.jpg", width: 2000, height: 1333 };

const H2 = "font-display text-3xl tracking-wide text-ink sm:text-4xl";
const SECTION = "mt-16 border-t border-hairline pt-12";
const LINK = "text-ink underline underline-offset-4 hover:text-red";

type Copy = {
  eyebrow: string;
  play: string;
  guide: string;
  newTab: string;
  heroAlt: string;
  raceAlt: string;
  raceCaption: string;
  photoAlt: string;
  photoCaption: string;
  photoCredit: string;
  realHeading: string;
  realText: string;
  realLinks: { href: string; label: string }[];
};

const copy: Record<Lang, Copy> = {
  de: {
    eyebrow: "Mein Spiel",
    play: "Jetzt spielen",
    guide: "Anleitung zum Spiel",
    newTab: "öffnet in neuem Tab",
    heroAlt: "Windsurfer mit rotem Segel auf dem Foil vor grünen Bergen, Bild aus Foil Racing 3D",
    raceAlt: "Rennansicht in Foil Racing 3D mit Countdown, Windanzeige, Kurskarte und Geschwindigkeit",
    raceCaption: "Im Rennen: Countdown, Wind und Kurskarte.",
    photoAlt: "Zwei iQFOiL-Fahrer foilen nebeneinander vor der Bergkulisse am Silvaplanersee",
    photoCaption: "Das Original: iQFOiL am Silvaplanersee.",
    photoCredit: "Foto © Sailing Energy",
    realHeading: "Lieber echt auf dem Wasser?",
    realText: "Das Spiel baut auf dem auf, was ich aus Training und Regatten kenne. So geht es in echt:",
    realLinks: [
      { href: "/iqfoil", label: "Was ist iQFOiL? So läuft eine Regatta ab" },
      { href: SILVAPLANA_PATH, label: SILVAPLANA_TEXT.de.name },
      { href: GARDA_PATH, label: GARDA_TEXT.de.name },
      { href: "/videos/foil-jibe", label: "Foil-Halse lernen, mit Video" },
      { href: WINDSURF_PATH, label: WINDSURF_TEXT.de.name },
      { href: "/windfoil", label: "Windfoil lernen" },
      { href: "/wingfoil", label: "Wingfoil lernen" },
      { href: "/pumpfoil", label: "Pumpfoil lernen" },
      { href: "/videos", label: "Alle Foil-Videos" },
    ],
  },
  en: {
    eyebrow: "My game",
    play: "Play now",
    guide: "Game guide",
    newTab: "opens in a new tab",
    heroAlt: "Windsurfer with a red sail on the foil in front of green mountains, image from Foil Racing 3D",
    raceAlt: "Race view in Foil Racing 3D with countdown, wind display, course map and speed",
    raceCaption: "Racing: countdown, wind and course map.",
    photoAlt: "Two iQFOiL sailors foiling side by side against the mountains at Lake Silvaplana",
    photoCaption: "The real thing: iQFOiL at Lake Silvaplana.",
    photoCredit: "Photo © Sailing Energy",
    realHeading: "Rather be on the water?",
    realText: "The game is built on what I know from training and racing. Here is the real thing:",
    realLinks: [
      { href: "/iqfoil", label: "What is iQFOiL? How a regatta works" },
      { href: SILVAPLANA_PATH, label: SILVAPLANA_TEXT.en.name },
      { href: GARDA_PATH, label: GARDA_TEXT.en.name },
      { href: "/videos/foil-jibe", label: "How to foil jibe, with video" },
      { href: WINDSURF_PATH, label: WINDSURF_TEXT.en.name },
      { href: "/windfoil", label: "How to windfoil" },
      { href: "/wingfoil", label: "How to wingfoil" },
      { href: "/pumpfoil", label: "Learn to pump foil" },
      { href: "/videos", label: "All foil videos" },
    ],
  },
};

export function foilRacingMetadata(lang: Lang) {
  const { title, description } = FOIL_RACING_TEXT[lang];
  return pageMetadata({ lang, path: FOIL_RACING_PATH, title, description, image: HERO.src, imageAlt: copy[lang].heroAlt });
}

const buttonBase =
  "inline-flex items-center justify-center rounded-sm px-7 py-3.5 text-center font-mono text-xs uppercase tracking-widest2 transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red";

export default function FoilRacingView({ lang }: { lang: Lang }) {
  const c = copy[lang];
  const t = FOIL_RACING_TEXT[lang];

  // VideoGame: nur belegte Felder, keine Bewertungen oder Spielerzahlen.
  const gameJsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: "Foil Racing 3D",
    url: GAME_URL,
    description: t.description,
    image: absoluteUrl(HERO.src),
    gamePlatform: "Web browser",
    playMode: ["SinglePlayer", "MultiPlayer"],
    isAccessibleForFree: true,
    applicationCategory: "Game",
    operatingSystem: "Any (web browser)",
    genre: ["Windsurfing", "Racing"],
    inLanguage: "en",
    offers: { "@type": "Offer", price: "0", priceCurrency: "CHF" },
    dateModified: isoDateTime(FOIL_RACING_UPDATED),
    author: { "@id": `${SITE_URL}/#person` },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faq
      .filter((item) => item.structured)
      .map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };

  const external = { target: "_blank", rel: "noopener noreferrer" } as const;

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(gameJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(faqJsonLd) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdHtml(
            breadcrumbJsonLd([
              { name: lang === "de" ? "Startseite" : "Home", path: localizedPath("/", lang) },
              { name: "Foil Racing 3D", path: localizedPath(FOIL_RACING_PATH, lang) },
            ])
          ),
        }}
      />

      <section className="bg-ink px-6 pb-16 pt-28 text-paper sm:px-10 sm:pb-20 sm:pt-36 lg:px-16">
        <div className="mx-auto grid max-w-content items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="min-w-0">
            {/* Nicht `.eyebrow`: dessen Rot erreicht auf Schwarz zu wenig Kontrast. */}
            <p className="mb-5 font-mono text-xs uppercase tracking-widest2 text-red-soft">{c.eyebrow}</p>
            <h1 className="font-display text-5xl leading-[0.95] tracking-wide sm:text-7xl">
              FOIL RACING 3D
              <span className="mt-3 block text-2xl leading-tight text-paper/85 sm:text-3xl">{t.subtitle}</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-paper/85">{t.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className={`${buttonBase} bg-red text-white`} href={GAME_URL} {...external} aria-label={`${c.play} (${c.newTab})`}>
                {c.play}
              </a>
              <a className={`${buttonBase} border border-paper/40 text-paper`} href={GUIDE_URL[lang]} {...external} aria-label={`${c.guide} (${c.newTab})`}>
                {c.guide}
              </a>
            </div>
          </div>
          <a href={GAME_URL} {...external} aria-label={`${c.play} (${c.newTab})`} className="group block overflow-hidden rounded-sm">
            <Image
              src={HERO.src}
              alt={c.heroAlt}
              width={HERO.width}
              height={HERO.height}
              unoptimized
              priority
              className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </a>
        </div>
      </section>

      <section className="border-b border-hairline bg-mist px-6 py-12 sm:px-10 lg:px-16">
        <dl className="mx-auto grid max-w-content gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.facts.map((fact) => (
            <div key={fact.label} className="min-w-0">
              <dt className="eyebrow mb-2">{fact.label}</dt>
              <dd className="leading-relaxed text-ink">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section-pad bg-white">
        <div className="mx-auto max-w-content">
          <h2 className={H2}>{t.venuesHeading}</h2>
          <p className="mt-5 max-w-2xl text-pretty leading-relaxed text-graphite">{t.venuesIntro}</p>
          <ul className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {VENUE_IDS.map((id) => {
              const venue = t.venues[id];
              const image = venueImage(id);
              return (
                <li key={id} className="min-w-0">
                  <Image
                    src={image.src}
                    alt={venue.alt}
                    width={image.width}
                    height={image.height}
                    unoptimized
                    loading="lazy"
                    className="aspect-[3/2] w-full rounded-sm object-cover"
                  />
                  <h3 className="mt-4 font-display text-2xl tracking-wide text-ink">
                    {venue.name}, {venue.place}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-ink">{venue.wind}</p>
                  <p className="mt-2 text-pretty leading-relaxed text-graphite">{venue.text}</p>
                  <p className="mt-2">
                    <a href={venueUrl(id)} target="_blank" rel="noopener noreferrer" className="inline-block py-1 text-ink underline underline-offset-4 hover:text-red">
                      {venue.name} {t.venueLink}
                    </a>
                  </p>
                </li>
              );
            })}
          </ul>

          <div className={SECTION}>
            <h2 className={H2}>{t.stepsHeading}</h2>
            <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
              <ol className="min-w-0 space-y-6">
                {t.steps.map(([name, text], index) => (
                  <li key={name} className="flex gap-4">
                    <span aria-hidden className="font-display text-2xl leading-none text-red">
                      {index + 1}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-body text-base font-medium text-ink">{name}</h3>
                      <p className="mt-1 text-pretty leading-relaxed text-graphite">{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <figure className="min-w-0">
                <Image
                  src={RACE_SHOT.src}
                  alt={c.raceAlt}
                  width={RACE_SHOT.width}
                  height={RACE_SHOT.height}
                  unoptimized
                  loading="lazy"
                  className="aspect-[3/2] w-full rounded-sm object-cover"
                />
                <figcaption className="mt-3 text-sm text-graphite">{c.raceCaption}</figcaption>
              </figure>
            </div>
            <a className={`${buttonBase} mt-10 bg-red text-white`} href={GAME_URL} {...external} aria-label={`${c.play} (${c.newTab})`}>
              {c.play}
            </a>
          </div>

          <Terms heading={t.controlsHeading} items={t.controls} />
          <Terms heading={t.turnsHeading} items={t.turns} />
          <Terms heading={t.modesHeading} items={t.modes} />
          <Terms heading={t.faqHeading} items={t.faq.map(({ q, a }): [string, string] => [q, a])} />

          <div className={SECTION}>
            <h2 className={H2}>{c.realHeading}</h2>
            <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
              <div className="min-w-0">
                <p className="leading-relaxed text-ink">{c.realText}</p>
                <ul className="mt-5 space-y-3">
                  {c.realLinks.map(({ href, label }) => (
                    <li key={href}>
                      <Link href={localizedPath(href, lang)} className={LINK}>
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <figure className="min-w-0">
                <Image
                  src={PHOTO.src}
                  alt={c.photoAlt}
                  width={PHOTO.width}
                  height={PHOTO.height}
                  sizes="(max-width: 767px) 100vw, 400px"
                  loading="lazy"
                  className="aspect-[3/2] w-full rounded-sm object-cover"
                />
                <figcaption className="mt-3 text-sm text-graphite">
                  {c.photoCaption} <span className="whitespace-nowrap">{c.photoCredit}</span>
                </figcaption>
              </figure>
            </div>
          </div>

          <p className="mt-16 text-sm text-graphite">
            {t.updated} <time dateTime={FOIL_RACING_UPDATED}>{formatDate(FOIL_RACING_UPDATED, lang)}</time>
          </p>
        </div>
      </section>
    </main>
  );
}

/** Begriff und Erklärung, als Liste mit Trennlinien. */
function Terms({ heading, items }: { heading: string; items: [string, string][] }) {
  return (
    <div className={SECTION}>
      <h2 className={H2}>{heading}</h2>
      <dl className="mt-8 max-w-2xl divide-y divide-hairline border-y border-hairline">
        {items.map(([name, text]) => (
          <div key={name} className="py-5">
            <dt className="font-body text-base font-medium text-ink">{name}</dt>
            <dd className="mt-2 text-pretty leading-relaxed text-graphite">{text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
