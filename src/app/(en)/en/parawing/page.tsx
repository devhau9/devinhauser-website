import ParawingView, { parawingMetadata } from "@/views/ParawingView";

export const metadata = parawingMetadata("en");

export default function Page() {
  return <ParawingView lang="en" />;
}
