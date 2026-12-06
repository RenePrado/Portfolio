import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const BOTTOM_THRESHOLD = 80;
const FALLBACK_MS = 750;

export function useArchitecturalReveal() {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (reduceMotion) {
      setIsVisible(true);
      return undefined;
    }
    const el = ref.current;
    if (!el) {
      setIsVisible(true);
      return undefined;
    }

    const reveal = () => setIsVisible(true);
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      reveal();
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          reveal();
          observer.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: '0px' }
    );
    observer.observe(el);

    let docHeight = document.documentElement.scrollHeight;
    const measure = () => {
      docHeight = document.documentElement.scrollHeight;
    };
    window.addEventListener('resize', measure, { passive: true });

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        if (
          window.innerHeight + window.scrollY >=
          docHeight - BOTTOM_THRESHOLD
        ) {
          reveal();
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const fallback = setTimeout(reveal, FALLBACK_MS);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(fallback);
    };
  }, [reduceMotion]);

  return { ref, isVisible: reduceMotion ? true : isVisible };
}
