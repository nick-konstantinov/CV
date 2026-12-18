function enableGlassHighlight(control) {
  const clearHighlight = () => control.classList.remove('has-highlight');

  control.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') return;

    // The expanded download list extends beyond the round menu button.
    const rect = control.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
      clearHighlight();
      return;
    }

    control.style.setProperty('--shine-x', x + 'px');
    control.style.setProperty('--shine-y', y + 'px');
    control.classList.add('has-highlight');
  });
  control.addEventListener('pointerleave', clearHighlight);
  control.addEventListener('pointercancel', clearHighlight);
}

document.querySelectorAll(
  '.header__cta, .lang-menu__btn, .download-menu, .download-menu__item, .ai-chat__close, .ai-chat__send, ' +
  '.contact-modal__close, .contact-form__submit, .back-to-top'
).forEach(enableGlassHighlight);

const backToTop = document.querySelector('.back-to-top');
const pageHeader = document.querySelector('.header');
new IntersectionObserver(([entry]) => {
  backToTop.classList.toggle('back-to-top--visible', entry.boundingClientRect.bottom < 0);
}).observe(pageHeader);

backToTop.addEventListener('click', () => {
  pageHeader.focus({ preventScroll: true });
  window.scrollTo({ top: 0 });
});
