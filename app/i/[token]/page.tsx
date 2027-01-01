import type { Metadata } from "next";
import GuideNav from "@/components/guide/GuideNav";
import Notice from "@/components/Notice";
import { APP_STORE_ID, APP_STORE_URL } from "@/lib/appStore";
import { getInvite, travelLine } from "@/lib/invite";

type Params = Promise<{ token: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { token } = await params;
  const lookup = await getInvite(token);
  const robots = { index: false, follow: false };
  if (lookup.status !== "open") {
    const title = "Compare maps on Safar";
    const description = "Keep a map of everywhere you've been, and swap places with friends.";
    return { title, description, robots, openGraph: { title, description } };
  }
  const { invite } = lookup;
  const title = `See ${invite.name}'s map on Safar`;
  const description = travelLine(invite) ?? "Add yours and swap places.";
  return {
    title,
    description,
    robots,
    openGraph: { title, description },
    twitter: { card: "summary_large_image", title, description },
    // With Safar installed, the banner's Open button hands the invite to the app.
    itunes: { appId: APP_STORE_ID, appArgument: `https://getsafar.ca/i/${token}` },
  };
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex-1 rounded-2xl bg-accent/10 py-4 text-center">
      <p className="text-2xl font-semibold tabular-nums">{value}</p>
      <p className="mt-0.5 text-sm text-muted">{label}</p>
    </div>
  );
}

function Step({ number, children }: { number: number; children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-3">
      <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-accent/15 text-sm font-semibold">
        {number}
      </span>
      {children}
    </li>
  );
}

/**
 * Where an invite link lands without Safar installed. The App Store drops the link, so the
 * friend comes back here after installing. That second tap uses `safar://`, because Safari
 * doesn't open the app for a link to the site it's already on.
 */
export default async function InvitePage({ params }: { params: Params }) {
  const { token } = await params;
  const lookup = await getInvite(token);
  if (lookup.status === "closed") {
    return <Notice title="This invite has expired" body="Ask your friend to send you a new one." />;
  }
  if (lookup.status === "error") {
    return (
      <Notice
        title="Couldn't load this page"
        body="Something went wrong on our end. Refresh in a moment to try again."
      />
    );
  }
  const { invite } = lookup;

  return (
    <div className="min-h-screen bg-background text-dark">
      <GuideNav />
      <main className="mx-auto flex max-w-[520px] flex-col gap-7 px-5 pb-16 pt-6">
        <header className="flex flex-col items-center gap-3 text-center">
          {invite.avatarUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={invite.avatarUrl}
              alt=""
              className="h-16 w-16 rounded-full bg-accent/15 object-cover"
            />
          )}
          <h1 className="text-balance break-words font-headline text-4xl font-extrabold uppercase leading-none tracking-tight sm:text-5xl">
            {invite.name} wants to compare maps
          </h1>
          <p className="text-muted">Follow {invite.name} to see their cities and places.</p>
        </header>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/i/${token}/map`}
          width={1000}
          height={550}
          alt={`World map with ${invite.countries.length} ${invite.countries.length === 1 ? "country" : "countries"} in green`}
          className="h-auto w-full"
        />

        {invite.cities > 0 && (
          <div className="flex gap-3">
            <Stat value={invite.cities} label={invite.cities === 1 ? "city" : "cities"} />
            <Stat
              value={invite.countries.length}
              label={invite.countries.length === 1 ? "country" : "countries"}
            />
            <Stat value={invite.places} label={invite.places === 1 ? "place" : "places"} />
          </div>
        )}

        <ol className="flex flex-col gap-3.5">
          <Step number={1}>Get Safar from the App Store on your iPhone</Step>
          <Step number={2}>Come back here and follow {invite.name}</Step>
        </ol>

        <div className="flex flex-col gap-3">
          <a
            href={APP_STORE_URL}
            className="rounded-full bg-dark px-6 py-4 text-center font-semibold text-background transition-opacity hover:opacity-90"
          >
            Get Safar
          </a>
          <a
            href={`safar://invite/${token}`}
            className="rounded-full border border-dark/20 px-6 py-4 text-center font-semibold transition-colors hover:bg-dark/5"
          >
            I have it, follow {invite.name}
          </a>
        </div>
      </main>
    </div>
  );
}
