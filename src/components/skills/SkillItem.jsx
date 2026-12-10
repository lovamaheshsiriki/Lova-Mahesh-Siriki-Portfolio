import { motion, useReducedMotion } from 'motion/react';

export default function SkillItem({ name, index = 0 }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.span
      initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: Math.min(index * 0.03, 0.2) }}
      whileHover={shouldReduceMotion ? undefined : { y: -2 }}
      className="group/skill inline-flex items-center gap-2 rounded-xl border border-[#0B1020]/10 bg-[#F5F6F8] px-3.5 py-2 text-xs sm:text-[13px] font-medium text-[#0B1020] transition-all duration-200 hover:border-[#3985F6]/50 hover:bg-white hover:shadow-[0_6px_18px_-10px_rgba(57,133,246,0.45)]"
    >
      <span
        className="h-1.5 w-1.5 rounded-full bg-[#3985F6]/60 transition-transform duration-200 group-hover/skill:scale-125 group-hover/skill:bg-[#3985F6]"
        aria-hidden="true"
      />
      <span>{name}</span>
    </motion.span>
  );
}
