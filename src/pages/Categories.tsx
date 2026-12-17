import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Category } from '../types/project';
import { SectionDivider } from '../components/SectionDivider';
import { CategoryCard } from '../components/CategoryCard';

interface CategoriesProps {
  categories: Category[];
  categoryCounts: Record<string, number>;
  onSelectCategory: (categoryName: string) => void;
}

const domains: ('All' | Category['domain'])[] = [
  'All',
  'AI & Data',
  'Web & Software',
  'Security & Systems',
  'Emerging Tech',
];

export function Categories({ categories, categoryCounts, onSelectCategory }: CategoriesProps) {
  const navigate = useNavigate();
  const [selectedDomain, setSelectedDomain] = useState<'All' | Category['domain']>('All');

  const visibleCategories =
    selectedDomain === 'All'
      ? categories
      : categories.filter((c) => c.domain === selectedDomain);

  const handleChoose = (categoryName: string) => {
    onSelectCategory(categoryName);
    navigate(`/explore?category=${encodeURIComponent(categoryName)}`);
  };

  return (
    <div className="py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionDivider label="24 Specialized Domains" />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#222225] dark:text-[#F2F3F5]">
              All Project Categories
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#56585E] dark:text-[#A1A5B0] max-w-2xl">
              Browse all 24 curated computer science disciplines. Click any category card to filter matching projects.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1 bg-white dark:bg-[#1A1B1F] border border-[#D4D7DD] dark:border-[#2C2F36] rounded-xl self-start">
            {domains.map((domain) => (
              <button
                key={domain}
                type="button"
                onClick={() => setSelectedDomain(domain)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  selectedDomain === domain
                    ? 'bg-[#F5AF19] text-[#1C1C1E]'
                    : 'text-[#56585E] dark:text-[#A1A5B0] hover:text-[#222225] dark:hover:text-white'
                }`}
              >
                {domain}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {visibleCategories.map((cat, idx) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              count={categoryCounts[cat.name] || 0}
              onSelect={handleChoose}
              index={idx}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
