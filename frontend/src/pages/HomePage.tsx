import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { CinematicLoader } from '../components/CinematicLoader';
import { Navbar } from '../components/Navbar';
import { SEOHead } from '../components/SEOHead';
import { usePortfolio } from '../hooks/usePortfolio';
import { AboutSection } from '../sections/AboutSection';
import { ContactSection } from '../sections/ContactSection';
import { ExperienceSection } from '../sections/ExperienceSection';
import { ExpertiseSection } from '../sections/ExpertiseSection';
import { FaqSection } from '../sections/FaqSection';
import { FooterSection } from '../sections/FooterSection';
import { HeroSection } from '../sections/HeroSection';
import { IntroSection } from '../sections/IntroSection';
import { ProcessSection } from '../sections/ProcessSection';
import { ProjectsSection } from '../sections/ProjectsSection';
import { SkillsSection } from '../sections/SkillsSection';
import { portfolioApi } from '../services/api';

gsap.registerPlugin(ScrollTrigger);

export const HomePage: React.FC = () => {
  const { data, loading, error, reload } = usePortfolio();
  const [loaderDone, setLoaderDone] = useState(() => sessionStorage.getItem('ob_intro_seen') === '1');

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    if (reduced || isMobile || data?.settings?.animations_enabled === false) return;

    const lenis = new Lenis({
      duration: 1.55,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 0.88,
      smoothWheel: true,
    });
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, [data?.settings?.animations_enabled]);

  useEffect(() => {
    if (data && data.settings?.analytics_enabled !== false) {
      portfolioApi.trackEvent('page_view', '/');
    }
  }, [data]);

  const handleLoaderComplete = () => {
    sessionStorage.setItem('ob_intro_seen', '1');
    setLoaderDone(true);
  };

  if (error) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-obsidian px-6 text-center">
        <AlertTriangle className="h-10 w-10 text-ivory" />
        <h1 className="mt-4 font-display text-2xl font-bold text-ivory">Unable to load portfolio data</h1>
        <p className="mt-2 max-w-md text-sm text-slateMuted">{error}</p>
        <button
          onClick={reload}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-ivory px-6 py-2.5 text-xs font-medium text-obsidian"
        >
          <RefreshCw className="h-4 w-4" />
          Retry
        </button>
      </div>
    );
  }

  if (loading || !data) {
    return <CinematicLoader onComplete={handleLoaderComplete} />;
  }

  if (data.settings?.maintenance_mode) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-obsidian px-6 text-center">
        <p className="font-display text-2xl font-extrabold text-ivory">ONKAR.</p>
        <h1 className="mt-5 font-display text-3xl font-bold text-ivory">Scheduled Maintenance</h1>
        <p className="mt-3 max-w-md text-sm text-slateMuted">{data.settings.maintenance_message}</p>
      </div>
    );
  }

  const isSectionVisible = (key: string) => {
    const found = (data.settings?.sections || []).find((s) => s.key === key);
    return found ? found.is_visible : true;
  };

  const trackResume = () => portfolioApi.trackEvent('resume_download', '/');

  return (
    <div className="min-h-screen bg-obsidian text-ivory">
      <SEOHead profile={data.profile} settings={data.settings} />
      {!loaderDone && <CinematicLoader onComplete={handleLoaderComplete} />}

      {/* 01. NAVIGATION */}
      <Navbar profile={data.profile} settings={data.settings} onResumeClick={trackResume} />

      <main>
        {/* 02. HERO */}
        {isSectionVisible('hero') && (
          <HeroSection
            profile={data.profile}
            animationsEnabled={data.settings?.animations_enabled !== false}
            onResumeClick={trackResume}
          />
        )}

        {/* 03. PROFESSIONAL INTRODUCTION */}
        <IntroSection />

        {/* 04. SELECTED PROJECTS */}
        {isSectionVisible('projects') && <ProjectsSection projects={data.projects} />}

        {/* 05. EXPERTISE */}
        <ExpertiseSection />

        {/* 06. DEVELOPMENT PROCESS */}
        <ProcessSection />

        {/* 07. ABOUT ME */}
        {isSectionVisible('about') && (
          <AboutSection profile={data.profile} onResumeClick={trackResume} />
        )}

        {/* 08. PROFESSIONAL EXPERIENCE */}
        {isSectionVisible('experience') && <ExperienceSection experiences={data.experiences} />}

        {/* 09. TECHNOLOGY STACK */}
        {isSectionVisible('skills') && <SkillsSection skills={data.skills} />}

        {/* 10. TESTIMONIALS — intentionally omitted until genuine client testimonials are added */}

        {/* 11. FAQ */}
        <FaqSection />

        {/* 12. CONTACT */}
        {isSectionVisible('contact') && <ContactSection profile={data.profile} />}
      </main>

      {/* 13. FOOTER */}
      <FooterSection profile={data.profile} settings={data.settings} />
    </div>
  );
};
