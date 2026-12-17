import { baseProjects, categories } from '../data/projects';
import type { Category, Project } from '../types/project';

const CUSTOM_PROJECTS_KEY = 'mca_hub_custom_projects_v1';

export interface PlatformStats {
  totalProjects: number;
  totalCategories: number;
  technologiesCovered: number;
  academicDomains: number;
}

export function getStoredCustomProjects(): Project[] {
  try {
    const raw = localStorage.getItem(CUSTOM_PROJECTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCustomProject(project: Project): Project[] {
  const existing = getStoredCustomProjects();
  const updated = [project, ...existing];
  try {
    localStorage.setItem(CUSTOM_PROJECTS_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors cleanly
  }
  return updated;
}

export function getAllProjects(customProjects: Project[] = []): Project[] {
  return [...customProjects, ...baseProjects];
}

export function getCategories(): Category[] {
  return categories;
}

export function getCategoryProjectCounts(projects: Project[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const cat of categories) {
    counts[cat.name] = 0;
  }
  for (const project of projects) {
    counts[project.category] = (counts[project.category] || 0) + 1;
  }
  return counts;
}

export function getPlatformStats(projects: Project[]): PlatformStats {
  const techSet = new Set<string>();
  const domainSet = new Set<string>();

  for (const project of projects) {
    for (const tech of project.techStack) {
      techSet.add(tech.trim());
    }
  }
  for (const cat of categories) {
    domainSet.add(cat.domain);
  }

  return {
    totalProjects: projects.length,
    totalCategories: categories.length,
    technologiesCovered: techSet.size,
    academicDomains: domainSet.size,
  };
}

export function getTopTechnologies(projects: Project[], limit = 16): { name: string; count: number }[] {
  const map = new Map<string, number>();
  for (const project of projects) {
    for (const tech of project.techStack) {
      const normalized = tech.trim();
      map.set(normalized, (map.get(normalized) || 0) + 1);
    }
  }
  return Array.from(map.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
    .slice(0, limit);
}

export function getProjectById(projects: Project[], id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}
