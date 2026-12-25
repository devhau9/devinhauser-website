import ParawingView, { parawingMetadata } from "@/views/ParawingView";

export const metadata = parawingMetadata("de");

export default function Page() {
  return <ParawingView lang="de" />;
}
