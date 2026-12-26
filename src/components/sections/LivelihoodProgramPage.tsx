"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { PROGRAMS_DATA } from "@/lib/programsData";
import { useLanguage } from "@/context/LanguageContext";
import {
  BriefcaseIcon,
  CheckCircleIcon,
  CompassIcon,
  FishIcon,
  UsersGroupIcon,
  GraduationCapIcon,
  MapPinIcon,
  BookOpenIcon,
} from "@/components/ui/Icons";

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

export default function LivelihoodProgramPage() {
  const { t } = useLanguage();
  const program = PROGRAMS_DATA.livelihood;

  return (
    <main id="main-content" className="pt-24 sm:pt-28 pb-20 bg-[#F8F7F2] min-h-screen scroll-smooth">
      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 1: HERO
      ═══════════════════════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="livelihood-hero-heading"
        className="relative bg-[#071F17] text-white py-16 sm:py-24 overflow-hidden"
      >
        {/* Full-Bleed Gallery Background Photo */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/img/Livelihood/WhatsApp%20Image%202026-12-15%20at%2010.11.11%20PM11.jpeg"
            alt="Coastal Fishing Community Livelihood Program"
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
                <BriefcaseIcon size={14} />
                <span>{program.eyebrow}</span>
              </span>

              <h1
                id="livelihood-hero-heading"
                className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight drop-shadow-md"
              >
                {program.title}
              </h1>

              <p className="font-body text-base sm:text-lg text-white/95 leading-relaxed drop-shadow-sm">
                {program.summary}
              </p>
            </div>

            <nav aria-label="Livelihood sections" className="pt-1 flex flex-wrap gap-2">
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
                  className="px-3.5 py-1.5 rounded-full bg-black/35 backdrop-blur-sm hover:bg-[#F47B2A] border border-white/20 text-xs font-semibold text-white transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>

      <div className="container-wide section-padding max-w-6xl mx-auto py-12 sm:py-16 space-y-16">
        {/* ═══════════════════════════════════════════════════════════════════════
            SECTION 2: FISHERIES LIVELIHOOD DEVELOPMENT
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
            SECTION 9: COLLABORATION CTA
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
    </main>
  );
}
