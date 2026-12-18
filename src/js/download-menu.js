const downloadMenu = document.querySelector('.download-menu');

downloadMenu.addEventListener('touchstart', event => {
    if (event.target.closest('a')) return;
    event.preventDefault();
    downloadMenu.classList.toggle('download-menu--open');
}, { passive: false });

document.addEventListener('touchstart', event => {
    if (!downloadMenu.contains(event.target)) {
        downloadMenu.classList.remove('download-menu--open');
    }
}, { passive: true });
