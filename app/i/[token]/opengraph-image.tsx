import { getInvite, travelLine } from "@/lib/invite";
import { OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "A travel map on Safar";

/** The inviter's map, or a plain Safar card when the link can't be read. */
export default async function OgImage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const lookup = await getInvite(token);
  if (lookup.status !== "open") return ogImage({ title: "Compare maps on Safar" });
  const { invite } = lookup;
  return ogImage({
    title: `${invite.name}'s map`,
    detail: travelLine(invite),
    visitedCountries: invite.countries,
  });
}
