import Image from "next/image";
import Link from "next/link";
import { SECTION_ID, localizedPath, type Lang } from "@/lib/i18n";
import { FOILING_PATH } from "@/lib/foiling";
import { PUMPFOIL_PATH } from "@/lib/pumpfoil";
import { WINDSURF_PATH } from "@/lib/windsurfing";

/**
 * Über mich.
 *
 * Steckbrief-Struktur vom 18.07.2026, Werte von Devin bestätigt.
 * Öffentliche Ortsangabe seit 19.08.2026 auf Stadt-/Regionsebene
 * (Entscheid Devin: keine Wohngemeinde, keine Privatadresse auf der Website).
 * „Born: 2007" statt eines Alters — eine Altersangabe wird am 16.11.2026 von
 * selbst falsch, der Jahrgang bleibt dauerhaft richtig.
 *
 * Die WERTE des Steckbriefs sind grösstenteils sprachneutral (Zahlen, SUI-134,
 * Vereinskürzel). Übersetzt werden die Beschriftungen und die drei Werte, die
 * echte Wörter sind: Nationalität, Sportarten, Standort.
 */

type Fact = { label: string; value: string };

const COPY: Record<
  Lang,
  {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    portraitAlt: string;
    profile: string;
    facts: Fact[];
    windsurfLink: string;
    pumpfoilLink: string;
    foilingLink: string;
  }
> = {
  de: {
    eyebrow: "Athlet",
    heading: "ÜBER MICH",
    paragraphs: [
      "Ich bin Devin Hauser, iQFOiL- und Wingfoil-Racer aus der Schweiz. Mit sieben Jahren stand ich zum ersten Mal auf einem Windsurfbrett. Seither will ich so oft wie möglich aufs Wasser: mit iQFOiL und Wing, aber auch mit Pumpfoil, Kite oder Parawing.",
      "Angefangen habe ich mit nationalen Nachwuchsregatten. Dann kamen internationale Regatten, Europa- und Weltmeisterschaften. Nach je zwei Jahren in der U17 und der U19 starte ich heute international in der U23- und Senior-Kategorie.",
      "Neben dem Sport beschäftige ich mich mit Fotografie, Film, Videoschnitt, Webdesign und künstlicher Intelligenz. Auf YouTube erkläre ich, wie Foilen funktioniert, und zeige, wie viel Arbeit im Leistungssport steckt.",
      "Mein langfristiges Ziel ist es, die Schweiz an den Olympischen Spielen zu vertreten. Dafür trainiere ich jeden Tag, und ich glaube daran, dass ich es schaffen kann.",
    ],
    portraitAlt: "Porträt von Devin Hauser",
    profile: "Steckbrief",
    windsurfLink: "Windsurfen lernen: So fängst du an",
    pumpfoilLink: "Pumpfoil lernen: So gelingt der Einstieg",
    foilingLink: "Was ist Foiling? Alle Arten erklärt",
    facts: [
      { label: "Nationalität", value: "Schweiz" },
      { label: "Jahrgang", value: "2007" },
      { label: "Sportarten", value: "iQFOiL, Wingfoil" },
      { label: "Grösse", value: "178 cm" },
      { label: "Gewicht", value: "89 kg" },
      { label: "Standort", value: "Zürich, Schweiz" },
      { label: "Training im Sommer", value: "Silvaplanersee" },
      { label: "Segelnummer", value: "SUI-134" },
      { label: "Verein", value: "RVZS / DRCS" },
    ],
  },
  en: {
    eyebrow: "Athlete",
    heading: "ABOUT ME",
    paragraphs: [
      "I’m Devin Hauser, an iQFOiL and wingfoil racer from Switzerland. I was seven when I first stood on a windsurf board. Ever since, I have wanted to be on the water as often as possible: on iQFOiL and with the wing, but also pump foiling, kitesurfing or with a parawing.",
      "I started with national youth regattas. Then came international regattas, European Championships and World Championships. After two years each in U17 and U19, I now race internationally in the U23 and senior fleets.",
      "Away from racing I spend my time on photography, film, video editing, web design and artificial intelligence. On YouTube I explain how foiling works and show how much work goes into competitive sport.",
      "My long-term goal is to represent Switzerland at the Olympic Games. I train for it every day, and I believe I can make it.",
    ],
    portraitAlt: "Portrait of Devin Hauser",
    profile: "Profile",
    windsurfLink: "How to start windsurfing: first steps",
    pumpfoilLink: "Learn to pump foil: how to get started",
    foilingLink: "What is foiling? All types explained",
    facts: [
      { label: "Nationality", value: "Swiss" },
      { label: "Born", value: "2007" },
      { label: "Sports", value: "iQFOiL, Wingfoil" },
      { label: "Height", value: "178 cm" },
      { label: "Weight", value: "89 kg" },
      { label: "Location", value: "Zurich, Switzerland" },
      { label: "Summer training", value: "Lake Silvaplana" },
      { label: "Sail Number", value: "SUI-134" },
      { label: "Club", value: "RVZS / DRCS" },
    ],
  },
};

export default function About({ lang }: { lang: Lang }) {
  const c = COPY[lang];

  return (
    <section
      id={SECTION_ID.about}
      className="section-pad border-b border-hairline bg-white"
    >
      <div className="mx-auto max-w-content">
        <p className="eyebrow mb-5">{c.eyebrow}</p>
        <h2 className="font-display text-4xl leading-[0.95] tracking-wide text-ink sm:text-5xl">
          {c.heading}
        </h2>

        <div className="mt-12 grid gap-16 lg:grid-cols-[1.1fr,0.9fr] lg:gap-20">
          {/* Bewusst EINE konsistente Textebene (keine grosse Intro-Typografie),
              vier knappe Absätze, Ich-Form, Athlet zuerst, kein fixes
              Olympia-Jahr. */}
          <div className="min-w-0">
            {c.paragraphs.map((text, index) => (
              <p
                key={text.slice(0, 24)}
                className={`max-w-lg leading-relaxed text-ink ${index > 0 ? "mt-4" : ""}`}
              >
                {text}
              </p>
            ))}

            {/* Einstiege in die Lernseiten (Pumpfoil seit 02.10.2026, Windsurfen
                seit 28.12.2026). Bewusst als eigene Zeilen unter dem Text und
                nicht als Links im Fliesstext — derselbe Grundsatz wie bei der
                iQFOiL-Brücke in HomeView. Mehr als drei sollen es nicht werden,
                alles Weitere steht auf /learn. */}
            <p className="mt-6 max-w-lg">
              <Link
                href={localizedPath(WINDSURF_PATH, lang)}
                className="font-mono text-xs uppercase tracking-widest2 text-ink underline underline-offset-4 transition-colors hover:text-red"
              >
                {c.windsurfLink} →
              </Link>
            </p>
            <p className="mt-3 max-w-lg">
              <Link
                href={localizedPath(PUMPFOIL_PATH, lang)}
                className="font-mono text-xs uppercase tracking-widest2 text-ink underline underline-offset-4 transition-colors hover:text-red"
              >
                {c.pumpfoilLink} →
              </Link>
            </p>
            <p className="mt-3 max-w-lg">
              <Link
                href={localizedPath(FOILING_PATH, lang)}
                className="font-mono text-xs uppercase tracking-widest2 text-ink underline underline-offset-4 transition-colors hover:text-red"
              >
                {c.foilingLink} →
              </Link>
            </p>

            <div className="relative mt-10 aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl">
              <Image
                src="/images/about-portrait.jpg"
                alt={c.portraitAlt}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="min-w-0">
            <div className="card-surface p-8 sm:p-10">
              <p className="mb-6 font-mono text-xs uppercase tracking-widest2 text-graphite/70">
                {c.profile}
              </p>
              <dl className="space-y-5">
                {c.facts.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-baseline justify-between gap-4 border-b border-hairline pb-4 last:border-b-0 last:pb-0"
                  >
                    <dt className="font-mono text-xs uppercase tracking-widest2 text-graphite/70">
                      {item.label}
                    </dt>
                    <dd className="text-right font-body text-base text-ink">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
