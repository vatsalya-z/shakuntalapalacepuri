import type { Metadata } from "next";
import { BLOG_METADATA, SITE_URL } from "@/lib/seo-config";
import { BLOG_POSTS } from "@/lib/blog-data";
import { HOTEL_BRAND } from "@/lib/hotel-data";
import { BlogClientView } from "@/components/blog/BlogClientView";

export const metadata: Metadata = {
  title: BLOG_METADATA.title,
  description: BLOG_METADATA.description,
  keywords: BLOG_METADATA.keywords,
  alternates: {
    canonical: `${SITE_URL}/blog`,
  },
  openGraph: {
    title: `${BLOG_METADATA.title} | ${HOTEL_BRAND.name}`,
    description: BLOG_METADATA.description,
    url: `${SITE_URL}/blog`,
    images: [
      {
        url: "/images/puri-golden-beach.png",
        width: 1600,
        height: 900,
        alt: "Puri Travel Journal by Shakuntala Palace",
      },
    ],
  },
};

export default function BlogPage() {
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE_URL}/blog#blog`,
    name: `${HOTEL_BRAND.name} Puri Travel Journal`,
    description: BLOG_METADATA.description,
    url: `${SITE_URL}/blog`,
    publisher: {
      "@type": "Hotel",
      name: HOTEL_BRAND.fullName,
      url: SITE_URL,
    },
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
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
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
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([blogSchema, breadcrumbSchema]),
        }}
      />
      <BlogClientView />
    </>
  );
}
