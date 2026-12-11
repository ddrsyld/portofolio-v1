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
      <div className="space-y-8">
        <SlideElement from="bottom" delay={0.03}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-gpt-lightBorder dark:border-gpt-darkBorder">
            <div>
              <div className="text-[11px] font-mono-tech uppercase tracking-widest text-gpt-lightMuted dark:text-gpt-darkMuted mb-1">
                Chapter V · Licenses &amp; Accreditations
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl uppercase tracking-[-0.04em] text-gpt-lightTextHeading dark:text-gpt-darkTextHeading leading-none">
                <ScrambleText text="VERIFIED CREDENTIALS." />
              </h2>
            </div>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 border border-gpt-lightBorder dark:border-gpt-darkBorder bg-gpt-lightSurface dark:bg-gpt-darkSurface font-condensed font-bold text-xs uppercase tracking-wider text-black dark:text-white hover:border-black dark:hover:border-white transition-all whitespace-nowrap shrink-0"
            >
              <LinkedInIcon className="w-3.5 h-3.5" />
              <span>LinkedIn Certs</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </SlideElement>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {group.items.map((cert, idx) => (
            <SlideElement
              key={cert.title}
              from={idx === 0 ? 'left' : idx === 2 ? 'right' : 'bottom'}
              delay={0.08 + idx * 0.08}
            >
              <TacticalParallaxCard
                as="a"
                href={cert.credentialUrl || personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                depth={8}
                className="p-6 bg-gpt-lightSurface dark:bg-gpt-darkSurface block group h-full"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 pb-3 mb-3 border-b border-gpt-lightBorder/60 dark:border-gpt-darkBorder/60">
                    <span className="font-mono-tech text-xs font-bold text-black dark:text-white uppercase tracking-wider">
                      {cert.issuer}
                    </span>
                    <span className="font-mono-tech text-[11px] text-gpt-lightMuted dark:text-gpt-darkMuted tabular-nums">
                      {cert.year}
                    </span>
                  </div>

                  <h3 className="font-condensed font-bold text-lg uppercase tracking-wide text-gpt-lightTextHeading dark:text-gpt-darkTextHeading mb-2 leading-snug group-hover:underline">
                    {cert.title}
                  </h3>

                  <p className="text-xs text-gpt-lightMuted dark:text-gpt-darkMuted leading-relaxed">
                    {cert.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-gpt-lightBorder/60 dark:border-gpt-darkBorder/60 flex items-center justify-between text-[11px] font-mono-tech">
                  <div className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-black dark:text-white shrink-0" />
                    <span className="text-[10px] uppercase tracking-wider text-black dark:text-white font-medium">
                      {cert.badge}
                    </span>
                  </div>

                  <span className="text-[10px] uppercase tracking-wider text-gpt-lightMuted dark:text-gpt-darkMuted group-hover:text-black dark:group-hover:text-white flex items-center gap-1 font-semibold">
                    Verify <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </div>
              </TacticalParallaxCard>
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
