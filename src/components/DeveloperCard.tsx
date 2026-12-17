import { Github, ExternalLink, GraduationCap, Code2 } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { SectionDivider } from './SectionDivider';

export function DeveloperCard() {
  const { developer } = siteConfig;

  return (
    <section id="developer" className="py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionDivider label="Developer" />

        <div className="bg-white dark:bg-[#1A1B1F] border border-[#D4D7DD] dark:border-[#2C2F36] rounded-2xl p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: Editorial Avatar & Amber Geometric Backdrop from Reference Image */}
            <div className="lg:col-span-4 flex flex-col items-center lg:items-start">
              <div className="relative w-52 h-56 sm:w-60 sm:h-64 flex items-end justify-center">
                {/* Rounded amber block behind portrait */}
                <div
                  className="absolute bottom-0 left-0 right-4 h-36 rounded-2xl bg-[#F5AF19]"
                  aria-hidden="true"
                />
                {/* Crisp architectural monogram / stylized vector portrait */}
                <div className="relative z-10 w-44 h-52 sm:w-48 sm:h-56 rounded-2xl bg-[#222225] dark:bg-[#121316] border border-[#D4D7DD]/20 flex flex-col items-center justify-center text-white overflow-hidden">
                  <svg
                    viewBox="0 0 160 180"
                    className="w-full h-full"
                    aria-label={`${developer.name} developer emblem`}
                  >
                    <rect width="160" height="180" fill="#222225" />
                    <circle cx="80" cy="64" r="28" fill="#EAECEF" />
                    <path
                      d="M32 162 C32 124 54 106 80 106 C106 106 128 124 128 162 Z"
                      fill="#EAECEF"
                    />
                    <rect x="52" y="138" width="56" height="22" rx="6" fill="#F5AF19" />
                    <text
                      x="80"
                      y="153"
                      textAnchor="middle"
                      fontFamily="IBM Plex Mono, monospace"
                      fontSize="11"
                      fontWeight="700"
                      fill="#1C1C1E"
                    >
                      &lt;MCA /&gt;
                    </text>
                  </svg>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-6 flex flex-wrap items-center gap-2">
                {developer.socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target={link.url.startsWith('http') ? '_blank' : undefined}
                    rel={link.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D4D7DD] dark:border-[#2C2F36] bg-[#F4F5F7] dark:bg-[#22242A] text-xs font-medium text-[#222225] dark:text-[#F2F3F5] hover:border-[#F5AF19] transition-colors"
                  >
                    <span>{link.label}</span>
                    {link.url.startsWith('http') && <ExternalLink className="w-3 h-3" />}
                  </a>
                ))}
              </div>
            </div>

            {/* Right: Developer Story, Education, Core Stack & GitHub CTA */}
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 mb-2">
                <span className="font-display text-2xl font-extrabold text-[#F5AF19]" aria-hidden="true">
                  &rdquo;
                </span>
                <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#222225] dark:text-[#F2F3F5]">
                  HELLO.
                </span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#222225] dark:text-[#F2F3F5]">
                {developer.name}
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#C28100] dark:text-[#F5AF19]">
                {developer.role}
              </p>

              <p className="mt-4 text-sm sm:text-base text-[#56585E] dark:text-[#A1A5B0] leading-relaxed max-w-2xl">
                {developer.bio}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#EAECEF] dark:border-[#2C2F36]">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#222225] dark:text-[#F2F3F5] mb-2">
                    <GraduationCap className="w-4 h-4 text-[#F5AF19]" />
                    <span>Academic Focus</span>
                  </div>
                  <p className="text-sm font-medium text-[#222225] dark:text-[#F2F3F5]">
                    {developer.education}
                  </p>
                  <p className="text-xs text-[#56585E] dark:text-[#A1A5B0] mt-1">
                    Curating practical software architectures, AI pipelines, and academic abstracts for student builders.
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#222225] dark:text-[#F2F3F5] mb-2">
                    <Code2 className="w-4 h-4 text-[#F5AF19]" />
                    <span>Technical Stack</span>
                  </div>
                  <p className="font-mono-tech text-xs text-[#56585E] dark:text-[#A1A5B0] leading-relaxed">
                    {developer.skills.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={developer.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#222225] text-white dark:bg-[#F5AF19] dark:text-[#1C1C1E] text-sm font-semibold hover:bg-[#35353A] dark:hover:bg-[#FBBF24] transition-colors whitespace-nowrap shrink-0"
                >
                  <Github className="w-4 h-4" />
                  <span>{developer.githubLabel}</span>
                </a>
                <span className="text-xs text-[#56585E] dark:text-[#A1A5B0]">
                  Explore repositories, open-source tools, and updates.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
