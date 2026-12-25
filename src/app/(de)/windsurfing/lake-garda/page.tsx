import LakeGardaView, { gardaMetadata } from "@/views/LakeGardaView";

export const metadata = gardaMetadata("de");

export default function Page() {
  return <LakeGardaView lang="de" />;
}
