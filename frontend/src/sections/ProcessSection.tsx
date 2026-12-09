import React from 'react';
import { motion } from 'framer-motion';

const STAGES = [
  {
    num: '01',
    name: 'DISCOVER',
    description: 'Understand requirements, user workflows, constraints, and business objectives before writing a single line of code.',
  },
  {
    num: '02',
    name: 'ARCHITECT',
    description: 'Plan modular application architecture, state flows, REST/Firebase contracts, and responsive UI foundations.',
  },
  {
    num: '03',
    name: 'DEVELOP',
    description: 'Implement clean, readable features, third-party SDK integrations, and smooth mobile interactions iteratively.',
  },
  {
    num: '04',
    name: 'DELIVER',
    description: 'Test across real Android and iOS devices, optimize release builds, publish to stores, and support ongoing stability.',
  },
];

export const ProcessSection: React.FC = () => {
  return (
    <section id="process" className="border-b border-hairline bg-obsidian py-20 sm:py-28 lg:py-32">
      <div className="editorial-container">
        <div className="border-b border-hairline pb-8">
          <p className="editorial-label">DEVELOPMENT PROCESS</p>
          <h2 className="mt-3 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-bold leading-[1.08] tracking-[-0.035em] text-ivory">
            From concept to shipped release.
          </h2>
        </div>

        <div className="grid divide-y divide-hairline border-b border-hairline sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {STAGES.map((stage, idx) => (
            <motion.div
              key={stage.num}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={`py-8 sm:px-6 ${
                idx % 2 === 0 ? 'sm:pl-0 lg:pl-6' : 'sm:border-l sm:border-hairline'
              } ${idx === 0 ? 'lg:pl-0' : 'lg:border-l lg:border-hairline'} ${
                idx < 2 ? 'sm:border-b sm:border-hairline lg:border-b-0' : ''
              }`}
            >
              <span className="font-mono text-xs text-slateMuted">{stage.num}</span>
              <h3 className="mt-4 font-display text-xl font-extrabold tracking-[0.04em] text-ivory">
                {stage.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slateMuted">{stage.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
