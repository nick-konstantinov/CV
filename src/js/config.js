(function () {
  const API_URL = 'https://cv-backend-srac.onrender.com';

  const PLACEHOLDER = 'https://YOUR-PROJECT.onrender.com';

  function detectApiBase() {
    const host = window.location.hostname;
    // JetBrains serves static files only. The local Express server handles API calls.
    if ((host === 'localhost' || host === '127.0.0.1') && location.port === '63342') {
      return 'http://127.0.0.1:3000';
    }
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host.endsWith('.onrender.com') ||
      host.endsWith('.vercel.app')
    ) {
      return '';
    }
    return API_URL;
  }

  const apiBase = detectApiBase();
  const backendReady = apiBase === '' || apiBase !== PLACEHOLDER;

  window.AppConfig = {
    apiBase: apiBase,
    contactFormFakeSubmit: !backendReady,
    chatFakeReply: !backendReady,
  };
})();
