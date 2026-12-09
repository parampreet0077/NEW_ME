export type SkillCategoryId =
  | 'software-development'
  | 'ai-automation'
  | 'design-creative'
  | 'cybersecurity';

export interface SkillItem {
  readonly name: string;
  readonly category: string;
  readonly categoryLabel: string;
  readonly highlighted?: boolean;
}

export interface SkillSubcategory {
  readonly title: string;
  readonly skills: readonly string[];
  readonly contextNote?: string;
}

export interface SkillCategoryGroup {
  readonly id: SkillCategoryId;
  readonly number: string;
  readonly title: string;
  readonly badge: string;
  readonly isPrimary: boolean;
  readonly description: string;
  readonly subcategories: readonly SkillSubcategory[];
  readonly skills?: readonly SkillItem[];
}
