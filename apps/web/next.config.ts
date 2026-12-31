import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  redirects: () =>
    Promise.resolve([
      // The sketch book was replaced by the projects page.
      { source: "/sketch-book/:slug*", destination: "/projects", permanent: true },
    ]),
};

export default nextConfig;
