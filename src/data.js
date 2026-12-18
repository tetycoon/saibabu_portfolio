/* ════════════════════════════════════════════════════════════
   All site content. Sources:
   [P1] Saibabu BFSI profile.pdf   [P2] RP Sai Soft Skill.pdf
   P2 is the primary source for the current professional identity.
   Colours & fonts: top of src/styles/global.css
   ════════════════════════════════════════════════════════════ */

export const profile = {
  name: 'Saibabu',
  full: 'RP Saibabu',
  title: 'Corporate Trainer | Leadership Coach | BFSI Learning Consultant', // [P2]
  headline: ['Empowering People.', 'Building High-Performance Teams.', 'Driving Business Excellence.'], // [P2 p1]
  phone: '+91 99400 62420', // [P1][P2]
  phoneHref: 'tel:+919940062420',
  email: 'rpsaibabu@gmail.com', // [P1][P2]
  linkedin: 'https://www.linkedin.com/in/rpsaibabu117585', // [P2 p4]
  languages: ['Tamil', 'English', 'Telugu', 'Hindi'], // [P1][P2]
  avatar: 'img/faces/avatar.webp',
}

// [P2 p4] "Engage Hearts · Equip Minds · Empower Actions · Achieve Excellence"
export const pillars = ['Engage Hearts', 'Equip Minds', 'Empower Actions', 'Achieve Excellence']

export const heroCounts = [
  { value: '25+', label: 'years in the industry' }, // [P2]
  { value: '10', label: 'organisations associated' }, // [P2 p3]
  { value: '4', label: 'languages' }, // [P1][P2]
]

export const about = {
  // real photographs from the PDFs, one role per photo [P2 p1–2]
  photos: [
    { src: 'img/photos/portrait-trainer.webp', role: 'Corporate Trainer', alt: 'RP Saibabu with a headset microphone' },
    { src: 'img/photos/conversation.webp', role: 'Leadership Coach', alt: 'RP Saibabu in conversation with a group of participants' },
    { src: 'img/photos/portrait-formal.webp', role: 'BFSI Learning Consultant', alt: 'RP Saibabu in a dark suit' },
    { src: 'img/photos/moment-outbound.webp', role: 'Behavioural Skills Coach', alt: 'RP Saibabu facilitating an outdoor activity' },
  ],
  // [P2 p2] "About me"
  paragraphs: [
    'An accomplished Corporate Trainer and Banking Professional with over 25 years of experience across Banking, Financial Services, Leadership Development, Sales Capability Building and Organizational Learning.',
    'Having served in senior leadership roles within reputed financial institutions, I combine deep business knowledge with experiential learning methodologies to deliver engaging, practical and business-focused learning interventions.',
    'My training programs help organizations strengthen leadership capability, improve employee engagement, enhance customer experience and build high-performing teams.',
  ],
  areas: ['Banking & Financial Services', 'Leadership Development', 'Sales Capability Building', 'Organizational Learning'],
  // [P2 p4] "Training philosophy"
  philosophy: 'Great learning is not about delivering content. It’s about creating experiences that inspire people to think differently, act confidently, and perform consistently.',
}

/* Professional highlights [P2 p1] with dates from [P1 p2].
   value rolls like an odometer; leave value empty for an icon card. */
export const highlights = [
  { value: '25', suffix: '+', label: 'Years of Industry Experience', note: 'Banking, financial services, leadership development, sales and training' },
  { value: '12', suffix: ' yrs', label: 'Former Deputy Branch Manager', note: 'ICICI Bank · Jan 2004 – Feb 2016' },
  { value: '4', suffix: '+ yrs', label: 'Former Associate Vice President I', note: 'Jana Small Finance Bank · Mar 2016 – Jan 2021' },
  { value: '2021', suffix: '', label: 'Corporate Trainer & Leadership Facilitator', note: 'Financial Consultant and Freelance Trainer since Feb 2021' },
  { icon: 'bank', label: 'BFSI Domain Expert', note: 'Retail banking, compliance, operations and risk' },
  { icon: 'star', label: 'Leadership & Behavioural Skills Coach', note: 'Leaders, first-time managers and teams' },
]

/* Career history [P1 p2]. `art` = illustrated polaroid (no real photo exists for that period);
   `photo` = a real photograph. Newest first, like the reference. */
export const journey = [
  {
    years: '2021 – today', title: 'Financial Consultant & Freelance Trainer', org: 'Independent practice',
    text: 'Corporate trainer, leadership coach and BFSI learning consultant. Course Mentor for NFED’s Certificate Course of Innovation and Creativity (2023–24), insurance training mentor for NSE Academy’s client DBS (Chennai and Pondicherry), and Banking & Finance specialist trainer for schools and colleges under Naan Muthalvan.',
    photo: 'img/photos/moment-classroom.webp', note: 'in the training room',
  },
  {
    years: '2016 – 2021', title: 'Associate Vice President I', org: 'Jana Small Finance Bank Ltd.',
    text: 'Train-the-Trainer for BFSI retail banking (2016–2018), taking retail branch banking know-how across the NBFC branches before the RBI licence. Ran two-wheeler, housing and group loan training for all retail banking employees in the Salem region, and was a key UAT tester for the Lead Management System, RAMCO regulatory reporting, ATM roll-out and mobile banking.',
    art: 'growth', note: 'small finance bank',
  },
  {
    years: '2004 – 2016', title: 'Deputy Branch Manager', org: 'ICICI Bank Ltd.',
    text: 'Retail branch banking: clearing, deposits, remittances, foreign exchange, cash and KYC/AML compliance on Finacle 10. SPOC for all training sessions, key speaker on “Essentials of Compliance in Every Desk”, and product trainer on asset segments for every branch in the cluster.',
    art: 'bank', note: '12 years of branch banking',
  },
  {
    years: '2003 – 2004', title: 'Inbound Call Centre Executive', org: 'Mafoi Randstad',
    text: 'Apr 2003 – Jan 2004.', art: 'headset', note: 'the customer’s voice',
  },
  {
    years: '2002 – 2003', title: 'Front Desk Executive', org: 'Muthoot Group',
    text: 'Jun 2002 – Mar 2003.', art: 'desk', note: 'first steps into finance',
  },
  {
    years: '2001 – 2002', title: 'Account Assistant', org: 'Cosmo Granite Pvt. Ltd.',
    text: 'Aug 2001 – May 2002.', art: 'ledger', note: 'where it all started',
  },
]

// Core expertise [P2 p2]. group = sticker colour.
export const expertise = [
  { group: 'Leadership Development', tone: 'navy', items: ['Leadership Excellence', 'First-Time Manager Development', 'Coaching & Mentoring', 'Decision Making', 'Performance Management'] },
  { group: 'Team Effectiveness', tone: 'coral', items: ['Team Building', 'Collaboration', 'Employee Engagement', 'Conflict Resolution', 'Workplace Culture'] },
  { group: 'Behavioural Skills', tone: 'blue', items: ['Communication Skills', 'Emotional Intelligence', 'Customer Service Excellence', 'Presentation Skills', 'Personal Effectiveness'] },
  { group: 'BFSI Domain', tone: 'white', items: ['Retail Banking', 'Sales & Service', 'KYC / AML', 'RBI Compliance', 'Branch Operations', 'Risk Management'] },
]

// Training portfolio [P2 p3]
export const portfolio = [
  { title: 'Leadership Programs', icon: 'people', color: '#DCE8FA', items: ['Leadership Development', 'Managerial Effectiveness', 'Coaching Conversations', 'Team Building Workshops', 'Performance Coaching', 'Change Management'] },
  { title: 'Behavioural Programs', icon: 'mind', color: '#FBE3D6', items: ['Communication Skills', 'Emotional Intelligence', 'Customer Experience', 'Personal Effectiveness', 'Motivation', 'Time Management', 'Conflict Management'] },
  { title: 'Sales & BFSI Programs', icon: 'bank', color: '#E7EEF9', items: ['Retail Banking', 'Sales Excellence', 'Customer Acquisition', 'Cross Selling', 'Banking Compliance', 'RBI Guidelines', 'KYC & AML', 'Risk Awareness'] },
  { title: 'Experiential Learning', icon: 'spark', color: '#FDEBDD', items: ['Activity Based Learning', 'Outbound Learning', 'Simulation Workshops', 'Gamified Learning', 'Train-the-Trainer', 'Facilitation Skills'] },
  { title: 'Industries Served', icon: 'factory', color: '#EEF2F7', items: ['Banking & Financial Services', 'NBFC', 'Manufacturing', 'Automobile', 'Education', 'Corporate Organizations'] },
]

// Training moments [P2 p3 + p2]. Captions describe only what the photo shows.
export const moments = [
  { src: 'img/photos/moment-classroom.webp', caption: 'Classroom programme', note: 'a full house!', shape: 'land' },
  { src: 'img/photos/moment-outbound.webp', caption: 'Outbound, activity-based learning', note: 'learning by doing', shape: 'land' },
  { src: 'img/photos/conversation.webp', caption: 'Conversations after a session', note: 'the best questions come after', shape: 'tall' },
  { src: 'img/photos/moment-group.webp', caption: 'Group photo with participants', note: 'thumbs up, team!', shape: 'land' },
]

// Organisations associated [P2 p3]. Logos are cut from the strip in the PDF.
export const organisations = [
  { name: 'ICICI Bank', logo: 'img/logos/icici.webp' },
  { name: 'Jana Small Finance Bank', logo: 'img/logos/jana.webp' },
  { name: 'Mahindra Home Finance', logo: 'img/logos/mahindra.webp' },
  { name: 'DBS', logo: 'img/logos/dbs.webp' },
  { name: 'NSE Academy', logo: 'img/logos/nse.webp' },
  { name: 'NFED', logo: 'img/logos/nfed.webp' },
  { name: 'SRM University', logo: 'img/logos/srm.webp' },
  { name: 'University of Madras', logo: 'img/logos/madras.webp' },
  { name: 'Honda', logo: 'img/logos/honda.webp' },
  { name: 'Isuzu', logo: 'img/logos/isuzu.webp' },
]

// Key achievements [P2 p4]
export const achievements = [
  { title: '25+ Years of Professional Experience', text: 'Extensive experience in Banking, Financial Services, Leadership Development, Sales and Training.' },
  { title: 'Leadership Development Specialist', text: 'Designing and delivering impactful leadership programs that build capable and confident leaders.' },
  { title: 'Corporate Learning Facilitator', text: 'Delivering engaging, activity-based and experiential learning interventions across organizations.' },
  { title: 'BFSI Subject Matter Expert', text: 'In-depth domain expertise in Retail Banking, Sales, Compliance, Operations and Risk Management.' },
  { title: 'Experiential Learning Practitioner', text: 'Using modern training methodologies like simulations, gamification and outbound learning.' },
  { title: 'Trusted Trainer', text: 'Preferred training partner for corporate and academic institutions.' },
]

// Certificate wall: [title, issuer / type, source]
export const credentials = [
  ['NLP Master Practitioner', 'Neuro-Linguistic Programming', 'P2'],
  ['Experiential Learning Trainer', 'Professional credential', 'P2'],
  ['Game Oriented Active Learning Facilitator', 'Professional credential', 'P2'],
  ['NFED Certified Faculty', 'National Foundation for Entrepreneurship Development', 'P2'],
  ['Post Graduate Diploma in Computer Applications', 'Certification', 'P1'],
  ['SAS Certificate on Introduction', 'Certification', 'P1'],
]

// By the numbers (all counted from the PDFs)
export const numbers = [
  { value: 25, suffix: '+', label: 'Years', note: 'of industry experience' },
  { value: 10, suffix: '', label: 'Organisations', note: 'associated with' },
  { value: portfolio.slice(0, 4).reduce((n, p) => n + p.items.length, 0), suffix: '', label: 'Programmes', note: 'in the training portfolio' },
  { value: portfolio[4].items.length, suffix: '', label: 'Industries', note: 'served' },
]

// Education [P1 p1] + [P2 p4]
export const education = [
  { year: '2007', degree: 'Post Graduate Diploma in Business Administration', spec: 'Human Resource Management', school: 'Symbiosis University, Pune', short: 'PGDBA' },
  { year: '2005', degree: 'Master of Financial Management', spec: 'M.F.M.', school: 'Loyola College (twinning programme), Pondicherry University, Chennai', short: 'MFM' },
  { year: '2001', degree: 'Bachelor of Commerce', spec: 'B.Com.', school: 'Madras University, Chennai', short: 'B.Com' },
]

export const heroSticker = { lg: 'img/stickers/hero-lg.webp', sm: 'img/stickers/hero-sm.webp' }
export const contactSticker = 'img/stickers/contact.webp'
