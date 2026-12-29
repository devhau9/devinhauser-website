import IqfoilWorldsView, { iqfoilWorldsMetadata } from "@/views/IqfoilWorldsView";

export const metadata = iqfoilWorldsMetadata("en");

export default function Page() {
  return <IqfoilWorldsView lang="en" />;
}
