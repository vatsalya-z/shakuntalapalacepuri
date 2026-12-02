"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { ArrowRight } from "lucide-react";
import type { FaqItem } from "@/lib/hotel-data";
import { Reveal } from "@/components/motion/Reveal";

interface AnswerFirstFaqProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  faqs: FaqItem[];
  background?: "ivory" | "sand";
  relatedHref?: string;
  relatedLabel?: string;
}

export function AnswerFirstFaq({
  eyebrow,
  title,
  subtitle,
  faqs,
  background = "ivory",
  relatedHref,
  relatedLabel,
}: AnswerFirstFaqProps) {
  const [openId, setOpenId] = useState<string>(faqs[0]?.id ?? "");

  return (
    <section
      className={`py-14 sm:py-18 border-t border-obsidian/10 overflow-x-clip ${
        background === "sand" ? "bg-sand/50" : "bg-ivory coastal-grain"
      }`}
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <Reveal direction="left" className="lg:col-span-4 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-terracotta">
              {eyebrow}
            </p>
            <h2 className="font-serif text-[clamp(1.8rem,3.2vw,2.6rem)] font-medium leading-[1.08] text-obsidian">
              {title}
            </h2>
            {subtitle && (
              <p className="text-sm leading-relaxed text-umber font-light">
                {subtitle}
              </p>
            )}
            {relatedHref && relatedLabel && (
              <div className="pt-2">
                <Link
                  href={relatedHref}
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.16em] text-deep-sea hover:text-terracotta transition-colors font-medium"
                >
                  <span>{relatedLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-brass" />
                </Link>
              </div>
            )}
          </Reveal>

          <Reveal direction="right" className="lg:col-span-8 space-y-2.5">
            {faqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-xl bg-alabaster border border-obsidian/10 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? "" : faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    className="w-full flex items-center justify-between gap-4 p-4 sm:p-5 text-left cursor-pointer"
                  >
                    <h3 className="font-serif text-lg sm:text-xl font-medium text-obsidian leading-snug">
                      {faq.question}
                    </h3>
                    <ChevronDown
                      className={`h-4 w-4 text-brass shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Keep FAQ answer in SSR/DOM at all times for crawlability & FAQPage parity */}
                  <div
                    id={`faq-panel-${faq.id}`}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-4 sm:px-5 pb-4 sm:pb-5 text-xs sm:text-sm leading-relaxed text-umber border-t border-obsidian/8 pt-3">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
