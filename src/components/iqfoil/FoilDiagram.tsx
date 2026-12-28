import type { Lang } from "@/lib/i18n";

/**
 * Foil-Schaubild — vollstaendig eigener Aufbau, kein fremdes Diagramm.
 *
 * Warum es hier steht: Abschnitt 2 braucht zwei Absaetze, um zu erklaeren, was
 * unter dem Board haengt. Eine schlichte Zeichnung erledigt das in zwei
 * Sekunden — und sie hat, anders als jedes Foto, keinerlei Rechtefrage.
 *
 * Bewusst schematisch statt massstabsgetreu: Die Zeichnung soll die ANORDNUNG
 * zeigen, nicht Proportionen behaupten. Seitenansicht, Fahrt nach rechts:
 * Segel oben, das Board fliegt ueber der Wasserlinie, der Mast steckt hinten,
 * wo sonst die Finne sitzt. Unten am Rumpf sitzt der grosse Frontfluegel VOR
 * dem Mast und der kleine Heckfluegel DAHINTER. Bis 28.12.2026 lagen beide
 * Fluegel falsch uebereinander; tests/windfoil.test.ts prueft die Reihenfolge.
 * Es steht keine Laengenangabe im Bild: Die Mastlaenge ist zwischen den Quellen
 * strittig, und eine gezeichnete Zahl waere eine Behauptung.
 *
 * Zugaenglichkeit: `role="img"` mit `<title>` und `<desc>`; die Beschriftungen
 * sind echter SVG-Text und skalieren mit. Keine Animation — sie braechte hier
 * keinen Erkenntnisgewinn.
 *
 * `viewBox` plus `w-full h-auto`: Das Bild bringt sein eigenes
 * Seitenverhaeltnis mit, verursacht also keinen Layoutsprung beim Laden.
 */

const COPY: Record<
  Lang,
  {
    title: string;
    desc: string;
    sail: string;
    board: string;
    water: string;
    mast: string;
    front: string;
    rear: string;
    direction: string;
    lift: string;
    caption: string;
  }
> = {
  de: {
    title: "Aufbau eines iQFOiL",
    desc: "Schaubild eines iQFOiL von der Seite: Segel und Board über der Wasserlinie. Hinten unter dem Board führt ein Mast ins Wasser. Unten am Mast sitzen vorn ein grosser Frontflügel und hinten ein kleinerer Heckflügel. Pfeile zeigen die Fahrtrichtung nach rechts und den Auftrieb am Frontflügel nach oben.",
    sail: "Segel",
    board: "Board",
    water: "Wasserlinie",
    mast: "Mast",
    front: "Frontflügel",
    rear: "Heckflügel",
    direction: "Fahrtrichtung",
    lift: "Auftrieb",
    caption:
      "Schematisch: Der Mast steckt hinten im Board. Der grosse Frontflügel trägt dich, der kleine Heckflügel dahinter hält das Board ruhig.",
  },
  en: {
    title: "How an iQFOiL is put together",
    desc: "Side view of an iQFOiL: sail and board above the waterline. At the back a mast runs from the board down into the water. At the bottom of the mast there is a large front wing ahead of it and a smaller rear wing behind it. Arrows show the direction of travel to the right and the lift on the front wing pointing upwards.",
    sail: "Sail",
    board: "Board",
    water: "Waterline",
    mast: "Mast",
    front: "Front wing",
    rear: "Rear wing",
    direction: "Direction of travel",
    lift: "Lift",
    caption:
      "Schematic: the mast is fixed at the back of the board. The large front wing carries you, and the small rear wing behind it keeps the board steady.",
  },
};

/** Titel und Beschreibung für die allgemeine Windfoil-Seite, dieselbe Zeichnung. */
const WINDFOIL_COPY: Record<Lang, { title: string; desc: string }> = {
  de: {
    title: "Aufbau eines Windfoils",
    desc: COPY.de.desc.replace("eines iQFOiL", "eines Windfoils"),
  },
  en: {
    title: "How a windfoil is put together",
    desc: COPY.en.desc.replace("an iQFOiL", "a windfoil"),
  },
};

/**
 * Mitte von Frontfluegel und Heckfluegel, linke Kante des Masts. Groesser heisst
 * weiter vorn, denn die Fahrt geht nach rechts.
 */
const FOIL = { front: 212, mast: 146, rear: 85 };

export default function FoilDiagram({ lang, subject = "iqfoil" }: { lang: Lang; subject?: "iqfoil" | "windfoil" }) {
  const c = subject === "windfoil" ? { ...COPY[lang], ...WINDFOIL_COPY[lang] } : COPY[lang];
  const id = "foil-diagram";

  return (
    <figure className="mt-8 max-w-2xl">
      <div className="overflow-hidden rounded-2xl border border-hairline bg-mist p-4 sm:p-6">
        <svg
          viewBox="0 0 520 380"
          className="h-auto w-full"
          role="img"
          aria-labelledby={`${id}-title ${id}-desc`}
        >
          <title id={`${id}-title`}>{c.title}</title>
          <desc id={`${id}-desc`}>{c.desc}</desc>

          <defs>
            <marker
              id={`${id}-arrow`}
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M0,0 L10,5 L0,10 z" fill="#c8102e" />
            </marker>
          </defs>

          {/* Wasser */}
          <rect x="0" y="216" width="520" height="164" fill="#dbe4ea" />
          <line x1="0" y1="216" x2="520" y2="216" stroke="#7d8b96" strokeWidth="2" />

          {/* Segel — schlichtes Dreieck, kein Markenzeichen */}
          <path d="M250 25 L250 190 L192 190 Z" fill="#c8102e" fillOpacity="0.85" />
          <line x1="250" y1="25" x2="250" y2="190" stroke="#0a0e14" strokeWidth="3" />

          {/* Board ueber der Wasserlinie: es fliegt. Bug rechts. */}
          <path
            d="M120 186 L352 186 Q372 192 352 198 L120 198 Q106 192 120 186 Z"
            fill="#0a0e14"
          />

          {/* Foil-Mast, hinten im Board */}
          <rect x={FOIL.mast} y="190" width="11" height="107" rx="3" fill="#0a0e14" />
          {/* Rumpf, laengs in Fahrtrichtung */}
          <rect x="80" y="292" width="140" height="6" rx="3" fill="#3c4a57" />
          {/* Frontfluegel — Profil, gross, vor dem Mast */}
          <path
            transform={`translate(${FOIL.front} 294)`}
            d="M-42 4 Q-8 -10 24 -8 Q42 -6 42 0 Q42 7 24 7 Q-8 8 -42 4 Z"
            fill="#0a0e14"
          />
          {/* Heckfluegel — Profil, klein, hinter dem Mast */}
          <path
            transform={`translate(${FOIL.rear} 295)`}
            d="M-23 3 Q-5 -5 13 -4 Q23 -3 23 0 Q23 5 13 5 Q-5 6 -23 3 Z"
            fill="#3c4a57"
          />

          {/* Auftrieb, am Frontfluegel */}
          <line
            x1={FOIL.front}
            y1="280"
            x2={FOIL.front}
            y2="232"
            stroke="#c8102e"
            strokeWidth="3"
            markerEnd={`url(#${id}-arrow)`}
          />
          <text x="226" y="264" className="fill-red font-mono" fontSize="22">
            {c.lift}
          </text>

          {/* Fahrtrichtung */}
          <line
            x1="341"
            y1="120"
            x2="431"
            y2="120"
            stroke="#c8102e"
            strokeWidth="3"
            markerEnd={`url(#${id}-arrow)`}
          />
          <text x="386" y="104" textAnchor="middle" className="fill-red font-mono" fontSize="22">
            {c.direction}
          </text>

          {/* Beschriftungen mit feinen Fuehrungslinien */}
          <g className="fill-ink font-mono" fontSize="22">
            <line x1="248" y1="80" x2="182" y2="80" stroke="#7d8b96" />
            <text x="174" y="86" textAnchor="end">{c.sail}</text>

            <line x1="352" y1="190" x2="400" y2="172" stroke="#7d8b96" />
            <text x="406" y="178">{c.board}</text>

            <line x1="144" y1="250" x2="112" y2="250" stroke="#7d8b96" />
            <text x="104" y="257" textAnchor="end">{c.mast}</text>

            <line x1="236" y1="304" x2="264" y2="326" stroke="#7d8b96" />
            <text x="270" y="334">{c.front}</text>

            <line x1="86" y1="303" x2="86" y2="324" stroke="#7d8b96" />
            <text x="86" y="346" textAnchor="middle">{c.rear}</text>
          </g>

          <text x="512" y="240" textAnchor="end" className="fill-graphite font-mono" fontSize="20">
            {c.water}
          </text>
        </svg>
      </div>
      <figcaption className="mt-3 text-sm leading-relaxed text-graphite">
        {c.caption}
      </figcaption>
    </figure>
  );
}
