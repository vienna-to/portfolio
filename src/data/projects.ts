import type { Project } from '@/types/content';

export const projects: Project[] = [
  {
    slug: 'umap',
    title: 'UMap',
    category: 'Product UI',
    role: 'Founding UI/Product Designer',
    tools: ['Figma', 'AI prototyping tools'],
    problem:
      'Early-stage product needed a coherent visual system, mobile + desktop UI, and a landing page that could carry the brand from launch.',
    approach:
      'Designed user flows and navigation systems first, then built screens and a landing page on a shared design language. Used AI tools to iterate on copy and flow ideas quickly.',
    outcome:
      'Shipped mobile + desktop interfaces and a landing page that anchor the product as it scales.',
    cover: '[insert UMap cover image]',
    images: [
      '[insert UMap mockup 1]',
      '[insert UMap mockup 2]',
      '[insert UMap mockup 3]',
      '[insert UMap mockup 4]',
    ],
    alt: 'UMap mobile and desktop interface mockups',
  },
  {
    slug: 'matcha-pop-up',
    title: 'Matcha Pop-Up Brand System',
    category: 'Brand System',
    role: 'Founder & Designer',
    tools: ['Illustrator', 'Photoshop', 'InDesign'],
    problem:
      'A new pop-up needed a brand that felt intentional from logo through menu, packaging, and social — all on a small operating budget.',
    approach:
      'Built a flexible brand system: a single mark, a small palette, and a typographic spine that could carry across menu boards, packaging, and Instagram without redesigning every asset.',
    outcome:
      'Launched a pop-up with a cohesive brand presence across product, signage, and social content.',
    cover: '/src/assets/images/matcha/cover.jpg',
    images: [
      '/src/assets/images/matcha/01.jpg',
      '/src/assets/images/matcha/02.jpg',
      '/src/assets/images/matcha/03.jpg',
      '/src/assets/images/matcha/04.jpg',
    ],
    alt: 'Matcha Pop-Up brand system — logo, menu, packaging, social',
  },
];
