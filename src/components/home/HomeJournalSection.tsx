"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { BLOG_POSTS } from "@/lib/blog-data";
import { EditorialReveal } from "@/components/motion/EditorialReveal";

export function HomeJournalSection() {
  const featuredGuides = BLOG_POSTS.slice(0, 3);

  return (
    <section
      id="journal"
      className="relative bg-sand/75 py-16 sm:py-20 border-t border-obsidian/8"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-terracotta mb-1.5">
              Local Coastal &amp; Temple Guides
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.08] text-obsidian">
              <EditorialReveal>The Puri Journal</EditorialReveal>
            </h2>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-deep-sea hover:text-terracotta transition-colors self-start sm:self-end"
          >
            <span>Read All Puri Guides</span>
            <ArrowRight className="h-4 w-4 text-brass" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {featuredGuides.map((post) => (
            <article
              key={post.slug}
              className="group h-full rounded-xl bg-alabaster overflow-hidden border border-obsidian/10 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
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
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </Link>

                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.16em] text-terracotta">
                    <span>{post.category}</span>
                    <span className="inline-flex items-center gap-1 text-driftwood">
                      <Clock className="h-3 w-3 text-brass" />
                      {post.readTime}
                    </span>
                  </div>

                  <Link href={`/blog/${post.slug}`}>
                    <h3 className="font-serif text-xl sm:text-2xl font-medium text-obsidian mt-2 leading-snug group-hover:text-deep-sea transition-colors">
                      {post.title}
                    </h3>
                  </Link>

                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-umber font-light line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-obsidian/8">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-deep-sea hover:text-terracotta transition-colors"
                >
                  <span>Read Full Guide</span>
                  <ArrowRight className="h-3.5 w-3.5 text-brass" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
