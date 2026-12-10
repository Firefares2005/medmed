/* lab-api.js — يبني أوامر الذكاء الاصطناعي لتبويبة Lab. يستعمل دالة ai التي يمررها الـ Worker (Groq عندك) */
const LANGS = { ar: 'Arabic', fr: 'French', en: 'English' };
const JSON_RULE = 'Return ONLY valid JSON, no markdown fences, no commentary.';
const QS = '{"q":"question text","opts":["option 1","option 2","option 3","option 4"],"ans":0,"why":"short explanation"}';

const TOOLS = {
  dissect: () =>
    'Dissect this MCQ. ' + JSON_RULE +
    ' Schema: {"type":"question type (e.g. single best answer, negation, all-of-the-above trap)","kw":["key words in the stem"],"trap":"main trap or empty string","opts":[{"l":"A","ok":true,"why":"1-2 sentences"}],"tip":"one-line takeaway"}. One entry per option, in order.',
  twin: (x) => {
    const lv = {
      easier: 'Make them easier than the original.',
      harder: 'Make them harder than the original.',
      neg: 'Phrase every question in the negative form (SAUF / n’est PAS).',
    }[x] || 'Same difficulty as the original, but worded differently.';
    return 'Write 4 new single-answer MCQs testing the SAME concept as the question above. ' + lv + ' ' + JSON_RULE +
      ' Schema: an array of ' + QS + ' where "ans" is the 0-based index of the correct option.';
  },
  cards: () =>
    'Create 6 to 10 revision flashcards covering the concept behind this question. ' + JSON_RULE +
    ' Schema: [{"f":"front (question or term)","b":"back (concise answer)"}].',
  mnemo: () =>
    'Give a memory aid for the key list or concept in this question: 1) a mnemonic, 2) a very short story or analogy, 3) three key points to remember. Keep it brief and in plain text.',
  course: (x) => {
    const d = { simple: 'Very simple, for a beginner, max 150 words.', deep: 'In-depth, resident level, up to 450 words.' }[x] || 'Standard length, around 250 words.';
    return 'Summarize the lesson behind this question with short sections (definition, physiopathology, diagnosis, treatment, exam pitfalls). ' + d;
  },
  case: () =>
    'Turn this question into a short clinical case (patient vignette of 3-5 lines), then write 3 progressive MCQs about it (diagnosis, next step, treatment or complication). ' + JSON_RULE +
    ' Schema: {"case":"vignette","qs":[' + QS + ']} where "ans" is the 0-based index.',
};

const clip = (s, n) => String(s == null ? '' : s).slice(0, n);
const json = (o, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json' } });

function context(it) {
  const L = 'ABCDEFGHIJ';
  const opts = (it.opts || []).slice(0, 10).map((o, i) => L[i] + '. ' + clip(o, 300)).join('\n');
  const good = (it.ans || []).map((i) => L[i]).join(', ') || 'n/a';
  const mine = (it.sel || []).map((i) => L[i]).join(', ') || 'none';
  return [
    'QUESTION CONTEXT',
    'Subject: ' + clip(it.topic, 120) + ' / ' + clip(it.sub, 120),
    it.caze ? 'Clinical case: ' + clip(it.caze, 1500) : '',
    'Question: ' + clip(it.text, 1500),
    opts ? 'Options:\n' + opts : '',
    'Correct answer: ' + good,
    it.done ? 'Student answered: ' + mine : 'Student has not answered yet.',
    it.sol ? 'Model answer: ' + clip(it.sol, 1000) : '',
    it.ex ? 'Official explanation: ' + clip(it.ex, 1000) : '',
  ].filter(Boolean).join('\n');
}

// ai(system, messages) => Promise<string>  (يُمرَّر من الـ Worker)
export async function handleLab(request, env, ai) {
  let b;
  try { b = await request.json(); } catch { return json({ err: 'bad' }, 400); }
  const tool = String(b.tool || '');
  const it = b.item || {};
  if ((tool !== 'chat' && !TOOLS[tool]) || !it.text) return json({ err: 'bad' }, 400);

  const system =
    'You are an expert tutor for Algerian medical students preparing for the résidanat exam. ' +
    'Keep medical terms in French. Write in ' + (LANGS[b.lang] || 'Arabic') + '. ' +
    'Be accurate; say so when unsure; never invent statistics or references.\n\n' + context(it) +
    (tool === 'chat' ? '\n\nAnswer the student concisely and pedagogically.' : '');

  let messages;
  if (tool === 'chat') {
    messages = (Array.isArray(b.msgs) ? b.msgs : []).slice(-12).map((m) => ({
      role: m.r === 'u' ? 'user' : 'assistant',
      content: clip(m.t, 1500),
    }));
    while (messages.length && messages[0].role !== 'user') messages.shift();
    if (!messages.length || messages[messages.length - 1].role !== 'user') return json({ err: 'bad' }, 400);
  } else {
    messages = [{ role: 'user', content: TOOLS[tool](clip(b.extra, 20)) }];
  }

  try {
    const text = await ai(system, messages);
    return json({ text });
  } catch {
    return json({ err: 'ai' }, 502);
  }
}