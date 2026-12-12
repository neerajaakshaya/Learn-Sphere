import { CertificateRecord, Course, FaqItem } from '../types';

export const HERO_IMAGE_URL =
  '/src/assets/images/learnsphere_hero_learning_1797053183538.jpg';

export const COURSES: Course[] = [
  {
    id: 'fullstack-architecture',
    title: 'Full-Stack Web Systems & TypeScript Architecture',
    category: 'Software Engineering',
    level: 'Intermediate',
    instructor: 'Marcus Vance',
    instructorRole: 'Principal Systems Architect',
    durationWeeks: 8,
    hoursTotal: 42,
    rating: 4.9,
    enrolledCount: 6420,
    price: '$189',
    imageUrl: '/src/assets/images/course_fullstack_engineering_1797053181337.jpg',
    accentTone: 'primary',
    summary:
      'Design resilient REST and event-driven APIs, type-safe React frontends, and automated deployment pipelines from first principles.',
    modules: [
      { title: 'Type-Safe Domain Modeling & Contracts', duration: '4h 30m', lessons: 6 },
      { title: 'Frontend State & Accessible UI Systems', duration: '6h 15m', lessons: 8 },
      { title: 'Database Schemas, Caching & Auth Flows', duration: '7h 00m', lessons: 9 },
      { title: 'Observability & Production Rollouts', duration: '5h 20m', lessons: 7 },
    ],
  },
  {
    id: 'product-design-systems',
    title: 'Product Interface Design & Typographic Systems',
    category: 'Product Design',
    level: 'Beginner',
    instructor: 'Elena Rostova',
    instructorRole: 'Staff Design Lead',
    durationWeeks: 6,
    hoursTotal: 32,
    rating: 4.9,
    enrolledCount: 5180,
    price: '$149',
    imageUrl: '/src/assets/images/course_product_design_1797053183425.jpg',
    accentTone: 'secondary',
    summary:
      'Build scalable component libraries, deliberate typographic scales, and accessible color palettes backed by real usability testing.',
    modules: [
      { title: 'Spatial Rhythm, Grids & Visual Hierarchy', duration: '5h 10m', lessons: 7 },
      { title: 'Design Tokens & Multi-Theme Contrast', duration: '4h 45m', lessons: 6 },
      { title: 'Interactive Prototyping & Motion Specs', duration: '6h 00m', lessons: 8 },
    ],
  },
  {
    id: 'data-strategy-analytics',
    title: 'Applied Data Analytics & Decision Modeling',
    category: 'Data & Strategy',
    level: 'Intermediate',
    instructor: 'Dr. Priya Nair',
    instructorRole: 'Director of Applied Analytics',
    durationWeeks: 7,
    hoursTotal: 36,
    rating: 4.8,
    enrolledCount: 4390,
    price: '$169',
    imageUrl: '/src/assets/images/course_data_strategy_1797053182718.jpg',
    accentTone: 'primary',
    summary:
      'Translate raw operational datasets into clear cohort analyses, causal experiments, and executive decision frameworks.',
    modules: [
      { title: 'SQL Cohort & Funnel Instrumentation', duration: '5h 40m', lessons: 8 },
      { title: 'Experiment Design & Hypothesis Testing', duration: '6h 30m', lessons: 7 },
      { title: 'Forecasting & Executive Storytelling', duration: '4h 50m', lessons: 6 },
    ],
  },
  {
    id: 'cloud-infrastructure',
    title: 'Distributed Cloud Infrastructure & Reliability',
    category: 'Cloud Systems',
    level: 'Advanced',
    instructor: 'David Okafor',
    instructorRole: 'Distinguished Cloud Engineer',
    durationWeeks: 10,
    hoursTotal: 54,
    rating: 4.9,
    enrolledCount: 3120,
    price: '$219',
    accentTone: 'secondary',
    summary:
      'Master multi-region service topologies, container orchestration, zero-downtime migrations, and incident response.',
    modules: [
      { title: 'Container Networking & Service Mesh', duration: '8h 15m', lessons: 10 },
      { title: 'Distributed Consensus & Fault Tolerance', duration: '7h 45m', lessons: 9 },
      { title: 'SLO Design & Automated Chaos Drills', duration: '6h 20m', lessons: 8 },
    ],
  },
  {
    id: 'accessibility-engineering',
    title: 'WCAG Accessibility & Inclusive Web Engineering',
    category: 'Software Engineering',
    level: 'Beginner',
    instructor: 'Hannah Lindqvist',
    instructorRole: 'Accessibility Engineering Lead',
    durationWeeks: 4,
    hoursTotal: 20,
    rating: 5.0,
    enrolledCount: 2890,
    price: 'Free',
    accentTone: 'primary',
    summary:
      'Audit keyboard navigation, ARIA semantics, focus management, and screen-reader workflows across production applications.',
    modules: [
      { title: 'Semantic Landmarks & Keyboard Traps', duration: '4h 00m', lessons: 5 },
      { title: 'Color Contrast, Motion & Assistive Tech', duration: '4h 20m', lessons: 6 },
      { title: 'Automated & Manual Audit Checklists', duration: '3h 40m', lessons: 5 },
    ],
  },
  {
    id: 'product-strategy-ops',
    title: 'Product Strategy & Cross-Functional Roadmaps',
    category: 'Data & Strategy',
    level: 'Intermediate',
    instructor: 'Samuel Chen',
    instructorRole: 'VP of Product',
    durationWeeks: 5,
    hoursTotal: 26,
    rating: 4.8,
    enrolledCount: 3740,
    price: '$139',
    accentTone: 'secondary',
    summary:
      'Align customer discovery, pricing models, and engineering capacity into measurable quarterly execution plans.',
    modules: [
      { title: 'Discovery Interviews & Opportunity Trees', duration: '5h 00m', lessons: 6 },
      { title: 'Outcome Metrics & Prioritization Tradeoffs', duration: '4h 30m', lessons: 5 },
      { title: 'Stakeholder Alignment & Launch Reviews', duration: '4h 15m', lessons: 5 },
    ],
  },
];

export const CONTACT_FAQS: FaqItem[] = [
  {
    id: 'lifetime-access',
    question: 'Do I get lifetime access after enrolling in a course?',
    answer:
      'Yes. Every paid and free course includes full lifetime access to all video lessons, downloadable PDFs, code repositories, and future curriculum updates.',
  },
  {
    id: 'employer-certificates',
    question: 'Are LearnSphere certificates recognized by employers?',
    answer:
      'Every completion certificate carries a unique verification ID that employers can validate directly on our Certificate Verification page.',
  },
  {
    id: 'refund-policy',
    question: 'What is your refund policy?',
    answer:
      "We offer a 30-day no-questions-asked refund on all individual course purchases if the course isn't the right fit for your goals.",
  },
];

export const CERTIFICATES: CertificateRecord[] = [
  {
    id: 'LS-2026-8492',
    holderName: 'Alex Rivera',
    courseTitle: 'Full-Stack Web Systems & TypeScript Architecture',
    issuedDate: 'February 18, 2026',
    instructor: 'Marcus Vance',
    hoursCompleted: 42,
    status: 'Verified',
  },
  {
    id: 'LS-2026-3107',
    holderName: 'Maya Lin',
    courseTitle: 'Product Interface Design & Typographic Systems',
    issuedDate: 'January 29, 2026',
    instructor: 'Elena Rostova',
    hoursCompleted: 32,
    status: 'Verified',
  },
  {
    id: 'LS-2025-9941',
    holderName: 'Jordan Brooks',
    courseTitle: 'Applied Data Analytics & Decision Modeling',
    issuedDate: 'November 14, 2025',
    instructor: 'Dr. Priya Nair',
    hoursCompleted: 36,
    status: 'Verified',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Clara Morales',
    role: 'Senior Frontend Engineer',
    organization: 'Northstar Financial',
    quote:
      'Before taking the TypeScript Architecture track, our UI team struggled with inconsistent state boundaries. Six weeks after applying the course patterns, our regression rate dropped by 40% across two product lines.',
  },
  {
    name: 'Tariq Al-Mansoor',
    role: 'Product Design Manager',
    organization: 'Kestrel Health',
    quote:
      'The Typographic Systems studio critiques gave me a repeatable framework for multi-brand tokens. We shipped our accessible component library ahead of schedule with full engineering adoption.',
  },
  {
    name: 'Sophie Laurent',
    role: 'Analytics Lead',
    organization: 'Verve Logistics',
    quote:
      'LearnSphere courses skip surface-level theory and focus on real project reviews. Every SQL cohort template from the Data Modeling course is still running in our weekly reporting.',
  },
];
