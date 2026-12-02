/**
 * Lightweight inline SVG blur placeholders for next/image `placeholder="blur"`.
 * Matches the Shakuntala Palace coastal sand & midnight palette so images
 * transition smoothly with zero layout shift (CLS = 0).
 */

function toBase64(svg: string): string {
  if (typeof window === "undefined") {
    return Buffer.from(svg).toString("base64");
  }
  return window.btoa(svg);
}

export function createBlurDataUrl(
  baseHex = "#e9dfcf",
  accentHex = "#d8cab3"
): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 10" preserveAspectRatio="none"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${baseHex}"/><stop offset="100%" stop-color="${accentHex}"/></linearGradient></defs><rect width="16" height="10" fill="url(#g)"/></svg>`;
  return `data:image/svg+xml;base64,${toBase64(svg)}`;
}

/** Warm coastal sand placeholder for light-background cards & gallery images */
export const SAND_BLUR_DATA_URL = createBlurDataUrl("#e9dfcf", "#d5c5aa");

/** Deep midnight coastal placeholder for dark-background hero & feature images */
export const MIDNIGHT_BLUR_DATA_URL = createBlurDataUrl("#102d2f", "#1e5255");
