import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Category, Project, ProjectFilters } from '../types/project';
import type { SearchSuggestion } from '../utils/searchUtils';
import { SectionDivider } from '../components/SectionDivider';
import { SearchBar } from '../components/SearchBar';
import { FilterPanel } from '../components/FilterPanel';
import { ProjectCard } from '../components/ProjectCard';

interface ExploreProps {
  filteredProjects: Project[];
  categories: Category[];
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
}

const PAGE_SIZE = 16;

export function Explore({
  filteredProjects,
  categories,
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
}: ExploreProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    const cat = searchParams.get('category');
    const tech = searchParams.get('tech');
    const q = searchParams.get('q');

    if (cat) onUpdateFilter('category', cat);
    if (tech) onUpdateFilter('technology', tech);
    if (q) onUpdateFilter('search', q);
  }, [searchParams, onUpdateFilter]);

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
  };

  const handleReset = () => {
    onResetFilters();
    setSearchParams({});
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div className="py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionDivider label="Explore Directory" />

        <div className="mb-7">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#222225] dark:text-[#F2F3F5]">
            Explore Academic Projects
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#56585E] dark:text-[#A1A5B0] max-w-2xl">
            Search across {filteredProjects.length} matching blueprints or refine by category, difficulty, project type, and technology stack.
          </p>
        </div>

        <div className="mb-5">
          <SearchBar
            value={filters.search}
            onChange={(q) => {
              onUpdateFilter('search', q);
              setVisibleCount(PAGE_SIZE);
            }}
            suggestions={suggestions}
            onSelectSuggestion={handleSelectSuggestion}
          />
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
          onReset={handleReset}
        />

        {filteredProjects.length === 0 ? (
          <div className="mt-8 bg-white dark:bg-[#1A1B1F] border border-[#D4D7DD] dark:border-[#2C2F36] rounded-2xl p-12 text-center">
            <h2 className="font-display text-xl font-bold text-[#222225] dark:text-[#F2F3F5]">
              No projects match those criteria
            </h2>
            <p className="mt-2 text-sm text-[#56585E] dark:text-[#A1A5B0]">
              Reset filters or search using broader terms like Python, Security, or Web.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 px-5 py-2.5 rounded-xl bg-[#F5AF19] text-[#1C1C1E] text-xs font-semibold hover:bg-[#E09C0B] transition-colors cursor-pointer"
            >
              Clear Search &amp; Filters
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
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#222225] text-white dark:bg-[#F5AF19] dark:text-[#1C1C1E] text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <span>
                    Load More ({filteredProjects.length - visibleCount} remaining)
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
