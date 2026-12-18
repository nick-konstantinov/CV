updateSkills(typeof currentLang !== 'undefined' ? currentLang : 'en');

function updateSkills(lang) {
  document.querySelectorAll('#skills-list [data-en]').forEach(heading => {
    heading.textContent = heading.dataset[lang] || heading.dataset.en;
  });
  document.querySelectorAll('#skills-list [data-skill-start]').forEach(item => {
    item.textContent = formatExperienceShort(item.dataset.skillStart, lang);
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
    if (event.pointerType !== 'mouse') return;
    setActive(event.target.closest('.skills__item'));
  });
  list.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse') setActive(null);
  });

  // A tap survives pointerleave. A second tap or a tap outside dismisses it.
  list.addEventListener('click', event => {
    if (event.pointerType === 'mouse') return;
    const chip = event.target.closest('.skills__item');
    setActive(chip === active ? null : chip);
  });
  document.addEventListener('pointerdown', event => {
    if (active && !list.contains(event.target)) setActive(null);
  });
  list.addEventListener('keydown', event => {
    if (event.key === 'Escape') setActive(null);
  });
})();
