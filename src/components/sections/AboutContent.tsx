"use client";

import React from "react";
import Image from "next/image";
import { SITE_CONFIG, ACHIEVEMENTS } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";
import OurTrustees from "@/components/sections/OurTrustees";
import Partners from "@/components/sections/Partners";
import { EyeIcon, TargetIcon, AwardMedalIcon } from "@/components/ui/Icons";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutContent() {

  const { isGujarati, t } = useLanguage();

  return (
    <main id="main-content" className="flex-1 bg-cream">
      {/* 1. Hero Banner */}
      <section
        aria-labelledby="about-hero-heading"
        className="relative py-20 lg:py-28 bg-gradient-to-br from-forest-dark via-forest to-forest-900 text-cream overflow-hidden"
      >
        {/* Enhanced Grassroots Background Image */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-45">
          <Image
            src="/images/community.jpg"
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
            <span>{SITE_CONFIG.name}</span>
          </div>

          <h1
            id="about-hero-heading"
            className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white"
          >
            {"Who Are We?"}
          </h1>

          

          <p className="font-body text-cream/90 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto pt-2">
            {"Non-profit organization in Bhavnagar, Gujarat founded in 2005."}
          </p>
        </div>
      </section>

      {/* 2. Who Are We? Content Section */}
      <section id="history" className="section-padding py-20 lg:py-24 scroll-mt-24">
        <div className="container-wide max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Story Text */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-saffron bg-saffron-50 px-3.5 py-1.5 rounded-full border border-saffron-200">
                {"ABOUT US"}
              </span>

              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-forest-dark tracking-tight">
                {"Who Are We?"}
              </h2>

              <div className="space-y-4 font-body text-charcoal/85 text-base sm:text-lg leading-relaxed">
                <p>{SITE_CONFIG.whoAreWe1}</p>
                <p>{SITE_CONFIG.whoAreWe2}</p>
              </div>

              {/* Award Callout */}
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0">
                  <AwardMedalIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs uppercase font-bold text-amber-900 tracking-wider">
                    {"Recognition"}
                  </div>
                  <div className="font-heading font-extrabold text-amber-950 text-base sm:text-lg">
                    {"CSR Conclave 2019 Award"}
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Media Card */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-forest-dark">
                <Image
                  src="/images/swadeep-field-work.jpeg"
                  alt="Swadeep Field Work"
                  width={1280}
                  height={720}
                  sizes="(max-width: 768px) 100vw, 450px"
                  className="w-full h-auto block"
                />
                <div className="p-5 sm:p-6 bg-forest-dark text-white space-y-1">
                  <span className="text-xs uppercase tracking-wider font-semibold text-saffron bg-white/10 px-3 py-1 rounded-full inline-block">
                    {"Grassroots Leadership"}
                  </span>
                  <h3 className="font-heading font-bold text-lg sm:text-xl pt-1">
                    {SITE_CONFIG.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-cream/90">
                    {"Bhavnagar, Gujarat – Serving Communities Since 2005"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Vision & Mission Cards */}
      <section id="vision-mission" className="section-padding py-20 bg-cream-dark/50 border-y border-forest/10 scroll-mt-24" aria-label="Vision and Mission">
        <div className="container-wide max-w-5xl mx-auto">
          <SectionHeading
            badge={"OUR PURPOSE"}
            
            title={"Our Vision & Mission"}
            subtitle={
              "The foundational purpose guiding team Swadeep since 2005."
            }
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Vision */}
            <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-sm border-2 border-forest/10 flex flex-col justify-between hover:border-forest/30 transition-colors">
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-forest-50 text-forest flex items-center justify-center border border-forest-100">
                  <EyeIcon className="w-7 h-7 text-forest" />
                </div>
                <h3 className="font-heading text-2xl font-extrabold text-forest-dark">
                  {"Our Vision"}
                </h3>
                <p className="font-body text-charcoal/85 text-base sm:text-lg leading-relaxed">
                  {SITE_CONFIG.vision}
                </p>
              </div>
            </div>

            {/* Mission */}
            <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-sm border-2 border-saffron/20 flex flex-col justify-between hover:border-saffron/40 transition-colors">
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-saffron-50 text-saffron-dark flex items-center justify-center border border-saffron-100">
                  <TargetIcon className="w-7 h-7 text-saffron-dark" />
                </div>
                <h3 className="font-heading text-2xl font-extrabold text-forest-dark">
                  {"Our Mission"}
                </h3>
                <p className="font-body text-charcoal/85 text-base sm:text-lg leading-relaxed">
                  {SITE_CONFIG.mission}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Journey Visual Timeline */}
      <section id="our-journey" className="section-padding py-20 lg:py-24 bg-white scroll-mt-24" aria-label="Our Journey">
        <div className="container-wide max-w-5xl mx-auto space-y-12">
          <SectionHeading
            badge={"VERIFIED TIMELINE"}
            title={"SWADEEP – OUR JOURNEY (2005 – Present)"}
            subtitle={
              "Building brighter futures through education, empowerment and community development."
            }
            align="center"
          />

          <div className="relative border-l-2 border-[#174B38]/20 ml-4 sm:ml-40 md:ml-44 space-y-8 py-4">
            {[
              {
                category: "FOUNDATION",
                year: "2005",
                heading: "Bhavnagar, Gujarat",
                description:
                  "Founded in September 2005 with a vision to empower disadvantaged communities through education and social development.",
              },
              {
                category: "EARLY CHILDHOOD EDUCATION",
                year: "2008",
                heading: "Anganwadi & Montessori-Based Learning",
                description:
                  "Introduced child-centred, play-based and Montessori learning in Anganwadi Centres, along with capacity building of Anganwadi workers and caregivers.",
              },
              {
                category: "PRIMARY EDUCATION",
                year: "2012",
                heading: "Education & Resource Centres",
                description:
                  "Expanded educational support across 200+ villages through Learning Enhancement Programmes, Resource Centres, Smart Classes, Libraries and community participation in education.",
              },
              {
                category: "FISHERIES & LIVELIHOOD",
                year: "2013",
                heading: "Fisheries & Livelihood Development",
                description:
                  "Supported fishing communities through sustainable fishing practices, skill development and livelihood initiatives to improve income and economic well-being.",
              },
              {
                category: "SECONDARY & HIGHER SECONDARY EDUCATION",
                year: "2014",
                heading: "Classes 9–12",
                description:
                  "Strengthened education through academic support in Mathematics, Science and English, career guidance, Smart Classes, Libraries and Computer Labs.",
              },
              {
                category: "HEALTH & SAFETY",
                year: "2014 Onwards",
                heading: "School & Community Health",
                description:
                  "Promoted health, hygiene and safety awareness through preventive education and community-based initiatives for children and families.",
              },
              {
                category: "RURAL INFRASTRUCTURE",
                year: "2017",
                heading: "Rural Infrastructure & Basic Facilities",
                description:
                  "Improved rural schools, Anganwadis and communities through better educational, health and basic infrastructure, including classrooms, libraries, computer labs, drinking water, sanitation, roads, solar lights and healthcare facilities.",
              },
              {
                category: "GEOGRAPHICAL EXPANSION",
                year: "2018",
                heading: "Dadra & Nagar Haveli",
                description:
                  "Expanded into tribal areas of Dadra & Nagar Haveli, focusing on children's education and development through Anganwadi and primary school programmes.",
              },
              {
                category: "DIGITAL LEARNING",
                year: "2019",
                heading: "Primary & Secondary Schools",
                description:
                  "Promoted digital education for students in Classes 6–12 through Smart Classrooms, Libraries and Computer Labs.",
              },
              {
                category: "STEM EDUCATION",
                year: "2020",
                heading: "STEM Spark Programme",
                description:
                  "Introduced hands-on STEM learning and teacher training to develop scientific curiosity, creativity, critical thinking and problem-solving skills among students.",
              },
              {
                category: "DENTAL HEALTH & AWARENESS",
                year: "2020",
                heading: "Dental Health & Awareness",
                description:
                  "Conducted dental awareness, check-ups and treatment across 100 villages, schools and Anganwadi Centres, improving oral health among children and communities.",
              },
              {
                category: "COVID-19 RESPONSE",
                year: "2020–2021",
                heading: "Community Support & Awareness",
                description:
                  "Supported vulnerable communities through COVID-19 awareness campaigns, mask and ration distribution, and guidance on hygiene, safety and preventive measures.",
              },
              {
                category: "CYCLONE TAUKTAE RESPONSE",
                year: "2021",
                heading: "Emergency Relief & First Response",
                description:
                  "Responded to the impact of Cyclone Tauktae as a first responder, supporting affected communities in villages across Bhavnagar, Amreli and Kutch through emergency relief and assistance.",
              },
              {
                category: "URBAN EDUCATION INITIATIVE",
                year: "2023",
                heading: "Ankleshwar GIDC",
                description:
                  "Expanded into Ankleshwar GIDC to connect children from migrant and labour communities with formal education and bring out-of-school children into the mainstream education system.",
              },
              {
                category: "GEOGRAPHICAL PRESENCE",
                year: "Present",
                heading: "Expanding Across Gujarat & Dadra and Nagar Haveli",
                description:
                  "Swadeep is currently working across rural and urban communities in 10 districts of Gujarat — Gir Somnath, Bhavnagar, Amreli, Kutch, Gandhinagar, Ahmedabad, Vadodara, Bharuch, Valsad and Narmada — along with Dadra & Nagar Haveli, reaching communities through education, health, livelihood and development initiatives.",
                highlight: true,
              },
            ].map((item) => (
              <div key={`${item.year}-${item.category}`} className="relative pl-6 sm:pl-8 group">
                <div
                  className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-4 border-white shadow-sm ${
                    item.highlight
                      ? "bg-[#F47B2A] ring-4 ring-[#F47B2A]/20"
                      : "bg-[#174B38]"
                  }`}
                />
                <div
                  className={`hidden sm:block absolute -left-44 w-36 text-right top-1 font-heading font-black text-base md:text-lg leading-snug ${
                    item.highlight ? "text-[#F47B2A]" : "text-[#174B38]"
                  }`}
                >
                  {item.year}
                </div>
                <div
                  className={`p-5 sm:p-6 rounded-2xl border transition-all space-y-2 ${
                    item.highlight
                      ? "bg-amber-50/70 border-amber-200 hover:border-amber-400"
                      : "bg-cream/40 border-forest/10 hover:border-forest/30"
                  }`}
                >
                  <span
                    className={`sm:hidden inline-block text-xs font-bold text-white px-2.5 py-0.5 rounded-full mb-1 ${
                      item.highlight ? "bg-[#F47B2A]" : "bg-[#174B38]"
                    }`}
                  >
                    {item.year}
                  </span>
                  <div className="text-xs font-bold text-[#F47B2A] uppercase tracking-wider">
                    {item.category}
                  </div>
                  <h3 className="font-heading font-extrabold text-xl text-forest-dark">
                    {item.heading}
                  </h3>
                  <p className="font-body text-charcoal/80 text-sm sm:text-base leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Our Board of Trustees */}
      <OurTrustees />

      {/* 5. Our Achievements Section */}
      <section className="section-padding py-20 lg:py-24 bg-white border-y border-forest/10" aria-label="Our Achievements">
        <div className="container-wide max-w-5xl mx-auto space-y-12">
          <SectionHeading
            badge={"MEASURABLE WORK"}
            
            title={"Our Achievements"}
            subtitle={
              "Authentic programmatic milestones across our thematic areas of development."
            }
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Education */}
            <div className="p-6 rounded-3xl bg-cream-dark/40 border border-forest/10 space-y-4">
              <div className="font-heading font-extrabold text-xl text-forest border-b border-forest/10 pb-2">
                {ACHIEVEMENTS.education.title}
              </div>
              <ul className="space-y-2.5 font-body text-charcoal/85 text-base">
                {ACHIEVEMENTS.education.items.map((item, idx) => (
                  <li key={idx} className="flex items-center justify-between">
                    <span>{item.label}</span>
                    <span className="font-heading font-extrabold text-forest-dark">{item.count}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Health */}
            <div className="p-6 rounded-3xl bg-cream-dark/40 border border-forest/10 space-y-4">
              <div className="font-heading font-extrabold text-xl text-forest border-b border-forest/10 pb-2">
                {ACHIEVEMENTS.health.title}
              </div>
              <ul className="space-y-2.5 font-body text-charcoal/85 text-base">
                {ACHIEVEMENTS.health.items.map((item, idx) => (
                  <li key={idx} className="flex items-center justify-between">
                    <span>{item.label}</span>
                    <span className="font-heading font-extrabold text-forest-dark">{item.count}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Livelihood */}
            <div className="p-6 rounded-3xl bg-cream-dark/40 border border-forest/10 space-y-4">
              <div className="font-heading font-extrabold text-xl text-forest border-b border-forest/10 pb-2">
                {ACHIEVEMENTS.livelihood.title}
              </div>
              <ul className="space-y-2.5 font-body text-charcoal/85 text-base">
                {ACHIEVEMENTS.livelihood.items.map((item, idx) => (
                  <li key={idx} className="flex items-center justify-between">
                    <span>{item.label}</span>
                    <span className="font-heading font-extrabold text-forest-dark">{item.count}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Rural Infrastructure Development */}
            <div className="p-6 rounded-3xl bg-cream-dark/40 border border-forest/10 space-y-4">
              <div className="font-heading font-extrabold text-xl text-forest border-b border-forest/10 pb-2">
                {ACHIEVEMENTS.infrastructure.title}
              </div>
              <ul className="space-y-2.5 font-body text-charcoal/85 text-base">
                {ACHIEVEMENTS.infrastructure.items.map((item, idx) => (
                  <li key={idx} className="flex items-center justify-between">
                    <span>{item.label}</span>
                    <span className="font-heading font-extrabold text-forest-dark">{item.count}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Disaster Management */}
            <div className="p-6 rounded-3xl bg-cream-dark/40 border border-forest/10 space-y-4 md:col-span-2 lg:col-span-2">
              <div className="font-heading font-extrabold text-xl text-forest border-b border-forest/10 pb-2">
                {ACHIEVEMENTS.disaster.title}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ACHIEVEMENTS.disaster.items.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between font-body text-charcoal/85 text-base p-2 bg-white rounded-xl border border-forest/5">
                    <span>{item.label}</span>
                    <span className="font-heading font-extrabold text-forest-dark">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Our Partners */}
      <Partners />
    </main>
  );
}
