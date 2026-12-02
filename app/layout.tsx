import type { Metadata } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"
import { APP_STORE_ID } from "@/lib/appStore";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Safar: your travel map and your friends' picks",
  description:
    "Save the places you love, collect picks from friends who've been, and see them all in your next trip. Free on iPhone.",
  // Smart App Banner: shows an "Open/View" banner atop the site in mobile Safari.
  itunes: { appId: APP_STORE_ID },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${barlowCondensed.variable} ${inter.variable} antialiased`}
      >
        {children}
		<Analytics/>
      </body>
    </html>
  );
}
