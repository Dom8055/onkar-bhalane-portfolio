import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import type { Experience } from '../types/portfolio';

export const ExperienceSection: React.FC<{ experiences: Experience[] }> = ({ experiences }) => {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    experiences.forEach((e, idx) => {
      init[e.id] = idx < 2;
    });
    return init;
  });

  const toggle = (id: string) => setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <section id="experience" className="border-b border-hairline bg-obsidian py-20 sm:py-28 lg:py-32">
      <div className="editorial-container">
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="editorial-label">PROFESSIONAL EXPERIENCE</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.035em] text-ivory">
              Career timeline.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slateMuted sm:text-base">
            Verified employment history spanning cross-platform Flutter development, SDK integrations, and full store delivery cycles.
          </p>
        </div>

        <div className="divide-y divide-hairline border-b border-hairline">
          {experiences.map((exp, idx) => {
            const isOpen = expandedIds[exp.id] ?? true;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.8, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="py-7 sm:py-9"
              >
                <button
                  type="button"
                  onClick={() => toggle(exp.id)}
                  aria-expanded={isOpen}
                  className="relative grid w-full items-start gap-3 pr-11 text-left lg:grid-cols-12 lg:gap-4 lg:pr-0"
                >
                  <div className="lg:col-span-3">
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-ivory">{exp.duration}</p>
                    <p className="mt-1 text-xs text-slateMuted">{exp.location}</p>
                  </div>

                  <div className="lg:col-span-8">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-display text-xl font-bold text-ivory sm:text-2xl">{exp.company}</h3>
                      {exp.is_current && (
                        <span className="rounded-full border border-hairline bg-midnight px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm font-medium text-slateMuted">{exp.role}</p>
                  </div>

                  <div className="absolute right-0 top-0 lg:static lg:col-span-1 lg:flex lg:justify-end">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-hairline text-ivory">
                      {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mt-6 grid lg:grid-cols-12">
                        <div className="hidden lg:col-span-3 lg:block" />
                        <div className="lg:col-span-9">
                          <ul className="space-y-2.5 text-sm leading-relaxed text-slateMuted sm:text-[15px]">
                            {exp.responsibilities.map((item, rIdx) => (
                              <li key={rIdx} className="flex items-start gap-3">
                                <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-ivory" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          {exp.technologies?.length > 0 && (
                            <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.12em] text-slateMuted">
                              {exp.technologies.join(' / ')}
                            </p>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
