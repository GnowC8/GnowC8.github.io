import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Box,
  Compass,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Ruler,
} from 'lucide-react';
import { profile, type SocialLink } from '../data/profile';
import { newsItems } from '../data/news';
import { publications } from '../data/publications';
import { posts } from '../lib/posts';
import { FactoryDigitalTwin } from '../components/FactoryDigitalTwin';
import { PublicationCard } from '../components/PublicationCard';
import { STANDALONE_LAB_VIEWER_URL } from './LabTourPage';

function SocialIcon({ kind }: { kind: SocialLink['icon'] }) {
  switch (kind) {
    case 'github':
      return <Github className="h-4 w-4" />;
    case 'mail':
      return <Mail className="h-4 w-4" />;
    case 'scholar':
      return <GraduationCap className="h-4 w-4" />;
    case 'linkedin':
      return <Linkedin className="h-4 w-4" />;
    default:
      return <BookOpen className="h-4 w-4" />;
  }
}

function SectionHeading({
  number,
  title,
  actionLabel,
  actionTo,
}: {
  number: string;
  title: string;
  actionLabel?: string;
  actionTo?: string;
}) {
  return (
    <div className="mb-6 flex items-baseline gap-3">
      <span className="font-mono text-xs font-semibold text-[var(--accent)]">{number}</span>
      <h2 className="text-xl font-bold tracking-tight text-[var(--text)] sm:text-2xl">{title}</h2>
      <span className="h-px flex-1 bg-[var(--border)]" />
      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--accent)] hover:underline"
        >
          {actionLabel}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      )}
    </div>
  );
}

export function HomePage() {
  const [avatarError, setAvatarError] = useState(false);
  const featuredPubs = publications.filter((p) => p.featured).slice(0, 3);
  const latestPosts = posts.slice(0, 3);

  return (
    <div>
      {/* HERO SECTION */}
      <section className="hero-grid border-b border-[var(--border)]">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Column: Identity & Intro */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-4">
                <div className="h-18 w-18 shrink-0 overflow-hidden rounded-2xl border border-[var(--border)] bg-gradient-to-br from-[#0b5cad] to-[#1b2432] shadow-sm">
                  {!avatarError && profile.avatarUrl ? (
                    <img
                      src={profile.avatarUrl}
                      alt={profile.name}
                      onError={() => setAvatarError(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-mono text-xl font-bold text-white">
                      {profile.shortName}
                    </div>
                  )}
                </div>

                <div>
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--accent)]">
                    {profile.tagline}
                  </div>
                  <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
                    {profile.name}
                  </h1>
                </div>
              </div>

              <p className="mt-5 text-[15.5px] leading-relaxed text-[var(--text-secondary)]">
                {profile.heroSummary}
              </p>

              {/* Research keyword chips */}
              <div className="mt-5 flex flex-wrap gap-1.5">
                {profile.researchKeywords.map((kw) => (
                  <span
                    key={kw}
                    className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]"
                  >
                    {kw}
                  </span>
                ))}
              </div>

              {/* Primary CTA Actions */}
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <Link
                  to="/my-lab"
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
                >
                  <Box className="h-4 w-4" />
                  Lab Tour — My Lab
                </Link>
                <Link
                  to="/publications"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <BookOpen className="h-4 w-4" />
                  Publications
                </Link>
                <Link
                  to="/notes"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <FileText className="h-4 w-4" />
                  Notes &amp; Blog
                </Link>
                <a
                  href={`https://github.com/${profile.handle}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 font-mono text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Github className="h-4 w-4" />
                  {profile.handle}
                </a>
              </div>
            </div>

            {/* Right Column: Interactive Automated Manufacturing System Digital Twin */}
            <div className="lg:col-span-7">
              <FactoryDigitalTwin />
            </div>
          </div>

          {/* 4-column Highlights Strip */}
          <div className="mt-10 grid grid-cols-2 divide-y divide-[var(--border)] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {profile.highlights.map((item) => (
              <div key={item.label} className="px-4 py-3.5 sm:px-5">
                <div className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--muted)]">
                  {item.label}
                </div>
                <div className="mt-0.5 text-base font-bold text-[var(--text)] sm:text-lg">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MAIN CONTENT CONTAINER */}
      <div className="mx-auto max-w-5xl space-y-16 px-4 pt-14 sm:px-6">
        {/* 01: LAB TOUR — MY LAB */}
        <section id="my-lab">
          <SectionHeading
            number="01"
            title="Lab Tour — My Lab"
            actionLabel="Open 3D Lab Tour"
            actionTo="/my-lab"
          />
          <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-xs">
            <div className="grid gap-0 lg:grid-cols-12">
              <div className="flex flex-col justify-between p-6 sm:p-7 lg:col-span-7">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--accent)]">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    INTERACTIVE 3D VIEWER · MECHATRONICS LAB
                  </div>

                  <h3 className="mt-3.5 text-xl font-bold tracking-tight text-[var(--text)] sm:text-2xl">
                    Explore Our Mechatronics Laboratory in 3D
                  </h3>

                  <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                    Step inside the virtual 3D Digital Twin of my lab (~8.65 m × 9.85 m). Orbit freely
                    in 3D or switch to orthographic Top Plan view, inspect 50+ modeled test rigs,
                    CNC/Laser machines, control cabinets, and workstations, or measure real millimeter
                    clearances directly in your browser.
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {[
                      { code: 'Z01', name: "Thầy's Workspace", color: '#2563eb' },
                      { code: 'Z02', name: 'VBF Team', color: '#10b981' },
                      { code: 'Z03', name: 'Họp nội bộ', color: '#f59e0b' },
                      { code: 'Z04', name: 'CNC Team', color: '#8b5cf6' },
                    ].map((z) => (
                      <span
                        key={z.code}
                        className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]"
                      >
                        <span
                          className="h-2 w-2 rounded-xs"
                          style={{ backgroundColor: z.color }}
                        />
                        <span className="font-mono text-[11px] font-semibold text-[var(--text)]">
                          {z.code}
                        </span>
                        <span>{z.name}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-5">
                  <Link
                    to="/my-lab"
                    className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
                  >
                    <Box className="h-4 w-4" />
                    Enter 3D Lab Tour
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={STANDALONE_LAB_VIEWER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    Standalone Fullscreen Viewer
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Right visual preview card */}
              <Link
                to="/my-lab"
                className="group relative flex flex-col justify-between border-t border-[var(--border)] bg-[#0f172a] p-6 text-slate-100 lg:col-span-5 lg:border-l lg:border-t-0"
              >
                <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
                  <span>ROOM: 8,650 × 9,850 × 3,000 mm</span>
                  <span className="rounded bg-sky-500/20 px-2 py-0.5 text-sky-300">WebGL / Three.js</span>
                </div>

                {/* Stylized floorplan schematic SVG */}
                <div className="my-5 flex items-center justify-center">
                  <svg
                    viewBox="0 0 260 220"
                    className="h-44 w-full max-w-[260px] transition-transform duration-300 group-hover:scale-[1.03]"
                    aria-hidden="true"
                  >
                    <defs>
                      <pattern id="labGrid" width="16" height="16" patternUnits="userSpaceOnUse">
                        <path
                          d="M 16 0 L 0 0 0 16"
                          fill="none"
                          stroke="#1e293b"
                          strokeWidth="0.9"
                        />
                      </pattern>
                    </defs>
                    {/* Polygon room footprint matching real room.json */}
                    <polygon
                      points="24,14 184,14 184,34 226,34 226,184 206,184 206,206 24,206"
                      fill="url(#labGrid)"
                      stroke="#38bdf8"
                      strokeWidth="1.8"
                    />
                    {/* Zones */}
                    <rect
                      x="34"
                      y="26"
                      width="68"
                      height="52"
                      rx="4"
                      fill="rgba(37,99,235,0.24)"
                      stroke="#60a5fa"
                      strokeWidth="1.1"
                    />
                    <text x="42" y="44" fill="#93c5fd" fontSize="9" fontFamily="JetBrains Mono">
                      Z01 · Advisor
                    </text>

                    <rect
                      x="34"
                      y="88"
                      width="76"
                      height="106"
                      rx="4"
                      fill="rgba(16,185,129,0.2)"
                      stroke="#34d399"
                      strokeWidth="1.1"
                    />
                    <text x="42" y="106" fill="#6ee7b7" fontSize="9" fontFamily="JetBrains Mono">
                      Z02 · VBF Team
                    </text>

                    <rect
                      x="118"
                      y="44"
                      width="96"
                      height="56"
                      rx="4"
                      fill="rgba(245,158,11,0.2)"
                      stroke="#fbbf24"
                      strokeWidth="1.1"
                    />
                    <text x="126" y="62" fill="#fcd34d" fontSize="9" fontFamily="JetBrains Mono">
                      Z03 · Meeting
                    </text>

                    <rect
                      x="118"
                      y="110"
                      width="96"
                      height="68"
                      rx="4"
                      fill="rgba(139,92,246,0.24)"
                      stroke="#a78bfa"
                      strokeWidth="1.1"
                    />
                    <text x="126" y="128" fill="#c4b5fd" fontSize="9" fontFamily="JetBrains Mono">
                      Z04 · CNC Lab
                    </text>
                  </svg>
                </div>

                <div className="grid grid-cols-3 gap-2 border-t border-slate-800 pt-3.5 font-mono text-[11px] text-slate-300">
                  <div className="flex items-center gap-1.5">
                    <Compass className="h-3.5 w-3.5 text-sky-400" />
                    <span>3D / Top</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Layers className="h-3.5 w-3.5 text-emerald-400" />
                    <span>4 Zones</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Ruler className="h-3.5 w-3.5 text-amber-400" />
                    <span>DIM Tool</span>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* 02: ABOUT & ACADEMIC PROFILE */}
        <section id="about">
          <SectionHeading number="02" title="About & Profile" />
          <div className="grid gap-6 md:grid-cols-12">
            <div className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 md:col-span-7">
              <div className="text-sm font-medium text-[var(--accent)]">
                {profile.role}
              </div>
              {profile.bioParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-[15px] leading-relaxed text-[var(--text-secondary)]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 md:col-span-5">
              <div>
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                  Affiliation &amp; Contact
                </div>
                <ul className="mt-3 space-y-1 text-sm text-[var(--text-secondary)]">
                  {profile.affiliation.map((line) => (
                    <li key={line} className="flex items-start gap-2">
                      <MapPin className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--accent)] opacity-80" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 space-y-2 border-t border-[var(--border)] pt-4">
                {profile.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-sm text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-alt)] hover:text-[var(--accent)]"
                  >
                    <span className="inline-flex items-center gap-2 font-medium text-[var(--text)]">
                      <SocialIcon kind={link.icon} />
                      {link.label}
                    </span>
                    <span className="truncate font-mono text-xs text-[var(--muted)]">
                      {link.value}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 03: RECENT NEWS */}
        <section id="news">
          <SectionHeading number="03" title="Recent News" />
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <ul className="space-y-4">
              {newsItems.map((item, idx) => (
                <li
                  key={idx}
                  className="flex flex-col gap-1 border-b border-[var(--border)] pb-4 last:border-b-0 last:pb-0 sm:flex-row sm:gap-5"
                >
                  <span className="w-24 shrink-0 font-mono text-xs font-semibold text-[var(--accent)] pt-0.5">
                    {item.date}
                  </span>
                  <p className="text-[14.5px] text-[var(--text-secondary)]">
                    {item.text}{' '}
                    {item.linkHref && item.linkLabel && (
                      <Link
                        to={item.linkHref}
                        className="font-medium text-[var(--accent)] hover:underline"
                      >
                        [{item.linkLabel}]
                      </Link>
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 04: SELECTED PUBLICATIONS */}
        <section id="publications">
          <SectionHeading
            number="04"
            title="Selected Publications"
            actionLabel="All Publications"
            actionTo="/publications"
          />
          <div className="space-y-4">
            {featuredPubs.map((pub) => (
              <PublicationCard key={pub.id} pub={pub} />
            ))}
          </div>
        </section>

        {/* 05: LATEST TECHNICAL NOTES & BLOG */}
        <section id="notes">
          <SectionHeading
            number="05"
            title="Latest Notes & Articles"
            actionLabel="All Notes"
            actionTo="/notes"
          />
          <div className="grid gap-4 md:grid-cols-3">
            {latestPosts.map((post) => (
              <Link
                key={post.slug}
                to={`/notes/${post.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-all hover:border-[var(--accent)]/60"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] text-[var(--muted)]">
                    <span>{post.date}</span>
                    <span>{post.readingTime}</span>
                  </div>
                  <h3 className="mt-2.5 text-[15.5px] font-semibold leading-snug text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm text-[var(--text-secondary)]">
                    {post.summary}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-[var(--border)]">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-[var(--surface-alt)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--muted)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 06: EDUCATION & BACKGROUND TIMELINE */}
        <section id="education">
          <SectionHeading number="06" title="Education & Background" />
          <div className="relative space-y-5 pl-7 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-0.5 before:bg-[var(--border)]">
            {profile.education.map((edu, idx) => (
              <div key={idx} className="relative">
                <span
                  className={`absolute -left-7 top-5 h-4 w-4 rounded-full border-[3px] border-[var(--accent)] ${
                    edu.current
                      ? 'bg-[var(--accent)] ring-4 ring-[var(--accent-soft)]'
                      : 'bg-[var(--surface)]'
                  }`}
                />
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold text-[var(--text)]">
                      {edu.degree}
                    </h3>
                    <span className="font-mono text-xs text-[var(--muted)]">
                      {edu.period}
                    </span>
                  </div>
                  <div className="mt-0.5 text-sm font-medium text-[var(--accent)]">
                    {edu.institution}
                  </div>
                  <p className="mt-2 text-sm text-[var(--text-secondary)]">
                    {edu.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
