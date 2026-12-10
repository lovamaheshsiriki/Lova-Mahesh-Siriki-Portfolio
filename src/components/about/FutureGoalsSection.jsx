import AnimatedSection from '../AnimatedSection';
import Button from '../Button';
import SectionHeading from '../SectionHeading';
import { aboutData } from '../../data/about';

export default function FutureGoalsSection() {
  const { futureGoals } = aboutData;

  return (
    <section
      id="looking-ahead"
      className="relative bg-[#F5F6F8] text-[#0B1020] border-b border-[#0B1020]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-20 sm:py-24">
        <AnimatedSection className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionHeading
              index={futureGoals.index}
              eyebrow={futureGoals.eyebrow}
              title={futureGoals.title}
              surface="light"
            />
          </div>

          <div className="lg:col-span-7 lg:border-l lg:border-[#0B1020]/10 lg:pl-12">
            <p className="font-display text-xl sm:text-2xl font-medium tracking-[-0.02em] leading-[1.55] text-[#0B1020]">
              {futureGoals.content}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button to="/projects" variant="dark" size="lg">
                Explore Projects
              </Button>
              <Button to="/contact" variant="outline-light" size="lg">
                Get in Touch
              </Button>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
