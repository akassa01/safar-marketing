import type { NextConfig } from "next";

const APP_STORE_ID = "6759003685";
const PROVIDER_TOKEN = "128501282";
const appStore = (ct: string) =>
  `https://apps.apple.com/app/apple-store/id${APP_STORE_ID}?pt=${PROVIDER_TOKEN}&ct=${ct}&mt=8`;

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.getsafar.ca" }],
        destination: "https://getsafar.ca/:path*",
        permanent: true,
      },
      { source: "/ig", destination: appStore("reels"), permanent: false },
      { source: "/tt", destination: appStore("tiktok"), permanent: false },
      { source: "/tiktok", destination: appStore("tiktok"), permanent: false },
      { source: "/yt", destination: appStore("youtube"), permanent: false },
      { source: "/pin", destination: appStore("pinterest"), permanent: false },
      { source: "/r", destination: appStore("reddit"), permanent: false },
      { source: "/get", destination: appStore("web"), permanent: false },
      { source: "/download", destination: appStore("web"), permanent: false },
    ];
  },
};

export default nextConfig;
