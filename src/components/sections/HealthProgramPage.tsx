"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { PROGRAMS_DATA } from "@/lib/programsData";
import { YOUTUBE_VIDEOS, SITE_CONFIG, YouTubeVideoItem } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";
import {
  ExternalLinkIcon,
  YoutubeIcon,
  HeartPulseIcon,
  StethoscopeIcon,
  ShieldCheckIcon,
  UsersGroupIcon,
  MapPinIcon,
} from "@/components/ui/Icons";
import VideoModal from "@/components/ui/VideoModal";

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
        className="relative bg-[#071F17] text-white py-16 sm:py-24 overflow-hidden"
      >
        {/* Full-Bleed Gallery Background Photo */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/images/programs/health-hero-dental.jpg"
            alt="AIF Dental Hygiene Project Mobile Dental Van and Community Awareness by Swadeep"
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
                <HeartPulseIcon size={14} />
                <span>{program.eyebrow}</span>
              </span>

              <h1
                id="health-hero-heading"
                className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight drop-shadow-md"
              >
                {program.title}
              </h1>

              <p className="font-body text-base sm:text-lg text-white/95 leading-relaxed drop-shadow-sm">
                {program.summary}
              </p>
            </div>

            <nav aria-label="Health sections" className="pt-1 flex flex-wrap gap-2">
              {[
                { href: "#project-arogya", label: "01 • Project Arogya" },
                { href: "#dental-hygiene", label: "02 • Dental Hygiene" },
                { href: "#health-videos", label: "03 • Field Videos" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="px-3.5 py-1.5 rounded-full bg-black/35 backdrop-blur-sm hover:bg-[#F47B2A] border border-white/20 text-xs font-semibold text-white transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>

      <div className="container-wide section-padding max-w-6xl mx-auto py-12 sm:py-16 space-y-20">
        {/* ═══════════════════════════════════════════════════════════════════════
            SECTION 2: PROJECT AROGYA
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
            SECTION 4: OFFICIAL FIELD VIDEOS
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
