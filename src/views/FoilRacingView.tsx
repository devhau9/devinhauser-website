import Image from "next/image";
import Link from "next/link";
import { localizedPath, type Lang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl, breadcrumbJsonLd, jsonLdHtml } from "@/lib/site";

// Foil Racing 3D: Devins eigenes Windsurf-Foil-Spiel im Browser.
//
// BELEGT (geprüft 20.12.2026 auf foilracing3d.com):
// - Adresse foilracing3d.com antwortet (HTTP 200). Die frühere Adresse
//   foil-racing-3d.onrender.com ist hier ersetzt.
// - Startmenü: Reviere Silvaplana, Garda, Lanzarote, Cádiz; Modi Course Race,
//   Slalom, Classic Slalom; Multiplayer, Leaderboard; Sprachen EN/DE/FR/IT/ES.
// - Deutsche Spielseite (windsurf-spiel.html) und Multiplayer-Menü: privater
//   Raum mit Code für bis zu 12 Fahrer; öffentliche Rennen Samstag und Sonntag
//   19–22 Uhr Schweizer Zeit, bis zu 50 Fahrer.
//
// BILDER: eigene Bildschirmfotos aus dem Spiel (20.12.2026), zugeschnitten.
// Bewusst `unoptimized`: fertige, kleine JPGs (90–150 KB) und keine neuen
// Vercel-Bildtransformationen, solange das Kontingent knapp ist.
// Das Foto vom Silvaplanersee ist das bestehende Galeriebild mit Credit
// «© Sailing Energy» (licensed-use, siehe content/albums/silvaplana-2025.json).
//
// BEWUSST NICHT im Text: Spielerzahlen, Bewertungen, Downloads. Nichts davon
// ist belegt.

const path = "/foil-racing";
const GAME_URL = "https://foilracing3d.com/";
const GUIDE_URL: Record<Lang, string> = {
  de: "https://foilracing3d.com/windsurf-spiel.html",
  en: "https://foilracing3d.com/how-to-play.html",
};

const HERO = { src: "/images/foil-racing/startbild.jpg", width: 900, height: 600 };
const SHOTS = [
  { src: "/images/foil-racing/segel.jpg", width: 900, height: 600, key: "start" },
  { src: "/images/foil-racing/rennen.jpg", width: 1200, height: 800, key: "race" },
] as const;
const PHOTO = { src: "/media/silvaplana-2025/2025-08-19_silvaplana_iqfoil_001.jpg", width: 2000, height: 1333 };

/** Vom Spiel zum echten Foilen. */
const REAL_PATHS = ["/iqfoil", "/windfoil", "/wingfoil", "/pumpfoil", "/videos"] as const;

type Copy = {
  title: string;
  description: string;
  eyebrow: string;
  lead: string;
  play: string;
  guide: string;
  newTab: string;
  heroAlt: string;
  facts: { label: string; value: string }[];
  shotsHeading: string;
  shots: Record<(typeof SHOTS)[number]["key"], { alt: string; caption: string }>;
  photoAlt: string;
  photoCaption: string;
  photoCredit: string;
  stepsHeading: string;
  steps: string[];
  realHeading: string;
  realText: string;
  realLinks: Record<(typeof REAL_PATHS)[number], string>;
};

const copy: Record<Lang, Copy> = {
  de: {
    title: "Foil Racing 3D: Gratis Windsurf-Spiel",
    description:
      "Foil Racing 3D ist mein Windsurf-Foil-Spiel. Fahre Regatten in Silvaplana, am Gardasee, vor Lanzarote und in Cádiz. Gratis im Browser, ohne Download.",
    eyebrow: "Mein Spiel",
    lead: "Ich habe ein Windsurf-Foil-Spiel gebaut. Du startest auf die Sekunde, liest den Wind und fährst Wenden und Halsen um die Bojen, allein oder gegen andere. Gratis im Browser, auf Handy und Laptop, ohne Download.",
    play: "Jetzt spielen",
    guide: "So funktioniert es",
    newTab: "öffnet in neuem Tab",
    heroAlt: "Windsurfer mit rotem Segel auf dem Foil vor grünen Bergen, Bild aus Foil Racing 3D",
    facts: [
      { label: "Reviere", value: "Silvaplana, Gardasee, Lanzarote, Cádiz" },
      { label: "Modi", value: "Course Race, Slalom, Classic Slalom" },
      { label: "Mehrspieler", value: "Privater Raum mit Code bis 12 Fahrer. Öffentliche Rennen Sa und So, 19–22 Uhr" },
      { label: "Kosten", value: "Gratis, ohne Anmeldung" },
    ],
    shotsHeading: "Aus dem Spiel",
    shots: {
      start: {
        alt: "Windsurfer auf dem Foil, im Hintergrund Startschiff und Bojen, Bild aus Foil Racing 3D",
        caption: "Kurz vor dem Start.",
      },
      race: {
        alt: "Rennansicht in Foil Racing 3D mit Countdown, Windanzeige, Bahnkarte und Geschwindigkeit",
        caption: "Im Rennen: Countdown, Wind und Bahnkarte.",
      },
    },
    photoAlt: "Zwei iQFOiL-Fahrer foilen nebeneinander vor der Bergkulisse am Silvaplanersee",
    photoCaption: "Das Original: iQFOiL am Silvaplanersee.",
    photoCredit: "Foto © Sailing Energy",
    stepsHeading: "So startest du",
    steps: [
      "Öffne foilracing3d.com. Auf dem Handy hast du im Querformat mehr Platz.",
      "Wähle ein Revier und einen Modus.",
      "Pumpe, bis du auf dem Foil bist, und kreuze die Startlinie erst nach dem Countdown.",
    ],
    realHeading: "Lieber echt auf dem Wasser?",
    realText: "Das Spiel baut auf dem auf, was ich aus Training und Regatten kenne. So geht es in echt:",
    realLinks: {
      "/iqfoil": "Was ist iQFOiL?",
      "/windfoil": "Windfoil lernen",
      "/wingfoil": "Wingfoil lernen",
      "/pumpfoil": "Pumpfoil lernen",
      "/videos": "Foil-Videos",
    },
  },
  en: {
    title: "Foil Racing 3D: Free Windsurf Game",
    description:
      "Foil Racing 3D is my windsurf foil game. Race in Silvaplana, on Lake Garda, off Lanzarote and in Cádiz. Free in your browser, no download.",
    eyebrow: "My game",
    lead: "I built a windsurf foil game. Time your start, read the wind, then tack and jibe around the marks, alone or against others. Free in your browser, on phone and laptop, no download.",
    play: "Play now",
    guide: "How to play",
    newTab: "opens in a new tab",
    heroAlt: "Windsurfer with a red sail on the foil in front of green mountains, image from Foil Racing 3D",
    facts: [
      { label: "Venues", value: "Silvaplana, Lake Garda, Lanzarote, Cádiz" },
      { label: "Modes", value: "Course Race, Slalom, Classic Slalom" },
      { label: "Multiplayer", value: "Private room with a code, up to 12 riders. Public races Sat and Sun, 19:00–22:00 Swiss time" },
      { label: "Price", value: "Free, no sign-up" },
    ],
    shotsHeading: "In the game",
    shots: {
      start: {
        alt: "Windsurfer on the foil with the committee boat and marks behind, image from Foil Racing 3D",
        caption: "Just before the start.",
      },
      race: {
        alt: "Race view in Foil Racing 3D with countdown, wind display, course map and speed",
        caption: "Racing: countdown, wind and course map.",
      },
    },
    photoAlt: "Two iQFOiL sailors foiling side by side against the mountains at Lake Silvaplana",
    photoCaption: "The real thing: iQFOiL at Lake Silvaplana.",
    photoCredit: "Photo © Sailing Energy",
    stepsHeading: "How to start",
    steps: [
      "Open foilracing3d.com. On a phone, turn it to landscape for more room.",
      "Choose a venue and a mode.",
      "Pump until you are up on the foil, and only cross the start line after the countdown.",
    ],
    realHeading: "Rather be on the water?",
    realText: "The game is built on what I know from training and racing. Here is the real thing:",
    realLinks: {
      "/iqfoil": "What is iQFOiL?",
      "/windfoil": "How to windfoil",
      "/wingfoil": "How to wingfoil",
      "/pumpfoil": "Learn to pump foil",
      "/videos": "Foil videos",
    },
  },
};

export function foilRacingMetadata(lang: Lang) {
  const { title, description, heroAlt } = copy[lang];
  return pageMetadata({ lang, path, title, description, image: HERO.src, imageAlt: heroAlt });
}

const buttonBase =
  "inline-flex items-center justify-center rounded-sm px-7 py-3.5 text-center font-mono text-xs uppercase tracking-widest2 transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red";

export default function FoilRacingView({ lang }: { lang: Lang }) {
  const t = copy[lang];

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
    inLanguage: ["en", "de", "fr", "it", "es"],
    author: { "@id": `${absoluteUrl("/")}#person` },
  };

  const external = { target: "_blank", rel: "noopener noreferrer" } as const;

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(gameJsonLd) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdHtml(
            breadcrumbJsonLd([
              { name: lang === "de" ? "Startseite" : "Home", path: localizedPath("/", lang) },
              { name: "Foil Racing 3D", path: localizedPath("/foil-racing", lang) },
            ])
          ),
        }}
      />

      <section className="bg-ink px-6 pb-16 pt-28 text-paper sm:px-10 sm:pb-20 sm:pt-36 lg:px-16">
        <div className="mx-auto grid max-w-content items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="min-w-0">
            {/* Nicht `.eyebrow`: dessen Rot erreicht auf Schwarz zu wenig Kontrast. */}
            <p className="mb-5 font-mono text-xs uppercase tracking-widest2 text-red-soft">{t.eyebrow}</p>
            <h1 className="font-display text-5xl leading-[0.95] tracking-wide sm:text-7xl">FOIL RACING 3D</h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-paper/85">{t.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className={`${buttonBase} bg-red text-white`} href={GAME_URL} {...external} aria-label={`${t.play} (${t.newTab})`}>
                {t.play}
              </a>
              <a className={`${buttonBase} border border-paper/40 text-paper`} href={GUIDE_URL[lang]} {...external} aria-label={`${t.guide} (${t.newTab})`}>
                {t.guide}
              </a>
            </div>
          </div>
          <a href={GAME_URL} {...external} aria-label={`${t.play} (${t.newTab})`} className="group block overflow-hidden rounded-sm">
            <Image
              src={HERO.src}
              alt={t.heroAlt}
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

      <section className="section-pad bg-white" aria-labelledby="foil-racing-bilder">
        <div className="mx-auto max-w-content">
          <h2 id="foil-racing-bilder" className="font-display text-4xl leading-[0.95] tracking-wide text-ink sm:text-5xl">
            {t.shotsHeading.toUpperCase()}
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {SHOTS.map((shot) => (
              <figure key={shot.key} className="min-w-0">
                <Image
                  src={shot.src}
                  alt={t.shots[shot.key].alt}
                  width={shot.width}
                  height={shot.height}
                  unoptimized
                  loading="lazy"
                  className="aspect-[3/2] w-full rounded-sm object-cover"
                />
                <figcaption className="mt-3 text-sm text-graphite">{t.shots[shot.key].caption}</figcaption>
              </figure>
            ))}
            <figure className="min-w-0">
              <Image
                src={PHOTO.src}
                alt={t.photoAlt}
                width={PHOTO.width}
                height={PHOTO.height}
                sizes="(max-width: 767px) 100vw, 400px"
                loading="lazy"
                className="aspect-[3/2] w-full rounded-sm object-cover"
              />
              <figcaption className="mt-3 text-sm text-graphite">
                {t.photoCaption} <span className="whitespace-nowrap">{t.photoCredit}</span>
              </figcaption>
            </figure>
          </div>

          <div className="mt-16 max-w-2xl border-t border-hairline pt-8">
            <h2 className="font-display text-3xl tracking-wide text-ink">{t.stepsHeading.toUpperCase()}</h2>
            <ol className="mt-5 list-decimal space-y-3 pl-5 leading-relaxed text-ink">
              {t.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <a className={`${buttonBase} mt-8 bg-red text-white`} href={GAME_URL} {...external} aria-label={`${t.play} (${t.newTab})`}>
              {t.play}
            </a>
          </div>

          <div className="mt-16 max-w-2xl border-t border-hairline pt-8">
            <h2 className="font-display text-3xl tracking-wide text-ink">{t.realHeading.toUpperCase()}</h2>
            <p className="mt-5 leading-relaxed text-ink">{t.realText}</p>
            <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
              {REAL_PATHS.map((href) => (
                <li key={href}>
                  <Link href={localizedPath(href, lang)} className="text-ink underline underline-offset-4 hover:text-red">
                    {t.realLinks[href]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
