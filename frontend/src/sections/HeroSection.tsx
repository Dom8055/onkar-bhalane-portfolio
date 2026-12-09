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
  'CLEAN, MAINTAINABLE ARCHITECTURE',
  'SMOOTH, INTUITIVE EXPERIENCES',
  'RELIABLE PERFORMANCE ON EVERY DEVICE',
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  profile,
  animationsEnabled = true,
  onResumeClick,
}) => {
  const prefersReduced = useReducedMotion();
  const animate = animationsEnabled && !prefersReduced;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Use tightly trimmed head-and-shoulders cutout (803x742) for default portrait; respect Admin CMS uploads
  const isDefaultPortrait =
    !profile.profile_image ||
    profile.profile_image.includes('portrait_corporate_black_suit_gold_tie') ||
    profile.profile_image.includes('portrait_hero_cutout');
  const heroPortrait = isDefaultPortrait
    ? '/assets/portraits/portrait_hero_bust.webp'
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
      {/* OUTER ROUNDED ORANGE SHELL (~100vh, 10px outer margin, 20px radius, bright warm orange gradient) */}
      <motion.div
        initial={animate ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
        className="mx-auto grid w-full overflow-hidden rounded-[20px] md:min-h-[calc(100svh-20px)] md:grid-cols-[64%_36%] lg:h-[calc(100vh-20px)] lg:min-h-[650px] lg:max-h-[980px] lg:grid-cols-[71%_29%] xl:grid-cols-[74%_26%]"
        style={{
          background:
            'radial-gradient(ellipse 62% 56% at 46% 44%, rgba(255, 206, 134, 0.38) 0%, rgba(242, 140, 40, 0) 68%), linear-gradient(180deg, #F28C28 0%, #ED8A2B 46%, #E77D24 82%, #D47625 100%)',
        }}
      >
        {/* ================================================================
            LEFT HERO PANEL — BRIGHT WARM ORANGE CANVAS (74% Desktop)
            ================================================================ */}
        <div
          className="relative flex flex-col justify-between overflow-hidden md:min-h-full"
          style={{ containerType: 'inline-size' }}
        >
          {/* TOP LEFT: Compact Brand Identity + Mobile Menu Trigger */}
          <div className="relative z-30 flex items-center justify-between px-5 pt-5 sm:px-7 sm:pt-6 lg:px-7 lg:pt-6">
            <Link
              to="/"
              className="group inline-flex items-center gap-2.5 rounded-full pr-2 transition-opacity hover:opacity-90"
            >
              <img
                src={avatarPortrait}
                alt={profile.name}
                width={34}
                height={34}
                className="h-[34px] w-[34px] rounded-full object-cover object-top ring-2 ring-white/85"
              />
              <span className="font-display text-[15px] font-bold tracking-[-0.02em] text-white">
                Onkar
              </span>
            </Link>

            {/* Mobile Top Controls (< md) */}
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
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-black/10 text-white"
              >
                {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Mobile Dropdown Menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.nav
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                aria-label="Mobile Hero Navigation"
                className="relative z-40 mx-5 mt-3 rounded-2xl bg-[#FFFDF9] p-4 shadow-lg md:hidden"
              >
                <div className="flex flex-col divide-y divide-[#EAE0D3]">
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

          {/* OVERSIZED CONDENSED DISPLAY TYPOGRAPHY — "ONKAR"
              Extends cleanly from the left edge across ~92% of the orange panel, behind the portrait */}
          <div
            className="pointer-events-none relative z-10 mt-2 w-full px-3 select-none md:absolute md:inset-x-0 md:top-[7.5%] md:mt-0 md:px-[2.2%] lg:top-[7%]"
            aria-label={firstName}
          >
            <span
              aria-hidden="true"
              className="mb-1 hidden font-mono text-[10px] tracking-[0.06em] text-white/45 md:block"
            >
              &lt;h1&gt;
            </span>

            <h1
              className="block w-full overflow-hidden whitespace-nowrap text-center uppercase text-white md:text-left"
              style={{
                fontFamily: '"Anton", "Impact", "Arial Narrow", sans-serif',
                fontWeight: 400,
                fontSize: 'clamp(6.4rem, 43.5cqw, 34rem)',
                lineHeight: 0.84,
                letterSpacing: '-0.015em',
              }}
            >
              {letters.map((char, idx) => (
                <motion.span
                  key={`${char}-${idx}`}
                  initial={animate ? { y: '106%', opacity: 0 } : false}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.72,
                    delay: 0.07 + idx * 0.05,
                    ease: EASE_EDITORIAL,
                  }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </h1>

            <span
              aria-hidden="true"
              className="mt-1 hidden text-right font-mono text-[10px] tracking-[0.06em] text-white/45 md:block"
            >
              &lt;/h1&gt;
            </span>
          </div>

          {/* DRAMATICALLY ENLARGED BUST PORTRAIT (803x742, head center = 45.0% of image)
              Positioned ~115px right & ~30px higher at 1536px so head sits centre-right and bottom-left CTAs stay completely clear */}
          <div className="pointer-events-none relative z-20 mx-auto -mt-12 flex w-[94%] max-w-[400px] items-end justify-center sm:-mt-16 sm:max-w-[460px] md:absolute md:bottom-[-3%] md:left-[58%] md:mt-0 md:w-[112%] md:max-w-[540px] md:-translate-x-1/2 lg:bottom-[-6.5%] lg:left-[61%] lg:h-[96%] lg:w-auto lg:max-w-none xl:bottom-[-10%] xl:left-[64.5%] xl:h-[104%]">
            <motion.img
              initial={animate ? { y: 36, opacity: 0 } : false}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.25, ease: EASE_EDITORIAL }}
              src={heroPortrait}
              alt={`${profile.name} — Flutter Developer & Software Engineer`}
              width={803}
              height={742}
              fetchPriority="high"
              className="h-auto w-full object-contain object-bottom contrast-[1.03] saturate-[1.04] drop-shadow-[0_18px_36px_rgba(92,42,8,0.18)] lg:h-full lg:w-auto lg:max-w-none"
            />
          </div>

          {/* BOTTOM LEFT: Role Label, White Pill CTA, Secondary Link & Compact Engineering Row */}
          <motion.div
            initial={animate ? { opacity: 0, y: 16 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.44, ease: EASE_EDITORIAL }}
            className="relative z-30 mt-auto border-t border-white/15 bg-[#D47322]/55 px-5 py-5 sm:px-7 md:border-t-0 md:bg-transparent md:px-7 md:pb-6 md:pt-0 lg:px-8 lg:pb-7"
          >
            {/* Role Label with Thin Horizontal Dash */}
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-px w-4 bg-white/85" />
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-white/95 sm:text-[10.5px]">
                FLUTTER DEVELOPER &amp; SOFTWARE ENGINEER
              </p>
            </div>

            {/* Primary White Pill CTA + Secondary Underlined Link */}
            <div className="mt-3 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 rounded-full bg-white py-1.5 pl-5 pr-1.5 text-[13px] font-semibold text-[#1C140E] shadow-[0_10px_24px_-10px_rgba(92,40,8,0.32)] transition-transform duration-200 hover:-translate-y-0.5 sm:text-[13.5px]"
              >
                <span>View my work</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ED8122] text-white transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </a>

              <a
                href="#contact"
                className="border-b border-white/70 pb-0.5 text-[13px] font-medium text-white transition-colors hover:border-white"
              >
                Get in touch
              </a>
            </div>

            {/* Compact Verified Engineering Proof Row (No invented clients or testimonials) */}
            <div className="mt-4 inline-flex items-center gap-3">
              <div className="flex -space-x-2" aria-hidden="true">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border-[1.5px] border-white/85 bg-[#1F150E] font-mono text-[9px] font-bold text-white">
                  FL
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border-[1.5px] border-white/85 bg-[#3B2618] font-mono text-[9px] font-bold text-white">
                  iOS
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border-[1.5px] border-white/85 bg-[#5C3A22] text-white">
                  <Smartphone className="h-3.5 w-3.5" />
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border-[1.5px] border-white/85 bg-[#1B120B] font-mono text-[9px] font-bold text-white">
                  10+
                </span>
              </div>
              <div className="text-[11px] leading-[1.3] text-white/95">
                <p className="font-medium">Shipped 10+ production apps</p>
                <p className="text-[10.5px] text-white/85">
                  Flutter, Dart &amp; Firebase &middot; 4+ yrs exp.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ================================================================
            RIGHT PANEL — FLOATING ROUNDED CREAM SIDEBAR CARD (26% Desktop)
            Stays in front (z-30) with its clean rounded boundary
            ================================================================ */}
        <motion.div
          initial={animate ? { opacity: 0, x: 16 } : false}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.32, ease: EASE_EDITORIAL }}
          className="relative z-30 p-2.5 pt-0 md:p-[10px] md:pl-0"
        >
          <aside
            aria-label="Sidebar navigation and introduction"
            className="flex h-full flex-col justify-between rounded-[16px] bg-[#FFFDF9] p-6 text-[#1A1410] selection:bg-[#F28C28]/20 selection:text-[#17120E] md:p-5 lg:p-6 xl:p-7"
          >
            {/* TOP: Right-Aligned Navigation + Bold Editorial Introduction */}
            <div>
              <nav
                aria-label="Primary Navigation"
                className="hidden items-center justify-end gap-4 md:flex xl:gap-5"
              >
                {HERO_NAV.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="text-[12px] font-medium text-[#2A2018]/90 transition-colors hover:text-[#D9731A] xl:text-[12.5px]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              {/* Editorial Introduction */}
              <div className="md:mt-10 lg:mt-11 xl:mt-12">
                <p className="font-display text-[clamp(1.3rem,1.76vw,1.72rem)] font-bold leading-[1.16] tracking-[-0.032em] text-[#17120E]">
                  Hi, I&apos;m <span className="text-[#D9731A]">Onkar.</span> I build scalable, modern{' '}
                  <span className="text-[#D9731A]">mobile applications</span> for businesses and digital products.
                </p>

                {/* Three Small Uppercase Monospace Capability Statements with Thin Orange Dashes */}
                <ul className="mt-5 space-y-2 select-none">
                  {CAPABILITIES.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-2 bg-transparent font-mono text-[9.5px] leading-[1.4] tracking-[0.1em] text-[#7D6E62] xl:text-[10px]"
                    >
                      <span aria-hidden="true" className="text-[#E67E22]">
                        &mdash;
                      </span>
                      <span className="bg-transparent">{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* LOWER SIDEBAR: RÉSUMÉ CARD + AVAILABILITY FOOTER */}
            <div className="mt-8 md:mt-6">
              <p className="font-mono text-[9.5px] font-medium uppercase tracking-[0.2em] text-[#968679]">
                R&Eacute;SUM&Eacute;
              </p>

              {/* Rounded Light Beige Card */}
              <div className="mt-2 rounded-[16px] border border-[#EDE3D7] bg-[#F6F0E8] p-4">
                <p className="font-display text-[14.5px] font-bold tracking-[-0.02em] text-[#17120E]">
                  {profile.name || 'Onkar Bhalane'}
                </p>
                <p className="mt-0.5 text-[11.5px] text-[#7A6C61]">
                  Flutter Developer &amp; Software Engineer
                </p>

                {/* Full-Width Dark Pill Button with Orange Circular Arrow on Far Right */}
                <a
                  href={resumeHref}
                  onClick={onResumeClick}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-3.5 flex w-full items-center justify-between rounded-full bg-[#1C120B] py-1.5 pl-4 pr-1.5 text-[12px] font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <span>Download CV</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#ED8122] text-white transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              </div>

              <p className="mt-2.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#9A8A7D]">
                VIEW R&Eacute;SUM&Eacute; &middot; GOOGLE DOCS
              </p>

              {/* Thin Horizontal Separator + Availability Footer */}
              <div className="mt-3.5 border-t border-[#ECE2D6] pt-3.5">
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
                  <p className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#7D6C5E]">
                    {isAvailable ? 'AVAILABLE FOR OPPORTUNITIES' : 'CURRENTLY ENGAGED'}
                  </p>
                </div>
                <p className="mt-1 text-[11px] leading-snug text-[#8C7B6E]">
                  Open to interesting projects and engineering opportunities.
                </p>
              </div>
            </div>
          </aside>
        </motion.div>
      </motion.div>
    </section>
  );
};
