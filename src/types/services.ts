export interface ServiceOffering {
  readonly id: string;
  readonly title: string;
  readonly domain: 'Full Stack Development' | 'AI Engineering & Automation' | 'Cybersecurity';
  readonly shortDescription: string;
  readonly deliverables: readonly string[];
  readonly technologies: readonly string[];
  readonly targetAudience?: string;
  readonly isPlaceholder: boolean;
}
