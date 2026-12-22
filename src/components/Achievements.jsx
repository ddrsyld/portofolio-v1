import React from 'react';
import { Trophy, TrendingUp, Globe, Bot, Target, Rocket, ArrowUpRight } from 'lucide-react';
import { LinkedInIcon } from './Icons';
import { achievements, personalInfo } from '../data/portfolioData';
import TacticalParallaxCard from './TacticalParallaxCard';
import ScrambleText from './ScrambleText';
import { PinnedPresentationSection, SlideElement } from './ScrollChoreography';

const iconMap = {
  Trophy,
  TrendingUp,
  Globe,
  Bot,
  Target,
  Rocket,
};

export default function Achievements() {
  const groups = [
    {
      id: 'honors-1',
      label: '01 · National & Global Podiums',
      items: achievements.slice(0, 3),
      offset: 0,
      footer: 'Honors 01–03 · Scroll for Robotics & Incubation Awards',
    },
    {
      id: 'honors-2',
      label: '02 · Robotics, FinTech & Incubation',
      items: achievements.slice(3, 6),
      offset: 3,
      footer: 'Honors Archive Complete · Scroll for Verified Credentials',
    },
  ];

  const beats = groups.map((group) => ({
    id: group.id,
    label: group.label,
    footerLeft: group.footer,
    footerRight: 'Verified Contest Archive',
    render: () => (
      <div className="space-y-3 sm:space-y-8">
        <SlideElement from="bottom" delay={0.03}>
          <div className="flex flex-row md:items-end justify-between gap-3 pb-2 sm:pb-5 border-b border-gpt-lightBorder dark:border-gpt-darkBorder">
            <div>
              <div className="text-[10px] sm:text-[11px] font-mono-tech uppercase tracking-widest text-gpt-lightMuted dark:text-gpt-darkMuted mb-0.5 sm:mb-1">
                Chapter IV · Record of Excellence
              </div>
              <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl uppercase tracking-[-0.04em] text-gpt-lightTextHeading dark:text-gpt-darkTextHeading leading-none">
                <ScrambleText text="HONORS & COMPETITIONS." />
              </h2>
            </div>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 border border-gpt-lightBorder dark:border-gpt-darkBorder bg-gpt-lightBg dark:bg-gpt-darkBg font-condensed font-bold text-xs uppercase tracking-wider text-black dark:text-white hover:border-black dark:hover:border-white transition-all whitespace-nowrap shrink-0"
            >
              <LinkedInIcon className="w-3.5 h-3.5" />
              <span>LinkedIn Verify</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </SlideElement>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-6">
          {group.items.map((item, idx) => {
            const IconComp = iconMap[item.icon] || Trophy;
            const num = group.offset + idx + 1;
            return (
              <SlideElement
                key={item.title}
                from={idx === 0 ? 'left' : idx === 2 ? 'right' : 'bottom'}
                delay={0.08 + idx * 0.08}
              >
                <article className="h-full">
                  <TacticalParallaxCard
                    as="a"
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    depth={9}
                    className="p-3 sm:p-6 bg-gpt-lightBg dark:bg-gpt-darkBg block group h-full"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 pb-1.5 sm:pb-4 mb-1.5 sm:mb-4 border-b border-gpt-lightBorder/60 dark:border-gpt-darkBorder/60">
                        <span className="font-mono-tech text-[10px] sm:text-[11px] text-gpt-lightMuted dark:text-gpt-darkMuted tabular-nums">
                          0{num} · {item.year}
                        </span>
                        <span className="font-condensed font-bold text-[11px] sm:text-xs uppercase tracking-wider text-black dark:text-white">
                          {item.award}
                        </span>
                      </div>

                      <div className="hidden sm:flex items-center gap-2.5 mb-2 text-[11px] font-mono-tech text-gpt-lightMuted dark:text-gpt-darkMuted">
                        <IconComp className="w-4 h-4 text-black dark:text-white shrink-0" />
                        <span className="uppercase">{item.category}</span>
                      </div>

                      <h3 className="font-condensed font-bold text-base sm:text-2xl uppercase tracking-tight text-gpt-lightTextHeading dark:text-gpt-darkTextHeading group-hover:underline transition-colors sm:mt-2 mb-0.5 sm:mb-1 leading-tight truncate sm:whitespace-normal">
                        {item.title}
                      </h3>

                      <div className="text-[10px] sm:text-xs font-mono-tech uppercase tracking-wider text-gpt-lightMuted dark:text-gpt-darkMuted mb-1 sm:mb-3 truncate">
                        {item.subtitle}
                      </div>

                      <p className="text-[11px] sm:text-xs text-gpt-lightMuted dark:text-gpt-darkMuted leading-snug sm:leading-relaxed line-clamp-2 sm:line-clamp-none">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-2 sm:mt-6 pt-1.5 sm:pt-4 border-t border-gpt-lightBorder/60 dark:border-gpt-darkBorder/60 flex items-center justify-between text-[9px] sm:text-[10px] font-mono-tech uppercase tracking-wider text-gpt-lightMuted dark:text-gpt-darkMuted">
                      <span>{item.level}</span>
                      <span className="group-hover:text-black dark:group-hover:text-white flex items-center gap-1 font-semibold">
                        Verify <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </span>
                    </div>
                  </TacticalParallaxCard>
                </article>
              </SlideElement>
            );
          })}
        </div>
      </div>
    ),
  }));

  return (
    <PinnedPresentationSection
      id="achievements"
      beats={beats}
      runwayVh={210}
      className="bg-gpt-lightSurface/40 dark:bg-gpt-darkSurface/30 transition-colors"
    />
  );
}
