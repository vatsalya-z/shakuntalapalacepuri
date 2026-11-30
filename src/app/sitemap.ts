import type { MetadataRoute } from "next";
import { LIVE_SITEMAP_ROUTES, SITE_URL } from "@/lib/seo-config";
import { BLOG_POSTS } from "@/lib/blog-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = LIVE_SITEMAP_ROUTES.map(
    (route) => ({
      url: `${SITE_URL}${route.path === "/" ? "" : route.path}`,
      lastModified: new Date(`${route.lastModified}T00:00:00+05:30`),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      images: route.images,
    })
  );

  const blogEntries: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(`${post.publishedAt}T00:00:00+05:30`),
    changeFrequency: "monthly",
    priority: 0.78,
    images: [`${SITE_URL}${post.coverImage}`],
  }));

  return [...staticEntries, ...blogEntries];
}
