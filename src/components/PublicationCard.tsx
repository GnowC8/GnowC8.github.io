import { useState } from 'react';
import { Check, ChevronDown, ChevronUp, Code2, Copy, ExternalLink, FileText } from 'lucide-react';
import type { Publication } from '../data/publications';
import { profile } from '../data/profile';

const categoryLabels: Record<Publication['category'], string> = {
  journal: 'Journal',
  conference: 'Conference',
  preprint: 'Preprint / Working Paper',
};

export function PublicationCard({ pub }: { pub: Publication }) {
  const [showAbstract, setShowAbstract] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyBibtex = async () => {
    try {
      await navigator.clipboard.writeText(pub.bibtex);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors in restricted contexts
    }
  };

  return (
    <article className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--accent)]/40">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="rounded-md bg-[var(--accent-soft)] px-2 py-0.5 font-mono font-medium text-[var(--accent)]">
          {categoryLabels[pub.category]}
        </span>
        <span className="font-mono text-[var(--muted)]">{pub.year}</span>
        {pub.isSample && (
          <span className="rounded-md border border-dashed border-amber-500/60 bg-amber-500/10 px-2 py-0.5 font-mono text-[11px] text-amber-700 dark:text-amber-300">
            Sample Entry — Edit in src/data/publications.ts
          </span>
        )}
      </div>

      <h3 className="mt-2.5 text-base font-semibold leading-snug text-[var(--text)] sm:text-[1.05rem]">
        {pub.title}
      </h3>

      <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
        {pub.authors.map((author, idx) => {
          const isMe = author.toLowerCase().includes(profile.name.toLowerCase());
          return (
            <span key={author + idx}>
              {idx > 0 && ', '}
              {isMe ? (
                <strong className="font-semibold text-[var(--text)] underline decoration-[var(--accent)]/50 underline-offset-3">
                  {author}
                </strong>
              ) : (
                author
              )}
            </span>
          );
        })}
      </p>

      <p className="mt-1 text-sm italic text-[var(--muted)]">{pub.venue}</p>

      {/* Tags & Actions */}
      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {pub.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-[var(--surface-alt)] px-2 py-0.5 font-mono text-[11px] text-[var(--muted)]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAbstract((s) => !s)}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
          >
            {showAbstract ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            Abstract
          </button>

          <button
            type="button"
            onClick={handleCopyBibtex}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                Copied BibTeX
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                BibTeX
              </>
            )}
          </button>

          {pub.pdfUrl && (
            <a
              href={pub.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <FileText className="h-3.5 w-3.5" />
              PDF
            </a>
          )}

          {pub.doi && (
            <a
              href={`https://doi.org/${pub.doi}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              DOI
            </a>
          )}

          {pub.codeUrl && (
            <a
              href={pub.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Code2 className="h-3.5 w-3.5" />
              Code
            </a>
          )}
        </div>
      </div>

      {showAbstract && (
        <div className="mt-3.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3.5 text-sm leading-relaxed text-[var(--text-secondary)]">
          <div className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
            Abstract
          </div>
          {pub.abstract}
        </div>
      )}
    </article>
  );
}
