import LandingPage from "@/components/LandingPage";
import { getLandingPage, landingPageMetadata } from "@/lib/landingPages";

const page = getLandingPage("import-beli");

export const metadata = landingPageMetadata(page);

export default function ImportBeliPage() {
  return <LandingPage page={page} />;
}
