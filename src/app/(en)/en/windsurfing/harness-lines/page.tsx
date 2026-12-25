import HarnessLinesView, { harnessMetadata } from "@/views/HarnessLinesView";

export const metadata = harnessMetadata("en");

export default function Page() {
  return <HarnessLinesView lang="en" />;
}
