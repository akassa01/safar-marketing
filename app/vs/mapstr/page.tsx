import VsPage from "@/components/VsPage";
import { getVsPage, vsPageMetadata } from "@/lib/vsPages";

const page = getVsPage("mapstr");

export const metadata = vsPageMetadata(page);

export default function VsMapstrPage() {
  return <VsPage page={page} />;
}
