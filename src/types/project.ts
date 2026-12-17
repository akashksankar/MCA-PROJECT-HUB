export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type ProjectType =
  | 'Web'
  | 'Software'
  | 'AI/ML'
  | 'IoT/Hardware'
  | 'Mobile'
  | 'Research';

export type SortOption = 'latest' | 'alphabetical' | 'difficulty' | 'popular';

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  domain: 'AI & Data' | 'Web & Software' | 'Security & Systems' | 'Emerging Tech';
}

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  category: string;
  difficulty: DifficultyLevel;
  projectType: ProjectType;
  techStack: string[];
  popularity: number;
  addedAt: string;
  featured?: boolean;
  trending?: boolean;
  problemStatement: string;
  proposedSolution: string;
  objectives: string[];
  coreFeatures: string[];
  modules: string[];
  methodology: string;
  expectedOutcome: string;
  futureEnhancements: string[];
  isUserSubmitted?: boolean;
}

export interface ProjectFilters {
  search: string;
  category: string;
  projectType: 'All' | 'Web' | 'Software' | 'AI/ML' | 'IoT/Hardware' | 'Mobile' | 'Research';
  difficulty: 'All' | DifficultyLevel;
  technology: string;
  sortBy: SortOption;
}
