import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  Code2,
  Eye,
  Network,
  Sparkles,
} from 'lucide-react';
import AnimatedSection from '../AnimatedSection';
import SectionHeading from '../SectionHeading';
import { aboutData } from '../../data/about';

const iconMap = {
  BrainCircuit,
  Network,
  BarChart3,
  Eye,
  Code2,
  Sparkles,
};

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export default function InterestSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const { interests } = aboutData;
  const activeItem = interests.items[activeIndex];
  const ActiveIcon = iconMap[activeItem.icon] || Sparkles;

  return (
    <section
      id="curiosity"
      className="relative bg-[#F5F6F8] text-[#0B1020] border-b border-[#0B1020]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-20 sm:py-24 lg:py-28">
        <AnimatedSection>
          <SectionHeading
            index={interests.index}
            eyebrow={interests.eyebrow}
            title={interests.title}
            description={interests.description}
            surface="light"
          />
        </AnimatedSection>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Interactive Numbered Editorial Index */}
          <div className="lg:col-span-7 divide-y divide-[#0B1020]/10 border-y border-[#0B1020]/10">
            {interests.items.map((item, idx) => {
              const Icon = iconMap[item.icon] || Sparkles;
              const isSelected = idx === activeIndex;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  aria-pressed={isSelected}
                  className="group relative flex w-full items-start sm:items-center justify-between gap-4 py-5 px-4 text-left transition-colors cursor-pointer"
                >
                  {isSelected && (
                    <motion.span
                      layoutId="about-interest-active"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 360, damping: 32 }
                      }
                      className="absolute inset-0 bg-white border-l-2 border-[#3985F6] shadow-[0_8px_24px_-18px_rgba(11,16,32,0.2)]"
                      aria-hidden="true"
                    />
                  )}

                  <div className="relative z-10 flex items-start sm:items-center gap-4 sm:gap-5">
                    <span
                      className={`font-mono-label text-xs mt-1 sm:mt-0 transition-colors ${
                        isSelected ? 'text-[#3985F6] font-semibold' : 'text-[#475569]'
                      }`}
                    >
                      {item.id}
                    </span>

                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-all duration-200 ${
                        isSelected
                          ? 'border-[#3985F6]/35 bg-[#3985F6]/10 text-[#3985F6]'
                          : 'border-[#0B1020]/10 bg-white text-[#475569] group-hover:text-[#0B1020]'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>

                    <div>
                      <p
                        className={`font-display text-lg sm:text-xl font-semibold tracking-[-0.02em] transition-colors ${
                          isSelected
                            ? 'text-[#0B1020]'
                            : 'text-[#0B1020]/75 group-hover:text-[#0B1020]'
                        }`}
                      >
                        {item.title}
                      </p>
                      <p className="mt-1 text-sm text-[#475569]">{item.summary}</p>
                    </div>
                  </div>

                  <ArrowUpRight
                    className={`relative z-10 h-4 w-4 shrink-0 mt-1 sm:mt-0 transition-all duration-200 ${
                      isSelected
                        ? 'text-[#3985F6] translate-x-0.5 -translate-y-0.5'
                        : 'text-[#475569]/40 group-hover:text-[#0B1020]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Editorial Focus Stage */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative overflow-hidden rounded-2xl border border-[#0B1020]/12 bg-[#0B1020] p-7 sm:p-9 text-[#F5F6F8] shadow-[0_24px_60px_-25px_rgba(11,16,32,0.4)]">
              <div
                className="absolute inset-0 bg-architectural-grid opacity-55 pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute -top-20 -right-20 h-48 w-48 rounded-full bg-[#3985F6]/18 blur-3xl pointer-events-none"
                aria-hidden="true"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                  className="relative z-10"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#8AB8FF]/30 bg-[#3985F6]/15 text-[#8AB8FF]">
                      <ActiveIcon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="font-mono-label text-xs text-[#929EAF]">
                      Interest {activeItem.id} / 06
                    </span>
                  </div>

                  <h3 className="mt-7 font-display text-2xl sm:text-[1.85rem] font-semibold tracking-[-0.025em] text-white">
                    {activeItem.title}
                  </h3>

                  <p className="mt-4 text-base leading-[1.7] text-[#929EAF]">
                    {activeItem.summary}
                  </p>

                  <div className="mt-8 pt-5 border-t border-white/10">
                    <p className="font-mono-label text-[11px] text-[#8AB8FF]">
                      Themes &amp; Explorations
                    </p>
                    <p className="mt-2 text-xs sm:text-sm text-[#F5F6F8]/90">
                      {activeItem.focus}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
