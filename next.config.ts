
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,

  // GitHub Pages static export
  output: "export",

  // Repository name
  basePath: "/resume",

  // Required for static assets on GitHub Pages
  assetPrefix: "/resume/",

  // Generate static HTML files
  trailingSlash: true,

  // Disable image optimization (no Next.js server on GitHub Pages)
  images: {
    unoptimized: true,
  },
};

export default nextConfig;




// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
//   reactCompiler: true,
// };

// export default nextConfig;
