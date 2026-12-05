import { type ReactNode, type CSSProperties } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface AnimatedSectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  delay?: number;
  style?: CSSProperties;
}

export const AnimatedSection = ({ children, id, className = '', delay = 0, style }: AnimatedSectionProps) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      className={`scroll-mt-24 ${className}`.trim()}
      initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }
      }
      style={{ padding: '24px 0', ...style }}
    >
      {children}
    </motion.section>
  );
};
