import LandingPage from "@/components/LandingPage";
import { getLandingPage, landingPageMetadata } from "@/lib/landingPages";

const page = getLandingPage("save-places");

export const metadata = landingPageMetadata(page);

export default function SavePlacesPage() {
  return <LandingPage page={page} />;
}
