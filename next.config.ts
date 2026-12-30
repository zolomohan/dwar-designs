import type { NextConfig } from "next";
import { deviceSizes, imageSizes } from "./image-widths.mjs";

const nextConfig: NextConfig = {
  // Plain files in out/, for GitHub Pages.
  output: "export",
  images: {
    loader: "custom",
    loaderFile: "./src/image-loader.ts",
    deviceSizes,
    imageSizes,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
