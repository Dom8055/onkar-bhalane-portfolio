import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Menu, Shield, Smartphone, X } from 'lucide-react';
import type { Profile } from '../types/portfolio';

interface HeroSectionProps {
  profile: Profile;
  animationsEnabled?: boolean;
  onResumeClick?: () => void;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

const RESUME_FALLBACK =
  'https://docs.google.com/document/d/1cBAR_wVhKjz10pbAlkoQP1ecrKS4_wnWjQUrHflze6w/edit?usp=sharing';

const HERO_NAV = [
  { label: 'Work', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#expertise' },
  { label: 'Contact', href: '#contact' },
];

const CAPABILITIES = [
  'Clean, maintainable architecture',
  'Smooth, intuitive experiences',
  'Reliable performance on every device',
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  profile,
  animationsEnabled = true,
  onResumeClick,
}) => {
  const prefersReduced = useReducedMotion();
  const animate = animationsEnabled && !prefersReduced;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Use the transparent cutout for the default studio portrait; respect custom Admin CMS uploads too
  const isDefaultPortrait =
    !profile.profile_image ||
    profile.profile_image.includes('portrait_corporate_black_suit_gold_tie');
  const heroPortrait = isDefaultPortrait
    ? '/assets/portraits/portrait_hero_cutout.webp'
    : profile.profile_image;

  const avatarPortrait =
    profile.secondary_portrait ||
    '/assets/portraits/portrait_editorial_seated_black_suit.webp';

  const firstName = ((profile.name || 'Onkar Bhalane').trim().split(' ')[0] || 'ONKAR').toUpperCase();
  const letters = firstName.split('');
  const resumeHref = profile.resume_url || RESUME_FALLBACK;
  const isAvailable = profile.is_available ?? true;

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="w-full bg-[#F5F3EE] p-[10px]"
    >
      {/* OUTER SPLIT-SCREEN HERO CONTAINER (~100vh with 10px margin & 20px radius) */}
      <motion.div
        initial={animate ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
        className="mx-auto grid w-full overflow-hidden rounded-[20px] shadow-[0_24px_60px_-32px_rgba(45,24,10,0.22)] md:min-h-[calc(100svh-20px)] md:grid-cols-[64%_36%] lg:h-[calc(100vh-20px)] lg:min-h-[670px] lg:max-h-[1040px] lg:grid-cols-[70%_30%] xl:grid-cols-[74%_26%]"
      >
        {/* ================================================================
            LEFT HERO PANEL — WARM ORANGE GRADIENT (74% Desktop / 64% Tablet)
            ================================================================ */}
        <div
          className="relative flex flex-col justify-between overflow-hidden md:min-h-full"
          style={{
            containerType: 'inline-size',
            background:
              'radial-gradient(ellipse 68% 60% at 58% 40%, rgba(255, 190, 108, 0.34) 0%, rgba(242, 140, 40, 0) 68%), linear-gradient(155deg, #F28C28 0%, #E67E22 52%, #A85B23 100%)',
          }}
        >
          {/* TOP BAR: Compact Brand Identity + Mobile Menu Trigger */}
          <div className="relative z-30 flex items-center justify-between px-5 pt-5 sm:px-7 sm:pt-7 lg:px-8 lg:pt-7">
            <Link
              to="/"
              className="group inline-flex items-center gap-2.5 rounded-full pr-2 transition-opacity hover:opacity-90"
            >
              <img
                src={avatarPortrait}
                alt={profile.name}
                width={36}
                height={36}
                className="h-9 w-9 rounded-full object-cover object-top ring-1 ring-white/40"
              />
              <span className="font-display text-[17px] font-bold tracking-[-0.025em] text-white">
                Onkar<span className="text-white/75">.</span>
              </span>
            </Link>

            {/* Compact Mobile Top Navigation Controls (< md) */}
            <div className="flex items-center gap-2 md:hidden">
              <a
                href="#contact"
                className="rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1C140E]"
              >
                Get in touch
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-expanded={mobileMenuOpen}
                aria-label="Toggle navigation menu"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/35 bg-black/15 text-white"
              >
                {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Mobile Dropdown Menu inside Hero */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.nav
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                aria-label="Mobile Hero Navigation"
                className="relative z-40 mx-5 mt-3 rounded-2xl bg-[#FFF9F3] p-4 shadow-lg md:hidden"
              >
                <div className="flex flex-col divide-y divide-[#E6D9CB]">
                  {HERO_NAV.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-2.5 font-display text-sm font-semibold text-[#1C140E] hover:text-[#E67E22]"
                    >
                      {item.label}
                    </a>
                  ))}
                  <Link
                    to="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="inline-flex items-center gap-1.5 pt-2.5 text-xs font-medium text-[#7A6B5F]"
                  >
                    <Shield className="h-3.5 w-3.5" />
                    Admin CMS
                  </Link>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>

          {/* OVERSIZED DISPLAY TYPOGRAPHY — "ONKAR" (Layered Behind Portrait) */}
          <div
            className="pointer-events-none relative z-10 mt-5 w-full px-3 select-none md:absolute md:inset-x-0 md:top-[10%] md:mt-0 md:px-5 lg:top-[9%] lg:px-6"
            aria-label={firstName}
          >
            <h1
              className="block w-full overflow-hidden whitespace-nowrap py-[0.04em] text-center font-display font-extrabold uppercase leading-[0.82] tracking-[-0.055em] text-white"
              style={{
                fontSize: 'clamp(4.4rem, 25.4cqw, 18.5rem)',
              }}
            >
              {letters.map((char, idx) => (
                <motion.span
                  key={`${char}-${idx}`}
                  initial={animate ? { y: '108%', opacity: 0 } : false}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.72,
                    delay: 0.08 + idx * 0.055,
                    ease: EASE_EDITORIAL,
                  }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </h1>
          </div>

          {/* DOMINANT PORTRAIT CUTOUT — Overlapping "ONKAR" & Anchored Flush to Bottom Edge */}
          <motion.div
            initial={animate ? { y: 40, opacity: 0 } : false}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.28, ease: EASE_EDITORIAL }}
            className="pointer-events-none relative z-20 mx-auto -mt-10 flex h-[340px] w-full items-end justify-center overflow-hidden sm:-mt-14 sm:h-[420px] md:absolute md:bottom-0 md:left-[55%] md:mt-0 md:h-[78%] md:w-auto md:-translate-x-1/2 md:overflow-visible lg:left-[57%] lg:h-[83%] xl:left-[56%] xl:h-[85%]"
          >
            <img
              src={heroPortrait}
              alt={`${profile.name} — Flutter Developer & Software Engineer`}
              width={876}
              height={1270}
              fetchPriority="high"
              className="h-full w-auto max-w-none object-contain object-bottom contrast-[1.03] saturate-[1.03] drop-shadow-[0_22px_40px_rgba(64,26,4,0.34)]"
            />
          </motion.div>

          {/* Subtle bottom warm vignette grounding the portrait edge and guaranteeing white CTA legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[25] hidden h-[32%] md:block"
            style={{
              background:
                'linear-gradient(to top, rgba(64, 26, 6, 0.56) 0%, rgba(112, 48, 12, 0.22) 48%, rgba(168, 91, 35, 0) 100%)',
            }}
          />

          {/* BOTTOM LEFT: Role Label, Primary & Secondary CTAs, Compact Verified Proof */}
          <motion.div
            initial={animate ? { opacity: 0, y: 18 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.48, ease: EASE_EDITORIAL }}
            className="relative z-30 mt-auto border-t border-white/15 bg-[#8E4315]/55 px-5 py-6 sm:px-7 md:border-t-0 md:bg-transparent md:px-7 md:pb-7 md:pt-3 lg:px-8 lg:pb-8"
          >
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-white/95 sm:text-[11px]">
              FLUTTER DEVELOPER &amp; SOFTWARE ENGINEER
            </p>

            {/* Primary Pill CTA + Secondary Underlined CTA */}
            <div className="mt-3.5 flex flex-wrap items-center gap-4 sm:gap-5">
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 rounded-full bg-white py-1.5 pl-5 pr-1.5 text-[13px] font-semibold text-[#1C140E] shadow-[0_10px_28px_-10px_rgba(60,24,5,0.45)] transition-transform duration-200 hover:-translate-y-0.5 sm:text-sm"
              >
                <span>View my work</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E67E22] text-white transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </a>

              <a
                href="#contact"
                className="text-[13px] font-medium text-white underline decoration-white/60 underline-offset-[5px] transition-colors hover:decoration-white sm:text-sm"
              >
                Get in touch
              </a>
            </div>

            {/* Compact Verified Engineering Proof (No fabricated client avatars or ratings) */}
            <div className="mt-5 inline-flex items-center gap-3 border-t border-white/25 pt-3.5">
              <div className="flex -space-x-2" aria-hidden="true">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/45 bg-[#1C140E]/80 font-mono text-[9px] font-bold text-white">
                  FL
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/45 bg-[#2D1F16]/85 font-mono text-[9px] font-bold text-white">
                  iOS
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/45 bg-[#462B19]/85 text-white">
                  <Smartphone className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="text-[11px] leading-tight text-white/95">
                <p className="font-semibold">10+ Production Apps Shipped</p>
                <p className="mt-0.5 text-[10.5px] text-white/80">
                  Flutter &middot; Dart &middot; Firebase &middot; 4+ Years Exp.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ================================================================
            RIGHT PANEL — WARM CREAM EDITORIAL SIDEBAR (26% Desktop)
            ================================================================ */}
        <motion.aside
          initial={animate ? { opacity: 0, x: 18 } : false}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.34, ease: EASE_EDITORIAL }}
          aria-label="Sidebar navigation and introduction"
          className="flex flex-col justify-between bg-[#FFF9F3] p-6 text-[#1C140E] md:p-5 lg:p-6 xl:p-7 2xl:p-8"
        >
          {/* TOP NAVIGATION (Desktop & Tablet) */}
          <div>
            <nav
              aria-label="Primary Navigation"
              className="hidden items-center justify-between gap-2 md:flex"
            >
              {HERO_NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-[12px] font-medium text-[#2C2119]/80 transition-colors hover:text-[#E67E22] xl:text-[13px]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* EDITORIAL INTRODUCTION */}
            <div className="md:mt-10 lg:mt-12 xl:mt-14">
              <p className="font-display text-[clamp(1.25rem,1.65vw,1.62rem)] font-bold leading-[1.24] tracking-[-0.03em] text-[#1A1410]">
                Hi, I&apos;m <span className="text-[#E67E22]">Onkar</span>. I build scalable, modern{' '}
                <span className="text-[#E67E22]">mobile applications</span> for businesses and digital products.
              </p>

              {/* Three Compact Capability Statements */}
              <ul className="mt-5 space-y-2 text-[13px] leading-[1.45] text-[#6E6055]">
                {CAPABILITIES.map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <span aria-hidden="true" className="text-[#A89688]">
                      &mdash;
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* LOWER SIDEBAR: RÉSUMÉ CARD + AVAILABILITY */}
          <div className="mt-8 space-y-5 md:mt-6">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A796B]">
                R&Eacute;SUM&Eacute;
              </p>

              <div className="mt-2.5 rounded-2xl border border-[#E9DDD0] bg-[#F4ECE2] p-4 xl:p-5">
                <p className="font-display text-[15px] font-bold tracking-[-0.02em] text-[#1A1410]">
                  {profile.name || 'Onkar Bhalane'}
                </p>
                <p className="mt-0.5 text-xs text-[#6E6055]">
                  Flutter Developer &amp; Software Engineer
                </p>

                <a
                  href={resumeHref}
                  onClick={onResumeClick}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-4 inline-flex items-center gap-2.5 rounded-full bg-[#1C140E] py-1.5 pl-4 pr-1.5 text-xs font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <span>Download CV</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E67E22] text-white transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              </div>
            </div>

            {/* BOTTOM AVAILABILITY STATUS */}
            <div className="border-t border-[#E8DCD0] pt-4">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2 shrink-0">
                  {isAvailable && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                  )}
                  <span
                    className={`relative inline-flex h-2 w-2 rounded-full ${
                      isAvailable ? 'bg-emerald-600' : 'bg-amber-500'
                    }`}
                  />
                </span>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1A1410]">
                  {isAvailable ? 'AVAILABLE FOR OPPORTUNITIES' : 'CURRENTLY ENGAGED'}
                </p>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#7A6B5F]">
                Open to interesting projects and engineering opportunities.
              </p>
            </div>
          </div>
        </motion.aside>
      </motion.div>
    </section>
  );
};
