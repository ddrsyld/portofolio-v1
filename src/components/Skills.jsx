import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { skillItems } from '../data/portfolioData';
import TacticalParallaxCard from './TacticalParallaxCard';
import ScrambleText from './ScrambleText';
import { PinnedPresentationSection, SlideElement } from './ScrollChoreography';

const CAPABILITY_GROUPS = [
  {
    id: 'web',
    num: '01',
    label: 'Web & Backend',
    summary:
      'Used to architect modern React frontends, scalable Laravel backends, structured REST APIs, and fast relational database schemas.',
  },
  {
    id: 'ai-ml',
    num: '02',
    label: 'AI & Data Science',
    summary:
      'Used to transform raw operational datasets into automated classification, summarization, and decision-support pipelines.',
  },
  {
    id: 'desktop',
    num: '03',
    label: 'Desktop & Systems',
    summary:
      'Used to build native Windows software with MVVM GUIs, type-safe C# engines, and object-oriented client systems.',
  },
  {
    id: 'cloud',
    num: '04',
    label: 'Cloud & DevOps',
    summary:
      'Used to deploy services reliably on cloud infrastructure, coordinate multi-developer Git workflows, and ship in agile sprints.',
  },
];

export default function Skills() {
  const beats = CAPABILITY_GROUPS.map((group, gIdx) => {
    const groupSkills = skillItems.filter((item) => item.category === group.id);
    return {
      id: `skill-${group.id}`,
      label: `${group.num} · ${group.label}`,
      footerLeft:
        gIdx < CAPABILITY_GROUPS.length - 1
          ? `Domain ${group.num} · Scroll for ${CAPABILITY_GROUPS[gIdx + 1].label}`
          : 'All Capability Domains Explored · Scroll for Honors',
      footerRight: `${groupSkills.length} Applied Modules`,
      render: () => (
        <div className="space-y-3 sm:space-y-5">
          <SlideElement from="bottom" delay={0.03}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 sm:gap-4 pb-2 sm:pb-4 border-b border-gpt-lightBorder dark:border-gpt-darkBorder">
              <div>
                <div className="text-[10px] sm:text-[11px] font-mono-tech uppercase tracking-widest text-gpt-lightMuted dark:text-gpt-darkMuted mb-0.5 sm:mb-1">
                  Chapter III · Practical Capabilities ({group.num} / 04)
                </div>
                <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl uppercase tracking-[-0.04em] text-gpt-lightTextHeading dark:text-gpt-darkTextHeading leading-none">
                  <ScrambleText text={group.label.toUpperCase() + '.'} />
                </h2>
              </div>
              <p className="max-w-md text-[11px] sm:text-sm text-gpt-lightMuted dark:text-gpt-darkMuted md:text-right leading-snug sm:leading-relaxed line-clamp-2 sm:line-clamp-none">
                {group.summary}
              </p>
            </div>
          </SlideElement>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
            {groupSkills.map((skill, sIdx) => (
              <SlideElement
                key={skill.name}
                from={sIdx % 2 === 0 ? 'left' : 'right'}
                delay={0.08 + sIdx * 0.06}
              >
                <TacticalParallaxCard
                  as="article"
                  depth={8}
                  className="p-2.5 sm:p-5 bg-gpt-lightSurface dark:bg-gpt-darkSurface h-full"
                >
                  <div className="space-y-1.5 sm:space-y-2.5">
                    <div className="flex items-center justify-between gap-1 sm:gap-2 pb-1.5 sm:pb-2 border-b border-gpt-lightBorder/60 dark:border-gpt-darkBorder/60 text-[9px] sm:text-[10px] font-mono-tech text-gpt-lightMuted dark:text-gpt-darkMuted">
                      <span className="truncate">{skill.context}</span>
                      <span className="text-black dark:text-white font-medium shrink-0">
                        {skill.percentage}%
                      </span>
                    </div>

                    <div>
                      <h3 className="font-condensed font-bold text-sm sm:text-xl uppercase tracking-wide text-gpt-lightTextHeading dark:text-gpt-darkTextHeading leading-tight">
                        {skill.name}
                      </h3>
                      <p className="text-[10px] sm:text-xs font-medium text-gpt-lightText dark:text-gpt-darkText mt-0.5 sm:mt-1 leading-snug line-clamp-2 sm:line-clamp-none">
                        {skill.usedFor}
                      </p>
                    </div>

                    <ul className="space-y-0.5 sm:space-y-1 pt-0.5">
                      {skill.realApplications.map((app, aIdx) => (
                        <li
                          key={aIdx}
                          className={`${
                            aIdx > 0 ? 'hidden sm:flex' : 'flex'
                          } items-start gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] text-gpt-lightMuted dark:text-gpt-darkMuted leading-snug`}
                        >
                          <ArrowRight className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-black dark:text-white shrink-0 mt-0.5" />
                          <span className="line-clamp-2 sm:line-clamp-none">{app}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-2 sm:mt-4 pt-1.5 sm:pt-2.5 border-t border-gpt-lightBorder/60 dark:border-gpt-darkBorder/60">
                    <div className="w-full bg-gpt-lightBorder dark:bg-gpt-darkBorder h-1 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.percentage}%` }}
                        transition={{ duration: 0.55, delay: 0.15 + sIdx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                        className="bg-black dark:bg-white h-full"
                      />
                    </div>
                  </div>
                </TacticalParallaxCard>
              </SlideElement>
            ))}
          </div>
        </div>
      ),
    };
  });

  return (
    <PinnedPresentationSection
      id="skills"
      beats={beats}
      runwayVh={340}
      className="bg-gpt-lightBg dark:bg-gpt-darkBg transition-colors"
    />
  );
}
