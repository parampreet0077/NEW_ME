import { NavigationConfig } from '@/types/navigation';

export const navigationData: NavigationConfig = {
  headerNav: [
    { label: "Overview", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "AI Lab", href: "/ai-lab", badge: "Live" },
    { label: "Open Source", href: "/open-source" },
    { label: "Experience", href: "/experience" },
    { label: "Certificates", href: "/certificates" },
    { label: "Services", href: "/services" },
    { label: "Resume", href: "/resume" },
    { label: "Contact", href: "/contact" },
  ],
  footerNav: [
    { label: "Projects Showcase", href: "/projects", description: "Flagship engineering projects" },
    { label: "AI Automation Lab", href: "/ai-lab", description: "Autonomous workflows & LLM pipelines" },
    { label: "Open Source Initiatives", href: "/open-source", description: "Community tools & libraries" },
    { label: "Experience & Timeline", href: "/experience", description: "Professional history & roles" },
    { label: "Verified Certificates", href: "/certificates", description: "Industry credentials & badges" },
    { label: "Engineering Services", href: "/services", description: "Advisory & technical architecture" },
    { label: "Curriculum Vitae", href: "/resume", description: "Downloadable formal resume" },
    { label: "Contact Channel", href: "/contact", description: "Encrypted & direct communication" },
  ],
  secondaryNav: [
    { label: "Full Stack", href: "/projects?category=fullstack" },
    { label: "AI & Automation", href: "/projects?category=ai-engineering" },
    { label: "Cybersecurity", href: "/projects?category=cybersecurity" },
  ],
};
