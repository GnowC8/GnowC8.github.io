import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { AlertTriangle, Check, Link2, Link2Off, Play, Square } from 'lucide-react';

// Isometric projection configuration
const ORIGIN: [number, number] = [310, 232];
const SCALE = 1.62;
const AZIMUTH = (42 * Math.PI) / 180;
const ELEVATION = (28 * Math.PI) / 180;

const SIN_A = Math.sin(AZIMUTH);
const COS_A = Math.cos(AZIMUTH);
const SIN_E = Math.sin(ELEVATION);
const COS_E = Math.cos(ELEVATION);

type Vec3 = [number, number, number];
type Vec2 = [number, number];

function iso([x, y, z]: Vec3): Vec2 {
  const sx = ORIGIN[0] + (x * COS_A - y * SIN_A) * SCALE;
  const sy = ORIGIN[1] + ((x * SIN_A + y * COS_A) * SIN_E - z * COS_E) * SCALE;
  return [sx, sy];
}

function pts(points: Vec2[]): string {
  return points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
}

function path3D(points: Vec3[], closed = false): string {
  if (!points.length) return '';
  return (
    points
      .map((p, idx) => {
        const [x, y] = iso(p);
        return `${idx === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ') + (closed ? ' Z' : '')
  );
}

interface BoxProps {
  x: number;
  y: number;
  z: number;
  dx: number;
  dy: number;
  dz: number;
  tone?: 'base' | 'panel' | 'metal' | 'accent' | 'workpiece' | 'alert';
  strokeTone?: 'lo' | 'mid' | 'hi' | 'accent';
  opacity?: number;
}

function IsoBox({
  x,
  y,
  z,
  dx,
  dy,
  dz,
  tone = 'metal',
  strokeTone = 'mid',
  opacity = 1,
}: BoxProps) {
  // Top face (z + dz)
  const top = [
    iso([x, y, z + dz]),
    iso([x + dx, y, z + dz]),
    iso([x + dx, y + dy, z + dz]),
    iso([x, y + dy, z + dz]),
  ];
  // Front-right face (+X side, x + dx)
  const right = [
    iso([x + dx, y, z + dz]),
    iso([x + dx, y + dy, z + dz]),
    iso([x + dx, y + dy, z]),
    iso([x + dx, y, z]),
  ];
  // Front-left face (+Y side, y + dy)
  const left = [
    iso([x, y + dy, z + dz]),
    iso([x + dx, y + dy, z + dz]),
    iso([x + dx, y + dy, z]),
    iso([x, y + dy, z]),
  ];

  return (
    <g className={`ft-box ft-tone-${tone} ft-stroke-${strokeTone}`} opacity={opacity}>
      <polygon className="ft-face-left" points={pts(left)} />
      <polygon className="ft-face-right" points={pts(right)} />
      <polygon className="ft-face-top" points={pts(top)} />
    </g>
  );
}

interface Workpiece {
  id: number;
  x: number; // conveyor X position: -92 to 54
  status: 'raw' | 'assembled' | 'pass' | 'alert';
  forceAlert?: boolean;
}

interface TelemetrySnapshot {
  t: number;
  parts: Workpiece[];
  robotAngle: number;
  robotExtend: number;
  robotActive: boolean;
  qcScanning: boolean;
  qcAlert: boolean;
  partCount: number;
  alertCount: number;
}

const CONVEYOR_START = -88;
const CONVEYOR_END = 52;
const ROBOT_ZONE_X = -38;
const QC_ZONE_X = 14;
const BELT_SPEED = 24; // units/s
const SAMPLE_RATE_HZ = 20;
const TELEMETRY_LATENCY = 0.08; // 80 ms realistic edge-to-web latency
const CABLE_POINTS: Vec3[] = [
  [-70, 42, 8],
  [-46, 48, 2],
  [16, 46, 2],
  [66, 24, 2],
  [82, -26, 2],
  [82, -46, 12],
];

export function FactoryDigitalTwin() {
  const [liveMode, setLiveMode] = useState(false);
  const [linkUp, setLinkUp] = useState(true);
  const [qcFaultQueued, setQcFaultQueued] = useState(false);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const linkUpRef = useRef(true);
  const qcFaultRef = useRef(false);

  useEffect(() => {
    linkUpRef.current = linkUp;
  }, [linkUp]);

  useEffect(() => {
    qcFaultRef.current = qcFaultQueued;
  }, [qcFaultQueued]);

  // Dismiss custom right-click menu on outside click, scroll, or Escape
  useEffect(() => {
    if (!contextMenu) return;
    const close = () => setContextMenu(null);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('click', close);
    window.addEventListener('scroll', close, true);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('click', close);
      window.removeEventListener('scroll', close, true);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [contextMenu]);

  const handleContextMenu = (e: MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const menuWidth = 224;
    const menuHeight = liveMode ? 156 : 64;
    const rawX = e.clientX - rect.left;
    const rawY = e.clientY - rect.top;
    const x = Math.max(8, Math.min(rawX, rect.width - menuWidth - 8));
    const y = Math.max(8, Math.min(rawY, rect.height - menuHeight - 8));
    setContextMenu({ x, y });
  };

  const toggleLiveMode = () => {
    setLiveMode((prev) => {
      const next = !prev;
      if (!next) {
        setLinkUp(true);
        setQcFaultQueued(false);
      }
      return next;
    });
    setContextMenu(null);
  };

  const [simState, setSimState] = useState<{
    physical: TelemetrySnapshot;
    twin: TelemetrySnapshot;
    beltOffset: number;
    driftMm: number;
    pulsePhase: number;
  }>(() => {
    const initialParts: Workpiece[] = [
      { id: 1, x: -78, status: 'raw' },
      { id: 2, x: -24, status: 'assembled' },
      { id: 3, x: 26, status: 'pass' },
    ];
    const snap: TelemetrySnapshot = {
      t: 0,
      parts: initialParts,
      robotAngle: -0.35,
      robotExtend: 0.25,
      robotActive: false,
      qcScanning: false,
      qcAlert: false,
      partCount: 42,
      alertCount: 1,
    };
    return {
      physical: snap,
      twin: snap,
      beltOffset: 0,
      driftMm: 1.9,
      pulsePhase: 0,
    };
  });

  // Compute screen affine matrix for the isometric Digital Twin Monitor face
  // Monitor stands along Y axis at X = 86, facing -X (toward viewer-left)
  // Wait: let's place the monitor facing +Y (front-left) or +X (front-right) so it's big and crystal clear!
  // With AZIMUTH=42deg, the +Y face goes along +X to the right-down, and Z goes straight up!
  // Let's check: iso([x, y, z]):
  //   d/dx = (+cosA * SCALE, +sinA * sinE * SCALE) = (+1.20, +0.51) -> wide & readable!
  //   d/dz = (0, -cosE * SCALE) = (0, -1.43) -> straight up!
  // So a monitor placed at back-right (x: 42..114, y: -56, facing +Y) has its screen parallel to the X-Z plane!
  const screenMatrix = useMemo(() => {
    // Screen rectangle in 3D: x in [50, 114], y = -45.5, z in [18, 66]
    // Local 2D coordinates: u in [0, 100] maps to x in [50, 114] (dx = 64)
    //                       v in [0, 75]  maps to z in [66, 18] (dz = -48, top-down!)
    const o = iso([50, -45.5, 66]);
    const uEnd = iso([114, -45.5, 66]);
    const vEnd = iso([50, -45.5, 18]);

    const a = (uEnd[0] - o[0]) / 100;
    const b = (uEnd[1] - o[1]) / 100;
    const c = (vEnd[0] - o[0]) / 75;
    const d = (vEnd[1] - o[1]) / 75;
    return `matrix(${a.toFixed(4)} ${b.toFixed(4)} ${c.toFixed(4)} ${d.toFixed(4)} ${o[0].toFixed(2)} ${o[1].toFixed(2)})`;
  }, []);

  useEffect(() => {
    if (!liveMode) return;

    let rafId = 0;
    let lastTime = performance.now();
    let clock = 0;
    let beltOffset = 0;
    let nextPartId = 4;
    let partCount = 42;
    let alertCount = 1;
    let nextSampleT = 0;

    let parts: Workpiece[] = [
      { id: 1, x: -78, status: 'raw' },
      { id: 2, x: -24, status: 'assembled' },
      { id: 3, x: 26, status: 'pass' },
    ];

    const buffer: TelemetrySnapshot[] = [];
    let currentTwin: TelemetrySnapshot = {
      t: 0,
      parts: parts.map((p) => ({ ...p })),
      robotAngle: -0.35,
      robotExtend: 0.25,
      robotActive: false,
      qcScanning: false,
      qcAlert: false,
      partCount,
      alertCount,
    };

    let lastRender = 0;

    const tick = (now: number) => {
      const dt = Math.max(0, Math.min((now - lastTime) / 1000, 0.05));
      lastTime = now;
      clock += dt;

      beltOffset = (beltOffset + BELT_SPEED * dt) % 12;

      // Advance parts along conveyor
      parts = parts.map((part) => {
        const nextX = part.x + BELT_SPEED * dt;
        let status = part.status;
        let forceAlert = part.forceAlert;

        // Robot station marks part as assembled
        if (status === 'raw' && nextX >= ROBOT_ZONE_X + 4) {
          status = 'assembled';
        }
        // Vision QC portal scans part
        if (status === 'assembled' && nextX >= QC_ZONE_X + 4) {
          if (qcFaultRef.current) {
            status = 'alert';
            forceAlert = true;
            alertCount += 1;
            qcFaultRef.current = false;
            setQcFaultQueued(false);
          } else {
            status = 'pass';
          }
        }
        return { ...part, x: nextX, status, forceAlert };
      });

      // Remove parts that exited outfeed and increment counter
      const before = parts.length;
      parts = parts.filter((p) => p.x <= CONVEYOR_END);
      if (parts.length < before) {
        partCount += before - parts.length;
      }

      // Spawn new part if feeder zone is clear
      const leftmost = parts.reduce((min, p) => Math.min(min, p.x), Infinity);
      if (leftmost > CONVEYOR_START + 46) {
        parts.push({ id: nextPartId++, x: CONVEYOR_START, status: 'raw' });
      }

      // Compute Robot Arm Kinematics smoothly tracking nearest part in robot zone
      const nearRobot = parts.find((p) => Math.abs(p.x - ROBOT_ZONE_X) < 18);
      let robotAngle = -0.35 + Math.sin(clock * 0.9) * 0.08;
      let robotExtend = 0.25;
      let robotActive = false;

      if (nearRobot) {
        const proximity = 1 - Math.abs(nearRobot.x - ROBOT_ZONE_X) / 18;
        robotAngle = (nearRobot.x - ROBOT_ZONE_X) * 0.032;
        robotExtend = 0.35 + proximity * 0.65;
        robotActive = proximity > 0.35;
      }

      // Compute Vision QC Scanner state
      const nearQc = parts.find((p) => Math.abs(p.x - QC_ZONE_X) < 11);
      const qcScanning = Boolean(nearQc);
      const qcAlert = Boolean(
        (nearQc && (nearQc.status === 'alert' || qcFaultRef.current)) ||
          parts.some((p) => p.status === 'alert' && p.x > QC_ZONE_X)
      );

      const physicalSnap: TelemetrySnapshot = {
        t: clock,
        parts: parts.map((p) => ({ ...p })),
        robotAngle,
        robotExtend,
        robotActive,
        qcScanning,
        qcAlert,
        partCount,
        alertCount,
      };

      // Edge PLC samples state at 20 Hz
      if (clock >= nextSampleT) {
        buffer.push(physicalSnap);
        nextSampleT = clock + 1 / SAMPLE_RATE_HZ;
        if (buffer.length > 60) buffer.shift();
      }

      // Update Digital Twin Monitor only if OPC-UA link is UP
      if (linkUpRef.current) {
        let latest: TelemetrySnapshot | null = null;
        for (const s of buffer) {
          if (s.t <= clock - TELEMETRY_LATENCY) latest = s;
        }
        if (latest) currentTwin = latest;
      }

      // Compute position sync error between physical lead part and twin lead part
      let driftMm = 0;
      if (physicalSnap.parts.length && currentTwin.parts.length) {
        const physLead = physicalSnap.parts[0];
        const twinMatch =
          currentTwin.parts.find((p) => p.id === physLead.id) ?? currentTwin.parts[0];
        driftMm = Math.abs(physLead.x - twinMatch.x) * 1.4;
      }

      // Throttle React re-render to ~30fps for crisp smoothness & low CPU
      if (now - lastRender >= 32) {
        lastRender = now;
        setSimState({
          physical: physicalSnap,
          twin: currentTwin,
          beltOffset,
          driftMm,
          pulsePhase: (((clock * 1.2) % 1) + 1) % 1,
        });
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [liveMode]);

  const { physical, twin, beltOffset, driftMm, pulsePhase } = simState;

  // Robot Arm 3D coordinates (Base at x = -38, y = -36, z = 0)
  const robotBase: Vec3 = [-38, -36, 0];
  const shoulder: Vec3 = [-38, -36, 26];
  const armReach = 14 + physical.robotExtend * 22;
  const elbow: Vec3 = [
    shoulder[0] + Math.sin(physical.robotAngle) * (armReach * 0.52),
    shoulder[1] + Math.cos(physical.robotAngle) * (armReach * 0.52),
    36 - physical.robotExtend * 4,
  ];
  const wrist: Vec3 = [
    shoulder[0] + Math.sin(physical.robotAngle) * armReach,
    shoulder[1] + Math.cos(physical.robotAngle) * armReach,
    24 - (physical.robotActive ? 4.5 : 0),
  ];

  // Conveyor belt slat ticks
  const beltSlats = [];
  for (let sx = -86 + (beltOffset % 12); sx <= 50; sx += 12) {
    beltSlats.push(sx);
  }

  // Telemetry packet dot travelling along the cable when link is up
  const packetPos = useMemo(() => {
    const segs = CABLE_POINTS.length - 1;
    const clampedPhase = Number.isFinite(pulsePhase)
      ? Math.max(0, Math.min(0.9999, pulsePhase))
      : 0;
    const raw = clampedPhase * segs;
    const idx = Math.max(0, Math.min(segs - 1, Math.floor(raw)));
    const frac = raw - idx;
    const a = CABLE_POINTS[idx];
    const b = CABLE_POINTS[idx + 1];
    return iso([
      a[0] + (b[0] - a[0]) * frac,
      a[1] + (b[1] - a[1]) * frac,
      a[2] + (b[2] - a[2]) * frac,
    ]);
  }, [pulsePhase]);

  const oeePercent = (
    98.2 -
    Math.min(6, (twin.alertCount / Math.max(1, twin.partCount)) * 45)
  ).toFixed(1);

  return (
    <div className="factory-twin-wrapper select-none">
      {/* Isometric SVG Stage (Right-click for Animation / Live) */}
      <div
        ref={stageRef}
        tabIndex={0}
        aria-label="Automated Factory Digital Twin schematic. Right-click to toggle Animation / Live mode."
        onContextMenu={handleContextMenu}
        onClick={() => {
          if (contextMenu) {
            setContextMenu(null);
            return;
          }
          if (liveMode) {
            setLinkUp((v) => !v);
          }
        }}
        className={`ft-stage group relative rounded-xl border border-[var(--border)] bg-[var(--surface)]/85 backdrop-blur-sm p-2 sm:p-3 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
          liveMode ? 'cursor-pointer hover:border-[var(--accent)]/60' : 'cursor-context-menu'
        }`}
      >
        {/* Top corner technical plate tags */}
        <div className="pointer-events-none flex items-center justify-between px-2 pt-1 pb-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
          <span>FIG 01 · SMART FACTORY CELL</span>
          {liveMode ? (
            <span
              className={`inline-flex items-center gap-1.5 font-medium ${
                linkUp
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-amber-600 dark:text-amber-400'
              }`}
            >
              <span
                className={`inline-block h-1.5 w-1.5 rounded-full ${
                  linkUp ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'
                }`}
              />
              {linkUp ? 'LIVE · OPC-UA 20 HZ' : 'LINK DISCONNECTED'}
            </span>
          ) : (
            <span className="font-medium text-[var(--muted)]">DIGITAL TWIN MODEL</span>
          )}
        </div>

        <svg
          viewBox="0 0 620 400"
          className="ft-svg block w-full h-auto"
          role="img"
          aria-label="Isometric diagram of an automated manufacturing system synchronized to a real-time Digital Twin SCADA display"
        >
          {/* Subtle floor drop shadow */}
          <polygon
            className="ft-shadow"
            points={pts([
              iso([-116, -68, -11]),
              iso([124, -68, -11]),
              iso([124, 68, -11]),
              iso([-116, 68, -11]),
            ])}
          />

          {/* 1. Shop-Floor Baseplate */}
          <IsoBox
            x={-114}
            y={-66}
            z={-8}
            dx={236}
            dy={132}
            dz={8}
            tone="base"
            strokeTone="mid"
          />

          {/* Subtle shop-floor grid lines on z=0 */}
          <g className="ft-floor-grid">
            {[-90, -60, -30, 0, 30, 60, 90].map((gx) => (
              <path key={`gx-${gx}`} d={path3D([[gx, -62, 0], [gx, 62, 0]])} />
            ))}
            {[-45, -15, 15, 45].map((gy) => (
              <path key={`gy-${gy}`} d={path3D([[-108, gy, 0], [116, gy, 0]])} />
            ))}
          </g>

          {/* Safety zone dashed boundary around Robot Cell */}
          <path
            className="ft-safety-zone"
            d={path3D(
              [
                [-60, -56, 0.2],
                [-14, -56, 0.2],
                [-14, -18, 0.2],
                [-60, -18, 0.2],
              ],
              true
            )}
          />

          {/* 2. DIGITAL TWIN SCADA MONITOR (Back-Right) */}
          {/* Stand base & column */}
          <IsoBox x={64} y={-58} z={0} dx={36} dy={18} dz={4} tone="metal" strokeTone="mid" />
          <IsoBox x={78} y={-54} z={4} dx={8} dy={8} dz={14} tone="metal" strokeTone="mid" />
          {/* Monitor outer housing */}
          <IsoBox x={46} y={-54} z={14} dx={72} dy={8.5} dz={56} tone="panel" strokeTone="hi" />

          {/* Projected Live 2D Digital Twin Screen on front (+Y) face of Monitor */}
          <g transform={screenMatrix}>
            {/* Screen glass background */}
            <rect
              x="0"
              y="0"
              width="100"
              height="75"
              rx="2"
              className="ft-screen-bg"
            />
            {/* Scan grid */}
            {[15, 30, 45, 60].map((gy) => (
              <line
                key={`sg-${gy}`}
                x1="4"
                y1={gy}
                x2="96"
                y2={gy}
                className="ft-screen-grid"
              />
            ))}
            {[20, 40, 60, 80].map((gx) => (
              <line
                key={`sv-${gx}`}
                x1={gx}
                y1="14"
                x2={gx}
                y2="60"
                className="ft-screen-grid"
              />
            ))}

            {/* Top HUD Bar */}
            <text x="5" y="9" className="ft-scr-title">
              DIGITAL TWIN · LINE-01
            </text>
            <text
              x="95"
              y="9"
              textAnchor="end"
              className={
                !liveMode ? 'ft-scr-standby' : linkUp ? 'ft-scr-ok' : 'ft-scr-warn'
              }
            >
              {!liveMode ? 'STANDBY' : linkUp ? 'SYNC 20Hz' : 'NO LINK'}
            </text>
            <line x1="4" y1="12.5" x2="96" y2="12.5" className="ft-screen-divider" />

            {/* Top-Down Virtual Conveyor Track */}
            <rect
              x="10"
              y="34"
              width="80"
              height="14"
              rx="1.5"
              className="ft-scr-track"
            />
            {/* Virtual Robot Cell Circle */}
            <circle cx="38" cy="22" r="5" className="ft-scr-node" />
            {/* Virtual Robot Arm Mirror */}
            <line
              x1="38"
              y1="22"
              x2={38 + Math.sin(twin.robotAngle) * (8 + twin.robotExtend * 10)}
              y2={22 + Math.cos(twin.robotAngle) * (8 + twin.robotExtend * 10)}
              className={twin.robotActive ? 'ft-scr-robot-active' : 'ft-scr-robot'}
            />
            <circle
              cx={38 + Math.sin(twin.robotAngle) * (8 + twin.robotExtend * 10)}
              cy={22 + Math.cos(twin.robotAngle) * (8 + twin.robotExtend * 10)}
              r="1.8"
              className="ft-scr-dot"
            />

            {/* Virtual Vision QC Gate */}
            <rect
              x="64"
              y="31"
              width="8"
              height="20"
              rx="1"
              className={
                twin.qcAlert
                  ? 'ft-scr-qc-alert'
                  : twin.qcScanning
                    ? 'ft-scr-qc-active'
                    : 'ft-scr-qc'
              }
            />

            {/* Virtual Synchronized Workpieces */}
            {twin.parts.map((p) => {
              const u = 12 + ((p.x - CONVEYOR_START) / (CONVEYOR_END - CONVEYOR_START)) * 74;
              return (
                <g key={`tw-${p.id}`}>
                  <rect
                    x={u - 3}
                    y="38"
                    width="6"
                    height="6"
                    rx="0.8"
                    className={
                      p.status === 'alert'
                        ? 'ft-scr-part-alert'
                        : p.status === 'pass'
                          ? 'ft-scr-part-pass'
                          : 'ft-scr-part'
                    }
                  />
                </g>
              );
            })}

            {/* Bottom Telemetry Bar on Monitor */}
            <line x1="4" y1="60" x2="96" y2="60" className="ft-screen-divider" />
            <text x="5" y="69" className="ft-scr-metric">
              OEE {oeePercent}%
            </text>
            <text x="52" y="69" textAnchor="middle" className="ft-scr-metric">
              OUT #{String(twin.partCount).padStart(4, '0')}
            </text>
            <text
              x="95"
              y="69"
              textAnchor="end"
              className={twin.qcAlert ? 'ft-scr-warn' : 'ft-scr-ok'}
            >
              {twin.qcAlert ? 'QC ALERT' : 'OK'}
            </text>
          </g>

          {/* 3. ST-02: ARTICULATED ROBOT CELL (Back-Center behind conveyor) */}
          {/* Pedestal base */}
          <IsoBox
            x={robotBase[0] - 10}
            y={robotBase[1] - 10}
            z={0}
            dx={20}
            dy={20}
            dz={14}
            tone="panel"
            strokeTone="hi"
          />
          {/* Rotating turret */}
          <IsoBox
            x={robotBase[0] - 6}
            y={robotBase[1] - 6}
            z={14}
            dx={12}
            dy={12}
            dz={12}
            tone="accent"
            strokeTone="hi"
          />

          {/* 4. ST-01: INFEED MAGAZINE / PART FEEDER (Back-Left) */}
          <IsoBox x={-106} y={-14} z={0} dx={18} dy={28} dz={36} tone="panel" strokeTone="hi" />
          {/* Feeder output chute */}
          <IsoBox x={-90} y={-8} z={14} dx={6} dy={16} dz={10} tone="metal" strokeTone="mid" />
          {/* Stack indicator slots on feeder */}
          <path
            className="ft-detail-line"
            d={path3D([
              [-102, 14, 28],
              [-92, 14, 28],
            ])}
          />
          <path
            className="ft-detail-line"
            d={path3D([
              [-102, 14, 22],
              [-92, 14, 22],
            ])}
          />

          {/* 5. AUTOMATED CONVEYOR LINE */}
          {/* Support legs */}
          {[-84, -36, 12, 48].map((lx) => (
            <g key={`leg-${lx}`}>
              <IsoBox x={lx} y={-11} z={0} dx={4} dy={4} dz={13} tone="metal" strokeTone="lo" />
              <IsoBox x={lx} y={7} z={0} dx={4} dy={4} dz={13} tone="metal" strokeTone="lo" />
            </g>
          ))}
          {/* Main conveyor bed */}
          <IsoBox x={-88} y={-12} z={13} dx={144} dy={24} dz={4} tone="metal" strokeTone="mid" />
          {/* Dark belt surface */}
          <polygon
            className="ft-belt-surface"
            points={pts([
              iso([-86, -9, 17.1]),
              iso([54, -9, 17.1]),
              iso([54, 9, 17.1]),
              iso([-86, 9, 17.1]),
            ])}
          />
          {/* Animated belt slats */}
          <g className="ft-belt-slats">
            {beltSlats.map((sx) => (
              <path
                key={`slat-${sx.toFixed(1)}`}
                d={path3D([
                  [sx, -8.5, 17.2],
                  [sx, 8.5, 17.2],
                ])}
              />
            ))}
          </g>
          {/* Side guide rails */}
          <IsoBox x={-88} y={-12} z={17} dx={144} dy={2} dz={2.5} tone="panel" strokeTone="lo" />

          {/* Outfeed Buffer Bin at end of conveyor */}
          <IsoBox x={56} y={-14} z={0} dx={18} dy={28} dz={16} tone="panel" strokeTone="mid" />

          {/* 6. WORKPIECES MOVING ON CONVEYOR */}
          {physical.parts.map((part) => (
            <IsoBox
              key={`part-${part.id}`}
              x={part.x - 5}
              y={-5}
              z={17.3}
              dx={10}
              dy={10}
              dz={7}
              tone={
                part.status === 'alert'
                  ? 'alert'
                  : part.status === 'pass'
                    ? 'accent'
                    : 'workpiece'
              }
              strokeTone={part.status === 'alert' ? 'hi' : 'hi'}
            />
          ))}

          {/* Front conveyor guide rail (drawn after workpieces for proper depth!) */}
          <IsoBox x={-88} y={10} z={17} dx={144} dy={2} dz={2.5} tone="panel" strokeTone="lo" />

          {/* 7. ROBOT ARTICULATED ARM LINKS (drawn over conveyor for proper occlusion) */}
          <g className="ft-robot-arm">
            {/* Upper arm link */}
            <path d={path3D([shoulder, elbow])} className="ft-arm-outer" />
            <path d={path3D([shoulder, elbow])} className="ft-arm-inner" />
            {/* Forearm link */}
            <path d={path3D([elbow, wrist])} className="ft-arm-outer" />
            <path d={path3D([elbow, wrist])} className="ft-arm-inner" />
            {/* Vertical gripper quill */}
            <path
              d={path3D([wrist, [wrist[0], wrist[1], wrist[2] - 5]])}
              className="ft-arm-gripper"
            />
            {/* Joint circles */}
            {[shoulder, elbow, wrist].map((joint, idx) => {
              const [jx, jy] = iso(joint);
              return (
                <circle
                  key={`j-${idx}`}
                  cx={jx}
                  cy={jy}
                  r={idx === 2 ? 3.2 : 4.2}
                  className={
                    idx === 2 && physical.robotActive
                      ? 'ft-joint-active'
                      : 'ft-joint'
                  }
                />
              );
            })}
          </g>

          {/* 8. ST-03: VISION INSPECTION QC PORTAL */}
          {/* Back pillar */}
          <IsoBox x={10} y={-17} z={0} dx={6} dy={5} dz={44} tone="metal" strokeTone="mid" />
          {/* Top bridge */}
          <IsoBox x={8} y={-17} z={44} dx={10} dy={34} dz={5} tone="panel" strokeTone="hi" />
          {/* Vision camera pod underneath bridge */}
          <IsoBox x={10} y={-4} z={39} dx={6} dy={8} dz={5} tone="accent" strokeTone="hi" />

          {/* Vision laser scan cone when scanning */}
          {physical.qcScanning && (
            <polygon
              className={
                physical.qcAlert ? 'ft-laser-alert' : 'ft-laser-pass'
              }
              points={pts([
                iso([13, 0, 39]),
                iso([8, -8, 17.5]),
                iso([18, 8, 17.5]),
              ])}
            />
          )}

          {/* Front pillar of QC portal */}
          <IsoBox x={10} y={12} z={0} dx={6} dy={5} dz={44} tone="metal" strokeTone="mid" />

          {/* QC status beacon on top of portal */}
          <IsoBox
            x={11.5}
            y={-2}
            z={49}
            dx={3}
            dy={4}
            dz={4}
            tone={physical.qcAlert ? 'alert' : 'accent'}
            strokeTone="hi"
          />

          {/* 9. EDGE PLC & CONTROL CABINET (Front-Left) */}
          <IsoBox x={-104} y={30} z={0} dx={32} dy={22} dz={38} tone="panel" strokeTone="hi" />
          {/* Cabinet door seam */}
          <path
            className="ft-detail-line"
            d={path3D(
              [
                [-101, 52.1, 4],
                [-75, 52.1, 4],
                [-75, 52.1, 34],
                [-101, 52.1, 34],
              ],
              true
            )}
          />
          {/* Cabinet status LEDs */}
          {(() => {
            const [lx1, ly1] = iso([-96, 52.2, 28]);
            const [lx2, ly2] = iso([-90, 52.2, 28]);
            const [lx3, ly3] = iso([-84, 52.2, 28]);
            return (
              <g>
                <circle cx={lx1} cy={ly1} r="2.2" className="ft-led-ok" />
                <circle
                  cx={lx2}
                  cy={ly2}
                  r="2.2"
                  className={liveMode ? 'ft-led-ok' : 'ft-led-off'}
                />
                <circle
                  cx={lx3}
                  cy={ly3}
                  r="2.2"
                  className={!liveMode ? 'ft-led-off' : linkUp ? 'ft-led-link' : 'ft-led-warn'}
                />
              </g>
            );
          })()}

          {/* 10. OPC-UA / MQTT DATA LINK CABLE */}
          <path
            d={path3D(CABLE_POINTS)}
            className={
              !liveMode
                ? 'ft-link-cable-static'
                : linkUp
                  ? 'ft-link-cable'
                  : 'ft-link-cable-off'
            }
          />
          {liveMode && linkUp && (
            <circle
              cx={packetPos[0]}
              cy={packetPos[1]}
              r="3.2"
              className="ft-packet-dot"
            />
          )}
        </svg>

        {/* Bottom caption / telemetry bar inside card */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] px-2 pt-2 font-mono text-[11px] text-[var(--muted)]">
          {liveMode ? (
            <>
              <span>
                {linkUp
                  ? 'Click to toggle link · Right-click for menu'
                  : 'Link severed — Twin frozen on last PLC frame'}
              </span>
              <span className="tabular-nums text-[var(--text)]">
                120 mm/s · #{String(physical.partCount).padStart(4, '0')} ·{' '}
                {linkUp ? `Δ ${driftMm.toFixed(1)} mm` : `DRIFT ${driftMm.toFixed(1)} mm`}
              </span>
            </>
          ) : (
            <>
              <span>ST-01 Feed → ST-02 Robot → ST-03 Vision → Twin</span>
              <span className="text-[10.5px] opacity-80">Right-click · Animation / Live</span>
            </>
          )}
        </div>

        {/* Custom Right-Click Context Menu */}
        {contextMenu && (
          <div
            role="menu"
            aria-label="Factory diagram options"
            style={{ left: `${contextMenu.x}px`, top: `${contextMenu.y}px` }}
            onClick={(e) => e.stopPropagation()}
            className="absolute z-40 w-56 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-xl"
          >
            <button
              type="button"
              role="menuitemcheckbox"
              aria-checked={liveMode}
              onClick={toggleLiveMode}
              className="flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-xs font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface-alt)] cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                {liveMode ? (
                  <Square className="h-3.5 w-3.5 text-[var(--accent)]" />
                ) : (
                  <Play className="h-3.5 w-3.5 text-[var(--accent)]" />
                )}
                Animation / Live
              </span>
              {liveMode && <Check className="h-3.5 w-3.5 text-emerald-500" />}
            </button>

            {liveMode && (
              <>
                <div className="my-1 h-px bg-[var(--border)]" />
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setLinkUp((v) => !v);
                    setContextMenu(null);
                  }}
                  className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-alt)] hover:text-[var(--text)] cursor-pointer"
                >
                  {linkUp ? (
                    <Link2Off className="h-3.5 w-3.5 text-amber-500" />
                  ) : (
                    <Link2 className="h-3.5 w-3.5 text-emerald-500" />
                  )}
                  {linkUp ? 'Disconnect OPC-UA Link' : 'Reconnect OPC-UA Link'}
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setQcFaultQueued(true);
                    setContextMenu(null);
                  }}
                  className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-alt)] hover:text-[var(--text)] cursor-pointer"
                >
                  <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
                  Trigger QC Alert
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
