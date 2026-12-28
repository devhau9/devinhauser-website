import WindsurfSpotsView, { windsurfSpotsMetadata } from "@/views/WindsurfSpotsView";

export const metadata = windsurfSpotsMetadata("de");

export default function Page() {
  return <WindsurfSpotsView lang="de" />;
}
