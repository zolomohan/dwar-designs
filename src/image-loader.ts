"use client";

import type { ImageLoaderProps } from "next/image";

/**
 * GitHub Pages cannot resize pictures on request, so scripts/resize-images.mjs
 * makes every width in next.config.ts after the build. This points at them.
 */
export default function imageLoader({ src, width }: ImageLoaderProps) {
  if (process.env.NODE_ENV === "development") return `${src}?w=${width}`;
  return src.replace(/\.(jpe?g|png)$/, `-${width}.webp`);
}
