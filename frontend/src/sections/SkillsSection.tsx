import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import type { Skill } from '../types/portfolio';

export const SkillsSection: React.FC<{ skills: Skill[] }> = ({ skills }) => {
  const categories = useMemo(() => {
    const ordered: string[] = [];
    for (const s of skills) {
      if (!ordered.includes(s.category)) ordered.push(s.category);
    }
    return ['All', ...ordered];
  }, [skills]);

  const [selectedCategory, setSelectedCategory] = useState('All');

  const grouped = useMemo(() => {
    const filtered = selectedCategory === 'All' ? skills : skills.filter((s) => s.category === selectedCategory);
    const map = new Map<string, Skill[]>();
    for (const s of filtered) {
      if (!map.has(s.category)) map.set(s.category, []);
      map.get(s.category)!.push(s);
    }
    return Array.from(map.entries());
  }, [skills, selectedCategory]);

  return (
    <section id="skills" className="border-b border-hairline bg-midnight py-20 sm:py-28 lg:py-32">
      <div className="editorial-container">
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="editorial-label">TECHNOLOGY STACK</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.035em] text-ivory">
              Tools &amp; technologies I work with.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slateMuted sm:text-base">
            Verified languages, mobile frameworks, state management, backend integrations, and deployment tools used in production.
          </p>
        </div>

        {/* Clean Category Filter Pills */}
        <div className="no-scrollbar mt-7 flex items-center gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-ivory bg-ivory text-obsidian'
                    : 'border-hairline bg-transparent text-slateMuted hover:border-ivory hover:text-ivory'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Editorial Grouped Technology Rows */}
        <div className="mt-8 divide-y divide-hairline border-y border-hairline">
          {grouped.map(([category, items], idx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.75, delay: (idx % 4) * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-4 py-7 lg:grid-cols-12 lg:items-baseline"
            >
              <div className="flex items-baseline gap-3 lg:col-span-4">
                <span className="font-mono text-xs text-slateMuted">{String(idx + 1).padStart(2, '0')}</span>
                <h3 className="font-display text-base font-bold text-ivory sm:text-lg">{category}</h3>
              </div>

              <div className="flex flex-wrap gap-2 lg:col-span-8">
                {items.map((skill) => (
                  <span
                    key={skill.id}
                    className="rounded-full border border-hairline bg-obsidian px-3.5 py-1.5 text-xs font-medium text-ivory transition-colors hover:border-ivory sm:text-[13px]"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
