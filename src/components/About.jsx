import React from 'react';
import { GraduationCap } from 'lucide-react';
import { personalInfo, educations } from '../data/portfolioData';
import TacticalParallaxCard from './TacticalParallaxCard';
import ScrambleText from './ScrambleText';
import ParallaxWalkScene from './ParallaxWalkScene';
import { PinnedPresentationSection, SlideElement } from './ScrollChoreography';
import architectWalkImg from '../assets/images/walk_workspace_architect_1797008145058.jpg';

const ABOUT_PINS = [
  {
    label: 'The Builder',
    title: 'Everyday Discipline',
    detail: 'Focused on clean system logic, maintainable APIs, and purposeful engineering.',
    top: '36%',
    left: '48%',
  },
  {
    label: 'GDGoC PENS',
    title: 'R&D Web Development',
    detail: 'Leading web architecture research and engineering prototypes at campus.',
    top: '44%',
    left: '24%',
  },
];

export default function About() {
  const specs = [
    { label: 'Affiliation', value: 'PENS Surabaya' },
    { label: 'Study Program', value: 'Game Technology (D4 Informatics)' },
    { label: 'Current Role', value: 'R&D — Web Development at GDGoC PENS' },
    { label: 'Academic GPA', value: '3.65 / 4.00' },
    { label: 'Academic Period', value: '2025 – 2029 (Expected)' },
    { label: 'Base Location', value: 'Surabaya / Probolinggo, East Java' },
  ];

  const beats = [
    {
      id: 'about-dossier',
      label: '01 · Origin & Dossier',
      footerLeft: 'Chapter I · Keep scrolling for Academic Formation',
      footerRight: 'Surabaya Research Base',
      render: () => (
        <div className="space-y-3 sm:space-y-6">
          <SlideElement from="bottom" delay={0.03}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 sm:gap-4 pb-2 sm:pb-4 border-b border-gpt-lightBorder dark:border-gpt-darkBorder">
              <div>
                <div className="text-[10px] sm:text-[11px] font-mono-tech uppercase tracking-widest text-gpt-lightMuted dark:text-gpt-darkMuted mb-0.5 sm:mb-1">
                  Chapter I · The Origin Walk
                </div>
                <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl uppercase tracking-[-0.04em] text-gpt-lightTextHeading dark:text-gpt-darkTextHeading leading-none">
                  <ScrambleText text="ORIGIN & PHILOSOPHY." />
                </h2>
              </div>
              <span className="hidden md:inline font-mono-tech text-xs uppercase tracking-widest text-gpt-lightMuted dark:text-gpt-darkMuted">
                Surabaya · PENS
              </span>
            </div>
          </SlideElement>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-6 lg:gap-8 items-center">
            <SlideElement from="left" delay={0.1} className="lg:col-span-6">
              <ParallaxWalkScene
                imageSrc={architectWalkImg}
                imageAlt="Ilustrasi perjalanan Software Engineer dan Innovation Enthusiast di Surabaya menuju riset web modern GDGoC PENS"
                chapterLabel="Scene 01 · Morning Walk"
                locationTag="Surabaya"
                caption="Passing studios on the way to research and build web systems"
                pins={ABOUT_PINS}
                aspectClass="aspect-[4/3]"
                mobileHeightClass="h-24 sm:h-40 lg:h-auto"
              />
            </SlideElement>

            <SlideElement from="right" delay={0.16} className="lg:col-span-6">
              <TacticalParallaxCard
                depth={9}
                className="bg-gpt-lightSurface dark:bg-gpt-darkSurface p-3.5 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between pb-2.5 mb-2.5 sm:pb-4 sm:mb-5 border-b border-gpt-lightBorder dark:border-gpt-darkBorder">
                    <div className="flex items-center gap-2.5 sm:gap-3">
                      <div className="w-9 h-9 sm:w-11 sm:h-11 border border-gpt-lightBorder dark:border-gpt-darkBorder p-0.5 bg-gpt-lightBg dark:bg-gpt-darkBg shrink-0">
                        <img
                          src={personalInfo.avatar}
                          alt="Dedy Risyaldi Mahasiswa Berprestasi PENS dan Core Team GDGoC PENS"
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover grayscale contrast-125"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      </div>
                      <div>
                        <h3 className="font-condensed font-bold text-base sm:text-lg uppercase tracking-wide text-gpt-lightTextHeading dark:text-gpt-darkTextHeading leading-tight">
                          {personalInfo.name}
                        </h3>
                        <p className="text-[10px] sm:text-[11px] font-mono-tech text-gpt-lightMuted dark:text-gpt-darkMuted">
                          Dossier · 2026
                        </p>
                      </div>
                    </div>

                    <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-wider text-black dark:text-white">
                      Verified
                    </span>
                  </div>

                  <div className="space-y-1.5 sm:space-y-2.5">
                    {specs.map((item, idx) => (
                      <div
                        key={idx}
                        className={`${
                          idx >= 4 ? 'hidden sm:flex' : 'flex'
                        } items-baseline justify-between gap-3 py-1 sm:py-1.5 border-b border-gpt-lightBorder/50 dark:border-gpt-darkBorder/50 text-[11px] sm:text-xs`}
                      >
                        <span className="font-mono-tech text-[9px] sm:text-[10px] uppercase tracking-wider text-gpt-lightMuted dark:text-gpt-darkMuted shrink-0">
                          {item.label}
                        </span>
                        <span className="font-medium text-gpt-lightTextHeading dark:text-gpt-darkTextHeading text-right truncate tabular-nums">
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-2.5 pt-2.5 sm:mt-5 sm:pt-4 border-t border-gpt-lightBorder dark:border-gpt-darkBorder">
                    <div className="text-[9px] sm:text-[10px] font-mono-tech uppercase tracking-widest text-gpt-lightMuted dark:text-gpt-darkMuted mb-1 sm:mb-1.5">
                      Engineering Creed
                    </div>
                    <blockquote className="text-[11px] sm:text-sm text-gpt-lightText dark:text-gpt-darkText leading-snug sm:leading-relaxed italic line-clamp-2 sm:line-clamp-none">
                      &ldquo;{personalInfo.philosophy}&rdquo;
                    </blockquote>
                  </div>
                </div>
              </TacticalParallaxCard>
            </SlideElement>
          </div>
        </div>
      ),
    },
    {
      id: 'about-formation',
      label: '02 · Academic Formation',
      footerLeft: 'Academic Formation · Keep scrolling for Field Operations',
      footerRight: 'PENS & SMKN 2 Kraksaan',
      render: () => (
        <div className="space-y-3 sm:space-y-8">
          <SlideElement from="bottom" delay={0.04}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 sm:gap-4 pb-2 sm:pb-4 border-b border-gpt-lightBorder dark:border-gpt-darkBorder">
              <div>
                <div className="flex items-center gap-2 text-[10px] sm:text-[11px] font-mono-tech uppercase tracking-widest text-gpt-lightMuted dark:text-gpt-darkMuted mb-0.5 sm:mb-1">
                  <GraduationCap className="w-3.5 h-3.5 text-black dark:text-white" />
                  <span>Chapter I · Academic Background</span>
                </div>
                <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl uppercase tracking-[-0.04em] text-gpt-lightTextHeading dark:text-gpt-darkTextHeading leading-none">
                  FORMATION ARCHIVE.
                </h2>
              </div>
            </div>
          </SlideElement>

          <SlideElement from="bottom" delay={0.1}>
            <p className="max-w-4xl text-xs sm:text-base text-gpt-lightMuted dark:text-gpt-darkMuted leading-snug sm:leading-relaxed line-clamp-3 sm:line-clamp-none">
              I am Dedy Risyaldi, a <strong className="text-gpt-lightTextHeading dark:text-gpt-darkTextHeading">Software Engineer</strong>, <strong className="text-gpt-lightTextHeading dark:text-gpt-darkTextHeading">Innovation Enthusiast</strong>, and <strong className="text-gpt-lightTextHeading dark:text-gpt-darkTextHeading">Mahasiswa Berprestasi PENS</strong> serving as <strong className="text-gpt-lightTextHeading dark:text-gpt-darkTextHeading">Core Team GDGoC PENS</strong> (R&amp;D — Web Development). Focused on modern web architectures, applied AI and Machine Learning pipelines, and high-performance desktop applications while studying Game Technology at{' '}
              <strong className="text-gpt-lightTextHeading dark:text-gpt-darkTextHeading">
                Electronic Engineering Polytechnic Institute of Surabaya (PENS)
              </strong>.
            </p>
          </SlideElement>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6">
            {educations.map((edu, idx) => (
              <SlideElement key={idx} from={idx === 0 ? 'left' : 'right'} delay={0.16 + idx * 0.08}>
                <TacticalParallaxCard
                  as="article"
                  depth={7}
                  className="p-3.5 sm:p-7 bg-gpt-lightSurface dark:bg-gpt-darkSurface h-full"
                >
                  <div>
                    <div className="flex flex-row items-start justify-between gap-2 mb-2 sm:mb-3">
                      <div className="min-w-0">
                        <div className="text-[10px] sm:text-[11px] font-mono-tech text-gpt-lightMuted dark:text-gpt-darkMuted">
                          0{idx + 1} · {edu.location}
                        </div>
                        <h3 className="font-condensed font-bold text-base sm:text-xl uppercase tracking-wide text-gpt-lightTextHeading dark:text-gpt-darkTextHeading mt-0.5 leading-snug">
                          {edu.institution}
                        </h3>
                        <p className="text-[11px] sm:text-xs font-medium text-gpt-lightText dark:text-gpt-darkText mt-0.5 truncate">
                          {edu.degree}
                        </p>
                      </div>

                      <div className="flex flex-col items-end gap-0.5 shrink-0 font-mono-tech text-[10px] sm:text-xs tabular-nums">
                        <span className="text-black dark:text-white">{edu.period}</span>
                        {edu.score && (
                          <span className="text-[10px] sm:text-[11px] font-bold text-black dark:text-white">
                            {edu.score}
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-[11px] sm:text-xs text-gpt-lightMuted dark:text-gpt-darkMuted leading-snug sm:leading-relaxed pt-2 sm:pt-3 border-t border-gpt-lightBorder/50 dark:border-gpt-darkBorder/50 line-clamp-2 sm:line-clamp-none">
                      {edu.description}
                    </p>
                  </div>
                </TacticalParallaxCard>
              </SlideElement>
            ))}
          </div>
        </div>
      ),
    },
  ];

  return (
    <PinnedPresentationSection
      id="about"
      beats={beats}
      runwayVh={210}
      className="bg-gpt-lightBg dark:bg-gpt-darkBg transition-colors"
    />
  );
}
