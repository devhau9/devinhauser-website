import FoilGlossaryView, { glossaryMetadata } from "@/views/FoilGlossaryView";

export const metadata = glossaryMetadata("de");

export default function Page() {
  return <FoilGlossaryView lang="de" />;
}
