import WindfoilView, { windfoilMetadata } from "@/views/WindfoilView";

export const metadata = windfoilMetadata("en");

export default function Page() {
  return <WindfoilView lang="en" />;
}
