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
 * iQFOiL-Pillar-Page — DEUTSCHE FASSUNG (Standardsprache, ohne Pfadpraefix).
 *
 * Inhaltlich neu aufgebaut am 29.08.2026 auf Basis des fact-gecheckten
 * Masterentwurfs „WEBSITE COPY — WAS IST iQFOiL — DE EN — 2026-08-28".
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * WAS AUS DER ALTEN FASSUNG BEWUSST VERSCHWUNDEN IST
 * ─────────────────────────────────────────────────────────────────────────────
 * Die alte Seite nannte Zahlen, die der Fact Check ausdruecklich sperrt:
 *   • Hoechstgeschwindigkeiten (35 kn / 65 km/h, persoenliche 32,3 kn).
 *     Der Fact Check fuehrt Hoechstgeschwindigkeit als ⛔ — sie schwankt zu
 *     stark, um als Klassenmerkmal zu taugen. Seit 28.12.2026 steht in der FAQ
 *     wieder eine Zahl, aber nur als Aussage der RYA («up to 35kts (65kph)»,
 *     gelesen am 28.12.2026) und ausdruecklich als Hoechstwert.
 *   • Segelgroessen (8 m² / 7,3 m²). Die Klasse hat sie per 01/2025 geaendert;
 *     der Master nennt deshalb bewusst GAR KEINE Zahl, nur „der Unterschied
 *     ist die Segelgroesse".
 *   • Boardmasse und Fluegelgroessen. Gleiche Begruendung: veraenderlich.
 * Die Erklaerungen selbst sind vollstaendig geblieben — nur die verderblichen
 * Zahlen sind raus.
 *
 * FOIL ODER FINNE (28.12.2026): Die fruehere Fassung schrieb, die Finne sei bei
 * sehr wenig Wind erlaubt. Eine Windgrenze steht in den Klassenregeln 2026
 * nicht. Regel C.6.2 (b) sagt nur: Ausschreibung oder Segelanweisung regeln,
 * was von beidem gefahren wird. Gleich steht es auf /iqfoil/rules.
 *
 * KEINE MASTLAENGE: Der Masterentwurf schreibt „unter dem Board steckt ein
 * Mast, 4,9 Meter lang". Die fruehere Fassung dieser Seite nannte, mit Quelle
 * Starboard, einen 95 cm langen FOIL-Mast. Die 4,9 m gehoeren zum Rigg, nicht
 * zum Foil — beide Angaben zusammen waeren falsch. Solange das nicht geklaert
 * ist, steht hier keine Zahl. Der Text traegt auch ohne sie.
 *
 * SCHREIBWEISE: Schweizer Hochdeutsch, durchgehend „ss", nie das Eszett.
 * Fachbegriffe der Klasse bleiben englisch — iQFOiL, Foil, Board, Rigg,
 * Upwind, Downwind, Course Racing, Slalom, Marathon, Medal Series.
 *
 * Metadata und JSON-LD liegen in der Route (`src/app/(de)/iqfoil/page.tsx`).
 */

// Gekuerzt gegenueber der Fassung vom 10.08.2026: Der alte Titel war 66 Zeichen
// lang und wurde in den Suchergebnissen abgeschnitten. Der neue traegt dieselbe
// Aussage in 45 Zeichen.
export const IQFOIL_DE_TITLE = "Was ist iQFOiL? Olympisches Windsurfen erklärt";
export const IQFOIL_DE_DESCRIPTION =
  "Die olympische Windsurf-Klasse einfach erklärt: wie das Board fliegt, warum alle dasselbe Material fahren, wie ein Rennen läuft und wo man in der Schweiz fährt.";

const H2 = "font-display text-3xl tracking-wide text-ink sm:text-4xl";
// `text-pretty` statt `text-balance`: Bei mehrzeiligen Absaetzen ist genau
// das der richtige Schalter — er verhindert das einzelne Wort auf der
// letzten Zeile, ohne wie `text-balance` alle Zeilen gleich lang zu ziehen.
const P = "mt-5 max-w-2xl text-pretty leading-relaxed text-graphite";
const SECTION = "mt-16 border-t border-hairline pt-12";

/** Kleiner, ehrlicher Herkunfts-Marker. */
function Source({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-xs uppercase tracking-widest2 text-graphite">
      {children}
    </span>
  );
}

/**
 * Sechs Fragen, seit 23.12.2026 dazu Windfoilen und Schweiz (beides wird bei
 * Google gesucht). Die frueheren sieben enthielten drei, die es nach
 * dem Fact Check nicht mehr geben darf; nachgerueckt ist nichts, was der Text
 * oben schon beantwortet.
 *
 * `structured` markiert die Fragen, die zusaetzlich als FAQPage-JSON-LD
 * ausgeliefert werden. Die Frage nach der Geschwindigkeit ist bewusst NICHT
 * dabei: Die Zahl ist ein Hoechstwert, den die RYA nennt, und kein Wert der
 * Klasse. Sie steht sichtbar auf der Seite, weil Leserinnen und Leser danach
 * fragen.
 */
export const FAQ_DE = [
  {
    q: "Was bedeutet iQFOiL?",
    a: "Der Name der Ausrüstung, die World Sailing für die olympischen Windsurf-Wettbewerbe ausgewählt hat. Es ist keine Abkürzung. Gemeint ist das Gesamtpaket aus Board, Segel und Foil.",
    structured: true,
  },
  {
    q: "Warum fliegt das Board?",
    a: "Weil die Flügel unter Wasser Auftrieb erzeugen, so wie ein Flugzeugflügel in der Luft. Ab genügend Geschwindigkeit reicht dieser Auftrieb, um Board und Fahrer anzuheben.",
    structured: true,
  },
  {
    q: "Haben wirklich alle dasselbe Material?",
    a: "Board und Foil sind in einer Altersklasse für alle gleich. In U17 und U19 ist das Board kleiner. Ab der U19 fahren Männer ein grösseres Segel als Frauen, bei den Erwachsenen auch eine längere Finne. In der U17 gibt es drei Segelgrössen zur Wahl. Im Rennen sollen Einstellung, Technik und Entscheidungen zählen, nicht der Einkauf.",
    structured: true,
  },
  {
    q: "Wie gewinnt man ein Rennen?",
    a: "Mit einem guten Start, sauberem Speed, wenigen Fehlern in den Manövern und den richtigen Entscheidungen darüber, wo auf der Bahn man fährt.",
    structured: true,
  },
  {
    q: "Wie schnell ist iQFOiL?",
    a: "Die Royal Yachting Association (RYA), der britische Segelverband, nennt bis zu 35 Knoten, rund 65 km/h. Das ist ein Höchstwert. Das Tempo hängt von Wind, Welle, Kurs und Fahrer ab.",
    structured: false,
  },
  {
    q: "Ist iQFOiL olympisch?",
    a: "Ja. Die Klasse hatte ihr olympisches Debüt bei den Spielen in Paris 2024 und löste dort das RS:X ab.",
    structured: true,
  },
  {
    q: "Was ist der Unterschied zwischen iQFOiL und Windfoilen?",
    a: "Windfoilen ist jedes Windsurfen mit einem Foil unter dem Board. iQFOiL ist eine Rennklasse davon: olympisch, mit einheitlichem Material und eigenen Klassenregeln.",
    structured: true,
  },
  {
    q: "Wie komme ich in der Schweiz zum iQFOiL?",
    a: "Über einen Segel- oder Surfclub oder den Regionalverband. In der Zentralschweiz führt zum Beispiel der RVZS ein iQFOiL-Kader von U17 bis U23.",
    structured: true,
  },
];

const FORMATS = [
  { name: "Slalom", dauer: "4–7 Minuten", art: "alle gleichzeitig, downwind, sehr schnell" },
  { name: "Course Racing", dauer: "16–23 Minuten", art: "Upwind–Downwind, taktisch" },
  { name: "Marathon", dauer: "60–90 Minuten", art: "Ausdauer, lange Distanz" },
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
    label: "Swiss Sailing Team: iQFOiL",
    href: "https://www.swiss-sailing-team.ch/classes/iqfoil/?lang=de",
  },
  {
    label: "RVZS: iQFOiL",
    href: "https://www.rvzs.ch/junioren/iq-foil/",
  },
  {
    label: "iQFOiL Class Official: Master Worlds Silvaplana 2026",
    href: "https://www.iqfoilclassofficial.org/master-worlds-silvaplana",
  },
];

export default function IqfoilDe() {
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
              <li className="text-ink">iQFOiL</li>
            </ol>
          </nav>

          <p className="eyebrow mb-5">Der Sport</p>
          <h1 className="max-w-4xl font-display text-4xl leading-[0.95] tracking-wide text-ink sm:text-5xl lg:text-6xl">
            WAS IST iQFOiL?
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink">
            iQFOiL ist die olympische Windsurfklasse. Das Board fliegt über dem
            Wasser, getragen von einem Hydrofoil, einem Flügel unter der
            Oberfläche. Ich fahre diese Klasse international und erkläre hier,
            wie sie funktioniert.
          </p>

          {/* ── 2 · Vom Windsurfen zum Fliegen ───────────────────────────── */}
          <section className={SECTION}>
            <h2 className={H2}>Vom Windsurfen zum Fliegen</h2>
            <p className={P}>
              Klassisches Windsurfen kennen die meisten: Board, Segel, Finne,
              und das Board gleitet über das Wasser. Bei iQFOiL sitzt statt der
              Finne ein Mast unter dem Board. Unten daran sind zwei Flügel: ein
              grosser vorne und ein kleiner hinten. Mast und
              Flügel zusammen heissen Foil.
            </p>

            <FoilDiagram lang="de" />

            <p className={P}>
              Bei wenig Tempo bremsen die Flügel leicht. Mit mehr Tempo erzeugen
              sie Auftrieb, nach demselben Prinzip wie ein Flugzeugflügel.
              Wasser ist rund achthundertmal dichter als Luft. Darum reicht ein
              viel kleinerer Flügel, um Board und Fahrer anzuheben. Das Board
              steigt, bis nur noch Mast und Flügel im Wasser sind. Der grösste
              Teil des Widerstands fällt weg, und es wird auf einen Schlag ruhig
              und schnell.
            </p>
            <p className={P}>
              Der Heckflügel hält die Balance. Zu viel Auftrieb, und das Foil
              schiesst aus dem Wasser. Zu wenig, und du fällst zurück. Diese
              Balance über Minuten zu halten, bei Wellen und drehendem Wind, das
              musst du wirklich lernen.
            </p>
            <GuidePhoto lang="de" photo={GUIDE_PHOTOS.markRounding} />
            <p className={P}>
              Im Video zeige ich den ganzen Ablauf, vom Abheben bis zur Halse:
            </p>
            <ArticleVideo lang="de" video={VIDEO_FOIL_FLIES} />
            <p className={P}>
              Mehr zum Fahren:{" "}
              <Link href={localizedPath("/videos/foil-jibe", "de")} className="text-ink underline underline-offset-4 hover:text-red">
                Foil-Halse lernen
              </Link>
              {" · "}
              <Link href={localizedPath("/videos/foil-light-wind", "de")} className="text-ink underline underline-offset-4 hover:text-red">
                bei wenig Wind aufs Foil kommen
              </Link>
              {" · "}
              <Link href={localizedPath("/videos", "de")} className="text-ink underline underline-offset-4 hover:text-red">
                alle Videos
              </Link>
            </p>
          </section>

          {/* ── 3 · Das Material ─────────────────────────────────────────── */}
          <section className={SECTION}>
            <h2 className={H2}>Das Material</h2>
            <p className={P}>
              iQFOiL ist eine One-Design-Klasse: In einer Altersklasse fahren
              alle das gleiche Material, also das gleiche Board,
              das gleiche Foil und den gleichen Mast für das Segel.
              Auch eine klassische Finne gehört dazu. Ob
              mit Foil oder Finne gefahren wird, legen die Ausschreibung und die
              Segelanweisungen fest. Männer und Frauen unterscheiden sich nur
              bei Segel und Finne. Alle Grössen für U17, U19 und Erwachsene
              stehen beim{" "}
              <Link href={localizedPath(IQFOIL_EQUIPMENT_PATH, "de")} className="text-ink underline underline-offset-4 hover:text-red">
                iQFOiL-Material
              </Link>
              . Was sonst erlaubt ist, steht bei den{" "}
              <Link href={localizedPath(IQFOIL_RULES_PATH, "de")} className="text-ink underline underline-offset-4 hover:text-red">
                iQFOiL-Regeln
              </Link>
              . Die Termine stehen im{" "}
              <Link href={localizedPath(IQFOIL_CALENDAR_PATH, "de")} className="text-ink underline underline-offset-4 hover:text-red">
                iQFOiL-Kalender 2027
              </Link>
              . Der nächste grosse Termin ist die{" "}
              <Link href={localizedPath(IQFOIL_WORLDS_PATH, "de")} className="text-ink underline underline-offset-4 hover:text-red">
                iQFOiL-WM 2027
              </Link>{" "}
              im Januar. <Source>Quellen: RYA, Klassenregeln 2026</Source>
            </p>
            <p className={P}>
              Trotzdem sind nicht alle gleich schnell. Gleiches Material heisst
              nur: Niemand kann sich einen Vorteil kaufen. Was bleibt, ist die
              Einstellung: Foilposition, Segeltrimm, Fussschlaufen, Flughöhe.
              Alles hängt von Wind, Welle und Kurs ab. Was heute richtig ist,
              kann morgen falsch sein.
            </p>
            <p className={P}>
              Genau das mag ich an der Klasse. Das Material ist keine Ausrede.
              Wer schneller ist, hat besser eingestellt, den Wind besser gelesen
              oder ist besser gefahren.
            </p>
          </section>

          {/* ── 4 · Wie ein Rennen funktioniert ──────────────────────────── */}
          <section className={SECTION}>
            <h2 className={H2}>Wie ein Rennen funktioniert</h2>
            <p className={P}>
              Ein Rennen beginnt an einer Startlinie zwischen zwei Marken. Alle
              starten gleichzeitig, darum zählt jede Sekunde. Wer zu früh über
              die Linie fährt, wird bestraft. Wer zu spät kommt, fährt im
              verwirbelten Wind der anderen.
            </p>
            <GuidePhoto lang="de" photo={GUIDE_PHOTOS.raceStart} className="my-10 max-w-2xl" />
            <p className={P}>
              Danach geht es um die Bojen. Gegen den Wind (Upwind) fährt man im
              Zickzack, weil es direkt nicht geht. Mit dem Wind zurück
              (Downwind) ist man deutlich schneller. Dazwischen liegen Wenden
              und Halsen. Sie entscheiden Rennen: Wer dabei vom Foil fällt,
              verliert Zeit, die kaum aufzuholen ist.
            </p>

            <CourseDiagram lang="de" />

            <p className={P}>
              Nicht jedes Rennen läuft gleich ab. Die Klasse kennt mehrere
              Formate, und welche gefahren werden, steht in der Ausschreibung des
              jeweiligen Events. Bei den Olympischen Spielen in Paris 2024 waren
              es drei:
            </p>

            {/* Eigener Scroll-Container: Die Tabelle hat drei Spalten und darf
                auf 375 px die Seite nicht seitlich schieben. */}
            <div className="mt-6 max-w-2xl overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-hairline">
                    <th className="py-3 pr-3 sm:pr-4 font-mono text-xs uppercase tracking-wider text-graphite/70 sm:tracking-widest2">
                      Format
                    </th>
                    <th className="py-3 pr-3 sm:pr-4 font-mono text-xs uppercase tracking-wider text-graphite/70 sm:tracking-widest2">
                      Dauer
                    </th>
                    <th className="py-3 font-mono text-xs uppercase tracking-wider text-graphite/70 sm:tracking-widest2">
                      Charakter
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {FORMATS.map((f) => (
                    <tr key={f.name} className="border-b border-hairline align-top">
                      <td className="py-3 pr-3 sm:pr-4 font-medium text-ink">{f.name}</td>
                      <td className="py-3 pr-3 sm:pr-4 text-graphite">{f.dauer}</td>
                      <td className="py-3 text-graphite">{f.art}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={P}>
              Nach mehreren Renntagen kamen dort die besten zehn in eine Medal
              Series mit Viertel-, Halb- und Grossfinale. Andere Events setzen
              andere Schwerpunkte. <Source>Quelle: iQFOiL Class Official</Source>
            </p>
          </section>

          {/* ── 5 · Was einen schnellen Fahrer ausmacht ──────────────────── */}
          <section className={SECTION}>
            <h2 className={H2}>Was einen schnellen Fahrer ausmacht</h2>
            <p className={P}>
              Wenn alle das gleiche Material haben, zählt alles andere:
            </p>
            <dl className="mt-6 max-w-2xl space-y-5">
              {[
                ["Start", "Volle Fahrt genau im Moment des Signals, an der richtigen Stelle der Linie. Ein schlechter Start kostet mehr, als Material je bringen könnte."],
                ["Speed und Tuning", "Schnell sein und trotzdem hoch am Wind fahren. Dazu braucht es die passende Einstellung. Die von heute Morgen ist am Nachmittag vielleicht falsch."],
                ["Manöver", "Eine Halse, bei der das Board auf dem Foil bleibt, ist Gold wert. Fällst du vom Foil, musst du zuerst wieder Tempo aufbauen."],
                ["Taktik und Strategie", "Strategie ist der Plan vor dem Start: welche Bahnseite, welcher Wind. Taktik ist, was davon übrig bleibt, wenn dreissig andere dasselbe wollen."],
                ["Balance, Fitness und Kopf", "Korrekturen im Zehntelsekundenbereich, mehrere Läufe pro Tag, Marathondistanzen. Am Ende zählt, wer im letzten Lauf noch klar denkt."],
              ].map(([titel, text]) => (
                <div key={titel}>
                  <dt className="font-body text-base font-medium text-ink">
                    {titel}
                  </dt>
                  <dd className="mt-1 text-pretty leading-relaxed text-graphite">{text}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* ── 6 · Warum iQFOiL olympisch ist ───────────────────────────── */}
          <section className={SECTION}>
            <h2 className={H2}>Warum iQFOiL olympisch ist</h2>
            <p className={P}>
              World Sailing hat iQFOiL als Material für die Windsurf-Wettbewerbe
              der Olympischen Spiele Paris 2024 bestimmt. Es löste das RS:X ab,
              das über mehrere Spiele gefahren wurde. Paris 2024 war das
              olympische Debüt der Klasse. Es gibt einen Wettbewerb für Männer
              und einen für Frauen, mit identischem Material bis auf
              Segel und Finne. <Source>Quellen: RYA, Klassenregeln 2026</Source>
            </p>
            <p className={P}>
              Viele überrascht, wie die Qualifikation funktioniert: Der
              Startplatz gehört dem Land, nicht dem Athleten. Für Paris 2024
              galt pro Nation und Wettbewerb maximal ein Startplatz. Vergeben wurden die Plätze über die
              Weltmeisterschaft, kontinentale Ausscheidungen und eine
              Last-Chance-Regatta, dazu kamen Plätze für das Gastgeberland und
              Universality-Plätze. Wer den Platz bekommt, entscheidet der
              nationale Verband nach eigenen Kriterien.{" "}
              <Source>Quelle: World Sailing</Source>
            </p>
            <p className="mt-6 max-w-2xl border-l-2 border-red pl-5 leading-relaxed text-ink">
              Das galt für Paris 2024. Für jede Ausgabe der Spiele wird das
              System neu festgelegt.
            </p>
          </section>

          {/* ── iQFOiL in der Schweiz (seit 23.12.2026) ───────────────────────
              Nur Angaben, die Swiss Sailing Team, RVZS und die Klasse selbst
              veröffentlichen; keine Namen anderer Athletinnen und Athleten. */}
          <section id="schweiz" className={`${SECTION} scroll-mt-24`}>
            <h2 className={H2}>iQFOiL in der Schweiz</h2>
            <p className={P}>
              Auf nationaler Ebene gehört iQFOiL zu den olympischen Klassen des
              Swiss Sailing Team. Darunter fördern Regionalverbände den
              Nachwuchs. Der RVZS, der Regionalverband Zentralschweiz Segeln,
              führt ein iQFOiL-Kader in den Altersklassen U17, U19 und U23. Für
              2027 bin ich dort im U23-Kader.{" "}
              <Source>Quelle: Swiss Sailing Team, RVZS</Source>
            </p>
            <p className={P}>
              Internationale Regatten kommen regelmässig auf den Silvaplanersee
              im Engadin, mein Trainingsrevier im Sommer:
            </p>
            <ul className="mt-5 max-w-2xl space-y-3 text-pretty leading-relaxed text-graphite">
              <li>
                <span className="font-medium text-ink">August 2024:</span>{" "}
                <Link
                  href={localizedPath("/media/silvaplana-worlds-2024", "de")}
                  className="text-ink underline underline-offset-4 hover:text-red"
                >
                  iQFOiL U23 Worlds
                </Link>
              </li>
              <li>
                <span className="font-medium text-ink">August 2025:</span>{" "}
                <Link
                  href={localizedPath("/media/silvaplana-2025", "de")}
                  className="text-ink underline underline-offset-4 hover:text-red"
                >
                  iQFOiL International Games
                </Link>
              </li>
              <li>
                <span className="font-medium text-ink">17. bis 21. August 2026:</span>{" "}
                iQFOiL Master World Championship und Youth &amp; Junior Games
              </li>
              <li>
                <span className="font-medium text-ink">29. August bis 1. September 2026:</span>{" "}
                <Link
                  href={localizedPath("/media/silvaplana-sm-2026", "de")}
                  className="text-ink underline underline-offset-4 hover:text-red"
                >
                  Schweizermeisterschaft Windsurfen
                </Link>
              </li>
            </ul>
            <p className={P}>
              Einsteigen kann man schon als Kind: In den Junioren- und
              Youth-Klassen ist das{" "}
              <Link href={localizedPath(IQFOIL_EQUIPMENT_PATH, "de")} className="text-ink underline underline-offset-4 hover:text-red">
                Material dem Alter angepasst
              </Link>
              , die Disziplinen bleiben dieselben. Auch der Wechsel aus dem Optimist oder
              dem 420er ist möglich. Die erste Anlaufstelle ist ein Segel- oder Surfclub in
              der Nähe oder der Regionalverband. <Source>Quelle: RVZS</Source>
            </p>
          </section>

          {/* ── 7 · Mein Weg ─────────────────────────────────────────────── */}
          <section className={SECTION}>
            <h2 className={H2}>Mein Weg</h2>
            <p className={P}>
              Mit sieben stand ich das erste Mal auf einem Brett. Seither will
              ich am liebsten jeden Tag aufs Wasser. Angefangen habe ich bei
              nationalen Nachwuchsregatten, danach kamen die internationalen:
              erst U17, dann zwei Jahre U19, inzwischen die U23- und
              Senior-Kategorie. Mit jeder Stufe steigt das Niveau, und jedes Mal
              fange ich gefühlt wieder unten an.
            </p>
            <p className={P}>
              Mein langfristiges Ziel ist es, die Schweiz an den Olympischen
              Spielen zu vertreten. Darüber entscheiden Resultate und der
              Verband, nicht Ankündigungen. Bis dahin zählt jeder Trainingstag,
              im Sommer meist auf dem Silvaplanersee.
            </p>
            <p className={P}>
              Wo ich gerade stehe, siehst du bei den{" "}
              <Link
                href="/#highlights"
                className="text-ink underline underline-offset-4 hover:text-red"
              >
                Resultaten
              </Link>
              .
            </p>
          </section>

          {/* ── 8 · iQFOiL und Wingfoil Racing ───────────────────────────── */}
          <section className={SECTION}>
            <h2 className={H2}>iQFOiL und Wingfoil Racing</h2>
            <p className={P}>
              Ich fahre neben iQFOiL auch Wingfoil Racing. Gemeinsam haben die
              beiden das Wichtigste: ein Foil unter dem Board, einen Kurs mit
              Bojen und einen Start, an dem viel hängt. Bei beiden zählt, wer am
              schnellsten um den Kurs kommt.
            </p>
            <p className={P}>
              Unterschiedlich ist der Antrieb: Beim Wingfoilen hält man einen
              aufblasbaren Wing frei in den Händen, statt ein Rigg mit Mast auf
              dem Board zu haben. Das verändert Starts, Handling und Manöver.
              Die Taktik bleibt sehr ähnlich.
            </p>
            <p className={P}>
              Für mein iQFOiL-Training ist das wertvoll: Ich treffe auf andere
              Gegner und bleibe auf dem Foil, wenn die iQFOiL-Saison Pause
              macht. Wingfoil Racing ist keine olympische Klasse. Ich fahre es,
              weil es mich besser macht. Wie der Einstieg
              gelingt, steht bei{" "}
              <Link href={localizedPath(WINGFOIL_PATH, "de")} className="text-ink underline underline-offset-4 hover:text-red">
                Wingfoil lernen
              </Link>
              . Windsurfst du schon und willst aufs Foil, hilft dir{" "}
              <Link href={localizedPath(WINDFOIL_PATH, "de")} className="text-ink underline underline-offset-4 hover:text-red">
                Windfoil lernen
              </Link>
              . Fängst du ganz neu an, beginn mit{" "}
              <Link href={localizedPath(WINDSURF_PATH, "de")} className="text-ink underline underline-offset-4 hover:text-red">
                Windsurfen lernen
              </Link>
              . Alle Foil-Arten im Vergleich findest du unter{" "}
              <Link href={localizedPath(FOILING_PATH, "de")} className="text-ink underline underline-offset-4 hover:text-red">
                Was ist Foiling?
              </Link>
            </p>
          </section>

          {/* ── 9 · Häufige Fragen ───────────────────────────────────────── */}
          <section className={SECTION}>
            <h2 className={H2}>Häufige Fragen</h2>
            <dl className="mt-8 max-w-2xl divide-y divide-hairline border-y border-hairline">
              {FAQ_DE.map((item) => (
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

          {/* ── 10 · Abschluss ───────────────────────────────────────────── */}
          <section className={SECTION}>
            <h2 className={H2}>Wenn du mehr sehen willst</h2>
            <p className={P}>
              Bilder von meinen Regatten findest du in der Galerie,
              Platzierungen bei den Resultaten. Unter Partnerschaft steht, wie
              eine Zusammenarbeit aussehen kann.
            </p>
            <p className={P}>
              Foilen geht auch ganz ohne Wind. Wie der Einstieg gelingt, steht
              bei{" "}
              <Link
                href={localizedPath(PUMPFOIL_PATH, "de")}
                className="text-ink underline underline-offset-4 hover:text-red"
              >
                Pumpfoil lernen
              </Link>
              .
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Link
                href="/#highlights"
                className="rounded-sm border border-hairline px-7 py-3.5 text-center font-mono text-xs uppercase tracking-widest2 text-ink transition-colors hover:bg-mist"
              >
                Resultate
              </Link>
              <Link
                href={localizedPath("/media", "de")}
                className="rounded-sm border border-hairline px-7 py-3.5 text-center font-mono text-xs uppercase tracking-widest2 text-ink transition-colors hover:bg-mist"
              >
                Galerie
              </Link>
              <Link
                href="/#sponsoring"
                className="rounded-sm bg-red px-7 py-3.5 text-center font-mono text-xs uppercase tracking-widest2 text-paper transition-transform hover:-translate-y-0.5"
              >
                Partnerschaft
              </Link>
            </div>

            <p className="mt-10 max-w-2xl text-pretty text-sm leading-relaxed text-graphite">
              Auf{" "}
              <Link
                href="/#social-media"
                className="text-ink underline underline-offset-4 hover:text-red"
              >
                Social Media
              </Link>{" "}
              zeige ich, was zwischen den Rennen passiert: Material, Reisen,
              Training.{" "}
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

          <GuideAuthor lang="de" />

          {/* ── Quellen ──────────────────────────────────────────────────── */}
          <section className={SECTION}>
            <h2 className="font-mono text-xs uppercase tracking-widest2 text-graphite/70">
              Quellen für die technischen Angaben auf dieser Seite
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
              Quellen abgerufen am 28. August 2026, Angaben zur Schweiz am
              23. Dezember, Klassenregeln und Tempo am 28. Dezember 2026.
              Material, Rennformate und Qualifikationssysteme ändern sich. Wer
              an einem Event startet, prüft immer die aktuellen Klassenregeln
              und die Ausschreibung.
            </p>
          </section>
        </div>
      </article>
    <div className="mx-auto max-w-4xl px-6 pb-14">
        <Link className="font-bold underline underline-offset-4" href="/foil-racing">Foil Racing 3D spielen</Link>
      </div>
    </main>
  );
}
