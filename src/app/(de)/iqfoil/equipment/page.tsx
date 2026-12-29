import IqfoilEquipmentView, { iqfoilEquipmentMetadata } from "@/views/IqfoilEquipmentView";

export const metadata = iqfoilEquipmentMetadata("de");

export default function Page() {
  return <IqfoilEquipmentView lang="de" />;
}
