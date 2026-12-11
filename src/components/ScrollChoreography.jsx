import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent, AnimatePresence } from 'framer-motion';

/**
 * Kocoro-inspired Pinned Scroll Deck (works across BOTH Mobile & Desktop):
 * The viewport stays pinned in place while scrolling smoothly advances through
 * animated presentation beats inside the section—delivering a Keynote/PPT-like
 * transition experience on phones, tablets, and desktops alike.
 */
export function PinnedPresentationSection({
  id,
  beats = [],
  className = '',
  runwayVh = 220,
}) {
  const sectionRef = useRef(null);
  const [activeBeat, setActiveBeat] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.35,
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (beats.length <= 1) return;
    const clamped = Math.max(0, Math.min(0.999, latest));
    const idx = Math.min(beats.length - 1, Math.floor(clamped * beats.length + 0.05));
    if (idx !== activeBeat) {
      setActiveBeat(idx);
    }
  });

  const jumpToBeat = (idx) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const totalScrollable = Math.max(1, sectionRef.current.offsetHeight - window.innerHeight);
    const sectionTop = rect.top + window.scrollY;
    const targetProgress = beats.length <= 1 ? 0 : idx / Math.max(1, beats.length - 0.85);
    window.scrollTo({
      top: sectionTop + totalScrollable * Math.min(0.98, targetProgress),
      behavior: 'smooth',
    });
  };

  const progressWidth = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      id={id}
      ref={sectionRef}
      style={{ height: `${runwayVh}vh` }}
      className={`relative border-b border-gpt-lightBorder dark:border-gpt-darkBorder ${className}`}
    >
      {/* Unified Mobile + Desktop Pinned Full-Viewport Stage */}
      <div className="sticky top-[65px] h-[calc(100dvh-65px)] overflow-hidden flex flex-col justify-between touch-pan-y">
        {/* Top Slide Progress & Beat Switcher */}
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 pt-2.5 sm:pt-5 flex items-center justify-between gap-4 z-20 shrink-0">
          <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto">
            {beats.map((b, idx) => (
              <button
                key={b.id || idx}
                type="button"
                onClick={() => jumpToBeat(idx)}
                className={`text-[10px] sm:text-[11px] font-mono-tech uppercase tracking-wider transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 py-0.5 ${
                  activeBeat === idx
                    ? 'text-black dark:text-white font-semibold'
                    : 'text-gpt-lightMuted/60 dark:text-gpt-darkMuted/60 hover:text-black dark:hover:text-white'
                }`}
              >
                <span
                  className={`inline-block w-1.5 h-1.5 rotate-45 transition-all ${
                    activeBeat === idx
                      ? 'bg-black dark:bg-white scale-110'
                      : 'border border-current bg-transparent'
                  }`}
                />
                <span className="hidden sm:inline">{b.label}</span>
                <span className="sm:hidden">0{idx + 1}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <div className="w-16 sm:w-28 h-[2px] bg-gpt-lightBorder dark:bg-gpt-darkBorder overflow-hidden">
              <motion.div
                style={{ width: progressWidth }}
                className="h-full bg-black dark:bg-white"
              />
            </div>
            <span className="font-mono-tech text-[10px] text-gpt-lightMuted dark:text-gpt-darkMuted tabular-nums">
              {String(activeBeat + 1).padStart(2, '0')} / {String(beats.length).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* Center Stage: GPU-Smooth Magic-Move Beats Entering/Exiting In Place */}
        <div className="relative flex-1 min-h-0 w-full max-w-7xl mx-auto px-4 sm:px-8 py-1.5 sm:py-4 flex items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={beats[activeBeat]?.id || activeBeat}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.975 }}
              transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              {beats[activeBeat]?.render()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Subtle Scroll Cue */}
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 pb-2.5 sm:pb-4 flex items-center justify-between text-[9px] sm:text-[10px] font-mono-tech uppercase tracking-widest text-gpt-lightMuted dark:text-gpt-darkMuted shrink-0">
          <span className="truncate">{beats[activeBeat]?.footerLeft || 'Scroll to advance'}</span>
          <span className="hidden sm:inline shrink-0">{beats[activeBeat]?.footerRight || ''}</span>
        </div>
      </div>
    </section>
  );
}

/**
 * Staggered Presentation Element: compositor-only GPU animation for 60fps
 * performance on both mobile phones and desktop monitors.
 */
export function SlideElement({
  children,
  delay = 0,
  from = 'bottom',
  className = '',
}) {
  const initial =
    from === 'left'
      ? { opacity: 0, x: -24, y: 6 }
      : from === 'right'
      ? { opacity: 0, x: 24, y: 6 }
      : from === 'scale'
      ? { opacity: 0, scale: 0.94 }
      : { opacity: 0, y: 20 };

  return (
    <motion.div
      initial={initial}
      animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      transition={{
        duration: 0.45,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScrollChoreographyItem({
  children,
  index = 0,
  direction = 'auto',
  className = '',
}) {
  const resolvedDir =
    direction === 'auto' ? (index % 2 === 0 ? 'left' : 'right') : direction;

  const initialOffset =
    resolvedDir === 'left'
      ? { opacity: 0, x: -20, y: 16 }
      : resolvedDir === 'right'
      ? { opacity: 0, x: 20, y: 16 }
      : { opacity: 0, x: 0, y: 20 };

  return (
    <motion.div
      initial={initialOffset}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.5,
        delay: Math.min((index % 3) * 0.08, 0.2),
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
