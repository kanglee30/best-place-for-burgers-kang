"use client";

import type { ImageLoaderProps } from "next/image";
import { unsplashUrl } from "./unsplash";

// set in next.config.ts, Unsplash resizes so our server doesn't
export default function imageLoader({ src, width, quality }: ImageLoaderProps) {
  return unsplashUrl(src, { width, quality });
}
