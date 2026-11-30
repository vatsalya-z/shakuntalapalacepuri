import { NextRequest, NextResponse } from "next/server";
import {
  getDefaultIndexNowUrls,
  INDEXNOW_ENDPOINT,
  INDEXNOW_HOST,
  INDEXNOW_KEY_LOCATION,
  submitUrlsToIndexNow,
} from "@/lib/indexnow";

export async function GET() {
  const defaultUrls = getDefaultIndexNowUrls();
  return NextResponse.json(
    {
      enabled: true,
      service: "Bing / IndexNow Instant Indexing",
      host: INDEXNOW_HOST,
      endpoint: INDEXNOW_ENDPOINT,
      keyLocation: INDEXNOW_KEY_LOCATION,
      defaultUrlCount: defaultUrls.length,
      defaultUrls,
      authProtected: Boolean(process.env.INDEXNOW_ADMIN_SECRET),
      usage:
        "Send a POST request to /api/indexnow with optional JSON body { urls: string[] } to notify Bing, Yandex, and IndexNow partners.",
    },
    {
      headers: {
        "X-Robots-Tag": "noindex, nofollow",
      },
    }
  );
}

export async function POST(request: NextRequest) {
  const adminSecret = process.env.INDEXNOW_ADMIN_SECRET;
  if (adminSecret) {
    const authHeader = request.headers.get("authorization");
    if (authHeader !== `Bearer ${adminSecret}`) {
      return NextResponse.json(
        { ok: false, error: "Unauthorized: invalid bearer token" },
        { status: 401 }
      );
    }
  }

  let body: { urls?: unknown } = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }

  const requestedUrls = Array.isArray(body.urls)
    ? body.urls.filter((u): u is string => typeof u === "string")
    : undefined;

  try {
    const result = await submitUrlsToIndexNow(requestedUrls);
    return NextResponse.json(result, {
      status: result.ok ? 200 : result.status || 502,
      headers: {
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error:
          error instanceof Error ? error.message : "IndexNow request failed",
      },
      { status: 502 }
    );
  }
}
