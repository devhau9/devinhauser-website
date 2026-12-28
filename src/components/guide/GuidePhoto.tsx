import Image from "next/image";
import type { GuidePhotoData } from "@/lib/guide";
import type { Lang } from "@/lib/i18n";

/**
 * Foto auf einer Lernseite, immer mit sichtbarem Fotocredit.
 *
 * Bewusst `unoptimized`: Die Datei ist fertig verkleinert und zählt so nicht
 * zum Bildkontingent. Bewusst ohne ImageObject, Bild-Sitemap und Vorschaubild:
 * Die Fotos sind nur für diese Website freigegeben (docs/media-library.md).
 */
export default function GuidePhoto({
  lang,
  photo,
  className = "mt-10 max-w-2xl",
}: {
  lang: Lang;
  photo: GuidePhotoData;
  className?: string;
}) {
  return (
    <figure className={className}>
      <Image
        src={photo.src}
        alt={photo.alt[lang]}
        width={photo.width}
        height={photo.height}
        unoptimized
        className="h-auto w-full rounded-2xl"
      />
      <figcaption className="mt-3 text-sm leading-relaxed text-graphite">
        {photo.caption[lang]} <span className="whitespace-nowrap text-graphite/70">{photo.credit}</span>
      </figcaption>
    </figure>
  );
}
