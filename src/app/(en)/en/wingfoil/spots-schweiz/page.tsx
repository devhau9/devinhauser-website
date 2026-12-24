import WingfoilSpotsView, { wingfoilSpotsMetadata } from "@/views/WingfoilSpotsView";

export const metadata = wingfoilSpotsMetadata("en");

export default function Page() {
  return <WingfoilSpotsView lang="en" />;
}
