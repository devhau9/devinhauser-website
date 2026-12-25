import WingSizeView, { wingSizeMetadata } from "@/views/WingSizeView";

export const metadata = wingSizeMetadata("en");

export default function Page() {
  return <WingSizeView lang="en" />;
}
