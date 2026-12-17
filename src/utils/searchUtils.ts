import type { Project } from '../types/project';

export interface SearchSuggestion {
  label: string;
  type: 'Project' | 'Category' | 'Technology';
  value: string;
}

export function matchesSearchQuery(project: Project, rawQuery: string): boolean {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return true;

  const tokens = query.split(/\s+/).filter(Boolean);
  const haystack = [
    project.title,
    project.shortDescription,
    project.category,
    project.projectType,
    project.difficulty,
    project.problemStatement,
    project.proposedSolution,
    ...project.techStack,
    ...project.coreFeatures,
  ]
    .join(' ')
    .toLowerCase();

  return tokens.every((token) => haystack.includes(token));
}

export function buildSearchSuggestions(
  projects: Project[],
  categoryNames: string[],
  rawQuery: string,
  limit = 8
): SearchSuggestion[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return [];

  const suggestions: SearchSuggestion[] = [];
  const seen = new Set<string>();

  for (const cat of categoryNames) {
    if (cat.toLowerCase().includes(query) && !seen.has(`cat:${cat}`)) {
      seen.add(`cat:${cat}`);
      suggestions.push({ label: cat, type: 'Category', value: cat });
    }
  }

  const techSet = new Set<string>();
  for (const p of projects) {
    for (const tech of p.techStack) {
      if (tech.toLowerCase().includes(query)) {
        techSet.add(tech);
      }
    }
  }
  for (const tech of Array.from(techSet).slice(0, 4)) {
    if (!seen.has(`tech:${tech}`)) {
      seen.add(`tech:${tech}`);
      suggestions.push({ label: tech, type: 'Technology', value: tech });
    }
  }

  for (const p of projects) {
    if (
      p.title.toLowerCase().includes(query) ||
      p.shortDescription.toLowerCase().includes(query)
    ) {
      if (!seen.has(`proj:${p.id}`)) {
        seen.add(`proj:${p.id}`);
        suggestions.push({ label: p.title, type: 'Project', value: p.title });
      }
    }
    if (suggestions.length >= limit) break;
  }

  return suggestions.slice(0, limit);
}
