import Image from "next/image";
import { APP_STORE_URL } from "@/lib/appStore";

export default function Download() {
  return (
    // Darker sage than --color-accent (the App Store screenshot ground) so white body text passes 4.5:1.
    <section id="download" className="py-24 lg:py-36" style={{ background: "#6C7964" }}>
      <div className="max-w-2xl mx-auto px-6 text-center">
        <h2
          className="font-headline font-extrabold uppercase leading-none text-white mb-4"
          style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)" }}
        >
          Download{" "}
          <br />
          Safar.
        </h2>
        <p className="text-white text-base font-sans mb-10 leading-relaxed">
          Remember where you&apos;ve been. Know where to go next.
        </p>

        <div className="flex justify-center">
          <a href={APP_STORE_URL} aria-label="Download Safar on the App Store">
            <Image
              src="/app-store-badge.svg"
              alt="Download on the App Store"
              width={160}
              height={53}
            />
          </a>
        </div>
      </div>
    </section>
  );
}
