import LandingPage from "@/components/LandingPage";
import { getLandingPage, landingPageMetadata } from "@/lib/landingPages";

const page = getLandingPage("import-google-maps");

export const metadata = landingPageMetadata(page);

export default function ImportGoogleMapsPage() {
  return <LandingPage page={page} />;
}
