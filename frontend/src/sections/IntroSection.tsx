import React from 'react';
import { motion } from 'framer-motion';

const PILLARS = [
  {
    num: '01',
    title: 'Clean architecture',
    detail: 'Modular Flutter codebases structured with clear separation of concerns, GetX state management, and predictable maintainability.',
  },
  {
    num: '02',
    title: 'Reliable integrations',
    detail: 'Production experience connecting mobile apps to REST APIs, Firebase services, payment gateways, real-time video, and verification systems.',
  },
  {
    num: '03',
    title: 'Responsive experiences',
    detail: 'Interfaces engineered to adapt gracefully across Android and iOS screen sizes with smooth 60 FPS interactions and thoughtful polish.',
  },
];

export const IntroSection: React.FC = () => {
  return (
    <section aria-labelledby="intro-heading" className="border-b border-hairline bg-midnight py-20 sm:py-28 lg:py-32">
      <div className="editorial-container">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <p className="editorial-label">A LITTLE ABOUT MY WORK</p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <h2
              id="intro-heading"
              className="font-display text-[clamp(1.85rem,4vw,3.25rem)] font-bold leading-[1.12] tracking-[-0.035em] text-ivory"
            >
              Good software isn&apos;t just about writing code. It&apos;s about solving the right problems.
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-[1.8] text-slateMuted sm:text-lg">
              I develop scalable mobile applications and digital experiences with a focus on performance, usability and maintainable architecture.
            </p>

            {/* Three Editorial Pillars */}
            <div className="mt-12 grid gap-8 border-t border-hairline pt-8 sm:grid-cols-3">
              {PILLARS.map((pillar) => (
                <div key={pillar.num}>
                  <span className="font-mono text-xs text-slateMuted">{pillar.num}</span>
                  <h3 className="mt-2 font-display text-base font-bold text-ivory">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slateMuted">{pillar.detail}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
