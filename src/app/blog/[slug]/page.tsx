import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Clock,
  MapPin,
  Sparkles,
} from "lucide-react";
import { BLOG_POSTS } from "@/lib/blog-data";
import { HOTEL_BRAND, SUITES } from "@/lib/hotel-data";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";
import { MIDNIGHT_BLUR_DATA_URL, SAND_BLUR_DATA_URL } from "@/lib/blur-placeholder";
import { EditorialReveal } from "@/components/motion/EditorialReveal";
import { Reveal } from "@/components/motion/Reveal";
import { HotelCtaBanner } from "@/components/layout/HotelCtaBanner";
import { BlogSidebarCta } from "@/components/blog/BlogSidebarCta";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) {
    return {
      title: "Article Not Found",
      robots: { index: false, follow: true },
    };
  }

  return buildPageMetadata({
    title: post.title,
    description: post.excerpt.length > 158 ? `${post.excerpt.slice(0, 155).trim()}...` : post.excerpt,
    path: `/blog/${post.slug}`,
    keywords: post.seoKeywords,
    image: post.coverImage,
    imageAlt: post.coverAlt,
    imageWidth: 1600,
    imageHeight: 1000,
    absoluteTitle: post.title.length > 52,
    type: "article",
    publishedTime: post.publishedAt,
  });
}

export default async function BlogArticlePage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const relatedRoom =
    SUITES.find((s) => s.id === post.relatedRoomId) ?? SUITES[0];
  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(
    0,
    3
  );

  const postingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: `${SITE_URL}${post.coverImage}`,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    inLanguage: "en-IN",
    keywords: post.seoKeywords.join(", "),
    about: { "@id": `${SITE_URL}/#hotel` },
    author: {
      "@type": "Organization",
      name: post.author,
    },
    publisher: { "@id": `${SITE_URL}/#hotel` },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${post.slug}`,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Journal",
        item: `${SITE_URL}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `${SITE_URL}/blog/${post.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([postingSchema, breadcrumbSchema]),
        }}
      />

      {/* Editorial Dark Header */}
      <article>
        <header className="bg-deep-sea text-alabaster pt-28 sm:pt-36 pb-12 sm:pb-16">
          <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-10">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-ivory/70 mb-6">
              <Link href="/" className="hover:text-brass transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link href="/blog" className="hover:text-brass transition-colors">
                Journal
              </Link>
              <span>/</span>
              <span className="text-brass">{post.category}</span>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono uppercase tracking-[0.2em] text-sand/85 mb-4">
              <span className="rounded-full bg-brass/20 border border-brass/40 px-3 py-1 text-brass">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-brass" />
                {post.readTime}
              </span>
              <span>· {post.publishedAt}</span>
            </div>

            <h1 className="font-serif text-[clamp(2rem,4.4vw,3.6rem)] font-normal leading-[1.08] text-alabaster max-w-4xl">
              <EditorialReveal immediate>{post.title}</EditorialReveal>
            </h1>

            <p className="mt-4 text-base sm:text-lg text-ivory/80 font-light max-w-3xl leading-relaxed">
              {post.excerpt}
            </p>

            <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-3xl shadow-2xl border border-alabaster/12 bg-midnight">
              <Image
                src={post.coverImage}
                alt={post.coverAlt}
                fill
                priority
                placeholder="blur"
                blurDataURL={MIDNIGHT_BLUR_DATA_URL}
                sizes="(max-width: 1200px) 100vw, 1160px"
                className="object-cover"
              />
            </div>
          </div>
        </header>

        {/* Magazine Reading Body + Sticky Booking Sidebar */}
        <section className="bg-ivory coastal-grain py-14 sm:py-20 overflow-x-clip">
          <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Main Editorial Column */}
            <div className="lg:col-span-8 space-y-10">
              {/* Key Takeaways Box */}
              <Reveal direction="left">
                <div className="rounded-3xl bg-sand p-6 sm:p-8 hairline-border">
                <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-terracotta mb-4">
                  <Sparkles className="h-3.5 w-3.5 text-brass" />
                  Quick Stay &amp; Travel Highlights
                </p>
                <ul className="space-y-3 text-sm sm:text-base text-obsidian">
                  {post.keyTakeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-brass shrink-0 mt-1" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                </div>
              </Reveal>

              {/* Structured Reading Sections */}
              <div className="space-y-9">
                {post.sections.map((section) => (
                  <Reveal key={section.heading} direction="up">
                    <section className="space-y-4">
                    <h2 className="font-serif text-2xl sm:text-3xl font-normal text-obsidian leading-snug">
                      {section.heading}
                    </h2>
                    {section.paragraphs.map((para) => (
                      <p
                        key={para}
                        className="text-base sm:text-[17px] leading-[1.78] text-umber font-light"
                      >
                        {para}
                      </p>
                    ))}
                    {section.bullets && (
                      <ul className="space-y-2.5 rounded-2xl bg-alabaster p-5 sm:p-6 hairline-border">
                        {section.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-sm sm:text-base text-obsidian"
                          >
                            <Check className="h-4 w-4 text-terracotta shrink-0 mt-1" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    </section>
                  </Reveal>
                ))}
              </div>

              {/* Inline Recommended Room Card */}
              <div className="rounded-3xl bg-alabaster p-6 sm:p-8 hairline-border shadow-sm space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-obsidian/10 pb-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-terracotta">
                      Recommended Room For This Experience
                    </p>
                    <h3 className="font-serif text-2xl text-obsidian mt-1">
                      {relatedRoom.name}
                    </h3>
                    <p className="text-xs font-mono text-driftwood mt-1">
                      {relatedRoom.sizeSqFt} sq.ft · {relatedRoom.bedConfig} ·{" "}
                      {relatedRoom.balconyNote}
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <span className="font-serif text-2xl font-medium text-deep-sea">
                      ₹{relatedRoom.directRateFrom.toLocaleString("en-IN")}
                    </span>
                    <span className="text-xs text-driftwood"> / night</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <BlogSidebarCta
                    articleTitle={post.title}
                    relatedRoomId={relatedRoom.id}
                    variant="inline"
                  />
                  <Link
                    href={`/rooms#${relatedRoom.id}`}
                    className="text-xs font-mono uppercase tracking-[0.16em] text-deep-sea hover:text-terracotta inline-flex items-center gap-1"
                  >
                    Inspect Room Photos
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-obsidian/10">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-deep-sea hover:text-terracotta transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to All Puri Journal Stories
                </Link>

                <div className="flex flex-wrap items-center gap-4 text-xs font-mono uppercase tracking-[0.14em] text-driftwood">
                  <Link href="/services" className="hover:text-deep-sea transition-colors">
                    Transfers &amp; Darshan Concierge →
                  </Link>
                  <Link href="/contact" className="hover:text-deep-sea transition-colors">
                    Directions &amp; Desk →
                  </Link>
                </div>
              </div>
            </div>

            {/* Sticky Hospitality Sidebar */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              <Reveal direction="right" className="space-y-6">
                <div className="rounded-3xl bg-deep-sea text-alabaster p-7 space-y-5 shadow-xl">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-brass">
                  Direct Coastal Stay
                </p>
                <h3 className="font-serif text-2xl font-normal leading-snug">
                  Stay 2 Mins from Golden Beach at Shakuntala Palace
                </h3>
                <p className="text-sm text-ivory/78 font-light leading-relaxed">
                  Gopal Ballabh Road, Swargadwar — elevator access, attached
                  balconies, and 24×7 temple &amp; station guidance.
                </p>

                <BlogSidebarCta
                  articleTitle={post.title}
                  relatedRoomId={relatedRoom.id}
                />
              </div>

              <div className="rounded-3xl bg-alabaster p-6 hairline-border space-y-3">
                <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-terracotta">
                  <MapPin className="h-3.5 w-3.5 text-brass" />
                  Distances from Our Gate
                </p>
                <ul className="divide-y divide-obsidian/8 text-xs">
                  {HOTEL_BRAND.distances.slice(0, 5).map((d) => (
                    <li
                      key={d.label}
                      className="py-2.5 flex items-center justify-between gap-2"
                    >
                      <span className="text-umber">{d.label}</span>
                      <span className="font-mono font-semibold text-obsidian shrink-0">
                        {d.time}
                      </span>
                    </li>
                  ))}
                </ul>
                </div>
              </Reveal>
            </aside>
          </div>
        </section>

        {/* Continue Reading Strip */}
        <section className="bg-sand py-14 sm:py-18 border-t border-obsidian/10 overflow-x-clip">
          <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-10">
            <Reveal direction="left" className="flex items-end justify-between gap-4 mb-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-terracotta">
                  Continue Reading
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl text-obsidian mt-1">
                  More Puri &amp; Temple Guides
                </h2>
              </div>
              <Link
                href="/blog"
                className="text-xs font-mono uppercase tracking-[0.16em] text-deep-sea hover:text-terracotta inline-flex items-center gap-1"
              >
                All Articles
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((rp, idx) => (
                <Reveal
                  key={rp.slug}
                  direction="up"
                  delay={idx * 0.1}
                  className="h-full"
                >
                  <Link
                    href={`/blog/${rp.slug}`}
                    className="group h-full rounded-2xl bg-alabaster overflow-hidden hairline-border hover:shadow-[0_20px_44px_-16px_rgba(16,45,47,0.22)] transition-shadow duration-500 flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
                        <Image
                          src={rp.coverImage}
                          alt={rp.coverAlt}
                          fill
                          placeholder="blur"
                          blurDataURL={SAND_BLUR_DATA_URL}
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                        />
                      </div>
                      <div className="p-5">
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-terracotta">
                          {rp.category} · {rp.readTime}
                        </span>
                        <h3 className="font-serif text-lg text-obsidian mt-1.5 leading-snug group-hover:text-deep-sea transition-colors">
                          {rp.title}
                        </h3>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </article>

      <HotelCtaBanner
        eyebrow="Need Concierge Assistance?"
        title="Message Shakuntala Palace Puri for direct room tariffs & pickup."
        whatsappText={`Namaste Shakuntala Palace Puri! I am reading "${post.title}" and would like to check room availability.`}
      />
    </>
  );
}
