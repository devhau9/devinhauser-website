import FoilGlossaryView, { glossaryMetadata } from "@/views/FoilGlossaryView";

export const metadata = glossaryMetadata("en");

export default function Page() {
  return <FoilGlossaryView lang="en" />;
}
