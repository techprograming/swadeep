"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BookOpenIcon,
  DownloadIcon,
  ExternalLinkIcon,
  CameraIcon,
  YoutubeIcon,
  ReceiptTextIcon,
} from "@/components/ui/Icons";
import DocumentPreviewModal, { PreviewDocument } from "@/components/ui/DocumentPreviewModal";

const CASE_STUDIES: (PreviewDocument & {
  coverImage: string;
  badgeEn: string;
})[] = [
  {
    id: "cs-lamp-dh-2025-26",
    title: "Case Stories – LAMP & Dental Health (2025–2026)",
    category: "Field Case Studies",
    size: "1.01 MB",
    fileUrl: "/publications/case-studies/CASE-STORIES-LAMP-DH-2025-2026.pdf",
    coverImage: "/publications/covers/CASE-STORIES-LAMP-DH-2025-2026.jpg",
    badgeEn: "Case Study 2025–26",
    description:
      "Documented grassroots impact stories and beneficiary case studies from Swadeep's LAMP Education and Dental Health programs (2025–2026).",
  },
];

export default function CaseStudyPage() {
  const [previewDoc, setPreviewDoc] = useState<PreviewDocument | null>(null);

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
                  onClick={() => setPreviewDoc(cs)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setPreviewDoc(cs);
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
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                  <div className="absolute top-3 left-4 z-20">
                    <span className="inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#0B3025]/90 backdrop-blur-md text-white border border-white/20 shadow-sm">
                      {cs.badgeEn}
                    </span>
                  </div>

                  <div className="absolute top-3 right-3 z-20">
                    <span className="inline-block px-2 py-0.5 rounded bg-black/75 backdrop-blur-md text-white text-[10px] font-mono font-bold">
                      {cs.size}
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

                  <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-neutral-100">
                    <button
                      type="button"
                      onClick={() => setPreviewDoc(cs)}
                      className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-cream hover:bg-forest-50 text-[#0B3025] border border-forest/15 text-xs font-semibold transition-all"
                    >
                      <ExternalLinkIcon size={12} />
                      <span>Preview</span>
                    </button>

                    <a
                      href={cs.fileUrl}
                      download
                      className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#0B3025] hover:bg-[#174B38] text-white text-xs font-semibold transition-all shadow-xs"
                    >
                      <DownloadIcon size={12} />
                      <span>Download</span>
                    </a>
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

      {/* PDF Preview Modal */}
      <DocumentPreviewModal
        isOpen={!!previewDoc}
        document={previewDoc}
        onClose={() => setPreviewDoc(null)}
      />
    </main>
  );
}
