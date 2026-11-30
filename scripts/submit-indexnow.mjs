#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://shakuntalapalacepuri.co.in"
).replace(/\/$/, "");
const INDEXNOW_KEY =
  process.env.INDEXNOW_KEY || "sp7f3e9a2c4b8d1e6f0a5c3b9d2e7f1a";
const HOST = new URL(SITE_URL).hostname;

function extractSlugsFromBlogData() {
  try {
    const blogDataPath = path.resolve(process.cwd(), "src/lib/blog-data.ts");
    const content = fs.readFileSync(blogDataPath, "utf-8");
    const matches = [...content.matchAll(/slug:\s*["']([^"']+)["']/g)];
    return matches.map((m) => `${SITE_URL}/blog/${m[1]}`);
  } catch {
    return [];
  }
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes("--dry-run");
  const cliUrls = args.filter((a) => a.startsWith("http"));

  const defaultUrls = [
    SITE_URL,
    `${SITE_URL}/about`,
    `${SITE_URL}/rooms`,
    `${SITE_URL}/services`,
    `${SITE_URL}/gallery`,
    `${SITE_URL}/blog`,
    `${SITE_URL}/contact`,
    ...extractSlugsFromBlogData(),
  ];

  const urlList = Array.from(
    new Set(cliUrls.length > 0 ? cliUrls : defaultUrls)
  );

  const payload = {
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
    urlList,
  };

  console.log(
    `IndexNow ${dryRun ? "(DRY RUN)" : ""} payload:`,
    JSON.stringify(payload, null, 2)
  );

  if (dryRun) {
    return;
  }

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  const body = await res.text().catch(() => "");
  console.log(`IndexNow status: ${res.status} ${res.statusText}`);
  if (body) console.log("Response:", body);
}

main().catch((err) => {
  console.error("IndexNow submission failed:", err);
  process.exit(1);
});
