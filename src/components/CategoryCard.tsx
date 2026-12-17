import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { Category } from '../types/project';
import { getCategoryIcon } from '../utils/categoryIcons';

interface CategoryCardProps {
  category: Category;
  count: number;
  isActive?: boolean;
  onSelect: (categoryName: string) => void;
  index?: number;
}

export function CategoryCard({
  category,
  count,
  isActive = false,
  onSelect,
  index = 0,
}: CategoryCardProps) {
  const Icon = getCategoryIcon(category.icon);

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(category.name)}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.25, delay: Math.min(index * 0.025, 0.25) }}
      whileHover={{ y: -3 }}
      className={`group text-left w-full rounded-xl border p-4 sm:p-5 transition-colors flex flex-col justify-between cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5AF19] ${
        isActive
          ? 'bg-[#222225] text-white border-[#222225] dark:bg-[#F5AF19] dark:text-[#1C1C1E] dark:border-[#F5AF19]'
          : 'bg-white dark:bg-[#1A1B1F] border-[#D4D7DD] dark:border-[#2C2F36] hover:border-[#222225] dark:hover:border-[#F5AF19]'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          {/* Reference-inspired amber squircle icon tile */}
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${
              isActive
                ? 'bg-[#F5AF19] text-[#1C1C1E] dark:bg-[#1C1C1E] dark:text-[#F5AF19]'
                : 'bg-[#F5AF19] text-[#1C1C1E]'
            }`}
          >
            <Icon className="w-5 h-5 stroke-[2]" />
          </div>
          <span
            className={`font-mono-tech text-xs font-medium tabular-nums ${
              isActive
                ? 'text-white/80 dark:text-[#1C1C1E]/80'
                : 'text-[#56585E] dark:text-[#A1A5B0]'
            }`}
          >
            {count} {count === 1 ? 'project' : 'projects'}
          </span>
        </div>

        <h3
          className={`mt-4 font-display text-base font-bold leading-snug ${
            isActive ? 'text-white dark:text-[#1C1C1E]' : 'text-[#222225] dark:text-[#F2F3F5]'
          }`}
        >
          {category.name}
        </h3>

        <p
          className={`mt-1.5 text-xs leading-relaxed line-clamp-2 ${
            isActive
              ? 'text-white/75 dark:text-[#1C1C1E]/80'
              : 'text-[#56585E] dark:text-[#A1A5B0]'
          }`}
        >
          {category.description}
        </p>
      </div>

      <div
        className={`mt-4 pt-3 border-t flex items-center justify-between text-xs font-medium ${
          isActive
            ? 'border-white/15 text-[#F5AF19] dark:border-[#1C1C1E]/15 dark:text-[#1C1C1E]'
            : 'border-[#EAECEF] dark:border-[#2C2F36] text-[#222225] dark:text-[#F2F3F5]'
        }`}
      >
        <span>{category.domain}</span>
        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
    </motion.button>
  );
}
