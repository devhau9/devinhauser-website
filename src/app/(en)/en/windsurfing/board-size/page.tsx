import BoardSizeView, { boardSizeMetadata } from "@/views/BoardSizeView";

export const metadata = boardSizeMetadata("en");

export default function Page() {
  return <BoardSizeView lang="en" />;
}
