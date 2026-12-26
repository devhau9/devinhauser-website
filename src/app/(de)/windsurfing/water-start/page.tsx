import WaterStartView, { waterStartMetadata } from "@/views/WaterStartView";

export const metadata = waterStartMetadata("de");

export default function Page() {
  return <WaterStartView lang="de" />;
}
