export interface ResearchArea {
  id: string;
  code: string;
  title: string;
  summary: string;
  bullets: string[];
}

export interface ProjectItem {
  title: string;
  period: string;
  role: string;
  description: string;
  stack: string[];
  repoUrl?: string;
}

export const researchAreas: ResearchArea[] = [
  {
    id: 'factory-dt',
    code: 'RT-01',
    title: 'Automated Manufacturing Digital Twins',
    summary:
      'Constructing high-fidelity virtual replicas of multi-station production lines that mirror live physical states, cycle timing, and operational bottlenecks.',
    bullets: [
      'Real-time kinematic and discrete-event synchronization between physical lines and web/3D models',
      'Telemetry transport architectures using OPC-UA, MQTT, and WebSockets with deterministic latency budgets',
      'Live OEE monitoring, anomaly detection, and graceful handling of link interruptions',
    ],
  },
  {
    id: 'virtual-commissioning',
    code: 'RT-02',
    title: 'Mechatronic Control & Virtual Commissioning',
    summary:
      'Validating PLC control programs, safety interlocks, and pneumatic/electro-mechanical sequences in simulation before commissioning physical hardware.',
    bullets: [
      'Hardware-in-the-Loop (HIL) and Software-in-the-Loop (SIL) testing with industrial PLCs',
      'Standardized electrical schematics, sensor-actuator I/O mapping, and SCADA HMI design',
      'Modular state-machine control for conveyor routing, robotic pick-and-place, and vision QC stations',
    ],
  },
  {
    id: 'parametric-modeling',
    code: 'RT-03',
    title: 'Data-Driven 3D Factory & Lab Layout Modeling',
    summary:
      'Separating spatial engineering data from visualization engines to enable version-controlled, incremental layout planning.',
    bullets: [
      'Millimeter-accurate coordinate systems with explicit measurement verification metadata',
      'Parametric component libraries for workbenches, machines, conveyors, and electrical cabinets',
      'Automated documentation and engineering workflow integration',
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    title: 'Interactive Automated Production Line Digital Twin',
    period: '2026 — Present',
    role: 'Lead Developer & Researcher',
    description:
      'Real-time telemetry and visualization framework modeling conveyor transport, robotic manipulation, vision inspection, and edge PLC synchronization.',
    stack: ['TypeScript', 'React', 'OPC-UA', 'MQTT', 'PLC/SCADA'],
    repoUrl: 'https://github.com/GnowC8',
  },
  {
    title: 'Incremental 3D Lab & Production Cell Layout Planner',
    period: '2026',
    role: 'Creator',
    description:
      'Schema-driven 3D layout planning tool storing room geometry, equipment inventory, and parametric machines in structured JSON with live WebGL 3D Lab Viewer deployment.',
    stack: ['Three.js', 'React', 'TypeScript', 'JSON Schema'],
    repoUrl: 'https://gnowc8.github.io/my-lab',
  },
  {
    title: 'Industrial SCADA & Electrical Automation Toolkit',
    period: '2025 — 2026',
    role: 'Mechatronics Engineer',
    description:
      'Engineering templates, PLC structured-text libraries, and electrical schematic automation scripts for industrial control panels and pneumatic circuits.',
    stack: ['PLC', 'SCADA', 'EPLAN API', 'Pneumatics'],
    repoUrl: 'https://github.com/GnowC8',
  },
];
