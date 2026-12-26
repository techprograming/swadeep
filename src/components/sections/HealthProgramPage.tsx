"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { PROGRAMS_DATA } from "@/lib/programsData";
import { YOUTUBE_VIDEOS, SITE_CONFIG, YouTubeVideoItem } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";
import {
  CheckCircleIcon,
  ExternalLinkIcon,
  YoutubeIcon,
  HeartPulseIcon,
  StethoscopeIcon,
  SproutIcon,
  ShieldCheckIcon,
  UsersGroupIcon,
  MapPinIcon,
} from "@/components/ui/Icons";
import VideoModal from "@/components/ui/VideoModal";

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

    const match = value.match(/^([\d,]+)(\+?)$/);
    if (!match) return;

    const target = parseInt(match[1].replace(/,/g, ""), 10);
    const suffix = match[2] || "";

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
            setDisplay(progress >= 1 ? value : current.toLocaleString("en-US") + suffix);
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
    <div
      ref={ref}
      className="font-heading text-3xl sm:text-4xl font-black text-[#F47B2A] tracking-tight"
    >
      {display}
    </div>
  );
}

const HEALTH_ACTIVITY_CATEGORIES = [
  {
    id: "personal-hygiene",
    code: "CATEGORY A",
    title: "Personal Hygiene",
    image: "/img/best-2025-26/2025-26-dental-health-6.jpg",
    icon: <HeartPulseIcon size={18} className="text-[#174B38]" />,
    items: [
      "Proper hand wash technique",
      "Personal hygiene kit for students",
      "Dental hygiene",
    ],
  },
  {
    id: "environmental-hygiene",
    code: "CATEGORY B",
    title: "Environmental Hygiene",
    image: "/img/best-2025-26/health-adolescent-awareness-2.jpg",
    icon: <SproutIcon size={18} className="text-[#174B38]" />,
    items: [
      "Dispose of solid and liquid waste",
      "Promotion of use of toilets",
      "Cleanliness of surrounding",
      "Cleanliness drives in schools and villages",
      "Safe drinking water",
    ],
  },
  {
    id: "healthcare-access",
    code: "CATEGORY C",
    title: "Healthcare Access",
    image: "/img/best-2025-26/2025-26-dental-health-7.jpg",
    icon: <StethoscopeIcon size={18} className="text-[#174B38]" />,
    items: [
      "Health check-up camps",
      "Medical assistance",
      "Distribution of masks and sanitizers",
    ],
  },
  {
    id: "health-awareness",
    code: "CATEGORY D",
    title: "Health Awareness",
    image: "/img/best-2025-26/2025-26-dental-health-8.jpg",
    icon: <UsersGroupIcon size={18} className="text-[#174B38]" />,
    items: [
      "Promotion of better health practices",
      "Information and guidance of Govt. health care schemes",
      "Workshop for better mental health",
    ],
  },
];

const DENTAL_GALLERY_IMAGES = [
  {
    src: "/img/best-2025-26/2025-26-dental-health-1.jpg",
    alt: "Swadeep Dental Health Check-Up Camp",
  },
  {
    src: "/img/best-2025-26/2025-26-dental-health-3.jpg",
    alt: "Oral Hygiene Awareness Session for Rural Students",
  },
  {
    src: "/img/best-2025-26/2025-26-dental-health-4.jpg",
    alt: "Community Dental Screening Drive",
  },
  {
    src: "/img/best-2025-26/2025-26-dental-health-5.jpg",
    alt: "Preventive Dental Care and Guidance",
  },
];

export default function HealthProgramPage() {
  const { t } = useLanguage();
  const program = PROGRAMS_DATA.health;
  const [activeVideo, setActiveVideo] = useState<YouTubeVideoItem | null>(null);

  const programVideos = YOUTUBE_VIDEOS.filter((v) =>
    program.relatedVideoIds.includes(v.id)
  );

  return (
    <main id="main-content" className="pt-24 sm:pt-28 pb-20 bg-[#F8F7F2] min-h-screen scroll-smooth">
      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 1: HERO
      ═══════════════════════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="health-hero-heading"
        className="relative bg-[#0B3025] text-white py-16 sm:py-24 overflow-hidden"
      >
        <div className="absolute inset-0 z-0 pointer-events-none opacity-35">
          <Image
            src="/img/best-2025-26/health-adolescent-awareness-1.jpg"
            alt="Community Health Awareness Session by Swadeep"
            fill
            priority
            quality={95}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div
          className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-r from-[#0B3025]/95 via-[#0B3025]/85 to-[#0B3025]/70"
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
              <HeartPulseIcon size={14} />
              <span>{program.eyebrow}</span>
            </span>

            <h1
              id="health-hero-heading"
              className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight"
            >
              {program.title}
            </h1>

            <p className="font-body text-base sm:text-lg text-white/90 leading-relaxed">
              {program.summary}
            </p>
          </div>

          <nav aria-label="Health sections" className="pt-2 flex flex-wrap gap-2">
            {[
              { href: "#project-arogya", label: "01 • Project Arogya" },
              { href: "#dental-hygiene", label: "02 • Dental Hygiene" },
              { href: "#health-activities", label: "03 • Health & Hygiene Activities" },
              { href: "#health-videos", label: "04 • Field Videos" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-[#F47B2A] border border-white/15 text-xs font-semibold text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="container-wide section-padding max-w-6xl mx-auto py-12 sm:py-16 space-y-20">
        {/* ═══════════════════════════════════════════════════════════════════════
            SECTION 2: IMPACT STATISTICS (4 BENTO CARDS)
        ═══════════════════════════════════════════════════════════════════════ */}
        <section aria-labelledby="health-stats-heading" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A]">
                COMMUNITY HEALTH REACH
              </span>
              <h2
                id="health-stats-heading"
                className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025] mt-1"
              >
                Health &amp; Hygiene Impact
              </h2>
            </div>
            <p className="text-xs text-[#64716A] font-medium">
              Reporting Period: {program.targetGroupsAndScope.reportingPeriod}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {program.statsBanner.map((stat, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-[#DCE7DF] shadow-xs hover:shadow-md transition-all hover:-translate-y-0.5 flex flex-col justify-between space-y-2"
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
            SECTION 3: PROJECT AROGYA
        ═══════════════════════════════════════════════════════════════════════ */}
        <section
          id="project-arogya"
          aria-labelledby="arogya-heading"
          className="scroll-mt-28 bg-white rounded-3xl p-6 sm:p-10 border border-[#DCE7DF] shadow-xs space-y-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#F47B2A] bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                COMMUNITY HEALTH • PROJECT AROGYA
              </span>
              <h2
                id="arogya-heading"
                className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025]"
              >
                Project &lsquo;Arogya&rsquo;:
              </h2>
              <p className="font-body text-[#202B26]/85 text-sm sm:text-base leading-relaxed">
                Under the project Arogya, Swadeep started special initiatives to promote good health among the village community by conducting BCC (Behaviour base Community Change) Programs, Activities that promote Health Awareness, Health Camps and Strengthening of ICDS centres of project area. During the project period, we organised total 10 health camps, covered 5 ICDS centers and engaged the community of 5 villages in different BCC Programs.
              </p>
              <div className="flex items-start gap-2.5 p-4 rounded-2xl bg-[#F8F7F2] border border-[#DCE7DF]">
                <MapPinIcon size={18} className="text-[#F47B2A] shrink-0 mt-0.5" />
                <p className="font-body text-[#0B3025] font-semibold text-sm sm:text-base">
                  The project implemented in 3 villages which are Dhama, Fatepura and Khirsara from Surendranagar and Kutch districts.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden shadow-md border border-[#DCE7DF] bg-[#F8F7F2] group">
                <Image
                  src="/images/programs/health-arogya.jpg"
                  alt="Project Arogya - Swadeep Health Camp"
                  width={1000}
                  height={750}
                  className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>

          {/* Dedicated Project Impact Outcomes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-[#DCE7DF]">
            <div className="p-5 rounded-2xl bg-[#F8F7F2] border border-[#DCE7DF] space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F47B2A]">
                <UsersGroupIcon size={15} />
                <span>BCC Outreach</span>
              </div>
              <p className="font-body text-sm text-[#202B26]/85 leading-relaxed">
                The community change programs covered almost 9626 peoples from 5 villages of Project area by conducting specially planned activities with community.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#F8F7F2] border border-[#DCE7DF] space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F47B2A]">
                <StethoscopeIcon size={15} />
                <span>Health Camps</span>
              </div>
              <p className="font-body text-sm text-[#202B26]/85 leading-relaxed">
                10 different types of Health Camps were organised during the project period which benefited almost 1895 people from these villages with free check-ups and medicines.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#F8F7F2] border border-[#DCE7DF] space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F47B2A]">
                <ShieldCheckIcon size={15} />
                <span>ICDS Strengthening</span>
              </div>
              <p className="font-body text-sm text-[#202B26]/85 leading-relaxed">
                The efforts were made towards Strengthening of ICDS with the help of conducting various programs and activities. The material was also provided at ICDS to better achieve the health goals for the children which benefited total 5 ICDS, 80 Children and 8 ICDS workers and helpers.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            SECTION 4: DENTAL HYGIENE & MOBILE DENTAL VAN (DISTINCT DARK PANEL)
        ═══════════════════════════════════════════════════════════════════════ */}
        <section
          id="dental-hygiene"
          aria-labelledby="dental-heading"
          className="scroll-mt-28 bg-gradient-to-br from-[#0B3025] to-[#174B38] text-white rounded-3xl p-6 sm:p-10 shadow-md space-y-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden shadow-lg border border-white/15 bg-[#0B3025] group">
                <Image
                  src="/images/programs/dental-hygiene.jpg"
                  alt="Dental Hygiene Awareness Program and Mobile Dental Van"
                  width={800}
                  height={533}
                  className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#F47B2A] bg-white/10 px-3 py-1 rounded-full border border-white/15">
                ORAL HEALTH • MOBILE DENTAL VAN
              </span>
              <h2
                id="dental-heading"
                className="font-heading text-2xl sm:text-3xl font-extrabold text-white"
              >
                Dental Hygiene:
              </h2>
              <p className="font-body text-white/90 text-sm sm:text-base leading-relaxed">
                Swadeep has envisaged the Dental Hygiene Awareness Program for an affordable, accessible and equitable oral health care delivery in a well-coordinated manner for bringing about &lsquo;optimal oral health&rsquo; for rural community. The program is running in Rajula, Amreli district and Mahuva, Bhavnagar. The Dental Hygiene Awareness Program promotes oral health activities designed to encourage good oral health practices and increase awareness of the importance of oral health and preventive care. The Dental Hygiene Awareness Program collaborates with oral health resources available for local health departments, schools, Anganwadis, community and others concerned with oral health awareness activities.
              </p>
              <p className="font-body text-white/90 text-sm sm:text-base leading-relaxed bg-white/10 p-4 rounded-2xl border border-white/15">
                A well-equipped and specially designed mobile van is also developed to conduct the dental check-up camps especially in the hinterland to help people get the easy access of the service.
              </p>
            </div>
          </div>

          {/* Authentic Dental Health Photo Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 border-t border-white/15">
            {DENTAL_GALLERY_IMAGES.map((img) => (
              <div
                key={img.src}
                className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/15 bg-[#0B3025] group"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            SECTION 5: COMMUNITY HEALTH & HYGIENE ACTIVITIES (4 CATEGORIES)
        ═══════════════════════════════════════════════════════════════════════ */}
        <section id="health-activities" aria-labelledby="activities-heading" className="scroll-mt-28 space-y-8">
          <div className="max-w-3xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A]">
              GRASSROOTS HEALTH &amp; HYGIENE
            </span>
            <h2
              id="activities-heading"
              className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025]"
            >
              Community Health &amp; Hygiene Activities
            </h2>
            <p className="font-body text-[#202B26]/85 text-sm sm:text-base leading-relaxed">
              We are trying our best to sensitize the community on health and hygiene. Currently we are deeply into different activities in identified rural areas of Gujarat, Dadra &amp; Nagar Haveli as well.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {HEALTH_ACTIVITY_CATEGORIES.map((cat) => (
              <article
                key={cat.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#DCE7DF] shadow-xs hover:shadow-md transition-all flex flex-col group"
              >
                <div className="relative w-full aspect-[16/9] bg-[#F8F7F2] overflow-hidden">
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#0B3025]/90 text-white text-[10px] font-bold uppercase tracking-wider border border-white/20">
                    {cat.code}
                  </span>
                </div>

                <div className="p-6 space-y-4 flex-1">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#F8F7F2] border border-[#DCE7DF] flex items-center justify-center shrink-0">
                      {cat.icon}
                    </div>
                    <h3 className="font-heading text-xl font-bold text-[#0B3025]">
                      {cat.title}
                    </h3>
                  </div>

                  <ul className="space-y-2">
                    {cat.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#202B26]/85"
                      >
                        <CheckCircleIcon size={16} className="text-[#174B38] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <div className="bg-white border border-[#DCE7DF] border-l-4 border-l-[#F47B2A] rounded-r-2xl p-5 sm:p-6">
            <p className="font-body text-[#0B3025] font-medium text-sm sm:text-base leading-relaxed">
              We consider the Health as one of our core competency and looking forward to join hands with Corporates, Non-corporates and NGOs to work collaborate in Gujarat as well as other states.
            </p>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            SECTION 6: OFFICIAL FIELD VIDEOS
        ═══════════════════════════════════════════════════════════════════════ */}
        {programVideos.length > 0 && (
          <section id="health-videos" aria-labelledby="health-videos-heading" className="scroll-mt-28 space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A]">
                  OFFICIAL VIDEO STORIES
                </span>
                <h2
                  id="health-videos-heading"
                  className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025] mt-1"
                >
                  Related Field Videos
                </h2>
              </div>
              <a
                href={SITE_CONFIG.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-xs font-bold text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 px-3.5 py-1.5 rounded-full transition-colors"
              >
                <YoutubeIcon className="w-4 h-4 mr-1.5" />
                <span>@swadeepindia2543</span>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {programVideos.map((video) => (
                <div
                  key={video.id}
                  className="bg-white rounded-2xl overflow-hidden border border-[#DCE7DF] shadow-xs hover:shadow-md transition-all group flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setActiveVideo(video)}
                    aria-label={`Play video: ${video.title}`}
                    className="relative aspect-video bg-black overflow-hidden w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F47B2A]"
                  >
                    <Image
                      src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                      alt={video.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/25 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                      <span className="w-12 h-12 rounded-full bg-[#F47B2A] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <svg className="w-5 h-5 ml-0.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </span>
                    </div>
                    <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 text-[11px] font-semibold text-white">
                      {video.duration}
                    </div>
                  </button>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <h3 className="font-heading font-bold text-base text-[#0B3025] line-clamp-2">
                        {video.title}
                      </h3>
                      <p className="font-body text-xs sm:text-sm text-[#64716A] line-clamp-2 mt-1">
                        {video.description}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-[#DCE7DF]/60">
                      <button
                        type="button"
                        onClick={() => setActiveVideo(video)}
                        className="text-xs font-bold text-[#0B3025] hover:text-[#F47B2A] transition-colors"
                      >
                        Play Video
                      </button>
                      <a
                        href={`https://www.youtube.com/watch?v=${video.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-xs font-bold text-[#F47B2A] hover:text-[#E06A1B]"
                      >
                        <span>{t("watchVideo")}</span>
                        <ExternalLinkIcon size={13} className="ml-1" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ═══════════════════════════════════════════════════════════════════════
            SECTION 7: COLLABORATION CTA
        ═══════════════════════════════════════════════════════════════════════ */}
        <section className="relative rounded-3xl overflow-hidden bg-[#0B3025] text-white p-8 sm:p-12 text-center shadow-xl">
          <div className="absolute inset-0 z-0 pointer-events-none opacity-25">
            <Image
              src="/img/best-2025-26/health-adolescent-awareness-1.jpg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <div className="space-y-3">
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
          </div>
        </section>
      </div>

      {/* Accessible Video Player Modal */}
      {activeVideo && (
        <VideoModal
          video={activeVideo}
          onClose={() => setActiveVideo(null)}
        />
      )}
    </main>
  );
}
