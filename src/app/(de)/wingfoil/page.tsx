import WingfoilView, { wingfoilMetadata } from "@/views/WingfoilView";

export const metadata = wingfoilMetadata("de");

export default function Page() {
  return <WingfoilView lang="de" />;
}
