import IqfoilRulesView, { iqfoilRulesMetadata } from "@/views/IqfoilRulesView";

export const metadata = iqfoilRulesMetadata("de");

export default function Page() {
  return <IqfoilRulesView lang="de" />;
}
