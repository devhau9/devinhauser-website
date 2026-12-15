import Image from "next/image";
import type { Lang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

const path = "/foil-racing";
const gameUrl = "https://foil-racing-3d.onrender.com/";
const photo = "/media/silvaplana-2025/2025-08-19_silvaplana_iqfoil_001.jpg";

const copy = {
  de: {
    title: "Foil Racing 3D – Kostenloses Windsurf-Foil-Spiel",
    description: "Spiele Foil Racing 3D kostenlos im Browser. Fahre Windsurf-Foil-Regatten in Silvaplana, am Gardasee und vor Lanzarote.",
    category: "Windsurf-Foil-Spiel im Browser",
    intro: "Foile über den Silvaplanersee, den Gardasee oder vor Playa Blanca auf Lanzarote. Wähle Course Race oder Slalom und fahre eine Zeit für die Rangliste.",
    play: "Jetzt spielen",
    caption: "iQFOiL in Silvaplana, eines der drei Reviere im Spiel.",
    heading: "So startest du",
    steps: ["Öffne das Spiel im Browser. Auf dem Handy hast du im Querformat mehr Platz.", "Wähle ein Revier und dann Course Race oder Slalom.", "Nutze die eingeblendete Steuerung zum Lenken, Pumpen und Bremsen. Kreuze die Startlinie nach Ablauf des Countdowns."],
  },
  en: {
    title: "Foil Racing 3D – Free Windsurf Foil Game",
    description: "Play Foil Racing 3D, a free windsurf foil game for your browser. Race in Silvaplana, on Lake Garda or off Lanzarote.",
    category: "Windsurf foil racing in your browser",
    intro: "Foil across Lake Silvaplana or Lake Garda, or race off Playa Blanca in Lanzarote. Pick Course Race or Slalom and set a time for the leaderboard.",
    play: "Play now",
    caption: "iQFOiL in Silvaplana, one of the three venues in the game.",
    heading: "How to play",
    steps: ["Open the game in your browser. On a phone, turn it to landscape for more room.", "Choose a venue, then select Course Race or Slalom.", "Use the on-screen controls to steer, pump and brake. Cross the start line after the countdown reaches zero."],
  },
} satisfies Record<Lang, { title: string; description: string; category: string; intro: string; play: string; caption: string; heading: string; steps: string[] }>;

export function foilRacingMetadata(lang: Lang) {
  const { title, description, caption } = copy[lang];
  return pageMetadata({ lang, path, title, description, image: photo, imageAlt: caption });
}

export default function FoilRacingView({ lang }: { lang: Lang }) {
  const t = copy[lang];
  return (
    <main className="mx-auto max-w-6xl px-6 pb-20 pt-24 sm:px-10 sm:pt-32">
      <section className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="mb-4 text-sm font-bold uppercase tracking-widest">{t.category}</p>
          <h1 className="font-display text-5xl leading-none sm:text-7xl">Foil Racing 3D</h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed">{t.intro}</p>
          <a className="mt-7 inline-flex rounded-full bg-sky-800 px-7 py-3 font-bold text-white hover:bg-sky-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4" href={gameUrl}>{t.play}</a>
        </div>
        <figure>
          <Image
            src={photo}
            alt={t.caption}
            width={1280}
            height={850}
            sizes="(max-width: 1023px) 100vw, 560px"
            className="aspect-[3/2] w-full rounded-2xl object-cover"
          />
          <figcaption className="mt-3 text-sm">{t.caption}</figcaption>
        </figure>
      </section>
      <section className="mt-14 max-w-2xl border-t border-current/20 pt-8" aria-labelledby="how-to-play">
        <h2 id="how-to-play" className="font-display text-3xl">{t.heading}</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5">
          {t.steps.map((step) => <li key={step}>{step}</li>)}
        </ol>
      </section>
    </main>
  );
}
