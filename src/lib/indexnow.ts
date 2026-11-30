import { LIVE_SITEMAP_ROUTES, SITE_URL } from "./seo-config";

export const INDEXNOW_HOST = new URL(SITE_URL).hostname;
export const INDEXNOW_KEY =
  process.env.INDEXNOW_KEY || "sp7f3e9a2c4b8d1e6f0a5c3b9d2e7f1a";
export const INDEXNOW_KEY_LOCATION = `${SITE_URL}/${INDEXNOW_KEY}.txt`;
export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

export function getDefaultIndexNowUrls(): string[] {
  return LIVE_SITEMAP_ROUTES.map((route) =>
    route.path === "/" ? SITE_URL : `${SITE_URL}${route.path}`
  );
}

export function validateHostUrls(urls: string[]): string[] {
  return urls.filter((url) => {
    try {
      const parsed = new URL(url);
      return (
        (parsed.protocol === "https:" || parsed.protocol === "http:") &&
        parsed.hostname === INDEXNOW_HOST
      );
    } catch {
      return false;
    }
  });
}

export async function submitUrlsToIndexNow(rawUrls?: string[]) {
  const candidates =
    rawUrls && rawUrls.length > 0 ? rawUrls : getDefaultIndexNowUrls();
  const validUrls = validateHostUrls(candidates);

  if (validUrls.length === 0) {
    return {
      ok: false,
      status: 400,
      submittedUrls: [],
      message: `No valid URLs matched host ${INDEXNOW_HOST}`,
    };
  }

  const payload = {
    host: INDEXNOW_HOST,
    key: INDEXNOW_KEY,
    keyLocation: INDEXNOW_KEY_LOCATION,
    urlList: validUrls,
  };

  const response = await fetch(INDEXNOW_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
    body: JSON.stringify(payload),
    cache: "no-store",
  });

  const text = await response.text().catch(() => "");

  return {
    ok: response.ok,
    status: response.status,
    submittedUrls: validUrls,
    keyLocation: INDEXNOW_KEY_LOCATION,
    upstreamResponse: text || response.statusText,
  };
}
