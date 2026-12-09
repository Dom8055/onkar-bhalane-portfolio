import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import type { Profile } from '../types/portfolio';

interface HeroSectionProps {
  profile: Profile;
  animationsEnabled?: boolean;
  onResumeClick?: () => void;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const HeroSection: React.FC<HeroSectionProps> = ({ profile, animationsEnabled = true }) => {
  const heroPortrait =
    profile.profile_image || '/assets/portraits/portrait_corporate_black_suit_gold_tie.webp';

  const nameParts = (profile.name || 'Onkar Bhalane').trim().split(' ');
  const firstName = nameParts[0] || 'ONKAR';
  const lastName = nameParts.slice(1).join(' ') || 'BHALANE';

  const motionProps = animationsEnabled
    ? {
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
      }
    : { initial: false, animate: { opacity: 1, y: 0 } };

  return (
    <section id="hero" className="border-b border-hairline bg-obsidian pb-16 pt-28 sm:pb-24 sm:pt-32 lg:pt-36">
      <div className="editorial-container">
        {/* Editorial Top Metadata Rule */}
        <motion.div
          {...motionProps}
          transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
          className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-4"
        >
          <span className="editorial-label">PORTFOLIO / 2026</span>
          <span className="editorial-label">NAGPUR, INDIA</span>
        </motion.div>

        {/* Monumental Oversized Display Heading (80–120px on Desktop, fluid clamp on Mobile) */}
        <div className="mt-8 sm:mt-10">
          <div className="overflow-hidden">
            <motion.h1
              initial={animationsEnabled ? { y: '100%', opacity: 0 } : false}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
              className="font-display text-[clamp(2.55rem,10.8vw,7.75rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.045em] text-ivory"
            >
              <span className="block">{firstName}</span>
              <span className="block text-ivory">{lastName}</span>
            </motion.h1>
          </div>
        </div>

        {/* Asymmetric Editorial Composition: Left Narrative + Right Real Portrait */}
        <div className="mt-10 grid items-start gap-10 border-t border-hairline pt-10 sm:mt-14 sm:pt-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column (7 cols) */}
          <motion.div
            {...motionProps}
            transition={{ duration: 0.65, delay: 0.14, ease: EASE_EDITORIAL }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <p className="editorial-label text-ivory">
                Flutter Developer &amp; Software Engineer
              </p>

              <p className="mt-5 font-display text-[clamp(1.65rem,3.3vw,2.65rem)] font-semibold leading-[1.18] tracking-[-0.03em] text-ivory">
                I build digital products that work beautifully, perform reliably and make a difference.
              </p>

              <p className="mt-6 max-w-xl text-base leading-[1.75] text-slateMuted sm:text-[17px]">
                Transforming ideas into reliable, scalable and intuitive digital experiences through thoughtful engineering and modern mobile technologies.
              </p>
            </div>

            {/* Technology Indicators */}
            <div className="mt-9 border-y border-hairline py-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="editorial-label">Core Stack</span>
                <p className="font-mono text-xs tracking-wide text-ivory sm:text-[13px]">
                  Flutter <span className="mx-1.5 text-slateMuted">/</span> Dart{' '}
                  <span className="mx-1.5 text-slateMuted">/</span> Firebase{' '}
                  <span className="mx-1.5 text-slateMuted">/</span> REST APIs
                </p>
              </div>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 rounded-full bg-ivory px-6 py-3.5 text-sm font-medium text-obsidian transition-opacity hover:opacity-85"
              >
                Explore selected work
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full border border-hairline bg-transparent px-6 py-3.5 text-sm font-medium text-ivory transition-colors hover:border-ivory"
              >
                Let&apos;s talk
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>

            {/* Concise Editorial Facts */}
            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-hairline pt-7 sm:grid-cols-3">
              <div>
                <p className="font-display text-2xl font-bold text-ivory sm:text-3xl">4+ yrs</p>
                <p className="mt-1 text-xs text-slateMuted">Total experience (4 yrs 9 mos)</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-ivory sm:text-3xl">3.9 yrs</p>
                <p className="mt-1 text-xs text-slateMuted">Dedicated Flutter engineering</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-display text-2xl font-bold text-ivory sm:text-3xl">10+</p>
                <p className="mt-1 text-xs text-slateMuted">Shipped Android &amp; iOS apps</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column (5 cols): Editorial Portrait */}
          <motion.div
            initial={animationsEnabled ? { opacity: 0, y: 20 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.22, ease: EASE_EDITORIAL }}
            className="lg:col-span-5"
          >
            <div className="mx-auto max-w-md lg:ml-auto lg:mr-0">
              <div className="overflow-hidden border border-hairline bg-midnight">
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={heroPortrait}
                    alt={`${profile.name} — Flutter Developer & Software Engineer`}
                    width={1086}
                    height={1448}
                    fetchPriority="high"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.02]"
                  />
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-slateMuted">
                <span>{profile.name}</span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em]">
                  {profile.location}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
