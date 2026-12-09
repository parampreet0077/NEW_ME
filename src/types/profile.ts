export interface SocialLink {
  readonly platform: 'github' | 'linkedin' | 'twitter' | 'bluesky' | 'email' | string;
  readonly label: string;
  readonly url: string;
  readonly handlePlaceholder?: string;
  readonly isPlaceholder?: boolean;
}

export interface Profile {
  readonly fullName: string;
  readonly displayName: string;
  readonly portfolioTitle: string;
  readonly professionalTitle: string;
  readonly professionalIntroduction: string;
  readonly primaryDomains: readonly [
    'Full Stack Development',
    'AI Engineering & Automation',
    'Cybersecurity'
  ];
  readonly email: string;
  readonly location: string;
  readonly resumePath: string;
  readonly socialLinks: readonly SocialLink[];
  readonly bioSummary: string;
  readonly isVerified: boolean;
}
