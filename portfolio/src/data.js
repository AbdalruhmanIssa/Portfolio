// All site content lives here, so updating the portfolio never means touching components.

const GH = 'https://github.com/AbdalruhmanIssa'
const img = (path) => `${import.meta.env.BASE_URL}images/${path}`

export const profile = {
  name: 'Abdulrahman Issa',
  handle: 'abdulrahman',
  role: 'Software Engineer · Backend & AI Integration · Full Stack',
  location: 'Riyadh, Saudi Arabia · Transferable Iqama',
  status: 'Software Engineer at DStation, always happy to connect',
  summary:
    'Software Engineer at DStation, building RESTful APIs for data governance and compliance products with Python, Django and Django REST Framework, test-first (TDD) and domain-driven (DDD). I build full web applications with React on the front end and Django or ASP.NET Core on the back end: transactional systems, role-based dashboards, automated tests, CI/CD and cloud deployments, plus AI-integrated services with TensorFlow and LLMs.',
  // the neofetch block in the hero
  facts: [
    ['role', 'Software Engineer @ DStation'],
    ['focus', 'Backend · AI integration · full stack'],
    ['now', 'Python, Django, DRF · TDD + DDD'],
    ['stack', 'C#, ASP.NET Core, EF Core, React'],
    ['data', 'PostgreSQL, SQL Server, Redis'],
    ['domain', 'Data governance · NDI, PDPL, NCA'],
    ['location', 'Riyadh, Saudi Arabia'],
  ],
  email: 'abdalruhman.issa04@gmail.com',
  cv: `${import.meta.env.BASE_URL}Abdulrahman_Issa_CV.pdf`,
  links: {
    github: GH,
    linkedin: 'https://www.linkedin.com/in/abdalruhman-issa',
  },
}

export const featured = [
  {
    id: 'brainova',
    name: 'Brainova',
    tagline: 'AI brain-tumor MRI training platform',
    period: 'Feb 2026 – May 2026 · maintained since',
    context: 'Graduation project, PTUK · Team of 3',
    role: 'My role: .NET backend, model training and the AI service',
    summary:
      'A training platform for radiology students: upload an MRI, get an explainable AI prediction with a Grad-CAM heatmap and a plain-language explanation, write a diagnostic report and receive supervisor feedback in real time. I have kept extending it after graduation with tests, CI/CD, security fixes, observability and LLM explanations.',
    highlights: [
      'Built a 3-tier ASP.NET Core API with four roles (SuperAdmin, Admin, Supervisor, Student); service-layer rules enforce the case lifecycle (upload → prediction → report → review), and every prediction goes through the backend, which stores the result.',
      'Trained a 4-class EfficientNet-B1 MRI classifier (95% test accuracy) with Grad-CAM, served by a FastAPI + TensorFlow service on Google Cloud Run that rejects anything that is not a brain MRI.',
      'Added plain-language case explanations through any OpenAI-compatible server (vLLM, Ollama): the confidence note is written in code, the LLM writes only the summary, every answer is checked against the prediction, and a safe template takes over if it fails.',
      'Wrote 263 unit tests (xUnit, Moq, FluentAssertions) and set up GitHub Actions CI, a gated deploy to Azure App Service with a post-deploy health check, and gitleaks secret scanning.',
      'Secured the API with JWT in HttpOnly cookies plus CSRF protection, case-ownership checks on MRI and heatmap images, and rate-limited password-reset codes; added Serilog structured logging and /health/live + /health/ready endpoints.',
      'Delivered SignalR real-time notifications, QuestPDF case reports and role-based dashboards.',
    ],
    stack: ['ASP.NET Core', 'EF Core', 'SQL Server', 'Identity + JWT', 'SignalR', 'QuestPDF', 'Serilog', 'xUnit', 'GitHub Actions', 'Python', 'FastAPI', 'TensorFlow/Keras', 'OpenCV', 'LLM (vLLM / Ollama)', 'Azure App Service', 'Cloud Run'],
    architecture: [
      { label: 'React SPA', note: 'teammates', mine: false },
      { label: 'ASP.NET Core API', note: 'Azure App Service · SignalR', mine: true },
      { label: 'FastAPI service', note: 'Cloud Run', mine: true },
      { label: 'EfficientNet-B1', note: 'Grad-CAM', mine: true },
    ],
    gallery: [
      { src: img('brainova/app-ai-result.jpg'), name: 'grad-cam.png', caption: 'Grad-CAM heatmap showing where the model looked, served with the prediction by my FastAPI service' },
      { src: img('brainova/app-llm-explanation.jpg'), name: 'explanation.png', caption: 'Plain-language LLM explanation of a moderate-confidence result, checked in code' },
      { src: img('brainova/app-supervisor-dashboard.jpg'), name: 'supervisor.png', caption: 'Supervisor dashboard: reports per day and AI predictions' },
      { src: img('brainova/app-my-cases.jpg'), name: 'feedback.png', caption: 'Supervisor feedback on a student case' },
      { src: img('brainova/app-admin-roles.jpg'), name: 'admin.png', caption: 'Admin dashboard: role distribution and permissions' },
      { src: img('brainova/app-report-details.jpg'), name: 'case.png', caption: 'Case details: MRI, prediction and student answers' },
      { src: img('brainova/app-pdf-report.jpg'), name: 'report.pdf', caption: 'Generated PDF case report' },
      { src: img('brainova/github-actions.jpg'), name: 'ci-cd.png', caption: 'GitHub Actions: passing CI, secret-scan and deploy runs on the backend' },
      { src: img('brainova/app-home.jpg'), name: 'home.png', caption: 'Brainova landing page (frontend by teammate)' },
      { src: img('brainova/app-brain-3d.jpg'), name: 'brain-3d.png', caption: 'Interactive 3D brain model (frontend by teammate)' },
    ],
    links: [
      { label: 'live', href: 'https://brainovaproject.onrender.com/home' },
      { label: 'backend', href: `${GH}/Brainova` },
      { label: 'ai-service', href: `${GH}/Brainova_AI` },
      { label: 'api-docs', href: 'https://documenter.getpostman.com/view/42948249/2sBXcHiyt3' },
    ],
    credit: { label: 'Frontend built by teammates',href: 'https://github.com/shathazyadeh/BrainovaProject' },
  },
  {
    id: 'timesheet',
    name: 'TimeSheet',
    tagline: 'Project hours, two-step approvals and budgets',
    period: 'Oct 2026',
    context: 'Hiring technical assignment · Full stack',
    role: 'Built end to end: .NET 10 API + React web app',
    summary:
      'Built as a technical assignment for a company’s hiring process, and the company asked to adopt the system afterward. Employees log hours on their projects, a manager approves them, then a director. Approved hours count against each project budget, and every role gets its own dashboard and reports.',
    highlights: [
      'Two-step approval workflow (PendingManager → PendingDirector → Approved) with reject, cancel, reopen and a full review history.',
      'Business rules enforced in the service layer and backed by the database: 12-hour daily cap, one entry per project per day, no future dates.',
      'Concurrency-safe: SERIALIZABLE transactions for cross-row checks and a RowVersion token (PostgreSQL xmin) so two reviewers can never approve the same entry.',
      'Budget health from approved hours, period balances, director portfolio and PDF export with QuestPDF.',
      'React frontend: role-based dashboards with MUI X charts, approval queues with bulk approve and budget impact, project reports and PDF downloads.',
      'Server state with TanStack Query, the JWT session in Zustand, and forms with React Hook Form + Yup.',
      'Unit tests (xUnit, Moq, FluentAssertions) plus integration tests on a real PostgreSQL database, including race conditions.',
    ],
    stack: ['.NET 10', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'Identity + JWT', 'QuestPDF', 'xUnit', 'Docker', 'React 19', 'MUI', 'TanStack Query', 'Zustand', 'React Hook Form', 'Yup'],
    gallery: [
      { src: img('timesheet/01-employee-dashboard.jpg'), name: 'employee.png', caption: 'Employee dashboard: daily cap, weekly hours, approvals waiting and rejected entries' },
      { src: img('timesheet/11-director-approvals-budget-impact.jpg'), name: 'approvals.png', caption: 'Director approvals: flags the entry that would push a project over budget' },
      { src: img('timesheet/03-employee-my-time.jpg'), name: 'my-time.png', caption: 'My time: every entry with its approval status, filters and review history' },
      { src: img('timesheet/06-project-budget.jpg'), name: 'budget.png', caption: 'Project budget: approved vs pending hours and projected remaining' },
      { src: img('timesheet/09-director-dashboard.jpg'), name: 'director.png', caption: 'Director dashboard: review queue and budget health across projects' },
      { src: img('timesheet/05-manager-approvals.jpg'), name: 'manager.png', caption: 'Manager approvals: first step before entries move on to the director' },
    ],
    links: [
      { label: 'api', href: `${GH}/TimeSheet` },
      { label: 'web-app', href: `${GH}/TimeSheetWebApp` },
    ],
  },
  {
    id: 'rko-store',
    name: 'RKO-Store',
    tagline: 'E-commerce REST API in Django, test-first',
    period: 'Dec 2026',
    context: 'Personal project · Backend',
    role: 'Built solo: Django REST Framework API, background jobs and CI',
    summary:
      'A Django REST Framework rebuild of my ASP.NET Core store AY Shop, made to learn Django the way my team at DStation works: tests first with pytest, one app per domain, and business rules in services so views and serializers stay thin. It covers JWT roles, catalog, cart, cash-on-delivery orders, reviews, user management and sales reports.',
    highlights: [
      'Checkout runs in one transaction: prices are copied onto the order, stock goes down and the cart is emptied, or nothing is saved. Product rows are locked with select_for_update() in a fixed order, and a threaded test has two customers race for the last item; exactly one wins.',
      'Celery + Redis jobs: order emails queued with transaction.on_commit and retried with backoff; Celery Beat cancels orders left pending for 24 hours every hour and emails admins a weekly sales report as PDF and Word.',
      'Sales reports for any date range as JSON, PDF (ReportLab) or Word (python-docx), built with PostgreSQL aggregates.',
      'Document text extraction from uploaded PDF and Word files, with OCR (Tesseract) only for scanned pages; files are checked by their first bytes, and zip bombs and password-protected files get a clean 400.',
      'Reviews only after delivery, with the average rate recalculated; user management with object-level permissions, so admins can only manage users below their own role.',
      'About 740 pytest tests at 99% coverage, including races, rollbacks, query counts (no N+1) and a validated OpenAPI schema, run by GitHub Actions against PostgreSQL 16.',
    ],
    stack: ['Python', 'Django', 'Django REST Framework', 'PostgreSQL', 'JWT', 'Celery', 'Celery Beat', 'Redis', 'drf-spectacular', 'ReportLab', 'python-docx', 'Tesseract OCR', 'S3 storage', 'Docker', 'pytest', 'GitHub Actions'],
    architecture: [
      { label: 'DRF API', note: 'JWT · one app per domain', mine: true },
      { label: 'PostgreSQL 16', note: 'row locks · aggregates', mine: true },
      { label: 'Celery + Beat', note: 'Redis broker', mine: true },
      { label: 'S3 / OCR', note: 'uploads · Tesseract', mine: true },
    ],
    links: [
      { label: 'code', href: `${GH}/RKO-Store` },
      { label: 'api-docs', href: 'https://rko-store-api.docs.buildwithfern.com/rko-store-api' },
    ],
  },
]

// "currently building" section. Keep it to 1–3 items, bump `updated` when you edit,
// and move an item into `featured` or `projects` once it's done. Empty hides the section.
// `links` and `roadmap` are optional; leave them out to keep an item low-key.
export const wip = {
  updated: 'Jan 1, 2027',
  items: [
    {
      name: 'Playwright Automation',
      tagline: 'End-to-end browser testing in TypeScript',
      started: 'Dec 2026',
      summary:
        'Practice project: I test APIs with pytest and xUnit, and I am now learning to test web apps the way a user sees them, in a real browser. The suite runs against Sauce Demo, a public demo shop.',
      points: [
        'Covers the main shopping flow: login, adding and removing cart items, sorting by price, and checkout from login to order confirmation.',
        'Tests error cases too: a locked-out user, an empty username and a missing first name at checkout.',
        'Moving the tests to the Page Object Model: login, cart and sort tests already share LoginPage and ProductsPage classes.',
        'Set up to run on Chromium, Firefox and WebKit, with a GitHub Actions workflow on every push to main.',
      ],
      stack: ['Playwright', 'TypeScript', 'Page Object Model', 'GitHub Actions'],
      links: [{ label: 'code', href: `${GH}/playwright-automation` }],
    },
  ],
}

export const projects = [
  {
    name: 'Silverhand',
    tagline: 'Streaming service backend',
    period: 'Nov 2025 – Dec 2025',
    summary:
      'Solo 3-tier (PL/BLL/DAL) streaming API: titles, episodes, ingest jobs, watch progress, viewer profiles, favorites and subtitles, with Stripe subscriptions. Deployed on MonsterASP.',
    stack: ['ASP.NET Core', 'EF Core', 'SQL Server', 'Identity + JWT', 'Stripe', 'Scalar'],
    images: [
      { src: img('other/silverhand-api-crop.jpg'), alt: 'Silverhand Titles endpoints in the Scalar API reference' },
      { src: img('other/silverhand-api.jpg'), alt: 'Silverhand API reference: titles, episodes, plans, payments, subscriptions' },
      { src: img('other/silverhand-tree.png'), alt: 'Silverhand PL/BLL/DAL solution structure', tree: true },
    ],
    links: [{ label: 'code', href: `${GH}/Silverhand` }],
  },
  {
    name: 'AY Shop',
    tagline: 'E-commerce backend',
    period: 'Sep 2025',
    summary:
      'E-commerce backend for product catalog, order management and Stripe checkout, built on a clean BLL/DAL/PL layered architecture with separate admin and customer areas.',
    stack: ['ASP.NET Core', 'EF Core', 'Stripe', '3-tier'],
    // shown as a text tree on the card; the real Visual Studio screenshot opens on click
    tree: [
      ['AYShop.sln', ''],
      ['├── AYShop.PL', 'controllers · areas · Program.cs'],
      ['├── AYShop.BLL', 'services: classes + interfaces'],
      ['└── AYShop.DAL', 'data · DTOs · models · repositories'],
    ],
    images: [{ src: img('other/ayshop-tree.png'), alt: 'AY Shop BLL/DAL/PL solution structure', tree: true }],
    links: [{ label: 'code', href: `${GH}/AY_Shop` }],
  },
  {
    name: 'Ecoms',
    tagline: 'E-commerce web app',
    period: 'Oct 2024',
    summary: 'Component-based React storefront with product browsing, categories, auth and a shopping cart. Deployed on Render.',
    stack: ['React', 'Vite', 'JavaScript', 'Render'],
    images: [{ src: img('other/ecoms.jpg'), alt: 'Ecoms storefront home page' }],
    links: [
      { label: 'live', href: 'https://ecoums.onrender.com' },
      { label: 'code', href: `${GH}/FrontFinalProject` },
    ],
  },
  {
    name: 'Burgineer',
    tagline: 'Burger restaurant website',
    period: 'Aug 2024',
    summary: 'Five-page responsive restaurant site with a hero carousel, filterable menu, reservation and contact forms, and a light/dark toggle.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
    images: [
      { src: img('other/burgineer-home.jpg'), alt: 'Burgineer home page' },
      { src: img('other/burgineer-menu.jpg'), alt: 'Burgineer filterable menu' },
    ],
    links: [
      { label: 'live', href: 'https://abdalruhmanissa.github.io/FrontProject/' },
      { label: 'code', href: `${GH}/FrontProject` },
    ],
  },
]

export const skills = {
  languages: ['Python', 'C#', 'SQL', 'JavaScript', 'TypeScript'],
  backend: ['Django', 'Django REST Framework', 'ASP.NET Core Web API', 'Entity Framework Core', 'FastAPI', 'SignalR', 'ASP.NET Identity', 'Celery', 'Stripe', 'REST APIs'],
  databases: ['PostgreSQL', 'SQL Server', 'Redis'],
  architectureAndTesting: ['DDD', 'TDD', 'N-tier architecture', 'pytest', 'xUnit', 'Moq', 'Playwright', 'Integration testing', 'Functional & exploratory testing'],
  frontend: ['React', 'Next.js', 'Astro', 'Vite', 'MUI', 'Tailwind CSS', 'TanStack Query', 'Zustand', 'React Hook Form', 'Yup', 'Bootstrap', 'HTML', 'CSS'],
  ai: ['TensorFlow / Keras', 'OpenCV', 'Grad-CAM', 'LLM integration', 'Tesseract OCR'],
  cloudAndTools: ['Git', 'GitHub Actions (CI/CD)', 'Azure App Service', 'Google Cloud Run', 'Docker', 'Swagger', 'Postman', 'Serilog'],
  domain: ['Data governance', 'NDI', 'PDPL', 'NCA'],
  spoken: ['Arabic (native)', 'English (fluent)'],
}

export const timeline = [
  {
    hash: 'dst1126',
    ref: 'HEAD -> career',
    date: 'Nov 2026 – Present',
    title: 'Software Engineer · DStation',
    place: 'Riyadh, Saudi Arabia',
    points: [
      'Developing and testing RESTful APIs with Django REST Framework, PostgreSQL and pytest, following TDD and DDD.',
      'Analyzing compliance workflows, assessment logic and evidence requirements for the NDI and PDPL products.',
      'Contributing to the new NCA cybersecurity product, turning its business requirements into implementation rules.',
    ],
  },
  {
    hash: 'b0j2026',
    ref: 'internship',
    date: 'Jul 2026 – Nov 2026',
    title: 'IT Department Intern · Bank of Jordan',
    place: 'Ramallah, Palestine',
    link: { label: 'internship certificate', href: 'https://drive.google.com/file/d/1wGizIAIbqAQvKdyCF2dsFm89LNo5RyZH/view' },
    points: [
      'Completed the Mehnati Internship Program with rotations across banking systems, payment systems, networking and IT support.',
      'Gained hands-on exposure to enterprise IT operations in a regulated banking environment.',
      'Co-authored and presented an AI-powered banking assistant proposal: requirements, business benefits, roadmap and risks.',
    ],
  },
  {
    hash: 'ptuk226',
    ref: 'tag: graduated',
    date: 'Sep 2022 – Aug 2026',
    title: 'B.Sc. Computer Systems Engineering',
    place: 'Palestine Technical University – Kadoorie (PTUK), Tulkarm',
    points: ['Graduation project: Brainova, an AI-assisted brain-tumor MRI training platform.'],
  },
]

export const certifications = [
  {
    name: 'Operationalizing Generative AI Applications',
    by: 'SDAIA AthkaX × Microsoft · 6 hours',
    year: '2026',
    href: 'https://athkax.sdaia.gov.sa/certificate-verification?type=Course&id=621&certificate=SC26-002ZS',
  },
  {
    name: 'Introduction to AI Applications and Agents on Microsoft Azure',
    by: 'SDAIA AthkaX × Microsoft · 6 hours',
    year: '2026',
    href: 'https://athkax.sdaia.gov.sa/certificate-verification?type=Course&id=619&certificate=SC26-002ZN',
  },
  {
    name: 'Personal Data Protection',
    by: 'SDAIA AthkaX · 14 hours',
    year: '2026',
    href: 'https://athkax.sdaia.gov.sa/certificate-verification?type=Course&id=494&certificate=SC26-0028B',
  },
  {
    name: 'Introduction to Data in Microsoft Azure',
    by: 'SDAIA AthkaX · 8 hours',
    year: '2026',
    href: 'https://athkax.sdaia.gov.sa/certificate-verification?type=Course&id=643&certificate=SC26-002SC',
  },
  {
    name: 'Back-End Development with ASP.NET',
    by: 'Knowledge Academy · 100 hours',
    year: '2025',
    href: 'https://drive.google.com/file/d/1lMbnwj_me4IECmo8LuUzuVQkfTbgLkY5/view',
    linkLabel: 'certificate',
  },
  {
    name: 'Front End Development Program',
    by: 'Knowledge Academy · 100 hours',
    year: '2024',
    href: 'https://drive.google.com/file/d/1YJfo-XLvR8pUVnfO-ykaCtLXlo0X3-Cy/view',
    linkLabel: 'certificate',
  },
  {
    name: 'Programming for Data Science with Python',
    by: 'Udacity Nanodegree',
    year: '2024',
    href: 'https://drive.google.com/file/d/1qC0hOgSest5-i6ePEr5UZysnSIMmGjg3/view',
    linkLabel: 'certificate',
  },
]
