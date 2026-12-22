import React from 'react';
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
                  Core Team GDGoC PENS (R&amp;D Web Dev) · Surabaya
                </div>
                <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] tracking-[-0.04em] text-gpt-lightTextHeading dark:text-gpt-darkTextHeading leading-[1.04] text-balance">
                  <ScrambleText text="de·dy ri·syal·di" />
                </h1>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[11px] sm:text-xs font-mono-tech text-gpt-lightMuted dark:text-gpt-darkMuted">
                  <span>/ˈde.di riˈʃal.di/</span>
                  <span aria-hidden="true">·</span>
                  <span className="italic text-black dark:text-white">noun</span>
                  <span aria-hidden="true">·</span>
                  <span>Software Engineer &amp; Innovation Enthusiast</span>
                </div>
                <p className="text-[11px] sm:text-xs font-mono-tech text-gpt-lightMuted dark:text-gpt-darkMuted pt-0.5">
                  Mahasiswa Berprestasi PENS · Core Team GDGoC PENS
                </p>
              </div>
            </SlideElement>

            <SlideElement from="bottom" delay={0.14}>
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
              imageAlt="Ilustrasi Surabaya skyline dan kampus PENS — Dedy Risyaldi Mahasiswa Berprestasi PENS, Core Team GDGoC PENS, Software Engineer"
              chapterLabel="Prologue · Surabaya Walk"
              locationTag="7.2797° S · 112.7975° E"
              caption="An illustrated walk from PENS Surabaya to modern web systems"
              pins={SKYLINE_PINS}
              aspectClass="aspect-[16/10]"
              mobileHeightClass="h-24 sm:h-40 lg:h-auto"
              loading="eager"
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
                Combining computer science discipline as Mahasiswa Berprestasi PENS, national and international competition honors, and web R&amp;D leadership as Core Team GDGoC PENS.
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
