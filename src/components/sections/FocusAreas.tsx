"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FOCUS_AREAS } from "@/lib/constants";
import {
  BookOpenIcon,
  HeartPulseIcon,
  BriefcaseIcon,
  BuildingIcon,
  ShieldCheckIcon,
} from "@/components/ui/Icons";

export default function FocusAreas() {
  const getProgramIcon = (id: string) => {
    switch (id) {
      case "health":
        return <HeartPulseIcon className="w-5 h-5 text-[#174B38]" />;
      case "livelihood":
        return <BriefcaseIcon className="w-5 h-5 text-[#174B38]" />;
      case "infrastructure":
        return <BuildingIcon className="w-5 h-5 text-[#174B38]" />;
      case "disaster":
        return <ShieldCheckIcon className="w-5 h-5 text-[#174B38]" />;
      default:
        return <BookOpenIcon className="w-5 h-5 text-[#174B38]" />;
    }
  };

  const getNumberBadge = (id: string) => {
    switch (id) {
      case "health":
        return "02 • HEALTH";
      case "livelihood":
        return "03 • LIVELIHOOD";
      case "infrastructure":
        return "04 • INFRASTRUCTURE";
      case "disaster":
        return "05 • DISASTER RELIEF";
      default:
        return "01 • EDUCATION";
    }
  };

  return (
    <section
      id="focus-areas"
      className="section-padding py-20 lg:py-24 bg-cream border-b border-forest/10"
      aria-labelledby="what-we-do-heading"
    >
      <div className="container-wide max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center space-x-2 bg-forest-100 text-forest-dark px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <span>FIVE CORE PILLARS</span>
          </div>

          <h2
            id="what-we-do-heading"
            className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-forest-dark tracking-tight"
          >
            What We Do
          </h2>

          <p className="font-body text-charcoal/85 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Swadeep concentrates its grassroots interventions on five thematic areas of rural development across Gujarat.
          </p>
        </div>

        {/* Unified 5-Card Centered Grid (3 on top row, 2 centered on bottom row) */}
        <div className="flex flex-wrap justify-center gap-7">
          {FOCUS_AREAS.map((area) => (
            <div
              key={area.id}
              className="w-full md:w-[calc(50%-0.875rem)] lg:w-[calc(33.333%-1.167rem)] group bg-white rounded-3xl overflow-hidden shadow-xs hover:shadow-xl border border-forest/10 hover:border-forest/25 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
            >
              <div>
                {/* Card Image */}
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-forest-900">
                  <Image
                    src={area.image}
                    alt={area.title}
                    fill
                    quality={100}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B3025]/85 via-[#0B3025]/20 to-transparent" />

                  {/* Top Badge */}
                  <div className="absolute top-3.5 left-3.5 z-10">
                    <span className="inline-block bg-[#0B3025]/85 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-white/20 shadow-xs">
                      {getNumberBadge(area.id)}
                    </span>
                  </div>

                  {/* Bottom Stat Pill */}
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 z-10">
                    <span className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-sm text-[#0B3025] text-[11px] font-bold px-3 py-1 rounded-full shadow-sm max-w-full truncate">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F47B2A] shrink-0" />
                      <span className="truncate">{area.stats}</span>
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#174B38]/10 flex items-center justify-center shrink-0 mt-0.5">
                      {getProgramIcon(area.id)}
                    </div>
                    <h3 className="font-heading font-extrabold text-xl text-[#0B3025] group-hover:text-[#174B38] transition-colors leading-snug">
                      {area.title}
                    </h3>
                  </div>

                  <p className="font-body text-sm text-charcoal/80 leading-relaxed line-clamp-3">
                    {area.description}
                  </p>
                </div>
              </div>

              {/* Card Footer Action */}
              <div className="px-6 pb-6 pt-3 border-t border-forest/10">
                <Link
                  href={`/programs/${area.id}`}
                  className="w-full inline-flex items-center justify-between text-sm font-bold text-[#0B3025] group-hover:text-[#F47B2A] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F47B2A] rounded-lg py-1"
                >
                  <span>Explore Program</span>
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-cream group-hover:bg-[#F47B2A] group-hover:text-white transition-all duration-200 text-base">
                    →
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom All Programs Callout */}
        <div className="mt-12 text-center">
          <Link
            href="/programs"
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-bold text-white bg-forest hover:bg-forest-light shadow-md hover:shadow-lg transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest"
          >
            <span>Explore All Five Core Programs</span>
            <svg
              className="w-4 h-4 ml-2"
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
    </section>
  );
}
