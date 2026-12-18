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
      'ai-chat__suggestion-results',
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

  function skillDurations(text) {
    const normalize = value => value.toLowerCase()
      .replace(/1\s*[сc]/g, '1c').replace(/зуп/g, 'zup')
      .replace(/[^a-zа-яё0-9]+/g, ' ').trim();
    const aliases = {
      '1c zup': ['zup', '1czup'],
      'django rest framework': ['drf'],
      'react native': ['rn', 'reactnative'],
      'react testing library': ['rtl'],
      'redux toolkit rtk query': ['redux', 'redux toolkit', 'rtk query'],
      'next js': ['nextjs'],
      'javascript': ['js'],
      'typescript': ['ts'],
      'postgresql': ['postgres'],
    };
    const terms = new Map();
    let maxWords = 1;
    document.querySelectorAll('#skills-list .skills__item').forEach(item => {
      const name = item.querySelector('.skills__item-label').textContent.trim();
      const key = normalize(name);
      const duration = item.querySelector('.skills__item-years').textContent;
      for (const term of [key, ...(aliases[key] || [])]) {
        terms.set(term, name + ' — ' + duration);
        maxWords = Math.max(maxWords, term.split(' ').length);
      }
    });
    // Consume the longest name at each position so "React and React Native" retains both.
    const words = normalize(text).split(' ');
    const matches = new Set();
    for (let i = 0; i < words.length; i++) {
      for (let size = Math.min(maxWords, words.length - i); size > 0; size--) {
        const match = terms.get(words.slice(i, i + size).join(' '));
        if (!match) continue;
        matches.add(match);
        i += size - 1;
        break;
      }
    }
    return [...matches].join(', ');
  }

  function offlineReply(text) {
    const ru = getLang() === 'ru';
    const prefix = ru ? 'ИИ временно недоступен. Из резюме: ' : 'AI is temporarily unavailable. From the CV: ';
    if (/contact|get in touch|reach him|связаться|связи|контакт|написать|email|почт|телеграм|telegram/i.test(text)) {
      return prefix + 'nick.konstantinov.job@gmail.com · t.me/nick_konstantinov';
    }
    const quote = (...keys) => prefix + keys.map(key => translate(key, '')).join(' ');
    if (/certif|сертификат|rs school|курс react|react course/i.test(text)) {
      return prefix + 'RS School React 2026 Q2 (04.2026–07.2026) — https://app.rs.school/certificate/mt5f3u7g';
    }
    if (/образован|университет|education|degree|university/i.test(text)) {
      const qualification = translate('exp__speciality-name-university', '').replace(/&#171;|&#187;/g, '');
      return prefix + translate('exp__institution-name-university', '') + ' (2008–2013). ' + qualification;
    }
    if (/стаж|опыт|как давно|сколько (?:времени|работает|использует)|год[аы]? работы|лет|месяц|how long|years?|months?|experience|since when/i.test(text)) {
      const durations = skillDurations(text);
      if (durations) {
        return prefix + durations.replace(/\.?$/, '.') + (ru
          ? ' Примерный стаж может включать обучение и личные проекты.'
          : ' Estimates may include study and personal projects.');
      }
    }
    if (/sharebook/i.test(text)) {
      return prefix + translate('exp__speciality-name-sb', '') + ' (04.2026–06.2026). ' + translate('exp__text-sb-goal-1', '');
    }
    if (/communitytech|clubfirst/i.test(text)) {
      return prefix + translate('exp__speciality-name-cf', '') + ' (06.2024–07.2026). ' + translate('key-achievements-platform', '');
    }
    if (/поддержк|обращени|support|tickets/i.test(text)) return quote('archicrm-goal-6');
    if (/аренд|бронирован|rental|booking/i.test(text)) return quote('archicrm-goal-3');
    if (/ocr|скан|распознаван|scans/i.test(text)) return quote('archicrm-goal-4');
    if (/зуп|zup|кадров|hiring|termination|\bhr\b/i.test(text)) {
      return /плат[её]ж|оплат|сч[её]т|payment|invoic|1[сc]\s+(?:и|and)\s+/i.test(text)
        ? quote('key-achievements-automation', 'archicrm-goal-2')
        : quote('archicrm-goal-2');
    }
    if (/сч[её]т|invoic|p95/i.test(text)) {
      return /оплат|плат[её]ж|payment/i.test(text)
        ? quote('key-achievements-automation', 'archicrm-goal-1')
        : quote('archicrm-goal-1');
    }
    if (/оплат|платеж|платёж|payment/i.test(text)) return quote('key-achievements-automation');
    if (/odata/i.test(text)) return quote('key-achievements-odata', 'key-achievements-automation');
    if (/1\s*[сc]|интеграци|integrations?/i.test(text)) {
      return quote('key-achievements-odata', 'key-achievements-automation', 'archicrm-goal-2');
    }
    if (/тест|\btests?\b|testing/i.test(text)) return quote('key-achievements-tests');
    if (/\bai\b|нейросет|искусственн|(?:^|\s)ии(?:\s|[?.!,]|$)/i.test(text)) {
      return quote('how-i-work__ai-1', 'how-i-work__ai-3').replace(/<span[^>]*>.*?<\/span> /g, '');
    }
    if (/достижен|результат|achiev|results|impact/i.test(text)) {
      return quote('key-achievements-odata', 'key-achievements-tests', 'key-achievements-platform');
    }
    if (/stack|стек|technolog|технолог|навык|skills/i.test(text)) {
      return prefix + 'Angular, React, TypeScript, RxJS, NgRx, Python, Django REST Framework, PostgreSQL, Celery, Redis, Docker.';
    }
    if (/archicrm|последн|текущ|сейчас|recent|current|latest/i.test(text)) {
      return prefix + translate('archicrm-title', '') + ' (07.2026 — ' + translate('archicrm-present', '') + '). ' +
        translate('archicrm-goal-1', '') + ' ' + translate('archicrm-goal-3', '');
    }
    if (/experience|опыт|работ|стаж|профил|profile|background|about nick|сколько лет|how (?:long|many years)/i.test(text)) {
      return quote('profile-text');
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
