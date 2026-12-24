import FoilingView, { foilingMetadata } from "@/views/FoilingView";

export const metadata = foilingMetadata("de");

export default function Page() {
  return <FoilingView lang="de" />;
}
