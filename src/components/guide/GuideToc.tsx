import type { Lang } from "@/lib/i18n";

const COPY: Record<Lang, string> = { de: "Auf dieser Seite", en: "On this page" };

export type TocItem = { id: string; label: string };

const LINK = "text-graphite transition-colors hover:text-red";

function Items({ items, className }: { items: TocItem[]; className: string }) {
  return (
    <ol className={className}>
      {items.map(({ id, label }) => (
        <li key={id}>
          <a href={`#${id}`} className={`${LINK} block`}>
            {label}
          </a>
        </li>
      ))}
    </ol>
  );
}

/** Inhaltsverzeichnis auf Handy und Tablet: zugeklappt unter der Einleitung. */
export function GuideTocInline({ lang, items }: { lang: Lang; items: TocItem[] }) {
  return (
    <details className="mt-8 max-w-2xl border-y border-hairline xl:hidden">
      <summary className="cursor-pointer py-4 font-body text-base font-medium text-ink">{COPY[lang]}</summary>
      <nav aria-label={COPY[lang]}>
        <Items items={items} className="space-y-1 pb-5 [&_a]:py-1.5" />
      </nav>
    </details>
  );
}

/** Inhaltsverzeichnis auf breiten Bildschirmen: bleibt rechts neben dem Text stehen. */
export function GuideTocAside({ lang, items }: { lang: Lang; items: TocItem[] }) {
  return (
    <aside className="hidden xl:block">
      <nav aria-label={COPY[lang]} className="sticky top-28 max-h-[calc(100vh-9rem)] overflow-y-auto border-l border-hairline pl-6">
        <p className="font-mono text-xs uppercase tracking-widest2 text-graphite/70">{COPY[lang]}</p>
        <Items items={items} className="mt-4 space-y-2.5 text-sm leading-snug" />
      </nav>
    </aside>
  );
}
