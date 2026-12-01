export const office = {
  name: 'Hyderabad',
  building: 'RENT A DESK – Mind Space',
  address:
    'Plot #37 & 38, Serinity Square, Madhapur, Hyderabad, Telangana 500081',
  maps: 'https://maps.app.goo.gl/HRKtQG2ZDugDw7hb6',
  coordinates: { latitude: 17.4416029, longitude: 78.3825443 },
};

export const services = [
  {
    slug: 'ai-data',
    explore: 'Explore AI & data engineering',
    question: 'Which regular decision still waits on scattered data?',
    next: {
      heading: 'Follow one AI-assisted support request.',
      label: 'See the AI workflow example',
      href: '/#ai-in-motion',
    },
    related: ['software-engineering', 'cloud-devops'],
    name: 'AI & Data Engineering',
    short: 'AI & data',
    icon: 'sparkles',
    intro: 'Bring intelligence into the way your business works.',
    description:
      'Bring scattered data into a usable flow, then build analytics or AI around a decision your team makes regularly.',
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
    explore: 'Explore software engineering',
    question: 'Where do people work around the software they rely on?',
    next: {
      heading: 'Follow a multi-step internal process.',
      label: 'See the workflow automation example',
      href: '/work/#workflow',
    },
    related: ['quality-managed-services', 'cloud-devops'],
    name: 'Software Engineering',
    short: 'Software',
    icon: 'code',
    intro: 'Build software that moves your business forward.',
    description:
      'Build and modernize the applications people rely on, from the interface they use to the services and integrations behind it.',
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
    explore: 'Explore enterprise platforms',
    question: 'Where does the same record get typed in twice?',
    next: {
      heading: 'Follow a record off the factory floor.',
      label: 'Follow the manufacturing ERP story',
      href: '/work/#manufacturing',
    },
    related: ['software-engineering', 'ai-data'],
    name: 'Enterprise Platforms',
    short: 'Enterprise',
    icon: 'layers',
    intro: 'Connect your systems. Simplify your operations.',
    description:
      'Connect finance, people, inventory, and customer workflows so information follows the work from one team to the next.',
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
    explore: 'Explore cloud & DevOps',
    question: 'Which step makes a release risky today?',
    next: {
      heading: 'See where a release sits in delivery.',
      label: 'See our delivery approach',
      href: '/#approach',
    },
    related: ['software-engineering', 'quality-managed-services'],
    name: 'Cloud & DevOps',
    short: 'Cloud',
    icon: 'cloud',
    intro: 'Create a stronger foundation for what comes next.',
    description:
      'Make releases repeatable, environments consistent, and production issues easier for engineers to trace.',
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
    explore: 'Explore semiconductor & VLSI',
    question: 'Where do function, timing and integration stop agreeing?',
    next: {
      heading: 'Plan the specialist skills your program needs.',
      label: 'Explore talent solutions',
      href: '/services/talent-solutions/',
    },
    related: ['embedded-iot', 'quality-managed-services'],
    name: 'Semiconductor & VLSI',
    short: 'Semiconductor',
    icon: 'cpu',
    intro: 'Engineering at the heart of intelligent systems.',
    description:
      'Bring design and verification expertise to the stages of chip development where functionality, timing, and integration need to agree.',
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
    explore: 'Explore embedded systems & IoT',
    question: 'Where does the device lose contact with the application?',
    next: {
      heading: 'Follow the connection into the cloud.',
      label: 'Explore cloud & DevOps',
      href: '/services/cloud-devops/',
    },
    related: ['semiconductor-vlsi', 'ai-data'],
    name: 'Embedded Systems & IoT',
    short: 'Embedded & IoT',
    icon: 'radio',
    intro: 'Connect the physical world with digital possibility.',
    description:
      'Connect sensors, firmware, and applications so a physical event can be measured, understood, and acted on.',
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
    explore: 'Explore quality & managed services',
    question: 'Which issue keeps coming back after it’s been fixed?',
    next: {
      heading: 'See monitoring in an operational setting.',
      label: 'See the healthcare monitoring example',
      href: '/work/#healthcare',
    },
    related: ['cloud-devops', 'software-engineering'],
    name: 'Quality & Managed Services',
    short: 'Quality & IT',
    icon: 'shield',
    intro: 'Keep technology dependable, every day.',
    description:
      'Test the journeys users depend on, monitor systems in operation, and give recurring issues a clear path to resolution.',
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
    explore: 'Explore talent solutions',
    question: 'Which skill is your project waiting on?',
    next: {
      heading: 'See the disciplines behind the roles.',
      label: 'Explore all eight disciplines',
      href: '/services/',
    },
    related: ['semiconductor-vlsi', 'embedded-iot'],
    name: 'Talent Solutions',
    short: 'Talent',
    icon: 'users',
    intro: 'The right expertise for your next challenge.',
    description:
      'Define the technical skills your project needs and find specialists who can contribute at its current stage.',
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
