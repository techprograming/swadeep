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
    tag: "Education & Child Welfare",
    caption: "Empowering rural and coastal children with joyful learning",
  },
  {
    src: "/images/hero/hero-2.jpg",
    alt: "Coastal fishermen livelihood support by Swadeep",
    tag: "Sagarbandhu Livelihood",
    caption: "Strengthening coastal fishing communities across Gujarat",
  },
  {
    src: "/images/hero/hero-3.jpg",
    alt: "Joyful schoolgirl on playground swing developed by Swadeep",
    tag: "Rural Infrastructure",
    caption: "Building child-friendly schools, playgrounds & safe spaces",
  },
  {
    src: "/images/hero/hero-4.jpg",
    alt: "Swadeep Shikshan Vikas Sanstha receiving CSR Conclave Award",
    tag: "CSR Conclave 2019 Award",
    caption: "Recognized for high-impact grassroots partnerships",
  },
] as const;

const HERO_HIGHLIGHTS = [
  { value: "20+ Years", label: "Grassroots Service Since 2005" },
  { value: "200+ Villages", label: "Across Gujarat & Dadra Nagar Haveli" },
  { value: "60,000+", label: "Children & Families Empowered" },
  { value: "80G & FCRA", label: "Registered & Transparent NGO" },
] as const;

export default function Hero() {
  const { t } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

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

  const activePhoto = HERO_IMAGES[currentSlide];

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative bg-gradient-to-br from-[#062E1F] via-[#073B28] to-[#0A4932] text-white pt-28 pb-10 sm:pt-32 sm:pb-14 lg:pt-36 lg:pb-16 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Subtle architectural dot pattern + ambient warmth */}
      <div
        className="absolute inset-0 opacity-[0.045] pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage: "radial-gradient(circle at 20px 20px, white 1.5px, transparent 0)",
          backgroundSize: "36px 36px",
        }}
      />
      <div
        className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#F47B2A]/15 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-1/4 w-[360px] h-[360px] rounded-full bg-emerald-400/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="container-wide max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="rounded-3xl border border-white/15 p-5 sm:p-8 lg:p-10 space-y-6 sm:space-y-8 bg-white/[0.03] backdrop-blur-xs shadow-2xl">
          {/* Top Editorial Row: Large Heading Left + Supporting Copy & CTA Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start lg:items-center">
            {/* Left: Large Editorial Typography */}
            <div
              className={cn(
                "lg:col-span-7 space-y-3 transition-all duration-700 ease-out motion-reduce:transition-none",
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              )}
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#F47B2A]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F47B2A] motion-safe:animate-pulse" />
                <span>{t("heroEyebrow")} • BHAVNAGAR, GUJARAT</span>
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
            <div
              className={cn(
                "lg:col-span-5 space-y-4 transition-all duration-700 delay-100 ease-out motion-reduce:transition-none",
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              )}
            >
              <p className="font-body text-sm sm:text-[15px] text-white/85 leading-relaxed max-w-md">
                Empowering disadvantaged communities across Gujarat through Education, Healthcare, Livelihood, Rural Infrastructure, and Disaster Relief.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/donate"
                  className="group inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-[#F47B2A] hover:bg-[#e56d1f] text-white font-bold text-sm shadow-lg shadow-[#F47B2A]/25 transition-all duration-200 hover:-translate-y-0.5"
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
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-white/25 hover:border-white/60 hover:bg-white/10 text-xs sm:text-sm font-semibold text-white/95 transition-all duration-200"
                >
                  <span>{t("exploreOurWork")}</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Large Rounded Photography Container with Ken Burns Motion & Slide Caption */}
          <div
            className={cn(
              "group/photo relative w-full h-[360px] sm:h-[450px] lg:h-[520px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-white/15 bg-[#052B1D] transition-all duration-700 delay-150 ease-out motion-reduce:transition-none",
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            )}
          >
            {HERO_IMAGES.map((img, idx) => {
              const isActive = idx === currentSlide;
              return (
                <div
                  key={img.src}
                  className={cn(
                    "absolute inset-0 transform-gpu transition-all duration-1000 ease-out motion-reduce:transition-none",
                    isActive
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-[1.06] pointer-events-none"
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

            {/* Subtle bottom gradient solely along bottom edge for caption/controls contrast */}
            <div
              className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/65 via-black/20 to-transparent pointer-events-none"
              aria-hidden="true"
            />

            {/* Dynamic Compact Slide Caption Pill (Bottom-Left) */}
            <div
              key={activePhoto.src}
              className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5 z-20 max-w-[68%] sm:max-w-md pointer-events-none"
            >
              <div className="inline-flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2.5 bg-black/45 backdrop-blur-md border border-white/20 rounded-2xl sm:rounded-full px-3.5 py-2 shadow-lg">
                <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#F47B2A] shrink-0">
                  {activePhoto.tag}
                </span>
                <span className="hidden sm:inline text-white/40">•</span>
                <span className="text-xs text-white/95 font-medium line-clamp-1">
                  {activePhoto.caption}
                </span>
              </div>
            </div>

            {/* Hover-Reveal Prev / Next Arrows */}
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/65 backdrop-blur-md border border-white/20 items-center justify-center text-white opacity-0 group-hover/photo:opacity-100 transition-all duration-200 hover:scale-105"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/65 backdrop-blur-md border border-white/20 items-center justify-center text-white opacity-0 group-hover/photo:opacity-100 transition-all duration-200 hover:scale-105"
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

          {/* Sleek Bottom Key Highlights Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-1">
            {HERO_HIGHLIGHTS.map((item) => (
              <div
                key={item.value}
                className="rounded-2xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 px-4 py-3.5 transition-colors"
              >
                <div className="font-heading text-lg sm:text-xl font-extrabold text-[#F47B2A] tracking-tight">
                  {item.value}
                </div>
                <div className="font-body text-xs text-white/80 mt-0.5 leading-snug">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
