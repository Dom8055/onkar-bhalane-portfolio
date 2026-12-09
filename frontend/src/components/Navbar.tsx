import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Shield, X } from 'lucide-react';
import type { Profile, WebsiteSettings } from '../types/portfolio';

interface NavbarProps {
  profile?: Profile;
  settings?: WebsiteSettings;
  onResumeClick?: () => void;
}

const NAV_ITEMS = [
  { label: 'Work', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#expertise' },
  { label: 'Experience', href: '#experience' },
];

export const Navbar: React.FC<NavbarProps> = ({ profile }) => {
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const heroEl = document.getElementById('hero');
      const threshold = heroEl ? Math.max(heroEl.offsetHeight - 120, 420) : 520;
      setPastHero(window.scrollY > threshold);
      if (!isHome) return;
      const ids = ['projects', 'expertise', 'about', 'experience', 'contact'];
      let current = '';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 180) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isAvailable = profile?.is_available ?? true;

  const showNavbar = !isHome || pastHero;

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-700 ease-out ${
        showNavbar
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none -translate-y-full opacity-0'
      } ${
        scrolled
          ? 'border-b border-hairline bg-obsidian/92 py-3.5 backdrop-blur-md'
          : 'border-b border-transparent bg-obsidian/80 py-5 backdrop-blur-sm'
      }`}
    >
      <div className="editorial-container flex items-center justify-between gap-4">
        {/* Left: Editorial Wordmark */}
        <Link
          to="/"
          className="font-display text-lg font-extrabold tracking-[-0.04em] text-ivory transition-opacity hover:opacity-75 sm:text-xl"
        >
          ONKAR<span className="text-slateMuted">.</span>
        </Link>

        {/* Center: Editorial Anchor Links */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const id = item.href.replace('#', '');
            const isActive = isHome && activeSection === id;
            return (
              <a
                key={item.href}
                href={isHome ? item.href : `/${item.href}`}
                className={`relative py-1 text-sm font-medium transition-colors ${
                  isActive ? 'text-ivory' : 'text-slateMuted hover:text-ivory'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="editorial-nav-active"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-ivory"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Availability + Let's talk + Admin */}
        <div className="hidden items-center gap-4 md:flex">
          <span className="hidden items-center gap-2 text-xs text-slateMuted lg:inline-flex">
            <span className="relative flex h-2 w-2">
              {isAvailable && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              )}
              <span
                className={`relative inline-flex h-2 w-2 rounded-full ${
                  isAvailable ? 'bg-emerald-600' : 'bg-amber-500'
                }`}
              />
            </span>
            <span>{isAvailable ? 'Available' : 'Busy'}</span>
          </span>

          <a
            href={isHome ? '#contact' : '/#contact'}
            className="inline-flex items-center gap-1.5 rounded-full bg-ivory px-4 py-2 text-xs font-medium text-obsidian transition-opacity hover:opacity-85"
          >
            Let&apos;s talk
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <Link
            to="/admin"
            title="Admin CMS"
            aria-label="Open Admin Panel"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-hairline text-slateMuted transition-colors hover:border-ivory hover:text-ivory"
          >
            <Shield className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex items-center gap-2.5 md:hidden">
          <a
            href={isHome ? '#contact' : '/#contact'}
            className="rounded-full bg-ivory px-3.5 py-1.5 text-xs font-medium text-obsidian"
          >
            Let&apos;s talk
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-ivory"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24 }}
            aria-label="Mobile Navigation"
            className="overflow-hidden border-b border-hairline bg-obsidian md:hidden"
          >
            <div className="editorial-container flex flex-col py-4">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={isHome ? item.href : `/${item.href}`}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-hairline py-3.5 font-display text-lg font-semibold text-ivory"
                >
                  {item.label}
                </a>
              ))}
              <div className="flex items-center justify-between pt-4 text-xs text-slateMuted">
                <span className="inline-flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${isAvailable ? 'bg-emerald-600' : 'bg-amber-500'}`} />
                  {isAvailable ? 'Available for work' : 'Currently engaged'}
                </span>
                <Link
                  to="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-1.5 font-medium text-ivory"
                >
                  <Shield className="h-3.5 w-3.5" />
                  Admin CMS
                </Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
