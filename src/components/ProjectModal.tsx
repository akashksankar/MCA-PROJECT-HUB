import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Download,
  Bookmark,
  Share2,
  ExternalLink,
  CheckCircle2,
  Layers,
  Target,
  Lightbulb,
  Compass,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '../types/project';

interface ProjectModalProps {
  project: Project | null;
  isFavorite: boolean;
  onClose: () => void;
  onDownloadAbstract: (project: Project) => void;
  onToggleFavorite: (id: string) => void;
  onShare: (project: Project) => void;
}

export function ProjectModal({
  project,
  isFavorite,
  onClose,
  onDownloadAbstract,
  onToggleFavorite,
  onShare,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#1A1B1F] border border-[#D4D7DD] dark:border-[#2C2F36] rounded-2xl shadow-2xl"
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-10 bg-white/95 dark:bg-[#1A1B1F]/95 backdrop-blur-sm border-b border-[#EAECEF] dark:border-[#2C2F36] px-6 py-4 flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#56585E] dark:text-[#A1A5B0]">
                  <span className="font-semibold text-[#C28100] dark:text-[#F5AF19]">
                    {project.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{project.difficulty}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.projectType}</span>
                </div>
                <h2
                  id="project-modal-title"
                  className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-[#222225] dark:text-[#F2F3F5] leading-tight"
                >
                  {project.title}
                </h2>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <Link
                  to={`/project/${project.id}`}
                  onClick={onClose}
                  title="Open full project page"
                  className="p-2 rounded-lg text-[#56585E] hover:text-[#222225] dark:text-[#A1A5B0] dark:hover:text-white hover:bg-[#F4F5F7] dark:hover:bg-[#22242A] transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => onToggleFavorite(project.id)}
                  aria-label="Bookmark project"
                  className={`p-2 rounded-lg transition-colors cursor-pointer ${
                    isFavorite
                      ? 'text-[#F5AF19] bg-[#F5AF19]/15'
                      : 'text-[#56585E] hover:text-[#222225] dark:text-[#A1A5B0] dark:hover:text-white hover:bg-[#F4F5F7] dark:hover:bg-[#22242A]'
                  }`}
                >
                  <Bookmark className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={() => onShare(project)}
                  aria-label="Copy share link"
                  className="p-2 rounded-lg text-[#56585E] hover:text-[#222225] dark:text-[#A1A5B0] dark:hover:text-white hover:bg-[#F4F5F7] dark:hover:bg-[#22242A] transition-colors cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="p-2 rounded-lg text-[#56585E] hover:text-[#222225] dark:text-[#A1A5B0] dark:hover:text-white hover:bg-[#F4F5F7] dark:hover:bg-[#22242A] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6">
              {/* Overview */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#56585E] dark:text-[#A1A5B0]">
                  Project Overview
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#222225] dark:text-[#F2F3F5] leading-relaxed">
                  {project.shortDescription}
                </p>
              </div>

              {/* Problem Statement & Proposed Solution */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-[#EAECEF] dark:border-[#2C2F36]">
                <div>
                  <h3 className="text-sm font-bold text-[#222225] dark:text-[#F2F3F5]">
                    Problem Statement
                  </h3>
                  <p className="mt-1.5 text-sm text-[#56585E] dark:text-[#A1A5B0] leading-relaxed">
                    {project.problemStatement}
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#222225] dark:text-[#F2F3F5]">
                    Proposed Solution
                  </h3>
                  <p className="mt-1.5 text-sm text-[#56585E] dark:text-[#A1A5B0] leading-relaxed">
                    {project.proposedSolution}
                  </p>
                </div>
              </div>

              {/* Key Objectives & Core Features */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-[#EAECEF] dark:border-[#2C2F36]">
                <div>
                  <div className="flex items-center gap-2 text-sm font-bold text-[#222225] dark:text-[#F2F3F5]">
                    <Target className="w-4 h-4 text-[#F5AF19]" />
                    <span>Key Objectives</span>
                  </div>
                  <ul className="mt-2.5 space-y-2">
                    {project.objectives.map((obj, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-sm text-[#56585E] dark:text-[#A1A5B0]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#F5AF19] shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-sm font-bold text-[#222225] dark:text-[#F2F3F5]">
                    <Lightbulb className="w-4 h-4 text-[#F5AF19]" />
                    <span>Core Features</span>
                  </div>
                  <ul className="mt-2.5 space-y-2">
                    {project.coreFeatures.map((feat, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-sm text-[#56585E] dark:text-[#A1A5B0]"
                      >
                        <span className="font-mono-tech text-xs font-bold text-[#F5AF19] mt-0.5">
                          0{idx + 1}.
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Possible Modules & Suggested Stack */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-[#EAECEF] dark:border-[#2C2F36]">
                <div>
                  <div className="flex items-center gap-2 text-sm font-bold text-[#222225] dark:text-[#F2F3F5]">
                    <Layers className="w-4 h-4 text-[#F5AF19]" />
                    <span>Possible Modules</span>
                  </div>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-[#56585E] dark:text-[#A1A5B0]">
                    {project.modules.map((mod, idx) => (
                      <li key={idx}>• {mod}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#222225] dark:text-[#F2F3F5]">
                    Suggested Technology Stack
                  </h3>
                  <p className="mt-2 font-mono-tech text-xs sm:text-sm text-[#222225] dark:text-[#F2F3F5] leading-relaxed">
                    {project.techStack.join(' · ')}
                  </p>

                  <h3 className="mt-4 text-sm font-bold text-[#222225] dark:text-[#F2F3F5]">
                    Difficulty &amp; Type
                  </h3>
                  <p className="mt-1 text-sm text-[#56585E] dark:text-[#A1A5B0]">
                    {project.difficulty} level · {project.projectType} implementation
                  </p>
                </div>
              </div>

              {/* Expected Outcome & Future Enhancements */}
              <div className="pt-4 border-t border-[#EAECEF] dark:border-[#2C2F36] space-y-4">
                <div>
                  <h3 className="text-sm font-bold text-[#222225] dark:text-[#F2F3F5]">
                    Expected Outcome
                  </h3>
                  <p className="mt-1.5 text-sm text-[#56585E] dark:text-[#A1A5B0] leading-relaxed">
                    {project.expectedOutcome}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-sm font-bold text-[#222225] dark:text-[#F2F3F5]">
                    <Compass className="w-4 h-4 text-[#F5AF19]" />
                    <span>Future Enhancements</span>
                  </div>
                  <ul className="mt-2 space-y-1 text-sm text-[#56585E] dark:text-[#A1A5B0]">
                    {project.futureEnhancements.map((item, idx) => (
                      <li key={idx}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="sticky bottom-0 bg-[#F4F5F7] dark:bg-[#22242A] border-t border-[#D4D7DD] dark:border-[#2C2F36] px-6 py-4 flex flex-wrap items-center justify-between gap-3">
              <Link
                to={`/project/${project.id}`}
                onClick={onClose}
                className="text-xs sm:text-sm font-semibold text-[#222225] dark:text-[#F2F3F5] hover:underline"
              >
                Open Dedicated Project Page →
              </Link>
              <button
                type="button"
                onClick={() => onDownloadAbstract(project)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F5AF19] text-[#1C1C1E] text-xs sm:text-sm font-semibold hover:bg-[#E09C0B] transition-colors whitespace-nowrap cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Academic Abstract</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
