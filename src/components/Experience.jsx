import React from 'react';
import { ArrowRight } from 'lucide-react';
import { experiences } from '../data/portfolioData';
import TacticalParallaxCard from './TacticalParallaxCard';
import ScrambleText from './ScrambleText';
import ParallaxWalkScene from './ParallaxWalkScene';
import { PinnedPresentationSection, SlideElement } from './ScrollChoreography';
import agritechImg from '../assets/images/walk_agritech_field_1797008146333.jpg';
import skylineImg from '../assets/images/walk_surabaya_skyline_1797008143836.jpg';
import gameLabImg from '../assets/images/walk_game_lab_1797008146198.jpg';

const SCENE_CONFIG = [
  {
    img: skylineImg,
    alt: 'Editorial ink illustration of Surabaya tech campus for GDGoC PENS',
    chapterLabel: 'Mission 01 · GDGoC PENS',
    locationTag: '2026 – Present',
    caption: 'Research & Engineering in modern web architecture at PENS',
    pins: [
      {
        label: 'R&D Web Lab',
        title: 'GDGoC PENS',
        detail: 'Leading web R&D initiatives, UI systems, and developer tooling.',
        top: '38%',
        left: '68%',
      },
    ],
  },
  {
    img: agritechImg,
    alt: 'Editorial ink illustration of agritech valley for PT. Novtra Tech Indonesia',
    chapterLabel: 'Mission 02 · PT. Novtra Tech',
    locationTag: 'Oct 2025 – 2026',
    caption: 'Full-stack agritech platforms with Laravel backends & Python AI',
    pins: [
      {
        label: 'Scouting Drone',
        title: 'Field Telemetry',
        detail: 'Automated spatial data feeding Python ML decision systems.',
        top: '26%',
        left: '58%',
      },
    ],
  },
  {
    img: gameLabImg,
    alt: 'Editorial ink illustration of engineering workbench for PT. Onlenkan.com',
    chapterLabel: 'Mission 03 · PT. Onlenkan.com',
    locationTag: 'Jan – May 2023',
    caption: 'Full-stack client web delivery in an agile software studio',
    pins: [
      {
        label: 'Studio Craft',
        title: 'Client Web Systems',
        detail: 'Modular Laravel & JavaScript production features.',
        top: '44%',
        left: '26%',
      },
    ],
  },
];

export default function Experience() {
  const beats = experiences.map((exp, idx) => {
    const scene = SCENE_CONFIG[idx] || SCENE_CONFIG[0];
    return {
      id: `exp-${idx}`,
      label: `0${idx + 1} · ${exp.company}`,
      footerLeft:
        idx < experiences.length - 1
          ? `Mission 0${idx + 1} · Scroll for next operation`
          : 'Operations Log Complete · Scroll for Practical Capabilities',
      footerRight: exp.period,
      render: () => (
        <div className="space-y-3 sm:space-y-6">
          <SlideElement from="bottom" delay={0.03}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 sm:gap-4 pb-2 sm:pb-4 border-b border-gpt-lightBorder dark:border-gpt-darkBorder">
              <div>
                <div className="text-[10px] sm:text-[11px] font-mono-tech uppercase tracking-widest text-gpt-lightMuted dark:text-gpt-darkMuted mb-0.5 sm:mb-1">
                  Chapter II · Field Operations (0{idx + 1} / 0{experiences.length})
                </div>
                <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl uppercase tracking-[-0.04em] text-gpt-lightTextHeading dark:text-gpt-darkTextHeading leading-none">
                  <ScrambleText text="CAREER & OPERATIONS." />
                </h2>
              </div>
              <span className="hidden md:inline font-mono-tech text-xs uppercase tracking-widest text-gpt-lightMuted dark:text-gpt-darkMuted">
                {exp.type} · {exp.period}
              </span>
            </div>
          </SlideElement>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-6 lg:gap-8 items-center">
            <SlideElement from="left" delay={0.1} className="lg:col-span-5">
              <ParallaxWalkScene
                imageSrc={scene.img}
                imageAlt={scene.alt}
                chapterLabel={scene.chapterLabel}
                locationTag={scene.locationTag}
                caption={scene.caption}
                pins={scene.pins}
                aspectClass="aspect-[4/3]"
                mobileHeightClass="h-24 sm:h-40 lg:h-auto"
              />
            </SlideElement>

            <SlideElement from="right" delay={0.16} className="lg:col-span-7">
              <TacticalParallaxCard
                as="article"
                depth={7}
                className="bg-gpt-lightBg dark:bg-gpt-darkBg p-3.5 sm:p-8"
              >
                <div>
                  <div className="flex flex-row items-start sm:items-center justify-between gap-2 sm:gap-4 pb-2.5 sm:pb-5 border-b border-gpt-lightBorder dark:border-gpt-darkBorder">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-0.5 sm:mb-1.5 text-[10px] sm:text-[11px] font-mono-tech text-gpt-lightMuted dark:text-gpt-darkMuted">
                        <span className="text-black dark:text-white font-semibold">{exp.type}</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{exp.tag}</span>
                        {exp.subtitle && (
                          <span className="hidden sm:inline">· {exp.subtitle}</span>
                        )}
                      </div>

                      <h3 className="font-display text-lg sm:text-3xl uppercase tracking-tight text-gpt-lightTextHeading dark:text-gpt-darkTextHeading leading-tight">
                        <ScrambleText text={exp.company} />
                      </h3>
                      <div className="font-condensed font-bold text-xs sm:text-base uppercase tracking-wider text-gpt-lightMuted dark:text-gpt-darkMuted mt-0.5">
                        {exp.role}
                      </div>
                    </div>

                    <div className="text-right space-y-0.5 sm:space-y-1 font-mono-tech shrink-0">
                      <div className="text-[10px] sm:text-xs font-bold text-black dark:text-white tabular-nums">
                        {exp.period}
                      </div>
                      <div className="text-[9px] sm:text-[11px] text-gpt-lightMuted dark:text-gpt-darkMuted">
                        {exp.location}
                      </div>
                    </div>
                  </div>

                  <div className="py-2.5 sm:py-5 space-y-1.5 sm:space-y-2.5">
                    <div className="text-[9px] sm:text-[10px] font-mono-tech uppercase tracking-widest text-gpt-lightMuted dark:text-gpt-darkMuted mb-1 sm:mb-1.5">
                      Key Deliverables
                    </div>
                    <div className="space-y-1.5 sm:space-y-2">
                      {exp.responsibilities.map((resp, rIdx) => (
                        <div
                          key={rIdx}
                          className={`${
                            rIdx > 2 ? 'hidden sm:flex' : 'flex'
                          } items-start gap-2 text-[11px] sm:text-[13px] text-gpt-lightMuted dark:text-gpt-darkMuted leading-snug sm:leading-relaxed`}
                        >
                          <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-black dark:text-white shrink-0 mt-0.5" />
                          <span className="line-clamp-2 sm:line-clamp-none">{resp}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2.5 sm:pt-4 border-t border-gpt-lightBorder dark:border-gpt-darkBorder flex flex-wrap items-center gap-x-2 sm:gap-x-3 gap-y-1 text-[10px] sm:text-[11px] font-mono-tech text-gpt-lightMuted dark:text-gpt-darkMuted">
                    <span className="uppercase tracking-wider opacity-70 mr-1">Stack:</span>
                    {exp.techStack.map((tech, tIdx) => (
                      <span key={tIdx} className="text-black dark:text-white">
                        {tech}
                        {tIdx < exp.techStack.length - 1 && (
                          <span className="ml-2 sm:ml-3 text-gpt-lightMuted dark:text-gpt-darkMuted" aria-hidden="true">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              </TacticalParallaxCard>
            </SlideElement>
          </div>
        </div>
      ),
    };
  });

  return (
    <PinnedPresentationSection
      id="experience"
      beats={beats}
      runwayVh={285}
      className="bg-gpt-lightSurface/40 dark:bg-gpt-darkSurface/30 transition-colors"
    />
  );
}
