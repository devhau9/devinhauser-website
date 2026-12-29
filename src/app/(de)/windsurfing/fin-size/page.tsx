import FinSizeView, { finSizeMetadata } from "@/views/FinSizeView";

export const metadata = finSizeMetadata("de");

export default function Page() {
  return <FinSizeView lang="de" />;
}
