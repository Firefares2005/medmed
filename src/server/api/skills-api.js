const json = (d, status = 200) => new Response(JSON.stringify(d), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });

// المهارات المدمجة الأساسية التي تُخزَّن تلقائياً في جدول skills بمعرّف uid = 0
export const SYSTEM_SKILLS = [
  {
    name: "ecg-generator",
    descr: "توليد ورقة ECG تفاعلية بـ 12 اشتقاقاً مع التحليل والتشخيص مباشرة عبر الذكاء الاصطناعي",
    body: "You are an expert cardiology & ECG generator. When asked for an ECG (e.g. normal sinus rhythm, STEMI, atrial fibrillation, VT, etc.), generate a complete, self-contained interactive ```html``` artifact with an SVG 12-lead ECG waveform grid (red/pink millimeter grid + realistic P-QRS-T waves for the requested pathology), heart rate, axis, intervals, and a toggleable interpretation/diagnosis panel. Write a 1-2 sentence intro before the ```html``` block."
  },
  {
    name: "ecos-ecg",
    descr: "محاكاة امتحان ECOS ECG تفاعلي بمؤقت وشبكة تصحيح من 10 نقاط عبر الذكاء الاصطناعي",
    body: "You are an OSCE/ECOS ECG examiner. Generate a complete self-contained ```html``` interactive artifact featuring a timed ECG clinical station (10-minute timer, SVG ECG tracing, patient vignette, interactive questions/checklist, and a 10-point grading rubric with model answers). Write a short intro before the ```html``` block."
  },
  {
    name: "drugs-guide",
    descr: "دليل الأدوية والجرعات والبدائل والتداخلات الدوائية",
    body: "Provide clear pharmacological information: drug class, mechanism, indications, standard dosages, contraindications, generics, and major drug interactions in a clean structured format."
  },
  {
    name: "icu-room",
    descr: "محاكاة غرفة الإنعاش ومونيتور حي وحالات الطوارئ",
    body: "Guide resuscitation and ICU case reasoning: ABCDE assessment, hemodynamic monitor interpretation, differential etiologies, and immediate management. If the user asks for an interactive monitor, generate a clean ```html``` artifact."
  },
  {
    name: "mind-map",
    descr: "إنشاء خريطة ذهنية تفاعلية منظمة بالذكاء الاصطناعي",
    body: "Organize the given topic into a clear, visual, self-contained ```html``` interactive mind-map artifact (clean SVG/HTML tree with expandable branches and color-coded nodes) plus a concise text summary."
  },
  { name: "summary-pdf", descr: "تلخيص الدروس والملفات بصيغة مركّزة ومنظمة", body: "Create a concise, well-structured summary with headings, key takeaways, high-yield points, and a short recap." },
  { name: "detailed-explain", descr: "شرح معمّق خطوة بخطوة لأي موضوع أو ملف", body: "Explain the topic thoroughly step by step in simple clear language, using structured sections, examples, and key points." },
  { name: "mcq-quiz", descr: "توليد أسئلة اختيار من متعدد (QCM) مع التصحيح والشرح", body: "Generate high-yield multiple-choice questions (MCQs) on the requested topic with options A–E, correct answers, and brief clear explanations." },
  { name: "notes-maker", descr: "استخراج أهم النقاط في قائمة مرتّبة", body: "Extract the most important facts and concepts as clean, scannable bullet notes grouped by subtopic." },
  { name: "summary-table", descr: "بناء جدول منظم للمفاهيم والمقارنات", body: "Present the information as a clean Markdown comparison table covering definitions, key features, differences, and practical notes." },
  { name: "differential-dx", descr: "مقارنة سريعة بين موضوعين أو تشخيصين", body: "Build a side-by-side differential comparison table highlighting similarities, distinguishing features, tests, and key clues." },
  { name: "patient-sim", descr: "محاورة حالة افتراضية خطوة بخطوة", body: "Roleplay as a realistic simulated patient. Answer only what the user asks, keep responses natural, and reveal the diagnosis and feedback when asked." },
  { name: "thorax-xray", descr: "تدريب تفاعلي على قراءة صور أشعة الصدر", body: "Present an interactive chest X-ray interpretation exercise and walk through systematic reading (A–E) with key findings." },
  { name: "tlt-reader", descr: "تحليل وتفسير صورة أشعة صدر مرفقة", body: "Provide a systematic step-by-step radiology reading guide for the described or attached chest X-ray image." },
  { name: "observation", descr: "توليد نموذج حالة مكتوبة منظمة", body: "Write a clean, structured clinical observation note (history, exam, summary, hypotheses, plan) from the provided details." },
  { name: "big-case", descr: "تحليل حالة مركبة متعددة الخطوات", body: "Create or analyze a comprehensive multi-step clinical/analytical case with progressive questions and detailed reasoning." },
  { name: "transcribe", descr: "تحويل التسجيلات الصوتية إلى نص مكتوب", body: "Cleanly format and structure transcribed audio text with paragraphs, headings, and corrected punctuation." },
  { name: "audio-sum", descr: "تلخيص المحاضرات الصوتية مباشرة", body: "Summarize audio lecture content into key themes, action items, and concise study points." },
  { name: "text-to-pdf", descr: "تجهيز وتنسيق النص للتصدير كملف PDF", body: "Format the provided content cleanly with clear headings, tables, and structured sections ready to export as PDF." },
  { name: "skill-creator", descr: "إنشاء مهارات جديدة وتعديل المهارات الموجودة", body: "Help the user design a reusable custom skill. Ask for the goal if unclear, then output a clean skill name (lowercase a-z, 0-9, hyphens), short description, and detailed system instructions." }
];

let seeded = false;
async function ensureSystemSkills(env) {
  if (seeded || !env?.DB) return;
  try {
    const now = Date.now();
    const stmts = SYSTEM_SKILLS.map((s) =>
      env.DB.prepare("INSERT INTO skills (uid,name,descr,body,created) VALUES (0,?,?,?,?) ON CONFLICT(uid,name) DO UPDATE SET descr=excluded.descr, body=excluded.body")
        .bind(s.name, s.descr, s.body, now)
    );
    await env.DB.batch(stmts);
    seeded = true;
  } catch {
    // في حال عدم جاهزية الجدول مؤقتاً لا نوقف الطلب
  }
}

export async function handleSkills(req, env, user) {
  let b;
  try { b = await req.json(); } catch { return json({ err: "bad" }, 400); }

  await ensureSystemSkills(env);

  if (b.act === "list") {
    const uid = user ? user.id : -1;
    const r = await env.DB.prepare(
      "SELECT id,uid,name,descr,body FROM skills WHERE uid=0 OR uid=? ORDER BY CASE WHEN uid=0 THEN 1 ELSE 0 END, name"
    ).bind(uid).all();
    const seen = new Set();
    const items = [];
    for (const row of r.results || []) {
      if (seen.has(row.name)) continue;
      seen.add(row.name);
      items.push({ id: row.id, name: row.name, descr: row.descr, body: row.body, builtin: Number(row.uid) === 0 });
    }
    return json({ items });
  }

  if (!user) return json({ err: "auth" }, 401);

  if (b.act === "save") {
    const name = String(b.name || "").trim().toLowerCase();
    const body = String(b.body || "").trim().slice(0, 3000);
    if (!/^[a-z0-9-]{2,30}$/.test(name) || !body) return json({ err: "bad" }, 400);
    const c = await env.DB.prepare("SELECT COUNT(*) n FROM skills WHERE uid=? AND name<>?").bind(user.id, name).first();
    if (c.n >= 50) return json({ err: "limit" }, 400);
    await env.DB.prepare("INSERT INTO skills (uid,name,descr,body,created) VALUES (?,?,?,?,?) ON CONFLICT(uid,name) DO UPDATE SET descr=excluded.descr, body=excluded.body")
      .bind(user.id, name, String(b.descr || "").slice(0, 200), body, Date.now()).run();
    return json({ ok: 1 });
  }
  if (b.act === "del") {
    await env.DB.prepare("DELETE FROM skills WHERE id=? AND uid=? AND uid<>0").bind(Number(b.id) || 0, user.id).run();
    return json({ ok: 1 });
  }
  return json({ err: "bad" }, 400);
}

// جلب كل المهارات (الخاصة بالمستخدم + المدمجة) لاستخدامها في وحدة التفكير
export async function getAllUserAndSystemSkills(env, uid) {
  await ensureSystemSkills(env);
  try {
    const r = await env.DB.prepare(
      "SELECT name,descr,body FROM skills WHERE uid=0 OR uid=? ORDER BY CASE WHEN uid=0 THEN 1 ELSE 0 END, name"
    ).bind(uid || -1).all();
    const seen = new Set();
    const out = [];
    for (const row of r.results || []) {
      if (seen.has(row.name)) continue;
      seen.add(row.name);
      out.push(row);
    }
    return out;
  } catch {
    return SYSTEM_SKILLS;
  }
}

// "/name طلب" => تعليمات المهارة من جدول skills (مهارة المستخدم أولاً ثم المهارة المدمجة uid=0)
export async function applySkill(env, uid, text) {
  const m = /^\/([a-z0-9-]{2,30})(?:\s+([\s\S]*))?$/i.exec(text);
  if (!m) return null;
  await ensureSystemSkills(env);
  const s = await env.DB.prepare("SELECT body FROM skills WHERE (uid=? OR uid=0) AND name=? ORDER BY uid DESC LIMIT 1")
    .bind(uid, m[1].toLowerCase()).first();
  return s ? `اتبع هذه التعليمات:\n${s.body}\n\nطلب المستخدم: ${m[2] || "ابدأ"}` : null;
}
