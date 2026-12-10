import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Award, CheckCircle2 } from 'lucide-react';
import ProjectActions from './ProjectActions';
import ProjectVisual from './ProjectVisual';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export default function FeaturedProject({
  project,
  reversed = false,
  variant = 'light',
}) {
  const [detailsOpen, setDetailsOpen] = useState(true);
  const shouldReduceMotion = useReducedMotion();
  const isDark = variant === 'dark';

  return (
    <motion.article
      layout={!shouldReduceMotion}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.99 }}
      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
      className={`group overflow-hidden rounded-3xl border transition-all duration-300 ${
        isDark
          ? 'border-[#3985F6]/30 bg-[#0B1020] text-[#F5F6F8] shadow-[0_24px_60px_-28px_rgba(11,16,32,0.7)]'
          : 'border-[#0B1020]/12 bg-white text-[#0B1020] hover:border-[#3985F6]/45 shadow-[0_18px_50px_-28px_rgba(11,16,32,0.22)]'
      }`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Visual Preview Pane */}
        <div
          className={`lg:col-span-5 ${
            reversed ? 'lg:order-2 lg:border-l' : 'lg:border-r'
          } border-b lg:border-b-0 ${
            isDark ? 'border-white/10' : 'border-[#0B1020]/10'
          }`}
        >
          <ProjectVisual
            project={project}
            surface={isDark ? 'dark' : 'dark'}
            tall
          />
        </div>

        {/* Editorial Case Study Body */}
        <div
          className={`lg:col-span-7 p-6 sm:p-9 lg:p-10 flex flex-col justify-between ${
            reversed ? 'lg:order-1' : ''
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={`font-mono-label text-xs font-medium px-2.5 py-1 rounded-full border ${
                    isDark
                      ? 'border-[#8AB8FF]/30 bg-[#3985F6]/15 text-[#8AB8FF]'
                      : 'border-[#0B1020]/10 bg-[#F5F6F8] text-[#3985F6]'
                  }`}
                >
                  Featured · {project.number}
                </span>
                <span
                  className={`font-mono-label text-xs ${
                    isDark ? 'text-[#929EAF]' : 'text-[#475569]'
                  }`}
                >
                  {project.category}
                </span>
              </div>

              {project.number === '01' && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-700">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>First Prize — Sankalp Hackathon</span>
                </span>
              )}
            </div>

            <h2
              className={`mt-5 font-display text-2xl sm:text-3xl lg:text-[2rem] font-semibold tracking-[-0.03em] leading-[1.15] ${
                isDark ? 'text-white' : 'text-[#0B1020]'
              }`}
            >
              {project.title}
            </h2>

            <p
              className={`mt-4 text-sm sm:text-base leading-[1.75] ${
                isDark ? 'text-[#929EAF]' : 'text-[#475569]'
              }`}
            >
              {project.shortDescription}
            </p>

            {/* Key Capabilities / Details */}
            {project.highlights?.length > 0 && detailsOpen && (
              <div
                className={`mt-6 rounded-2xl border p-5 ${
                  isDark
                    ? 'border-white/10 bg-[#101827]/80'
                    : 'border-[#0B1020]/8 bg-[#F5F6F8]'
                }`}
              >
                <p
                  className={`font-mono-label text-[11px] mb-3 ${
                    isDark ? 'text-[#8AB8FF]' : 'text-[#3985F6]'
                  }`}
                >
                  Key Highlights &amp; Scope
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className={`flex items-start gap-2 text-xs sm:text-[13px] leading-[1.55] ${
                        isDark ? 'text-[#F5F6F8]/90' : 'text-[#0B1020]/85'
                      }`}
                    >
                      <CheckCircle2
                        className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${
                          isDark ? 'text-[#8AB8FF]' : 'text-[#3985F6]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div
            className={`mt-7 pt-5 border-t ${
              isDark ? 'border-white/10' : 'border-[#0B1020]/10'
            }`}
          >
            <ProjectActions
              githubUrl={project.githubUrl}
              liveDemoUrl={project.liveDemoUrl}
              hasDetails={project.highlights?.length > 0}
              detailsOpen={detailsOpen}
              onToggleDetails={() => setDetailsOpen((prev) => !prev)}
              surface={isDark ? 'dark' : 'light'}
            />
          </div>
        </div>
      </div>
    </motion.article>
  );
}
