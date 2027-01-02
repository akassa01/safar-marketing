import Link from "next/link";
import { LANDING_PAGES } from "@/lib/landingPages";
import { VS_PAGES } from "@/lib/vsPages";

export default function Footer() {
  return (
    // Same sage as the Download section above it, split by a faint rule.
    <footer className="py-8 px-6 text-center" style={{ background: "#6C7964", borderTop: "1px solid rgba(255,255,255,0.15)" }}>
      <nav aria-label="Guides" className="mb-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-sans text-white/90">
        {LANDING_PAGES.map((page) => (
          <Link
            key={page.slug}
            href={`/${page.slug}`}
            className="hover:underline underline-offset-4 transition-colors"
          >
            {page.navLabel}
          </Link>
        ))}
      </nav>
      <nav aria-label="Comparisons" className="mb-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-sans text-white/80">
        {VS_PAGES.map((page) => (
          <Link
            key={page.slug}
            href={`/vs/${page.slug}`}
            className="hover:underline underline-offset-4 transition-colors"
          >
            {page.navLabel}
          </Link>
        ))}
      </nav>
      <p className="text-white/85 text-xs font-sans tracking-wide">
        © {new Date().getFullYear()} Safar. All rights reserved.{" "}
        <Link href="/privacy" className="underline hover:text-white/75 transition-colors">
          Privacy Policy
        </Link>{" "}
        |{" "}
        <Link href="/terms" className="underline hover:text-white/75 transition-colors">
          Terms of Use
        </Link>
      </p>
    </footer>
  );
}
