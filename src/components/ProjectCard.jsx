import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Layers, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ProjectCard({
  project,
  surface = 'light',
  className = '',
  delay = 0,
}) {
  const shouldReduceMotion = useReducedMotion();
  const isLight = surface === 'light';
  const isLarge = project.size === 'large';

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border transition-all duration-300 ${
        isLight
          ? 'border-[#0B1020]/10 bg-white hover:border-[#3985F6]/45 shadow-[0_14px_40px_-24px_rgba(11,16,32,0.18)]'
          : 'border-white/10 bg-[#101827] hover:border-[#8AB8FF]/35'
      } ${className}`}
    >
      {/* Editorial visual preview slot */}
      <div
        className={`relative overflow-hidden border-b ${
          isLight ? 'border-[#0B1020]/8' : 'border-white/10'
        } ${isLarge ? 'h-56 sm:h-64' : 'h-44 sm:h-48'}`}
      >
        {project.imageSrc ? (
          <img
            src={project.imageSrc}
            alt={`${project.title} preview`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div
            className={`relative flex h-full w-full flex-col justify-between p-5 sm:p-6 ${
              isLight
                ? 'bg-[radial-gradient(circle_at_85%_20%,rgba(57,133,246,0.12),transparent_55%),linear-gradient(145deg,#f8fafc_0%,#eef2f8_100%)]'
                : 'bg-[radial-gradient(circle_at_85%_20%,rgba(57,133,246,0.18),transparent_55%),linear-gradient(145deg,#141e33_0%,#0b1020_100%)]'
            }`}
          >
            {/* Subtle architectural grid */}
            <div
              className={`absolute inset-0 pointer-events-none ${
                isLight ? 'bg-paper-grid opacity-80' : 'bg-architectural-grid opacity-60'
              }`}
              aria-hidden="true"
            />

            <div className="relative z-10 flex items-center justify-between gap-2">
              <span
                className={`font-mono-label text-xs font-medium px-2.5 py-1 rounded-full border ${
                  isLight
                    ? 'border-[#0B1020]/10 bg-white/80 text-[#0B1020]'
                    : 'border-white/12 bg-[#0B1020]/60 text-[#8AB8FF]'
                }`}
              >
                {project.index}
              </span>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium border ${
                  isLight
                    ? 'border-amber-600/20 bg-amber-500/10 text-amber-800'
                    : 'border-amber-400/25 bg-amber-400/10 text-amber-200'
                }`}
              >
                <Clock className="h-3 w-3" aria-hidden="true" />
                <span>{project.status}</span>
              </span>
            </div>

            {/* Abstract geometric wireframe preview placeholder */}
            <div className="relative z-10 my-auto flex items-center justify-between gap-4 pt-3">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${
                    isLight
                      ? 'border-[#3985F6]/25 bg-white text-[#3985F6]'
                      : 'border-[#8AB8FF]/25 bg-[#0B1020]/80 text-[#8AB8FF]'
                  }`}
                >
                  <Layers className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p
                    className={`font-mono-label text-[11px] ${
                      isLight ? 'text-[#475569]' : 'text-[#929EAF]'
                    }`}
                  >
                    Preview Canvas
                  </p>
                  <p
                    className={`text-xs font-medium ${
                      isLight ? 'text-[#0B1020]' : 'text-[#F5F6F8]'
                    }`}
                  >
                    Visual &amp; technical case study pending
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Content block */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <h3
            className={`font-display font-semibold tracking-[-0.025em] leading-[1.2] transition-colors duration-200 ${
              isLarge ? 'text-2xl sm:text-[1.65rem]' : 'text-xl sm:text-[1.35rem]'
            } ${
              isLight
                ? 'text-[#0B1020] group-hover:text-[#3985F6]'
                : 'text-[#F5F6F8] group-hover:text-[#8AB8FF]'
            }`}
          >
            {project.title}
          </h3>

          <p
            className={`mt-3 text-sm sm:text-[15px] leading-[1.65] ${
              isLight ? 'text-[#475569]' : 'text-[#929EAF]'
            }`}
          >
            {project.summary}
          </p>
        </div>

        <div
          className={`mt-6 pt-4 border-t flex items-center justify-between gap-3 ${
            isLight ? 'border-[#0B1020]/8' : 'border-white/10'
          }`}
        >
          <span
            className={`font-mono-label text-xs ${
              isLight ? 'text-[#475569]' : 'text-[#929EAF]'
            }`}
          >
            {project.tags.length > 0
              ? project.tags.join(' · ')
              : 'Stack & links: to be added'}
          </span>

          <Link
            to="/projects"
            aria-label={`View ${project.title} on Projects page`}
            className={`inline-flex items-center gap-1 text-xs font-semibold transition-colors ${
              isLight
                ? 'text-[#0B1020] hover:text-[#3985F6]'
                : 'text-[#8AB8FF] hover:text-white'
            }`}
          >
            <span>Projects</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
