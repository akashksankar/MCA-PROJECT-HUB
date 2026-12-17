import { useState, useMemo, useCallback, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';
import type { Project } from './types/project';
import { useProjects } from './hooks/useProjects';
import { useFavorites } from './hooks/useFavorites';
import { useRecentlyViewed } from './hooks/useRecentlyViewed';
import { useComparison } from './hooks/useComparison';
import { useTheme } from './hooks/useTheme';
import { buildSearchSuggestions } from './utils/searchUtils';
import { generateProjectAbstractPdf } from './services/pdfGenerator';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LoadingSkeleton } from './components/LoadingSkeleton';
import { ProjectModal } from './components/ProjectModal';
import { DownloadModal } from './components/DownloadModal';
import { ComparisonDrawer } from './components/ComparisonDrawer';
import { SuggestProjectModal } from './components/SuggestProjectModal';
import { FavoritesDrawer } from './components/FavoritesDrawer';
import { Home } from './pages/Home';

const Explore = lazy(() => import('./pages/Explore').then((m) => ({ default: m.Explore })));
const Categories = lazy(() => import('./pages/Categories').then((m) => ({ default: m.Categories })));
const ProjectDetails = lazy(() =>
  import('./pages/ProjectDetails').then((m) => ({ default: m.ProjectDetails }))
);
const About = lazy(() => import('./pages/About').then((m) => ({ default: m.About })));

function AppShell() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const {
    allProjects,
    filteredProjects,
    featuredProjects,
    trendingProjects,
    categories,
    categoryCounts,
    stats,
    topTechnologies,
    filters,
    updateFilter,
    resetFilters,
    addCustomProject,
  } = useProjects();

  const { favoriteIds, toggleFavorite, isFavorite, clearFavorites } = useFavorites();
  const { recentIds, markViewed, clearRecent } = useRecentlyViewed();
  const { compareIds, toggleCompare, removeCompare, clearCompare, isComparing } = useComparison();

  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [downloadTarget, setDownloadTarget] = useState<Project | null>(null);
  const [compareOpen, setCompareOpen] = useState(false);
  const [suggestOpen, setSuggestOpen] = useState(false);
  const [favoritesOpen, setFavoritesOpen] = useState(false);

  const suggestions = useMemo(
    () =>
      buildSearchSuggestions(
        allProjects,
        categories.map((c) => c.name),
        filters.search
      ),
    [allProjects, categories, filters.search]
  );

  const favoriteProjects = useMemo(
    () => favoriteIds.map((id) => allProjects.find((p) => p.id === id)).filter((p): p is Project => Boolean(p)),
    [favoriteIds, allProjects]
  );

  const recentProjects = useMemo(
    () => recentIds.map((id) => allProjects.find((p) => p.id === id)).filter((p): p is Project => Boolean(p)),
    [recentIds, allProjects]
  );

  const comparedProjects = useMemo(
    () => compareIds.map((id) => allProjects.find((p) => p.id === id)).filter((p): p is Project => Boolean(p)),
    [compareIds, allProjects]
  );

  const handleExploreProject = useCallback(
    (project: Project) => {
      markViewed(project.id);
      setActiveProject(project);
    },
    [markViewed]
  );

  const handleOpenDownloadModal = useCallback((project: Project) => {
    setDownloadTarget(project);
  }, []);

  const handleConfirmPdfDownload = useCallback((project: Project) => {
    const result = generateProjectAbstractPdf(project);
    setDownloadTarget(null);
    if (result.success) {
      toast.success(`Downloaded ${result.filename} (${result.wordCount} words)`);
    } else {
      toast.error(result.error || 'Could not generate PDF abstract.');
    }
  }, []);

  const handleToggleFavorite = useCallback(
    (id: string) => {
      const currentlyFav = isFavorite(id);
      toggleFavorite(id);
      toast.success(currentlyFav ? 'Removed from saved projects' : 'Saved to bookmarks');
    },
    [isFavorite, toggleFavorite]
  );

  const handleToggleCompare = useCallback(
    (id: string) => {
      const { added, limitReached } = toggleCompare(id);
      if (limitReached) {
        toast.error('You can compare up to 3 projects at once.');
      } else if (added) {
        toast.success('Added to project comparison');
      } else {
        toast('Removed from comparison');
      }
    },
    [toggleCompare]
  );

  const handleShareProject = useCallback(async (project: Project) => {
    const shareUrl = `${window.location.origin}/project/${project.id}`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: project.title,
          text: project.shortDescription,
          url: shareUrl,
        });
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      toast.success('Project link copied to clipboard');
    } catch {
      try {
        await navigator.clipboard.writeText(shareUrl);
        toast.success('Project link copied to clipboard');
      } catch {
        toast.error('Unable to copy link in this browser');
      }
    }
  }, []);

  const handleRandomProject = useCallback(() => {
    if (allProjects.length === 0) return;
    const pick = allProjects[Math.floor(Math.random() * allProjects.length)];
    handleExploreProject(pick);
    toast(`Suggested: ${pick.title}`, { icon: '🎲' });
  }, [allProjects, handleExploreProject]);

  const handleAddCustomProject = useCallback(
    (project: Project) => {
      addCustomProject(project);
      toast.success(`Added "${project.title}" to catalog!`);
      navigate(`/project/${project.id}`);
    },
    [addCustomProject, navigate]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#EAECEF] dark:bg-[#121316] text-[#222225] dark:text-[#F2F3F5] transition-colors duration-200">
      <Navbar onOpenSuggestModal={() => setSuggestOpen(true)} />

      <main className="flex-1">
        <Suspense
          fallback={
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <LoadingSkeleton count={6} />
            </div>
          }
        >
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  allProjects={allProjects}
                  filteredProjects={filteredProjects}
                  featuredProjects={featuredProjects}
                  trendingProjects={trendingProjects}
                  categories={categories}
                  categoryCounts={categoryCounts}
                  stats={stats}
                  topTechnologies={topTechnologies}
                  filters={filters}
                  suggestions={suggestions}
                  onUpdateFilter={updateFilter}
                  onResetFilters={resetFilters}
                  onExploreProject={handleExploreProject}
                  onDownloadAbstract={handleOpenDownloadModal}
                  isFavorite={isFavorite}
                  isComparing={isComparing}
                  onToggleFavorite={handleToggleFavorite}
                  onToggleCompare={handleToggleCompare}
                  onShareProject={handleShareProject}
                  onRandomProject={handleRandomProject}
                  favoritesCount={favoriteIds.length}
                  onOpenFavorites={() => setFavoritesOpen(true)}
                  onOpenSuggestModal={() => setSuggestOpen(true)}
                  theme={theme}
                  onToggleTheme={toggleTheme}
                />
              }
            />
            <Route
              path="/explore"
              element={
                <Explore
                  filteredProjects={filteredProjects}
                  categories={categories}
                  topTechnologies={topTechnologies}
                  filters={filters}
                  suggestions={suggestions}
                  onUpdateFilter={updateFilter}
                  onResetFilters={resetFilters}
                  onExploreProject={handleExploreProject}
                  onDownloadAbstract={handleOpenDownloadModal}
                  isFavorite={isFavorite}
                  isComparing={isComparing}
                  onToggleFavorite={handleToggleFavorite}
                  onToggleCompare={handleToggleCompare}
                  onShareProject={handleShareProject}
                />
              }
            />
            <Route
              path="/categories"
              element={
                <Categories
                  categories={categories}
                  categoryCounts={categoryCounts}
                  onSelectCategory={(cat) => updateFilter('category', cat)}
                />
              }
            />
            <Route
              path="/project/:id"
              element={
                <ProjectDetails
                  allProjects={allProjects}
                  onDownloadAbstract={handleOpenDownloadModal}
                  isFavorite={isFavorite}
                  isComparing={isComparing}
                  onToggleFavorite={handleToggleFavorite}
                  onToggleCompare={handleToggleCompare}
                  onShareProject={handleShareProject}
                  onMarkViewed={markViewed}
                  onExploreProject={handleExploreProject}
                />
              }
            />
            <Route path="/about" element={<About stats={stats} />} />
            <Route
              path="*"
              element={
                <Home
                  allProjects={allProjects}
                  filteredProjects={filteredProjects}
                  featuredProjects={featuredProjects}
                  trendingProjects={trendingProjects}
                  categories={categories}
                  categoryCounts={categoryCounts}
                  stats={stats}
                  topTechnologies={topTechnologies}
                  filters={filters}
                  suggestions={suggestions}
                  onUpdateFilter={updateFilter}
                  onResetFilters={resetFilters}
                  onExploreProject={handleExploreProject}
                  onDownloadAbstract={handleOpenDownloadModal}
                  isFavorite={isFavorite}
                  isComparing={isComparing}
                  onToggleFavorite={handleToggleFavorite}
                  onToggleCompare={handleToggleCompare}
                  onShareProject={handleShareProject}
                  onRandomProject={handleRandomProject}
                  favoritesCount={favoriteIds.length}
                  onOpenFavorites={() => setFavoritesOpen(true)}
                  onOpenSuggestModal={() => setSuggestOpen(true)}
                  theme={theme}
                  onToggleTheme={toggleTheme}
                />
              }
            />
          </Routes>
        </Suspense>
      </main>

      <Footer theme={theme} onToggleTheme={toggleTheme} />

      {/* Interactive Modals & Drawers */}
      <ProjectModal
        project={activeProject}
        isFavorite={activeProject ? isFavorite(activeProject.id) : false}
        onClose={() => setActiveProject(null)}
        onDownloadAbstract={handleOpenDownloadModal}
        onToggleFavorite={handleToggleFavorite}
        onShare={handleShareProject}
      />

      <DownloadModal
        project={downloadTarget}
        onClose={() => setDownloadTarget(null)}
        onConfirmDownload={handleConfirmPdfDownload}
      />

      <ComparisonDrawer
        projects={comparedProjects}
        isOpen={compareOpen}
        onOpen={() => setCompareOpen(true)}
        onClose={() => setCompareOpen(false)}
        onRemove={removeCompare}
        onClear={() => {
          clearCompare();
          setCompareOpen(false);
        }}
        onDownloadAbstract={handleOpenDownloadModal}
      />

      <SuggestProjectModal
        isOpen={suggestOpen}
        categories={categories}
        onClose={() => setSuggestOpen(false)}
        onSubmitProject={handleAddCustomProject}
      />

      <FavoritesDrawer
        isOpen={favoritesOpen}
        onClose={() => setFavoritesOpen(false)}
        favoriteProjects={favoriteProjects}
        recentProjects={recentProjects}
        onExplore={handleExploreProject}
        onDownloadAbstract={handleOpenDownloadModal}
        onToggleFavorite={handleToggleFavorite}
        onClearFavorites={clearFavorites}
        onClearRecent={clearRecent}
      />

      <Toaster
        position="bottom-center"
        toastOptions={{
          duration: 3200,
          style: {
            background: '#222225',
            color: '#F2F3F5',
            fontSize: '13px',
            borderRadius: '10px',
          },
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}
