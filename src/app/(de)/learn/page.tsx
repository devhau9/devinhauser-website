import LearnView, { learnMetadata } from "@/views/LearnView";

export const metadata = learnMetadata("de");

export default function Page() {
  return <LearnView lang="de" />;
}
