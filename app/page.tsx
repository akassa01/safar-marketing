import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Reviews from "@/components/Reviews";
import Download from "@/components/Download";
import Footer from "@/components/Footer";
import { APP_STORE_CANONICAL_URL } from "@/lib/appStore";
import {
  APP_REVIEWS,
  APP_SCREENSHOTS,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  SUPPORT_EMAIL,
} from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: "/",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      email: SUPPORT_EMAIL,
      sameAs: [APP_STORE_CANONICAL_URL],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "MobileApplication",
      "@id": `${SITE_URL}/#app`,
      name: "Safar: Trips & Travel Map",
      alternateName: SITE_NAME,
      operatingSystem: "iOS",
      applicationCategory: "TravelApplication",
      url: SITE_URL,
      downloadUrl: APP_STORE_CANONICAL_URL,
      installUrl: APP_STORE_CANONICAL_URL,
      sameAs: APP_STORE_CANONICAL_URL,
      description: SITE_DESCRIPTION,
      screenshot: [...APP_SCREENSHOTS],
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      publisher: { "@id": `${SITE_URL}/#organization` },
      review: APP_REVIEWS.map(({ author, quote }) => ({
        "@type": "Review",
        author: { "@type": "Person", name: author },
        reviewBody: quote,
        reviewRating: {
          "@type": "Rating",
          ratingValue: 5,
          bestRating: 5,
          worstRating: 1,
        },
      })),
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Nav />
      <main>
        <Hero />
        <Features />
        <Reviews />
        <Download />
      </main>
      <Footer />
    </>
  );
}
