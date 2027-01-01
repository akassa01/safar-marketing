import { getInvite } from "@/lib/invite";
import { worldSvg } from "@/lib/worldMap";

/** The inviter's world map. Its own file, so the outlines aren't sent inside the page twice. */
export async function GET(_request: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const lookup = await getInvite(token);
  if (lookup.status !== "open") return new Response(null, { status: 404 });
  return new Response(worldSvg(lookup.invite.countries), {
    headers: { "content-type": "image/svg+xml", "cache-control": "public, max-age=300" },
  });
}
