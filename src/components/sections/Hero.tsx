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

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + HERO_IMAGES.length) % HERO_IMAGES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative bg-[#073B28] text-white pt-28 pb-10 sm:pt-32 sm:pb-14 lg:pt-36 lg:pb-16 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Subtle ambient warmth in top-right corner */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(244,123,42,0.09),_transparent_55%)] pointer-events-none"
        aria-hidden="true"
      />

      <div className="container-wide max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="rounded-3xl border border-white/12 p-5 sm:p-8 lg:p-10 space-y-6 sm:space-y-8 bg-gradient-to-b from-white/[0.03] to-transparent shadow-2xl">
          {/* Top Editorial Row: Large Heading Left + Supporting Copy & CTA Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start lg:items-center">
            {/* Left: Large Editorial Typography */}
            <div className="lg:col-span-7 space-y-2.5">
              <span className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#F47B2A]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F47B2A]" />
                <span>{t("heroEyebrow")} • SINCE 2005</span>
              </span>
              <h1
                id="hero-heading"
                className="font-heading text-3xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight leading-[1.08] text-white"
              >
                Swadeep Shikshan
                <br className="hidden sm:block" /> Vikas Sanstha
              </h1>
            </div>

            {/* Right: Concise Supporting Statement + Bright Pill CTA */}
            <div className="lg:col-span-5 space-y-4">
              <p className="font-body text-sm sm:text-[15px] text-white/85 leading-relaxed max-w-md">
                Empowering disadvantaged communities across Gujarat through Education, Healthcare, Livelihood, Rural Infrastructure, and Disaster Relief.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/donate"
                  className="group inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-[#F47B2A] hover:bg-[#e56d1f] text-white font-bold text-sm shadow-lg shadow-black/25 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <span>{t("donateNow")}</span>
                  <span className="w-8 h-8 rounded-full bg-[#073B28] text-white flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </span>
                </Link>

                <Link
                  href="/programs"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-white/25 hover:border-white/55 hover:bg-white/10 text-xs sm:text-sm font-semibold text-white/95 transition-all duration-200"
                >
                  <span>{t("exploreOurWork")}</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Large Rounded Photography Container */}
          <div className="group/photo relative w-full h-[360px] sm:h-[450px] lg:h-[520px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-white/15 bg-[#052B1D]">
            {HERO_IMAGES.map((img, idx) => {
              const isActive = idx === currentSlide;
              return (
                <div
                  key={img.src}
                  className={cn(
                    "absolute inset-0 transform-gpu transition-all duration-700 ease-in-out motion-reduce:transition-none",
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
                    className="object-cover object-[center_18%]"
                  />
                </div>
              );
            })}

            {/* Subtle Prev / Next Arrows (appear cleanly on hover on desktop) */}
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/35 hover:bg-black/60 backdrop-blur-md border border-white/20 items-center justify-center text-white opacity-0 group-hover/photo:opacity-100 transition-all duration-200"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/35 hover:bg-black/60 backdrop-blur-md border border-white/20 items-center justify-center text-white opacity-0 group-hover/photo:opacity-100 transition-all duration-200"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Slide Indicator Dots & Pause Control */}
            <div className="absolute bottom-4 right-4 sm:bottom-5 sm:right-5 z-20 flex items-center space-x-2 bg-black/45 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 shadow-lg">
              {HERO_IMAGES.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentSlide(idx)}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F47B2A]",
                    idx === currentSlide
                      ? "w-5 bg-[#F47B2A]"
                      : "w-2 bg-white/55 hover:bg-white/95"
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
