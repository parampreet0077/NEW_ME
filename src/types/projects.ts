export type ProjectCategory =
  | 'fullstack'
  | 'ai-engineering'
  | 'cybersecurity'
  | 'open-source'
  | 'workflow-automation'
  | 'web-application';

export interface Project {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly shortDescription: string;
  readonly detailedDescription: string;
  readonly category: ProjectCategory;
  readonly categoryLabel: string;
  readonly technologies: readonly string[];
  readonly image: string;
  readonly liveUrl?: string;
  readonly githubUrl?: string;
  readonly featured: boolean;
  readonly isPlaceholder: boolean;
  readonly metrics?: readonly string[];
  readonly keyHighlights?: readonly string[];
  readonly architectureNotes?: string;
}
