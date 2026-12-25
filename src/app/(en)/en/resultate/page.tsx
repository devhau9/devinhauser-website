import ResultsView, { resultsMetadata } from "@/views/ResultsView";

export const metadata = resultsMetadata("en");

export default function Page() {
  return <ResultsView lang="en" />;
}
