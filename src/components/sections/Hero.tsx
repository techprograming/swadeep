"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import {
  BookOpenIcon,
  HeartPulseIcon,
  UsersGroupIcon,
  AwardMedalIcon,
} from "@/components/ui/Icons";

// Real Grassroots Photographs from Swadeep's field interventions (from img folder)
const HERO_BACKGROUND_IMAGES = [
  {
    src: "/img/466662985_9406865389340993_2185090257753639784_n.jpg",
    alt: "Swadeep community mobilization and social development in rural Gujarat",
    caption: "Grassroots Community Mobilization",
  },
  {
    src: "/img/466678542_9406865382674327_1595720136936869927_n.jpg",
    alt: "Swadeep educational empowerment and children's classroom initiative",
    caption: "Children's Improved Education & Life Skills",
  },
  {
    src: "/img/475792725_1034820738680952_9169000876501581246_n.jpg",
    alt: "Swadeep health and community welfare program in Bhavnagar district",
    caption: "Health Awareness & Medical Camps",
  },
  {
    src: "/img/476239017_1038367758326250_9107735841149966113_n.jpg",
    alt: "Swadeep women empowerment and livelihood self-reliance program",
    caption: "Livelihood & Women Self-Reliance",
  },
] as const;

export default function Hero() {
  const { t } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Autoplay timer: advances slide every 5 seconds
  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % HERO_BACKGROUND_IMAGES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative bg-gradient-to-br from-[#071F17] via-[#0B3025] to-[#123D2F] text-white overflow-hidden pt-28 pb-14 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="container-wide section-padding relative z-10 w-full max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Badge, Heading, Action Buttons & Compact Program Links */}
          <div className="lg:col-span-6 text-left space-y-6">
            {/* Top Introductory Badge */}
            <div className="inline-flex items-center space-x-2 bg-white/10 px-4 py-1.5 rounded-full border border-white/15 text-xs sm:text-sm font-medium text-white">
              <span className="w-2 h-2 rounded-full bg-[#F47B2A] shrink-0" />
              <span>{"Non-profit organization in Bhavnagar, Gujarat"}</span>
            </div>

            {/* Eyebrow & Main Headings */}
            <div className="space-y-1.5">
              <span className="block font-heading text-xs sm:text-sm lg:text-base text-[#F47B2A] font-bold uppercase tracking-wider">
                {t("heroEyebrow")}
              </span>
              <h1
                id="hero-heading"
                className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-[1.15] text-white"
              >
                Swadeep Shikshan Vikas Sanstha
              </h1>
            </div>

            {/* Two Action Buttons */}
            <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
              {/* Primary Button: Explore Our Work */}
              <Link
                href="/programs"
                className="inline-flex items-center justify-center px-7 sm:px-8 py-3.5 sm:py-4 rounded-full text-sm sm:text-base font-bold text-white bg-gradient-to-r from-[#F47B2A] to-[#E06A1B] hover:from-[#E06A1B] hover:to-[#C8590F] shadow-lg shadow-[#F47B2A]/30 hover:shadow-[#F47B2A]/50 hover:-translate-y-0.5 active:translate-y-0 active:scale-98 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F47B2A]"
              >
                <span>{t("exploreOurWork")}</span>
                <svg
                  className="w-5 h-5 ml-2"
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

              {/* Secondary Button: Donate Now */}
              <Link
                href="/donate"
                className="inline-flex items-center justify-center px-7 sm:px-8 py-3.5 sm:py-4 rounded-full text-sm sm:text-base font-bold text-white bg-white/10 hover:bg-white/20 border border-white/30 hover:border-white shadow-sm hover:-translate-y-0.5 active:translate-y-0 active:scale-98 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>{t("donateNow")}</span>
              </Link>
            </div>

            {/* Compact Impact Highlights & Award Strip */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <Link
                href="/programs/education"
                className="group/item flex items-center gap-2.5 p-2.5 rounded-2xl bg-white/[0.07] hover:bg-white/15 border border-white/10 hover:border-white/25 transition-all"
              >
                <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center shrink-0 group-hover/item:bg-[#F47B2A] transition-colors">
                  <BookOpenIcon className="w-4 h-4 text-white" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white group-hover/item:text-[#F47B2A] transition-colors truncate">
                    Education
                  </div>
                  <div className="text-[11px] text-white/75 truncate">
                    {t("heroEduStats")}
                  </div>
                </div>
              </Link>

              <Link
                href="/programs/health"
                className="group/item flex items-center gap-2.5 p-2.5 rounded-2xl bg-white/[0.07] hover:bg-white/15 border border-white/10 hover:border-white/25 transition-all"
              >
                <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center shrink-0 group-hover/item:bg-[#F47B2A] transition-colors">
                  <HeartPulseIcon className="w-4 h-4 text-white" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white group-hover/item:text-[#F47B2A] transition-colors truncate">
                    Health
                  </div>
                  <div className="text-[11px] text-white/75 truncate">
                    {t("heroHealthStats")}
                  </div>
                </div>
              </Link>

              <Link
                href="/programs/livelihood"
                className="group/item flex items-center gap-2.5 p-2.5 rounded-2xl bg-white/[0.07] hover:bg-white/15 border border-white/10 hover:border-white/25 transition-all"
              >
                <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center shrink-0 group-hover/item:bg-[#F47B2A] transition-colors">
                  <UsersGroupIcon className="w-4 h-4 text-white" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white group-hover/item:text-[#F47B2A] transition-colors truncate">
                    Livelihood
                  </div>
                  <div className="text-[11px] text-white/75 truncate">
                    {t("heroLivelihoodStats")}
                  </div>
                </div>
              </Link>
            </div>

            <div className="inline-flex items-center space-x-2.5 bg-white/10 px-3.5 py-2 rounded-xl border border-white/15 text-xs">
              <AwardMedalIcon className="w-4 h-4 text-[#F47B2A] shrink-0" />
              <span className="font-semibold text-white/90">
                CSR Conclave 2019 Award • Established 2005
              </span>
            </div>
          </div>

          {/* Right Column: Crisp Unobstructed Photo Carousel */}
          <div className="lg:col-span-6 space-y-3">
            <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full rounded-3xl overflow-hidden shadow-2xl border border-white/15 bg-[#071F17]">
              {HERO_BACKGROUND_IMAGES.map((img, idx) => {
                const isActive = idx === currentSlide;
                return (
                  <div
                    key={img.src}
                    className={cn(
                      "absolute inset-0 transform-gpu transition-all duration-700 ease-in-out",
                      isActive
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-105 pointer-events-none"
                    )}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      priority={idx === 0}
                      quality={100}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-center"
                    />
                  </div>
                );
              })}
            </div>

            {/* Slide Indicator Dots & Pause Button neatly below the photo */}
            <div className="flex items-center justify-center">
              <div className="flex items-center space-x-2 bg-black/35 px-3.5 py-1.5 rounded-full border border-white/15">
                {HERO_BACKGROUND_IMAGES.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrentSlide(idx)}
                    className={cn(
                      "h-2 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F47B2A]",
                      idx === currentSlide
                        ? "w-6 bg-[#F47B2A]"
                        : "w-2 bg-white/50 hover:bg-white/90"
                    )}
                    aria-label={`Go to slide ${idx + 1}`}
                    aria-current={idx === currentSlide ? "true" : undefined}
                  />
                ))}

                <button
                  type="button"
                  onClick={() => setIsPaused(!isPaused)}
                  className="ml-1.5 p-1 text-white/80 hover:text-white transition-colors"
                  aria-label={isPaused ? "Play background slideshow" : "Pause background slideshow"}
                  title={isPaused ? "Play" : "Pause"}
                >
                  {isPaused ? (
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  ) : (
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
