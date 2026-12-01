import { Link, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { getPostBySlug } from '../lib/posts';

export function NoteDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPostBySlug(slug) : undefined;

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="text-2xl font-bold text-[var(--text)]">Note not found</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">
          The article you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/notes"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Notes
        </Link>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link
        to="/notes"
        className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to all notes
      </Link>

      <header className="mt-6 border-b border-[var(--border)] pb-6">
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

        <h1 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-[var(--text)] sm:text-3xl">
          {post.title}
        </h1>

        {post.summary && (
          <p className="mt-3 text-[15.5px] leading-relaxed text-[var(--text-secondary)]">
            {post.summary}
          </p>
        )}

        <div className="mt-4 flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent)]"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      <div className="prose-note mt-8">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
      </div>
    </article>
  );
}
