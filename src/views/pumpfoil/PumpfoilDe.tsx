import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/site";
import { SECTION_ID, formatDate, localizedPath, sectionHref } from "@/lib/i18n";
import {
  LESSON_STATUS,
  LESSON_STATUS_DATE,
  PUMPFOIL_FAQ,
  PUMPFOIL_NAME,
  PUMPFOIL_SOURCES,
  PUMPFOIL_UPDATED,
  lessonMailto,
} from "@/lib/pumpfoil";
import { SPOTS_PATH } from "@/lib/pumpfoil-spots";
import { FOILING_PATH } from "@/lib/foiling";
import { WINGFOIL_PATH } from "@/lib/wingfoil";
import ArticleVideo from "@/components/ArticleVideo";
import GuideAuthor from "@/components/guide/GuideAuthor";
import { getVideoPage } from "@/lib/videos";
import PumpfoilDiagram from "@/components/pumpfoil/PumpfoilDiagram";
import PumpfoilGear from "@/components/pumpfoil/PumpfoilGear";

/**
 * Pumpfoil-Lernseite — DEUTSCHE FASSUNG (Standardsprache, ohne Pfadpraefix).
 *
 * Angelegt am 02.10.2026. Zielgruppe: Menschen, die Pumpfoil lernen wollen und
 * spaeter vielleicht Lektionen bei Devin nehmen moechten. Die Seite soll
 * zuerst wirklich helfen — die Lektionen sind ein ehrlicher Ausblick am Ende,
 * kein Verkaufstext.
 *
 * QUELLENLAGE: Die Erklaerungen sind allgemeines, unstrittiges Grundwissen
 * zum Pumpfoilen. Zahlen zu Fluegel, Mast, Board, Steg und Materialpreis
 * stehen seit 26.12.2026 mit Quelle und Datum in src/lib/pumpfoil-gear.ts,
 * sonst nirgends. Einzige Ausnahme seit 28.12.2026: die Lerndauer in der FAQ,
 * nur als Aussage genannter Quellen (PUMPFOIL_SOURCES in src/lib/pumpfoil.ts).
 * Ueber Devin steht hier nur, was auf der Website bereits belegt ist: iQFOiL-
 * und Wingfoil-Racer aus der Schweiz, faehrt auch Pumpfoil (siehe About.tsx).
 *
 * Was hier bewusst NICHT steht, steht in src/lib/pumpfoil.ts.
 *
 * SCHREIBWEISE: Schweizer Hochdeutsch, durchgehend „ss", nie das Eszett.
 * Metadata und JSON-LD liegen in der Route (`src/app/(de)/pumpfoil/page.tsx`).
 */

const H2 = "font-display text-3xl tracking-wide text-ink sm:text-4xl";
const P = "mt-5 max-w-2xl text-pretty leading-relaxed text-graphite";
const SECTION = "mt-16 scroll-mt-24 border-t border-hairline pt-12";
const LINK = "text-ink underline underline-offset-4 hover:text-red";

const TOC = [
  { id: "was-ist-pumpfoil", label: "Was ist Pumpfoil?" },
  { id: "voraussetzungen", label: "Was du mitbringen solltest" },
  { id: "anleitung", label: "In 5 Schritten" },
  { id: "erste-schritte", label: "Die ersten Schritte" },
  { id: "fehler", label: "Häufige Fehler" },
  { id: "ausruestung", label: "Ausrüstung" },
  { id: "groesse", label: "Grösse nach Gewicht" },
  { id: "preis", label: "Preis" },
  { id: "steg", label: "Der richtige Steg" },
  { id: "sicherheit", label: "Sicherheit" },
  { id: "lektionen", label: "Lektionen bei mir" },
  { id: "fragen", label: "Häufige Fragen" },
];

const PREREQUISITES = [
  ["Sicher schwimmen", "Du fällst oft ins Wasser, manchmal ins Tiefe. Sicheres Schwimmen ist die Grundlage für alles andere."],
  ["Grundfitness", "Pumpen ist intensiv, vor allem für Beine und Rumpf. Die ersten Flüge dauern oft nur wenige Sekunden. Das ist normal."],
  ["Gefühl fürs Board", "Erfahrung vom Surfen, Wakeboarden, Wingfoilen, Skaten oder Snowboarden hilft beim Gleichgewicht. Zwingend ist sie nicht."],
  ["Geduld", "Pumpfoil braucht viele Versuche. Wer nach den ersten Stürzen weitermacht, wird belohnt, aber nicht am ersten Tag."],
  ["Gesundheit", "Wer Beschwerden an Knien, Rücken oder Schultern hat, klärt vorher ärztlich ab, ob die Belastung passt."],
];

const STEPS = [
  ["An Land beginnen", "Übe die Bewegung trocken: Surfstellung, leicht in den Knien, dann rhythmisch belasten und entlasten. Lass dir zeigen, wo deine Füsse auf dem Board stehen. Sie entscheiden später, ob das Board steigt oder taucht."],
  ["Das Fluggefühl mit Hilfe holen", "Viele lernen das Fliegen zuerst mit Antrieb von aussen: hinter einem Boot, mit einem Wing oder im Ausland auf einem E-Foil, das in der Schweiz verboten ist. So spürst du, wie das Foil reagiert, bevor du selbst für das Tempo sorgen musst. Ein Muss ist das nicht, es kann den Einstieg aber erleichtern."],
  ["Der erste Dockstart", "Am Steg nimmst du Anlauf, springst mit dem Board aufs Wasser und landest mit beiden Füssen gleichzeitig. Gleite zuerst nur. Klappt das, pumpst du gleich nach der Landung los. Die ersten Versuche enden meist nach wenigen Metern. Prüfe vorher die Wassertiefe und ob der Steg genutzt werden darf."],
  ["Kurz und oft", "Lieber viele kurze Versuche mit Pausen als wenige bis zur Erschöpfung. Mit müden Beinen werden Stürze unkontrollierter."],
  ["Länger fliegen", "Sitzt der Rhythmus, kommen Kurven, längere Strecken und irgendwann der Start ohne Steg dazu. Jede neue Stufe beginnt wieder mit ein paar unsauberen Versuchen."],
];

const MISTAKES = [
  ["Zu hektisch pumpen", "Kraft allein hält das Board nicht in der Luft. Ein ruhiger, gleichmässiger Rhythmus trägt weiter als schnelles, hartes Pumpen."],
  ["Gewicht zu weit hinten", "Das Board steigt zu steil, das Foil kommt an die Oberfläche, und du fällst. Umgekehrt lässt zu viel Gewicht vorn die Nase eintauchen."],
  ["Zu hoch fliegen", "Kommt der Frontflügel zu nah an die Wasseroberfläche, verliert er Auftrieb, und das Board fällt ab. Anfangs ist niedriger fliegen sicherer."],
  ["Steife Beine, Blick nach unten", "Wer aufs Board schaut, verliert Balance und Richtung. Blick nach vorn, Knie locker."],
  ["Zu kleiner Frontflügel", "Kleine, schnelle Flügel sind für Geübte. Für den Einstieg trägt ein grösserer Flügel bei wenig Tempo deutlich besser."],
  ["Zu wenig Wassertiefe", "Läuft der Mast auf Grund, stoppt das Board abrupt. Das kann zu Verletzungen und Materialschäden führen."],
];

const EQUIPMENT = [
  ["Board", "Kurz, leicht und meist mit wenig Volumen. Viele Pumpfoilboards tragen dich im Stand nicht. Sie funktionieren erst in Bewegung."],
  ["Foil", "Mast, Rumpf, Frontflügel und Heckflügel. Pumpfoil-Frontflügel sind oft lang und schmal, weil sie damit effizient gleiten. Für den Anfang zählt vor allem genug Auftrieb bei wenig Tempo."],
  ["Schutz", "Helm und Prallschutzweste schützen bei Stürzen vor Board und Foil. Je nach Wassertemperatur kommt ein Neoprenanzug dazu."],
  ["Testen vor dem Kauf", "Wo es möglich ist, zuerst mieten oder bei einer Schule mit Material lernen. So merkst du, was zu dir passt, bevor du investierst."],
];

const SAFETY = [
  ["Genug Wassertiefe", "deutlich mehr, als dein Mast lang ist. Das Foil darf nie den Grund berühren."],
  ["Abstand halten", "zu Schwimmenden, Booten, Stegen und anderen Foilern. Die Flügel eines Foils sind hart und haben scharfe Kanten."],
  ["Richtig fallen", "weg vom Foil, möglichst flach aufs Wasser, die Arme schützen den Kopf. Board und Foil erst greifen, wenn sie ruhig liegen."],
  ["Nur, wo es erlaubt ist", "Viele Stege sind privat oder für Schiffe reserviert, und die Regeln unterscheiden sich je nach See und Gemeinde. Frag vorher nach."],
  ["Nicht allein", "Jemand am Ufer weiss, wo du bist. Bei Gewitter, Kälte oder schlechter Sicht bleibst du an Land."],
  ["Im Notfall", "Sanitätsnotruf 144, allgemeiner Notruf 112."],
];

/** Lehrvideo zu den fünf Schritten; undefined, solange es auf YouTube privat ist. */
const STEPS_VIDEO = getVideoPage("learn-pump-foiling");

const VIDEO_STEPS = [
  ["Bauchstart", "Mit den Beinen kräftig vom Steg abstossen und bäuchlings gleiten. So spürst du das Foil, bevor du stehen musst. Reinfallen gehört dazu."],
  ["Start auf den Füssen", "Danach vom Steg direkt auf die Füsse starten, nicht aus der Bauchlage aufstehen."],
  ["Gleiten", "Noch nicht pumpen. Bleib ruhig stehen und gleite so weit wie möglich."],
  ["Erste Pumps", "Erst wenn das Gleiten sitzt, kommt die Pumpbewegung dazu. Such zuerst den Rhythmus, nicht die Kraft."],
  ["Zusammensetzen", "Start, Gleiten und Pumpen in einem Versuch. Ziel der ersten Session: drei kontrollierte Pumps am Stück."],
];

export default function PumpfoilDe() {
  const mailto = lessonMailto(CONTACT_EMAIL, "de");

  return (
    <main>
      <article className="section-pad !pt-24 sm:!pt-28 md:!pt-40 lg:!pt-48 bg-white">
        <div className="mx-auto max-w-content">
          <nav aria-label="Brotkrumennavigation" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-widest2 text-graphite/70">
              <li>
                <Link href={localizedPath("/", "de")} className="hover:text-ink">
                  Startseite
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-ink">{PUMPFOIL_NAME.de}</li>
            </ol>
          </nav>

          <p className="eyebrow mb-5">Foil-Einstieg</p>
          <h1 className="max-w-4xl font-display text-4xl leading-[0.95] tracking-wide text-ink sm:text-5xl lg:text-6xl">
            PUMPFOIL LERNEN
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink">
            Pumpfoilen lernst du am besten an einem Steg: zuerst gleiten, dann
            pumpen. Du brauchst keinen Wind, keine Welle und keinen Motor, denn
            du treibst das Board nur mit dem Körper an. Hier findest du die
            Schritte, die passende Grösse für dein Gewicht, Preise, häufige
            Fehler und Tipps zur Sicherheit.
          </p>
          <p className={P}>
            Ich bin Devin Hauser, iQFOiL- und Wingfoil-Racer aus der Schweiz.
            Neben den Rennklassen fahre ich auch Pumpfoil. Lektionen bei mir
            sind in Planung, aber noch nicht buchbar:{" "}
            <a href="#lektionen" className={LINK}>
              hier steht der aktuelle Stand
            </a>
            .
          </p>
          <p className="mt-5 max-w-2xl border-l-2 border-red pl-5 text-sm leading-relaxed text-ink">
            Diese Seite ist eine Orientierung. Sie ersetzt keine Einführung am
            Wasser durch eine ausgebildete Lehrperson.
          </p>

          <nav aria-label="Auf dieser Seite" className="mt-10 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest2 text-graphite/70">
              Auf dieser Seite
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {TOC.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="inline-block rounded-sm border border-hairline px-3 py-2 text-sm text-ink transition-colors hover:bg-mist"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* ── Was ist Pumpfoil? ────────────────────────────────────────── */}
          <section id="was-ist-pumpfoil" className={SECTION}>
            <h2 className={H2}>Was ist Pumpfoil?</h2>
            <p className={P}>
              Beim Pumpfoil stehst du auf einem kurzen, leichten Board. Darunter
              sitzt ein Foil: ein Mast, an dessen unterem Ende ein grosser
              Frontflügel und ein kleiner Heckflügel befestigt sind. Sobald das
              Board genug Tempo hat, erzeugt der Frontflügel Auftrieb und hebt
              das Board aus dem Wasser, nach demselben Prinzip wie ein
              Flugzeugflügel.
            </p>
            <p className={P}>
              Das Besondere: Es gibt keinen Antrieb von aussen. Kein Wind im
              Segel, kein Zug von einem Boot, keine Welle, die schiebt. Das
              Tempo entsteht durch die Pumpbewegung: Du belastest das Board
              rhythmisch und entlastest es wieder. Dabei bewegt sich der
              Frontflügel in einer flachen Welle durchs Wasser, ähnlich wie die
              Schwanzflosse eines Delfins, und schiebt dich nach vorn.
            </p>

            <PumpfoilDiagram lang="de" />

            <p className={P}>
              Gestartet wird meistens von einem Steg. Das heisst Dockstart:
              Anlauf, Sprung, Landung auf dem Board, dann pumpen. Viele
              Pumpfoilboards haben so wenig Volumen, dass sie dich im Stand
              nicht tragen. Alles beginnt deshalb aus der Bewegung, und wer
              aufhört zu pumpen, sinkt ein.
            </p>
            <p className={P}>
              Die Pumpbewegung ist auch in anderen Foil-Disziplinen wertvoll:
              Beim Wingfoilen hilft sie zum Beispiel, bei wenig Wind früher ins
              Fliegen zu kommen.
            </p>
          </section>

          {/* ── Voraussetzungen ──────────────────────────────────────────── */}
          <section id="voraussetzungen" className={SECTION}>
            <h2 className={H2}>Was du mitbringen solltest</h2>
            <dl className="mt-6 max-w-2xl space-y-5">
              {PREREQUISITES.map(([titel, text]) => (
                <div key={titel}>
                  <dt className="font-body text-base font-medium text-ink">{titel}</dt>
                  <dd className="mt-1 text-pretty leading-relaxed text-graphite">{text}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* ── Anleitung: Reihenfolge aus dem eigenen Video ─────────────── */}
          <section id="anleitung" className={SECTION}>
            <h2 className={H2}>Pumpfoil lernen in 5 Schritten</h2>
            <p className={P}>
              So kannst du am Steg anfangen, vom ersten Gleiten bis zu den
              ersten Pumps. Die{" "}
              <a
                href={PUMPFOIL_SOURCES.de.items[0].href}
                target="_blank"
                rel="noopener noreferrer"
                className={LINK}
              >
                Einsteigerlektion auf mobilesport.ch
              </a>
              , einer Schweizer Plattform für Sportunterricht, geht ähnlich vor:
              Im Wasser kommt zuerst das Gleiten, auch auf dem Bauch, und erst
              danach der Start vom Steg.
              {STEPS_VIDEO && " Das Video ist auf Englisch und dauert gut drei Minuten, die Schritte stehen darunter."}
            </p>
            {STEPS_VIDEO && (
              <>
                <ArticleVideo lang="de" video={STEPS_VIDEO.video} />
                <p className="mt-3 text-sm">
                  <Link href={localizedPath(`/videos/${STEPS_VIDEO.slug}`, "de")} className={LINK}>
                    Zeitmarken und ganzer Text zum Video
                  </Link>
                </p>
              </>
            )}
            <ol className="mt-8 max-w-2xl space-y-6">
              {VIDEO_STEPS.map(([title, text], index) => (
                <li key={title} className="grid grid-cols-[2.25rem,1fr] gap-x-3">
                  <span aria-hidden className="font-mono text-sm tabular-nums text-red">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-body text-base font-medium text-ink">{title}</h3>
                    <p className="mt-1 text-pretty leading-relaxed text-graphite">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* ── Erste Schritte — echte Reihenfolge, deshalb nummeriert ───── */}
          <section id="erste-schritte" className={SECTION}>
            <h2 className={H2}>Die ersten Schritte</h2>
            <p className={P}>
              Der Weg zum ersten längeren Flug ist für fast alle ähnlich. Wie
              schnell er geht, ist sehr unterschiedlich. Zahlen dazu stehen bei
              den{" "}
              <a href="#fragen" className={LINK}>
                häufigen Fragen
              </a>
              .
            </p>
            <ol className="mt-6 max-w-2xl space-y-6">
              {STEPS.map(([titel, text], index) => (
                <li key={titel} className="grid grid-cols-[2.25rem,1fr] gap-x-3">
                  <span
                    aria-hidden
                    className="font-mono text-sm tabular-nums text-red"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <p className="font-body text-base font-medium text-ink">{titel}</p>
                    <p className="mt-1 text-pretty leading-relaxed text-graphite">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* ── Häufige Fehler ───────────────────────────────────────────── */}
          <section id="fehler" className={SECTION}>
            <h2 className={H2}>Häufige Fehler</h2>
            <dl className="mt-6 max-w-2xl space-y-5">
              {MISTAKES.map(([titel, text]) => (
                <div key={titel}>
                  <dt className="font-body text-base font-medium text-ink">{titel}</dt>
                  <dd className="mt-1 text-pretty leading-relaxed text-graphite">{text}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* ── Ausrüstung ───────────────────────────────────────────────── */}
          <section id="ausruestung" className={SECTION}>
            <h2 className={H2}>Ausrüstung</h2>
            <p className={P}>
              Pumpfoil-Material ist spezialisiert. Was passt, hängt von
              deinem Gewicht, deinem Können und dem Spot ab. Konkrete Grössen
              findest du gleich danach.
            </p>
            <dl className="mt-6 max-w-2xl space-y-5">
              {EQUIPMENT.map(([titel, text]) => (
                <div key={titel}>
                  <dt className="font-body text-base font-medium text-ink">{titel}</dt>
                  <dd className="mt-1 text-pretty leading-relaxed text-graphite">{text}</dd>
                </div>
              ))}
            </dl>
          </section>

          <PumpfoilGear lang="de" ids={{ size: "groesse", price: "preis", dock: "steg" }} />

          {/* ── Sicherheit ───────────────────────────────────────────────── */}
          <section id="sicherheit" className={SECTION}>
            <h2 className={H2}>Sicherheit</h2>
            <ul className="mt-6 max-w-2xl space-y-4">
              {SAFETY.map(([titel, text]) => (
                <li key={titel} className="text-pretty leading-relaxed text-graphite">
                  <span className="font-medium text-ink">{titel}:</span> {text}
                </li>
              ))}
            </ul>
            <p className={P}>
              Wo es in der Schweiz einen Pumpfoil-Steg und Kurse gibt und welche
              Regeln auf dem See gelten, steht unter{" "}
              <Link href={localizedPath(SPOTS_PATH, "de")} className={LINK}>
                Pumpfoil-Spots Schweiz
              </Link>
              .
            </p>
            <p className="mt-6 max-w-2xl border-l-2 border-red pl-5 leading-relaxed text-ink">
              Diese Hinweise sind eine Orientierung. Sie ersetzen keine
              Einführung am Wasser durch eine ausgebildete Lehrperson.
            </p>
          </section>

          {/* ── Lektionen — ehrlicher Stand, kein Angebot ────────────────── */}
          <section id="lektionen" className={SECTION}>
            <h2 className={H2}>Pumpfoil-Lektionen bei mir</h2>
            <p className={P}>
              Ich plane, Pumpfoil-Lektionen anzubieten. Bevor jemand bei mir auf
              dem Wasser steht, müssen ein paar Dinge geklärt sein. Deshalb ist
              heute noch nichts davon buchbar.
            </p>

            <div className="card-surface mt-8 max-w-2xl p-6 sm:p-8">
              <p className="mb-5 font-mono text-xs uppercase tracking-widest2 text-graphite/70">
                Stand {formatDate(LESSON_STATUS_DATE, "de")}
              </p>
              <dl className="space-y-4">
                {LESSON_STATUS.de.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-hairline pb-4 last:border-b-0 last:pb-0"
                  >
                    <dt className="font-mono text-xs uppercase tracking-widest2 text-graphite/70">
                      {item.label}
                    </dt>
                    <dd className="font-body text-base text-ink">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <p className={P}>
              Wenn du später bei mir Pumpfoil lernen möchtest, schreib mir eine
              E-Mail. Hilfreich sind drei Angaben: in welcher Region du lernen
              möchtest, welche Erfahrung du auf dem Wasser hast und wann du
              grundsätzlich Zeit hättest. Deine E-Mail hilft mir einzuschätzen,
              wie gross das Interesse ist und in welchen Regionen Lektionen
              gewünscht sind. Sie ist keine Buchung und kein Platz auf einer
              Warteliste und verpflichtet dich zu nichts. Sobald ein konkretes
              Angebot feststeht, aktualisiere ich diese Seite.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <a
                href={mailto}
                className="rounded-sm bg-red px-7 py-3.5 text-center font-mono text-xs uppercase tracking-widest2 text-white transition-transform hover:-translate-y-0.5"
              >
                Interesse per E-Mail melden
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-block break-all py-3 font-mono text-sm text-ink underline underline-offset-4 hover:text-red"
              >
                {CONTACT_EMAIL}
              </a>
            </div>

            <p className="mt-8 max-w-2xl text-pretty text-sm leading-relaxed text-graphite">
              Wer schon jetzt loslegen will, lernt am besten bei einer
              Wassersportschule mit ausgebildeten Lehrpersonen. Wie ich mit
              E-Mails umgehe, steht in der{" "}
              <Link href={localizedPath("/privacy-policy", "de")} className={LINK}>
                Datenschutzerklärung
              </Link>
              .
            </p>
          </section>

          {/* ── Häufige Fragen ───────────────────────────────────────────── */}
          <section id="fragen" className={SECTION}>
            <h2 className={H2}>Häufige Fragen</h2>
            <dl className="mt-8 max-w-2xl divide-y divide-hairline border-y border-hairline">
              {PUMPFOIL_FAQ.de.map((item) => (
                <div key={item.q} className="py-6">
                  <dt className="font-body text-base font-medium text-ink">{item.q}</dt>
                  <dd className="mt-2 text-pretty leading-relaxed text-graphite">{item.a}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-10 max-w-2xl text-sm font-medium text-ink">{PUMPFOIL_SOURCES.de.heading}</p>
            <ul className="mt-2 max-w-2xl space-y-1 text-sm leading-relaxed text-graphite">
              {PUMPFOIL_SOURCES.de.items.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ink">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <GuideAuthor lang="de" contact={false} />

          {/* ── Weiter ───────────────────────────────────────────────────── */}
          <section className={SECTION}>
            <h2 className={H2}>Mehr vom Foil</h2>
            <p className={P}>
              Wie das Foil im Rennsport funktioniert, erkläre ich auf der Seite
              zu iQFOiL, der olympischen Windsurfklasse. Wer ich bin und wofür
              ich trainiere, steht auf der Startseite.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <Link
                href={localizedPath(SPOTS_PATH, "de")}
                className="rounded-sm border border-hairline px-7 py-3.5 text-center font-mono text-xs uppercase tracking-widest2 text-ink transition-colors hover:bg-mist"
              >
                Pumpfoil-Spots Schweiz
              </Link>
              <Link
                href={localizedPath(WINGFOIL_PATH, "de")}
                className="rounded-sm border border-hairline px-7 py-3.5 text-center font-mono text-xs uppercase tracking-widest2 text-ink transition-colors hover:bg-mist"
              >
                Wingfoil lernen
              </Link>
              <Link
                href={localizedPath(FOILING_PATH, "de")}
                className="rounded-sm border border-hairline px-7 py-3.5 text-center font-mono text-xs uppercase tracking-widest2 text-ink transition-colors hover:bg-mist"
              >
                Was ist Foiling?
              </Link>
              <Link
                href={localizedPath("/videos", "de")}
                className="rounded-sm border border-hairline px-7 py-3.5 text-center font-mono text-xs uppercase tracking-widest2 text-ink transition-colors hover:bg-mist"
              >
                Foil-Videos
              </Link>
              <Link
                href={localizedPath("/iqfoil", "de")}
                className="rounded-sm border border-hairline px-7 py-3.5 text-center font-mono text-xs uppercase tracking-widest2 text-ink transition-colors hover:bg-mist"
              >
                Was ist iQFOiL?
              </Link>
              <Link
                href={sectionHref("de", SECTION_ID.about)}
                className="rounded-sm border border-hairline px-7 py-3.5 text-center font-mono text-xs uppercase tracking-widest2 text-ink transition-colors hover:bg-mist"
              >
                Über mich
              </Link>
            </div>
            <p className="mt-10 font-mono text-xs uppercase tracking-widest2 text-graphite/70">
              Zuletzt überarbeitet am {formatDate(PUMPFOIL_UPDATED, "de")}
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
