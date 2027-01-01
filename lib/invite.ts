import { cache } from "react";
import { TOKEN_RE } from "@/lib/askRequest";
import { rpc } from "@/lib/supabaseRest";

export interface Invite {
  userId: string;
  /** First name, username, or "A friend". */
  name: string;
  avatarUrl: string | null;
  cities: number;
  places: number;
  countries: string[];
}

/** Shape of `get_invite`. It returns null for an unknown, expired or used-up link. */
interface Row {
  user_id: string;
  name: string | null;
  has_avatar: boolean;
  cities: number;
  places: number;
  countries: string[] | null;
}

/** `error` means the lookup failed, so the link may still work. */
export type InviteLookup =
  | { status: "open"; invite: Invite }
  | { status: "closed" }
  | { status: "error" };

/** Wrapped in `cache` so the page and its metadata share one call per render. */
export const getInvite = cache(async (token: string): Promise<InviteLookup> => {
  if (!TOKEN_RE.test(token)) return { status: "closed" };
  const res = await rpc<Row | null>("get_invite", { p_token: token });
  if (!res.ok) return { status: "error" };
  const row = res.data;
  if (!row?.user_id) return { status: "closed" };
  return {
    status: "open",
    invite: {
      userId: row.user_id,
      name: row.name?.trim() || "A friend",
      avatarUrl: row.has_avatar ? `/api/avatar/${row.user_id}` : null,
      cities: row.cities ?? 0,
      places: row.places ?? 0,
      countries: Array.isArray(row.countries) ? row.countries : [],
    },
  };
});

/** "24 cities in 11 countries", or null before their first city. */
export function travelLine({ cities, countries }: Invite): string | null {
  if (cities === 0) return null;
  const city = `${cities} ${cities === 1 ? "city" : "cities"}`;
  return countries.length === 0
    ? city
    : `${city} in ${countries.length} ${countries.length === 1 ? "country" : "countries"}`;
}
