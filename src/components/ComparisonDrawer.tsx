import { motion, AnimatePresence } from 'framer-motion';
import { X, GitCompareArrows, Download, Trash2 } from 'lucide-react';
import type { Project } from '../types/project';

interface ComparisonDrawerProps {
  projects: Project[];
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  onDownloadAbstract: (project: Project) => void;
}

export function ComparisonDrawer({
  projects,
  isOpen,
  onOpen,
  onClose,
  onRemove,
  onClear,
  onDownloadAbstract,
}: ComparisonDrawerProps) {
  if (projects.length === 0) return null;

  return (
    <>
      {/* Compact Floating Comparison Dock (Bottom Right, low-profile) */}
      {!isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-4 right-4 z-40"
        >
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#222225] text-white dark:bg-[#F5AF19] dark:text-[#1C1C1E] shadow-xl border border-[#D4D7DD]/20 text-xs sm:text-sm font-semibold hover:scale-[1.02] transition-transform cursor-pointer"
          >
            <GitCompareArrows className="w-4 h-4 text-[#F5AF19] dark:text-[#1C1C1E]" />
            <span>Compare ({projects.length}/3)</span>
          </button>
        </motion.div>
      )}

      {/* Comparison Modal */}
      <AnimatePresence>
        {isOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="compare-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-black/55 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="relative z-10 w-full max-w-5xl max-h-[88vh] overflow-y-auto bg-white dark:bg-[#1A1B1F] border border-[#D4D7DD] dark:border-[#2C2F36] rounded-2xl p-6 shadow-2xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EAECEF] dark:border-[#2C2F36]">
                <div>
                  <h2
                    id="compare-modal-title"
                    className="font-display text-xl font-bold text-[#222225] dark:text-[#F2F3F5]"
                  >
                    Side-by-Side Project Comparison
                  </h2>
                  <p className="text-xs text-[#56585E] dark:text-[#A1A5B0]">
                    Compare difficulty, project type, technology stack, and expected outcomes.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onClear}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D4D7DD] dark:border-[#2C2F36] text-xs font-medium text-[#56585E] hover:text-rose-600 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear All</span>
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close comparison"
                    className="p-2 rounded-lg text-[#56585E] hover:text-[#222225] dark:text-[#A1A5B0] dark:hover:text-white cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="mt-5 overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead>
                    <tr className="border-b border-[#EAECEF] dark:border-[#2C2F36]">
                      <th className="py-3 pr-4 text-xs font-semibold text-[#56585E] dark:text-[#A1A5B0] w-36">
                        Attribute
                      </th>
                      {projects.map((p) => (
                        <th key={p.id} className="py-3 px-4 align-top">
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-display text-sm font-bold text-[#222225] dark:text-[#F2F3F5]">
                              {p.title}
                            </span>
                            <button
                              type="button"
                              onClick={() => onRemove(p.id)}
                              aria-label={`Remove ${p.title}`}
                              className="text-[#56585E] hover:text-rose-600 cursor-pointer shrink-0"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EAECEF] dark:divide-[#2C2F36] text-xs sm:text-sm">
                    <tr>
                      <td className="py-3 pr-4 font-semibold text-[#56585E] dark:text-[#A1A5B0]">
                        Category
                      </td>
                      {projects.map((p) => (
                        <td key={p.id} className="py-3 px-4 text-[#222225] dark:text-[#F2F3F5]">
                          {p.category}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-semibold text-[#56585E] dark:text-[#A1A5B0]">
                        Difficulty
                      </td>
                      {projects.map((p) => (
                        <td key={p.id} className="py-3 px-4 font-semibold text-[#222225] dark:text-[#F5AF19]">
                          {p.difficulty}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-semibold text-[#56585E] dark:text-[#A1A5B0]">
                        Project Type
                      </td>
                      {projects.map((p) => (
                        <td key={p.id} className="py-3 px-4 text-[#222225] dark:text-[#F2F3F5]">
                          {p.projectType}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-semibold text-[#56585E] dark:text-[#A1A5B0]">
                        Tech Stack
                      </td>
                      {projects.map((p) => (
                        <td
                          key={p.id}
                          className="py-3 px-4 font-mono-tech text-xs text-[#56585E] dark:text-[#A1A5B0]"
                        >
                          {p.techStack.join(' · ')}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-semibold text-[#56585E] dark:text-[#A1A5B0]">
                        Core Features
                      </td>
                      {projects.map((p) => (
                        <td key={p.id} className="py-3 px-4 text-xs text-[#56585E] dark:text-[#A1A5B0] align-top">
                          <ul className="space-y-1">
                            {p.coreFeatures.slice(0, 3).map((f, i) => (
                              <li key={i}>• {f}</li>
                            ))}
                          </ul>
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-semibold text-[#56585E] dark:text-[#A1A5B0]">
                        Abstract PDF
                      </td>
                      {projects.map((p) => (
                        <td key={p.id} className="py-3 px-4">
                          <button
                            type="button"
                            onClick={() => onDownloadAbstract(p)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F5AF19] text-[#1C1C1E] text-xs font-semibold hover:bg-[#E09C0B] transition-colors cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Download</span>
                          </button>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
