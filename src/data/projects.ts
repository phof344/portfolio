import type { EducationItem, ProjectItem, SkillGroup } from '../types/portfolio';

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const profile = {
  name: 'Paul April Hofileña',
  role: 'Computer Science Student / Aspiring Software Engineer',
  tagline:
    'I build practical software across web, desktop, and applied AI—focused on clear interfaces, reliable systems, and real-world impact.',
  location: 'Philippines',
  email: 'paulaprilhofilena@gmail.com',
  github: 'https://github.com/phof344',
  linkedin: 'https://www.linkedin.com/in/paul-april-hofilena/',
  resume: asset('resume.pdf'),
  portrait: asset('images/profile-formal.webp'),
  portraitAlt: 'Formal portrait of Paul April Hofileña',
};

export const projects: ProjectItem[] = [
  {
    id: 'realign',
    title: 'ReAlign',
    subtitle: 'Desktop AI Posture Companion (Windows)',
    role: 'Developer',
    year: '2026',
    summary:
      'A Windows desktop app that uses on-device computer vision to monitor posture and deliver gentle nudges without breaking focus. It also supports break, eye-rest, stretch, and hydration reminders in a local-first workflow.',
    highlights: [
      'Built a Tauri v2 desktop app with a Rust shell and React/TypeScript UI for a native Windows experience.',
      'Implemented on-device posture monitoring using MediaPipe pose landmarks with shared TypeScript posture-core logic.',
      'Designed a local-first product flow with system tray behavior, reminders, and optional Supabase-backed account/sync support.',
      'Worked in a monorepo structure with shared packages and CI checks across TypeScript and Rust.',
    ],
    techStack: ['Tauri', 'Rust', 'React', 'TypeScript', 'MediaPipe', 'Supabase'],
    cards: [
      {
        id: 'realign-ui',
        src: asset('images/realign-1.webp'),
        alt: 'ReAlign desktop home dashboard screenshot',
        caption: 'Home dashboard',
      },
      {
        id: 'realign-arch',
        src: asset('images/realign-2.webp'),
        alt: 'ReAlign desktop achievements screen screenshot',
        caption: 'Achievements view',
      },
    ],
    repoUrl: 'https://github.com/phof344/realign',
  },
  {
    id: 'schoolfix',
    title: 'SchoolFix',
    subtitle: 'Campus Maintenance Request & Tracking Platform',
    role: 'Full-Stack Developer',
    year: '2026',
    summary:
      'A web platform for reporting and tracking campus maintenance issues, from ticket submission to resolution. It gives students/staff a clear reporting flow and gives maintenance/admin teams tools to manage work efficiently.',
    highlights: [
      'Built role-based workflows for students/staff, maintenance workers, and admins using Next.js and Supabase.',
      'Implemented ticket lifecycle features including photo capture/upload, status history, progress steps, and comments.',
      'Added admin and operations views for assignment, queue management, filtering, analytics, and CSV export.',
      'Integrated Supabase Auth, Postgres, and Storage with database-side rules and migrations for secure data access.',
    ],
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Playwright'],
    cards: [
      {
        id: 'schoolfix-main',
        src: asset('images/schoolfix-1.webp'),
        alt: 'SchoolFix dashboard mockup showing ticket stats and recent reports',
        caption: 'Dashboard view (mockup)',
      },
      {
        id: 'schoolfix-dashboard',
        src: asset('images/schoolfix-2.webp'),
        alt: 'SchoolFix admin ticket management mockup showing ticket list and detail panel',
        caption: 'Admin ticket management (mockup)',
      },
    ],
    liveUrl: 'https://school-fix-eight.vercel.app',
    repoUrl: 'https://github.com/phof344/SchoolFix',
  },
  {
    id: 'itapon',
    title: 'iTapon',
    subtitle: 'AI Waste Classification Web App (RA 9003)',
    role: 'Developer',
    year: '2026',
    summary:
      'A mobile-first web app that classifies waste items using computer vision and guides users to the correct bin under RA 9003 categories. The project combines a Next.js frontend, Supabase-backed features, and a YOLO/ONNX ML workflow.',
    highlights: [
      'Built a Next.js web experience for camera-based waste scanning and bin guidance (biodegradable, recyclable, residual, hazardous).',
      'Integrated an ONNX/YOLO inference workflow with supporting ML services/scripts for model training and export.',
      'Structured the project as a monorepo (web app, ML API/tools, Supabase, docs) for collaborative development.',
      'Added testing and quality tooling across the web app (Vitest, Playwright, ESLint/TypeScript checks).',
    ],
    techStack: ['Next.js', 'TypeScript', 'ONNX Runtime Web', 'YOLO', 'Supabase', 'Tailwind CSS'],
    cards: [
      {
        id: 'itapon-main',
        src: asset('images/itapon-1.webp'),
        alt: 'iTapon scan interface mockup showing camera capture and bin categories',
        caption: 'Scan interface (mockup)',
      },
      {
        id: 'itapon-detection',
        src: asset('images/itapon-2.webp'),
        alt: 'iTapon detection result mockup showing labeled waste items and bin guidance',
        caption: 'Detection result (mockup)',
      },
    ],
    liveUrl: 'https://itapon.vercel.app',
    repoUrl: 'https://github.com/phof344/itapon',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    label: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'HTML', 'CSS', 'Rust (project-based)'],
  },
  {
    label: 'Web & Frameworks',
    items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Node.js', 'REST APIs'],
  },
  {
    label: 'AI / Data / Tools',
    items: ['Supabase', 'PostgreSQL', 'OpenCV/MediaPipe', 'ONNX / YOLO (project-based)', 'Git & GitHub'],
  },
  {
    label: 'Core CS',
    items: ['Data Structures', 'OOP', 'Problem Solving', 'Debugging', 'Testing'],
  },
];

export const education: EducationItem[] = [
  {
    degree: 'B.S. in Computer Science',
    school: 'Technological Institute of the Philippines (TIP) Quezon City',
    period: '2022 – Present',
    details: [
      'Relevant coursework and projects across software engineering, web development, databases, and machine learning.',
      'Built academic and team projects including SchoolFix, iTapon, and ReAlign.',
    ],
  },
];

export const about = {
  heading: 'Building useful software, one project at a time.',
  body: [
    "I'm a Computer Science student looking for an internship where I can contribute to real products, learn from experienced engineers, and grow as a software developer.",
    'My projects span web development, desktop applications, and applied AI—giving me hands-on experience turning ideas into working systems with attention to both usability and technical quality.',
  ],
};



