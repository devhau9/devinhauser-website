import type { Lang } from "@/lib/i18n";

/**
 * Einsteiger-Board mit Segel: eigene Zeichnung in der Bildsprache von
 * WingfoilDiagram. Schematisch, ohne Massangaben.
 */
const COPY = {
  de: {
    title: "Die Teile eines Windsurfboards",
    desc: "Schaubild in Seitenansicht: Eine Person steht auf einem grossen Board und hält das Segel am Gabelbaum. Eine Aufholleine führt vom Gabelbaum zum Mastfuss. Unter dem Board sitzen in der Mitte das Schwert und hinten die Finne.",
    sail: "Segel",
    mast: "Mast",
    boom: "Gabelbaum",
    uphaul: "Aufholleine",
    foot: "Mastfuss",
    dagger: "Schwert",
    fin: "Finne",
    caption: "Schematisch: Mit dem Segel fährst und lenkst du, Schwert und Finne halten dich auf Kurs.",
  },
  en: {
    title: "The parts of a windsurf board",
    desc: "Side-view diagram: a person stands on a big board and holds the sail by the boom. An uphaul rope runs from the boom to the mast foot. Below the board, the daggerboard sits in the middle and the fin at the back.",
    sail: "Sail",
    mast: "Mast",
    boom: "Boom",
    uphaul: "Uphaul",
    foot: "Mast foot",
    dagger: "Daggerboard",
    fin: "Fin",
    caption: "Schematic: the sail drives and steers you, the daggerboard and fin keep you on course.",
  },
} satisfies Record<Lang, Record<string, string>>;

export default function WindsurfDiagram({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  const id = "windsurf-diagram";

  return (
    <figure className="mt-8 max-w-2xl">
      <div className="overflow-hidden rounded-2xl border border-hairline bg-mist p-4 sm:p-6">
        <svg viewBox="0 0 520 440" className="h-auto w-full" role="img" aria-labelledby={`${id}-title ${id}-desc`}>
          <title id={`${id}-title`}>{c.title}</title>
          <desc id={`${id}-desc`}>{c.desc}</desc>

          {/* Wasser */}
          <rect x="0" y="312" width="520" height="128" fill="#dbe4ea" />
          <line x1="0" y1="312" x2="520" y2="312" stroke="#7d8b96" strokeWidth="2" />

          {/* Segel und Mast */}
          <path d="M296 296 Q306 150 262 26 Q168 84 124 186 Q196 262 292 276 Z" fill="#c8102e" fillOpacity="0.16" />
          <path d="M262 26 Q168 84 124 186 Q196 262 292 276" fill="none" stroke="#c8102e" strokeWidth="3" />
          <path d="M296 298 Q306 150 262 26" fill="none" stroke="#c8102e" strokeWidth="8" strokeLinecap="round" />

          {/* Gabelbaum und Aufholleine */}
          <path d="M306 176 Q214 206 124 186" fill="none" stroke="#3c4a57" strokeWidth="7" strokeLinecap="round" />
          <path d="M306 176 Q326 240 300 292" fill="none" stroke="#3c4a57" strokeWidth="3" strokeDasharray="6 5" />

          {/* Person */}
          <g stroke="#0a0e14" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d="M196 190 L204 238" strokeWidth="17" />
            <path d="M204 240 L212 268 L200 298" strokeWidth="11" />
            <path d="M204 240 L240 264 L256 298" strokeWidth="11" />
            <path d="M200 188 L238 200 L268 189" strokeWidth="7" />
            <path d="M198 190 L212 208 L226 197" strokeWidth="7" />
          </g>
          <circle cx="192" cy="160" r="13" fill="#0a0e14" />

          {/* Board, Nase rechts */}
          <path d="M104 302 L400 302 Q440 298 452 290 Q446 318 398 320 L112 320 Q96 311 104 302 Z" fill="#0a0e14" />

          {/* Schwert und Finne */}
          <path d="M252 320 L284 320 L268 392 L244 392 Z" fill="#3c4a57" />
          <path d="M122 320 L146 320 Q136 344 112 356 Q122 338 122 320 Z" fill="#3c4a57" />

          {/* Beschriftungen */}
          <g className="fill-ink font-mono" fontSize="20">
            <line x1="172" y1="98" x2="126" y2="76" stroke="#7d8b96" />
            <text x="120" y="80" textAnchor="end">{c.sail}</text>
            <line x1="290" y1="92" x2="336" y2="78" stroke="#7d8b96" />
            <text x="342" y="84">{c.mast}</text>
            <line x1="308" y1="174" x2="336" y2="158" stroke="#7d8b96" />
            <text x="342" y="162">{c.boom}</text>
            <line x1="318" y1="232" x2="342" y2="226" stroke="#7d8b96" />
            <text x="348" y="232">{c.uphaul}</text>
            <line x1="302" y1="292" x2="342" y2="272" stroke="#7d8b96" />
            <text x="348" y="276">{c.foot}</text>
            <line x1="266" y1="372" x2="306" y2="380" stroke="#7d8b96" />
            <text x="312" y="388">{c.dagger}</text>
            <line x1="118" y1="350" x2="104" y2="372" stroke="#7d8b96" />
            <text x="98" y="390" textAnchor="middle">{c.fin}</text>
          </g>
        </svg>
      </div>
      <figcaption className="mt-3 text-sm leading-relaxed text-graphite">{c.caption}</figcaption>
    </figure>
  );
}
