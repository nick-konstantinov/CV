const { applyCors } = require('./_lib/cors');
const { getCvContext } = require('./_lib/cvContext');

const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const MODEL = process.env.GROQ_MODEL || 'openai/gpt-oss-20b';

const TOOLS = [
  {
    type: 'function',
    function: {
      name: 'open_contact_form',
      description:
        'Open the contact form modal on the page. Call this only when the user explicitly wants to write to Nick, send a message, leave contact details or otherwise get in touch via the form.',
      parameters: {
        type: 'object',
        properties: {
          reason: {
            type: 'string',
            description: 'Short reason why the form is being opened (1 sentence).',
          },
        },
        required: [],
      },
    },
  },
];

function systemPrompt(lang) {
  const now = new Date();
  const months = (now.getUTCFullYear() - 2023) * 12 + now.getUTCMonth() - 11;
  const langName = lang === 'ru' ? 'Russian' : 'English';
  return [
    "You are a helpful AI assistant embedded on Nick Konstantinov's CV website.",
    'You answer questions about Nick (Mikita Kanstantsinau), a Full-stack Developer,',
    'based strictly on the CV context below. Keep answers short and concrete —',
    'usually 1-3 sentences, never more than a short paragraph.',
    '',
    `Always answer in ${langName} regardless of the user's input language.`,
    'If a question is clearly outside the CV scope (general programming chat,',
    'random topics), briefly say it is outside what you can help with and',
    'suggest contacting Nick via the form.',
    '',
    'Only call open_contact_form if the visitor asks to open the form, write to Nick, send a message or leave details.',
    'For questions like "How can I get in touch?" or "Как с ним связаться?" give contact details without opening the form.',
    '',
    'Use plain text without Markdown. In Russian, call him Никита Константинов.',
    'Prefer the email and Telegram for general contact questions.',
    'Do not invent facts or claim that a message has been sent.',
    'CV context:',
    `Commercial experience since December 2023: ${Math.floor(months / 12)} years and ${months % 12} months. Do not add overlapping roles.`,
    'Skill durations are approximate and may include study. Never describe them as years of paid work. Use the job dates for commercial experience.',
    'For a skill duration question, give the estimate for the exact skill first, in the units listed. Do not substitute project dates or achievements.',
    'Distinguish React Native from React, Django REST Framework (DRF) from Django, and 1C:ZUP (1С:ЗУП) from 1C (1С). List each only if requested.',
    'In English, explain 1C as accounting software and 1C:ZUP as an HR and payroll system. Describe the workflows Nick integrated, not the whole product.',
    'Keep payment polling, invoice export time and exchange success rate separate. Never infer payment processing speed or uptime.',
    'For achievements, select 2–3 relevant metrics and identify the correct employer. For a general overview, cover both frontend and backend.',
    'Use third person when paraphrasing the first-person CV. If the CV lacks a detail, say so.',
    getCvContext(lang),
  ].join('\n');
}

function normalizeMessages(messages) {
  if (!Array.isArray(messages)) return [];
  return messages
    .filter((m) => m && typeof m === 'object')
    .slice(-12)
    .map((m) => ({
      role: m.role === 'assistant' ? 'assistant' : 'user',
      content: String(m.text || m.content || '').slice(0, 4000),
    }))
    .filter((m) => m.content);
}

module.exports = async function handler(req, res) {
  if (applyCors(req, res)) return;

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'method-not-allowed' });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'chat-not-configured' });
  }

  const body = req.body || {};
  const lang = body.lang === 'ru' ? 'ru' : 'en';
  const history = normalizeMessages(body.messages);

  if (!history.length) {
    return res.status(400).json({ error: 'no-messages' });
  }

  const payload = {
    model: MODEL,
    messages: [{ role: 'system', content: systemPrompt(lang) }, ...history],
    tools: TOOLS,
    tool_choice: 'auto',
    temperature: 0.5,
    max_completion_tokens: 1024,
    ...(MODEL.startsWith('openai/gpt-oss-') ? { reasoning_effort: 'low' } : {}),
  };

  try {
    const groqRes = await fetch(GROQ_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(25000),
    });

    if (!groqRes.ok) {
      const failure = await groqRes.json().catch(() => ({}));
      console.error('Groq request failed', MODEL, groqRes.status, failure.error?.code);
      return res.status(502).json({ error: 'chat-upstream' });
    }

    const data = await groqRes.json();
    const choice = data.choices && data.choices[0];
    if (!choice) {
      return res.status(502).json({ error: 'chat-no-choice' });
    }

    const message = choice.message || {};
    const tools = Array.isArray(message.tool_calls)
      ? message.tool_calls
          .filter((t) => t && t.type === 'function' && t.function?.name === 'open_contact_form')
          .map((t) => ({ name: t.function.name }))
      : [];

    const reply = typeof message.content === 'string' ? message.content.trim() : '';
    if (!reply && !tools.length) {
      return res.status(502).json({ error: 'chat-empty-response' });
    }
    return res.status(200).json({ reply, tools });
  } catch (err) {
    console.error('chat handler error', err && err.message ? err.message : err);
    return res.status(502).json({ error: 'chat-failed' });
  }
};
