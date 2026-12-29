import FinSizeView, { finSizeMetadata } from "@/views/FinSizeView";

export const metadata = finSizeMetadata("en");

export default function Page() {
  return <FinSizeView lang="en" />;
}
