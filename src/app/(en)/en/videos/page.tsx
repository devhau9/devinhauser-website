import VideosView, { videosMetadata } from "@/views/VideosView";

export const metadata = videosMetadata("en");

export default function Page() {
  return <VideosView lang="en" />;
}
