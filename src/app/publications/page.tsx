"use client";

import React, { useMemo, useState, useCallback } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import {
  BookOpenIcon,
  DownloadIcon,
  ExternalLinkIcon,
} from "@/components/ui/Icons";
import DocumentPreviewModal, { PreviewDocument } from "@/components/ui/DocumentPreviewModal";

type PublicationGroup = "education" | "health" | "livelihood" | "others";

interface PublicationItem extends PreviewDocument {
  groupCategory: PublicationGroup;
  groupCategoryEn: string;
  coverImage?: string;
  badgeEn: string;
}

/* ─── Verified Official Publications with Authentic Cover Images ─── */
const OFFICIAL_PUBLICATIONS: PublicationItem[] = [
  {
    id: "pub-arti",
    title: "Story Book: Arti & The Tooth Fairy",
    category: "Child Health & Storytelling",
    groupCategory: "health",
    groupCategoryEn: "Health",
    size: "12.76 MB",
    fileUrl: "/publications/Story-Book-Arti-Tooth-Fairy.pdf",
    coverImage: "/publications/covers/Story-Book-Arti-Tooth-Fairy.jpg",
    badgeEn: "Illustrated Storybook",
    description:
      "Colorful illustrated children’s storybook encouraging joyful dental hygiene habits, regular brushing techniques, and cavity prevention among primary students.",
  },
  {
    id: "pub-tlm",
    title: "Dental Health Teaching Learning Material (TLM) Book",
    category: "Pedagogy & Healthcare",
    groupCategory: "health",
    groupCategoryEn: "Health",
    size: "1.31 MB",
    fileUrl: "/publications/DH-TLM-book-English.pdf",
    coverImage: "/publications/covers/DH-TLM-book-English.jpg",
    badgeEn: "Educator Manual",
    description:
      "Comprehensive English teaching-learning manual designed for educators, teachers, and health mobilizers to deliver interactive dental hygiene pedagogy.",
  },
  {
    id: "pub-mano-prem-asha",
    title: "Maa No Prem Children’s Rhymes & Poem Book",
    category: "Early Childhood Literature",
    groupCategory: "others",
    groupCategoryEn: "Others",
    size: "1.67 MB",
    fileUrl: "/publications/Ma-no-Prem-Poem-book-asha.pdf",
    coverImage: "/publications/covers/Ma-no-Prem-Poem-book-asha.jpg",
    badgeEn: "Gujarati Rhymes",
    description:
      "Illustrated Gujarati rhymes and emotional verses celebrating motherly affection, family values, and early childhood learning in rural Gujarat.",
  },
  {
    id: "pub-mano-prem-makvana",
    title: "Maa No Prem Poem Collection (Special Edition)",
    category: "Poetry & Literature",
    groupCategory: "others",
    groupCategoryEn: "Others",
    size: "0.09 MB",
    fileUrl: "/publications/Ma-no-Prem-Poem-book-asha-makvana.pdf",
    coverImage: "/publications/covers/Ma-no-Prem-Poem-book-asha-makvana.jpg",
    badgeEn: "Special Poetry Edition",
    description:
      "Dedicated poetic verses and educational reflections authored by grassroots contributor Asha Makvana supporting village learning.",
  },
  {
    id: "pub-manual",
    title: "Swadeep Organizational Manual & Operational Guidelines",
    category: "Governance & SOPs",
    groupCategory: "others",
    groupCategoryEn: "Others",
    size: "0.67 MB",
    fileUrl: "/publications/organizational-manual-swadeep-18.04.23.pdf",
    coverImage: "/publications/covers/organizational-manual-swadeep-18.04.23.jpg",
    badgeEn: "SOP & Governance",
    description:
      "Official institutional standard operating procedures, personnel policies, field management frameworks, and transparency protocols.",
  },
  {
    id: "pub-dh-compiled",
    title: "Dental Health Activity by Children (Compiled)",
    category: "Child Health & Storytelling",
    groupCategory: "health",
    groupCategoryEn: "Health",
    size: "12.60 MB",
    fileUrl: "/publications/DH-Activity-by-Children-Compiled.pdf",
    coverImage: "/publications/covers/DH-Activity-by-Children-Compiled.jpg",
    badgeEn: "Compiled Activities",
    description:
      "Compilation of student-created dental hygiene drawings, stories, and awareness activities from field schools.",
  },
  {
    id: "pub-iec-dh",
    title: "IEC Materials – Dental Health Project",
    category: "Pedagogy & Healthcare",
    groupCategory: "health",
    groupCategoryEn: "Health",
    size: "1.74 MB",
    fileUrl: "/publications/IEC-materials-DH-Project.pdf",
    coverImage: "/publications/covers/IEC-materials-DH-Project.jpg",
    badgeEn: "IEC Toolkit",
    description:
      "Information, Education, and Communication (IEC) posters and visual aids used in Swadeep's rural dental hygiene drives.",
  },
  {
    id: "pub-lamp",
    title: "LAMP Project Publication",
    category: "Education & Mentoring",
    groupCategory: "education",
    groupCategoryEn: "Education",
    size: "2.63 MB",
    fileUrl: "/publications/Lamp-Project.pdf",
    coverImage: "/publications/covers/Lamp-Project.jpg",
    badgeEn: "Project Booklet",
    description:
      "Documentation and field insights from Swadeep's Learning and Mentoring Program (LAMP) initiatives.",
  },
  {
    id: "pub-parents-gu",
    title: "Parents Meeting Module – Gujarati",
    category: "Parent & Community Engagement",
    groupCategory: "education",
    groupCategoryEn: "Education",
    size: "3.23 MB",
    fileUrl: "/publications/Parents-Meeting-Module-Gujarati.pdf",
    coverImage: "/publications/covers/Parents-Meeting-Module-Gujarati.jpg",
    badgeEn: "Gujarati Module",
    description:
      "Illustrated Gujarati training module for conducting effective parents' meetings and strengthening home-school support.",
  },
  {
    id: "pub-parents-en",
    title: "Parents Meeting Module – English",
    category: "Parent & Community Engagement",
    groupCategory: "education",
    groupCategoryEn: "Education",
    size: "2.71 MB",
    fileUrl: "/publications/Parents-Meeting-Module-English.pdf",
    coverImage: "/publications/covers/Parents-Meeting-Module-English.jpg",
    badgeEn: "English Module",
    description:
      "Structured English facilitation module for educators and community mobilizers leading parent engagement meetings.",
  },
  {
    id: "pub-homework-sutrapada",
    title: "Homework Book – Vidhyajyot Sutrapada",
    category: "Student Practice Workbook",
    groupCategory: "education",
    groupCategoryEn: "Education",
    size: "21.07 MB",
    fileUrl: "/publications/Homework-Book-Vidhyajyot-Sutrapada.pdf",
    coverImage: "/publications/covers/Homework-Book-Vidhyajyot-Sutrapada.jpg",
    badgeEn: "Homework Book",
    description:
      "Comprehensive student homework and practice workbook developed under the Vidhyajyot Sutrapada education program.",
  },
  {
    id: "pub-sagarmitra",
    title: "Sagarmitra Introductory Booklet",
    category: "Coastal Livelihood & Fisheries",
    groupCategory: "livelihood",
    groupCategoryEn: "Livelihood",
    size: "21.85 MB",
    fileUrl: "/publications/Sagarmitra-Introductory-booklet.pdf",
    coverImage: "/publications/covers/Sagarmitra-Introductory-booklet.jpg",
    badgeEn: "Coastal Program",
    description:
      "Introductory guide to Swadeep's coastal community empowerment, marine safety, and fishermen livelihood initiatives.",
  },
  {
    id: "pub-fisherfolk-livelihood",
    title: "Enhancing Livelihood of Small Fisherfolk",
    category: "Coastal Livelihood & Fisheries",
    groupCategory: "livelihood",
    groupCategoryEn: "Livelihood",
    size: "0.67 MB",
    fileUrl: "/publications/Enhancing-Livelihood-Small-Fisherfolk.pdf",
    coverImage: "/publications/covers/Enhancing-Livelihood-Small-Fisherfolk.jpg",
    badgeEn: "Livelihood Guide",
    description:
      "Field documentation and strategies for strengthening incomes, fish quality, and resilience among small-scale coastal fisherfolk.",
  },
  {
    id: "pub-financial-literacy",
    title: "Financial Literacy Module for Grassroot Level, Individuals, Groups & SHGs",
    category: "Financial Inclusion & SHGs",
    groupCategory: "livelihood",
    groupCategoryEn: "Livelihood",
    size: "0.72 MB",
    fileUrl: "/publications/Financial-Literacy-Module-SHG.pdf",
    coverImage: "/publications/covers/Financial-Literacy-Module-SHG.jpg",
    badgeEn: "Financial Literacy",
    description:
      "Practical training module on savings, budgeting, banking, and micro-enterprise finance for grassroots individuals and Self-Help Groups.",
  },
  {
    id: "pub-brochure",
    title: "Swadeep Organizational Brochure",
    category: "Organizational Overview",
    groupCategory: "others",
    groupCategoryEn: "Others",
    size: "2.74 MB",
    fileUrl: "/brochure/swadeep-brochure.pdf",
    coverImage: "/publications/covers/swadeep-brochure.jpg",
    badgeEn: "Official Brochure",
    description:
      "Official organizational brochure introducing Swadeep Shikshan Vikas Sanstha's mission, thematic programs, partnerships, and grassroots impact across Gujarat.",
  },
  {
    id: "pub-children-activity-1",
    title: "Children Activity Book – Part 1",
    category: "Early Childhood Activity",
    groupCategory: "education",
    groupCategoryEn: "Education",
    size: "4.57 MB",
    fileUrl: "/publications/Children-Activity-book-1.pdf",
    coverImage: "/publications/covers/Children-Activity-book-1.jpg",
    badgeEn: "Activity Book 1",
    description:
      "Engaging activity workbook with drawing, coloring, matching, and foundational learning exercises for young children.",
  },
  {
    id: "pub-children-activity-2",
    title: "Children Activity Book – Part 2",
    category: "Early Childhood Activity",
    groupCategory: "education",
    groupCategoryEn: "Education",
    size: "4.64 MB",
    fileUrl: "/publications/Children-Activity-book-2.pdf",
    coverImage: "/publications/covers/Children-Activity-book-2.jpg",
    badgeEn: "Activity Book 2",
    description:
      "Continuation workbook featuring interactive puzzles, counting games, and creative skill-building tasks for primary learners.",
  },
  {
    id: "pub-ramta-ramata",
    title: "Ramta-Ramata Activity Book",
    category: "Play-Based Learning",
    groupCategory: "education",
    groupCategoryEn: "Education",
    size: "4.57 MB",
    fileUrl: "/publications/Ramta-Ramata-book.pdf",
    coverImage: "/publications/covers/Ramta-Ramata-book.jpg",
    badgeEn: "Play & Learn",
    description:
      "Playful Gujarati learning-by-doing booklet designed to spark curiosity and joyful classroom engagement.",
  },
];

const CATEGORIES: { key: "All" | PublicationGroup; label: string }[] = [
  { key: "All", label: "All Publications" },
  { key: "education", label: "Education" },
  { key: "health", label: "Health" },
  { key: "livelihood", label: "Livelihood" },
  { key: "others", label: "Others" },
];

/* ─── Clean Editorial Publication Card ─── */
function PublicationCard({
  pub,
  onPreview,
}: {
  pub: PublicationItem;
  onPreview: (doc: PreviewDocument) => void;
}) {
  return (
    <div className="group flex flex-col bg-white rounded-xl overflow-hidden border border-forest/10 shadow-xs hover:shadow-md transition-all duration-300">
      {/* Cover Image */}
      <div
        onClick={() => onPreview(pub)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onPreview(pub);
          }
        }}
        aria-label={`Preview ${pub.title}`}
        className="relative w-full aspect-[3/4] bg-[#EFECE6] overflow-hidden cursor-pointer select-none border-b border-forest/10"
      >
        {pub.coverImage ? (
          <Image
            src={pub.coverImage}
            alt={pub.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="absolute inset-0 bg-[#0B3025] p-5 flex flex-col justify-end text-white">
            <BookOpenIcon size={22} className="text-[#F47B2A] mb-3" />
            <p className="font-heading text-base font-bold leading-snug line-clamp-3">
              {pub.title}
            </p>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="absolute top-2.5 right-2.5 z-10">
          <span className="px-2 py-0.5 rounded bg-black/70 text-white text-[10px] font-mono font-semibold">
            {pub.size}
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="flex flex-col flex-1 p-4 justify-between space-y-3">
        <div className="space-y-1">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#F47B2A] block">
            {pub.groupCategoryEn}
          </span>

          <h2
            className="font-heading font-bold text-sm sm:text-base text-[#0B3025] leading-snug line-clamp-2 group-hover:text-[#F47B2A] transition-colors"
            title={pub.title}
          >
            {pub.title}
          </h2>

          <p className="text-xs text-charcoal/70 line-clamp-2 leading-relaxed font-body">
            {pub.description}
          </p>
        </div>

        <div className="pt-2.5 border-t border-forest/10 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onPreview(pub)}
            className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-[#FAF9F6] hover:bg-forest-50 text-[#0B3025] border border-forest/15 text-xs font-semibold transition-colors"
          >
            <ExternalLinkIcon size={12} />
            <span>Preview</span>
          </button>

          <a
            href={pub.fileUrl}
            download
            className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-[#0B3025] hover:bg-[#174B38] text-white text-xs font-semibold transition-colors"
          >
            <DownloadIcon size={12} />
            <span>Download</span>
          </a>
        </div>
      </div>
    </div>
  );
}

/* ─── Main Publications Page ─── */
export default function PublicationsPage() {
  const { isGujarati } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<"All" | PublicationGroup>("All");
  const [previewDoc, setPreviewDoc] = useState<PreviewDocument | null>(null);

  const filteredPublications = useMemo(() => {
    if (activeCategory === "All") return OFFICIAL_PUBLICATIONS;
    return OFFICIAL_PUBLICATIONS.filter((doc) => doc.groupCategory === activeCategory);
  }, [activeCategory]);

  const handleNextDoc = useCallback(() => {
    if (!previewDoc || filteredPublications.length === 0) return;
    const idx = filteredPublications.findIndex((d) => d.id === previewDoc.id);
    if (idx !== -1) {
      setPreviewDoc(filteredPublications[(idx + 1) % filteredPublications.length]);
    }
  }, [previewDoc, filteredPublications]);

  const handlePrevDoc = useCallback(() => {
    if (!previewDoc || filteredPublications.length === 0) return;
    const idx = filteredPublications.findIndex((d) => d.id === previewDoc.id);
    if (idx !== -1) {
      setPreviewDoc(
        filteredPublications[(idx - 1 + filteredPublications.length) % filteredPublications.length]
      );
    }
  }, [previewDoc, filteredPublications]);

  return (
    <main id="main-content" className="flex-1 bg-[#FAF9F6] min-h-screen pb-20">
      {/* Minimal Editorial Heading (matching Gallery) */}
      <header
        aria-labelledby="publications-hero-heading"
        className="pt-28 sm:pt-32 lg:pt-36 pb-8 sm:pb-10 bg-white border-b border-forest/10"
      >
        <div className="container-wide max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#F47B2A] mb-2">
            {"Swadeep Shikshan Vikas Sanstha"}
          </p>
          <h1
            id="publications-hero-heading"
            className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B3025] leading-tight"
          >
            {"Publications"}
          </h1>
        </div>
      </header>

      <div className="container-wide max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 space-y-8 sm:space-y-10">
        {/* Horizontal Category Navigation (matching Gallery) */}
        <section
          aria-label="Filter publications"
          className="border-b border-forest/10 pb-3"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <nav
              aria-label="Publication categories"
              className="flex items-center gap-6 overflow-x-auto scrollbar-none flex-nowrap pb-1 lg:pb-0"
            >
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => setActiveCategory(cat.key)}
                    aria-pressed={isActive}
                    className={`shrink-0 py-2 text-xs sm:text-sm whitespace-nowrap transition-colors border-b-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F47B2A] ${
                      isActive
                        ? "border-[#0B3025] text-[#0B3025] font-bold"
                        : "border-transparent text-charcoal/60 hover:text-[#0B3025] font-medium"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </nav>

            <span className="text-xs font-mono text-charcoal/50 shrink-0">
              {filteredPublications.length}
            </span>
          </div>
        </section>

        {/* Clean Editorial Publications Grid */}
        <section aria-label="Publications Grid">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
            {filteredPublications.map((pub) => (
              <PublicationCard
                key={pub.id}
                pub={pub}
                onPreview={(d) => setPreviewDoc(d)}
              />
            ))}
          </div>
        </section>
      </div>

      {/* In-Page PDF Preview Modal */}
      <DocumentPreviewModal
        document={previewDoc}
        isOpen={Boolean(previewDoc)}
        onClose={() => setPreviewDoc(null)}
        onPrev={handlePrevDoc}
        onNext={handleNextDoc}
        isGujarati={isGujarati}
      />
    </main>
  );
}
