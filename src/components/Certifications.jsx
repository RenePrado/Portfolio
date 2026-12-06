import { motion, useReducedMotion } from 'framer-motion';
import SectionHeader from './SectionReveal';
import { useArchitecturalReveal } from '../useArchitecturalReveal';

const certifications = [
  {
    date: 'Jan 2026',
    title: 'Gemini Certified University Student',
    issuer: 'Google for Education',
    href: 'https://edu.google.accredible.com/bb6fa5b8-f0dd-4d8d-9fa0-03ae52fd9b10#acc.cX0PBR86',
  },
  {
    date: 'Sep 2025',
    title: 'Supervised Machine Learning: Regression and Classification',
    issuer: 'Coursera',
    href: 'https://coursera.org/share/72787e187c04baf46281ce6bd44c4599',
  },
  {
    date: 'Sep 2025',
    title: 'Data Analytics Essentials',
    issuer: 'Cisco',
    href: 'https://www.credly.com/badges/2ff08b66-fe98-4693-8dc8-b9ca6e342c95/public_url',
  },
  {
    date: 'Nov 2023',
    title: 'Oracle Cloud Infrastructure 2023 AI Certified Foundations Associate',
    issuer: 'Oracle',
    href: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=E768556741CC56D68CBECAF081F1B91EEADB51A69E35E08948DFF586673CCDFE',
  },
  {
    date: 'Nov 2023',
    title: 'Oracle Cloud Data Management 2023 Certified Foundations Associate',
    issuer: 'Oracle',
    href: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=866E18EC8E05A9355FA63F331F0DA15C06AA2A075544F9F27B784BF9653531FA',
  },
  {
    date: 'Nov 2023',
    title: 'SQL and Relational Databases 101',
    issuer: 'IBM Cognitive Class',
    href: 'https://courses.cognitiveclass.ai/certificates/d0f1221d75e641829455f9ae3b3076fd',
  },
];

export default function Certifications() {
  const reduceMotion = useReducedMotion();
  const { ref, isVisible } = useArchitecturalReveal();

  return (
    <motion.section
      ref={ref}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      id="certifications"
      className="section-y scroll-mt-24"
    >
      <div className="container-x">
        <SectionHeader>Certifications</SectionHeader>

        <div className="divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
          {certifications.map((cert) => (
            <a
              key={cert.href}
              href={cert.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid grid-cols-1 items-baseline gap-y-1 py-4 transition-colors sm:grid-cols-12 sm:gap-x-6"
            >
              <span className="shrink-0 font-mono text-xs text-black/45 sm:col-span-3 dark:text-white/45">
                {cert.date}
              </span>
              <span className="flex items-baseline justify-between gap-4 sm:col-span-9">
                <span className="min-w-0">
                  <span className="text-[15px] font-medium text-black/85 transition-colors group-hover:text-[#C25934] dark:text-white/85">
                    {cert.title}
                  </span>
                  <span className="ml-2.5 font-mono text-xs text-black/50 dark:text-white/50">
                    {cert.issuer}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="shrink-0 font-mono text-xs text-black/35 transition-[color,transform] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#C25934] dark:text-white/35"
                >
                  ↗
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
