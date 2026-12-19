import { useEffect } from 'react';
import { Command } from 'cmdk';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Copy,
  FileText,
  FolderOpen,
  Github,
  Linkedin,
  Mail,
  Moon,
  Search,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { certificates, profile, projects, type Certificate, type Project } from '@/data/portfolio';

type CommandPaletteProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  audioOn: boolean;
  onToggleAudio: () => void;
  onInspectProject: (project: Project) => void;
  onViewCertificate: (certificate: Certificate) => void;
  onCopyText: (value: string, label: string) => void;
};

export function CommandPalette({
  open,
  onOpenChange,
  isDark,
  onToggleTheme,
  audioOn,
  onToggleAudio,
  onInspectProject,
  onViewCertificate,
  onCopyText,
}: CommandPaletteProps) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onOpenChange(!open);
      } else if (event.key === 'Escape' && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  const jumpTo = (selector: string) => {
    onOpenChange(false);
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/50 dark:bg-black/65 backdrop-blur-md"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onOpenChange(false);
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Command menu"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -10 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-xl rounded-2xl overflow-hidden bg-[var(--bg-surface)] border border-[var(--border-strong)] shadow-2xl"
          >
            <Command className="w-full" label="Quick navigation and actions">
              <div className="flex items-center gap-3 px-4 py-3.5 hairline-b">
                <Search className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                <Command.Input
                  autoFocus
                  placeholder="Jump to project, credential, section, or action..."
                  className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none"
                />
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  aria-label="Close command menu"
                  className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <Command.List className="max-h-[380px] overflow-y-auto p-2">
                <Command.Empty className="py-10 text-center text-sm text-[var(--text-muted)]">
                  No matching items found.
                </Command.Empty>

                <Command.Group heading="Sections">
                  {[
                    { label: 'Overview', target: '#top' },
                    { label: 'Engineering & Focus', target: '#engineering' },
                    { label: 'Embedded Systems & Robotics', target: '#robotics' },
                    { label: 'Projects', target: '#projects' },
                    { label: 'Credentials', target: '#credentials' },
                    { label: 'Contact', target: '#contact' },
                  ].map((item) => (
                    <Command.Item
                      key={item.target}
                      value={`Section ${item.label}`}
                      onSelect={() => jumpTo(item.target)}
                      className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm text-[var(--text-secondary)] cursor-pointer transition-colors"
                    >
                      <span className="font-medium text-[var(--text-primary)]">{item.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Group heading="Projects">
                  {projects.map((project) => (
                    <Command.Item
                      key={project.id}
                      value={`Project ${project.name} ${project.categoryLabel} ${project.stack}`}
                      onSelect={() => {
                        onOpenChange(false);
                        onInspectProject(project);
                      }}
                      className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <FolderOpen className="w-4 h-4 text-[var(--accent)] shrink-0" />
                        <div className="truncate">
                          <span className="font-medium text-[var(--text-primary)]">{project.name}</span>
                          <span className="text-xs text-[var(--text-muted)] ml-2">
                            {project.categoryLabel}
                          </span>
                        </div>
                      </div>
                      <span className="text-xs text-[var(--text-muted)] shrink-0">Inspect</span>
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Group heading="Credentials">
                  {certificates.map((cert) => (
                    <Command.Item
                      key={cert.id}
                      value={`Credential ${cert.issuer} ${cert.title}`}
                      onSelect={() => {
                        onOpenChange(false);
                        onViewCertificate(cert);
                      }}
                      className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <FileText className="w-4 h-4 text-[var(--accent)] shrink-0" />
                        <div className="truncate">
                          <span className="font-medium text-[var(--text-primary)]">{cert.title}</span>
                          <span className="text-xs text-[var(--text-muted)] ml-2">{cert.issuer}</span>
                        </div>
                      </div>
                      <span className="text-xs text-[var(--text-muted)] shrink-0">PDF</span>
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Group heading="Preferences & Actions">
                  <Command.Item
                    value="Toggle theme dark light appearance mode"
                    onSelect={() => {
                      onToggleTheme();
                      onOpenChange(false);
                    }}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm cursor-pointer transition-colors"
                  >
                    {isDark ? (
                      <Sun className="w-4 h-4 text-[var(--accent)]" />
                    ) : (
                      <Moon className="w-4 h-4 text-[var(--accent)]" />
                    )}
                    <span className="font-medium text-[var(--text-primary)]">
                      Switch to {isDark ? 'light' : 'dark'} theme
                    </span>
                  </Command.Item>

                  <Command.Item
                    value="Toggle soundtrack audio music sound"
                    onSelect={() => {
                      onToggleAudio();
                      onOpenChange(false);
                    }}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm cursor-pointer transition-colors"
                  >
                    {audioOn ? (
                      <VolumeX className="w-4 h-4 text-[var(--accent)]" />
                    ) : (
                      <Volume2 className="w-4 h-4 text-[var(--accent)]" />
                    )}
                    <span className="font-medium text-[var(--text-primary)]">
                      {audioOn ? 'Mute ambient soundtrack' : 'Play ambient soundtrack'}
                    </span>
                  </Command.Item>

                  <Command.Item
                    value="Copy email address contact"
                    onSelect={() => {
                      onCopyText(profile.email, 'Email address copied');
                      onOpenChange(false);
                    }}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm cursor-pointer transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[var(--accent)]" />
                    <span className="font-medium text-[var(--text-primary)]">Copy email address</span>
                    <span className="ml-auto text-xs font-mono text-[var(--text-muted)]">
                      {profile.email}
                    </span>
                  </Command.Item>

                  <Command.Item
                    value="Copy github link"
                    onSelect={() => {
                      onCopyText(profile.githubUrl, 'GitHub link copied');
                      onOpenChange(false);
                    }}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm cursor-pointer transition-colors"
                  >
                    <Copy className="w-4 h-4 text-[var(--accent)]" />
                    <span className="font-medium text-[var(--text-primary)]">Copy GitHub URL</span>
                  </Command.Item>

                  <Command.Item
                    value="Open github profile"
                    onSelect={() => {
                      window.open(profile.githubUrl, '_blank', 'noreferrer');
                      onOpenChange(false);
                    }}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm cursor-pointer transition-colors"
                  >
                    <Github className="w-4 h-4 text-[var(--text-muted)]" />
                    <span className="font-medium text-[var(--text-primary)]">Open GitHub</span>
                    <ArrowUpRight className="ml-auto w-3.5 h-3.5 text-[var(--text-muted)]" />
                  </Command.Item>

                  <Command.Item
                    value="Open linkedin profile"
                    onSelect={() => {
                      window.open(profile.linkedinUrl, '_blank', 'noreferrer');
                      onOpenChange(false);
                    }}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm cursor-pointer transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-[var(--text-muted)]" />
                    <span className="font-medium text-[var(--text-primary)]">Open LinkedIn</span>
                    <ArrowUpRight className="ml-auto w-3.5 h-3.5 text-[var(--text-muted)]" />
                  </Command.Item>
                </Command.Group>
              </Command.List>

              <div className="flex items-center justify-between px-4 py-2.5 hairline-t bg-[var(--bg-surface-elevated)]/60 text-xs text-[var(--text-muted)]">
                <span>Use arrow keys to navigate and Enter to select</span>
                <span className="font-mono">ESC to close</span>
              </div>
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
