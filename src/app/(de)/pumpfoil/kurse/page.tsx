import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { coursePreviewEnabled } from "@/lib/pumpfoil-courses";
import PumpfoilCoursesView, { coursesMetadata } from "@/views/PumpfoilCoursesView";

export function generateMetadata(): Metadata {
  return coursePreviewEnabled() ? coursesMetadata("de") : { robots: { index: false } };
}

// Nicht veröffentlicht: Ohne COURSE_PREVIEW=1 beim Build ist die Seite ein 404.
export default function Page() {
  if (!coursePreviewEnabled()) notFound();
  return <PumpfoilCoursesView lang="de" />;
}
