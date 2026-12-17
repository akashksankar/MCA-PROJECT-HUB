import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, TerminalSquare } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface NavbarProps {
  onOpenSuggestModal: () => void;
}

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Explore', path: '/explore' },
  { label: 'Categories', path: '/categories' },
  { label: 'Trending', path: '/#trending' },
  { label: 'About', path: '/about' },
  { label: 'Developer', path: '/#developer' },
];

export function Navbar({ onOpenSuggestModal }: NavbarProps) {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const isActive = (itemPath: string) => {
    if (itemPath.startsWith('/#')) {
      return location.pathname === '/' && location.hash === itemPath.slice(1);
    }
    if (itemPath === '/') {
      return location.pathname === '/' && !location.hash;
    }
    return location.pathname.startsWith(itemPath);
  };

  const handleNavClick = (path: string) => {
    setMobileOpen(false);
    if (path.startsWith('/#') && location.pathname === '/') {
      const targetId = path.slice(2);
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#EAECEF]/90 dark:bg-[#121316]/90 backdrop-blur-md border-b border-[#D4D7DD] dark:border-[#2C2F36]'
          : 'bg-[#EAECEF]/75 dark:bg-[#121316]/75 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5AF19] rounded-md"
        >
          <span className="w-8 h-8 rounded-lg bg-[#F5AF19] text-[#1C1C1E] flex items-center justify-center shrink-0">
            <TerminalSquare className="w-4 h-4 stroke-[2.25]" />
          </span>
          <span className="font-display text-base sm:text-lg font-extrabold tracking-tight text-[#222225] dark:text-[#F2F3F5]">
            {siteConfig.brandName}
          </span>
        </Link>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-[#56585E] dark:text-[#A1A5B0]"
        >
          {navItems.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => handleNavClick(item.path)}
                className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors hover:text-[#222225] dark:hover:text-[#F2F3F5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5AF19] rounded ${
                  active ? 'text-[#222225] dark:text-[#F2F3F5] font-semibold' : ''
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#F5AF19] rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSuggestModal}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold rounded-lg bg-[#222225] text-white dark:bg-[#F5AF19] dark:text-[#1C1C1E] hover:bg-[#343438] dark:hover:bg-[#FBBF24] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5AF19]"
          >
            Suggest Idea
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden w-10 h-10 rounded-lg border border-[#D4D7DD] dark:border-[#2C2F36] bg-white dark:bg-[#1A1B1F] flex items-center justify-center text-[#222225] dark:text-[#F2F3F5] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            className="md:hidden overflow-hidden border-t border-[#D4D7DD] dark:border-[#2C2F36] bg-[#EAECEF] dark:bg-[#121316]"
          >
            <nav
              aria-label="Mobile Navigation"
              className="px-4 py-4 flex flex-col gap-1"
            >
              {navItems.map((item) => {
                const active = isActive(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => handleNavClick(item.path)}
                    className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[#F5AF19] text-[#1C1C1E] font-semibold'
                        : 'text-[#222225] dark:text-[#F2F3F5] hover:bg-white/70 dark:hover:bg-[#1A1B1F]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenSuggestModal();
                }}
                className="mt-2 w-full py-2.5 px-4 rounded-lg text-sm font-semibold bg-[#222225] text-white dark:bg-[#F5AF19] dark:text-[#1C1C1E] text-center cursor-pointer"
              >
                Suggest Idea
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
