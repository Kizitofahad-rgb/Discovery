export const profile = {
  name: 'Kizito Fahad',
  shortName: 'KF',
  role: 'Computer Science Undergraduate & Software Builder',
  institution: 'Makerere University · CoCIS',
  location: 'Kampala, Uganda',
  year: '2026',
  email: 'kizitofahad665@gmail.com',
  githubUrl: 'https://github.com/Kizitofahad-rgb',
  linkedinUrl: 'https://www.linkedin.com/in/kizito-fahad-439a793a0',
  makerereLiveUrl: 'https://cs.mak.ac.ug',
  makerereCocisUrl: 'https://cocis.mak.ac.ug',
  noorLiveUrl: 'https://noor-studio-5361.ai.studio/',
  movieZoneLiveUrl: 'https://movie-zone-1a8i-alpha.vercel.app/home',
  portrait: 'assets/kizito.jpg',
  soundtrack: 'assets/cant-hold-us.mp3',
};

export type ProjectCategory = 'all' | 'institutional' | 'live' | 'in-development';

export type ProjectGalleryItem = {
  src: string;
  title: string;
  caption: string;
};

export type Project = {
  id: string;
  slug: string;
  name: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  status: string;
  year: string;
  tagline: string;
  summary: string;
  stack: string;
  image: string;
  liveUrl?: string;
  liveLabel?: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
  featured?: boolean;
  institution?: string;
  role?: string;
  highlights: string[];
  note?: string;
  gallery?: ProjectGalleryItem[];
};

export type Certificate = {
  id: string;
  issuer: string;
  title: string;
  summary: string;
  image: string;
  pdf: string;
  featured?: boolean;
  certId?: string;
  date?: string;
};

export const projects: Project[] = [
  {
    id: '01',
    slug: 'makerere-cs',
    name: 'Makerere CS Department',
    category: 'institutional',
    categoryLabel: 'Institutional',
    status: 'Production',
    year: '2026',
    tagline: 'Official Department of Computer Science web platform for Makerere University.',
    summary:
      'Contributed to frontend engineering, UI architecture, and responsive design for the official Makerere University Department of Computer Science website under the College of Computing and Information Sciences (CoCIS).',
    stack: 'React · Next.js · TypeScript · Responsive UI',
    image: 'assets/projects/mak-cs-news.png',
    liveUrl: profile.makerereLiveUrl,
    liveLabel: 'Visit cs.mak.ac.ug',
    secondaryUrl: profile.makerereCocisUrl,
    secondaryLabel: 'CoCIS Portal',
    featured: true,
    institution: 'Makerere University · CoCIS',
    role: 'Frontend Engineering & UI Design Contributor',
    highlights: [
      'Department news and announcements hub with category filtering and live search',
      'Graduate Fellows vacancy layout with eligibility details and sidebar navigation',
      'Application procedure workflows, benefit breakdowns, and direct email triggers',
      'Multi-card academic story grid covering research, awards, and leadership updates',
      'University header with crest integration, e-learning links, and dark mode toggle',
    ],
    note: 'Built and refined core public-facing views spanning departmental announcements, graduate fellow opportunities, and cross-device navigation.',
    gallery: [
      {
        src: 'assets/projects/mak-cs-news.png',
        title: 'Department news and announcement hub',
        caption: 'Main index with News, Opportunity, and Event category filters, keyword search, and featured editorial cards.',
      },
      {
        src: 'assets/projects/mak-cs-article.png',
        title: 'Graduate Fellows opportunity layout',
        caption: 'Structured vacancy detail view with eligibility criteria, duties, and integrated CoCIS faculty sidebar.',
      },
      {
        src: 'assets/projects/mak-cs-application.png',
        title: 'Application workflow and benefits view',
        caption: 'Clear requirement checklists, emolument disclosures, deadline context, and direct submission actions.',
      },
      {
        src: 'assets/projects/mak-cs-grid.png',
        title: 'Academic story grid',
        caption: 'Responsive card layouts highlighting departmental milestones, Earthshot Prize finalists, and leadership news.',
      },
      {
        src: 'assets/projects/mak-cs-portal.png',
        title: 'Header navigation and quick links',
        caption: 'Official Makerere crest integration with student e-learning shortcuts, timetable access, and theme switch.',
      },
    ],
  },
  {
    id: '02',
    slug: 'noor',
    name: 'Noor',
    category: 'live',
    categoryLabel: 'Live Web App',
    status: 'Live',
    year: '2026',
    tagline: 'A calm Quran study and daily reflection workspace.',
    summary:
      'Designed around quiet readability, word-by-word tajweed analysis, verse reflections, and audio recitations. Built as a responsive progressive web application with focused typography.',
    stack: 'React · Tailwind CSS · Audio Engine · PWA',
    image: 'assets/projects/noor-preview.jpg',
    liveUrl: profile.noorLiveUrl,
    liveLabel: 'Open Noor',
    featured: true,
    role: 'Creator & Frontend Developer',
    highlights: [
      'Word-by-word tajweed breakdown with crisp Arabic and translation alignment',
      'Switchable Surah and Mushaf reading modes for distraction-free study',
      'Integrated Tafsir Ibn Kathir context and Alafasy recitation playback',
      'Installable progressive web app designed for quiet daily reading',
    ],
    note: 'Created for personal Quranic study, focus, and daily clarity.',
  },
  {
    id: '03',
    slug: 'movie-zone',
    name: 'Movie Zone',
    category: 'live',
    categoryLabel: 'Live Web App',
    status: 'Live',
    year: '2026',
    tagline: 'Cinematic discovery portal with fast filtering and trailer previews.',
    summary:
      'A streamlined film discovery web application built to help viewers find movies quickly using curated metadata filtering, clean poster grids, and instant trailer playback.',
    stack: 'React · Media UI · API Integration',
    image: 'assets/projects/movie-zone-preview.jpg',
    liveUrl: profile.movieZoneLiveUrl,
    liveLabel: 'Open Movie Zone',
    role: 'Creator & Full-Stack Builder',
    highlights: [
      'Curated metadata filters across genres, ratings, and release windows',
      'Fast client-side navigation between film detail views and related titles',
      'Responsive media cards and uncluttered trailer viewing surfaces',
    ],
    note: 'Built to explore fluid media browsing and clean interface pacing.',
  },
  {
    id: '04',
    slug: 'smart-ride-ug',
    name: 'Smart Ride UG',
    category: 'in-development',
    categoryLabel: 'In Development',
    status: 'Prototype',
    year: '2026',
    tagline: 'Local urban mobility and fare estimation for Kampala.',
    summary:
      'Exploring cleaner ways to navigate Kampala by combining spatial pickup mapping, local boda-boda node modeling, and contextual fare estimates built for low-bandwidth mobile environments.',
    stack: 'Mobile Web · Spatial Geocoding · Routing',
    image: 'assets/projects/smart_ride_preview_1790704919109.jpg',
    role: 'Product Architecture & Prototyping',
    highlights: [
      'Offline-resilient GPS caching concepts for intermittent connectivity',
      'Kampala stage and junction node graph for realistic local routing',
      'Transparent contextual fare estimation engine',
    ],
  },
  {
    id: '05',
    slug: 'iles',
    name: 'ILES',
    category: 'in-development',
    categoryLabel: 'In Development',
    status: 'Concept',
    year: '2026',
    tagline: 'Human-centered academic learning and syllabus lattice.',
    summary:
      'An educational platform concept examining how university courseware, syllabus topics, and research materials can be navigated as an interconnected knowledge graph.',
    stack: 'Web · Knowledge Graphs · Adaptive Learning',
    image: 'assets/projects/iles_platform_preview_1790704930962.jpg',
    role: 'Research & Systems Design',
    highlights: [
      'Structured syllabus ingestion mapping prerequisites and learning outcomes',
      'Interactive topic tree views for clearer semester study planning',
      'Peer synchronization workflows for study groups',
    ],
  },
];

export const certificates: Certificate[] = [
  {
    id: 'claude-101',
    issuer: 'Anthropic',
    title: 'Claude 101',
    summary: 'Certificate of Completion covering modern large language model workflows and structured reasoning.',
    image: 'assets/certs/claude-101-thumb.png',
    pdf: 'assets/certs/claude-101-cert.pdf',
    featured: true,
  },
  {
    id: 'ccna',
    issuer: 'Cisco Networking Academy',
    title: 'CCNA: Introduction to Networks',
    summary: 'Completed at Makerere University, College of Computing and Information Sciences.',
    certId: '401ff79d-1aad-406f-9593-027ba3ad4b09',
    date: '26 Jul 2026',
    image: 'assets/certs/ccna-thumb.jpg',
    pdf: 'assets/certs/ccna-cert.pdf',
  },
  {
    id: 'openai',
    issuer: 'OpenAI Academy',
    title: 'AI Foundations',
    summary: 'Course Completion Certificate covering neural architectures and foundational model principles.',
    certId: 'yqby21jc2l',
    date: 'August 18, 2026',
    image: 'assets/certs/openai-thumb.jpg',
    pdf: 'assets/certs/openai-cert.pdf',
  },
];

export const capabilities = [
  {
    index: '01',
    title: 'Web & Interface Engineering',
    description:
      'Building fast, accessible client applications with React, TypeScript, and modern CSS systems designed for clarity across desktop and mobile screens.',
    focus: 'React · TypeScript · Tailwind CSS · Accessibility',
  },
  {
    index: '02',
    title: 'Applied AI & Modern Workflows',
    description:
      'Grounded through OpenAI Academy and Anthropic certifications, applying structured prompt workflows and foundational model concepts to practical software.',
    focus: 'LLM Architecture · Tooling · Evaluation',
  },
  {
    index: '03',
    title: 'Institutional University Systems',
    description:
      'Hands-on contribution to the official Makerere University Department of Computer Science portal — from news publishing hubs to graduate fellow listings.',
    focus: 'Public Web Portals · Content Architecture · Responsive UX',
  },
];

export const quickMetrics = [
  { value: '05', label: 'Selected projects' },
  { value: '03', label: 'Verified credentials' },
  { value: 'MAK CS', label: 'Institutional site shipped' },
  { value: '2026', label: 'Embedded & robotics focus' },
];
