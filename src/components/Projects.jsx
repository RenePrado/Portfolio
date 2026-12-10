import { motion, useReducedMotion } from 'framer-motion';
import SectionHeader from './SectionReveal';
import { useArchitecturalReveal } from '../useArchitecturalReveal';

function PreviewFrame({ label, children }) {
  return (
    <div className="group/frame overflow-hidden rounded-xl border border-black/10 bg-panel transition-[border-color] duration-500 hover:border-[#C25934]/50 dark:border-white/10 dark:hover:border-[#C25934]/50">
      <div className="flex h-9 items-center gap-1.5 border-b border-black/10 px-4 dark:border-white/10">
        <span className="h-2.5 w-2.5 rounded-full bg-black/15 dark:bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-black/15 dark:bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-black/15 dark:bg-white/15" />
        <span className="ml-3 h-4 w-28 rounded-full bg-black/[0.06] dark:bg-white/[0.08]" />
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover/frame:scale-[1.015]">
          {children}
        </div>
        <span className="sr-only">{label} preview placeholder</span>
      </div>
    </div>
  );
}

function MockUI() {
  return (
    <div className="flex h-full gap-4 bg-[#F1EAE0] p-4 dark:bg-[#221F1B] sm:gap-5 sm:p-5">
      <div className="hidden w-1/4 flex-col justify-center gap-2.5 sm:flex">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="h-2 rounded-full bg-black/[0.12] dark:bg-white/[0.12]" style={{ width: `${85 - i * 12}%` }} />
        ))}
      </div>
      <div className="flex flex-1 flex-col gap-3">
        <span className="h-3 w-2/5 rounded-full bg-black/[0.14] dark:bg-white/[0.14]" />
        <span className="h-2 w-4/5 rounded-full bg-black/[0.08] dark:bg-white/[0.08]" />
        <span className="h-2 w-3/5 rounded-full bg-black/[0.08] dark:bg-white/[0.08]" />
        <div className="mt-1 flex flex-1 gap-3">
          <div className="flex-1 rounded-lg bg-black/[0.05] dark:bg-white/[0.06]" />
          <div className="flex-1 rounded-lg bg-black/[0.05] dark:bg-white/[0.06]" />
        </div>
      </div>
    </div>
  );
}

function StackTags({ items }) {
  return (
    <div className="flex flex-wrap gap-1.5">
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

function DemoLink() {
  return (
    <span className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-ink">
      <span className="relative pb-0.5">
        Live Demo
        <span
          aria-hidden="true"
          className="absolute -bottom-0.5 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover/link:scale-x-100"
        />
      </span>
      <span aria-hidden="true" className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-0.5">↗</span>
    </span>
  );
}

const projects = [
  {
    index: '01',
    tag: '01 / FEATURED PROJECT',
    title: 'Fish Freshness Detector',
    description:
      'A mobile-first computer vision web app that classifies fish freshness across four stages from captured or uploaded eye and gill photos, presenting annotated bounding-box visual verdicts and consumption advice.',
    stack: ['React', 'TypeScript', 'FastAPI', 'TensorFlow'],
    href: 'https://grouperfish-freshness-detector.vercel.app/',
    featured: true,
  },
  {
    index: '02',
    title: 'Facility Reservation Management System',
    description:
      'Web-based booking platform for six recreational facilities with separate user and admin modules, duplicate-slot prevention, QR code generation, and monthly usage analytics.',
    stack: ['React Native', 'Expo', 'TypeScript', 'Supabase'],
    href: null,
    featured: false,
  },
  {
    index: '03',
    title: 'Curriculum Comparison System',
    description:
      'AI-assisted academic platform that compares student curriculum PDFs against official target programs using a pretrained sentence-embedding model, classifying transferable courses with one-click PDF export.',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Supabase'],
    href: 'https://curriculum-comparison-system.vercel.app/',
    featured: false,
    image: 'https://res.cloudinary.com/ejgrpxy1/image/upload/v1796888040/Project_2.jpg',
  },
];

export default function Projects() {
  const reduceMotion = useReducedMotion();
  const { ref, isVisible } = useArchitecturalReveal();

  const block = (delay) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
          transition: { duration: 0.5, delay, ease: 'easeOut' },
        };

  const [featured, ...rest] = projects;

  return (
    <motion.section
      ref={ref}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      id="projects"
      className="scroll-mt-24 pb-10 lg:pb-16"
    >
      <div className="container-x">
        <SectionHeader>Selected work</SectionHeader>

        <div>
          {/* Featured project */}
          <motion.div {...block(0)} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <PreviewFrame label={featured.title}>
                <img
                  src="https://res.cloudinary.com/ejgrpxy1/image/upload/f_auto,q_auto,w_1200,c_limit/v1796494687/Project_1.jpg"
                  alt={featured.title}
                  width={1200}
                  height={750}
                  loading="lazy"
                  decoding="async"
                  className="block h-full w-full object-cover object-top"
                />
              </PreviewFrame>
            </div>
            <div className="flex flex-col justify-center lg:col-span-5">
              <p className="font-mono text-xs tracking-wider text-[#C25934]">{featured.tag}</p>
              <h3 className="mt-3 font-display text-3xl font-medium leading-tight text-ink lg:text-4xl">
                {featured.title}
              </h3>
              <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-ink2">
                {featured.description}
              </p>
              <div className="mt-4">
                <StackTags items={featured.stack} />
              </div>
              <div className="mt-6">
                <a
                  href={featured.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex"
                >
                  <DemoLink />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Remaining projects */}
          <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
            {rest.map((project, i) => (
              <motion.article key={project.title} {...block((i + 1) * 0.1)} className="flex flex-col">
                <PreviewFrame label={project.title}>
                  {project.image ? (
                    <div className="absolute inset-0 bg-[#E4E9F1]">
                      <img
                        src={project.image}
                        alt={project.title}
                        width={1200}
                        height={750}
                        loading="lazy"
                        decoding="async"
                        className="block h-full w-full object-fill"
                      />
                    </div>
                  ) : (
                    <MockUI />
                  )}
                </PreviewFrame>
                <p className="mt-5 font-mono text-xs tracking-wider text-[#C25934]">{project.index}</p>
                <h3 className="mt-2 font-display text-2xl font-medium leading-tight text-ink">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-ink2">{project.description}</p>
                <div className="mt-3">
                  <StackTags items={project.stack} />
                </div>
                <div className="mt-auto pt-5">
                  {project.href ? (
                    <a href={project.href} target="_blank" rel="noopener noreferrer" className="focus-ring inline-flex">
                      <DemoLink />
                    </a>
                  ) : (
                    <span className="inline-flex cursor-default font-mono text-[12px] uppercase tracking-widest text-ink2/50">
                      Coming Soon
                    </span>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
