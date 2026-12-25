import WindsurfingView, { windsurfingMetadata } from "@/views/WindsurfingView";

export const metadata = windsurfingMetadata("en");

export default function Page() {
  return <WindsurfingView lang="en" />;
}
