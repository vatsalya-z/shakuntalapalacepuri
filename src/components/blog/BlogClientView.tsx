"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, BookOpen, Clock, Sparkles } from "lucide-react";
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  type BlogCategory,
} from "@/lib/blog-data";
import { MIDNIGHT_BLUR_DATA_URL, SAND_BLUR_DATA_URL } from "@/lib/blur-placeholder";
import { EditorialReveal } from "@/components/motion/EditorialReveal";
import { HeroParallax } from "@/components/motion/HeroParallax";
import { Reveal } from "@/components/motion/Reveal";
import { HotelCtaBanner } from "@/components/layout/HotelCtaBanner";

type FilterValue = "All Stories" | BlogCategory;

export function BlogClientView() {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] =
    useState<FilterValue>("All Stories");

  const leadPost = BLOG_POSTS.find((p) => p.featured) ?? BLOG_POSTS[0];

  const filteredPosts = useMemo(() => {
    if (activeCategory === "All Stories") return BLOG_POSTS;
    return BLOG_POSTS.filter((post) => post.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      {/* Editorial Coastal Dawn Hero */}
      <section className="relative w-full flex flex-col md:flex-row md:items-end md:min-h-[72svh] lg:min-h-[76svh] bg-midnight text-alabaster md:pt-36 md:pb-16 lg:pb-20 overflow-hidden">
        <HeroParallax className="relative mt-16 aspect-[16/10] w-full shrink-0 md:mt-0 md:aspect-auto md:absolute md:inset-0 pointer-events-none overflow-hidden">
          <Image
            src="/images/blog/hero-blog-puri-dawn.jpg"
            alt="Puri Golden Beach dawn shoreline with traditional boat and Shree Jagannath coastal temple spires"
            fill
            priority
            placeholder="blur"
            blurDataURL={MIDNIGHT_BLUR_DATA_URL}
            unoptimized
            sizes="100vw"
            className="object-cover object-center"
          />
        </HeroParallax>

        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-10 pt-5 pb-12 sm:pt-6 sm:pb-14 md:py-0">
          <div className="flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-[0.16em] text-ivory/90 drop-shadow-[0_2px_6px_rgba(0,0,0,0.75)] mb-2.5 sm:mb-3">
            <Link href="/" className="hover:text-brass transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-brass">Puri Travel Journal</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6">
            <div className="max-w-lg">
              <h1 className="font-serif text-[clamp(1.95rem,3.5vw,3.15rem)] font-medium leading-[1.08] text-alabaster drop-shadow-[0_3px_14px_rgba(0,0,0,0.9)]">
                <EditorialReveal immediate>The Puri Journal ·</EditorialReveal>
                <EditorialReveal immediate delay={0.1}>
                  <span className="italic font-normal text-sand">
                    Darshan &amp; Coastal Guides
                  </span>
                </EditorialReveal>
              </h1>
              <p className="mt-2.5 sm:mt-3 text-sm sm:text-[15px] leading-relaxed text-ivory/95 font-normal max-w-md drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                Local guides from our reception desk—darshan windows, Golden
                Beach mornings, and Odisha coastal trips.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full bg-midnight/70 backdrop-blur-md border border-alabaster/25 px-5 py-2.5 text-xs font-mono uppercase tracking-[0.16em] text-sand self-start lg:self-end shrink-0 shadow-md">
              <BookOpen className="h-3.5 w-3.5 text-brass" />
              {BLOG_POSTS.length} Curated Travel Guides
            </div>
          </div>
        </div>
      </section>

      {/* Featured Lead Story + Filterable Article Grid */}
      <section className="bg-ivory coastal-grain py-14 sm:py-22 overflow-x-clip">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 space-y-14">
          {/* Featured Lead Story Card */}
          <Reveal direction="up">
            <article className="group rounded-[2rem] bg-alabaster overflow-hidden hairline-border shadow-[0_24px_60px_-24px_rgba(27,23,20,0.2)] hover:shadow-[0_28px_68px_-22px_rgba(16,45,47,0.26)] transition-shadow duration-500 grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <Link
                href={`/blog/${leadPost.slug}`}
                className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto min-h-[280px] overflow-hidden block bg-sand"
              >
                <Image
                  src={leadPost.coverImage}
                  alt={leadPost.coverAlt}
                  fill
                  priority
                  placeholder="blur"
                  blurDataURL={SAND_BLUR_DATA_URL}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-brass px-3.5 py-1.5 text-[10px] font-mono font-semibold uppercase tracking-[0.16em] text-obsidian shadow">
                <Sparkles className="h-3 w-3" />
                Featured Guide
              </span>
            </Link>

            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono uppercase tracking-[0.18em] text-terracotta">
                  <span>{leadPost.category}</span>
                  <span className="text-obsidian/25">·</span>
                  <span className="inline-flex items-center gap-1 text-driftwood">
                    <Clock className="h-3.5 w-3.5 text-brass" />
                    {leadPost.readTime}
                  </span>
                </div>

                <Link href={`/blog/${leadPost.slug}`}>
                  <h2 className="font-serif text-2xl sm:text-4xl font-normal text-obsidian leading-[1.12] mt-3 group-hover:text-deep-sea transition-colors">
                    {leadPost.title}
                  </h2>
                </Link>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-umber font-light">
                  {leadPost.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-obsidian/10 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs font-mono text-driftwood">
                  By {leadPost.author}
                </span>
                <Link
                  href={`/blog/${leadPost.slug}`}
                  className="native-tap inline-flex items-center gap-2 rounded-full bg-deep-sea hover:bg-lagoon px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-alabaster transition-colors"
                >
                  Read Full Guide
                  <ArrowUpRight className="h-4 w-4 text-brass" />
                </Link>
              </div>
            </div>
            </article>
          </Reveal>

          {/* Category Filter Pills */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-obsidian/10">
            <div
              role="tablist"
              aria-label="Filter Puri journal stories by topic"
              className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 md:mx-0 md:px-0 md:flex-wrap"
            >
              {BLOG_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`native-tap relative shrink-0 rounded-full px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase transition-colors ${
                      isActive
                        ? "text-alabaster"
                        : "bg-sand/80 text-umber hover:text-obsidian hairline-border"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="blogCategoryPill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-deep-sea"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>

            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-driftwood shrink-0">
              {filteredPosts.length}{" "}
              {filteredPosts.length === 1 ? "article" : "articles"}
            </span>
          </div>

          {/* Editorial 3-Column Magazine Grid (staggered) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredPosts.map((post, idx) => (
              <motion.article
                key={post.slug}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 22, scale: 0.97 }
                }
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.5,
                  delay: prefersReducedMotion ? 0 : (idx % 3) * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group rounded-3xl bg-alabaster overflow-hidden hairline-border shadow-[0_16px_44px_-18px_rgba(27,23,20,0.16)] hover:shadow-[0_24px_56px_-18px_rgba(27,23,20,0.26)] transition-shadow duration-500 flex flex-col justify-between will-change-[transform,opacity]"
              >
                <div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="relative block aspect-[16/10] w-full overflow-hidden bg-sand"
                  >
                    <Image
                      src={post.coverImage}
                      alt={post.coverAlt}
                      fill
                      placeholder="blur"
                      blurDataURL={SAND_BLUR_DATA_URL}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                    <span className="absolute top-3.5 left-3.5 rounded-full bg-obsidian/80 backdrop-blur-md px-3 py-1 text-[10px] font-mono uppercase tracking-[0.16em] text-sand">
                      {post.category}
                    </span>
                  </Link>

                  <div className="p-6">
                    <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.18em] text-driftwood">
                      <span>{post.publishedAt}</span>
                      <span>·</span>
                      <span>{post.readTime}</span>
                    </div>

                    <Link href={`/blog/${post.slug}`}>
                      <h3 className="font-serif text-xl sm:text-2xl font-normal text-obsidian mt-2 leading-snug group-hover:text-deep-sea transition-colors">
                        {post.title}
                      </h3>
                    </Link>

                    <p className="mt-2.5 text-sm leading-relaxed text-umber font-light line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-obsidian/8 flex items-center justify-between">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.16em] text-deep-sea hover:text-terracotta transition-colors font-semibold"
                  >
                    Read Article
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`/rooms#${post.relatedRoomId}`}
                    className="text-[11px] font-mono text-driftwood hover:text-obsidian transition-colors"
                  >
                    Suggested Room →
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <HotelCtaBanner
        eyebrow="Planning Your Puri Dates?"
        title="Ask our local reception team for temple timings & direct rates."
        whatsappText="Namaste Shakuntala Palace Puri! I am reading your Puri Travel Journal and would like help planning my upcoming stay and darshan."
      />
    </>
  );
}
