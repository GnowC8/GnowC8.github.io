export interface SocialLink {
  label: string;
  value: string;
  href: string;
  icon: 'github' | 'mail' | 'scholar' | 'linkedin' | 'orcid';
}

export interface ProfileData {
  name: string;
  shortName: string;
  avatarUrl: string;
  handle: string;
  domain: string;
  tagline: string;
  role: string;
  affiliation: string[];
  location: string;
  heroSummary: string;
  bioParagraphs: string[];
  researchKeywords: string[];
  highlights: { label: string; value: string }[];
  education: {
    degree: string;
    institution: string;
    period: string;
    detail: string;
    current?: boolean;
  }[];
  links: SocialLink[];
}

export const profile: ProfileData = {
  name: 'Duc-Cuong Tran',
  shortName: 'DC',
  avatarUrl: 'https://avatars.githubusercontent.com/u/241606920?v=4',
  handle: 'GnowC8',
  domain: 'gnowc8.github.io',
  tagline: 'Mechatronics Engineering · Digital Twin',
  role: 'Mechatronics Engineer & Digital Twin Researcher',
  affiliation: [
    'Mechatronics & Automated Manufacturing Systems',
    'Digital Twin, Industrial Automation & Cyber-Physical Systems',
    'Hanoi, Vietnam',
  ],
  location: 'Vietnam',
  heroSummary:
    'Building real-time Digital Twins, automated production lines, and cyber-physical control systems for smart manufacturing.',
  bioParagraphs: [
    'I work at the intersection of Mechatronics Engineering, industrial automation, and Digital Twin technology. My focus is designing, modeling, and synchronizing automated manufacturing systems—connecting physical shop-floor equipment (PLCs, sensors, conveyors, and robotic workcells) with live virtual representations.',
    'Through this personal website, I document my research publications, engineering notes, system architectures, and open-source tools covering OPC-UA/MQTT telemetry, 3D factory visualization, SCADA integration, and mechatronic system design.',
  ],
  researchKeywords: [
    'Digital Twin',
    'Mechatronics',
    'Automated Manufacturing',
    'PLC / SCADA',
    'OPC-UA & IIoT',
    'Cyber-Physical Systems',
  ],
  highlights: [
    { label: 'Core Focus', value: 'Digital Twin' },
    { label: 'Discipline', value: 'Mechatronics' },
    { label: 'Application', value: 'Smart Factory' },
    { label: 'Site', value: 'GnowC8.github.io' },
  ],
  education: [
    {
      degree: 'Graduate Research / Mechatronics & Digital Twin',
      institution: 'Automated Manufacturing & Smart Factory Systems',
      period: 'Present',
      detail:
        'Focus on real-time synchronization between physical production lines, PLC control logic, and web-based 3D Digital Twin platforms.',
      current: true,
    },
    {
      degree: 'B.Eng. in Mechatronics Engineering',
      institution: 'Update with your university & graduation details',
      period: 'Undergraduate',
      detail:
        'Mechanical design, industrial electrical schematics, PLC/SCADA automation, and embedded control systems.',
    },
  ],
  links: [
    {
      label: 'GitHub',
      value: 'github.com/GnowC8',
      href: 'https://github.com/GnowC8',
      icon: 'github',
    },
    {
      label: 'Email',
      value: 'tranduccuong.vimes@gmail.com',
      href: 'mailto:tranduccuong.vimes@gmail.com',
      icon: 'mail',
    },
    {
      label: 'Google Scholar',
      value: 'Update Scholar Profile',
      href: 'https://scholar.google.com/',
      icon: 'scholar',
    },
    {
      label: 'LinkedIn',
      value: 'Update LinkedIn Profile',
      href: 'https://www.linkedin.com/',
      icon: 'linkedin',
    },
  ],
};
