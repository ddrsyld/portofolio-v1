import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { LinkedInIcon, GithubIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';
import ParticleNetwork from './ParticleNetwork';
import ScrambleText from './ScrambleText';
import ParallaxWalkScene from './ParallaxWalkScene';
import { PinnedPresentationSection, SlideElement } from './ScrollChoreography';
import skylineImg from '../assets/images/walk_surabaya_skyline_1797008143836.jpg';

const SKYLINE_PINS = [
  {
    label: 'PENS Campus',
    title: 'GDGoC PENS · R&D Web Dev',
    detail: 'Leading web research & development at Google Developer Groups on Campus PENS.',
    top: '38%',
    left: '22%',
  },
  {
    label: 'Web Architecture',
    title: 'Full-Stack Engineering',
    detail: 'React motion systems, Laravel REST APIs, and relational MySQL schemas.',
    top: '62%',
    left: '52%',
  },
  {
    label: 'AI & Game Lab',
    title: 'Applied ML & Game Tech',
    detail: 'Python pipelines, IBM Granite models, and D4 Game Technology studies.',
    top: '34%',
    left: '76%',
  },
];

const HERO_NODES = [
  {
    id: 'web',
    label: 'R&D Web Dev',
    stack: 'React · Laravel · REST API',
    caption: 'R&D Web Development at GDGoC PENS & modern web systems',
    cx: 82,
    cy: 54,
    poly: '82,54 260,110 165,164',
  },
  {
    id: 'aiml',
    label: 'AI & ML',
    stack: 'Python · IBM Granite · Pandas',
    caption: 'Automated data pipelines & decision intelligence',
    cx: 338,
    cy: 54,
    poly: '140,84 338,54 238,160',
  },
  {
    id: 'gametech',
    label: 'Game & Desktop',
    stack: 'C# · .NET · WPF · PENS',
    caption: 'Interactive spatial software & native Windows engineering',
    cx: 210,
    cy: 168,
    poly: '122,72 298,72 210,168',
  },
];

function HeroVisualArchitecture() {
  const [activeId, setActiveId] = useState('web');
  const activeNode = HERO_NODES.find((n) => n.id === activeId) || HERO_NODES[0];

  return (
    <div
      data-tactical-target="true"
      className="relative border border-gpt-lightBorder dark:border-gpt-darkBorder bg-gpt-lightSurface/85 dark:bg-gpt-darkSurface/85 p-2.5 sm:p-4 clip-chamfer-sm overflow-hidden"
    >
      <div className="flex items-center justify-between text-[9px] sm:text-[10px] font-mono-tech uppercase tracking-widest text-gpt-lightMuted dark:text-gpt-darkMuted mb-1 sm:mb-1.5">
        <span>System Architecture Triad</span>
        <span className="hidden sm:inline">Hover node to inspect</span>
        <span className="sm:hidden">Tap node</span>
      </div>

      <div className="relative w-full h-32 sm:h-48">
        <svg
          viewBox="0 0 420 205"
          className="w-full h-full overflow-visible"
          role="img"
          aria-label="Interactive visual architecture connecting R&D Web Development, AI/ML pipelines, and Game/Desktop systems"
        >
          <circle
            cx="210"
            cy="104"
            r="82"
            fill="none"
            className="stroke-black/10 dark:stroke-white/10"
            strokeDasharray="4 4"
          />
          <circle
            cx="210"
            cy="104"
            r="44"
            fill="none"
            className="stroke-black/15 dark:stroke-white/15"
          />

          <motion.polygon
            animate={{ points: activeNode.poly }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="fill-black/[0.06] dark:fill-white/[0.08] stroke-black/45 dark:stroke-white/45"
            strokeWidth="1.2"
          />

          {HERO_NODES.map((node) => {
            const isSelected = node.id === activeId;
            return (
              <g key={`link-${node.id}`}>
                <line
                  x1="210"
                  y1="104"
                  x2={node.cx}
                  y2={node.cy}
                  className={
                    isSelected
                      ? 'stroke-black dark:stroke-white'
                      : 'stroke-black/20 dark:stroke-white/20'
                  }
                  strokeWidth={isSelected ? '1.8' : '1'}
                />
                {isSelected && (
                  <motion.circle
                    r="3.5"
                    className="fill-black dark:fill-white"
                    initial={{ cx: 210, cy: 104, opacity: 1 }}
                    animate={{ cx: [210, node.cx], cy: [104, node.cy], opacity: [0.2, 1, 0.2] }}
                    transition={{ duration: 1.35, repeat: Infinity, ease: 'easeInOut' }}
                  />
                )}
              </g>
            );
          })}

          <g transform="translate(210, 104)">
            <rect
              x="-13"
              y="-13"
              width="26"
              height="26"
              transform="rotate(45)"
              className="fill-gpt-lightBg dark:fill-gpt-darkBg stroke-black dark:stroke-white"
              strokeWidth="1.5"
            />
            <text
              x="0"
              y="3.5"
              textAnchor="middle"
              className="fill-black dark:fill-white text-[8px] font-mono-tech font-bold"
            >
              CORE
            </text>
          </g>

          {HERO_NODES.map((node) => {
            const isSelected = node.id === activeId;
            return (
              <g
                key={node.id}
                onMouseEnter={() => setActiveId(node.id)}
                onClick={() => setActiveId(node.id)}
                className="cursor-pointer"
              >
                <motion.rect
                  x={node.cx - 58}
                  y={node.cy - 20}
                  width="116"
                  height="40"
                  animate={{ scale: isSelected ? 1.05 : 1 }}
                  transition={{ duration: 0.2 }}
                  style={{ transformOrigin: `${node.cx}px ${node.cy}px` }}
                  className={
                    isSelected
                      ? 'fill-black dark:fill-white stroke-black dark:stroke-white'
                      : 'fill-gpt-lightBg dark:fill-gpt-darkBg stroke-black/35 dark:stroke-white/35'
                  }
                  strokeWidth="1.2"
                />
                <text
                  x={node.cx}
                  y={node.cy - 2}
                  textAnchor="middle"
                  className={`text-[11px] font-condensed font-bold uppercase tracking-wider ${
                    isSelected
                      ? 'fill-white dark:fill-black'
                      : 'fill-black dark:fill-white'
                  }`}
                >
                  {node.label}
                </text>
                <text
                  x={node.cx}
                  y={node.cy + 12}
                  textAnchor="middle"
                  className={`text-[8.5px] font-mono-tech ${
                    isSelected
                      ? 'fill-white/80 dark:fill-black/75'
                      : 'fill-neutral-500 dark:fill-neutral-400'
                  }`}
                >
                  {node.stack}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="pt-1.5 sm:pt-2 mt-1 border-t border-gpt-lightBorder/70 dark:border-gpt-darkBorder/70 flex items-center justify-between gap-3 text-[10px] sm:text-[11px] font-mono-tech">
        <span className="text-black dark:text-white font-medium truncate">
          {activeNode.caption}
        </span>
        <span className="text-gpt-lightMuted dark:text-gpt-darkMuted shrink-0 uppercase hidden sm:inline">
          {activeNode.label}
        </span>
      </div>
    </div>
  );
}

export default function Hero() {
  const beats = [
    {
      id: 'hero-intro',
      label: '01 · Identity',
      footerLeft: 'Prologue · Scroll to morph into Metrics',
      footerRight: 'GDGoC PENS · Surabaya',
      render: () => (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-6 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-2.5 sm:space-y-4">
            <SlideElement from="left" delay={0.05}>
              <div className="space-y-0.5 sm:space-y-1 pb-2 sm:pb-3 border-b border-gpt-lightBorder dark:border-gpt-darkBorder">
                <div className="text-[10px] sm:text-xs font-mono-tech text-gpt-lightMuted dark:text-gpt-darkMuted">
                  R&amp;D Web Development at GDGoC PENS · Surabaya
                </div>
                <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] tracking-[-0.04em] text-gpt-lightTextHeading dark:text-gpt-darkTextHeading leading-[1.04] text-balance">
                  <ScrambleText text="de·dy ri·syal·di" />
                </h1>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[11px] sm:text-xs font-mono-tech text-gpt-lightMuted dark:text-gpt-darkMuted">
                  <span>/ˈde.di riˈʃal.di/</span>
                  <span aria-hidden="true">·</span>
                  <span className="italic text-black dark:text-white">noun</span>
                  <span aria-hidden="true">·</span>
                  <span>Software &amp; AI Architect</span>
                </div>
              </div>
            </SlideElement>

            <SlideElement from="bottom" delay={0.14}>
              <HeroVisualArchitecture />
            </SlideElement>

            <SlideElement from="bottom" delay={0.22}>
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2.5 pt-0.5 sm:pt-1">
                <a
                  href="#about"
                  className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 bg-black text-white dark:bg-white dark:text-black font-condensed font-bold text-[11px] sm:text-xs tracking-widest uppercase hover:opacity-85 transition-opacity clip-chamfer-sm whitespace-nowrap shrink-0"
                >
                  <ScrambleText text="Enter Chapter I" />
                  <ArrowDown className="w-3.5 h-3.5" />
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 border border-black/80 dark:border-white/80 text-black dark:text-white font-condensed font-bold text-[11px] sm:text-xs tracking-widest uppercase hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors clip-chamfer-sm whitespace-nowrap shrink-0"
                >
                  <LinkedInIcon className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </a>

                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 border border-gpt-lightBorder dark:border-gpt-darkBorder bg-gpt-lightSurface dark:bg-gpt-darkSurface text-black dark:text-white font-condensed font-bold text-[11px] sm:text-xs tracking-widest uppercase hover:border-black dark:hover:border-white transition-colors whitespace-nowrap shrink-0"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </a>

                <a
                  href={personalInfo.resumePdf}
                  download
                  className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-2 sm:py-2.5 text-[11px] sm:text-xs font-mono-tech uppercase tracking-wider text-gpt-lightMuted dark:text-gpt-darkMuted hover:text-black dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Resume</span>
                </a>
              </div>
            </SlideElement>
          </div>

          <SlideElement from="right" delay={0.12} className="lg:col-span-6">
            <ParallaxWalkScene
              imageSrc={skylineImg}
              imageAlt="Editorial monochrome ink illustration of Surabaya skyline and PENS campus"
              chapterLabel="Prologue · Surabaya Walk"
              locationTag="7.2797° S · 112.7975° E"
              caption="An illustrated walk from PENS Surabaya to modern web systems"
              pins={SKYLINE_PINS}
              aspectClass="aspect-[16/10]"
              mobileHeightClass="h-24 sm:h-40 lg:h-auto"
            />
          </SlideElement>
        </div>
      ),
    },
    {
      id: 'hero-metrics',
      label: '02 · Key Metrics',
      footerLeft: 'Metrics Snapshot · Keep scrolling for Origin Walk',
      footerRight: 'PENS · 2026',
      render: () => (
        <div className="space-y-4 sm:space-y-10 py-1 sm:py-6">
          <SlideElement from="bottom" delay={0.04}>
            <div className="max-w-3xl space-y-2 sm:space-y-3">
              <div className="text-[10px] sm:text-xs font-mono-tech uppercase tracking-widest text-gpt-lightMuted dark:text-gpt-darkMuted">
                Verified Metrics · 2026
              </div>
              <h2 className="font-display text-2xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-gpt-lightTextHeading dark:text-gpt-darkTextHeading leading-none text-balance">
                Academic Rigor &amp; Practical Engineering.
              </h2>
              <p className="text-xs sm:text-base text-gpt-lightMuted dark:text-gpt-darkMuted leading-relaxed">
                Combining computer science discipline at PENS, national and international competition honors, and web R&amp;D leadership at GDGoC PENS.
              </p>
            </div>
          </SlideElement>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-8 pt-3.5 sm:pt-6 border-t border-gpt-lightBorder dark:border-gpt-darkBorder">
            <SlideElement from="bottom" delay={0.12}>
              <div className="sm:border-l border-gpt-lightBorder dark:border-gpt-darkBorder sm:pl-8 flex sm:block items-baseline justify-between gap-4">
                <span className="font-display text-3xl sm:text-6xl lg:text-7xl text-gpt-lightTextHeading dark:text-gpt-darkTextHeading leading-none block tabular-nums">
                  3.65<sup className="text-base sm:text-2xl font-mono-tech opacity-60">/4.0</sup>
                </span>
                <div className="text-right sm:text-left">
                  <span className="font-condensed font-bold text-sm sm:text-lg uppercase tracking-wider block sm:mt-3 text-gpt-lightTextHeading dark:text-gpt-darkTextHeading">
                    PENS GPA
                  </span>
                  <span className="font-mono-tech text-[10px] sm:text-xs text-gpt-lightMuted dark:text-gpt-darkMuted block sm:mt-1">
                    D4 Game Tech / Informatics
                  </span>
                </div>
              </div>
            </SlideElement>

            <SlideElement from="bottom" delay={0.2}>
              <div className="sm:border-l border-gpt-lightBorder dark:border-gpt-darkBorder sm:pl-8 flex sm:block items-baseline justify-between gap-4">
                <span className="font-display text-3xl sm:text-6xl lg:text-7xl text-gpt-lightTextHeading dark:text-gpt-darkTextHeading leading-none block tabular-nums">
                  06<sup className="text-base sm:text-2xl font-mono-tech opacity-60">+</sup>
                </span>
                <div className="text-right sm:text-left">
                  <span className="font-condensed font-bold text-sm sm:text-lg uppercase tracking-wider block sm:mt-3 text-gpt-lightTextHeading dark:text-gpt-darkTextHeading">
                    Verified Honors
                  </span>
                  <span className="font-mono-tech text-[10px] sm:text-xs text-gpt-lightMuted dark:text-gpt-darkMuted block sm:mt-1">
                    KMIPN VII, PERTAMUDA, GSIC USA
                  </span>
                </div>
              </div>
            </SlideElement>

            <SlideElement from="bottom" delay={0.28}>
              <div className="sm:border-l border-gpt-lightBorder dark:border-gpt-darkBorder sm:pl-8 flex sm:block items-baseline justify-between gap-4">
                <span className="font-display text-3xl sm:text-6xl lg:text-7xl text-gpt-lightTextHeading dark:text-gpt-darkTextHeading leading-none block tabular-nums">
                  04
                </span>
                <div className="text-right sm:text-left">
                  <span className="font-condensed font-bold text-sm sm:text-lg uppercase tracking-wider block sm:mt-3 text-gpt-lightTextHeading dark:text-gpt-darkTextHeading">
                    Core Verticals
                  </span>
                  <span className="font-mono-tech text-[10px] sm:text-xs text-gpt-lightMuted dark:text-gpt-darkMuted block sm:mt-1">
                    Web, AI/ML, Desktop, Cloud
                  </span>
                </div>
              </div>
            </SlideElement>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="relative bg-gpt-lightBg dark:bg-gpt-darkBg transition-colors">
      <ParticleNetwork />
      <div className="absolute inset-0 tech-grid-pattern opacity-20 dark:opacity-15 pointer-events-none" />
      <PinnedPresentationSection
        id="hero"
        beats={beats}
        runwayVh={195}
        className="relative z-10"
      />
    </div>
  );
}
