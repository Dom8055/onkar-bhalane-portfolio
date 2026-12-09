import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { ProjectVisual } from '../components/ProjectVisual';
import { portfolioApi } from '../services/api';
import type { Project } from '../types/portfolio';

const FEATURED_PRIORITY = [
  'purti-super-bazar',
  'sacred-vista',
  'purti-delivery-partner',
  'insta-wash-clean',
  'healthcare-appointment-platform',
  'gotmare-matrimonial-rvb-matrimony',
];

const FEATURED_SLUGS = new Set(FEATURED_PRIORITY);

export const ProjectsSection: React.FC<{ projects: Project[] }> = ({ projects }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const cats = Array.from(new Set(projects.map((p) => p.category)));
    return ['All', ...cats];
  }, [projects]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  const featured = useMemo(() => {
    const candidates = filtered.filter((p) => p.is_featured || FEATURED_SLUGS.has(p.slug));
    const sorted = [...candidates].sort((a, b) => {
      const aRank = FEATURED_PRIORITY.indexOf(a.slug);
      const bRank = FEATURED_PRIORITY.indexOf(b.slug);
      if (aRank !== -1 && bRank !== -1) return aRank - bRank;
      if (aRank !== -1) return -1;
      if (bRank !== -1) return 1;
      return a.order - b.order;
    });
    return sorted.slice(0, 6);
  }, [filtered]);
  const featuredIds = new Set(featured.map((p) => p.id));
  const archive = filtered.filter((p) => !featuredIds.has(p.id));

  return (
    <section id="projects" className="border-b border-hairline bg-obsidian py-20 sm:py-28 lg:py-32">
      <div className="editorial-container">
        {/* Editorial Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="editorial-label">SELECTED PROJECTS</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.035em] text-ivory">
              Selected work &amp; shipped products.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slateMuted sm:text-base">
            Production mobile and web applications delivered across e-commerce, travel, on-demand services, healthcare, fintech, and enterprise workflows.
          </p>
        </div>

        {/* Clean Category Filter Bar */}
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

        {/* Alternating Asymmetric Editorial Featured Showcases */}
        <div className="mt-14 space-y-20 sm:space-y-28">
          {featured.map((project, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                className="group grid items-center gap-8 border-b border-hairline pb-16 sm:pb-20 lg:grid-cols-12 lg:gap-14"
              >
                {/* Project Visual (7 cols) */}
                <Link
                  to={`/projects/${project.slug}`}
                  className={`block overflow-hidden border border-hairline bg-midnight lg:col-span-7 ${
                    reversed ? 'lg:order-2' : ''
                  }`}
                >
                  <ProjectVisual project={project} className="aspect-[16/10] w-full" />
                </Link>

                {/* Project Editorial Details (5 cols) */}
                <div className={`lg:col-span-5 ${reversed ? 'lg:order-1' : ''}`}>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-slateMuted">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="h-px w-6 bg-hairline" />
                    <span className="editorial-label">{project.category}</span>
                  </div>

                  <Link to={`/projects/${project.slug}`}>
                    <h3 className="mt-4 font-display text-[clamp(1.65rem,3vw,2.35rem)] font-bold leading-[1.15] tracking-[-0.03em] text-ivory transition-opacity group-hover:opacity-75">
                      {project.title}
                    </h3>
                  </Link>

                  {project.subtitle && (
                    <p className="mt-1.5 text-sm font-medium text-slateMuted">{project.subtitle}</p>
                  )}

                  <p className="mt-4 text-sm leading-[1.75] text-slateMuted sm:text-base">
                    {project.short_description}
                  </p>

                  {project.contribution?.length > 0 && (
                    <ul className="mt-5 space-y-2 border-t border-hairline pt-4 text-xs leading-relaxed text-slateMuted sm:text-sm">
                      {project.contribution.slice(0, 3).map((item, cIdx) => (
                        <li key={cIdx} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ivory" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Technology Indicators */}
                  <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.12em] text-slateMuted">
                    {project.technologies.join(' / ')}
                  </p>

                  {/* Case Study & Live Links */}
                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-ivory px-5 py-2.5 text-xs font-medium text-obsidian transition-opacity hover:opacity-85"
                    >
                      View case study
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>

                    {project.google_play_url && (
                      <a
                        href={project.google_play_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => portfolioApi.trackEvent('store_click', `/projects/${project.slug}`, 'google_play')}
                        className="inline-flex items-center gap-1 text-xs font-medium text-ivory underline decoration-hairline underline-offset-4 transition-colors hover:decoration-ivory"
                      >
                        Google Play
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}

                    {project.app_store_url && (
                      <a
                        href={project.app_store_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => portfolioApi.trackEvent('store_click', `/projects/${project.slug}`, 'app_store')}
                        className="inline-flex items-center gap-1 text-xs font-medium text-ivory underline decoration-hairline underline-offset-4 transition-colors hover:decoration-ivory"
                      >
                        App Store
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Additional Shipped Projects Ledger */}
        {archive.length > 0 && (
          <div className="mt-20">
            <div className="flex items-center justify-between border-b border-hairline pb-4">
              <p className="editorial-label">MORE SHIPPED PROJECTS</p>
              <span className="font-mono text-xs text-slateMuted">
                {String(archive.length).padStart(2, '0')}
              </span>
            </div>

            <div className="divide-y divide-hairline border-b border-hairline">
              {archive.map((project, idx) => (
                <div
                  key={project.id}
                  className="group grid items-center gap-4 py-6 transition-colors hover:bg-midnight/60 sm:px-3 lg:grid-cols-12"
                >
                  <div className="flex items-baseline gap-4 lg:col-span-4">
                    <span className="font-mono text-xs text-slateMuted">
                      {String(featured.length + idx + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <Link
                        to={`/projects/${project.slug}`}
                        className="font-display text-lg font-bold text-ivory group-hover:underline"
                      >
                        {project.title}
                      </Link>
                      <p className="mt-0.5 text-xs text-slateMuted">{project.category}</p>
                    </div>
                  </div>

                  <p className="text-sm text-slateMuted lg:col-span-5">{project.short_description}</p>

                  <div className="flex flex-wrap items-center gap-3 lg:col-span-3 lg:justify-end">
                    <span className="font-mono text-[11px] text-slateMuted">
                      {project.technologies.slice(0, 2).join(' / ')}
                    </span>
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-ivory"
                    >
                      Case study
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
