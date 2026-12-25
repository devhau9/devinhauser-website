import ResultsView, { resultsMetadata } from "@/views/ResultsView";

export const metadata = resultsMetadata("de");

export default function Page() {
  return <ResultsView lang="de" />;
}
