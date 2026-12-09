import React from 'react';
import type { Project } from '../types/portfolio';

interface ProjectVisualProps {
  project: Project;
  className?: string;
}

/**
 * Editorial project visual renderer:
 * 1. Real vertical mobile screenshots (3+ screens) -> clean warm-stone 3-phone presentation
 * 2. Uploaded cover artwork / mockup -> crisp borderless image with subtle hover scale
 * 3. No uploaded visual yet -> restrained typographic architectural placeholder
 */
export const ProjectVisual: React.FC<ProjectVisualProps> = ({ project, className = 'aspect-[16/10]' }) => {
  const realScreens = (project.gallery_images || []).filter((u) => !u.includes('promotional_mockup'));
  const isConcept = project.cover_image?.includes('promotional_mockup');

  if (project.cover_image && !isConcept && realScreens.length >= 3) {
    return (
      <div
        className={`relative flex items-end justify-center overflow-hidden bg-midnight px-4 pt-6 sm:px-8 sm:pt-8 ${className}`}
      >
        <span className="absolute right-4 top-4 z-20 border border-hairline bg-obsidian/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory">
          {realScreens.length} App Screens
        </span>

        <div className="relative z-10 flex h-full w-full items-end justify-center gap-3 sm:gap-4">
          <div className="h-[84%] w-[28%] overflow-hidden rounded-t-2xl border border-hairline bg-white shadow-sm transition-transform duration-500 group-hover:-translate-y-1">
            <img
              src={realScreens[1]}
              alt={`${project.title} screen 2`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top"
            />
          </div>

          <div className="z-10 h-[96%] w-[33%] overflow-hidden rounded-t-2xl border border-ivory/25 bg-white shadow-card transition-transform duration-500 group-hover:-translate-y-2">
            <img
              src={realScreens[0]}
              alt={`${project.title} primary screen`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top"
            />
          </div>

          <div className="h-[84%] w-[28%] overflow-hidden rounded-t-2xl border border-hairline bg-white shadow-sm transition-transform duration-500 group-hover:-translate-y-1">
            <img
              src={realScreens[2]}
              alt={`${project.title} screen 3`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    );
  }

  if (project.cover_image) {
    return (
      <div className={`relative overflow-hidden bg-midnight ${className}`}>
        <img
          src={project.cover_image}
          alt={`${project.title} — ${project.subtitle || project.category}`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        {isConcept && (
          <span className="absolute right-4 top-4 border border-white/20 bg-[#171717]/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F5F3EE] backdrop-blur-sm">
            Concept Visual
          </span>
        )}
      </div>
    );
  }

  /* Restrained Editorial Placeholder (no fake screenshots) */
  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden bg-midnight p-6 sm:p-8 ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="editorial-label">{project.category}</span>
        <span className="font-mono text-[11px] text-slateMuted">
          {String(project.order).padStart(2, '0')}
        </span>
      </div>

      <div className="my-auto py-4">
        <p className="font-display text-[clamp(1.6rem,3.2vw,2.6rem)] font-bold leading-tight tracking-[-0.03em] text-ivory/90">
          {project.title}
        </p>
        {project.subtitle && (
          <p className="mt-2 text-sm text-slateMuted">{project.subtitle}</p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-4">
        <span className="font-mono text-[11px] text-slateMuted">
          {project.technologies.slice(0, 4).join(' / ')}
        </span>
        <span className="editorial-label">Case Study</span>
      </div>
    </div>
  );
};
