"use client";

import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { PROGRAMS_DATA } from "@/lib/programsData";
import { GALLERY_ITEMS } from "@/lib/galleryData";
import { useLanguage } from "@/context/LanguageContext";
import {
  BriefcaseIcon,
  CheckCircleIcon,
  CompassIcon,
  FishIcon,
  UsersGroupIcon,
  GraduationCapIcon,
  MapPinIcon,
  ShieldCheckIcon,
  BookOpenIcon,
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

const FISHING_EQUIPMENT = [
  "Ice box",
  "Solar dryer",
  "Solar boat light",
  "Tarpaulin",
  "Toilet facility",
  "Individual first aid box",
  "Boat first aid box",
  "Instruments for packaging",
  "Gloves",
];

const SHG_TOPICS = [
  "Fish drying",
  "Formation of micro enterprise",
  "Saving of money",
  "Product quality, packaging & marketing",
  "Coastal security",
  "Awareness of education for parents",
];

const GOVT_PROCESS_STEPS = [
  { step: "01", title: "Scheme awareness" },
  { step: "02", title: "Documentation assistance" },
  { step: "03", title: "Application guidance" },
  { step: "04", title: "Community support" },
];

const GOVT_DOCUMENTS = [
  "Fishing license",
  "Boat license",
  "PAN card",
  "Aadhar card",
  "E-Shram card",
  "Kissan credit card",
];

export default function LivelihoodProgramPage() {
  const { t } = useLanguage();
  const program = PROGRAMS_DATA.livelihood;

  const [galleryLimit, setGalleryLimit] = useState<number>(8);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const livelihoodPhotos = useMemo(() => {
    const featured = [
      {
        src: "/images/programs/livelihood-main.jpg",
        alt: "Coastal Fishermen Livelihood Development",
        caption: "Coastal Fisheries Livelihood Development",
      },
      {
        src: "/images/programs/fisheries-info-center.jpg",
        alt: "Fisheries Information Center at Tragadi Port",
        caption: "Fisheries Information Center at Tragadi Port",
      },
      {
        src: "/images/programs/fishermen-training.jpg",
        alt: "Women Self-Help Group Training & Capacity Building",
        caption: "Women SHG Training & Capacity Building",
      },
      {
        src: "/img/best-2025-26/livelihood-fisheries-bicycle-kit.jpg",
        alt: "Fisheries Equipment & Livelihood Support",
        caption: "Fisheries Equipment & Ice Box Support",
      },
      {
        src: "/img/best-2025-26/livelihood-women-sewing-distribution.jpg",
        alt: "Women Livelihood & Self-Reliance Support",
        caption: "Women Self-Reliance & Micro-Enterprise Support",
      },
      {
        src: "/img/best-2025-26/livelihood-community-event.jpg",
        alt: "Coastal Community Livelihood Gathering",
        caption: "Community Mobilization & Livelihood Awareness",
      },
    ];

    const fromGallery = GALLERY_ITEMS.filter((item) => item.category === "Livelihood").map(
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

  const visiblePhotos = livelihoodPhotos.slice(0, galleryLimit);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const nextPhoto = useCallback(() => {
    setLightboxIndex((idx) => (idx === null ? null : (idx + 1) % livelihoodPhotos.length));
  }, [livelihoodPhotos.length]);

  const prevPhoto = useCallback(() => {
    setLightboxIndex((idx) =>
      idx === null ? null : (idx - 1 + livelihoodPhotos.length) % livelihoodPhotos.length
    );
  }, [livelihoodPhotos.length]);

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
          SECTION 1: HERO
      ═══════════════════════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="livelihood-hero-heading"
        className="relative bg-[#0B3025] text-white py-16 sm:py-24 overflow-hidden"
      >
        <div className="absolute inset-0 z-0 pointer-events-none opacity-35">
          <Image
            src="/images/programs/livelihood-main.jpg"
            alt="Coastal Fishing Community Livelihood Program"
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
              <BriefcaseIcon size={14} />
              <span>{program.eyebrow}</span>
            </span>

            <h1
              id="livelihood-hero-heading"
              className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight"
            >
              {program.title}
            </h1>

            <p className="font-body text-base sm:text-lg text-white/90 leading-relaxed">
              {program.summary}
            </p>
          </div>

          <nav aria-label="Livelihood sections" className="pt-2 flex flex-wrap gap-2">
            {[
              { href: "#fisheries-development", label: "01 • Fisheries" },
              { href: "#info-center", label: "02 • Information Center" },
              { href: "#equipment", label: "03 • Equipment" },
              { href: "#women-shgs", label: "04 • Women's SHGs" },
              { href: "#govt-schemes", label: "05 • Govt. Schemes" },
              { href: "#sagar-shala", label: "06 • Sagar Shala" },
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

      <div className="container-wide section-padding max-w-6xl mx-auto py-12 sm:py-16 space-y-16">
        {/* ═══════════════════════════════════════════════════════════════════════
            SECTION 2: IMPACT STATISTICS (4 BENTO CARDS)
        ═══════════════════════════════════════════════════════════════════════ */}
        <section aria-labelledby="livelihood-stats-heading" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A]">
                COASTAL &amp; LIVELIHOOD REACH
              </span>
              <h2
                id="livelihood-stats-heading"
                className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025] mt-1"
              >
                Sustainable Livelihood Impact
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
            SECTION 3: FISHERIES LIVELIHOOD DEVELOPMENT
        ═══════════════════════════════════════════════════════════════════════ */}
        <section
          id="fisheries-development"
          aria-labelledby="fisheries-heading"
          className="scroll-mt-28 bg-white rounded-3xl p-6 sm:p-10 border border-[#DCE7DF] shadow-xs space-y-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#F47B2A] bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                COASTAL &amp; FISHERIES LIVELIHOOD
              </span>
              <h2
                id="fisheries-heading"
                className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025]"
              >
                Fisheries Livelihood Development
              </h2>
              <p className="font-body text-[#202B26]/85 text-sm sm:text-base leading-relaxed">
                The fishery sector has witnessed serious crises during the last decade owing to its limitations to adjust to the changing environment. It is caught in a net of interrelated problems like lack of finance, lack of storage facilities, lack of awareness of market information, uncertain quality of fish, low level of education among fishermen, lack of availability of other and alternative profitable occupations, inadequate income, relatively high level of expenditure, extremes of climate and many more.
              </p>
              <p className="font-body text-[#202B26]/85 text-sm sm:text-base leading-relaxed">
                Gujarat is India&rsquo;s largest marine fish producer, mostly due to its 1640 km long coastline supports four lakh population of fishermen and women. Three fishing communities are predominant in Gujarat. They are Kharvas, Kolis and Macchiyaras. Swadeep has been working since year 2013 for the upliftment of fishermen community in Mundra, Kutch and later at Jafrabad Taluka in Amreli. The objective of fisheries livelihood project is to ensure holistic development of livelihood option for fishermen.
              </p>

              <div className="flex flex-wrap gap-2.5 pt-2">
                {["Mundra, Kutch (Since 2013)", "Jafrabad Taluka, Amreli", "1,640 km Gujarat Coastline"].map(
                  (loc) => (
                    <span
                      key={loc}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F8F7F2] border border-[#DCE7DF] text-xs font-semibold text-[#0B3025]"
                    >
                      <MapPinIcon size={13} className="text-[#F47B2A]" />
                      <span>{loc}</span>
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden shadow-md border border-[#DCE7DF] bg-[#F8F7F2] group">
                <Image
                  src="/images/programs/livelihood-main.jpg"
                  alt="Livelihood - Coastal Fishermen Development"
                  width={800}
                  height={533}
                  className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            SECTION 4: FISHERIES INFORMATION CENTER
        ═══════════════════════════════════════════════════════════════════════ */}
        <section
          id="info-center"
          aria-labelledby="info-center-heading"
          className="scroll-mt-28 bg-gradient-to-br from-[#0B3025] to-[#174B38] text-white rounded-3xl overflow-hidden shadow-md grid grid-cols-1 lg:grid-cols-12"
        >
          <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-[#0B3025] group overflow-hidden">
            <Image
              src="/images/programs/fisheries-info-center.jpg"
              alt="Fisheries Information Center at Tragadi Port"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>

          <div className="lg:col-span-7 p-6 sm:p-10 space-y-5 flex flex-col justify-center">
            <span className="inline-flex items-center gap-1.5 w-fit px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[#F47B2A] text-xs font-bold uppercase tracking-wider">
              <CompassIcon size={13} />
              <span>TRAGADI PORT HUB</span>
            </span>

            <h2
              id="info-center-heading"
              className="font-heading text-2xl sm:text-3xl font-extrabold text-white"
            >
              Fisheries Information Center:
            </h2>

            <p className="font-body text-white/90 text-sm sm:text-base leading-relaxed">
              Swadeep has provided a one stop solution at just some foot steps away from their residences to get the proper scientific information about the fishing, types of fishes, the method of drying for better quality, product branding, market linkages and better price of the product. It has now also become a great resource for meeting and training accommodation at Tragadi port.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-2">
              {[
                "Scientific fishing info",
                "Types of fishes",
                "Fish drying methods",
                "Product branding",
                "Market linkages",
                "Training accommodation",
              ].map((tag) => (
                <div
                  key={tag}
                  className="px-3 py-2 rounded-xl bg-white/10 border border-white/15 text-xs font-semibold text-white/95 flex items-center gap-2"
                >
                  <FishIcon size={14} className="text-[#F47B2A] shrink-0" />
                  <span>{tag}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            SECTION 5: FISHING EQUIPMENT & BASIC AMENITIES
        ═══════════════════════════════════════════════════════════════════════ */}
        <section
          id="equipment"
          aria-labelledby="equipment-heading"
          className="scroll-mt-28 bg-white rounded-3xl p-6 sm:p-10 border border-[#DCE7DF] shadow-xs space-y-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A]">
                FIELD TOOLS &amp; SAFETY AIDS
              </span>
              <h2
                id="equipment-heading"
                className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025]"
              >
                Providing aids and fishing equipment:
              </h2>
              <p className="font-body text-[#202B26]/85 text-sm sm:text-base leading-relaxed">
                Swadeep identified the problems of fishermen community at Tragadi port and tried to better equip the fishermen with Ice box, solar dryer, solar boat light, tarpaulin, toilet facility, Individual first aid box, boat first aid box, instruments for packaging, gloves, and many more.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {FISHING_EQUIPMENT.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 p-3.5 rounded-xl bg-[#F8F7F2] border border-[#DCE7DF] hover:border-[#174B38]/40 transition-colors"
                  >
                    <CheckCircleIcon size={16} className="text-[#174B38] shrink-0" />
                    <span className="text-xs sm:text-sm font-semibold text-[#0B3025]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden shadow-md border border-[#DCE7DF] bg-[#F8F7F2] group">
                <Image
                  src="/img/best-2025-26/livelihood-fisheries-bicycle-kit.jpg"
                  alt="Fishing Equipment and Insulated Ice Boxes"
                  width={1544}
                  height={875}
                  className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            SECTION 6: WOMEN'S SELF-HELP GROUPS (SHGs)
        ═══════════════════════════════════════════════════════════════════════ */}
        <section
          id="women-shgs"
          aria-labelledby="shg-heading"
          className="scroll-mt-28 bg-white rounded-3xl p-6 sm:p-10 border border-[#DCE7DF] shadow-xs space-y-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl overflow-hidden shadow-md border border-[#DCE7DF] bg-[#F8F7F2] group">
                <Image
                  src="/images/programs/fishermen-training.jpg"
                  alt="Training and Capacity Building of Fishermen and Women"
                  width={800}
                  height={533}
                  className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-xs border border-[#DCE7DF] bg-[#F8F7F2] group">
                <Image
                  src="/img/best-2025-26/livelihood-women-sewing-distribution.jpg"
                  alt="Women Self-Help Group Empowerment"
                  width={1599}
                  height={1200}
                  className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F47B2A] bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                <UsersGroupIcon size={14} />
                <span>WOMEN&rsquo;S EMPOWERMENT • 3 SHGs</span>
              </span>
              <h2
                id="shg-heading"
                className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025]"
              >
                Training and Capacity Building of Fishermen/Women:
              </h2>
              <p className="font-body text-[#202B26]/85 text-sm sm:text-base leading-relaxed">
                To strengthen the women of fishermen community at Tragadi port, 3 SHGs (Self Help Group) has been formed and the women are trained enough to develop quality products, packaging and marketing at their own. The trainings are conducted regularly for the topics like fish drying, formation of micro enterprise, saving of money, coastal security and awareness of education for parents.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {SHG_TOPICS.map((topic) => (
                  <div
                    key={topic}
                    className="flex items-center gap-2.5 p-3.5 rounded-xl bg-[#F8F7F2] border border-[#DCE7DF]"
                  >
                    <CheckCircleIcon size={16} className="text-[#F47B2A] shrink-0" />
                    <span className="text-xs sm:text-sm font-semibold text-[#0B3025]">{topic}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            SECTION 7: GOVERNMENT SCHEMES & DOCUMENTATION SUPPORT
        ═══════════════════════════════════════════════════════════════════════ */}
        <section
          id="govt-schemes"
          aria-labelledby="govt-heading"
          className="scroll-mt-28 bg-white rounded-3xl p-6 sm:p-10 border border-[#DCE7DF] shadow-xs space-y-8"
        >
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A]">
              PUBLIC WELFARE LINKAGES
            </span>
            <h2
              id="govt-heading"
              className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025]"
            >
              Government Scheme and collaborations:
            </h2>
            <p className="font-body text-[#202B26]/85 text-sm sm:text-base leading-relaxed">
              The govt. is providing so many schemes for fishermen community at Tragadi port to help them in different areas. Swadeep is providing the connections between these two ends by spreading awareness of the related schemes, helping them in official paper works and being with them in any difficulty anyway in the procedure. Swadeep organizes the camps at Tragadi port to help them get the documents like Fishing license, Boat license, PAN card, Aadhar card, E-Shram card and Kissan credit card.
            </p>
          </div>

          {/* 4-Step Visual Process */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {GOVT_PROCESS_STEPS.map((s) => (
              <div
                key={s.step}
                className="p-4 rounded-2xl bg-[#F8F7F2] border border-[#DCE7DF] space-y-1.5"
              >
                <span className="font-mono text-xs font-bold text-[#F47B2A]">STEP {s.step}</span>
                <div className="font-heading font-bold text-sm text-[#0B3025]">{s.title}</div>
              </div>
            ))}
          </div>

          {/* 6 Supported Documents */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2 border-t border-[#DCE7DF]">
            {GOVT_DOCUMENTS.map((doc) => (
              <div
                key={doc}
                className="p-3 rounded-xl bg-[#0B3025] text-white text-center text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <ShieldCheckIcon size={14} className="text-[#F47B2A] shrink-0" />
                <span>{doc}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            SECTION 8: SAGAR SHALA & COVID-19 LIVELIHOOD SUPPORT
        ═══════════════════════════════════════════════════════════════════════ */}
        <section id="sagar-shala" aria-labelledby="sagar-shala-heading" className="scroll-mt-28 space-y-8">
          {/* Sagar Shala Card */}
          <article className="bg-white rounded-3xl overflow-hidden border border-[#DCE7DF] shadow-xs grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-[#F8F7F2] group overflow-hidden">
              <Image
                src="/images/programs/sagar-shala.jpg"
                alt="Sagar Shala at Tragadi Port"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-10 space-y-5 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-[#F47B2A] text-xs font-bold uppercase tracking-wider">
                  <GraduationCapIcon size={14} />
                  <span>COASTAL EDUCATION • 120 STUDENTS</span>
                </span>
              </div>

              <h2
                id="sagar-shala-heading"
                className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025]"
              >
                Sagar Shala:
              </h2>

              <p className="font-body text-[#202B26]/85 text-sm sm:text-base leading-relaxed">
                Sagarshala is functioning in coordination with Sarva Shiksha Abhiyan for the children of the families of fishermen living on Tragadi port. In which children are taught by teachers for STP class from government education department. Children&rsquo;s educational materials and in-school infrastructure supports are provided by CGPL with the implementation support of Swadeep. Total 120 students are registered in Sagarshala.
              </p>

              <div className="pt-1">
                <Link
                  href="/programs/education"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0B3025] hover:bg-[#174B38] text-white text-xs sm:text-sm font-bold transition-colors"
                >
                  <BookOpenIcon size={14} />
                  <span>Explore Swadeep&rsquo;s Education Program →</span>
                </Link>
              </div>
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
            SECTION 9: AUTHENTIC LIVELIHOOD PHOTO GALLERY (WITH LIGHTBOX)
        ═══════════════════════════════════════════════════════════════════════ */}
        <section aria-labelledby="livelihood-gallery-heading" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A]">
                FIELD DOCUMENTATION
              </span>
              <h2
                id="livelihood-gallery-heading"
                className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025] mt-1"
              >
                Livelihood &amp; Coastal Field Gallery
              </h2>
              <p className="text-sm text-[#64716A] mt-1">
                Authentic field photographs from Swadeep&rsquo;s fisheries, SHG, and coastal livelihood initiatives.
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

          {galleryLimit < livelihoodPhotos.length && (
            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setGalleryLimit((prev) => prev + 12)}
                className="px-6 py-2.5 rounded-full bg-white hover:bg-[#0B3025] text-[#0B3025] hover:text-white border border-[#0B3025]/25 text-xs sm:text-sm font-bold transition-colors"
              >
                Load More Field Photos ({livelihoodPhotos.length - galleryLimit} remaining)
              </button>
            </div>
          )}
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            SECTION 10: COLLABORATION CTA
        ═══════════════════════════════════════════════════════════════════════ */}
        <section className="relative rounded-3xl overflow-hidden bg-[#0B3025] text-white p-8 sm:p-12 text-center shadow-xl">
          <div className="absolute inset-0 z-0 pointer-events-none opacity-25">
            <Image
              src="/images/programs/livelihood-main.jpg"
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
      {lightboxIndex !== null && livelihoodPhotos[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Livelihood field photo viewer"
          className="fixed inset-0 z-[100] bg-black/90 text-white flex flex-col justify-between p-4 sm:p-6"
          onClick={closeLightbox}
        >
          <div className="flex items-center justify-between" onClick={(e) => e.stopPropagation()}>
            <span className="text-xs sm:text-sm font-mono text-white/80">
              {lightboxIndex + 1} / {livelihoodPhotos.length}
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
                src={livelihoodPhotos[lightboxIndex].src}
                alt={livelihoodPhotos[lightboxIndex].alt}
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
            {livelihoodPhotos[lightboxIndex].caption}
          </p>
        </div>
      )}
    </main>
  );
}
