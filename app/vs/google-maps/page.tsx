import VsPage from "@/components/VsPage";
import { getVsPage, vsPageMetadata } from "@/lib/vsPages";

const page = getVsPage("google-maps");

export const metadata = vsPageMetadata(page);

export default function VsGoogleMapsPage() {
  return <VsPage page={page} />;
}
