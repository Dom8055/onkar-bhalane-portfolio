import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink, Github, Globe } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { ProjectGallery } from '../components/ProjectGallery';
import { SEOHead } from '../components/SEOHead';
import { FooterSection } from '../sections/FooterSection';
import { usePortfolio } from '../hooks/usePortfolio';
import { portfolioApi } from '../services/api';
import type { Project } from '../types/portfolio';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data } = usePortfolio();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!slug) return;
    setLoading(true);
    portfolioApi
      .getProjectBySlug(slug)
      .then((p) => {
        setProject(p);
        portfolioApi.trackEvent('project_view', `/projects/${slug}`, p.title);
      })
      .catch(() => setProject(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-obsidian font-mono text-xs uppercase tracking-[0.2em] text-slateMuted">
        Loading case study...
      </div>
    );
  }

  if (!project) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-obsidian px-6 text-center">
        <h1 className="font-display text-3xl font-bold text-ivory">Project Not Found</h1>
        <Link to="/" className="mt-6 rounded-full bg-ivory px-6 py-3 text-xs font-medium text-obsidian">
          Back to Portfolio
        </Link>
      </div>
    );
  }

  const allProjects = data?.projects || [];
  const currentIdx = allProjects.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIdx > 0 ? allProjects[currentIdx - 1] : null;
  const nextProject = currentIdx >= 0 && currentIdx < allProjects.length - 1 ? allProjects[currentIdx + 1] : null;

  return (
    <div className="min-h-screen bg-obsidian text-ivory">
      <SEOHead
        profile={data?.profile}
        settings={data?.settings}
        pageTitle={`${project.title} — Case Study | Onkar Bhalane`}
        pageDescription={project.short_description}
      />
      <Navbar profile={data?.profile} settings={data?.settings} />

      <main className="editorial-container pb-24 pt-28 sm:pt-36">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-xs font-medium text-slateMuted transition-colors hover:text-ivory"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to selected work
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 border-b border-hairline pb-10"
        >
          <p className="editorial-label">{project.industry_badge || project.category}</p>
          <h1 className="mt-3 font-display text-[clamp(2.25rem,5.5vw,4.25rem)] font-extrabold leading-[1.04] tracking-[-0.04em] text-ivory">
            {project.title}
          </h1>
          {project.subtitle && <p className="mt-3 text-lg text-slateMuted">{project.subtitle}</p>}

          <div className="mt-7 flex flex-wrap gap-3">
            {project.google_play_url && (
              <a
                href={project.google_play_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-ivory px-5 py-2.5 text-xs font-medium text-obsidian transition-opacity hover:opacity-85"
              >
                Google Play Store
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            {project.app_store_url && (
              <a
                href={project.app_store_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-hairline px-5 py-2.5 text-xs font-medium text-ivory transition-colors hover:border-ivory"
              >
                Apple App Store
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-hairline px-5 py-2.5 text-xs font-medium text-ivory hover:border-ivory"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
            )}
            {project.live_url && (
              <a
                href={project.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-hairline px-5 py-2.5 text-xs font-medium text-ivory hover:border-ivory"
              >
                <Globe className="h-3.5 w-3.5" />
                Live Website
              </a>
            )}
            {(project.extra_links || []).map((lnk) => (
              <a
                key={lnk.url}
                href={lnk.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-hairline px-5 py-2.5 text-xs font-medium text-ivory hover:border-ivory"
              >
                {lnk.label}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </motion.div>

        <div className="mt-10">
          <ProjectGallery project={project} />
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <div>
              <p className="editorial-label">Overview</p>
              <p className="mt-4 text-base leading-[1.85] text-slateMuted sm:text-lg">
                {project.full_description || project.short_description}
              </p>
            </div>

            {project.contribution?.length > 0 && (
              <div className="border-t border-hairline pt-8">
                <p className="editorial-label">Key Contributions</p>
                <ul className="mt-5 divide-y divide-hairline border-y border-hairline">
                  {project.contribution.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-4 py-4 text-sm leading-relaxed text-ivory sm:text-base">
                      <span className="font-mono text-xs text-slateMuted">{String(idx + 1).padStart(2, '0')}</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="border border-hairline bg-surface p-6">
              <p className="editorial-label">Category</p>
              <p className="mt-2 font-display text-lg font-bold text-ivory">{project.category}</p>

              <div className="mt-6 border-t border-hairline pt-6">
                <p className="editorial-label">Technologies</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-hairline px-3 py-1 font-mono text-[11px] text-ivory"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Prev / Next Project Navigation */}
        <div className="mt-16 grid gap-4 border-t border-hairline pt-8 sm:grid-cols-2">
          {prevProject ? (
            <Link
              to={`/projects/${prevProject.slug}`}
              className="group flex items-center gap-4 border border-hairline bg-surface p-6 transition-colors hover:border-ivory"
            >
              <ArrowLeft className="h-4 w-4 text-slateMuted transition-transform group-hover:-translate-x-1 group-hover:text-ivory" />
              <div>
                <p className="editorial-label">Previous</p>
                <p className="mt-1 font-display text-base font-bold text-ivory">{prevProject.title}</p>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              to={`/projects/${nextProject.slug}`}
              className="group flex items-center justify-end gap-4 border border-hairline bg-surface p-6 text-right transition-colors hover:border-ivory"
            >
              <div>
                <p className="editorial-label">Next</p>
                <p className="mt-1 font-display text-base font-bold text-ivory">{nextProject.title}</p>
              </div>
              <ArrowRight className="h-4 w-4 text-slateMuted transition-transform group-hover:translate-x-1 group-hover:text-ivory" />
            </Link>
          )}
        </div>
      </main>

      {data?.profile && <FooterSection profile={data.profile} settings={data.settings} />}
    </div>
  );
};
