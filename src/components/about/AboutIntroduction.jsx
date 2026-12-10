import AnimatedSection from '../AnimatedSection';
import { aboutData } from '../../data/about';

export default function AboutIntroduction() {
  return (
    <section
      id="about-introduction"
      className="relative bg-[#F5F6F8] text-[#0B1020] border-b border-[#0B1020]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-20 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky Editorial Pull-Quote Column */}
          <AnimatedSection className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="inline-flex items-center gap-3 mb-5">
                <span className="font-mono-label text-xs font-medium tracking-wider px-2.5 py-1 rounded-full border border-[#0B1020]/12 bg-[#0B1020]/[0.04] text-[#3985F6]">
                  01
                </span>
                <span className="text-sm font-medium tracking-wide text-[#475569]">
                  Personal Story
                </span>
              </div>

              <blockquote className="border-l-2 border-[#3985F6] pl-5 sm:pl-6">
                <p className="font-display text-2xl sm:text-[1.75rem] font-semibold tracking-[-0.025em] leading-[1.35] text-[#0B1020]">
                  “{aboutData.introduction.leadQuote}”
                </p>
              </blockquote>

              <p className="mt-6 font-mono-label text-xs text-[#475569]">
                Lova Mahesh Siriki · Undergraduate Portfolio
              </p>
            </div>
          </AnimatedSection>

          {/* Main Narrative Column */}
          <AnimatedSection delay={0.08} className="lg:col-span-7">
            <div className="space-y-6">
              {aboutData.introduction.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'font-display text-xl sm:text-[1.35rem] font-medium leading-[1.6] tracking-[-0.015em] text-[#0B1020]'
                      : 'text-base sm:text-[17px] leading-[1.8] text-[#475569]'
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
