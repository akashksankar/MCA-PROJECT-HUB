import { RotateCcw } from 'lucide-react';
import type { Category, DifficultyLevel, ProjectFilters, ProjectType, SortOption } from '../types/project';

interface FilterPanelProps {
  filters: ProjectFilters;
  categories: Category[];
  technologies: { name: string; count: number }[];
  totalMatched: number;
  onUpdateFilter: <K extends keyof ProjectFilters>(key: K, value: ProjectFilters[K]) => void;
  onReset: () => void;
}

const projectTypes: { label: string; value: 'All' | ProjectType }[] = [
  { label: 'All Projects', value: 'All' },
  { label: 'Web Projects', value: 'Web' },
  { label: 'Software Projects', value: 'Software' },
  { label: 'AI/ML Projects', value: 'AI/ML' },
  { label: 'IoT/Hardware', value: 'IoT/Hardware' },
  { label: 'Mobile', value: 'Mobile' },
  { label: 'Research', value: 'Research' },
];

const difficulties: ('All' | DifficultyLevel)[] = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export function FilterPanel({
  filters,
  categories,
  technologies,
  totalMatched,
  onUpdateFilter,
  onReset,
}: FilterPanelProps) {
  const hasActiveFilters =
    filters.search !== '' ||
    filters.category !== 'All' ||
    filters.projectType !== 'All' ||
    filters.difficulty !== 'All' ||
    filters.technology !== 'All';

  return (
    <div className="bg-white dark:bg-[#1A1B1F] border border-[#D4D7DD] dark:border-[#2C2F36] rounded-xl p-4 sm:p-5 space-y-4">
      {/* Row 1: Project Type Segmented Filter Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Filter by project type"
          className="flex flex-wrap items-center gap-1.5"
        >
          {projectTypes.map((type) => {
            const active = filters.projectType === type.value;
            return (
              <button
                key={type.value}
                type="button"
                onClick={() => onUpdateFilter('projectType', type.value)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#222225] text-white dark:bg-[#F5AF19] dark:text-[#1C1C1E]'
                    : 'bg-[#F4F5F7] dark:bg-[#22242A] text-[#56585E] dark:text-[#A1A5B0] hover:text-[#222225] dark:hover:text-[#F2F3F5]'
                }`}
              >
                {type.label}
              </button>
            );
          })}
        </div>

        {/* Difficulty Segmented Filter */}
        <div
          role="group"
          aria-label="Filter by difficulty level"
          className="flex flex-wrap items-center gap-1 p-1 bg-[#F4F5F7] dark:bg-[#22242A] rounded-lg self-start lg:self-auto"
        >
          {difficulties.map((level) => {
            const active = filters.difficulty === level;
            return (
              <button
                key={level}
                type="button"
                onClick={() => onUpdateFilter('difficulty', level)}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-[#1A1B1F] text-[#222225] dark:text-[#F5AF19] shadow-sm'
                    : 'text-[#56585E] dark:text-[#A1A5B0] hover:text-[#222225] dark:hover:text-white'
                }`}
              >
                {level === 'All' ? 'All Levels' : level}
              </button>
            );
          })}
        </div>
      </div>

      {/* Row 2: Category Select, Technology Select, Sort Select, and Result Count */}
      <div className="pt-3 border-t border-[#EAECEF] dark:border-[#2C2F36] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-center">
        <div>
          <label htmlFor="category-filter" className="block text-xs font-medium text-[#56585E] dark:text-[#A1A5B0] mb-1">
            Category
          </label>
          <select
            id="category-filter"
            value={filters.category}
            onChange={(e) => onUpdateFilter('category', e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-[#D4D7DD] dark:border-[#2C2F36] bg-[#F4F5F7] dark:bg-[#22242A] text-xs font-medium text-[#222225] dark:text-[#F2F3F5] focus:outline-none focus:border-[#F5AF19]"
          >
            <option value="All">All 24 Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="technology-filter" className="block text-xs font-medium text-[#56585E] dark:text-[#A1A5B0] mb-1">
            Technology Stack
          </label>
          <select
            id="technology-filter"
            value={filters.technology}
            onChange={(e) => onUpdateFilter('technology', e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-[#D4D7DD] dark:border-[#2C2F36] bg-[#F4F5F7] dark:bg-[#22242A] text-xs font-medium text-[#222225] dark:text-[#F2F3F5] focus:outline-none focus:border-[#F5AF19]"
          >
            <option value="All">All Technologies</option>
            {technologies.map((tech) => (
              <option key={tech.name} value={tech.name}>
                {tech.name} ({tech.count})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="sort-projects" className="block text-xs font-medium text-[#56585E] dark:text-[#A1A5B0] mb-1">
            Sort By
          </label>
          <select
            id="sort-projects"
            value={filters.sortBy}
            onChange={(e) => onUpdateFilter('sortBy', e.target.value as SortOption)}
            className="w-full px-3 py-2 rounded-lg border border-[#D4D7DD] dark:border-[#2C2F36] bg-[#F4F5F7] dark:bg-[#22242A] text-xs font-medium text-[#222225] dark:text-[#F2F3F5] focus:outline-none focus:border-[#F5AF19]"
          >
            <option value="latest">Latest Added</option>
            <option value="popular">Most Popular</option>
            <option value="alphabetical">Alphabetical (A–Z)</option>
            <option value="difficulty">Difficulty (Beginner → Advanced)</option>
          </select>
        </div>

        <div className="flex items-end justify-between sm:justify-end gap-3 h-full pt-2 sm:pt-5">
          <span className="font-mono-tech text-xs font-medium text-[#56585E] dark:text-[#A1A5B0] tabular-nums">
            {totalMatched} {totalMatched === 1 ? 'result' : 'results'}
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#D4D7DD] dark:border-[#2C2F36] text-xs font-semibold text-[#222225] dark:text-[#F2F3F5] hover:border-[#F5AF19] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
