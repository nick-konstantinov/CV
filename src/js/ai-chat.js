(function () {
  const launcher = document.querySelector('[data-ai-launcher]');
  const panel = document.querySelector('[data-ai-panel]');
  if (!launcher || !panel) return;

  const closeBtn = panel.querySelector('[data-ai-close]');
  const messagesEl = panel.querySelector('[data-ai-messages]');
  const suggestionsEl = panel.querySelector('[data-ai-suggestions]');
  const form = panel.querySelector('[data-ai-form]');
  const input = panel.querySelector('[data-ai-input]');
  const sendBtn = panel.querySelector('[data-ai-send]');

  const state = {
    messages: [],
    pending: false,
  };

  function getLang() {
    return currentLang;
  }

  function translate(key, fallback) {
    const dict = window.mainPageText && window.mainPageText[key];
    if (!dict) return fallback;
    return dict[getLang()] || dict.en || fallback;
  }

  function renderMessage(message) {
    const el = document.createElement('div');
    el.className = `ai-chat__message ai-chat__message--${message.role}`;
    el.textContent = message.text;
    messagesEl.appendChild(el);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return el;
  }

  function renderTyping() {
    const el = document.createElement('div');
    el.className = 'ai-chat__message ai-chat__message--typing';
    el.innerHTML = '<span></span><span></span><span></span>';
    el.setAttribute('aria-label', translate('ai-chat__typing', 'Assistant is typing'));
    messagesEl.appendChild(el);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return el;
  }

  function renderGreeting() {
    messagesEl.innerHTML = '';
    const greeting = translate(
      'ai-chat__greeting',
      "Ask me about Nick’s projects, tech stack or how to get in touch.",
    );
    const el = document.createElement('div');
    el.className = 'ai-chat__message ai-chat__message--assistant';
    el.textContent = greeting;
    el.dataset.langKey = 'ai-chat__greeting';
    messagesEl.appendChild(el);
  }

  function renderSuggestions() {
    suggestionsEl.innerHTML = '';
    const keys = [
      'ai-chat__suggestion-stack',
      'ai-chat__suggestion-experience',
      'ai-chat__suggestion-contact',
    ];
    keys.forEach((key) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ai-chat__suggestion';
      btn.dataset.langKey = key;
      btn.textContent = translate(key, key);
      btn.addEventListener('click', () => {
        input.value = btn.textContent;
        form.requestSubmit();
      });
      enableGlassHighlight(btn);
      suggestionsEl.appendChild(btn);
    });
  }

  function hideSuggestions() {
    suggestionsEl.style.display = 'none';
  }

  function offlineReply(text) {
    const ru = getLang() === 'ru';
    const prefix = ru ? 'ИИ временно недоступен. Из резюме: ' : 'AI is temporarily unavailable. From the CV: ';
    if (/contact|связ|написать|email|почт|телеграм|telegram/i.test(text)) {
      return prefix + 'nick.konstantinov.job@gmail.com · t.me/nick_konstantinov';
    }
    if (/certif|сертификат|rs school/i.test(text)) {
      return prefix + 'RS School React 2026 Q2 (22.07.2026) — https://app.rs.school/certificate/mt5f3u7g';
    }
    if (/stack|стек|technolog|технолог|навык|skills/i.test(text)) {
      return prefix + 'Angular, React, TypeScript, Python, Django REST Framework, PostgreSQL, Celery, Redis, Docker.';
    }
    if (/experience|опыт|работ|archicrm|current role/i.test(text)) {
      return prefix + (ru
        ? 'С июля 2026 года Никита работает в ArchiCRM как Full-stack Developer (React / Python). Реализовал интеграции с 1С и календарь бронирования помещений.'
        : 'Since July 2026, Nick has worked at ArchiCRM as a Full-stack Developer (React / Python). He built 1C integrations and a rental booking calendar.');
    }
    return translate('ai-chat__error', 'Please try again later.');
  }

  async function sendUserMessage(text) {
    if (!text.trim() || state.pending) return;

    state.pending = true;
    sendBtn.disabled = true;
    input.disabled = true;

    const userMessage = {role: 'user', text};
    renderMessage(userMessage);
    hideSuggestions();
    const typing = renderTyping();
    const cfg = window.AppConfig || {};
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 65000);

    try {
      if (cfg.chatFakeReply) {
        renderMessage({role: 'assistant', text: offlineReply(text)});
        return;
      }

      const history = [...state.messages, userMessage].slice(-12);
      const res = await fetch(`${cfg.apiBase || ''}/api/chat`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({lang: getLang(), messages: history}),
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const body = await res.json();
      const openContact = body.tools?.some(tool => tool.name === 'open_contact_form');
      const reply = openContact
        ? (getLang() === 'ru' ? 'Открыл форму связи.' : 'I opened the contact form.')
        : body.reply?.trim();
      if (!reply) throw new Error('Empty chat response');

      const answer = {role: 'assistant', text: reply};
      state.messages = [...history, answer].slice(-12);
      renderMessage(answer);
      if (openContact && panel.classList.contains('ai-chat__panel--open')) {
        closePanel();
        document.querySelector('[data-contact-open]').click();
      }
    } catch {
      renderMessage({role: 'assistant', text: offlineReply(text)});
    } finally {
      clearTimeout(timeout);
      typing.remove();
      state.pending = false;
      sendBtn.disabled = false;
      input.disabled = false;
      if (panel.classList.contains('ai-chat__panel--open')) input.focus();
    }
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text || state.pending) return;
    input.value = '';
    sendUserMessage(text);
  });

  function openPanel() {
    panel.classList.add('ai-chat__panel--open');
    launcher.classList.add('ai-chat__launcher--hidden');
    launcher.setAttribute('aria-expanded', 'true');
    if (!messagesEl.childElementCount) {
      renderGreeting();
      renderSuggestions();
    }
    setTimeout(() => input.focus(), 100);
  }

  function closePanel() {
    panel.classList.remove('ai-chat__panel--open');
    launcher.classList.remove('ai-chat__launcher--hidden');
    launcher.setAttribute('aria-expanded', 'false');
    launcher.focus();
  }

  launcher.addEventListener('click', openPanel);
  closeBtn.addEventListener('click', closePanel);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && panel.classList.contains('ai-chat__panel--open')) {
      closePanel();
    }
  });

  document.addEventListener('languagechange', () => {
    panel.querySelectorAll('[data-lang-key]').forEach((el) => {
      const key = el.dataset.langKey;
      const dict = window.mainPageText && window.mainPageText[key];
      if (dict) el.textContent = dict[getLang()] || dict.en || el.textContent;
    });
  });
})();
