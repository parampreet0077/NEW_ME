import { Profile } from '@/types/profile';

/**
 * Centralized Profile Configuration for Parampreet Singh
 * Updated with verified details from user's supplied portfolio identity.
 */
export const profileData: Profile = {
  fullName: "Parampreet Singh",
  displayName: "Parampreet",
  portfolioTitle: "Parampreet Singh",
  professionalTitle: "Developer · Creative Thinker",
  professionalIntroduction:
    "Building digital experiences, solving real problems, and exploring what’s next in technology.",
  primaryDomains: [
    "Full Stack Development",
    "AI Engineering & Automation",
    "Cybersecurity",
  ],
  email: "contact@param.dev.placeholder",
  location: "Global / Remote",
  resumePath: "/resume/Param_Resume.pdf",
  bioSummary:
    "Building digital experiences, solving real problems, and exploring what’s next in technology.",
  isVerified: true,
  socialLinks: [
    {
      platform: "github",
      label: "GitHub",
      url: "https://github.com/[placeholder-username]",
      handlePlaceholder: "@param-placeholder",
      isPlaceholder: true,
    },
    {
      platform: "linkedin",
      label: "LinkedIn",
      url: "https://linkedin.com/in/[placeholder-username]",
      handlePlaceholder: "in/param-placeholder",
      isPlaceholder: true,
    },
    {
      platform: "email",
      label: "Email",
      url: "mailto:contact@param.dev.placeholder",
      handlePlaceholder: "contact@param.dev.placeholder",
      isPlaceholder: true,
    },
  ],
};
