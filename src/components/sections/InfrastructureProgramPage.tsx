"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { PROGRAMS_DATA } from "@/lib/programsData";
import { useLanguage } from "@/context/LanguageContext";
import {
  BuildingIcon,
  SparklesIcon,
  MapPinIcon,
} from "@/components/ui/Icons";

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

  return (
    <main id="main-content" className="pt-24 sm:pt-28 pb-20 bg-[#F8F7F2] min-h-screen scroll-smooth">
      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 1: FULL-BLEED HERO (GALLERY PHOTO + READABLE TEXT)
      ═══════════════════════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="infra-hero-heading"
        className="relative bg-[#071F17] text-white py-16 sm:py-24 overflow-hidden"
      >
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/img/Rural%20Infastucture/WhatsApp%20Image%202026-12-15%20at%209.41.54%20PM.jpeg"
            alt="Rural Infrastructure and School Library Development by Swadeep"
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
                <BuildingIcon size={14} />
                <span>{program.eyebrow}</span>
              </span>

              <h1
                id="infra-hero-heading"
                className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight drop-shadow-md"
              >
                {program.title}
              </h1>

              <p className="font-body text-base sm:text-lg text-white/95 leading-relaxed drop-shadow-sm">
                {program.summary}
              </p>
            </div>

            <nav aria-label="Infrastructure sections" className="pt-1 flex flex-wrap gap-2">
              {[
                { href: "#school-infra", label: "01 • Schools" },
                { href: "#anganwadi-art", label: "02 • Anganwadis" },
                { href: "#solar-lights", label: "03 • Solar Lights" },
                { href: "#facilities", label: "04 • Facilities" },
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
            SECTION 2: SCHOOL INFRASTRUCTURE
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
            SECTION 7: COLLABORATION CTA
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
    </main>
  );
}
