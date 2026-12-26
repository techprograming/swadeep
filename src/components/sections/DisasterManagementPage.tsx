"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { PROGRAMS_DATA } from "@/lib/programsData";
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

export default function DisasterManagementPage() {
  const { t } = useLanguage();
  const program = PROGRAMS_DATA.disaster;

  const [timelineFilter, setTimelineFilter] = useState<"all" | "swadeep" | "leadership">("all");
  const [selectedEventId, setSelectedEventId] = useState<string>("tauktae-2021");

  const filteredTimeline = useMemo(() => {
    if (timelineFilter === "all") return TIMELINE_EVENTS;
    return TIMELINE_EVENTS.filter((e) => e.type === timelineFilter);
  }, [timelineFilter]);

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
            SECTION 2: INTERACTIVE HORIZONTAL MILESTONE TIMELINE (2001 – 2021)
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
                  onClick={() => {
                    const nextFilter = btn.key as "all" | "swadeep" | "leadership";
                    setTimelineFilter(nextFilter);
                    const firstMatch =
                      nextFilter === "all"
                        ? TIMELINE_EVENTS[0]
                        : TIMELINE_EVENTS.find((e) => e.type === nextFilter);
                    if (firstMatch) setSelectedEventId(firstMatch.id);
                  }}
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

          {/* Horizontal Year Stepper Rail */}
          <div className="relative">
            <div
              className="hidden md:block absolute top-5 left-4 right-4 h-0.5 bg-[#DCE7DF]"
              aria-hidden="true"
            />
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3 relative z-10">
              {filteredTimeline.map((event) => {
                const isSelected = selectedEventId === event.id;
                return (
                  <button
                    key={event.id}
                    type="button"
                    onClick={() => setSelectedEventId(event.id)}
                    aria-pressed={isSelected}
                    className={`group flex flex-col items-start md:items-center text-left md:text-center p-3 rounded-2xl border transition-all ${
                      isSelected
                        ? "bg-[#0B3025] text-white border-[#0B3025] shadow-md -translate-y-0.5"
                        : "bg-[#F8F7F2] hover:bg-white text-[#202B26] border-[#DCE7DF]"
                    }`}
                  >
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-bold mb-2 ${
                        isSelected
                          ? "bg-[#F47B2A] text-white"
                          : "bg-[#0B3025] text-white"
                      }`}
                    >
                      {event.year}
                    </span>
                    <span
                      className={`font-heading text-xs font-bold leading-snug line-clamp-2 ${
                        isSelected ? "text-white" : "text-[#0B3025]"
                      }`}
                    >
                      {event.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Milestone Spotlight Card */}
          {(() => {
            const currentIdx = Math.max(
              0,
              filteredTimeline.findIndex((e) => e.id === selectedEventId)
            );
            const activeEvent = filteredTimeline[currentIdx] || filteredTimeline[0];
            if (!activeEvent) return null;

            return (
              <div className="rounded-2xl bg-gradient-to-br from-[#0B3025] to-[#174B38] text-white p-6 sm:p-8 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className={`${activeEvent.image ? "lg:col-span-7" : "lg:col-span-12"} space-y-4`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="px-3 py-1 rounded-full bg-[#F47B2A] text-white text-xs font-mono font-bold">
                        {activeEvent.year}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold">
                        {activeEvent.badge}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          const prev =
                            filteredTimeline[
                              (currentIdx - 1 + filteredTimeline.length) % filteredTimeline.length
                            ];
                          if (prev) setSelectedEventId(prev.id);
                        }}
                        aria-label="Previous disaster milestone"
                        className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-xs font-bold transition-colors"
                      >
                        ← Prev
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const next =
                            filteredTimeline[(currentIdx + 1) % filteredTimeline.length];
                          if (next) setSelectedEventId(next.id);
                        }}
                        aria-label="Next disaster milestone"
                        className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-xs font-bold transition-colors"
                      >
                        Next →
                      </button>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
                      {activeEvent.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#F47B2A] font-semibold mt-1">
                      {activeEvent.location}
                    </p>
                  </div>

                  <p className="font-body text-sm sm:text-base text-white/90 leading-relaxed">
                    {activeEvent.summary}
                  </p>
                </div>

                {activeEvent.image && (
                  <div className="lg:col-span-5 relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/15 shadow-lg">
                    <Image
                      src={activeEvent.image}
                      alt={activeEvent.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 400px"
                      className="object-cover"
                    />
                  </div>
                )}
              </div>
            );
          })()}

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
            SECTION 5: COLLABORATION CTA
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
    </main>
  );
}
