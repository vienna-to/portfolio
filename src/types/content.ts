export type Project = {
  slug: string;
  title: string;
  category: 'Brand System' | 'Product UI' | 'Web' | 'Other';
  role: string;
  tools: string[];
  problem: string;
  approach: string;
  outcome: string;
  cover: string;
  images: string[];
  alt: string;
};

export type Experience = {
  role: string;
  organization: string;
  dateRange: string;
  description: string;
  tags: string[];
  variant: 'full' | 'compact';
};

export type Campaign = {
  title: string;
  type: string;
  description: string;
  tools: string[];
  image: string;
  alt: string;
  metric?: string;
  category: 'social' | 'event' | 'brand';
};

export type Stat = {
  value: string;
  label: string;
};

export type SectionId =
  | 'home'
  | 'design-work'
  | 'campaigns'
  | 'experience'
  | 'why-me'
  | 'contact';

export type NavLink = {
  label: string;
  href: `#${SectionId}`;
};
