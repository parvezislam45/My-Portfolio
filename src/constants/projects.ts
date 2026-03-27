import { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: '1',
    title: 'E-commerce Platform',
    description: 'A full-featured e-commerce platform with payment integration, product management, and user accounts.',
    tags: ['react', 'nextjs', 'fullstack'],
    image: '/assets/images/project1.jpg',
    demoUrl: '#',
    codeUrl: '#',
    features: [
      'Product catalog with filters',
      'User authentication',
      'Shopping cart',
      'Payment gateway integration',
      'Admin dashboard'
    ],
    technologies: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'MongoDB',
      'Stripe API'
    ]
  },
  // Add more projects
];