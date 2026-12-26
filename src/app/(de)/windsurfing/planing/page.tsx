import PlaningView, { planingMetadata } from "@/views/PlaningView";

export const metadata = planingMetadata("de");

export default function Page() {
  return <PlaningView lang="de" />;
}
