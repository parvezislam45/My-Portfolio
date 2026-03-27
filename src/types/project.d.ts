export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  demoUrl: string;
  codeUrl: string;
  features?: string[];
  technologies?: string[];
}
export interface Skill {
  name: string;
  level: number;
  icon: string;
  category: 'frontend' | 'backend' | 'devops' | 'other';
}
export interface Education {
  id: string;
  degree: string;
  institution: string;
  duration: string;
  description: string;
}
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
}