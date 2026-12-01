import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, Search } from 'lucide-react';
import { posts } from '../lib/posts';

export function NotesPage() {
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [query, setQuery] = useState('');

  const allTags = useMemo(() => {
    const set = new Set<string>();
    for (const p of posts) {
      for (const t of p.tags) set.add(t);
    }
    return ['All', ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (selectedTag !== 'All' && !post.tags.includes(selectedTag)) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [selectedTag, query]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="border-b border-[var(--border)] pb-6">
        <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
          Engineering Log &amp; Articles
        </div>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--text)]">
          Notes &amp; Blog
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
          Technical write-ups, architecture notes, and lessons learned building automated
          manufacturing systems, PLC/SCADA integrations, and Digital Twins. Written in Markdown
          under <code className="font-mono text-xs">src/content/posts/</code>.
        </p>
      </div>

      {/* Filters & Search */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {allTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(tag)}
              className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer ${
                selectedTag === tag
                  ? 'bg-[var(--accent)] text-white'
                  : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--accent)]'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes..."
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] py-1.5 pl-9 pr-3 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
          />
        </div>
      </div>

      {/* Articles List */}
      <div className="mt-8 space-y-4">
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[var(--border)] bg-[var(--surface)] p-10 text-center text-sm text-[var(--muted)]">
            No notes matched your filter.
          </div>
        ) : (
          filtered.map((post) => (
            <Link
              key={post.slug}
              to={`/notes/${post.slug}`}
              className="group block rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all hover:border-[var(--accent)]/60"
            >
              <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-[var(--muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  {post.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  {post.readingTime}
                </span>
              </div>

              <h2 className="mt-2 text-lg font-bold text-[var(--text)] transition-colors group-hover:text-[var(--accent)] sm:text-xl">
                {post.title}
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {post.summary}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[var(--surface-alt)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--muted)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--accent)]">
                  Read article
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
