import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { FOCUS_AREAS } from "@/lib/constants";
import ImpactStats from "@/components/sections/ImpactStats";
import Partners from "@/components/sections/Partners";
import Testimonials from "@/components/sections/Testimonials";

export const metadata: Metadata = {
  title: "What We Do | Swadeep Shikshan Vikas Sanstha",
  description:
    "At Swadeep, we concentrate our efforts on deprived communities by working on thematic areas of Development: Education, Health, Livelihood, Rural Infrastructure Development, and Disaster Management.",
  alternates: {
    canonical: "/programs",
  },
};

export default function ProgramsPage() {
  return (
    <main id="main-content" className="flex-1 bg-cream">
      {/* 1. Hero Banner */}
      <section
        aria-labelledby="programs-hero-heading"
        className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 bg-gradient-to-br from-forest-dark via-forest to-forest-900 text-cream overflow-hidden"
      >
        {/* Enhanced Background Image */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-45">
          <Image
            src="/images/education.jpg"
            alt=""
            fill
            priority
            quality={100}
            sizes="100vw"
            className="object-cover filter contrast-[1.06] saturate-[1.15]"
          />
        </div>
        <div
          className="absolute inset-0 pointer-events-none bg-gradient-to-b from-[#0B3025]/60 via-[#0B3025]/35 to-[#0B3025]/75"
          aria-hidden="true"
        />

        <div className="container-wide section-padding relative z-10 text-center max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 text-xs sm:text-sm font-bold tracking-wider text-cream/90 uppercase">
            <span>Swadeep Shikshan Vikas Sanstha</span>
          </div>

          <h1
            id="programs-hero-heading"
            className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white"
          >
            What We Do?
          </h1>

          <p className="font-body text-cream/90 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto pt-2">
            For society, it is always feels less no matter how much we do! Currently, our focus is concentrated on underprivileged communities in different areas of Gujarat, Dadra and Nagar Haveli on the thematic areas as described below in detail.
          </p>
        </div>
      </section>

      {/* ============================================================ */}
      {/* THEMATIC OVERVIEW CARDS (Matching swadeep.org/what-we-do/)   */}
      {/* ============================================================ */}
      <section className="section-padding py-14 lg:py-20 bg-white border-b border-forest/10" aria-labelledby="thematic-overview-heading">
        <div className="container-wide max-w-6xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-saffron bg-saffron-50 px-3.5 py-1.5 rounded-full border border-saffron-200">
              THEMATIC INTERVENTIONS
            </span>
            <h2 id="thematic-overview-heading" className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-forest-dark">
              Our Five Core Focus Areas
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FOCUS_AREAS.map((area, idx) => (
              <div
                key={area.id}
                className="group bg-cream/40 rounded-3xl overflow-hidden border border-forest/10 shadow-xs hover:shadow-lg hover:border-forest/25 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 w-full overflow-hidden bg-forest-900">
                    <Image
                      src={area.image}
                      alt={area.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-4 text-[11px] font-bold uppercase tracking-wider text-white bg-[#F47B2A] px-3 py-1 rounded-full shadow-xs">
                      0{idx + 1} • {area.stats}
                    </span>
                  </div>

                  <div className="p-6 space-y-2.5">
                    <h3 className="font-heading text-xl font-extrabold text-forest-dark group-hover:text-forest transition-colors">
                      {area.title}
                    </h3>
                    <p className="font-body text-sm text-charcoal/80 leading-relaxed line-clamp-4">
                      {area.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-forest/10">
                  <Link
                    href={`/programs/${area.id}`}
                    className="inline-flex items-center text-xs sm:text-sm font-bold text-[#F47B2A] hover:text-[#E06A1B] transition-colors"
                  >
                    <span>Read More</span>
                    <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Achievements (Matching swadeep.org/what-we-do/) */}
      <ImpactStats />

      {/* Our Partners (Matching swadeep.org/what-we-do/) */}
      <Partners />

      {/* What They Say About Us / Testimonials (Matching swadeep.org/what-we-do/) */}
      <Testimonials />

      {/* CTA Bottom Banner */}
      <section className="py-16 bg-forest-dark text-cream text-center">
        <div className="container-wide max-w-3xl mx-auto space-y-4 section-padding">
          <h2 className="font-heading text-3xl font-extrabold text-white">
            Support Our Grassroots Work
          </h2>
          <p className="font-body text-cream/85 text-base sm:text-lg">
            Swadeep is a non-profit organization and hence, any donation given to organization is liable for tax exemption.
          </p>
          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <Link
              href="/donate"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-base font-bold text-white bg-saffron hover:bg-saffron-dark transition-all duration-200 shadow-md"
            >
              <span>Donation Details</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-base font-bold text-cream hover:text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all duration-200"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
