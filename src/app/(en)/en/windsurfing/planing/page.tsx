import PlaningView, { planingMetadata } from "@/views/PlaningView";

export const metadata = planingMetadata("en");

export default function Page() {
  return <PlaningView lang="en" />;
}
