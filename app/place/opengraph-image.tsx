import { OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "A place shared on Safar";

/**
 * For links that carry the place in the query string. Image routes can't read the
 * query, so this can't name the place. The link's title does.
 */
export default function OgImage() {
  return ogImage({ title: "A place worth visiting", category: "other" });
}
