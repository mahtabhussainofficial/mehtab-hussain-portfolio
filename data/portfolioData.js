export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://mahtabhussain.vercel.app';

export const profileData = {
  name: 'Mahtab Hussain',
  role: 'Full-Stack Web Developer',
  location: 'Lahore, Pakistan (UTC+5)',
  availability: 'Available for Freelance & Contract Projects',
  github: 'https://github.com/mahtabhussainofficial',
  linkedin: 'https://www.linkedin.com/in/mahtabhussainofficial/',
  email: 'mahtabhussainofficial@gmail.com',
  avatar: '/images/mehtab-portrait.jpg',
  tagline:
    'Full-Stack Web Developer based in Lahore, Pakistan. I build reliable, end-to-end web products using Next.js, React, FastAPI, and PostgreSQL.',
};

export const aboutData = {
  eyebrow: 'About Me',
  heading: 'Full-stack web development, built end to end.',
  // TODO: Add a personal sentence on how you got started if you want more detail
  bioParagraphs: [
    "I'm Mahtab Hussain, a Full-Stack Web Developer based in Lahore, Pakistan. I started by learning Python and web fundamentals, and now build complete web applications, REST APIs, and admin dashboards with Next.js, React, FastAPI, and PostgreSQL. Currently, I'm studying BS Computer Science at Virtual University of Pakistan while working as a Web Developer Intern at AbramSoft. I'm open to freelance projects and enjoy helping businesses turn ideas into fast, reliable software.",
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
      label: 'LOCATION',
      value: 'UTC+5',
      caption: 'Lahore, Pakistan · Remote-friendly',
    },
  ],
  experience: [
    {
      role: 'Web Developer Intern',
      company: 'AbramSoft (Pvt) Ltd',
      type: 'Internship',
      period: 'Oct 2026 – Present',
      location: 'Lahore, Punjab, Pakistan · On-site',
      current: true,
      highlights: [
        'Implemented responsive UI components using React to enhance user engagement and accessibility across devices.',
        'Collaborated with backend developers to design RESTful API endpoints and integrated third-party APIs to streamline data exchange.',
        'Assisted in designing database schemas and writing SQL queries to support dynamic content rendering and data management.',
      ],
    },
    {
      role: 'Customer Service Representative',
      company: 'The Lead Matrix',
      type: 'Full-time',
      period: 'Jul 2026 – Oct 2026',
      location: 'Lahore, Punjab, Pakistan · On-site',
      current: false,
      highlights: [
        'Resolved client issues by coordinating with technical support.',
        'Collaborated with sales and marketing teams to streamline lead qualification processes.',
        'Documented recurring service issues and authored knowledge base articles for the team.',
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
    slug: 'full-stack-application-development',
    title: 'Full-Stack Application Development',
    seoTitle: 'Full-Stack App Development',
    audience: 'Product startups & growing platforms',
    shortDesc:
      'End-to-end web products from relational PostgreSQL schemas and secure APIs to responsive frontends and Dockerized cloud hosting.',
    metaDescription:
      'Full-stack web application development in Lahore by Mahtab Hussain using Next.js, FastAPI, PostgreSQL, and Docker for reliable production systems.',
    clientIntro:
      'You get a complete, ready-to-use web application where your user interface, accounts, and database all work together smoothly. This saves you from managing separate developers and gives your business a reliable product ready for real customers.',
    fullDesc:
      'Working from Lahore, Pakistan, I partner with startups and businesses on freelance projects to build complete web applications. I connect React or Next.js frontends with FastAPI backends, PostgreSQL databases, and Docker deployments so everything works together reliably.',
    problemsSolved: [
      'Disconnected frontend and backend teams duplicating validation rules, leading to inconsistent writes or leaked draft records.',
      'Database schemas that slow down as traffic grows because indexes, N+1 queries, and pagination were ignored early on.',
      'Fragile manual deployments that break between local development and production servers.',
    ],
    processSteps: [
      { step: '01', title: 'Discuss', desc: 'Define user workflows, roles, features, and project scope.' },
      { step: '02', title: 'Plan', desc: 'Design normalized PostgreSQL tables, Alembic migrations, and API endpoints.' },
      { step: '03', title: 'Build', desc: 'Implement FastAPI services, authentication, and the React/Next.js interface.' },
      { step: '04', title: 'Deliver', desc: 'Verify with PostgreSQL Pytest suites and deploy via Docker on Azure or Vercel.' },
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
      {
        q: 'What is the typical timeline for a full-stack application?',
        a: 'A typical full-stack application takes 3–6 weeks from planning and database design to testing and cloud deployment.',
      },
      {
        q: 'How do payments and milestones work?',
        a: 'We confirm the scope, timeline, and milestone-based payment terms before starting so you can review progress at each stage.',
      },
      {
        q: 'What about revisions and ongoing support after launch?',
        a: 'Revisions are included at each milestone, and ongoing support or maintenance terms are agreed upon before handover.',
      },
    ],
  },
  {
    slug: 'backend-api-development',
    title: 'Backend & API Development',
    seoTitle: 'Backend & API Development',
    audience: 'Web, mobile & SaaS engineering teams',
    shortDesc:
      'Type-safe RESTful APIs in Python and FastAPI with Pydantic validation, JWT auth, rate limiting, and real PostgreSQL Pytest suites.',
    metaDescription:
      'Backend and REST API development in Lahore with Python, FastAPI, PostgreSQL, JWT authentication, and automated Pytest suites by Mahtab Hussain.',
    clientIntro:
      'You get a secure, dependable backend that powers your website or mobile app and keeps your customer data safe. Clear structure and automated checks help prevent costly bugs and make it easier for your team to add new features later.',
    fullDesc:
      'From Lahore, Pakistan, I build reliable backend services and REST APIs for freelance projects and product teams using FastAPI, Flask, SQLAlchemy 2, and PostgreSQL. Every endpoint includes strict Pydantic validation, password hashing, throttling, and automated Pytest coverage.',
    problemsSolved: [
      'Unvalidated API payloads and missing database constraints causing silent data corruption in production.',
      'Testing only against SQLite, which hides real PostgreSQL behaviors like partial unique indexes and timezone-aware timestamps.',
      'Missing brute-force protection, insecure password reset flows, or unpaginated list endpoints.',
    ],
    processSteps: [
      { step: '01', title: 'Discuss', desc: 'Review data requirements, client apps, and authentication rules.' },
      { step: '02', title: 'Plan', desc: 'Define Pydantic schemas, PostgreSQL indexes, and API endpoint contracts.' },
      { step: '03', title: 'Build', desc: 'Write FastAPI routes, JWT auth, rate limiting, and Alembic migrations.' },
      { step: '04', title: 'Deliver', desc: 'Run Pytest suites against PostgreSQL and hand over OpenAPI (/docs) docs.' },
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
      {
        q: 'How long does backend and API development take?',
        a: 'Most backend and API projects take 2–4 weeks depending on the number of endpoints, auth rules, and database complexity.',
      },
      {
        q: 'How are payments and delivery milestones structured?',
        a: 'We agree on a clear milestone plan and payment terms upfront before development begins.',
      },
      {
        q: 'Do you provide revisions and post-delivery support?',
        a: 'Yes, endpoint adjustments during development are included, and post-delivery support terms are confirmed as part of your project agreement.',
      },
    ],
  },
  {
    slug: 'dashboard-admin-panel-development',
    title: 'Dashboard & Admin Panel Development',
    seoTitle: 'Dashboard & Admin Panels',
    audience: 'Restaurants, retail & multi-staff businesses',
    shortDesc:
      'Operational admin portals, POS billing terminals, inventory controls, and multi-role RBAC systems built for real business workflows.',
    metaDescription:
      'Custom admin panels, POS billing systems, inventory controls, and multi-role RBAC dashboards built by Mahtab Hussain in Lahore for growing businesses.',
    clientIntro:
      'You get a central admin dashboard tailored to how your business actually runs, so you can track sales, inventory, and staff actions in one place. Clear staff permissions and daily closing reports help prevent billing errors and cash shortages.',
    fullDesc:
      'From Lahore, Pakistan, I build custom admin panels and business dashboards for freelance projects—combining POS billing workflows, team queues, stock alerts, shift cash reconciliation, role-based access control, and activity audit logs.',
    problemsSolved: [
      'Generic spreadsheets or basic expense apps that fail to track role accountability, pending supplier credit, or end-of-shift cash variances.',
      'Client-side price tampering, unauthorized order cancellations, or staff seeing sensitive financial totals they should not access.',
      'Lack of real-time low-stock alerts and clean closing reports for business owners.',
    ],
    processSteps: [
      { step: '01', title: 'Discuss', desc: 'Walk through daily operations, staff roles, and reporting needs.' },
      { step: '02', title: 'Plan', desc: 'Design role permissions (RBAC), database models, and server-side checks.' },
      { step: '03', title: 'Build', desc: 'Build the dashboard UI, live filters, charts, and printable receipts.' },
      { step: '04', title: 'Deliver', desc: 'Add audit trails, Z-Reports, CSV exports, and deploy for your team.' },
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
      {
        q: 'How long does it take to build a custom admin panel?',
        a: 'A custom dashboard or admin panel typically takes 2–5 weeks depending on the number of user roles, workflows, and reports needed.',
      },
      {
        q: 'How are payments and milestones handled?',
        a: 'We define the required features, timeline, and milestone-based payment terms upfront before starting development.',
      },
      {
        q: 'Do you provide revisions and team support?',
        a: 'Workflow revisions during the build are included, and ongoing support or training terms are confirmed before launch.',
      },
    ],
  },
  {
    slug: 'web-design-development',
    title: 'Web Design & Development',
    seoTitle: 'Web Design & Development',
    audience: 'Founders, agencies & service businesses',
    shortDesc:
      'Fast, responsive websites, portfolios, and landing pages built with Next.js and Tailwind CSS for Core Web Vitals, SEO, and clear conversion.',
    metaDescription:
      'Hire Mahtab Hussain in Lahore for fast, responsive Next.js websites and landing pages built for SEO, Core Web Vitals, and clear client conversions.',
    clientIntro:
      'You get a fast, mobile-friendly website designed to clearly present your business and turn visitors into inquiries. It loads quickly on phones and laptops, looks clean in search results, and is easy to keep updated as your business grows.',
    fullDesc:
      'Based in Lahore, Pakistan, I take on freelance projects to design and build fast, responsive websites from layout to deployment using Next.js, React, and Tailwind CSS. Every page is built for clean mobile usability, semantic HTML, structured JSON-LD metadata, and clear client conversions.',
    problemsSolved: [
      'Slow, bloated templates or heavy CMS themes that hurt Google rankings and lose mobile visitors before the page finishes loading.',
      'Desktop-first cards with hover-only text that break or hide key information on phones and tablets.',
      'Inconsistent link previews, missing canonical URLs, and weak structured data for search and AI answer engines.',
    ],
    processSteps: [
      { step: '01', title: 'Discuss', desc: 'Review your website goals, target audience, pages needed, and content.' },
      { step: '02', title: 'Plan', desc: 'Map page hierarchy, mobile-first breakpoints, and clear calls to action.' },
      { step: '03', title: 'Build', desc: 'Develop responsive Next.js and Tailwind CSS pages with SEO and Open Graph tags.' },
      { step: '04', title: 'Deliver', desc: 'Optimize fonts and images, test on mobile and desktop, and launch on Vercel.' },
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
      {
        q: 'How long does a website project usually take?',
        a: 'Most websites and landing pages take 1–3 weeks depending on the number of pages and how quickly content and feedback are shared.',
      },
      {
        q: 'How do payments and project milestones work?',
        a: 'We agree on the scope, timeline, and payment schedule before starting, and work through clear milestones from design to launch.',
      },
      {
        q: 'Are revisions and post-launch support included?',
        a: 'Yes, feedback and revisions are handled during the build, and post-launch fixes or updates can be arranged when we confirm your project scope.',
      },
    ],
  },
  {
    slug: 'api-integration-automation',
    title: 'API Integration & Automation',
    seoTitle: 'API Integration & Automation',
    audience: 'Operations teams & growing businesses',
    shortDesc:
      'Custom Python tools, CSV processing pipelines, SMTP dispatchers, and workflow automation that eliminate repetitive manual tasks.',
    metaDescription:
      'Custom Python automation, CSV pipelines, SMTP dispatchers, and API integrations built by Mahtab Hussain in Lahore to replace manual team workflows.',
    clientIntro:
      'You get simple, reliable tools that automate repetitive tasks like sending bulk emails, cleaning spreadsheets, and connecting your existing software. Your team saves hours every week and avoids costly manual copy-paste mistakes.',
    fullDesc:
      'Based in Lahore, Pakistan, I take on freelance projects to build custom Python automation tools and API integrations that connect spreadsheets, email servers, and external APIs—replacing repetitive manual work with validated, retry-safe workflows.',
    problemsSolved: [
      'Hours wasted on manual spreadsheet processing, personalized outreach, and repetitive file formatting.',
      'CLI-only scripts that non-technical staff are afraid to run without a safe preview or dry-run mode.',
      'Security risks from hardcoded passwords or shared server logs in multi-user internal tools.',
    ],
    processSteps: [
      { step: '01', title: 'Discuss', desc: 'Identify manual bottlenecks, CSV/API inputs, and edge cases.' },
      { step: '02', title: 'Plan', desc: 'Map validation rules, retry behavior, and safe credential handling.' },
      { step: '03', title: 'Build', desc: 'Develop the Python/Pandas engine and wrap it in a clean FastAPI browser UI.' },
      { step: '04', title: 'Deliver', desc: 'Test with dry-run simulation and deploy on Vercel or Docker.' },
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
      {
        q: 'How long does an automation or integration project take?',
        a: 'Most automation tools and API integrations take 1–3 weeks from workflow review to live deployment.',
      },
      {
        q: 'How do payments and the work process work?',
        a: 'We review your workflow first, confirm the scope, timeline, and payment schedule, and then build and test with a dry-run preview.',
      },
      {
        q: 'Are revisions and support included after handover?',
        a: 'Yes, adjustments during testing are included, and post-launch support terms are agreed upon before we start.',
      },
    ],
  },
  {
    slug: 'business-analytics',
    title: 'Business & Data Analytics',
    seoTitle: 'Business & Data Analytics',
    audience: 'Decision-makers, operations & finance teams',
    shortDesc:
      'Structured data cleaning, exploratory analysis, statistical trend charts, and executive PDF reporting that turn raw data into decisions.',
    metaDescription:
      'Business and data analytics in Lahore by Mahtab Hussain using Python, Pandas, and Matplotlib to turn raw datasets into clean charts and PDF reports.',
    clientIntro:
      'You get clean spreadsheets, easy-to-read charts, and a clear summary report that show what is really happening in your business data. Instead of guessing from messy files, you can spot pricing trends and problem areas quickly.',
    fullDesc:
      'Available in Lahore, Pakistan and remotely for freelance projects, I build reproducible Python and Jupyter analysis pipelines that clean messy datasets, calculate normalized business metrics, and output clear charts and PDF reports.',
    problemsSolved: [
      'Raw CSV exports filled with duplicate records, missing prices, and skewed outliers that mislead naive averages.',
      'Comparing raw totals instead of normalized metrics (such as price per Marla across cities and property types).',
      'Stakeholders needing clear charts and executive PDF summaries rather than raw notebook code.',
    ],
    processSteps: [
      { step: '01', title: 'Discuss', desc: 'Review your raw datasets, business questions, and reporting goals.' },
      { step: '02', title: 'Plan', desc: 'Audit missing values, duplicates, and key metrics to normalize.' },
      { step: '03', title: 'Build', desc: 'Clean data in Python/Pandas and run statistical exploratory analysis.' },
      { step: '04', title: 'Deliver', desc: 'Export cleaned CSVs, Matplotlib charts, and a management PDF report.' },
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
      {
        q: 'How long does a data analytics project take?',
        a: 'Most data cleaning, analysis, and reporting projects take 1–3 weeks depending on dataset size and reporting requirements.',
      },
      {
        q: 'How do payments and project steps work?',
        a: 'We review your dataset and questions first, then confirm the deliverables, timeline, and payment terms before starting analysis.',
      },
      {
        q: 'Can I request revisions to charts or reports?',
        a: 'Yes, revisions to charts, metrics, and report formatting during delivery are included, and ongoing support terms are confirmed upfront.',
      },
    ],
  },
];

export const projectsData = [
  {
    slug: 'serveflow-restaurant-pos',
    title: 'ServeFlow — Restaurant POS & Ops',
    seoTitle: 'ServeFlow — Restaurant POS',
    category: 'Admin Panel · Restaurant Operations',
    status: 'Completed',
    benefitLine:
      'Multi-tenant restaurant POS with dashboard analytics, kitchen display, stock control, and shift closing.',
    shortDesc:
      'A multi-tenant restaurant operations app with POS billing, kitchen display, menu and table management, stock tracking, staff roles, reports, and daily shift closing—built with Flask, SQLAlchemy, and Chart.js.',
    metaDescription:
      'Case study of ServeFlow, a multi-tenant restaurant POS and operations system with dashboard analytics, KDS, inventory, staff roles, and shift closing built with Flask and SQLAlchemy.',
    fullOverview: [
      'ServeFlow is a multi-tenant restaurant operations system built for owners, managers, cashiers, waiters, and kitchen staff. It brings front-of-house billing, kitchen workflow, stock control, staff access, and daily cash closing into one dashboard.',
      'The app includes a demo workspace and role-based access, so teams can manage orders, monitor sales and profit, track receivables and low stock, and review reports from a single admin panel.',
    ],
    problemSolved: [
      'Restaurants often juggle separate tools for billing, kitchen tickets, inventory, and end-of-day cash counts, which leads to missed orders, stock issues, and unclear accountability. ServeFlow centralizes these workflows in one system with role-based access and server-side business rules.',
      'Instead of relying on manual calculations, the dashboard and reports surface key numbers like revenue, net profit, receivables, low-stock items, top-selling items, and shift cash variance so owners and managers can act quickly.',
    ],
    keyFeatures: [
      'POS terminal for order billing with table-based service flow and printable receipts',
      'Kitchen Display System (KDS) for active tickets and kitchen-side order handling',
      'Dashboard analytics with revenue, net profit, receivables, low-stock alerts, charts, and top-selling items',
      'Menu items, floor tables, staff roles, and restaurant settings management',
      'Stock and supplier tracking with low-stock visibility and purchase/expense records',
      'Shift closing (Z-Report) with expected vs. actual cash reconciliation and reports',
    ],
    techStack: ['Flask', 'Python', 'SQLAlchemy', 'Chart.js', 'Tailwind CSS'],
    liveUrl: 'https://serveflow-restaurant.vercel.app/',
    githubUrl: 'https://github.com/mahtabhussainofficial/business-expense-tracker',
    featured: true,
    filterGroup: 'Admin Panels',
    image: '/images/projects/serveflow.png',
  },
  {
    slug: 'gupshup-community',
    title: 'Gupshup Community',
    seoTitle: 'Gupshup Community',
    category: 'Developer community · Full-stack web app',
    status: 'Completed',
    benefitLine:
      'Student & developer Q&A platform with accepted answers, profiles, and Azure Docker hosting.',
    shortDesc:
      'A community platform for students and developers to ask questions, share project showcases, and help each other—built with FastAPI, PostgreSQL 16, Jinja2, Docker, and Azure Container Apps.',
    metaDescription:
      'Case study of Gupshup Community, a full-stack Q&A and project showcase platform built with FastAPI, PostgreSQL 16, Jinja2, Docker, and Azure.',
    fullOverview: [
      'Gupshup Community is a full-stack discussion and Q&A platform built for students and developers. Members can ask coding questions, mark an accepted answer, and share project showcases with live demo or GitHub links across five topic areas.',
    ],
    problemSolved: [
      'Students and new developers often struggle to find a focused place to ask coding questions, track accepted answers, and share project demos without noisy social feeds. To keep the app consistent and reliable, thin Jinja2 templates and client-side JavaScript share the exact same FastAPI endpoints, backed by a 65-test Pytest suite running against real PostgreSQL 16 in CI.',
    ],
    keyFeatures: [
      'Discussions, Q&A with a single accepted answer per question, and project showcases',
      'Topic filtering, feed search, sorting, and paginated lists',
      'JWT authentication with bcrypt hashing, failed-login throttling, and password reset tokens',
      'Searchable member directory, user profiles, and validated 400x400 JPEG avatars',
      '65 PostgreSQL-backed Pytest tests, Alembic migrations, Docker, and Azure Container Apps hosting',
    ],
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
    seoTitle: 'LokVirsa',
    category: 'EdTech platform · Multi-script Punjabi',
    status: 'In Progress',
    benefitLine:
      'Kids Punjabi learning app supporting Shahmukhi, Gurmukhi, and Roman scripts with Next.js & FastAPI.',
    shortDesc:
      'A Punjabi learning platform for kids supporting Shahmukhi (RTL), Gurmukhi (LTR), and Roman Punjabi, built with Next.js, FastAPI, PostgreSQL, and Supabase RLS.',
    metaDescription:
      'Case study of LokVirsa, a multi-script Punjabi learning platform for kids built with Next.js, TypeScript, FastAPI, PostgreSQL, and Supabase RLS.',
    fullOverview: [
      'LokVirsa is a Punjabi learning platform I am building at AbramSoft, starting with a Kids Zone for children and diaspora families. It teaches Punjabi alphabets, everyday words, and short guided lessons in one place.',
    ],
    problemSolved: [
      'Children and diaspora families learning Punjabi often read different scripts depending on where they live, and public learning tools must never show unfinished draft lessons. Every letter, word, and lesson is modeled to store Shahmukhi (RTL), Gurmukhi (LTR), and Roman Punjabi together, while PostgreSQL Row Level Security ensures public API routes only return published content.',
    ],
    keyFeatures: [
      'Multi-script data model for Shahmukhi (RTL), Gurmukhi (LTR), and Roman Punjabi',
      'Next.js App Router and TypeScript Kids Zone UI for categories, alphabets, and vocabulary',
      'FastAPI /api/v1 backend with Pydantic validation and Supabase JWT verification',
      'Async PostgreSQL and SQLAlchemy with Alembic migrations and Row Level Security',
      'Idempotent seed loader and internal CLI for editorial publishing checks',
    ],
    techStack: ['Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Supabase'],
    liveUrl: null,
    githubUrl: null,
    featured: true,
    filterGroup: 'Web Apps',
    image: '/images/projects/lokvirsa.png',
  },
  {
    slug: 'dispatch-email-automation',
    title: 'Dispatch — Bulk Email Tool',
    seoTitle: 'Dispatch — Bulk Email Tool',
    category: 'Automation · FastAPI web app',
    status: 'Completed',
    benefitLine:
      'Browser-based CSV bulk emailer with live previews, dry-run mode, and zero credential storage.',
    shortDesc:
      'A multi-user bulk CSV emailer built with FastAPI, Pandas, SMTP TLS, and Tailwind CSS—featuring live per-recipient previews, dry-run testing, attachments, and delivery reports.',
    metaDescription:
      'Case study of Dispatch, a multi-user bulk CSV email automation tool built with FastAPI, Pandas, SMTP TLS, and Tailwind CSS deployed on Vercel.',
    fullOverview: [
      'Dispatch is a lightweight browser-based bulk email tool for small teams and operations staff. Users upload a CSV contact list, customize the subject and HTML body with {name} placeholders, preview each email, and send through their own SMTP account.',
    ],
    problemSolved: [
      'Small teams sending personalized updates from spreadsheets waste hours doing it manually, while command-line scripts are risky and intimidating for non-technical staff. Dispatch wraps a validated Python SMTP engine in a browser UI with a Dry Run simulation mode and passes credentials per request over HTTPS without storing passwords on disk.',
    ],
    keyFeatures: [
      'Per-request SMTP sender settings (Gmail App Password or custom SMTP) with zero storage',
      'Pandas CSV upload and validation for name and email columns, plus sample CSV download',
      'Live per-recipient HTML email preview with {name} personalization',
      'Dry Run simulation toggle, optional file attachments, and 2-attempt SMTP TLS retries',
      'Real-time per-recipient delivery report deployed on Vercel Serverless Python',
    ],
    techStack: ['FastAPI', 'Python', 'Pandas', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://dispatch-ashy-alpha.vercel.app/',
    githubUrl: 'https://github.com/mahtabhussainofficial/email-automation-system',
    featured: true,
    filterGroup: 'Automation',
    image: '/images/projects/dispatch.png',
  },
  {
    slug: 'mehtab-hussain-portfolio',
    title: 'Mahtab Hussain Portfolio',
    seoTitle: 'Mahtab Hussain Portfolio',
    category: 'Personal brand · Web application',
    status: 'Completed',
    benefitLine:
      'Static Next.js 15 portfolio with case studies, client workflow & FAQ, and built-in SEO.',
    shortDesc:
      'My personal portfolio built with Next.js 15, React 19, Tailwind CSS, and Framer Motion, featuring project case studies, service pages, workflow steps, and FAQs.',
    metaDescription:
      "Case study of Mahtab Hussain's portfolio built with Next.js 15, React 19, Tailwind CSS, and static generation for fast load times and clean SEO.",
    fullOverview: [
      'This is my personal portfolio website for clients, recruiters, and teams looking for a Full-Stack Web Developer in Lahore. Every project and service has its own dedicated page under /projects/[slug] and /services/[slug], alongside a clear client workflow and FAQ section on the homepage.',
    ],
    problemSolved: [
      'Clients and recruiters visiting a simple one-page portfolio often cannot see how projects were actually built or what each service includes, while maintaining a separate CMS slows down simple content updates. To solve this, I structured all project, service, experience, and FAQ data in one module (data/portfolioData.js) that statically generates dedicated /projects/[slug] and /services/[slug] pages at build time.',
    ],
    keyFeatures: [
      'Static pages generated at build time for /projects/[slug] and /services/[slug] using generateStaticParams',
      'Clean section-link navigation with instant hover tooltips on the floating icon navbar',
      'Interactive hover-and-tap Experience and FAQ accordions plus animated hero counters',
      'Client workflow section (Discuss, Plan, Build, Deliver) and direct project inquiry form',
      'Dynamic sitemap.xml, robots.txt, Open Graph tags, and JSON-LD schema per page',
    ],
    techStack: ['Next.js 15', 'React 19', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
    liveUrl: 'https://mahtabhussain.vercel.app/',
    githubUrl: 'https://github.com/mahtabhussainofficial/mehtab-hussain-portfolio',
    featured: true,
    filterGroup: 'Web Apps',
    image: '/images/projects/mahtab-portfolio.jpg',
  },
  {
    slug: 'real-estate-analysis',
    title: 'Pakistan Real Estate Analysis',
    seoTitle: 'Pakistan Real Estate Analysis',
    category: 'Data Analysis · Python & Pandas',
    status: 'Completed',
    benefitLine:
      'Python & Pandas analysis of 500 Pakistani property listings with 12 charts and a 5-page PDF report.',
    shortDesc:
      'End-to-end exploratory data analysis of 500 property listings across five Pakistani cities using Python, Pandas, NumPy, Matplotlib, and ReportLab.',
    metaDescription:
      'Case study of Pakistan Real Estate Analysis using Python, Pandas, NumPy, Matplotlib, and ReportLab to clean 500 listings and uncover city price trends.',
    fullOverview: [
      'An end-to-end Python and Jupyter data analysis project built for decision-makers and analysts exploring what drives property prices across Lahore, Karachi, Islamabad, Faisalabad, and Multan.',
    ],
    problemSolved: [
      'Property buyers and analysts comparing raw listings across cities can be misled by missing prices, duplicate entries, and huge plot-size differences. I used group-wise median imputation by property type and city, removed ID-agnostic duplicates, and normalized prices to PKR per Marla so city and segment trends could be compared accurately.',
    ],
    keyFeatures: [
      'Reproducible 500-row dataset pipeline (NumPy seed 42) cleaned to 495 verified records',
      'Group-wise imputation by property type and city plus ID-agnostic duplicate detection',
      'Feature engineering for price per Marla, property age, and price-band segments',
      '12 Matplotlib charts, 10 exported CSV summary tables, and correlation heatmaps',
      'Automated 5-page ReportLab PDF report with clear findings and limitations',
    ],
    techStack: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Jupyter'],
    liveUrl: null,
    githubUrl: 'https://github.com/mahtabhussainofficial/Real-Estate-Analysis',
    featured: true,
    filterGroup: 'Data Analysis',
    image: '/images/projects/real-estate-analysis.png',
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
    title: 'Discuss',
    description:
      'We review your project goals, user workflows, and timeline before writing any code.',
  },
  {
    step: '02',
    title: 'Plan',
    description:
      'I map out the database schema, API endpoints, page structure, and clear milestones.',
  },
  {
    step: '03',
    title: 'Build',
    description:
      'I develop the frontend, backend API, and automated tests with regular progress updates.',
  },
  {
    step: '04',
    title: 'Deliver',
    description:
      'Your app is deployed to production with clean source code, documentation, and handover.',
  },
];

export const homeFaqs = [
  {
    q: 'What services do you offer?',
    a: 'I offer Web Design & Development, Full-Stack Application Development, Backend & API Development, API Integration & Automation, Dashboard & Admin Panel Development, and Business & Data Analytics.',
  },
  {
    q: 'Where are you based and do you work remotely?',
    a: 'I am based in Lahore, Pakistan (UTC+5) and work remotely with clients worldwide as well as locally in Lahore.',
  },
  {
    q: 'How long does a typical project take?',
    a: 'Websites, automation tools, and analytics projects typically take 1–3 weeks, backend APIs take 2–4 weeks, admin panels take 2–5 weeks, and full-stack applications take 3–6 weeks.',
  },
  {
    q: 'Which technologies do you use?',
    a: 'My core stack is Next.js, React, and Tailwind CSS on the frontend, with Python, FastAPI, Flask, SQLAlchemy, and PostgreSQL on the backend, deployed via Docker, Azure, or Vercel.',
  },
  {
    q: 'How do I get started?',
    a: 'Send your project details through the contact form below or email me directly. We will discuss your goals, agree on a clear plan and timeline, and start building.',
  },
];

export function getServiceBySlug(slug) {
  return servicesData.find((service) => service.slug === slug) || null;
}

export function getProjectBySlug(slug) {
  return projectsData.find((project) => project.slug === slug) || null;
}
