import Image from "next/image";
import Link from "next/link";
import { GUIDE_AUTHOR } from "@/lib/guide-author";
import { SECTION_ID, localizedPath, sectionHref, type Lang } from "@/lib/i18n";
import { RESULTS_PATH } from "@/lib/results";
import { ATHLETE_PROFILES, CONTACT_EMAIL } from "@/lib/site";

const LINK = "text-ink underline underline-offset-4 hover:text-red";

/** Autorenangabe am Ende einer Lernseite, vor «Weiterlesen». */
export default function GuideAuthor({ lang, contact = true }: { lang: Lang; /** Aus, wo die Seite schon selbst um Hinweise bittet. */ contact?: boolean }) {
  const t = GUIDE_AUTHOR[lang];

  return (
    <section className="mt-16 border-t border-hairline pt-12">
      <h2 className="font-display text-3xl tracking-wide text-ink sm:text-4xl">{t.heading}</h2>
      <div className="mt-6 flex max-w-2xl flex-col gap-5 sm:flex-row sm:gap-6">
        <Image
          src="/images/guides/devin-hauser-portrait.webp"
          alt=""
          width={240}
          height={240}
          unoptimized
          className="h-24 w-24 shrink-0 rounded-2xl"
        />
        <div className="min-w-0 leading-relaxed text-graphite">
          <p className="text-pretty">{t.text}</p>
          {contact ? (
            <p className="mt-3 text-pretty">
              {t.sources}{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className={LINK}>
                {t.contact}
              </a>
              .
            </p>
          ) : null}
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href={localizedPath(RESULTS_PATH, lang)} className={LINK}>
                {t.results}
              </Link>
            </li>
            <li>
              <Link href={sectionHref(lang, SECTION_ID.about)} className={LINK}>
                {t.about}
              </Link>
            </li>
            <li>
              <a href={ATHLETE_PROFILES[0]} target="_blank" rel="noopener noreferrer" className={LINK}>
                {t.profile}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
