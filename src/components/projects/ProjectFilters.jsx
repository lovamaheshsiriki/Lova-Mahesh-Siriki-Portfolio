import { motion, useReducedMotion } from 'motion/react';

export default function ProjectFilters({
  options,
  activeFilter,
  onSelectFilter,
  counts,
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      role="group"
      aria-label="Filter projects by category"
      className="flex flex-wrap items-center gap-2"
    >
      {options.map((option) => {
        const count = counts[option] ?? 0;
        if (count === 0 && option !== 'All Projects') return null;

        const isActive = activeFilter === option;

        return (
          <button
            key={option}
            type="button"
            onClick={() => onSelectFilter(option)}
            aria-pressed={isActive}
            className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer border ${
              isActive
                ? 'border-[#0B1020] text-white'
                : 'border-[#0B1020]/12 bg-white text-[#475569] hover:border-[#3985F6]/45 hover:text-[#0B1020]'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="projects-filter-active-pill"
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 380, damping: 32 }
                }
                className="absolute inset-0 rounded-full bg-[#0B1020]"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">{option}</span>
            <span
              className={`relative z-10 font-mono-label text-[11px] ${
                isActive ? 'text-[#8AB8FF]' : 'text-[#475569]/75'
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
