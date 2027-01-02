import { APP_STORE_URL } from "@/lib/appStore";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-background overflow-hidden pt-16">
      {/* Subtle dot-grid texture */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(#2E2E2E 1.5px, transparent 1.5px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 py-20 lg:py-32 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center w-full">
        {/* Left — text */}
        <div>
          <p className="text-accent text-xs font-semibold tracking-[0.25em] uppercase mb-4">
            Safar - Travel Map &amp; Trip Planner for iPhone
          </p>
          <h1
            className="font-headline font-extrabold uppercase leading-[0.9] tracking-tight text-dark mb-6"
            style={{ fontSize: "clamp(3.5rem, 6vw, 6rem)" }}
          >
            {/* One sentence per line on desktop; each wraps to two short lines on mobile. */}
            <span className="lg:whitespace-nowrap">Where you&apos;ve been.</span>{" "}
            <br />
            <span className="lg:whitespace-nowrap">Where you&apos;re going.</span>
          </h1>
          <p className="text-dark/60 text-lg leading-relaxed mb-8 max-w-md font-sans">
            Save the places you love from anywhere, see them on your travel map, and find them again
            when you plan your next trip, with picks from friends who&apos;ve been.
          </p>
          <div className="flex lg:justify-start justify-center">
            <a href={APP_STORE_URL} aria-label="Download Safar on the App Store">
              <img src="/app-store-badge.svg" alt="Download on the App Store" width={160} height={53} />
            </a>
          </div>
        </div>

        {/* Right — iPhone mockup */}
        <div className="flex justify-center lg:justify-end">
          <div
            className="relative rounded-[44px] border-[7px] border-dark shadow-2xl -rotate-3 overflow-hidden"
            style={{ width: "260px", background: "#1a1a1a" }}
          >
            <img
              src="/screenshots/trip.png"
              alt="Safar Home showing an upcoming Toronto trip with Stay, Eat, and Do rings"
              className="w-full block"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
