/* lab-api.js — أوامر Lab مع التحقق من صحة المخرجات وإعادة المحاولة */
const LANGS = { ar: 'Arabic', fr: 'French', en: 'English' };
const J = 'Return ONLY one valid JSON object. No markdown, no text before or after. Never put unescaped double quotes inside strings. ';
const Q = '{"q":"question","opts":["a","b","c","d"],"ans":0,"why":"short explanation"}';
const MD = 'Format: short "##" headings, "-" bullets. Use a Markdown table (max 3 columns, with a |---| separator row) ONLY to compare items. No code blocks, no HTML, no LaTeX. ';

const TOOLS = {
  dissect: () => 'Dissect this MCQ. ' + J + 'Schema: {"trap":"main trap or empty","opts":[{"l":"A","ok":true,"why":"1-2 sentences"}],"tip":"one-line takeaway"}. One entry per option, in order.',
  twin: (x) => 'Write 4 new single-answer MCQs on the SAME concept. ' +
    ({ easier: 'Easier than the original. ', harder: 'Harder than the original. ', neg: 'All in negative form. ' }[x] || 'Same difficulty. ') +
    J + 'Schema: {"qs":[' + Q + ']} where "ans" is the 0-based index.',
  cards: () => 'Create 8 revision flashcards on this concept. ' + J + 'Schema: {"cards":[{"f":"front","b":"concise back"}]}',
  case: () => 'Write a 3-5 line clinical vignette from this concept, then 3 progressive MCQs. ' + J + 'Schema: {"case":"vignette","qs":[' + Q + ']} where "ans" is the 0-based index.',
  mnemo: () => 'Give a memory aid: a mnemonic, a very short analogy, and three key points. Brief. ' + MD,
  course: (x) => 'Summarize the lesson behind this question: definition, mechanism, diagnosis, treatment, exam pitfalls. ' +
    ({ simple: 'Very simple, max 150 words. ', deep: 'In depth, up to 450 words. ' }[x] || 'About 250 words. ') + MD,
};

const str = (v) => typeof v === 'string' && v.trim() !== '';

function quiz(list) {
  return (Array.isArray(list) ? list : []).map((q) => {
    const opts = Array.isArray(q?.opts) ? q.opts.map(String) : [];
    let ans = q?.ans;
    if (typeof ans === 'string') ans = /^\d+$/.test(ans.trim()) ? Number(ans) : 'ABCDEFGHIJ'.indexOf(ans.trim().charAt(0).toUpperCase());
    return { q: String(q?.q || ''), opts, ans, why: String(q?.why || '') };
  }).filter((q) => q.q && q.opts.length >= 2 && Number.isInteger(q.ans) && q.ans >= 0 && q.ans < q.opts.length);
}

// يرجع البيانات سليمة أو null
const CHECK = {
  dissect: (d) => {
    const opts = (Array.isArray(d.opts) ? d.opts : []).filter((o) => o && str(o.why));
    return opts.length ? { trap: String(d.trap || ''), tip: String(d.tip || ''), opts } : null;
  },
  twin: (d) => { const qs = quiz(d.qs); return qs.length ? { qs } : null; },
  cards: (d) => {
    const cards = (Array.isArray(d.cards) ? d.cards : []).filter((c) => c && str(c.f) && str(c.b));
    return cards.length ? { cards } : null;
  },
  case: (d) => { const qs = quiz(d.qs); return str(d.case) && qs.length ? { case: d.case, qs } : null; },
};

function parse(text) {
  const s = String(text);
  const cut = s.slice(s.indexOf('{'), s.lastIndexOf('}') + 1);
  for (const c of [cut, cut.replace(/,\s*([}\]])/g, '$1')]) {
    try { return JSON.parse(c); } catch {}
  }
  return null;
}

const clip = (s, n) => String(s ?? '').slice(0, n);
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json' } });

function context(it) {
  const L = 'ABCDEFGHIJ';
  const letters = (a) => (Array.isArray(a) ? a : []).map((i) => L[i]).join(', ');
  return [
    'Subject: ' + clip(it.topic, 120) + ' / ' + clip(it.sub, 120),
    it.caze ? 'Clinical case: ' + clip(it.caze, 1500) : '',
    'Question: ' + clip(it.text, 1500),
    'Options:\n' + (Array.isArray(it.opts) ? it.opts : []).slice(0, 10).map((o, i) => L[i] + '. ' + clip(o, 300)).join('\n'),
    'Correct answer: ' + (letters(it.ans) || 'n/a'),
    it.done ? 'Student answered: ' + (letters(it.sel) || 'none') : '',
    it.sol ? 'Model answer: ' + clip(it.sol, 1000) : '',
    it.ex ? 'Official explanation: ' + clip(it.ex, 1000) : '',
  ].filter(Boolean).join('\n');
}

export async function handleLab(request, env, ai) {
  let b;
  try { b = await request.json(); } catch { return json({ err: 'bad' }, 400); }
  const tool = String(b.tool || '');
  const it = b.item || {};
  if ((tool !== 'chat' && !Object.hasOwn(TOOLS, tool)) || !it.text) return json({ err: 'bad' }, 400);

  const system = 'You are an expert tutor for Algerian medical students (résidanat). Keep medical terms in French. Write in ' +
    (LANGS[b.lang] || 'Arabic') + '. Be accurate, say when unsure, never invent statistics.\n\n' + context(it) +
    (tool === 'chat' ? '\n\nAnswer concisely. ' + MD : '');

  let messages;
  if (tool === 'chat') {
    messages = (Array.isArray(b.msgs) ? b.msgs : []).slice(-12)
      .map((m) => ({ role: m.r === 'u' ? 'user' : 'assistant', content: clip(m.t, 1500) }));
    while (messages.length && messages[0].role !== 'user') messages.shift();
    if (messages.at(-1)?.role !== 'user') return json({ err: 'bad' }, 400);
  } else {
    messages = [{ role: 'user', content: TOOLS[tool](clip(b.extra, 20)) }];
  }

  for (let i = 0; i < 2; i++) {
    try {
      const text = await ai(system, messages);
      if (!Object.hasOwn(CHECK, tool)) return json({ text });
      const d = parse(text);
      const data = d && CHECK[tool](d);
      if (data) return json({ data });
    } catch {}
  }
  return json({ err: 'ai' }, 502);
}