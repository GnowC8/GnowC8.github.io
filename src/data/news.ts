export interface NewsItem {
  date: string;
  text: string;
  linkLabel?: string;
  linkHref?: string;
}

export const newsItems: NewsItem[] = [
  {
    date: 'Dec 2026',
    text: 'Launched Interactive 3D Lab Tour ("My Lab") on GnowC8.github.io — visitors can explore our Mechatronics Laboratory in 3D, inspect equipment dimensions, and measure clearances online.',
    linkLabel: 'Enter 3D Lab Tour',
    linkHref: '/my-lab',
  },
  {
    date: 'Nov 2026',
    text: 'Launched my personal research & engineering website at GnowC8.github.io featuring an interactive Automated Factory Digital Twin simulation and technical notes archive.',
    linkLabel: 'Explore Notes',
    linkHref: '/notes',
  },
  {
    date: 'Oct 2026',
    text: 'Developing an incremental 3D layout planning & Digital Twin modeling platform for mechatronics laboratories and automated manufacturing cells.',
    linkLabel: 'View Research',
    linkHref: '/research',
  },
  {
    date: 'Aug 2026',
    text: 'Published engineering notes on bridging industrial PLC/SCADA telemetry with real-time web visualization pipelines.',
    linkLabel: 'Read Note',
    linkHref: '/notes/opcua-web-digital-twin',
  },
];
