import { ServiceOffering } from '@/types/services';

/**
 * Service Offerings & Advisory Domain Templates
 *
 * AUDIT STATUS:
 * - Defined as domain capability frameworks corresponding to the 3 primary pillars.
 * - All offerings are clearly flagged as placeholders (isPlaceholder: true) until formal client engagements or service packages are finalized.
 */
export const servicesData: readonly ServiceOffering[] = [
  {
    id: "srv-fullstack",
    title: "Full Stack Architecture & Engineering",
    domain: "Full Stack Development",
    shortDescription:
      "[Placeholder Framework] Architecture design, modern web development, and performance optimization using Next.js and TypeScript.",
    deliverables: [
      "Next.js App Router application architecture",
      "Strict TypeScript codebase setup & standards",
      "Tailwind CSS design system implementation",
      "Responsive, accessible component architecture",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    targetAudience: "Organizations seeking modern web architectures.",
    isPlaceholder: true,
  },
  {
    id: "srv-ai-automation",
    title: "AI Automation & Workflow Engineering",
    domain: "AI Engineering & Automation",
    shortDescription:
      "[Placeholder Framework] Architecture planning for autonomous workflows, LLM orchestration, and intelligent system automation.",
    deliverables: [
      "Autonomous agent workflow architecture",
      "Retrieval-Augmented Generation (RAG) planning",
      "Multi-model integration advisory",
      "Event-driven automation design",
    ],
    technologies: ["Python", "TypeScript", "LangChain", "Vector Databases"],
    targetAudience: "Teams planning intelligent automation solutions.",
    isPlaceholder: true,
  },
  {
    id: "srv-cybersecurity",
    title: "Web Application Security Auditing",
    domain: "Cybersecurity",
    shortDescription:
      "[Placeholder Framework] Application security assessments, identity architecture reviews, and defensive hardening consultations.",
    deliverables: [
      "OWASP Top 10 security posture review",
      "Authentication and token architecture review",
      "Security best practice recommendations",
      "Remediation prioritization roadmap",
    ],
    technologies: ["OWASP Guidelines", "OAuth 2.0", "Security Auditing Tools"],
    targetAudience: "Teams seeking independent security reviews.",
    isPlaceholder: true,
  },
];
