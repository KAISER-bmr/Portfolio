const BASE = import.meta.env.BASE_URL;

export const asset = (relativePath: string) =>
  `${BASE}${relativePath.replace(/^\/+/, '')}`;

export interface LinkItem {
  label: string;
  shortLabel: string;
  href: string;
  external: boolean;
}

export interface CoreSkill {
  index: string;
  name: string;
  roleNote: string;
}

export interface FactMetric {
  value: string;
  label: string;
}

export interface NumericKpi {
  end: number;
  decimals: number;
  suffix: string;
  label: string;
}

export interface RevenueCategory {
  category: string;
  share: number;
  fill: string;
}

export interface FakeNewsMetric {
  model: string;
  accuracy: number;
  rocAuc: number;
}

export interface ModelMatrixRow {
  model: string;
  fakeNews: boolean;
  phishing: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  shortLabel: string;
  mobileLabel: string;
  org: string;
  shortOrg: string;
  period: string;
  /** Month indices on the Oct 2025 (0) to Sep 2026 (11) axis; end is exclusive edge */
  span: [number, number];
  summary: string;
  tag: string;
  fill: string;
}

export interface ScoredCertification {
  name: string;
  issuer: string;
  code: string;
  score: number;
  maxScore: number;
}

export interface CertificationItem {
  name: string;
  issuer: string;
}

export const SITE_META = {
  issueLabel: 'Issue 01 · Data & Software',
  locationLabel: 'Pune, India',
  name: 'Prathamesh Chaumwal',
  firstName: 'Prathamesh',
  lastName: 'Chaumwal',
  tagline: 'I turn data into dashboards and working software.',
  email: 'prathameshchaumwalln@gmail.com',
  githubUrl: 'https://github.com/KAISER-bmr',
  githubLabel: 'github.com/KAISER-bmr',
  linkedinUrl: 'https://linkedin.com/in/prathameshchaumwal-168512375',
  linkedinLabel: 'linkedin.com/in/prathameshchaumwal-168512375',
  resumePath: asset('images/Prathamesh%20Chaumwal.pdf'),
  photoPath: asset('images/photo.png'),
} as const;

export const HERO_LINKS: LinkItem[] = [
  {
    label: 'github.com/KAISER-bmr',
    shortLabel: 'GitHub',
    href: SITE_META.githubUrl,
    external: true,
  },
  {
    label: 'linkedin.com/in/prathameshchaumwal-168512375',
    shortLabel: 'LinkedIn',
    href: SITE_META.linkedinUrl,
    external: true,
  },
  {
    label: SITE_META.email,
    shortLabel: SITE_META.email,
    href: `mailto:${SITE_META.email}`,
    external: false,
  },
];

export const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
] as const;

export const ABOUT = {
  kicker: '01 / About',
  degree: 'B.Tech Computer Engineering',
  specialisation: 'AI and Data Science',
  university: 'Pimpri Chinchwad University, Pune',
  years: '2024 to 2028',
  seeking: 'Seeking a Data Analyst internship.',
  storyHeading: "Hi, I'm Prathamesh.",
  storyParagraphs: [
    "It started with Harvard's CS50, where David Malan got me hooked on tech. Then I picked up Python, noticed how quickly a few lines could clean and reshape data, and before I knew it, I was playing with data for the fun of it.",
    "These days, the part I look forward to most is designing the dashboard. I like to step into the viewer's shoes and ask: what should they take away, and would it make sense if they weren't technical?",
    "I don't mind a catch-up challenge either. When college timings left me behind in a technical training programme, I worked through every pending hands-on assignment and presented them alongside my capstone, all within two weeks.",
    "And when I have free time, you'll usually find me learning something new or brushing up on a skill I've let slip.",
  ],
  photoCaption: 'Fig. 01 — Prathamesh Chaumwal, Pune',
  coreSkillsHeading: 'Core toolkit',
  coreSkills: [
    { index: '01', name: 'Python', roleNote: 'Data & ML workflows' },
    { index: '02', name: 'SQL', roleNote: 'Schema & querying' },
    { index: '03', name: 'Power BI', roleNote: 'Interactive dashboards' },
    { index: '04', name: 'NumPy', roleNote: 'Numerical arrays' },
    { index: '05', name: 'Pandas', roleNote: 'Data wrangling' },
  ] satisfies CoreSkill[],
  secondaryHeading: 'Also worked with',
  secondarySkills: [
    'DAX',
    'Excel',
    'Scikit-learn',
    'Matplotlib',
    'PostgreSQL',
    'Microsoft Azure',
    'Git',
  ],
} as const;

export const PROJECTS = {
  retailPulse: {
    index: '01',
    kicker: 'Solo Project · Full-Stack Analytics',
    title: 'RetailPulse',
    stack: ['PostgreSQL', 'Node.js', 'Power BI'],
    summary:
      'Built solo from relational schema to dashboard: a normalised PostgreSQL database, SQL analysis across eight regions, a Node.js REST API, and a three-page Power BI report.',
    facts: [
      { value: '6', label: 'PostgreSQL tables' },
      { value: '8', label: 'Regions analysed' },
      { value: '8', label: 'REST API endpoints' },
      { value: '3', label: 'Power BI pages' },
    ] satisfies FactMetric[],
    imagePath: asset('images/retailpulse.png'),
    imageAlt: 'RetailPulse 3-page Power BI dashboard preview',
    caption: 'Fig. 02 — RetailPulse 3-page Power BI dashboard',
    repoUrl: 'https://github.com/KAISER-bmr/RetailPulse',
    repoLabel: 'github.com/KAISER-bmr/RetailPulse',
  },

  sliceOfSuccess: {
    index: '02',
    kicker: 'Data Visualisation Redesign',
    title: 'Slice of Success',
    lead: 'Redesigned a five-pie-chart report into a one-page dashboard designed to be read in under 30 seconds.',
    kpis: [
      { end: 817.86, decimals: 2, suffix: 'K', label: 'Revenue' },
      { end: 21, decimals: 0, suffix: 'K', label: 'Orders' },
      { end: 50, decimals: 0, suffix: 'K', label: 'Pizzas' },
      { end: 38.31, decimals: 2, suffix: '', label: 'Avg. order value' },
    ] satisfies NumericKpi[],
    peakHoursLabel: 'Peak hours',
    peakHoursValue: '11 AM to 2 PM',
    beforeImagePath: asset('images/pizza-before.png'),
    afterImagePath: asset('images/pizza-after.png'),
    beforeLabel: 'Before · 5 pie charts',
    afterLabel: 'After · 1-page view',
    sliderCaption:
      'Fig. 03 — Drag the divider or use arrow keys to compare the original five-pie-chart report with the redesigned single-page dashboard.',
    chartTitle: 'Revenue share by pizza category',
    chartCaption: 'Source figures from the Slice of Success dashboard report.',
    revenueShare: [
      { category: 'Classic', share: 26.91, fill: '#B4532F' },
      { category: 'Supreme', share: 25.46, fill: '#C97554' },
      { category: 'Chicken', share: 23.96, fill: '#D99A7E' },
      { category: 'Veggie', share: 23.68, fill: '#E6BFAA' },
    ] satisfies RevenueCategory[],
    repoUrl:
      'https://github.com/KAISER-bmr/Slice-of-Success-Pizza-Sales-Revenue-Analytics-Dashboard',
    repoLabel:
      'github.com/KAISER-bmr/Slice-of-Success-Pizza-Sales-Revenue-Analytics-Dashboard',
  },

  fakeNews: {
    index: '03',
    kicker: 'ML Study · IICT Summer Internship',
    title: 'Fake news detection',
    datasetSize: '284 MB',
    datasetName: 'WELFake dataset',
    highlightLabel: 'Top result',
    highlightValue: 'Logistic Regression: 0.961 accuracy, 0.993 ROC-AUC',
    summary:
      'Cleaned the 284 MB WELFake dataset and compared four classifiers using cross-validation.',
    models: ['KNN (k=5)', 'Logistic Regression', 'Random Forest', 'Neural Network (MLP)'],
    chartTitle: 'Model comparison: Accuracy vs ROC-AUC',
    chartCaption: 'Fig. 04 — Cross-validated Accuracy and ROC-AUC across four classifiers on the WELFake dataset.',
    metrics: [
      { model: 'KNN (k=5)', accuracy: 0.878, rocAuc: 0.95 },
      { model: 'Logistic Regression', accuracy: 0.961, rocAuc: 0.993 },
      { model: 'Random Forest', accuracy: 0.938, rocAuc: 0.986 },
      { model: 'MLP', accuracy: 0.96, rocAuc: 0.993 },
    ] satisfies FakeNewsMetric[],
    repoUrl: 'https://github.com/KAISER-bmr/IICT-AI-ML-Summer-Internship-2026',
    repoLabel: 'github.com/KAISER-bmr/IICT-AI-ML-Summer-Internship-2026',
  },

  phishing: {
    index: '04',
    kicker: 'ML Study · IICT Summer Internship',
    title: 'Phishing email detection',
    datasetSize: '49.6 MB',
    datasetName: 'Email dataset',
    features: 'TF-IDF and metadata features',
    summary:
      'Combined TF-IDF text representations with email metadata features on a 49.6 MB dataset and compared four classification models.',
    models: ['Logistic Regression', 'Random Forest', 'Naive Bayes', 'MLP'],
    sharedRepoNote: 'Shared repository covers projects 03 and 04.',
    repoUrl: 'https://github.com/KAISER-bmr/IICT-AI-ML-Summer-Internship-2026',
    repoLabel: 'github.com/KAISER-bmr/IICT-AI-ML-Summer-Internship-2026',
    matrixTitle: 'Model coverage across studies 03 & 04',
    matrix: [
      { model: 'Logistic Regression', fakeNews: true, phishing: true },
      { model: 'Random Forest', fakeNews: true, phishing: true },
      { model: 'MLP', fakeNews: true, phishing: true },
      { model: 'KNN', fakeNews: true, phishing: false },
      { model: 'Naive Bayes', fakeNews: false, phishing: true },
    ] satisfies ModelMatrixRow[],
  },

  olist: {
    index: '05',
    kicker: 'Team Hackathon Project',
    title: 'Olist e-commerce analysis',
    keyResultValue: '8.1%',
    keyResultLabel: 'late rate',
    keyResultContext: 'across 96.476K delivered orders',
    roleNote: 'I created the dashboard and helped with the code.',
    imagePath: asset('images/olist.png'),
    imageAlt: 'Olist e-commerce hackathon dashboard view',
    caption: 'Fig. 05 — Olist e-commerce hackathon dashboard',
    repoUrl: 'https://github.com/girishpatil935/Gradient-Data-Analytics-Hackathon',
    repoLabel: 'github.com/girishpatil935/Gradient-Data-Analytics-Hackathon',
  },
} as const;

export const TIMELINE_MONTHS = [
  "Oct '25",
  'Nov',
  'Dec',
  "Jan '26",
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
] as const;

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'iict',
    role: 'AI and ML Intern',
    shortLabel: 'AI & ML · IICT',
    mobileLabel: 'IICT',
    org: 'IICT (I-STEM affiliated)',
    shortOrg: 'IICT',
    period: 'Jun to Aug 2026',
    span: [8, 11],
    summary: 'Built 2 end-to-end ML projects with reports and presentations.',
    tag: 'Machine Learning',
    fill: '#B4532F',
  },
  {
    id: 'kasnet',
    role: 'Microsoft/Cisco Cybersecurity Intern',
    shortLabel: 'Cybersecurity · KasNet',
    mobileLabel: 'KasNet',
    org: 'KasNet Technologies',
    shortOrg: 'KasNet',
    period: 'May to Jun 2026',
    span: [7, 9],
    summary: 'Azure and Power BI projects; campus SPOC, appreciation certificate.',
    tag: 'Azure & Power BI',
    fill: '#C16542',
  },
  {
    id: 'sql',
    role: 'SQL and Database Management Intern',
    shortLabel: 'SQL & DB · AICTE',
    mobileLabel: 'SQL & DB',
    org: 'AICTE-EduSkills',
    shortOrg: 'AICTE-EduSkills',
    period: 'Apr to Jun 2026',
    span: [6, 9],
    summary: '54-hour program, Grade O; RetailPulse capstone.',
    tag: 'Grade O · Capstone',
    fill: '#CE7B5B',
  },
  {
    id: 'altair',
    role: 'Data Science Virtual Intern (Altair)',
    shortLabel: 'Altair DS · AICTE',
    mobileLabel: 'Altair DS',
    org: 'AICTE-EduSkills',
    shortOrg: 'AICTE-EduSkills',
    period: 'Jan to Mar 2026',
    span: [3, 6],
    summary: '10 weeks, RapidMiner, 7 Altair certifications.',
    tag: '10 Weeks · 7 Certs',
    fill: '#DA967B',
  },
  {
    id: 'google',
    role: 'AI-ML Virtual Intern (Google)',
    shortLabel: 'Google AI-ML · AICTE',
    mobileLabel: 'Google AI',
    org: 'AICTE-EduSkills',
    shortOrg: 'AICTE-EduSkills',
    period: 'Oct to Dec 2025',
    span: [0, 3],
    summary: '10 weeks, Grade O.',
    tag: '10 Weeks · Grade O',
    fill: '#E3B09A',
  },
];

export const SCORED_CERTIFICATIONS: ScoredCertification[] = [
  {
    name: 'Azure Data Fundamentals',
    code: 'DP-900',
    issuer: 'Microsoft',
    score: 981,
    maxScore: 1000,
  },
  {
    name: 'Azure Fundamentals',
    code: 'AZ-900',
    issuer: 'Microsoft',
    score: 971,
    maxScore: 1000,
  },
];

export const OTHER_CERTIFICATIONS: CertificationItem[] = [
  {
    name: 'Microsoft Power BI Certificate',
    issuer: 'Microsoft',
  },
  {
    name: 'Deloitte Data Analytics Job Simulation',
    issuer: 'Forage',
  },
  {
    name: 'Python Basic',
    issuer: 'HackerRank',
  },
];
