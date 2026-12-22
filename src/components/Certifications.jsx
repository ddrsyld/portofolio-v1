import React from 'react';
import { Check, ArrowUpRight } from 'lucide-react';
import { LinkedInIcon } from './Icons';
import { certifications, personalInfo } from '../data/portfolioData';
import TacticalParallaxCard from './TacticalParallaxCard';
import ScrambleText from './ScrambleText';
import { PinnedPresentationSection, SlideElement } from './ScrollChoreography';

export default function Certifications() {
  const groups = [
    {
      id: 'certs-1',
      label: '01 · AI & Developer Accelerators',
      items: certifications.slice(0, 3),
      footer: 'Credentials 01–03 · Scroll for Python & Data Engineering',
    },
    {
      id: 'certs-2',
      label: '02 · Python & Data Engineering',
      items: certifications.slice(3, 6),
      footer: 'All Credentials Verified · Scroll to Initiate Contact',
    },
  ];

  const beats = groups.map((group) => ({
    id: group.id,
    label: group.label,
    footerLeft: group.footer,
    footerRight: 'Industry & AI Certification',
    render: () => (
      <div className="space-y-3 sm:space-y-8">
        <SlideElement from="bottom" delay={0.03}>
          <div className="flex flex-row md:items-end justify-between gap-3 pb-2 sm:pb-5 border-b border-gpt-lightBorder dark:border-gpt-darkBorder">
            <div>
              <div className="text-[10px] sm:text-[11px] font-mono-tech uppercase tracking-widest text-gpt-lightMuted dark:text-gpt-darkMuted mb-0.5 sm:mb-1">
                Chapter V · Licenses &amp; Accreditations
              </div>
              <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl uppercase tracking-[-0.04em] text-gpt-lightTextHeading dark:text-gpt-darkTextHeading leading-none">
                <ScrambleText text="VERIFIED CREDENTIALS." />
              </h2>
            </div>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 border border-gpt-lightBorder dark:border-gpt-darkBorder bg-gpt-lightSurface dark:bg-gpt-darkSurface font-condensed font-bold text-xs uppercase tracking-wider text-black dark:text-white hover:border-black dark:hover:border-white transition-all whitespace-nowrap shrink-0"
            >
              <LinkedInIcon className="w-3.5 h-3.5" />
              <span>LinkedIn Certs</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </SlideElement>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-6">
          {group.items.map((cert, idx) => (
            <SlideElement
              key={cert.title}
              from={idx === 0 ? 'left' : idx === 2 ? 'right' : 'bottom'}
              delay={0.08 + idx * 0.08}
            >
              <article className="h-full">
                <TacticalParallaxCard
                  as="a"
                  href={cert.credentialUrl || personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  depth={8}
                  className="p-3 sm:p-6 bg-gpt-lightSurface dark:bg-gpt-darkSurface block group h-full"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 pb-1.5 sm:pb-3 mb-1.5 sm:mb-3 border-b border-gpt-lightBorder/60 dark:border-gpt-darkBorder/60">
                      <span className="font-mono-tech text-[10px] sm:text-xs font-bold text-black dark:text-white uppercase tracking-wider truncate">
                        {cert.issuer}
                      </span>
                      <span className="font-mono-tech text-[10px] sm:text-[11px] text-gpt-lightMuted dark:text-gpt-darkMuted tabular-nums shrink-0">
                        {cert.year}
                      </span>
                    </div>

                    <h3 className="font-condensed font-bold text-base sm:text-lg uppercase tracking-wide text-gpt-lightTextHeading dark:text-gpt-darkTextHeading mb-1 sm:mb-2 leading-snug group-hover:underline truncate sm:whitespace-normal">
                      {cert.title}
                    </h3>

                    <p className="text-[11px] sm:text-xs text-gpt-lightMuted dark:text-gpt-darkMuted leading-snug sm:leading-relaxed line-clamp-2 sm:line-clamp-none">
                      {cert.description}
                    </p>
                  </div>

                  <div className="mt-2 sm:mt-5 pt-1.5 sm:pt-3 border-t border-gpt-lightBorder/60 dark:border-gpt-darkBorder/60 flex items-center justify-between text-[10px] sm:text-[11px] font-mono-tech">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-black dark:text-white shrink-0" />
                      <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-black dark:text-white font-medium truncate">
                        {cert.badge}
                      </span>
                    </div>

                    <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-gpt-lightMuted dark:text-gpt-darkMuted group-hover:text-black dark:group-hover:text-white flex items-center gap-1 font-semibold shrink-0">
                      Verify <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                  </div>
                </TacticalParallaxCard>
              </article>
            </SlideElement>
          ))}
        </div>
      </div>
    ),
  }));

  return (
    <PinnedPresentationSection
      id="certifications"
      beats={beats}
      runwayVh={200}
      className="bg-gpt-lightBg dark:bg-gpt-darkBg transition-colors"
    />
  );
}
