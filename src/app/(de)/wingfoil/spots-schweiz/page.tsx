import WingfoilSpotsView, { wingfoilSpotsMetadata } from "@/views/WingfoilSpotsView";

export const metadata = wingfoilSpotsMetadata("de");

export default function Page() {
  return <WingfoilSpotsView lang="de" />;
}
