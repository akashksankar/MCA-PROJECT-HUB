import part1 from './projects_part1.json';
import part2 from './projects_part2.json';
import categoriesData from './categories.json';
import type { Category, Project } from '../types/project';

export const baseProjects: Project[] = [...(part1 as Project[]), ...(part2 as Project[])];
export const categories: Category[] = categoriesData as Category[];
