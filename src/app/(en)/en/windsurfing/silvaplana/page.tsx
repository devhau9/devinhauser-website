import SilvaplanaView, { silvaplanaMetadata } from "@/views/SilvaplanaView";

export const metadata = silvaplanaMetadata("en");

export default function Page() {
  return <SilvaplanaView lang="en" />;
}
