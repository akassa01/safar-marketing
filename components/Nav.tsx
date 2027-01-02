import Link from "next/link";
import { APP_STORE_URL } from "@/lib/appStore";

export default function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-sm border-b border-dark/8">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" aria-label="Safar home">
          <img src="/logo.png" alt="Safar" className="h-30 w-auto" />
        </Link>
        <a
          href={APP_STORE_URL}
          className="text-sm font-medium text-dark border border-dark/20 rounded-full px-4 py-2 hover:bg-dark hover:text-background transition-colors"
        >
          Download
        </a>
      </div>
    </nav>
  );
}
