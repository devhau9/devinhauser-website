import PumpfoilSpotsView, { pumpfoilSpotsMetadata } from "@/views/PumpfoilSpotsView";

export const metadata = pumpfoilSpotsMetadata("de");

export default function Page() {
  return <PumpfoilSpotsView lang="de" />;
}
