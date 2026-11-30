export interface FoundationItem {
  id: string;
  title: string;
  description: string;
  status: string;
}

export const foundationItems: FoundationItem[] = [
  {
    id: '01',
    title: 'Design system',
    description: 'Porsche Design System React components and documented design tokens.',
    status: 'Integrated',
  },
  {
    id: '02',
    title: 'Application',
    description: 'React 19, TypeScript and Vite with a modular feature structure.',
    status: 'Scaffolded',
  },
  {
    id: '03',
    title: 'Edge runtime',
    description: 'Cloudflare Workers Static Assets with a dedicated API entry point.',
    status: 'Configured',
  },
];
