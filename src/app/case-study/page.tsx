"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BookOpenIcon,
  ExternalLinkIcon,
  CameraIcon,
  YoutubeIcon,
  ReceiptTextIcon,
} from "@/components/ui/Icons";

interface CaseStudyItem {
  id: string;
  title: string;
  category: string;
  totalPages: number;
  pageBasePath: string;
  coverImage: string;
  badgeEn: string;
  description: string;
}

const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "cs-lamp-dh-2025-26",
    title: "Case Stories – LAMP & Dental Health (2025–2026)",
    category: "Field Case Studies",
    totalPages: 15,
    pageBasePath: "/publications/case-studies/lamp-dh-2025-26",
    coverImage: "/publications/covers/CASE-STORIES-LAMP-DH-2025-2026.jpg",
    badgeEn: "Case Study 2025–26",
    description:
      "Documented grassroots impact stories and beneficiary case studies from Swadeep's LAMP Education and Dental Health programs (2025–2026).",
  },
  {
    id: "cs-balsarthi",
    title: "Case Studies – Balsarthi",
    category: "Early Childhood Education (ICDS)",
    totalPages: 6,
    pageBasePath: "/publications/case-studies/balsarthi",
    coverImage: "/publications/covers/Case-Studies-Balsarthi.jpg",
    badgeEn: "Balsarthi Case Study",
    description:
      "Field case studies highlighting Swadeep's Balsarthi pre-primary education, ICDS Anganwadi strengthening, and joyful early childhood learning.",
  },
  {
    id: "cs-education",
    title: "Case Study – Education",
    category: "School Education",
    totalPages: 3,
    pageBasePath: "/publications/case-studies/education",
    coverImage: "/publications/covers/Case-Study-Education.jpg",
    badgeEn: "Education Case Study",
    description:
      "Documented field case study capturing educational progress, student learning outcomes, and community engagement.",
  },
  {
    id: "cs-girls-education",
    title: "Case Study – Girls Education",
    category: "Girls' Education & Empowerment",
    totalPages: 1,
    pageBasePath: "/publications/case-studies/girls-education",
    coverImage: "/publications/covers/Case-Study-Girls-Education.jpg",
    badgeEn: "Girls Education",
    description:
      "Case story highlighting Swadeep's support for girls' education, school retention, and academic encouragement.",
  },
];

function getPageSrc(basePath: string, pageNum: number) {
  return `${basePath}/page-${String(pageNum).padStart(2, "0")}.jpg`;
}

export default function CaseStudyPage() {
  const [activeStudy, setActiveStudy] = useState<CaseStudyItem | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [zoom, setZoom] = useState<number>(100);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const openViewer = useCallback((study: CaseStudyItem) => {
    setActiveStudy(study);
    setCurrentPage(1);
    setZoom(100);
  }, []);

  const closeViewer = useCallback(() => {
    setActiveStudy(null);
  }, []);

  const handleZoomIn = useCallback(() => {
    setZoom((z) => Math.min(250, z + 25));
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoom((z) => Math.max(50, z - 25));
  }, []);

  const handleResetZoom = useCallback(() => {
    setZoom(100);
  }, []);

  const goToPage = useCallback(
    (page: number) => {
      if (!activeStudy) return;
      const clamped = Math.max(1, Math.min(activeStudy.totalPages, page));
      setCurrentPage(clamped);
      scrollContainerRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    },
    [activeStudy]
  );

  // Lock body scroll and block copy/save/print shortcuts while full-screen viewer is open
  useEffect(() => {
    if (!activeStudy) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeViewer();
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goToPage(currentPage + 1);
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToPage(currentPage - 1);
        return;
      }
      if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        handleZoomIn();
        return;
      }
      if (e.key === "-") {
        e.preventDefault();
        handleZoomOut();
        return;
      }
      // Block Ctrl/Cmd + C, S, P, A, U
      if ((e.ctrlKey || e.metaKey) && ["c", "s", "p", "a", "u"].includes(e.key.toLowerCase())) {
        e.preventDefault();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeStudy, currentPage, closeViewer, goToPage, handleZoomIn, handleZoomOut]);

  return (
    <main id="main-content" className="pt-32 sm:pt-36 lg:pt-40 pb-20 bg-cream min-h-screen">
      {/* 1. Editorial Hero */}
      <section className="relative bg-[#0B3025] text-white overflow-hidden py-12 sm:py-16">
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
          <div className="absolute -top-12 -right-12 w-96 h-96 rounded-full border-2 border-white" />
          <div className="absolute bottom-0 left-10 w-72 h-72 rounded-full border border-white" />
        </div>

        <div className="relative z-10 container-wide section-padding max-w-6xl mx-auto space-y-4">
          <div className="max-w-3xl space-y-2">
            <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white/10 border border-white/20 text-[#F47B2A]">
              RESOURCES • CASE STUDIES
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Case Study
            </h1>
            <p className="font-body text-sm sm:text-base text-white/85 leading-relaxed">
              Real grassroots stories, field evaluations, and documented community outcomes from Swadeep Shikshan Vikas Sanstha&rsquo;s programs across Gujarat.
            </p>
          </div>
        </div>
      </section>

      <div className="container-wide section-padding max-w-6xl mx-auto py-12 sm:py-16 space-y-12">
        {/* Case Study Cards Grid */}
        <section aria-label="Case Studies Grid">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CASE_STUDIES.map((cs) => (
              <div
                key={cs.id}
                className="group relative flex flex-col bg-white rounded-2xl border border-neutral-200/90 shadow-xs hover:shadow-xl hover:border-neutral-300 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                {/* Cover Display */}
                <div
                  onClick={() => openViewer(cs)}
                  onContextMenu={(e) => e.preventDefault()}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openViewer(cs);
                    }
                  }}
                  aria-label={`Preview ${cs.title}`}
                  className="relative w-full aspect-[3/4] bg-neutral-100 overflow-hidden cursor-pointer select-none border-b border-neutral-200/80"
                >
                  <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-black/25 via-black/10 to-transparent z-10 pointer-events-none" />
                  <div className="absolute right-0 top-3 bottom-3 w-1 bg-cream/90 border-l border-neutral-300/40 z-10 pointer-events-none" />

                  <Image
                    src={cs.coverImage}
                    alt={cs.title}
                    fill
                    draggable={false}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 pointer-events-none"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                  <div className="absolute top-3 left-4 z-20">
                    <span className="inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#0B3025]/90 backdrop-blur-md text-white border border-white/20 shadow-sm">
                      {cs.badgeEn}
                    </span>
                  </div>

                  <div className="absolute top-3 right-3 z-20">
                    <span className="inline-block px-2 py-0.5 rounded bg-black/75 backdrop-blur-md text-white text-[10px] font-mono font-bold">
                      {cs.totalPages} Pages
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#F47B2A]">
                      {cs.category}
                    </span>
                    <h2 className="font-heading text-lg font-bold text-[#0B3025] leading-snug">
                      {cs.title}
                    </h2>
                    <p className="font-body text-xs sm:text-sm text-charcoal/75 leading-relaxed">
                      {cs.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-neutral-100">
                    <button
                      type="button"
                      onClick={() => openViewer(cs)}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#0B3025] hover:bg-[#174B38] text-white text-xs sm:text-sm font-semibold transition-all shadow-xs"
                    >
                      <ExternalLinkIcon size={14} />
                      <span>Preview Case Study ({cs.totalPages} Pages)</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Cross-Resources Navigation */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-forest/10 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-heading text-lg font-bold text-[#0B3025]">
              Explore More Swadeep Resources
            </h3>
            <p className="text-xs sm:text-sm text-charcoal/70 mt-0.5">
              Browse annual reports, publications, field photographs, and official videos.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/resources"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-cream hover:bg-forest-50 text-[#0B3025] border border-forest/15 transition-colors"
            >
              <ReceiptTextIcon size={14} />
              <span>Reports</span>
            </Link>
            <Link
              href="/publications"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-cream hover:bg-forest-50 text-[#0B3025] border border-forest/15 transition-colors"
            >
              <BookOpenIcon size={14} />
              <span>Publications</span>
            </Link>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-cream hover:bg-forest-50 text-[#0B3025] border border-forest/15 transition-colors"
            >
              <CameraIcon size={14} />
              <span>Gallery</span>
            </Link>
            <Link
              href="/videos"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-cream hover:bg-forest-50 text-[#0B3025] border border-forest/15 transition-colors"
            >
              <YoutubeIcon size={14} />
              <span>Videos</span>
            </Link>
          </div>
        </section>
      </div>

      {/* Full-Screen Protected Read-Only Case Study Viewer */}
      {activeStudy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeStudy.title}
          onContextMenu={(e) => e.preventDefault()}
          onCopy={(e) => e.preventDefault()}
          onCut={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
          className="fixed inset-0 z-[100] bg-[#0B1411] text-white flex flex-col select-none print:hidden"
        >
          {/* Top Full-Screen Control Bar */}
          <header className="shrink-0 bg-[#0B3025] border-b border-white/15 px-3 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            {/* Title & Read-Only Badge */}
            <div className="min-w-0 flex items-center gap-2.5">
              <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#F47B2A] text-white shrink-0">
                View Only
              </span>
              <h2 className="font-heading text-sm sm:text-base font-bold text-white truncate max-w-[200px] sm:max-w-md">
                {activeStudy.title}
              </h2>
            </div>

            {/* Page Navigation + Total Pages */}
            <div className="flex items-center gap-1.5 bg-white/10 rounded-full px-2 py-1 border border-white/15">
              <button
                type="button"
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage <= 1}
                aria-label="Previous page"
                className="px-2.5 py-1 rounded-full text-xs font-bold hover:bg-white/15 disabled:opacity-40 disabled:pointer-events-none transition-colors"
              >
                ← Prev
              </button>
              <span className="px-2 text-xs font-mono font-bold text-white whitespace-nowrap">
                Page {currentPage} of {activeStudy.totalPages}
              </span>
              <button
                type="button"
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage >= activeStudy.totalPages}
                aria-label="Next page"
                className="px-2.5 py-1 rounded-full text-xs font-bold hover:bg-white/15 disabled:opacity-40 disabled:pointer-events-none transition-colors"
              >
                Next →
              </button>
            </div>

            {/* Zoom Controls + Close Window */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 bg-white/10 rounded-full px-2 py-1 border border-white/15">
                <button
                  type="button"
                  onClick={handleZoomOut}
                  disabled={zoom <= 50}
                  aria-label="Zoom out"
                  title="Zoom Out (-)"
                  className="w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold hover:bg-white/15 disabled:opacity-40 disabled:pointer-events-none transition-colors"
                >
                  −
                </button>
                <button
                  type="button"
                  onClick={handleResetZoom}
                  title="Reset zoom to 100%"
                  className="px-2 text-xs font-mono font-bold text-white hover:text-[#F47B2A] transition-colors min-w-[3.25rem] text-center"
                >
                  {zoom}%
                </button>
                <button
                  type="button"
                  onClick={handleZoomIn}
                  disabled={zoom >= 250}
                  aria-label="Zoom in"
                  title="Zoom In (+)"
                  className="w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold hover:bg-white/15 disabled:opacity-40 disabled:pointer-events-none transition-colors"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={closeViewer}
                aria-label="Close case study viewer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F47B2A] hover:bg-[#E06A1B] text-white text-xs sm:text-sm font-bold shadow-md transition-colors"
              >
                <span>✕</span>
                <span>Close</span>
              </button>
            </div>
          </header>

          {/* Main Full-Screen Scrollable Page Canvas */}
          <div
            ref={scrollContainerRef}
            className="flex-1 overflow-auto p-4 sm:p-8 flex justify-center items-start bg-[#101B17]"
          >
            <div
              className="relative bg-white shadow-2xl rounded-lg overflow-hidden transition-[width] duration-200"
              style={{ width: `${Math.round(820 * (zoom / 100))}px`, maxWidth: "none" }}
            >
              {/* Transparent shield overlay blocks drag/save/selection */}
              <div
                className="absolute inset-0 z-10"
                onContextMenu={(e) => e.preventDefault()}
                onDragStart={(e) => e.preventDefault()}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getPageSrc(activeStudy.pageBasePath, currentPage)}
                alt={`${activeStudy.title} - Page ${currentPage} of ${activeStudy.totalPages}`}
                draggable={false}
                className="w-full h-auto block select-none pointer-events-none"
              />
            </div>
          </div>

          {/* Bottom Quick Page Strip */}
          <footer className="shrink-0 bg-[#0B3025]/95 border-t border-white/15 px-4 py-2 flex items-center justify-center gap-1.5 overflow-x-auto scrollbar-none">
            {Array.from({ length: activeStudy.totalPages }, (_, i) => i + 1).map((pageNum) => (
              <button
                key={pageNum}
                type="button"
                onClick={() => goToPage(pageNum)}
                className={`w-7 h-7 rounded-lg text-xs font-mono font-bold transition-colors shrink-0 ${
                  pageNum === currentPage
                    ? "bg-[#F47B2A] text-white"
                    : "bg-white/10 text-white/75 hover:bg-white/20 hover:text-white"
                }`}
                aria-label={`Go to page ${pageNum}`}
                aria-current={pageNum === currentPage ? "page" : undefined}
              >
                {pageNum}
              </button>
            ))}
          </footer>
        </div>
      )}
    </main>
  );
}
