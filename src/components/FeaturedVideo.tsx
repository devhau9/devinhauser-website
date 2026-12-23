import YouTubeFacade from "@/components/YouTubeFacade";
import { SECTION_ID, type Lang } from "@/lib/i18n";
import { jsonLdHtml, videoJsonLd } from "@/lib/site";
import { VIDEO_FOIL_FLIES } from "@/lib/videos";

// Hauptvideo der Startseite (seit 31.10.2026; ersetzt am 13.11.2026).
//
// Titel, Dauer, Datum, Vorschaubild und deren Belege: src/lib/videos.ts.
//
// Das frühere Video (Parawing Urnersee, qtws3inEID0) ist damit nicht mehr auf
// der Startseite; sein Poster /images/video/parawing-urnersee-2026.jpg bleibt
// bewusst im Repo.
//
// BEWUSST NICHT im Text: Ausrüstung, Geschwindigkeit, Aufrufzahlen. Nichts
// davon ist für dieses Video belegt.
const VIDEO = VIDEO_FOIL_FLIES;

const COPY: Record<Lang, { eyebrow: string; heading: string; lead: string }> = {
  de: {
    eyebrow: "Video",
    heading: "WIE FLIEGT EIN FOILBOARD?",
    lead: "Warum hebt mein Windsurf-Board über dem Wasser ab? In diesem Video nehme ich das Wasser kurz weg: Mast, Frontflügel, Stabilisator, der Moment des Abhebens und eine ganze Halse, Schritt für Schritt.",
  },
  en: {
    eyebrow: "Video",
    heading: "HOW DOES A FOIL BOARD FLY?",
    lead: "Why does my windsurf board lift off the water? In this video I take the water away for a moment: mast, front wing, stabilizer, the moment of takeoff and one full jibe, step by step.",
  },
};

export default function FeaturedVideo({ lang }: { lang: Lang }) {
  const c = COPY[lang];

  return (
    <section id={SECTION_ID.video} className="section-pad bg-ink text-paper">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(videoJsonLd(VIDEO, lang)) }} />
      <div className="reveal mx-auto grid max-w-content gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:items-end lg:gap-16">
        <div className="min-w-0">
          {/* Nicht `.eyebrow`: dessen Rot (#E10600) erreicht auf Schwarz nur 3,9:1.
              Das hellere Rot der Palette kommt auf 5,4:1. */}
          <p className="mb-5 font-mono text-xs uppercase tracking-widest2 text-red-soft">{c.eyebrow}</p>
          <h2 className="text-balance font-display text-4xl leading-[0.95] tracking-wide sm:text-5xl">
            {c.heading}
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-paper/80">{c.lead}</p>
        </div>
        <YouTubeFacade
          lang={lang}
          videoId={VIDEO.id}
          title={VIDEO.title}
          poster={VIDEO.poster}
          duration={VIDEO.duration}
        />
      </div>
    </section>
  );
}
