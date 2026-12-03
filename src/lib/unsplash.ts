type Size = { width: number; height?: number; quality?: number };

/** sized image from Unsplash's CDN, avif/webp when the browser takes it */
export function unsplashUrl(
  src: string,
  { width, height, quality = 75 }: Size,
) {
  const url = new URL(src);
  url.searchParams.set("w", String(width));
  if (height) {
    url.searchParams.set("h", String(height));
    url.searchParams.set("fit", "crop");
  }
  url.searchParams.set("q", String(quality));
  url.searchParams.set("auto", "format");
  return url.href;
}
