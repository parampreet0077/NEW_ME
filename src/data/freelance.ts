export const FREELANCE_AVAILABILITY = {
  available: true,
  label: 'Available for selected projects',
} as const;

export type ServiceSlug =
  | 'web-development'
  | 'ai-automation'
  | 'security-focused-development';

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface FreelanceService {
  slug: ServiceSlug;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  capabilities: string[];
  businessProblems: { title: string; detail: string }[];
  whatICanBuild: string[];
  deliverables: string[];
  approach: { step: string; title: string; detail: string }[];
  relatedProjectSlugs: string[];
  faqs: ServiceFAQ[];
}

export const FREELANCE_SERVICES: readonly FreelanceService[] = [
  {
    slug: 'web-development',
    number: '01',
    title: 'Web Development',
    shortTitle: 'Web Development',
    tagline: 'Modern digital experiences and custom web solutions built around your business.',
    description:
      'Building modern digital experiences and custom web solutions designed around your business needs.',
    capabilities: [
      'Business websites',
      'Responsive websites',
      'Custom web applications',
      'Admin dashboards',
      'E-commerce experiences',
      'Backend development',
      'API integrations',
      'Database-driven applications',
      'Website improvements and enhancements',
    ],
    businessProblems: [
      {
        title: 'Outdated or unclear online presence',
        detail:
          'Visitors struggle to understand what your business offers or how to reach you on desktop and mobile.',
      },
      {
        title: 'Manual, disconnected workflows',
        detail:
          'Spreadsheets and scattered tools slow down daily operations when a focused web application could centralize them.',
      },
      {
        title: 'Slow or rigid existing websites',
        detail:
          'Existing sites that are difficult to update, unresponsive on mobile, or lacking needed integrations.',
      },
    ],
    whatICanBuild: [
      'Company and service websites with clear positioning',
      'Custom web applications and internal dashboards',
      'E-commerce storefronts and product catalogs',
      'REST APIs and database-backed platforms',
      'Responsive redesigns and performance improvements',
    ],
    deliverables: [
      'Responsive frontend tailored to desktop, tablet, and mobile',
      'Required application pages and structured navigation',
      'Backend functionality and REST API endpoints (when scoped)',
      'Database integration with MongoDB or SQLite/PostgreSQL (when scoped)',
      'Agreed deployment and handover documentation',
    ],
    approach: [
      {
        step: '01',
        title: 'Understand the goal',
        detail: 'Clarify what your visitors or team need to accomplish before writing code.',
      },
      {
        step: '02',
        title: 'Structure & interface',
        detail: 'Design clean, readable layouts with Next.js and React that feel effortless to use.',
      },
      {
        step: '03',
        title: 'Backend & integration',
        detail: 'Connect Node.js, Express.js, and databases reliably to power real workflows.',
      },
    ],
    relatedProjectSlugs: [
      'sd-engineering',
      'momi-repairing-works',
      'billable-hours',
      'archlld-studio',
      'flowtask-studio',
    ],
    faqs: [
      {
        question: 'Can you improve or rebuild my existing website?',
        answer:
          'Yes. I can work with your existing site to improve responsiveness, structure, and performance, or rebuild it cleanly depending on what makes the most sense for your goals.',
      },
      {
        question: 'Are backend and database features included?',
        answer:
          'Backend APIs and database integrations are included whenever your project requires them, based on the agreed scope.',
      },
    ],
  },
  {
    slug: 'ai-automation',
    number: '02',
    title: 'AI & Workflow Automation',
    shortTitle: 'AI & Automation',
    tagline: 'Intelligent integrations and practical automation for everyday business processes.',
    description:
      'Making everyday business processes smarter through intelligent integrations and practical automation.',
    capabilities: [
      'n8n workflow automation',
      'AI-powered workflows',
      'API integrations',
      'Webhook automation',
      'Data processing workflows',
      'Repetitive task automation',
      'Automated information pipelines',
      'Custom automation solutions',
    ],
    businessProblems: [
      {
        title: 'Repetitive manual data entry',
        detail:
          'Teams spending hours copying information between forms, emails, spreadsheets, and internal tools.',
      },
      {
        title: 'Disconnected software tools',
        detail:
          'Platforms that do not talk to each other, creating delays and missed follow-ups.',
      },
      {
        title: 'Unstructured information overload',
        detail:
          'Incoming inquiries, documents, or research data that need summarizing, routing, or classification.',
      },
    ],
    whatICanBuild: [
      'n8n multi-step workflow automations',
      'OpenAI and LLM-assisted text processing pipelines',
      'Webhook listeners and automated API bridges',
      'Python data processing and reporting scripts',
      'Automated notification and routing systems',
    ],
    deliverables: [
      'Configured n8n or Python automation workflows',
      'API and webhook integrations between your tools',
      'LLM prompt and structured output handling (when scoped)',
      'Error handling and basic logging setup',
      'Handover walkthrough so your team can operate it',
    ],
    approach: [
      {
        step: '01',
        title: 'Map the manual process',
        detail: 'Identify where time is lost and which steps are rules-based vs. AI-assisted.',
      },
      {
        step: '02',
        title: 'Build reliable pipelines',
        detail: 'Connect APIs, webhooks, n8n, or Python scripts with clear data validation.',
      },
      {
        step: '03',
        title: 'Test edge cases',
        detail: 'Verify that workflows handle unexpected inputs gracefully before handover.',
      },
    ],
    relatedProjectSlugs: ['osint-investigation', 'archlld-studio', 'phishing-email-detection-system'],
    faqs: [
      {
        question: 'Do I need to know how to code to use the automation?',
        answer:
          'No. Workflows are configured to run automatically in the background or through simple triggers, with clear handover notes.',
      },
      {
        question: 'Can you connect AI models to our existing tools?',
        answer:
          'Yes, using OpenAI/LLM APIs, webhooks, and n8n, I can integrate AI processing into your existing forms, databases, or messaging workflows.',
      },
    ],
  },
  {
    slug: 'security-focused-development',
    number: '03',
    title: 'Security-Focused Development',
    shortTitle: 'Security-Focused Dev',
    tagline: 'Applications built with attention to authentication and practical application security.',
    description:
      'Building applications with attention to authentication, secure implementation, and practical application security.',
    capabilities: [
      'Secure authentication implementation',
      'Login and registration systems',
      'Application security improvements',
      'Security-conscious backend development',
      'Security feature integration',
      'Basic security review of applications',
    ],
    businessProblems: [
      {
        title: 'Weak or improvised login flows',
        detail:
          'Applications relying on basic password checks without proper hashing, token rotation, or rate limiting.',
      },
      {
        title: 'Unvalidated inputs and exposed endpoints',
        detail:
          'APIs and forms that lack strict server-side validation, leaving applications vulnerable to common misuse.',
      },
      {
        title: 'Need for practical security hygiene',
        detail:
          'Growing web applications that need structured authentication, session handling, and a practical security review.',
      },
    ],
    whatICanBuild: [
      'Registration and login systems with strong password hashing',
      'Two-factor authentication (TOTP) flows',
      'JWT and rotating refresh token session management',
      'Rate limiting, input validation, and security headers',
      'Practical application security reviews and hardening',
    ],
    deliverables: [
      'Authentication and session-management implementation',
      'Server-side input validation and rate-limiting rules',
      'Security-conscious backend API structure',
      'Summary of implemented protections and review findings (when scoped)',
    ],
    approach: [
      {
        step: '01',
        title: 'Review the threat surface',
        detail: 'Examine authentication, data flow, and user input boundaries.',
      },
      {
        step: '02',
        title: 'Implement proven patterns',
        detail: 'Apply standard hashing, validation, and session controls without reinventing cryptography.',
      },
      {
        step: '03',
        title: 'Verify behavior',
        detail: 'Test edge cases such as invalid tokens, repeated attempts, and malformed payloads.',
      },
    ],
    relatedProjectSlugs: ['secure-login-system', 'shieldlock', 'browser-tracker', 'phishguard'],
    faqs: [
      {
        question: 'Do you offer certified penetration testing or compliance audits?',
        answer:
          'No. I focus on security-conscious application development, secure authentication implementation, and practical application-level security reviews.',
      },
      {
        question: 'Can you add two-factor authentication to an existing app?',
        answer:
          'Yes, depending on your current backend architecture, TOTP-based 2FA and improved session handling can be integrated.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): FreelanceService | undefined {
  return FREELANCE_SERVICES.find((s) => s.slug === slug);
}

export const BUSINESS_USE_CASES = [
  {
    number: '01',
    title: 'Business Website',
    description:
      'Give your business a clear, credible online presence that helps visitors understand your services and reach out.',
  },
  {
    number: '02',
    title: 'E-Commerce Experience',
    description:
      'Create a digital storefront with structured product presentation and commerce functionality tailored to your catalog.',
  },
  {
    number: '03',
    title: 'Custom Web Application',
    description:
      'Turn manual business workflows into organized, database-backed web systems built around how your team works.',
  },
  {
    number: '04',
    title: 'Automation Workflow',
    description:
      'Reduce repetitive work by connecting tools, APIs, webhooks, and intelligent AI processing.',
  },
  {
    number: '05',
    title: 'Secure Login System',
    description:
      'Implement reliable authentication, password hashing, and practical security controls in your web application.',
  },
  {
    number: '06',
    title: 'Business Dashboard',
    description:
      'Present important operational information in a clean, organized interface for faster decision-making.',
  },
] as const;

export const PROCESS_STAGES = [
  {
    number: '01',
    title: 'Discovery',
    summary: 'Understand the business, project requirements, goals, and existing problems.',
    whatHappens:
      'We review your goals, target audience, current bottlenecks, and any existing website or tools you use.',
    infoNeeded:
      'Your project brief, reference links, and a clear picture of the problem you want to solve.',
    whatToExpect:
      'Direct questions to clarify edge cases and ensure we are solving the right problem.',
    whatHappensNext:
      'Moving into Planning & Scope with a shared understanding of priorities.',
  },
  {
    number: '02',
    title: 'Planning & Scope',
    summary: 'Define the project scope, features, expected deliverables, and implementation approach.',
    whatHappens:
      'Requirements are organized into clear deliverables, technical structure, and an estimated timeline.',
    infoNeeded:
      'Confirmation on must-have features, content availability, and preferred launch window.',
    whatToExpect:
      'A transparent scope outline so expectations are aligned before development begins.',
    whatHappensNext:
      'Kickoff of Design & Development once scope and terms are agreed.',
  },
  {
    number: '03',
    title: 'Design & Development',
    summary: 'Create the structure and implement the required solution.',
    whatHappens:
      'The interface, backend logic, integrations, or automation workflows are built iteratively.',
    infoNeeded:
      'Feedback at key milestones and any brand assets or API credentials required.',
    whatToExpect:
      'Clean, maintainable code and regular progress updates without unnecessary jargon.',
    whatHappensNext:
      'Transition into Testing & Refinement.',
  },
  {
    number: '04',
    title: 'Testing & Refinement',
    summary: 'Check functionality, responsiveness, usability, and implementation quality.',
    whatHappens:
      'Cross-device testing across desktop, tablet, and mobile, plus validation of forms, APIs, and edge cases.',
    infoNeeded:
      'Your review of the staging preview and any final content adjustments.',
    whatToExpect:
      'Careful polish to ensure the experience feels cohesive and reliable.',
    whatHappensNext:
      'Final sign-off for Delivery & Handover.',
  },
  {
    number: '05',
    title: 'Delivery & Handover',
    summary: 'Prepare deployment and handover according to the agreed scope.',
    whatHappens:
      'Deployment to your hosting environment, repository handover, and essential usage notes.',
    infoNeeded:
      'Target hosting or domain access details (if deployment is part of the agreed scope).',
    whatToExpect:
      'A clean, documented handover so you have full clarity on how your solution runs.',
    whatHappensNext:
      'Optional ongoing support or future enhancements as your business grows.',
  },
] as const;

export const WHY_WORK_WITH_ME = [
  {
    number: '01',
    title: 'Direct Communication',
    description: 'Clear, direct communication throughout the project without layers of middlemen.',
  },
  {
    number: '02',
    title: 'Practical Problem Solving',
    description: 'Focus on solving actual business problems rather than over-engineering.',
  },
  {
    number: '03',
    title: 'Thoughtful Development',
    description: 'Attention to usability, clean structure, security hygiene, and maintainability.',
  },
  {
    number: '04',
    title: 'Clear Project Scope',
    description: 'Expectations, deliverables, and timelines are defined clearly before implementation.',
  },
] as const;

export const FREELANCE_FAQS: readonly ServiceFAQ[] = [
  {
    question: 'How do I start a project?',
    answer:
      'You can start by filling out the project inquiry form on the Start a Project page. Share your goals, timeline, and any reference links, and I will review your inquiry and follow up.',
  },
  {
    question: 'Do you work with existing websites and applications?',
    answer:
      'Yes. Depending on the codebase and your goals, I can improve, redesign, or add new features and integrations to an existing website or application.',
  },
  {
    question: 'Can you build a completely custom solution?',
    answer:
      'Yes. Custom web applications, dashboards, and automation workflows are built around your specific requirements and agreed scope.',
  },
  {
    question: 'How is project pricing decided?',
    answer:
      'Pricing depends on project complexity, required features, integrations, and timeline. After reviewing your requirements, we agree on a clear scope and estimate before starting.',
  },
  {
    question: 'How long does a project take?',
    answer:
      'Timelines depend on the scope of work. Smaller websites or focused automations may take a few weeks, while larger custom applications take longer. A realistic timeline is agreed during planning.',
  },
  {
    question: 'Do you provide ongoing maintenance?',
    answer:
      'Ongoing updates, improvements, or maintenance can be arranged separately based on your needs after the initial delivery.',
  },
  {
    question: 'Can I request changes during development?',
    answer:
      'Yes. Reasonable refinements within the agreed scope are part of the process. Significant new features outside the original scope are discussed and scoped transparently.',
  },
  {
    question: 'Do you work with international clients?',
    answer:
      'Yes. I collaborate asynchronously and over scheduled calls with clients across different time zones.',
  },
];

// Centralized Form Configuration (Editable)
export const BUDGET_OPTIONS = [
  'Below ₹10,000',
  '₹10,000–₹25,000',
  '₹25,000–₹50,000',
  '₹50,000–₹1,00,000',
  'Above ₹1,00,000',
  'Not Sure Yet',
] as const;

export const TIMELINE_OPTIONS = [
  'Immediately',
  'Within 2–4 Weeks',
  'Within 1–2 Months',
  'Flexible',
  'Not Sure Yet',
] as const;

export const SERVICE_FORM_OPTIONS = [
  'Business Website',
  'Web Application / Dashboard',
  'E-commerce Website',
  'AI Integration / Automation',
  'API & Backend Development',
  'Security-Focused Development',
  'Something Else',
] as const;

export const PROJECT_TYPE_OPTIONS = [
  'New Project',
  'Existing Website / Application',
  'Improvement / Redesign',
  'Automation of Existing Process',
  'Not Sure Yet',
] as const;

export const DYNAMIC_FEATURES_BY_SERVICE: Record<string, readonly string[]> = {
  'Business Website': [
    'Responsive Design',
    'Custom Pages & Layout',
    'Contact / Inquiry Form',
    'SEO Foundations',
    'Other',
  ],
  'Web Application / Dashboard': [
    'Responsive Design',
    'Admin Dashboard',
    'Authentication',
    'Database Integration',
    'API Integration',
    'Other',
  ],
  'E-commerce Website': [
    'Responsive Design',
    'Product Catalog',
    'Admin Dashboard',
    'Database Integration',
    'Payment Integration',
    'Other',
  ],
  'AI Integration / Automation': [
    'n8n Workflow',
    'AI Integration',
    'API Connections',
    'Webhook Automation',
    'Data Processing',
    'Automated Reporting',
    'Other',
  ],
  'API & Backend Development': [
    'REST API Design',
    'Database Integration',
    'Authentication',
    'Third-Party API Integration',
    'Other',
  ],
  'Security-Focused Development': [
    'Authentication',
    'Two-Factor Authentication',
    'Secure Login',
    'Application Security Improvements',
    'Backend Security Features',
    'Other',
  ],
  'Something Else': ['Custom Requirement', 'Consultation / Scoping', 'Other'],
};

export const SERVICE_SLUG_TO_FORM_OPTION: Record<ServiceSlug, string> = {
  'web-development': 'Business Website',
  'ai-automation': 'AI Integration / Automation',
  'security-focused-development': 'Security-Focused Development',
};
