import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Copy, Download, X } from 'lucide-react';
import { assetUrl } from '@/lib/assets';
import type { Certificate } from '@/data/portfolio';

type CertificateModalProps = {
  certificate: Certificate | null;
  onClose: () => void;
  onCopyText: (value: string, label: string) => void;
};

export function CertificateModal({ certificate, onClose, onCopyText }: CertificateModalProps) {
  useEffect(() => {
    if (!certificate) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate && (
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
          aria-label={`${certificate.title} credential preview`}
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-4xl max-h-[92dvh] flex flex-col rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-strong)] shadow-2xl overflow-hidden"
          >
            <div className="flex items-start justify-between gap-4 px-5 sm:px-7 py-5 hairline-b shrink-0">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)] mb-1">
                  <span>{certificate.issuer}</span>
                  {certificate.date && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{certificate.date}</span>
                    </>
                  )}
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                  {certificate.title}
                </h2>
                <p className="text-sm text-[var(--text-secondary)] mt-1">{certificate.summary}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close credential preview"
                className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 p-4 sm:p-6 bg-[var(--bg-surface-elevated)]/40 overflow-hidden">
              <iframe
                src={`${assetUrl(certificate.pdf)}#view=FitH`}
                title={`${certificate.title} PDF preview`}
                className="w-full h-[58dvh] sm:h-[62dvh] rounded-xl border border-[var(--border-subtle)] bg-white"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-4 hairline-t shrink-0">
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] min-w-0">
                {certificate.certId ? (
                  <>
                    <span className="font-mono truncate max-w-[240px] sm:max-w-none">
                      ID: {certificate.certId}
                    </span>
                    <button
                      type="button"
                      onClick={() => onCopyText(certificate.certId!, 'Credential ID copied')}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Copy className="w-3.5 h-3.5" /> Copy ID
                    </button>
                  </>
                ) : (
                  <span>PDF document preview</span>
                )}
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)] transition-colors"
                >
                  Close
                </button>
                <a
                  href={assetUrl(certificate.pdf)}
                  download
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium bg-[var(--accent)] text-white dark:text-[#0c0e12] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4" /> Download PDF
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
