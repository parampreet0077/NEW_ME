export type TechLayer = 'frontend' | 'backend' | 'database';

export interface TechItem {
  id: string;
  name: string;
  layer: TechLayer;
  layerLabel: string;
  role: string;
  description: string;
  ring: number;
  angle: number;
  speed: number;
}

export const TECH: readonly TechItem[] = [
  {
    id: 'nextjs',
    name: 'Next.js',
    layer: 'frontend',
    layerLabel: '01 // Frontend',
    role: 'Framework',
    ring: 72,
    angle: 25,
    speed: 0.20,
    description:
      'Full-stack web framework for server-rendered applications, dynamic routing and high-speed delivery.',
  },
  {
    id: 'react',
    name: 'React',
    layer: 'frontend',
    layerLabel: '01 // Frontend',
    role: 'UI Library',
    ring: 72,
    angle: 145,
    speed: 0.20,
    description:
      'Component-driven architecture for building responsive, stateful and interactive user interfaces.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    layer: 'frontend',
    layerLabel: '01 // Frontend',
    role: 'Core Language',
    ring: 72,
    angle: 265,
    speed: 0.20,
    description:
      'The foundation of interactive web behavior, asynchronous logic and rich browser experiences.',
  },
  {
    id: 'figma',
    name: 'Figma',
    layer: 'frontend',
    layerLabel: '01 // Frontend',
    role: 'Design Tool',
    ring: 112,
    angle: 50,
    speed: -0.14,
    description:
      'Interface design, component systems and interactive prototyping before implementation.',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    layer: 'backend',
    layerLabel: '02 // Backend',
    role: 'Runtime',
    ring: 112,
    angle: 140,
    speed: -0.14,
    description:
      'Event-driven runtime for scalable APIs, real-time services and backend applications.',
  },
  {
    id: 'python',
    name: 'Python',
    layer: 'backend',
    layerLabel: '02 // Backend',
    role: 'Programming Language',
    ring: 112,
    angle: 230,
    speed: -0.14,
    description:
      'Versatile programming language for backend scripting, automation and application development.',
  },
  {
    id: 'express',
    name: 'Express.js',
    layer: 'backend',
    layerLabel: '02 // Backend',
    role: 'API Framework',
    ring: 112,
    angle: 320,
    speed: -0.14,
    description:
      'Minimal web framework for middleware pipelines and REST API development.',
  },
  {
    id: 'cpp',
    name: 'C++',
    layer: 'backend',
    layerLabel: '02 // Backend',
    role: 'Programming Language',
    ring: 148,
    angle: 15,
    speed: 0.10,
    description:
      'Systems programming, algorithmic problem solving and performance-oriented development.',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    layer: 'database',
    layerLabel: '03 // Database & APIs',
    role: 'Database',
    ring: 148,
    angle: 255,
    speed: 0.10,
    description:
      'Document-oriented database for flexible data modelling, querying and application storage.',
  },
  {
    id: 'rest',
    name: 'REST APIs',
    layer: 'database',
    layerLabel: '03 // Database & APIs',
    role: 'API Architecture',
    ring: 148,
    angle: 135,
    speed: 0.10,
    description:
      'HTTP-based interfaces connecting frontend clients, backend services and external applications.',
  },
];
