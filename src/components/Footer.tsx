import { Link } from 'react-router-dom';
import { Github, TerminalSquare, Sun, Moon } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface FooterProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const quickCategories = [
  'Artificial Intelligence',
  'Machine Learning',
  'Generative AI and LLM',
  'Web Development',
  'Cybersecurity',
  'Cloud Computing',
];

export function Footer({ theme, onToggleTheme }: FooterProps) {
  return (
    <footer className="mt-16 border-t border-[#D4D7DD] dark:border-[#2C2F36] bg-white dark:bg-[#1A1B1F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-[#F5AF19] text-[#1C1C1E] flex items-center justify-center">
                <TerminalSquare className="w-4 h-4 stroke-[2.25]" />
              </span>
              <span className="font-display text-base font-extrabold tracking-tight text-[#222225] dark:text-[#F2F3F5]">
                {siteConfig.brandName}
              </span>
            </Link>
            <p className="mt-3 text-xs text-[#56585E] dark:text-[#A1A5B0] leading-relaxed">
              {siteConfig.tagline} Built to empower MCA, BCA, and Computer Science students with practical academic blueprints and instant A4 abstracts.
            </p>
            <button
              type="button"
              onClick={onToggleTheme}
              className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#D4D7DD] dark:border-[#2C2F36] text-xs font-medium text-[#222225] dark:text-[#F2F3F5] hover:border-[#F5AF19] transition-colors cursor-pointer"
            >
              {theme === 'light' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
              <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
            </button>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#222225] dark:text-[#F2F3F5]">
              Navigation
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#56585E] dark:text-[#A1A5B0]">
              <li>
                <Link to="/" className="hover:text-[#222225] dark:hover:text-[#F5AF19] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/explore" className="hover:text-[#222225] dark:hover:text-[#F5AF19] transition-colors">
                  Explore Projects
                </Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-[#222225] dark:hover:text-[#F5AF19] transition-colors">
                  All 24 Categories
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#222225] dark:hover:text-[#F5AF19] transition-colors">
                  About Platform
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Categories */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#222225] dark:text-[#F2F3F5]">
              Categories
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#56585E] dark:text-[#A1A5B0]">
              {quickCategories.map((cat) => (
                <li key={cat}>
                  <Link
                    to={`/explore?category=${encodeURIComponent(cat)}`}
                    className="hover:text-[#222225] dark:hover:text-[#F5AF19] transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Developer */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#222225] dark:text-[#F2F3F5]">
              Developer
            </h3>
            <p className="mt-3 text-sm font-semibold text-[#222225] dark:text-[#F2F3F5]">
              {siteConfig.developer.name}
            </p>
            <p className="text-xs text-[#56585E] dark:text-[#A1A5B0] mt-0.5">
              {siteConfig.developer.role}
            </p>
            <a
              href={siteConfig.developer.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#222225] text-white dark:bg-[#F5AF19] dark:text-[#1C1C1E] text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              <Github className="w-3.5 h-3.5" />
              <span>{siteConfig.developer.githubLabel}</span>
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#EAECEF] dark:border-[#2C2F36] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#56585E] dark:text-[#A1A5B0]">
          <p>
            &copy; {siteConfig.copyrightYear} {siteConfig.brandName}. Curated by {siteConfig.developer.name}.
          </p>
          <p>Designed for MCA, BCA &amp; Computer Science Academic Excellence.</p>
        </div>
      </div>
    </footer>
  );
}
