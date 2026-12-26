"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { PROGRAMS_DATA } from "@/lib/programsData";
import { YOUTUBE_VIDEOS, SITE_CONFIG, YouTubeVideoItem } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";
import {
  BookOpenIcon,
  ExternalLinkIcon,
  YoutubeIcon,
  SparklesIcon,
  UsersGroupIcon,
  HeartPulseIcon,
  GlobeIcon,
  GraduationCapIcon,
  CompassIcon,
} from "@/components/ui/Icons";
import VideoModal from "@/components/ui/VideoModal";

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
      className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-[#F47B2A] tracking-tight"
    >
      {display}
    </div>
  );
}

const PRE_PRIMARY_ASPECTS = [
  {
    num: "01",
    title: "Approaches to Learning",
    icon: <CompassIcon size={18} className="text-[#174B38]" />,
  },
  {
    num: "02",
    title: "Social and Emotional Development",
    icon: <UsersGroupIcon size={18} className="text-[#174B38]" />,
  },
  {
    num: "03",
    title: "Mathematics",
    icon: <span className="font-mono text-sm font-black text-[#174B38]">∑</span>,
  },
  {
    num: "04",
    title: "Creativity",
    icon: <SparklesIcon size={18} className="text-[#174B38]" />,
  },
  {
    num: "05",
    title: "Science and Technology",
    icon: <GlobeIcon size={18} className="text-[#174B38]" />,
  },
  {
    num: "06",
    title: "Social Studies",
    icon: <GraduationCapIcon size={18} className="text-[#174B38]" />,
  },
  {
    num: "07",
    title: "Language, Literacy and Communication",
    icon: <BookOpenIcon size={18} className="text-[#174B38]" />,
  },
  {
    num: "08",
    title: "Physical Development & Health",
    icon: <HeartPulseIcon size={18} className="text-[#174B38]" />,
  },
];

const STEM_PILLARS = [
  { letter: "S", name: "Science", subtitle: "Curiosity & Experiments" },
  { letter: "T", name: "Technology", subtitle: "Modern Learning Tools" },
  { letter: "E", name: "Engineering", subtitle: "Hands-On Problem Solving" },
  { letter: "M", name: "Mathematics", subtitle: "Analytical Thinking" },
];

export default function EducationProgramPage() {
  const { t } = useLanguage();
  const program = PROGRAMS_DATA.education;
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
        aria-labelledby="education-hero-heading"
        className="relative bg-[#0B3025] text-white py-16 sm:py-24 overflow-hidden"
      >
        <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
          <Image
            src="/img/best-2025-26/gyanjyot-icds-workshop.jpg"
            alt="Children learning in Swadeep Education Program"
            fill
            priority
            quality={95}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div
          className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-r from-[#0B3025]/92 via-[#0B3025]/78 to-[#0B3025]/60"
          aria-hidden="true"
        />

        <div className="container-wide section-padding relative z-10 max-w-6xl mx-auto space-y-6">
          {/* Breadcrumb */}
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
              <BookOpenIcon size={14} />
              <span>{program.eyebrow}</span>
            </span>

            <h1
              id="education-hero-heading"
              className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight"
            >
              {program.title}
            </h1>

            <p className="font-body text-base sm:text-lg text-white/90 leading-relaxed">
              {program.summary}
            </p>
          </div>

          {/* Journey Quick-Jump Links */}
          <nav aria-label="Education stages" className="pt-2 flex flex-wrap gap-2">
            {[
              { href: "#pre-primary", label: "01 • Pre-Primary" },
              { href: "#elementary", label: "02 • Elementary" },
              { href: "#beyond-elementary", label: "03 • Beyond Elementary" },
              { href: "#stem-spark", label: "04 • STEM Spark" },
              { href: "#education-videos", label: "05 • Field Videos" },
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

      <div className="container-wide section-padding max-w-6xl mx-auto py-12 sm:py-16 space-y-20">
        {/* ═══════════════════════════════════════════════════════════════════════
            SECTION 2: IMPACT STATISTICS (4-CARD BENTO LAYOUT)
        ═══════════════════════════════════════════════════════════════════════ */}
        <section aria-labelledby="education-stats-heading" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A]">
                EDUCATION REACH
              </span>
              <h2
                id="education-stats-heading"
                className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025] mt-1"
              >
                Impact Across Communities
              </h2>
            </div>
            <p className="text-xs text-[#64716A] font-medium">
              Reporting Period: {program.targetGroupsAndScope.reportingPeriod}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {program.statsBanner.map((stat, i) => (
              <div
                key={i}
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
            SECTION 3: PRE-PRIMARY EDUCATION (WORK WITH ANGANWADI)
        ═══════════════════════════════════════════════════════════════════════ */}
        <section
          id="pre-primary"
          aria-labelledby="pre-primary-heading"
          className="scroll-mt-28 bg-white rounded-3xl p-6 sm:p-10 border border-[#DCE7DF] shadow-xs space-y-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#F47B2A] bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                STAGE 01 • EARLY CHILDHOOD
              </span>
              <h2
                id="pre-primary-heading"
                className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025]"
              >
                Pre-Primary Education: (Work With Anganwadi)
              </h2>
              <p className="font-body text-[#202B26]/85 text-sm sm:text-base leading-relaxed">
                While &lsquo;primary education provides the fundamentals of all formal learning&rsquo;, pre-primary learning may be called the foundation for both education and personal development. The information of formal pre-primary education in rural India is comparatively less, although the family and community function as a broader arena for holistic learning. Swadeep aims to strengthen pre-primary education system through Capacity Building of Stakeholders. The approach is to make pre-primary education more joyful for the ICDS (Integrated Child Development Services) Toddlers by introducing a multi-level learning support program. We have created a well-structured curriculum and provided resource materials which cover eight key aspects of Pre-primary education:
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden shadow-md border border-[#DCE7DF] bg-[#F8F7F2] group">
                <Image
                  src="/images/education/pre-primary-education.jpg"
                  alt="Pre-Primary Education - Work With Anganwadi"
                  width={800}
                  height={533}
                  className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>

          {/* Eight Learning Aspects Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PRE_PRIMARY_ASPECTS.map((aspect) => (
              <div
                key={aspect.num}
                className="group p-4 rounded-2xl bg-[#F8F7F2] hover:bg-white border border-[#DCE7DF] hover:border-[#174B38]/40 hover:shadow-sm transition-all flex items-start gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-white border border-[#DCE7DF] flex items-center justify-center shrink-0 group-hover:bg-[#DCE7DF]/40 transition-colors">
                  {aspect.icon}
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-mono font-bold text-[#F47B2A] block">
                    ASPECT {aspect.num}
                  </span>
                  <h3 className="font-heading text-sm font-bold text-[#0B3025] leading-snug mt-0.5">
                    {aspect.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          <p className="font-body text-[#202B26]/90 text-sm sm:text-base leading-relaxed bg-[#F8F7F2] p-5 sm:p-6 rounded-2xl border-l-4 border-[#174B38]">
            The strategy is to join hands with Anganwadi Workers/Helpers and Parents of ICDS Children as both plays an important role. Efforts are made to help the AWW (Anganwadi Women Worker) and AWH (Anganwadi Helper) with adequate pre-primary pedagogy and support with educational aids so they can carry out some well thought, well planned pre-primary educational activities with ease and according to the need of classroom.
          </p>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            SECTION 4: ELEMENTARY EDUCATION (TWO DISTINCT LAYOUTS: LRC & DIGITAL)
        ═══════════════════════════════════════════════════════════════════════ */}
        <section id="elementary" aria-labelledby="elementary-heading" className="scroll-mt-28 space-y-8">
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#DCE7DF] shadow-xs space-y-4">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#F47B2A] bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              STAGE 02 • ELEMENTARY EDUCATION
            </span>
            <h2
              id="elementary-heading"
              className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025]"
            >
              Elementary Education
            </h2>
            <p className="font-body text-[#202B26]/85 text-sm sm:text-base leading-relaxed">
              A study suggests that over 95% of Indian children in the age group 6 to 14 are enrolled in schools. Although these children have been in school for several years, many have not acquired the foundational skills like basic reading and arithmetic which are essential and very much crucial to be in the flow of academic main stream. The real challenge is to identify and enable those children to acquire foundational literacy and numeracy in a quick and sustainable way so that they get a real chance to complete the elementary stage in a meaningful way. An educational support program is launched by Swadeep in public primary schools to improve the academic level of students suffering from this problem as well as to increase and maintain the quality of education for main stream learners.
            </p>
          </div>

          {/* 4A. Learning Resource Centers (LRC) — Editorial Activity-Based Layout */}
          <article className="bg-white rounded-3xl overflow-hidden border border-[#DCE7DF] shadow-xs grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-[#F8F7F2] group overflow-hidden">
              <Image
                src="/images/education/learning-resource-center.jpg"
                alt="Learning Resource Centers (LRC)"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-10 space-y-5 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#DCE7DF]/60 text-[#0B3025] text-xs font-bold">
                  Activity-Based Learning
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A]">
                  FOUNDATIONAL LITERACY &amp; NUMERACY
                </span>
              </div>

              <h3 className="font-heading text-2xl font-extrabold text-[#0B3025]">
                Learning Resource Centers (LRC)
              </h3>

              <p className="font-body text-[#202B26]/85 text-sm sm:text-base leading-relaxed">
                A dedicated team of skilled teachers has been formed and made available at every identified school by Swadeep. The team addresses learning deficits of children by creating a learning intervention encompassing the diversified learning needs of primary grade children. The LRC focuses on basic education support, particularly in the areas of literacy and numeracy, with the help of activity based learning methods like; group project works, games, art &amp; craft, stories, rhymes, action songs and many more with the use of appropriate high quality teaching learning materials. The team also tries to check the learning levels of children after certain period of time to provide a better and personalized learning experience. This whole package aims to bring students at least to their age appropriate academic levels.
              </p>
            </div>
          </article>

          {/* 4B. Digital Education — Distinct Technology-Inspired Forest-Green Layout */}
          <article className="bg-gradient-to-br from-[#0B3025] to-[#174B38] text-white rounded-3xl overflow-hidden shadow-md grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-6 sm:p-10 space-y-5 flex flex-col justify-center order-2 lg:order-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[#F47B2A] text-xs font-bold uppercase tracking-wider">
                  <GlobeIcon size={13} />
                  <span>SMART CLASSROOMS</span>
                </span>
              </div>

              <h3 className="font-heading text-2xl font-extrabold text-white">
                Digital Education
              </h3>

              <p className="font-body text-white/90 text-sm sm:text-base leading-relaxed">
                The penetration of digital education into the hinterland and rural areas is evolving fast. The outreach of educational programs is improving day by day with the digitalization of education. Swadeep, to promote digital education in rural area provides the platform where students get the opportunity to learn digitally. Under various field based projects Swadeep established smart classes for govt. school children with necessary technical equipment and grade wise educational content in it. The teachers of these identified schools are trained to operate and use the smart class according to classroom needs. The scope is also open for students to learn individually by smart class.
              </p>
            </div>

            <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-[#0B3025] group overflow-hidden order-1 lg:order-2">
              <Image
                src="/images/education/digital-literacy.jpg"
                alt="Digital Education Smart Classroom"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </article>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            SECTION 5: BEYOND ELEMENTARY
        ═══════════════════════════════════════════════════════════════════════ */}
        <section id="beyond-elementary" aria-labelledby="beyond-heading" className="scroll-mt-28 space-y-8">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A]">
              STAGE 03 • BEYOND ELEMENTARY
            </span>
            <h2
              id="beyond-heading"
              className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025]"
            >
              Beyond Elementary
            </h2>
          </div>

          {/* 5A. High School Support — Featured Editorial Banner */}
          <article className="bg-white rounded-3xl p-6 sm:p-10 border border-[#DCE7DF] border-l-4 border-l-[#F47B2A] shadow-xs space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#174B38]">
              SECONDARY &amp; ADOLESCENT MENTORING
            </span>
            <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0B3025]">
              High School Support
            </h3>
            <p className="font-body text-[#202B26]/85 text-sm sm:text-base leading-relaxed max-w-4xl">
              Secondary high school education serves as a link between the elementary and higher education. This phase is comparatively very much crucial and vulnerable as it needs to work with the adolescents, whom are very much trying to be aware of themself and to explore the world full of new things. At this stage of academics, Swadeep is trying to help them to get better learning and to better shape themselves for future opportunities. Swadeep is running some educational projects which provide teachers support, tutor classes, educational materials, career counseling and much more.
            </p>
          </article>

          {/* 5B & 5C. Adult Literacy & Open Schooling — Editorial Photo Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <article className="bg-white rounded-3xl overflow-hidden border border-[#DCE7DF] shadow-xs flex flex-col group">
              <div className="relative w-full aspect-[16/10] bg-[#F8F7F2] overflow-hidden">
                <Image
                  src="/images/education/adult-literacy.jpg"
                  alt="Adult Literacy"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 sm:p-8 space-y-3 flex-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#F47B2A]">
                  WOMEN EMPOWERMENT &amp; LITERACY
                </span>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0B3025]">
                  Adult Literacy
                </h3>
                <p className="font-body text-[#202B26]/85 text-sm sm:text-base leading-relaxed">
                  Is basic formal education is only for the children? Not really! Some reports say that most women are unable to read or write in rural areas. Hence they are unable to read any signs, health warnings, general information, even basic number operations seems difficult to them. Some cases of exploitation are also in front of our opened eyes because of not being aware of the rights of an individual in the working area. Adult Literacy class aims to overcome this roadblock by providing quality literacy programs to the women in remote rural areas. Touching a milestone of teaching reading and writing of 5th-grade level, women are empowered with the knowledge like habit of saving money, importance of girls&rsquo; education, finding &amp; keeping sustainable employment.
                </p>
              </div>
            </article>

            <article className="bg-white rounded-3xl overflow-hidden border border-[#DCE7DF] shadow-xs flex flex-col group">
              <div className="relative w-full aspect-[16/10] bg-[#F8F7F2] overflow-hidden">
                <Image
                  src="/images/education/open-schooling.jpg"
                  alt="Open Schooling"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 sm:p-8 space-y-3 flex-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#F47B2A]">
                  SECOND-CHANCE EDUCATION
                </span>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0B3025]">
                  Open Schooling
                </h3>
                <p className="font-body text-[#202B26]/85 text-sm sm:text-base leading-relaxed">
                  Open schooling aims towards to provide an opportunity to children who are unable to attend conventional schools access for any reason. It provides the same education as those who do attend traditional schools. Swadeep observed that the school dropout ratio was very high in a particular concentrated under privileged area in Gujarat and tried to transform the mindset of community by motivating the youth to complete their studies from institutions which promotes Open Schooling such as &lsquo;Baba sahib Ambedkar Open University&rsquo;, &lsquo;National Institute of Open Schooling&rsquo; etc. Swadeep identified the potential youth from village and helped them with admission as well as preparation of exams. Swadeep continued this effort which turned surprisingly positive as the results came out. The youth is now achieving more traditional academic levels and motivating others to do so.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            SECTION 6: STEM SPARK PROGRAM
        ═══════════════════════════════════════════════════════════════════════ */}
        <section
          id="stem-spark"
          aria-labelledby="stem-spark-heading"
          className="scroll-mt-28 bg-white rounded-3xl p-6 sm:p-10 border border-[#DCE7DF] shadow-xs space-y-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#F47B2A] bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                STAGE 04 • STEM EDUCATION
              </span>

              <h2
                id="stem-spark-heading"
                className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025]"
              >
                STEM Spark Program
              </h2>

              {/* Four Visual STEM Subject Indicators */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {STEM_PILLARS.map((pillar) => (
                  <div
                    key={pillar.letter}
                    className="p-3 rounded-2xl bg-[#F8F7F2] border border-[#DCE7DF] hover:border-[#F47B2A]/50 transition-colors"
                  >
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#0B3025] text-[#F47B2A] font-heading font-black text-sm">
                      {pillar.letter}
                    </span>
                    <div className="font-heading font-bold text-xs text-[#0B3025] mt-2">
                      {pillar.name}
                    </div>
                    <div className="text-[11px] text-[#64716A]">
                      {pillar.subtitle}
                    </div>
                  </div>
                ))}
              </div>

              <p className="font-body text-[#202B26]/85 text-sm sm:text-base leading-relaxed">
                Swadeep&rsquo;s STEM Spark Program is an innovative educational initiative aimed at enhancing the quality of school education by integrating Science, Technology, Engineering and Mathematics (STEM) into classroom learning, with a strong emphasis on teacher training and capacity building. The program seeks to move beyond conventional teaching methods, enabling students to develop critical thinking, creativity, scientific curiosity and problem-solving skills.
              </p>

              <div className="p-5 rounded-2xl bg-[#F8F7F2] border-l-4 border-[#F47B2A]">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#174B38] mb-1">
                  TEACHER TRAINING &amp; HANDS-ON PEDAGOGY
                </span>
                <p className="font-body text-[#202B26]/90 text-sm sm:text-base leading-relaxed">
                  Through interactive STEM activities and hands-on experiments, the program seeks to build a strong academic foundation. Teacher trainings will empower educators with modern STEM &amp; teaching-learning pedagogical techniques, enabling them to deliver engaging and effective Science &amp; Math lessons.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden shadow-md border border-[#DCE7DF] bg-[#F8F7F2] group">
                <Image
                  src="/images/education/stem-spark-program.jpg"
                  alt="STEM Spark Program - Swadeep Shikshan Vikas Sanstha"
                  width={1280}
                  height={853}
                  className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>

          <div className="bg-[#DCE7DF]/35 border border-[#DCE7DF] rounded-2xl p-6 text-center">
            <p className="font-body text-[#0B3025] font-medium text-sm sm:text-base max-w-4xl mx-auto leading-relaxed">
              We would love to expand our scope of work with other states to share our expertise in for school level computer literacy, Science-Mathematics on wheel, Self-defense training for women and of course, in the field of training and capacity building.
            </p>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            SECTION 7: OFFICIAL FIELD VIDEOS
        ═══════════════════════════════════════════════════════════════════════ */}
        {programVideos.length > 0 && (
          <section id="education-videos" aria-labelledby="education-videos-heading" className="scroll-mt-28 space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A]">
                  OFFICIAL VIDEO STORIES
                </span>
                <h2
                  id="education-videos-heading"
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
            SECTION 8: COLLABORATION CTA
        ═══════════════════════════════════════════════════════════════════════ */}
        <section className="rounded-3xl bg-gradient-to-r from-[#0B3025] to-[#174B38] text-white p-8 sm:p-12 text-center space-y-6 shadow-xl">
          <div className="max-w-2xl mx-auto space-y-3">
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
