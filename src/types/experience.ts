export type ExperienceType = 'full-time' | 'internship' | 'contract' | 'fellowship';

export interface ExperienceItem {
  readonly id: string;
  readonly role: string;
  readonly company: string;
  readonly location: string;
  readonly period: string;
  readonly type: ExperienceType;
  readonly domain: 'Full Stack' | 'AI Engineering' | 'Cybersecurity' | 'Cross-domain';
  readonly highlights: readonly string[];
  readonly technologies: readonly string[];
  readonly isPlaceholder: boolean;
}
