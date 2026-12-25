import WingfoilJibeView, { wingfoilJibeMetadata } from "@/views/WingfoilJibeView";

export const metadata = wingfoilJibeMetadata("de");

export default function Page() {
  return <WingfoilJibeView lang="de" />;
}
