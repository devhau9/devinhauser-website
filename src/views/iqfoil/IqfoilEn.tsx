import Link from "next/link";
import { SOCIAL_PROFILES } from "@/lib/site";
import { GUIDE_PHOTOS } from "@/lib/guide-photos";
import { localizedPath } from "@/lib/i18n";
import { PUMPFOIL_PATH } from "@/lib/pumpfoil";
import { FOILING_PATH } from "@/lib/foiling";
import { IQFOIL_CALENDAR_PATH } from "@/lib/iqfoil-calendar";
import { IQFOIL_EQUIPMENT_PATH } from "@/lib/iqfoil-equipment";
import { IQFOIL_RULES_PATH } from "@/lib/iqfoil-rules";
import { IQFOIL_WORLDS_PATH } from "@/lib/iqfoil-worlds";
import { WINDFOIL_PATH } from "@/lib/windfoil";
import { WINDSURF_PATH } from "@/lib/windsurfing";
import { WINGFOIL_PATH } from "@/lib/wingfoil";
import { VIDEO_FOIL_FLIES } from "@/lib/videos";
import ArticleVideo from "@/components/ArticleVideo";
import GuideAuthor from "@/components/guide/GuideAuthor";
import GuidePhoto from "@/components/guide/GuidePhoto";
import FoilDiagram from "@/components/iqfoil/FoilDiagram";
import CourseDiagram from "@/components/iqfoil/CourseDiagram";

/**
 * iQFOiL pillar page — ENGLISH VERSION (served under /en).
 *
 * Rebuilt on 29.08.2026 from the fact-checked master draft
 * "WEBSITE COPY — WAS IST iQFOiL — DE EN — 2026-08-28".
 *
 * Same facts as the German page, not a word-for-word translation. British
 * spelling throughout, matching the rest of the site: metre, manoeuvre,
 * standardised. The turn is spelled "jibe", as on every other page.
 *
 * Removed from the previous version, per the fact check: top speeds, sail
 * areas, board dimensions and wing sizes. See the German file for the full
 * reasoning — the short version is that all of them are volatile or
 * unverifiable, and the explanations work without them. Since 28.12.2026 the
 * FAQ gives one speed again, but only as a maximum quoted from the RYA.
 *
 * Foil or fin (28.12.2026): class rule C.6.2 (b) leaves the choice to the notice
 * of race or the sailing instructions and gives no wind limit for the fin.
 *
 * No mast length is given. The master draft says 4.9 m; the previous version of
 * this page cited a 95 cm foil mast. The 4.9 m belongs to the rig, not the
 * foil, so stating either alongside the other would be wrong.
 */

export const IQFOIL_EN_TITLE = "What Is iQFOiL? Olympic Windsurfing Explained";
export const IQFOIL_EN_DESCRIPTION =
  "The Olympic windsurfing class explained: how the board flies, why everyone races the same equipment, how a race works and where it is sailed in Switzerland.";

const H2 = "font-display text-3xl tracking-wide text-ink sm:text-4xl";
// `text-pretty` statt `text-balance`: Bei mehrzeiligen Absaetzen ist genau
// das der richtige Schalter — er verhindert das einzelne Wort auf der
// letzten Zeile, ohne wie `text-balance` alle Zeilen gleich lang zu ziehen.
const P = "mt-5 max-w-2xl text-pretty leading-relaxed text-graphite";
const SECTION = "mt-16 border-t border-hairline pt-12";

function Source({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-xs uppercase tracking-widest2 text-graphite">
      {children}
    </span>
  );
}

/** Mirrors FAQ_DE exactly, including which questions go into structured data (all but the speed). */
export const FAQ_EN = [
  {
    q: "What does iQFOiL mean?",
    a: "The name of the equipment World Sailing selected for the Olympic windsurfing events. It is not an abbreviation. It refers to the whole package: board, sail and foil.",
    structured: true,
  },
  {
    q: "Why does the board fly?",
    a: "Because the wings under water generate lift, the way an aircraft wing does in air. Above a certain speed, that lift is enough to raise the board and the rider.",
    structured: true,
  },
  {
    q: "Does everyone really use the same equipment?",
    a: "Within an age group, the board and the foil are the same for everyone. In U17 and U19 the board is smaller. From U19 on, men use a larger sail than women, and among adults a longer fin too. The U17 has three sail sizes to choose from. In a race, setup, technique and decisions should count, not what you buy.",
    structured: true,
  },
  {
    q: "How do you win a race?",
    a: "A good start, clean speed, few mistakes in the manoeuvres, and the right decisions about where on the course to sail.",
    structured: true,
  },
  {
    q: "How fast is iQFOiL?",
    a: "The Royal Yachting Association (RYA), the national governing body for sailing in the UK, says the boards reach speeds of up to 35 knots, about 65 km/h or 40 mph. That is a maximum. Speed depends on the wind, the chop, the course and the rider.",
    structured: false,
  },
  {
    q: "Is iQFOiL Olympic?",
    a: "Yes. The class made its Olympic debut at the Paris 2024 Games, replacing the RS:X.",
    structured: true,
  },
  {
    q: "What is the difference between iQFOiL and windfoiling?",
    a: "Windfoiling means any kind of windsurfing with a foil under the board. iQFOiL is one racing class within it: Olympic, with standard equipment and its own class rules.",
    structured: true,
  },
  {
    q: "How do I get into iQFOiL in Switzerland?",
    a: "Through a sailing or windsurfing club or the regional association. In Central Switzerland, for example, RVZS runs an iQFOiL squad from U17 to U23.",
    structured: true,
  },
];

const FORMATS = [
  { name: "Slalom", duration: "4–7 minutes", character: "all together, downwind, very fast" },
  { name: "Course racing", duration: "16–23 minutes", character: "upwind–downwind, tactical" },
  { name: "Marathon", duration: "60–90 minutes", character: "endurance, long distance" },
];

const SOURCES = [
  {
    label: "World Sailing: iQFOiL Class Rules 2026",
    href: "https://www.sailing.org/wp-content/uploads/2025/04/iQF_CR_2026-08AUG-11.pdf",
  },
  {
    label: "Royal Yachting Association: What is the iQFOiL",
    href: "https://www.rya.org.uk/iqfoil-worlds-2026/what-is-the-iqfoil/",
  },
  {
    label: "iQFOiL Class Official: Paris 2024",
    href: "https://www.iqfoilclassofficial.org/ofallinfoparis2024",
  },
  {
    label: "World Sailing: Paris 2024 Qualification System",
    href: "https://paris2024.sailing.org/racing/qualification-system/",
  },
  {
    label: "Swiss Sailing Team: iQFOiL (in German)",
    href: "https://www.swiss-sailing-team.ch/classes/iqfoil/?lang=de",
  },
  {
    label: "RVZS: iQFOiL (in German)",
    href: "https://www.rvzs.ch/junioren/iq-foil/",
  },
  {
    label: "iQFOiL Class Official: Master Worlds Silvaplana 2026",
    href: "https://www.iqfoilclassofficial.org/master-worlds-silvaplana",
  },
];

export default function IqfoilEn() {
  return (
    <main>
      <article className="section-pad !pt-24 sm:!pt-28 md:!pt-40 lg:!pt-48 bg-white">
        <div className="mx-auto max-w-content">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-widest2 text-graphite/70">
              <li>
                <Link href={localizedPath("/", "en")} className="hover:text-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-ink">iQFOiL</li>
            </ol>
          </nav>

          <p className="eyebrow mb-5">The sport</p>
          <h1 className="max-w-4xl font-display text-4xl leading-[0.95] tracking-wide text-ink sm:text-5xl lg:text-6xl">
            WHAT IS iQFOiL?
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink">
            iQFOiL is the Olympic windsurfing class. The board flies above the
            water, carried by a hydrofoil, a wing below the surface. I race this
            class internationally, and here I explain how it works.
          </p>

          {/* ── 2 · From windsurfing to flying ───────────────────────────── */}
          <section className={SECTION}>
            <h2 className={H2}>From windsurfing to flying</h2>
            <p className={P}>
              Most people know classic windsurfing: board, sail, fin, and the
              board planes across the water. With iQFOiL a mast sits under the
              board instead of the fin. At the bottom of it are two wings: a
              large one in front and a small one behind. Together they make the
              foil.
            </p>

            <FoilDiagram lang="en" />

            <p className={P}>
              At low speed the wings add a little drag. With more speed they
              generate lift, on the same principle as an aircraft wing. Water is
              roughly eight hundred times denser than air, so a much smaller
              wing is enough to lift board and rider. The board rises until only
              the mast and wings stay in the water. Most of the drag is gone,
              and all at once it goes quiet and fast.
            </p>
            <p className={P}>
              The rear wing keeps the board balanced. Too much lift and the foil breaks
              the surface. Too little and you drop back down. Holding that
              balance for minutes, through chop and shifting wind, is what you
              really have to learn.
            </p>
            <GuidePhoto lang="en" photo={GUIDE_PHOTOS.markRounding} />
            <p className={P}>
              In this video I show the whole sequence, from take-off to the jibe:
            </p>
            <ArticleVideo lang="en" video={VIDEO_FOIL_FLIES} />
            <p className={P}>
              More on riding:{" "}
              <Link href={localizedPath("/videos/foil-jibe", "en")} className="text-ink underline underline-offset-4 hover:text-red">
                how to foil jibe
              </Link>
              {" · "}
              <Link href={localizedPath("/videos/foil-light-wind", "en")} className="text-ink underline underline-offset-4 hover:text-red">
                getting on foil in light wind
              </Link>
              {" · "}
              <Link href={localizedPath("/videos", "en")} className="text-ink underline underline-offset-4 hover:text-red">
                all videos
              </Link>
            </p>
          </section>

          {/* ── 3 · The equipment ────────────────────────────────────────── */}
          <section className={SECTION}>
            <h2 className={H2}>The equipment</h2>
            <p className={P}>
              iQFOiL is a one-design class. Within an age group, everyone
              races the same equipment: the same board, the same foil and
              the same mast for the sail. A
              conventional fin is part of it too. The notice of race and the
              sailing instructions decide whether the foil or the fin is used.
              Men and women differ only in sail and fin. All sizes for U17, U19
              and adults are on the page{" "}
              <Link href={localizedPath(IQFOIL_EQUIPMENT_PATH, "en")} className="text-ink underline underline-offset-4 hover:text-red">
                iQFOiL equipment
              </Link>
              . What else is allowed is explained in the{" "}
              <Link href={localizedPath(IQFOIL_RULES_PATH, "en")} className="text-ink underline underline-offset-4 hover:text-red">
                iQFOiL rules
              </Link>
              . The dates are in the{" "}
              <Link href={localizedPath(IQFOIL_CALENDAR_PATH, "en")} className="text-ink underline underline-offset-4 hover:text-red">
                iQFOiL calendar 2027
              </Link>
              . The next big event is the{" "}
              <Link href={localizedPath(IQFOIL_WORLDS_PATH, "en")} className="text-ink underline underline-offset-4 hover:text-red">
                2027 iQFOiL Worlds
              </Link>{" "}
              in January. <Source>Sources: RYA, 2026 class rules</Source>
            </p>
            <p className={P}>
              Still, not everyone is equally fast. Same equipment only means
              nobody can buy an advantage. What&rsquo;s left is setup: foil
              position, sail trim, footstraps, ride height. It all depends on
              wind, chop and course. What&rsquo;s right today can be wrong
              tomorrow.
            </p>
            <p className={P}>
              That&rsquo;s what I like about the class. The gear is no excuse.
              Whoever is faster had the better setup, read the wind better or
              sailed better.
            </p>
          </section>

          {/* ── 4 · How a race works ─────────────────────────────────────── */}
          <section className={SECTION}>
            <h2 className={H2}>How a race works</h2>
            <p className={P}>
              A race starts on a start line between two marks. Everyone starts
              at once, so every second counts. Cross the line too early and you
              are penalised. Arrive too late and you sail in the
              turbulent wind behind everyone else.
            </p>
            <GuidePhoto lang="en" photo={GUIDE_PHOTOS.raceStart} className="my-10 max-w-2xl" />
            <p className={P}>
              Then you race around the marks, the buoys that set the course.
              Upwind you zigzag, because you cannot
              sail straight into the wind. Downwind, on the way back, you are
              considerably faster. In between come tacks and jibes. They decide
              races: drop off the foil and you lose time you will hardly get
              back.
            </p>

            <CourseDiagram lang="en" />

            <p className={P}>
              Not every race is the same. The class uses several formats, and
              which ones are sailed is set out in each event&rsquo;s notice of
              race. At the Paris 2024 Olympic Games there were three:
            </p>

            <div className="mt-6 max-w-2xl overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-hairline">
                    <th className="py-3 pr-3 sm:pr-4 font-mono text-xs uppercase tracking-wider text-graphite/70 sm:tracking-widest2">
                      Format
                    </th>
                    <th className="py-3 pr-3 sm:pr-4 font-mono text-xs uppercase tracking-wider text-graphite/70 sm:tracking-widest2">
                      Duration
                    </th>
                    <th className="py-3 font-mono text-xs uppercase tracking-wider text-graphite/70 sm:tracking-widest2">
                      Character
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {FORMATS.map((f) => (
                    <tr key={f.name} className="border-b border-hairline align-top">
                      <td className="py-3 pr-3 sm:pr-4 font-medium text-ink">{f.name}</td>
                      <td className="py-3 pr-3 sm:pr-4 text-graphite">{f.duration}</td>
                      <td className="py-3 text-graphite">{f.character}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={P}>
              After several days of racing the top ten went into a medal series
              with a quarter-final, a semi-final and a grand final. Other events
              use a different mix of formats. <Source>Source: iQFOiL Class Official</Source>
            </p>
          </section>

          {/* ── 5 · What makes a fast racer ──────────────────────────────── */}
          <section className={SECTION}>
            <h2 className={H2}>What makes a fast racer</h2>
            <p className={P}>
              When everyone has the same equipment, everything else counts:
            </p>
            <dl className="mt-6 max-w-2xl space-y-5">
              {[
                ["Start", "Full speed exactly on the signal, in the right spot on the line. A bad start costs more than equipment could ever give."],
                ["Speed and tuning", "Being fast and still pointing high into the wind. That takes the right setup. This morning's may be wrong by the afternoon."],
                ["Manoeuvres", "A jibe where the board stays on the foil is worth its weight in gold. Drop off the foil and you first have to build your speed again."],
                ["Tactics and strategy", "Strategy is the plan before the start: which side, which wind. Tactics is what survives once thirty other people want the same thing."],
                ["Balance, fitness and head", "Corrections in tenths of a second, several races a day, marathon distances. In the end it comes down to who can still think clearly in the last race."],
              ].map(([title, text]) => (
                <div key={title}>
                  <dt className="font-body text-base font-medium text-ink">
                    {title}
                  </dt>
                  <dd className="mt-1 text-pretty leading-relaxed text-graphite">{text}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* ── 6 · Why iQFOiL is Olympic ────────────────────────────────── */}
          <section className={SECTION}>
            <h2 className={H2}>Why iQFOiL is Olympic</h2>
            <p className={P}>
              World Sailing selected iQFOiL as the equipment for the windsurfing
              events at the Paris 2024 Olympic Games, replacing the RS:X that had
              been raced across several Games. Paris 2024 was the class&rsquo;s
              Olympic debut. There is one event for men and one for women, with
              identical equipment apart from sail and fin.{" "}
              <Source>Sources: RYA, 2026 class rules</Source>
            </p>
            <p className={P}>
              Many people are surprised by how qualification works: the place
              belongs to the nation, not the athlete. For Paris 2024, each nation could
              enter a maximum of one board per event. Places were awarded
              through the World Championship, continental qualifiers and a
              last-chance regatta, plus host nation and universality places. The
              national federation decides who takes the place, under its own
              criteria.{" "}
              <Source>Source: World Sailing</Source>
            </p>
            <p className="mt-6 max-w-2xl border-l-2 border-red pl-5 leading-relaxed text-ink">
              That was the Paris 2024 system. It is set afresh for each edition
              of the Games.
            </p>
          </section>

          {/* ── iQFOiL in Switzerland (since 23 Dec 2026) — published by Swiss
              Sailing Team, RVZS and the class; no other athletes named. */}
          <section id="switzerland" className={`${SECTION} scroll-mt-24`}>
            <h2 className={H2}>iQFOiL in Switzerland</h2>
            <p className={P}>
              At national level, iQFOiL is one of the Olympic classes of the Swiss
              Sailing Team. Below that, regional associations develop young
              sailors. RVZS, the sailing association for Central Switzerland, runs
              an iQFOiL squad in the U17, U19 and U23 age groups. I am in its U23
              squad for 2027. <Source>Source: Swiss Sailing Team, RVZS</Source>
            </p>
            <p className={P}>
              International regattas regularly come to Lake Silvaplana in the
              Engadin, where I train in summer:
            </p>
            <ul className="mt-5 max-w-2xl space-y-3 text-pretty leading-relaxed text-graphite">
              <li>
                <span className="font-medium text-ink">August 2024:</span>{" "}
                <Link
                  href={localizedPath("/media/silvaplana-worlds-2024", "en")}
                  className="text-ink underline underline-offset-4 hover:text-red"
                >
                  iQFOiL U23 Worlds
                </Link>
              </li>
              <li>
                <span className="font-medium text-ink">August 2025:</span>{" "}
                <Link
                  href={localizedPath("/media/silvaplana-2025", "en")}
                  className="text-ink underline underline-offset-4 hover:text-red"
                >
                  iQFOiL International Games
                </Link>
              </li>
              <li>
                <span className="font-medium text-ink">17 to 21 August 2026:</span>{" "}
                iQFOiL Master World Championship and Youth &amp; Junior Games
              </li>
              <li>
                <span className="font-medium text-ink">29 August to 1 September 2026:</span>{" "}
                <Link
                  href={localizedPath("/media/silvaplana-sm-2026", "en")}
                  className="text-ink underline underline-offset-4 hover:text-red"
                >
                  Swiss Windsurfing Championship
                </Link>
              </li>
            </ul>
            <p className={P}>
              You can start as a child: in the junior and youth classes the{" "}
              <Link href={localizedPath(IQFOIL_EQUIPMENT_PATH, "en")} className="text-ink underline underline-offset-4 hover:text-red">
                equipment is adapted to age
              </Link>
              , while the disciplines stay the same.
              Moving over from the Optimist or the 420 is possible too. The first
              place to ask is a sailing or windsurfing club near you, or the
              regional association. <Source>Source: RVZS</Source>
            </p>
          </section>

          {/* ── 7 · My path ──────────────────────────────────────────────── */}
          <section className={SECTION}>
            <h2 className={H2}>My path</h2>
            <p className={P}>
              I first stood on a board at seven. Ever since, I have wanted to be
              on the water every day I can. I started at national youth regattas, then
              came the international ones: U17 first, then two years in U19, and
              now the U23 and senior categories. The level rises with every
              step, and every time it feels like starting near the bottom again.
            </p>
            <p className={P}>
              My long-term goal is to represent Switzerland at the Olympic Games.
              That is decided by results and the federation, not by
              announcements. Until then every training day counts, in summer
              mostly on Lake Silvaplana.
            </p>
            <p className={P}>
              You can see where I stand right now in the{" "}
              <Link
                href="/en#highlights"
                className="text-ink underline underline-offset-4 hover:text-red"
              >
                results
              </Link>{" "}
              section.
            </p>
          </section>

          {/* ── 8 · iQFOiL and wingfoil racing ───────────────────────────── */}
          <section className={SECTION}>
            <h2 className={H2}>iQFOiL and wingfoil racing</h2>
            <p className={P}>
              Alongside iQFOiL I also race wingfoil. The two have the
              important things in common: a foil under the board, a course with
              buoys and a start that decides a lot. In both, what counts is who
              gets around the course fastest.
            </p>
            <p className={P}>
              What differs is the power source: in wingfoiling you hold an
              inflatable wing in your hands instead of having a rig and mast on
              the board. That changes starts, handling and manoeuvres. The
              tactics stay very similar.
            </p>
            <p className={P}>
              This helps my iQFOiL training: I race against different people and
              keep foiling when there is a break in the iQFOiL season. Wingfoil racing is
              not an Olympic class. I race it because it makes me better. If you want to start yourself, read{" "}
              <Link href={localizedPath(WINGFOIL_PATH, "en")} className="text-ink underline underline-offset-4 hover:text-red">
                how to wingfoil
              </Link>
              . If you already windsurf and want to get on a foil, see{" "}
              <Link href={localizedPath(WINDFOIL_PATH, "en")} className="text-ink underline underline-offset-4 hover:text-red">
                how to windfoil
              </Link>
              . If you are completely new, start with{" "}
              <Link href={localizedPath(WINDSURF_PATH, "en")} className="text-ink underline underline-offset-4 hover:text-red">
                how to windsurf
              </Link>
              . For all types compared, see{" "}
              <Link href={localizedPath(FOILING_PATH, "en")} className="text-ink underline underline-offset-4 hover:text-red">
                what is foiling
              </Link>
              .
            </p>
          </section>

          {/* ── 9 · Frequently asked questions ───────────────────────────── */}
          <section className={SECTION}>
            <h2 className={H2}>Frequently asked questions</h2>
            <dl className="mt-8 max-w-2xl divide-y divide-hairline border-y border-hairline">
              {FAQ_EN.map((item) => (
                <div key={item.q} className="py-6">
                  <dt className="font-body text-base font-medium text-ink">
                    {item.q}
                  </dt>
                  <dd className="mt-2 text-pretty leading-relaxed text-graphite">
                    {item.a}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* ── 10 · Closing ─────────────────────────────────────────────── */}
          <section className={SECTION}>
            <h2 className={H2}>If you want to see more</h2>
            <p className={P}>
              You will find photos from my regattas in the gallery and my
              placings under results. The partnership section shows how we could
              work together.
            </p>
            <p className={P}>
              You can also foil with no wind at all. How to get
              started is explained in{" "}
              <Link
                href={localizedPath(PUMPFOIL_PATH, "en")}
                className="text-ink underline underline-offset-4 hover:text-red"
              >
                Learn to pump foil
              </Link>
              .
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Link
                href="/en#highlights"
                className="rounded-sm border border-hairline px-7 py-3.5 text-center font-mono text-xs uppercase tracking-widest2 text-ink transition-colors hover:bg-mist"
              >
                Results
              </Link>
              <Link
                href={localizedPath("/media", "en")}
                className="rounded-sm border border-hairline px-7 py-3.5 text-center font-mono text-xs uppercase tracking-widest2 text-ink transition-colors hover:bg-mist"
              >
                Gallery
              </Link>
              <Link
                href="/en#sponsoring"
                className="rounded-sm bg-red px-7 py-3.5 text-center font-mono text-xs uppercase tracking-widest2 text-paper transition-transform hover:-translate-y-0.5"
              >
                Partnership
              </Link>
            </div>

            <p className="mt-10 max-w-2xl text-pretty text-sm leading-relaxed text-graphite">
              On{" "}
              <Link
                href="/en#social-media"
                className="text-ink underline underline-offset-4 hover:text-red"
              >
                social media
              </Link>{" "}
              I show what happens between races: gear, travel, training.{" "}
              {SOCIAL_PROFILES.map((href, index) => {
                const label = href.includes("instagram")
                  ? "Instagram"
                  : href.includes("tiktok")
                    ? "TikTok"
                    : "YouTube";
                return (
                  <span key={href}>
                    {index > 0 ? " · " : null}
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink underline underline-offset-4 hover:text-red"
                    >
                      {label}
                    </a>
                  </span>
                );
              })}
            </p>
          </section>

          <GuideAuthor lang="en" />

          {/* ── Sources ──────────────────────────────────────────────────── */}
          <section className={SECTION}>
            <h2 className="font-mono text-xs uppercase tracking-widest2 text-graphite/70">
              Sources for the technical details on this page
            </h2>
            <ul className="mt-5 max-w-2xl space-y-2 text-sm text-graphite">
              {SOURCES.map((source) => (
                <li key={source.href}>
                  <a
                    href={source.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-ink"
                  >
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-2xl text-pretty text-sm leading-relaxed text-graphite">
              Sources accessed on 28 August 2026, details on Switzerland on 23
              December, class rules and speed on 28 December 2026. Equipment,
              race formats and qualification systems change. Anyone entering an
              event should always check the current class rules and the notice of
              race.
            </p>
          </section>
        </div>
      </article>
    <div className="mx-auto max-w-4xl px-6 pb-14">
        <Link className="font-bold underline underline-offset-4" href="/en/foil-racing">Play Foil Racing 3D</Link>
      </div>
    </main>
  );
}
