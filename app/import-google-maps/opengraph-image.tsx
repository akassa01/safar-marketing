import { getLandingPage } from "@/lib/landingPages";
import { OG_SIZE, ogImage } from "@/lib/og";

const page = getLandingPage("import-google-maps");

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
