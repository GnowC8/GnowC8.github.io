export type PublicationCategory = 'journal' | 'conference' | 'preprint';

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  category: PublicationCategory;
  status?: string;
  tags: string[];
  abstract: string;
  doi?: string;
  pdfUrl?: string;
  codeUrl?: string;
  bibtex: string;
  featured?: boolean;
  isSample?: boolean;
}

/**
 * Edit this list to add, update, or remove your publications.
 * Items marked `isSample: true` are starter placeholders you can replace with your real papers.
 */
export const publications: Publication[] = [
  {
    id: 'tran-2026-dt-factory-sync',
    title:
      'Real-Time State Synchronization Architecture for Modular Automated Manufacturing Digital Twins via OPC-UA and Web Telemetry',
    authors: ['Duc-Cuong Tran', 'Co-Author Name'],
    venue: 'Journal of Manufacturing Systems (Template Entry)',
    year: 2026,
    category: 'journal',
    status: 'Template / Replace with your paper',
    tags: ['Digital Twin', 'OPC-UA', 'Smart Manufacturing'],
    abstract:
      'Presents a low-latency, bidirectional synchronization framework bridging industrial PLC controllers and browser-based 3D Digital Twin environments for modular production cells, evaluating cycle-time fidelity and packet loss recovery.',
    doi: '',
    codeUrl: 'https://github.com/GnowC8',
    featured: true,
    isSample: true,
    bibtex: `@article{tran2026realtime,
  author  = {Tran, Duc-Cuong and Co-Author, Name},
  title   = {Real-Time State Synchronization Architecture for Modular Automated Manufacturing Digital Twins via OPC-UA and Web Telemetry},
  journal = {Journal of Manufacturing Systems},
  year    = {2026}
}`,
  },
  {
    id: 'tran-2025-virtual-commissioning',
    title:
      'Hardware-in-the-Loop Virtual Commissioning for Automated Conveyor and Robotic Pick-and-Place Production Lines',
    authors: ['Duc-Cuong Tran', 'Co-Author Name'],
    venue: 'IEEE International Conference on Mechatronics and Automation (Template Entry)',
    year: 2025,
    category: 'conference',
    status: 'Template / Replace with your paper',
    tags: ['Virtual Commissioning', 'PLC', 'Mechatronics'],
    abstract:
      'Demonstrates a deterministic virtual commissioning workflow validating PLC ladder and structured-text interlocks against a kinematic multi-station production line model prior to shop-floor deployment.',
    codeUrl: 'https://github.com/GnowC8',
    featured: true,
    isSample: true,
    bibtex: `@inproceedings{tran2025virtual,
  author    = {Tran, Duc-Cuong and Co-Author, Name},
  title     = {Hardware-in-the-Loop Virtual Commissioning for Automated Conveyor and Robotic Pick-and-Place Production Lines},
  booktitle = {IEEE International Conference on Mechatronics and Automation (ICMA)},
  year      = {2025}
}`,
  },
  {
    id: 'tran-2025-parametric-layout',
    title:
      'Parametric 3D Modeling and Layout Planning of Reconfigurable Mechatronics Laboratories and Production Cells',
    authors: ['Duc-Cuong Tran'],
    venue: 'Technical Working Paper / Preprint (Template Entry)',
    year: 2025,
    category: 'preprint',
    status: 'Working Paper',
    tags: ['3D Layout', 'Digital Twin', 'Parametric CAD'],
    abstract:
      'Describes a data-driven JSON schema and interactive WebGL viewer for incremental modeling of laboratory and factory floor layouts with strict millimeter coordinate traceability and verification states.',
    codeUrl: 'https://github.com/GnowC8',
    featured: true,
    isSample: true,
    bibtex: `@misc{tran2025parametric,
  author = {Tran, Duc-Cuong},
  title  = {Parametric 3D Modeling and Layout Planning of Reconfigurable Mechatronics Laboratories and Production Cells},
  year   = {2025},
  note   = {Working paper}
}`,
  },
];
