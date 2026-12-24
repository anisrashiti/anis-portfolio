import type { StaticImageData } from 'next/image';

export const email = 'rashiti.anis@gmail.com';

export const links = [
  { label: 'GitHub', href: 'https://github.com/anisrashiti' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/anisrashiti' },
  { label: 'Email', href: `mailto:${email}` },
];

type Project = {
  title: string;
  description: string;
  image?: StaticImageData;
  href?: string;
};

// To fill one in:
// 1. Save its picture in assets/projects/, for example shop.webp.
// 2. At the top of this file, add: import shop from '@/assets/projects/shop.webp';
// 3. Change the title and description, then add image: shop and, if it is
//    online, href: 'https://...'.
// Projects without a picture never show on the live site.
export const projects: Project[] = [
  { title: 'Project one', description: 'One line about what you built.' },
  { title: 'Project two', description: 'One line about what you built.' },
  { title: 'Project three', description: 'One line about what you built.' },
  { title: 'Project four', description: 'One line about what you built.' },
];

export const capabilities = [
  'Web development',
  'Interactive experiences',
  'Digital product development',
];
