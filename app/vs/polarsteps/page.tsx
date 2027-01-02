import VsPage from "@/components/VsPage";
import { getVsPage, vsPageMetadata } from "@/lib/vsPages";

const page = getVsPage("polarsteps");

export const metadata = vsPageMetadata(page);

export default function VsPolarstepsPage() {
  return <VsPage page={page} />;
}
