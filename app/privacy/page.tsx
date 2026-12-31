import type { Metadata } from "next";
import Link from "next/link"

export const metadata: Metadata = {
  title: "Privacy Policy — Safar",
  description: "Privacy policy for the Safar app.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen font-sans" style={{ background: "#2E2E2E", color: "#fff" }}>
      <div className="max-w-3xl mx-auto px-6 py-16">
        <h1
          className="font-display text-4xl font-extrabold uppercase tracking-tight mb-2"
          style={{ fontFamily: "var(--font-barlow-condensed)" }}
        >
          Privacy Policy
        </h1>
        <p className="text-white/40 text-sm mb-12">Last updated: December 31, 2026</p>

        <Section title="Overview">
          Safar (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) is a travel tracking and
          discovery app. This policy explains what data we collect, how we use it, and your choices.
          By using Safar, you agree to this policy.
        </Section>

        <Section title="Information We Collect">
          <SubSection title="Account Information">
            When you create an account we collect your name, email address, and a username you
            choose. If you sign in with Apple, Apple may provide a private relay email address
            instead of your real one. We also store a hashed (irreversible) version of your email
            address so that people who already have your email saved in their contacts can find you
            through the &ldquo;Find Friends&rdquo; feature. This hash is used only for matching and
            is never shown to other users.
          </SubSection>
          <SubSection title="Profile Data">
            You may optionally add a profile photo and bio. This information is visible to other
            Safar users.
          </SubSection>
          <SubSection title="Travel Data">
            We store the cities you mark as visited or add to your bucket list, places (restaurants,
            hotels, activities, etc.) you save within those cities, and any notes you add.
          </SubSection>
          <SubSection title="Trips">
            We store the dates of trips you plan and any private address you add for where you are
            staying. Your trips and private addresses are visible only to you.
          </SubSection>
          <SubSection title="Location (optional)">
            With your permission, Safar uses your location to find places near you and to work out
            which city you are in. Your coordinates are sent to our server to find the nearest city,
            and we do not store them. If you turn on nearby alerts, Safar also uses your location in
            the background, in any city and even when the app is closed, to tell you when you are
            near a place you saved.
          </SubSection>
          <SubSection title="Social Activity">
            We store follows, likes, and comments you create. Trip posts generated when you mark a
            city as visited are visible to your followers.
          </SubSection>
          <SubSection title="Phone Number (optional)">
            You may provide your phone number to help friends find you via the &ldquo;Find
            Friends&rdquo; feature. Your number is hashed on your device, and only the hash is
            stored. It is never shown on your profile or shared with other users.
          </SubSection>
          <SubSection title="Contacts (optional)">
            With your permission, we read phone numbers and email addresses from your device contacts
            to identify which of your contacts are also on Safar. These phone numbers and email
            addresses are hashed on your device before being sent to our servers; raw contact data is
            never transmitted or stored. Hashes of contacts who are not on Safar are kept so that we
            can tell you when they join. They are deleted 60 days after your contacts were last
            synced. You can revoke this permission at any time in your device Settings.
          </SubSection>
          <SubSection title="Usage Data and Screen Recordings">
            We use PostHog to understand how Safar is used and to fix problems. PostHog receives the
            features you use and the actions you take, including the cities you add, along with your
            account ID, device type, app version, language, time zone, and an approximate location
            estimated from your IP address. It also records app screens, including taps and
            scrolling. Recordings are set up to cover text, photos, and maps before they leave your
            device. Analytics events do not include your notes, photos, or search text. If you
            request a missing city, the city name you enter is included. We do not sell this data.
          </SubSection>
          <SubSection title="Crash Reports">
            If Safar crashes, a report is sent to PostHog the next time you open the app. It includes
            technical details about the crash and your device, and it is linked to your account ID.
          </SubSection>
          <SubSection title="Your Choice">
            You can turn off analytics, screen recordings, and crash reports on each device in the
            app under Edit Profile &gt; Privacy &gt; Share usage analytics.
          </SubSection>
        </Section>

        <Section title="How We Use Your Information">
          <ul className="list-disc list-inside space-y-2 text-white/70">
            <li>Provide and operate the Safar app and its social features</li>
            <li>Display your profile and travel data to users you follow or who follow you</li>
            <li>Send essential account-related communications (e.g., password reset)</li>
            <li>Improve app performance and fix bugs</li>
          </ul>
          <p className="mt-4 text-white/70">
            We do <strong className="text-white">not</strong> sell your personal data to third
            parties, and we do not use your data for advertising.
          </p>
        </Section>

        <Section title="Data Sharing">
          <p className="text-white/70 mb-3">
            We share data only as needed to operate the app:
          </p>
          <ul className="list-disc list-inside space-y-2 text-white/70">
            <li>
              <strong className="text-white">Supabase</strong> — our backend provider (auth,
              database, and file storage). Data is stored securely on Supabase infrastructure.
            </li>
            <li>
              <strong className="text-white">Apple</strong> — if you use Sign in with Apple, Apple
              processes your authentication.
            </li>
            <li>
              <strong className="text-white">PostHog</strong> — provides our analytics, screen
              recordings, and crash reports. PostHog processes this data in the United States. See{" "}
              <a
                href="https://posthog.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-white/80 hover:text-white"
              >
                PostHog&apos;s privacy policy
              </a>
              .
            </li>
          </ul>
          <p className="mt-4 text-white/70">
            We may share aggregated or de-identified information &mdash; data that has been combined
            or stripped of identifiers so that it cannot reasonably be used to identify you &mdash;
            with partners or for research, analytics, and business purposes. This never includes your
            contact data or the hashed phone numbers and email addresses used for friend matching.
          </p>
          <p className="mt-4 text-white/70">
            We do not sell or share your personal information with advertisers or data brokers.
          </p>
        </Section>

        <Section title="Data Retention & Deletion">
          We retain your data as long as your account is active. Screen recordings are kept for up to
          30 days and analytics events for up to 1 year. You can delete your account at any time in
          the app under Edit Profile. Upon deletion, your profile, profile photo, cities, places,
          posts, and social data will be permanently removed. If you reported content, we keep the
          report without your account attached. To have analytics data linked to your account deleted
          sooner, or if you cannot use the app, contact us at{" "}
          <a href="mailto:support@getsafar.ca" className="underline text-white/80 hover:text-white">
            support@getsafar.ca
          </a>
          .
        </Section>

        <Section title="Children">
          Safar is for people aged 13 and older, or younger with a parent or guardian&rsquo;s
          agreement.
        </Section>

        <Section title="Security">
          We use industry-standard security practices, including encrypted connections (TLS) and
          Supabase&apos;s row-level security, to protect your data. No system is 100% secure; use a
          strong, unique password.
        </Section>

        <Section title="Your Rights">
          Depending on your location, you may have rights to access, correct, or delete your
          personal data. To exercise any of these rights, email us at{" "}
          <a href="mailto:support@getsafar.ca" className="underline text-white/80 hover:text-white">
            support@getsafar.ca
          </a>
          .
        </Section>

        <Section title="Changes to This Policy">
          We may update this policy from time to time. We will post the revised policy here with an
          updated date. Continued use of the app after changes constitutes acceptance.
        </Section>

        <Section title="Contact">
          If you have questions about this policy, contact us at{" "}
          <a href="mailto:support@getsafar.ca" className="underline text-white/80 hover:text-white">
            support@getsafar.ca
          </a>
          .
        </Section>

        <div className="mt-16 pt-8 border-t border-white/10">
          <Link href="/" className="text-white/40 text-sm hover:text-white/70 transition-colors">
            ← Back to Safar
          </Link>
        </div>
      </div>
    </main>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-10">
      <h2
        className="text-xl font-extrabold uppercase tracking-tight mb-3"
        style={{ fontFamily: "var(--font-barlow-condensed)" }}
      >
        {title}
      </h2>
      <div className="text-white/70 leading-relaxed">{children}</div>
    </section>
  );
}

function SubSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-3">
      <h3 className="text-white font-semibold text-sm mb-1">{title}</h3>
      <p>{children}</p>
    </div>
  );
}
