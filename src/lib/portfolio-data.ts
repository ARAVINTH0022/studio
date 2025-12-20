import type { Project } from '@/lib/definitions';

const projects: Project[] = [
  {
    title: 'Project Alpha: E-commerce Platform',
    description:
      'A scalable and feature-rich e-commerce platform built with Next.js and integrated with a headless CMS for dynamic content management.',
    image: 'portfolio-project-1',
    tags: ['Web Development', 'Next.js', 'E-commerce', 'React'],
    url: '/portfolio/project-alpha',
    externalUrl: 'https://example.com',
  },
  {
    title: 'Project Beta: AI-Powered Analytics',
    description:
      'An advanced analytics dashboard that uses machine learning to provide real-time insights and predictive analysis for business intelligence.',
    image: 'portfolio-project-2',
    tags: ['AI Solutions', 'Data Science', 'Machine Learning', 'React'],
    url: '/portfolio/project-beta',
    externalUrl: 'https://example.com',
  },
  {
    title: 'Project Gamma: Mobile Banking App',
    description:
      'A secure and intuitive mobile banking application for iOS and Android, offering seamless transactions and personal finance management.',
    image: 'portfolio-project-3',
    tags: ['Mobile Development', 'FinTech', 'Security', 'React Native'],
    url: '/portfolio/project-gamma',
    externalUrl: 'https://example.com',
  },
  {
    title: 'Project Delta: Cloud-Native Platform',
    description:
      'A robust, cloud-native microservices platform for a large enterprise, enabling high availability and independent service deployment.',
    image: 'portfolio-project-4',
    tags: ['Cloud & DevOps', 'Microservices', 'Kubernetes', 'GCP'],
    url: '/portfolio/project-delta',
    externalUrl: 'https://example.com',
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

export async function getProject(slug: string): Promise<Project | undefined> {
  const allProjects = await getProjects();
  return allProjects.find((p) => p.url === `/portfolio/${slug}`);
}
