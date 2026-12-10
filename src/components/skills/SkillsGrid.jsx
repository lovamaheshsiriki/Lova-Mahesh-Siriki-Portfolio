import { useMemo, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { skillCategories, skillFilterOptions } from '../../data/skills';
import SkillsFilter from './SkillsFilter';
import SkillsCategory from './SkillsCategory';
import Button from '../Button';
import AnimatedSection from '../AnimatedSection';

export default function SkillsGrid() {
  const [activeFilter, setActiveFilter] = useState('all');

  const counts = useMemo(() => {
    const map = { all: skillCategories.length };
    for (const opt of skillFilterOptions) {
      if (opt.id !== 'all') {
        map[opt.id] = skillCategories.filter(
          (cat) => cat.filterGroup === opt.id
        ).length;
      }
    }
    return map;
  }, []);

  const visibleCategories = useMemo(() => {
    if (activeFilter === 'all') return skillCategories;
    return skillCategories.filter((cat) => cat.filterGroup === activeFilter);
  }, [activeFilter]);

  const isSingleResult = visibleCategories.length === 1;

  return (
    <section className="relative bg-[#F5F6F8] text-[#0B1020] border-b border-[#0B1020]/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-24">
        {/* Filter Bar + Active Status */}
        <div className="flex flex-col gap-5 pb-10 border-b border-[#0B1020]/10 lg:flex-row lg:items-center lg:justify-between">
          <SkillsFilter
            options={skillFilterOptions}
            activeFilter={activeFilter}
            onSelectFilter={setActiveFilter}
            counts={counts}
          />

          <p className="font-mono-label text-xs text-[#475569] shrink-0">
            Showing {visibleCategories.length} of {skillCategories.length}{' '}
            categories
          </p>
        </div>

        {/* Dynamic Category Grid */}
        <div
          className={`mt-10 grid gap-6 ${
            isSingleResult
              ? 'grid-cols-1'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, idx) => (
              <SkillsCategory
                key={category.id}
                category={category}
                isWideLayout={isSingleResult}
                delay={Math.min(idx * 0.04, 0.2)}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Bottom Editorial Note & Navigation CTA */}
        <AnimatedSection className="mt-16 rounded-2xl border border-[#0B1020]/10 bg-white p-7 sm:p-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono-label text-xs text-[#3985F6]">
              Continuous Growth
            </p>
            <h3 className="mt-2 font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#0B1020]">
              Applying these foundations in practical builds.
            </h3>
            <p className="mt-2 text-sm sm:text-[15px] leading-[1.65] text-[#475569]">
              Every skill listed here represents tools, languages, or concepts I actively study and
              apply across coursework, hackathons, and personal experiments.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button to="/projects" variant="dark" size="md">
              Explore Projects
            </Button>
            <Button to="/about" variant="outline-light" size="md">
              About Me
            </Button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
