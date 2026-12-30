import type { NextConfig } from "next";
import routes from "./src/data/routes.json";
const config: NextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      ...Object.keys(routes).map((key) => ({
        source: "/" + key + ".html",
        destination: key === "index" ? "/" : "/" + key,
        permanent: true,
      })),
      {
        source: "/premium.html",
        destination: "/pricing#premium",
        permanent: true,
      },
      { source: "/veldray.html", destination: "/veldray", permanent: true },
    ];
  },
  async rewrites() {
    return [{ source: "/veldray", destination: "/demos/veldray.html" }];
  },
};
export default config;
