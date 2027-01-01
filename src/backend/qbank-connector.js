/* src/backend/qbank-connector.js : موصل بنوك الأسئلة (Supabase all_questions + AI QCM fallback) */

export async function qbankChatConnector({ env, userText, askGroq, sb, qbOptions, qbAnswers }) {
  let parsed = { keywords: [], count: 8, title: userText.slice(0, 50) };
  try {
    const raw = await askGroq(
      env,
      `Extract search terms from a medical student's QCM request. Return ONLY JSON: {"keywords":["french or arabic medical keyword1","keyword2"],"count":8,"title":"short title"}. Clamp count between 3 and 15 (if user asks for "سيشن كاملة" or "full exam" use 12).`,
      userText,
      300,
      true,
      10000
    );
    const j = JSON.parse(String(raw || "{}").replace(/^```json\s*|\s*```$/g, ""));
    if (Array.isArray(j.keywords)) parsed.keywords = j.keywords.map((k) => String(k).trim()).filter(Boolean).slice(0, 3);
    if (Number(j.count) >= 3 && Number(j.count) <= 15) parsed.count = Math.round(Number(j.count));
    if (j.title) parsed.title = String(j.title).slice(0, 60);
  } catch {}

  const count = parsed.count || 8;
  let questions = [];
  let source = "sinusale QBank";

  try {
    const kw = parsed.keywords[0] || userText.split(/\s+/).find((w) => w.length > 2) || "";
    if (kw) {
      const safe = kw.replace(/[%(),"]/g, "").trim();
      if (safe) {
        const orFilter = `(subject.ilike.*${safe}*,lesson.ilike.*${safe}*,question_text.ilike.*${safe}*)`;
        const rows = await sb(env, `all_questions?select=*&or=${encodeURIComponent(orFilter)}&limit=${count}`).catch(() => []);
        if (Array.isArray(rows) && rows.length) {
          questions = rows.map((q) => {
            const opts = qbOptions(q).slice(0, 8);
            const ans = qbAnswers(q, opts.length);
            return {
              id: q.id,
              q: String(q.question_text || "").trim(),
              opts,
              ans: ans.length ? ans : [0],
              ex: String(q.explanation || q.explication || "").trim(),
              subject: String(q.subject || ""),
              lesson: String(q.lesson || ""),
              year: String(q.year || ""),
            };
          }).filter((x) => x.q && x.opts.length >= 2);
        }
      }
    }
  } catch {}

  if (!questions.length) {
    source = "sinusale AI QCM";
    const genRaw = await askGroq(
      env,
      `You are a medical exam question bank generator. Generate ${count} high-yield QCM questions matching the user's request in the SAME language as the user (Arabic or French or English). Return ONLY valid JSON: {"questions":[{"q":"question text","opts":["option A","option B","option C","option D","option E"],"ans":[0],"ex":"detailed explanation of why the correct option(s) are right and others are wrong","subject":"module"}]}`,
      userText,
      4000,
      true,
      30000
    );
    try {
      const j = JSON.parse(String(genRaw || "{}").replace(/^```json\s*|\s*```$/g, ""));
      if (Array.isArray(j.questions)) {
        questions = j.questions.map((x, idx) => ({
          id: `ai-${Date.now()}-${idx}`,
          q: String(x.q || ""),
          opts: Array.isArray(x.opts) ? x.opts.map(String).slice(0, 8) : [],
          ans: Array.isArray(x.ans) ? x.ans.map(Number).filter((n) => n >= 0) : [0],
          ex: String(x.ex || ""),
          subject: String(x.subject || parsed.title || ""),
          lesson: "",
          year: "",
        })).filter((x) => x.q && x.opts.length >= 2);
      }
    } catch {}
  }

  return { title: parsed.title, source, questions };
}
