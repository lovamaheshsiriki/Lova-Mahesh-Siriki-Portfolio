import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import ProjectActions from './ProjectActions';
import ProjectVisual from './ProjectVisual';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export default function ProjectCard({
  project,
  headingTag = 'h3',
  className = '',
  delay = 0,
}) {
  const HeadingTag = headingTag;
  const [detailsOpen, setDetailsOpen] = useState(
    project.id === 'netsage-ai'
  );
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      layout={!shouldReduceMotion}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.38, delay, ease: EDITORIAL_EASE }}
      className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#0B1020]/10 bg-white transition-all duration-300 hover:border-[#3985F6]/45 shadow-[0_14px_40px_-26px_rgba(11,16,32,0.2)] ${className}`}
    >
      <div>
        <div className="border-b border-[#0B1020]/8">
          <ProjectVisual project={project} surface="light" />
        </div>

        <div className="p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-label text-[11px] text-[#3985F6]">
              Project {project.number}
            </span>
            <span className="font-mono-label text-[11px] text-[#475569]">
              {project.status}
            </span>
          </div>

          <HeadingTag className="mt-3 font-display text-xl sm:text-[1.4rem] font-semibold tracking-[-0.025em] leading-[1.22] text-[#0B1020] group-hover:text-[#3985F6] transition-colors">
            {project.title}
          </HeadingTag>

          <p className="mt-3 text-sm sm:text-[15px] leading-[1.7] text-[#475569]">
            {project.shortDescription}
          </p>

          {project.highlights?.length > 0 && detailsOpen && (
            <div className="mt-5 rounded-xl border border-[#0B1020]/8 bg-[#F5F6F8] p-4">
              <p className="font-mono-label text-[11px] text-[#3985F6] mb-2.5">
                Capabilities &amp; Scope
              </p>
              <ul className="space-y-1.5">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs leading-[1.55] text-[#0B1020]/85"
                  >
                    <CheckCircle2
                      className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#3985F6]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-4 border-t border-[#0B1020]/8">
        <ProjectActions
          githubUrl={project.githubUrl}
          liveDemoUrl={project.liveDemoUrl}
          hasDetails={project.highlights?.length > 0}
          detailsOpen={detailsOpen}
          onToggleDetails={() => setDetailsOpen((prev) => !prev)}
          surface="light"
        />
      </div>
    </motion.article>
  );
}
