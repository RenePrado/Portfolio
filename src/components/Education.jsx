import { motion, useReducedMotion } from 'framer-motion';
import SectionHeader from './SectionReveal';
import { useArchitecturalReveal } from '../useArchitecturalReveal';

export default function Education() {
  const reduceMotion = useReducedMotion();
  const { ref, isVisible } = useArchitecturalReveal();

  return (
    <motion.section
      ref={ref}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      id="education"
      className="section-y scroll-mt-24"
    >
      <div className="container-x">
        <SectionHeader>Education</SectionHeader>
        <article className="grid grid-cols-12 gap-x-6 gap-y-6">
          <p className="col-span-12 font-mono text-[13px] text-[#C25934] md:col-span-2">
            Aug 2022 – Jun 2026
          </p>
          <div className="col-span-12 md:col-span-10">
            <h3 className="font-display text-[28px] font-medium leading-tight text-ink">
              Bachelor of Science in Computer Science
            </h3>
            <p className="mt-2 text-sm text-ink2">New Era University — Quezon City, Philippines</p>
          </div>
        </article>
      </div>
    </motion.section>
  );
}
