import SailSizeView, { sailSizeMetadata } from "@/views/SailSizeView";

export const metadata = sailSizeMetadata("en");

export default function Page() {
  return <SailSizeView lang="en" />;
}
