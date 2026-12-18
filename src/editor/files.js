import { projects } from '../data/portfolio';

// Each page section is shown as a "file" in the editor chrome.
export const FILES = [
  { id: 'about', name: 'about.md', label: 'About', icon: 'M↓', iconClass: 'ic-md' },
  { id: 'experience', name: 'experience.ts', label: 'Experience', icon: 'TS', iconClass: 'ic-ts' },
  { id: 'projects', name: 'projects.tsx', label: 'Projects', icon: '⚛', iconClass: 'ic-tsx' },
  { id: 'skills', name: 'skills.json', label: 'Skills', icon: '{}', iconClass: 'ic-json' },
  { id: 'education', name: 'education.md', label: 'Education', icon: 'M↓', iconClass: 'ic-md' },
  { id: 'contact', name: 'contact.sh', label: 'Contact', icon: '$', iconClass: 'ic-sh' },
];

export const fileById = id => FILES.find(f => f.id === id);

export const fileByName = name => {
  const n = name.trim().toLowerCase().replace(/^\.\//, '');
  return FILES.find(f => f.name === n || f.id === n || f.label.toLowerCase() === n);
};

export const slug = text =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const EXT = { 'AI/ML': 'py', Web: 'js', Systems: 'cpp' };

export const projectFiles = projects.map(p => ({
  project: p,
  id: `project-${slug(p.name)}`,
  name: `${slug(p.name)}.${EXT[p.category] || 'ts'}`,
}));

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const isMac = () =>
  typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
