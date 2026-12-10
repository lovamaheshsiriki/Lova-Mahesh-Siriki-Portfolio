import { useMemo, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { projectFilterOptions, projectsData } from '../../data/projects';
import ProjectFilters from './ProjectFilters';
import FeaturedProject from './FeaturedProject';
import ProjectCard from './ProjectCard';

export default function ProjectGrid() {
  const [activeFilter, setActiveFilter] = useState('All Projects');

  const counts = useMemo(() => {
    const map = { 'All Projects': projectsData.length };
    for (const option of projectFilterOptions) {
      if (option !== 'All Projects') {
        map[option] = projectsData.filter((p) =>
          p.categories.includes(option)
        ).length;
      }
    }
    return map;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All Projects') return projectsData;
    return projectsData.filter((p) => p.categories.includes(activeFilter));
  }, [activeFilter]);

  const featuredMatches = filteredProjects.filter((p) => p.featured);
  const secondaryMatches = filteredProjects.filter((p) => !p.featured);

  return (
    <section className="relative bg-[#F5F6F8] text-[#0B1020] border-b border-[#0B1020]/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-24">
        {/* Filter Toolbar */}
        <div className="flex flex-col gap-5 pb-10 border-b border-[#0B1020]/10 lg:flex-row lg:items-center lg:justify-between">
          <ProjectFilters
            options={projectFilterOptions}
            activeFilter={activeFilter}
            onSelectFilter={setActiveFilter}
            counts={counts}
          />

          <p className="font-mono-label text-xs text-[#475569] shrink-0">
            Showing {filteredProjects.length} of {projectsData.length} projects
          </p>
        </div>

        {/* Featured Case Studies (Projects 01 & 02 prominently featured) */}
        {featuredMatches.length > 0 && (
          <div className="mt-12 space-y-8">
            <AnimatePresence mode="popLayout">
              {featuredMatches.map((project) => (
                <FeaturedProject
                  key={project.id}
                  project={project}
                  reversed={project.number === '02'}
                  variant={project.number === '02' ? 'dark' : 'light'}
                />
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Asymmetric Gallery for Remaining Projects */}
        {secondaryMatches.length > 0 && (
          <div className="mt-12">
            {featuredMatches.length > 0 && (
              <div className="mb-7 flex items-center justify-between border-b border-[#0B1020]/10 pb-4">
                <h2 className="font-display text-lg sm:text-xl font-semibold tracking-[-0.02em] text-[#0B1020]">
                  More Projects &amp; Explorations
                </h2>
                <span className="font-mono-label text-xs text-[#475569]">
                  {secondaryMatches.length} Entries
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
              <AnimatePresence mode="popLayout">
                {secondaryMatches.map((project, idx) => {
                  const total = secondaryMatches.length;
                  let spanClass = 'md:col-span-6';

                  if (total === 1) {
                    spanClass = 'md:col-span-12';
                  } else if (total === 7) {
                    // Balanced 12-col editorial rhythm: 6+6, 12 (NetSage AI), 6+6, 6+6
                    spanClass =
                      project.id === 'netsage-ai'
                        ? 'md:col-span-12'
                        : 'md:col-span-6';
                  } else if (total % 2 === 1 && idx === total - 1) {
                    spanClass = 'md:col-span-12';
                  }

                  return (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      headingTag={featuredMatches.length > 0 ? 'h3' : 'h2'}
                      className={spanClass}
                      delay={Math.min(idx * 0.04, 0.2)}
                    />
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
