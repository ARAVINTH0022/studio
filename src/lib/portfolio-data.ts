import type { Project } from '@/lib/definitions';

const projects: Project[] = [
  {
    title: 'Project Alpha: E-commerce Platform',
    description:
      'A scalable and feature-rich e-commerce platform built with Next.js and integrated with a headless CMS for dynamic content management.',
    image: 'portfolio-project-1',
    tags: ['Web Development', 'Next.js', 'E-commerce', 'React'],
    url: '#',
  },
  {
    title: 'Project Beta: AI-Powered Analytics Dashboard',
    description:
      'An advanced analytics dashboard that uses machine learning to provide real-time insights and predictive analysis for business intelligence.',
    image: 'portfolio-project-2',
    tags: ['AI Solutions', 'Data Science', 'Machine Learning', 'React'],
    url: '#',
  },
  {
    title: 'Project Gamma: Mobile Banking App',
    description:
      'A secure and intuitive mobile banking application for iOS and Android, offering seamless transactions and personal finance management.',
    image: 'portfolio-project-3',
    tags: ['Mobile Development', 'FinTech', 'Security', 'React Native'],
    url: '#',
  },
];

export async function getProjects(): Promise<Project[]> {
  // In a real app, you would fetch this data from a database or CMS.
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(projects);
    }, 500); // Simulate network delay
  });
}
