import { Fragment } from "react";
import Link from "next/link";
import { splitGuideText } from "@/lib/guide";
import { localizedPath, type Lang } from "@/lib/i18n";

/** Absatztext einer Lernseite. `[Linktext](/pfad)` wird zum internen Link in der Sprache der Seite. */
export default function GuideText({ lang, text }: { lang: Lang; text: string }) {
  return (
    <>
      {splitGuideText(text).map((part, index) =>
        typeof part === "string" ? (
          <Fragment key={index}>{part}</Fragment>
        ) : (
          <Link
            key={index}
            href={localizedPath(part.path, lang)}
            className="text-ink underline underline-offset-4 hover:text-red"
          >
            {part.label}
          </Link>
        ),
      )}
    </>
  );
}
