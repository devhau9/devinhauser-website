import YouTubeFacade from "@/components/YouTubeFacade";
import type { Lang } from "@/lib/i18n";
import { jsonLdHtml, videoJsonLd } from "@/lib/site";
import type { SiteVideo } from "@/lib/videos";

/** Video in Textbreite einer Lernseite, mit VideoObject-Markup. */
export default function ArticleVideo({ lang, video, priority }: { lang: Lang; video: SiteVideo; priority?: boolean }) {
  return (
    <div className="mt-8 max-w-2xl text-graphite">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdHtml(videoJsonLd(video, lang)) }}
      />
      <YouTubeFacade
        lang={lang}
        videoId={video.id}
        title={video.title}
        poster={video.poster}
        duration={video.duration}
        priority={priority}
      />
    </div>
  );
}
