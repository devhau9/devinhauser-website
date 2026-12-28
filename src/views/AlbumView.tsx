import Link from "next/link";
import AlbumGallery from "@/components/AlbumGallery";
import { albumPlace, albumSport } from "@/lib/album-place";
import {
  albumAuthorJsonLd,
  albumHasDownloads,
  canDownload,
  displayCredit,
  downloadHref,
  albumHasMixedCredits,
  getListedAlbums,
  imageCredit,
  localized,
  rightsClassesInAlbum,
  rightsNotice,
} from "@/lib/albums";
import { ALBUM_REPORTS, ALBUM_REPORT_LABELS } from "@/lib/album-reports";
import type { Album } from "@/lib/album-types";
import {
  SECTION_ID,
  UI,
  formatDate,
  localizedPath,
  sectionHref,
  type Lang,
} from "@/lib/i18n";
import {
  SHARE_FALLBACK_IMAGE,
  absoluteUrl,
  breadcrumbJsonLd,
  jsonLdHtml,
} from "@/lib/site";
import { metaDescription } from "@/lib/meta-description";
import { pageMetadata } from "@/lib/metadata";
import { NOT_A_REGATTA, RESULTS_PATH } from "@/lib/results";
import { SILVAPLANA_PATH, SILVAPLANA_TEXT } from "@/lib/silvaplana";
import { WINGFOIL_PATH, WINGFOIL_TEXT } from "@/lib/wingfoil";
import type { Metadata } from "next";

const COPY: Record<
  Lang,
  {
    home: string;
    gallery: string;
    noDownload: string;
    outro: string;
    outroForeign: string;
    reviewNotice: string;
    more: string;
    iqfoil: string;
    results: string;
    allAlbums: string;
    aboutCta: string;
    workCta: string;
  }
> = {
  de: {
    home: "Startseite",
    gallery: "Galerie",
    noDownload: "Für dieses Album wird kein Download angeboten",
    outro:
      "Ich bin Devin Hauser, iQFOiL- und Wingfoil-Racer aus der Schweiz. Fotos und Videos mache ich grösstenteils selbst — rund um Wettkämpfe und Training.",
    outroForeign:
      "Ich bin Devin Hauser, iQFOiL- und Wingfoil-Racer aus der Schweiz. Die Aufnahmen in diesem Album sind nicht von mir — wer fotografiert hat, steht oben beim Album.",
    reviewNotice:
      "Review-Ansicht: Dieses Album ist noch nicht freigegeben. Es wird nicht indexiert und steht nicht in der Sitemap.",
    more: "Mehr dazu",
    iqfoil: "Was ist iQFOiL?",
    results: "Meine Resultate",
    allAlbums: "Alle Alben",
    aboutCta: "Über mich",
    workCta: "Zusammenarbeiten",
  },
  en: {
    home: "Home",
    gallery: "Gallery",
    noDownload: "Download not available for this album",
    outro:
      "I'm Devin Hauser, a Swiss iQFOiL and Wingfoil racing athlete. I shoot photo and video myself, mostly around racing and training.",
    outroForeign:
      "I'm Devin Hauser, a Swiss iQFOiL and Wingfoil racing athlete. The photos in this album are not mine — the photographer is credited above.",
    reviewNotice:
      "Review view: this album is not released yet. It is not indexed and is not in the sitemap.",
    more: "More to see",
    iqfoil: "What is iQFOiL?",
    results: "My results",
    allAlbums: "All albums",
    aboutCta: "About me",
    workCta: "Work with me",
  },
};

/**
 * Beschreibung für die Suchergebnisse: der Albumtext, auf 160 Zeichen gekürzt.
 * Bleibt danach nur ein kurzer Satz übrig (bei 5 Alben unter 100 Zeichen),
 * kommt dazu, was auf der Seite zu sehen ist. «bei», nicht «von»: Die Bilder
 * sind meist von anderen.
 */
function albumDescription(album: Album, lang: Lang): string {
  const text = metaDescription(localized(album.description, lang));
  if (text.length >= 110) return text;
  const count = album.images.length;
  const extra =
    lang === "de"
      ? `Galerie mit ${count} Bildern bei Devin Hauser, Schweizer Windsurfer.`
      : `Gallery of ${count} photos on the site of Swiss windsurfer Devin Hauser.`;
  const full = `${text} ${extra}`;
  return full.length <= 160 ? full : text;
}

/**
 * Metadaten eines Albums.
 *
 * SHARING-BILD IST EINE RECHTEENTSCHEIDUNG, NICHT NUR GESTALTUNG.
 * Wird ein Link geteilt, holen Plattformen wie WhatsApp, Slack, LinkedIn oder X
 * das Vorschaubild aktiv ab und legen eine eigene Kopie auf ihren Servern an.
 * Das ist Weiterverbreitung an Dritte — voellig unabhaengig davon, ob auf der
 * Seite ein Download-Knopf steht. Fuer fremdes Material (licensed-use /
 * restricted) waere genau das der Fall, den das Rechtemodell verhindern soll.
 * Deshalb: nur eigenes Material wird als Vorschaubild ausgeliefert, sonst das
 * eigene Standardbild.
 */
export function albumMetadata(album: Album, lang: Lang): Metadata {
  // Steht das Jahr schon im Albumnamen (bei allen Alben am 31.10.2026), bleibt
  // das Datum im Seitentitel weg: Es machte die Titel bis 80 Zeichen lang, und
  // Google schnitt sie ab. Auf der Albumseite selbst steht das Datum weiterhin.
  const name = localized(album.title, lang);
  const title = album.seoTitle
    ? localized(album.seoTitle, lang)
    : /\b(19|20)\d{2}\b/.test(name)
      ? name
      : `${name} — ${formatDate(album.date, lang)}`;
  const shareImage =
    album.rights === "own" ? album.coverImage : SHARE_FALLBACK_IMAGE;

  return pageMetadata({
    lang,
    path: `/media/${album.slug}`,
    title,
    description: albumDescription(album, lang),
    image: shareImage,
    imageAlt: localized(album.title, lang),
    type: "article",
    noindex: album.noindex === true,
  });
}

/**
 * Einzelnes Album.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * ALLE RECHTEENTSCHEIDUNGEN FALLEN HIER, AUF DEM SERVER
 * ─────────────────────────────────────────────────────────────────────────────
 * `canDownload()` entscheidet je Bild, ob ein Download angeboten wird;
 * `displayCredit()` entscheidet, welche Credit-Zeile ueberhaupt erscheinen
 * darf. Beides ist fertig berechnet, bevor die Galerie-Komponente im Browser
 * ueberhaupt existiert. Der Client bekommt Flags und fertige Textzeilen — er
 * kann eine Rechteentscheidung damit weder treffen noch umgehen.
 *
 * `ImageObject`-Markup mit `contentUrl` ist die ausdrueckliche Einladung an
 * Google Images, die Datei zu indexieren und in den Suchergebnissen selbst
 * auszuliefern. Fuer fremdes Material ist das das Gegenteil dessen, was das
 * Rechtemodell will. Deshalb bekommt nur eigenes Material die Bildliste.
 */
export default function AlbumView({ album, lang }: { album: Album; lang: Lang }) {
  const c = COPY[lang];
  const t = UI[lang];

  const downloadFlags = album.images.map((image) => canDownload(album, image));
  const downloadHrefs = album.images.map((image) => downloadHref(image));
  // Rechtebewusst: Fremdmaterial bekommt NIE die Archivzeile als Notnagel.
  const imageCredits = album.images.map((image) =>
    imageCredit(album, image, lang)
  );
  const anyDownloads = albumHasDownloads(album);
  const albumCredit = displayCredit(album.credit, lang);
  const report = ALBUM_REPORTS[album.slug];

  // Bildliste fuer Google Images nur, wenn JEDES Bild eigenes Material ist.
  // Ein einziges Fremdbild im Album genuegt, um die Liste wegzulassen.
  const listImages = rightsClassesInAlbum(album).every((r) => r === "own");

  // Urheber nur, wenn das Album ausdruecklich sagt, ob `photographer` eine
  // Person oder eine Organisation ist. Vorher stand hier fest "Person" — bei
  // "Sailing Energy" eine maschinenlesbare Falschangabe. Siehe
  // `albumAuthorJsonLd()`.
  const author = albumAuthorJsonLd(album);

  // Weiter zur Lernseite der Sportart und zu den Nachbaralben. Vorher war fast
  // jedes Album nur von der Galerie-Übersicht aus verlinkt.
  const albums = getListedAlbums();
  const position = albums.findIndex(({ slug }) => slug === album.slug);
  const neighbours = position < 0 ? [] : [albums[position - 1], albums[position + 1]].filter(Boolean);
  const related = [
    /wing/i.test(album.sport)
      ? { href: WINGFOIL_PATH, label: WINGFOIL_TEXT[lang].name }
      : { href: "/iqfoil", label: c.iqfoil },
    ...(album.slug.startsWith("silvaplana") ? [{ href: SILVAPLANA_PATH, label: SILVAPLANA_TEXT[lang].name }] : []),
    ...neighbours.map((other) => ({ href: `/media/${other.slug}`, label: localized(other.title, lang) })),
    ...(NOT_A_REGATTA.includes(album.slug) ? [] : [{ href: RESULTS_PATH, label: c.results }]),
    { href: "/media", label: c.allAlbums },
  ];

  const imageObjectsJsonLd = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: localized(album.title, lang),
    description: localized(album.description, lang),
    datePublished: album.date,
    inLanguage: lang,
    contentLocation: { "@type": "Place", name: albumPlace(album.location, lang) },
    ...(author ? { author } : {}),
    ...(listImages
      ? {
          image: album.images.slice(0, 12).map((image, index) => ({
            "@type": "ImageObject",
            contentUrl: absoluteUrl(image.src),
            caption: localized(image.caption ?? image.alt, lang),
            creditText: imageCredits[index] ?? undefined,
            width: image.width,
            height: image.height,
          })),
        }
      : {}),
  };

  return (
    <main className="section-pad !pt-24 sm:!pt-28 md:!pt-40 lg:!pt-48 bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdHtml(
            breadcrumbJsonLd([
              { name: c.home, path: localizedPath("/", lang) },
              { name: c.gallery, path: localizedPath("/media", lang) },
              {
                name: localized(album.title, lang),
                path: localizedPath(`/media/${album.slug}`, lang),
              },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdHtml(imageObjectsJsonLd) }}
      />

      <div className="mx-auto max-w-content">
        <nav aria-label={t.breadcrumbLabel} className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-widest2 text-graphite/70">
            <li>
              <Link href={localizedPath("/", lang)} className="-my-2 inline-flex min-h-[44px] items-center py-2 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red">
                {c.home}
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href={localizedPath("/media", lang)} className="-my-2 inline-flex min-h-[44px] items-center py-2 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red">
                {c.gallery}
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li className="text-ink">{localized(album.title, lang)}</li>
          </ol>
        </nav>

        {/* Ein `noindex`-Album ist ueber seine URL erreichbar, auch ohne dass
            es irgendwo verlinkt waere. Wer hier landet, soll sofort sehen,
            dass es sich um einen Review-Stand handelt und nicht um eine
            veroeffentlichte Seite. */}
        {album.noindex ? (
          <p className="mb-6 max-w-2xl border-l-2 border-ink/20 pl-5 font-mono text-xs uppercase leading-relaxed tracking-widest2 text-graphite">
            {c.reviewNotice}
          </p>
        ) : null}

        <h1 className="max-w-3xl font-display text-4xl leading-[0.95] tracking-wide text-ink max-[359px]:text-3xl sm:text-5xl">
          {localized(album.title, lang).toUpperCase()}
        </h1>
        <p className="mt-4 font-mono text-xs uppercase tracking-widest2 text-graphite/70">
          {formatDate(album.date, lang)} · {albumPlace(album.location, lang)} · {albumSport(album.sport)}
        </p>
        <p className="mt-6 max-w-xl leading-relaxed text-graphite">
          {localized(album.description, lang)}
        </p>

        <div className="card-surface mt-8 p-6 sm:p-7">
          <p className="font-mono text-xs uppercase tracking-widest2 text-graphite/70">
            {albumCredit}
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink">
            {rightsNotice(album, lang)}
          </p>
          {!anyDownloads ? (
            <p className="mt-3 font-mono text-[11px] uppercase tracking-widest2 text-graphite/60">
              {c.noDownload}
            </p>
          ) : null}
        </div>

        <AlbumGallery
          images={album.images}
          downloadFlags={downloadFlags}
          downloadHrefs={downloadHrefs}
          albumTitle={localized(album.title, lang)}
          imageCredits={imageCredits}
          showTileCredits={albumHasMixedCredits(album, lang)}
          lang={lang}
        />

        {report ? (
          <section aria-labelledby="regatta" className="mt-16 border-t border-hairline pt-10">
            <h2 id="regatta" className="font-display text-3xl tracking-wide text-ink">
              {ALBUM_REPORT_LABELS[lang].heading}
            </h2>
            <dl className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {report[lang].facts.map(([label, value]) => (
                <div key={label}>
                  <dt className="font-mono text-xs uppercase tracking-widest2 text-graphite/70">{label}</dt>
                  <dd className="mt-1 leading-relaxed text-ink">{value}</dd>
                </div>
              ))}
            </dl>
            {report[lang].text.map((paragraph) => (
              <p key={paragraph} className="mt-6 max-w-2xl leading-relaxed text-graphite">
                {paragraph}
              </p>
            ))}
            <h3 className="mt-8 font-body text-sm font-medium text-ink">{ALBUM_REPORT_LABELS[lang].sources}</h3>
            <ul className="mt-2 space-y-1 text-sm">
              {report.sources.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="inline-block py-1 text-graphite underline underline-offset-4 hover:text-red">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <div className="mt-16 border-t border-hairline pt-10">
          {/* „Fotos mache ich groesstenteils selbst" darf nicht unter einem
              Album stehen, das vollstaendig von einer Agentur oder einem
              fremden Fotografen stammt — das liest sich als Selbstzuschreibung
              genau dort, wo der Credit das Gegenteil sagt. `listImages` ist
              wahr, wenn JEDES Bild eigenes Material ist. */}
          <p className="max-w-xl leading-relaxed text-graphite">
            {listImages ? c.outro : c.outroForeign}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Link
              href={sectionHref(lang, SECTION_ID.about)}
              className="rounded-sm border border-hairline px-7 py-3.5 text-center font-mono text-xs uppercase tracking-widest2 text-ink transition-colors hover:bg-mist"
            >
              {c.aboutCta}
            </Link>
            <Link
              href={sectionHref(lang, SECTION_ID.contact)}
              className="rounded-sm bg-red px-7 py-3.5 text-center font-mono text-xs uppercase tracking-widest2 text-paper transition-transform hover:-translate-y-0.5"
            >
              {c.workCta}
            </Link>
          </div>
          <h2 className="mt-12 font-display text-2xl tracking-wide text-ink">{c.more}</h2>
          <ul className="mt-4 space-y-3">
            {related.map(({ href, label }) => (
              <li key={href}>
                <Link href={localizedPath(href, lang)} className="text-ink underline underline-offset-4 hover:text-red">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
