"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

const HERO_IMAGES = [
  {
    src: "/images/hero/hero-1.jpg",
    alt: "Children in coastal Gujarat supported by Swadeep Shikshan Vikas Sanstha",
  },
  {
    src: "/images/hero/hero-2.jpg",
    alt: "Coastal fishermen livelihood support by Swadeep",
  },
  {
    src: "/images/hero/hero-3.jpg",
    alt: "Joyful schoolgirl on playground swing developed by Swadeep",
  },
  {
    src: "/images/hero/hero-4.jpg",
    alt: "Swadeep Shikshan Vikas Sanstha receiving CSR Conclave Award",
  },
] as const;

export default function Hero() {
  const { t } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative bg-[#073B28] text-white pt-28 pb-10 sm:pt-32 sm:pb-12 lg:pt-36 lg:pb-14 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="container-wide max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Subtle inner architectural frame matching reference */}
        <div className="rounded-3xl border border-white/10 p-5 sm:p-8 lg:p-10 space-y-7 sm:space-y-9 bg-gradient-to-b from-white/[0.02] to-transparent">
          {/* Top Editorial Row: Large Heading Left + Supporting Copy & CTA Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start lg:items-end">
            {/* Left: Large Editorial Typography */}
            <div className="lg:col-span-7 space-y-2">
              <span className="block text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#F47B2A]">
                {t("heroEyebrow")} • SINCE 2005
              </span>
              <h1
                id="hero-heading"
                className="font-heading text-3xl sm:text-5xl lg:text-[3.35rem] font-semibold sm:font-bold tracking-tight leading-[1.08] text-white"
              >
                Swadeep Shikshan
                <br className="hidden sm:block" /> Vikas Sanstha
              </h1>
            </div>

            {/* Right: Concise Supporting Statement + Bright Pill CTA */}
            <div className="lg:col-span-5 space-y-4 lg:pb-1">
              <p className="font-body text-sm sm:text-[15px] text-white/85 leading-relaxed max-w-md">
                Empowering disadvantaged communities across Gujarat through Education, Healthcare, Livelihood, Rural Infrastructure, and Disaster Relief.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/donate"
                  className="group inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-[#F47B2A] hover:bg-[#e56d1f] text-white font-bold text-sm shadow-lg shadow-black/20 transition-all hover:-translate-y-0.5"
                >
                  <span>{t("donateNow")}</span>
                  <span className="w-8 h-8 rounded-full bg-[#073B28] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </span>
                </Link>

                <Link
                  href="/programs"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-white/25 hover:border-white/50 hover:bg-white/10 text-xs sm:text-sm font-semibold text-white/95 transition-all"
                >
                  <span>{t("exploreOurWork")}</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Large Rounded Photography Container + Floating Stats Card */}
          <div className="relative w-full h-[390px] sm:h-[440px] lg:h-[500px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-white/15 bg-[#052B1D]">
            {HERO_IMAGES.map((img, idx) => {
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
                    sizes="(max-width: 768px) 100vw, 1280px"
                    className="object-cover object-[center_25%]"
                  />
                </div>
              );
            })}

            {/* Subtle bottom-left scrim strictly behind the floating stats card */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none"
              aria-hidden="true"
            />

            {/* Floating Translucent Statistics Card (Bottom-Left) */}
            <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:bottom-6 sm:left-6 z-20 sm:w-[340px] rounded-2xl bg-black/45 backdrop-blur-md border border-white/20 p-4 sm:p-5 text-white shadow-xl">
              <div className="text-[11px] sm:text-xs font-medium text-white/80">
                Grassroots Impact Since 2005
              </div>
              <div className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-white mt-0.5">
                60,000+ Children
              </div>

              {/* Accent Progress Bar */}
              <div className="mt-3 h-1.5 w-full rounded-full bg-white/20 overflow-hidden">
                <div className="h-full w-[86%] rounded-full bg-[#F47B2A]" />
              </div>

              <div className="mt-2.5 flex items-center justify-between text-xs font-semibold text-white/95">
                <span>200+ Villages Covered</span>
                <span>10+ Districts</span>
              </div>
              <p className="mt-1 text-[11px] text-white/75 leading-snug">
                Education, Health, Livelihood &amp; Rural Infrastructure.
              </p>
            </div>

            {/* Slide Indicator Dots & Pause Control (Bottom-Right on Desktop) */}
            <div className="hidden sm:flex absolute bottom-6 right-6 z-20 items-center space-x-2 bg-black/40 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20">
              {HERO_IMAGES.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentSlide(idx)}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F47B2A]",
                    idx === currentSlide
                      ? "w-5 bg-[#F47B2A]"
                      : "w-2 bg-white/50 hover:bg-white/90"
                  )}
                  aria-label={`Go to slide ${idx + 1}`}
                  aria-current={idx === currentSlide ? "true" : undefined}
                />
              ))}

              <button
                type="button"
                onClick={() => setIsPaused(!isPaused)}
                className="ml-1 p-0.5 text-white/80 hover:text-white transition-colors"
                aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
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
    </section>
  );
}
