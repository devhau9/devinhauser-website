import Link from "next/link";
import { SECTION_ID, localizedPath, type Lang } from "@/lib/i18n";
import { brandText } from "@/components/BrandText";
import { RESULTS, RESULTS_PATH } from "@/lib/results";

// Kompakte Ergebnis-Sektion für die Personal-Brand-Startseite: KEINE
// vollständige Resultat-Datenbank. Ziel ist der 10–15-Sekunden-Eindruck
// (internationale Erfahrung, mehrere WM/EM, starke Einzelresultate, nationale
// Podestplätze). Die vollständige Historie bleibt intern in der
// Resultate-Masterliste / Obsidian.
//
// Die Resultate selbst samt Belegen stehen seit 25.12.2026 in src/lib/results.ts,
// weil die Seite /resultate dieselbe Liste zeigt.

const COPY: Record<
  Lang,
  {
    eyebrow: string;
    intro: string;
    selectedHeading: string;
    note: string;
    all: string;
  }
> = {
  de: {
    eyebrow: "Racing",
    intro: "RESULTATE UND REGATTEN",
    selectedHeading: "Ausgewählte Resultate",
    note: "Eine Auswahl. Bilder zu vielen Regatten findest du in der Galerie.",
    all: "Alle Resultate und Regatten",
  },
  en: {
    eyebrow: "Racing",
    intro: "RESULTS AND REGATTAS",
    selectedHeading: "Selected Results",
    note: "A selection. You will find photos from many regattas in the gallery.",
    all: "All results and regattas",
  },
};

/**
 * Rang im Feld als Skala von 1 bis Feldgrösse (seit 31.10.2026).
 *
 * Zeigt ausschliesslich die zwei belegten Zahlen der Zeile, gelesen aus
 * `placement` und `suffix` — keine Prozentzahl, kein «besser als X %». Der
 * Punkt gleitet beim ersten Sichtbarwerden an seine Stelle (globals.css,
 * `.field-dot`); ohne Animation steht er sofort dort. Für Screenreader
 * unsichtbar: Der Text daneben sagt bereits «2. von 27».
 */
function FieldScale({ placement, suffix }: { placement: string; suffix?: string }) {
  const rank = parseInt(placement, 10);
  const field = parseInt(suffix?.match(/\d+/)?.[0] ?? "", 10);
  if (!Number.isFinite(rank) || !Number.isFinite(field) || field < 2 || rank > field) return null;
  const position = ((rank - 1) / (field - 1)) * 100;

  return (
    <span aria-hidden="true" className="mt-3 flex max-w-xs items-center gap-2 font-mono text-[10px] text-graphite/60">
      <span>1</span>
      <span className="relative h-px flex-1 bg-ink/15">
        <span
          className="field-dot absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red"
          style={{ left: `${position}%` }}
        />
      </span>
      <span>{field}</span>
    </span>
  );
}

export default function Highlights({ lang }: { lang: Lang }) {
  const c = COPY[lang];

  return (
    <section id={SECTION_ID.results} className="section-pad bg-white">
      <div className="reveal mx-auto max-w-content">
        <p className="eyebrow mb-5">{c.eyebrow}</p>
        <h2 className="max-w-3xl font-display text-4xl leading-[0.95] tracking-wide text-ink sm:text-5xl lg:text-6xl">
          {c.intro}
        </h2>

        {/* Ausgewählte starke Resultate.
            10.08.2026 — BILD ENTFERNT, RECHTEGRUND:
            Hier stand /images/highlights-iqfoil-cadiz.jpg. Die EXIF-Daten der
            Datei weisen sie eindeutig als Fremdmaterial aus:
              Artist    = "SAILING ENERGY"
              Copyright = "© Sailing Energy / iQFOiL ..."
            Im Vault ist SailingEnergy-Material durchgehend und ausdrücklich als
            NICHT freigegeben geführt („Gruppe A"). Ein öffentlich
            ausgeliefertes Bild mit fremdem Copyright-Vermerk ist ein reales
            Rechterisiko, kein theoretisches — deshalb entfernt statt nur
            markiert. Die Sektion läuft jetzt einspaltig, was ihr nicht
            schadet: die Resultatliste ist der Inhalt. */}
        <div className="mt-16">
          <div className="min-w-0">
            <h3 className="font-mono text-xs uppercase tracking-widest2 text-graphite/70">
              {c.selectedHeading}
            </h3>
            <div className="mt-6 divide-y divide-hairline border-y border-hairline">
              {RESULTS[lang].filter((r) => !r.pageOnly).map((r) => (
                <div
                  key={`${r.placement}-${r.event}-${r.context}`}
                  className="flex items-baseline gap-5 py-5"
                >
                  <span className="w-20 shrink-0 sm:w-24">
                    <span className="font-display text-2xl tracking-wide text-red sm:text-3xl">
                      {r.placement}
                    </span>
                    {/* 22.08.2026: vorher `text-[10px]`. Der Zusatz trägt eine
                        Information — „16." allein sagt nichts, „16. von 45"
                        sagt alles — und muss deshalb auch auf dem Telefon
                        lesbar sein. Jetzt 12px, dieselbe Grösse wie die
                        Ereigniszeile rechts. Die Rangfolge bleibt: Die
                        Platzierung darüber steht in 24px Display-Schrift
                        (sm:30px), der Zusatz gedämpft in Mono. */}
                    {r.suffix ? (
                      <span className="mt-0.5 block font-mono text-xs uppercase tracking-widest2 text-graphite/60">
                        {r.suffix}
                      </span>
                    ) : null}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-body text-base text-ink">
                      {r.event}
                    </span>
                    {/* `brandText`: Die Kontextzeile steht per CSS in
                        Versalien. Aus „iQFOiL" wuerde dabei „IQFOIL" — die
                        Schreibweise der Klasse ist aber verbindlich, deshalb
                        wird nur dieser eine Token davon ausgenommen. */}
                    <span className="mt-0.5 block font-mono text-xs uppercase tracking-widest2 text-graphite/60">
                      {brandText(r.context)}
                    </span>
                    <FieldScale placement={r.placement} suffix={r.suffix} />
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm italic leading-relaxed text-graphite">
              {c.note}
            </p>
            <Link
              href={localizedPath(RESULTS_PATH, lang)}
              className="mt-4 inline-flex min-h-[44px] items-center text-ink underline underline-offset-4 hover:text-red"
            >
              {c.all}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
