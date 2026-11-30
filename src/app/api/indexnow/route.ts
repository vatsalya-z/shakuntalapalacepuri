import { NextRequest, NextResponse } from "next/server";
import {
  getDefaultIndexNowUrls,
  INDEXNOW_ENDPOINT,
  INDEXNOW_HOST,
  INDEXNOW_KEY_LOCATION,
  submitUrlsToIndexNow,
} from "@/lib/indexnow";

export async function GET() {
  return NextResponse.json({
    enabled: true,
    service: "Bing / IndexNow Instant Indexing",
    host: INDEXNOW_HOST,
    endpoint: INDEXNOW_ENDPOINT,
    keyLocation: INDEXNOW_KEY_LOCATION,
    defaultUrls: getDefaultIndexNowUrls(),
    usage:
      "Send a POST request to /api/indexnow with optional JSON body { urls: string[] } to notify Bing, Yandex, and IndexNow partners.",
  });
}

export async function POST(request: NextRequest) {
  const adminSecret = process.env.INDEXNOW_ADMIN_SECRET;
  if (adminSecret) {
    const authHeader = request.headers.get("authorization");
    if (authHeader !== `Bearer ${adminSecret}`) {
      return NextResponse.json(
        { error: "Unauthorized: invalid bearer token" },
        { status: 401 }
      );
    }
  }

  let body: { urls?: string[] } = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }

  try {
    const result = await submitUrlsToIndexNow(body.urls);
    return NextResponse.json(result, {
      status: result.ok ? 200 : result.status || 502,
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
