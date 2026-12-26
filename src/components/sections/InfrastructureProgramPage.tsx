"use client";

import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { PROGRAMS_DATA } from "@/lib/programsData";
import { GALLERY_ITEMS } from "@/lib/galleryData";
import { useLanguage } from "@/context/LanguageContext";
import {
  BuildingIcon,
  CheckCircleIcon,
  SparklesIcon,
  SproutIcon,
  MapPinIcon,
} from "@/components/ui/Icons";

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

const ANGANWADI_THEMES = [
  "Vegetables",
  "Flowers",
  "Fruits",
  "Vehicles",
  "Animals",
  "Colours",
  "Shapes",
  "Numbers",
  "Alphabets",
  "Cartoon characters",
];

const SEVEN_FACILITIES = [
  {
    step: "01",
    badge: "15+ Schools",
    title: "Library",
    image: "/img/Rural%20Infastucture/WhatsApp%20Image%202026-12-15%20at%209.41.54%20PM.jpeg",
    description:
      "Libraries have been set up in 15+ schools, where children come every day to read storybooks, study together, and build a strong love for reading.",
  },
  {
    step: "02",
    badge: "10+ Schools",
    title: "Computer Lab",
    image: "/img/Rural%20Infastucture/WhatsApp%20Image%202026-12-15%20at%209.41.52%20PM.jpeg",
    description:
      "Computer labs have been set up in 10+ schools, giving children hands-on practice with computers and everyday digital skills.",
  },
  {
    step: "03",
    badge: "Clean Water",
    title: "RO Plant",
    image: "/img/Rural%20Infastucture/WhatsApp%20Image%202026-12-15%20at%209.41.54%20PM1.jpeg",
    description:
      "RO water plants have been installed so school children and villagers can drink clean, safe, and cool water every single day.",
  },
  {
    step: "04",
    badge: "100+ Beds",
    title: "Hostel Bed Facility",
    image: "/img/Rural%20Infastucture/WhatsApp%20Image%202026-12-15%20at%209.41.55%20PM11.jpeg",
    description:
      "Sturdy hostel beds, clean mattresses, and pillows have been provided so students staying in hostels can sleep comfortably and study well.",
  },
  {
    step: "05",
    badge: "Classrooms",
    title: "School Benches Facility",
    image: "/img/Rural%20Infastucture/WhatsApp%20Image%202026-12-15%20at%209.41.48%20PM.jpeg",
    description:
      "Strong wooden and steel classroom benches have been arranged in schools so children can sit comfortably and write with ease instead of sitting on the floor.",
  },
  {
    step: "06",
    badge: "2,000+ Lights",
    title: "Solar Light in Village",
    image: "/img/Rural%20Infastucture/011bc9c3-263c-4e09-a5b1-c4058c5c0e58.JPG",
    description:
      "2,000+ solar street lights have been installed across villages, keeping roads bright and safe for children, women, and elders at night.",
  },
  {
    step: "07",
    badge: "Hygiene",
    title: "Sanitation Facility",
    image: "/img/Rural%20Infastucture/WhatsApp%20Image%202026-12-15%20at%209.56.31%20PM.jpeg",
    description:
      "Clean toilet blocks and water tanks have been built in schools and villages to support daily cleanliness, good health, and dignity for all.",
  },
];

export default function InfrastructureProgramPage() {
  const { t } = useLanguage();
  const program = PROGRAMS_DATA.infrastructure;

  const [galleryLimit, setGalleryLimit] = useState<number>(8);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const infraPhotos = useMemo(() => {
    const featured = [
      {
        src: "/images/programs/infrastructure-1.jpg",
        alt: "School Infrastructure and Playground Development",
        caption: "School Infrastructure & Child-Friendly Playgrounds",
      },
      {
        src: "/images/programs/infrastructure-2.jpg",
        alt: "Beautification of Anganwadi Centers",
        caption: "Anganwadi Beautification & Educational Wall Art",
      },
    ];
    const fromGallery = GALLERY_ITEMS.filter((item) => item.category === "Infrastructure").map(
      (item) => ({
        src: item.image,
        alt: `${item.title} — ${item.location}`,
        caption: item.description || item.title,
      })
    );

    const seen = new Set<string>();
    return [...featured, ...fromGallery].filter((p) => {
      if (seen.has(p.src)) return false;
      seen.add(p.src);
      return true;
    });
  }, []);

  const visiblePhotos = infraPhotos.slice(0, galleryLimit);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const nextPhoto = useCallback(() => {
    setLightboxIndex((idx) => (idx === null ? null : (idx + 1) % infraPhotos.length));
  }, [infraPhotos.length]);

  const prevPhoto = useCallback(() => {
    setLightboxIndex((idx) =>
      idx === null ? null : (idx - 1 + infraPhotos.length) % infraPhotos.length
    );
  }, [infraPhotos.length]);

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
    <main id="main-content" className="pt-24 sm:pt-28 pb-20 bg-[#F8F7F2] min-h-screen scroll-smooth">
      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 1: TWO-COLUMN HERO (BOTH TEXT & PHOTO CLEAR)
      ═══════════════════════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="infra-hero-heading"
        className="relative bg-gradient-to-br from-[#0B3025] via-[#174B38] to-[#0B3025] text-white py-14 sm:py-20 overflow-hidden"
      >
        <div className="container-wide section-padding relative z-10 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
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

              <div className="space-y-3">
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 border border-white/20 text-[#F47B2A]">
                  <BuildingIcon size={14} />
                  <span>{program.eyebrow}</span>
                </span>

                <h1
                  id="infra-hero-heading"
                  className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight"
                >
                  {program.title}
                </h1>

                <p className="font-body text-base sm:text-lg text-white/90 leading-relaxed">
                  {program.summary}
                </p>
              </div>

              <nav aria-label="Infrastructure sections" className="pt-1 flex flex-wrap gap-2">
                {[
                  { href: "#school-infra", label: "01 • Schools" },
                  { href: "#anganwadi-art", label: "02 • Anganwadis" },
                  { href: "#solar-lights", label: "03 • Solar Lights" },
                  { href: "#facilities", label: "04 • Facilities" },
                  { href: "#sanitation", label: "05 • Sanitation" },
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

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-[#0B3025]">
                <Image
                  src="/images/programs/infrastructure-1.jpg"
                  alt="Rural Infrastructure and School Development by Swadeep"
                  fill
                  priority
                  quality={95}
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container-wide section-padding max-w-6xl mx-auto py-12 sm:py-16 space-y-16">
        {/* ═══════════════════════════════════════════════════════════════════════
            SECTION 2: IMPACT STATISTICS (4 BENTO CARDS)
        ═══════════════════════════════════════════════════════════════════════ */}
        <section aria-labelledby="infra-stats-heading" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A]">
                INFRASTRUCTURE REACH
              </span>
              <h2
                id="infra-stats-heading"
                className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025] mt-1"
              >
                Rural Development Impact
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
                className="bg-white rounded-2xl p-6 border border-[#DCE7DF] shadow-xs hover:shadow-md transition-all hover:-translate-y-0.5 space-y-1.5"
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
            SECTION 3: SCHOOL INFRASTRUCTURE
        ═══════════════════════════════════════════════════════════════════════ */}
        <section
          id="school-infra"
          aria-labelledby="school-infra-heading"
          className="scroll-mt-28 bg-white rounded-3xl p-6 sm:p-10 border border-[#DCE7DF] shadow-xs space-y-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#F47B2A] bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                INFRASTRUCTURE • SCHOOLS &amp; HOSTELS
              </span>
              <h2
                id="school-infra-heading"
                className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025]"
              >
                School infrastructure:
              </h2>
              <p className="font-body text-[#202B26]/85 text-sm sm:text-base leading-relaxed">
                The appearance of school is one of the major things that attract children towards school. Who would not love a school at first sight which looks like it is made by keeping only children at focus? Swadeep is having a vast experience of transforming the appearance of building and developing a child-friendly playground. We lay a special emphasis on providing playground equipment (indoor and outdoor), school library and beautification of school grounds including painting work, plantation of trees and much more. The project is currently implemented in 29 schools of Rajula taluka in Amreli district of Gujarat.
              </p>
              <p className="font-body text-[#202B26]/85 text-sm sm:text-base leading-relaxed">
                Swadeep has also raised a helping hand for intellectual and implementation support for the development of some user specific infrastructure and educational facilities for Bhavnagar Railway School.
              </p>
              <div className="p-4 rounded-2xl bg-[#F8F7F2] border-l-4 border-[#F47B2A]">
                <p className="font-body text-[#0B3025] font-semibold text-sm sm:text-base">
                  The Bedding facility was provided for the Rampara School hostel with capacity of 100 children.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl overflow-hidden shadow-md border border-[#DCE7DF] bg-[#F8F7F2] group">
                <Image
                  src="/images/programs/infrastructure-1.jpg"
                  alt="School Infrastructure and Playground Development"
                  width={800}
                  height={533}
                  className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-[#DCE7DF]">
                  <Image
                    src="/img/Rural%20Infastucture/WhatsApp%20Image%202026-12-15%20at%209.41.54%20PM.jpeg"
                    alt="School Library"
                    fill
                    sizes="220px"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-[#DCE7DF]">
                  <Image
                    src="/img/Rural%20Infastucture/WhatsApp%20Image%202026-12-15%20at%209.41.55%20PM11.jpeg"
                    alt="Rampara School Hostel Bedding Facility"
                    fill
                    sizes="220px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            SECTION 4: ANGANWADI BEAUTIFICATION
        ═══════════════════════════════════════════════════════════════════════ */}
        <section
          id="anganwadi-art"
          aria-labelledby="anganwadi-heading"
          className="scroll-mt-28 bg-white rounded-3xl p-6 sm:p-10 border border-[#DCE7DF] shadow-xs space-y-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden shadow-md border border-[#DCE7DF] bg-[#F8F7F2] group">
                <Image
                  src="/images/programs/infrastructure-2.jpg"
                  alt="Beautification of Anganwadi Centers"
                  width={800}
                  height={533}
                  className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F47B2A] bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                <SparklesIcon size={14} />
                <span>BUILDING AS LEARNING AID (BaLA)</span>
              </span>
              <h2
                id="anganwadi-heading"
                className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025]"
              >
                Beautification of Anganwadi:
              </h2>
              <p className="font-body text-[#202B26]/85 text-sm sm:text-base leading-relaxed">
                Painting the walls of Anganwadi center with educational content which is not just visually beautiful but it also helps children grab the basic academic level of their age. Till the date, we have well-provided a beauty touch to Anganwadi centers with the drawings of basic learning topics like vegetables, flowers, fruits, vehicles, animals, colors, shapes, numbers, alphabets, etc. The experience of seeing the favorite cartoon character on the wall of their learning place makes children more comfortable in the building.
              </p>

              <div className="flex flex-wrap gap-2">
                {ANGANWADI_THEMES.map((theme) => (
                  <span
                    key={theme}
                    className="px-3 py-1 rounded-full bg-[#F8F7F2] border border-[#DCE7DF] text-xs font-semibold text-[#0B3025]"
                  >
                    {theme}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            SECTION 5: SOLAR STREET LIGHTS (DAY & NIGHT PHOTOGRAPHY)
        ═══════════════════════════════════════════════════════════════════════ */}
        <section
          id="solar-lights"
          aria-labelledby="solar-heading"
          className="scroll-mt-28 bg-gradient-to-br from-[#0B3025] to-[#174B38] text-white rounded-3xl p-6 sm:p-10 shadow-md space-y-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[#F47B2A] text-xs font-bold uppercase tracking-wider">
                <MapPinIcon size={13} />
                <span>RENEWABLE VILLAGE ENERGY • RAJULA TALUKA</span>
              </span>
              <h2
                id="solar-heading"
                className="font-heading text-2xl sm:text-3xl font-extrabold text-white"
              >
                Installation of Solar Street Lights:
              </h2>
              <p className="font-body text-white/90 text-sm sm:text-base leading-relaxed">
                Swadeep does not stop working only for the educational buildings. We also provide the solutions for infrastructure development for community with always keeping environment at the first priority. Under a project, the successful Installation of solar street lights is completed in the interior villages of Rajula taluka.
              </p>

              <div className="p-4 rounded-2xl bg-white/10 border border-white/15 space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#F47B2A]">
                  FUTURE AREAS OF EXPERTISE
                </span>
                <p className="font-body text-white/90 text-sm leading-relaxed">
                  We also hold the expertise and would surely love to work for the development of roads, Panchayats and installation of solar lights to better serve the community.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <figure className="rounded-2xl overflow-hidden border border-white/15 bg-[#0B3025]">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="/img/Rural%20Infastucture/011bc9c3-263c-4e09-a5b1-c4058c5c0e58.JPG"
                    alt="Daytime view of solar street light installation"
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-3.5 py-2 text-xs text-white/80 font-medium">
                  Daytime Solar Panel &amp; Pole Installation
                </figcaption>
              </figure>
              <figure className="rounded-2xl overflow-hidden border border-white/15 bg-[#0B3025]">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="/img/Rural%20Infastucture/39f57b93-09f4-49a2-95b8-f9d7e614e65e.JPG"
                    alt="Nighttime illumination from village solar street light"
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-3.5 py-2 text-xs text-white/80 font-medium">
                  Nighttime Village Street Illumination
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            SECTION 6: 7 FACILITIES BUILT FOR SCHOOLS & VILLAGES (BENTO SHOWCASE)
        ═══════════════════════════════════════════════════════════════════════ */}
        <section id="facilities" aria-labelledby="facilities-heading" className="scroll-mt-28 space-y-8">
          <div className="max-w-3xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A]">
              KEY INFRASTRUCTURE FACILITIES
            </span>
            <h2
              id="facilities-heading"
              className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025]"
            >
              Facilities Across Schools &amp; Villages
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {SEVEN_FACILITIES.map((item) => (
              <div
                key={item.step}
                className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] bg-white rounded-2xl overflow-hidden shadow-xs border border-[#DCE7DF] hover:shadow-md transition-all flex flex-col group"
              >
                <div className="relative w-full aspect-[16/10] bg-[#0B3025] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#0B3025]/90 text-white text-[10px] font-bold uppercase tracking-wider border border-white/20">
                      {item.step}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F47B2A] text-white text-[10px] font-bold uppercase tracking-wider">
                      {item.badge}
                    </span>
                  </div>
                </div>
                <div className="p-5 space-y-2 flex-1">
                  <h3 className="font-heading text-lg font-bold text-[#0B3025]">
                    {item.title}
                  </h3>
                  <p className="font-body text-[#202B26]/80 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            SECTION 7: DEDICATED SANITATION FACILITY SECTION
        ═══════════════════════════════════════════════════════════════════════ */}
        <section
          id="sanitation"
          aria-labelledby="sanitation-heading"
          className="scroll-mt-28 bg-white rounded-3xl p-6 sm:p-10 border border-[#DCE7DF] shadow-xs space-y-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F47B2A] bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                <SproutIcon size={14} />
                <span>HYGIENE &amp; CLEAN WATER</span>
              </span>
              <h2
                id="sanitation-heading"
                className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025]"
              >
                Sanitation Facility
              </h2>
              <p className="font-body text-[#202B26]/85 text-sm sm:text-base leading-relaxed">
                Clean toilet blocks and water tanks have been built in schools and villages to support daily cleanliness, good health, and dignity for all.
              </p>
              <ul className="space-y-2.5 text-sm text-[#202B26]/85 pt-1">
                {[
                  "Clean toilet blocks in schools and villages",
                  "Overhead and underground water storage tanks",
                  "Clean drinking water stations for daily student hygiene",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircleIcon size={16} className="text-[#174B38] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                {
                  src: "/img/Rural%20Infastucture/WhatsApp%20Image%202026-12-15%20at%209.56.31%20PM.jpeg",
                  alt: "Sanitation Facility Toilet Block and Overhead Tank",
                },
                {
                  src: "/img/Rural%20Infastucture/WhatsApp%20Image%202026-12-15%20at%209.56.32%20PM.jpeg",
                  alt: "Village Underground Water Storage Tank",
                },
                {
                  src: "/img/Rural%20Infastucture/WhatsApp%20Image%202026-12-15%20at%209.57.44%20PM.jpeg",
                  alt: "School Clean Drinking Water Station",
                },
              ].map((img) => (
                <div
                  key={img.src}
                  className="relative aspect-[4/3] sm:aspect-[3/4] rounded-2xl overflow-hidden border border-[#DCE7DF] bg-[#F8F7F2]"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 250px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            SECTION 8: AUTHENTIC INFRASTRUCTURE GALLERY (WITH LIGHTBOX)
        ═══════════════════════════════════════════════════════════════════════ */}
        <section aria-labelledby="infra-gallery-heading" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A]">
                FIELD DOCUMENTATION
              </span>
              <h2
                id="infra-gallery-heading"
                className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025] mt-1"
              >
                Infrastructure Project Gallery
              </h2>
              <p className="text-sm text-[#64716A] mt-1">
                Authentic photographs from Swadeep&rsquo;s schools, Anganwadis, solar installations, and sanitation projects.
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

          {galleryLimit < infraPhotos.length && (
            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setGalleryLimit((prev) => prev + 12)}
                className="px-6 py-2.5 rounded-full bg-white hover:bg-[#0B3025] text-[#0B3025] hover:text-white border border-[#0B3025]/25 text-xs sm:text-sm font-bold transition-colors"
              >
                Load More Field Photos ({infraPhotos.length - galleryLimit} remaining)
              </button>
            </div>
          )}
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            SECTION 9: COLLABORATION CTA
        ═══════════════════════════════════════════════════════════════════════ */}
        <section className="relative rounded-3xl overflow-hidden bg-[#0B3025] text-white p-8 sm:p-12 text-center shadow-xl">
          <div className="absolute inset-0 z-0 pointer-events-none opacity-25">
            <Image
              src="/images/programs/infrastructure-1.jpg"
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

      {/* Accessible Photo Lightbox */}
      {lightboxIndex !== null && infraPhotos[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Infrastructure field photo viewer"
          className="fixed inset-0 z-[100] bg-black/90 text-white flex flex-col justify-between p-4 sm:p-6"
          onClick={closeLightbox}
        >
          <div className="flex items-center justify-between" onClick={(e) => e.stopPropagation()}>
            <span className="text-xs sm:text-sm font-mono text-white/80">
              {lightboxIndex + 1} / {infraPhotos.length}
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
                src={infraPhotos[lightboxIndex].src}
                alt={infraPhotos[lightboxIndex].alt}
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
            {infraPhotos[lightboxIndex].caption}
          </p>
        </div>
      )}
    </main>
  );
}
