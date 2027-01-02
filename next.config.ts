import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.getsafar.ca" }],
        destination: "https://getsafar.ca/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
