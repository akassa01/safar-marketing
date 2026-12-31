import { getAskRequest } from "@/lib/askRequest";
import { OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Ask friends on Safar";

/** Says who is asking and about which city. Leaves out their note, which is on the page. */
export default async function OgImage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const lookup = await getAskRequest((await params).token).catch(() => null);
  if (lookup?.status !== "open") {
    return ogImage({ title: "Share the places you love" });
  }
  const { ask } = lookup;
  return ogImage({
    leadIn: `${ask.requesterName} is asking friends about`,
    title: [ask.cityName, ask.country].filter(Boolean).join(", "),
    detail: "Share a place you love",
  });
}
