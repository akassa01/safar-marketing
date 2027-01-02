import LandingPage from "@/components/LandingPage";
import { getLandingPage, landingPageMetadata } from "@/lib/landingPages";

const page = getLandingPage("ask-friends");

export const metadata = landingPageMetadata(page);

export default function AskFriendsPage() {
  return <LandingPage page={page} />;
}
