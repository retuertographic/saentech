import type { NextConfig } from "next";

// Set PAGES_BASE_PATH (e.g. "/saentech") to build a static export for GitHub Pages.
const pagesBasePath = process.env.PAGES_BASE_PATH;

const nextConfig: NextConfig = pagesBasePath !== undefined
  ? {
      output: "export",
      basePath: pagesBasePath,
      trailingSlash: true,
      images: { unoptimized: true },
      env: { NEXT_PUBLIC_BASE_PATH: pagesBasePath },
    }
  : {
      output: "standalone",
    };

export default nextConfig;
