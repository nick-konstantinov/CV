const fs = require('node:fs');
const path = require('node:path');
const { formatExperienceShort } = require('../src/js/experience.js');

const { SKILLS, ADDITIONAL_SKILLS } = require('./skills-data');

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
  <h3 class="skills__heading" ${bilingual(en, ru)}</h3>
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
