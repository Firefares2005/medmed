// qupload-api.js — رفع الأسئلة: المسودات في D1، والمقبولة فقط تدخل Supabase
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const json = (b, status = 200) =>
  new Response(JSON.stringify(b), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
const str = (v, n) => String(v ?? "").trim().slice(0, n);

function parse(raw) {
  const s = String(raw || "");
  return JSON.parse(s.slice(s.indexOf("{"), s.lastIndexOf("}") + 1));
}

function cleanQuestions(list) {
  return (Array.isArray(list) ? list : []).slice(0, 200).map((x) => {
    const options = (Array.isArray(x?.options) ? x.options : []).map((o) => str(o, 600)).filter(Boolean).slice(0, 10);
    return {
      n: str(x?.n, 12).replace(/\D/g, ""),
      q: str(x?.q, 3000),
      options,
      answers: [...new Set((Array.isArray(x?.answers) ? x.answers : []).map(Number))]
        .filter((i) => Number.isInteger(i) && i >= 0 && i < options.length).sort((a, b) => a - b),
      explanation: str(x?.explanation, 4000),
      lesson_id: UUID.test(x?.lesson_id || "") ? x.lesson_id : null,
      chapter: str(x?.chapter, 200),
    };
  }).filter((x) => x.q && x.options.length >= 2);
}

function cleanMeta(m) {
  const out = {
    faculty_id: str(m?.faculty_id, 40),
    subject_id: str(m?.subject_id, 40),
    subject: str(m?.subject, 200),
    grade: str(m?.grade, 2),
    year: str(m?.year, 4),
    state: "ولاية " + str(m?.state, 60).replace(/^ولاية\s+/, ""),
  };
  const ok = UUID.test(out.faculty_id) && out.subject && /^[1-6]$/.test(out.grade) &&
    /^(19|20)\d\d$/.test(out.year) && out.state.length > 7;
  return ok ? out : null;
}

// توحيد الأسماء: بدون حروف كبيرة أو علامات أو ترقيم
const normName = (s) =>
  String(s ?? "").toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim().replace(/^l /, "");

// أسماء قديمة في القاعدة تختلف كلياً عن قائمة المواد (السنة:الاسم)
const SUBJ_ALIAS = {
  "3:appareil digestif": "appareil digestif et organes hematopoietique",
  "2:appareils cardio respiratoires organes hematopoietiques": "appareil cardiovasculaire",
};
const subjKey = (grade, name) => SUBJ_ALIAS[grade + ":" + normName(name)] || normName(name);

// سنوات الامتحانات الموجودة (في القاعدة أو تنتظر المراجعة) لنفس الكلية والسنة والمادة والولاية
async function takenYears(env, db, m) {
  const years = new Set();
  const same = (x) => subjKey(m.grade, x.subject) === subjKey(m.grade, m.subject) && normName(x.state) === normName(m.state);
  const key = env.SUPABASE_SERVICE_KEY || env.SUPABASE_KEY;
  const q = new URLSearchParams({ select: "year,subject,state", faculty_id: "eq." + m.faculty_id, grade: "eq." + m.grade, order: "id" });
  for (let offset = 0; offset < 10000; offset += 1000) {
    const res = await fetch(`${String(env.SUPABASE_URL).replace(/\/+$/, "")}/rest/v1/all_questions?${q}&limit=1000&offset=${offset}`, { headers: { apikey: key, authorization: "Bearer " + key } });
    if (!res.ok) throw new Error("Supabase " + res.status);
    const rows = await res.json();
    rows.filter(same).forEach((r) => years.add(String(r.year).trim()));
    if (rows.length < 1000) break;
  }
  const { results } = await db.prepare("SELECT meta FROM qu_subs WHERE status='pending'").all();
  for (const r of results) {
    const x = JSON.parse(r.meta);
    if (x.faculty_id === m.faculty_id && x.grade === m.grade && same(x)) years.add(x.year);
  }
  return [...years];
}

async function init(db) {
  await db.prepare(
    "CREATE TABLE IF NOT EXISTS qu_subs (id INTEGER PRIMARY KEY AUTOINCREMENT, uid INTEGER, name TEXT, meta TEXT, questions TEXT, status TEXT DEFAULT 'pending', created INTEGER)"
  ).run();
  await db.prepare("CREATE TABLE IF NOT EXISTS qu_pages (sub_id INTEGER, n INTEGER, data TEXT, PRIMARY KEY (sub_id, n))").run();
}

export async function handleQUpload(req, env, user, isOwnerId, ai) {
  if (!user) return json({ err: "auth" }, 401);
  let b;
  try { b = await req.json(); } catch { return json({ err: "bad" }, 400); }
  const admin = isOwnerId(user.id);
  const db = env.DB;
  try {
    await init(db);

    if (b.act === "who") return json({ admin });

    if (b.act === "taken") {
      const m = cleanMeta({ ...b.meta, year: "2000" });
      return json({ years: m ? await takenYears(env, db, m) : [], admin });
    }

    if (b.act === "read") {
      if (!admin) return json({ err: "forbidden" }, 403);
      const image = String(b.image || "");
      if (!image.startsWith("data:image/") || image.length > 4_000_000) return json({ err: "bad", msg: "صورة غير صالحة أو كبيرة" }, 400);
      const prompt =
        "Transcribe the multiple-choice exam questions in this image exactly, in their original language. " +
        "Do not invent, translate or solve. Remove the option letters. n is the printed question number. " +
        "If the image has an answer table or correction (even if it is the only content of the page), read every cell into key (question number -> letters). Never guess answers. " +
        'Return JSON only: {"questions":[{"n":"1","q":"question text","options":["...","..."]}],"key":{"1":"AC"}}. Use [] or {} when absent.';
      const opts = { prompt, dataUrl: image, json: true, timeoutMs: 45000 };
      let out;
      try {
        out = parse(await ai.vision(env, { ...opts, maxTokens: 3500 }));
      } catch (e) {
        if (!ai.gemini) throw e;
        try { out = parse(await ai.gemini(env, { ...opts, maxTokens: 6000, effort: "low" })); }
        catch (e2) { throw new Error(e.message + " | " + e2.message); }
      }
      const key = {};
      for (const [n, v] of Object.entries(out.key || {}).slice(0, 300)) key[str(n, 12).replace(/\D/g, "")] = String(v).toUpperCase().replace(/[^A-J]/g, "").slice(0, 10);
      return json({ questions: cleanQuestions(out.questions), key });
    }

    if (b.act === "submit") {
      const meta = cleanMeta(b.meta);
      const questions = cleanQuestions(b.questions);
      if (!meta) return json({ err: "bad", msg: "أكمل المعلومات" }, 400);
      const c = await db.prepare("SELECT COUNT(*) AS n FROM qu_subs WHERE uid=? AND status='pending'").bind(user.id).first();
      if (!admin && c.n >= 10) return json({ err: "quota", msg: "لديك 10 ملفات تنتظر المراجعة" }, 429);
      if ((await takenYears(env, db, meta)).includes(meta.year))
        return json({ err: "exists", msg: "هذا الامتحان موجود من قبل" }, 409);
      // احذف المسودات غير المكتملة السابقة لهذا المستخدم
      await db.prepare("DELETE FROM qu_pages WHERE sub_id IN (SELECT id FROM qu_subs WHERE uid=? AND status='draft')").bind(user.id).run();
      await db.prepare("DELETE FROM qu_subs WHERE uid=? AND status='draft'").bind(user.id).run();
      const row = await db.prepare("INSERT INTO qu_subs (uid,name,meta,questions,status,created) VALUES (?,?,?,?,'draft',?) RETURNING id")
        .bind(user.id, user.name, JSON.stringify(meta), JSON.stringify(questions), Date.now()).first();
      return json({ ok: true, id: row.id, count: questions.length });
    }

    if (b.act === "page") {
      const image = String(b.image || ""), n = Number(b.n);
      if (!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(image) || image.length > 1_800_000 || !Number.isInteger(n) || n < 0 || n >= 30)
        return json({ err: "bad", msg: "صفحة غير صالحة" }, 400);
      const own = await db.prepare("SELECT id FROM qu_subs WHERE id=? AND uid=? AND status='draft'").bind(Number(b.id), user.id).first();
      if (!own) return json({ err: "forbidden" }, 403);
      await db.prepare("INSERT OR REPLACE INTO qu_pages (sub_id,n,data) VALUES (?,?,?)").bind(own.id, n, image).run();
      return json({ ok: true });
    }

    if (b.act === "finish") {
      const d = await db.prepare("SELECT id, meta FROM qu_subs WHERE id=? AND uid=? AND status='draft'").bind(Number(b.id), user.id).first();
      if (d) {
        const dm = JSON.parse(d.meta);
        if ((await takenYears(env, db, dm)).includes(dm.year)) {
          await db.prepare("DELETE FROM qu_pages WHERE sub_id=?").bind(d.id).run();
          await db.prepare("DELETE FROM qu_subs WHERE id=?").bind(d.id).run();
          return json({ err: "exists", msg: "هذا الامتحان موجود من قبل" }, 409);
        }
      }
      const r = await db.prepare("UPDATE qu_subs SET status='pending' WHERE id=? AND uid=? AND status='draft' AND EXISTS (SELECT 1 FROM qu_pages WHERE sub_id=qu_subs.id) RETURNING id").bind(Number(b.id), user.id).first();
      if (!r) return json({ err: "bad", msg: "لم تصل صفحات الملف" }, 400);
      if (ai.notify) {
        const s = await db.prepare("SELECT name, meta, (SELECT COUNT(*) FROM qu_pages WHERE sub_id=qu_subs.id) AS pages FROM qu_subs WHERE id=?").bind(r.id).first();
        const mt = JSON.parse(s.meta);
        await ai.notify(
          `📥 ملف جديد ينتظر المراجعة\n👤 ${s.name} (${user.id})\n📚 ${mt.subject} — السنة ${mt.grade}\n🗓 امتحان ${mt.year} — ${mt.state}\n📄 الصفحات: ${s.pages}`
        ).catch((e) => console.log("notify:", e.message));
      }
      return json({ ok: true });
    }

    if (b.act === "mine" || b.act === "pending") {
      if (b.act === "pending" && !admin) return json({ err: "forbidden" }, 403);
      const q = b.act === "pending"
        ? db.prepare("SELECT * FROM qu_subs WHERE status='pending' ORDER BY id LIMIT 30")
        : db.prepare("SELECT * FROM qu_subs WHERE uid=? AND status!='draft' ORDER BY id DESC LIMIT 20").bind(user.id);
      const { results } = await q.all();
      return json({ items: results.map((r) => ({ ...r, meta: JSON.parse(r.meta), questions: JSON.parse(r.questions) })) });
    }

    // ما يلي للمسؤول فقط
    if (!admin) return json({ err: "forbidden" }, 403);

    if (b.act === "classify") {
      const lessons = (Array.isArray(b.lessons) ? b.lessons : []).map((x) => str(x, 200));
      const qs = (Array.isArray(b.questions) ? b.questions : []).slice(0, 20).map((x) => str(x, 400));
      const system =
        "You classify medical exam questions into lessons. Pick the closest lesson for EVERY question; use -1 only if none is related. " +
        'Return JSON only: {"items":[{"i":0,"lesson":2}]}';
      const content = `Lessons:\n${lessons.map((l, i) => i + ": " + l).join("\n")}\n\nQuestions:\n${qs.map((q, i) => "#" + i + " " + q).join("\n")}`;
      const out = parse(await ai.chat(env, system, content, 3000, true, 45000));
      return json({ items: qs.map((_, i) => Number((out.items || []).find((x) => Number(x.i) === i)?.lesson ?? -1)) });
    }

    if (b.act === "solve") {
      const qs = cleanQuestions(b.questions).slice(0, 5);
      const lessons = (Array.isArray(b.lessons) ? b.lessons : []).map((x) => str(x, 200));
      const list = qs.map((x, i) => `#${i}\n${x.q}\n${x.options.map((o, j) => j + ") " + o).join("\n")}${x.answers.length ? "\nOFFICIAL ANSWER: " + x.answers.join(",") : ""}`).join("\n\n");
      const system =
        "You are a rigorous medical exam corrector. Questions may ask for the FALSE proposition (RF/RJ): answers are the option numbers the student must tick. " +
        "Explain in French, saying for each proposition (A, B, C...) whether it is true or false and why. " +
        'Return JSON only: {"items":[{"i":0,"answers":[0],"explanation":"Réponse : A\\nA : ...","lesson":-1}]}. ' +
        "If OFFICIAL ANSWER is given, keep it and explain it; if you think it is wrong, say so in the explanation. " +
        "answers are 0-based. lesson is the number of the best matching lesson from the list, or -1.";
      const content = `Lessons:\n${lessons.map((l, i) => i + ": " + l).join("\n")}\n\nQuestions:\n${list}`;
      const out = parse(await ai.chat(env, system, content, 4000, true, 45000));
      const items = qs.map((_, i) => (out.items || []).find((x) => Number(x.i) === i) || {});
      return json({ items });
    }

    const id = Number(b.id);
    const dropPages = () => db.prepare("DELETE FROM qu_pages WHERE sub_id=?").bind(id).run();

    if (b.act === "save") {
      await db.prepare("UPDATE qu_subs SET questions=? WHERE id=? AND status='pending'").bind(JSON.stringify(cleanQuestions(b.questions)), id).run();
      return json({ ok: true });
    }

    if (b.act === "pages") {
      const { results } = await db.prepare("SELECT n FROM qu_pages WHERE sub_id=? ORDER BY n").bind(id).all();
      return json({ pages: results.map((r) => r.n) });
    }

    if (b.act === "view") {
      const r = await db.prepare("SELECT data FROM qu_pages WHERE sub_id=? AND n=?").bind(id, Number(b.n)).first();
      return json({ image: r?.data || "" });
    }

    if (b.act === "reject") {
      await db.prepare("UPDATE qu_subs SET status='rejected' WHERE id=? AND status='pending'").bind(id).run();
      await dropPages();
      return json({ ok: true });
    }

    if (b.act === "approve") {
      const meta = cleanMeta(b.meta);
      const qs = cleanQuestions(b.questions);
      if (!meta || !qs.length) return json({ err: "bad", msg: "معلومات ناقصة" }, 400);
      if (qs.some((x) => !x.answers.length)) return json({ err: "bad", msg: "يوجد سؤال بلا إجابة" }, 400);
      if (!env.SUPABASE_SERVICE_KEY) return json({ err: "config", msg: "أضف SUPABASE_SERVICE_KEY" }, 500);
      const sub = await db.prepare("UPDATE qu_subs SET status='approved' WHERE id=? AND status='pending' RETURNING name").bind(id).first();
      if (!sub) return json({ err: "bad", msg: "تمت معالجته من قبل" }, 409);
      const rows = qs.map((x, i) => ({
        faculty_id: meta.faculty_id, state: meta.state, grade: meta.grade, year: meta.year,
        subject: meta.subject, chapter: x.chapter || null, lesson_id: x.lesson_id,
        question_text: x.q, options: x.options, answer_indices: x.answers,
        max_selections: x.answers.length, explanation: x.explanation || null,
        question_order: i + 1, country_code: "DZ", uploaded_by: sub.name,
      }));
      const key = env.SUPABASE_SERVICE_KEY;
      const res = await fetch(String(env.SUPABASE_URL).replace(/\/+$/, "") + "/rest/v1/all_questions", {
        method: "POST",
        headers: { apikey: key, authorization: "Bearer " + key, "content-type": "application/json", prefer: "return=minimal" },
        body: JSON.stringify(rows),
      }).catch((e) => new Response(String(e), { status: 502 }));
      if (!res.ok) {
        await db.prepare("UPDATE qu_subs SET status='pending' WHERE id=?").bind(id).run();
        return json({ err: "db", msg: "Supabase " + res.status + " " + (await res.text()).slice(0, 200) }, 500);
      }
      await dropPages();
      return json({ ok: true, count: rows.length });
    }

    return json({ err: "bad" }, 400);
  } catch (e) {
    return json({ err: "server", msg: String(e?.message || e).slice(0, 200) }, 500);
  }
}