import React, { useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';

export default function Navbar({ isDark, toggleTheme }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const navLinks = [
    { num: '01', label: 'About', href: '#about' },
    { num: '02', label: 'Experience', href: '#experience' },
    { num: '03', label: 'Capabilities', href: '#skills' },
    { num: '04', label: 'Honors', href: '#achievements' },
    { num: '05', label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Walk Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-black dark:bg-white z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Clean 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 bg-gpt-lightBg/95 dark:bg-gpt-darkBg/95 backdrop-blur-md border-b border-gpt-lightBorder dark:border-gpt-darkBorder transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#hero"
            className="font-condensed font-bold text-lg sm:text-xl tracking-wider uppercase text-gpt-lightTextHeading dark:text-gpt-darkTextHeading hover:opacity-80 transition-opacity whitespace-nowrap shrink-0"
          >
            {personalInfo.name}
          </a>

          {/* Zone 2: 5 Concise Single-Line Nav Links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-condensed font-bold text-xs uppercase tracking-[0.14em] text-gpt-lightMuted dark:text-gpt-darkMuted hover:text-black dark:hover:text-white transition-colors relative py-1 whitespace-nowrap shrink-0 group"
              >
                <span>{link.label}</span>
                <span className="absolute left-0 right-0 -bottom-0.5 h-[1px] bg-black dark:bg-white scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-200" />
              </a>
            ))}
          </nav>

          {/* Zone 3: Theme Toggle + Primary Action */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className="w-9 h-9 border border-gpt-lightBorder dark:border-gpt-darkBorder bg-gpt-lightSurface dark:bg-gpt-darkSurface flex items-center justify-center text-gpt-lightMuted dark:text-gpt-darkMuted hover:text-black dark:hover:text-white hover:border-black dark:hover:border-white transition-all"
            >
              {isDark ? <Sun className="w-4 h-4 text-white" /> : <Moon className="w-4 h-4 text-black" />}
            </button>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-condensed font-bold uppercase tracking-wider bg-black text-white dark:bg-white dark:text-black hover:opacity-85 transition-opacity whitespace-nowrap shrink-0 clip-chamfer-sm"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              className="lg:hidden w-9 h-9 border border-gpt-lightBorder dark:border-gpt-darkBorder flex items-center justify-center text-gpt-lightText dark:text-gpt-darkText"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden border-b border-gpt-lightBorder dark:border-gpt-darkBorder bg-gpt-lightBg dark:bg-gpt-darkBg px-6 py-5 space-y-3 overflow-hidden"
            >
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-2 border-b border-gpt-lightBorder/50 dark:border-gpt-darkBorder/50 font-condensed font-bold text-sm tracking-wider uppercase text-gpt-lightText dark:text-gpt-darkText hover:text-black dark:hover:text-white"
                >
                  <span>{link.label}</span>
                  <span className="font-mono-tech text-xs opacity-50">{link.num}</span>
                </a>
              ))}
              <div className="pt-2">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-condensed font-bold uppercase tracking-widest bg-black text-white dark:bg-white dark:text-black clip-chamfer-sm"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub Profile</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
