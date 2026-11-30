"use client";

import { motion } from "framer-motion";
import { Clock, Landmark, Car, Users } from "lucide-react";

const HOSPITALITY_HIGHLIGHTS = [
  {
    icon: Clock,
    title: "24/7 Guest Support",
    detail: "Always here to help, including early-morning train arrivals",
  },
  {
    icon: Landmark,
    title: "Temple & Local Guidance",
    detail: "Plan your Shree Jagannath darshan and Puri walks easily",
  },
  {
    icon: Car,
    title: "Convenient Transfers",
    detail: "Pre-arranged station, Bhubaneswar airport & local cab travel",
  },
  {
    icon: Users,
    title: "Family & Group Friendly",
    detail: "Lift access and warm care for every kind of traveller",
  },
] as const;

export function HospitalityIntro() {
  return (
    <section className="bg-ivory coastal-grain py-16 sm:py-22 border-b border-obsidian/10">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Top Editorial 2-Column Intro */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-12 border-b border-obsidian/10"
        >
          <div className="lg:col-span-6 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-terracotta">
              Our Hospitality Promise
            </p>
            <h2 className="font-serif text-[clamp(2rem,4vw,3.35rem)] font-normal leading-[1.06] text-obsidian">
              Everything You Need,
              <br />
              Under One Coastal Roof.
            </h2>
          </div>

          <div className="lg:col-span-6">
            <p className="text-sm sm:text-base md:text-[17px] leading-relaxed text-umber font-light max-w-xl">
              At Shakuntala Palace on Gopal Ballabh Road, we care for every
              practical detail of your Puri visit — from an unhurried early-train
              welcome and elevator-accessible rooms to Shree Jagannath darshan
              timings and coastal excursions across Odisha.
            </p>
          </div>
        </motion.div>

        {/* 4 Spacious Highlights (Editorial Band, No Boxy Cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-10 sm:pt-12">
          {HOSPITALITY_HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex items-start gap-4"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sand/80 border border-brass/35 text-terracotta">
                  <Icon className="h-5 w-5 stroke-[1.6]" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif text-xl font-medium text-obsidian leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-umber font-light">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
