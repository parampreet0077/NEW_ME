import { SkillCategoryGroup } from '@/types/skills';

/**
 * Authentic Skills & Expertise Data
 *
 * Organized into four distinct categories without artificial proficiency ratings or percentage bars.
 * Strictly contains verified skills per portfolio requirements:
 * 01 — Software Development (Primary Focus)
 * 02 — AI & Automation (Complementary)
 * 03 — Design & Creative Tools (Complementary)
 * 04 — Cybersecurity (Practical Interest)
 */
export const skillsData: readonly SkillCategoryGroup[] = [
  {
    id: 'software-development',
    number: '01',
    title: 'SOFTWARE DEVELOPMENT',
    badge: 'PRIMARY FOCUS',
    isPrimary: true,
    description:
      'Core professional focus centered on building robust, scalable full-stack applications, modern reactive interfaces, and performant backend architectures.',
    subcategories: [
      {
        title: 'Frontend Development',
        skills: ['React', 'Next.js', 'JavaScript', 'Figma'],
        contextNote: 'Modern reactive component architectures & design-to-code implementation',
      },
      {
        title: 'Backend Development',
        skills: ['Node.js', 'Python', 'Express.js', 'C++'],
        contextNote: 'Scalable backend services, algorithmic efficiency & systems programming',
      },
      {
        title: 'Database & APIs',
        skills: ['MongoDB', 'REST APIs'],
        contextNote: 'Document data modeling & performant API architecture',
      },
    ],
    skills: [
      { name: 'React', category: 'software-development', categoryLabel: 'Frontend', highlighted: true },
      { name: 'Next.js', category: 'software-development', categoryLabel: 'Frontend', highlighted: true },
      { name: 'JavaScript', category: 'software-development', categoryLabel: 'Frontend', highlighted: false },
      { name: 'Figma', category: 'software-development', categoryLabel: 'Frontend', highlighted: false },
      { name: 'Node.js', category: 'software-development', categoryLabel: 'Backend', highlighted: true },
      { name: 'Python', category: 'software-development', categoryLabel: 'Backend', highlighted: true },
      { name: 'Express.js', category: 'software-development', categoryLabel: 'Backend', highlighted: false },
      { name: 'C++', category: 'software-development', categoryLabel: 'Backend', highlighted: false },
      { name: 'MongoDB', category: 'software-development', categoryLabel: 'Database', highlighted: true },
      { name: 'REST APIs', category: 'software-development', categoryLabel: 'APIs', highlighted: true },
    ],
  },
  {
    id: 'ai-automation',
    number: '02',
    title: 'AI & AUTOMATION',
    badge: 'COMPLEMENTARY',
    isPrimary: false,
    description:
      'Complementary capabilities applied to orchestrate autonomous workflows, connect model APIs, and streamline data pipelines.',
    subcategories: [
      {
        title: 'AI Integration',
        skills: ['Python', 'OpenAI', 'LLM Integration', 'API Integration'],
        contextNote: 'Prompt engineering, model orchestration & API integration',
      },
      {
        title: 'Workflow Automation',
        skills: ['n8n', 'Automated Pipelines', 'Webhook Routing'],
        contextNote: 'Event-driven triggers, automated routing & multi-service workflows',
      },
    ],
    skills: [
      { name: 'Python', category: 'ai-automation', categoryLabel: 'Core', highlighted: true },
      { name: 'OpenAI', category: 'ai-automation', categoryLabel: 'Integration', highlighted: true },
      { name: 'LLM Integration', category: 'ai-automation', categoryLabel: 'AI Pipelines', highlighted: true },
      { name: 'API Integration', category: 'ai-automation', categoryLabel: 'Automation', highlighted: false },
      { name: 'n8n', category: 'ai-automation', categoryLabel: 'Workflow', highlighted: true },
      { name: 'Automated Pipelines', category: 'ai-automation', categoryLabel: 'Pipelines', highlighted: false },
      { name: 'Webhook Routing', category: 'ai-automation', categoryLabel: 'Routing', highlighted: false },
    ],
  },
  {
    id: 'design-creative',
    number: '03',
    title: 'DESIGN & CREATIVE TOOLS',
    badge: 'COMPLEMENTARY',
    isPrimary: false,
    description:
      'Applied design skills that facilitate crafting intuitive user interfaces, component systems, and polished visual assets.',
    subcategories: [
      {
        title: 'Frontend UI Design',
        skills: ['Figma', 'Wireframing'],
        contextNote: 'Wireframing, UI component design systems & design-to-code fidelity',
      },
      {
        title: 'Graphic Design',
        skills: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator'],
        contextNote: 'Visual identity, vector graphics, asset optimization & branding',
      },
    ],
    skills: [
      { name: 'Figma', category: 'design-creative', categoryLabel: 'UI / UX', highlighted: true },
      { name: 'Wireframing', category: 'design-creative', categoryLabel: 'Architecture', highlighted: false },
      { name: 'Adobe Photoshop', category: 'design-creative', categoryLabel: 'Creative', highlighted: true },
      { name: 'Adobe Illustrator', category: 'design-creative', categoryLabel: 'Vector', highlighted: true },
    ],
  },
  {
    id: 'cybersecurity',
    number: '04',
    title: 'CYBERSECURITY',
    badge: 'PRACTICAL INTEREST',
    isPrimary: false,
    description:
      'Practical technical interest and methodology focused on foundational application security, vulnerability discovery, and network auditing.',
    subcategories: [
      {
        title: 'Security Analysis & Tools',
        skills: ['Kali Linux', 'Nmap', 'Wireshark', 'Burp Suite', 'Linux'],
        contextNote: 'Reconnaissance, network inspection & security assessment tooling',
      },
      {
        title: 'Core Disciplines',
        skills: ['Web Security', 'Network Security', 'Security Analysis'],
        contextNote: 'OWASP standards, network defense & vulnerability remediation',
      },
    ],
    skills: [
      { name: 'Kali Linux', category: 'cybersecurity', categoryLabel: 'Tools', highlighted: true },
      { name: 'Nmap', category: 'cybersecurity', categoryLabel: 'Network', highlighted: true },
      { name: 'Wireshark', category: 'cybersecurity', categoryLabel: 'Analysis', highlighted: true },
      { name: 'Burp Suite', category: 'cybersecurity', categoryLabel: 'Web Security', highlighted: true },
      { name: 'Linux', category: 'cybersecurity', categoryLabel: 'Environment', highlighted: false },
      { name: 'Web Security', category: 'cybersecurity', categoryLabel: 'Discipline', highlighted: false },
      { name: 'Network Security', category: 'cybersecurity', categoryLabel: 'Discipline', highlighted: false },
      { name: 'Security Analysis', category: 'cybersecurity', categoryLabel: 'Discipline', highlighted: false },
    ],
  },
];
