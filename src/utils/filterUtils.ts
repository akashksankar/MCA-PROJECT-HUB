import type { DifficultyLevel, Project, ProjectFilters, SortOption } from '../types/project';
import { matchesSearchQuery } from './searchUtils';

const difficultyRank: Record<DifficultyLevel, number> = {
  Beginner: 1,
  Intermediate: 2,
  Advanced: 3,
};

export function filterProjects(projects: Project[], filters: ProjectFilters): Project[] {
  return projects.filter((project) => {
    if (filters.category !== 'All' && project.category !== filters.category) {
      return false;
    }

    if (filters.projectType !== 'All' && project.projectType !== filters.projectType) {
      return false;
    }

    if (filters.difficulty !== 'All' && project.difficulty !== filters.difficulty) {
      return false;
    }

    if (filters.technology !== 'All') {
      const target = filters.technology.toLowerCase();
      const hasTech = project.techStack.some(
        (t) => t.toLowerCase() === target || t.toLowerCase().includes(target)
      );
      if (!hasTech) return false;
    }

    if (!matchesSearchQuery(project, filters.search)) {
      return false;
    }

    return true;
  });
}

export function sortProjects(projects: Project[], sortBy: SortOption): Project[] {
  const copy = [...projects];

  switch (sortBy) {
    case 'alphabetical':
      return copy.sort((a, b) => a.title.localeCompare(b.title));
    case 'difficulty':
      return copy.sort(
        (a, b) =>
          difficultyRank[a.difficulty] - difficultyRank[b.difficulty] ||
          b.popularity - a.popularity
      );
    case 'popular':
      return copy.sort((a, b) => b.popularity - a.popularity || a.title.localeCompare(b.title));
    case 'latest':
    default:
      return copy.sort(
        (a, b) =>
          new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime() ||
          b.popularity - a.popularity
      );
  }
}
