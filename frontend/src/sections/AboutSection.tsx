import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Download } from 'lucide-react';
import type { Profile } from '../types/portfolio';

const RESUME_FALLBACK =
  'https://docs.google.com/document/d/1cBAR_wVhKjz10pbAlkoQP1ecrKS4_wnWjQUrHflze6w/edit?usp=sharing';

export const AboutSection: React.FC<{ profile: Profile; onResumeClick?: () => void }> = ({
  profile,
  onResumeClick,
}) => {
  const portraits = [
    {
      src: profile.about_image || '/assets/portraits/portrait_cinematic_black_turtleneck.webp',
      caption: 'Studio Portrait',
    },
    {
      src: profile.secondary_portrait || '/assets/portraits/portrait_editorial_seated_black_suit.webp',
      caption: 'Editorial Portrait',
    },
  ].filter((p) => Boolean(p.src));

  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section id="about" className="border-b border-hairline bg-midnight py-20 sm:py-28 lg:py-32">
      <div className="editorial-container">
        <div className="border-b border-hairline pb-8">
          <p className="editorial-label">ABOUT ME</p>
          <h2 className="mt-3 font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.035em] text-ivory">
            Engineering with clarity &amp; ownership.
          </h2>
        </div>

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Portrait Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            {portraits.length > 0 && (
              <div>
                <div className="overflow-hidden border border-hairline bg-obsidian">
                  <div className="aspect-[4/5] w-full overflow-hidden">
                    <img
                      src={portraits[activeIdx].src}
                      alt={`${profile.name} — ${portraits[activeIdx].caption}`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
                    />
                  </div>
                </div>

                {portraits.length > 1 && (
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs text-slateMuted">{portraits[activeIdx].caption}</span>
                    <div className="flex gap-2">
                      {portraits.map((p, idx) => (
                        <button
                          key={p.src}
                          type="button"
                          onClick={() => setActiveIdx(idx)}
                          aria-label={`View ${p.caption}`}
                          className={`h-1.5 transition-all ${
                            activeIdx === idx ? 'w-7 bg-ivory' : 'w-3 bg-hairline hover:bg-slateMuted'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </motion.div>

          {/* Right Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.95, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-display text-xl font-semibold leading-snug text-ivory sm:text-2xl">
              {profile.subtitle}
            </p>

            <div className="mt-6 space-y-5 text-base leading-[1.82] text-slateMuted">
              {(profile.about_paragraphs || []).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {/* Philosophy & Approach */}
            <div className="mt-10 grid gap-6 border-y border-hairline py-7 sm:grid-cols-2">
              <div>
                <p className="editorial-label">Engineering Approach</p>
                <p className="mt-2.5 text-sm leading-relaxed text-slateMuted">
                  Write maintainable Flutter code with predictable state flows, pragmatic architecture, and clear communication with backend and product teams.
                </p>
              </div>
              <div>
                <p className="editorial-label">Ownership</p>
                <p className="mt-2.5 text-sm leading-relaxed text-slateMuted">
                  Comfortable taking products from initial requirement discussions and UI implementation all the way to Google Play Store and App Store Connect releases.
                </p>
              </div>
            </div>

            {/* Download Resume CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={profile.resume_url || RESUME_FALLBACK}
                onClick={onResumeClick}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-ivory px-6 py-3.5 text-sm font-medium text-obsidian transition-opacity hover:opacity-85"
              >
                <Download className="h-4 w-4" />
                Download résumé
              </a>
              <a
                href="#experience"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ivory underline decoration-hairline underline-offset-4 hover:decoration-ivory"
              >
                View career timeline
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
