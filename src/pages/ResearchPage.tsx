import { ExternalLink, Layers } from 'lucide-react';
import { projects, researchAreas } from '../data/research';

export function ResearchPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="border-b border-[var(--border)] pb-6">
        <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
          Research &amp; Engineering Systems
        </div>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--text)]">
          Research &amp; Projects
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
          Core research directions and technical builds spanning automated manufacturing lines,
          mechatronic control, virtual commissioning, and web-native Digital Twin platforms.
        </p>
      </div>

      {/* Research Directions */}
      <section className="mt-10">
        <div className="mb-5 flex items-center gap-3">
          <span className="font-mono text-xs font-semibold text-[var(--accent)]">01</span>
          <h2 className="text-xl font-bold text-[var(--text)]">Research Themes</h2>
          <span className="h-px flex-1 bg-[var(--border)]" />
        </div>

        <div className="space-y-4">
          {researchAreas.map((area) => (
            <div
              key={area.id}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6"
            >
              <div className="flex items-center gap-2.5">
                <span className="rounded bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-xs font-semibold text-[var(--accent)]">
                  {area.code}
                </span>
                <h3 className="text-lg font-bold text-[var(--text)]">{area.title}</h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {area.summary}
              </p>
              <ul className="mt-3.5 space-y-1.5 pl-4 text-sm text-[var(--text-secondary)] list-disc">
                {area.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="mt-14">
        <div className="mb-5 flex items-center gap-3">
          <span className="font-mono text-xs font-semibold text-[var(--accent)]">02</span>
          <h2 className="text-xl font-bold text-[var(--text)]">Selected Engineering Projects</h2>
          <span className="h-px flex-1 bg-[var(--border)]" />
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.title}
              className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--accent)]/50"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--muted)]">
                  <span className="inline-flex items-center gap-1.5 text-[var(--accent)]">
                    <Layers className="h-3.5 w-3.5" />
                    {project.role}
                  </span>
                  <span>{project.period}</span>
                </div>
                <h3 className="mt-2.5 text-base font-bold text-[var(--text)]">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.description}
                </p>
              </div>

              <div className="mt-4 space-y-3 border-t border-[var(--border)] pt-3.5">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-[var(--surface-alt)] px-2 py-0.5 font-mono text-[11px] text-[var(--muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--accent)] hover:underline"
                  >
                    Repository / Profile
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
