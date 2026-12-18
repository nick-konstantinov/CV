// Set available languages
const arrLangs = ['en', 'ru'];

function checkBrowserLang() {
  const navLang = navigator.language.slice(0, 2).toLocaleLowerCase();
  const result = arrLangs.some(elem => {
    return navLang === elem;
  });

  if (result) {
    return navLang;
  }
}

// The chat API reads the same translations without initializing the browser UI.
const browser = typeof document !== 'undefined';
const savedLang = browser && localStorage.getItem('language');
let currentLang = arrLangs.includes(savedLang) ? savedLang : (browser && checkBrowserLang()) || 'en';
const langBtns = browser ? document.querySelectorAll('[data-btn]') : [];
const experience = browser ? { getExperienceValue, formatExperienceLong } : require('./experience');
const commercialExperience = experience.getExperienceValue('2023-12');

// Text for main page
const mainPageText = {
  'cert-title': {
    en: "Certificates",
    ru: "Сертификаты",
  },
  'archicrm-description': {
    en: "CRM for staffing agencies to manage employee records, contracts and client billing.",
    ru: "CRM для управления персоналом, кадрового учёта и расчётов с контрагентами.",
  },
  'archicrm-present': {
    en: "Present",
    ru: "н. в.",
  },
  'archicrm-goal-1': {
    en: "Automated invoice exports to 1C. Median export time was 3 seconds, with the 95th percentile under 7 seconds.",
    ru: "Автоматизировал выгрузку счетов в 1С. Медианное время выгрузки — 3 секунды, P95 — менее 7 секунд.",
  },
  'archicrm-goal-2': {
    en: "Integrated 1C:ZUP to process hires and terminations in batches and track each request.",
    ru: "Интегрировал CRM с 1С:ЗУП для пакетного оформления приёма и увольнения сотрудников с отслеживанием статуса заявок.",
  },
  'archicrm-goal-3': {
    en: "Built a rental module with a booking calendar, automated billing and profitability reports by property.",
    ru: "Разработал модуль аренды с календарём бронирования, автоматическими начислениями и отчётами о доходности объектов.",
  },
  'archicrm-goal-4': {
    en: "Extended OCR to prefill employee forms from scanned documents, including handwritten records.",
    ru: "Доработал OCR для автозаполнения анкет сотрудников по сканам документов, включая рукописные данные.",
  },
  'archicrm-goal-5': {
    en: "Added bulk rate updates and safeguards against duplicate payroll entries.",
    ru: "Реализовал массовое изменение тарифов и защиту от повторных начислений в зарплатных ведомостях.",
  },
  'archicrm-goal-6': {
    en: "Provided daily production support and resolved 390 tickets, 96% on the day they were submitted.",
    ru: "Ежедневно поддерживал пользователей CRM. Закрыл 390 обращений, 96% из них — в день регистрации.",
  },
  'first-name': {
    en: 'Mikita',
    ru: 'Никита',
  },
  'last-name': {
    en: 'Kanstantsinau',
    ru: 'Константинов',
  },
  'professional-title': {
    en: "Full-stack Developer | Angular, React, TypeScript, Python, Django",
    ru: "Full-stack разработчик | Angular, React, TypeScript, Python, Django",
  },
  'archicrm-title': {
    en: "ArchiCRM – Full-stack Developer (React / Python)",
    ru: "ArchiCRM – Full-stack разработчик (React / Python)",
  },
  'contacts__title': {
    en: 'Contacts',
    ru: 'Контакты',
  },
  'address__title': {
    en: 'Address:',
    ru: 'Адрес:',
  },
  'address__text': {
    en: 'Gomel, Belarus',
    ru: 'г. Гомель, Беларусь',
  },
  'hard-skill__title': {
    en: 'Hard skills',
    ru: 'Проф. навыки',
  },
  'hard-skill__html-time': {
    en: 'yr+',
    ru: 'г+',
  },
  'hard-skill__css-time': {
    en: 'yr+',
    ru: 'г+',
  },
  'hard-skill__js-time': {
    en: 'yr+',
    ru: 'г+',
  },
  'hard-skill__ts-time': {
    en: 'yr+',
    ru: 'г+',
  },
  'hard-skill__angular-time': {
    en: 'yr+',
    ru: 'г+',
  },
  'soft-skill__title': {
    en: 'Soft skills',
    ru: 'Доп. навыки',
  },
  'soft-skill__git': {
    en: 'Version control (Git)',
    ru: 'Сист. контроля версий (Git)',
  },
  'soft-skill__ps': {
    en: 'Graphics editors (Ps, Figma)',
    ru: 'Граф. редакторы (Ps, Figma)',
  },
  'soft-skill__webpack-time': {
    en: 'yr+',
    ru: 'г+',
  },
  'soft-skill__git-time': {
    en: 'yr+',
    ru: 'г+',
  },
  'soft-skill__ps-time': {
    en: 'yr+',
    ru: 'г+',
  },
  'principles-skill__title': {
    en: 'Principles',
    ru: 'Принципы',
  },
  'languages-title': {
    en: 'Languages',
    ru: 'Языки',
  },
  'languages-text__en-title': {
    en: 'English:',
    ru: 'Английский:',
  },
  'languages-text__en-level': {
    en: 'B1 (Intermediate)',
    ru: 'B1 (Средний уровень)',
  },
  'languages-text__ru-title': {
    en: 'Russian:',
    ru: 'Русский:',
  },
  'languages-text__ru-level': {
    en: 'Native',
    ru: 'Родной',
  },
  'work-examples__title': {
    en: 'Work examples',
    ru: 'Примеры работ',
  },
  'work-examples__subtitle-layout': {
    en: 'Layout',
    ru: 'Вёрстка',
  },
  'work-examples__subtitle-js': {
    en: 'Web Applications | JavaScript',
    ru: 'Веб-приложения | JavaScript',
  },
  'work-examples__subtitle-angular': {
    en: 'Web Applications | Angular',
    ru: 'Веб-приложения | Angular',
  },
  'awards-title': {
    en: 'Awards',
    ru: 'Награды',
  },
  'profile-title': {
    en: 'Profile',
    ru: 'Профиль',
  },
  'profile-text': {
    en: `Full-stack developer with ${commercialExperience}+ years of professional experience and a focus on Angular, React and TypeScript. I build enterprise applications, design REST APIs with Python and Django, and integrate external services to automate HR and finance workflows. I also write automated tests, optimize performance and support applications in production.`,
    ru: `Full-stack разработчик. ${experience.formatExperienceLong(commercialExperience, 'ru')} коммерческого опыта. Специализируюсь на Angular, React и TypeScript. Разрабатываю корпоративные приложения, проектирую REST API на Python и Django, интегрирую внешние сервисы. Автоматизирую финансовые и кадровые процессы, пишу автотесты, оптимизирую производительность и сопровождаю приложения в production.`,
  },
  'detailed-title-key-achievements': {
    en: 'Key achievements',
    ru: 'Ключевые достижения',
  },
  'key-achievements-odata': {
    en: "Built an OData integration with 1C that handled 200,000+ operations with a 99.7% success rate.",
    ru: "Разработал интеграцию CRM с 1С по OData. Из 200 000+ операций обмена 99,7% завершились успешно.",
  },
  'key-achievements-automation': {
    en: "Automated invoicing and payment allocation. The CRM now checks for payments 12 times as often, every 5 minutes instead of hourly.",
    ru: "Автоматизировал выставление счетов и разнесение оплат. Сократил интервал проверки платежей в 12 раз — с 60 до 5 минут.",
  },
  'key-achievements-tests': {
    en: "Wrote 600+ automated tests for financial workflows, integrations and CRM business logic.",
    ru: "Написал 600+ автотестов для финансовых операций, интеграций и бизнес-логики CRM.",
  },
  'key-achievements-platform': {
    en: "Delivered 40+ features for a platform serving business communities and customized 9 versions to match client branding.",
    ru: "Реализовал 40+ функций для платформы бизнес-сообществ и адаптировал 9 её версий под фирменный стиль клиентов.",
  },
  'key-achievements-optimized': {
    en: "Improved Angular module loading speed by over 20% with lazy loading.",
    ru: "Ускорил загрузку модулей Angular более чем на 20% за счёт отложенной загрузки (lazy loading).",
  },
  'key-achievements-integration': {
    en: "Helped migrate frontend projects to a monorepo, cutting the time needed to integrate changes by 30–40%.",
    ru: "Участвовал в переносе фронтенд-проектов в монорепозиторий. Время интеграции изменений сократилось на 30–40%.",
  },
  'education__title': {
    en: 'Education',
    ru: 'Образование',
  },
  'education__subtitle-higher': {
    en: 'Higher education',
    ru: 'Высшее образование',
  },
  'exp__speciality-name-university': {
    en: '&#171;Production Organization and Management&#187; | Engineer',
    ru: '&#171;Организация и управление производством&#187; | Инженер',
  },
  'exp__institution-name-university': {
    en: 'Gomel State Technical University named after P. O. Sukhoi',
    ru: 'Гомельский государственный технический университет имени П. О. Сухого',
  },
  'exp__subtitle-additional': {
    en: 'Additional education',
    ru: 'Дополнительное образование',
  },
  'exp__date-from-react': {
    en: 'April 2026',
    ru: 'Апрель 2026',
  },
  'exp__date-to-react': {
    en: 'July 2026',
    ru: 'Июль 2026',
  },
  'exp__date-from-upskill': {
    en: 'December 2022',
    ru: 'Декабрь 2022',
  },
  'exp__date-to-upskill': {
    en: 'August 2023',
    ru: 'Август 2023',
  },
  'exp__speciality-name-upskill': {
    en: 'Online training course &#171;UpSkill Me&#187; | JS | Front-End',
    ru: 'Онлайн-курс &#171;UpSkill Me&#187; | JS | Front-End',
  },
  'exp__date-it-fundamentals': {
    en: 'November 2022',
    ru: 'Ноябрь 2022',
  },
  'exp__speciality-name-it-fundamentals': {
    en: 'Online training course &#171;IT Fundamentals&#187; | &#171;Basics of Computer Science. Basics of Programming. Math for IT&#187;',
    ru: 'Онлайн-курс &#171;IT Fundamentals&#187; | &#171;Основы информатики | Основы программирования | Математика для ИТ&#187;',
  },
  'exp__date-from-sl': {
    en: 'March 2022',
    ru: 'Март 2022',
  },
  'exp__date-to-sl': {
    en: 'April 2022',
    ru: 'Апрель 2022',
  },
  'exp__speciality-name-sl': {
    en: 'Online training course &#171;HTML5&#187; | &#171;CSS3&#187;',
    ru: 'Онлайн-курс &#171;HTML5&#187; | &#171;CSS3&#187;',
  },
  'exp__date-from-itc': {
    en: 'July 2021',
    ru: 'Июль 2021',
  },
  'exp__date-to-itc': {
    en: 'January 2022',
    ru: 'Январь 2022',
  },
  'exp__speciality-name-itc': {
    en: 'Training course &#171;Basic knowledge of programming and algorithm knowledge using C language and JS&#187;',
    ru: 'Обучающие курсы &#171;Базовые знания программирования и алгоритмов с использованием языков C и JS&#187;',
  },
  'exp__institution-name-itc': {
    en: '«IT Class» | Gomel',
    ru: '«IT Class» | Гомель',
  },
  'exp__speciality-name-upk': {
    en: 'Training for the profession of &#171;Computer Operator&#187;',
    ru: 'Обучение профессии &#171;Оператор ЭВМ&#187;',
  },
  'exp__institution-name-upk': {
    en: 'Educational Institution &#171;Inter-School UPK №1&#187; | Gomel',
    ru: 'УО &#171;Межшкольный УПК №1&#187;',
  },
  'detailed-title-work-exp': {
    en: 'Work experience',
    ru: 'Опыт работы',
  },
  'exp__speciality-name-sb': {
    en: 'ShareBook – Frontend Developer',
    ru: 'ShareBook – Frontend-разработчик',
  },
  'exp__text-sb-description': {
    en: 'Book-sharing (bookcrossing) platform for exchanging and giving away books',
    ru: 'Платформа для обмена книгами (буккроссинг): обмен и безвозмездная отдача книг',
  },
  'exp__text-sb-tech-stack': {
    en: 'Next.js, React, TypeScript, Redux Toolkit, RTK Query, SCSS Modules, next-intl, MSW, Zod, SVGR, Feature-Sliced Design',
    ru: 'Next.js, React, TypeScript, Redux Toolkit, RTK Query, SCSS Modules, next-intl, MSW, Zod, SVGR, Feature-Sliced Design',
  },
  'exp__text-sb-team': {
    en: '6 members',
    ru: '6 человек',
  },
  'exp__text-sb-goal-1': {
    en: 'Migrated profile pages to Next.js Server Components integrated with the real backend.',
    ru: 'Перенёс страницы профиля на Next.js Server Components с интеграцией реального бэкенда.',
  },
  'exp__text-sb-goal-2': {
    en: 'Built reusable widgets (book feed with grid and loading/error/empty states, profile header) following Feature-Sliced Design.',
    ru: 'Разработал переиспользуемые виджеты (лента книг с грид-вёрсткой и состояниями загрузки/ошибки/пустоты, шапка профиля) по методологии Feature-Sliced Design.',
  },
  'exp__text-sb-goal-3': {
    en: 'Implemented data fetching with RTK Query and MSW mocks, and extracted shared utilities.',
    ru: 'Реализовал загрузку данных через RTK Query и моки MSW, вынес общие утилиты.',
  },
  'exp__text-sb-goal-4': {
    en: 'Replaced third-party normalize/adaptive libraries with custom SCSS solutions.',
    ru: 'Заменил сторонние normalize/adaptive-библиотеки собственными SCSS-решениями.',
  },
  'exp__speciality-name-cf': {
    en: 'CommunityTech Group – Middle Frontend Developer',
    ru: 'CommunityTech Group – Middle Frontend-разработчик',
  },
  'exp__text-prjs-title': {
    en: 'Projects:',
    ru: 'Проекты:',
  },
  'exp__text-cf-prjs': {
    en: 'ClubFirst, ClubFirst Ladies, ClubFirst Future, Opora, Future Leaders, AUZ, CTG, VQ, TNE team',
    ru: 'ClubFirst, ClubFirst Ladies, ClubFirst Future, Opora, Фонд Будущих Лидеров, НАУЗ, CTG, VQ, ТНЭ team',
  },
  'exp__text-description-title': {
    en: 'Description:',
    ru: 'Описание:',
  },
  'exp__text-cf-description': {
    en: 'Web applications for business communities',
    ru: 'Веб-приложения для бизнес-сообществ',
  },
  'exp__text-tech-stack-title': {
    en: 'Tech stack:',
    ru: 'Технологический стек:',
  },
  'exp__text-cf-team-title': {
    en: 'Team:',
    ru: 'Команда:',
  },
  'exp__text-cf-tech-stack': {
    en: 'Angular, TypeScript, RxJS, NgRx, Angular Material, SCSS, REST API, Swagger, Webpack, npm, GitLab CI/CD, Agile, Scrum, Kanban, Jira',
    ru: 'Angular, TypeScript, RxJS, NgRx, Angular Material, SCSS, REST API, Swagger, Webpack, npm, GitLab CI/CD, Agile, Scrum, Kanban, Jira',
  },
  'exp__text-team-title': {
    en: 'Team:',
    ru: 'Команда:',
  },
  'exp__text-fl-description-title': {
    en: 'Description:',
    ru: 'Описание:',
  },
  'exp__institution-name-it-fundamentals': {
    en: 'EPAM Learn Platform',
    ru: 'EPAM Learn Platform',
  },
  'exp__text-cf-team': {
    en: '14 members',
    ru: '14 человек',
  },
  'exp__text-cf-goal-1': {
    en: "Built profile, chat, booking and billing features in Angular. Fixed 80+ bugs.",
    ru: "Разрабатывал профили, чаты, бронирование и биллинг на Angular. Исправил 80+ ошибок.",
  },
  'exp__text-cf-goal-2': {
    en: "Built admin panels with role-based access and feature flags.",
    ru: "Разрабатывал админ-панели с ролевым доступом и управлением функциями через feature flags.",
  },
  'exp__text-cf-goal-3': {
    en: "Contributed to the shared UI kit and reviewed code.",
    ru: "Участвовал в разработке общего UI-кита и проводил ревью кода.",
  },
  'exp__text-cf-goal-4': {
    en: "Estimated tasks, coordinated work with other teams and managed frontend releases.",
    ru: "Оценивал задачи, координировал работу с другими командами и выпускал релизы фронтенда.",
  },
  'exp__speciality-name-fl': {
    en: 'Freelance – Frontend Developer',
    ru: 'Фриланс – Frontend-разработчик',
  },
  'exp__text-fl-prjs-title': {
    en: 'Projects:',
    ru: 'Проекты:',
  },
  'exp__text-cf-description-title': {
    en: 'Description:',
    ru: 'Описание:',
  },
  'exp__text-fl-description': {
    en: 'Website for a company specializing in CCTV installation',
    ru: 'Сайт для компании по установке систем видеонаблюдения',
  },
  'exp__text-fl-tech-stack-title': {
    en: 'Tech stack:',
    ru: 'Технологический стек:',
  },
  'exp__text-fl-goal-1': {
    en: 'Implemented responsive layouts and interactive elements (burger menus, pop-ups, forms with validation).',
    ru: 'Реализовал адаптивную вёрстку и интерактивные элементы (бургер-меню, поп-апы, формы с валидацией).',
  },
  'exp__institution-name-llc-prom': {
    en: 'LLC &#171;Prompodgotovka&#187; | Gomel',
    ru: 'ООО &#171;Промподготовка&#187; | Гомель',
  },
  'exp__speciality-name-teacher': {
    en: 'Teacher',
    ru: 'Преподаватель',
  },
  'exp__institution-name-pei-prom': {
    en: 'Private Educational Institution &#171;Center for training, advanced training and retraining of workers &#171;Prompodgotovka&ndash;Obrazovanie&#187; | Gomel',
    ru: 'ЧУО &#171;Центр подготовки, повышения квалификации и переподготовки рабочих &#171;Промподготовка&ndash;Образование&#187; | Гомель',
  },
  'exp__speciality-name-centrolit': {
    en: 'Process engineer',
    ru: 'Инженер-технолог',
  },
  'exp__institution-name-centrolit': {
    en: 'OJSC &#171;Gomel Foundry &#171;CENTROLIT&#187; | Gomel',
    ru: 'ОАО &#171;Гомельский литейный завод &#171;ЦЕНТРОЛИТ&#187; | Гомель',
  },
  'references-title': {
    en: 'References',
    ru: 'Рекомендации',
  },
  'references-name-mazina': {
    en: 'Anna Mazina',
    ru: 'Анна Мазина',
  },
  'references-name-company-cf-1': {
    en: 'Project Manager',
    ru: 'Руководитель проектов',
  },
  'references-name-company-cf-2': {
    en: 'Resource owner',
    ru: 'Владелец ресурса',
  },
  'references-name-prozorov': {
    en: 'Andrey Prozorov',
    ru: 'Андрей Прозоров',
  },
  'title-key-skills': {
    en: 'Skills',
    ru: 'Навыки',
  },
  'how-i-work__title': {
    en: 'How I work',
    ru: 'Как я работаю',
  },
  'how-i-work__approach-title': {
    en: 'Approach to tasks',
    ru: 'Подход к задачам',
  },
  'how-i-work__approach-1': {
    en: 'Decompose large tasks into small ones with explicit acceptance criteria; validate assumptions as early as possible.',
    ru: 'Большие задачи декомпозирую на маленькие с явными acceptance-критериями; гипотезы проверяю как можно раньше.',
  },
  'how-i-work__approach-2': {
    en: 'Read existing code and look for established patterns in the repo before introducing new abstractions.',
    ru: 'Сначала читаю существующий код и ищу принятые в репо паттерны, и только потом ввожу новые абстракции.',
  },
  'how-i-work__approach-3': {
    en: 'Small commits with clear messages; large changes split into a chain of focused PRs.',
    ru: 'Делаю маленькие коммиты с понятными сообщениями; крупные изменения дроблю на цепочку сфокусированных PR.',
  },
  'how-i-work__approach-4': {
    en: 'For tricky cases — sketch the data flow / sequence diagram first (Figma / Excalidraw), then code.',
    ru: 'В сложных кейсах сперва рисую data flow или sequence-диаграмму (Figma / Excalidraw), а потом сажусь за код.',
  },
  'how-i-work__approach-5': {
    en: 'Code review focused on correctness and business logic, not just style.',
    ru: 'На код-ревью смотрю на корректность и бизнес-логику, а не только на стилистику.',
  },
  'how-i-work__ai-title': {
    en: 'AI in everyday work',
    ru: 'AI в повседневной работе',
  },
  'how-i-work__ai-1': {
    en: '<span class="how-i-work__tag">tools</span> Claude Code, Codex, Cursor, ChatGPT — depending on the task: refactors and routine in IDE, research / debugging in chat.',
    ru: '<span class="how-i-work__tag">инструменты</span> Claude Code, Codex, Cursor, ChatGPT — в зависимости от задачи: рефакторинг и рутина в IDE, исследование и дебаг в чате.',
  },
  'how-i-work__ai-2': {
    en: '<span class="how-i-work__tag">how</span> Treat AI as a drafting partner: boilerplate, types, tests, exploring unfamiliar APIs, parsing stack traces.',
    ru: '<span class="how-i-work__tag">как</span> Использую AI как соавтора черновика: бойлерплейт, типы, тесты, разбор незнакомого API, парсинг стектрейсов.',
  },
  'how-i-work__ai-3': {
    en: '<span class="how-i-work__tag">limits</span> Never delegate understanding — final decision and review are mine, AI output is verified by types and tests.',
    ru: '<span class="how-i-work__tag">границы</span> Не делегирую AI понимание задачи: финальное решение и ревью — за мной, вывод AI верифицирую типами и тестами.',
  },
  'how-i-work__ai-4': {
    en: '<span class="how-i-work__tag">prompts</span> Iterative prompting with explicit input, output and constraints; small step, check, refine.',
    ru: '<span class="how-i-work__tag">промпты</span> Промптинг итеративный: явные вход, выход и ограничения; маленький шаг — проверка — уточнение.',
  },
  'how-i-work__ai-5': {
    en: '<span class="how-i-work__tag">legacy</span> On legacy code AI helps to quickly map the architecture and produce the first diff for review.',
    ru: '<span class="how-i-work__tag">легаси</span> На легаси AI помогает быстро картографировать архитектуру и собрать первый diff под ревью.',
  },
  'contact-form__cta': {
    en: 'Write to me',
    ru: 'Написать мне',
  },
  'contact-form__name-placeholder': {
    en: 'Your name',
    ru: 'Ваше имя',
  },
  'contact-form__phone-placeholder': {
    en: '+375 ...',
    ru: '+375 ...',
  },
  'contact-form__email-placeholder': {
    en: 'you@example.com',
    ru: 'you@example.com',
  },
  'contact-form__message-placeholder': {
    en: 'Tell me a bit about the project, role or question...',
    ru: 'Расскажите о проекте, вакансии или просто задайте вопрос...',
  },
  'contact-form__close': {
    en: 'Close',
    ru: 'Закрыть',
  },
  'contact-form__title': {
    en: 'Get in touch',
    ru: 'Свяжитесь со мной',
  },
  'contact-form__subtitle': {
    en: 'Drop me a message and I will reply by email.',
    ru: 'Напишите сообщение — отвечу на указанный email.',
  },
  'contact-form__name-label': {
    en: 'Name',
    ru: 'Имя',
  },
  'contact-form__phone-label': {
    en: 'Phone',
    ru: 'Телефон',
  },
  'contact-form__email-label': {
    en: 'Email',
    ru: 'Email',
  },
  'contact-form__message-label': {
    en: 'Message',
    ru: 'Сообщение',
  },
  'contact-form__submit': {
    en: 'Send message',
    ru: 'Отправить',
  },
  'contact-form__status-sending': {
    en: 'Sending…',
    ru: 'Отправляем…',
  },
  'contact-form__status-success': {
    en: 'Message sent. I will reply by email shortly.',
    ru: 'Сообщение отправлено. Скоро отвечу на ваш email.',
  },
  'contact-form__status-error': {
    en: 'Could not send the message. Please try again or email me directly.',
    ru: 'Не удалось отправить сообщение. Попробуйте ещё раз или напишите мне на email.',
  },
  'contact-form__status-validation': {
    en: 'Please fix the highlighted fields.',
    ru: 'Поправьте выделенные поля, пожалуйста.',
  },
  'contact-form__error-name-too-short': {
    en: 'Name should be at least 2 characters.',
    ru: 'Имя должно содержать не менее 2 символов.',
  },
  'contact-form__error-phone-too-short': {
    en: 'Phone looks too short.',
    ru: 'Телефон выглядит слишком коротким.',
  },
  'contact-form__error-phone-invalid': {
    en: 'Phone should contain digits only (optionally starting with +).',
    ru: 'Телефон должен содержать только цифры (можно с + в начале).',
  },
  'contact-form__error-email-required': {
    en: 'Email is required.',
    ru: 'Укажите email.',
  },
  'contact-form__error-email-invalid': {
    en: 'Email looks invalid.',
    ru: 'Email выглядит некорректно.',
  },
  'contact-form__error-message-too-short': {
    en: 'Message should be at least 5 characters.',
    ru: 'Сообщение должно содержать не менее 5 символов.',
  },
  'ai-chat__launcher-aria': {
    en: 'Open AI assistant',
    ru: 'Открыть AI-помощника',
  },
  'ai-chat__close-aria': {
    en: 'Close',
    ru: 'Закрыть',
  },
  'ai-chat__send-aria': {
    en: 'Send',
    ru: 'Отправить',
  },
  'ai-chat__title': {
    en: 'CV Assistant',
    ru: 'CV-помощник',
  },
  'ai-chat__subtitle': {
    en: "Ask about Nick's experience",
    ru: 'Спросите об опыте Никиты',
  },
  'ai-chat__input-label': {
    en: 'Message',
    ru: 'Сообщение',
  },
  'ai-chat__input-placeholder': {
    en: 'Ask anything...',
    ru: 'Спросите что угодно...',
  },
  'ai-chat__greeting': {
    en: "Ask about Nick’s tech stack, projects, results or how to reach him.",
    ru: 'Спросите о стеке, проектах и достижениях Никиты или о том, как с ним связаться.',
  },
  'ai-chat__suggestion-stack': {
    en: 'What is the main stack?',
    ru: 'Какой основной стек?',
  },
  'ai-chat__suggestion-experience': {
    en: 'Tell me about recent experience',
    ru: 'Расскажи про последний опыт',
  },
  'ai-chat__suggestion-results': {
    en: 'What are his key achievements?',
    ru: 'Какие ключевые достижения?',
  },
  'ai-chat__suggestion-contact': {
    en: 'How can I get in touch?',
    ru: 'Как с ним связаться?',
  },
  'ai-chat__typing': {
    en: 'Assistant is typing',
    ru: 'Помощник печатает',
  },
  'ai-chat__error': {
    en: 'Sorry, I could not reply this time. Please try again or use the contact form.',
    ru: 'Не получилось ответить. Попробуйте ещё раз или воспользуйтесь формой обратной связи.',
  },
};

if (browser) window.mainPageText = mainPageText;
else module.exports = mainPageText;

// Append the commercial-experience counter to the work-experience title.
// getExperienceValue / formatExperienceLong come from experience.js.
(function appendExperienceToTitle() {
  const title = mainPageText['detailed-title-work-exp'];
  title.en = `Work experience (${experience.formatExperienceLong(commercialExperience, 'en')})`;
  title.ru = `Опыт работы (${experience.formatExperienceLong(commercialExperience, 'ru')})`;
})();

function changeLangAnimatedGrouped() {
  document.documentElement.lang = currentLang;
  const name = `${mainPageText['first-name'][currentLang]} ${mainPageText['last-name'][currentLang]}`;
  const role = mainPageText['professional-title'][currentLang].split(' | ')[0];
  document.title = `${name} | ${role}`;

  const groups = document.querySelectorAll('[data-lang-group]');

  groups.forEach(group => {
    const items = Array.from(group.querySelectorAll('[data-lang]'));
    if (group.hasAttribute('data-lang')) items.unshift(group);

    items.forEach((el, index) => {
      const key = el.dataset.lang;
      if (!key || !mainPageText[key]) return;

      el.classList.add('lang-animate');
      el.classList.add('lang-hide');

      setTimeout(() => {
        el.innerHTML = mainPageText[key][currentLang];
        el.classList.remove('lang-hide');
        setTimeout(() => el.classList.remove('lang-animate'), 300);
      }, 80 + index * 40);
    });
  });

  document
    .querySelectorAll('[data-lang-attr-placeholder], [data-lang-attr-aria-label], [data-lang-attr-title]')
    .forEach(el => {
      Array.from(el.attributes).forEach(attr => {
        if (!attr.name.startsWith('data-lang-attr-')) return;
        const targetAttr = attr.name.slice('data-lang-attr-'.length);
        const dict = mainPageText[attr.value];
        if (dict && dict[currentLang]) {
          el.setAttribute(targetAttr, dict[currentLang]);
        }
      });
    });
}

// Change language
if (browser) changeLangAnimatedGrouped();

function removeActiveClass(arr, activeClass) {
  arr.forEach(elem => {
    elem.classList.remove(activeClass);
  });
}

function checkActiveLangBtn() {
  switch (currentLang) {
    case 'en':
      document.querySelector('[data-btn="en"]').classList.add('lang-menu__btn--active');
      break;
    case 'ru':
      document.querySelector('[data-btn="ru"]').classList.add('lang-menu__btn--active');
      break;
    default:
      document.querySelector('[data-btn="en"]').classList.add('lang-menu__btn--active');
      break;
  }
}

// Check the active class of the language button
if (browser) checkActiveLangBtn();

// Change language when clicking language buttons
langBtns.forEach(btn => {
  btn.addEventListener('click', (event) => {
    currentLang = event.target.dataset.btn;
    localStorage.setItem('language', currentLang);
    removeActiveClass(langBtns, 'lang-menu__btn--active');
    btn.classList.add('lang-menu__btn--active');
    changeLangAnimatedGrouped();
    document.dispatchEvent(new CustomEvent('languagechange', {detail: {lang: currentLang}}));
  });
});
