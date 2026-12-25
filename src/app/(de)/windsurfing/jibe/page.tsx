import WindsurfJibeView, { windsurfJibeMetadata } from "@/views/WindsurfJibeView";

export const metadata = windsurfJibeMetadata("de");

export default function Page() {
  return <WindsurfJibeView lang="de" />;
}
