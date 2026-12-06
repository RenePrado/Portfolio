import { flushSync } from 'react-dom';
import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Certifications from './components/Certifications';
import TechStack from './components/TechStack';
import Offline from './components/Offline';
import Contact from './components/Contact';

export default function App() {
  const [isDark, setIsDark] = useState(
    () => localStorage.getItem('theme') !== 'light'
  );

  const toggleTheme = () => {
    const nextIsDark = !isDark;
    const applyTheme = () => {
      document.documentElement.classList.toggle('dark', nextIsDark);
      try {
        localStorage.setItem('theme', nextIsDark ? 'dark' : 'light');
      } catch (e) {}
      setIsDark(nextIsDark);
    };
    if (
      typeof document.startViewTransition !== 'function' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      document.documentElement.classList.add('theme-transition');
      applyTheme();
      window.setTimeout(() => {
        document.documentElement.classList.remove('theme-transition');
      }, 320);
      return;
    }
    document.startViewTransition(() => {
      flushSync(applyTheme);
    });
  };

  useEffect(() => {
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch (e) {}
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  return (
    <div className="min-h-screen bg-bg font-sans text-ink transition-colors duration-300">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <Navbar isDark={isDark} onToggleTheme={toggleTheme} />
      <main id="main">
        <Hero />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <TechStack />
        <Offline />
        <Contact />
      </main>
    </div>
  );
}
