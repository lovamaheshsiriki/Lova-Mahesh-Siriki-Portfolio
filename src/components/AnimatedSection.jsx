import { motion, useReducedMotion } from 'motion/react';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export default function AnimatedSection({
  children,
  className = '',
  delay = 0,
  yOffset = 24,
  as = 'div',
}) {
  const shouldReduceMotion = useReducedMotion();
  const Component = motion[as] || motion.div;

  if (shouldReduceMotion) {
    const StaticTag = as;
    return <StaticTag className={className}>{children}</StaticTag>;
  }

  return (
    <Component
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{
        duration: 0.65,
        delay,
        ease: EDITORIAL_EASE,
      }}
      className={className}
    >
      {children}
    </Component>
  );
}
