import { OG_SIZE, ogImage } from "@/lib/og";
import { getVsPage } from "@/lib/vsPages";

const page = getVsPage("google-maps");

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = page.metaTitle;

export default function OgImage() {
  return ogImage({
    leadIn: page.ogLeadIn,
    title: page.ogTitle,
    detail: page.ogDetail,
  });
}
