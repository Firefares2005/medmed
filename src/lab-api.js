/* plugins-api.js : مسار /api/plg */
const MAX_CODE = 100000, MAX_PENDING = 5, AI_DAILY = 5;
const json = (o, s = 200) =>
  new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json", "cache-control": "no-store" } });
const cut = (s, n) => String(s ?? "").trim().slice(0, n);

const AI_SYSTEM = `You write ONE self-contained mini web app (HTML with inline <style> and <script>) for medical students.
Rules: no external files, libraries, fonts or network requests; no localStorage, alert, confirm or <form>. Mobile first.
Use the CSS variables --bg, --card, --ink, --line for colors. Write the UI in the language of the request.
Never invent medical thresholds: if unsure, let the user edit the value. Reply with the HTML code only.`;

// صورة حساب تلجرام تُحفظ كـ data URL (بدون كشف توكن البوت)
async function tgPhoto(env, uid) {
  try {
    const api = `https://api.telegram.org/bot${env.BOT_TOKEN}`;
    const p = await (await fetch(`${api}/getUserProfilePhotos?user_id=${uid}&limit=1`)).json();
    const f = p.result?.photos?.[0]?.[0];
    if (!f) return "";
    const g = await (await fetch(`${api}/getFile?file_id=${f.file_id}`)).json();
    const r = await fetch(`https://api.telegram.org/file/bot${env.BOT_TOKEN}/${g.result.file_path}`);
    if (!r.ok) return "";
    const u = new Uint8Array(await r.arrayBuffer());
    if (u.length > 60000) return "";
    let s = "";
    for (const x of u) s += String.fromCharCode(x);
    return "data:image/jpeg;base64," + btoa(s);
  } catch {
    return "";
  }
}

const notify = (env, chatId, text) =>
  fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text }),
  }).catch(() => {});

export async function handlePlugins(req, env, { user, owner, ownerId, ai }) {
  const b = await req.json().catch(() => ({}));
  const db = env.DB;
  const COLS = "id, uid, author, photo, name, descr, tag, icon, status, note, updated";
  const all = async (sql, ...a) => (await db.prepare(sql).bind(...a).all()).results || [];

  if (b.act === "list") {
    return json({
      owner,
      list: await all(`SELECT ${COLS} FROM plugins WHERE status = 'approved' ORDER BY updated DESC LIMIT 100`),
      mine: user ? await all(`SELECT ${COLS} FROM plugins WHERE uid = ? ORDER BY updated DESC LIMIT 30`, user.id) : [],
      queue: owner ? await all(`SELECT ${COLS} FROM plugins WHERE status = 'pending' ORDER BY updated LIMIT 50`) : [],
    });
  }

  const row = b.id ? await db.prepare("SELECT * FROM plugins WHERE id = ?").bind(String(b.id)).first() : null;
  const own = !!row && !!user && Number(row.uid) === user.id;

  if (b.act === "get") {
    if (!row || (row.status !== "approved" && !own && !owner)) return json({ err: "notfound" }, 404);
    return json({ code: row.code, v: row.updated, name: row.name, descr: row.descr, tag: row.tag, icon: row.icon });
  }

  if (!user) return json({ err: "auth" }, 401);

  if (b.act === "ai") {
    const prompt = cut(b.prompt, 2000);
    if (!prompt) return json({ err: "bad" }, 400);
    const key = `lim:${user.id}:plgai:${new Date().toISOString().slice(0, 10)}`;
    const used = owner ? 0 : parseInt((await env.CASES.get(key)) || "0", 10) || 0;
    if (used >= AI_DAILY) return json({ err: "quota" }, 429);
    const old = cut(b.code, 20000);
    try {
      const out = await ai(AI_SYSTEM, old ? `CURRENT CODE:\n${old}\n\nCHANGE REQUEST:\n${prompt}` : prompt);
      const code = out.replace(/^\s*```(?:html)?\s*|\s*```\s*$/g, "");
      if (!owner) await env.CASES.put(key, String(used + 1), { expirationTtl: 60 * 60 * 26 });
      return json({ code });
    } catch {
      return json({ err: "ai" }, 500);
    }
  }

  if (b.act === "submit") {
    const name = cut(b.name, 50), code = String(b.code || "");
    if (!name || !code.trim() || code.length > MAX_CODE) return json({ err: "bad" }, 400);
    // التعديل مسموح لصاحبها قبل القبول فقط
    const edit = own && row.status !== "approved";
    if (!edit) {
      const n = await db.prepare("SELECT COUNT(*) AS n FROM plugins WHERE uid = ? AND status = 'pending'").bind(user.id).first();
      if (!owner && n.n >= MAX_PENDING) return json({ err: "many" }, 429);
    }
    const id = edit ? row.id : crypto.randomUUID().replace(/-/g, "").slice(0, 12);
    const now = Date.now();
    await db.prepare(
      "INSERT OR REPLACE INTO plugins (id, uid, author, photo, name, descr, tag, icon, code, status, note, created, updated) VALUES (?,?,?,?,?,?,?,?,?,'pending','',?,?)"
    ).bind(id, user.id, cut(user.name, 40), await tgPhoto(env, user.id), name, cut(b.descr, 140), cut(b.tag, 20),
      cut(b.icon, 8) || "🧩", code, edit ? row.created : now, now).run();
    if (!owner) await notify(env, ownerId, `🧩 إضافة جديدة للمراجعة: ${name}\n👤 ${user.name}`);
    return json({ id });
  }

  if (!row) return json({ err: "notfound" }, 404);

  if (b.act === "review") {
    if (!owner) return json({ err: "forbidden" }, 403);
    const status = b.ok ? "approved" : "rejected", note = cut(b.note, 200);
    // v يضمن أنك تقبل نفس النسخة التي جرّبتها
    const r = await db.prepare("UPDATE plugins SET status = ?, note = ? WHERE id = ? AND updated = ?")
      .bind(status, note, row.id, Number(b.v)).run();
    if (!r.meta.changes) return json({ err: "changed" }, 409);
    await notify(env, row.uid, b.ok ? `✅ قُبلت إضافتك: ${row.name}` : `❌ رُفضت إضافتك: ${row.name}${note ? "\n" + note : ""}`);
    return json({ ok: 1 });
  }

  if (b.act === "delete") {
    if (!owner && !own) return json({ err: "forbidden" }, 403);
    await db.prepare("DELETE FROM plugins WHERE id = ?").bind(row.id).run();
    return json({ ok: 1 });
  }
  return json({ err: "bad" }, 400);
}