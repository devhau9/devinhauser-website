import WetsuitView, { wetsuitMetadata } from "@/views/WetsuitView";

export const metadata = wetsuitMetadata("de");

export default function Page() {
  return <WetsuitView lang="de" />;
}
