import { motion, useReducedMotion } from 'motion/react';
import { BookOpen, FileText } from 'lucide-react';
import Button from '../Button';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export default function PublicationsEmptyState() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative bg-[#F5F6F8] text-[#0B1020] border-b border-[#0B1020]/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-20 sm:py-24 lg:py-28">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center rounded-3xl border border-[#0B1020]/10 bg-white p-8 sm:p-12 lg:p-14 shadow-[0_18px_50px_-30px_rgba(11,16,32,0.2)]"
        >
          {/* Left Research-Themed Architectural Visual */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-[#0B1020]/10 bg-[#0B1020] p-7 sm:p-8 text-[#F5F6F8]">
              <div
                className="absolute inset-0 bg-architectural-grid opacity-60 pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute -top-14 -right-14 h-40 w-40 rounded-full bg-[#3985F6]/20 blur-3xl pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative z-10 flex items-center justify-between">
                <span className="font-mono-label text-xs text-[#8AB8FF]">
                  Publication Archive
                </span>
                <span className="font-mono-label text-[11px] rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 text-[#929EAF]">
                  0 Entries
                </span>
              </div>

              {/* Calibrated Manuscript Index Graphic */}
              <div className="relative z-10 my-8 flex flex-col items-center justify-center py-4">
                <motion.div
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : { y: [0, -4, 0] }
                  }
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#8AB8FF]/35 bg-[#3985F6]/15 text-[#8AB8FF]"
                >
                  <BookOpen className="h-7 w-7" aria-hidden="true" />
                </motion.div>

                <div className="mt-6 w-full space-y-2.5">
                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
                    <FileText
                      className="h-4 w-4 text-[#3985F6] shrink-0"
                      aria-hidden="true"
                    />
                    <div className="flex-1 space-y-1.5">
                      <div className="h-1.5 w-3/4 rounded-full bg-white/15" />
                      <div className="h-1.5 w-1/2 rounded-full bg-white/10" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative z-10 border-t border-white/10 pt-4 flex items-center justify-between font-mono-label text-[11px] text-[#929EAF]">
                <span>Papers · Preprints · Articles</span>
                <span className="text-[#8AB8FF]">Ready</span>
              </div>
            </div>
          </div>

          {/* Right Intentional Empty State Copy */}
          <div className="lg:col-span-7 lg:pl-4">
            <span className="font-mono-label text-xs text-[#3985F6]">
              Current Status
            </span>

            <h2 className="mt-3 font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-semibold tracking-[-0.03em] leading-[1.15] text-[#0B1020]">
              No Research Publications Yet
            </h2>

            <div className="mt-5 space-y-4 text-base sm:text-[17px] leading-[1.75] text-[#475569]">
              <p>
                I haven&apos;t published any research papers yet. I&apos;m currently
                focused on exploring technical ideas, building practical projects and
                expanding my knowledge through continuous experimentation and learning.
              </p>
              <p>
                More research and publications may appear here as my journey progresses.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#0B1020]/10 flex flex-wrap items-center gap-4">
              <Button to="/projects" variant="dark" size="lg">
                Explore Projects
              </Button>
              <Button to="/experience" variant="outline-light" size="lg">
                View Experience
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
