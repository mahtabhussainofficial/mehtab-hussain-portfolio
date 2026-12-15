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
    "I'm Mehtab Hussain, a Full-Stack Web Developer based in Lahore, Pakistan, building complete web applications from the user interface down to the database layer. I handle every stage of delivery — UI engineering, RESTful API design, relational data modeling, and cloud deployment.",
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
      value: '6',
      caption: 'Web apps, tools & analytics',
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
      period: 'Aug 2026 – Present',
      location: 'Lahore, Punjab, Pakistan · On-site',
      current: true,
      highlights: [
        'Implemented responsive UI components using React to enhance user engagement and accessibility across devices.',
        'Collaborated with backend developers to design RESTful API endpoints and integrated third-party APIs to streamline data exchange.',
        'Assisted in designing database schemas and writing SQL queries to support dynamic content rendering and data management.',
        'Automated deployment processes with Docker and CI/CD pipelines, accelerating release consistency.',
      ],
    },
    {
      role: 'Customer Service Representative',
      company: 'The Lead Matrix',
      type: 'Full-time',
      period: 'May 2026 – Jul 2026',
      location: 'Lahore, Punjab, Pakistan · On-site',
      current: false,
      highlights: [
        'Resolved complex client issues by coordinating with technical support, reducing escalation rates by 10%.',
        'Collaborated with sales and marketing teams to streamline lead qualification processes and improve conversion efficiency.',
        'Conducted root cause analysis on recurring service issues and authored knowledge base articles to reduce repeat support tickets.',
      ],
    },
  ],
  education: [
    {
      degree: 'Bachelor of Science in Computer Science',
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
    slug: 'web-design-development',
    title: 'Web Design & Development',
    audience: 'Founders, agencies & service businesses',
    shortDesc:
      'Fast, responsive websites, portfolios, and landing pages built with Next.js and Tailwind CSS for Core Web Vitals, SEO, and clear conversion.',
    fullDesc:
      'I design and build production websites from layout to deployment using Next.js, React, and Tailwind CSS. Every page is engineered for fast First Contentful Paint, clean mobile usability, semantic HTML, structured JSON-LD metadata, and maintainable content.',
    problemsSolved: [
      'Slow, bloated templates or heavy CMS themes that hurt Google rankings and lose mobile visitors before the page finishes loading.',
      'Desktop-first cards with hover-only text that break or hide key information on phones and tablets.',
      'Inconsistent link previews, missing canonical URLs, and weak structured data for search and AI answer engines.',
    ],
    processSteps: [
      { step: '01', title: 'Structure & Wireframe', desc: 'Map page hierarchy, clear CTAs, and mobile-first breakpoints.' },
      { step: '02', title: 'UI & Motion System', desc: 'Build accessible light/dark components in Tailwind CSS and Framer Motion.' },
      { step: '03', title: 'SSG & SEO/AEO', desc: 'Pre-render static HTML with Open Graph, sitemap.xml, and JSON-LD schemas.' },
      { step: '04', title: 'Speed Audit & Launch', desc: 'Optimize fonts and images via next/image and deploy on Vercel.' },
    ],
    deliverables: [
      'Responsive desktop, tablet, and mobile UI layouts with separate touch-friendly card behavior',
      'Next.js App Router static generation (SSG) for sub-second page loads',
      'Technical SEO, Open Graph link previews, dynamic sitemap.xml, and JSON-LD schema',
      'Accessible dark/light theme support without initial load flicker',
    ],
    techUsed: ['Next.js 15', 'React 19', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
    relatedProjects: ['mehtab-hussain-portfolio'],
    timeline: '1–3 Weeks',
    icon: 'Palette',
    image: '/images/services/web-design-development.jpg',
    faqs: [
      {
        q: 'How fast do Next.js static sites load?',
        a: 'Pages are pre-rendered as static HTML at build time with optimized next/image assets and self-hosted fonts, eliminating server-render wait times.',
      },
      {
        q: 'Can I update text and projects without a heavy CMS?',
        a: 'Yes. Content can be centralized in a single structured data module so updates take one edit and a git push.',
      },
    ],
  },
  {
    slug: 'full-stack-application-development',
    title: 'Full-Stack Application Development',
    audience: 'Product startups & growing platforms',
    shortDesc:
      'End-to-end web products from relational PostgreSQL schemas and secure APIs to responsive frontends and Dockerized cloud hosting.',
    fullDesc:
      'I build complete web applications where frontend interfaces, backend validation, relational data modeling, and cloud deployment work as one coherent system. Built for real-world multi-user workflows, strict permission boundaries, and long-term maintainability.',
    problemsSolved: [
      'Disconnected frontend and backend teams duplicating validation rules, leading to inconsistent writes or leaked draft records.',
      'Database schemas that slow down as traffic grows because indexes, N+1 queries, and pagination were ignored early on.',
      'Fragile manual deployments that break between local development and production servers.',
    ],
    processSteps: [
      { step: '01', title: 'Data Modeling', desc: 'Design normalized PostgreSQL tables, constraints, and Alembic migrations.' },
      { step: '02', title: 'API & Auth Layer', desc: 'Build FastAPI endpoints with Pydantic validation, JWT auth, and RLS.' },
      { step: '03', title: 'Frontend Integration', desc: 'Connect React, Next.js, or Jinja2 interfaces to one shared API contract.' },
      { step: '04', title: 'Docker & Cloud Ship', desc: 'Verify with PostgreSQL Pytest suites and deploy via Docker on Azure or Vercel.' },
    ],
    deliverables: [
      'PostgreSQL schema design, composite indexes, and Alembic versioned migrations',
      'JWT or Supabase authentication with role-based permissions and Row Level Security',
      'Interactive React/Next.js or thin server-rendered Jinja2 frontends',
      'Dockerized containers, GitHub Actions CI, and Azure or Vercel deployment',
    ],
    techUsed: ['Next.js', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Docker'],
    relatedProjects: ['gupshup-community', 'lokvirsa'],
    timeline: '3–6 Weeks',
    icon: 'Layers',
    image: '/images/services/full-stack-application-development.jpg',
    faqs: [
      {
        q: 'Do you handle both frontend and backend?',
        a: 'Yes. I build the database schema, REST API, authentication, frontend UI, automated tests, and production deployment end to end.',
      },
      {
        q: 'How do you prevent data leaks between public and private content?',
        a: 'Visibility rules are enforced at the API and database layer (such as PostgreSQL Row Level Security or owner-scoped queries), never only in frontend code.',
      },
    ],
  },
  {
    slug: 'backend-api-development',
    title: 'Backend & API Development',
    audience: 'Web, mobile & SaaS engineering teams',
    shortDesc:
      'Type-safe RESTful APIs in Python and FastAPI with Pydantic validation, JWT auth, rate limiting, and real PostgreSQL Pytest suites.',
    fullDesc:
      'I engineer reliable backend services using FastAPI, Flask, SQLAlchemy 2, and PostgreSQL. Every endpoint enforces strict Pydantic request/response schemas, password hashing, throttling, and database constraints tested against a real PostgreSQL instance.',
    problemsSolved: [
      'Unvalidated API payloads and missing database constraints causing silent data corruption in production.',
      'Testing only against SQLite, which hides real PostgreSQL behaviors like partial unique indexes and timezone-aware timestamps.',
      'Missing brute-force protection, insecure password reset flows, or unpaginated list endpoints.',
    ],
    processSteps: [
      { step: '01', title: 'API Contract', desc: 'Define Pydantic 2 request/response schemas and clean status codes.' },
      { step: '02', title: 'Security & Auth', desc: 'Implement bcrypt hashing, JWT tokens, login throttling, and security headers.' },
      { step: '03', title: 'PostgreSQL & Migrations', desc: 'Model SQLAlchemy 2 relationships, composite indexes, and Alembic revisions.' },
      { step: '04', title: 'CI Test Suite', desc: 'Write automated Pytest tests running against real PostgreSQL in GitHub Actions.' },
    ],
    deliverables: [
      'FastAPI REST endpoints with automatic OpenAPI (/docs) documentation',
      'bcrypt password hashing, JWT bearer auth, failed-login throttling, and reset tokens',
      'Alembic migrations and schema-sync verification against SQLAlchemy models',
      'Automated Pytest integration suites running in GitHub Actions CI',
    ],
    techUsed: ['Python', 'FastAPI', 'PostgreSQL', 'Pydantic', 'Pytest'],
    relatedProjects: ['gupshup-community', 'lokvirsa'],
    timeline: '2–4 Weeks',
    icon: 'Code2',
    image: '/images/services/backend-api-development.jpg',
    faqs: [
      {
        q: 'Why test against PostgreSQL instead of SQLite?',
        a: 'SQLite hides production constraints like partial unique indexes and timezone-aware timestamps. Testing against PostgreSQL catches schema issues early.',
      },
      {
        q: 'Are APIs documented for mobile or third-party clients?',
        a: 'Yes. FastAPI generates live OpenAPI and ReDoc documentation automatically from Pydantic schemas.',
      },
    ],
  },
  {
    slug: 'api-integration-automation',
    title: 'API Integration & Automation',
    audience: 'Operations teams & growing businesses',
    shortDesc:
      'Custom Python tools, CSV processing pipelines, SMTP dispatchers, and workflow automation that eliminate repetitive manual tasks.',
    fullDesc:
      'I build tailored automation utilities and web tools that connect spreadsheets, email servers, and external APIs—replacing manual copy-paste workflows with validated, logged, and retry-safe pipelines.',
    problemsSolved: [
      'Hours wasted on manual spreadsheet processing, personalized outreach, and repetitive file formatting.',
      'CLI-only scripts that non-technical staff are afraid to run without a safe preview or dry-run mode.',
      'Security risks from hardcoded passwords or shared server logs in multi-user internal tools.',
    ],
    processSteps: [
      { step: '01', title: 'Workflow Audit', desc: 'Identify manual bottlenecks, input formats (CSV/API), and error edge cases.' },
      { step: '02', title: 'Engine & Retries', desc: 'Build validated Python/Pandas processing with retry logic and dry-run mode.' },
      { step: '03', title: 'Clean Web Workspace', desc: 'Wrap the engine in a FastAPI browser UI with live previews and reports.' },
      { step: '04', title: 'Zero-Storage Security', desc: 'Handle per-request credentials safely and deploy on Vercel or Docker.' },
    ],
    deliverables: [
      'CSV/Excel ingestion, validation, and personalized template rendering',
      'SMTP TLS email automation with attachments, dry-run simulation, and retry logic',
      'Per-request credential handling with zero sensitive data persisted on disk',
      'Clean browser workspace or CLI runner deployed on Vercel or Docker',
    ],
    techUsed: ['Python', 'FastAPI', 'Pandas', 'SMTP TLS', 'Vercel'],
    relatedProjects: ['dispatch-email-automation'],
    timeline: '1–3 Weeks',
    icon: 'Cpu',
    image: '/images/services/api-integration-automation.jpg',
    faqs: [
      {
        q: 'Can non-technical staff run these automation tools?',
        a: 'Yes. I wrap Python automation engines in clean browser dashboards with dry-run testing and live previews so teams can operate them safely.',
      },
      {
        q: 'How are sender credentials protected in multi-user tools?',
        a: 'Credentials are passed per request over HTTPS and never stored in databases or server logs.',
      },
    ],
  },
  {
    slug: 'dashboard-admin-panel-development',
    title: 'Dashboard & Admin Panel Development',
    audience: 'Restaurants, retail & multi-staff businesses',
    shortDesc:
      'Operational admin portals, POS billing terminals, inventory controls, and multi-role RBAC systems built for real business workflows.',
    fullDesc:
      'I build multi-tenant business dashboards and admin panels tailored to specific industries—combining live order/POS workflows, kitchen or team queues, stock alerts, shift cash reconciliation, role-based access control, and audit trails.',
    problemsSolved: [
      'Generic spreadsheets or basic expense apps that fail to track role accountability, pending supplier credit, or end-of-shift cash variances.',
      'Client-side price tampering, unauthorized order cancellations, or staff seeing sensitive financial totals they should not access.',
      'Lack of real-time low-stock alerts and clean closing reports for business owners.',
    ],
    processSteps: [
      { step: '01', title: 'Domain Mapping', desc: 'Map real daily operations (POS, kitchen/team queue, stock, shift closing).' },
      { step: '02', title: 'RBAC & Security', desc: 'Enforce role permissions, CSRF protection, and server-side price/amount checks.' },
      { step: '03', title: 'KPI & Ledger UI', desc: 'Build clean, readable dashboards with live filters, charts, and printable receipts.' },
      { step: '04', title: 'Audit & Exports', desc: 'Add activity audit trails, Z-Reports, and formula-safe CSV exports.' },
    ],
    deliverables: [
      'Multi-role RBAC permissions (Owner, Manager, Cashier, Waiter, Kitchen/Staff)',
      'Server-calculated POS/order billing, printable receipts, and inventory alerts',
      'Daily shift cash reconciliation (Z-Reports) and formula-safe CSV exports',
      'CSRF protection, HttpOnly cookies, and tamper-evident activity audit logs',
    ],
    techUsed: ['Flask', 'Python', 'SQLAlchemy', 'Chart.js', 'Tailwind CSS'],
    relatedProjects: ['serveflow-restaurant-pos'],
    timeline: '2–5 Weeks',
    icon: 'Layers',
    image: '/images/services/dashboard-admin-panel-development.jpg',
    faqs: [
      {
        q: 'Can different staff members have restricted access?',
        a: 'Yes. Role-based access control restricts sensitive actions like voiding orders, giving high discounts, or viewing financial totals to Managers and Owners.',
      },
      {
        q: 'Can reports be exported for accounting?',
        a: 'Yes. Dashboards include sanitized CSV exports and printable shift summaries.',
      },
    ],
  },
  {
    slug: 'business-analytics',
    title: 'Business & Data Analytics',
    audience: 'Decision-makers, operations & finance teams',
    shortDesc:
      'Structured data cleaning, exploratory analysis, statistical trend charts, and executive PDF reporting that turn raw data into decisions.',
    fullDesc:
      'I build reproducible Python and Jupyter analysis pipelines that audit messy datasets, handle missing values and duplicates defensibly, engineer domain metrics, and output publication-ready charts and management PDF reports.',
    problemsSolved: [
      'Raw CSV exports filled with duplicate records, missing prices, and skewed outliers that mislead naive averages.',
      'Comparing raw totals instead of normalized metrics (such as price per Marla across cities and property types).',
      'Stakeholders needing clear charts and executive PDF summaries rather than raw notebook code.',
    ],
    processSteps: [
      { step: '01', title: 'Data Audit', desc: 'Profile missing values, duplicates, data types, and distribution skew.' },
      { step: '02', title: 'Cleaning & Features', desc: 'Apply group-wise imputation and engineer normalized comparison metrics.' },
      { step: '03', title: 'Statistical EDA', desc: 'Run correlations, pivot tables, segmentation, and trend analysis.' },
      { step: '04', title: 'Charts & PDF Report', desc: 'Export clean CSVs, Matplotlib charts, and a management PDF report.' },
    ],
    deliverables: [
      'Data quality audits with group-wise imputation and duplicate detection',
      'Normalized KPIs, correlation matrices, and segment breakdowns',
      'High-resolution Matplotlib visualizations and exported CSV summary tables',
      'Automated multi-page ReportLab PDF reports with clear recommendations',
    ],
    techUsed: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Jupyter'],
    relatedProjects: ['real-estate-analysis'],
    timeline: '1–3 Weeks',
    icon: 'BarChart3',
    image: '/images/services/business-analytics.jpg',
    faqs: [
      {
        q: 'How do you handle missing or duplicate records?',
        a: 'Rather than dropping rows blindly or using one global average, I apply group-wise median imputation and ID-agnostic duplicate checks.',
      },
      {
        q: 'What outputs do stakeholders receive?',
        a: 'You receive the cleaned dataset, summary CSV tables, PNG charts, and an executive PDF report.',
      },
    ],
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
    image: '/images/projects/mehtab-portfolio-v3.jpg',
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
  {
    slug: 'serveflow-restaurant-pos',
    title: 'ServeFlow — Restaurant POS & Ops',
    category: 'Admin Panel · Restaurant ERP',
    status: 'Completed',
    shortDesc:
      'A multi-tenant restaurant POS, Kitchen Display System (KDS), inventory control, and daily cash closing (Z-Report) admin panel built with Flask, SQLAlchemy, and Chart.js.',
    fullOverview: [
      'ServeFlow is a full restaurant operations and finance admin panel built to solve the daily leaks restaurants face: unverified waiter billing, mid-rush ingredient stockouts, unpaid supplier bills (udhaar), and end-of-shift cash pilferage.',
      'It combines an interactive floor-table POS terminal, a price-free Kitchen Display System (KDS) for chefs, raw ingredient stock alerts, guest loyalty tracking, 5-role RBAC permissions, and daily Z-Report cash reconciliation—deployed live on Vercel.',
    ],
    problemSolved: [
      'Generic expense trackers only record income and expenses, which fails to catch kitchen wastage, supplier credit, or cashier-side cash variances. ServeFlow links POS table settlement directly to the daily cash ledger, flags food cost above 35% of sales, and reconciles expected drawer cash against actual counted cash.',
      'To keep billing tamper-proof and prevent unauthorized voids or high discounts, all menu prices are looked up server-side, discounts over 15% and order voids are restricted to Managers/Owners, and every sensitive action is recorded in an immutable Audit Trail.',
    ],
    keyFeatures: [
      'POS terminal with 8-table floor grid, category tabs, server-locked menu prices, discounts, tax, and printable 80mm thermal receipts',
      'Dedicated Kitchen Display System (KDS) showing active KOT tickets, quantities, and spice notes with prices hidden from kitchen staff',
      'Kitchen inventory tracking with low-stock alerts and 1-click restock that logs Paid or Pending (Udhaar) supplier bills',
      'Daily Shift Closing (Z-Report) comparing expected cash against actual counted cash to surface over/short variances',
      '5-role RBAC (Admin, Manager, Cashier, Waiter, Kitchen), CRM guest loyalty points, and CSV closing exports with formula-injection protection',
      'CSRF protection, HttpOnly/SameSite session cookies, and 1-click Demo Restaurant workspace seeding',
    ],
    architectureNotes:
      'Built on Flask and SQLAlchemy with per-company multi-tenant isolation, timing-safe HMAC CSRF checks on all state-changing routes, and automatic SQLite/PostgreSQL schema initialization deployed on Vercel.',
    techStack: ['Flask', 'Python', 'SQLAlchemy', 'Chart.js', 'Tailwind CSS'],
    liveUrl: 'https://serveflow-restaurant.vercel.app/',
    githubUrl: 'https://github.com/mahtabhussainofficial/business-expense-tracker',
    featured: true,
    filterGroup: 'Admin Panels',
    image: '/images/projects/serveflow.png',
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
