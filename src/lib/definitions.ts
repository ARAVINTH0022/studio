import type { LucideIcon } from 'lucide-react';

export type Post = {
  slug: string;
  title: string;
  author: string;
  date: string;
  image: string;
  summary: string;
  content: string;
};

export type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  details: string[];
};

export type TeamMember = {
  name: string;
  role: string;
  image?: string;
};

export type Project = {
  title: string;
  description: string;
  image: string;
  tags: string[];
  url: string;
  externalUrl?: string;
};
