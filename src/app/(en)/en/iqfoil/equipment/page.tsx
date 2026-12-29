import IqfoilEquipmentView, { iqfoilEquipmentMetadata } from "@/views/IqfoilEquipmentView";

export const metadata = iqfoilEquipmentMetadata("en");

export default function Page() {
  return <IqfoilEquipmentView lang="en" />;
}
