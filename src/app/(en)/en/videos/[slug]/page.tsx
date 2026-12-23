import type { Metadata } from "next";
import { notFound } from "next/navigation";
import VideoPageView, { videoPageMetadata } from "@/views/VideoPageView";
import { VIDEO_PAGES, getVideoPage } from "@/lib/videos";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return VIDEO_PAGES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const page = getVideoPage((await params).slug);
  return page ? videoPageMetadata(page, "en") : {};
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const page = getVideoPage((await params).slug);
  if (!page) notFound();
  return <VideoPageView page={page} lang="en" />;
}
