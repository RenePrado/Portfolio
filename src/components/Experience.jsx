import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import SectionHeader from './SectionReveal';
import { useArchitecturalReveal } from '../useArchitecturalReveal';

const experience = [
  {
    date: 'Aug 2026 – Present',
    role: 'E-Commerce Funnel Developer',
    meta: 'Freelance, Remote',
    bullets: [
      'Built localized funnels in custom HTML, CSS and JavaScript for 3 clients.',
      'Configured Shopify products with tiered bundle offers, integrated WeTracked conversion tracking, and monitored conversion rates and order volume.',
    ],
    metrics: [
      ['30+', 'funnels launched'],
      ['5', 'global markets'],
    ],
    stack: ['HTML/CSS', 'JavaScript', 'Shopify', 'Funnelish'],
  },
  {
    date: 'Oct 2025 – Nov 2025',
    role: 'Frontend Developer Intern',
    meta: 'Simplevia Technologies Inc., Makati City, Philippines',
    bullets: [
      'Resolved bugs across API handling, data bindings, event handlers and data inconsistencies.',
      'Translated Figma designs into responsive, consistently styled UI pages using Vue and Vuetify, and integrated forms with APIs, including loading and status states.',
    ],
    metrics: [
      ['14', 'bugs resolved'],
      ['9', 'UI pages built'],
    ],
    stack: ['Vue.js', 'Vuetify', 'REST APIs', 'Figma'],
  },
];

function MetricValue({ value }) {
  const reduceMotion = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const target = value.match(/^(\d+)(.*)$/);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || reduceMotion || !target) return;
    const controls = animate(0, Number(target[1]), {
      duration: 1.0,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(`${Math.round(v)}${target[2]}`),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduceMotion, value]);

  return (
    <dd ref={ref} className="order-1 font-display text-[44px] font-medium leading-none text-ink">
      {display}
    </dd>
  );
}

function StackTags({ items }) {
  return (
    <div className="mt-6 flex flex-wrap gap-1.5">
      {items.map((item) => (
        <span
          key={item}
          className="rounded-md border border-black/10 bg-black/[0.02] px-2.5 py-1 font-mono text-[11px] text-ink2 dark:border-white/10 dark:bg-white/[0.03]"
        >
          {item}
        </span>
      ))}
    </div>
  );
}

export default function Experience() {
  const reduceMotion = useReducedMotion();
  const { ref, isVisible } = useArchitecturalReveal();

  return (
    <motion.section
      ref={ref}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      id="experience"
      className="section-y scroll-mt-24"
    >
      <div className="container-x">
        <SectionHeader>Experience</SectionHeader>
        <div>
          {experience.map((job) => (
            <article
              key={job.role}
              className="grid grid-cols-12 gap-x-6 gap-y-6 border-t border-black/10 py-12 first:border-t-0 dark:border-white/10"
            >
              <p className="col-span-12 font-mono text-[13px] text-[#C25934] md:col-span-2">{job.date}</p>
              <div className="col-span-12 md:col-span-6">
                <h3 className="font-display text-[28px] font-medium leading-tight text-ink">{job.role}</h3>
                <p className="mt-2 text-sm text-ink2">{job.meta}</p>
                <ul className="mt-6 max-w-[52ch] space-y-2 text-pretty text-base leading-[1.6] text-ink">
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <StackTags items={job.stack} />
              </div>
              <dl className="col-span-12 flex items-start justify-end self-start md:col-span-4">
                {job.metrics.map(([value, label], i) => (
                  <div
                    key={label}
                    className={`flex flex-col ${i === 0 ? 'pr-8' : 'border-l border-black/10 pl-8 dark:border-white/10'}`}
                  >
                    <dt className="order-2 mt-1 text-meta text-ink2">{label}</dt>
                    <MetricValue value={value} />
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
