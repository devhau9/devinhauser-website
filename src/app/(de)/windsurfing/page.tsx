import WindsurfingView, { windsurfingMetadata } from "@/views/WindsurfingView";

export const metadata = windsurfingMetadata("de");

export default function Page() {
  return <WindsurfingView lang="de" />;
}
