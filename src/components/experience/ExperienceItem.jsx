import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import AnimatedSection from '../AnimatedSection';

export default function ExperienceItem({ item, delay = 0 }) {
  return (
    <AnimatedSection delay={delay} className="relative pl-10 sm:pl-14">
      {/* Vertical Timeline Node */}
      <div
        className="absolute left-0 top-1.5 flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-full border-2 border-[#3985F6] bg-white text-[#3985F6] shadow-sm"
        aria-hidden="true"
      >
        <Briefcase className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
      </div>

      <article className="rounded-3xl border border-[#0B1020]/10 bg-white p-6 sm:p-9 shadow-[0_18px_50px_-30px_rgba(11,16,32,0.2)]">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#0B1020]/10 pb-6">
          <div>
            <span className="font-mono-label text-xs text-[#3985F6]">
              Experience {item.number} · Internship
            </span>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#0B1020]">
              {item.organization}
            </h3>
            <p className="mt-1.5 font-display text-lg font-medium text-[#475569]">
              {item.role}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-[#0B1020]/10 bg-[#F5F6F8] px-4 py-2 font-mono-label text-xs text-[#0B1020]">
            <Calendar className="h-3.5 w-3.5 text-[#3985F6]" aria-hidden="true" />
            <span>{item.duration}</span>
          </div>
        </div>

        <p className="mt-6 text-base sm:text-[17px] leading-[1.75] text-[#0B1020]">
          {item.description}
        </p>

        <div className="mt-7 rounded-2xl border border-[#0B1020]/8 bg-[#F5F6F8] p-5 sm:p-6">
          <p className="font-mono-label text-xs text-[#3985F6] mb-4">
            Responsibilities &amp; Contributions ({item.projectTitle})
          </p>
          <ul className="space-y-3">
            {item.responsibilities.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-sm sm:text-[15px] leading-[1.65] text-[#475569]"
              >
                <CheckCircle2
                  className="h-4 w-4 shrink-0 mt-1 text-[#3985F6]"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </AnimatedSection>
  );
}
