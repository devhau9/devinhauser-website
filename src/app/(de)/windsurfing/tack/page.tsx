import WindsurfTackView, { windsurfTackMetadata } from "@/views/WindsurfTackView";

export const metadata = windsurfTackMetadata("de");

export default function Page() {
  return <WindsurfTackView lang="de" />;
}
