import FoilingView, { foilingMetadata } from "@/views/FoilingView";

export const metadata = foilingMetadata("en");

export default function Page() {
  return <FoilingView lang="en" />;
}
