import IqfoilRulesView, { iqfoilRulesMetadata } from "@/views/IqfoilRulesView";

export const metadata = iqfoilRulesMetadata("en");

export default function Page() {
  return <IqfoilRulesView lang="en" />;
}
