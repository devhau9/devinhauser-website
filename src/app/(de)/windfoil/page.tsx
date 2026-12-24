import WindfoilView, { windfoilMetadata } from "@/views/WindfoilView";

export const metadata = windfoilMetadata("de");

export default function Page() {
  return <WindfoilView lang="de" />;
}
