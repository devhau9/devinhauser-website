import IqfoilCalendarView, { iqfoilCalendarMetadata } from "@/views/IqfoilCalendarView";

export const metadata = iqfoilCalendarMetadata("en");

export default function Page() {
  return <IqfoilCalendarView lang="en" />;
}
