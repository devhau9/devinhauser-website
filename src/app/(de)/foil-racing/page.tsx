import FoilRacingView, { foilRacingMetadata } from "@/views/FoilRacingView";

export const metadata = foilRacingMetadata("de");

export default function Page() {
  return <FoilRacingView lang="de" />;
}
