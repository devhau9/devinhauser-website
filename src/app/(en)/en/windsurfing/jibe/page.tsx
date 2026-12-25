import WindsurfJibeView, { windsurfJibeMetadata } from "@/views/WindsurfJibeView";

export const metadata = windsurfJibeMetadata("en");

export default function Page() {
  return <WindsurfJibeView lang="en" />;
}
