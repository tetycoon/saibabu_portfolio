// All copy is sourced from "Saibabu BFSI profile.pdf" (PDF 1) and
// "RP Sai Soft Skill.pdf" (PDF 2). PDF 2's 25+ years positioning takes priority.

export const profile = {
  name: 'RP SAIBABU',
  shortName: 'Saibabu',
  roles: ['Corporate Trainer', 'Leadership Coach', 'BFSI Learning Consultant'],
  headline: ['Empowering People.', 'Strengthening Teams.', 'Driving Business Excellence.'],
  intro:
    'Over 25 years across Banking, Financial Services and Leadership Development, combining senior banking leadership with experiential learning that is practical, engaging and business-focused.',
  phone: '+91 99400 62420',
  phoneHref: 'tel:+919940062420',
  email: 'rpsaibabu@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rpsaibabu117585',
  location: 'Chennai, Tamil Nadu, India',
  languages: ['Tamil', 'English', 'Telugu', 'Hindi'],
};

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Journey', href: '#journey' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Programs', href: '#programs' },
  { label: 'Moments', href: '#moments' },
  { label: 'Credentials', href: '#credentials' },
];

export const highlights = [
  { title: 'Years of Industry Experience', sub: 'Banking, Financial Services & Training', counter: 25, suffix: '+' },
  { title: 'Former Associate Vice President', sub: 'Jana Small Finance Bank' },
  { title: 'Former Deputy Branch Manager', sub: 'ICICI Bank' },
  { title: 'Corporate Trainer & Leadership Facilitator', sub: 'Corporate & academic institutions' },
  { title: 'BFSI Domain Expert', sub: 'Retail banking, compliance, operations, risk' },
  { title: 'Leadership & Behavioural Skills Coach', sub: 'NLP Master Practitioner' },
];

// Factual counts derived from the PDFs (no invented metrics).
export const stats = [
  { value: 25, suffix: '+', label: 'Years of Experience' },
  { value: 10, suffix: '', label: 'Organizations Associated' },
  { value: 6, suffix: '', label: 'Industries Served' },
  { value: 4, suffix: '', label: 'Languages' },
];

export const about = {
  lead:
    'An accomplished Corporate Trainer and Banking Professional with over 25 years of experience across Banking, Financial Services, Leadership Development, Sales Capability Building and Organizational Learning.',
  body: [
    'Having served in senior leadership roles within reputed financial institutions, he combines deep business knowledge with experiential learning methodologies to deliver engaging, practical and business-focused learning interventions.',
    'His programs help organizations strengthen leadership capability, improve employee engagement, enhance customer experience and build high-performing teams.',
  ],
  domains: ['Banking', 'Financial Services', 'Leadership Development', 'Sales Capability Building', 'Organizational Learning'],
};

export interface JourneyStop {
  period: string;
  role: string;
  org: string;
  points: string[];
}

// Chronological, exact titles and dates from PDF 1.
export const journey: JourneyStop[] = [
  {
    period: 'Aug 2001 — May 2002',
    role: 'Account Assistant',
    org: 'Cosmo Granite Pvt. Ltd.',
    points: ['Began his professional career in accounts.'],
  },
  {
    period: 'Jun 2002 — Mar 2003',
    role: 'Front Desk Executive',
    org: 'Muthoot Group',
    points: ['First step into financial services, at the customer front desk.'],
  },
  {
    period: 'Apr 2003 — Jan 2004',
    role: 'Inbound Call Centre Executive',
    org: 'Mafoi Randstad',
    points: ['Customer communication and service in an inbound contact centre.'],
  },
  {
    period: 'Jan 2004 — Feb 2016',
    role: 'Deputy Branch Manager',
    org: 'ICICI Bank Ltd.',
    points: [
      'Retail branch banking: clearing, deposits, remittances, foreign exchange, cash and ATM operations.',
      'SPOC for all training sessions and key speaker on "Essentials of Compliance in Every Desk".',
      'Product training on asset segments for all branches in the cluster.',
    ],
  },
  {
    period: 'Mar 2016 — Jan 2021',
    role: 'Associate Vice President I',
    org: 'Jana Small Finance Bank Ltd.',
    points: [
      'Train the Trainer for BFSI Retail Banking (2016–2018), building retail branch banking capability across NBFC branches before RBI licensing.',
      'Two-Wheeler, Housing Loan and Group Loan training for all retail banking employees in the Salem region.',
      'UAT key tester: Lead Management System, RAMCO regulatory reporting, ATM on CBS/FIS and mobile banking.',
    ],
  },
  {
    period: 'Feb 2021 — Present',
    role: 'Financial Consultant & Freelance Trainer',
    org: 'Independent Practice',
    points: [
      'Course Mentor, Certificate Course in Innovation & Creativity, NFED (2023–24).',
      'Insurance training mentor for NSE Academy’s client DBS, Chennai and Pondicherry units.',
      'Banking & Finance Specialist trainer for schools and colleges under Naan Muthalvan.',
    ],
  },
];

export const expertise = [
  {
    no: '01',
    title: 'Leadership Development',
    tag: 'Building Leaders',
    description: 'Designing and delivering impactful leadership programs that build capable and confident leaders.',
    items: ['Leadership Excellence', 'First-Time Manager Development', 'Coaching & Mentoring', 'Decision Making', 'Performance Management'],
  },
  {
    no: '02',
    title: 'Team Effectiveness',
    tag: 'High-Performance Teams',
    description: 'Strengthening collaboration, engagement and culture so teams consistently perform together.',
    items: ['Team Building', 'Collaboration', 'Employee Engagement', 'Conflict Resolution', 'Workplace Culture'],
  },
  {
    no: '03',
    title: 'Behavioural Skills',
    tag: 'Personal Effectiveness',
    description: 'Practical behavioural programs that enhance communication, emotional intelligence and customer experience.',
    items: ['Communication Skills', 'Emotional Intelligence', 'Customer Service Excellence', 'Presentation Skills', 'Personal Effectiveness'],
  },
  {
    no: '04',
    title: 'BFSI Domain',
    tag: 'Subject Matter Expert',
    description: 'In-depth domain expertise in Retail Banking, Sales, Compliance, Operations and Risk Management.',
    items: ['Retail Banking', 'Sales & Service', 'Asset & Liability Products', 'KYC / AML', 'RBI Compliance', 'Branch Operations', 'Risk Management'],
  },
];

export const portfolio = [
  {
    title: 'Leadership Programs',
    badge: 'Leadership',
    items: ['Leadership Development', 'Managerial Effectiveness', 'Coaching Conversations', 'Team Building Workshops', 'Performance Coaching', 'Change Management'],
    span: 'lg:col-span-7',
  },
  {
    title: 'Behavioural Programs',
    badge: 'People Skills',
    items: ['Communication Skills', 'Emotional Intelligence', 'Customer Experience', 'Personal Effectiveness', 'Motivation', 'Time Management', 'Conflict Management'],
    span: 'lg:col-span-5',
  },
  {
    title: 'Sales & BFSI Programs',
    badge: 'Domain',
    items: ['Retail Banking', 'Sales Excellence', 'Customer Acquisition', 'Cross Selling', 'Banking Compliance', 'RBI Guidelines', 'KYC & AML', 'Risk Awareness'],
    span: 'lg:col-span-5',
  },
  {
    title: 'Experiential Learning',
    badge: 'Methodology',
    items: ['Activity Based Learning', 'Outbound Learning', 'Simulation Workshops', 'Gamified Learning', 'Train-the-Trainer', 'Facilitation Skills'],
    span: 'lg:col-span-7',
  },
  {
    title: 'Industries Served',
    badge: 'Sectors',
    items: ['Banking & Financial Services', 'NBFC', 'Manufacturing', 'Automobile', 'Education', 'Corporate Organizations'],
    span: 'lg:col-span-12',
  },
];

// "Training Conducted" — PDF 1
export const engagements = [
  { org: 'ICICI Bank Ltd.', detail: 'SPOC for all training sessions; key speaker on "Essentials of Compliance in Every Desk"' },
  { org: 'ICICI Bank Ltd.', detail: 'Product training on asset segments for all branches in the cluster' },
  { org: 'Jana Small Finance Bank', detail: 'Train the Trainer, BFSI Retail Banking (2016–2018), ahead of RBI licensing' },
  { org: 'Jana Small Finance Bank', detail: 'Two-Wheeler, Housing Loan & Group Loan programmes, Salem region' },
  { org: 'NFED', detail: 'Course Mentor, Certificate Course in Innovation & Creativity (2023–24)' },
  { org: 'NSE Academy', detail: 'Insurance training mentor for client DBS, Chennai & Pondicherry units' },
  { org: 'Naan Muthalvan', detail: 'Banking & Finance Specialist trainer for schools and colleges' },
];

export const gallery = [
  { src: '/images/gallery/classroom.webp', sm: '/images/gallery/classroom-sm.webp', w: 1600, h: 1200, alt: 'RP Saibabu with a large cohort of participants in a classroom training session', caption: 'Classroom cohort' },
  { src: '/images/gallery/activity.webp', sm: '/images/gallery/activity-sm.webp', w: 820, h: 615, alt: 'Participants engaged in an outdoor activity-based learning exercise led by RP Saibabu', caption: 'Activity-based learning' },
  { src: '/images/gallery/conversation.webp', sm: '/images/gallery/conversation-sm.webp', w: 922, h: 1229, alt: 'RP Saibabu in conversation with participants outdoors', caption: 'Facilitation in conversation' },
  { src: '/images/gallery/outdoor-group.webp', sm: '/images/gallery/outdoor-group-sm.webp', w: 984, h: 740, alt: 'Group photo of programme participants with RP Saibabu at an outdoor venue', caption: 'Outbound programme' },
];

export const organizations = [
  { name: 'ICICI Bank', logo: '/images/logos/icici.png' },
  { name: 'Jana Small Finance Bank', logo: '/images/logos/jana.png' },
  { name: 'Mahindra Home Finance', logo: '/images/logos/mahindra.png' },
  { name: 'DBS', logo: '/images/logos/dbs.png' },
  { name: 'NSE Academy', logo: '/images/logos/nse.png' },
  { name: 'NFED', logo: '/images/logos/nfed.png' },
  { name: 'SRM University', logo: '/images/logos/srm.png' },
  { name: 'University of Madras', logo: '/images/logos/madras.png' },
  { name: 'Honda', logo: '/images/logos/honda.png' },
  { name: 'Isuzu', logo: '/images/logos/isuzu.png' },
];

export const achievements = [
  { title: '25+ Years of Professional Experience', text: 'Extensive experience in Banking, Financial Services, Leadership Development, Sales and Training.' },
  { title: 'Leadership Development Specialist', text: 'Designing and delivering impactful leadership programs that build capable and confident leaders.' },
  { title: 'Corporate Learning Facilitator', text: 'Delivering engaging, activity-based and experiential learning interventions across organizations.' },
  { title: 'BFSI Subject Matter Expert', text: 'In-depth domain expertise in Retail Banking, Sales, Compliance, Operations and Risk Management.' },
  { title: 'Experiential Learning Practitioner', text: 'Using modern training methodologies like simulations, gamification and outbound learning.' },
  { title: 'Trusted Trainer', text: 'Preferred training partner for corporate and academic institutions.' },
];

export const credentials = ['NLP Master Practitioner', 'Experiential Learning Trainer', 'Game Oriented Active Learning Facilitator', 'NFED Certified Faculty'];

export const education = [
  { year: '2007', degree: 'Post Graduate Diploma in Business Administration', spec: 'Human Resource Management', school: 'Symbiosis University, Pune' },
  { year: '2005', degree: 'Master of Financial Management (M.F.M.)', spec: 'Loyola College Twinning Programme', school: 'Pondicherry University, Chennai' },
  { year: '2001', degree: 'Bachelor of Commerce (B.Com.)', spec: 'Commerce', school: 'University of Madras, Chennai' },
];

export const additionalCertifications = ['Post Graduate Diploma in Computer Applications', 'SAS Certificate — Introduction'];

export const philosophy =
  'Great learning is not about delivering content — it’s about creating experiences that inspire people to think differently, act confidently, and perform consistently.';

export const pillars = ['Engage Hearts', 'Equip Minds', 'Empower Actions', 'Achieve Excellence'];
