import WindsurfSpotsView, { windsurfSpotsMetadata } from "@/views/WindsurfSpotsView";

export const metadata = windsurfSpotsMetadata("en");

export default function Page() {
  return <WindsurfSpotsView lang="en" />;
}
