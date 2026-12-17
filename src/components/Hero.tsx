import { motion } from 'framer-motion';
import { ArrowRight, Shuffle, Bookmark, Sun, Moon, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../config/siteConfig';
import type { PlatformStats } from '../services/projectService';
import { SearchBar } from './SearchBar';
import type { SearchSuggestion } from '../utils/searchUtils';

interface HeroProps {
  stats: PlatformStats;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  suggestions: SearchSuggestion[];
  onSelectSuggestion: (s: SearchSuggestion) => void;
  onSearchSubmit: () => void;
  onRandomProject: () => void;
  favoritesCount: number;
  onOpenFavorites: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Hero({
  stats,
  searchQuery,
  onSearchChange,
  suggestions,
  onSelectSuggestion,
  onSearchSubmit,
  onRandomProject,
  favoritesCount,
  onOpenFavorites,
  theme,
  onToggleTheme,
}: HeroProps) {
  return (
    <section className="relative overflow-hidden pt-8 pb-12 sm:pt-12 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Subtle workspace quick controls bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8 text-xs text-[#56585E] dark:text-[#A1A5B0]">
          <p className="font-medium tracking-wide">{siteConfig.tagline}</p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onRandomProject}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#1A1B1F] border border-[#D4D7DD] dark:border-[#2C2F36] text-[#222225] dark:text-[#F2F3F5] font-medium hover:border-[#F5AF19] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5 text-[#F5AF19]" />
              <span>Random Idea</span>
            </button>
            <button
              type="button"
              onClick={onOpenFavorites}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#1A1B1F] border border-[#D4D7DD] dark:border-[#2C2F36] text-[#222225] dark:text-[#F2F3F5] font-medium hover:border-[#F5AF19] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Bookmark className="w-3.5 h-3.5 text-[#F5AF19]" />
              <span>Saved ({favoritesCount})</span>
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white dark:bg-[#1A1B1F] border border-[#D4D7DD] dark:border-[#2C2F36] text-[#222225] dark:text-[#F2F3F5] hover:border-[#F5AF19] transition-colors shrink-0 cursor-pointer"
            >
              {theme === 'light' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Main Hero Split Layout inspired by reference image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="inline-flex items-center gap-2 mb-4">
                <span className="font-display text-3xl leading-none font-extrabold text-[#F5AF19]" aria-hidden="true">
                  &rdquo;
                </span>
                <span className="text-xs font-semibold tracking-wider uppercase text-[#56585E] dark:text-[#A1A5B0]">
                  Academic Discovery Platform
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.06] text-[#222225] dark:text-[#F2F3F5] text-balance">
                Find Your Next{' '}
                <span className="relative inline-block px-3 py-0.5 bg-[#F5AF19] text-[#1C1C1E] rounded-2xl">
                  Big Project.
                </span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#56585E] dark:text-[#A1A5B0] leading-relaxed max-w-2xl">
                {siteConfig.heroDescription}
              </p>
            </motion.div>

            {/* Large Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 max-w-2xl"
            >
              <SearchBar
                value={searchQuery}
                onChange={onSearchChange}
                suggestions={suggestions}
                onSelectSuggestion={onSelectSuggestion}
                onSubmit={onSearchSubmit}
              />
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#222225] text-white dark:bg-[#F5AF19] dark:text-[#1C1C1E] text-sm font-semibold hover:bg-[#35353A] dark:hover:bg-[#FBBF24] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/categories"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-[#1A1B1F] border border-[#D4D7DD] dark:border-[#2C2F36] text-[#222225] dark:text-[#F2F3F5] text-sm font-semibold hover:border-[#222225] dark:hover:border-[#F5AF19] transition-colors whitespace-nowrap shrink-0"
              >
                <Layers className="w-4 h-4 text-[#F5AF19]" />
                <span>Browse Categories</span>
              </Link>
            </motion.div>
          </div>

          {/* Right Column: Reference-Inspired Geometric Amber Accent Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="relative w-full rounded-2xl bg-white dark:bg-[#1A1B1F] border border-[#D4D7DD] dark:border-[#2C2F36] p-6 sm:p-8 flex flex-col justify-between overflow-hidden">
              {/* Thin decorative geometric ring echoing the reference image */}
              <div
                className="absolute -top-10 -right-10 w-44 h-44 rounded-full border border-[#222225]/25 dark:border-[#F2F3F5]/20 pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-8 -right-6 w-48 h-48 rounded-tl-[48px] bg-[#F5AF19] pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative z-10">
                <span className="font-mono-tech text-xs font-medium text-[#56585E] dark:text-[#A1A5B0]">
                  Curated MCA &amp; CS Index
                </span>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#222225] dark:text-[#F2F3F5] leading-snug">
                  Ready-to-build blueprints with Times New Roman PDF abstracts.
                </h2>
                <p className="mt-2.5 text-sm text-[#56585E] dark:text-[#A1A5B0] leading-relaxed max-w-sm">
                  Every listing includes problem statements, system modules, methodologies, and instant academic documentation.
                </p>
              </div>

              {/* Architectural SVG Visual + Blueprint Preview */}
              <div className="relative z-10 mt-6 bg-[#F4F5F7] dark:bg-[#22242A] border border-[#D4D7DD] dark:border-[#2C2F36] rounded-xl p-4">
                <div className="flex items-center justify-between text-xs text-[#56585E] dark:text-[#A1A5B0] pb-3 border-b border-[#D4D7DD] dark:border-[#2C2F36]">
                  <span className="font-semibold text-[#222225] dark:text-[#F2F3F5]">
                    Abstract Specification
                  </span>
                  <span className="font-mono-tech">A4 · Times New Roman</span>
                </div>
                <div className="mt-3 space-y-2 text-xs text-[#56585E] dark:text-[#A1A5B0]">
                  <div className="flex items-center justify-between">
                    <span>Structure</span>
                    <span className="font-mono-tech text-[#222225] dark:text-[#F2F3F5]">9 Academic Sections</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Length</span>
                    <span className="font-mono-tech text-[#222225] dark:text-[#F2F3F5]">350 – 480 Words</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Generation</span>
                    <span className="font-mono-tech text-[#222225] dark:text-[#F2F3F5]">Instant Local PDF</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Dynamic Statistics Strip below Hero Split */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.2 }}
          className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {[
            { label: 'Total Projects', value: stats.totalProjects, suffix: '+' },
            { label: 'Project Categories', value: stats.totalCategories, suffix: '' },
            { label: 'Technologies Covered', value: stats.technologiesCovered, suffix: '+' },
            { label: 'Academic Domains', value: stats.academicDomains, suffix: '' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white dark:bg-[#1A1B1F] border border-[#D4D7DD] dark:border-[#2C2F36] rounded-xl px-5 py-4 flex flex-col justify-between"
            >
              <span className="text-xs font-medium text-[#56585E] dark:text-[#A1A5B0]">
                {stat.label}
              </span>
              <span className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold text-[#222225] dark:text-[#F2F3F5] tabular-nums">
                {stat.value}
                <span className="text-[#F5AF19]">{stat.suffix}</span>
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
