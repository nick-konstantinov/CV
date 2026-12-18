const fs = require('node:fs');
const path = require('node:path');
const { formatExperienceShort } = require('../src/js/experience.js');

const SKILLS = [
  { en: 'Frontend', ru: 'Фронтенд', items: [
    { key: 'angular', label: 'Angular', start: '2024-06', color: '#dd0031' },
    { key: 'react', label: 'React', start: '2025-12', color: '#61dafb' },
    { key: 'typescript', label: 'TypeScript', start: '2024-06', color: '#3178c6' },
    { key: 'javascript', label: 'JavaScript', start: '2021-09', color: '#f7df1e' },
    { key: 'nextjs', label: 'Next.js', start: '2025-12', color: '#222222' },
    { key: 'rxjs', label: 'RxJS', start: '2024-06', color: '#b7178c' },
  ] },
  { en: 'State management', ru: 'Управление состоянием', items: [
    { key: 'ngrx', label: 'NgRx', start: '2024-06', color: '#ba2bd2' },
    { key: 'redux', label: 'Redux Toolkit / RTK Query', start: '2025-12', color: '#764abc' },
    { key: 'zustand', label: 'Zustand', start: '2026-07', color: '#327eaa', icon: 'badge' },
    { key: 'tanstackquery', label: 'TanStack Query', start: '2026-07', color: '#327eaa', icon: 'badge' },
  ] },
  { en: 'Backend & APIs', ru: 'Бэкенд и API', items: [
    { key: 'python', label: 'Python', start: '2026-07', color: '#327eaa' },
    { key: 'django', label: 'Django', start: '2026-07', color: '#327eaa' },
    { key: 'djangorestframework', label: 'Django REST Framework', start: '2026-07', color: '#327eaa', icon: 'django' },
    { key: 'celery', label: 'Celery', start: '2026-07', color: '#327eaa' },
    { key: 'restapi', label: 'REST API', start: '2024-06', color: '#327eaa', icon: 'badge' },
    { key: 'odata', label: 'OData', start: '2026-07', color: '#327eaa', icon: 'badge' },
  ] },
  { en: 'Databases', ru: 'Базы данных', items: [
    { key: 'postgresql', label: 'PostgreSQL', start: '2026-07', color: '#327eaa' },
    { key: 'redis', label: 'Redis', start: '2026-07', color: '#327eaa' },
    { key: 'sql', label: 'SQL', start: '2026-07', color: '#327eaa', icon: 'badge' },
  ] },
  { en: 'DevOps', ru: 'DevOps', items: [
    { key: 'docker', label: 'Docker', start: '2025-12', color: '#327eaa' },
    { key: 'linux', label: 'Linux', start: '2025-12', color: '#327eaa' },
    { key: 'nginx', label: 'Nginx', start: '2026-07', color: '#327eaa' },
    { key: 'gitlab', label: 'GitLab CI/CD', start: '2024-06', color: '#fc6d26' },
    { key: 'git', label: 'Git', start: '2022-01', color: '#f05032' },
  ] },
  { en: 'Testing', ru: 'Тестирование', items: [
    { key: 'jest', label: 'Jest', start: '2024-06', color: '#c21325' },
    { key: 'vitest', label: 'Vitest', start: '2025-12', color: '#6e9f18' },
    { key: 'rtl', label: 'React Testing Library', start: '2025-12', color: '#e33332' },
    { key: 'djangotestcase', label: 'Django TestCase', start: '2026-07', color: '#327eaa', icon: 'django' },
    { key: 'msw', label: 'MSW', start: '2025-12', color: '#ff6a33' },
  ] },
  { en: 'Architecture', ru: 'Архитектура', items: [
    { key: 'fsd', label: 'FSD', start: '2025-12', color: '#2a7fff', icon: 'badge' },
    { key: 'solid', label: 'SOLID', start: '2024-06', color: '#009688', icon: 'badge' },
    { key: 'oop', label: 'OOP', start: '2023-01', color: '#607d8b', icon: 'badge' },
    { key: 'bem', label: 'BEM', start: '2022-03', color: '#ff9800', icon: 'badge' },
  ] },
  { en: 'AI', ru: 'ИИ', items: [
    { key: 'claude', label: 'Claude Code', start: '2025-06', color: '#d97757' },
    { key: 'codex', label: 'Codex', start: '2026-12', color: '#327eaa', icon: 'badge' },
    { key: 'cursor', label: 'Cursor', start: '2025-06', color: '#444444' },
    { key: 'chatgpt', label: 'ChatGPT', start: '2026-05', color: '#327eaa', icon: 'badge' },
  ] },
];

const ADDITIONAL_SKILLS = [
  { en: 'UI & styling', ru: 'Интерфейсы и стили', items: [
    { key: 'html', label: 'HTML5', start: '2021-07', color: '#e34f26' },
    { key: 'css', label: 'CSS3', start: '2021-07', color: '#1572b6' },
    { key: 'scss', label: 'SCSS', start: '2023-01', color: '#cc6699' },
    { key: 'angular_material', label: 'Angular Material', start: '2024-06', color: '#3f51b5', icon: 'badge' },
    { key: 'antdesign', label: 'Ant Design', start: '2026-07', color: '#327eaa' },
    { key: 'tailwind', label: 'Tailwind CSS', start: '2025-12', color: '#06b6d4' },
    { key: 'bootstrap', label: 'Bootstrap', start: '2026-07', color: '#327eaa' },
    { key: 'reactstrap', label: 'Reactstrap', start: '2026-07', color: '#327eaa', icon: 'bootstrap' },
  ] },
  { en: 'Frameworks & libraries', ru: 'Фреймворки и библиотеки', items: [
    { key: 'reactnative', label: 'React Native', start: '2026-07', color: '#327eaa', icon: 'react' },
    { key: 'astro', label: 'Astro', start: '2026-12', color: '#327eaa', icon: 'badge' },
    { key: 'reactrouter', label: 'React Router', start: '2026-07', color: '#327eaa' },
    { key: 'axios', label: 'Axios', start: '2026-07', color: '#327eaa' },
    { key: 'next_intl', label: 'next-intl', start: '2025-12', color: '#14213b', icon: 'badge' },
    { key: 'svgr', label: 'SVGR', start: '2025-12', color: '#ff5722', icon: 'badge' },
    { key: 'reacttable', label: 'React Table', start: '2026-07', color: '#327eaa', icon: 'badge' },
    { key: 'chartdotjs', label: 'Chart.js', start: '2026-07', color: '#327eaa' },
    { key: 'apexcharts', label: 'ApexCharts', start: '2026-07', color: '#327eaa', icon: 'badge' },
  ] },
  { en: 'Forms & validation', ru: 'Формы и валидация', items: [
    { key: 'formik', label: 'Formik', start: '2026-07', color: '#327eaa', icon: 'badge' },
    { key: 'zod', label: 'Zod', start: '2025-12', color: '#3e67b1' },
    { key: 'yup', label: 'Yup', start: '2026-07', color: '#327eaa', icon: 'badge' },
  ] },
  { en: 'Services & integrations', ru: 'Сервисы и интеграции', items: [
    { key: 'websocket', label: 'WebSocket', start: '2024-06', color: '#00aaff', icon: 'badge' },
    { key: 'swagger', label: 'Swagger', start: '2024-06', color: '#85ea2d' },
    { key: 'jsonwebtokens', label: 'JWT', start: '2026-07', color: '#327eaa' },
    { key: 'celerybeat', label: 'Celery Beat', start: '2026-07', color: '#327eaa', icon: 'celery' },
    { key: '1c', label: '1С', en: '1C', start: '2026-07', color: '#327eaa', icon: 'badge' },
    { key: '1czup', label: '1С:ЗУП', en: '1C:ZUP', start: '2026-07', color: '#327eaa', icon: 'badge' },
  ] },
  { en: 'Data & files', ru: 'Данные и файлы', items: [
    { key: 'sqlite', label: 'SQLite', start: '2026-07', color: '#327eaa' },
    { key: 'pandas', label: 'Pandas', start: '2026-07', color: '#327eaa' },
    { key: 'openpyxl', label: 'OpenPyXL', start: '2026-07', color: '#327eaa', icon: 'badge' },
    { key: 'pythondocx', label: 'python-docx', start: '2026-07', color: '#327eaa', icon: 'badge' },
    { key: 'pdfjs', label: 'PDF.js', start: '2026-07', color: '#327eaa', icon: 'badge' },
  ] },
  { en: 'Build & deployment', ru: 'Сборка и развёртывание', items: [
    { key: 'vite', label: 'Vite', start: '2025-12', color: '#646cff' },
    { key: 'webpack', label: 'Webpack', start: '2024-06', color: '#8dd6f9' },
    { key: 'npm', label: 'npm', start: '2024-06', color: '#cb3837' },
    { key: 'gunicorn', label: 'Gunicorn', start: '2026-07', color: '#327eaa' },
    { key: 'ssh', label: 'SSH', start: '2026-07', color: '#327eaa', icon: 'badge' },
  ] },
  { en: 'Quality', ru: 'Качество кода и интерфейсов', items: [
    { key: 'eslint', label: 'ESLint', start: '2026-07', color: '#327eaa' },
    { key: 'prettier', label: 'Prettier', start: '2026-07', color: '#327eaa' },
    { key: 'a11y', label: 'Accessibility (a11y)', start: '2024-06', color: '#2a7fff', icon: 'badge' },
    { key: 'web_performance', label: 'Web Performance', start: '2024-06', color: '#ff9800', icon: 'badge' },
    { key: 'first', label: 'FIRST', start: '2024-06', color: '#ff5722', icon: 'badge' },
  ] },
  { en: 'Design', ru: 'Дизайн', items: [
    { key: 'figma', label: 'Figma', start: '2022-03', color: '#f24e1e' },
    { key: 'photoshop', label: 'Photoshop', start: '2022-03', color: '#31a8ff', icon: 'badge' },
  ] },
  { en: 'Teamwork', ru: 'Командная работа', items: [
    { key: 'jira', label: 'Jira', start: '2024-06', color: '#327eaa' },
    { key: 'agile', label: 'Agile (Scrum, Kanban)', start: '2024-06', color: '#8ed6fb', icon: 'badge' },
  ] },
];

function escapeHtml(text) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
}

function bilingual(en, ru) {
  return `data-en="${escapeHtml(en)}" data-ru="${escapeHtml(ru)}">${escapeHtml(en)}`;
}

function renderSkill({ key, label, en, start, color, icon = key }) {
  const name = en ? `<span ${bilingual(en, label)}</span>` : escapeHtml(label);
  return `<li class="skills__item skill--${key}" style="--skill-color: ${color}" tabindex="0">
  <img class="skills__item-icon" src="icons/tech/${icon}.svg" alt="" loading="lazy" width="18" height="18" />
  <span class="skills__item-label">${name}</span>
  <span class="skills__item-years" data-skill-start="${start}">${escapeHtml(formatExperienceShort(start, 'en'))}</span>
</li>`;
}

function indent(text, spaces) {
  return text.replace(/^/gm, ' '.repeat(spaces));
}

function renderGroup({ en, ru, items }) {
  return `<section class="skills__group">
  <h4 class="skills__heading" ${bilingual(en, ru)}</h4>
  <ul class="skills__list">
${indent(items.map(renderSkill).join('\n'), 4)}
  </ul>
</section>`;
}

const markup = `${SKILLS.map(renderGroup).join('\n')}
<details class="skills__more">
  <summary class="skills__toggle" ${bilingual('Additional skills', 'Дополнительные навыки')}</summary>
  <div class="skills__extra">
${indent(ADDITIONAL_SKILLS.map(renderGroup).join('\n'), 4)}
  </div>
</details>`;

const file = path.join(__dirname, '../src/index.html');
const html = fs.readFileSync(file, 'utf8');
const region = /(<div id="skills-list">)[\s\S]*?(<\/div> <!-- end skills-list -->)/;
if (!region.test(html)) throw new Error('Missing skills-list markers in src/index.html');
const updated = html.replace(region, (_, start, end) =>
  `${start}\n${indent(markup, 14)}\n            ${end}`);
if (html !== updated) fs.writeFileSync(file, updated);
