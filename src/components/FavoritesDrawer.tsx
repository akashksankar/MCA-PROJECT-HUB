import { motion, AnimatePresence } from 'framer-motion';
import { X, Bookmark, Clock, Download, ArrowUpRight, Trash2 } from 'lucide-react';
import type { Project } from '../types/project';

interface FavoritesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  favoriteProjects: Project[];
  recentProjects: Project[];
  onExplore: (project: Project) => void;
  onDownloadAbstract: (project: Project) => void;
  onToggleFavorite: (id: string) => void;
  onClearFavorites: () => void;
  onClearRecent: () => void;
}

export function FavoritesDrawer({
  isOpen,
  onClose,
  favoriteProjects,
  recentProjects,
  onExplore,
  onDownloadAbstract,
  onToggleFavorite,
  onClearFavorites,
  onClearRecent,
}: FavoritesDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="saved-drawer-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="relative z-10 w-full max-w-md h-full overflow-y-auto bg-white dark:bg-[#1A1B1F] border-l border-[#D4D7DD] dark:border-[#2C2F36] p-6 shadow-2xl flex flex-col gap-6"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#EAECEF] dark:border-[#2C2F36]">
              <div>
                <h2
                  id="saved-drawer-title"
                  className="font-display text-lg font-bold text-[#222225] dark:text-[#F2F3F5]"
                >
                  Saved &amp; Recently Viewed
                </h2>
                <p className="text-xs text-[#56585E] dark:text-[#A1A5B0]">
                  Stored locally in your browser.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close saved drawer"
                className="p-2 rounded-lg text-[#56585E] hover:text-[#222225] dark:text-[#A1A5B0] dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Bookmarks */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 text-sm font-bold text-[#222225] dark:text-[#F2F3F5]">
                  <Bookmark className="w-4 h-4 text-[#F5AF19]" />
                  <span>Bookmarks ({favoriteProjects.length})</span>
                </div>
                {favoriteProjects.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearFavorites}
                    className="inline-flex items-center gap-1 text-xs text-[#56585E] hover:text-rose-600 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Clear</span>
                  </button>
                )}
              </div>

              {favoriteProjects.length === 0 ? (
                <p className="text-xs text-[#56585E] dark:text-[#A1A5B0] py-4 px-3 rounded-xl bg-[#F4F5F7] dark:bg-[#22242A]">
                  Bookmark any project card to build your shortlist for review.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {favoriteProjects.map((proj) => (
                    <div
                      key={proj.id}
                      className="p-3.5 rounded-xl border border-[#D4D7DD] dark:border-[#2C2F36] bg-[#F4F5F7] dark:bg-[#22242A]"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onExplore(proj);
                          }}
                          className="text-left font-display text-sm font-bold text-[#222225] dark:text-[#F2F3F5] hover:text-[#D48E00] dark:hover:text-[#F5AF19] cursor-pointer"
                        >
                          {proj.title}
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleFavorite(proj.id)}
                          aria-label="Remove bookmark"
                          className="text-[#F5AF19] shrink-0 cursor-pointer"
                        >
                          <Bookmark className="w-4 h-4 fill-current" />
                        </button>
                      </div>
                      <p className="mt-1 text-xs text-[#56585E] dark:text-[#A1A5B0]">
                        {proj.category} · {proj.difficulty}
                      </p>
                      <div className="mt-2.5 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onExplore(proj);
                          }}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#222225] dark:text-[#F2F3F5] hover:underline cursor-pointer"
                        >
                          <span>Details</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </button>
                        <span className="text-[#D4D7DD]">|</span>
                        <button
                          type="button"
                          onClick={() => onDownloadAbstract(proj)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#C28100] dark:text-[#F5AF19] hover:underline cursor-pointer"
                        >
                          <Download className="w-3 h-3" />
                          <span>Abstract</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Recently Viewed */}
            <div className="pt-4 border-t border-[#EAECEF] dark:border-[#2C2F36]">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 text-sm font-bold text-[#222225] dark:text-[#F2F3F5]">
                  <Clock className="w-4 h-4 text-[#F5AF19]" />
                  <span>Recently Viewed ({recentProjects.length})</span>
                </div>
                {recentProjects.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearRecent}
                    className="inline-flex items-center gap-1 text-xs text-[#56585E] hover:text-rose-600 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Clear</span>
                  </button>
                )}
              </div>

              {recentProjects.length === 0 ? (
                <p className="text-xs text-[#56585E] dark:text-[#A1A5B0] py-4 px-3 rounded-xl bg-[#F4F5F7] dark:bg-[#22242A]">
                  Projects you inspect will appear here for quick return.
                </p>
              ) : (
                <div className="space-y-2">
                  {recentProjects.map((proj) => (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => {
                        onClose();
                        onExplore(proj);
                      }}
                      className="w-full text-left p-3 rounded-xl border border-[#EAECEF] dark:border-[#2C2F36] hover:border-[#F5AF19] transition-colors cursor-pointer"
                    >
                      <p className="text-sm font-semibold text-[#222225] dark:text-[#F2F3F5] truncate">
                        {proj.title}
                      </p>
                      <p className="text-xs text-[#56585E] dark:text-[#A1A5B0] mt-0.5">
                        {proj.category} · {proj.projectType}
                      </p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
