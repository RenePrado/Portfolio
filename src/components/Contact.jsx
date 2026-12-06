import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { siGmail, siGithub } from 'simple-icons';
import SectionHeader, { RevealText } from './SectionReveal';
import { useArchitecturalReveal } from '../useArchitecturalReveal';

const DOCK_EASE = [0.22, 1, 0.36, 1];

const cell =
  'flex h-14 w-14 items-center justify-center text-black/75 transition-colors duration-200 hover:bg-black/[0.025] hover:text-[#C25934] dark:text-white/75 dark:hover:bg-white/[0.03] sm:h-16 sm:w-16';
const icon = 'h-5 w-5';

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" className={icon} fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.55V9h3.57v11.45z" />
  </svg>
);

export default function Contact() {
  const reduceMotion = useReducedMotion();
  const { ref, isVisible } = useArchitecturalReveal();
  const [dockHover, setDockHover] = useState(null);

  return (
    <motion.section
      ref={ref}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      id="contact"
      className="scroll-mt-24 pt-10 lg:pt-16"
    >
      <div className="container-x">
        <SectionHeader>Contact</SectionHeader>

        <div className="grid grid-cols-1 items-end gap-10 pt-2 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="font-display text-3xl font-normal leading-[1.15] tracking-[-0.015em] text-black/90 sm:text-4xl lg:text-[42px] dark:text-white/90">
              <RevealText delay={0.1}>Let&apos;s Build Together</RevealText>
            </p>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-black/65 sm:text-base dark:text-white/65">
              I&apos;m always open to discussing new projects, creative ideas, or opportunities to
              collaborate. Feel free to send a message.
            </p>
          </div>

          <div className="flex flex-col items-start lg:col-span-5 lg:items-end">
            <div
              className="relative inline-grid grid-cols-3 divide-x divide-black/15 rounded-sm border border-black/15 dark:divide-white/15 dark:border-white/15"
              onMouseLeave={() => setDockHover(null)}
            >
              {!reduceMotion && (
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 rounded-sm border border-[#C25934] bg-[#C25934]/[0.04]"
                  animate={{
                    x: `${(dockHover ?? 0) * 100}%`,
                    opacity: dockHover === null ? 0 : 1,
                  }}
                  transition={{ duration: 0.3, ease: DOCK_EASE }}
                />
              )}
              <a
                href="mailto:reneangeloprado50@gmail.com"
                aria-label="Gmail"
                title="Gmail"
                onMouseEnter={() => setDockHover(0)}
                onFocus={() => setDockHover(0)}
                className={cell}
              >
                <svg viewBox="0 0 24 24" className={icon} fill="currentColor" aria-hidden="true">
                  <path d={siGmail.path} />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/reneprado50"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                onMouseEnter={() => setDockHover(1)}
                onFocus={() => setDockHover(1)}
                className={cell}
              >
                <LinkedInIcon />
              </a>
              <a
                href="https://github.com/RenePrado"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                onMouseEnter={() => setDockHover(2)}
                onFocus={() => setDockHover(2)}
                className={cell}
              >
                <svg viewBox="0 0 24 24" className={icon} fill="currentColor" aria-hidden="true">
                  <path d={siGithub.path} />
                </svg>
              </a>
            </div>
          </div>
        </div>

      </div>

      <footer className="mt-20 w-full border-t border-black/10 bg-[#EFE9E0] transition-colors duration-300 ease-out dark:border-white/10 dark:bg-[#1B1917]">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-start justify-between gap-3 px-5 py-6 font-mono text-xs text-black/55 sm:flex-row sm:items-center md:px-10 lg:px-20 dark:text-white/55">
          <span>© 2026 Rene Angelo Prado · Quezon City, PH</span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })}
            className="group inline-flex cursor-pointer items-center gap-1.5 text-black/60 transition-colors duration-200 hover:text-[#C25934] dark:text-white/60"
          >
            Back to top
            <span className="text-[#C25934] transition-transform duration-200 group-hover:-translate-y-0.5">
              ↑
            </span>
          </button>
        </div>
      </footer>
    </motion.section>
  );
}
