import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent, AnimatePresence } from 'framer-motion';

/**
 * Kocoro-inspired Pinned Scroll Deck:
 * On desktop (lg+), the viewport stays pinned in place while scrolling smoothly
 * advances through animated "slides" (beats) inside that section—creating the
 * sensation of a seamless animated Keynote/PPT presentation rather than scrolling a flat page.
 * On mobile/tablet (< lg), slides stack naturally for comfortable touch scrolling.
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
    stiffness: 150,
    damping: 26,
    mass: 0.4,
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (beats.length <= 1) return;
    const idx = Math.min(beats.length - 1, Math.floor(latest * beats.length + 0.08));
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
      style={{ '--runway-vh': `${runwayVh}vh` }}
      className={`relative border-b border-gpt-lightBorder dark:border-gpt-darkBorder lg:h-[var(--runway-vh)] ${className}`}
    >
      {/* Desktop: Pinned Full-Viewport Stage */}
      <div className="hidden lg:flex lg:sticky lg:top-[62px] lg:h-[calc(100vh-62px)] lg:overflow-hidden flex-col justify-between">
        {/* Top Subtle Slide Progress & Beat Switcher */}
        <div className="w-full max-w-7xl mx-auto px-8 pt-6 flex items-center justify-between gap-6 z-20 shrink-0">
          <div className="flex items-center gap-3">
            {beats.map((b, idx) => (
              <button
                key={b.id || idx}
                type="button"
                onClick={() => jumpToBeat(idx)}
                className={`text-[11px] font-mono-tech uppercase tracking-wider transition-all flex items-center gap-1.5 ${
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
                <span>{b.label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="w-28 h-[2px] bg-gpt-lightBorder dark:bg-gpt-darkBorder overflow-hidden">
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

        {/* Center Stage: Magic-Move Animated Beats Entering/Exiting In Place */}
        <div className="relative flex-1 w-full max-w-7xl mx-auto px-8 py-4 flex items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={beats[activeBeat]?.id || activeBeat}
              initial={{ opacity: 0, y: 28, scale: 0.975, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -24, scale: 0.98, filter: 'blur(4px)' }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              {beats[activeBeat]?.render()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Subtle Scroll Cue */}
        <div className="w-full max-w-7xl mx-auto px-8 pb-4 flex items-center justify-between text-[10px] font-mono-tech uppercase tracking-widest text-gpt-lightMuted dark:text-gpt-darkMuted shrink-0">
          <span>{beats[activeBeat]?.footerLeft || 'Scroll to advance scene'}</span>
          <span>{beats[activeBeat]?.footerRight || ''}</span>
        </div>
      </div>

      {/* Mobile / Tablet: Clean Stacked Fallback */}
      <div className="lg:hidden max-w-7xl mx-auto px-4 sm:px-8 py-16 space-y-12">
        {beats.map((b, idx) => (
          <div key={b.id || idx}>{b.render()}</div>
        ))}
      </div>
    </section>
  );
}

/**
 * Staggered Presentation Element: used inside slides so headlines, cards,
 * and illustrations animate onto the slide sequentially like Keynote builds.
 */
export function SlideElement({
  children,
  delay = 0,
  from = 'bottom',
  className = '',
}) {
  const initial =
    from === 'left'
      ? { opacity: 0, x: -32, y: 8 }
      : from === 'right'
      ? { opacity: 0, x: 32, y: 8 }
      : from === 'scale'
      ? { opacity: 0, scale: 0.94 }
      : { opacity: 0, y: 24 };

  return (
    <motion.div
      initial={initial}
      animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      transition={{
        duration: 0.52,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* Keep compatibility exports if needed */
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
      ? { opacity: 0, x: -24, y: 18 }
      : resolvedDir === 'right'
      ? { opacity: 0, x: 24, y: 18 }
      : { opacity: 0, x: 0, y: 24 };

  return (
    <motion.div
      initial={initialOffset}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay: Math.min((index % 3) * 0.08, 0.2),
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
