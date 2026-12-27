"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { SITE_CONFIG } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";
import { AwardMedalIcon } from "@/components/ui/Icons";

export default function WhoAreWeSection() {
  const { t } = useLanguage();

  return (
    <section
      className="section-padding py-16 sm:py-20 lg:py-24 bg-white border-b border-forest/10"
      aria-labelledby="who-are-we-heading"
    >
      <div className="container-wide max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Soft Card: Pill Badge + Editorial Heading */}
          <div className="lg:col-span-5 bg-[#F4F5F3] rounded-3xl p-7 sm:p-10 flex flex-col justify-between space-y-6 border border-neutral-200/70">
            <div className="space-y-5">
              <span className="inline-block px-4 py-1.5 rounded-full bg-white border border-neutral-200 text-xs font-semibold text-[#0B3025] shadow-2xs">
                Who We Are
              </span>

              <h2
                id="who-are-we-heading"
                className="font-heading text-3xl sm:text-4xl font-bold text-[#0B3025] tracking-tight leading-[1.15]"
              >
                {t("whoAreWeTitle")}
              </h2>

              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-neutral-200/80 shadow-sm bg-white group">
                <Image
                  src="/images/swadeep-field-work.jpeg"
                  alt="Swadeep Shikshan Vikas Sanstha Field Work"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  quality={95}
                />
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-neutral-200 text-xs font-semibold text-[#0B3025]">
                <AwardMedalIcon className="w-4 h-4 text-[#F47B2A] shrink-0" />
                <span>{`Award: ${SITE_CONFIG.award}`}</span>
              </div>
              <span className="text-xs font-medium text-[#64716A]">
                Bhavnagar, Gujarat • Est. 2005
              </span>
            </div>
          </div>

          {/* Right Clean Editorial Copy */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-5 py-2 lg:pl-4">
            <p className="font-heading text-xl sm:text-2xl font-semibold text-[#0B3025] leading-snug">
              {SITE_CONFIG.tagline}
            </p>

            <div className="space-y-4 font-body text-[#4B5550] text-sm sm:text-base leading-relaxed">
              <p>{SITE_CONFIG.whoAreWe1}</p>
              <p>{SITE_CONFIG.whoAreWe2}</p>
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white bg-[#073B28] hover:bg-[#0B3025] transition-all duration-200 shadow-sm hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F47B2A]"
              >
                <span>{t("readMore")}</span>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
