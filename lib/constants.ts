// lib/constants.ts

export const SITE = {
  name: 'Rise N Sky Immigration',
  tagline: 'Your Journey to Canada Starts Here',
  description: 'Rise N Sky Immigration -- Trusted Canadian immigration consultants with 15+ years of experience. We guide you through study visas, work permits, PR, sponsorship and more.',
  url: 'https://www.risenskyimmigration.com',
  phone1: '647-559-8840',
  phone2: '647-559-8875',
  whatsapp: '+16475002641',
  whatsappDisplay: '+1 647-500-2641',
  email: 'Info@risenskyimmigration.com',
  emailStudent: 'student@risenskyimmigration.com',
  hours: 'Mon-Fri  10:30 AM - 6:30 PM EST',
  address: {
    line1: '7001 Steeles Ave W #18',
    line2: 'Etobicoke, ON M9W 0A2',
    full: '7001 Steeles Ave W #18, Etobicoke, ON M9W 0A2',
  },
  india: {
    address: 'B-304 Stellar, Sindhu Bhavan Road, Ahmedabad, Gujarat 380054',
    phone: '+91 7990979334',
  },
  social: {
    facebook: 'https://facebook.com/risenskyimmigration',
    instagram: 'https://instagram.com/risenskyimmigration',
    linkedin: 'https://linkedin.com/company/risenskyimmigration',
    youtube: 'https://youtube.com/@risenskyimmigration',
  },
}

export const SERVICES = [
  { label: 'Study Visa', href: '/study-visa', icon: '🎓', description: 'Student permits & PGWP for aspiring students' },
  { label: 'Work Permit', href: '/work-permit', icon: '💼', description: 'Closed & open work permits for foreign workers' },
  { label: 'LMIA Employer Services', href: '/lmia', icon: '🏢', description: 'Labour Market Impact Assessment support' },
  { label: 'Permanent Residency', href: '/permanent-residency', icon: '🍁', description: 'Express Entry, PNP & family sponsorship' },
  { label: 'Visitor Visa', href: '/visitor-visa', icon: '✈️', description: 'Temporary Resident Visa applications' },
  { label: 'Spousal Sponsorship', href: '/spousal-sponsorship', icon: '❤️', description: 'Reunite with your partner in Canada' },
  { label: 'Citizenship', href: '/citizenship', icon: '🌟', description: 'Canadian citizenship application support' },
  { label: 'Super Visa', href: '/super-visa', icon: '👨‍👩‍👧', description: 'Long-stay visas for parents & grandparents' },
  { label: 'PGWP', href: '/pgwp', icon: '📜', description: 'Post-Graduate Work Permit guidance' },
  { label: 'Notary Services', href: '/notary-services', icon: '✍️', description: 'Document authentication & notarization' },
  { label: 'Refugee Services', href: '/refugee-services', icon: '🤝', description: 'Asylum & refugee protection claims' },
  { label: 'Removal Order & ARC', href: '/removal-order', icon: '⚖️', description: 'Authorization to Return to Canada' },
]

export const STATS = [
  { value: '15+', label: 'Years of Experience' },
  { value: '5,000+', label: 'Cases Processed' },
  { value: '95%', label: 'Client Satisfaction' },
  { value: '2', label: 'Global Offices' },
]

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  {
    label: 'Services',
    href: '/services',
    children: SERVICES,
  },
  { label: 'Immigration Process', href: '/immigration-process' },
  { label: 'Blog', href: '/blog' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
]

export const TESTIMONIALS = [
  {
    name: 'Gurpreet Singh',
    location: 'Punjab, India → Toronto, ON',
    visa: 'Study Visa',
    rating: 5,
    text: 'Rise N Sky made my dream of studying in Canada a reality. Their team guided me through every step -- from document preparation to visa approval. I got my study permit within the expected timeline. Highly recommended!',
  },
  {
    name: 'Maria Santos',
    location: 'Philippines → Mississauga, ON',
    visa: 'Work Permit',
    rating: 5,
    text: 'I had tried twice before with other consultants and failed. Rise N Sky identified the exact issues in my previous applications and helped me secure my work permit. Professional, honest, and truly caring.',
  },
  {
    name: 'Ravi & Priya Sharma',
    location: 'Gujarat, India → Brampton, ON',
    visa: 'Spousal Sponsorship',
    rating: 5,
    text: 'We were separated for 18 months waiting for our sponsorship to process. Rise N Sky expedited our case and kept us updated every step. We are now together in Canada. We cannot thank them enough.',
  },
  {
    name: 'Ahmed Hassan',
    location: 'Egypt → Ottawa, ON',
    visa: 'Permanent Residency',
    rating: 5,
    text: 'The Express Entry process seemed overwhelming, but Rise N Sky broke it down clearly. They optimized my CRS score profile and I received an ITA within 3 months. Now a permanent resident of Canada!',
  },
  {
    name: 'Li Wei',
    location: 'China → Vancouver, BC',
    visa: 'Visitor Visa',
    rating: 5,
    text: 'My visitor visa was initially refused. Rise N Sky reviewed my case, prepared a strong response with proper documentation and my visa was approved on the second attempt. Brilliant consultants.',
  },
  {
    name: 'Amandeep Kaur',
    location: 'Chandigarh, India → Calgary, AB',
    visa: 'PGWP',
    rating: 5,
    text: 'After graduating, I was stressed about my PGWP timeline. Rise N Sky took care of everything and I had my work permit before my study permit expired. Very professional and responsive team.',
  },
]

export const FAQS = [
  {
    q: 'How do I know if I am eligible for Canadian immigration?',
    a: 'Eligibility depends on your goals (work, study, PR, family). The best way is to book a Free Immigration Assessment with our team. We review your profile -- age, education, work experience, language scores -- and advise you on the best pathway.',
  },
  {
    q: 'How long does it take to get a Canadian study visa?',
    a: 'Study Permit processing times vary by country, typically 8–16 weeks. With the Student Direct Stream (SDS), eligible countries may see decisions in as little as 20 business days. We advise applying 3–4 months before your program start date.',
  },
  {
    q: 'What is Express Entry and how does it work?',
    a: 'Express Entry is Canada\'s flagship permanent residency system. It manages applications under three programs: Federal Skilled Worker, Canadian Experience Class, and Federal Skilled Trades. Candidates are ranked by a Comprehensive Ranking System (CRS) score and top-ranked candidates receive Invitations to Apply (ITAs).',
  },
  {
    q: 'Can I work in Canada while on a study permit?',
    a: 'Yes. Most study permit holders can work up to 20 hours per week off-campus during academic sessions, and full-time during scheduled breaks. After graduation, you may be eligible for a Post-Graduate Work Permit (PGWP).',
  },
  {
    q: 'My visa was refused. Can Rise N Sky help me?',
    a: 'Absolutely. Visa refusals are common but often addressable. Our team analyzes your refusal letter, identifies the root cause, prepares a stronger application, and in eligible cases, files a Judicial Review or reconsideration. Many of our most successful cases were initially refused elsewhere.',
  },
  {
    q: 'Do you offer services for employers needing foreign workers?',
    a: 'Yes. We provide complete LMIA (Labour Market Impact Assessment) services for Canadian employers seeking to hire foreign nationals. We manage the full process from job advertisement compliance to LMIA submission and follow-up.',
  },
  {
    q: 'What is a Super Visa and how is it different from a regular visitor visa?',
    a: 'A Super Visa allows parents and grandparents of Canadian citizens or PRs to stay in Canada for up to 5 years at a time (versus 6 months on a regular visitor visa). It is valid for 10 years and allows multiple entries.',
  },
  {
    q: 'Are your consultants regulated by IRCC?',
    a: 'Yes. Our immigration consultants are Regulated Canadian Immigration Consultants (RCICs) in good standing with the College of Immigration and Citizenship Consultants (CICC). You can verify our credentials through the CICC public register.',
  },
]

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Free Assessment',
    description: 'Submit your profile online or book a call. Our team reviews your eligibility across all Canadian immigration pathways.',
    icon: '📋',
  },
  {
    step: '02',
    title: 'Strategy Consultation',
    description: 'A dedicated consultant meets with you to discuss your best options, timelines, costs, and success factors.',
    icon: '🎯',
  },
  {
    step: '03',
    title: 'Document Preparation',
    description: 'We provide a detailed checklist, review every document, and ensure your application package is complete and compelling.',
    icon: '📁',
  },
  {
    step: '04',
    title: 'Application Submission',
    description: 'We file your application with IRCC on your behalf, tracking every detail and deadline with precision.',
    icon: '📤',
  },
  {
    step: '05',
    title: 'Follow-Up & Updates',
    description: 'We monitor your file status, respond to any IRCC requests, and keep you informed throughout the process.',
    icon: '🔔',
  },
  {
    step: '06',
    title: 'Approval & Arrival',
    description: 'Upon approval, we guide you through next steps -- port of entry, biometrics, and settlement in Canada.',
    icon: '🍁',
  },
]

export const BLOG_POSTS = [
  {
    slug: 'express-entry-2024-draws',
    title: 'Express Entry 2024: Everything You Need to Know About Recent Draws',
    excerpt: 'IRCC has resumed Express Entry draws across all categories. Here\'s what the latest CRS score cutoffs mean for your application.',
    date: '2024-05-15',
    category: 'Permanent Residency',
    readTime: '6 min read',
  },
  {
    slug: 'study-visa-changes-2024',
    title: 'Important Study Permit Policy Changes in 2024 -- What Students Must Know',
    excerpt: 'Canada has introduced new caps and requirements for international students. We break down what changed and what it means for your application.',
    date: '2024-05-08',
    category: 'Study Visa',
    readTime: '5 min read',
  },
  {
    slug: 'lmia-employer-guide',
    title: 'Complete LMIA Guide for Canadian Employers -- 2024 Edition',
    excerpt: 'Hiring foreign workers? This comprehensive guide walks through LMIA requirements, timelines, exemptions, and best practices.',
    date: '2024-04-22',
    category: 'LMIA',
    readTime: '8 min read',
  },
  {
    slug: 'super-visa-insurance-requirements',
    title: 'Super Visa Insurance Requirements: A Complete 2024 Overview',
    excerpt: 'Super Visa insurance minimums have changed. Here\'s what parents and grandparents need to know before applying.',
    date: '2024-04-10',
    category: 'Super Visa',
    readTime: '4 min read',
  },
  {
    slug: 'spouse-open-work-permit',
    title: 'Spousal Open Work Permit: Can Your Partner Work While Sponsored?',
    excerpt: 'Understanding when and how a sponsored spouse can work in Canada while their PR application is in process.',
    date: '2024-03-29',
    category: 'Spousal Sponsorship',
    readTime: '5 min read',
  },
  {
    slug: 'pgwp-3-year-rule',
    title: 'The 3-Year PGWP Rule: How to Qualify After Your Studies in Canada',
    excerpt: 'International graduates from eligible programs can now qualify for a 3-year PGWP. Here\'s what you need to know.',
    date: '2024-03-18',
    category: 'PGWP',
    readTime: '4 min read',
  },
]
