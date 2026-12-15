import FoilRacingView, { foilRacingMetadata } from "@/views/FoilRacingView";

export const metadata = foilRacingMetadata("en");

export default function Page() {
  return <FoilRacingView lang="en" />;
}
