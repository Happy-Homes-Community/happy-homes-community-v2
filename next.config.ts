import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The home page reads public/carousel/ with fs, so make sure those files ship with the server bundle
  outputFileTracingIncludes: {
    "/": ["./public/carousel/**/*"],
  },
};

export default nextConfig;
