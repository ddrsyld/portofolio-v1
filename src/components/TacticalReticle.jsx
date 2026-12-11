import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function TacticalReticle() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { stiffness: 520, damping: 38, mass: 0.4 });
  const springY = useSpring(cursorY, { stiffness: 520, damping: 38, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    document.body.classList.add('tactical-cursor-active');

    let rafPending = false;
    let lastX = 0;
    let lastY = 0;

    const handleMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      lastX = Math.round(e.clientX);
      lastY = Math.round(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target;
      if (target && target.closest) {
        const interactive = target.closest('a, button, [role="button"], [data-tactical-target]');
        setIsLocked(Boolean(interactive));
      } else {
        setIsLocked(false);
      }

      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(() => {
          setCoords({ x: lastX, y: lastY });
          rafPending = false;
        });
      }
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);
    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);

    return () => {
      document.body.classList.remove('tactical-cursor-active');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
    };
  }, [cursorX, cursorY, visible]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none z-[100] mix-blend-difference"
      style={{
        x: springX,
        y: springY,
      }}
    >
      <div className="-translate-x-1/2 -translate-y-1/2 relative flex items-center justify-center">
        {/* Outer Lock-On Frame */}
        <motion.div
          animate={{
            width: isLocked ? 36 : isPressed ? 16 : 22,
            height: isLocked ? 36 : isPressed ? 16 : 22,
            rotate: isLocked ? 45 : 0,
            opacity: isLocked ? 1 : 0.75,
          }}
          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white" />
          <span className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white" />
          <span className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white" />
          <span className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white" />
        </motion.div>

        {/* Precision Center Crosshair */}
        <motion.div
          animate={{ scale: isPressed ? 0.65 : isLocked ? 1.15 : 1 }}
          transition={{ duration: 0.12 }}
          className="absolute w-1 h-1 bg-white"
        />

        {/* Subtle Coordinate Readout */}
        <div
          className="absolute left-5 top-4 whitespace-nowrap font-mono-tech text-[9px] text-white/80 tracking-widest tabular-nums select-none"
        >
          {isLocked ? 'LOCK' : `${coords.x}:${coords.y}`}
        </div>
      </div>
    </motion.div>
  );
}
