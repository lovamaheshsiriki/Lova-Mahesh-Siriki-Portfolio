import { motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';
import ProfilePortrait from '../ProfilePortrait';
import { aboutData } from '../../data/about';
import { profileData } from '../../data/profile';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export default function AboutHero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative bg-[#0B1020] text-[#F5F6F8] border-b border-white/10 overflow-x-clip">
      <div
        className="absolute inset-0 bg-architectural-grid opacity-70 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -top-36 right-[-8%] h-[460px] w-[460px] rounded-full bg-[#3985F6]/14 blur-[130px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs text-[#8AB8FF]"
            >
              <span className="font-mono-label">01</span>
              <span className="text-white/20" aria-hidden="true">
                /
              </span>
              <span>{aboutData.hero.eyebrow}</span>
            </motion.div>

            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: EDITORIAL_EASE }}
              className="mt-5 font-display text-[2.6rem] sm:text-[3.6rem] lg:text-[4.5rem] font-bold tracking-[-0.035em] leading-[1.04] text-[#F5F6F8]"
            >
              {aboutData.hero.heading}
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: EDITORIAL_EASE }}
              className="mt-5 font-display text-xl sm:text-2xl font-medium tracking-[-0.02em] leading-[1.4] text-[#8AB8FF] max-w-2xl"
            >
              {aboutData.hero.subheading}
            </motion.p>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: EDITORIAL_EASE }}
              className="mt-5 max-w-xl text-base leading-[1.7] text-[#929EAF]"
            >
              {profileData.education.degree} · {profileData.education.specialization} at{' '}
              {profileData.education.institution}.
            </motion.p>

            {/* Quick Section Jump Links */}
            <motion.nav
              aria-label="About page sections"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: EDITORIAL_EASE }}
              className="mt-9 pt-7 border-t border-white/10 flex flex-wrap items-center gap-2.5"
            >
              {aboutData.hero.anchors.map((anchor) => (
                <a
                  key={anchor.href}
                  href={anchor.href}
                  className="group inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-2 text-xs sm:text-sm font-medium text-[#929EAF] transition-all duration-200 hover:border-[#8AB8FF]/45 hover:bg-[#3985F6]/10 hover:text-white"
                >
                  <span>{anchor.label}</span>
                  <ArrowDownRight
                    className="h-3.5 w-3.5 text-[#3985F6] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </motion.nav>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[360px] sm:max-w-[390px]">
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
      </div>
    </section>
  );
}
