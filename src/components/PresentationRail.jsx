import React, { useEffect, useState } from 'react';

const SECTIONS = [
  { id: 'hero', num: '00', label: 'Prologue' },
  { id: 'about', num: '01', label: 'Origin' },
  { id: 'experience', num: '02', label: 'Operations' },
  { id: 'skills', num: '03', label: 'Capabilities' },
  { id: 'achievements', num: '04', label: 'Honors' },
  { id: 'certifications', num: '05', label: 'Credentials' },
  { id: 'contact', num: '06', label: 'Contact' },
];

export default function PresentationRail() {
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const mid = window.scrollY + window.innerHeight * 0.35;
      let current = 'hero';
      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el) {
          const top = el.offsetTop;
          if (mid >= top) current = sec.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const jumpTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    window.scrollTo({ top: el.offsetTop - 60, behavior: 'smooth' });
  };

  return (
    <aside
      aria-label="Presentation Chapters"
      className="fixed right-4 top-1/2 -translate-y-1/2 z-30 hidden xl:flex flex-col items-end gap-2.5"
    >
      {SECTIONS.map((sec) => {
        const isActive = activeId === sec.id;
        return (
          <button
            key={sec.id}
            type="button"
            onClick={() => jumpTo(sec.id)}
            aria-label={`Jump to ${sec.label}`}
            className="group flex items-center gap-2 py-0.5"
          >
            <span
              className={`font-mono-tech text-[10px] uppercase tracking-wider transition-all ${
                isActive
                  ? 'opacity-100 text-black dark:text-white font-bold translate-x-0'
                  : 'opacity-0 group-hover:opacity-80 text-gpt-lightMuted dark:text-gpt-darkMuted translate-x-1 group-hover:translate-x-0'
              }`}
            >
              {sec.label}
            </span>
            <span
              className={`block transition-all ${
                isActive
                  ? 'w-5 h-[2px] bg-black dark:bg-white'
                  : 'w-2.5 h-[1px] bg-gpt-lightBorder dark:bg-gpt-darkBorder group-hover:w-4 group-hover:bg-black dark:group-hover:bg-white'
              }`}
            />
          </button>
        );
      })}
    </aside>
  );
}
