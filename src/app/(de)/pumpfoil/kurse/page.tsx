import type { Metadata } from "next";
import PumpfoilCoursesView, { coursesMetadata } from "@/views/PumpfoilCoursesView";

export const metadata: Metadata = coursesMetadata("de");

export default function Page() {
  return <PumpfoilCoursesView lang="de" />;
}
