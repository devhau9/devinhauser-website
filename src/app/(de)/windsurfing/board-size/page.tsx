import BoardSizeView, { boardSizeMetadata } from "@/views/BoardSizeView";

export const metadata = boardSizeMetadata("de");

export default function Page() {
  return <BoardSizeView lang="de" />;
}
