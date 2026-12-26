"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound, useParams } from "next/navigation";
import { PROGRAMS_DATA } from "@/lib/programsData";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG, YOUTUBE_VIDEOS } from "@/lib/constants";
import { CheckCircleIcon, ExternalLinkIcon, YoutubeIcon } from "@/components/ui/Icons";

export default function ProgramDetailPage() {
  const params = useParams();
  const rawSlug = (params?.slug as string) || "";
  const { isGujarati, t } = useLanguage();

  // Normalize slug and handle aliases
  const slug = rawSlug.toLowerCase();
  const normalizedSlug =
    slug === "rural-infrastructure"
      ? "infrastructure"
      : slug === "disaster-management"
      ? "disaster"
      : slug;

  const program = PROGRAMS_DATA[normalizedSlug];

  if (!program) {
    notFound();
  }

  // Filter verified videos for this program
  const programVideos = YOUTUBE_VIDEOS.filter((v) =>
    program.relatedVideoIds.includes(v.id)
  );

  return (
    <main id="main-content" className="pt-24 sm:pt-28 pb-20 bg-cream min-h-screen">
      {/* 1. Header & Hero Banner */}
      <section className="bg-gradient-to-r from-[#0B3025] via-[#174B38] to-[#205943] text-white py-16 sm:py-20 relative overflow-hidden">
        {/* Subtle photo background */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-45 filter contrast-[1.06] saturate-[1.15]">
          <Image
            src={program.image}
            alt=""
            fill
            priority
            quality={100}
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div
          className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-r from-[#0B3025]/75 via-[#0B3025]/50 to-[#0B3025]/65"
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
            <span className="text-[#F47B2A] font-semibold">
              {program.title}
            </span>
          </nav>

          <div className="space-y-3">
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 border border-white/20 text-[#F47B2A]">
              {program.eyebrow}
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              {program.title}
            </h1>
            
          </div>

          <p className="font-body text-base sm:text-lg text-white/90 max-w-3xl leading-relaxed">
            {program.summary}
          </p>

          {/* Key Metric Snapshot Chips */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-white/15">
            {program.statsBanner.map((stat, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/15">
                <div className="text-xl sm:text-2xl font-black text-white">
                  {stat.value}
                </div>
                <div className="text-xs text-white/80 font-medium mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Main Content Grid */}
      <div className="container-wide section-padding max-w-6xl mx-auto py-12 sm:py-16 space-y-16">
        {normalizedSlug === "education" ? (
          <>
            {/* 1. Pre-Primary Education: (Work With Anganwadi) */}
            <section className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-forest/10 space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A] bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                    STAGE 01 • PRE-PRIMARY
                  </span>
                  <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025]">
                    Pre-Primary Education: (Work With Anganwadi)
                  </h2>
                  <p className="font-body text-charcoal/85 text-sm sm:text-base leading-relaxed">
                    While &lsquo;primary education provides the fundamentals of all formal learning&rsquo;, pre-primary learning may be called the foundation for both education and personal development. The information of formal pre-primary education in rural India is comparatively less, although the family and community function as a broader arena for holistic learning. Swadeep aims to strengthen pre-primary education system through Capacity Building of Stakeholders. The approach is to make pre-primary education more joyful for the ICDS (Integrated Child Development Services) Toddlers by introducing a multi-level learning support program. We have created a well-structured curriculum and provided resource materials which cover eight key aspects of Pre-primary education:
                  </p>
                </div>
                <div className="lg:col-span-5">
                  <div className="rounded-2xl overflow-hidden shadow-lg border border-forest/10 bg-cream">
                    <Image
                      src="/images/education/pre-primary-education.jpg"
                      alt="Pre-Primary Education - Work With Anganwadi"
                      width={800}
                      height={533}
                      className="w-full h-auto block"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                  "Approaches to Learning",
                  "Social and Emotional Development",
                  "Mathematics",
                  "Creativity",
                  "Science and Technology",
                  "Social Studies",
                  "Language, Literacy and Communication",
                  "Physical Development & Health",
                ].map((aspect) => (
                  <div
                    key={aspect}
                    className="flex items-center space-x-2.5 p-3.5 rounded-xl bg-cream/70 border border-forest/10"
                  >
                    <CheckCircleIcon size={16} className="text-[#174B38] shrink-0" />
                    <span className="text-xs sm:text-sm font-semibold text-[#0B3025]">
                      {aspect}
                    </span>
                  </div>
                ))}
              </div>

              <p className="font-body text-charcoal/85 text-sm sm:text-base leading-relaxed bg-forest-50/70 p-5 rounded-2xl border border-forest/10">
                The strategy is to join hands with Anganwadi Workers/Helpers and Parents of ICDS Children as both plays an important role. Efforts are made to help the AWW (Anganwadi Women Worker) and AWH (Anganwadi Helper) with adequate pre-primary pedagogy and support with educational aids so they can carry out some well thought, well planned pre-primary educational activities with ease and according to the need of classroom.
              </p>
            </section>

            {/* 2. Elementary Education */}
            <section className="space-y-8">
              <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-forest/10 space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A] bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                  STAGE 02 • ELEMENTARY EDUCATION
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025]">
                  Elementary Education
                </h2>
                <p className="font-body text-charcoal/85 text-sm sm:text-base leading-relaxed">
                  A study suggests that over 95% of Indian children in the age group 6 to 14 are enrolled in schools. Although these children have been in school for several years, many have not acquired the foundational skills like basic reading and arithmetic which are essential and very much crucial to be in the flow of academic main stream. The real challenge is to identify and enable those children to acquire foundational literacy and numeracy in a quick and sustainable way so that they get a real chance to complete the elementary stage in a meaningful way. An educational support program is launched by Swadeep in public primary schools to improve the academic level of students suffering from this problem as well as to increase and maintain the quality of education for main stream learners.
                </p>
              </div>

              {/* Learning Resource Centers (LRC) & Digital Education */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-forest/10 flex flex-col">
                  <div className="relative overflow-hidden bg-cream">
                    <Image
                      src="/images/education/learning-resource-center.jpg"
                      alt="Learning Resource Centers (LRC)"
                      width={800}
                      height={533}
                      className="w-full h-auto block"
                    />
                  </div>
                  <div className="p-6 sm:p-8 space-y-3 flex-1">
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0B3025]">
                      Learning Resource Centers (LRC)
                    </h3>
                    <p className="font-body text-charcoal/85 text-sm sm:text-base leading-relaxed">
                      A dedicated team of skilled teachers has been formed and made available at every identified school by Swadeep. The team addresses learning deficits of children by creating a learning intervention encompassing the diversified learning needs of primary grade children. The LRC focuses on basic education support, particularly in the areas of literacy and numeracy, with the help of activity based learning methods like; group project works, games, art &amp; craft, stories, rhymes, action songs and many more with the use of appropriate high quality teaching learning materials. The team also tries to check the learning levels of children after certain period of time to provide a better and personalized learning experience. This whole package aims to bring students at least to their age appropriate academic levels.
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-forest/10 flex flex-col">
                  <div className="relative overflow-hidden bg-cream">
                    <Image
                      src="/images/education/digital-literacy.jpg"
                      alt="Digital Education"
                      width={800}
                      height={533}
                      className="w-full h-auto block"
                    />
                  </div>
                  <div className="p-6 sm:p-8 space-y-3 flex-1">
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0B3025]">
                      Digital Education
                    </h3>
                    <p className="font-body text-charcoal/85 text-sm sm:text-base leading-relaxed">
                      The penetration of digital education into the hinterland and rural areas is evolving fast. The outreach of educational programs is improving day by day with the digitalization of education. Swadeep, to promote digital education in rural area provides the platform where students get the opportunity to learn digitally. Under various field based projects Swadeep established smart classes for govt. school children with necessary technical equipment and grade wise educational content in it. The teachers of these identified schools are trained to operate and use the smart class according to classroom needs. The scope is also open for students to learn individually by smart class.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* 3. Beyond Elementary */}
            <section className="space-y-8">
              <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-forest/10 space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A] bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                  STAGE 03 • BEYOND ELEMENTARY
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025]">
                  Beyond Elementary
                </h2>
                <div className="pt-2 space-y-2">
                  <h3 className="font-heading text-xl font-bold text-[#174B38]">
                    High School Support
                  </h3>
                  <p className="font-body text-charcoal/85 text-sm sm:text-base leading-relaxed">
                    Secondary high school education serves as a link between the elementary and higher education. This phase is comparatively very much crucial and vulnerable as it needs to work with the adolescents, whom are very much trying to be aware of themself and to explore the world full of new things. At this stage of academics, Swadeep is trying to help them to get better learning and to better shape themselves for future opportunities. Swadeep is running some educational projects which provide teachers support, tutor classes, educational materials, career counseling and much more.
                  </p>
                </div>
              </div>

              {/* Adult Literacy & Open Schooling */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-forest/10 flex flex-col">
                  <div className="relative overflow-hidden bg-cream">
                    <Image
                      src="/images/education/adult-literacy.jpg"
                      alt="Adult Literacy"
                      width={800}
                      height={533}
                      className="w-full h-auto block"
                    />
                  </div>
                  <div className="p-6 sm:p-8 space-y-3 flex-1">
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0B3025]">
                      Adult Literacy
                    </h3>
                    <p className="font-body text-charcoal/85 text-sm sm:text-base leading-relaxed">
                      Is basic formal education is only for the children? Not really! Some reports say that most women are unable to read or write in rural areas. Hence they are unable to read any signs, health warnings, general information, even basic number operations seems difficult to them. Some cases of exploitation are also in front of our opened eyes because of not being aware of the rights of an individual in the working area. Adult Literacy class aims to overcome this roadblock by providing quality literacy programs to the women in remote rural areas. Touching a milestone of teaching reading and writing of 5th-grade level, women are empowered with the knowledge like habit of saving money, importance of girls&rsquo; education, finding &amp; keeping sustainable employment.
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-forest/10 flex flex-col">
                  <div className="relative overflow-hidden bg-cream">
                    <Image
                      src="/images/education/open-schooling.jpg"
                      alt="Open Schooling"
                      width={800}
                      height={533}
                      className="w-full h-auto block"
                    />
                  </div>
                  <div className="p-6 sm:p-8 space-y-3 flex-1">
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0B3025]">
                      Open Schooling
                    </h3>
                    <p className="font-body text-charcoal/85 text-sm sm:text-base leading-relaxed">
                      Open schooling aims towards to provide an opportunity to children who are unable to attend conventional schools access for any reason. It provides the same education as those who do attend traditional schools. Swadeep observed that the school dropout ratio was very high in a particular concentrated under privileged area in Gujarat and tried to transform the mindset of community by motivating the youth to complete their studies from institutions which promotes Open Schooling such as &lsquo;Baba sahib Ambedkar Open University&rsquo;, &lsquo;National Institute of Open Schooling&rsquo; etc. Swadeep identified the potential youth from village and helped them with admission as well as preparation of exams. Swadeep continued this effort which turned surprisingly positive as the results came out. The youth is now achieving more traditional academic levels and motivating others to do so.
                    </p>
                  </div>
                </div>
              </div>

            </section>

            {/* 4. STEM Spark Program */}
            <section className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-forest/10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A] bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                    STAGE 04 • STEM EDUCATION
                  </span>
                  <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025]">
                    STEM Spark Program
                  </h2>
                  <p className="font-body text-charcoal/85 text-sm sm:text-base leading-relaxed">
                    Swadeep&rsquo;s STEM Spark Program is an innovative educational initiative aimed at enhancing the quality of school education by integrating Science, Technology, Engineering and Mathematics (STEM) into classroom learning, with a strong emphasis on teacher training and capacity building. The program seeks to move beyond conventional teaching methods, enabling students to develop critical thinking, creativity, scientific curiosity and problem-solving skills.
                  </p>
                  <p className="font-body text-charcoal/85 text-sm sm:text-base leading-relaxed">
                    Through interactive STEM activities and hands-on experiments, the program seeks to build a strong academic foundation. Teacher trainings will empower educators with modern STEM &amp; teaching-learning pedagogical techniques, enabling them to deliver engaging and effective Science &amp; Math lessons.
                  </p>
                </div>
                <div className="lg:col-span-5">
                  <div className="rounded-2xl overflow-hidden shadow-lg border border-forest/10 bg-cream">
                    <Image
                      src="/images/education/stem-spark-program.jpg"
                      alt="STEM Spark Program - Swadeep Shikshan Vikas Sanstha"
                      width={1280}
                      height={853}
                      className="w-full h-auto block"
                    />
                  </div>
                </div>
              </div>
            </section>

            <div className="bg-forest-50/80 border border-forest/15 rounded-3xl p-6 sm:p-8 text-center">
              <p className="font-body text-forest-dark font-medium text-sm sm:text-base max-w-4xl mx-auto leading-relaxed">
                We would love to expand our scope of work with other states to share our expertise in for school level computer literacy, Science-Mathematics on wheel, Self-defense training for women and of course, in the field of training and capacity building.
              </p>
            </div>
          </>
        ) : normalizedSlug === "health" ? (
          <>
            {/* 1. Project 'Arogya' */}
            <section className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-forest/10 space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A] bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                    COMMUNITY HEALTH • PROJECT AROGYA
                  </span>
                  <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025]">
                    Project &lsquo;Arogya&rsquo;:
                  </h2>
                  <p className="font-body text-charcoal/85 text-sm sm:text-base leading-relaxed">
                    Under the project Arogya, Swadeep started special initiatives to promote good health among the village community by conducting BCC (Behaviour base Community Change) Programs, Activities that promote Health Awareness, Health Camps and Strengthening of ICDS centres of project area. During the project period, we organised total 10 health camps, covered 5 ICDS centers and engaged the community of 5 villages in different BCC Programs.
                  </p>
                  <p className="font-body text-forest-dark font-semibold text-sm sm:text-base">
                    The project implemented in 3 villages which are Dhama, Fatepura and Khirsara from Surendranagar and Kutch districts.
                  </p>
                </div>
                <div className="lg:col-span-5">
                  <div className="rounded-2xl overflow-hidden shadow-lg border border-forest/10 bg-cream">
                    <Image
                      src="/images/programs/health-arogya.jpg"
                      alt="Project Arogya - Swadeep Health Camp"
                      width={800}
                      height={533}
                      className="w-full h-auto block"
                    />
                  </div>
                </div>
              </div>

              <ul className="space-y-3 bg-forest-50/70 p-6 rounded-2xl border border-forest/10">
                <li className="flex items-start space-x-3 text-sm sm:text-base text-charcoal/85">
                  <CheckCircleIcon size={18} className="text-[#174B38] shrink-0 mt-1" />
                  <span>The community change programs covered almost 9626 peoples from 5 villages of Project area by conducting specially planned activities with community.</span>
                </li>
                <li className="flex items-start space-x-3 text-sm sm:text-base text-charcoal/85">
                  <CheckCircleIcon size={18} className="text-[#174B38] shrink-0 mt-1" />
                  <span>10 different types of Health Camps were organised during the project period which benefited almost 1895 people from these villages with free check-ups and medicines.</span>
                </li>
                <li className="flex items-start space-x-3 text-sm sm:text-base text-charcoal/85">
                  <CheckCircleIcon size={18} className="text-[#174B38] shrink-0 mt-1" />
                  <span>The efforts were made towards Strengthening of ICDS with the help of conducting various programs and activities. The material was also provided at ICDS to better achieve the health goals for the children which benefited total 5 ICDS, 80 Children and 8 ICDS workers and helpers.</span>
                </li>
              </ul>
            </section>

            {/* 2. Dental Hygiene */}
            <section className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-forest/10 space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5">
                  <div className="rounded-2xl overflow-hidden shadow-lg border border-forest/10 bg-cream">
                    <Image
                      src="/images/programs/dental-hygiene.jpg"
                      alt="Dental Hygiene Awareness Program"
                      width={800}
                      height={533}
                      className="w-full h-auto block"
                    />
                  </div>
                </div>
                <div className="lg:col-span-7 space-y-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A] bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                    ORAL HEALTH • MOBILE DENTAL VAN
                  </span>
                  <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025]">
                    Dental Hygiene:
                  </h2>
                  <p className="font-body text-charcoal/85 text-sm sm:text-base leading-relaxed">
                    Swadeep has envisaged the Dental Hygiene Awareness Program for an affordable, accessible and equitable oral health care delivery in a well-coordinated manner for bringing about &lsquo;optimal oral health&rsquo; for rural community. The program is running in Rajula, Amreli district and Mahuva, Bhavnagar. The Dental Hygiene Awareness Program promotes oral health activities designed to encourage good oral health practices and increase awareness of the importance of oral health and preventive care. The Dental Hygiene Awareness Program collaborates with oral health resources available for local health departments, schools, Anganwadis, community and others concerned with oral health awareness activities.
                  </p>
                  <p className="font-body text-charcoal/85 text-sm sm:text-base leading-relaxed">
                    A well-equipped and specially designed mobile van is also developed to conduct the dental check-up camps especially in the hinterland to help people get the easy access of the service.
                  </p>
                </div>
              </div>

              <div className="space-y-4 pt-2 border-t border-forest/10">
                <p className="font-body text-charcoal/90 font-semibold text-sm sm:text-base">
                  We are trying our best to sensitize the community on health and hygiene. Currently we are deeply into different activities in identified rural areas of Gujarat, Dadra &amp; Nagar Haveli as well.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {[
                    "Dispose of solid and liquid waste",
                    "Promotion of use of toilets",
                    "Proper hand wash technique",
                    "Cleanliness of surrounding",
                    "Safe drinking water",
                    "Health check-up camps",
                    "Medical assistance",
                    "Personal hygiene kit for students",
                    "Cleanliness drives in schools and villages",
                    "Promotion of better health practices",
                    "Information and guidance of Govt. health care schemes",
                    "Distribution of masks and sanitizers",
                    "Dental hygiene",
                    "Workshop for better mental health",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center space-x-2.5 p-3 rounded-xl bg-cream/70 border border-forest/10"
                    >
                      <CheckCircleIcon size={16} className="text-[#174B38] shrink-0" />
                      <span className="text-xs sm:text-sm font-medium text-[#0B3025]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-forest-50/80 border border-forest/15 rounded-2xl p-5 text-center">
                <p className="font-body text-forest-dark font-medium text-sm sm:text-base">
                  We consider the Health as one of our core competency and looking forward to join hands with Corporates, Non-corporates and NGOs to work collaborate in Gujarat as well as other states.
                </p>
              </div>
            </section>
          </>
        ) : normalizedSlug === "livelihood" ? (
          <>
            {/* Overview & Gujarat Coastline */}
            <section className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-forest/10 space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A] bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                    COASTAL &amp; FISHERIES LIVELIHOOD
                  </span>
                  <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025]">
                    Fisheries Livelihood Development
                  </h2>
                  <p className="font-body text-charcoal/85 text-sm sm:text-base leading-relaxed">
                    The fishery sector has witnessed serious crises during the last decade owing to its limitations to adjust to the changing environment. It is caught in a net of interrelated problems like lack of finance, lack of storage facilities, lack of awareness of market information, uncertain quality of fish, low level of education among fishermen, lack of availability of other and alternative profitable occupations, inadequate income, relatively high level of expenditure, extremes of climate and many more.
                  </p>
                  <p className="font-body text-charcoal/85 text-sm sm:text-base leading-relaxed">
                    Gujarat is India&rsquo;s largest marine fish producer, mostly due to its 1640 km long coastline supports four lakh population of fishermen and women. Three fishing communities are predominant in Gujarat. They are Kharvas, Kolis and Macchiyaras. Swadeep has been working since year 2013 for the upliftment of fishermen community in Mundra, Kutch and later at Jafrabad Taluka in Amreli. The objective of fisheries livelihood project is to ensure holistic development of livelihood option for fishermen.
                  </p>
                </div>
                <div className="lg:col-span-5">
                  <div className="rounded-2xl overflow-hidden shadow-lg border border-forest/10 bg-cream">
                    <Image
                      src="/images/programs/livelihood-main.jpg"
                      alt="Livelihood - Coastal Fishermen Development"
                      width={800}
                      height={533}
                      className="w-full h-auto block"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Fisheries Information Center & Training / Capacity Building */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-forest/10 flex flex-col">
                <div className="bg-cream">
                  <Image
                    src="/images/programs/fisheries-info-center.jpg"
                    alt="Fisheries Information Center at Tragadi Port"
                    width={800}
                    height={533}
                    className="w-full h-auto block"
                  />
                </div>
                <div className="p-6 sm:p-8 space-y-4 flex-1">
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0B3025]">
                    Fisheries Information Center:
                  </h3>
                  <p className="font-body text-charcoal/85 text-sm sm:text-base leading-relaxed">
                    Swadeep has provided a one stop solution at just some foot steps away from their residences to get the proper scientific information about the fishing, types of fishes, the method of drying for better quality, product branding, market linkages and better price of the product. It has now also become a great resource for meeting and training accommodation at Tragadi port.
                  </p>
                  <div className="pt-2 border-t border-forest/10 space-y-2">
                    <h4 className="font-heading text-lg font-bold text-[#174B38]">
                      Providing aids and fishing equipment:
                    </h4>
                    <p className="font-body text-charcoal/85 text-sm leading-relaxed">
                      Swadeep identified the problems of fishermen community at Tragadi port and tried to better equip the fishermen with Ice box, solar dryer, solar boat light, tarpaulin, toilet facility, Individual first aid box, boat first aid box, instruments for packaging, gloves, and many more.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-forest/10 flex flex-col">
                <div className="bg-cream">
                  <Image
                    src="/images/programs/fishermen-training.jpg"
                    alt="Training and Capacity Building of Fishermen and Women"
                    width={800}
                    height={533}
                    className="w-full h-auto block"
                  />
                </div>
                <div className="p-6 sm:p-8 space-y-4 flex-1">
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0B3025]">
                    Training and Capacity Building of Fishermen/Women:
                  </h3>
                  <p className="font-body text-charcoal/85 text-sm sm:text-base leading-relaxed">
                    To strengthen the women of fishermen community at Tragadi port, 3 SHGs (Self Help Group) has been formed and the women are trained enough to develop quality products, packaging and marketing at their own. The trainings are conducted regularly for the topics like fish drying, formation of micro enterprise, saving of money, coastal security and awareness of education for parents.
                  </p>
                  <div className="pt-2 border-t border-forest/10 space-y-2">
                    <h4 className="font-heading text-lg font-bold text-[#174B38]">
                      Government Scheme and collaborations:
                    </h4>
                    <p className="font-body text-charcoal/85 text-sm leading-relaxed">
                      The govt. is providing so many schemes for fishermen community at Tragadi port to help them in different areas. Swadeep is providing the connections between these two ends by spreading awareness of the related schemes, helping them in official paper works and being with them in any difficulty anyway in the procedure. Swadeep organizes the camps at Tragadi port to help them get the documents like Fishing license, Boat license, PAN card, Aadhar card, E-Shram card and Kissan credit card.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Sagar Shala & COVID-19 Livelihood Support */}
            <section className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-forest/10 space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5">
                  <div className="rounded-2xl overflow-hidden shadow-lg border border-forest/10 bg-cream">
                    <Image
                      src="/images/programs/sagar-shala.jpg"
                      alt="Sagar Shala at Tragadi Port"
                      width={800}
                      height={533}
                      className="w-full h-auto block"
                    />
                  </div>
                </div>
                <div className="lg:col-span-7 space-y-6">
                  <div className="space-y-2">
                    <h3 className="font-heading text-2xl font-extrabold text-[#0B3025]">
                      Sagar Shala:
                    </h3>
                    <p className="font-body text-charcoal/85 text-sm sm:text-base leading-relaxed">
                      Sagarshala is functioning in coordination with Sarva Shiksha Abhiyan for the children of the families of fishermen living on Tragadi port. In which children are taught by teachers for STP class from government education department. Children&rsquo;s educational materials and in-school infrastructure supports are provided by CGPL with the implementation support of Swadeep. Total 120 students are registered in Sagarshala.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-forest/10 space-y-2">
                    <h3 className="font-heading text-xl font-bold text-[#174B38]">
                      Helping the community affected by COVID-19:
                    </h3>
                    <p className="font-body text-charcoal/85 text-sm sm:text-base leading-relaxed">
                      Swadeep understands the importance of single earning resource which holds the full financial responsibility to feed a full family. During COVID-19 pandemic, small businesses are hit badly. Swadeep is standing strong by them to help them grow. We have provided livelihood resources to 10 people associated with the occupation of vegetable sellers, fruit sellers and cutlery vendors. The number might look small at this moment but for the families of these people, these resources have brought a new hope with a little touch of joy to be financially stabilized again. The ration kits were also distributed to the needy ones at the time of lockdown.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </>
        ) : normalizedSlug === "infrastructure" ? (
          <>
            {/* 1. School Infrastructure */}
            <section className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-forest/10 space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A] bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                    INFRASTRUCTURE • SCHOOLS &amp; HOSTELS
                  </span>
                  <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025]">
                    School infrastructure:
                  </h2>
                  <p className="font-body text-charcoal/85 text-sm sm:text-base leading-relaxed">
                    The appearance of school is one of the major things that attract children towards school. Who would not love a school at first sight which looks like it is made by keeping only children at focus? Swadeep is having a vast experience of transforming the appearance of building and developing a child-friendly playground. We lay a special emphasis on providing playground equipment (indoor and outdoor), school library and beautification of school grounds including painting work, plantation of trees and much more. The project is currently implemented in 29 schools of Rajula taluka in Amreli district of Gujarat.
                  </p>
                  <p className="font-body text-charcoal/85 text-sm sm:text-base leading-relaxed">
                    Swadeep has also raised a helping hand for intellectual and implementation support for the development of some user specific infrastructure and educational facilities for Bhavnagar Railway School.
                  </p>
                  <p className="font-body text-forest-dark font-semibold text-sm sm:text-base bg-forest-50/70 p-4 rounded-xl border border-forest/10">
                    The Bedding facility was provided for the Rampara School hostel with capacity of 100 children.
                  </p>
                </div>
                <div className="lg:col-span-5">
                  <div className="rounded-2xl overflow-hidden shadow-lg border border-forest/10 bg-cream">
                    <Image
                      src="/images/programs/infrastructure-1.jpg"
                      alt="School Infrastructure and Playground Development"
                      width={800}
                      height={533}
                      className="w-full h-auto block"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* 2. Beautification of Anganwadi & Solar Street Lights */}
            <section className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-forest/10 space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5">
                  <div className="rounded-2xl overflow-hidden shadow-lg border border-forest/10 bg-cream">
                    <Image
                      src="/images/programs/infrastructure-2.jpg"
                      alt="Beautification of Anganwadi and Solar Street Lights"
                      width={800}
                      height={533}
                      className="w-full h-auto block"
                    />
                  </div>
                </div>
                <div className="lg:col-span-7 space-y-6">
                  <div className="space-y-3">
                    <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025]">
                      Beautification of Anganwadi:
                    </h2>
                    <p className="font-body text-charcoal/85 text-sm sm:text-base leading-relaxed">
                      Painting the walls of Anganwadi center with educational content which is not just visually beautiful but it also helps children grab the basic academic level of their age. Till the date, we have well-provided a beauty touch to Anganwadi centers with the drawings of basic learning topics like vegetables, flowers, fruits, vehicles, animals, colors, shapes, numbers, alphabets, etc. The experience of seeing the favorite cartoon character on the wall of their learning place makes children more comfortable in the building.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-forest/10 space-y-3">
                    <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025]">
                      Installation of Solar Street Lights:
                    </h2>
                    <p className="font-body text-charcoal/85 text-sm sm:text-base leading-relaxed">
                      Swadeep does not stop working only for the educational buildings. We also provide the solutions for infrastructure development for community with always keeping environment at the first priority. Under a project, the successful Installation of solar street lights is completed in the interior villages of Rajula taluka.
                    </p>
                    <p className="font-body text-forest-dark font-medium text-sm sm:text-base">
                      We also hold the expertise and would surely love to work for the development of roads, Panchayats and installation of solar lights to better serve the community.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* 3. Key Rural & School Infrastructure Facilities (7 Parts) */}
            <section className="space-y-8">
              <div className="text-center max-w-3xl mx-auto space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A] bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                  KEY INFRASTRUCTURE FACILITIES
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025]">
                  7 Facilities Built for Schools &amp; Villages
                </h2>
                <p className="font-body text-charcoal/80 text-sm sm:text-base leading-relaxed">
                  Practical, everyday facilities that make schools welcoming and village life safer and healthier.
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-6">
                {[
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
                ].map((item) => (
                  <div
                    key={item.step}
                    className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] bg-white rounded-2xl overflow-hidden shadow-xs border border-forest/10 hover:shadow-md transition-all flex flex-col"
                  >
                    <div className="relative w-full aspect-[16/10] bg-forest-900 overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                        className="object-cover"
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
                      <p className="font-body text-charcoal/80 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        ) : normalizedSlug === "disaster" ? (
          <>
            {/* 1. Disaster Experience & Images */}
            <section className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-forest/10 space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6">
                  <div className="bg-gradient-to-br from-[#0B3025] via-[#174B38] to-[#205943] text-white rounded-2xl p-6 sm:p-7 border-l-4 border-[#F47B2A] shadow-lg space-y-4">
                    <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#F47B2A] bg-white/10 px-3 py-1 rounded-full border border-white/15">
                      DISASTER RESPONSE TRACK RECORD
                    </span>
                    <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
                      Field Experience Across Major Calamities
                    </h2>
                    <p className="font-body text-white/90 text-sm sm:text-base leading-relaxed font-medium">
                      Director and Senior team members of Swadeep are having great experience of work in following disasters:
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                      {[
                        { name: "Kutch earthquake", year: "2001" },
                        { name: "Kashmir earthquake", year: "2005" },
                        { name: "Nagapattanam Tsunami", year: "2004" },
                        { name: "Surat & Navsari flood", year: "2006" },
                        { name: "Koshi flood, Bihar", year: "2008" },
                        { name: "COVID-19 Pandemic", year: "2020" },
                        { name: "Tauktae cyclone", year: "2021" },
                      ].map((d) => (
                        <li
                          key={d.name}
                          className="flex items-center justify-between gap-2 p-3 rounded-xl bg-white/10 border border-white/15 text-sm font-semibold text-white"
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            <CheckCircleIcon size={16} className="text-[#F47B2A] shrink-0" />
                            <span className="truncate">{d.name}</span>
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-[#F47B2A] text-white text-[11px] font-mono font-bold shrink-0">
                            {d.year}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl overflow-hidden shadow-lg border border-forest/10 bg-cream">
                    <Image
                      src="/images/programs/disaster-1.jpg"
                      alt="Swadeep Disaster Management Relief Work"
                      width={600}
                      height={450}
                      className="w-full h-auto block"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden shadow-lg border border-forest/10 bg-cream">
                    <Image
                      src="/images/programs/disaster-2.jpg"
                      alt="Swadeep Community Relief Distribution"
                      width={600}
                      height={450}
                      className="w-full h-auto block"
                    />
                  </div>
                </div>
              </div>

              <p className="font-body text-charcoal/85 text-sm sm:text-base leading-relaxed bg-forest-50/70 p-5 rounded-2xl border border-forest/10">
                Apart from this, Swadeep has been actively working in the underserviced areas during latest calamities Gujarat and U/T Dadra Nagar Haveli has faced in last some years. These activities were performed with the support of some social groups and individuals. The major highlights of work are as below:
              </p>

              {/* COVID-19 & Tauktae Cyclone Highlights */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-2xl bg-cream/60 border border-forest/10 overflow-hidden flex flex-col">
                  <div className="relative w-full aspect-[16/10] bg-forest-900 overflow-hidden">
                    <Image
                      src="/images/safety.jpg"
                      alt="COVID-19 Awareness and Mask Distribution by Swadeep"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-3 flex-1">
                    <h3 className="font-heading text-xl font-bold text-[#0B3025]">
                      COVID-19
                    </h3>
                    <ul className="space-y-2 text-sm text-charcoal/85">
                      <li className="flex items-start space-x-2.5">
                        <CheckCircleIcon size={16} className="text-[#174B38] shrink-0 mt-1" />
                        <span>32,000 masks distributed in 5 district of Gujarat and U/T Dadra Nagar Haveli</span>
                      </li>
                      <li className="flex items-start space-x-2.5">
                        <CheckCircleIcon size={16} className="text-[#174B38] shrink-0 mt-1" />
                        <span>6000 educational kits were distributed by collaboration with Sesame Workshop India during COVID-19 lockdown</span>
                      </li>
                      <li className="flex items-start space-x-2.5">
                        <CheckCircleIcon size={16} className="text-[#174B38] shrink-0 mt-1" />
                        <span>COVID-19 Awareness work and ration kit distributions in rural areas of Gujarat.</span>
                      </li>
                      <li className="flex items-start space-x-2.5">
                        <CheckCircleIcon size={16} className="text-[#174B38] shrink-0 mt-1" />
                        <span>Workshops for better mental health for community.</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="rounded-2xl bg-cream/60 border border-forest/10 overflow-hidden flex flex-col">
                  <div className="relative w-full aspect-[16/10] bg-forest-900 overflow-hidden">
                    <Image
                      src="/img/Disater/IMG20210527160205.jpg"
                      alt="Cyclone Tauktae Relief & Impact Assessment by Swadeep"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-3 flex-1">
                    <h3 className="font-heading text-xl font-bold text-[#0B3025]">
                      Tauktae Cyclone:
                    </h3>
                    <ul className="space-y-2 text-sm text-charcoal/85">
                      <li className="flex items-start space-x-2.5">
                        <CheckCircleIcon size={16} className="text-[#174B38] shrink-0 mt-1" />
                        <span>3,000 ration kits were distributed in the majorly affected areas of Rajula taluka of Amreli District.</span>
                      </li>
                      <li className="flex items-start space-x-2.5">
                        <CheckCircleIcon size={16} className="text-[#174B38] shrink-0 mt-1" />
                        <span>500 solar lights, 150 tarpaulin and 50 full-fledged kitchen kits were provided to the needy ones.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          </>
        ) : (
          <>
            {/* Section A: Community Need & Problem Addressed */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A] bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              {"COMMUNITY NEED"}
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025]">
              {program.communityNeed.title}
            </h2>
            <p className="font-body text-charcoal/85 text-base sm:text-lg leading-relaxed">
              {program.communityNeed.description}
            </p>

            <ul className="space-y-3 pt-2">
              {program.communityNeed.points.map((pt, i) => (
                <li key={i} className="flex items-start space-x-3">
                  <div className="w-5 h-5 rounded-full bg-[#174B38]/10 text-[#174B38] flex items-center justify-center shrink-0 mt-1">
                    <CheckCircleIcon size={16} />
                  </div>
                  <span className="font-body text-sm sm:text-base text-charcoal/80">
                    {pt.en}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-80 sm:h-96 rounded-3xl overflow-hidden shadow-xl border-4 border-white">
              <Image
                src={program.image}
                alt={program.title}
                fill
                sizes="(max-width: 768px) 100vw, 450px"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Section B: Activities & Strategic Approach */}
        <section className="space-y-8 bg-white p-6 sm:p-10 rounded-3xl shadow-sm border border-forest/10">
          <div className="max-w-3xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A]">
              {"APPROACH & ACTIVITIES"}
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025]">
              {program.approachAndActivities.title}
            </h2>
            <p className="font-body text-charcoal/80 text-sm sm:text-base">
              {program.approachAndActivities.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {program.approachAndActivities.activities.map((act, i) => (
              <div
                key={i}
                className="p-5 rounded-2xl bg-cream/60 border border-forest/10 space-y-3 hover:bg-forest-50/50 transition-colors"
              >
                <div className="w-9 h-9 rounded-xl bg-[#174B38] text-white flex items-center justify-center font-bold text-sm">
                  0{i + 1}
                </div>
                <h3 className="font-heading font-bold text-base text-[#0B3025]">
                  {act.title}
                </h3>
                <p className="font-body text-xs sm:text-sm text-charcoal/75 leading-relaxed">
                  {act.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section C: Target Groups & Geographical Scope */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Target Groups */}
          <div className="p-6 sm:p-8 rounded-3xl bg-forest-50/70 border border-forest/15 space-y-4">
            <h3 className="font-heading text-lg sm:text-xl font-bold text-[#0B3025]">
              {"Target Beneficiary Groups"}
            </h3>
            <ul className="space-y-2.5">
              {program.targetGroupsAndScope.targetGroups.map((grp, i) => (
                <li key={i} className="flex items-center space-x-3 text-sm text-charcoal/85">
                  <span className="w-2 h-2 rounded-full bg-[#F47B2A] shrink-0" />
                  <span>{grp.en}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div className="p-6 sm:p-8 rounded-3xl bg-forest-50/70 border border-forest/15 space-y-4">
            <h3 className="font-heading text-lg sm:text-xl font-bold text-[#0B3025]">
              {"Geographic Scope"}
            </h3>
            <ul className="space-y-2.5">
              {program.targetGroupsAndScope.locations.map((loc, i) => (
                <li key={i} className="flex items-center space-x-3 text-sm text-charcoal/85">
                  <span className="w-2 h-2 rounded-full bg-[#174B38] shrink-0" />
                  <span>{loc.en}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 text-xs text-charcoal/70">
              <span className="font-semibold text-[#0B3025]">
                {"Reporting Period:"}
              </span>{" "}
              {program.targetGroupsAndScope.reportingPeriod}
            </div>
          </div>
        </section>
          </>
        )}

        {/* Section D: Verified Outcomes */}
        <section className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A]">
              {"VERIFIED FIELD IMPACT"}
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B3025]">
              {"Verified Outcomes & Milestones"}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {program.verifiedOutcomes.map((out, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-3xl border border-forest/10 shadow-sm space-y-2 hover:shadow-md transition-shadow"
              >
                <div className="text-3xl font-black text-[#F47B2A]">
                  {out.value}
                </div>
                <h4 className="font-heading font-bold text-base text-[#0B3025]">
                  {out.metric}
                </h4>
                <p className="font-body text-xs sm:text-sm text-charcoal/70 leading-relaxed">
                  {out.details}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section E: Related Videos from Official YouTube Channel */}
        {programVideos.length > 0 && (
          <section className="space-y-6 pt-6 border-t border-forest/15">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#F47B2A]">
                  {"FIELD DOCUMENTATION"}
                </span>
                <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0B3025]">
                  {"Official Field Videos"}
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
                  className="bg-white rounded-2xl overflow-hidden border border-forest/10 shadow-sm hover:shadow-md transition-all group flex flex-col"
                >
                  <div className="relative aspect-video bg-black overflow-hidden">
                    <Image
                      src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                      alt={video.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 360px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 text-[11px] font-semibold text-white">
                      {video.duration}
                    </div>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <h4 className="font-heading font-bold text-sm text-[#0B3025] line-clamp-2">
                        {video.title}
                      </h4>
                      <p className="font-body text-xs text-charcoal/70 line-clamp-2 mt-1">
                        {video.description}
                      </p>
                    </div>
                    <a
                      href={`https://www.youtube.com/watch?v=${video.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-xs font-bold text-[#F47B2A] hover:text-[#E06A1B] pt-1"
                    >
                      <span>{t("watchVideo")}</span>
                      <ExternalLinkIcon size={13} className="ml-1" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Section G: Action & Collaboration Banner */}
        <section className="rounded-3xl bg-gradient-to-r from-[#0B3025] to-[#174B38] text-white p-8 sm:p-12 text-center space-y-6 shadow-xl">
          <div className="max-w-2xl mx-auto space-y-3">
            <h3 className="font-heading text-2xl sm:text-3xl font-black">
              {"Collaborate or Support This Initiative"}
            </h3>
            <p className="font-body text-sm sm:text-base text-white/85">
              {"Partner with Swadeep through CSR programs, field volunteering, or direct contributions to scale this impact."}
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
    </main>
  );
}
