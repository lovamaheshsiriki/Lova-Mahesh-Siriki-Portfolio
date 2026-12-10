import AnimatedSection from '../AnimatedSection';
import SectionHeading from '../SectionHeading';
import ExperienceItem from './ExperienceItem';
import { professionalExperience } from '../../data/experience';

export default function ExperienceTimeline() {
  return (
    <section className="relative bg-[#F5F6F8] text-[#0B1020] border-b border-[#0B1020]/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-20 sm:py-24">
        <AnimatedSection>
          <SectionHeading
            index="A"
            eyebrow="Professional Experience"
            title="Applied AI & engineering internship."
            surface="light"
          />
        </AnimatedSection>

        <div className="relative mt-12">
          {/* Vertical Spine */}
          <div
            className="absolute left-[13px] sm:left-[17px] top-3 bottom-3 w-px bg-[#0B1020]/15"
            aria-hidden="true"
          />

          <div className="space-y-10">
            {professionalExperience.map((item, idx) => (
              <ExperienceItem key={item.id} item={item} delay={idx * 0.08} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
