export interface ProjectCard {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  id: 'realign' | 'schoolfix' | 'itapon';
  title: string;
  subtitle: string;
  role: string;
  year: string;
  summary: string; // Max 2 crisp sentences (problem + solution)
  highlights: string[]; // 3-4 concrete engineering bullet points
  techStack: string[]; // 4-7 scannable stack tags
  cards: [ProjectCard, ProjectCard]; // Strictly 2 boxy cards per project
  liveUrl?: string; // Optional (omitted for desktop-only ReAlign)
  repoUrl: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  school: string;
  period: string;
  details: string[];
}
