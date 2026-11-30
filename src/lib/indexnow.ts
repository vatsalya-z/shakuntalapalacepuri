import { LIVE_SITEMAP_ROUTES, SITE_URL } from "./seo-config";
import { BLOG_POSTS } from "./blog-data";

export const INDEXNOW_HOST = new URL(SITE_URL).hostname;
export const INDEXNOW_KEY =
  process.env.INDEXNOW_KEY?.trim() || "sp7f3e9a2c4b8d1e6f0a5c3b9d2e7f1a";
export const INDEXNOW_KEY_LOCATION = `${SITE_URL}/${INDEXNOW_KEY}.txt`;
export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

const MAX_URLS_PER_BATCH = 10000;
const EXCLUDED_PATH_PREFIXES = ["/api/"];

export function getDefaultIndexNowUrls(): string[] {
  const staticUrls = LIVE_SITEMAP_ROUTES.map((route) =>
    route.path === "/" ? SITE_URL : `${SITE_URL}${route.path}`
  );
  const blogUrls = BLOG_POSTS.map((post) => `${SITE_URL}/blog/${post.slug}`);
  return Array.from(new Set([...staticUrls, ...blogUrls]));
}

export function validateHostUrls(urls: string[]): string[] {
  const uniqueUrls = new Set<string>();

  for (const rawUrl of urls) {
    if (typeof rawUrl !== "string") continue;
    try {
      const parsed = new URL(rawUrl.trim());
      const isAllowedProtocol =
        parsed.protocol === "https:" || parsed.protocol === "http:";
      const matchesHost = parsed.hostname === INDEXNOW_HOST;
      const isExcluded = EXCLUDED_PATH_PREFIXES.some((prefix) =>
        parsed.pathname.startsWith(prefix)
      );

      if (isAllowedProtocol && matchesHost && !isExcluded) {
        parsed.hash = "";
        uniqueUrls.add(parsed.toString().replace(/\/$/, "") || SITE_URL);
      }
    } catch {
      // Ignore malformed URLs safely
    }
  }

  return Array.from(uniqueUrls);
}

async function postBatchWithRetry(
  urlList: string[],
  maxRetries = 2
): Promise<{ ok: boolean; status: number; body: string }> {
  const payload = {
    host: INDEXNOW_HOST,
    key: INDEXNOW_KEY,
    keyLocation: INDEXNOW_KEY_LOCATION,
    urlList,
  };

  let attempt = 0;
  let lastStatus = 502;
  let lastBody = "";

  while (attempt <= maxRetries) {
    try {
      const response = await fetch(INDEXNOW_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json; charset=utf-8",
        },
        body: JSON.stringify(payload),
        cache: "no-store",
      });

      const text = await response.text().catch(() => "");
      lastStatus = response.status;
      lastBody = text || response.statusText;

      if (response.ok) {
        return { ok: true, status: response.status, body: lastBody };
      }

      // Only retry transient rate limits or upstream 5xx errors
      if (response.status !== 429 && response.status < 500) {
        return { ok: false, status: response.status, body: lastBody };
      }
    } catch (error) {
      lastBody =
        error instanceof Error ? error.message : "Network error to IndexNow";
    }

    attempt += 1;
    if (attempt <= maxRetries) {
      await new Promise((resolve) => setTimeout(resolve, 400 * attempt));
    }
  }

  return { ok: false, status: lastStatus, body: lastBody };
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
      message: `No valid public URLs matched host ${INDEXNOW_HOST}`,
    };
  }

  const batches: string[][] = [];
  for (let i = 0; i < validUrls.length; i += MAX_URLS_PER_BATCH) {
    batches.push(validUrls.slice(i, i + MAX_URLS_PER_BATCH));
  }

  const batchResults = [];
  for (const batch of batches) {
    const result = await postBatchWithRetry(batch);
    batchResults.push(result);
    console.info(
      `[IndexNow] Submitted ${batch.length} URL(s) to ${INDEXNOW_ENDPOINT} -> HTTP ${result.status}`
    );
  }

  const allSucceeded = batchResults.every((r) => r.ok);
  const finalResult = batchResults[batchResults.length - 1];

  return {
    ok: allSucceeded,
    status: finalResult?.status ?? 502,
    submittedCount: validUrls.length,
    submittedUrls: validUrls,
    keyLocation: INDEXNOW_KEY_LOCATION,
    upstreamResponse: finalResult?.body || "",
  };
}
