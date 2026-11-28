/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  THE ONLY FILE YOU NEED TO EDIT FOR TEXT CONTENT             ║
 * ║  (images live in /public – see README.md)                    ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

/* ───────────── 1. BASIC INFO ───────────── */
export const SITE = {
  name: 'Sivabalaji S', // shown in navbar, footer, hero, about
  pageTitle: 'Sivabalaji S – Full-Stack Developer', // browser tab title
  role: 'Full-Stack Developer | AI & Data Science Undergraduate', // footer subtitle
  email: 'sivabalajihyper2006@gmail.com',
  // digits only, with country code, no + or spaces (e.g. 919876543210)
  phone: '918667214592',
  whatsappMessage: 'Hi, I visited your portfolio and would like to get in touch.',
  available: true,
};

/* ───────────── 2. HERO (top of page) ───────────── */
export const HERO = {
  eyebrow: 'FULL-STACK DEVELOPER • AI & DATA SCIENCE',
  headline: 'SIVABALAJI S', // big text, use CAPS
  roles: ['FULL-STACK DEVELOPER', 'AI & DATA SCIENCE UNDERGRADUATE'] as [string, string],
  tagline: 'I build practical software solutions and explore intelligent computing systems.',
  primaryButton: 'EXPLORE MY WORK',
  secondaryButton: 'Get In Touch',
  image: '/assets/hero-red-bg.jpg', // 1920x1080, subject on the RIGHT side
  imageAlt: 'Portrait of Sivabalaji S',
  imagePosition: '69% center', // CSS object-position fallback
};

/* ───────────── 3. LOADING SCREEN ───────────── */
export const LOADER = {
  statement: 'BUILDING INTELLIGENT SOFTWARE. ENGINEERING REAL-WORLD SOLUTIONS.',
  redWords: ['INTELLIGENT', 'REAL-WORLD'], // words highlighted in red
};

/* ───────────── 4. ABOUT ───────────── */
export const ABOUT = {
  eyebrow: 'Full-Stack Developer · AI & Data Science · Software Builder',
  portrait: '/media/profile.jpg', // 4:5 portrait photo
  portraitAlt: 'Portrait of Sivabalaji S',
  portraitCaption: 'Full-Stack Developer | AI & Data Science Undergraduate', // small red text under the name on the photo
  paragraphs: [
    'I am an Artificial Intelligence and Data Science undergraduate passionate about building practical software applications, full-stack platforms, and intelligent computing solutions.',
    'I work with modern web technologies and explore AI, machine learning, backend engineering, and computational optimization, with the goal of turning complex ideas into functional, scalable technology through continuous learning and experimentation.',
  ],
  technologies: ['JavaScript', 'React.js', 'Node.js', 'Express.js', 'MySQL', 'Python'],
  focus: ['Full-Stack Web Development', 'Artificial Intelligence & Machine Learning', 'Backend Engineering & Software Optimization'],
};

/* ───────────── 5. SOCIAL LINKS (footer) ───────────── */
export const SOCIALS = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/SIVABALAJISleo' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/sivabalaji-s-830339325/' },
] as const;

/* ───────────── 6. TECHNICAL SKILLS (6 cards look best) ───────────── */
export const SKILL_CARDS: { name: string; category: string; level: string }[] = [
  { name: 'JavaScript', category: 'Core Language · ES6+', level: 'Proficient' },
  { name: 'React.js', category: 'Frontend · Component Architecture', level: 'Proficient' },
  { name: 'Node.js', category: 'Runtime · Server-Side JS', level: 'Proficient' },
  { name: 'Express.js', category: 'Backend Framework · REST APIs', level: 'Proficient' },
  { name: 'MySQL', category: 'Relational Database · Query Design', level: 'Proficient' },
  { name: 'Python', category: 'AI/ML · Scripting · Automation', level: 'Proficient' },
];

/* ───────────── 6b. TECH STACK STRIP (logos under the skills) ─────────────
 * Use names with a built-in logo: React, JavaScript, Python, FastAPI, PostgreSQL,
 * Supabase, SQLite, Three.js, GSAP. Any other name still shows as a lettered badge. */
export const TECH_STACK: string[] = [
  'Python',
  'JavaScript',
  'TypeScript',
  'React',
  'Node.js',
  'Express.js',
  'MySQL',
  'PostgreSQL',
  'Git',
  'GitHub',
  'Vercel',
  'Firebase',
  'HTML5',
  'CSS3',
  'Machine Learning',
  'Artificial Intelligence',
];

/* ───────────── 7. PROJECTS ─────────────
 * Thumbnails: put project-<n>-1.jpg, -2.jpg, -3.jpg in /public/assets/thumbnails/
 * (card cycles through 1-3). Set poster to the "-1.jpg" file.
 * Add liveUrl / repoUrl to show "View Live" / "View Code" buttons.
 * 6 or 9 projects fill the 3D grid best. */
export interface Project {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  videoUrl?: string;
  embedUrl?: string;
  driveUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
  kind?: 'video' | 'software';
  poster?: string;
  description?: string;
  tags?: string[];
}

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: 'hyper-leo',
    kind: 'software',
    title: 'HYPER / LEO – Computational Pathway Engine',
    subtitle: 'Software-based computational optimization research',
    category: 'AI • Computational Research',
    poster: '/assets/thumbnails/project-1-1.jpg',
    description: 'A computational pathway research project exploring alternative execution strategies to reduce unnecessary computation while preserving declared correctness and application requirements. Built with a focus on CPU optimization and benchmarking.',
    tags: ['Python', 'CPU Optimization', 'Intel UHD iGPU', 'Benchmarking'],
    repoUrl: 'https://github.com/SIVABALAJISleo/LEO',
  },
  {
    id: 'vionex',
    kind: 'software',
    title: 'VIONEX – Video Streaming Platform',
    subtitle: 'Full-stack video platform with creator tools',
    category: 'Video Technology • Full-Stack Engineering',
    poster: '/assets/thumbnails/project-2-1.jpg',
    description: 'An ambitious video platform designed around uploads, streaming, Shorts, creator tools, recommendations, live streaming, and content management.',
    tags: ['TypeScript', 'Next.js', 'Node.js', 'PostgreSQL', 'Redis', 'WebRTC'],
    repoUrl: 'https://github.com/SIVABALAJISleo/VIONEX',
  },
  {
    id: 'asedu-school-portal',
    kind: 'software',
    title: 'ASEdu – School Management System',
    subtitle: 'Unified portal for students, teachers, and admins',
    category: 'Full-Stack Web Application',
    poster: '/assets/thumbnails/project-3-1.jpg',
    description: 'A full-stack school management portal bringing student, teacher, parent, and administrator workflows into one web application, with academic and administrative management features.',
    tags: ['React.js', 'Vite', 'Node.js', 'Express.js', 'MySQL'],
    liveUrl: 'https://asedu-school-portal.vercel.app/',
    repoUrl: 'https://github.com/SIVABALAJISleo/Full-Stack-Student-Management-System',
  },
  {
    id: 'student-management-rest-api',
    kind: 'software',
    title: 'Student Management REST API',
    subtitle: 'Backend service for student record management',
    category: 'Backend Development',
    poster: '/assets/thumbnails/project-4-1.jpg',
    description: 'A backend application providing RESTful endpoints to create, retrieve, update, and delete student records using a relational database.',
    tags: ['Node.js', 'Express.js', 'MySQL', 'Postman'],
    repoUrl: 'https://github.com/SIVABALAJISleo/student-system',
  },
  {
    id: 'react-student-management-system',
    kind: 'software',
    title: 'React Student Management System',
    subtitle: 'Interactive student record interface',
    category: 'Frontend Development',
    poster: '/assets/thumbnails/project-5-1.jpg',
    description: 'A web application for managing student information through an interactive interface, with registration, record viewing, updating, deleting, and searching.',
    tags: ['React.js', 'JavaScript', 'CSS'],
    repoUrl: 'https://github.com/SIVABALAJISleo/student-management-system-project',
  },
];

/* ───────────── 8. SERVICES & PRICING ───────────── */
export const SERVICES_PRICING = [
  { id: 'service-1', title: 'Full-Stack Web Application Development', priceLabel: 'Starts from', price: '₹8,000', featured: true },
  { id: 'service-2', title: 'REST API Development', priceLabel: 'Starts from', price: '₹5,000', featured: false },
  { id: 'service-3', title: 'React.js Frontend Development', priceLabel: 'Starts from', price: '₹4,000', featured: false },
  { id: 'service-4', title: 'Responsive Website Development', priceLabel: 'Starts from', price: '₹3,000', featured: false },
  { id: 'service-5', title: 'Database Integration (MySQL)', priceLabel: 'Starts from', price: '₹3,000', featured: false },
] as const;

/* ───────────── 9. HEADLINE NUMBERS (under hero) ───────────── */
export const CLIENT_STATS = [
  { id: 'stat-1', value: 5, suffix: '+', label: 'Projects' },
  { id: 'stat-2', value: 16, suffix: '+', label: 'Technologies' },
  { id: 'stat-3', value: 5, suffix: '+', label: 'Services' },
] as const;

/* Derived – do not edit */
export const WHATSAPP_URL = `https://wa.me/${SITE.phone}?text=${encodeURIComponent(SITE.whatsappMessage)}`;
