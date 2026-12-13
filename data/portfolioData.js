export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : 'https://mehtabhussain.vercel.app');

export const profileData = {
  name: 'Mehtab Hussain',
  role: 'Full-Stack Web Developer',
  location: 'Lahore, Pakistan (UTC+5)',
  availability: 'Available for Freelance & Contract Projects',
  github: 'https://github.com/mahtabhussainofficial',
  linkedin: 'https://www.linkedin.com/in/mahtabhussainofficial/',
  email: 'mahtabhussainofficial@gmail.com',
  whatsapp: '+92 325 5513300',
  avatar: '/images/mehtab-portrait.jpg',
  tagline:
    'Building scalable web applications, reliable backend APIs, and data-driven software tailored for growing businesses.',
};

export const aboutData = {
  eyebrow: 'About Me',
  heading: 'Full-stack engineering, built end to end.',
  bioParagraphs: [
    "I'm Mehtab Hussain (also known as Mahtab Hussain / Mehtab Buttar), a Full-Stack Web Developer based in Lahore, Pakistan, building complete web applications from the user interface down to the database layer. I handle every stage of delivery — UI engineering, RESTful API design, relational data modeling, and cloud deployment.",
    'On the frontend, I craft fast, responsive interfaces with React, Next.js, JavaScript, and Tailwind CSS. On the backend, I engineer secure, maintainable systems using Python, FastAPI, Flask, PostgreSQL, SQLAlchemy, Pydantic, and JWT authentication — backed by Pytest, Docker, and Microsoft Azure.',
  ],
  stats: [
    {
      label: 'CURRENT',
      value: 'AbramSoft',
      caption: 'Web Developer Intern',
    },
    {
      label: 'PROJECTS',
      value: '4+',
      caption: 'Featured web & data builds',
    },
    {
      label: 'CERTIFIED',
      value: '3',
      caption: 'Harvard · freeCodeCamp · Cisco',
    },
    {
      label: 'TIMEZONE',
      value: 'UTC+5',
      caption: 'Lahore · Working Worldwide',
    },
  ],
  experience: [
    {
      role: 'Web Developer',
      company: 'AbramSoft (Pvt) Ltd',
      type: 'Internship',
      period: 'Oct 2026 – Present · 3 mos',
      location: 'Lahore, Punjab, Pakistan · On-site',
      current: true,
      highlights: [
        'Built Surah Games, an interactive puzzle game that teaches short surahs and duas in English, German, and Italian. Created the React interface for gameplay and the FastAPI and PostgreSQL backend for user authentication, score tracking, and dashboard analytics.',
        'Built the Kids Zone module for Lokvirsa, a Punjabi language learning platform, from the React interface to the content delivery and progress-tracking APIs, working with the team through Git.',
      ],
    },
    {
      role: 'Customer Service Representative',
      company: 'The Lead Matrix',
      type: 'Full-time',
      period: 'Jul 2026 – Sep 2026 · 3 mos',
      location: 'Lahore, Punjab, Pakistan · On-site',
      current: false,
      highlights: [
        'Conducted outbound calls to potential clients, promoted company products, and consistently achieved monthly sales targets.',
        'Identified customer needs, handled objections professionally, and converted leads into successful sales.',
      ],
    },
  ],
  education: [
    {
      degree: 'Bachelor of Science in Computer Science, Artificial Intelligence',
      institution: 'Virtual University of Pakistan (VU)',
      period: 'Aug 2026 – Aug 2030',
      grade: 'In Progress',
      inProgress: true,
    },
    {
      degree: 'Intermediate of Computer Science, Computer Science',
      institution: 'Government College Of Science Lahore',
      period: 'Jan 2025 – Jan 2026',
      grade: 'Grade: A (931/1200)',
      inProgress: false,
    },
    {
      degree: 'Matric, Computer Science',
      institution: 'The Educators',
      period: 'Jan 2023 – Jan 2024',
      grade: 'Grade: A+ (1004/1200)',
      inProgress: false,
    },
  ],
  certifications: [
    {
      title: 'CS50P: Introduction to Programming with Python',
      issuer: 'Harvard University',
    },
    {
      title: 'Responsive Web Design',
      issuer: 'freeCodeCamp',
    },
    {
      title: 'Introduction to Data Science',
      issuer: 'Cisco Networking Academy',
    },
  ],
};

export const servicesData = [
  {
    slug: 'web-design',
    title: 'Web Design',
    shortDesc:
      'Conversion-focused, responsive interfaces designed to establish trust and guide clients toward clear actions.',
    fullDesc:
      'Clean, modern UI/UX design tailored for SaaS products, service businesses, and startups. Every layout prioritizes accessibility, mobile responsiveness, fast visual hierarchy, and brand consistency.',
    deliverables: [
      'Responsive desktop and mobile UI layouts',
      'Design system with typography, color tokens, and reusable components',
      'Interactive prototypes and conversion-focused landing page structure',
      'Developer-ready handoff or direct Tailwind CSS implementation',
    ],
    techUsed: ['Tailwind CSS', 'Figma', 'HTML5', 'CSS3', 'Framer Motion'],
    timeline: '1–2 Weeks',
    icon: 'Palette',
    image: '/images/services/web-design.jpg',
  },
  {
    slug: 'application-development',
    title: 'Application Development',
    shortDesc:
      'End-to-end full-stack applications with secure authentication, clean data models, and production deployment.',
    fullDesc:
      'Complete web application engineering from database schema design and REST APIs to interactive frontends and containerized deployments. Built for maintainability, speed, and real-world business workflows.',
    deliverables: [
      'Database architecture, migrations, and ORM data models',
      'Authenticated RESTful backend services with validation',
      'Interactive frontend dashboards and role-based workflows',
      'Dockerized setup and CI/CD deployment pipeline',
    ],
    techUsed: ['FastAPI', 'React.js', 'PostgreSQL', 'SQLAlchemy', 'Docker'],
    timeline: '3–6 Weeks',
    icon: 'Layers',
    image: '/images/services/application-development.jpg',
  },
  {
    slug: 'web-development',
    title: 'Web Development',
    shortDesc:
      'Fast, SEO-friendly marketing sites, portfolios, and custom web platforms engineered with modern frameworks.',
    fullDesc:
      'Production-grade websites built with Next.js, React, or server-rendered Python templates. Focused on Core Web Vitals, semantic HTML, clean routing, and seamless dark/light user experiences.',
    deliverables: [
      'Responsive multi-page or hybrid single-page architecture',
      'SEO metadata, Open Graph setup, and performance optimization',
      'CMS or centralized structured content integration',
      'Cross-browser testing and production hosting setup',
    ],
    techUsed: ['Next.js', 'React.js', 'JavaScript', 'Tailwind CSS', 'Jinja2'],
    timeline: '2–3 Weeks',
    icon: 'Code2',
    image: '/images/services/web-development.jpg',
  },
  {
    slug: 'custom-software-development',
    title: 'Custom Software Development',
    shortDesc:
      'Tailored internal tools, workflow automation utilities, and backend systems built around your exact operations.',
    fullDesc:
      'Bespoke software solutions designed to eliminate repetitive manual work, connect disparate systems, and enforce business rules reliably with thorough automated testing and structured logging.',
    deliverables: [
      'Requirements discovery and technical architecture specification',
      'Custom Python/API services, CLI tools, or internal admin portals',
      'Automated test suite with Pytest and API documentation',
      'Deployment scripts, monitoring logs, and handover documentation',
    ],
    techUsed: ['Python', 'FastAPI', 'Flask', 'Pydantic', 'Pytest'],
    timeline: '2–5 Weeks',
    icon: 'Cpu',
    image: '/images/services/custom-software-development.jpg',
  },
  {
    slug: 'business-analytics',
    title: 'Business Analytics',
    shortDesc:
      'Actionable data pipelines, exploratory analysis, and visual reporting dashboards that turn raw data into decisions.',
    fullDesc:
      'Structured data cleaning, statistical trend analysis, and interactive reporting for operations, finance, and real estate datasets—helping stakeholders spot bottlenecks and growth opportunities clearly.',
    deliverables: [
      'Cleaned and validated datasets from CSV, SQL, or API sources',
      'Exploratory analysis notebooks with documented findings',
      'KPI visualizations and executive summary charts',
      'Repeatable Python scripts for ongoing reporting',
    ],
    techUsed: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Jupyter'],
    timeline: '1–3 Weeks',
    icon: 'BarChart3',
    image: '/images/services/business-analytics.jpg',
  },
];

export const projectsData = [
  {
    slug: 'gupshup',
    title: 'Gupshup',
    category: 'Social platform · Full-stack application',
    shortDesc:
      'A full-stack social discussion platform powered by FastAPI, PostgreSQL, SQLAlchemy, and containerized Docker workflows.',
    fullOverview:
      'Gupshup is a full-stack social application built to support real-time community discussions, structured user profiles, and clean RESTful API communication backed by PostgreSQL and containerized deployment.',
    problemSolved:
      'Many lightweight community platforms suffer from tightly coupled monoliths and fragile database migrations. Gupshup separates API validation, relational persistence, and environment packaging for predictable scaling.',
    keyFeatures: [
      'RESTful API architecture built with FastAPI and strict Pydantic schemas',
      'Relational PostgreSQL data modeling using SQLAlchemy ORM',
      'User authentication, post feeds, and structured interaction endpoints',
      'Dockerized application environment for consistent local and cloud runs',
    ],
    techStack: ['FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Docker'],
    liveUrl: 'https://gupshup-demo.example.com',
    githubUrl: 'https://github.com/mahtabhussainofficial/gupshup',
    featured: true,
    filterGroup: 'Web Apps',
    image: '/images/projects/gupshup.jpg',
  },
  {
    slug: 'business-expense-tracker',
    title: 'Business Expense Tracker',
    category: 'Business finance · Role-based access',
    shortDesc:
      'A multi-role business finance web app for tracking expenses, approvals, and category insights with interactive charts.',
    fullOverview:
      'Designed for small teams and finance managers, Business Expense Tracker centralizes expense logging, role-based approval permissions, and visual monthly spending breakdowns in a clean web dashboard.',
    problemSolved:
      'Spreadsheet-based expense tracking creates version conflicts and lacks accountability. This platform enforces role-based access controls and gives leadership immediate visibility into spending patterns.',
    keyFeatures: [
      'Role-based access control separating employees, reviewers, and admins',
      'Structured expense categorization and audit-ready SQLite persistence',
      'Interactive spending trend and category charts via Chart.js',
      'Server-rendered Flask workflows with clean validation feedback',
    ],
    techStack: ['Flask', 'SQLAlchemy', 'SQLite', 'Chart.js'],
    liveUrl: 'https://expense-tracker-demo.example.com',
    githubUrl: 'https://github.com/mahtabhussainofficial/business-expense-tracker',
    featured: true,
    filterGroup: 'Web Apps',
    image: '/images/projects/business-expense-tracker.jpg',
  },
  {
    slug: 'real-estate-data-analysis',
    title: 'Real Estate Data Analysis',
    category: 'Data analysis · Property trends',
    shortDesc:
      'Exploratory property market analysis uncovering pricing drivers, regional trends, and valuation outliers.',
    fullOverview:
      'An analytical study of residential real estate listings using Python data tooling to clean raw market records, evaluate price-per-square-foot distributions, and surface neighborhood-level pricing dynamics.',
    problemSolved:
      'Raw property listing datasets contain missing attributes, inconsistent units, and skewed outliers that distort pricing decisions. The pipeline standardizes records and highlights reliable market signals.',
    keyFeatures: [
      'Automated missing-value handling, outlier filtering, and feature normalization',
      'Statistical summaries across property types, sizes, and locations',
      'Reproducible Jupyter notebooks documenting methodology and insights',
      'Clear visual comparisons of pricing correlations and regional trends',
    ],
    techStack: ['Python', 'Pandas', 'NumPy', 'Jupyter'],
    liveUrl: 'https://real-estate-analysis-demo.example.com',
    githubUrl: 'https://github.com/mahtabhussainofficial/real-estate-data-analysis',
    featured: true,
    filterGroup: 'Data & Python',
    image: '/images/projects/real-estate-data-analysis.jpg',
  },
  {
    slug: 'smart-file-organizer',
    title: 'Smart File Organizer',
    category: 'Python utility · File management',
    shortDesc:
      'An automated Python CLI utility that categorizes cluttered directories safely with structured operation logging.',
    fullOverview:
      'Smart File Organizer automates repetitive directory cleanup by inspecting file extensions, routing documents/media/archives into structured folders, and maintaining traceable audit logs of every move.',
    problemSolved:
      'Manual file sorting wastes time and risks accidental overwrites. The utility applies deterministic classification rules, collision-safe naming, and detailed logs so every operation is auditable.',
    keyFeatures: [
      'Rule-based file classification across documents, images, code, and archives',
      'Collision-safe file handling to prevent accidental data overwrites',
      'Structured execution and error tracking using Python Logging',
      'Lightweight, zero-bloat CLI design ready for scheduled automation',
    ],
    techStack: ['Python', 'Logging'],
    liveUrl: 'https://smart-file-organizer-demo.example.com',
    githubUrl: 'https://github.com/mahtabhussainofficial/smart-file-organizer',
    featured: true,
    filterGroup: 'Data & Python',
    image: '/images/projects/smart-file-organizer.jpg',
  },
];

export const techStackGroups = [
  {
    category: 'Backend & APIs',
    summary:
      'Fast, type-safe RESTful services and server logic designed for predictable business rules.',
    items: ['Python', 'FastAPI', 'Flask', 'Pydantic', 'REST APIs'],
  },
  {
    category: 'Frontend',
    summary:
      'Responsive interfaces and component systems crafted for clarity, speed, and accessibility.',
    items: ['JavaScript', 'HTML5', 'CSS3', 'Jinja2', 'Tailwind CSS', 'React.js'],
  },
  {
    category: 'Databases & ORM',
    summary:
      'Structured relational schemas, clean ORM abstractions, and versioned database migrations.',
    items: ['PostgreSQL', 'SQLite', 'SQLAlchemy', 'Alembic'],
  },
  {
    category: 'Testing & DevOps',
    summary:
      'Automated tests, containerized environments, and reliable cloud CI/CD delivery.',
    items: ['Pytest', 'Postman', 'Git', 'GitHub Actions', 'Docker', 'Microsoft Azure'],
  },
  {
    category: 'Data Analysis',
    summary:
      'Data cleaning, statistical exploration, and visual reporting for actionable business insights.',
    items: ['Pandas', 'NumPy', 'Matplotlib', 'Jupyter'],
  },
];

export const techDetailsMap = {
  Python: 'Core backend and scripting language for APIs, data pipelines, and automation utilities.',
  FastAPI: 'High-performance async REST APIs with automatic OpenAPI docs and strict type validation.',
  Flask: 'Lightweight server-rendered web apps, role-based dashboards, and modular blueprints.',
  Pydantic: 'Runtime request/response schema validation and clean data serialization.',
  'REST APIs': 'Predictable, well-documented HTTP endpoints with JWT auth and proper status handling.',
  JavaScript: 'Interactive client logic, state management, and modern ES6+ web applications.',
  HTML5: 'Semantic, accessible document structure optimized for SEO and screen readers.',
  CSS3: 'Responsive layouts, custom animations, and crisp cross-browser styling.',
  Jinja2: 'Dynamic server-side HTML templating for Flask web applications.',
  'Tailwind CSS': 'Utility-first design systems with dark/light theming and consistent spacing.',
  'React.js': 'Component-driven user interfaces, interactive dashboards, and Next.js applications.',
  PostgreSQL: 'Primary relational database for structured schemas, joins, and production persistence.',
  SQLite: 'Lightweight embedded SQL database for local tools and rapid prototyping.',
  SQLAlchemy: 'Clean ORM data modeling, relationships, and query composition in Python.',
  Alembic: 'Version-controlled database schema migrations for safe production updates.',
  Pytest: 'Automated unit and integration test suites to verify API and business logic.',
  Postman: 'End-to-end API collection testing, environment variables, and endpoint verification.',
  Git: 'Clean branching workflows, code reviews, and collaborative version control.',
  'GitHub Actions': 'Automated CI/CD pipelines for linting, testing, and deployment.',
  Docker: 'Containerized application environments for consistent local and cloud runs.',
  'Microsoft Azure': 'Cloud hosting, environment configuration, and production app deployment.',
  Pandas: 'Data cleaning, transformation, aggregation, and tabular analysis in Python.',
  NumPy: 'Fast numerical computations, array operations, and statistical preprocessing.',
  Matplotlib: 'Clear trend charts, distribution plots, and analytical visualizations.',
  Jupyter: 'Reproducible exploratory data analysis notebooks with documented findings.',
};

export const workflowSteps = [
  {
    step: '01',
    title: 'Discovery & Scope',
    description:
      'Clarify business goals, user workflows, technical constraints, and delivery milestones before writing code.',
    phase: 'Discovery & Scoping',
    checkpoints: [
      'Requirements & core user-flow mapping',
      'Feature prioritization & technical feasibility check',
      'Clear milestone schedule & delivery plan',
    ],
  },
  {
    step: '02',
    title: 'System Design',
    description:
      'Model relational database schemas, API contracts, and responsive UI architecture for clean scalability.',
    phase: 'Architecture & Design',
    checkpoints: [
      'PostgreSQL schema & SQLAlchemy data modeling',
      'REST API contracts & role-based auth design',
      'Responsive UI structure & component hierarchy',
    ],
  },
  {
    step: '03',
    title: 'Build & Verify',
    description:
      'Develop modular backend and frontend features backed by automated Pytest suites and API verification.',
    phase: 'Engineering & QA',
    checkpoints: [
      'Iterative frontend & API implementation',
      'Automated Pytest & Postman endpoint verification',
      'Staging previews for continuous client feedback',
    ],
  },
  {
    step: '04',
    title: 'Deploy & Handover',
    description:
      'Ship via Docker and CI/CD pipelines with clear documentation, clean repos, and post-launch support.',
    phase: 'Production Launch',
    checkpoints: [
      'Dockerized production build & cloud deployment',
      'Environment hardening, logging & monitoring',
      'Clean Git repository & technical handover docs',
    ],
  },
];

export function getServiceBySlug(slug) {
  return servicesData.find((service) => service.slug === slug) || null;
}

export function getProjectBySlug(slug) {
  return projectsData.find((project) => project.slug === slug) || null;
}
