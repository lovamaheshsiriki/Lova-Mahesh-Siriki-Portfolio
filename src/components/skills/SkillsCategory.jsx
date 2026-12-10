import { motion, useReducedMotion } from 'motion/react';
import {
  BrainCircuit,
  Cpu,
  Database,
  Layout,
  LineChart,
  Server,
  Terminal,
  Workflow,
  Wrench,
} from 'lucide-react';
import SkillItem from './SkillItem';

const iconMap = {
  Terminal,
  Layout,
  Server,
  LineChart,
  Database,
  BrainCircuit,
  Workflow,
  Cpu,
  Wrench,
};

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export default function SkillsCategory({
  category,
  isWideLayout = false,
  delay = 0,
}) {
  const shouldReduceMotion = useReducedMotion();
  const Icon = iconMap[category.icon] || Terminal;

  return (
    <motion.article
      layout={!shouldReduceMotion}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.35, delay, ease: EDITORIAL_EASE }}
      className={`group relative flex flex-col justify-between rounded-2xl border border-[#0B1020]/10 bg-white p-6 sm:p-7 transition-all duration-300 hover:border-[#3985F6]/45 shadow-[0_14px_38px_-26px_rgba(11,16,32,0.22)] ${
        isWideLayout ? 'md:flex-row md:items-center md:gap-10 md:p-9' : ''
      }`}
    >
      <div className={isWideLayout ? 'md:w-5/12' : ''}>
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono-label text-xs font-medium tracking-wider px-2.5 py-1 rounded-full border border-[#0B1020]/10 bg-[#F5F6F8] text-[#3985F6]">
            Category {category.number}
          </span>

          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0B1020]/10 bg-[#F5F6F8] text-[#0B1020] transition-all duration-300 group-hover:border-[#3985F6]/35 group-hover:bg-[#3985F6]/10 group-hover:text-[#3985F6] group-hover:rotate-3">
            <Icon className="h-4.5 w-4.5" aria-hidden="true" />
          </div>
        </div>

        <h2 className="mt-5 font-display text-xl sm:text-[1.4rem] font-semibold tracking-[-0.025em] text-[#0B1020] group-hover:text-[#3985F6] transition-colors">
          {category.title}
        </h2>

        <p className="mt-2.5 text-sm leading-[1.65] text-[#475569]">
          {category.description}
        </p>
      </div>

      <div
        className={`${
          isWideLayout
            ? 'mt-6 pt-6 border-t border-[#0B1020]/8 md:mt-0 md:pt-0 md:border-t-0 md:border-l md:pl-10 md:w-7/12'
            : 'mt-6 pt-5 border-t border-[#0B1020]/8'
        }`}
      >
        <p className="font-mono-label text-[11px] text-[#475569] mb-3">
          Technologies &amp; Concepts ({category.items.length})
        </p>
        <div className="flex flex-wrap gap-2">
          {category.items.map((item, idx) => (
            <SkillItem key={item} name={item} index={idx} />
          ))}
        </div>
      </div>
    </motion.article>
  );
}
