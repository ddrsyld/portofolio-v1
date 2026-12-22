import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export default function TacticalParallaxCard({
  children,
  className = '',
  as = 'div',
  depth = 10,
  href,
  target,
  rel,
  onClick,
  chamfer = true,
  ...rest
}) {
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);

  const smoothX = useSpring(mouseX, { stiffness: 260, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 260, damping: 24 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [depth * 0.6, -depth * 0.6]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-depth * 0.75, depth * 0.75]);

  // Counter-moving background parallax plane
  const gridShiftX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const gridShiftY = useTransform(smoothY, [-0.5, 0.5], [14, -14]);

  // Secondary floating bracket plane
  const hudShiftX = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);
  const hudShiftY = useTransform(smoothY, [-0.5, 0.5], [-7, 7]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
    spotX.set(((e.clientX - rect.left) / rect.width) * 100);
    spotY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const handleMouseEnter = () => setHovered(true);
  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const spotlightBg = useTransform(
    [spotX, spotY],
    ([x, y]) =>
      `radial-gradient(380px circle at ${x}% ${y}%, rgba(128,128,128,0.14), transparent 65%)`
  );

  const Component =
    as === 'a' ? motion.a : as === 'article' ? motion.article : motion.div;

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <Component
        ref={cardRef}
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        data-tactical-target="true"
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={`relative overflow-hidden border border-gpt-lightBorder dark:border-gpt-darkBorder transition-colors duration-200 ${
          chamfer ? 'clip-chamfer-sm' : ''
        } ${hovered ? 'border-black dark:border-white' : ''} ${className}`}
        {...rest}
      >
        {/* Depth Layer -1: Counter-shifting Tactical Blueprint Grid */}
        <motion.div
          aria-hidden="true"
          style={{ x: gridShiftX, y: gridShiftY, scale: 1.08 }}
          animate={{ opacity: hovered ? 0.55 : 0.14 }}
          transition={{ duration: 0.25 }}
          className="absolute inset-0 tech-grid-pattern pointer-events-none"
        />

        {/* Depth Layer 0: Cursor-Tracked Monochrome Spotlight */}
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBg }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
          className="absolute inset-0 pointer-events-none"
        />

        {/* Depth Layer +1: Tactical Diagonal Scan Sweep on Hover */}
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{
            x: hovered ? ['-120%', '140%'] : '-120%',
            opacity: hovered ? [0, 0.35, 0] : 0,
          }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-black/15 dark:via-white/15 to-transparent -skew-x-12 pointer-events-none"
        />

        {/* Depth Layer +2: Snap-In Tactical Corner Reticle Brackets */}
        <motion.div
          aria-hidden="true"
          style={{ x: hudShiftX, y: hudShiftY }}
          animate={{ opacity: hovered ? 1 : 0.25 }}
          transition={{ duration: 0.2 }}
          className="absolute inset-2 pointer-events-none"
        >
          <span
            className={`absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-black dark:border-white transition-transform duration-200 ${
              hovered ? 'translate-x-0 translate-y-0' : '-translate-x-1 -translate-y-1'
            }`}
          />
          <span
            className={`absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-black dark:border-white transition-transform duration-200 ${
              hovered ? 'translate-x-0 translate-y-0' : 'translate-x-1 -translate-y-1'
            }`}
          />
          <span
            className={`absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-black dark:border-white transition-transform duration-200 ${
              hovered ? 'translate-x-0 translate-y-0' : '-translate-x-1 translate-y-1'
            }`}
          />
          <span
            className={`absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-black dark:border-white transition-transform duration-200 ${
              hovered ? 'translate-x-0 translate-y-0' : 'translate-x-1 translate-y-1'
            }`}
          />
        </motion.div>

        {/* Foreground Content Layer */}
        <div className="relative z-10 h-full flex flex-col justify-between" style={{ transform: 'translateZ(18px)' }}>
          {children}
        </div>
      </Component>
    </div>
  );
}
