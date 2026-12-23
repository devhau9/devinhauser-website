import WingfoilView, { wingfoilMetadata } from "@/views/WingfoilView";

export const metadata = wingfoilMetadata("en");

export default function Page() {
  return <WingfoilView lang="en" />;
}
