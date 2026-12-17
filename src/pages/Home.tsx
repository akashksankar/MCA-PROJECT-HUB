import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Flame, Star, Code2, ArrowRight, PlusCircle } from 'lucide-react';
import type { Category, Project, ProjectFilters } from '../types/project';
import type { PlatformStats } from '../services/projectService';
import type { SearchSuggestion } from '../utils/searchUtils';
import { Hero } from '../components/Hero';
import { SectionDivider } from '../components/SectionDivider';
import { CategoryCard } from '../components/CategoryCard';
import { ProjectCard } from '../components/ProjectCard';
import { FilterPanel } from '../components/FilterPanel';
import { DeveloperCard } from '../components/DeveloperCard';

interface HomeProps {
  allProjects: Project[];
  filteredProjects: Project[];
  featuredProjects: Project[];
  trendingProjects: Project[];
  categories: Category[];
  categoryCounts: Record<string, number>;
  stats: PlatformStats;
  topTechnologies: { name: string; count: number }[];
  filters: ProjectFilters;
  suggestions: SearchSuggestion[];
  onUpdateFilter: <K extends keyof ProjectFilters>(key: K, value: ProjectFilters[K]) => void;
  onResetFilters: () => void;
  onExploreProject: (project: Project) => void;
  onDownloadAbstract: (project: Project) => void;
  isFavorite: (id: string) => boolean;
  isComparing: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onShareProject: (project: Project) => void;
  onRandomProject: () => void;
  favoritesCount: number;
  onOpenFavorites: () => void;
  onOpenSuggestModal: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const PAGE_SIZE = 12;

export function Home({
  filteredProjects,
  featuredProjects,
  trendingProjects,
  categories,
  categoryCounts,
  stats,
  topTechnologies,
  filters,
  suggestions,
  onUpdateFilter,
  onResetFilters,
  onExploreProject,
  onDownloadAbstract,
  isFavorite,
  isComparing,
  onToggleFavorite,
  onToggleCompare,
  onShareProject,
  onRandomProject,
  favoritesCount,
  onOpenFavorites,
  onOpenSuggestModal,
  theme,
  onToggleTheme,
}: HomeProps) {
  const navigate = useNavigate();
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [spotlightTab, setSpotlightTab] = useState<'featured' | 'trending'>('featured');

  const visibleProjects = useMemo(
    () => filteredProjects.slice(0, visibleCount),
    [filteredProjects, visibleCount]
  );

  const handleSelectSuggestion = (s: SearchSuggestion) => {
    if (s.type === 'Category') {
      onUpdateFilter('category', s.value);
      onUpdateFilter('search', '');
    } else if (s.type === 'Technology') {
      onUpdateFilter('technology', s.value);
      onUpdateFilter('search', '');
    } else {
      onUpdateFilter('search', s.value);
    }
    document.getElementById('explore-grid')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectCategory = (categoryName: string) => {
    onUpdateFilter('category', categoryName);
    setVisibleCount(PAGE_SIZE);
    document.getElementById('explore-grid')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectTechnology = (techName: string) => {
    onUpdateFilter('technology', filters.technology === techName ? 'All' : techName);
    setVisibleCount(PAGE_SIZE);
    document.getElementById('explore-grid')?.scrollIntoView({ behavior: 'smooth' });
  };

  const spotlightList = spotlightTab === 'featured' ? featuredProjects : trendingProjects.slice(0, 6);

  return (
    <div>
      {/* 1. Hero Section */}
      <Hero
        stats={stats}
        searchQuery={filters.search}
        onSearchChange={(q) => {
          onUpdateFilter('search', q);
          setVisibleCount(PAGE_SIZE);
        }}
        suggestions={suggestions}
        onSelectSuggestion={handleSelectSuggestion}
        onSearchSubmit={() => {
          document.getElementById('explore-grid')?.scrollIntoView({ behavior: 'smooth' });
        }}
        onRandomProject={onRandomProject}
        favoritesCount={favoritesCount}
        onOpenFavorites={onOpenFavorites}
        theme={theme}
        onToggleTheme={onToggleTheme}
      />

      {/* 2. Categories Preview Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionDivider
            label="Table Of Categories"
            actionLabel="All 24 Categories"
            onAction={() => navigate('/categories')}
          />

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#222225] dark:text-[#F2F3F5]">
                Explore by Academic Domain
              </h2>
              <p className="mt-1 text-sm text-[#56585E] dark:text-[#A1A5B0]">
                Select any specialization to filter matching projects immediately.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.slice(0, 8).map((cat, idx) => (
              <CategoryCard
                key={cat.id}
                category={cat}
                count={categoryCounts[cat.name] || 0}
                isActive={filters.category === cat.name}
                onSelect={handleSelectCategory}
                index={idx}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured & Trending Spotlight */}
      <section id="trending" className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionDivider label="Featured & Trending" />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#222225] dark:text-[#F2F3F5]">
                High-Impact Capstone Picks
              </h2>
              <p className="mt-1 text-sm text-[#56585E] dark:text-[#A1A5B0]">
                Curated innovative ideas ranked by technical depth and academic popularity.
              </p>
            </div>

            <div className="inline-flex p-1 rounded-xl bg-white dark:bg-[#1A1B1F] border border-[#D4D7DD] dark:border-[#2C2F36] self-start">
              <button
                type="button"
                onClick={() => setSpotlightTab('featured')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  spotlightTab === 'featured'
                    ? 'bg-[#F5AF19] text-[#1C1C1E]'
                    : 'text-[#56585E] dark:text-[#A1A5B0] hover:text-[#222225] dark:hover:text-white'
                }`}
              >
                <Star className="w-3.5 h-3.5" />
                <span>Featured</span>
              </button>
              <button
                type="button"
                onClick={() => setSpotlightTab('trending')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  spotlightTab === 'trending'
                    ? 'bg-[#F5AF19] text-[#1C1C1E]'
                    : 'text-[#56585E] dark:text-[#A1A5B0] hover:text-[#222225] dark:hover:text-white'
                }`}
              >
                <Flame className="w-3.5 h-3.5" />
                <span>Trending</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {spotlightList.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                isFavorite={isFavorite(project.id)}
                isComparing={isComparing(project.id)}
                onExplore={onExploreProject}
                onDownloadAbstract={onDownloadAbstract}
                onToggleFavorite={onToggleFavorite}
                onToggleCompare={onToggleCompare}
                onShare={onShareProject}
                index={idx}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Primary Explore Projects Grid + Filters */}
      <section id="explore-grid" className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionDivider
            label="Explore Projects"
            actionLabel="Full Catalog View"
            onAction={() => navigate('/explore')}
          />

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#222225] dark:text-[#F2F3F5]">
                Complete Academic Project Library
              </h2>
              <p className="mt-1 text-sm text-[#56585E] dark:text-[#A1A5B0]">
                Filter by domain, project type, difficulty tier, or technology stack.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenSuggestModal}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#D4D7DD] dark:border-[#2C2F36] bg-white dark:bg-[#1A1B1F] text-xs font-semibold text-[#222225] dark:text-[#F2F3F5] hover:border-[#F5AF19] transition-colors self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
            >
              <PlusCircle className="w-4 h-4 text-[#F5AF19]" />
              <span>Submit New Idea</span>
            </button>
          </div>

          <FilterPanel
            filters={filters}
            categories={categories}
            technologies={topTechnologies}
            totalMatched={filteredProjects.length}
            onUpdateFilter={(key, val) => {
              onUpdateFilter(key, val);
              setVisibleCount(PAGE_SIZE);
            }}
            onReset={() => {
              onResetFilters();
              setVisibleCount(PAGE_SIZE);
            }}
          />

          {filteredProjects.length === 0 ? (
            <div className="mt-8 bg-white dark:bg-[#1A1B1F] border border-[#D4D7DD] dark:border-[#2C2F36] rounded-2xl p-10 text-center">
              <h3 className="font-display text-xl font-bold text-[#222225] dark:text-[#F2F3F5]">
                No matching projects found
              </h3>
              <p className="mt-2 text-sm text-[#56585E] dark:text-[#A1A5B0] max-w-md mx-auto">
                Try clearing a filter, broadening your search keywords, or picking another technology stack.
              </p>
              <button
                type="button"
                onClick={onResetFilters}
                className="mt-5 px-5 py-2.5 rounded-xl bg-[#F5AF19] text-[#1C1C1E] text-xs font-semibold hover:bg-[#E09C0B] transition-colors cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {visibleProjects.map((project, idx) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    isFavorite={isFavorite(project.id)}
                    isComparing={isComparing(project.id)}
                    onExplore={onExploreProject}
                    onDownloadAbstract={onDownloadAbstract}
                    onToggleFavorite={onToggleFavorite}
                    onToggleCompare={onToggleCompare}
                    onShare={onShareProject}
                    index={idx}
                  />
                ))}
              </div>

              {visibleCount < filteredProjects.length && (
                <div className="mt-8 flex flex-col items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#222225] text-white dark:bg-[#F5AF19] dark:text-[#1C1C1E] text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    <span>
                      Load More Projects ({filteredProjects.length - visibleCount} remaining)
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* 5. Technology Explorer */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionDivider label="Technology Explorer" />

          <div className="bg-white dark:bg-[#1A1B1F] border border-[#D4D7DD] dark:border-[#2C2F36] rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <div>
                <div className="flex items-center gap-2">
                  <Code2 className="w-5 h-5 text-[#F5AF19]" />
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#222225] dark:text-[#F2F3F5]">
                    Discover by Technology Stack
                  </h2>
                </div>
                <p className="mt-1 text-sm text-[#56585E] dark:text-[#A1A5B0]">
                  Click any technology to filter compatible MCA and Computer Science projects.
                </p>
              </div>
              {filters.technology !== 'All' && (
                <button
                  type="button"
                  onClick={() => onUpdateFilter('technology', 'All')}
                  className="text-xs font-semibold text-[#C28100] dark:text-[#F5AF19] hover:underline self-start cursor-pointer"
                >
                  Clear Tech Filter ({filters.technology})
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2.5">
              {topTechnologies.map((tech) => {
                const active = filters.technology === tech.name;
                return (
                  <button
                    key={tech.name}
                    type="button"
                    onClick={() => handleSelectTechnology(tech.name)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-mono-tech font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#F5AF19] text-[#1C1C1E] border-[#F5AF19] font-semibold'
                        : 'bg-[#F4F5F7] dark:bg-[#22242A] border-[#D4D7DD] dark:border-[#2C2F36] text-[#222225] dark:text-[#F2F3F5] hover:border-[#F5AF19]'
                    }`}
                  >
                    <span>{tech.name}</span>
                    <span className="opacity-70 tabular-nums">{tech.count}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Developer Profile Section */}
      <DeveloperCard />
    </div>
  );
}
