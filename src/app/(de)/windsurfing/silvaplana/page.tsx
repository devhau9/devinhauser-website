import SilvaplanaView, { silvaplanaMetadata } from "@/views/SilvaplanaView";

export const metadata = silvaplanaMetadata("de");

export default function Page() {
  return <SilvaplanaView lang="de" />;
}
