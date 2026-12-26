"use client";

import React from "react";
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

  return (
    <main id="main-content" className="pt-24 sm:pt-28 pb-20 bg-[#F8F7F2] min-h-screen">
      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 1: FULL-WIDTH HERO
      ═══════════════════════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="disaster-hero-heading"
        className="relative bg-[#071F17] text-white py-16 sm:py-24 overflow-hidden"
      >
        {/* Full-Bleed Gallery Background Photo */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/img/Disater/IMG20210527160205.jpg"
            alt="Disaster Management and Relief Operations by Swadeep"
            fill
            priority
            quality={95}
            sizes="100vw"
            className="object-cover object-center filter contrast-[1.06] saturate-[1.1] brightness-[0.95]"
          />
        </div>
        <div
          className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-r from-[#071F17]/90 via-[#071F17]/65 to-[#071F17]/15"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-b from-black/30 via-transparent to-black/45"
          aria-hidden="true"
        />

        <div className="container-wide section-padding relative z-10 max-w-6xl mx-auto">
          <div className="max-w-2xl space-y-5">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs sm:text-sm text-white/80">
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

            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-black/35 backdrop-blur-sm border border-white/20 text-[#F47B2A]">
                <ShieldCheckIcon size={14} />
                <span>{program.eyebrow}</span>
              </span>

              <h1
                id="disaster-hero-heading"
                className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight drop-shadow-md"
              >
                {program.title}
              </h1>

              <p className="font-body text-base sm:text-lg text-white/95 leading-relaxed drop-shadow-sm">
                {program.summary}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="container-wide section-padding max-w-6xl mx-auto py-12 sm:py-16 space-y-16">
        {/* ═══════════════════════════════════════════════════════════════════════
            SECTION 2: FIELD EXPERIENCE ACROSS MAJOR CALAMITIES
        ═══════════════════════════════════════════════════════════════════════ */}
        <section
          aria-labelledby="disaster-timeline-heading"
          className="bg-white rounded-3xl p-6 sm:p-10 border border-[#DCE7DF] shadow-xs space-y-8"
        >
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A]">
              DISASTER RESPONSE TRACK RECORD (2001 – 2021)
            </span>
            <h2
              id="disaster-timeline-heading"
              className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025]"
            >
              Field Experience Across Major Calamities
            </h2>
            <p className="font-body text-base sm:text-lg font-semibold text-[#0B3025] leading-relaxed bg-[#F8F7F2] border-l-4 border-[#F47B2A] px-5 py-3.5 rounded-r-xl">
              Director and Senior team members of Swadeep are having great experience of work in following disasters:
            </p>
          </div>

          {/* Clean 2-Column List with Subtle Dividers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 border-t border-b border-[#DCE7DF] divide-y md:divide-y-0">
            <ul className="divide-y divide-[#DCE7DF]">
              {TIMELINE_EVENTS.slice(0, 4).map((event) => (
                <li
                  key={event.id}
                  className="py-3.5 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="font-heading text-sm sm:text-base font-bold text-[#0B3025]">
                      {event.title}
                    </div>
                    <div className="text-xs text-[#64716A] mt-0.5">
                      {event.location}
                    </div>
                  </div>
                  <span className="font-mono text-sm font-bold text-[#F47B2A] shrink-0">
                    {event.year}
                  </span>
                </li>
              ))}
            </ul>

            <ul className="divide-y divide-[#DCE7DF] border-t md:border-t-0 border-[#DCE7DF]">
              {TIMELINE_EVENTS.slice(4).map((event) => (
                <li
                  key={event.id}
                  className="py-3.5 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="font-heading text-sm sm:text-base font-bold text-[#0B3025]">
                      {event.title}
                    </div>
                    <div className="text-xs text-[#64716A] mt-0.5">
                      {event.location}
                    </div>
                  </div>
                  <span className="font-mono text-sm font-bold text-[#F47B2A] shrink-0">
                    {event.year}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Authentic Field Photographs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <figure className="group rounded-2xl overflow-hidden border border-[#DCE7DF] bg-[#F8F7F2] shadow-xs hover:shadow-md transition-all">
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#0B3025]">
                <Image
                  src="/images/programs/disaster-1.jpg"
                  alt="Global Safety Day — Fire Safety and Emergency Drill"
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="px-5 py-3.5 bg-white border-t border-[#DCE7DF]">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#F47B2A]">
                  SAFETY TRAINING
                </span>
                <span className="block font-heading text-sm font-bold text-[#0B3025] mt-0.5">
                  Fire Safety &amp; Emergency Preparedness Drill
                </span>
              </figcaption>
            </figure>

            <figure className="group rounded-2xl overflow-hidden border border-[#DCE7DF] bg-[#F8F7F2] shadow-xs hover:shadow-md transition-all">
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#0B3025]">
                <Image
                  src="/images/programs/disaster-2.jpg"
                  alt="School Safety and Hygiene Awareness Session"
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="px-5 py-3.5 bg-white border-t border-[#DCE7DF]">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#F47B2A]">
                  COMMUNITY AWARENESS
                </span>
                <span className="block font-heading text-sm font-bold text-[#0B3025] mt-0.5">
                  Student Health, Hygiene &amp; Safety Session
                </span>
              </figcaption>
            </figure>
          </div>

          <p className="font-body text-sm sm:text-base text-[#202B26]/90 leading-relaxed border-l-4 border-[#F47B2A] pl-5 py-1 bg-[#F8F7F2]/60 rounded-r-xl">
            Apart from this, Swadeep has been actively working in the underserviced areas during latest calamities Gujarat and U/T Dadra Nagar Haveli has faced in last some years. These activities were performed with the support of some social groups and individuals. The major highlights of work are as below:
          </p>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            SECTION 4: RELIEF AND REHABILITATION PROJECTS (TWO-COLUMN STORIES)
        ═══════════════════════════════════════════════════════════════════════ */}
        <section aria-label="Relief Operations" className="space-y-8">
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

          {/* COVID-19 Livelihood Support */}
          <article className="bg-white rounded-3xl overflow-hidden border border-[#DCE7DF] shadow-xs grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-6 sm:p-10 space-y-4 flex flex-col justify-center order-2 lg:order-1">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A]">
                PANDEMIC LIVELIHOOD RECOVERY
              </span>
              <h2 className="font-heading text-2xl font-extrabold text-[#0B3025]">
                Helping the community affected by COVID-19:
              </h2>
              <p className="font-body text-[#202B26]/85 text-sm sm:text-base leading-relaxed">
                Swadeep understands the importance of single earning resource which holds the full financial responsibility to feed a full family. During COVID-19 pandemic, small businesses are hit badly. Swadeep is standing strong by them to help them grow. We have provided livelihood resources to 10 people associated with the occupation of vegetable sellers, fruit sellers and cutlery vendors. The number might look small at this moment but for the families of these people, these resources have brought a new hope with a little touch of joy to be financially stabilized again. The ration kits were also distributed to the needy ones at the time of lockdown.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {["10 Small Vendors Supported", "Vegetable Sellers", "Fruit Sellers", "Cutlery Vendors", "Lockdown Ration Kits"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-[#F8F7F2] border border-[#DCE7DF] text-xs font-semibold text-[#0B3025]"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-full bg-[#F8F7F2] order-1 lg:order-2">
              <Image
                src="/img/best-2025-26/livelihood-community-event.jpg"
                alt="COVID-19 Community Livelihood Support"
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
