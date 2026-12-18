const text = require('../../src/js/lang');
const { formatExperienceShort } = require('../../src/js/experience');
const { SKILLS, ADDITIONAL_SKILLS } = require('../../scripts/skills-data');

function getCvContext(lang) {
  const t = key => text[key][lang].replace(/<[^>]+>/g, '').replace(/&#171;/g, '«').replace(/&#187;/g, '»');
  const bullets = prefix => Object.keys(text).filter(key => key.startsWith(prefix) && !key.endsWith('-title')).map(t).join('\n  - ');
  const skills = groups => groups.map(group => {
    const items = group.items.map(({ label, en, start }) =>
      `${lang === 'en' && en ? en : label} (${formatExperienceShort(start, lang)})`);
    return `${group[lang]}: ${items.join(', ')}`;
  }).join('\n');

  return `
NAME: Mikita Kanstantsinau (Nick Konstantinov)
ROLE: ${t('professional-title')}
PROFILE: ${t('profile-text')}
LOCATION: ${t('address__text')}
CONTACTS:
  - Email: nick.konstantinov.job@gmail.com
  - Telegram: https://t.me/nick_konstantinov
  - LinkedIn: https://www.linkedin.com/in/mikita-kanstantsinau-81b656262/
  - GitHub: https://github.com/nick-konstantinov

LANGUAGES:
  - English: B1 (Intermediate)
  - Russian: Native

SKILLS (approximate time using each technology, including personal study and projects):
${skills(SKILLS)}
ADDITIONAL SKILLS:
${skills(ADDITIONAL_SKILLS)}

CURRENT JOB:
  ${t('archicrm-title')} (07.2026 — ${t('archicrm-present')})
  ${t('archicrm-description')}
  React, TypeScript, Zustand, TanStack Query, Ant Design, Python, Django REST Framework, PostgreSQL, Celery, Redis, Docker.
  - ${t('key-achievements-odata')}
  - ${t('key-achievements-automation')}
  - ${t('key-achievements-tests')}
  - ${bullets('archicrm-goal-')}
  Payment polling frequency is not settlement speed. Exchange operations are not invoices or payments.
  Do not extrapolate the observed success rate to uptime or a recurring monthly volume.

PREVIOUS:
  ${t('exp__speciality-name-cf')} (06.2024 — 07.2026)
  ${t('exp__text-cf-description')}. Team: ${t('exp__text-cf-team')}.
  ${t('exp__text-cf-prjs')}
  ${t('exp__text-cf-tech-stack')}
  - ${t('key-achievements-platform')}
  - ${t('key-achievements-optimized')}
  - ${t('key-achievements-integration')}
  - ${bullets('exp__text-cf-goal-')}

  ${t('exp__speciality-name-sb')} (04.2026 — 06.2026, open source, concurrent with CommunityTech)
  ${t('exp__text-sb-description')}. Team: ${t('exp__text-sb-team')}.
  ${t('exp__text-sb-tech-stack')}
  - ${bullets('exp__text-sb-goal-')}
  https://github.com/ShareBookCode/FrontEnd

  ${t('exp__speciality-name-fl')} (12.2023 — 06.2024)
  https://cctv-montaj.ru/ — ${t('exp__text-fl-description')}. HTML5, CSS3, SCSS, JS, jQuery, PHP.
  ${t('exp__text-fl-goal-1')}

PORTFOLIO:
  BlagoVet (БлагоВет), veterinary clinic in Gomel, Astro: https://blagovet.by/

CERTIFICATE:
  The Rolling Scopes School (RS School), React 2026 Q2, July 22, 2026.
  Verification: https://app.rs.school/certificate/mt5f3u7g

EDUCATION:
  - React Course, RS School 2026 Q2 (April to July 2026), completed with the certificate above.
  - ${t('exp__institution-name-university')} (2008–2013), ${t('exp__speciality-name-university')}.
  - «UpSkill Me» (RS School) JS / Front-End online course (12.2022 — 08.2023).
  - «IT Fundamentals» (EPAM Learn Platform), 11.2022.
  - HTML5 / CSS3 (SoloLearn), 03.2022 — 04.2022.
  - Basic programming in C and JS (IT Class, Gomel), 07.2021 — 01.2022.
  - Computer Operator training (Inter-School UPK No.1, Gomel), 2006-2008.

HOW HE WORKS:
  - ${bullets('how-i-work__approach-')}

AI IN HIS WORK:
  - ${bullets('how-i-work__ai-')}

CONTACT FORM:
  The built-in form opens via 'open_contact_form'. The visitor must submit it.
`.trim();
}

module.exports = { getCvContext };
