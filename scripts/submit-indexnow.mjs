#!/usr/bin/env node

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://shakuntalapalacepuri.co.in").replace(/\/$/, "");
const INDEXNOW_KEY = process.env.INDEXNOW_KEY || "sp7f3e9a2c4b8d1e6f0a5c3b9d2e7f1a";
const HOST = new URL(SITE_URL).hostname;

async function main() {
  const payload = {
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
    urlList: [
      SITE_URL,
      `${SITE_URL}/rooms`,
      `${SITE_URL}/services`,
      `${SITE_URL}/contact`,
    ],
  };

  console.log("Submitting to IndexNow:", JSON.stringify(payload, null, 2));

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
