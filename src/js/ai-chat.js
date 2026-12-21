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
      .replace(/([a-z])\.js\b/g, '$1js')
      .replace(/1\s*[сc]/g, '1c').replace(/зуп/g, 'zup')
      .replace(/[^a-zа-яё0-9]+/g, ' ').trim();
    const aliases = {
      '1c zup': ['zup', '1czup'],
      'django rest framework': ['drf'],
      'react native': ['rn', 'reactnative'],
      'react testing library': ['rtl'],
      'redux toolkit rtk query': ['redux', 'redux toolkit', 'rtk query'],
      'nextjs': ['next js'],
      'react': ['reactjs'],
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

  function projectStack(text) {
    const stack = id => document.querySelector('[data-stack="' + id + '"]').textContent;
    if (/share\s*book/i.test(text)) return 'ShareBook — ' + translate('exp__text-sb-tech-stack', '');
    if (/community\s*tech|club\s*first/i.test(text)) {
      return 'CommunityTech Group — ' + translate('exp__text-cf-tech-stack', '');
    }
    if (/archi\s*crm|текущ|последн|сейчас|current|latest|recent/i.test(text)) {
      return 'ArchiCRM — ' + stack('archicrm');
    }
    if (/фриланс|freelanc|cctv|видеонаблюден/i.test(text)) return 'CCTV — ' + stack('freelance');
    if (/благовет|blagovet/i.test(text)) return 'BlagoVet — Astro';
    return '';
  }

  function offlineReply(text) {
    const ru = getLang() === 'ru';
    const prefix = ru ? 'ИИ временно недоступен. Из резюме: ' : 'AI is temporarily unavailable. From the CV: ';
    if (/linked\s*in|линкед[иы]н/i.test(text)) {
      const linkedin = document.querySelector('.contacts__item-text--linkedin');
      if (linkedin) return prefix + 'LinkedIn: ' + linkedin.href;
    }
    if (/contact|get in touch|reach him|связаться|связи|контакт|написать|email|почт|телеграм|telegram/i.test(text)) {
      return prefix + 'nick.konstantinov.job@gmail.com · t.me/nick_konstantinov';
    }
    const quote = (...keys) => prefix + keys.map(key => translate(key, '')).join(' ');
    if (/certif|сертификат|rs school|курс react|react course/i.test(text)) {
      return prefix + 'RS School React 2026 Q2 (04.2026–07.2026) — https://app.rs.school/certificate/mt5f3u7g';
    }
    if (/город|локаци|где (?:он |никита )?(?:жив[её]т|находится|базируется)|откуда|\blocation\b|\bcity\b|where.*\b(live[s]?|based|from|located)\b/i.test(text)) {
      return quote('address__text');
    }
    const programming = /программирован|programming|coding/i.test(text);
    if (!programming && /английск|русск|язык|\b(english|russian|languages?|speak)\b/i.test(text)) {
      const language = code => translate('languages-text__' + code + '-title', '') + ' ' +
        translate('languages-text__' + code + '-level', '');
      return prefix + language('en') + '. ' + language('ru') + '.';
    }
    if (/образован|университет|education|degree|university/i.test(text)) {
      const qualification = translate('exp__speciality-name-university', '').replace(/&#171;|&#187;/g, '');
      return prefix + translate('exp__institution-name-university', '') + ' (2008–2013). ' + qualification;
    }
    const asksStack = /\bstack\b|стек|technolog|технолог|навык|skills|на ч[её]м|what .*used|built with/i.test(text.replace(/full[- ]stack/gi, ''));
    if (asksStack) {
      const project = projectStack(text);
      if (project) return prefix + project;
    }
    const asksExperience = /стаж|опыт|как давно|сколько (?:времени|работает|использует)|год[аы]? работы|лет|месяц|how long|years?|months?|experience|since when/i.test(text);
    const asksSkill = /работа[ел].* с |знает |владеет |использу[её]т |worked with|familiar with|\b(know|knows|used|use)\b/i.test(text);
    const asksTiming = /занима[ею]т|уходит на|выгрузк|обработк|how long .*take|time to (?:export|process)/i.test(text);
    if ((asksExperience || asksSkill) && !asksTiming) {
      const durations = skillDurations(text);
      if (durations) {
        if (/коммерческ|оплачиваем|commercial|paid|professional/i.test(text)) {
          return prefix + (ru
            ? 'Отдельный коммерческий стаж по технологиям не указан. Общий опыт с учётом обучения и личных проектов — '
            : 'Paid experience is not listed separately by skill. Overall estimates including study and personal projects — ') +
            durations.replace(/\.?$/, '.');
        }
        return prefix + durations.replace(/\.?$/, '.') + (ru
          ? ' Примерный стаж может включать обучение и личные проекты.'
          : ' Estimates may include study and personal projects.');
      }
    }
    if (/share\s*book/i.test(text)) {
      return prefix + translate('exp__speciality-name-sb', '') + ' (04.2026–06.2026). ' + translate('exp__text-sb-goal-1', '');
    }
    if (/community\s*tech|club\s*first/i.test(text)) {
      if (/ошиб|баг|bug/i.test(text)) return quote('exp__text-cf-goal-1');
      if (/загруз|lazy load|faster|speed/i.test(text)) return quote('key-achievements-optimized');
      if (/монореп|monorepo/i.test(text)) return quote('key-achievements-integration');
      return prefix + translate('exp__speciality-name-cf', '') + ' (06.2024–07.2026). ' + translate('key-achievements-platform', '');
    }
    if (/поддержк|обращени|support|tickets/i.test(text)) return quote('archicrm-goal-6');
    const asksCount = /сколько|количеств|число|how many|number of|count of|volume of/i.test(text);
    if (asksCount && /сч[её]т|invoic|плат[её]ж|оплат|payments?/i.test(text) && !/секунд|минут|времени|seconds?|minutes?|how long/i.test(text)) {
      return prefix + (ru
        ? 'Количество счетов и платежей не указано. Статистика обмена с 1С охватывает разные типы операций.'
        : 'Invoice and payment counts are not listed. The 1C exchange statistics cover several types of operations.');
    }
    if (/uptime|аптайм|доступность системы/i.test(text)) {
      return prefix + (ru ? 'Доступность системы не указана. ' : 'System uptime is not reported. ') +
        translate('key-achievements-odata', '');
    }
    if (/success rate|successful operations|процент успеш|дол[яю] успеш|успешн.*операци|операци.*успешн|99[.,]7/i.test(text)) {
      return quote('key-achievements-odata');
    }
    if (/settlement|payment processing|process payments|обработк[аиу] (?:оплат|платеж)|зачислени/i.test(text)) {
      return prefix + (ru
        ? 'Время обработки платежа не указано. CRM проверяет поступления каждые 5 минут.'
        : 'Payment processing time is not listed. The CRM checks for incoming payments every 5 minutes.');
    }
    if (/аренд|бронирован|rental|booking/i.test(text)) return quote('archicrm-goal-3');
    if (/ocr|скан|распознаван|scans/i.test(text)) return quote('archicrm-goal-4');
    if (/зуп|zup|кадров|hiring|termination|\bhr\b/i.test(text)) {
      return /плат[её]ж|оплат|сч[её]т|payment|invoic|1[сc]\s+(?:и|and)\s+/i.test(text)
        ? quote('key-achievements-automation', 'archicrm-goal-2')
        : quote('archicrm-goal-2');
    }
    if (/сч[её]т|invoic|p95/i.test(text) || (asksTiming && /выгрузк|export/i.test(text))) {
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
    if (programming && /язык|language/i.test(text)) return prefix + 'TypeScript, JavaScript, Python.';
    if (asksStack) {
      return prefix + 'Angular, React, TypeScript, RxJS, NgRx, Python, Django REST Framework, PostgreSQL, Celery, Redis, Docker.';
    }
    if (/archicrm|последн|текущ|сейчас|recent|current|latest/i.test(text)) {
      return prefix + translate('archicrm-title', '') + ' (07.2026 — ' + translate('archicrm-present', '') + '). ' +
        translate('archicrm-goal-1', '') + ' ' + translate('archicrm-goal-3', '');
    }
    const subject = text.replace(/\b(?:of )?(?:commercial |professional |paid |work |development |total |overall )+experience\b|\bof experience\b/gi, '');
    const specificSkill = /(?:^|\s)(?:с|со|в|на|по|with|in|using|of)\s+\S/i.test(subject) ||
      /\b[A-Z][\w.+#-]*\s+experience\b/.test(subject);
    if (asksSkill || (asksExperience && specificSkill && !/full[- ]?stack|front[- ]?end|back[- ]?end|в разработке/i.test(text))) {
      return prefix + (ru
        ? 'В резюме нет данных об опыте с этой технологией. Можно уточнить у Никиты через форму связи.'
        : 'The CV does not specify experience with this technology. You can ask Nick via the contact form.');
    }
    if (asksExperience || /работ|профил|profile|background|about nick/i.test(text)) {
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
    const slow = setTimeout(() => {
      const key = cfg.isReady() ? 'ai-chat__waiting' : 'backend-connecting';
      typing.removeAttribute('aria-label');
      typing.dataset.langKey = key;
      typing.textContent = translate(key, 'Waiting for a reply…');
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }, 3000);

    try {
      if (cfg.chatFakeReply) {
        renderMessage({role: 'assistant', text: offlineReply(text)});
        return;
      }

      const history = [...state.messages, userMessage].slice(-12);
      const body = await cfg.postJson('/api/chat', {lang: getLang(), messages: history});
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
      clearTimeout(slow);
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
    window.AppConfig.warmBackend();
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
