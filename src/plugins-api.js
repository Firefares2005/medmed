/* plugins-api.js : مسار /api/plg */
const MAX_CODE = 100000, MAX_TOTAL = 900000, MAX_PENDING = 5, MAX_FREE = 2;
// توكنز الذكاء اليومية (تقدير: كل 3 أحرف ≈ توكن). 0 = بلا حد
const AI_TOK_FREE = 40000, AI_TOK_SUB = 300000, AI_MAX_INPUT = 40000;
const tokOf = (...s) => Math.ceil(s.reduce((n, x) => n + String(x || "").length, 0) / 3);
const json = (o, s = 200) =>
  new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json", "cache-control": "no-store" } });
const cut = (s, n) => String(s ?? "").trim().slice(0, n);

const AI_SYSTEM = `You are the assistant of a plugin studio. You chat with a medical student and build or edit ONE mini web app for medical students as a small multi-file project.
OUTPUT:
- Start with 1 to 3 short sentences to the student, in the language of their message, saying what you built or changed. No code in these sentences.
- If the student only asks a question and no change is needed, reply with the sentences only and NO files.
- Otherwise, after the sentences, write the files. Each file starts with a marker line exactly like:
=== index.html ===
=== style.css ===
=== app.js ===
FILES:
- index.html: body markup only. No <!doctype>, <html>, <head>, <body>, <style> or <script> tags, and no links to the other files: they are loaded automatically.
- Put ALL CSS in .css files and ALL JavaScript in .js files. Split into extra files when it helps (e.g. data.js for data, ui.js for rendering). Max 5 css/js files. Names: letters, digits, - or _, ending in .css or .js.
- JS files run in the listed order after the markup and share the global scope: no import/export, no modules.
RULES:
- No external files, libraries, fonts or network requests. No localStorage, alert, confirm, prompt or <form> (the sandbox blocks them: use buttons with click handlers). Mobile first.
- Colors: CSS variables --bg, --card, --ink, --line. Write the UI in the language of the request.
- Never invent medical thresholds: if unsure, let the user edit the value.
- When CURRENT FILES are given, return the COMPLETE updated project (every file, even unchanged ones).
- Use the CONVERSATION to understand what the student wants; the NEW MESSAGE is the request to apply now.
No Markdown fences.`;

// ---------- الملفات المتعددة: نفس صيغة data-f التي يستعملها المحرر ----------
const FILE_RE = /^[\w-]{1,30}\.(css|js)$/i;

function splitBundle(code) {
  const files = [];
  let h = String(code || "");
  h = h.replace(/<style data-f="([^"]+)">\n?([\s\S]*?)\n?<\/style>\n?/g, (m, n, c) => (files.push({ n, c }), ""));
  h = h.replace(/\n?<script data-f="([^"]+)">\n?([\s\S]*?)\n?<\/script>/g, (m, n, c) =>
    (files.push({ n, c: c.replace(/<\\\/script/gi, "</script") }), ""));
  return [{ n: "index.html", c: h.trim() }, ...files];
}

const filesText = (fs) => fs.map((f) => `=== ${f.n} ===\n${f.c}`).join("\n\n");

function parseFiles(out) {
  const s = String(out || "").replace(/\r/g, "");
  const clean = (c) => c.trim().replace(/^```[\w-]*\n?/, "").replace(/\n?```$/, "").trim();
  const marks = [...s.matchAll(/^\s*={3,}\s*([\w.-]+\.(?:html?|css|js))\s*={3,}\s*$/gim)];
  if (!marks.length) return [{ n: "index.html", c: clean(s) }];
  return marks.map((m, i) => ({
    n: m[1],
    c: clean(s.slice(m.index + m[0].length, i + 1 < marks.length ? marks[i + 1].index : s.length)),
  }));
}

// النص قبل أول ملف = رد الذكاء للطالب. بدون ملفات = إجابة فقط (لا تعديل)
function parseReply(out) {
  const s = String(out || "").replace(/\r/g, "");
  const first = s.search(/^\s*={3,}\s*[\w.-]+\.(?:html?|css|js)\s*={3,}\s*$/im);
  if (first < 0) {
    return /<[a-z][\s\S]*>/i.test(s)
      ? { reply: "", files: parseFiles(s) }
      : { reply: s.trim().slice(0, 1500), files: null };
  }
  return { reply: s.slice(0, first).trim().slice(0, 1500), files: parseFiles(s.slice(first)) };
}

function bundle(files) {
  let html = "", css = "", js = "";
  const seen = new Set();
  for (const f of files) {
    if (/\.html?$/i.test(f.n)) {
      if (!html) html = f.c.replace(/<!doctype[^>]*>|<\/?(?:html|head|body)\b[^>]*>/gi, "").trim();
      continue;
    }
    const k = f.n.toLowerCase();
    if (!FILE_RE.test(f.n) || seen.has(k) || seen.size >= 5 || !f.c) continue;
    seen.add(k);
    if (k.endsWith(".css")) css += `<style data-f="${f.n}">\n${f.c}\n</style>\n`;
    else js += `\n<script data-f="${f.n}">\n${f.c.replace(/<\/script/gi, "<\\/script")}\n</script>`;
  }
  return css + html + js;
}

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

// رابط صورة من تلجرام فقط (يأتي من المتصفح كبديل)
const okPhoto = (u) =>
  /^https:\/\/(t\.me|[\w-]+\.telegram\.org|cdn\d*\.telesco\.pe)\//.test(String(u || "")) ? String(u).slice(0, 500) : "";

async function userPhoto(env, uid, fallback) {
  return (await tgPhoto(env, uid)) || okPhoto(fallback);
}

const notify = (env, chatId, text) =>
  fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text }),
  }).catch(() => {});

export async function handlePlugins(req, env, { user, owner, sub, ownerId, ai }) {
  const b = await req.json().catch(() => ({}));
  const db = env.DB;
  const COLS = "id, uid, author, photo, name, descr, tag, icon, status, note, updated";
  const all = async (sql, ...a) => (await db.prepare(sql).bind(...a).all()).results || [];

  if (b.act === "list") {
    if (user) {
      const k = `plgph:${user.id}`;
      if (!(await env.CASES.get(k))) {
        await env.CASES.put(k, "1", { expirationTtl: 86400 });
        const ph = await userPhoto(env, user.id, b.photo);
        if (ph) {
          await db.prepare("UPDATE plugins SET photo = ? WHERE uid = ? AND (photo IS NULL OR photo = '')")
            .bind(ph, user.id).run();
        }
      }
    }
    return json({
      owner,
      limit: owner || sub ? 0 : MAX_FREE,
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
    const raw = String(b.code || "");
    if (raw.length > AI_MAX_INPUT) return json({ err: "big" }, 413);
    const hist = (Array.isArray(b.hist) ? b.hist : [])
      .slice(-8)
      .map((m) => `${m?.r === "a" ? "You" : "Student"}: ${cut(m?.t, 600)}`)
      .join("\n");
    const imgs = (Array.isArray(b.imgs) ? b.imgs : []).slice(0, 5).filter((n) => /^img\d+$/.test(n));
    const input = [
      imgs.length && `AVAILABLE IMAGES (use as src="img:NAME", keep existing references): ${imgs.join(", ")}`,
      hist && `CONVERSATION SO FAR:\n${hist}`,
      raw.trim() && `CURRENT FILES:\n${filesText(splitBundle(raw))}`,
      `NEW MESSAGE:\n${prompt}`,
    ].filter(Boolean).join("\n\n");

    const key = `lim:${user.id}:plgtok:${new Date().toISOString().slice(0, 10)}`;
    const limit = owner ? 0 : sub ? AI_TOK_SUB : AI_TOK_FREE;
    const used = limit ? parseInt((await env.CASES.get(key)) || "0", 10) || 0 : 0;
    if (limit && used + tokOf(AI_SYSTEM, input) >= limit) {
      return json({ err: "quota", left: Math.max(limit - used, 0) }, 429);
    }
    try {
      const out = await ai(AI_SYSTEM, input);
      const { reply, files } = parseReply(out);
      const code = files ? bundle(files) : null;
      if (files && !code.trim()) return json({ err: "ai" }, 500);
      let left = -1;
      if (limit) {
        const total = used + tokOf(AI_SYSTEM, input, out);
        await env.CASES.put(key, String(total), { expirationTtl: 60 * 60 * 26 });
        left = Math.max(limit - total, 0);
      }
      return json({ code, reply, left });
    } catch {
      return json({ err: "ai" }, 500);
    }
  }

  if (b.act === "submit") {
    const name = cut(b.name, 50), code = String(b.code || "");
    const bare = code.replace(/<template data-img="[\w-]+">[^<]*<\/template>/g, "");
    if (!name || !bare.trim() || bare.length > MAX_CODE || code.length > MAX_TOTAL) return json({ err: "bad" }, 400);
    // التعديل مسموح لصاحبها قبل القبول فقط
    const edit = own && row.status !== "approved";
    if (!edit) {
      if (!owner && !sub) {
        const t = await db.prepare("SELECT COUNT(*) AS n FROM plugins WHERE uid = ?").bind(user.id).first();
        if (t.n >= MAX_FREE) return json({ err: "max" }, 403);
      }
      const n = await db.prepare("SELECT COUNT(*) AS n FROM plugins WHERE uid = ? AND status = 'pending'").bind(user.id).first();
      if (!owner && n.n >= MAX_PENDING) return json({ err: "many" }, 429);
    }
    const id = edit ? row.id : crypto.randomUUID().replace(/-/g, "").slice(0, 12);
    const now = Date.now();
    await db.prepare(
      "INSERT OR REPLACE INTO plugins (id, uid, author, photo, name, descr, tag, icon, code, status, note, created, updated) VALUES (?,?,?,?,?,?,?,?,?,'pending','',?,?)"
    ).bind(id, user.id, cut(user.name, 40), await userPhoto(env, user.id, b.photo), name, cut(b.descr, 140), cut(b.tag, 20),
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