const downloadMenu = document.querySelector('.download-menu');

function updateDownloads(lang) {
    const ru = lang === 'ru';
    downloadMenu.querySelectorAll('a[data-format]').forEach(link => {
        const format = link.dataset.format;
        const file = `Mikita_Kanstantsinau_Fullstack_${ru ? 'RU' : 'EN'}.${format}`;
        link.href = `files/${file}`;
        link.download = file;
        const label = ru ? 'Скачать резюме на русском' : 'Download CV in English';
        link.setAttribute('aria-label', `${label} (${format.toUpperCase()})`);
    });
}

updateDownloads(currentLang);
document.addEventListener('languagechange', event => updateDownloads(event.detail.lang));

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
