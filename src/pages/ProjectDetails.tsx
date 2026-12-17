import { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Download,
  Bookmark,
  Share2,
  GitCompareArrows,
  CheckCircle2,
  Layers,
  Target,
  Lightbulb,
  Compass,
} from 'lucide-react';
import type { Project } from '../types/project';
import { SectionDivider } from '../components/SectionDivider';
import { ProjectCard } from '../components/ProjectCard';

interface ProjectDetailsProps {
  allProjects: Project[];
  onDownloadAbstract: (project: Project) => void;
  isFavorite: (id: string) => boolean;
  isComparing: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onShareProject: (project: Project) => void;
  onMarkViewed: (id: string) => void;
  onExploreProject: (project: Project) => void;
}

export function ProjectDetails({
  allProjects,
  onDownloadAbstract,
  isFavorite,
  isComparing,
  onToggleFavorite,
  onToggleCompare,
  onShareProject,
  onMarkViewed,
  onExploreProject,
}: ProjectDetailsProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const project = allProjects.find((p) => p.id === id);

  useEffect(() => {
    if (project) {
      onMarkViewed(project.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [project, onMarkViewed]);

  if (!project) {
    return (
      <div className="py-20 max-w-3xl mx-auto px-4 text-center">
        <h1 className="font-display text-3xl font-extrabold text-[#222225] dark:text-[#F2F3F5]">
          Project Not Found
        </h1>
        <p className="mt-3 text-sm text-[#56585E] dark:text-[#A1A5B0]">
          The requested project blueprint could not be found in the catalog.
        </p>
        <Link
          to="/explore"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F5AF19] text-[#1C1C1E] text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Explore</span>
        </Link>
      </div>
    );
  }

  const related = allProjects
    .filter((p) => p.category === project.category && p.id !== project.id)
    .slice(0, 3);

  return (
    <div className="py-10 sm:py-14">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#56585E] dark:text-[#A1A5B0] hover:text-[#222225] dark:hover:text-[#F5AF19] mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <div className="bg-white dark:bg-[#1A1B1F] border border-[#D4D7DD] dark:border-[#2C2F36] rounded-2xl p-6 sm:p-10">
          {/* Header Metadata */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#EAECEF] dark:border-[#2C2F36]">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#56585E] dark:text-[#A1A5B0]">
                <span className="font-semibold text-[#C28100] dark:text-[#F5AF19]">
                  {project.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>Difficulty: {project.difficulty}</span>
                <span aria-hidden="true">·</span>
                <span>Type: {project.projectType}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tech uppercase">{project.id}</span>
              </div>
              <h1 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold text-[#222225] dark:text-[#F2F3F5] text-balance">
                {project.title}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleFavorite(project.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                  isFavorite(project.id)
                    ? 'border-[#F5AF19] bg-[#F5AF19]/15 text-[#C28100] dark:text-[#F5AF19]'
                    : 'border-[#D4D7DD] dark:border-[#2C2F36] text-[#222225] dark:text-[#F2F3F5]'
                }`}
              >
                <Bookmark className={`w-3.5 h-3.5 ${isFavorite(project.id) ? 'fill-current' : ''}`} />
                <span>{isFavorite(project.id) ? 'Saved' : 'Save'}</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleCompare(project.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                  isComparing(project.id)
                    ? 'border-[#F5AF19] bg-[#F5AF19] text-[#1C1C1E]'
                    : 'border-[#D4D7DD] dark:border-[#2C2F36] text-[#222225] dark:text-[#F2F3F5]'
                }`}
              >
                <GitCompareArrows className="w-3.5 h-3.5" />
                <span>Compare</span>
              </button>

              <button
                type="button"
                onClick={() => onShareProject(project)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#D4D7DD] dark:border-[#2C2F36] text-xs font-semibold text-[#222225] dark:text-[#F2F3F5] cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share</span>
              </button>

              <button
                type="button"
                onClick={() => onDownloadAbstract(project)}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-[#F5AF19] text-[#1C1C1E] text-xs sm:text-sm font-semibold hover:bg-[#E09C0B] transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Abstract PDF</span>
              </button>
            </div>
          </div>

          {/* 12 Structured Sections */}
          <div className="mt-6 space-y-6">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#56585E] dark:text-[#A1A5B0]">
                Project Overview
              </h2>
              <p className="mt-2 text-base text-[#222225] dark:text-[#F2F3F5] leading-relaxed">
                {project.shortDescription}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-[#EAECEF] dark:border-[#2C2F36]">
              <div>
                <h2 className="font-display text-lg font-bold text-[#222225] dark:text-[#F2F3F5]">
                  Problem Statement
                </h2>
                <p className="mt-2 text-sm text-[#56585E] dark:text-[#A1A5B0] leading-relaxed">
                  {project.problemStatement}
                </p>
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-[#222225] dark:text-[#F2F3F5]">
                  Proposed Solution
                </h2>
                <p className="mt-2 text-sm text-[#56585E] dark:text-[#A1A5B0] leading-relaxed">
                  {project.proposedSolution}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-[#EAECEF] dark:border-[#2C2F36]">
              <div>
                <div className="flex items-center gap-2 font-display text-lg font-bold text-[#222225] dark:text-[#F2F3F5]">
                  <Target className="w-4 h-4 text-[#F5AF19]" />
                  <h2>Key Objectives</h2>
                </div>
                <ul className="mt-3 space-y-2.5">
                  {project.objectives.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#56585E] dark:text-[#A1A5B0]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#F5AF19] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="flex items-center gap-2 font-display text-lg font-bold text-[#222225] dark:text-[#F2F3F5]">
                  <Lightbulb className="w-4 h-4 text-[#F5AF19]" />
                  <h2>Core Features</h2>
                </div>
                <ul className="mt-3 space-y-2.5">
                  {project.coreFeatures.map((feat, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#56585E] dark:text-[#A1A5B0]"
                    >
                      <span className="font-mono-tech text-xs font-bold text-[#F5AF19] mt-0.5">
                        0{idx + 1}.
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-[#EAECEF] dark:border-[#2C2F36]">
              <div>
                <div className="flex items-center gap-2 font-display text-lg font-bold text-[#222225] dark:text-[#F2F3F5]">
                  <Layers className="w-4 h-4 text-[#F5AF19]" />
                  <h2>Possible Modules</h2>
                </div>
                <ul className="mt-3 space-y-1.5 text-sm text-[#56585E] dark:text-[#A1A5B0]">
                  {project.modules.map((mod, idx) => (
                    <li key={idx}>• {mod}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-display text-lg font-bold text-[#222225] dark:text-[#F2F3F5]">
                  Suggested Technology Stack
                </h2>
                <p className="mt-2 font-mono-tech text-sm text-[#222225] dark:text-[#F2F3F5]">
                  {project.techStack.join(' · ')}
                </p>

                <h3 className="mt-5 text-sm font-bold text-[#222225] dark:text-[#F2F3F5]">
                  Methodology Summary
                </h3>
                <p className="mt-1.5 text-sm text-[#56585E] dark:text-[#A1A5B0] leading-relaxed">
                  {project.methodology}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-[#EAECEF] dark:border-[#2C2F36]">
              <div>
                <h2 className="font-display text-lg font-bold text-[#222225] dark:text-[#F2F3F5]">
                  Expected Outcome
                </h2>
                <p className="mt-2 text-sm text-[#56585E] dark:text-[#A1A5B0] leading-relaxed">
                  {project.expectedOutcome}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 font-display text-lg font-bold text-[#222225] dark:text-[#F2F3F5]">
                  <Compass className="w-4 h-4 text-[#F5AF19]" />
                  <h2>Future Enhancements</h2>
                </div>
                <ul className="mt-2 space-y-1.5 text-sm text-[#56585E] dark:text-[#A1A5B0]">
                  {project.futureEnhancements.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Related Projects */}
        {related.length > 0 && (
          <div className="mt-14">
            <SectionDivider label={`More in ${project.category}`} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {related.map((item, idx) => (
                <ProjectCard
                  key={item.id}
                  project={item}
                  isFavorite={isFavorite(item.id)}
                  isComparing={isComparing(item.id)}
                  onExplore={onExploreProject}
                  onDownloadAbstract={onDownloadAbstract}
                  onToggleFavorite={onToggleFavorite}
                  onToggleCompare={onToggleCompare}
                  onShare={onShareProject}
                  index={idx}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
