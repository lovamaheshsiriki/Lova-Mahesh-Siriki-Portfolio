import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Copy,
  GraduationCap,
  Mail,
  Sparkles,
} from 'lucide-react';
import Button from '../components/Button';
import ProfilePortrait from '../components/ProfilePortrait';
import ProjectCard from '../components/ProjectCard';
import SectionHeading from '../components/SectionHeading';
import SocialLinks from '../components/SocialLinks';
import AnimatedSection from '../components/AnimatedSection';
import { profileData } from '../data/profile';
import { projectsData } from '../data/projects';
import { experienceData } from '../data/experience';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export default function Home() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [activeFocusIndex, setActiveFocusIndex] = useState(0);
  const [emailCopied, setEmailCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    document.title = 'Lova Mahesh Siriki — CS Undergraduate, Software & AI/ML';
  }, []);

  useEffect(() => {
    if (shouldReduceMotion) return undefined;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profileData.roleTags.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [shouldReduceMotion]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.contact.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profileData.contact.email}`;
    }
  };

  const featuredProjects = projectsData.filter((project) => project.featured);
  const activeFocus = profileData.focusAreas[activeFocusIndex];

  return (
    <div className="overflow-x-clip">
      {/* =====================================================================
          HERO SECTION — Deep Obsidian Surface
      ===================================================================== */}
      <section className="relative bg-[#0B1020] text-[#F5F6F8] border-b border-white/10">
        {/* Ambient architectural backdrop */}
        <div
          className="absolute inset-0 bg-architectural-grid opacity-70 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-[#3985F6]/14 blur-[130px] pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-[-120px] left-[-8%] h-[360px] w-[360px] rounded-full bg-[#8AB8FF]/8 blur-[110px] pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 pt-10 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-7">
              {/* Academic & Availability Eyebrow */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-2xl sm:rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs text-[#929EAF] backdrop-blur-sm"
              >
                <span className="inline-flex items-center gap-1.5 text-[#8AB8FF] font-medium">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>B.Tech CSE (Data Science)</span>
                </span>
                <span className="hidden sm:inline text-white/20" aria-hidden="true">
                  /
                </span>
                <span>MVGR College of Engineering · 2027</span>
              </motion.div>

              {/* Kinetic Role Switcher */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.04, ease: EDITORIAL_EASE }}
                className="mt-7 flex items-center gap-3"
              >
                <span className="h-px w-8 shrink-0 bg-[#3985F6]" aria-hidden="true" />
                <div className="relative flex h-6 min-w-[210px] items-center overflow-hidden">
                  <AnimatePresence initial={false} mode="wait">
                    <motion.span
                      key={profileData.roleTags[roleIndex]}
                      initial={
                        shouldReduceMotion ? false : { opacity: 0, y: 8 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        shouldReduceMotion ? undefined : { opacity: 0, y: -8 }
                      }
                      transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                      className="block font-mono-label text-xs sm:text-sm font-medium tracking-wide text-[#8AB8FF]"
                    >
                      {profileData.roleTags[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </motion.div>

              {/* Main Display Name */}
              <motion.h1
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                animate={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08, ease: EDITORIAL_EASE }}
                className="mt-4 font-display text-[2.5rem] sm:text-[3.5rem] lg:text-[4.35rem] font-bold tracking-[-0.035em] leading-[1.04] text-[#F5F6F8]"
              >
                {profileData.name}
              </motion.h1>

              {/* Value Statement */}
              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                animate={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.12, ease: EDITORIAL_EASE }}
                className="mt-5 max-w-2xl text-base sm:text-[18px] leading-[1.7] text-[#929EAF]"
              >
                {profileData.introduction}
              </motion.p>

              {/* Primary & Secondary CTAs */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                animate={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.16, ease: EDITORIAL_EASE }}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <Button to="/projects" variant="primary" size="lg">
                  Explore Projects
                </Button>
                <Button to="/contact" variant="secondary" size="lg">
                  Get in Touch
                </Button>
              </motion.div>

              {/* Social Links */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: EDITORIAL_EASE }}
                className="mt-8 pt-7 border-t border-white/10"
              >
                <SocialLinks surface="dark" />
              </motion.div>
            </div>

            {/* Portrait Frame Column */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-[380px] sm:max-w-[410px]">
                <ProfilePortrait
                  src={profileData.portrait.imageSrc}
                  alt={profileData.portrait.alt}
                  aspectRatio={profileData.portrait.aspectRatio}
                  caption={profileData.portrait.caption}
                  initials={profileData.initials}
                />
              </div>
            </div>
          </div>

          {/* Bottom Hero Anchor Strip */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={shouldReduceMotion ? false : { opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-14 pt-6 border-t border-white/10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <a
              href="#about-preview"
              className="inline-flex items-center gap-2.5 text-xs font-medium text-[#929EAF] hover:text-white transition-colors w-fit"
            >
              <ArrowDown
                className="h-3.5 w-3.5 text-[#3985F6] animate-scroll-cue"
                aria-hidden="true"
              />
              <span>Scroll to explore</span>
            </a>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono-label text-xs text-[#929EAF]">
              <span>01 · Software Development</span>
              <span className="text-white/20 hidden lg:inline" aria-hidden="true">
                |
              </span>
              <span>02 · Deep Learning &amp; Vision</span>
              <span className="text-white/20 hidden lg:inline" aria-hidden="true">
                |
              </span>
              <span className="text-[#8AB8FF]">Sankalp Hackathon 1st Prize</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          01. ABOUT PREVIEW — Architectural Off-White Surface
      ===================================================================== */}
      <section
        id="about-preview"
        className="relative bg-[#F5F6F8] text-[#0B1020] border-b border-[#0B1020]/10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-20 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            <AnimatedSection className="lg:col-span-5">
              <SectionHeading
                index="01"
                eyebrow="About Preview"
                title="Grounded in computer science, driven by curiosity."
                surface="light"
              />

              <div className="mt-8 rounded-2xl border border-[#0B1020]/10 bg-white p-5 sm:p-6 shadow-[0_12px_30px_-22px_rgba(11,16,32,0.2)]">
                <p className="font-mono-label text-xs text-[#3985F6]">
                  Academic Track
                </p>
                <p className="mt-2 font-display text-lg font-semibold text-[#0B1020]">
                  {profileData.education.degree}
                </p>
                <p className="mt-1 text-sm text-[#475569]">
                  Specialization in {profileData.education.specialization}
                </p>
                <div className="mt-4 pt-3.5 border-t border-[#0B1020]/8 flex items-center justify-between text-xs text-[#475569]">
                  <span>{profileData.education.institution}</span>
                  <span className="font-mono-label font-medium text-[#0B1020]">
                    Expected {profileData.education.expectedGraduation}
                  </span>
                </div>
              </div>

              <div className="mt-7">
                <Button to="/about" variant="dark" size="md">
                  More About Me
                </Button>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1} className="lg:col-span-7 flex flex-col justify-center">
              <p className="font-display text-xl sm:text-2xl font-medium tracking-[-0.02em] leading-[1.45] text-[#0B1020]">
                I approach engineering as a balance between analytical rigor and thoughtful product
                craft—exploring how data science, deep learning, and clean software architecture
                come together in real-world applications.
              </p>

              <div className="mt-10 divide-y divide-[#0B1020]/10 border-y border-[#0B1020]/10">
                <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline">
                  <span className="sm:col-span-4 font-mono-label text-xs font-medium text-[#3985F6]">
                    Core Interests
                  </span>
                  <p className="sm:col-span-8 text-sm sm:text-[15px] leading-[1.65] text-[#475569]">
                    Software Development, Artificial Intelligence, Machine Learning, Deep Learning,
                    Computer Vision, Data Science, and Intelligent Applications.
                  </p>
                </div>

                <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline">
                  <span className="sm:col-span-4 font-mono-label text-xs font-medium text-[#3985F6]">
                    Problem Solving
                  </span>
                  <p className="sm:col-span-8 text-sm sm:text-[15px] leading-[1.65] text-[#475569]">
                    Iterative prototyping from first principles—testing ideas in Python and PyTorch,
                    evaluating behavior carefully, and packaging solutions into clean interfaces.
                  </p>
                </div>

                <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline">
                  <span className="sm:col-span-4 font-mono-label text-xs font-medium text-[#3985F6]">
                    Current Focus
                  </span>
                  <p className="sm:col-span-8 text-sm sm:text-[15px] leading-[1.65] text-[#475569]">
                    Strengthening modern frontend engineering with React while deepening practical
                    applied experience in AI and visual perception systems.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* =====================================================================
          02. TECHNICAL INTERESTS & CAPABILITIES — Deep Navy Surface
      ===================================================================== */}
      <section className="relative bg-[#101827] text-[#F5F6F8] border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-20 sm:py-24 lg:py-28">
          <AnimatedSection className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              index="02"
              eyebrow="Technical Interests"
              title="Areas of exploration and engineering craft."
              description="Select a focus area to inspect how my undergraduate studies and hands-on experimentation align."
              surface="dark"
            />
            <Button to="/skills" variant="secondary" size="md" className="w-fit shrink-0">
              View All Skills
            </Button>
          </AnimatedSection>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Interactive Index List */}
            <div className="lg:col-span-7 flex flex-col divide-y divide-white/10 border-y border-white/10">
              {profileData.focusAreas.map((area, index) => {
                const isSelected = index === activeFocusIndex;
                return (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => setActiveFocusIndex(index)}
                    onMouseEnter={() => setActiveFocusIndex(index)}
                    aria-pressed={isSelected}
                    className="group relative flex w-full items-center justify-between gap-4 py-5 px-4 text-left transition-colors cursor-pointer"
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="focus-area-highlight"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 360, damping: 32 }
                        }
                        className="absolute inset-0 bg-white/[0.04] border-l-2 border-[#3985F6]"
                        aria-hidden="true"
                      />
                    )}
                    <div className="relative z-10 flex items-center gap-4 sm:gap-6">
                      <span
                        className={`font-mono-label text-xs transition-colors ${
                          isSelected ? 'text-[#8AB8FF]' : 'text-[#929EAF]'
                        }`}
                      >
                        {area.id}
                      </span>
                      <div>
                        <p
                          className={`font-display text-lg sm:text-xl font-semibold tracking-[-0.02em] transition-colors ${
                            isSelected
                              ? 'text-white'
                              : 'text-[#929EAF] group-hover:text-white'
                          }`}
                        >
                          {area.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[#929EAF]">{area.domain}</p>
                      </div>
                    </div>

                    <ArrowUpRight
                      className={`relative z-10 h-4 w-4 shrink-0 transition-all duration-200 ${
                        isSelected
                          ? 'text-[#8AB8FF] translate-x-0.5 -translate-y-0.5'
                          : 'text-[#929EAF]/50 group-hover:text-white'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Detail Panel */}
            <div className="lg:col-span-5">
              <div className="relative h-full rounded-2xl border border-white/12 bg-[#0B1020] p-6 sm:p-8 flex flex-col justify-between overflow-hidden">
                <div
                  className="absolute -top-16 -right-16 h-44 w-44 rounded-full bg-[#3985F6]/15 blur-3xl pointer-events-none"
                  aria-hidden="true"
                />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFocus.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                    className="relative z-10"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 rounded-full border border-[#8AB8FF]/25 bg-[#3985F6]/10 px-3 py-1 font-mono-label text-xs text-[#8AB8FF]">
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        <span>{activeFocus.domain}</span>
                      </span>
                      <span className="font-mono-label text-xs text-[#929EAF]">
                        Focus {activeFocus.id} / 04
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-2xl sm:text-[1.7rem] font-semibold tracking-[-0.025em] text-white">
                      {activeFocus.title}
                    </h3>

                    <p className="mt-4 text-sm sm:text-[15px] leading-[1.7] text-[#929EAF]">
                      {activeFocus.summary}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="relative z-10 mt-8 pt-5 border-t border-white/10 flex flex-wrap gap-2 text-xs text-[#929EAF]">
                  <span className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1">
                    Python · Java · JavaScript · SQL
                  </span>
                  <span className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1">
                    PyTorch · Scikit-learn · React
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          03. SELECTED PROJECTS PREVIEW — Architectural Off-White Surface
      ===================================================================== */}
      <section className="relative bg-[#F5F6F8] text-[#0B1020] border-b border-[#0B1020]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-20 sm:py-24 lg:py-28">
          <AnimatedSection className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              index="03"
              eyebrow="Selected Projects"
              title="Initial project showcase."
              description="Only verified project titles are listed below. Detailed descriptions, architectures, and repository links are marked as placeholders until finalized."
              surface="light"
            />
            <Button to="/projects" variant="dark" size="md" className="w-fit shrink-0">
              All 5 Projects
            </Button>
          </AnimatedSection>

          {/* Asymmetric 12-column editorial grid */}
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {featuredProjects.map((project, idx) => {
              const spanClass =
                idx === 0
                  ? 'lg:col-span-7'
                  : idx === 1
                    ? 'lg:col-span-5'
                    : idx === 2
                      ? 'lg:col-span-5'
                      : 'lg:col-span-7';
              return (
                <ProjectCard
                  key={project.id}
                  project={project}
                  surface="light"
                  delay={idx * 0.06}
                  className={spanClass}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          04. EXPERIENCE & RECOGNITION PREVIEW — Deep Obsidian Surface
      ===================================================================== */}
      <section className="relative bg-[#0B1020] text-[#F5F6F8] border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-20 sm:py-24 lg:py-28">
          <AnimatedSection className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              index="04"
              eyebrow="Experience &amp; Recognition"
              title="Verified milestones and competitive recognition."
              surface="dark"
            />
            <Button to="/experience" variant="secondary" size="md" className="w-fit shrink-0">
              View Experience
            </Button>
          </AnimatedSection>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {experienceData.map((item, idx) => {
              const isAchievement = item.type === 'Achievement';
              const Icon = isAchievement ? Award : Briefcase;
              return (
                <AnimatedSection
                  key={item.id}
                  delay={idx * 0.08}
                  className="group relative rounded-2xl border border-white/10 bg-[#101827] p-6 sm:p-8 transition-colors hover:border-[#8AB8FF]/35"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#3985F6]/30 bg-[#3985F6]/10 px-3 py-1 font-mono-label text-xs text-[#8AB8FF]">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{item.type}</span>
                    </span>

                    <span className="font-mono-label text-xs text-[#929EAF]">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-[15px] leading-[1.65] text-[#929EAF]">
                    {item.domain}
                  </p>

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-[#929EAF]">
                    <span>{item.organization}</span>
                    {item.highlight && (
                      <span className="font-mono-label text-[#8AB8FF]">
                        {item.highlight}
                      </span>
                    )}
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          05. CONTACT CTA — Architectural Contrast Closing Band
      ===================================================================== */}
      <section className="relative bg-[#101827] text-[#F5F6F8]">
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(57,133,246,0.16),transparent_60%)] pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-20 sm:py-24">
          <AnimatedSection className="rounded-3xl border border-white/12 bg-[#0B1020]/85 p-8 sm:p-12 lg:p-14 backdrop-blur-md">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="font-mono-label text-xs text-[#8AB8FF]">
                  05 · Open to Collaborations &amp; Opportunities
                </span>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.15] text-white">
                  Interested in connecting or discussing software and AI projects?
                </h2>
                <p className="mt-4 max-w-xl text-sm sm:text-base leading-[1.7] text-[#929EAF]">
                  Reach out directly via email or connect on GitHub and LinkedIn. Always happy to
                  discuss engineering, machine learning, and new opportunities.
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <Button to="/contact" variant="primary" size="lg">
                    Contact Page
                  </Button>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm font-medium text-[#F5F6F8] hover:border-[#8AB8FF]/45 hover:bg-white/[0.08] transition-all cursor-pointer"
                  >
                    {emailCopied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                        <span className="text-emerald-300">Email Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-[#8AB8FF]" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={`mailto:${profileData.contact.email}`}
                  className="inline-flex items-center gap-2 font-mono-label text-xs sm:text-sm text-[#929EAF] hover:text-[#8AB8FF] transition-colors"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{profileData.contact.email}</span>
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
