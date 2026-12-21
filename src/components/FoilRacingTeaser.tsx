import Image from "next/image";
import Link from "next/link";
import { localizedPath, type Lang } from "@/lib/i18n";

// Hinweis auf Devins Spiel Foil Racing 3D (seit 20.12.2026).
// Führt auf die eigene Seite /foil-racing; dort stehen die belegten Angaben
// und der Link auf foilracing3d.com. Bild: eigenes Bildschirmfoto aus dem
// Spiel, bewusst `unoptimized` (keine neue Vercel-Bildtransformation).
const COPY: Record<Lang, { eyebrow: string; heading: string; text: string; cta: string; alt: string; direct: string }> = {
  de: {
    eyebrow: "Mein Spiel",
    heading: "FOIL RACING 3D",
    text: "Ich habe ein Windsurf-Foil-Spiel gebaut. Fahre Regatten in Silvaplana, am Gardasee, vor Lanzarote und in Cádiz. Gratis im Browser.",
    cta: "Zum Spiel",
    direct: "Direkt spielen auf foilracing3d.com",
    alt: "Windsurfer mit rotem Segel auf dem Foil, Bild aus Foil Racing 3D",
  },
  en: {
    eyebrow: "My game",
    heading: "FOIL RACING 3D",
    text: "I built a windsurf foil game. Race in Silvaplana, on Lake Garda, off Lanzarote and in Cádiz. Free in your browser.",
    cta: "To the game",
    direct: "Play directly on foilracing3d.com",
    alt: "Windsurfer with a red sail on the foil, image from Foil Racing 3D",
  },
};

export default function FoilRacingTeaser({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  const href = localizedPath("/foil-racing", lang);
  return (
    <section className="border-b border-hairline bg-mist px-6 py-14 sm:px-10 lg:px-16">
      <div className="reveal mx-auto grid max-w-content items-center gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-12">
        <Link href={href} className="group block overflow-hidden rounded-sm" tabIndex={-1} aria-hidden="true">
          <Image
            src="/images/foil-racing/segel.jpg"
            alt={c.alt}
            width={900}
            height={600}
            unoptimized
            loading="lazy"
            className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </Link>
        <div className="min-w-0">
          <p className="eyebrow mb-3">{c.eyebrow}</p>
          <h2 className="font-display text-4xl leading-[0.95] tracking-wide text-ink sm:text-5xl">{c.heading}</h2>
          <p className="mt-4 max-w-xl leading-relaxed text-ink">{c.text}</p>
          <Link
            href={href}
            className="mt-6 inline-flex rounded-sm bg-red px-7 py-3.5 font-mono text-xs uppercase tracking-widest2 text-white transition-transform hover:-translate-y-0.5"
          >
            {c.cta}
          </Link>
          {/* Direkter Link auf das Spiel (21.12.2026, Adresse erreichbar geprüft). */}
          <p className="mt-4 text-sm text-graphite">
            <a
              href="https://foilracing3d.com/"
              target="_blank"
              rel="noopener"
              className="underline decoration-black/20 underline-offset-4 transition-colors hover:text-red"
            >
              {c.direct}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
