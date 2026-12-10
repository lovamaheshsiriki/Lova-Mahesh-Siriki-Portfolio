import { BookOpen, Compass, GitBranch, Hammer } from 'lucide-react';
import AnimatedSection from '../AnimatedSection';
import SectionHeading from '../SectionHeading';
import { aboutData } from '../../data/about';

const iconMap = {
  BookOpen,
  Hammer,
  GitBranch,
  Compass,
};

export default function ApproachSection() {
  const { approach } = aboutData;

  return (
    <section
      id="approach"
      className="relative bg-[#0B1020] text-[#F5F6F8] border-b border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-20 sm:py-24 lg:py-28">
        <AnimatedSection>
          <SectionHeading
            index={approach.index}
            eyebrow={approach.eyebrow}
            title={approach.title}
            surface="dark"
          />
        </AnimatedSection>

        {/* Architectural 2x2 hairline quadrant grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 border-t border-l border-white/10">
          {approach.principles.map((principle, idx) => {
            const Icon = iconMap[principle.icon] || Compass;
            return (
              <AnimatedSection
                key={principle.id}
                delay={idx * 0.07}
                className="group relative border-r border-b border-white/10 p-7 sm:p-10 transition-colors duration-300 hover:bg-[#101827]"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono-label text-xs text-[#8AB8FF]">
                    Principle {principle.id}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#8AB8FF] transition-all duration-300 group-hover:border-[#3985F6]/45 group-hover:bg-[#3985F6]/12 group-hover:scale-105">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>

                <h3 className="mt-7 font-display text-2xl sm:text-[1.65rem] font-semibold tracking-[-0.025em] text-white group-hover:text-[#8AB8FF] transition-colors">
                  {principle.title}
                </h3>

                <p className="mt-3.5 text-sm sm:text-[15px] leading-[1.75] text-[#929EAF] max-w-lg">
                  {principle.description}
                </p>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
