import type { NavLink } from '@/types/content';

export const profile = {
  name: 'Vienna To',
  monogram: 'VT',
  title: 'UI/UX & Digital Designer',
  disciplineLabels: ['UI/UX DESIGNER', 'DIGITAL DESIGNER', 'BRAND BUILDER'],
  location: 'Based in Southern California',
  established: 'Est. 2022',
  bio: 'I work between product, brand, and storytelling, creating sharp visuals and turning ideas into digital experiences.',
  contactHeadline: "Have a project, role, or idea? Let's talk.",
  email: 'viennato737@gmail.com',
  linkedin: 'https://www.linkedin.com/in/viennato/',
  resumePath: '/Vienna_To_Resume.pdf',
  availableForWork: true,
} as const;

export const navLinks: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'Design Work', href: '#design-work' },
  { label: 'Campaigns', href: '#campaigns' },
  { label: 'Experience', href: '#experience' },
  { label: 'Why Me', href: '#why-me' },
  { label: 'Contact', href: '#contact' },
];
