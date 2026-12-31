import { OG_SIZE, ogImage } from "@/lib/og";
import { getCatalogPlace } from "@/lib/sharedPlace";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "A place shared on Safar";

/** Names the shared place, in its category's color. Falls back to a general card if it can't be loaded. */
export default async function OgImage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const place = await getCatalogPlace((await params).id).catch(() => null);
  if (!place) return ogImage({ title: "A place worth visiting", category: "other" });
  return ogImage({
    // "Other" says nothing about the place.
    leadIn: place.categoryKey === "other" ? null : place.category,
    title: place.name,
    detail: place.cityLabel,
    category: place.categoryKey ?? "other",
  });
}
