import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { ProjectVisual } from './ProjectVisual';
import type { Project } from '../types/portfolio';

interface ProjectGalleryProps {
  project: Project;
}

export const ProjectGallery: React.FC<ProjectGalleryProps> = ({ project }) => {
  const images = Array.from(new Set([project.cover_image, ...(project.gallery_images || [])].filter(Boolean)));
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveIndex(0);
  }, [project.slug]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight' && images.length > 1) setActiveIndex((i) => (i + 1) % images.length);
      if (e.key === 'ArrowLeft' && images.length > 1) setActiveIndex((i) => (i - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen, images.length]);

  if (images.length === 0) {
    return (
      <div className="overflow-hidden border border-hairline">
        <ProjectVisual project={project} className="aspect-[16/9]" />
      </div>
    );
  }

  const activeUrl = images[activeIndex] || images[0];
  const isConcept = activeUrl.includes('promotional_mockup');

  return (
    <div>
      <div className="group relative overflow-hidden border border-hairline bg-midnight">
        <div
          className={`relative w-full overflow-hidden ${
            isConcept
              ? 'aspect-[16/9]'
              : 'flex min-h-[380px] max-h-[600px] items-center justify-center bg-midnight p-6 sm:p-10'
          }`}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={activeUrl}
              src={activeUrl}
              alt={`${project.title} — visual ${activeIndex + 1}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className={
                isConcept
                  ? 'h-full w-full object-cover'
                  : 'max-h-[540px] w-auto rounded-2xl border border-hairline object-contain shadow-card'
              }
            />
          </AnimatePresence>

          <span className="absolute left-4 top-4 border border-hairline bg-obsidian/90 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory">
            {isConcept ? 'Promotional Concept' : `Screen ${activeIndex + 1} / ${images.length}`}
          </span>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Inspect full-size visual"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-obsidian/90 text-ivory transition-colors hover:border-ivory"
          >
            <Expand className="h-4 w-4" />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => setActiveIndex((i) => (i - 1 + images.length) % images.length)}
                aria-label="Previous image"
                className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-hairline bg-obsidian/90 text-ivory transition-colors hover:border-ivory"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((i) => (i + 1) % images.length)}
                aria-label="Next image"
                className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-hairline bg-obsidian/90 text-ivory transition-colors hover:border-ivory"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>
      </div>

      {images.length > 1 && (
        <div className="no-scrollbar mt-4 flex gap-3 overflow-x-auto pb-2">
          {images.map((imgUrl, idx) => (
            <button
              key={imgUrl}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`h-20 w-24 shrink-0 overflow-hidden border transition-opacity ${
                activeIndex === idx ? 'border-ivory opacity-100' : 'border-hairline opacity-60 hover:opacity-100'
              }`}
            >
              <img src={imgUrl} alt={`${project.title} thumbnail ${idx + 1}`} loading="lazy" className="h-full w-full object-cover object-top" />
            </button>
          ))}
        </div>
      )}

      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-[#171717]/90 p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close lightbox"
              className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#171717] text-[#F5F3EE]"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={activeUrl}
              alt={`${project.title} full view`}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-[92vw] rounded-lg object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
