import WingfoilJibeView, { wingfoilJibeMetadata } from "@/views/WingfoilJibeView";

export const metadata = wingfoilJibeMetadata("en");

export default function Page() {
  return <WingfoilJibeView lang="en" />;
}
