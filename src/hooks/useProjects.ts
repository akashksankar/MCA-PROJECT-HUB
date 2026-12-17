import { useState, useMemo, useCallback } from 'react';
import type { Project, ProjectFilters } from '../types/project';
import {
  getAllProjects,
  getCategories,
  getCategoryProjectCounts,
  getPlatformStats,
  getStoredCustomProjects,
  getTopTechnologies,
  saveCustomProject,
} from '../services/projectService';
import { filterProjects, sortProjects } from '../utils/filterUtils';

const defaultFilters: ProjectFilters = {
  search: '',
  category: 'All',
  projectType: 'All',
  difficulty: 'All',
  technology: 'All',
  sortBy: 'latest',
};

export function useProjects() {
  const [customProjects, setCustomProjects] = useState<Project[]>(() => getStoredCustomProjects());
  const [filters, setFilters] = useState<ProjectFilters>(defaultFilters);

  const allProjects = useMemo(() => getAllProjects(customProjects), [customProjects]);
  const categories = useMemo(() => getCategories(), []);
  const categoryCounts = useMemo(() => getCategoryProjectCounts(allProjects), [allProjects]);
  const stats = useMemo(() => getPlatformStats(allProjects), [allProjects]);
  const topTechnologies = useMemo(() => getTopTechnologies(allProjects, 16), [allProjects]);

  const filteredProjects = useMemo(() => {
    const filtered = filterProjects(allProjects, filters);
    return sortProjects(filtered, filters.sortBy);
  }, [allProjects, filters]);

  const featuredProjects = useMemo(
    () => allProjects.filter((p) => p.featured).slice(0, 6),
    [allProjects]
  );

  const trendingProjects = useMemo(
    () =>
      [...allProjects]
        .filter((p) => p.trending)
        .sort((a, b) => b.popularity - a.popularity)
        .slice(0, 8),
    [allProjects]
  );

  const updateFilter = useCallback(
    <K extends keyof ProjectFilters>(key: K, value: ProjectFilters[K]) => {
      setFilters((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const resetFilters = useCallback(() => {
    setFilters(defaultFilters);
  }, []);

  const addCustomProject = useCallback((project: Project) => {
    const updated = saveCustomProject(project);
    setCustomProjects(updated);
  }, []);

  return {
    allProjects,
    filteredProjects,
    featuredProjects,
    trendingProjects,
    categories,
    categoryCounts,
    stats,
    topTechnologies,
    filters,
    setFilters,
    updateFilter,
    resetFilters,
    addCustomProject,
  };
}
