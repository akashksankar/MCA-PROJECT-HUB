export interface SiteConfig {
  brandName: string;
  brandShort: string;
  tagline: string;
  heroHeadline: string;
  heroDescription: string;
  copyrightYear: number;
  developer: {
    name: string;
    role: string;
    bio: string;
    education: string;
    location: string;
    githubUrl: string;
    githubLabel: string;
    supportMessage: string;
    skills: string[];
    socialLinks: {
      label: string;
      url: string;
      type: 'github' | 'linkedin' | 'portfolio' | 'email';
    }[];
  };
}

export const siteConfig: SiteConfig = {
  brandName: 'MCA PROJECT HUB',
  brandShort: 'MPH',
  tagline: 'Discover Ideas. Build Projects. Shape Your Future.',
  heroHeadline: 'Find Your Next Big Project.',
  heroDescription:
    'Explore innovative software, web development, AI, machine learning and computer science project ideas curated for the next generation of developers.',
  copyrightYear: new Date().getFullYear(),
  developer: {
    name: 'Akash Sankar',
    role: 'Full Stack Developer | MCA Student | Technology Enthusiast',
    bio: 'Passionate about designing practical software architectures, intelligent machine learning tools, and modern academic platforms that help computer science and MCA students move from concept to working implementation.',
    education: 'Master of Computer Applications (MCA)',
    location: 'India',
    // Configure your actual GitHub profile URL via VITE_GITHUB_URL or update here directly.
    githubUrl: import.meta.env.VITE_GITHUB_URL || 'https://github.com',
    githubLabel: 'Follow on GitHub',
    supportMessage:
      'Enjoying these academic project resources? Support the developer and explore more projects on GitHub.',
    skills: [
      'React.js',
      'TypeScript',
      'Node.js',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'MongoDB',
      'Tailwind CSS',
      'Machine Learning',
      'Docker',
    ],
    socialLinks: [
      {
        label: 'GitHub',
        url: import.meta.env.VITE_GITHUB_URL || 'https://github.com',
        type: 'github',
      },
      {
        label: 'LinkedIn',
        url: import.meta.env.VITE_LINKEDIN_URL || 'https://linkedin.com',
        type: 'linkedin',
      },
      {
        label: 'Portfolio',
        url: import.meta.env.VITE_PORTFOLIO_URL || '#developer',
        type: 'portfolio',
      },
    ],
  },
};
