import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import { PORTRAIT_SRC, PORTRAIT_WIDTH, PORTRAIT_HEIGHT } from '../constants';

const EASE = [0.22, 1, 0.36, 1];

const rise = (delay) => ({
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: EASE },
  },
});

function MagneticLink({ href, className, children }) {
  const reduceMotion = useReducedMotion();
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 200, damping: 18, mass: 0.4 });

  const onMove = (e) => {
    if (reduceMotion || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    const len = Math.hypot(dx, dy) || 1;
    const pull = Math.min(len / 30, 1) * 4;
    x.set((dx / len) * pull);
    y.set((dy / len) * pull);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={reduceMotion ? undefined : { x: sx, y: sy }}
      className={className}
    >
      {children}
    </motion.a>
  );
}

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const motionProps = (delayMs) =>
    reduceMotion
      ? {}
      : { variants: rise(delayMs / 1000), initial: 'hidden', animate: 'visible' };

  return (
    <section id="home" className="scroll-mt-16">
      <div className="container-x pb-24 pt-14 md:pt-16 lg:pt-24">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 lg:gap-14">
          <div className="flex flex-col md:col-span-7">
            <motion.h1
              {...motionProps(0)}
              className="font-display text-[clamp(48px,8vw,110px)] font-medium leading-[0.98] tracking-[-0.03em] [word-spacing:0.08em] text-ink"
            >
              <span className="block">Rene Angelo</span>
              <span className="block">Prado</span>
            </motion.h1>

            <div>
              <div className="my-6">
                {reduceMotion ? (
                  <div className="h-px w-full bg-black/10 dark:bg-white/10" />
                ) : (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
                    className="h-px w-full origin-left bg-black/10 dark:bg-white/10"
                  />
                )}
              </div>
              <div>
                <motion.div {...motionProps(80)}>
                  <p className="max-w-[48ch] hyphens-none text-base leading-relaxed text-ink sm:text-lg">
                    I&apos;m a Bachelor of Science in Computer Science graduate passionate about
                    building modern web applications. I&apos;ve completed my frontend developer
                    internship where I gained hands-on experience in web development, working with
                    Vue, React, TypeScript, and JavaScript to create clean, maintainable code and
                    intuitive interfaces that solve real-world problems.
                  </p>
                </motion.div>

                <motion.div {...motionProps(160)} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <MagneticLink
                    href="#projects"
                    className="focus-ring group relative inline-flex h-12 items-center gap-2 rounded-lg bg-ink px-6 text-sm font-semibold text-bg ring-1 ring-transparent transition-shadow duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:ring-accent/60"
                  >
                    Explore selected work
                    <span className="relative inline-flex h-[1em] w-3 overflow-hidden align-middle" aria-hidden="true">
                      <span className="flex flex-col transition-transform duration-300 group-hover:-translate-y-1/2">
                        <span className="h-[1em] leading-[1em]">↓</span>
                        <span className="h-[1em] leading-[1em]">↓</span>
                      </span>
                    </span>
                  </MagneticLink>
                  <a
                    href="#contact"
                    className="focus-ring group relative inline-flex items-center gap-1.5 py-2.5 text-sm font-medium text-ink2 transition-colors hover:text-ink"
                  >
                    Say hello
                    <span
                      aria-hidden="true"
                      className="absolute bottom-2 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
                    />
                    <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </a>
                </motion.div>
              </div>
            </div>
          </div>

          <div className="flex justify-start md:col-span-5 md:justify-end">
          <div className="group relative aspect-square w-full max-w-[435px] shrink-0 overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-none dark:border-white/[0.08]">
            {reduceMotion ? (
              <div className="h-full">
                <img
                  src={PORTRAIT_SRC}
                  width={PORTRAIT_WIDTH}
                  height={PORTRAIT_HEIGHT}
                  alt="Portrait of Rene Angelo Prado"
                  loading="eager"
                  fetchPriority="high"
                  decoding="sync"
                  className="block h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.015] dark:brightness-[0.93] dark:contrast-[1.03]"
                />
              </div>
            ) : (
              <motion.div
                className="h-full"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.22, ease: EASE }}
              >
                <img
                  src={PORTRAIT_SRC}
                  width={PORTRAIT_WIDTH}
                  height={PORTRAIT_HEIGHT}
                  alt="Portrait of Rene Angelo Prado"
                  loading="eager"
                  fetchPriority="high"
                  decoding="sync"
                  className="block h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.015] dark:brightness-[0.93] dark:contrast-[1.03]"
                />
              </motion.div>
            )}
          </div>
          </div>

        </div>
      </div>
    </section>
  );
}
