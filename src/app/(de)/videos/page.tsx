import VideosView, { videosMetadata } from "@/views/VideosView";

export const metadata = videosMetadata("de");

export default function Page() {
  return <VideosView lang="de" />;
}
