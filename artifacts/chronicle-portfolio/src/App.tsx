import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Eye,
  Github,
  LayoutGrid,
  Linkedin,
  List,
  Mail,
  Menu,
  Moon,
  Search,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { Toaster, toast } from 'sonner';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { ErrorBoundary } from '@/components/error-boundary';
import { AmbientStudioCanvas } from '@/components/AmbientStudioCanvas';
import { CommandPalette } from '@/components/CommandPalette';
import { ProjectInspectorModal } from '@/components/ProjectInspectorModal';
import { CertificateModal } from '@/components/CertificateModal';
import { RoboticsSchematic } from '@/components/RoboticsSchematic';
import { SmartImage } from '@/components/SmartImage';
import { assetUrl } from '@/lib/assets';
import {
  capabilities,
  certificates,
  profile,
  projects,
  quickMetrics,
  type Certificate,
  type Project,
  type ProjectCategory,
} from '@/data/portfolio';
import NotFound from '@/pages/not-found';

const navLinks = [
  { label: 'Overview', href: '#top' },
  { label: 'Engineering', href: '#engineering' },
  { label: 'Projects', href: '#projects' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
];

const categoryFilters: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'institutional', label: 'Institutional' },
  { id: 'live', label: 'Live' },
  { id: 'in-development', label: 'In development' },
];

const marqueeItems = [
  'Makerere University',
  'Computer Science',
  'Web Engineering',
  'UI Architecture',
  'Applied AI',
  'Embedded Systems',
  'Robotics',
];

function PortfolioHome() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return true;
  });
  const [navOpen, setNavOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [audioOn, setAudioOn] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'bento' | 'list'>('bento');
  const [inspectProject, setInspectProject] = useState<Project | null>(null);
  const [inspectGalleryStart, setInspectGalleryStart] = useState(0);
  const [activeCertificate, setActiveCertificate] = useState<Certificate | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const openInspector = (project: Project, startIdx = 0) => {
    setInspectGalleryStart(startIdx);
    setInspectProject(project);
  };

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio(assetUrl(profile.soundtrack));
    audio.loop = true;
    audio.volume = 0.45;
    audioRef.current = audio;
    return () => {
      audio.pause();
      audio.src = '';
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('kf-theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audioOn) {
      audio.pause();
      setAudioOn(false);
      toast('Soundtrack paused');
    } else {
      audio
        .play()
        .then(() => {
          setAudioOn(true);
          toast('Soundtrack playing');
        })
        .catch(() => {
          toast.error('Audio playback was blocked by your browser.');
        });
    }
  };

  const copyText = async (value: string, label: string, key?: string) => {
    try {
      await navigator.clipboard.writeText(value);
      toast.success(label);
      if (key) {
        setCopiedKey(key);
        window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2000);
      }
    } catch {
      toast.error('Could not copy to clipboard.');
    }
  };

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCat = activeCategory === 'all' || project.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        project.name.toLowerCase().includes(q) ||
        project.tagline.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.stack.toLowerCase().includes(q) ||
        project.categoryLabel.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  const makerereProject = projects[0];

  return (
    <div id="top" className="min-h-dvh relative text-[var(--text-primary)]">
      <AmbientStudioCanvas isDark={isDark} />

      {/* 3-Zone Top Bar Contract */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
          scrolled || navOpen
            ? 'bg-[var(--bg-canvas)]/88 backdrop-blur-xl hairline-b'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0"
          >
            {profile.name}
          </a>

          {/* Zone 2: Concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--text-secondary)]"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-[var(--accent)] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action (plus mobile menu toggle on small screens) */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#contact"
              className="hidden md:inline-flex items-center justify-center px-4 py-2 rounded-xl text-sm font-medium bg-[var(--accent)] text-white dark:text-[#0c0e12] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
            >
              Get in touch
            </a>
            <button
              type="button"
              onClick={() => setNavOpen((v) => !v)}
              aria-label={navOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={navOpen}
              className="md:hidden w-11 h-11 rounded-xl flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)] transition-colors"
            >
              {navOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {navOpen && (
          <div className="md:hidden px-5 pb-5 pt-2 bg-[var(--bg-canvas)]/95 backdrop-blur-xl hairline-b">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setNavOpen(false)}
                  className="px-3 py-2.5 rounded-xl text-base font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setNavOpen(false);
                  setCommandOpen(true);
                }}
                className="mt-2 px-3 py-2.5 rounded-xl text-left text-sm font-medium text-[var(--accent)] hover:bg-[var(--accent-soft)] transition-colors flex items-center gap-2"
              >
                <Search className="w-4 h-4" /> Quick jump menu
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="relative z-10">
        {/* Hero Split */}
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-28 sm:pt-32 pb-12 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left column: Typography & Primary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex flex-col justify-center"
            >
              <div className="flex flex-wrap items-center gap-2 text-sm text-[var(--text-muted)] mb-5">
                <span>{profile.institution}</span>
                <span aria-hidden="true">·</span>
                <span>{profile.location}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{profile.year}</span>
              </div>

              <h1 className="font-display font-bold tracking-[-0.03em] leading-[1.08] text-[clamp(2.5rem,5vw,4.15rem)] text-[var(--text-primary)] headline-balance">
                Building software with precision and{' '}
                <span className="studio-gradient-text">curiosity.</span>
              </h1>

              <p className="mt-6 text-base sm:text-lg leading-[1.68] text-[var(--text-secondary)] max-w-[58ch]">
                I’m Kizito Fahad, a Computer Science undergraduate at Makerere University. I design
                and build dependable web platforms — from institutional university systems to
                focused everyday tools — while deepening my work in embedded systems and robotics.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium bg-[var(--accent)] text-white dark:text-[#0c0e12] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                >
                  Explore projects
                  <ArrowDown className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={() => openInspector(makerereProject, 0)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)] transition-colors whitespace-nowrap shrink-0"
                >
                  Makerere CS case study
                  <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)]" />
                </button>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--text-muted)]">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors"
                >
                  <Github className="w-4 h-4" /> GitHub
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors"
                >
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
                <a
                  href={profile.makerereLiveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors"
                >
                  <ExternalLink className="w-4 h-4" /> cs.mak.ac.ug
                </a>
              </div>
            </motion.div>

            {/* Right column: Matching-height visual portrait container */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative h-full min-h-[380px] sm:min-h-[440px] lg:min-h-[480px] rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                <SmartImage
                  src={profile.portrait}
                  alt="Kizito Fahad portrait"
                  fallbackTitle={profile.name}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
                  <div className="font-display text-base font-semibold tracking-tight">
                    {profile.name}
                  </div>
                  <div className="text-xs text-white/80 mt-0.5">
                    Software engineering · Embedded systems · Robotics
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Full-width Studio Metrics & Workspace Utility Bar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 pt-8 hairline-t flex flex-col lg:flex-row lg:items-center justify-between gap-8"
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-10">
              {quickMetrics.map((metric) => (
                <div key={metric.label}>
                  <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight tabular-nums text-[var(--text-primary)]">
                    {metric.value}
                  </div>
                  <div className="text-xs text-[var(--text-muted)] mt-1">{metric.label}</div>
                </div>
              ))}
            </div>

            {/* Interactive Studio Preferences Bar */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setCommandOpen(true)}
                className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors whitespace-nowrap shrink-0"
                aria-label="Open quick search command menu"
              >
                <Search className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>Quick jump</span>
                <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[var(--bg-surface-elevated)] text-[var(--text-muted)]">
                  ⌘K
                </kbd>
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors whitespace-nowrap shrink-0"
                aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              >
                {isDark ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <span>Light</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <span>Dark</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={toggleAudio}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors whitespace-nowrap shrink-0"
                aria-label={audioOn ? 'Pause ambient soundtrack' : 'Play ambient soundtrack'}
              >
                {audioOn ? (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <span>Sound on</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                    <span>Sound off</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </section>

        {/* Subtle Editorial Marquee Divider */}
        <div
          aria-hidden="true"
          className="overflow-hidden py-4 hairline-t hairline-b bg-[var(--bg-surface)]/45 select-none"
        >
          <div className="animate-studio-marquee">
            {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map(
              (item, index) => (
                <span
                  key={`${item}-${index}`}
                  className="inline-flex items-center text-xs sm:text-[13px] font-medium text-[var(--text-muted)] whitespace-nowrap"
                >
                  <span className="px-6">{item}</span>
                  <span className="opacity-40">·</span>
                </span>
              ),
            )}
          </div>
        </div>

        {/* 01. Engineering & Focus */}
        <section id="engineering" className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <div className="text-xs font-medium text-[var(--accent)] mb-3">
                01. Engineering & focus
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.15] text-[var(--text-primary)] headline-balance">
                Make it useful. Make it feel thoughtfully built.
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-[var(--text-secondary)] max-w-[46ch]">
                Every semester at Makerere University is an opportunity to bridge theory and working
                software. I care deeply about clarity in interfaces, edge-case reliability, and
                understanding how systems behave from the browser down to the hardware.
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
              {capabilities.map((cap) => (
                <div key={cap.index} className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <div className="sm:col-span-2 font-mono text-xs tabular-nums text-[var(--text-muted)] pt-1">
                    {cap.index}
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                      {cap.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)]">
                      {cap.description}
                    </p>
                    <div className="mt-3 text-xs text-[var(--text-muted)]">{cap.focus}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dedicated Embedded Systems & Robotics Spotlight */}
          <div
            id="robotics"
            className="mt-16 rounded-2xl surface-card p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-7 space-y-4">
              <div className="text-xs font-medium text-[var(--text-muted)]">
                Active research area · 2026
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] headline-balance">
                Embedded systems and robotics
              </h3>
              <p className="text-[15px] leading-relaxed text-[var(--text-secondary)] max-w-[58ch]">
                Alongside full-stack web engineering, my core academic and lab focus centers on
                microcontrollers, low-level firmware, hardware-software interfaces, and closed-loop
                autonomous robotics. Prototypes currently in testing will be published here as they
                reach completion.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-[var(--text-muted)]">
                <span>Microcontrollers</span>
                <span aria-hidden="true">·</span>
                <span>Firmware & RTOS</span>
                <span aria-hidden="true">·</span>
                <span>Sensor integration</span>
                <span aria-hidden="true">·</span>
                <span>Control loops</span>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl bg-[var(--bg-surface-elevated)] p-4 sm:p-5">
              <RoboticsSchematic />
            </div>
          </div>
        </section>

        {/* 02. Selected Projects Studio Workspace */}
        <section id="projects" className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24 hairline-t">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="text-xs font-medium text-[var(--accent)] mb-3">
                02. Selected projects
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] headline-balance">
                Work across web platforms and prototypes
              </h2>
            </div>
            <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] max-w-[40ch]">
              Inspect detailed views, explore system screenshots, or launch live deployments
              directly.
            </p>
          </div>

          {/* Interactive Filter, Search & Layout Switch Toolbar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[var(--bg-surface-elevated)] w-fit"
              role="group"
              aria-label="Filter projects by category"
            >
              {categoryFilters.map((tab) => {
                const active = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveCategory(tab.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter projects..."
                  aria-label="Filter projects"
                  className="w-full h-10 pl-10 pr-3 rounded-xl text-sm bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] outline-none transition-colors"
                />
              </div>

              <div
                className="inline-flex items-center gap-1 p-1 rounded-xl bg-[var(--bg-surface-elevated)] shrink-0"
                role="group"
                aria-label="Switch project layout"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('bento')}
                  aria-label="Bento grid view"
                  aria-pressed={viewMode === 'bento'}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === 'bento'
                      ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-label="List view"
                  aria-pressed={viewMode === 'list'}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === 'list'
                      ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Empty state */}
          {filteredProjects.length === 0 ? (
            <div className="rounded-2xl surface-card py-16 px-6 text-center">
              <p className="font-display text-base font-semibold text-[var(--text-primary)]">
                No projects match “{searchQuery}”
              </p>
              <p className="text-sm text-[var(--text-muted)] mt-1">
                Try clearing your filter or searching a different keyword.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  setSearchQuery('');
                }}
                className="mt-5 px-4 py-2 rounded-xl text-sm font-medium bg-[var(--accent)] text-white dark:text-[#0c0e12] hover:opacity-90 transition-opacity"
              >
                Reset filters
              </button>
            </div>
          ) : viewMode === 'bento' ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredProjects.map((project, index) => {
                const isHeroFeature =
                  index === 0 && activeCategory === 'all' && !searchQuery.trim();

                if (isHeroFeature) {
                  return (
                    <article
                      key={project.id}
                      className="lg:col-span-2 rounded-2xl surface-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 group"
                    >
                      <button
                        type="button"
                        onClick={() => openInspector(project, 0)}
                        className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-[var(--bg-surface-elevated)] text-left"
                        aria-label={`Inspect ${project.name} screenshots`}
                      >
                        <SmartImage
                          src={project.image}
                          alt={`${project.name} preview`}
                          fallbackTitle={project.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 to-transparent pointer-events-none" />
                        {project.gallery && (
                          <div className="absolute bottom-4 left-4 text-xs font-medium text-white/95">
                            {project.gallery.length} system screenshots available
                          </div>
                        )}
                      </button>

                      <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)] mb-3">
                          <span className="font-mono tabular-nums">{project.id}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.institution || project.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.status}</span>
                        </div>

                        <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                          {project.name}
                        </h3>

                        <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                          {project.summary}
                        </p>

                        <div className="mt-4 text-xs text-[var(--text-muted)]">{project.stack}</div>

                        {/* Interactive mini screenshot strip */}
                        {project.gallery && project.gallery.length > 1 && (
                          <div className="mt-6 flex gap-2 overflow-x-auto pb-1">
                            {project.gallery.map((shot, shotIndex) => (
                              <button
                                key={shot.src}
                                type="button"
                                onClick={() => openInspector(project, shotIndex)}
                                className="w-16 aspect-[16/10] shrink-0 rounded-md overflow-hidden border border-[var(--border-subtle)] hover:border-[var(--accent)] transition-colors"
                                aria-label={`Preview ${shot.title}`}
                              >
                                <SmartImage
                                  src={shot.src}
                                  alt={shot.title}
                                  className="w-full h-full object-cover"
                                />
                              </button>
                            ))}
                          </div>
                        )}

                        <div className="mt-auto pt-7 flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={() => openInspector(project, 0)}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-[var(--accent)] text-white dark:text-[#0c0e12] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                          >
                            <Eye className="w-4 h-4" /> Inspect project
                          </button>

                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium text-[var(--text-primary)] border border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)] transition-colors whitespace-nowrap shrink-0"
                            >
                              {project.liveLabel || 'Visit site'}
                              <ArrowUpRight className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                }

                return (
                  <article
                    key={project.id}
                    className="rounded-2xl surface-card overflow-hidden flex flex-col group"
                  >
                    <button
                      type="button"
                      onClick={() => openInspector(project, 0)}
                      className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-surface-elevated)] text-left"
                      aria-label={`Inspect ${project.name}`}
                    >
                      <SmartImage
                        src={project.image}
                        alt={`${project.name} preview`}
                        fallbackTitle={project.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </button>

                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)] mb-2.5">
                        <span className="font-mono tabular-nums">{project.id}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.status}</span>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                        {project.name}
                      </h3>

                      <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)]">
                        {project.summary}
                      </p>

                      <div className="mt-4 mb-5 text-xs text-[var(--text-muted)]">{project.stack}</div>

                      <div className="mt-auto pt-5 flex items-center justify-between gap-3 hairline-t">
                        <button
                          type="button"
                          onClick={() => openInspector(project, 0)}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
                        >
                          <Eye className="w-4 h-4" /> Inspect details
                        </button>

                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent)] hover:opacity-80 transition-opacity whitespace-nowrap shrink-0"
                          >
                            {project.liveLabel || 'Open live'}
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        ) : (
                          <span className="text-xs text-[var(--text-muted)]">In development</span>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl surface-card divide-y divide-[var(--border-subtle)] overflow-hidden">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[var(--bg-surface-hover)]/60 transition-colors"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="font-mono text-xs tabular-nums text-[var(--text-muted)] w-6 shrink-0">
                      {project.id}
                    </span>
                    <div className="w-16 aspect-[16/10] rounded-lg overflow-hidden shrink-0 border border-[var(--border-subtle)] hidden sm:block">
                      <SmartImage
                        src={project.image}
                        alt={project.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="font-display font-semibold text-base text-[var(--text-primary)] truncate">
                        {project.name}
                      </div>
                      <div className="text-xs text-[var(--text-muted)] truncate mt-0.5">
                        {project.categoryLabel} · {project.status} · {project.stack}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0 pl-10 sm:pl-0">
                    <button
                      type="button"
                      onClick={() => openInspector(project, 0)}
                      className="px-3.5 py-2 rounded-xl text-xs font-medium bg-[var(--bg-surface-elevated)] text-[var(--text-primary)] hover:bg-[var(--border-subtle)] transition-colors whitespace-nowrap shrink-0"
                    >
                      Inspect
                    </button>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-medium text-[var(--accent)] hover:bg-[var(--accent-soft)] transition-colors whitespace-nowrap shrink-0"
                      >
                        Open <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 03. Credentials */}
        <section id="credentials" className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24 hairline-t">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="text-xs font-medium text-[var(--accent)] mb-3">
                03. Credentials
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] headline-balance">
                Certifications and coursework
              </h2>
            </div>
            <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] max-w-[40ch]">
              Preview original PDF documents or download copies directly for verification.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {certificates.map((cert) => (
              <article
                key={cert.id}
                className="rounded-2xl surface-card overflow-hidden flex flex-col group"
              >
                <button
                  type="button"
                  onClick={() => setActiveCertificate(cert)}
                  className="aspect-[16/11] w-full overflow-hidden bg-[var(--bg-surface-elevated)] border-b border-[var(--border-subtle)] text-left"
                  aria-label={`Preview ${cert.title} certificate`}
                >
                  <SmartImage
                    src={cert.image}
                    alt={`${cert.issuer} ${cert.title}`}
                    fallbackTitle={cert.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>

                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <div className="text-xs text-[var(--text-muted)] mb-2">
                    {cert.issuer}
                    {cert.date ? ` · ${cert.date}` : ''}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {cert.summary}
                  </p>
                  {cert.certId && (
                    <div className="mt-3 font-mono text-[11px] text-[var(--text-muted)] truncate">
                      ID: {cert.certId}
                    </div>
                  )}

                  <div className="mt-auto pt-5 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveCertificate(cert)}
                      className="text-sm font-medium text-[var(--accent)] hover:opacity-80 transition-opacity whitespace-nowrap shrink-0"
                    >
                      Preview PDF
                    </button>
                    <a
                      href={assetUrl(cert.pdf)}
                      download
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Download className="w-3.5 h-3.5" /> Download
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 04. Contact */}
        <section id="contact" className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24 hairline-t">
          <div className="rounded-3xl surface-card p-8 sm:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="text-xs font-medium text-[var(--accent)] mb-3">04. Contact</div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)] headline-balance">
                Let’s build something meaningful.
              </h2>
              <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed max-w-[52ch]">
                Open to software engineering collaborations, research initiatives, embedded systems
                projects, and thoughtful product work.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium bg-[var(--accent)] text-white dark:text-[#0c0e12] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                >
                  <Mail className="w-4 h-4" /> Send an email
                </a>

                <button
                  type="button"
                  onClick={() => copyText(profile.email, 'Email address copied', 'email')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)] transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedKey === 'email' ? (
                    <>
                      <Check className="w-4 h-4 text-[var(--accent)]" /> Copied email
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" /> Copy email
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="py-4 flex items-center justify-between gap-4 hover:text-[var(--accent)] transition-colors"
              >
                <span className="flex items-center gap-3 text-sm font-medium">
                  <Github className="w-4 h-4 text-[var(--text-muted)]" /> GitHub
                </span>
                <span className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] font-mono">
                  Kizitofahad-rgb <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="py-4 flex items-center justify-between gap-4 hover:text-[var(--accent)] transition-colors"
              >
                <span className="flex items-center gap-3 text-sm font-medium">
                  <Linkedin className="w-4 h-4 text-[var(--text-muted)]" /> LinkedIn
                </span>
                <span className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] font-mono">
                  Connect <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </a>

              <button
                type="button"
                onClick={() => copyText(window.location.href, 'Portfolio URL copied', 'site')}
                className="w-full py-4 flex items-center justify-between gap-4 text-left hover:text-[var(--accent)] transition-colors"
              >
                <span className="flex items-center gap-3 text-sm font-medium">
                  {copiedKey === 'site' ? (
                    <Check className="w-4 h-4 text-[var(--accent)]" />
                  ) : (
                    <Copy className="w-4 h-4 text-[var(--text-muted)]" />
                  )}
                  Share portfolio
                </span>
                <span className="text-xs text-[var(--text-muted)]">
                  {copiedKey === 'site' ? 'Link copied' : 'Copy URL'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setCommandOpen(true)}
                className="w-full py-4 flex items-center justify-between gap-4 text-left hover:text-[var(--accent)] transition-colors"
              >
                <span className="flex items-center gap-3 text-sm font-medium">
                  <Search className="w-4 h-4 text-[var(--text-muted)]" /> Command menu
                </span>
                <kbd className="font-mono text-[11px] px-2 py-0.5 rounded bg-[var(--bg-surface-elevated)] text-[var(--text-muted)]">
                  ⌘K
                </kbd>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 py-10 hairline-t flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
        <div>
          © {profile.year} {profile.name} · {profile.location}
        </div>
        <div className="flex items-center gap-5">
          <a href="#projects" className="hover:text-[var(--text-primary)] transition-colors">
            Projects
          </a>
          <a href="#credentials" className="hover:text-[var(--text-primary)] transition-colors">
            Credentials
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1 hover:text-[var(--text-primary)] transition-colors"
          >
            Back to top <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>
      </footer>

      {/* Interactive Modals */}
      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        audioOn={audioOn}
        onToggleAudio={toggleAudio}
        onInspectProject={(project) => setInspectProject(project)}
        onViewCertificate={(cert) => setActiveCertificate(cert)}
        onCopyText={(val, label) => copyText(val, label)}
      />

      <ProjectInspectorModal
        project={inspectProject}
        initialGalleryIndex={inspectGalleryStart}
        onClose={() => setInspectProject(null)}
      />

      <CertificateModal
        certificate={activeCertificate}
        onClose={() => setActiveCertificate(null)}
        onCopyText={(val, label) => copyText(val, label)}
      />

      <Toaster
        position="bottom-center"
        theme={isDark ? 'dark' : 'light'}
        toastOptions={{
          style: {
            background: 'var(--bg-surface)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-strong)',
          },
        }}
      />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={PortfolioHome} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  const raw = import.meta.env.BASE_URL || '';
  const routerBase = raw === '/' || raw === './' || raw === '.' ? '' : raw.replace(/\/$/, '');

  return (
    <ErrorBoundary>
      <WouterRouter base={routerBase}>
        <Router />
      </WouterRouter>
    </ErrorBoundary>
  );
}
