import React, { useState, useRef, useEffect } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#+-/';

export default function ScrambleText({ text, className = '', triggerOnMount = false }) {
  const [display, setDisplay] = useState(text);
  const intervalRef = useRef(null);

  const runScramble = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (intervalRef.current) clearInterval(intervalRef.current);

    let iteration = 0;
    const totalLength = text.length;
    const step = Math.max(0.45, totalLength / 14);

    intervalRef.current = setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < iteration) return text[index];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join('')
      );

      iteration += step;
      if (iteration >= totalLength) {
        clearInterval(intervalRef.current);
        setDisplay(text);
      }
    }, 22);
  };

  useEffect(() => {
    setDisplay(text);
    if (triggerOnMount) runScramble();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [text]);

  return (
    <span onMouseEnter={runScramble} className={className}>
      {display}
    </span>
  );
}
