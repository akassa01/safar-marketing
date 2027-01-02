import Link from "next/link";

export default function Footer() {
  return (
    // Same sage as the Download section above it, split by a faint rule.
    <footer className="py-8 px-6 text-center" style={{ background: "#6C7964", borderTop: "1px solid rgba(255,255,255,0.15)" }}>
      <p className="text-white text-xs font-sans tracking-wide">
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
