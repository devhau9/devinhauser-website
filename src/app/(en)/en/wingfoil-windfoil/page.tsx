import WingVsWindView, { versusMetadata } from "@/views/WingVsWindView";

export const metadata = versusMetadata("en");

export default function Page() {
  return <WingVsWindView lang="en" />;
}
