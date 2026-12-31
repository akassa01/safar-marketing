import { OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Safar: where you've been, where you're going";

/** The homepage's preview image. Pages that set no preview of their own use it too. */
export default function OgImage() {
  return ogImage({
    title: "Where you've been. Where you're going.",
    detail: "Your travel map and your friends' picks",
  });
}
