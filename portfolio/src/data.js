// All site content lives here, so updating the portfolio never means touching components.

const GH = 'https://github.com/AbdalruhmanIssa'
const img = (path) => `${import.meta.env.BASE_URL}images/${path}`

export const profile = {
  name: 'Abdulrahman Issa',
  handle: 'abdulrahman',
  role: 'Software Engineer · Python/Django · .NET · Full Stack',
  location: 'Riyadh, Saudi Arabia · Transferable Iqama',
  status: 'Software Engineer at DStation, always happy to connect',
  summary:
    'Software Engineer at DStation, building enterprise data governance and compliance software with Python, Django and Django REST Framework, test-first (TDD) and domain-driven (DDD). Background in .NET and full-stack development: C#, ASP.NET Core, EF Core, SQL Server/PostgreSQL and React, with automated testing, CI/CD and cloud deployments on Azure and Google Cloud.',
  // the neofetch block in the hero
  facts: [
    ['role', 'Software Engineer @ DStation'],
    ['focus', 'Python/Django · .NET · full stack'],
    ['now', 'Python, Django, DRF · TDD + DDD'],
    ['stack', 'C#, ASP.NET Core, EF Core, React'],
    ['data', 'PostgreSQL, SQL Server'],
    ['domain', 'Data governance · NDMO, NDI, PDPL'],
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
    role: 'My role: .NET backend + Python/TensorFlow AI inference service',
    summary:
      'A training platform for radiology students: upload an MRI, get an explainable AI prediction with a Grad-CAM heatmap, write a diagnostic report and receive supervisor feedback in real time. I have kept hardening it after graduation with tests, CI/CD, security fixes and observability.',
    highlights: [
      'Built a 3-tier ASP.NET Core API with four roles (SuperAdmin, Admin, Supervisor, Student); service-layer rules enforce the case lifecycle (upload → prediction → report → review), and every prediction goes through the backend, which stores the result.',
      'Built the FastAPI + TensorFlow inference service (EfficientNet-B1 with Grad-CAM) on Google Cloud Run; it validates that an upload is really a brain MRI and rejects anything else.',
      'Wrote 263 unit tests (xUnit, Moq, FluentAssertions) and set up GitHub Actions CI, a gated deploy to Azure App Service with a post-deploy health check, and gitleaks secret scanning.',
      'Secured the API with JWT in HttpOnly cookies plus CSRF protection, case-ownership checks on MRI and heatmap images, and rate-limited password-reset codes; added Serilog structured logging and /health/live + /health/ready endpoints.',
      'Delivered SignalR real-time notifications, QuestPDF case reports and role-based dashboards.',
      'In progress: a plain-language explanation endpoint for each prediction, with an optional LLM whose output is checked in code and falls back to a safe template.',
    ],
    stack: ['ASP.NET Core', 'EF Core', 'SQL Server', 'Identity + JWT', 'SignalR', 'QuestPDF', 'Serilog', 'xUnit', 'GitHub Actions', 'Python', 'FastAPI', 'TensorFlow/Keras', 'OpenCV', 'Azure App Service', 'Cloud Run'],
    architecture: [
      { label: 'React SPA', note: 'teammates', mine: false },
      { label: 'ASP.NET Core API', note: 'Azure App Service · SignalR', mine: true },
      { label: 'FastAPI service', note: 'Cloud Run', mine: true },
      { label: 'EfficientNet-B1', note: 'Grad-CAM', mine: true },
    ],
    gallery: [
      { src: img('brainova/app-ai-result.jpg'), name: 'ai-result.png', caption: 'AI diagnosis with Grad-CAM heatmap, served by my FastAPI service' },
      { src: img('brainova/app-supervisor-dashboard.jpg'), name: 'supervisor.png', caption: 'Supervisor dashboard: reports per day and AI predictions' },
      { src: img('brainova/app-my-cases.jpg'), name: 'feedback.png', caption: 'Supervisor feedback on a student case' },
      { src: img('brainova/app-admin-roles.jpg'), name: 'admin.png', caption: 'Admin dashboard: role distribution and permissions' },
      { src: img('brainova/app-report-details.jpg'), name: 'case.png', caption: 'Case details: MRI, prediction and student answers' },
      { src: img('brainova/app-pdf-report.jpg'), name: 'report.pdf', caption: 'Generated PDF case report' },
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
      'Unit tests (xUnit, Moq, FluentAssertions) plus integration tests on a real PostgreSQL database, including race conditions.',
    ],
    stack: ['.NET 10', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'Identity + JWT', 'QuestPDF', 'xUnit', 'Docker', 'React 19', 'MUI', 'TanStack Query'],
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
]

// "currently building" section. Keep it to 1–3 items, bump `updated` when you edit,
// and move an item into `projects` once it's done.
export const wip = {
  updated: 'Dec 13, 2026',
  items: [
    {
      name: 'RKO-Store',
      tagline: 'E-commerce REST API in Django, test-first',
      started: 'Dec 1, 2026',
      summary:
        'A Django REST Framework rebuild of my ASP.NET Core project AY Shop. I use the C# version as the spec and rebuild it one feature at a time the way my team at DStation works: tests first with pytest, one app per domain, and business rules in services.py so views and serializers stay thin.',
      points: [
        'Orders done: checkout turns the cart into an order in one transaction: prices are copied onto the order, stock goes down and the cart is emptied, or nothing is saved. Cash on delivery for now. Orders move pending → approved → shipped → delivered, and canceling puts the stock back.',
        'Checkout is safe under load: product rows are locked with select_for_update(), always in the same order so two checkouts can\'t deadlock. A threaded test has two customers race for the last item; exactly one wins and the other gets a clean 400. Another test breaks the last step on purpose and checks the order, stock and cart are all unchanged.',
        'Background jobs: Celery with a Redis broker. The order confirmation email is queued with transaction.on_commit, so a worker never looks for an order that could still roll back, and it retries with backoff if the mail server is down.',
        'Scheduled jobs with Celery Beat: every hour, orders left pending for 24 hours are canceled and their stock goes back; every Monday the admins get last week\'s sales report by email as PDF and Word. The cancel job goes through the same locked service as a customer, so an order an admin approves at that moment is skipped and running it twice changes nothing.',
        'Sales report for any date range as JSON, PDF (ReportLab) or Word (python-docx): totals, orders by status and sales per product, built with Postgres aggregates.',
        'Document text extraction: an admin uploads a PDF or Word file and gets its text back as JSON, with nothing saved. Each PDF page is read from its text layer first, and only scanned pages go through OCR (Tesseract), up to 5 per file. Files are checked by their first bytes, not their name; damaged or password-protected files get a clean 400, and a .docx that would unzip past 50 MB is refused, which stops zip bombs.',
        'API docs with drf-spectacular: Swagger UI and ReDoc, plus a published docs site. The OpenAPI schema is generated and validated in the test suite with zero warnings.',
        'Earlier phases: JWT auth with roles and password reset by email; catalog with search, filters and pagination (an N+1 fix cut the product list from 10 queries to 2); a cart that never oversells; images in Garage, a private S3-compatible bucket with expiring presigned URLs.',
        '629 pytest tests covering 99% of the app code: 401 / 403 / 404 cases, stock limits, races, rollbacks, scheduled jobs, bad uploads and query counts. They never touch Redis, Garage or a real mail server, and OCR tests use a fake unless Tesseract is installed.',
      ],
      stack: ['Python', 'Django', 'Django REST Framework', 'PostgreSQL', 'JWT', 'Celery', 'Celery Beat', 'Redis', 'drf-spectacular', 'ReportLab', 'python-docx', 'pypdf', 'Tesseract OCR', 'S3 / Garage', 'Docker', 'pytest', 'TDD', 'DDD'],
      // done: finished · now: in progress · next: not started
      roadmap: [
        ['Project skeleton', 'done'],
        ['Catalog: categories, brands, products', 'done'],
        ['Auth: JWT, roles, password reset', 'done'],
        ['Cart', 'done'],
        ['Orders with cash on delivery', 'done'],
        ['Sales reports: JSON, PDF, Word', 'done'],
        ['Swagger / OpenAPI docs', 'done'],
        ['S3 file storage (Garage)', 'done'],
        ['Celery: order emails, stale-order cancel, weekly report', 'done'],
        ['Text extraction from PDF / Word, OCR for scans', 'done'],
        ['Reviews', 'next'],
        ['User management', 'next'],
      ],
      links: [
        { label: 'code', href: `${GH}/RKO-Store` },
        { label: 'api docs', href: 'https://rko-store-api.docs.buildwithfern.com/rko-store-api' },
      ],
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
  languages: ['Python', 'C#', 'SQL', 'JavaScript', 'Java', 'C++'],
  backend: ['Django', 'Django REST Framework', 'ASP.NET Core Web API', 'Entity Framework Core', 'FastAPI', 'SignalR', 'ASP.NET Identity', 'Celery', 'REST APIs'],
  databases: ['PostgreSQL', 'SQL Server', 'Redis'],
  architectureAndTesting: ['DDD', 'TDD', 'N-tier architecture', 'pytest', 'xUnit', 'Moq', 'Integration testing', 'Functional & exploratory testing'],
  frontend: ['React', 'Vite', 'MUI', 'Tailwind CSS', 'HTML', 'CSS'],
  ai: ['TensorFlow / Keras', 'OpenCV', 'Grad-CAM', 'Tesseract OCR'],
  cloudAndTools: ['Git', 'GitHub Actions (CI/CD)', 'Azure App Service', 'Google Cloud Run', 'Docker', 'Serilog', 'Postman'],
  domain: ['Data governance', 'NDMO', 'NDI', 'PDPL'],
  spoken: ['Arabic (native)', 'English (professional working proficiency)'],
}

export const timeline = [
  {
    hash: 'dst1126',
    ref: 'HEAD -> career',
    date: 'Nov 2026 – Present',
    title: 'Software Engineer · DStation',
    place: 'Riyadh, Saudi Arabia',
    points: [
      'Building and testing Django REST Framework endpoints test-first (TDD) within DDD-structured modules.',
      'Contributing to a data governance and compliance product aligned with NDMO, NDI and PDPL.',
      'Validating features against business requirements and filing reproducible defect reports.',
    ],
  },
  {
    hash: 'b0j2026',
    ref: 'internship',
    date: 'Jul 2026 – Sep 2026',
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
