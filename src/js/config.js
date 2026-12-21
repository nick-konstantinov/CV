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

  const warmRender = backendReady && apiBase === API_URL && location.protocol === 'https:';
  const freshFor = 10 * 60 * 1000;
  let lastReady = 0;
  let pending = null;

  function isReady() {
    return !warmRender || Date.now() - lastReady < freshFor;
  }

  async function checkHealth() {
    try {
      const response = await fetch(`${apiBase}/health`, {
        cache: 'no-store',
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        signal: AbortSignal.timeout(60000),
      });
      return response.ok && (await response.json()).ok === true;
    } catch {
      return false;
    }
  }

  // Only retry the read-only health check. Never delay or replay a user's POST.
  async function warmUp() {
    if (!await checkHealth()) {
      await new Promise(resolve => setTimeout(resolve, 2000));
      if (isReady() || !await checkHealth()) return;
    }
    lastReady = Date.now();
  }

  function warmBackend() {
    if (isReady() || pending) return;
    pending = warmUp().finally(() => { pending = null; });
  }

  async function postJson(path, payload) {
    const response = await fetch(apiBase + path, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(65000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const body = await response.json();
    lastReady = Date.now();
    return body;
  }

  window.AppConfig = {
    apiBase: apiBase,
    warmBackend,
    isReady,
    postJson,
    contactFormFakeSubmit: !backendReady,
    chatFakeReply: !backendReady,
  };

  warmBackend();
})();
