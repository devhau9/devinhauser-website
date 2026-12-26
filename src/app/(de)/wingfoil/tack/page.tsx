import WingfoilTackView, { wingfoilTackMetadata } from "@/views/WingfoilTackView";

export const metadata = wingfoilTackMetadata("de");

export default function Page() {
  return <WingfoilTackView lang="de" />;
}
