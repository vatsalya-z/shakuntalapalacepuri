import type { Metadata } from "next";
import { BLOG_METADATA, SITE_URL, buildPageMetadata } from "@/lib/seo-config";
import { BLOG_POSTS } from "@/lib/blog-data";
import { HOTEL_BRAND } from "@/lib/hotel-data";
import { BlogClientView } from "@/components/blog/BlogClientView";

export const metadata: Metadata = buildPageMetadata({
  title: BLOG_METADATA.title,
  description: BLOG_METADATA.description,
  path: "/blog",
  keywords: BLOG_METADATA.keywords,
  image: "/images/puri-golden-beach.png",
  imageAlt: "Puri Travel Journal by Shakuntala Palace",
  imageWidth: 1600,
  imageHeight: 900,
});

export default function BlogPage() {
  const blogSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${SITE_URL}/blog#blog`,
        name: `${HOTEL_BRAND.name} Puri Travel Journal`,
        description: BLOG_METADATA.description,
        url: `${SITE_URL}/blog`,
        inLanguage: "en-IN",
        publisher: { "@id": `${SITE_URL}/#hotel` },
        blogPost: BLOG_POSTS.map((post) => ({
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.publishedAt,
          url: `${SITE_URL}/blog/${post.slug}`,
          image: `${SITE_URL}${post.coverImage}`,
          author: {
            "@type": "Organization",
            name: post.author,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Puri Travel Journal",
            item: `${SITE_URL}/blog`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <BlogClientView />
    </>
  );
}
