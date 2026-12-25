export const COMPANY = {
  name: 'WeJAG Technologies',
  shortName: 'WeJAG',
  tagline: 'Code today, lead tomorrow.',
  heroHeading: 'Turning Ideas Into Digital Reality.',
  heroSubtext:
    'WeJAG Technologies is an emerging technology company delivering innovative web development, mobile application development and digital solutions to help businesses grow through technology.',
  domain: 'https://www.wejagtech.com',
  email: 'contact@wejagtech.com',
  // Add official phone, physical address, and social URLs when finalized.
  socialLinks: [],
};

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Products', path: '/products' },
  { label: 'Industries', path: '/industries' },
  { label: 'Projects', path: '/projects' },
  { label: 'Our Process', path: '/our-process' },
  { label: 'Contact', path: '/contact' },
];

export const SERVICES = [
  {
    id: 'web-design-development',
    title: 'Web Design & Development',
    shortDesc:
      'Modern, responsive, high-performance websites and web applications engineered for clarity, speed, and conversion.',
    iconName: 'Globe',
    overview:
      'We design and engineer custom websites, corporate portals, and interactive web applications tailored to your brand identity and business goals.',
    problemsSolved: [
      'Outdated, slow, or non-responsive websites that lose visitor trust',
      'Poor search engine visibility and weak technical SEO foundations',
      'Rigid templates that cannot adapt to evolving business workflows',
    ],
    deliverables: [
      'Custom UI/UX design systems and responsive layouts',
      'Modern React, Next.js, or Vite-based frontend architecture',
      'Technical SEO, accessibility, and performance optimization',
      'CMS or API integrations where required',
    ],
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'REST / GraphQL APIs', 'Technical SEO'],
    benefits: [
      'Consistent brand presentation across desktop, tablet, and mobile',
      'Fast page loads and clean, maintainable codebase',
      'Scalable structure ready for future feature expansion',
    ],
  },
  {
    id: 'software-development',
    title: 'Software Development',
    shortDesc:
      'Custom business software built to streamline operations, unify data, and eliminate manual bottlenecks.',
    iconName: 'Code2',
    overview:
      'From internal operational tools to multi-department enterprise platforms, we build reliable software tailored to how your organization actually works.',
    problemsSolved: [
      'Disconnected spreadsheets and manual data entry across teams',
      'Off-the-shelf software that forces awkward workarounds',
      'Legacy systems that are difficult to maintain or integrate',
    ],
    deliverables: [
      'Requirements analysis and system architecture design',
      'Full-stack custom web or desktop software applications',
      'Secure database modeling and API integrations',
      'Automated testing, documentation, and deployment support',
    ],
    technologies: ['JavaScript / TypeScript', 'Python', 'Node.js', 'PostgreSQL', 'REST APIs', 'Cloud Hosting'],
    benefits: [
      'Software aligned directly with your operational workflows',
      'Reduced manual errors and improved team productivity',
      'Long-term maintainability with clean modular engineering',
    ],
  },
  {
    id: 'mobile-app-development',
    title: 'Mobile App Development',
    shortDesc:
      'Intuitive iOS and Android applications designed for everyday reliability, speed, and seamless user engagement.',
    iconName: 'Smartphone',
    overview:
      'We build mobile experiences that connect your customers and workforce to your services wherever they are, with clean interfaces and dependable performance.',
    problemsSolved: [
      'Lack of mobile accessibility for customers or field teams',
      'Clunky mobile web experiences that fail to retain users',
      'High cost of maintaining separate codebases without a clear strategy',
    ],
    deliverables: [
      'Mobile UI/UX wireframes and interactive prototypes',
      'Cross-platform or native iOS and Android application builds',
      'Backend API integration, notifications, and offline-ready patterns',
      'App store release preparation and post-launch support',
    ],
    technologies: ['React Native', 'Flutter', 'iOS & Android', 'REST APIs', 'Push Notifications'],
    benefits: [
      'Consistent, responsive experience across mobile devices',
      'Faster time-to-market with modern cross-platform architecture',
      'Direct engagement channel with users and staff',
    ],
  },
  {
    id: 'ai-intelligent-automation',
    title: 'AI & Intelligent Automation',
    shortDesc:
      'Practical AI workflows and process automation that reduce repetitive work and turn business data into actionable insights.',
    iconName: 'BrainCircuit',
    overview:
      'We help organizations adopt intelligent automation and AI capabilities responsibly—focusing on measurable operational efficiency rather than hype.',
    problemsSolved: [
      'Time-consuming repetitive tasks across support, operations, and reporting',
      'Slow document processing, routing, and manual data extraction',
      'Underutilized business data trapped in silos',
    ],
    deliverables: [
      'Workflow automation audits and feasibility assessments',
      'Custom AI assistants, document processing, and smart routing pipelines',
      'API integrations connecting AI models with existing business tools',
      'Human-in-the-loop controls and safety guardrails',
    ],
    technologies: ['Python', 'LLM APIs', 'Workflow Automation', 'Data Pipelines', 'Webhooks'],
    benefits: [
      'Faster turnaround on routine operational tasks',
      'Practical, controllable automation with clear oversight',
      'Scalable workflows that grow with business volume',
    ],
  },
  {
    id: 'saas-product-development',
    title: 'SaaS & Product Development',
    shortDesc:
      'End-to-end engineering for digital products and subscription platforms, from MVP architecture to scalable growth.',
    iconName: 'Layers',
    overview:
      'Whether launching a new software product or building an internal platform into a commercial SaaS offering, we guide architecture, UX, and iterative delivery.',
    problemsSolved: [
      'Uncertainty around MVP scope, architecture, and technical trade-offs',
      'Early prototypes that struggle to scale when user adoption grows',
      'Fragmented product design and engineering execution',
    ],
    deliverables: [
      'Product discovery, MVP scoping, and technical roadmap',
      'Multi-tenant application architecture and role-based access design',
      'Subscription-ready workflows, dashboards, and analytics foundations',
      'Iterative release cycles with continuous feedback integration',
    ],
    technologies: ['React', 'Node.js', 'Cloud Architecture', 'Multi-Tenant Design', 'CI/CD'],
    benefits: [
      'Clear path from concept to launchable digital product',
      'Architecture designed for reliability and future scale',
      'Cohesive user experience from onboarding to daily usage',
    ],
  },
  {
    id: 'network-engineering-it',
    title: 'Network Engineering & IT Solutions',
    shortDesc:
      'Dependable network architecture, server infrastructure, and IT support built for uptime, security, and operational continuity.',
    iconName: 'Network',
    overview:
      'Strong software depends on strong infrastructure. We design, configure, and support resilient networks, server environments, and business IT systems.',
    problemsSolved: [
      'Unreliable office or campus connectivity and network bottlenecks',
      'Unstructured server setups with single points of failure',
      'Security gaps in local networks, access controls, or backups',
    ],
    deliverables: [
      'Network topology design, switching, routing, and Wi-Fi planning',
      'Server provisioning, virtualization, and monitoring setup',
      'Firewall configuration, segmentation, and backup strategies',
      'Ongoing infrastructure troubleshooting and maintenance',
    ],
    technologies: ['Routing & Switching', 'VLANs & Firewalls', 'Linux / Windows Servers', 'Monitoring', 'Cloud Hybrid'],
    benefits: [
      'Stable, predictable connectivity and infrastructure uptime',
      'Improved network security and clear administrative visibility',
      'Infrastructure ready to support growing teams and applications',
    ],
  },
];

export const PRODUCTS = [
  {
    id: 'lms',
    name: 'Learning Management System (LMS)',
    category: 'Education & Training',
    status: 'In Development',
    description:
      'A modular digital learning platform designed to help schools, academies, and organizations deliver courses, track progress, and manage assessments.',
    features: [
      'Course & curriculum structuring',
      'Student progress and assessment tracking',
      'Role-based portals for learners and instructors',
    ],
  },
  {
    id: 'hrms',
    name: 'Human Resource Management System (HRMS)',
    category: 'Workforce & Operations',
    status: 'In Development',
    description:
      'Centralized workforce management software designed to streamline employee records, attendance, leave workflows, and organizational structure.',
    features: [
      'Employee directory and onboarding records',
      'Attendance and leave request workflows',
      'Departmental reporting foundations',
    ],
  },
  {
    id: 'erp',
    name: 'Enterprise Resource Planning (ERP)',
    category: 'Enterprise Operations',
    status: 'Planned',
    description:
      'A unified operational suite planned to connect inventory, procurement, finance tracking, and departmental workflows in one system.',
    features: [
      'Modular business process architecture',
      'Inventory and procurement coordination',
      'Cross-department visibility dashboards',
    ],
  },
  {
    id: 'crm',
    name: 'Customer Relationship Management (CRM)',
    category: 'Sales & Client Management',
    status: 'In Development',
    description:
      'A focused CRM platform built to organize leads, track client interactions, and keep sales pipelines clear and actionable.',
    features: [
      'Lead and contact management',
      'Pipeline stage tracking and follow-up reminders',
      'Interaction history and team notes',
    ],
  },
  {
    id: 'school-ms',
    name: 'School Management System',
    category: 'Education',
    status: 'In Development',
    description:
      'Comprehensive school administration software planned to simplify admissions, attendance, timetables, fee records, and parent communication.',
    features: [
      'Student admissions and academic records',
      'Attendance and timetable management',
      'Parent-teacher communication channels',
    ],
  },
  {
    id: 'college-ms',
    name: 'College Management System',
    category: 'Higher Education',
    status: 'Planned',
    description:
      'Academic and campus administration software tailored for colleges, covering departments, semesters, examinations, and faculty coordination.',
    features: [
      'Department and semester course mapping',
      'Examination and grading workflows',
      'Faculty and student portal structure',
    ],
  },
  {
    id: 'hospital-ms',
    name: 'Hospital Management System',
    category: 'Healthcare',
    status: 'Planned',
    description:
      'Healthcare administration software designed to coordinate patient registration, appointments, department workflows, and billing records.',
    features: [
      'Patient registration and appointment scheduling',
      'Department and staff coordination',
      'Structured billing and record workflows',
    ],
  },
  {
    id: 'restaurant-ms',
    name: 'Restaurant Management System',
    category: 'Hospitality & Food Service',
    status: 'Planned',
    description:
      'Operational software for restaurants to manage table orders, kitchen coordination, menus, and daily billing efficiently.',
    features: [
      'Table and order management',
      'Kitchen order ticket (KOT) workflow',
      'Menu and inventory tracking',
    ],
  },
  {
    id: 'hotel-ms',
    name: 'Hotel Management System',
    category: 'Hospitality',
    status: 'Planned',
    description:
      'Property and guest management software designed to handle room bookings, front-desk check-ins, housekeeping status, and guest billing.',
    features: [
      'Room availability and reservation calendar',
      'Front-desk check-in and check-out',
      'Housekeeping and service status tracking',
    ],
  },
  {
    id: 'real-estate-ms',
    name: 'Real Estate Management System',
    category: 'Real Estate & Property',
    status: 'Planned',
    description:
      'Property and client management software built to organize listings, tenant or buyer enquiries, site visits, and lease/payment schedules.',
    features: [
      'Property listing and unit inventory',
      'Buyer and tenant enquiry tracking',
      'Site visit and agreement reminders',
    ],
  },
];

export const INDUSTRIES = [
  {
    id: 'education',
    name: 'Education',
    iconName: 'GraduationCap',
    summary:
      'Digital learning environments, campus administration portals, and reliable network infrastructure for schools, colleges, and training institutes.',
    solutions: [
      'Learning Management Systems and student portals',
      'Admissions, attendance, and academic workflow automation',
      'Campus Wi-Fi, server, and classroom IT infrastructure',
    ],
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    iconName: 'HeartPulse',
    summary:
      'Dependable appointment, patient coordination, and internal operations software designed with clarity, privacy, and reliability in mind.',
    solutions: [
      'Patient scheduling and front-desk coordination tools',
      'Internal staff and departmental workflow systems',
      'Secure local network and server architecture',
    ],
  },
  {
    id: 'retail-ecommerce',
    name: 'Retail & E-commerce',
    iconName: 'ShoppingBag',
    summary:
      'Fast, conversion-focused online storefronts, inventory synchronization, and customer engagement tools that help retail brands scale.',
    solutions: [
      'Custom e-commerce web platforms and product catalogs',
      'Inventory, order tracking, and CRM integrations',
      'Automated customer support and notification workflows',
    ],
  },
  {
    id: 'hospitality',
    name: 'Hospitality',
    iconName: 'UtensilsCrossed',
    summary:
      'Booking, guest experience, and operations systems for hotels, resorts, and restaurants seeking smoother day-to-day service.',
    solutions: [
      'Reservation, check-in, and property management tools',
      'Table ordering and kitchen coordination workflows',
      'Guest-facing websites and reliable property Wi-Fi',
    ],
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    iconName: 'Building2',
    summary:
      'Interactive property showcases, lead management pipelines, and tenant/unit administration tools for developers and agencies.',
    solutions: [
      'High-impact property listing websites and enquiry funnels',
      'CRM pipelines for buyer, broker, and site-visit tracking',
      'Unit inventory and lease administration systems',
    ],
  },
  {
    id: 'corporate-enterprises',
    name: 'Corporate & Enterprises',
    iconName: 'Briefcase',
    summary:
      'Custom internal software, intelligent process automation, and resilient enterprise networking tailored to complex organizational needs.',
    solutions: [
      'Bespoke internal dashboards, HRMS, and ERP modules',
      'AI-assisted document and workflow automation',
      'Enterprise network engineering and server management',
    ],
  },
  {
    id: 'startups',
    name: 'Startups',
    iconName: 'Rocket',
    summary:
      'Rapid, well-architected MVP development, product design, and scalable engineering to help founders validate and launch with confidence.',
    solutions: [
      'MVP scoping, UI/UX prototyping, and full-stack build',
      'SaaS architecture ready for iterative growth',
      'Launch-ready web presence and technical foundation',
    ],
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discover',
    shortDesc: 'Understand the business, requirements and objectives.',
    details:
      'We listen closely to your goals, operational challenges, target users, and constraints so every technical decision starts from real business clarity.',
  },
  {
    number: '02',
    title: 'Plan',
    shortDesc: 'Define scope, technology and development strategy.',
    details:
      'We map out the system architecture, feature priorities, milestones, and technology stack—giving you a transparent roadmap before coding begins.',
  },
  {
    number: '03',
    title: 'Design',
    shortDesc: 'Prepare user experience, layouts and visual direction.',
    details:
      'We craft clean wireframes, responsive interface layouts, and cohesive visual systems aligned with your brand and user workflows.',
  },
  {
    number: '04',
    title: 'Develop',
    shortDesc: 'Build the required solution.',
    details:
      'Our engineers build modular, maintainable frontend, backend, mobile, or infrastructure components with clean code and regular progress visibility.',
  },
  {
    number: '05',
    title: 'Test',
    shortDesc: 'Check functionality, usability, security and performance.',
    details:
      'We verify cross-device responsiveness, input validation, edge cases, security practices, and runtime performance prior to release.',
  },
  {
    number: '06',
    title: 'Launch',
    shortDesc: 'Prepare and release the solution.',
    details:
      'We handle deployment, environment configuration, domain readiness, and production checks for a smooth, dependable go-live.',
  },
  {
    number: '07',
    title: 'Support',
    shortDesc: 'Provide maintenance and continuous improvement when agreed.',
    details:
      'After launch, we remain available for agreed maintenance, monitoring, updates, and iterative enhancements as your business evolves.',
  },
];

export const WHY_CHOOSE_WEJAG = [
  {
    title: 'Innovation-Driven Thinking',
    description:
      'We combine modern software architecture, 3D/motion craft, and practical automation to build solutions that stand out.',
    iconName: 'Sparkles',
  },
  {
    title: 'Customer-Focused Solutions',
    description:
      'Every interface and workflow is shaped around the real needs of your business and the people using the software.',
    iconName: 'Users',
  },
  {
    title: 'Modern Technologies',
    description:
      'We build on proven, current-generation frameworks and tools that deliver speed, security, and long-term maintainability.',
    iconName: 'Cpu',
  },
  {
    title: 'Scalable Development',
    description:
      'Clean, modular codebases and thoughtful architecture ensure your platform can grow without costly rewrites.',
    iconName: 'TrendingUp',
  },
  {
    title: 'Practical Problem-Solving',
    description:
      'We focus on solving real operational bottlenecks rather than adding unnecessary complexity.',
    iconName: 'Wrench',
  },
  {
    title: 'Continuous Improvement',
    description:
      'From initial discovery through post-launch support, we refine, optimize, and iterate alongside your goals.',
    iconName: 'RefreshCw',
  },
];

// Clearly labelled placeholders until verified client portfolio items are supplied.
export const PROJECTS_PLACEHOLDERS = [
  {
    id: 'placeholder-web-platform',
    title: 'Project Showcase Placeholder — Corporate Web Platform',
    category: 'Web Development',
    isPlaceholder: true,
    status: 'Template Placeholder',
    description:
      'Placeholder entry for an upcoming WeJAG Technologies web platform case study. Replace with verified project summary, client-approved details, and screenshots.',
    tags: ['React', 'Tailwind CSS', 'SEO', 'Responsive UI'],
    details:
      'This slot is reserved for a verified web design and development project. No fabricated client metrics or testimonials are displayed.',
  },
  {
    id: 'placeholder-custom-software',
    title: 'Project Showcase Placeholder — Business Operations Software',
    category: 'Software Development',
    isPlaceholder: true,
    status: 'Template Placeholder',
    description:
      'Placeholder entry for a custom internal software or dashboard solution. Replace with actual deliverables and architecture overview.',
    tags: ['Node.js', 'React', 'REST API', 'Workflow'],
    details:
      'Reserved for a verified custom software case study once project documentation and visual assets are provided.',
  },
  {
    id: 'placeholder-mobile-app',
    title: 'Project Showcase Placeholder — Cross-Platform Mobile App',
    category: 'Mobile Apps',
    isPlaceholder: true,
    status: 'Template Placeholder',
    description:
      'Placeholder entry for an iOS and Android mobile application build. Replace with verified app screenshots and feature highlights.',
    tags: ['Mobile UI', 'Cross-Platform', 'API Integration'],
    details:
      'Reserved for a verified mobile application portfolio item.',
  },
  {
    id: 'placeholder-ai-automation',
    title: 'Project Showcase Placeholder — Intelligent Automation Pipeline',
    category: 'AI & Automation',
    isPlaceholder: true,
    status: 'Template Placeholder',
    description:
      'Placeholder entry for an AI-assisted workflow or business automation implementation. Replace with verified workflow details.',
    tags: ['Automation', 'Python', 'AI Integration'],
    details:
      'Reserved for a verified AI & Intelligent Automation case study.',
  },
  {
    id: 'placeholder-network-it',
    title: 'Project Showcase Placeholder — Enterprise Network & Server Setup',
    category: 'Network & IT',
    isPlaceholder: true,
    status: 'Template Placeholder',
    description:
      'Placeholder entry for a network engineering and server infrastructure deployment. Replace with approved topology and scope details.',
    tags: ['Networking', 'Server Setup', 'Security'],
    details:
      'Reserved for a verified Network Engineering & IT Solutions project.',
  },
];

export const FAQS = [
  {
    question: 'What does WeJAG Technologies do?',
    answer:
      'WeJAG Technologies is a technology solutions company focused on developing modern websites, mobile applications, custom software solutions, intelligent automation, SaaS products, and network & IT solutions that help businesses grow.',
  },
  {
    question: 'What services are available?',
    answer:
      'Our core services include Web Design & Development, Software Development, Mobile App Development, AI & Intelligent Automation, SaaS & Product Development, and Network Engineering & IT Solutions.',
  },
  {
    question: 'Can WeJAG develop custom software?',
    answer:
      'Yes. We design and build custom software tailored to your specific business workflows, operational requirements, and integration needs rather than forcing your team into rigid templates.',
  },
  {
    question: 'Does WeJAG develop mobile applications?',
    answer:
      'Yes. We develop mobile applications for iOS and Android, handling UI/UX design, application engineering, backend API integration, and release preparation.',
  },
  {
    question: 'How does the project process work?',
    answer:
      'We follow a structured seven-stage journey: 01 Discover, 02 Plan, 03 Design, 04 Develop, 05 Test, 06 Launch, and 07 Support. This keeps scope, quality, and progress transparent from start to finish.',
  },
  {
    question: 'How can a business request a quotation?',
    answer:
      'You can request a quotation by visiting our Contact page and submitting your project requirements, service interest, and contact details. Our team will review your enquiry and follow up.',
  },
  {
    question: 'How can someone contact the team?',
    answer:
      'Use the interactive contact form on our Contact page or click any "Let\'s Talk" button across the website to send a direct enquiry to the WeJAG Technologies team.',
  },
];
