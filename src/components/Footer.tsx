import Link from "next/link";
import type { SVGProps } from "react";
import { UI, localizedPath, type Lang } from "@/lib/i18n";
import { IQFOIL_CALENDAR_PATH } from "@/lib/iqfoil-calendar";
import { IQFOIL_RULES_PATH } from "@/lib/iqfoil-rules";
import { brandText } from "@/components/BrandText";
import { LINKEDIN_PROFILE } from "@/lib/site";
import { FOILING_PATH } from "@/lib/foiling";
import { GLOSSARY_PATH } from "@/lib/foil-glossar";
import { PARAWING_PATH } from "@/lib/parawing";
import { PUMPFOIL_PATH } from "@/lib/pumpfoil";
import { SPOTS_PATH } from "@/lib/pumpfoil-spots";
import { RESULTS_PATH } from "@/lib/results";
import { WINDFOIL_PATH } from "@/lib/windfoil";
import { GARDA_PATH } from "@/lib/lake-garda";
import { SILVAPLANA_PATH } from "@/lib/silvaplana";
import { HARNESS_PATH } from "@/lib/harness-lines";
import { WETSUIT_PATH } from "@/lib/wetsuit";
import { BOARD_SIZE_PATH } from "@/lib/windsurf-board-size";
import { WINDSURF_TACK_PATH } from "@/lib/windsurf-tack";
import { WATER_START_PATH } from "@/lib/windsurf-water-start";
import { PLANING_PATH } from "@/lib/windsurf-planing";
import { WINDSURF_JIBE_PATH } from "@/lib/windsurf-jibe";
import { SAIL_SIZE_PATH } from "@/lib/windsurf-sail-size";
import { WINDSURF_PATH } from "@/lib/windsurfing";
import { VERSUS_PATH } from "@/lib/wing-vs-wind";
import { WINGFOIL_PATH } from "@/lib/wingfoil";
import { WING_TACK_PATH } from "@/lib/wingfoil-tack";
import { WING_JIBE_PATH } from "@/lib/wingfoil-jibe";
import { WING_SIZE_PATH } from "@/lib/wingfoil-size";
import { WING_SPOTS_PATH } from "@/lib/wingfoil-spots";

// Marken-Icons: identisch zu src/components/SocialMedia.tsx übernommen,
// damit Footer und Media-&-Content-Section exakt dieselbe Bildsprache
// verwenden (gleiche Pfaddaten, gleiche Markenfarben).
function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <defs>
        <linearGradient id="footer-instagram-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FED576" />
          <stop offset="35%" stopColor="#F47133" />
          <stop offset="65%" stopColor="#BC3081" />
          <stop offset="100%" stopColor="#4F5BD5" />
        </linearGradient>
      </defs>
      <path
        fill="url(#footer-instagram-gradient)"
        d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163C8.741 0 8.332.014 7.052.072 2.695.272.273 2.69.073 7.052.014 8.332 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.69.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.668-.072-4.948C23.732 2.7 21.311.273 16.951.073 15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"
      />
    </svg>
  );
}

const TIKTOK_PATH =
  "M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z";

function TikTokIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path d={TIKTOK_PATH} fill="#00E5DB" transform="translate(0.6 -0.6)" opacity={0.85} />
      <path d={TIKTOK_PATH} fill="#EE1D52" transform="translate(-0.6 0.6)" opacity={0.85} />
      <path d={TIKTOK_PATH} fill="#000000" />
    </svg>
  );
}

function YouTubeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path
        fill="#FF0000"
        d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z"
      />
      <path fill="#FFFFFF" d="M9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

// Nur hier im Footer: LinkedIn ist das berufliche Profil, kein Content-Kanal,
// und erscheint deshalb nicht in der Kanal-Sektion (SocialMedia.tsx).
function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path
        fill="#0A66C2"
        d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
      />
    </svg>
  );
}

const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/devin.hauser_/",
    Icon: InstagramIcon,
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@devin.hauser_",
    Icon: TikTokIcon,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@devin.hauser",
    Icon: YouTubeIcon,
  },
  {
    name: "LinkedIn",
    label: {
      de: "LinkedIn – berufliches Profil",
      en: "LinkedIn – professional profile",
    },
    href: LINKEDIN_PROFILE,
    Icon: LinkedInIcon,
  },
];

// Vorläufige Kontakt-E-Mail — als eigene Konstante ausgelagert, damit sie
// später durch eine professionelle Adresse unter www.devinhauser.com ersetzt
// werden kann, ohne den Rest der Komponente anzufassen.
const CONTACT_EMAIL = "devinhauser9@gmail.com";

/**
 * Inhaltsseiten, von jeder Seite aus erreichbar (seit 23.12.2026). Die
 * Hauptnavigation führt vor allem zu Abschnitten der Startseite; die
 * Lernseiten waren sonst nur über einzelne Textlinks verbunden.
 */
const EXPLORE_PATHS = [RESULTS_PATH, FOILING_PATH, "/iqfoil", IQFOIL_RULES_PATH, IQFOIL_CALENDAR_PATH, WINDSURF_PATH, WINDSURF_TACK_PATH, WINDSURF_JIBE_PATH, PLANING_PATH, WATER_START_PATH, BOARD_SIZE_PATH, SAIL_SIZE_PATH, HARNESS_PATH, WETSUIT_PATH, SILVAPLANA_PATH, GARDA_PATH, WINDFOIL_PATH, WINGFOIL_PATH, WING_JIBE_PATH, WING_TACK_PATH, VERSUS_PATH, WING_SIZE_PATH, WING_SPOTS_PATH, PUMPFOIL_PATH, SPOTS_PATH, PARAWING_PATH, GLOSSARY_PATH, "/videos", "/foil-racing", "/media"] as const;

/**
 * Rechtliche Seiten.
 *
 * Die PFADE bleiben in beiden Sprachen englisch (`/imprint`, `/privacy-policy`,
 * `/copyright`) — nur mit `/en`-Praefix fuer die englische Fassung. Das ist
 * dieselbe Entscheidung wie bei `/media`: Uebersetzte Pfadsegmente saehen
 * huebscher aus, wuerden aber jede bestehende Verlinkung brechen und eine
 * zweite Pfadtabelle noetig machen. In next.config.mjs liegt bereits eine
 * 308-Weiterleitung von `/impressum` (alte .ch-Seite) auf `/imprint`.
 */
const LEGAL_PATHS = ["/privacy-policy", "/imprint", "/copyright"] as const;

const COPY: Record<
  Lang,
  {
    role: string;
    location: string;
    olympic: string;
    contact: string;
    follow: string;
    explore: string;
    exploreLabels: [string, string, string, string, string, string, string, string, string, string, string, string, string, string, string, string, string, string, string, string, string, string, string, string, string, string, string, string, string, string];
    legal: string;
    legalLabels: [string, string, string];
    rights: string;
  }
> = {
  de: {
    role: "iQFOiL- und Wingfoil-Racer aus der Schweiz",
    location: "Zürich, Schweiz",
    olympic: "Der Weg zu den Olympischen Spielen",
    contact: "Kontakt",
    follow: "Meinem Weg folgen",
    explore: "Entdecken",
    exploreLabels: ["Resultate", "Was ist Foiling?", "Was ist iQFOiL?", "iQFOiL-Regeln", "iQFOiL-Kalender 2027", "Windsurfen lernen", "Windsurf-Wende", "Windsurf-Halse", "Gleiten beim Windsurfen", "Wasserstart", "Windsurfboard-Grösse", "Windsurf-Segelgrösse", "Trapeztampen", "Neopren-Tabelle", "Windsurfen in Silvaplana", "Windsurfen am Gardasee", "Windfoil lernen", "Wingfoil lernen", "Wingfoil-Halse", "Wingfoil-Wende", "Wingfoil oder Windfoil?", "Wingfoil-Grössen", "Wingfoil-Spots Schweiz", "Pumpfoil lernen", "Pumpfoil-Spots Schweiz", "Parawing lernen", "Foil-Glossar", "Foil-Videos", "Foil Racing 3D", "Galerie"],
    legal: "Rechtliches",
    legalLabels: ["Datenschutz", "Impressum", "Urheberrecht"],
    rights: "© 2026 Devin Hauser. Alle Rechte vorbehalten.",
  },
  en: {
    role: "Swiss iQFOiL & Wingfoil Racer",
    location: "Zurich, Switzerland",
    olympic: "Road to the Olympic Games",
    contact: "Contact",
    follow: "Follow the Racing",
    explore: "Explore",
    exploreLabels: ["Results", "What is foiling?", "What is iQFOiL?", "iQFOiL rules", "iQFOiL calendar 2027", "How to windsurf", "How to tack a windsurfer", "How to jibe a windsurfer", "How to plane", "Water start", "Windsurf board size chart", "Windsurf sail size chart", "Harness lines", "Wetsuit temperature guide", "Windsurfing in Silvaplana", "Windsurfing on Lake Garda", "How to windfoil", "How to wingfoil", "Wing foil jibe", "Wing foil tack", "Wingfoil vs windfoil", "Wing foil size chart", "Wingfoil spots Switzerland", "Learn to pump foil", "Pump foil spots Switzerland", "How to parawing", "Foiling glossary", "Foil videos", "Foil Racing 3D", "Gallery"],
    legal: "Legal",
    legalLabels: ["Privacy Policy", "Imprint", "Copyright"],
    rights: "© 2026 Devin Hauser. All rights reserved.",
  },
};

export default function Footer({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  const t = UI[lang];

  return (
    <footer className="border-t border-hairline bg-mist">
      <div className="mx-auto max-w-content px-6 py-20 sm:px-10 sm:py-24 lg:px-24">
        <div className="grid gap-14 sm:grid-cols-3 lg:gap-20">
          {/* Spalte 1: Brand */}
          <div>
            <p className="font-display text-2xl tracking-widest2 text-ink">
              DEVIN HAUSER
            </p>
            <div className="mt-6 space-y-3">
              <p className="font-mono text-sm uppercase tracking-widest2 text-red">
                {brandText(c.role)}
              </p>
              <p className="font-body text-sm text-graphite">{c.location}</p>
              <p className="font-mono text-sm uppercase tracking-widest2 text-ink">
                {c.olympic}
              </p>
            </div>
          </div>

          {/* Spalte 2: Contact + Kanaele */}
          <div>
            <p className="font-mono text-xs uppercase tracking-widest2 text-graphite/70">
              {c.contact}
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-3 inline-block font-display text-lg tracking-wide text-ink transition-colors hover:text-red"
            >
              {CONTACT_EMAIL}
            </a>

            <p className="mt-8 font-mono text-xs uppercase tracking-widest2 text-graphite/70">
              {c.follow}
            </p>
            <div className="mt-4 flex gap-4">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label?.[lang] ?? social.name} (${t.newTab})`}
                  className="-m-2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center transition-transform duration-200 ease-out hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
                >
                  <social.Icon className="h-8 w-8" />
                </a>
              ))}
            </div>
          </div>

          {/* Spalte 3: Inhaltsseiten + Legal */}
          <div>
            <p className="font-mono text-xs uppercase tracking-widest2 text-graphite/70">
              {c.explore}
            </p>
            <ul className="mt-3 space-y-2">
              {EXPLORE_PATHS.map((path, index) => (
                <li key={path}>
                  <Link
                    href={localizedPath(path, lang)}
                    className="text-graphite transition-colors hover:text-red"
                  >
                    {brandText(c.exploreLabels[index])}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="mt-8 font-mono text-xs uppercase tracking-widest2 text-graphite/70">
              {c.legal}
            </p>
            <ul className="mt-3 space-y-2">
              {LEGAL_PATHS.map((path, index) => (
                <li key={path}>
                  <Link
                    href={localizedPath(path, lang)}
                    className="text-graphite transition-colors hover:text-red"
                  >
                    {c.legalLabels[index]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright — ganz unten, eigene Zeile */}
        <div className="mt-14 border-t border-hairline pt-6">
          <p className="font-mono text-xs uppercase tracking-widest2 text-graphite/70">
            {c.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
