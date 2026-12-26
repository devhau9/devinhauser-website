import WaterStartView, { waterStartMetadata } from "@/views/WaterStartView";

export const metadata = waterStartMetadata("en");

export default function Page() {
  return <WaterStartView lang="en" />;
}
