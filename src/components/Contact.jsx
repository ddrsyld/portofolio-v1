import React, { useState } from 'react';
import { Mail, Phone, Copy, Check, ArrowUpRight } from 'lucide-react';
import { LinkedInIcon, GithubIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';
import TacticalParallaxCard from './TacticalParallaxCard';
import ScrambleText from './ScrambleText';
import { ScrollChoreographyItem } from './ScrollChoreography';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-24 border-b border-gpt-lightBorder dark:border-gpt-darkBorder bg-gpt-lightSurface/40 dark:bg-gpt-darkSurface/30 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <ScrollChoreographyItem direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6 pb-6 border-b border-gpt-lightBorder dark:border-gpt-darkBorder">
            <div>
              <div className="text-[11px] font-mono-tech uppercase tracking-widest text-gpt-lightMuted dark:text-gpt-darkMuted mb-2">
                Chapter VI · Direct Dispatch
              </div>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase tracking-[-0.05em] text-gpt-lightTextHeading dark:text-gpt-darkTextHeading leading-none">
                <ScrambleText text="INITIATE CONTACT." />
              </h2>
            </div>

            <div className="md:text-right">
              <span className="font-mono-tech text-xs uppercase tracking-widest text-gpt-lightMuted dark:text-gpt-darkMuted">
                Communication Channels · Open
              </span>
            </div>
          </div>
        </ScrollChoreographyItem>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <ScrollChoreographyItem direction="left" className="lg:col-span-6 space-y-6">
            <p className="text-base sm:text-lg text-gpt-lightMuted dark:text-gpt-darkMuted leading-relaxed">
              Open to discussing web R&amp;D collaborations, software engineering projects, applied AI/ML systems, and professional opportunities.
            </p>

            <div className="p-6 border border-gpt-lightBorder dark:border-gpt-darkBorder bg-gpt-lightBg dark:bg-gpt-darkBg space-y-3 clip-chamfer-sm">
              <div className="flex items-center justify-between text-xs font-mono-tech">
                <span className="text-gpt-lightMuted dark:text-gpt-darkMuted">Current Role</span>
                <span className="font-bold text-black dark:text-white">R&amp;D Web Dev · GDGoC PENS</span>
              </div>
              <div className="flex items-center justify-between text-xs font-mono-tech">
                <span className="text-gpt-lightMuted dark:text-gpt-darkMuted">Base Coordinates</span>
                <span className="font-bold text-black dark:text-white tabular-nums">7.2797° S, 112.7975° E</span>
              </div>
              <div className="flex items-center justify-between text-xs font-mono-tech">
                <span className="text-gpt-lightMuted dark:text-gpt-darkMuted">Typical Response</span>
                <span className="font-bold text-black dark:text-white">&lt; 24 Hours</span>
              </div>
              <div className="flex items-center justify-between text-xs font-mono-tech">
                <span className="text-gpt-lightMuted dark:text-gpt-darkMuted">Timezone</span>
                <span className="font-bold text-black dark:text-white">Asia/Jakarta (UTC+7)</span>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className={`inline-flex items-center gap-2.5 px-5 py-3 border font-condensed font-bold text-xs uppercase tracking-widest transition-all clip-chamfer-sm whitespace-nowrap ${
                  copied
                    ? 'border-black dark:border-white bg-black text-white dark:bg-white dark:text-black'
                    : 'border-gpt-lightBorder dark:border-gpt-darkBorder bg-gpt-lightBg dark:bg-gpt-darkBg text-black dark:text-white hover:border-black dark:hover:border-white'
                }`}
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Email Copied to Clipboard' : `Copy Email: ${personalInfo.email}`}</span>
              </button>
            </div>
          </ScrollChoreographyItem>

          <div className="lg:col-span-6 space-y-4">
            <ScrollChoreographyItem index={0} direction="right">
              <TacticalParallaxCard
                as="a"
                href={`mailto:${personalInfo.email}`}
                depth={7}
                className="p-5 sm:p-6 bg-gpt-lightBg dark:bg-gpt-darkBg block group"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 border border-gpt-lightBorder dark:border-gpt-darkBorder flex items-center justify-center text-black dark:text-white bg-gpt-lightSurface dark:bg-gpt-darkSurface">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono-tech uppercase tracking-wider text-gpt-lightMuted dark:text-gpt-darkMuted">
                        01 · Direct Email
                      </div>
                      <div className="font-condensed font-bold text-lg uppercase tracking-wide text-gpt-lightTextHeading dark:text-gpt-darkTextHeading group-hover:underline">
                        {personalInfo.email}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-gpt-lightMuted dark:text-gpt-darkMuted group-hover:text-black dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </TacticalParallaxCard>
            </ScrollChoreographyItem>

            <ScrollChoreographyItem index={1} direction="right">
              <TacticalParallaxCard
                as="a"
                href="https://wa.me/6283191647715"
                target="_blank"
                rel="noopener noreferrer"
                depth={7}
                className="p-5 sm:p-6 bg-gpt-lightBg dark:bg-gpt-darkBg block group"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 border border-gpt-lightBorder dark:border-gpt-darkBorder flex items-center justify-center text-black dark:text-white bg-gpt-lightSurface dark:bg-gpt-darkSurface">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono-tech uppercase tracking-wider text-gpt-lightMuted dark:text-gpt-darkMuted">
                        02 · WhatsApp Dispatch
                      </div>
                      <div className="font-condensed font-bold text-lg uppercase tracking-wide text-gpt-lightTextHeading dark:text-gpt-darkTextHeading group-hover:underline">
                        {personalInfo.formattedPhone}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-gpt-lightMuted dark:text-gpt-darkMuted group-hover:text-black dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </TacticalParallaxCard>
            </ScrollChoreographyItem>

            <ScrollChoreographyItem index={2} direction="right">
              <TacticalParallaxCard
                as="a"
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                depth={7}
                className="p-5 sm:p-6 bg-gpt-lightBg dark:bg-gpt-darkBg block group"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 border border-gpt-lightBorder dark:border-gpt-darkBorder flex items-center justify-center text-black dark:text-white bg-gpt-lightSurface dark:bg-gpt-darkSurface">
                      <LinkedInIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono-tech uppercase tracking-wider text-gpt-lightMuted dark:text-gpt-darkMuted">
                        03 · LinkedIn Profile
                      </div>
                      <div className="font-condensed font-bold text-lg uppercase tracking-wide text-gpt-lightTextHeading dark:text-gpt-darkTextHeading group-hover:underline">
                        linkedin.com/in/{personalInfo.linkedinDisplay}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-gpt-lightMuted dark:text-gpt-darkMuted group-hover:text-black dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </TacticalParallaxCard>
            </ScrollChoreographyItem>

            <ScrollChoreographyItem index={3} direction="right">
              <TacticalParallaxCard
                as="a"
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                depth={7}
                className="p-5 sm:p-6 bg-gpt-lightBg dark:bg-gpt-darkBg block group"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 border border-gpt-lightBorder dark:border-gpt-darkBorder flex items-center justify-center text-black dark:text-white bg-gpt-lightSurface dark:bg-gpt-darkSurface">
                      <GithubIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono-tech uppercase tracking-wider text-gpt-lightMuted dark:text-gpt-darkMuted">
                        04 · GitHub Repositories
                      </div>
                      <div className="font-condensed font-bold text-lg uppercase tracking-wide text-gpt-lightTextHeading dark:text-gpt-darkTextHeading group-hover:underline">
                        github.com/{personalInfo.githubDisplay}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-gpt-lightMuted dark:text-gpt-darkMuted group-hover:text-black dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </TacticalParallaxCard>
            </ScrollChoreographyItem>
          </div>
        </div>
      </div>
    </section>
  );
}
