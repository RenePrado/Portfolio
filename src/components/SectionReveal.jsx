import { motion } from 'framer-motion';
import { useArchitecturalReveal } from '../useArchitecturalReveal';

const EASE = [0.22, 1, 0.36, 1];

export function RevealText({ children, className = '', delay = 0 }) {
  const { ref, isVisible } = useArchitecturalReveal();
  return (
    <motion.span
      ref={ref}
      className={`inline-block ${className}`}
      initial={{ opacity: 0, y: 14 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </motion.span>
  );
}

export default function SectionHeader({ children }) {
  const { ref, isVisible } = useArchitecturalReveal();
  return (
    <div ref={ref} className="mb-12 flex items-center gap-6">
      <h2 className="text-[32px] font-display font-medium leading-tight tracking-tight text-ink md:text-[40px]">
        <motion.span
          className="inline-block"
          initial={{ opacity: 0, y: 14 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          {children}
        </motion.span>
      </h2>
      <motion.div
        aria-hidden="true"
        className="h-px flex-1 bg-black/10 dark:bg-white/10"
        style={{ transformOrigin: 'left' }}
        initial={{ scaleX: 0 }}
        animate={isVisible ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.8, ease: EASE }}
      />
    </div>
  );
}
