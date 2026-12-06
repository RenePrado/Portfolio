import { useEffect, useState, useRef } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { motion, useScroll, useReducedMotion } from 'framer-motion';
import { RESUME_HREF } from '../constants';

const navLinks = [
  { label: 'Work', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ isDark, onToggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const sheetRef = useRef(null);

  useEffect(() => {
    let docHeight = document.documentElement.scrollHeight;
    const measure = () => {
      docHeight = document.documentElement.scrollHeight;
    };
    window.addEventListener('resize', measure, { passive: true });

    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      // Fallback: the Contact section can be shorter than the viewport,
      // so the observer may never mark it active at the page bottom.
      const atBottom =
        window.innerHeight + Math.ceil(window.scrollY) >= docHeight - 24;
      if (atBottom) setActiveSection('#contact');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
    };
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter(Boolean);
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const sheet = sheetRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    sheet?.querySelector('a, button')?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
        return;
      }
      if (e.key !== 'Tab' || !sheet) return;
      const focusables = sheet.querySelectorAll(
        'a[href], button:not([disabled])'
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={`sticky top-0 z-50 h-16 transition-colors duration-300 ease-out ${
        scrolled
          ? 'border-b border-line bg-frost backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-[#C25934]"
          style={{ scaleX: scrollYProgress }}
        />
      )}
      <div className="container-x flex h-full items-center justify-between">
        <a href="#home" className="font-mono text-base font-semibold tracking-[0.18em] text-ink">
          RAP<span className="text-accent">.</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={activeSection === link.href ? 'true' : undefined}
              className={`nav-underline focus-ring text-sm text-ink2 transition-colors hover:text-ink ${
                activeSection === link.href ? 'is-active text-ink' : ''
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={RESUME_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring flex h-9 items-center rounded-sm border border-line px-3.5 text-sm text-ink2 transition-colors hover:border-accent hover:text-accent"
          >
            Résumé ↗
          </a>
          <button
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="focus-ring flex h-11 w-11 items-center justify-center text-ink2 transition-colors hover:text-ink md:h-9 md:w-9"
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </nav>

        <button
          onClick={() => setIsMenuOpen(true)}
          aria-expanded={isMenuOpen}
          aria-label="Open menu"
          className="focus-ring flex h-11 w-11 items-center justify-center text-ink md:hidden"
        >
          <Menu size={20} />
        </button>
      </div>

      {isMenuOpen && (
        <div
          ref={sheetRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-50 flex flex-col bg-bg md:hidden"
        >
          <div className="flex h-16 items-center justify-between px-5">
            <span className="font-mono text-base font-semibold tracking-[0.18em] text-ink">
              RAP<span className="text-accent">.</span>
            </span>
            <button
              onClick={closeMenu}
              aria-label="Close menu"
              className="focus-ring flex h-11 w-11 items-center justify-center text-ink"
            >
              <X size={20} />
            </button>
          </div>
          <nav className="flex flex-1 flex-col justify-center gap-2 px-5" aria-label="Mobile">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="focus-ring flex min-h-[44px] items-center border-b border-line py-3 text-2xl font-medium text-ink"
              >
                {link.label}
              </a>
            ))}
            <a
              href={RESUME_HREF}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="focus-ring mt-6 flex min-h-[44px] w-fit items-center border border-line px-3.5 text-sm text-ink2"
            >
              Résumé ↗
            </a>
          </nav>
          <div className="flex items-center justify-end px-5 pb-10">
            <button
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="focus-ring flex h-11 w-11 items-center justify-center text-ink"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>
      )}
    </motion.header>
  );
}
