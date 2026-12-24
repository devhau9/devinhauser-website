import PumpfoilSpotsView, { pumpfoilSpotsMetadata } from "@/views/PumpfoilSpotsView";

export const metadata = pumpfoilSpotsMetadata("en");

export default function Page() {
  return <PumpfoilSpotsView lang="en" />;
}
