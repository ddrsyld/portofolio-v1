import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';

export default function ParallaxWalkScene({
  imageSrc,
  imageAlt,
  chapterLabel,
  caption,
  locationTag,
  pins = [],
  aspectClass = 'aspect-[4/3]',
  className = '',
}) {
  const containerRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [activePin, setActivePin] = useState(null);
  const [imgError, setImgError] = useState(false);

  // Scroll-driven walk parallax (scrubbed smoothly)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });
  const scrollShiftY = useTransform(smoothScroll, [0, 1], [-24, 24]);
  const scrollShiftX = useTransform(smoothScroll, [0, 1], [-18, 18]);
  const scrollScale = useTransform(smoothScroll, [0, 0.5, 1], [0.98, 1.04, 0.99]);

  // Mouse-driven unexpected 3D tilt & multi-plane parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 220, damping: 24 });
  const sy = useSpring(my, { stiffness: 220, damping: 24 });

  const rotateX = useTransform(sy, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-9, 9]);
  const artX = useTransform(sx, [-0.5, 0.5], [-16, 16]);
  const artY = useTransform(sy, [-0.5, 0.5], [-12, 12]);
  const hatchX = useTransform(sx, [-0.5, 0.5], [20, -20]);
  const hatchY = useTransform(sy, [-0.5, 0.5], [16, -16]);
  const pinFloatX = useTransform(sx, [-0.5, 0.5], [-24, 24]);
  const pinFloatY = useTransform(sy, [-0.5, 0.5], [-18, 18]);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setActivePin(null);
    mx.set(0);
    my.set(0);
  };

  return (
    <div ref={containerRef} style={{ perspective: 1200 }} className={className}>
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
        data-tactical-target="true"
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={`relative w-full ${aspectClass} border border-gpt-lightBorder dark:border-gpt-darkBorder bg-gpt-lightSurface dark:bg-gpt-darkSurface overflow-hidden clip-chamfer transition-colors duration-200 ${
          hovered ? 'border-black dark:border-white' : ''
        }`}
      >
        {/* Background Counter-Shifting Editorial Hatching */}
        <motion.div
          aria-hidden="true"
          style={{ x: hatchX, y: hatchY, scale: 1.12 }}
          className="absolute inset-0 tech-hatch opacity-70 pointer-events-none"
        />

        {/* Scroll + Mouse Parallax Artwork Layer */}
        <motion.div
          style={{
            x: artX,
            y: artY,
            translateY: scrollShiftY,
            translateX: scrollShiftX,
            scale: hovered ? 1.06 : scrollScale,
          }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-3 sm:inset-5 flex items-center justify-center pointer-events-none"
        >
          {!imgError ? (
            <img
              src={imageSrc}
              alt={imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-contain mix-blend-multiply dark:invert dark:mix-blend-screen select-none transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full border border-dashed border-gpt-lightBorder dark:border-gpt-darkBorder flex flex-col items-center justify-center p-6 text-center">
              <span className="font-condensed font-bold text-lg uppercase tracking-wider text-gpt-lightTextHeading dark:text-gpt-darkTextHeading">
                {chapterLabel}
              </span>
              <span className="font-mono-tech text-xs text-gpt-lightMuted dark:text-gpt-darkMuted mt-1">
                {caption}
              </span>
            </div>
          )}
        </motion.div>

        {/* Interactive Floating Landmark Pins */}
        {pins.length > 0 && (
          <motion.div
            style={{ x: pinFloatX, y: pinFloatY, transform: 'translateZ(28px)' }}
            className="absolute inset-0 z-20 pointer-events-none"
          >
            {pins.map((pin, idx) => {
              const isOpen = activePin === idx;
              return (
                <div
                  key={idx}
                  style={{ top: pin.top, left: pin.left }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
                >
                  <button
                    type="button"
                    onMouseEnter={() => setActivePin(idx)}
                    onMouseLeave={() => setActivePin(null)}
                    onClick={() => setActivePin(isOpen ? null : idx)}
                    aria-label={pin.title}
                    className={`group relative flex items-center gap-1.5 px-2 py-1 border text-[10px] font-mono-tech uppercase tracking-wider transition-all shadow-sm ${
                      isOpen
                        ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white scale-105'
                        : 'bg-gpt-lightBg/95 dark:bg-gpt-darkBg/95 text-black dark:text-white border-black/40 dark:border-white/40 hover:border-black dark:hover:border-white'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 bg-current rotate-45 shrink-0" />
                    <span className="whitespace-nowrap">{pin.label}</span>
                  </button>

                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-1.5 w-48 p-2.5 border border-black dark:border-white bg-gpt-lightBg dark:bg-gpt-darkBg text-left shadow-lg"
                    >
                      <div className="font-condensed font-bold text-xs uppercase tracking-wide text-black dark:text-white">
                        {pin.title}
                      </div>
                      <div className="text-[11px] text-gpt-lightMuted dark:text-gpt-darkMuted leading-snug mt-0.5">
                        {pin.detail}
                      </div>
                    </motion.div>
                  )}
                </div>
              );
            })}
          </motion.div>
        )}

        {/* Top Editorial Stamp */}
        <div
          style={{ transform: 'translateZ(20px)' }}
          className="relative z-10 flex items-center justify-between px-4 py-2.5 border-b border-gpt-lightBorder/70 dark:border-gpt-darkBorder/70 bg-gpt-lightBg/85 dark:bg-gpt-darkBg/85 backdrop-blur-sm text-[10px] font-mono-tech uppercase tracking-wider text-gpt-lightMuted dark:text-gpt-darkMuted"
        >
          <span className="text-black dark:text-white font-medium">{chapterLabel}</span>
          <span>{locationTag}</span>
        </div>

        {/* Bottom Editorial Caption Strip */}
        <div
          style={{ transform: 'translateZ(20px)' }}
          className="absolute bottom-0 inset-x-0 z-10 px-4 py-2.5 border-t border-gpt-lightBorder/70 dark:border-gpt-darkBorder/70 bg-gpt-lightBg/90 dark:bg-gpt-darkBg/90 backdrop-blur-sm flex items-center justify-between gap-4 text-[11px] font-mono-tech"
        >
          <span className="text-gpt-lightText dark:text-gpt-darkText truncate">{caption}</span>
          <span className="text-gpt-lightMuted dark:text-gpt-darkMuted shrink-0 hidden sm:inline">
            Scroll &amp; hover for depth
          </span>
        </div>
      </motion.div>
    </div>
  );
}
