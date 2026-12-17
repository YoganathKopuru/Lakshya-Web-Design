import { offices } from './company';

/** The headquarters, with its map links built from the published address. */
const [headquarters] = offices;
const mapQuery = encodeURIComponent(headquarters.address);
export const office = {
  address: headquarters.address,
  directions: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
  embed: `https://maps.google.com/maps?q=${mapQuery}&z=17&output=embed`,
};

export const services = [
  {
    slug: 'ai-data',
    name: 'AI & Data Engineering',
    short: 'AI & data',
    icon: 'sparkles',
    intro: 'Bring intelligence into the way your business works.',
    description:
      'Explore generative AI, intelligent automation and data platforms built around real business challenges.',
    tags: ['Generative AI', 'Agentic workflows', 'Data engineering'],
    areas: [
      'Enterprise knowledge & RAG',
      'Intelligent document processing',
      'AI-assisted business workflows',
      'Analytics & data platforms',
    ],
    detail:
      'Connect business knowledge, people and processes with practical AI. We start with a focused use case, define how success will be evaluated, and design a path from experiment to integration.',
  },
  {
    slug: 'software-engineering',
    name: 'Software Engineering',
    short: 'Software',
    icon: 'code',
    intro: 'Build software that moves your business forward.',
    description:
      'Purpose-built web, mobile and enterprise applications, from first idea to everyday operation.',
    tags: ['Web & mobile', 'APIs', 'Modernization'],
    areas: [
      'Custom application development',
      'Web & mobile experiences',
      'API development & integration',
      'Application modernization',
    ],
    detail:
      'Turn operational needs into usable, maintainable software. Our approach connects discovery, experience design, engineering, quality assurance and ongoing improvement.',
  },
  {
    slug: 'enterprise-platforms',
    name: 'Enterprise Platforms',
    short: 'Enterprise',
    icon: 'layers',
    intro: 'Connect your systems. Simplify your operations.',
    description:
      'ERP, CRM and business platforms aligned with the way your teams work.',
    tags: ['ERP & CRM', 'Zoho', 'Salesforce'],
    areas: [
      'ERP implementation',
      'CRM & customer workflows',
      'HRMS & payroll',
      'Inventory & process integration',
    ],
    detail:
      'Bring fragmented processes together with enterprise applications. Define business requirements, plan integrations, and help teams adopt systems that support their daily work.',
  },
  {
    slug: 'cloud-devops',
    name: 'Cloud & DevOps',
    short: 'Cloud',
    icon: 'cloud',
    intro: 'Create a stronger foundation for what comes next.',
    description:
      'Cloud infrastructure, deployment automation and operations for evolving applications.',
    tags: ['Cloud migration', 'CI/CD', 'Infrastructure'],
    areas: [
      'Cloud architecture & migration',
      'Build & deployment automation',
      'Infrastructure as code',
      'Monitoring & operations',
    ],
    detail:
      'Plan and evolve cloud environments around application needs. Bring development and operations together through repeatable delivery, observability and infrastructure management.',
  },
  {
    slug: 'semiconductor-vlsi',
    name: 'Semiconductor & VLSI',
    short: 'Semiconductor',
    icon: 'cpu',
    intro: 'Engineering at the heart of intelligent systems.',
    description:
      'Explore silicon design, verification and engineering support for semiconductor programs.',
    tags: ['VLSI', 'Verification', 'Silicon design'],
    areas: [
      'Design engineering support',
      'Design verification',
      'Validation workflows',
      'Specialist engineering teams',
    ],
    detail:
      'Discuss your design and verification requirements with our team. Engagement scope, tools and specialist availability are defined around your program before delivery begins.',
  },
  {
    slug: 'embedded-iot',
    name: 'Embedded Systems & IoT',
    short: 'Embedded & IoT',
    icon: 'radio',
    intro: 'Connect the physical world with digital possibility.',
    description:
      'Embedded software, connected systems and device-to-cloud integration.',
    tags: ['Firmware', 'IoT', 'Connected systems'],
    areas: [
      'Embedded software development',
      'Device connectivity',
      'IoT platform integration',
      'System verification & validation',
    ],
    detail:
      'Bring device behavior, software and connected platforms into a coherent system. Explore requirements, integration points and validation needs with an engineering-focused approach.',
  },
  {
    slug: 'quality-managed-services',
    name: 'Quality & Managed Services',
    short: 'Quality & IT',
    icon: 'shield',
    intro: 'Keep technology dependable, every day.',
    description:
      'Software assurance, IT infrastructure and support shaped around your operational needs.',
    tags: ['Quality assurance', 'IT support', 'Managed services'],
    areas: [
      'Software testing & assurance',
      'Verification & validation',
      'IT infrastructure services',
      'Application support & maintenance',
    ],
    detail:
      'Build quality into delivery and continuity into operations. Service scope, support windows and responsibilities are agreed for each engagement.',
  },
  {
    slug: 'talent-solutions',
    name: 'Talent Solutions',
    short: 'Talent',
    icon: 'users',
    intro: 'The right expertise for your next challenge.',
    description:
      'Technical talent and engineering teams that complement your delivery capabilities.',
    tags: ['IT staffing', 'Specialist teams', 'Engineering talent'],
    areas: [
      'Technical staffing',
      'Specialist engineering support',
      'Project-aligned teams',
      'Talent requirement planning',
    ],
    detail:
      'Connect your project requirements with relevant technical expertise. Discuss the skills, working model and engagement needs that best support your team.',
  },
] as const;

export const projectAreas = [
  {
    title: 'Connecting the manufacturing floor to the business.',
    category: 'MANUFACTURING · ERP',
    text: 'ERP implementation for cable manufacturing operations.',
    type: 'manufacturing',
    service: 'enterprise-platforms',
  },
  {
    title: 'Making complex workflows work together.',
    category: 'PUBLIC SECTOR · AUTOMATION',
    text: 'Internal process automation, role-based workflows and auditing.',
    type: 'workflow',
    service: 'software-engineering',
  },
  {
    title: 'A clearer view of healthcare operations.',
    category: 'HEALTHCARE · MONITORING',
    text: 'Dashboards and monitoring systems for medical operations.',
    type: 'healthcare',
    service: 'software-engineering',
  },
] as const;
