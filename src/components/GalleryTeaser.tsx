import Image from "next/image";
import Link from "next/link";
import { albumPlace, albumSport } from "@/lib/album-place";
import { getListedAlbums, localized } from "@/lib/albums";
import { SECTION_ID, formatDate, localizedPath, type Lang } from "@/lib/i18n";

/**
 * Galerie-Einstieg auf der Startseite.
 *
 * ═════════════════════════════════════════════════════════════════════════════
 * WAS DIESE SEKTION IST — UND WAS SIE AUSDRUECKLICH NICHT IST
 * ═════════════════════════════════════════════════════════════════════════════
 * Sie ist der zweite Teil der am 21.08.2026 verlangten Trennung: Social Media
 * fuehrt die Kanaele, die Galerie fuehrt die Bilder. Beides stand vorher unter
 * einer Ueberschrift und war fuer Besucher nicht auseinanderzuhalten.
 *
 * Sie ist KEIN zweites Galeriesystem. Diese Sektion liest dieselbe Media
 * Library (`content/albums/*.json`) wie /media und zeigt nur eine Vorschau;
 * jede Bildseite, jedes Rechtemodell und jede Download-Entscheidung bleibt an
 * genau einer Stelle — in `src/lib/albums.ts`.
 *
 * Sie ist KEINE oeffentliche Pressebild-Datenbank. Das steht hier nicht als
 * juristische Fussnote, sondern als erster sichtbarer Satz unter dem Titel:
 * Wer eine Galerie sieht, nimmt sonst an, die Bilder seien zur freien
 * Verwendung gedacht. `public_download = NO` gilt fuer den gesamten aktuellen
 * Bestand (Rechte-Manifest V1.1) — technisch erzwungen durch `canDownload()`,
 * das ohne `rights === "own"` UND `downloadAllowed === true` niemals `true`
 * zurueckgibt.
 *
 * LEERZUSTAND: Solange kein freigegebenes Album existiert, sagt die Sektion
 * genau das — sie taeuscht keine gefuellte Galerie vor und verschwindet auch
 * nicht spurlos, denn „Galerie" ist ein fester Navigationspunkt.
 */

const COPY: Record<
  Lang,
  {
    eyebrow: string;
    heading: string;
    lead: string;
    leadSecond: string;
    rights: string;
    cta: string;
    emptyTitle: string;
    emptyText: string;
    reviewBadge: string;
    photoCount: (count: number) => string;
    coverAlt: (title: string) => string;
  }
> = {
  de: {
    eyebrow: "Momente",
    heading: "GALERIE",
    lead: "Bilder von iQFOiL-Regatten und Wingfoil-Events, von Silvaplana bis Lanzarote.",
    leadSecond:
      "Jedes Album gehört zu einem Event, mit Ort, Datum und Credit.",
    rights:
      "Die Bilder sind zum Anschauen da, nicht zum freien Herunterladen. Wo die Urheberschaft belegt ist, steht der Name beim Bild. Für eine Nutzung bitte kurz anfragen.",
    cta: "Zur Galerie",
    emptyTitle: "Die ersten Alben entstehen gerade",
    emptyText:
      "Sobald das erste Album freigegeben ist, erscheint es hier und in der Galerie. Wer mit mir auf dem Wasser war und Bilder sucht, meldet sich am besten direkt.",
    reviewBadge: "Review",
    photoCount: (count) => (count === 1 ? "1 Bild" : `${count} Bilder`),
    coverAlt: (title) => `${title} — Titelbild des Albums`,
  },
  en: {
    eyebrow: "Moments",
    heading: "GALLERY",
    lead: "Photos from iQFOiL regattas and wingfoil events, from Silvaplana to Lanzarote.",
    leadSecond:
      "Each album belongs to one event, with place, date and credit.",
    rights:
      "The photos are for viewing, not for free download. Where authorship is documented, the name is next to the image. If you want to use one, please ask first.",
    cta: "Open the gallery",
    emptyTitle: "The first albums are being prepared",
    emptyText:
      "As soon as the first album is cleared it will appear here and in the gallery. If you were on the water with me and are looking for photos, just get in touch.",
    reviewBadge: "Review",
    photoCount: (count) => (count === 1 ? "1 photo" : `${count} photos`),
    coverAlt: (title) => `${title} — album cover image`,
  },
};

export default function GalleryTeaser({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  // Ohne Vorschauschalter identisch mit `getPublicAlbums()`.
  const albums = getListedAlbums().slice(0, 3);

  return (
    <section
      id={SECTION_ID.gallery}
      className="section-pad border-t border-hairline bg-white"
    >
      <div className="mx-auto max-w-content">
        <p className="eyebrow mb-5">{c.eyebrow}</p>
        <h2 className="font-display text-4xl leading-[0.95] tracking-wide text-ink sm:text-5xl">
          {c.heading}
        </h2>
        <p className="mt-6 max-w-xl leading-relaxed text-graphite">{c.lead}</p>
        <p className="mt-3 max-w-xl text-balance leading-relaxed text-graphite">
          {c.leadSecond}
        </p>

        {albums.length > 0 ? (
          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {albums.map((album) => (
              <li key={album.slug} className="min-w-0">
                <Link
                  href={localizedPath(`/media/${album.slug}`, lang)}
                  className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-mist">
                    <Image
                      src={album.coverImage}
                      alt={c.coverAlt(localized(album.title, lang))}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </div>
                  <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-display text-2xl tracking-wide text-ink">
                      {localized(album.title, lang)}
                    </h3>
                    {album.noindex ? (
                      <span className="rounded-sm border border-ink/20 px-2 py-0.5 font-mono text-[11px] uppercase tracking-widest2 text-graphite">
                        {c.reviewBadge}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-2 font-mono text-xs uppercase tracking-widest2 text-graphite/70">
                    {formatDate(album.date, lang)} · {albumPlace(album.location, lang)} · {albumSport(album.sport)}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-graphite">
                    {c.photoCount(album.images.length)}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="card-surface mt-12 p-8 sm:p-10">
            <p className="font-mono text-xs uppercase tracking-widest2 text-graphite/70">
              {c.emptyTitle}
            </p>
            <p className="mt-4 max-w-lg leading-relaxed text-ink">{c.emptyText}</p>
          </div>
        )}

        <div className="mt-10 flex flex-col items-start gap-6 border-t border-hairline pt-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-2xl text-balance text-sm leading-relaxed text-graphite">
            {c.rights}
          </p>
          <Link
            href={localizedPath("/media", lang)}
            className="shrink-0 rounded-sm border border-ink px-7 py-3.5 text-center font-mono text-xs uppercase tracking-widest2 text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            {c.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}
