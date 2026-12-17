import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, PlusCircle } from 'lucide-react';
import type { Category, DifficultyLevel, Project, ProjectType } from '../types/project';

interface SuggestProjectModalProps {
  isOpen: boolean;
  categories: Category[];
  onClose: () => void;
  onSubmitProject: (project: Project) => void;
}

export function SuggestProjectModal({
  isOpen,
  categories,
  onClose,
  onSubmitProject,
}: SuggestProjectModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(categories[0]?.name || 'Artificial Intelligence');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('Intermediate');
  const [projectType, setProjectType] = useState<ProjectType>('Web');
  const [techInput, setTechInput] = useState('React, TypeScript, FastAPI, PostgreSQL');
  const [shortDescription, setShortDescription] = useState('');
  const [problemStatement, setProblemStatement] = useState('');
  const [proposedSolution, setProposedSolution] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || shortDescription.trim().length < 20) {
      setError('Please enter a project title and at least 20 characters for the description.');
      return;
    }

    const techStack = techInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const newProject: Project = {
      id: `custom-${Date.now()}`,
      title: title.trim(),
      shortDescription: shortDescription.trim(),
      category,
      difficulty,
      projectType,
      techStack: techStack.length > 0 ? techStack : ['React', 'Node.js'],
      popularity: 80,
      addedAt: new Date().toISOString().slice(0, 10),
      featured: false,
      trending: false,
      problemStatement:
        problemStatement.trim() ||
        `Conventional tools in ${category} lack integrated automation and structured student accessibility.`,
      proposedSolution:
        proposedSolution.trim() ||
        `Architect a modular ${projectType} implementation utilizing ${techStack.join(', ')} to deliver reliable outcomes.`,
      objectives: [
        `Design a scalable architecture tailored to ${category}.`,
        'Validate functional reliability across realistic academic test cases.',
        'Provide an intuitive, responsive user interface.',
      ],
      coreFeatures: [
        'Modular core processing pipeline',
        'Interactive analytics and reporting view',
        'Exportable academic documentation',
      ],
      modules: [
        'Data Ingestion & Validation Layer',
        'Core Domain Processing Engine',
        'Interactive User Interface',
      ],
      methodology: `Implements iterative prototyping using ${techStack.slice(0, 3).join(', ')} with automated validation checks.`,
      expectedOutcome: `A functional, extensible ${category} prototype suitable for MCA capstone demonstration.`,
      futureEnhancements: [
        'Cloud deployment automation and multi-user scaling',
        'Extended benchmark suite',
      ],
      isUserSubmitted: true,
    };

    onSubmitProject(newProject);
    setTitle('');
    setShortDescription('');
    setProblemStatement('');
    setProposedSolution('');
    setError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="suggest-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            className="relative z-10 w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#1A1B1F] border border-[#D4D7DD] dark:border-[#2C2F36] rounded-2xl p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#EAECEF] dark:border-[#2C2F36]">
              <div>
                <h2
                  id="suggest-modal-title"
                  className="font-display text-xl font-bold text-[#222225] dark:text-[#F2F3F5]"
                >
                  Suggest a New Project Idea
                </h2>
                <p className="text-xs text-[#56585E] dark:text-[#A1A5B0] mt-1">
                  Added ideas appear immediately in your local catalog and support PDF abstract downloads.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close suggestion form"
                className="p-2 rounded-lg text-[#56585E] hover:text-[#222225] dark:text-[#A1A5B0] dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {error && (
                <p className="text-xs font-medium text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 rounded-lg px-3 py-2">
                  {error}
                </p>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#222225] dark:text-[#F2F3F5] mb-1">
                  Project Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Adaptive Campus Timetable Optimizer"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4D7DD] dark:border-[#2C2F36] bg-[#F4F5F7] dark:bg-[#22242A] text-sm text-[#222225] dark:text-[#F2F3F5] focus:outline-none focus:border-[#F5AF19]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#222225] dark:text-[#F2F3F5] mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-[#D4D7DD] dark:border-[#2C2F36] bg-[#F4F5F7] dark:bg-[#22242A] text-xs font-medium text-[#222225] dark:text-[#F2F3F5]"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#222225] dark:text-[#F2F3F5] mb-1">
                    Difficulty
                  </label>
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
                    className="w-full px-3 py-2 rounded-lg border border-[#D4D7DD] dark:border-[#2C2F36] bg-[#F4F5F7] dark:bg-[#22242A] text-xs font-medium text-[#222225] dark:text-[#F2F3F5]"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#222225] dark:text-[#F2F3F5] mb-1">
                    Project Type
                  </label>
                  <select
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value as ProjectType)}
                    className="w-full px-3 py-2 rounded-lg border border-[#D4D7DD] dark:border-[#2C2F36] bg-[#F4F5F7] dark:bg-[#22242A] text-xs font-medium text-[#222225] dark:text-[#F2F3F5]"
                  >
                    <option value="Web">Web</option>
                    <option value="Software">Software</option>
                    <option value="AI/ML">AI/ML</option>
                    <option value="IoT/Hardware">IoT/Hardware</option>
                    <option value="Mobile">Mobile</option>
                    <option value="Research">Research</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#222225] dark:text-[#F2F3F5] mb-1">
                  Suggested Technology Stack (comma-separated)
                </label>
                <input
                  type="text"
                  value={techInput}
                  onChange={(e) => setTechInput(e.target.value)}
                  placeholder="Python, FastAPI, React, PostgreSQL"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4D7DD] dark:border-[#2C2F36] bg-[#F4F5F7] dark:bg-[#22242A] text-sm font-mono-tech text-[#222225] dark:text-[#F2F3F5] focus:outline-none focus:border-[#F5AF19]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#222225] dark:text-[#F2F3F5] mb-1">
                  Concept Description *
                </label>
                <textarea
                  rows={3}
                  required
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  placeholder="Concisely describe what the system builds and who benefits..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4D7DD] dark:border-[#2C2F36] bg-[#F4F5F7] dark:bg-[#22242A] text-sm text-[#222225] dark:text-[#F2F3F5] focus:outline-none focus:border-[#F5AF19]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#222225] dark:text-[#F2F3F5] mb-1">
                    Problem Statement (optional)
                  </label>
                  <textarea
                    rows={2}
                    value={problemStatement}
                    onChange={(e) => setProblemStatement(e.target.value)}
                    placeholder="Key gap or inefficiency addressed..."
                    className="w-full px-3 py-2 rounded-lg border border-[#D4D7DD] dark:border-[#2C2F36] bg-[#F4F5F7] dark:bg-[#22242A] text-xs text-[#222225] dark:text-[#F2F3F5] focus:outline-none focus:border-[#F5AF19]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#222225] dark:text-[#F2F3F5] mb-1">
                    Proposed Solution (optional)
                  </label>
                  <textarea
                    rows={2}
                    value={proposedSolution}
                    onChange={(e) => setProposedSolution(e.target.value)}
                    placeholder="How your system solves it..."
                    className="w-full px-3 py-2 rounded-lg border border-[#D4D7DD] dark:border-[#2C2F36] bg-[#F4F5F7] dark:bg-[#22242A] text-xs text-[#222225] dark:text-[#F2F3F5] focus:outline-none focus:border-[#F5AF19]"
                  />
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl border border-[#D4D7DD] dark:border-[#2C2F36] text-xs font-semibold text-[#56585E] dark:text-[#A1A5B0] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F5AF19] text-[#1C1C1E] text-xs sm:text-sm font-semibold hover:bg-[#E09C0B] transition-colors cursor-pointer"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Add Project Idea</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
