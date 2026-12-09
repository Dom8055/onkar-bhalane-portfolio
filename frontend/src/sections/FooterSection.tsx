import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import type { Profile, WebsiteSettings } from '../types/portfolio';

export const FooterSection: React.FC<{ profile: Profile; settings?: WebsiteSettings }> = ({ profile, settings }) => {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-obsidian py-14 sm:py-16">
      <div className="editorial-container">
        <div className="flex flex-col justify-between gap-8 border-b border-hairline pb-10 sm:flex-row sm:items-end">
          <div>
            <p className="font-display text-3xl font-extrabold tracking-[-0.04em] text-ivory sm:text-5xl">
              ONKAR<span className="text-slateMuted">.</span>
            </p>
            <p className="mt-2 max-w-md text-sm text-slateMuted">
              {settings?.footer_tagline || 'Flutter Developer & Software Engineer — Nagpur, India.'}
            </p>
          </div>

          <button
            type="button"
            onClick={scrollTop}
            aria-label="Back to top"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-hairline px-4 py-2 text-xs font-medium text-ivory transition-colors hover:border-ivory"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slateMuted">
            <a href="#projects" className="hover:text-ivory">Work</a>
            <a href="#expertise" className="hover:text-ivory">Expertise</a>
            <a href="#about" className="hover:text-ivory">About</a>
            <a href="#experience" className="hover:text-ivory">Experience</a>
            <a href="#faq" className="hover:text-ivory">FAQ</a>
            <a href="#contact" className="hover:text-ivory">Contact</a>
            <Link to="/admin" className="hover:text-ivory">Admin</Link>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-slateMuted">
            {profile.social_links?.linkedin && (
              <a href={profile.social_links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ivory">
                LinkedIn
              </a>
            )}
            {profile.social_links?.github && (
              <a href={profile.social_links.github} target="_blank" rel="noopener noreferrer" className="hover:text-ivory">
                GitHub
              </a>
            )}
            <a href={`mailto:${profile.email}`} className="hover:text-ivory">
              Email
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-hairline pt-6 text-xs text-slateMuted sm:flex-row">
          <p>{settings?.copyright_text || '© 2026 Onkar Bhalane. All rights reserved.'}</p>
          <p>{profile.location}</p>
        </div>
      </div>
    </footer>
  );
};
