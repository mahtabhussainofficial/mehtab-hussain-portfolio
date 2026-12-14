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
      value: '5',
      caption: 'Featured builds & tools',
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
    slug: 'mehtab-hussain-portfolio',
    title: 'Mehtab Hussain Portfolio',
    category: 'Personal brand · Web application',
    status: 'Completed',
    shortDesc:
      'My personal portfolio site built with Next.js 15, React 19, Tailwind CSS, and Framer Motion, with separate case study pages for every project and service.',
    fullOverview: [
      'I built this portfolio to replace a basic one-page site. Every project and service has its own page under /projects/[slug] and /services/[slug], so anyone checking my work can read how a project was actually built instead of guessing from a two-line card.',
      'It runs on the Next.js 15 App Router and React 19, and all pages are pre-rendered as static HTML at build time on Vercel.',
    ],
    problemSolved: [
      'I did not want to hook up a headless CMS or database just to edit my own bio or add a new project. Keeping everything in a single file (data/portfolioData.js) means updating experience or publishing a new case study takes one edit and a git push.',
      'I also wanted dark and light mode without the page flashing on load, separate layouts for mobile and desktop project cards so touch users do not miss hover text, and clean metadata so Google and link previews pick up each project properly.',
    ],
    keyFeatures: [
      'Static pages generated at build time for /projects/[slug] and /services/[slug] using generateStaticParams',
      'Dark and light theme switching with next-themes and Tailwind CSS',
      'Tabbed About section for Overview, Work Experience, Education, and Certifications',
      'Dedicated mobile card layout alongside desktop hover-reveal cards in Framer Motion',
      'Dynamic sitemap.xml, robots.txt, Open Graph tags, and JSON-LD schema per page',
      'Self-hosted Plus Jakarta Sans font and optimized images via next/image',
    ],
    architectureNotes:
      'All content lives in data/portfolioData.js and feeds the home page, dynamic [slug] routes, Open Graph metadata, and sitemap at build time. UI components stay purely presentational, and Vercel handles builds and deployments straight from GitHub.',
    techStack: ['Next.js 15', 'React 19', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
    liveUrl: 'https://mahtabhussain.vercel.app/',
    githubUrl: 'https://github.com/mahtabhussainofficial/mehtab-hussain-portfolio',
    featured: true,
    filterGroup: 'Web Apps',
    image: '/images/projects/mehtab-portfolio.jpg',
  },
  {
    slug: 'gupshup-community',
    title: 'Gupshup Community',
    category: 'Developer community · Full-stack web app',
    status: 'Completed',
    shortDesc:
      'A community platform for students and developers to ask questions, share project showcases, and help each other—built with FastAPI, PostgreSQL 16, Jinja2, Docker, and Azure Container Apps.',
    fullOverview: [
      'Gupshup Community is a full-stack community platform for students and developers built with FastAPI, PostgreSQL 16, SQLAlchemy 2, and Jinja2. Members can post discussions, coding questions with accepted answers, and project showcases with demo or repository links across five topics (General, Web development, AI & ML, Data & databases, and Career & study).',
      'It also includes a searchable member directory, profile pages with custom avatars, password recovery, account deletion with cascading cleanup, and a 65-test PostgreSQL-backed Pytest suite—containerized with Docker, published via GitHub Actions to GHCR, and deployed live on Azure Container Apps.',
    ],
    problemSolved: [
      'In many web apps, server-rendered pages and JSON APIs duplicate validation and permission logic, which makes it easy to leak private drafts or allow inconsistent writes. Here, the Jinja2 templates stay thin and the vanilla JavaScript client calls the exact same FastAPI endpoints used by external API clients.',
      'To enforce real PostgreSQL constraints—such as timezone-aware timestamps and a partial unique index allowing at most one accepted answer per question—the 65-test Pytest suite runs against a real PostgreSQL database in CI rather than SQLite, alongside failed-login throttling, CSP/security headers, and Pillow image validation.',
    ],
    keyFeatures: [
      'Discussions, Q&A with single accepted answers (enforced by a PostgreSQL partial unique index), and project showcases with repo/demo links',
      'Topic filtering, full feed search, sorting (newest, oldest, most liked, most replies), and X-Total-Count paginated lists',
      'JWT authentication (login by email or username) with bcrypt hashing, failed-login throttling (8 attempts / 15 min), and account deletion',
      'Member directory, user profiles, and Pillow-validated 400x400 JPEG avatars served from a dedicated /media path',
      'Expiring single-use SHA-256 password reset tokens with pluggable console and SMTP email delivery',
      '65 PostgreSQL-backed Pytest tests, Alembic schema-sync checks, GitHub Actions CI/GHCR builds, and Azure Container Apps hosting',
    ],
    architectureNotes:
      'Thin Jinja2 pages serve the UI while vanilla JavaScript calls the FastAPI JSON API using fetch() and XSS-safe textContent rendering. Requests pass through Pydantic 2 validation, JWT auth, and SQLAlchemy 2 sessions backed by PostgreSQL 16 with composite feed indexes and Alembic migrations, running on Uvicorn inside Docker on Azure Container Apps.',
    techStack: ['FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Docker', 'Azure'],
    liveUrl: 'https://gupshup.blacktree-a2b26761.centralindia.azurecontainerapps.io/',
    githubUrl: 'https://github.com/mahtabhussainofficial/Gupshup-community',
    featured: true,
    filterGroup: 'Web Apps',
    image: '/images/projects/gupshup-community.png',
  },
  {
    slug: 'lokvirsa',
    title: 'LokVirsa',
    category: 'EdTech platform · Multi-script Punjabi',
    status: 'In Progress',
    shortDesc:
      'A Punjabi learning platform for kids supporting Shahmukhi (RTL), Gurmukhi (LTR), and Roman Punjabi, built with Next.js, FastAPI, PostgreSQL, and Supabase RLS.',
    fullOverview: [
      'LokVirsa is a Punjabi learning platform I am building at AbramSoft, starting with a Kids Zone for children and diaspora families. It teaches Punjabi alphabets, everyday words, and short guided lessons across Shahmukhi (right-to-left), Gurmukhi (left-to-right), and Roman Punjabi.',
      'The project has a Next.js and TypeScript frontend paired with a Python FastAPI backend, async SQLAlchemy, Alembic migrations, and Supabase PostgreSQL with Row Level Security.',
    ],
    problemSolved: [
      'Punjabi is not written in one script. Families in Pakistan read Shahmukhi (RTL), families in India or abroad often read Gurmukhi (LTR), and younger kids start with Roman Punjabi. Because of that, every alphabet letter, word, and lesson in the database has to store all three scripts with proper letter ordering and text direction.',
      'We also needed to make sure public learning APIs never expose draft content. Public endpoints run with SET LOCAL ROLE anon so PostgreSQL RLS only returns published records, and lesson publishing goes through an internal CLI that checks dependencies before anything goes live.',
    ],
    keyFeatures: [
      'Multi-script data model for Shahmukhi (RTL), Gurmukhi (LTR), and Roman Punjabi with per-script letter order and pronunciation notes',
      'Next.js App Router and TypeScript Kids Zone UI for categories, alphabets, vocabulary, and word details',
      'FastAPI /api/v1 backend with Pydantic validation, Supabase JWT verification, and batched lesson-step queries to avoid N+1 loads',
      'Async PostgreSQL + SQLAlchemy/asyncpg with Alembic migrations and Row Level Security policies',
      'Idempotent UUIDv5 seed loader (categories, alphabets, vocabulary, lessons) that safely inserts drafts with ON CONFLICT DO NOTHING',
      'Internal editorial publishing CLI using a separate PUBLISH_DATABASE_URL, dependency checks, and edit-invalidation triggers',
    ],
    architectureNotes:
      'LokVirsa runs as a monorepo separating the Next.js + TypeScript frontend from a modular FastAPI backend. Public learning routes query PostgreSQL under the anon role so RLS enforces published-only reads, while user profiles verify Supabase JWTs and editorial publishing runs from a separate CLI.',
    techStack: ['Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Supabase'],
    liveUrl: null,
    githubUrl: null,
    featured: true,
    filterGroup: 'Web Apps',
    image: '/images/projects/lokvirsa.png',
  },
  {
    slug: 'real-estate-analysis',
    title: 'Pakistan Real Estate Analysis',
    category: 'Data Analysis · Python & Pandas',
    status: 'Completed',
    shortDesc:
      'End-to-end exploratory data analysis of 500 property listings across five Pakistani cities using Python, Pandas, NumPy, Matplotlib, and ReportLab.',
    fullOverview: [
      'An end-to-end data analysis project built in Python and Jupyter Notebook to investigate what drives property prices across Lahore, Karachi, Islamabad, Faisalabad, and Multan, which market segments dominate inventory, and how listing data quality affects pricing accuracy.',
      'Starting from a reproducible 500-row synthetic dataset (NumPy seed 42) with injected missing values and duplicate listings, the pipeline audits and cleans the data into 495 verified records and outputs 10 CSV summary tables, 12 Matplotlib visualizations, and a 5-page executive PDF report.',
    ],
    problemSolved: [
      'Raw property portals often suffer from missing prices, missing room counts, and duplicate re-listings with new IDs. Using a single overall median to fill missing values would distort small flats and plots, so missing bedrooms, bathrooms, and parking are imputed by property-type median while missing prices are estimated using the city-and-type median price per Marla.',
      'Total listing price is heavily skewed by property size (size-price correlation of 0.81, with 9.1% high-price outliers). Normalizing to price per Marla exposed true city and commercial-segment premiums—showing Islamabad leading at PKR 38.6M average (PKR 4.06M/Marla) versus Faisalabad at PKR 13.9M, while 44.0% of inventory sits in the PKR 10M–30M mid-range.',
    ],
    keyFeatures: [
      'Reproducible 500-row dataset generator (15 columns) with realistic missingness and duplicate edge cases',
      'Group-wise imputation (by property type and city) and ID-agnostic duplicate detection reducing 500 rows to 495 clean records',
      'Feature engineering for price per Marla, property age, listing month, and Budget/Mid-range/Premium/Luxury bands',
      'Multi-dimensional EDA with GroupBy rankings, pivot tables, cross-tabulations, correlation heatmaps, and time-series resampling',
      '12 publication-ready Matplotlib charts, 10 exported CSV summary tables, and an automated 5-page ReportLab PDF report',
      'Clear business recommendations and documented methodology limitations',
    ],
    architectureNotes:
      'Structured as a reproducible Jupyter Notebook pipeline (real_estate_analysis.ipynb) backed by Pandas 3, NumPy 2.4, Matplotlib 3.10, and ReportLab. Running all cells regenerates data/raw, data/processed/cleaned_properties.csv, 10 summary tables, 12 PNG charts, and the final PDF management report.',
    techStack: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Jupyter'],
    liveUrl: null,
    githubUrl: 'https://github.com/mahtabhussainofficial/Real-Estate-Analysis',
    featured: true,
    filterGroup: 'Data Analysis',
    image: '/images/projects/real-estate-analysis.png',
  },
  {
    slug: 'dispatch-email-automation',
    title: 'Dispatch — Bulk Email Tool',
    category: 'Automation · FastAPI web app',
    status: 'Completed',
    shortDesc:
      'A multi-user bulk CSV emailer built with FastAPI, Pandas, SMTP TLS, and Tailwind CSS—featuring live per-recipient previews, dry-run testing, attachments, and delivery reports.',
    fullOverview: [
      'Dispatch is a lightweight, self-hosted bulk email workspace built on Python, FastAPI, and Pandas. Users upload a CSV contact list, customize the subject and HTML body with {name} placeholders, inspect a live rendered email preview for any recipient, and send campaigns through their own SMTP account.',
      'It is deployed live on Vercel Serverless Python with per-request credential handling so anyone can use the tool safely without storing passwords or exposing recipient logs across sessions.',
    ],
    problemSolved: [
      'Manual bulk outreach from spreadsheets is slow and error-prone, while heavy marketing suites are overkill for small teams. Dispatch turns a Python SMTP script into a clean browser workspace with CSV validation, optional file attachments, 2-attempt retry handling, and a Dry Run simulation mode.',
      'Deploying a multi-user SMTP tool publicly also introduces security risks if credentials or delivery logs are shared on disk. Credentials are passed per request over HTTPS and never persisted, while delivery results return directly in the caller’s browser session and server logging adapts cleanly to Vercel’s read-only filesystem.',
    ],
    keyFeatures: [
      'Multi-user SMTP sender settings (Gmail App Password or custom SMTP host/port) handled per request with zero credential storage',
      'Pandas CSV upload & validation (name and email columns) plus one-click sample CSV download',
      'Live per-recipient HTML email preview with {name} personalization and subject rendering',
      'Live Send and Dry Run toggle, optional file attachments, and 2-attempt SMTP TLS retry logic',
      'Per-recipient Delivery Report showing sent, simulated, or failed status in real time',
      'Deployed on Vercel Serverless Python with /health check and Dockerfile support',
    ],
    architectureNotes:
      'FastAPI serves the Jinja2 + Tailwind CSS workspace and exposes /api/preview-csv, /api/preview-email, /api/send, and /api/sample-csv. Uploaded CSVs and attachments are processed via temporary files and cleaned up immediately after each request.',
    techStack: ['FastAPI', 'Python', 'Pandas', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://dispatch-ashy-alpha.vercel.app/',
    githubUrl: 'https://github.com/mahtabhussainofficial/email-automation-system',
    featured: true,
    filterGroup: 'Automation',
    image: '/images/projects/dispatch.png',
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
