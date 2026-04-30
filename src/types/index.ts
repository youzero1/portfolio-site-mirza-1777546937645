export type NavLink = {
  label: string;
  path: string;
};

export type Project = {
  id: number;
  title: string;
  description: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
};

export type Skill = {
  name: string;
  level: number;
  category: string;
};

export type Experience = {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string;
};

export type ContactForm = {
  name: string;
  email: string;
  message: string;
};
