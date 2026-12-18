const SKILLS = [
  { en: 'Frontend', ru: 'Фронтенд', items: [
    { key: 'html', label: 'HTML5', start: '2021-07', color: '#e34f26' },
    { key: 'css', label: 'CSS3', start: '2021-07', color: '#1572b6' },
    { key: 'javascript', label: 'JavaScript', start: '2021-09', color: '#f7df1e' },
    { key: 'typescript', label: 'TypeScript', start: '2024-06', color: '#3178c6' },
    { key: 'angular', label: 'Angular 2+', start: '2024-06', color: '#dd0031' },
    { key: 'angular_material', label: 'Angular Material', start: '2024-06', color: '#3f51b5', icon: 'badge' },
    { key: 'react', label: 'React', start: '2025-12', color: '#61dafb' },
    { key: 'nextjs', label: 'Next.js', start: '2025-12', color: '#222222' },
    { key: 'rxjs', label: 'RxJS', start: '2024-06', color: '#b7178c' },
    { key: 'ngrx', label: 'NgRX', start: '2024-06', color: '#ba2bd2' },
    { key: 'redux', label: 'Redux Toolkit / RTK Query', start: '2025-12', color: '#764abc' },
    { key: 'zod', label: 'Zod', start: '2025-12', color: '#3e67b1' },
    { key: 'scss', label: 'SCSS', start: '2023-01', color: '#cc6699' },
    { key: 'tailwind', label: 'Tailwind CSS', start: '2025-12', color: '#06b6d4' },
    { key: 'svgr', label: 'SVGR', start: '2025-12', color: '#ff5722', icon: 'badge' },
    { key: 'next_intl', label: 'next-intl', start: '2025-12', color: '#14213b', icon: 'badge' },
    { key: 'reactrouter', label: 'React Router', start: '2026-07', color: '#327eaa' },
    { key: 'tanstackquery', label: 'TanStack Query', start: '2026-07', color: '#327eaa', icon: 'badge' },
    { key: 'zustand', label: 'Zustand', start: '2026-07', color: '#327eaa', icon: 'badge' },
    { key: 'axios', label: 'Axios', start: '2026-07', color: '#327eaa' },
    { key: 'antdesign', label: 'Ant Design', start: '2026-07', color: '#327eaa' },
    { key: 'bootstrap', label: 'Bootstrap', start: '2026-07', color: '#327eaa' },
    { key: 'reactstrap', label: 'Reactstrap', start: '2026-07', color: '#327eaa', icon: 'bootstrap' },
    { key: 'formik', label: 'Formik', start: '2026-07', color: '#327eaa', icon: 'badge' },
    { key: 'yup', label: 'Yup', start: '2026-07', color: '#327eaa', icon: 'badge' },
    { key: 'reacttable', label: 'React Table', start: '2026-07', color: '#327eaa', icon: 'badge' },
    { key: 'chartdotjs', label: 'Chart.js', start: '2026-07', color: '#327eaa' },
    { key: 'apexcharts', label: 'ApexCharts', start: '2026-07', color: '#327eaa', icon: 'badge' },
    { key: 'reactnative', label: 'React Native', start: '2026-07', color: '#327eaa', icon: 'react' },
    { key: 'astro', label: 'Astro', start: '2026-12', color: '#327eaa', icon: 'badge' },
  ] },
  { en: 'Backend & APIs', ru: 'Бэкенд и API', items: [
    { key: 'websocket', label: 'WebSocket', start: '2024-06', color: '#00aaff', icon: 'badge' },
    { key: 'swagger', label: 'Swagger', start: '2024-06', color: '#85ea2d' },
    { key: 'msw', label: 'MSW', start: '2025-12', color: '#ff6a33' },
    { key: 'python', label: 'Python', start: '2026-07', color: '#327eaa' },
    { key: 'django', label: 'Django', start: '2026-07', color: '#327eaa' },
    { key: 'djangorestframework', label: 'Django REST Framework', start: '2026-07', color: '#327eaa', icon: 'django' },
    { key: 'celery', label: 'Celery', start: '2026-07', color: '#327eaa' },
    { key: 'celerybeat', label: 'Celery Beat', start: '2026-07', color: '#327eaa', icon: 'celery' },
    { key: 'restapi', label: 'REST API', start: '2024-06', color: '#327eaa', icon: 'badge' },
    { key: 'jsonwebtokens', label: 'JWT', start: '2026-07', color: '#327eaa' },
    { key: 'odata', label: 'OData', start: '2026-07', color: '#327eaa', icon: 'badge' },
    { key: '1c', label: '1С', start: '2026-07', color: '#327eaa', icon: 'badge' },
    { key: '1czup', label: '1С:ЗУП', start: '2026-07', color: '#327eaa', icon: 'badge' },
  ] },
  { en: 'Databases & files', ru: 'Базы данных и файлы', items: [
    { key: 'sql', label: 'SQL', start: '2026-07', color: '#327eaa', icon: 'badge' },
    { key: 'postgresql', label: 'PostgreSQL', start: '2026-07', color: '#327eaa' },
    { key: 'redis', label: 'Redis', start: '2026-07', color: '#327eaa' },
    { key: 'sqlite', label: 'SQLite', start: '2026-07', color: '#327eaa' },
    { key: 'pandas', label: 'Pandas', start: '2026-07', color: '#327eaa' },
    { key: 'openpyxl', label: 'OpenPyXL', start: '2026-07', color: '#327eaa', icon: 'badge' },
    { key: 'pythondocx', label: 'python-docx', start: '2026-07', color: '#327eaa', icon: 'badge' },
    { key: 'pdfjs', label: 'PDF.js', start: '2026-07', color: '#327eaa', icon: 'badge' },
  ] },
  { en: 'Infrastructure & tooling', ru: 'Инфраструктура и инструменты', items: [
    { key: 'git', label: 'Git', start: '2022-01', color: '#f05032' },
    { key: 'vite', label: 'Vite', start: '2025-12', color: '#646cff' },
    { key: 'webpack', label: 'Webpack', start: '2024-06', color: '#8dd6f9' },
    { key: 'npm', label: 'Npm', start: '2024-06', color: '#cb3837' },
    { key: 'gitlab', label: 'GitLab CI/CD', start: '2024-06', color: '#fc6d26' },
    { key: 'docker', label: 'Docker', start: '2025-12', color: '#327eaa' },
    { key: 'linux', label: 'Linux', start: '2025-12', color: '#327eaa' },
    { key: 'nginx', label: 'Nginx', start: '2026-07', color: '#327eaa' },
    { key: 'gunicorn', label: 'Gunicorn', start: '2026-07', color: '#327eaa' },
    { key: 'ssh', label: 'SSH', start: '2026-07', color: '#327eaa', icon: 'badge' },
    { key: 'jira', label: 'Jira', start: '2024-06', color: '#327eaa' },
  ] },
  { en: 'Testing & quality', ru: 'Тестирование и качество', items: [
    { key: 'vitest', label: 'Vitest', start: '2025-12', color: '#6e9f18' },
    { key: 'jest', label: 'Jest', start: '2024-06', color: '#c21325' },
    { key: 'rtl', label: 'React Testing Library', start: '2025-12', color: '#e33332' },
    { key: 'a11y', label: 'Accessibility (a11y)', start: '2024-06', color: '#2a7fff', icon: 'badge' },
    { key: 'web_performance', label: 'Web Performance', start: '2024-06', color: '#ff9800', icon: 'badge' },
    { key: 'djangotestcase', label: 'Django TestCase', start: '2026-07', color: '#327eaa', icon: 'django' },
    { key: 'eslint', label: 'ESLint', start: '2026-07', color: '#327eaa' },
    { key: 'prettier', label: 'Prettier', start: '2026-07', color: '#327eaa' },
  ] },
  { en: 'Design', ru: 'Дизайн', items: [
    { key: 'figma', label: 'Figma', start: '2022-03', color: '#f24e1e' },
    { key: 'photoshop', label: 'Photoshop', start: '2022-03', color: '#31a8ff', icon: 'badge' },
  ] },
  { en: 'AI', ru: 'ИИ', items: [
    { key: 'claude', label: 'Claude Code', start: '2025-06', color: '#d97757' },
    { key: 'cursor', label: 'Cursor', start: '2025-06', color: '#444444' },
    { key: 'codex', label: 'Codex', start: '2026-12', color: '#327eaa', icon: 'badge' },
    { key: 'chatgpt', label: 'ChatGPT', start: '2026-05', color: '#327eaa', icon: 'badge' },
  ] },
  { en: 'Practices', ru: 'Практики', items: [
    { key: 'bem', label: 'BEM', start: '2022-03', color: '#ff9800', icon: 'badge' },
    { key: 'oop', label: 'OOP', start: '2023-01', color: '#607d8b', icon: 'badge' },
    { key: 'solid', label: 'SOLID', start: '2024-06', color: '#009688', icon: 'badge' },
    { key: 'first', label: 'FIRST', start: '2024-06', color: '#ff5722', icon: 'badge' },
    { key: 'fsd', label: 'FSD', start: '2025-12', color: '#2a7fff', icon: 'badge' },
    { key: 'agile', label: 'Agile (Scrum, Kanban)', start: '2024-06', color: '#8ed6fb', icon: 'badge' },
  ] },
];

function hexToRgba(hex, alpha) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

(function renderSkills() {
  const list = document.getElementById('skills-list');
  if (!list) return;

  list.innerHTML = SKILLS.map(group => `
    <section class="skills__group">
      <h4 class="skills__heading" data-en="${group.en}" data-ru="${group.ru}"></h4>
      <ul class="skills__list">${group.items.map(renderSkill).join('')}</ul>
    </section>
  `).join('');

  function renderSkill(skill) {
    const icon = skill.icon || skill.key;
    return `
      <li class="skills__item skill--${skill.key}"
          data-skill-start="${skill.start}"
          style="--skill-from: ${hexToRgba(skill.color, 0.45)}; --skill-to: ${hexToRgba(skill.color, 0.2)};">
        <span class="skills__item-bg"></span>
        <img class="skills__item-icon" src="icons/tech/${icon}.svg" alt="" loading="lazy" width="18" height="18" />
        <span class="skills__item-label">${skill.label}</span>
        <span class="skills__item-years"></span>
      </li>`;
  }

  updateSkills(typeof currentLang !== 'undefined' ? currentLang : 'en');
})();

function updateSkills(lang) {
  document.querySelectorAll('#skills-list .skills__heading').forEach(heading => {
    heading.textContent = heading.dataset[lang] || heading.dataset.en;
  });
  document.querySelectorAll('#skills-list .skills__item').forEach(item => {
    item.querySelector('.skills__item-years').textContent = `| ${formatExperienceShort(item.dataset.skillStart, lang)}`;
  });
}

document.addEventListener('languagechange', event => {
  updateSkills(event.detail.lang);
});

(function setupSkillHover() {
  const list = document.getElementById('skills-list');
  if (!list) return;

  let active = null;
  const setActive = chip => {
    if (active === chip) return;
    if (active) active.classList.remove('skills__item--active');
    active = chip;
    if (active) active.classList.add('skills__item--active');
  };

  list.addEventListener('pointermove', event => {
    const chip = event.target.closest('.skills__item');
    if (chip) setActive(chip); // over a gap -> keep the current chip active
  });
  list.addEventListener('pointerleave', () => setActive(null));
})();
