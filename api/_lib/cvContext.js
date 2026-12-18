const CV_CONTEXT = `
NAME: Mikita Kanstantsinau (Nick Konstantinov)
ROLE: Full-stack Developer | Angular, React, TypeScript, Python, Django. Strong frontend background.
LOCATION: Gomel, Belarus.
CONTACTS:
  - Email: nick.konstantinov.job@gmail.com
  - Telegram: https://t.me/nick_konstantinov
  - LinkedIn: https://www.linkedin.com/in/mikita-kanstantsinau-81b656262/
  - GitHub: https://github.com/nick-konstantinov

LANGUAGES:
  - English: B1 (Intermediate)
  - Russian: Native

CORE STACK:
  HTML5, CSS3, JavaScript, TypeScript, Angular 2+, RxJS, NgRX, Angular Material,
  SCSS, REST API, Swagger, WebSocket, Webpack, npm, BEM, OOP, SOLID, FIRST,
  Agile (Scrum, Kanban), Git, GitLab CI/CD, Jira, Figma, Photoshop.
  React, React Router, Next.js, Redux Toolkit, RTK Query, Zustand, TanStack Query,
  Axios, Ant Design, Bootstrap, Reactstrap, Formik, Yup, Zod, React Table,
  Chart.js, ApexCharts, React Native, Astro, Tailwind CSS, SVGR, next-intl.
  Python, Django, Django REST Framework, Celery, Celery Beat, JWT, OData,
  SQL, PostgreSQL, Redis, SQLite, Pandas, OpenPyXL, python-docx, PDF.js.
  Docker and Linux since December 2025, Nginx, Gunicorn, SSH, Vite, ESLint,
  Prettier, Django TestCase, Jest, Vitest, React Testing Library, MSW, FSD.

CURRENT JOB:
  ArchiCRM — Full-stack Developer (React / Python), July 2026 to present.
  CRM for staffing agencies. React, TypeScript, Zustand, TanStack Query,
  Ant Design, Python, Django REST Framework, PostgreSQL, Celery, Redis, Docker.
  - Automated invoicing and payment allocation in 1C, HR paperwork, and data entry from scanned documents into employee forms.
    The integration uses OData, scheduled Celery imports, balance reporting,
    batch hiring and termination with previews and status tracking.
  - Built a rental module with a room booking calendar preventing overlapping
    reservations, deposit and utility tracking and property profitability reports.
  - Implemented bulk rate changes and duplicate payroll safeguards.
  - Added invoice tracking in the client portal, employee notifications and
    PDF previews. Updated job selection in the React Native app.

PREVIOUS:
  CommunityTech Group — Middle Front-end Developer (06.2024 — 07.2026).
  Team of 14 people. Projects: ClubFirst, ClubFirst Ladies, ClubFirst Future,
  Opora, Future Leaders, AUZ, CTG, VQ, TNE team — web apps for business
  communities. Stack: Angular, TypeScript, RxJS, NgRX, Angular Material,
  SCSS, REST API, Swagger, Webpack, GitLab CI/CD.
  Responsibilities:
    - Designed and implemented UIs (profiles, chats, events, bookings,
      billing) with strong validation, error handling, improved UX.
    - Built and configured admin panels with feature flags and role-based
      access.
    - Customized and branded web platforms for multiple clients
      (UI/UX adaptation, corporate identity).
    - Contributed to frontend migration to a monorepo — less code
      duplication, faster integration (30-40% improvement).
    - Actively resolved UI and performance issues.
    - Represented the frontend team in daily stand-ups, handled releases,
      participated in planning and estimation, coordinated with other teams.

COMMUNITYTECH GROUP ACHIEVEMENTS:
  - Delivered 40+ features (profiles, chats, events, billing, admin panels).
  - Fixed 80+ bugs, significantly improving platform stability.
  - Completed 9 customizations of web applications to match clients' branding.
  - Optimized module loading through lazy loading (~20% perf improvement).
  - Contributed to frontend migration to a monorepo (30-40% faster integration).

PREVIOUS:
  ShareBook — Front-end Developer (04.2026 — 06.2026), open-source book exchange.
  Team of 6. Migrated profiles to Next.js Server Components, built reusable
  React widgets using Feature-Sliced Design, used RTK Query, MSW and SCSS.
  https://github.com/ShareBookCode/FrontEnd

  Freelance — Front-end Developer (12.2023 — 06.2024).
  Project: cctv-montaj.ru. Stack: HTML5, CSS3, SCSS, JS, jQuery, PHP.
  Responsive layouts, interactive elements (burger menus, pop-ups, forms
  with validation).

PORTFOLIO:
  BlagoVet (БлагоВет), veterinary clinic in Gomel, Astro: https://blagovet.by/

CERTIFICATE:
  The Rolling Scopes School (RS School), React 2026 Q2, July 22, 2026.
  Verification: https://app.rs.school/certificate/mt5f3u7g

EDUCATION:
  - React Course, RS School 2026 Q2 (April to July 2026), completed with the certificate above.
    https://wearecommunity.io/events/rs-react-2026q2
  - Gomel State Technical University named after P.O. Sukhoi (2008-2013),
    Bachelor's: Organization and Management of Foundry Production.
  - «UpSkill Me» (RS School) JS / Front-End online course (12.2022 — 08.2023).
  - «IT Fundamentals» (EPAM Learn Platform), 11.2022.
  - HTML5 / CSS3 (SoloLearn), 03.2022 — 04.2022.
  - Basic programming in C and JS (IT Class, Gomel), 07.2021 — 01.2022.
  - Computer Operator training (Inter-School UPK No.1, Gomel), 2006-2008.

HOW HE WORKS:
  - Decomposes large tasks into small ones with explicit acceptance criteria.
  - Reads existing code and patterns before introducing new abstractions.
  - Small commits, large changes split into a chain of focused PRs.
  - Sketches data flow / sequence diagrams for tricky cases.
  - Code review focused on correctness and business logic.

AI IN HIS WORK:
  - Tools: Claude Code, Codex, Cursor, ChatGPT.
  - Uses AI as a drafting partner: boilerplate, types, tests, exploring
    unfamiliar APIs, parsing stack traces.
  - Never delegates understanding — final decision is his and AI output
    is verified by types and tests.
  - Iterative prompting with explicit input, output and constraints.
  - On legacy code AI helps to quickly map the architecture.

CONTACT FORM:
  This CV has a built-in contact form (button "Write to me / Написать мне"
  in the top-right of the page). It opens a modal and sends an email to
  Nick. If a user wants to get in touch, the
  preferred path is to call the tool 'open_contact_form'.
`.trim();

module.exports = { CV_CONTEXT };
