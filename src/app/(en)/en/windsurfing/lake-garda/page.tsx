import LakeGardaView, { gardaMetadata } from "@/views/LakeGardaView";

export const metadata = gardaMetadata("en");

export default function Page() {
  return <LakeGardaView lang="en" />;
}
