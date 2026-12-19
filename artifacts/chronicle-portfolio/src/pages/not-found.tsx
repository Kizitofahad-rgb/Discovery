import { ArrowLeft } from 'lucide-react';
import { Link } from 'wouter';

export default function NotFound() {
  return (
    <div className="min-h-dvh w-full flex items-center justify-center px-6 bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <div className="w-full max-w-md rounded-2xl surface-card p-8 text-center">
        <div className="font-mono text-xs text-[var(--text-muted)] mb-2">404</div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
          Page not found
        </h1>
        <p className="mt-2.5 text-sm text-[var(--text-secondary)]">
          The page you’re looking for doesn’t exist or may have moved.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-[var(--accent)] text-white dark:text-[#0c0e12] hover:opacity-90 transition-opacity"
        >
          <ArrowLeft className="w-4 h-4" /> Back to overview
        </Link>
      </div>
    </div>
  );
}
