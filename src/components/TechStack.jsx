import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import SectionHeader from './SectionReveal';
import { useArchitecturalReveal } from '../useArchitecturalReveal';
import TechIcon from './techIcons';

const SPINE_EASE = [0.22, 1, 0.36, 1];

const skillGroups = [
  {
    index: '01',
    label: 'Interface',
    items: ['Vue.js', 'Vuetify', 'React', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    index: '02',
    label: 'Languages',
    items: ['TypeScript', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    index: '03',
    label: 'Backend & data',
    // TODO(owner): confirm PHP
    items: ['Python', 'Supabase', 'SQL', 'PHP'],
  },
  {
    index: '04',
    label: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Vercel', 'Figma', 'Jira', 'Lucidchart'],
  },
  {
    index: '05',
    label: 'E-commerce',
    items: ['Shopify', 'Funnelish', 'WeTracked', 'Canva', 'Google Analytics'],
  },
];

export default function TechStack() {
  const reduceMotion = useReducedMotion();
  const { ref, isVisible } = useArchitecturalReveal();
  const [hoveredColumn, setHoveredColumn] = useState(null);

  return (
    <motion.section
      ref={ref}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      id="tech-stack"
      className="pb-10 scroll-mt-24 lg:pb-16"
    >
      <div className="container-x">
        <SectionHeader>Tech stack</SectionHeader>
        <div className="grid grid-cols-2 items-stretch gap-x-8 gap-y-10 pt-2 sm:grid-cols-3 lg:grid-cols-5">
          {skillGroups.map((group, gi) => {
            const dimmed = hoveredColumn !== null && hoveredColumn !== gi;
            return (
              <div
                key={group.label}
                onMouseEnter={() => setHoveredColumn(gi)}
                onMouseLeave={() => setHoveredColumn(null)}
                className={`relative pl-4 transition-opacity duration-300 ${
                  gi === 4 ? 'col-span-2 sm:col-span-1' : ''
                } ${dimmed ? 'opacity-45' : 'opacity-100'}`}
              >
                {reduceMotion ? (
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-0 h-full w-px transition-colors duration-300 ${
                      hoveredColumn === gi ? 'bg-[#C25934]' : 'bg-black/10 dark:bg-white/10'
                    }`}
                  />
                ) : (
                  <motion.span
                    aria-hidden="true"
                    className={`absolute left-0 top-0 h-full w-px transition-colors duration-300 ${
                      hoveredColumn === gi ? 'bg-[#C25934]' : 'bg-black/10 dark:bg-white/10'
                    }`}
                    style={{ transformOrigin: 'top' }}
                    initial={{ scaleY: 0 }}
                    animate={isVisible ? { scaleY: 1 } : { scaleY: 0 }}
                    transition={{ duration: 0.65, delay: gi * 0.075, ease: SPINE_EASE }}
                  />
                )}
                <p className="mb-4 flex items-center gap-2 font-mono text-xs tracking-wide">
                  <span className="text-black/35 dark:text-white/35">{group.index}</span>
                  <span className="text-[#C25934]">{group.label}</span>
                </p>
                <motion.ul
                  className="flex flex-col gap-3"
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                  transition={{ duration: 0.5, delay: gi * 0.075 + 0.15, ease: SPINE_EASE }}
                >
                  {group.items.map((name) => (
                    <li
                      key={name}
                      className="group flex cursor-default items-center gap-2.5 text-[15px] font-normal text-black/85 transition-[color,transform] duration-200 hover:translate-x-1 hover:text-[#C25934] dark:text-white/85 dark:hover:text-[#C25934]"
                    >
                      <TechIcon name={name} />
                      {name}
                    </li>
                  ))}
                </motion.ul>
              </div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
