export interface NavItem {
  readonly label: string;
  readonly href: string;
  readonly badge?: string;
  readonly description?: string;
  readonly isExternal?: boolean;
}

export interface NavigationConfig {
  readonly headerNav: readonly NavItem[];
  readonly footerNav: readonly NavItem[];
  readonly secondaryNav: readonly NavItem[];
}
