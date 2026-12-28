import Link from "next/link";
import Hero from "@/components/Hero";
import About from "@/components/About";
import SportGoals from "@/components/SportGoals";
import Goals from "@/components/Goals";
import Highlights from "@/components/Highlights";
import SocialMedia from "@/components/SocialMedia";
import GalleryTeaser from "@/components/GalleryTeaser";
import Sponsoring from "@/components/Sponsoring";
import Partners from "@/components/Partners";
import Contact from "@/components/Contact";
// Die Newsletter-Ankündigung («Coming soon», ohne Formular) ist seit
// 31.10.2026 entfernt: Es gibt keinen Newsletter, und eine Ankündigung ohne
// Termin versprach etwas, das niemand einlösen musste.
import FeaturedVideo from "@/components/FeaturedVideo";
import FoilRacingTeaser from "@/components/FoilRacingTeaser";
import { SITE_URL, CONTENT_UPDATED, isoDateTime, jsonLdHtml, personRef } from "@/lib/site";
import { localizedPath, type Lang } from "@/lib/i18n";
import { brandText } from "@/components/BrandText";

const BRIDGE: Record<
  Lang,
  { eyebrow: string; text: string; cta: string }
> = {
  de: {
    eyebrow: "Was ist iQFOiL?",
    text: "iQFOiL ist die olympische Windsurfklasse. Gefahren wird mit einem Board, einem Segel und einem Foil. Das Foil funktioniert unter Wasser ähnlich wie der Flügel eines Flugzeugs: Mit genügend Geschwindigkeit hebt es das Board aus dem Wasser.",
    cta: "Mehr über iQFOiL",
  },
  en: {
    eyebrow: "What is iQFOiL?",
    text: "iQFOiL is the Olympic windsurfing class. Athletes race with a board, a sail and a hydrofoil. The foil works underwater in a similar way to an aircraft wing: once enough speed is generated, it lifts the board above the water.",
    cta: "Learn more about iQFOiL",
  },
};

/**
 * Startseite — identischer Aufbau in beiden Sprachen.
 *
 * Die Reihenfolge der Sektionen ist die Positionierung: Sport zuerst (Hero,
 * Über mich, Disziplinen, Olympia, Ergebnisse), dann die Medienkompetenz
 * (Social Media), dann die Bilder (Galerie), dann die Zusammenarbeit
 * (Partnerschaft, Partner, Kontakt).
 *
 * SOCIAL MEDIA UND GALERIE STEHEN BEWUSST DIREKT NEBENEINANDER. Sie waren
 * vorher dieselbe Sektion; sie jetzt an zwei entfernte Stellen der Seite zu
 * legen, würde die Trennung zwar erfüllen, aber niemandem erklären. Direkt
 * hintereinander ist der Unterschied auf einen Blick sichtbar: hier die
 * laufenden Kanäle, dort die kuratierten Alben.
 */
/**
 * Letzte inhaltliche Änderung der Startseite (zuletzt 28.12.2026: Links auf /windsurfing und /windfoil, 25.12.2026: Link auf /resultate; davor Texte, Foil Racing 3D, Partner werden, Video,
 * ohne Newsletter). Getrennt von CONTENT_UPDATED (Veröffentlichung) und von
 * IQFOIL_UPDATED (letzte Änderung der iQFOiL-Seite).
 */
const HOME_UPDATED = "2026-12-28";

export default function HomeView({ lang }: { lang: Lang }) {
  const b = BRIDGE[lang];
  const home = `${SITE_URL}${localizedPath("/", lang)}`;

  // ProfilePage markiert die Startseite als die Seite ÜBER diese Person — das
  // ist genau die Beziehung, die bei einer Namenssuche zählt. Die Person selbst
  // ist im Layout als eigene Entität mit @id definiert; hier stehen nur dieselbe
  // @id, Name und Adresse (Google verlangt bei ProfilePage den Namen).
  const profilePageJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${home}#profilepage`,
    url: home,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntity: personRef(lang),
    dateCreated: isoDateTime(CONTENT_UPDATED),
    dateModified: isoDateTime(HOME_UPDATED),
    inLanguage: lang,
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdHtml(profilePageJsonLd) }}
      />
      <Hero lang={lang} />
      <About lang={lang} />
      <SportGoals lang={lang} />

      {/* Brücke von der Athletenseite in die Erklärseite. Bewusst genau EIN
          klarer Einstieg statt Keyword-Links im Fliesstext: Wer auf der
          Startseite „iQFOiL" liest und nicht weiss, was das ist, bekommt hier
          die Antwort — und Suchmaschinen bekommen einen sauberen internen Link
          auf die einzige informationsgetriebene Seite der Site. */}
      <section className="border-b border-hairline bg-mist px-6 py-14 sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-content flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="eyebrow mb-3">{brandText(b.eyebrow)}</p>
            <p className="max-w-xl leading-relaxed text-ink">{b.text}</p>
          </div>
          <Link
            href={localizedPath("/iqfoil", lang)}
            className="shrink-0 rounded-sm bg-red px-7 py-3.5 text-center font-mono text-xs uppercase tracking-widest2 text-white transition-transform hover:-translate-y-0.5"
          >
            {brandText(b.cta)}
          </Link>
        </div>
      </section>

      <Goals lang={lang} />
      <Highlights lang={lang} />
      <SocialMedia lang={lang} />
      <FeaturedVideo lang={lang} />
      <FoilRacingTeaser lang={lang} />
      <GalleryTeaser lang={lang} />
      <Sponsoring lang={lang} />
      <Partners lang={lang} />
      <Contact lang={lang} />
    </main>
  );
}
