import { shareImage } from "@/lib/share-images";
import { DEFAULT_OG_IMAGE, SITE_URL, absoluteUrl, breadcrumbJsonLd, isoDateTime, personRef } from "@/lib/site";
import { localizedPath, type Lang } from "@/lib/i18n";
import {
  PUMPFOIL_FAQ,
  PUMPFOIL_META,
  PUMPFOIL_NAME,
  PUMPFOIL_PATH,
  PUMPFOIL_PUBLISHED,
  PUMPFOIL_UPDATED,
  type FaqItem,
} from "@/lib/pumpfoil";

/**
 * Strukturierte Daten der Pumpfoil-Lernseite — genau drei Bloecke:
 *
 *   Article         Die Seite ist ein Ratgebertext von Devin (Autor und
 *                   Herausgeber = die Person-Entitaet aus dem Layout).
 *   BreadcrumbList  Startseite > Pumpfoil lernen, sprachrichtig.
 *   FAQPage         Nur die Fragen mit `structured: true` — wortgleich mit der
 *                   sichtbaren FAQ. Lerndauer und Lektionen bleiben draussen.
 *
 * BEWUSST NICHT: Course, CourseInstance, Event, LocalBusiness,
 * SportsActivityLocation, Offer, Product, Review, AggregateRating,
 * openingHours, priceRange. Stand 02.10.2026 existiert kein Angebot — Markup
 * dafuer wuerde Suchmaschinen etwas melden, das es nicht gibt. Der Regeltest
 * tests/pumpfoil.test.ts prueft genau das.
 */
export function pumpfoilJsonLd(lang: Lang): Record<string, unknown>[] {
  return guideJsonLd({
    lang,
    path: PUMPFOIL_PATH,
    ...PUMPFOIL_META[lang],
    name: PUMPFOIL_NAME[lang],
    published: PUMPFOIL_PUBLISHED,
    updated: PUMPFOIL_UPDATED,
    about: [lang === "de" ? "Pumpfoil" : "Pump foiling", "Hydrofoiling"],
    faq: PUMPFOIL_FAQ[lang],
  });
}

type GuideArgs = {
  lang: Lang;
  path: string;
  title: string;
  description: string;
  /** Übergeordnete Seite in der Brotkrume, falls es eine gibt. */
  parent?: { name: string; path: string };
  /** Sichtbarer Name in der Brotkrume. */
  name: string;
  published: string;
  updated: string;
  about: string[];
  faq: FaqItem[];
};

/** Gemeinsamer Bauplan der strukturierten Daten fast aller Lern- und Spot-Seiten. Eigene haben /iqfoil, /foil-glossar und /learn. */
export function guideJsonLd(args: GuideArgs): Record<string, unknown>[] {
  const { lang, path } = args;

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: args.title,
    description: args.description,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}${localizedPath(path, lang)}` },
    author: personRef(lang),
    publisher: personRef(lang),
    image: absoluteUrl(shareImage(path, lang) ?? DEFAULT_OG_IMAGE),
    datePublished: isoDateTime(args.published),
    dateModified: isoDateTime(args.updated),
    inLanguage: lang,
    about: args.about.map((name) => ({ "@type": "Thing", name })),
  };

  const breadcrumb = breadcrumbJsonLd([
    { name: lang === "de" ? "Startseite" : "Home", path: localizedPath("/", lang) },
    ...(args.parent ? [{ name: args.parent.name, path: localizedPath(args.parent.path, lang) }] : []),
    { name: args.name, path: localizedPath(path, lang) },
  ]);

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: args.faq
      .filter((item) => item.structured)
      .map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
  };

  return [article, breadcrumb, faq];
}
