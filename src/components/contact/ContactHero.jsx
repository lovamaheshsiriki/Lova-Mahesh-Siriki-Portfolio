import { motion, useReducedMotion } from 'motion/react';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export default function ContactHero() {
  const shouldReduceMotion = useReducedMotion();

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
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
          className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs text-[#8AB8FF]"
        >
          <span className="font-mono-label">06</span>
          <span className="text-white/20" aria-hidden="true">
            /
          </span>
          <span>Direct Channels</span>
        </motion.div>

        <motion.h1
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: EDITORIAL_EASE }}
          className="mt-5 font-display text-[2.6rem] sm:text-[3.6rem] lg:text-[4.5rem] font-bold tracking-[-0.035em] leading-[1.04] text-[#F5F6F8]"
        >
          Let&apos;s Connect
        </motion.h1>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: EDITORIAL_EASE }}
          className="mt-5 font-display text-xl sm:text-2xl font-medium tracking-[-0.02em] leading-[1.4] text-[#8AB8FF] max-w-2xl"
        >
          Have an idea, opportunity or project in mind? I&apos;d love to hear from
          you.
        </motion.p>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18, ease: EDITORIAL_EASE }}
          className="mt-5 max-w-2xl text-base sm:text-[17px] leading-[1.75] text-[#929EAF]"
        >
          I&apos;m always open to meaningful conversations, collaboration
          opportunities, interesting projects and opportunities to learn and grow.
        </motion.p>
      </div>
    </section>
  );
}
