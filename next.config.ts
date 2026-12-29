import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Outstatic reads outstatic/content/ (and the home page reads public/carousel/) with fs at runtime.
  // Next's file tracing can't see those dynamic paths, so without this the serverless functions that
  // re-render pages (ISR) have no content and the site falls back to placeholder data after the first
  // revalidation. Nearly every public page (and the footer) reads CMS content, so include it everywhere.
  outputFileTracingIncludes: {
    "/*": ["./outstatic/content/**/*"],
    "/": ["./public/carousel/**/*"],
    "/blog/[slug]": ["./outstatic/content/**/*"],
    "/events/[slug]": ["./outstatic/content/**/*"],
    "/policies/[slug]": ["./outstatic/content/**/*"],
  },
};

export default nextConfig;
