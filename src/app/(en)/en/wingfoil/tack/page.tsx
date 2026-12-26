import WingfoilTackView, { wingfoilTackMetadata } from "@/views/WingfoilTackView";

export const metadata = wingfoilTackMetadata("en");

export default function Page() {
  return <WingfoilTackView lang="en" />;
}
