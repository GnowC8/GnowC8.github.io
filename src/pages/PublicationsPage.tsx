import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { publications, type PublicationCategory } from '../data/publications';
import { PublicationCard } from '../components/PublicationCard';

const filterTabs: { id: 'all' | PublicationCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'journal', label: 'Journals' },
  { id: 'conference', label: 'Conferences' },
  { id: 'preprint', label: 'Preprints' },
];

export function PublicationsPage() {
  const [category, setCategory] = useState<'all' | PublicationCategory>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publications.filter((pub) => {
      if (category !== 'all' && pub.category !== category) return false;
      if (!q) return true;
      return (
        pub.title.toLowerCase().includes(q) ||
        pub.venue.toLowerCase().includes(q) ||
        pub.authors.some((a) => a.toLowerCase().includes(q)) ||
        pub.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  const groupedByYear = useMemo(() => {
    const map = new Map<number, typeof filtered>();
    for (const pub of filtered) {
      const list = map.get(pub.year) ?? [];
      list.push(pub);
      map.set(pub.year, list);
    }
    return Array.from(map.entries()).sort((a, b) => b[0] - a[0]);
  }, [filtered]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="border-b border-[var(--border)] pb-6">
        <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
          Academic Archive
        </div>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--text)]">
          Publications
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
          Peer-reviewed journal articles, conference proceedings, and working papers on
          Mechatronics Engineering, Automated Manufacturing Systems, and Digital Twins.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategory(tab.id)}
              className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer ${
                category === tab.id
                  ? 'bg-[var(--accent)] text-white'
                  : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--accent)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search title, venue, tag..."
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] py-1.5 pl-9 pr-3 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
          />
        </div>
      </div>

      {/* Year-grouped list */}
      <div className="mt-8 space-y-10">
        {groupedByYear.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[var(--border)] bg-[var(--surface)] p-10 text-center text-sm text-[var(--muted)]">
            No publications matched your current filter.
          </div>
        ) : (
          groupedByYear.map(([year, items]) => (
            <section key={year}>
              <div className="mb-4 flex items-center gap-3">
                <h2 className="font-mono text-lg font-bold text-[var(--text)]">{year}</h2>
                <span className="h-px flex-1 bg-[var(--border)]" />
                <span className="font-mono text-xs text-[var(--muted)]">
                  {items.length} {items.length === 1 ? 'item' : 'items'}
                </span>
              </div>
              <div className="space-y-4">
                {items.map((pub) => (
                  <PublicationCard key={pub.id} pub={pub} />
                ))}
              </div>
            </section>
          ))
        )}
      </div>
    </div>
  );
}
