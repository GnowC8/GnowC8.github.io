import { useEffect, useState } from 'react';
import {
  Box,
  Compass,
  ExternalLink,
  Layers,
  Maximize2,
  Minimize2,
  MousePointerClick,
  RotateCw,
  Ruler,
} from 'lucide-react';

export const STANDALONE_LAB_VIEWER_URL = 'https://gnowc8.github.io/lab-3d-viewer/';

const EMBED_LAB_VIEWER_URL = import.meta.env.DEV
  ? '/lab-viewer.html'
  : STANDALONE_LAB_VIEWER_URL;

const labZones = [
  {
    id: 'Z01',
    name: "Thầy's Workspace",
    badge: 'Work & Supervision',
    color: '#2563eb',
    summary:
      'Advisor & supervision desk area near the main entrance wall, positioned for direct overview of research teams and discussion boards.',
  },
  {
    id: 'Z02',
    name: 'VBF Team',
    badge: 'Research Zone',
    color: '#10b981',
    summary:
      'Dedicated research cluster equipped with multi-desk workstations, monitors, and experimental test benches.',
  },
  {
    id: 'Z03',
    name: 'Họp nội bộ (Internal Meeting)',
    badge: 'Collaboration',
    color: '#f59e0b',
    summary:
      'Central collaborative table zone for design reviews, weekly technical syncs, schematic discussions, and whiteboard sessions.',
  },
  {
    id: 'Z04',
    name: 'CNC & Mechatronics Team',
    badge: 'Hardware & Test Rigs',
    color: '#8b5cf6',
    summary:
      'Hardware experimentation zone housing the Spindle Test Rig, CNC/Laser equipment, industrial electrical control cabinets, and workstations.',
  },
];

const viewerFeatures = [
  {
    icon: Box,
    title: '3D Orbit & Top Plan View',
    detail: 'Switch seamlessly between interactive 3D perspective orbit and 2D orthographic floor-plan projection.',
  },
  {
    icon: Layers,
    title: 'Functional Zone Overlays',
    detail: 'Toggle Clean View, Zone Overview, or Zone Detail to inspect spatial boundaries, areas (m²), and team allocations.',
  },
  {
    icon: Ruler,
    title: 'Millimeter DIM Ruler',
    detail: 'Measure linear, aligned, object-to-object, and clearance-to-wall distances directly inside the 3D scene.',
  },
  {
    icon: MousePointerClick,
    title: 'Equipment Inspection',
    detail: 'Click any machine, cabinet, workbench, or zone to inspect real dimensions (W × D × H in mm) and coordinates.',
  },
];

export function LabTourPage() {
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [immersive, setImmersive] = useState(false);

  useEffect(() => {
    if (!immersive) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setImmersive(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [immersive]);

  const handleReload = () => {
    setIframeLoaded(false);
    setReloadKey((k) => k + 1);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-6 lg:flex-row lg:items-end">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20" />
            Virtual Lab Tour · Interactive 3D Viewer
          </div>
          <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
            Lab Tour — My Lab
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
            Explore the interactive 3D spatial model of our Mechatronics Laboratory (~8.65 m × 9.85 m).
            Rotate, zoom, inspect equipment dimensions, toggle functional team zones, and measure real-world
            clearances directly in your browser.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setImmersive(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            Expand Viewer
          </button>
          <button
            type="button"
            onClick={handleReload}
            title="Reload 3D Scene"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
          >
            <RotateCw className="h-3.5 w-3.5" />
            Reload
          </button>
          <a
            href={STANDALONE_LAB_VIEWER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
          >
            Open Standalone 3D Viewer
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Quick Stats Strip */}
      <div className="mt-6 grid grid-cols-2 divide-y divide-[var(--border)] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
        <div className="px-4 py-3">
          <div className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--muted)]">
            Lab Footprint
          </div>
          <div className="mt-0.5 font-mono text-sm font-bold text-[var(--text)] sm:text-base">
            8,650 × 9,850 mm
          </div>
        </div>
        <div className="px-4 py-3">
          <div className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--muted)]">
            Modeled Assets
          </div>
          <div className="mt-0.5 font-mono text-sm font-bold text-[var(--text)] sm:text-base">
            50+ 3D Objects
          </div>
        </div>
        <div className="px-4 py-3">
          <div className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--muted)]">
            Functional Zones
          </div>
          <div className="mt-0.5 font-mono text-sm font-bold text-[var(--text)] sm:text-base">
            4 Team &amp; Work Areas
          </div>
        </div>
        <div className="px-4 py-3">
          <div className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--muted)]">
            Coordinate Scale
          </div>
          <div className="mt-0.5 font-mono text-sm font-bold text-emerald-600 dark:text-emerald-400 sm:text-base">
            1 : 1 Millimeter (mm)
          </div>
        </div>
      </div>

      {/* Embedded 3D Viewer Container */}
      <div
        className={
          immersive
            ? 'fixed inset-0 z-50 flex flex-col bg-[#0f172a]'
            : 'mt-6 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm'
        }
      >
        {/* Top Control Strip in Immersive Mode */}
        {immersive && (
          <div className="flex items-center justify-between border-b border-slate-700 bg-slate-900 px-4 py-2.5 text-slate-100">
            <div className="flex items-center gap-2.5 text-xs font-semibold">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>Mechatronics Lab — Interactive 3D Viewer</span>
              <span className="hidden font-mono text-[11px] text-slate-400 sm:inline">
                (Press ESC to exit expanded view)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={STANDALONE_LAB_VIEWER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200 hover:border-sky-400 hover:text-white"
              >
                New Tab
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setImmersive(false)}
                className="inline-flex items-center gap-1.5 rounded-md bg-sky-600 px-3 py-1 text-xs font-semibold text-white hover:bg-sky-500 cursor-pointer"
              >
                <Minimize2 className="h-3.5 w-3.5" />
                Exit Expanded
              </button>
            </div>
          </div>
        )}

        <div className={`relative w-full ${immersive ? 'flex-1' : 'h-[72vh] min-h-[560px]'}`}>
          {!iframeLoaded && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[var(--surface-alt)] text-center px-4">
              <div className="h-8 w-8 animate-spin rounded-full border-3 border-[var(--border)] border-t-[var(--accent)]" />
              <div className="text-sm font-semibold text-[var(--text)]">
                Loading Interactive 3D Lab Viewer…
              </div>
              <div className="font-mono text-xs text-[var(--muted)]">
                Initializing Three.js scene, room geometry &amp; 3D equipment models
              </div>
            </div>
          )}

          <iframe
            key={reloadKey}
            src={EMBED_LAB_VIEWER_URL}
            title="Mechatronics Lab 3D Viewer"
            onLoad={() => setIframeLoaded(true)}
            allow="fullscreen"
            className="h-full w-full border-0"
          />
        </div>

        {!immersive && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--surface-alt)] px-4 py-2.5 text-xs text-[var(--muted)]">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px]">
              <span className="inline-flex items-center gap-1.5">
                <Compass className="h-3.5 w-3.5 text-[var(--accent)]" />
                Left-drag: Orbit 3D
              </span>
              <span>Right-drag: Pan</span>
              <span>Scroll: Zoom</span>
              <span>Click object / zone: Inspect specs</span>
            </div>
            <a
              href={STANDALONE_LAB_VIEWER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[var(--accent)] hover:underline"
            >
              gnowc8.github.io/lab-3d-viewer
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        )}
      </div>

      {/* Viewer Features */}
      <section className="mt-12">
        <div className="mb-5 flex items-center gap-3">
          <span className="font-mono text-xs font-semibold text-[var(--accent)]">01</span>
          <h2 className="text-xl font-bold text-[var(--text)]">Interactive Viewer Controls</h2>
          <span className="h-px flex-1 bg-[var(--border)]" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {viewerFeatures.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
              >
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="mt-3 text-sm font-bold text-[var(--text)]">{feat.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {feat.detail}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Functional Zones */}
      <section className="mt-12">
        <div className="mb-5 flex items-center gap-3">
          <span className="font-mono text-xs font-semibold text-[var(--accent)]">02</span>
          <h2 className="text-xl font-bold text-[var(--text)]">Lab Zones &amp; Work Areas</h2>
          <span className="h-px flex-1 bg-[var(--border)]" />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {labZones.map((zone) => (
            <div
              key={zone.id}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-3 w-3 shrink-0 rounded-xs"
                    style={{ backgroundColor: zone.color }}
                  />
                  <span className="font-mono text-xs font-bold text-[var(--muted)]">{zone.id}</span>
                  <h3 className="text-base font-bold text-[var(--text)]">{zone.name}</h3>
                </div>
                <span className="rounded bg-[var(--surface-alt)] px-2 py-0.5 font-mono text-[10.5px] font-medium text-[var(--muted)]">
                  {zone.badge}
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {zone.summary}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
