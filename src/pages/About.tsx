import { Link } from 'react-router-dom';
import { BookOpen, FileText, Layers, ShieldCheck, ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import type { PlatformStats } from '../services/projectService';
import { SectionDivider } from '../components/SectionDivider';
import { DeveloperCard } from '../components/DeveloperCard';

interface AboutProps {
  stats: PlatformStats;
}

export function About({ stats }: AboutProps) {
  return (
    <div className="py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionDivider label="About Platform" />

        <div className="bg-white dark:bg-[#1A1B1F] border border-[#D4D7DD] dark:border-[#2C2F36] rounded-2xl p-6 sm:p-10">
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#222225] dark:text-[#F2F3F5] text-balance">
              Built for MCA, BCA, and Computer Science Capstone Discovery.
            </h1>
            <p className="mt-4 text-base text-[#56585E] dark:text-[#A1A5B0] leading-relaxed">
              {siteConfig.brandName} eliminates weeks of repetitive topic searching by organizing{' '}
              <span className="font-semibold text-[#222225] dark:text-[#F2F3F5]">
                {stats.totalProjects}+ curated project blueprints
              </span>{' '}
              across{' '}
              <span className="font-semibold text-[#222225] dark:text-[#F2F3F5]">
                {stats.totalCategories} computer science categories
              </span>{' '}
              into a fast, searchable academic library.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 border-t border-[#EAECEF] dark:border-[#2C2F36]">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#F5AF19] text-[#1C1C1E] flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-[#222225] dark:text-[#F2F3F5]">
                  Structured Academic Rigor
                </h2>
                <p className="mt-1 text-sm text-[#56585E] dark:text-[#A1A5B0] leading-relaxed">
                  Every project defines a genuine problem statement, proposed architecture, implementation modules, expected outcomes, and future enhancements aligned with university evaluation rubrics.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#F5AF19] text-[#1C1C1E] flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-[#222225] dark:text-[#F2F3F5]">
                  A4 Times New Roman Abstracts
                </h2>
                <p className="mt-1 text-sm text-[#56585E] dark:text-[#A1A5B0] leading-relaxed">
                  Click Download Abstract on any entry to generate a tailored 350–480 word academic PDF formatted on A4 paper in 12pt justified Times New Roman with 14–16pt bold headings and page numbering.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#F5AF19] text-[#1C1C1E] flex items-center justify-center shrink-0">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-[#222225] dark:text-[#F2F3F5]">
                  Modern &amp; Elite Topics
                </h2>
                <p className="mt-1 text-sm text-[#56585E] dark:text-[#A1A5B0] leading-relaxed">
                  Covers cutting-edge domains including Local PDF RAG, Federated Learning, Post-Quantum Cryptography, Graph Neural Networks, FinOps Kubernetes, and CRDT Collaboration alongside foundational MCA staples.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#F5AF19] text-[#1C1C1E] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-[#222225] dark:text-[#F2F3F5]">
                  100% Local &amp; Privacy-First
                </h2>
                <p className="mt-1 text-sm text-[#56585E] dark:text-[#A1A5B0] leading-relaxed">
                  Runs completely locally without paid API keys or mandatory sign-ups. Your bookmarks, recently viewed history, and custom idea submissions persist safely in browser storage.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#EAECEF] dark:border-[#2C2F36] flex flex-wrap gap-3">
            <Link
              to="/explore"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#222225] text-white dark:bg-[#F5AF19] dark:text-[#1C1C1E] text-sm font-semibold"
            >
              <span>Browse All Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/categories"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#D4D7DD] dark:border-[#2C2F36] text-sm font-semibold text-[#222225] dark:text-[#F2F3F5]"
            >
              <span>View 24 Categories</span>
            </Link>
          </div>
        </div>
      </div>

      <DeveloperCard />
    </div>
  );
}
