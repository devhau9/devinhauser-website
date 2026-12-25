import WetsuitView, { wetsuitMetadata } from "@/views/WetsuitView";

export const metadata = wetsuitMetadata("en");

export default function Page() {
  return <WetsuitView lang="en" />;
}
