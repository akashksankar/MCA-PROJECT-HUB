import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Download, X, FileText } from 'lucide-react';
import type { Project } from '../types/project';
import { siteConfig } from '../config/siteConfig';
import { buildAbstractFilename } from '../services/pdfGenerator';

interface DownloadModalProps {
  project: Project | null;
  onClose: () => void;
  onConfirmDownload: (project: Project) => void;
}

export function DownloadModal({ project, onClose, onConfirmDownload }: DownloadModalProps) {
  const { developer } = siteConfig;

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
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="download-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
            className="relative z-10 w-full max-w-md bg-white dark:bg-[#1A1B1F] border border-[#D4D7DD] dark:border-[#2C2F36] rounded-2xl p-6 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close download modal"
              className="absolute top-4 right-4 w-8 h-8 rounded-lg flex items-center justify-center text-[#56585E] hover:text-[#222225] dark:text-[#A1A5B0] dark:hover:text-white hover:bg-[#F4F5F7] dark:hover:bg-[#22242A] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Target Document Summary */}
            <div className="flex items-start gap-3 pr-8">
              <div className="w-10 h-10 rounded-xl bg-[#F5AF19] text-[#1C1C1E] flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#56585E] dark:text-[#A1A5B0]">
                  Academic Abstract Ready
                </p>
                <h3
                  id="download-modal-title"
                  className="font-display text-base font-bold text-[#222225] dark:text-[#F2F3F5] truncate"
                >
                  {project.title}
                </h3>
                <p className="font-mono-tech text-[11px] text-[#56585E] dark:text-[#A1A5B0] truncate mt-0.5">
                  {buildAbstractFilename(project.title)} · A4 Times New Roman
                </p>
              </div>
            </div>

            {/* Compact Developer Support Card */}
            <div className="mt-5 rounded-xl bg-[#F4F5F7] dark:bg-[#22242A] border border-[#D4D7DD] dark:border-[#2C2F36] p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#222225] text-[#F5AF19] font-mono-tech text-xs font-bold flex items-center justify-center shrink-0">
                  AS
                </div>
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold text-[#222225] dark:text-[#F2F3F5]">
                    {developer.name}
                  </p>
                  <p className="text-xs text-[#56585E] dark:text-[#A1A5B0] truncate">
                    {developer.role}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-xs sm:text-sm text-[#222225] dark:text-[#F2F3F5] leading-relaxed">
                {developer.supportMessage}
              </p>
            </div>

            {/* Non-Blocking Actions */}
            <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
              <a
                href={developer.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#222225] text-white dark:bg-[#2C2F36] dark:text-[#F2F3F5] text-xs sm:text-sm font-semibold hover:bg-[#35353A] transition-colors whitespace-nowrap"
              >
                <Github className="w-4 h-4" />
                <span>{developer.githubLabel}</span>
              </a>

              <button
                type="button"
                onClick={() => onConfirmDownload(project)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#F5AF19] text-[#1C1C1E] text-xs sm:text-sm font-semibold hover:bg-[#E09C0B] transition-colors whitespace-nowrap cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Continue to Download</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
