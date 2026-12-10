import { motion, useReducedMotion } from 'motion/react';
import { Layers } from 'lucide-react';
import { skillCategories, skillsPageData } from '../../data/skills';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export default function SkillsHero() {
  const shouldReduceMotion = useReducedMotion();
  const totalCategories = skillCategories.length;
  const totalTechnologies = skillCategories.reduce(
    (sum, cat) => sum + cat.items.length,
    0
  );

  return (
    <section className="relative bg-[#0B1020] text-[#F5F6F8] border-b border-white/10 overflow-x-clip">
      <div
        className="absolute inset-0 bg-architectural-grid opacity-70 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -top-36 left-[-8%] h-[420px] w-[420px] rounded-full bg-[#3985F6]/14 blur-[130px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs text-[#8AB8FF]"
            >
              <span className="font-mono-label">02</span>
              <span className="text-white/20" aria-hidden="true">
                /
              </span>
              <span>{skillsPageData.eyebrow}</span>
            </motion.div>

            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: EDITORIAL_EASE }}
              className="mt-5 font-display text-[2.6rem] sm:text-[3.6rem] lg:text-[4.5rem] font-bold tracking-[-0.035em] leading-[1.04] text-[#F5F6F8]"
            >
              {skillsPageData.heading}
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: EDITORIAL_EASE }}
              className="mt-5 font-display text-xl sm:text-2xl font-medium tracking-[-0.02em] leading-[1.4] text-[#8AB8FF] max-w-2xl"
            >
              {skillsPageData.subheading}
            </motion.p>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: EDITORIAL_EASE }}
              className="mt-5 max-w-2xl text-base sm:text-[17px] leading-[1.75] text-[#929EAF]"
            >
              {skillsPageData.description}
            </motion.p>
          </div>

          {/* Right Structural Inventory Readout */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: EDITORIAL_EASE }}
            className="lg:col-span-4"
          >
            <div className="rounded-2xl border border-white/12 bg-[#101827]/90 p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono-label text-xs text-[#8AB8FF]">
                  Skill Index Overview
                </span>
                <Layers className="h-4 w-4 text-[#3985F6]" aria-hidden="true" />
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4">
                <div>
                  <p className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white">
                    0{totalCategories}
                  </p>
                  <p className="mt-1 text-xs text-[#929EAF]">Core Categories</p>
                </div>
                <div>
                  <p className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white">
                    {totalTechnologies}
                  </p>
                  <p className="mt-1 text-xs text-[#929EAF]">
                    Technologies &amp; Concepts
                  </p>
                </div>
              </div>

              <p className="mt-5 pt-4 border-t border-white/10 font-mono-label text-[11px] leading-relaxed text-[#929EAF]">
                Organized by domain — focused on continuous learning and applied
                implementation.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
