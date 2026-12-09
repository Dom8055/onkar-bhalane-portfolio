import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, Menu, Shield, Smartphone, X } from 'lucide-react';
import type { Profile } from '../types/portfolio';

interface HeroSectionProps {
  profile: Profile;
  animationsEnabled?: boolean;
  onResumeClick?: () => void;
}

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

const MOUSE_SPRING = {
  stiffness: 42,
  damping: 22,
  mass: 1.15,
};

const SCROLL_SPRING = {
  stiffness: 52,
  damping: 24,
  mass: 0.95,
};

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

type ViewportTier = 'desktop' | 'tablet' | 'mobile';

export const HeroSection: React.FC<HeroSectionProps> = ({
  profile,
  animationsEnabled = true,
  onResumeClick,
}) => {
  const prefersReduced = useReducedMotion();
  const animate = animationsEnabled && !prefersReduced;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const intensityRef = useRef(1);

  // Normalized cursor coordinates (-1..1) pre-scaled by device tier — zero React re-renders
  const rawPointerX = useMotionValue(0);
  const rawPointerY = useMotionValue(0);
  const scrollPortraitMax = useMotionValue(34);
  const scrollTextMax = useMotionValue(12);

  const smoothX = useSpring(rawPointerX, MOUSE_SPRING);
  const smoothY = useSpring(rawPointerY, MOUSE_SPRING);

  // Sync device tier & fine-pointer capability into refs/MotionValues (clean cleanup, no re-renders)
  useEffect(() => {
    const updateTier = () => {
      const finePointer = window.matchMedia('(pointer: fine)').matches;
      const w = window.innerWidth;
      const nextTier: ViewportTier = !finePointer || w < 768 ? 'mobile' : w < 1024 ? 'tablet' : 'desktop';

      const nextMouseIntensity = !animate || nextTier === 'mobile' ? 0 : nextTier === 'desktop' ? 1 : 0.42;
      intensityRef.current = nextMouseIntensity;

      if (nextMouseIntensity === 0) {
        rawPointerX.set(0);
        rawPointerY.set(0);
      }

      scrollPortraitMax.set(!animate ? 0 : nextTier === 'desktop' ? 34 : nextTier === 'tablet' ? 22 : 12);
      scrollTextMax.set(!animate ? 0 : nextTier === 'desktop' ? 12 : nextTier === 'tablet' ? 6 : 0);
    };

    updateTier();
    window.addEventListener('resize', updateTier, { passive: true });
    return () => window.removeEventListener('resize', updateTier);
  }, [animate, rawPointerX, rawPointerY, scrollPortraitMax, scrollTextMax]);

  // LAYER 3 — Illustrated Portrait parallax (±16px X opposite, ±10px Y opposite, restrained 3D depth)
  const portraitMouseX = useTransform(smoothX, [-1, 1], [16, -16]);
  const portraitMouseY = useTransform(smoothY, [-1, 1], [10, -10]);
  const portraitRotateY = useTransform(smoothX, [-1, 1], [-1.8, 1.8]);
  const portraitRotateX = useTransform(smoothY, [-1, 1], [1.2, -1.2]);

  // LAYER 2 — Oversized ONKAR typography parallax (~25% of portrait motion for subtle depth separation)
  const textMouseX = useTransform(smoothX, [-1, 1], [4, -4]);
  const textMouseY = useTransform(smoothY, [-1, 1], [2.5, -2.5]);

  // Restrained scroll parallax smoothed with a soft spring for liquid-silk depth
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const smoothScrollProgress = useSpring(scrollYProgress, SCROLL_SPRING);

  const portraitY = useTransform(
    [portraitMouseY, smoothScrollProgress, scrollPortraitMax],
    ([my, progress, max]: number[]) => my + progress * max,
  );
  const textY = useTransform(
    [textMouseY, smoothScrollProgress, scrollTextMax],
    ([my, progress, max]: number[]) => my + progress * max,
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const mult = intensityRef.current;
      if (mult === 0 || e.pointerType !== 'mouse') return;
      const rect = e.currentTarget.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
      rawPointerX.set(nx * mult);
      rawPointerY.set(ny * mult);
    },
    [rawPointerX, rawPointerY],
  );

  const handlePointerLeave = useCallback(() => {
    rawPointerX.set(0);
    rawPointerY.set(0);
  }, [rawPointerX, rawPointerY]);

  // Use the approved custom illustrated Onkar portrait (984x954 transparent WebP); respect custom Admin uploads
  const isDefaultPortrait =
    !profile.profile_image ||
    profile.profile_image.includes('portrait_corporate_black_suit_gold_tie') ||
    profile.profile_image.includes('portrait_hero_cutout') ||
    profile.profile_image.includes('portrait_hero_bust');
  const heroPortrait = isDefaultPortrait
    ? '/assets/portraits/portrait_onkar_illustrated.webp'
    : profile.profile_image;

  const avatarPortrait = '/assets/portraits/portrait_onkar_illustrated.webp';

  const firstName = ((profile.name || 'Onkar Bhalane').trim().split(' ')[0] || 'ONKAR').toUpperCase();
  const resumeHref = profile.resume_url || RESUME_FALLBACK;
  const isAvailable = profile.is_available ?? true;

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Introduction"
      className="w-full bg-[#F5F3EE] p-[10px]"
    >
      {/* LAYER 1: OUTER ROUNDED ORANGE SHELL (~100vh, 10px outer margin, 20px radius, 1.15s smooth reveal) */}
      <motion.div
        initial={animate ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.15, ease: EASE_EDITORIAL }}
        className="mx-auto grid w-full overflow-hidden rounded-[20px] md:min-h-[calc(100svh-20px)] md:grid-cols-[64%_36%] lg:h-[calc(100vh-20px)] lg:min-h-[650px] lg:max-h-[980px] lg:grid-cols-[71%_29%] xl:grid-cols-[74%_26%]"
        style={{
          background:
            'radial-gradient(ellipse 62% 56% at 46% 44%, rgba(255, 206, 134, 0.36) 0%, rgba(240, 139, 45, 0) 68%), linear-gradient(180deg, #F08B2D 0%, #E98327 54%, #C87931 100%)',
        }}
      >
        {/* ================================================================
            LEFT HERO PANEL — INTERACTIVE MULTI-LAYER STAGE (74% Desktop)
            ================================================================ */}
        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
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
                className="h-[34px] w-[34px] rounded-full bg-[#E98327] object-cover object-top ring-2 ring-white/85"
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
                className="relative z-40 mx-5 mt-3 rounded-2xl bg-[#FFF9F3] p-4 shadow-lg md:hidden"
              >
                <div className="flex flex-col divide-y divide-[#EAE0D3]">
                  {HERO_NAV.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-2.5 font-display text-sm font-semibold text-[#1C140E] hover:text-[#E98327]"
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

          {/* LAYER 2 — OVERSIZED "ONKAR" TYPOGRAPHY (0.9s clip-path mask entrance + subtle depth parallax) */}
          <div
            className="pointer-events-none relative z-10 mt-2 w-full px-3 select-none md:absolute md:inset-x-0 md:top-[7.5%] md:mt-0 md:px-[2.2%] lg:top-[7%]"
            aria-label={firstName}
          >
            <motion.div
              style={animate ? { x: textMouseX, y: textY } : undefined}
              className="will-change-transform"
            >
              <span
                aria-hidden="true"
                className="mb-1 hidden font-mono text-[10px] tracking-[0.06em] text-white/45 md:block"
              >
                &lt;h1&gt;
              </span>

              <motion.h1
                initial={
                  animate
                    ? { clipPath: 'inset(100% 0% 0% 0%)', y: 22, opacity: 0.15 }
                    : false
                }
                animate={{ clipPath: 'inset(0% 0% 0% 0%)', y: 0, opacity: 1 }}
                transition={{ duration: 1.35, delay: 0.22, ease: EASE_EDITORIAL }}
                className="block w-full whitespace-nowrap text-center uppercase text-white md:text-left"
                style={{
                  fontFamily: '"Anton", "Impact", "Arial Narrow", sans-serif',
                  fontWeight: 400,
                  fontSize: 'clamp(6.4rem, 43.5cqw, 34rem)',
                  lineHeight: 0.84,
                  letterSpacing: '-0.015em',
                }}
              >
                {firstName}
              </motion.h1>

              <span
                aria-hidden="true"
                className="mt-1 hidden text-right font-mono text-[10px] tracking-[0.06em] text-white/45 md:block"
              >
                &lt;/h1&gt;
              </span>
            </motion.div>
          </div>

          {/* LAYER 3 — APPROVED ILLUSTRATED ONKAR PORTRAIT (984x954 transparent WebP, head center = 52.2%)
              Outer static <div> owns left + -translate-x-1/2 & perspective (immune to motion transform overwrite);
              Middle <motion.div> owns mouse/scroll/3D depth parallax;
              Inner <motion.img> owns 1.0s entrance with zero artificial filters or shadows */}
          <div
            className="pointer-events-none relative z-20 mx-auto -mt-10 flex w-[92%] max-w-[380px] items-end justify-center sm:-mt-14 sm:max-w-[440px] md:absolute md:bottom-[-3%] md:left-[54%] md:mt-0 md:w-[104%] md:max-w-[500px] md:-translate-x-1/2 lg:bottom-[-4%] lg:left-[56%] lg:h-[90%] lg:w-auto lg:max-w-none xl:bottom-[-5%] xl:left-[57.5%] xl:h-[96%]"
            style={{ perspective: '1100px' }}
          >
            <motion.div
              style={
                animate
                  ? {
                      x: portraitMouseX,
                      y: portraitY,
                      rotateX: portraitRotateX,
                      rotateY: portraitRotateY,
                      transformStyle: 'preserve-3d',
                    }
                  : undefined
              }
              className="flex h-full w-full items-end justify-center will-change-transform lg:w-auto"
            >
              <motion.img
                initial={animate ? { opacity: 0, y: 36, scale: 0.965 } : false}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1.55, delay: 0.42, ease: EASE_EDITORIAL }}
                src={heroPortrait}
                alt={`${profile.name} — Flutter Developer | Mobile Application Engineer`}
                width={984}
                height={954}
                fetchPriority="high"
                className="h-auto w-full object-contain object-bottom lg:h-full lg:w-auto lg:max-w-none"
              />
            </motion.div>
          </div>

          {/* BOTTOM LEFT: Role Label, White Pill CTA, Secondary Link & Verified Proof (Reveals Last, Stable) */}
          <motion.div
            initial={animate ? { opacity: 0, y: 18 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.05, delay: 0.85, ease: EASE_EDITORIAL }}
            className="relative z-30 mt-auto border-t border-white/15 bg-[#C87931]/55 px-5 py-5 sm:px-7 md:border-t-0 md:bg-transparent md:px-7 md:pb-6 md:pt-0 lg:px-8 lg:pb-7"
          >
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-px w-4 bg-white/85" />
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-white/95 sm:text-[10.5px]">
                FLUTTER DEVELOPER | MOBILE APPLICATION ENGINEER
              </p>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 rounded-full bg-white py-1.5 pl-5 pr-1.5 text-[13px] font-semibold text-[#1C140E] shadow-[0_10px_24px_-10px_rgba(92,40,8,0.32)] transition-transform duration-500 ease-out hover:-translate-y-0.5 sm:text-[13.5px]"
              >
                <span>View my work</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E98327] text-white transition-transform duration-500 ease-out group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </a>

              <a
                href="#contact"
                className="border-b border-white/70 pb-0.5 text-[13px] font-medium text-white transition-colors duration-500 ease-out hover:border-white"
              >
                Get in touch
              </a>
            </div>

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
            RIGHT PANEL — STABLE FLOATING CREAM SIDEBAR (#FFF9F3, 1.15s reveal)
            ================================================================ */}
        <motion.div
          initial={animate ? { opacity: 0, x: 22 } : false}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.15, delay: 0.65, ease: EASE_EDITORIAL }}
          className="relative z-30 p-2.5 pt-0 md:p-[10px] md:pl-0"
        >
          <aside
            aria-label="Sidebar navigation and introduction"
            className="flex h-full flex-col justify-between rounded-[16px] bg-[#FFF9F3] p-6 text-[#1A1410] selection:bg-[#F08B2D]/20 selection:text-[#17120E] md:p-5 lg:p-6 xl:p-7"
          >
            <div>
              <nav
                aria-label="Primary Navigation"
                className="hidden items-center justify-end gap-4 md:flex xl:gap-5"
              >
                {HERO_NAV.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="text-[12px] font-medium text-[#2A2018]/90 transition-colors duration-500 ease-out hover:text-[#D9731A] xl:text-[12.5px]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="md:mt-10 lg:mt-11 xl:mt-12">
                <p className="font-display text-[clamp(1.3rem,1.76vw,1.72rem)] font-bold leading-[1.16] tracking-[-0.032em] text-[#17120E]">
                  Hi, I&apos;m <span className="text-[#D9731A]">Onkar.</span> I build scalable, modern{' '}
                  <span className="text-[#D9731A]">mobile applications</span> for businesses and digital products.
                </p>

                <ul className="mt-5 space-y-2 select-none">
                  {CAPABILITIES.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-2 bg-transparent font-mono text-[9.5px] leading-[1.4] tracking-[0.1em] text-[#7D6E62] xl:text-[10px]"
                    >
                      <span aria-hidden="true" className="text-[#E98327]">
                        &mdash;
                      </span>
                      <span className="bg-transparent">{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 md:mt-6">
              <p className="font-mono text-[9.5px] font-medium uppercase tracking-[0.2em] text-[#968679]">
                R&Eacute;SUM&Eacute;
              </p>

              <div className="mt-2 rounded-[16px] border border-[#EDE3D7] bg-[#F4ECE2] p-4">
                <p className="font-display text-[14.5px] font-bold tracking-[-0.02em] text-[#17120E]">
                  {profile.name || 'Onkar Bhalane'}
                </p>
                <p className="mt-0.5 text-[11.5px] text-[#7A6C61]">
                  Flutter Developer | Mobile Application Engineer
                </p>

                <a
                  href={resumeHref}
                  onClick={onResumeClick}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-3.5 flex w-full items-center justify-between rounded-full bg-[#1C120B] py-1.5 pl-4 pr-1.5 text-[12px] font-semibold text-white transition-transform duration-500 ease-out hover:-translate-y-0.5"
                >
                  <span>Download CV</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E98327] text-white transition-transform duration-500 ease-out group-hover:translate-x-0.5">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              </div>

              <p className="mt-2.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#9A8A7D]">
                VIEW R&Eacute;SUM&Eacute; &middot; GOOGLE DOCS
              </p>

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
