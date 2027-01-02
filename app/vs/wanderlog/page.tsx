import VsPage from "@/components/VsPage";
import { getVsPage, vsPageMetadata } from "@/lib/vsPages";

const page = getVsPage("wanderlog");

export const metadata = vsPageMetadata(page);

export default function VsWanderlogPage() {
  return <VsPage page={page} />;
}
