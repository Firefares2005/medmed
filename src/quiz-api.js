/* quiz-api.js : ترجمة الأسئلة + تعليقات الأسئلة والردود في D1 */
import { userPhoto } from "./plugins-api.js";

const json = (o, s = 200) =>
  new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json", "cache-control": "no-store" } });
const cut = (s, n) => String(s ?? "").trim().slice(0, n);
const okQid = (s) => /^(qb|eco):[\w-]{1,64}$/.test(String(s || ""));

let qcReady = false;
async function ensureQc(db) {
  if (qcReady) return;
  await db.batch([
    db.prepare(
      `CREATE TABLE IF NOT EXISTS q_comments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        qid TEXT NOT NULL,
        parent_id INTEGER DEFAULT 0,
        uid INTEGER NOT NULL,
        author TEXT NOT NULL,
        photo TEXT DEFAULT '',
        body TEXT NOT NULL,
        created INTEGER NOT NULL
      )`
    ),
    db.prepare("CREATE INDEX IF NOT EXISTS idx_qc_qid ON q_comments(qid, created)"),
  ]);
  qcReady = true;
}

async function cachedPhoto(env, uid, fallback) {
  const k = `upho:${uid}`;
  const hit = await env.CASES.get(k).catch(() => "");
  if (hit) return hit;
  const ph = await userPhoto(env, uid, fallback);
  if (ph) await env.CASES.put(k, ph, { expirationTtl: 86400 }).catch(() => {});
  return ph || "";
}

const LANG_NAME = { ar: "Arabic", fr: "French", en: "English" };

async function gtxTranslate(text, tl) {
  if (!text) return "";
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${encodeURIComponent(tl)}&dt=t&q=${encodeURIComponent(text)}`;
  const r = await fetch(url, { signal: AbortSignal.timeout(10000) });
  if (!r.ok) throw new Error("gtx " + r.status);
  const d = await r.json();
  return (Array.isArray(d?.[0]) ? d[0] : []).map((x) => x?.[0] || "").join("");
}

async function fallbackTranslate(payload, tl) {
  const [text, ex, sol, ...opts] = await Promise.all([
    gtxTranslate(payload.text, tl),
    gtxTranslate(payload.ex, tl),
    gtxTranslate(payload.sol, tl),
    ...payload.opts.map((o) => gtxTranslate(o, tl)),
  ]);
  return {
    text: cut(text || payload.text, 4500),
    opts: payload.opts.map((o, i) => cut(opts[i] || o, 800)),
    ex: payload.ex ? cut(ex || payload.ex, 4500) : "",
    sol: payload.sol ? cut(sol || payload.sol, 4500) : "",
  };
}

function extractJson(raw) {
  const s = String(raw || "").trim().replace(/^```[\w-]*\s*|\s*```$/g, "");
  const a = s.indexOf("{"), b = s.lastIndexOf("}");
  if (a < 0 || b <= a) throw new Error("no json");
  return JSON.parse(s.slice(a, b + 1));
}

export async function handleQuizExtra(b, env, { user, owner, ai }) {
  if (b.act === "translate") {
    const qid = String(b.qid || "");
    const lang = LANG_NAME[b.lang] ? b.lang : "ar";
    if (!okQid(qid)) return json({ err: "bad" }, 400);

    const payload = {
      text: cut(b.text, 4000),
      opts: (Array.isArray(b.opts) ? b.opts : []).slice(0, 10).map((x) => cut(x, 600)),
      ex: cut(b.ex, 4000),
      sol: cut(b.sol, 4000),
    };
    if (!payload.text) return json({ err: "bad" }, 400);

    const cacheKey = `qtr:${lang}:${qid}`;
    const cached = await env.CASES.get(cacheKey).catch(() => "");
    if (cached) {
      try {
        return json({ tr: JSON.parse(cached) });
      } catch {}
    }

    const target = LANG_NAME[lang];
    const arNote = lang === "ar"
      ? " Translate clearly into Arabic and keep key French/English medical terms in parentheses where helpful (e.g. التهاب الرئة (pneumonie))."
      : "";
    const system = `You are a medical translator. Translate the given JSON fields ("text", "opts" array, "ex", "sol") into ${target}.${arNote} Keep the exact same number of items in "opts". Leave empty strings empty. Reply with valid JSON only matching the input keys.`;

    let tr = null;
    try {
      const raw = await ai(system, JSON.stringify(payload));
      const parsed = extractJson(raw);
      tr = {
        text: cut(parsed.text || payload.text, 4500),
        opts: payload.opts.map((o, i) => cut((Array.isArray(parsed.opts) && parsed.opts[i]) || o, 800)),
        ex: payload.ex ? cut(parsed.ex || payload.ex, 4500) : "",
        sol: payload.sol ? cut(parsed.sol || payload.sol, 4500) : "",
      };
    } catch {
      try {
        tr = await fallbackTranslate(payload, lang);
      } catch (e2) {
        return json({ err: "fail", detail: String(e2?.message || e2) }, 502);
      }
    }

    await env.CASES.put(cacheKey, JSON.stringify(tr), { expirationTtl: 60 * 60 * 24 * 30 }).catch(() => {});
    return json({ tr });
  }

  if (b.act === "trlines") {
    const lang = LANG_NAME[b.lang] ? b.lang : "ar";
    const lines = (Array.isArray(b.lines) ? b.lines : []).slice(0, 60).map((x) => cut(x, 4000));
    if (!lines.length) return json({ err: "bad" }, 400);
    const one = async (text) => {
      const r = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&dt=t&tl=${lang}`, {
        method: "POST",
        headers: { "content-type": "application/x-www-form-urlencoded;charset=UTF-8" },
        body: "q=" + encodeURIComponent(text),
        signal: AbortSignal.timeout(12000),
      });
      if (!r.ok) throw new Error("gtx " + r.status);
      const d = await r.json();
      return (Array.isArray(d?.[0]) ? d[0] : []).map((x) => x?.[0] || "").join("");
    };
    try {
      const parts = (await one(lines.join("\n"))).split("\n").map((s) => s.trim());
      if (parts.length === lines.length) return json({ lines: parts });
      const each = await Promise.all(lines.map((l) => one(l).then((s) => s.replace(/\n/g, " ").trim())));
      return json({ lines: each });
    } catch (e) {
      return json({ err: "fail", detail: String(e?.message || e) }, 502);
    }
  }

  const db = env.DB;
  await ensureQc(db);

  if (b.act === "comments") {
    const qid = String(b.qid || "");
    if (!okQid(qid)) return json({ err: "bad" }, 400);
    const r = await db
      .prepare("SELECT id, qid, parent_id, uid, author, photo, body, created FROM q_comments WHERE qid = ? ORDER BY created ASC LIMIT 200")
      .bind(qid)
      .all();
    const rows = (r.results || []).map((c) => ({
      id: c.id,
      qid: c.qid,
      parent_id: Number(c.parent_id) || 0,
      uid: Number(c.uid),
      author: c.author,
      photo: c.photo || "",
      body: c.body,
      created: Number(c.created),
      mine: !!user && user.id > 0 && Number(c.uid) === user.id,
      canDel: !!user && user.id > 0 && (Number(c.uid) === user.id || owner),
    }));
    return json({ comments: rows });
  }

  if (b.act === "comment") {
    if (!user || user.id < 0) return json({ err: "auth" }, 401);
    const qid = String(b.qid || "");
    const body = cut(b.body, 1000);
    const parentId = Number(b.parent_id) || 0;
    if (!okQid(qid) || !body || !Number.isInteger(parentId) || parentId < 0) return json({ err: "bad" }, 400);

    if (parentId > 0) {
      const parent = await db.prepare("SELECT id FROM q_comments WHERE id = ? AND qid = ?").bind(parentId, qid).first();
      if (!parent) return json({ err: "notfound" }, 404);
    }

    const photo = await cachedPhoto(env, user.id, b.photo);
    const now = Date.now();
    const author = cut(user.name, 60) || "User";
    const res = await db
      .prepare("INSERT INTO q_comments (qid, parent_id, uid, author, photo, body, created) VALUES (?, ?, ?, ?, ?, ?, ?)")
      .bind(qid, parentId, user.id, author, photo, body, now)
      .run();

    const id = Number(res.meta?.last_row_id || 0);
    return json({
      comment: {
        id,
        qid,
        parent_id: parentId,
        uid: user.id,
        author,
        photo,
        body,
        created: now,
        mine: true,
        canDel: true,
      },
    });
  }

  if (b.act === "delcomment") {
    if (!user || user.id < 0) return json({ err: "auth" }, 401);
    const id = Number(b.id);
    if (!Number.isInteger(id) || id <= 0) return json({ err: "bad" }, 400);
    const row = await db.prepare("SELECT id, uid FROM q_comments WHERE id = ?").bind(id).first();
    if (!row) return json({ err: "notfound" }, 404);
    if (Number(row.uid) !== user.id && !owner) return json({ err: "auth" }, 403);
    await db.prepare("DELETE FROM q_comments WHERE id = ? OR parent_id = ?").bind(id, id).run();
    return json({ ok: 1 });
  }

  return null;
}
