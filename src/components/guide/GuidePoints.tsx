import GuideText from "@/components/guide/GuideText";
import type { Pair } from "@/lib/guide";
import type { Lang } from "@/lib/i18n";

/** Liste aus Stichwort und Erklärung, wie sie alle Lernseiten benutzen. */
export default function GuidePoints({ lang, items }: { lang: Lang; items: Pair[] }) {
  return (
    <dl className="mt-6 max-w-2xl space-y-5">
      {items.map(([title, text]) => (
        <div key={title}>
          <dt className="font-body text-base font-medium text-ink">{title}</dt>
          <dd className="mt-1 text-pretty leading-relaxed text-graphite">
            <GuideText lang={lang} text={text} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
