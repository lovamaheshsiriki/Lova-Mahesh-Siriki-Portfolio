/**
 * Professional experience data.
 * `experienceData` preserves compatibility with Homepage preview cards.
 * `professionalExperience` powers Section A of the Experience & Achievements page.
 */
export const experiencePageData = {
  eyebrow: 'Journey & Milestones',
  heading: 'Experience & Achievements',
  subtitle:
    'Learning through experience. Building through experimentation. Growing through challenges.',
};

export const professionalExperience = [
  {
    id: 'cisco-aicte-2026',
    number: '01',
    organization: 'Cisco Networking Academy – AICTE',
    role: 'Artificial Intelligence Intern',
    duration: 'June 2026 – August 2026',
    projectTitle: 'NetSage AI',
    description:
      'Worked on NetSage AI, an AI-assisted network troubleshooting project designed to identify potential network faults using network symptoms and command outputs.',
    responsibilities: [
      'Worked on an AI-assisted network troubleshooting application.',
      'Explored network symptom analysis and command output interpretation.',
      'Applied AI concepts to support potential root cause identification.',
      'Worked with OSI layer analysis and structured troubleshooting recommendations.',
      'Focused on human-reviewed diagnosis rather than treating AI output as an unquestionable result.',
    ],
  },
];

export const experienceData = [
  {
    id: 'cisco-aicte-2026',
    type: 'Internship',
    title: 'Cisco Networking Academy – AICTE',
    organization: 'Artificial Intelligence Intern',
    domain: 'NetSage AI — AI-assisted network troubleshooting',
    period: 'June 2026 – August 2026',
    highlight: null,
  },
  {
    id: 'sankalp-hackathon',
    type: 'Achievement',
    title: 'Sankalp Hackathon — First Prize',
    organization: 'Sankalp Hackathon',
    domain: 'Project: Social Media Abuse Detection and Reporting',
    period: 'First Prize',
    highlight: 'First Prize',
  },
];
