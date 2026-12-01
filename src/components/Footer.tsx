import { Link } from 'react-router-dom';
import { profile } from '../data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-4 py-7 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:px-6">
        <div className="font-mono">
          © {year} {profile.name} ·{' '}
          <a
            href={`https://github.com/${profile.handle}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-secondary)] hover:text-[var(--accent)]"
          >
            {profile.domain}
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-4 font-mono">
          <Link to="/" className="hover:text-[var(--accent)]">
            Home
          </Link>
          <Link to="/my-lab" className="hover:text-[var(--accent)]">
            Lab Tour (3D)
          </Link>
          <Link to="/publications" className="hover:text-[var(--accent)]">
            Publications
          </Link>
          <Link to="/notes" className="hover:text-[var(--accent)]">
            Notes
          </Link>
          <Link to="/research" className="hover:text-[var(--accent)]">
            Research
          </Link>
        </div>
      </div>
    </footer>
  );
}
