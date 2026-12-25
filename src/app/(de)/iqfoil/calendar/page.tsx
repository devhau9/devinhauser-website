import IqfoilCalendarView, { iqfoilCalendarMetadata } from "@/views/IqfoilCalendarView";

export const metadata = iqfoilCalendarMetadata("de");

export default function Page() {
  return <IqfoilCalendarView lang="de" />;
}
