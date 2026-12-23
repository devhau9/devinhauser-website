import type { Lang } from "@/lib/i18n";

/**
 * Wingfoil-Schaubild: eigene Zeichnung in der Bildsprache von PumpfoilDiagram.
 * Schematisch, ohne Massangaben. Kein Foto, weil für diese Seite keine
 * schriftliche Freigabe vorliegt.
 */
const COPY = {
  de: {
    title: "So ist Wingfoil aufgebaut",
    desc: "Schaubild in Seitenansicht: Eine Person steht auf einem Board über der Wasserlinie und hält einen Wing in den Händen. Unter dem Board sitzt ein Mast mit Frontflügel und Stabilisator im Wasser.",
    wing: "Wing",
    board: "Board",
    water: "Wasserlinie",
    mast: "Mast",
    front: "Frontflügel",
    rear: "Stabilisator",
    caption: "Schematisch: Der Wing zieht nach vorn, das Foil hebt das Board aus dem Wasser.",
  },
  en: {
    title: "The parts of a wingfoil set-up",
    desc: "Side-view diagram: a person stands on a board above the waterline and holds a wing in their hands. Below the board, a mast with a front wing and a stabiliser sits in the water.",
    wing: "Wing",
    board: "Board",
    water: "Waterline",
    mast: "Mast",
    front: "Front wing",
    rear: "Stabiliser",
    caption: "Schematic: the wing pulls you forward, the foil lifts the board out of the water.",
  },
} satisfies Record<Lang, Record<string, string>>;

export default function WingfoilDiagram({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  const id = "wingfoil-diagram";

  return (
    <figure className="mt-8 max-w-2xl">
      <div className="overflow-hidden rounded-2xl border border-hairline bg-mist p-4 sm:p-6">
        <svg viewBox="0 0 520 440" className="h-auto w-full" role="img" aria-labelledby={`${id}-title ${id}-desc`}>
          <title id={`${id}-title`}>{c.title}</title>
          <desc id={`${id}-desc`}>{c.desc}</desc>

          {/* Wasser */}
          <rect x="0" y="300" width="520" height="140" fill="#dbe4ea" />
          <line x1="0" y1="300" x2="520" y2="300" stroke="#7d8b96" strokeWidth="2" />

          {/* Wing: aufgeblasene Vorderkante und Tuch */}
          <path d="M196 128 Q250 34 392 44 Q340 74 316 126 Q258 104 196 128 Z" fill="#c8102e" fillOpacity="0.16" />
          <path d="M196 128 Q250 34 392 44" fill="none" stroke="#c8102e" strokeWidth="11" strokeLinecap="round" />
          <path d="M282 60 L300 118" stroke="#c8102e" strokeWidth="6" strokeLinecap="round" />

          {/* Person */}
          <g stroke="#0a0e14" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d="M232 160 L222 206" strokeWidth="17" />
            <path d="M222 208 L198 234 L204 268" strokeWidth="11" />
            <path d="M222 208 L254 232 L262 268" strokeWidth="11" />
            <path d="M234 160 L264 134 L288 82" strokeWidth="7" />
            <path d="M234 162 L276 142 L298 110" strokeWidth="7" />
          </g>
          <circle cx="238" cy="134" r="13" fill="#0a0e14" />

          {/* Board, Nase rechts */}
          <path d="M160 272 L326 272 Q350 277 330 286 L160 286 Q148 279 160 272 Z" fill="#0a0e14" />

          {/* Foil */}
          <rect x="240" y="286" width="10" height="92" rx="3" fill="#0a0e14" />
          <rect x="162" y="376" width="104" height="6" rx="3" fill="#3c4a57" />
          <path d="M240 379 Q278 367 322 376 Q278 386 240 379 Z" fill="#0a0e14" />
          <path d="M146 379 Q164 373 184 378 Q164 384 146 379 Z" fill="#3c4a57" />

          {/* Beschriftungen */}
          <g className="fill-ink font-mono" fontSize="20">
            <line x1="372" y1="62" x2="408" y2="86" stroke="#7d8b96" />
            <text x="414" y="94">{c.wing}</text>
            <line x1="160" y1="276" x2="112" y2="252" stroke="#7d8b96" />
            <text x="106" y="250" textAnchor="end">{c.board}</text>
            <line x1="252" y1="336" x2="306" y2="336" stroke="#7d8b96" />
            <text x="312" y="342">{c.mast}</text>
            <line x1="314" y1="378" x2="342" y2="398" stroke="#7d8b96" />
            <text x="348" y="406">{c.front}</text>
            <line x1="150" y1="382" x2="132" y2="400" stroke="#7d8b96" />
            <text x="14" y="418">{c.rear}</text>
          </g>
          <text x="8" y="322" className="fill-graphite font-mono" fontSize="18">
            {c.water}
          </text>
        </svg>
      </div>
      <figcaption className="mt-3 text-sm leading-relaxed text-graphite">{c.caption}</figcaption>
    </figure>
  );
}
