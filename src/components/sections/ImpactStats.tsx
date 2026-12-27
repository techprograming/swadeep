"use client";

import React, { useState, useEffect, useRef } from "react";
import { ACHIEVEMENTS } from "@/lib/constants";
import { cn } from "@/lib/utils";

type CategoryKey = keyof typeof ACHIEVEMENTS;

function AnimatedStatNumber({
  value,
  shouldAnimate,
  triggerKey,
}: {
  value: string;
  shouldAnimate: boolean;
  triggerKey: string;
}) {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!shouldAnimate || prefersReduced) {
      setDisplay(value);
      return;
    }

    const match = value.match(/^([\d,]+)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }

    const rawDigits = match[1].replace(/,/g, "");
    const target = parseInt(rawDigits, 10);
    const suffix = match[2] || "";
    const usesIndianGrouping = /^\d{1,2}(,\d{2})*,\d{3}$/.test(match[1]);

    if (isNaN(target) || target === 0) {
      setDisplay(value);
      return;
    }

    const duration = 900;
    let startTime: number | null = null;
    let rafId = 0;

    const formatNumber = (n: number) => {
      if (!match[1].includes(",")) return String(n);
      return n.toLocaleString(usesIndianGrouping ? "en-IN" : "en-US");
    };

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      setDisplay(`${formatNumber(current)}${suffix}`);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    setDisplay(`0${suffix}`);
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value, shouldAnimate, triggerKey]);

  return <>{display}</>;
}

export default function ImpactStats() {
  const [activeTab, setActiveTab] = useState<CategoryKey>("education");
  const [isVisible, setIsVisible] = useState(false);
  const [cardsEntered, setCardsEntered] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    setCardsEntered(false);
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => setCardsEntered(true));
    });
    return () => cancelAnimationFrame(id);
  }, [isVisible, activeTab]);

  const categories: { key: CategoryKey; label: string }[] = [
    { key: "education", label: "Education" },
    { key: "health", label: "Health" },
    { key: "livelihood", label: "Livelihood" },
    { key: "infrastructure", label: "Rural Infrastructure" },
    { key: "disaster", label: "Disaster Management" },
  ];

  const currentCategory = ACHIEVEMENTS[activeTab];

  return (
    <section
      ref={sectionRef}
      aria-labelledby="impact-stats-heading"
      className="relative py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-br from-forest-dark via-forest to-forest-900 text-cream overflow-hidden border-y border-forest-800"
    >
      {/* Decorative ambient background glows */}
      <div
        className="absolute top-1/2 left-1/4 -translate-y-1/2 -translate-x-1/2 w-64 sm:w-96 h-64 sm:h-96 bg-forest-light/30 rounded-full blur-3xl pointer-events-none motion-safe:animate-pulse"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 right-1/4 -translate-y-1/2 translate-x-1/2 w-60 sm:w-80 h-60 sm:h-80 bg-saffron/10 rounded-full blur-3xl pointer-events-none motion-safe:animate-pulse"
        aria-hidden="true"
      />

      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage: `radial-gradient(circle at 20px 20px, white 2px, transparent 0)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="container-wide section-padding relative z-10 max-w-6xl mx-auto space-y-6 sm:space-y-10">
        {/* Section Header */}
        <div
          className={cn(
            "text-center max-w-2xl mx-auto space-y-2 sm:space-y-3 transition-all duration-700 ease-out motion-reduce:transition-none",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
        >
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3 py-1 sm:px-4 sm:py-1 rounded-full text-[10px] sm:text-xs font-bold tracking-wider uppercase text-saffron-light border border-white/15">
            <span>VERIFIED IMPACT</span>
          </div>

          <h2
            id="impact-stats-heading"
            className="font-heading text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight"
          >
            {"Our Achievements"}
          </h2>

          <p className="text-xs sm:text-base md:text-lg text-cream/80 max-w-xl mx-auto leading-relaxed">
            {"Verifiable grassroots impact across education, community health, coastal livelihoods, infrastructure, and relief."}
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="w-full overflow-x-auto scrollbar-none py-1 -mx-4 px-4 sm:mx-0 sm:px-0">
          <div
            className="flex sm:flex-wrap items-center justify-start sm:justify-center gap-1.5 sm:gap-2.5 min-w-max sm:min-w-0 mx-auto"
            role="tablist"
            aria-label="Achievement Categories"
          >
            {categories.map((cat) => (
              <button
                key={cat.key}
                id={`tab-${cat.key}`}
                role="tab"
                aria-controls="panel-achievements"
                aria-selected={activeTab === cat.key}
                onClick={() => setActiveTab(cat.key)}
                className={`whitespace-nowrap px-3 py-1.5 xs:px-3.5 xs:py-2 sm:px-5 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron shrink-0 ${
                  activeTab === cat.key
                    ? "bg-saffron text-white shadow-lg shadow-saffron/30 scale-105"
                    : "bg-white/10 text-cream/90 hover:bg-white/20 border border-white/15 hover:-translate-y-0.5"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Achievements Counter Grid */}
        <div
          id="panel-achievements"
          role="tabpanel"
          aria-labelledby={`tab-${activeTab}`}
          className="bg-white/5 backdrop-blur-md rounded-2xl sm:rounded-3xl p-3 xs:p-4 sm:p-7 md:p-8 lg:p-10 border border-white/15 shadow-2xl"
        >
          <div
            key={activeTab}
            className={cn(
              "text-center mb-4 xs:mb-5 sm:mb-8 transition-all duration-500 ease-out motion-reduce:transition-none",
              cardsEntered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
            )}
          >
            <h3 className="font-heading text-base xs:text-lg sm:text-2xl md:text-3xl font-extrabold text-saffron-light">
              {currentCategory.title}
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 xs:gap-2.5 sm:gap-3.5 lg:gap-4 xl:gap-5">
            {currentCategory.items.map((item, idx) => {
              const countLength = item.count.length;
              const isVeryLong = countLength >= 7;
              const isMedium = countLength >= 5;
              const isLastOddItem =
                idx === currentCategory.items.length - 1 &&
                currentCategory.items.length % 2 !== 0;

              return (
                <div
                  key={`${activeTab}-${idx}`}
                  style={{ transitionDelay: `${idx * 65}ms` }}
                  className={cn(
                    "bg-white/10 rounded-xl sm:rounded-2xl p-2.5 xs:p-3 sm:p-4 xl:p-5 text-center border border-white/10 hover:border-saffron/60 transition-all duration-500 ease-out motion-reduce:transition-none flex flex-col items-center justify-center min-w-0 overflow-hidden shadow-sm hover:-translate-y-1.5 hover:bg-white/[0.15] hover:shadow-xl min-h-[82px] xs:min-h-[92px] sm:min-h-[110px] xl:min-h-[120px]",
                    isLastOddItem ? "col-span-2 sm:col-span-1" : "col-span-1",
                    cardsEntered
                      ? "opacity-100 translate-y-0 scale-100"
                      : "opacity-0 translate-y-4 scale-95"
                  )}
                >
                  <div
                    className={cn(
                      "w-full font-heading font-black text-white tabular-nums tracking-tight leading-none text-center",
                      isVeryLong
                        ? "text-base xs:text-lg sm:text-2xl md:text-xl lg:text-2xl xl:text-3xl"
                        : isMedium
                        ? "text-lg xs:text-xl sm:text-3xl md:text-2xl lg:text-3xl xl:text-4xl"
                        : "text-xl xs:text-2xl sm:text-4xl md:text-3xl lg:text-4xl xl:text-5xl"
                    )}
                    title={item.count}
                  >
                    <AnimatedStatNumber
                      value={item.count}
                      shouldAnimate={isVisible}
                      triggerKey={activeTab}
                    />
                  </div>
                  <div className="w-full font-body text-[10.5px] xs:text-[11.5px] sm:text-sm text-cream/85 font-medium leading-snug line-clamp-2 mt-1 sm:mt-2 text-center break-words">
                    {item.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
