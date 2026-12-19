import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react';
import { SmartImage } from '@/components/SmartImage';
import type { Project } from '@/data/portfolio';

type InspectorTab = 'overview' | 'architecture' | 'gallery';

type ProjectInspectorModalProps = {
  project: Project | null;
  initialGalleryIndex?: number;
  onClose: () => void;
};

export function ProjectInspectorModal({
  project,
  initialGalleryIndex = 0,
  onClose,
}: ProjectInspectorModalProps) {
  const [activeTab, setActiveTab] = useState<InspectorTab>('overview');
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  const hasGallery = Boolean(project?.gallery && project.gallery.length > 0);

  useEffect(() => {
    setActiveTab(hasGallery ? 'gallery' : 'overview');
    setGalleryIndex(
      hasGallery && project?.gallery
        ? Math.min(Math.max(initialGalleryIndex, 0), project.gallery.length - 1)
        : 0,
    );
    setIsZoomed(false);
  }, [project?.id, hasGallery, initialGalleryIndex, project?.gallery]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (isZoomed) {
          setIsZoomed(false);
        } else {
          onClose();
        }
      } else if (hasGallery && event.key === 'ArrowRight') {
        setGalleryIndex((prev) =>
          prev === project.gallery!.length - 1 ? 0 : prev + 1,
        );
      } else if (hasGallery && event.key === 'ArrowLeft') {
        setGalleryIndex((prev) =>
          prev === 0 ? project.gallery!.length - 1 : prev - 1,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, hasGallery, isZoomed, onClose]);

  const currentMedia =
    hasGallery && project?.gallery
      ? project.gallery[galleryIndex]
      : project
        ? { src: project.image, title: project.name, caption: project.tagline }
        : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 dark:bg-black/75 backdrop-blur-md"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} details`}
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={`w-full ${
              isZoomed ? 'max-w-6xl' : 'max-w-4xl'
            } max-h-[92dvh] flex flex-col rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-strong)] shadow-2xl overflow-hidden transition-all duration-200`}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 px-5 sm:px-7 py-5 hairline-b shrink-0">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)] mb-1">
                  <span className="font-mono tabular-nums">{project.id}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.status}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{project.year}</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] truncate">
                  {project.name}
                </h2>
                <p className="text-sm text-[var(--text-secondary)] mt-1">
                  {project.tagline}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Interactive Tab Switcher */}
            <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-3 hairline-b bg-[var(--bg-surface-elevated)]/40 shrink-0">
              <div
                className="inline-flex items-center gap-1 p-1 rounded-xl bg-[var(--bg-surface-elevated)]"
                role="tablist"
                aria-label="Inspector views"
              >
                {hasGallery && (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'gallery'}
                    onClick={() => setActiveTab('gallery')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      activeTab === 'gallery'
                        ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    Screenshots ({project.gallery!.length})
                  </button>
                )}
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'overview'}
                  onClick={() => setActiveTab('overview')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    activeTab === 'overview'
                      ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Overview
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'architecture'}
                  onClick={() => setActiveTab('architecture')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    activeTab === 'architecture'
                      ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Key Features
                </button>
              </div>

              {activeTab === 'gallery' || !hasGallery ? (
                <button
                  type="button"
                  onClick={() => setIsZoomed((z) => !z)}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)] transition-colors whitespace-nowrap shrink-0"
                >
                  {isZoomed ? (
                    <>
                      <Minimize2 className="w-3.5 h-3.5" /> Compact view
                    </>
                  ) : (
                    <>
                      <Maximize2 className="w-3.5 h-3.5" /> Expand view
                    </>
                  )}
                </button>
              ) : null}
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-6">
              {activeTab === 'gallery' && hasGallery && project.gallery && currentMedia && (
                <div className="space-y-4">
                  <div className="relative rounded-xl overflow-hidden bg-slate-950/90 border border-[var(--border-subtle)]">
                    <SmartImage
                      src={currentMedia.src}
                      alt={currentMedia.title}
                      fallbackTitle={currentMedia.title}
                      className={`w-full ${
                        isZoomed ? 'max-h-[62vh]' : 'aspect-[16/10]'
                      } object-contain mx-auto`}
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setGalleryIndex((prev) =>
                          prev === 0 ? project.gallery!.length - 1 : prev - 1,
                        )
                      }
                      aria-label="Previous screenshot"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 text-white hover:bg-black/85 flex items-center justify-center backdrop-blur-sm transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setGalleryIndex((prev) =>
                          prev === project.gallery!.length - 1 ? 0 : prev + 1,
                        )
                      }
                      aria-label="Next screenshot"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 text-white hover:bg-black/85 flex items-center justify-center backdrop-blur-sm transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pt-1">
                    <div>
                      <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                        {currentMedia.title}
                      </h3>
                      <p className="text-sm text-[var(--text-secondary)] mt-0.5">
                        {currentMedia.caption}
                      </p>
                    </div>
                    <span className="text-xs font-mono tabular-nums text-[var(--text-muted)] whitespace-nowrap shrink-0">
                      {galleryIndex + 1} / {project.gallery.length}
                    </span>
                  </div>

                  <div className="flex gap-2.5 overflow-x-auto pb-1">
                    {project.gallery.map((item, idx) => (
                      <button
                        key={item.src}
                        type="button"
                        onClick={() => setGalleryIndex(idx)}
                        className={`relative shrink-0 w-28 aspect-[16/10] rounded-lg overflow-hidden transition-all ${
                          galleryIndex === idx
                            ? 'ring-2 ring-[var(--accent)] opacity-100'
                            : 'opacity-55 hover:opacity-90 border border-[var(--border-subtle)]'
                        }`}
                        aria-label={`View screenshot ${idx + 1}: ${item.title}`}
                      >
                        <SmartImage
                          src={item.src}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'overview' && (
                <div className="space-y-6">
                  {!hasGallery && (
                    <div className="rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]">
                      <SmartImage
                        src={project.image}
                        alt={`${project.name} preview`}
                        fallbackTitle={project.name}
                        className={`w-full ${
                          isZoomed ? 'max-h-[60vh] object-contain' : 'aspect-[16/9] object-cover'
                        }`}
                      />
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-2 space-y-4">
                      <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                        About this project
                      </h3>
                      <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
                        {project.summary}
                      </p>
                      {project.note && (
                        <p className="text-sm leading-relaxed text-[var(--text-secondary)] p-4 rounded-xl bg-[var(--bg-surface-elevated)]">
                          {project.note}
                        </p>
                      )}
                    </div>

                    <div className="space-y-4 md:pl-6 md:border-l md:border-[var(--border-subtle)]">
                      {project.role && (
                        <div>
                          <div className="text-xs text-[var(--text-muted)] mb-1">Role</div>
                          <div className="text-sm font-medium text-[var(--text-primary)]">
                            {project.role}
                          </div>
                        </div>
                      )}
                      {project.institution && (
                        <div>
                          <div className="text-xs text-[var(--text-muted)] mb-1">Organization</div>
                          <div className="text-sm font-medium text-[var(--text-primary)]">
                            {project.institution}
                          </div>
                        </div>
                      )}
                      <div>
                        <div className="text-xs text-[var(--text-muted)] mb-1">Technology</div>
                        <div className="text-sm text-[var(--text-primary)] leading-relaxed">
                          {project.stack}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-[var(--text-muted)] mb-1">Status</div>
                        <div className="text-sm font-medium text-[var(--text-primary)]">
                          {project.status} · {project.year}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'architecture' && (
                <div className="space-y-5">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                      Core deliverables and capabilities
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] mt-1">
                      Stack: {project.stack}
                    </p>
                  </div>

                  <div className="divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
                    {project.highlights.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-4 py-4">
                        <span className="font-mono text-xs tabular-nums text-[var(--text-muted)] pt-0.5 shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-[15px] text-[var(--text-primary)] leading-relaxed">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-4 hairline-t bg-[var(--bg-surface-elevated)]/40 shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)] transition-colors"
              >
                Close
              </button>

              <div className="flex flex-wrap items-center gap-2.5">
                {project.secondaryUrl && (
                  <a
                    href={project.secondaryUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium text-[var(--text-primary)] bg-[var(--bg-surface)] border border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)] transition-colors whitespace-nowrap shrink-0"
                  >
                    <ExternalLink className="w-4 h-4 text-[var(--accent)]" />
                    {project.secondaryLabel || 'Related link'}
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium bg-[var(--accent)] text-white dark:text-[#0c0e12] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                  >
                    {project.liveLabel || 'Open live site'}
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
