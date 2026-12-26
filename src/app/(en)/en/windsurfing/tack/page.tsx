import WindsurfTackView, { windsurfTackMetadata } from "@/views/WindsurfTackView";

export const metadata = windsurfTackMetadata("en");

export default function Page() {
  return <WindsurfTackView lang="en" />;
}
