import IqfoilWorldsView, { iqfoilWorldsMetadata } from "@/views/IqfoilWorldsView";

export const metadata = iqfoilWorldsMetadata("de");

export default function Page() {
  return <IqfoilWorldsView lang="de" />;
}
