import { motion } from 'framer-motion';
import {
  Bookmark,
  Download,
  ArrowUpRight,
  GitCompareArrows,
  Share2,
  SignalLow,
  SignalMedium,
  SignalHigh,
} from 'lucide-react';
import type { DifficultyLevel, Project } from '../types/project';

interface ProjectCardProps {
  project: Project;
  isFavorite: boolean;
  isComparing: boolean;
  onExplore: (project: Project) => void;
  onDownloadAbstract: (project: Project) => void;
  onToggleFavorite: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onShare: (project: Project) => void;
  index?: number;
}

function DifficultyIndicator({ level }: { level: DifficultyLevel }) {
  if (level === 'Beginner') {
    return (
      <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium">
        <SignalLow className="w-3.5 h-3.5" />
        <span>Beginner</span>
      </span>
    );
  }
  if (level === 'Intermediate') {
    return (
      <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400 font-medium">
        <SignalMedium className="w-3.5 h-3.5" />
        <span>Intermediate</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-rose-700 dark:text-rose-400 font-medium">
      <SignalHigh className="w-3.5 h-3.5" />
      <span>Advanced</span>
    </span>
  );
}

export function ProjectCard({
  project,
  isFavorite,
  isComparing,
  onExplore,
  onDownloadAbstract,
  onToggleFavorite,
  onToggleCompare,
  onShare,
  index = 0,
}: ProjectCardProps) {
  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, delay: Math.min(index * 0.02, 0.2) }}
      whileHover={{ y: -3 }}
      className={`group bg-white dark:bg-[#1A1B1F] border rounded-xl p-5 flex flex-col justify-between transition-colors ${
        isComparing
          ? 'border-[#F5AF19] ring-1 ring-[#F5AF19]'
          : 'border-[#D4D7DD] dark:border-[#2C2F36] hover:border-[#222225] dark:hover:border-[#F5AF19]'
      }`}
    >
      <div>
        {/* Top Metadata Row: Unboxed clean typography with separators + compact action icons */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-[#56585E] dark:text-[#A1A5B0]">
            <span className="font-medium text-[#222225] dark:text-[#F2F3F5]">
              {project.category}
            </span>
            <span aria-hidden="true">·</span>
            <DifficultyIndicator level={project.difficulty} />
            <span aria-hidden="true">·</span>
            <span>{project.projectType}</span>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => onToggleCompare(project.id)}
              aria-label={isComparing ? 'Remove from comparison' : 'Add to comparison'}
              title={isComparing ? 'Remove from comparison' : 'Compare project'}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                isComparing
                  ? 'bg-[#F5AF19] text-[#1C1C1E]'
                  : 'text-[#56585E] dark:text-[#A1A5B0] hover:bg-[#F4F5F7] dark:hover:bg-[#22242A] hover:text-[#222225] dark:hover:text-white'
              }`}
            >
              <GitCompareArrows className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onToggleFavorite(project.id)}
              aria-label={isFavorite ? 'Remove bookmark' : 'Bookmark project'}
              title={isFavorite ? 'Saved in bookmarks' : 'Bookmark project'}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                isFavorite
                  ? 'text-[#F5AF19] bg-[#F5AF19]/15'
                  : 'text-[#56585E] dark:text-[#A1A5B0] hover:bg-[#F4F5F7] dark:hover:bg-[#22242A] hover:text-[#222225] dark:hover:text-white'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
            <button
              type="button"
              onClick={() => onShare(project)}
              aria-label="Share project link"
              title="Copy share link"
              className="p-1.5 rounded-lg text-[#56585E] dark:text-[#A1A5B0] hover:bg-[#F4F5F7] dark:hover:bg-[#22242A] hover:text-[#222225] dark:hover:text-white transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Clickable Title */}
        <h3 className="mt-3 font-display text-lg font-bold text-[#222225] dark:text-[#F2F3F5] leading-snug">
          <button
            type="button"
            onClick={() => onExplore(project)}
            className="text-left hover:text-[#D48E00] dark:hover:text-[#F5AF19] transition-colors cursor-pointer focus:outline-none focus-visible:underline"
          >
            {project.title}
          </button>
        </h3>

        {/* Short Concept Description */}
        <p className="mt-2 text-sm text-[#56585E] dark:text-[#A1A5B0] leading-relaxed line-clamp-3">
          {project.shortDescription}
        </p>

        {/* Suggested Technology Stack (clean inline mono tokens, no pill clutter) */}
        <div className="mt-4 pt-3 border-t border-[#EAECEF] dark:border-[#2C2F36]">
          <p className="font-mono-tech text-xs text-[#56585E] dark:text-[#A1A5B0] truncate">
            {project.techStack.join(' / ')}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-4 grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => onExplore(project)}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border border-[#D4D7DD] dark:border-[#2C2F36] bg-[#F4F5F7] dark:bg-[#22242A] text-xs font-semibold text-[#222225] dark:text-[#F2F3F5] hover:border-[#222225] dark:hover:border-[#F5AF19] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>View Details</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={() => onDownloadAbstract(project)}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-[#F5AF19] text-[#1C1C1E] text-xs font-semibold hover:bg-[#E09C0B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Abstract PDF</span>
        </button>
      </div>
    </motion.article>
  );
}
