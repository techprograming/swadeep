"use client";

import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { PROGRAMS_DATA } from "@/lib/programsData";
import { GALLERY_ITEMS } from "@/lib/galleryData";
import { useLanguage } from "@/context/LanguageContext";
import { CheckCircleIcon, ShieldCheckIcon } from "@/components/ui/Icons";

interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  location: string;
  type: "leadership" | "swadeep";
  badge: string;
  summary: string;
  image?: string;
}

const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: "kutch-2001",
    year: "2001",
    title: "Kutch earthquake",
    location: "Kutch, Gujarat",
    type: "leadership",
    badge: "Leadership Experience",
    summary:
      "Director and senior team members actively served affected families during the devastating 2001 Kutch earthquake.",
  },
  {
    id: "tsunami-2004",
    year: "2004",
    title: "Nagapattanam Tsunami",
    location: "Nagapattinam, Tamil Nadu",
    type: "leadership",
    badge: "Leadership Experience",
    summary:
      "Senior team members participated in coastal emergency response and community rehabilitation following the 2004 Indian Ocean tsunami.",
  },
  {
    id: "kashmir-2005",
    year: "2005",
    title: "Kashmir earthquake",
    location: "Jammu & Kashmir",
    type: "leadership",
    badge: "Leadership Experience",
    summary:
      "Director and senior team members contributed field relief support during the 2005 Kashmir earthquake.",
  },
  {
    id: "surat-2006",
    year: "2006",
    title: "Surat & Navsari flood",
    location: "Surat & Navsari, Gujarat",
    type: "swadeep",
    badge: "Swadeep & Team",
    summary:
      "Emergency response and community support across flood-affected areas in Surat and Navsari districts.",
  },
  {
    id: "koshi-2008",
    year: "2008",
    title: "Koshi flood, Bihar",
    location: "Koshi Region, Bihar",
    type: "leadership",
    badge: "Leadership Experience",
    summary:
      "Senior team members extended relief coordination and support to displaced families during the 2008 Koshi floods.",
  },
  {
    id: "covid-2020",
    year: "2020",
    title: "COVID-19 Pandemic",
    location: "5 Districts of Gujarat & UT Dadra Nagar Haveli",
    type: "swadeep",
    badge: "Swadeep Field Operation",
    summary:
      "Mask distribution, educational kit support with Sesame Workshop India, ration kits, awareness drives, and mental health workshops.",
    image: "/images/safety.jpg",
  },
  {
    id: "tauktae-2021",
    year: "2021",
    title: "Tauktae cyclone",
    location: "Rajula & Jafrabad, Amreli District, Gujarat",
    type: "swadeep",
    badge: "Swadeep Field Operation",
    summary:
      "Emergency ration kits, solar lights, tarpaulins, kitchen kits, and coastal livelihood restoration across severely affected villages.",
    image: "/img/Disater/IMG20210527160205.jpg",
  },
];

/* ─── Subtle Count-Up Metric Display ─── */
function AnimatedMetric({ value }: { value: string }) {
  const [display, setDisplay] = useState(value);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const numericMatch = value.match(/^([\d,]+)(\+?)$/);
    if (!numericMatch) return;

    const rawDigits = numericMatch[1].replace(/,/g, "");
    const target = parseInt(rawDigits, 10);
    const suffix = numericMatch[2] || "";
    const usesIndianGrouping = value.includes("1,00,000");

    const formatNum = (n: number) => {
      if (usesIndianGrouping) {
        return n.toLocaleString("en-IN") + suffix;
      }
      return n.toLocaleString("en-US") + suffix;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 900;
          const start = performance.now();
          const step = (now: number) => {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(target * eased);
            setDisplay(progress >= 1 ? value : formatNum(current));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="font-heading text-3xl sm:text-4xl font-black text-[#F47B2A] tracking-tight">
      {display}
    </div>
  );
}

export default function DisasterManagementPage() {
  const { t } = useLanguage();
  const program = PROGRAMS_DATA.disaster;

  const [timelineFilter, setTimelineFilter] = useState<"all" | "swadeep" | "leadership">("all");
  const [selectedEventId, setSelectedEventId] = useState<string>("tauktae-2021");
  const [galleryLimit, setGalleryLimit] = useState<number>(8);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const reliefPhotos = useMemo(() => {
    const base = [
      {
        src: "/images/programs/disaster-1.jpg",
        alt: "Swadeep Disaster Management Relief Work",
        caption: "Emergency Field Relief & Community Support",
      },
      {
        src: "/images/programs/disaster-2.jpg",
        alt: "Swadeep Community Relief Distribution",
        caption: "Essential Ration & Kit Distribution",
      },
      {
        src: "/images/safety.jpg",
        alt: "COVID-19 Awareness and Mask Distribution",
        caption: "COVID-19 Awareness & Mask Distribution Session",
      },
    ];
    const fromGallery = GALLERY_ITEMS.filter((item) => item.category === "Relief").map((item) => ({
      src: item.image,
      alt: `${item.title} — ${item.location}`,
      caption: item.description || item.title,
    }));

    const seen = new Set<string>();
    return [...base, ...fromGallery].filter((p) => {
      if (seen.has(p.src)) return false;
      seen.add(p.src);
      return true;
    });
  }, []);

  const visiblePhotos = reliefPhotos.slice(0, galleryLimit);

  const filteredTimeline = useMemo(() => {
    if (timelineFilter === "all") return TIMELINE_EVENTS;
    return TIMELINE_EVENTS.filter((e) => e.type === timelineFilter);
  }, [timelineFilter]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const nextPhoto = useCallback(() => {
    setLightboxIndex((idx) => (idx === null ? null : (idx + 1) % reliefPhotos.length));
  }, [reliefPhotos.length]);

  const prevPhoto = useCallback(() => {
    setLightboxIndex((idx) =>
      idx === null ? null : (idx - 1 + reliefPhotos.length) % reliefPhotos.length
    );
  }, [reliefPhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowRight") nextPhoto();
      else if (e.key === "ArrowLeft") prevPhoto();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, nextPhoto, prevPhoto]);

  return (
    <main id="main-content" className="pt-24 sm:pt-28 pb-20 bg-[#F8F7F2] min-h-screen">
      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 1: FULL-WIDTH HERO
      ═══════════════════════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="disaster-hero-heading"
        className="relative bg-[#0B3025] text-white py-16 sm:py-24 overflow-hidden"
      >
        <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
          <Image
            src="/img/Disater/IMG20210527160205.jpg"
            alt="Disaster Management and Relief Operations by Swadeep"
            fill
            priority
            quality={95}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div
          className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-r from-[#0B3025]/90 via-[#0B3025]/75 to-[#0B3025]/60"
          aria-hidden="true"
        />

        <div className="container-wide section-padding relative z-10 max-w-6xl mx-auto space-y-6">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs sm:text-sm text-white/75">
            <Link href="/" className="hover:text-white transition-colors">
              {t("navHome")}
            </Link>
            <span>/</span>
            <Link href="/programs" className="hover:text-white transition-colors">
              {t("navWhatWeDo")}
            </Link>
            <span>/</span>
            <span className="text-[#F47B2A] font-semibold">{program.title}</span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 border border-white/20 text-[#F47B2A]">
              <ShieldCheckIcon size={14} />
              <span>{program.eyebrow}</span>
            </span>

            <h1
              id="disaster-hero-heading"
              className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight"
            >
              {program.title}
            </h1>

            <p className="font-body text-base sm:text-lg text-white/90 leading-relaxed">
              {program.summary}
            </p>
          </div>
        </div>
      </section>

      <div className="container-wide section-padding max-w-6xl mx-auto py-12 sm:py-16 space-y-16">
        {/* ═══════════════════════════════════════════════════════════════════════
            SECTION 2: IMPACT STATISTICS DASHBOARD
        ═══════════════════════════════════════════════════════════════════════ */}
        <section aria-labelledby="disaster-stats-heading" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A]">
                KEY RELIEF METRICS
              </span>
              <h2
                id="disaster-stats-heading"
                className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025] mt-1"
              >
                Emergency Response Snapshot
              </h2>
            </div>
            <p className="text-xs text-[#64716A] font-medium">
              Reporting Scope: {program.targetGroupsAndScope.reportingPeriod}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {program.statsBanner.map((stat, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-[#DCE7DF] shadow-xs hover:shadow-md transition-shadow space-y-1.5"
              >
                <AnimatedMetric value={stat.value} />
                <p className="font-heading text-sm font-bold text-[#0B3025]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            SECTION 3: INTERACTIVE CHRONOLOGICAL DISASTER RESPONSE TIMELINE
        ═══════════════════════════════════════════════════════════════════════ */}
        <section
          aria-labelledby="disaster-timeline-heading"
          className="bg-white rounded-3xl p-6 sm:p-10 border border-[#DCE7DF] shadow-xs space-y-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#DCE7DF] pb-6">
            <div className="max-w-2xl space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A]">
                DISASTER RESPONSE TIMELINE (2001 – 2021)
              </span>
              <h2
                id="disaster-timeline-heading"
                className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025]"
              >
                Field Experience Across Major Calamities
              </h2>
              <p className="font-body text-sm sm:text-base text-[#202B26]/85 leading-relaxed">
                Director and Senior team members of Swadeep are having great experience of work in following disasters:
              </p>
            </div>

            {/* Interactive Timeline Filter */}
            <div
              role="group"
              aria-label="Filter timeline events"
              className="flex flex-wrap items-center gap-2 shrink-0"
            >
              {[
                { key: "all", label: "All Events (7)" },
                { key: "swadeep", label: "Swadeep Operations" },
                { key: "leadership", label: "Leadership Track Record" },
              ].map((btn) => (
                <button
                  key={btn.key}
                  type="button"
                  onClick={() => setTimelineFilter(btn.key as "all" | "swadeep" | "leadership")}
                  aria-pressed={timelineFilter === btn.key}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                    timelineFilter === btn.key
                      ? "bg-[#0B3025] text-white"
                      : "bg-[#F8F7F2] text-[#202B26] hover:bg-[#DCE7DF]/60 border border-[#DCE7DF]"
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          {/* Vertical Chronological Timeline */}
          <div className="relative pl-6 sm:pl-8 border-l-2 border-[#DCE7DF] space-y-6">
            {filteredTimeline.map((event) => {
              const isSelected = selectedEventId === event.id;
              return (
                <div key={event.id} className="relative">
                  {/* Timeline Node */}
                  <span
                    className={`absolute -left-[31px] sm:-left-[39px] top-4 w-4 h-4 rounded-full border-2 border-white shadow-xs transition-colors ${
                      event.type === "swadeep" ? "bg-[#F47B2A]" : "bg-[#174B38]"
                    }`}
                    aria-hidden="true"
                  />

                  <button
                    type="button"
                    onClick={() => setSelectedEventId(event.id)}
                    aria-expanded={isSelected}
                    className={`w-full text-left rounded-2xl p-5 border transition-all ${
                      isSelected
                        ? "bg-[#0B3025] text-white border-[#0B3025] shadow-md"
                        : "bg-[#F8F7F2]/70 hover:bg-white text-[#202B26] border-[#DCE7DF]"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-bold ${
                            isSelected
                              ? "bg-[#F47B2A] text-white"
                              : "bg-[#0B3025] text-white"
                          }`}
                        >
                          {event.year}
                        </span>
                        <h3
                          className={`font-heading text-base sm:text-lg font-bold ${
                            isSelected ? "text-white" : "text-[#0B3025]"
                          }`}
                        >
                          {event.title}
                        </h3>
                      </div>

                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                          isSelected
                            ? "bg-white/15 text-white"
                            : event.type === "swadeep"
                            ? "bg-amber-50 text-[#F47B2A] border border-amber-200"
                            : "bg-white text-[#174B38] border border-[#DCE7DF]"
                        }`}
                      >
                        {event.badge}
                      </span>
                    </div>

                    <p
                      className={`text-xs font-medium mt-1.5 ${
                        isSelected ? "text-white/75" : "text-[#64716A]"
                      }`}
                    >
                      {event.location}
                    </p>

                    {isSelected && (
                      <div className="mt-4 pt-4 border-t border-white/15 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                        <p
                          className={`text-sm leading-relaxed ${
                            event.image ? "md:col-span-8" : "md:col-span-12"
                          } text-white/90`}
                        >
                          {event.summary}
                        </p>
                        {event.image && (
                          <div className="md:col-span-4 relative aspect-[16/10] rounded-xl overflow-hidden border border-white/15">
                            <Image
                              src={event.image}
                              alt={event.title}
                              fill
                              sizes="300px"
                              className="object-cover"
                            />
                          </div>
                        )}
                      </div>
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          <p className="font-body text-sm sm:text-base text-[#202B26]/85 leading-relaxed bg-[#F8F7F2] p-5 rounded-2xl border border-[#DCE7DF]">
            Apart from this, Swadeep has been actively working in the underserviced areas during latest calamities Gujarat and U/T Dadra Nagar Haveli has faced in last some years. These activities were performed with the support of some social groups and individuals. The major highlights of work are as below:
          </p>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            SECTION 4: RELIEF AND REHABILITATION PROJECTS (TWO-COLUMN STORIES)
        ═══════════════════════════════════════════════════════════════════════ */}
        <section aria-labelledby="relief-projects-heading" className="space-y-8">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A]">
              RELIEF &amp; REHABILITATION
            </span>
            <h2
              id="relief-projects-heading"
              className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025]"
            >
              Major Relief Operations
            </h2>
          </div>

          {/* Project 1: COVID-19 Relief Operations */}
          <article className="bg-white rounded-3xl overflow-hidden border border-[#DCE7DF] shadow-xs grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-[#0B3025]">
              <Image
                src="/images/safety.jpg"
                alt="COVID-19 Awareness and Mask Distribution by Swadeep"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-10 space-y-5 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#0B3025] text-white text-xs font-bold">
                  2020
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A]">
                  PANDEMIC RESPONSE
                </span>
              </div>

              <h3 className="font-heading text-2xl font-extrabold text-[#0B3025]">
                COVID-19
              </h3>

              <p className="font-body text-sm sm:text-base text-[#64716A] leading-relaxed">
                {program.approachAndActivities.activities[1].desc}
              </p>

              <ul className="space-y-2.5 text-sm text-[#202B26]">
                <li className="flex items-start gap-2.5">
                  <CheckCircleIcon size={16} className="text-[#174B38] shrink-0 mt-1" />
                  <span>32,000 masks distributed in 5 district of Gujarat and U/T Dadra Nagar Haveli</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircleIcon size={16} className="text-[#174B38] shrink-0 mt-1" />
                  <span>6000 educational kits were distributed by collaboration with Sesame Workshop India during COVID-19 lockdown</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircleIcon size={16} className="text-[#174B38] shrink-0 mt-1" />
                  <span>COVID-19 Awareness work and ration kit distributions in rural areas of Gujarat.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircleIcon size={16} className="text-[#174B38] shrink-0 mt-1" />
                  <span>Workshops for better mental health for community.</span>
                </li>
              </ul>
            </div>
          </article>

          {/* Project 2: Cyclone Tauktae Relief Operations */}
          <article className="bg-white rounded-3xl overflow-hidden border border-[#DCE7DF] shadow-xs grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-6 sm:p-10 space-y-5 flex flex-col justify-center order-2 lg:order-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#0B3025] text-white text-xs font-bold">
                  2021
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A]">
                  COASTAL CYCLONE RELIEF
                </span>
              </div>

              <h3 className="font-heading text-2xl font-extrabold text-[#0B3025]">
                Tauktae Cyclone:
              </h3>

              <p className="font-body text-sm sm:text-base text-[#64716A] leading-relaxed">
                {program.approachAndActivities.activities[0].desc}
              </p>

              <ul className="space-y-2.5 text-sm text-[#202B26]">
                <li className="flex items-start gap-2.5">
                  <CheckCircleIcon size={16} className="text-[#174B38] shrink-0 mt-1" />
                  <span>3,000 ration kits were distributed in the majorly affected areas of Rajula taluka of Amreli District.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircleIcon size={16} className="text-[#174B38] shrink-0 mt-1" />
                  <span>500 solar lights, 150 tarpaulin and 50 full-fledged kitchen kits were provided to the needy ones.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircleIcon size={16} className="text-[#174B38] shrink-0 mt-1" />
                  <span>{program.approachAndActivities.activities[2].desc}</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-[#0B3025] order-1 lg:order-2">
              <Image
                src="/img/Disater/IMG20210527160205.jpg"
                alt="Cyclone Tauktae Relief & Impact Assessment by Swadeep"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
          </article>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            SECTION 5: AUTHENTIC FIELD ACTIVITIES & PHOTO GALLERY (WITH LIGHTBOX)
        ═══════════════════════════════════════════════════════════════════════ */}
        <section aria-labelledby="disaster-gallery-heading" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A]">
                FIELD DOCUMENTATION
              </span>
              <h2
                id="disaster-gallery-heading"
                className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025] mt-1"
              >
                Disaster Relief Photo Gallery
              </h2>
              <p className="text-sm text-[#64716A] mt-1">
                Authentic field photographs from Swadeep&rsquo;s disaster response and relief operations.
              </p>
            </div>
            <Link
              href="/gallery"
              className="text-xs font-bold text-[#174B38] hover:text-[#F47B2A] transition-colors shrink-0"
            >
              View Full Organization Gallery →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {visiblePhotos.map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Open photo: ${photo.alt}`}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#DCE7DF]/40 border border-[#DCE7DF] shadow-xs hover:shadow-md transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F47B2A]"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors" />
              </button>
            ))}
          </div>

          {galleryLimit < reliefPhotos.length && (
            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setGalleryLimit((prev) => prev + 12)}
                className="px-6 py-2.5 rounded-full bg-white hover:bg-[#0B3025] text-[#0B3025] hover:text-white border border-[#0B3025]/25 text-xs sm:text-sm font-bold transition-colors"
              >
                Load More Field Photos ({reliefPhotos.length - galleryLimit} remaining)
              </button>
            </div>
          )}
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            SECTION 6: COLLABORATION CTA
        ═══════════════════════════════════════════════════════════════════════ */}
        <section className="rounded-3xl bg-gradient-to-r from-[#0B3025] to-[#174B38] text-white p-8 sm:p-12 text-center space-y-6 shadow-xl">
          <div className="max-w-2xl mx-auto space-y-3">
            <h2 className="font-heading text-2xl sm:text-3xl font-black">
              Collaborate or Support This Initiative
            </h2>
            <p className="font-body text-sm sm:text-base text-white/85">
              Partner with Swadeep through CSR programs, field volunteering, or direct contributions to scale this impact.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact#contact-form"
              className="inline-flex items-center justify-center px-7 py-3 rounded-full text-sm font-bold text-white bg-[#F47B2A] hover:bg-[#E06A1B] shadow-lg shadow-[#F47B2A]/30 transition-all hover:-translate-y-0.5"
            >
              <span>{t("contactUs")}</span>
            </Link>
            <Link
              href="/donate"
              className="inline-flex items-center justify-center px-7 py-3 rounded-full text-sm font-bold text-white bg-transparent border-2 border-white/70 hover:border-white hover:bg-white/10 transition-all hover:-translate-y-0.5"
            >
              <span>{t("donateNow")}</span>
            </Link>
          </div>
        </section>
      </div>

      {/* Accessible Photo Lightbox */}
      {lightboxIndex !== null && reliefPhotos[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Disaster relief photo viewer"
          className="fixed inset-0 z-[100] bg-black/90 text-white flex flex-col justify-between p-4 sm:p-6"
          onClick={closeLightbox}
        >
          <div className="flex items-center justify-between" onClick={(e) => e.stopPropagation()}>
            <span className="text-xs sm:text-sm font-mono text-white/80">
              {lightboxIndex + 1} / {reliefPhotos.length}
            </span>
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close photo viewer"
              className="px-4 py-1.5 rounded-full bg-white/15 hover:bg-[#F47B2A] text-white text-xs sm:text-sm font-bold transition-colors"
            >
              ✕ Close
            </button>
          </div>

          <div
            className="relative flex-1 flex items-center justify-center my-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={prevPhoto}
              aria-label="Previous photo"
              className="absolute left-1 sm:left-4 z-10 w-10 h-10 rounded-full bg-black/60 hover:bg-white/20 text-white flex items-center justify-center font-bold"
            >
              ←
            </button>

            <div className="relative w-full max-w-4xl h-[70vh]">
              <Image
                src={reliefPhotos[lightboxIndex].src}
                alt={reliefPhotos[lightboxIndex].alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            <button
              type="button"
              onClick={nextPhoto}
              aria-label="Next photo"
              className="absolute right-1 sm:right-4 z-10 w-10 h-10 rounded-full bg-black/60 hover:bg-white/20 text-white flex items-center justify-center font-bold"
            >
              →
            </button>
          </div>

          <p className="text-center text-xs sm:text-sm text-white/85" onClick={(e) => e.stopPropagation()}>
            {reliefPhotos[lightboxIndex].caption}
          </p>
        </div>
      )}
    </main>
  );
}
