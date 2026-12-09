import { Project } from '@/types/projects';

/**
 * Verified Projects Registry for Parampreet Singh's Portfolio
 * Phase 2 — Ordered exactly as specified:
 * 1. SD Engineering
 * 2. Billable Hours Calculator
 * 3. OSINT Investigation — AI Automation
 * 4. Momi Repairing Works
 */
export const projectsData: readonly Project[] = [
  {
    "id": "proj-01",
    "slug": "sd-engineering",
    "name": "SD Engineering",
    "shortDescription": "Commercial web presence and service platform for SD Engineering.",
    "detailedDescription": "Digital presence for SD Engineering, providing industrial capabilities, project showcases, and client communication channels.",
    "category": "web-application",
    "categoryLabel": "Commercial Web Platform",
    "technologies": [
      "Web Engineering",
      "Modern Responsive UI"
    ],
    "image": "/projects/sd-engineering.jpg",
    "liveUrl": "https://sdengineeringg.com/",
    "featured": true,
    "isPlaceholder": false
  },
  {
    "id": "proj-02",
    "slug": "billable-hours",
    "name": "Billable Hours Calculator",
    "shortDescription": "Productivity web calculator for tracking professional billable time and rates.",
    "detailedDescription": "Web-based productivity utility developed to calculate billable professional hours, hourly rates, and client invoicing periods.",
    "category": "web-application",
    "categoryLabel": "Productivity Utility",
    "technologies": [
      "React",
      "JavaScript",
      "Frontend Logic"
    ],
    "image": "/projects/billable-hours-v2.jpg",
    "liveUrl": "https://billablehourscalculator.com/",
    "featured": true,
    "isPlaceholder": false
  },
  {
    "id": "proj-03",
    "slug": "osint-investigation",
    "name": "OSINT Investigation — AI Automation",
    "shortDescription": "Automated intelligence gathering and OSINT workflow pipeline orchestrated with n8n.",
    "detailedDescription": "Workflow automation system leveraging n8n and AI nodes to process open-source intelligence queries, extract structured entities, and compile investigation dossiers.",
    "category": "ai-engineering",
    "categoryLabel": "AI & Workflow Automation",
    "technologies": [
      "n8n",
      "Workflow Automation",
      "AI Integration",
      "OSINT"
    ],
    "image": "/projects/osint-investigation.jpg",
    "featured": true,
    "isPlaceholder": false
  },
  {
    "id": "proj-11",
    "slug": "web3task-youtube-watch-party",
    "name": "Web3Task — YouTube Watch Party",
    "shortDescription": "Real-time synchronized YouTube watch party platform powered by Socket.IO and PostgreSQL.",
    "detailedDescription": "Web3Task is a real-time YouTube watch party platform that allows multiple participants to watch videos together in synchronized rooms. It uses Socket.IO for real-time communication and maintains authoritative playback state on the server.",
    "category": "fullstack",
    "categoryLabel": "Real-Time Sync Platform",
    "technologies": [
      "React 19",
      "Vite",
      "TypeScript",
      "Node.js",
      "Express.js",
      "Socket.IO",
      "PostgreSQL",
      "Prisma",
      "Neon"
    ],
    "image": "/projects/07_Web3Task_YouTube_Watch_Party.jpg",
    "githubUrl": "https://github.com/parampreet0077/web3task_yt_watch_party",
    "featured": true,
    "isPlaceholder": false,
    "keyHighlights": [
      "Room creation and joining",
      "Synchronized YouTube playback",
      "Host and moderator roles",
      "Host ownership transfer",
      "Playback control requests",
      "Real-time participant updates",
      "Persistent room and session management"
    ]
  },
  {
    "id": "proj-10",
    "slug": "archlld-studio",
    "name": "ArchLLD Studio",
    "shortDescription": "Interactive Low-Level Design practice and AI-assisted evaluation platform.",
    "detailedDescription": "ArchLLD Studio is an interactive Low-Level Design practice and evaluation platform that helps developers improve their object-oriented design and software architecture skills. It combines deterministic structural analysis with AI-powered evaluation to assess submitted designs and provide explainable feedback.",
    "category": "fullstack",
    "categoryLabel": "System Design Platform",
    "technologies": [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Google Gemini API"
    ],
    "image": "/projects/06_ArchLLD_Studio.jpg",
    "githubUrl": "https://github.com/parampreet0077/archlld_platform",
    "featured": true,
    "isPlaceholder": false,
    "keyHighlights": [
      "LLD problem catalog",
      "Interactive design workspace",
      "AI-assisted solution evaluation",
      "SOLID principles audit",
      "Architecture scoring and feedback",
      "Submission history and iteration tracking",
      "Parking Lot, Elevator, and Vending Machine problems"
    ]
  },
  {
    "id": "proj-04",
    "slug": "momi-repairing-works",
    "name": "Momi Repairing Works",
    "shortDescription": "Production web application for Momi Repairing Works.",
    "detailedDescription": "Modern web application deployed on Vercel showcasing repair service capabilities, contact workflows, and customer engagement.",
    "category": "web-application",
    "categoryLabel": "Service Web Application",
    "technologies": [
      "Next.js",
      "Vercel Deployment",
      "Responsive Design"
    ],
    "image": "/projects/momi-repairing-works.jpg",
    "liveUrl": "https://momi-repairing-works.vercel.app/",
    "featured": true,
    "isPlaceholder": false
  },
  {
    "id": "proj-14",
    "slug": "premium-tech-ecommerce-store",
    "name": "Premium Tech E-Commerce Store",
    "shortDescription": "Modern technology e-commerce platform structured into separate Next.js frontend and Express backend.",
    "detailedDescription": "A premium technology e-commerce platform with a modern frontend and a dedicated backend architecture. The project is structured into separate frontend and backend applications.",
    "category": "fullstack",
    "categoryLabel": "E-Commerce Architecture",
    "technologies": [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Node.js",
      "Express.js"
    ],
    "image": "/projects/10_Premium_Tech_E_Commerce_Store.jpg",
    "githubUrl": "https://github.com/parampreet0077/Tech_part_store",
    "featured": true,
    "isPlaceholder": false
  },
  {
    "id": "proj-05",
    "slug": "browser-tracker",
    "name": "Browser Tracker",
    "shortDescription": "Browser fingerprinting and privacy audit platform analyzing 50+ browser signals to evaluate tracking exposure.",
    "detailedDescription": "Browser Tracker is a browser fingerprinting and privacy audit platform that analyzes browser signals to understand how websites identify and track users. It collects 50+ browser signals and performs fingerprint generation, entropy analysis, uniqueness assessment, and privacy exposure evaluation.",
    "category": "cybersecurity",
    "categoryLabel": "Privacy & Fingerprinting",
    "technologies": [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Node.js",
      "Express.js",
      "SQLite",
      "Prisma",
      "Recharts"
    ],
    "image": "/projects/01_Browser_Tracker.jpg",
    "githubUrl": "https://github.com/parampreet0077/Browser-Tracker",
    "featured": true,
    "isPlaceholder": false,
    "keyHighlights": [
      "Browser fingerprint analysis",
      "Entropy and uniqueness scoring",
      "Privacy exposure assessment",
      "Bot and automation detection",
      "VPN and proxy indicators",
      "Fingerprint comparison",
      "PDF, CSV, and JSON audit reports"
    ]
  },
  {
    "id": "proj-06",
    "slug": "phishguard",
    "name": "PhishGuard — Phishing URL Detection Tool",
    "shortDescription": "Machine learning phishing URL detection application with both web-based and desktop interfaces.",
    "detailedDescription": "PhishGuard is a phishing URL detection application that classifies submitted URLs as safe, suspicious, or phishing using machine learning. The backend extracts URL-related features and uses a trained prediction model to evaluate suspicious patterns, providing both web-based and desktop interfaces.",
    "category": "cybersecurity",
    "categoryLabel": "ML Security Scanner",
    "technologies": [
      "Python",
      "Flask",
      "Tkinter",
      "Machine Learning",
      "HTML",
      "CSS",
      "JavaScript",
      "CSV"
    ],
    "image": "/projects/02_PhisGuard.jpg",
    "githubUrl": "https://github.com/parampreet0077/phishing-url-detector",
    "featured": true,
    "isPlaceholder": false,
    "keyHighlights": [
      "ML-based URL classification",
      "URL feature extraction",
      "Web-based scanner",
      "Desktop application",
      "Scan history logging",
      "Model training and retraining"
    ]
  },
  {
    "id": "proj-07",
    "slug": "shieldlock",
    "name": "ShieldLock — Password Strength Analyzer & Breach Checker",
    "shortDescription": "Password security application evaluating strength, entropy, and known data breach exposure.",
    "detailedDescription": "ShieldLock is a password security application designed to evaluate password strength, estimate password entropy, and check whether passwords appear in known data breaches. It uses privacy-conscious breach checking and secure authentication practices.",
    "category": "cybersecurity",
    "categoryLabel": "Password Security",
    "technologies": [
      "React",
      "Vite",
      "Node.js",
      "Express.js",
      "MongoDB",
      "bcryptjs",
      "JWT",
      "zxcvbn"
    ],
    "image": "/projects/03_ShieldLock_Password_Strength_Analyzer.jpg",
    "githubUrl": "https://github.com/parampreet0077/Password-Strength-Analyzer",
    "featured": true,
    "isPlaceholder": false,
    "keyHighlights": [
      "Password strength analysis",
      "Entropy and crack-time estimation",
      "Breached password checking",
      "Password history validation",
      "Secure password hashing",
      "Rate limiting and input validation"
    ]
  },
  {
    "id": "proj-08",
    "slug": "phishing-email-detection-system",
    "name": "Phishing Email Detection System",
    "shortDescription": "Machine learning email classification system using NLP, TF-IDF, and URL feature extraction.",
    "detailedDescription": "A machine learning-based email classification system that identifies phishing and safe emails through natural language processing, URL feature extraction, and structural email analysis. It compares multiple classification algorithms and uses cross-validation and hyperparameter tuning to evaluate model performance.",
    "category": "ai-engineering",
    "categoryLabel": "NLP & Email Security",
    "technologies": [
      "Python",
      "Scikit-learn",
      "NLTK",
      "TF-IDF",
      "Pandas",
      "NumPy"
    ],
    "image": "/projects/04_Phishing_Email_Detection_System.jpg",
    "githubUrl": "https://github.com/parampreet0077/phishing-email-detection-tool",
    "featured": true,
    "isPlaceholder": false,
    "keyHighlights": [
      "Email text preprocessing",
      "TF-IDF feature extraction",
      "URL-based feature engineering",
      "Multiple ML classifier comparison",
      "Model evaluation and visualizations",
      "Interactive and batch prediction"
    ]
  },
  {
    "id": "proj-09",
    "slug": "secure-login-system",
    "name": "Secure Login System",
    "shortDescription": "Modern authentication system with TOTP 2FA, Argon2id hashing, and rotating refresh tokens.",
    "detailedDescription": "A secure authentication system built around modern authentication and session-management practices. It includes password hashing, two-factor authentication, rotating refresh tokens, session reuse detection, and account protection mechanisms.",
    "category": "cybersecurity",
    "categoryLabel": "Authentication Architecture",
    "technologies": [
      "React",
      "Vite",
      "Node.js",
      "Express.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Argon2id",
      "JWT",
      "Zod",
      "Docker"
    ],
    "image": "/projects/05_Secure_Login_System.jpg",
    "githubUrl": "https://github.com/parampreet0077/Secure-Login-System",
    "featured": true,
    "isPlaceholder": false,
    "keyHighlights": [
      "Secure registration and login",
      "Two-factor authentication using TOTP",
      "Argon2id password hashing",
      "Rotating refresh token management",
      "Session reuse detection",
      "Account lockout and rate limiting",
      "Security headers and input validation"
    ]
  },
  {
    "id": "proj-12",
    "slug": "flowtask-studio",
    "name": "FlowTask Studio — Task Management Application",
    "shortDescription": "Real-time task management workspace with Kanban board, table views, and live synchronization.",
    "detailedDescription": "FlowTask Studio is a real-time task management application that helps users organize, track, and manage tasks through an interactive workspace. It provides Kanban and table-based task views with live synchronization across multiple browser sessions.",
    "category": "fullstack",
    "categoryLabel": "Productivity Workspace",
    "technologies": [
      "React",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Socket.IO",
      "JWT"
    ],
    "image": "/projects/08_FlowTask_Studio_Task_Management_Application.jpg",
    "githubUrl": "https://github.com/parampreet0077/Task_Management_Application",
    "featured": true,
    "isPlaceholder": false,
    "keyHighlights": [
      "User authentication",
      "Task creation, editing, and deletion",
      "Kanban board",
      "Table/list view",
      "Real-time task synchronization",
      "Search and filtering",
      "Task progress metrics"
    ]
  },
  {
    "id": "proj-13",
    "slug": "blog-platform-with-comments",
    "name": "Blog Platform with Comments",
    "shortDescription": "Full-stack blogging platform with JWT authentication, post CRUD, and interactive comments.",
    "detailedDescription": "A full-stack blogging platform that allows users to authenticate, publish blog posts, manage their content, and interact through comments. It uses a RESTful backend and SQLite database for application data.",
    "category": "fullstack",
    "categoryLabel": "Full-Stack Publishing",
    "technologies": [
      "React",
      "Node.js",
      "Express.js",
      "SQLite",
      "JWT"
    ],
    "image": "/projects/09_Blog_Platform_with_Comments.jpg",
    "githubUrl": "https://github.com/parampreet0077/Blog_comment_Platform",
    "featured": true,
    "isPlaceholder": false,
    "keyHighlights": [
      "User registration and login",
      "JWT authentication",
      "Create, read, update, and delete blog posts",
      "Add comments to posts",
      "Delete personal comments",
      "REST API integration"
    ]
  },
  {
    "id": "proj-15",
    "slug": "log-analyzer-platform",
    "name": "Log Analyzer Platform",
    "shortDescription": "Modular Flask log analysis platform separating web interface, backend, uploads, and analysis modules.",
    "detailedDescription": "A log analysis platform built with Flask and a structured frontend/backend architecture. It separates the web interface, backend application, log analysis functionality, uploads, and shared resources into dedicated modules.",
    "category": "cybersecurity",
    "categoryLabel": "Systems & Diagnostics",
    "technologies": [
      "Python",
      "Flask",
      "Jinja Templates",
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "image": "/projects/11_Log_Analyzer_Platform.jpg",
    "githubUrl": "https://github.com/parampreet0077/Log-Analyzer",
    "featured": true,
    "isPlaceholder": false
  }
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projectsData.find((p) => p.slug === slug);
}

export function getProjectsByCategory(category: Project['category']): readonly Project[] {
  return projectsData.filter((p) => p.category === category);
}

export function getFeaturedProjects(): readonly Project[] {
  return projectsData.filter((p) => p.featured);
}
