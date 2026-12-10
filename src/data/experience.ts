import { Certification, ExperienceEntry } from '../types/portfolio';

export const experienceData: ExperienceEntry[] = [
  {
    id: 'blueprint',
    role: 'Technical Escalation Specialist',
    org: 'Blueprint Technologies',
    context: 'Global PC gaming platform',
    period: '2016 – Present',
    location: 'Bellevue, WA',
    bullets: [
      'Serve as the Tier 3 escalation point for unresolved customer tickets, reviewing user logs, diagnosing root causes, and delivering troubleshooting guidance under strict SLAs.',
      'Analyze production log telemetry and system traces to isolate runtime defects across software applications.',
      'Synthesize developer bug packages: reproduction flows, log snippets, and environment configurations.',
      'Partner with engineering teams to validate bug patches, execute regression checks, and author KB workflows.'
    ]
  },
  {
    id: 'nintendo',
    role: 'Product Tester II',
    org: 'Nintendo of America',
    context: 'Via vendor',
    period: '2016',
    location: 'Redmond, WA',
    bullets: [
      'Executed test suites on upcoming titles and hardware to identify compliance issues, gameplay anomalies, and system defects.',
      'Authored bug reports with exact reproduction steps, stack logs, and environment details for engineering teams.',
      'Performed regression testing on new builds to verify bug resolutions and ensure launch readiness.'
    ]
  },
  {
    id: 'microsoft',
    role: 'QA / Backup Team Lead, Xbox UI',
    org: 'Microsoft',
    context: 'Via vendor',
    period: '2015',
    location: 'Redmond, WA',
    bullets: [
      'Executed daily Build Verification Tests (BVT) for Xbox UI across stable, beta, and legacy builds.',
      'Isolated software/hardware defects, authored developer bug packages, and performed ad-hoc testing on unreleased builds.',
      'Led test passes, assigned daily regression deliverables, and authorized final sign-offs for build releases.'
    ]
  }
];

export const certificationsData: Certification[] = [
  { name: 'Azure Administrator Associate (AZ-104)', status: 'planned', note: 'on the backlog, planned for 2027' },
  { name: 'B.S. Software Development', status: 'earned', note: '2022' },
  { name: 'ITIL 4 Foundation', status: 'earned' },
  { name: 'CompTIA Project+', status: 'earned' },
  { name: 'CompTIA A+', status: 'earned' }
];