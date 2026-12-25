import SailSizeView, { sailSizeMetadata } from "@/views/SailSizeView";

export const metadata = sailSizeMetadata("de");

export default function Page() {
  return <SailSizeView lang="de" />;
}
