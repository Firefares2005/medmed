/* plugins-api.js : مسار /api/plg */
const MAX_CODE = 500000, MAX_TOTAL = 1900000;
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
=== main.py ===
FILES:
- index.html: body markup only. No <!doctype>, <html>, <head>, <body>, <style> or <script> tags, and no links to the other files: they are loaded automatically.
- Put ALL CSS in .css files, ALL JavaScript in .js files and Python in .py files. Split into extra files when it helps (e.g. data.js for data, ui.js for rendering). Max 5 css/js/py files in total. Names: letters, digits, - or _, ending in .css, .js or .py.
- JS files run in the listed order after the markup and share the global scope: no import/export, no modules.
- PYTHON: use .py files ONLY if the student asks for Python or needs heavy numeric/statistical computing. Python runs in the browser with Pyodide and is loaded automatically. The FIRST .py file is the entry point; other .py files are modules importable with a normal import. Show results with print(): it appears in an element with id py-out (put <pre id="py-out"></pre> in index.html to control its place). To touch the page use: from js import document. Available: standard library, numpy, pandas, scipy, sympy, matplotlib (loaded automatically from imports). input() is NOT supported. Do not use requests/urllib or open sockets.
RULES:
- No external files, libraries, fonts or network requests, except the automatic Python runtime. No localStorage, alert, confirm, prompt or <form> (the sandbox blocks them: use buttons with click handlers). Mobile first.
- Colors: CSS variables --bg, --card, --ink, --line. Write the UI in the language of the request.
- Never invent medical thresholds: if unsure, let the user edit the value.
- When CURRENT FILES are given, return the COMPLETE updated project (every file, even unchanged ones).
- Use the CONVERSATION to understand what the student wants; the NEW MESSAGE is the request to apply now.
No Markdown fences.`;

// ---------- الملفات المتعددة: نفس صيغة data-f التي يستعملها المحرر ----------
const FILE_RE = /^[\w-]{1,30}\.(css|js|py)$/i;

function splitBundle(code) {
  const files = [];
  let h = String(code || "");
  h = h.replace(/<style data-f="([^"]+)">\n?([\s\S]*?)\n?<\/style>\n?/g, (m, n, c) => (files.push({ n, c }), ""));
  h = h.replace(/\n?<script type="text\/x-python" data-f="([^"]+)">\n?([\s\S]*?)\n?<\/script>/g, (m, n, c) =>
    (files.push({ n, c: c.replace(/<\\\/script/gi, "</script") }), ""));
  h = h.replace(/\n?<script data-f="([^"]+)">\n?([\s\S]*?)\n?<\/script>/g, (m, n, c) =>
    (files.push({ n, c: c.replace(/<\\\/script/gi, "</script") }), ""));
  return [{ n: "index.html", c: h.trim() }, ...files];
}

const filesText = (fs) => fs.map((f) => `=== ${f.n} ===\n${f.c}`).join("\n\n");

function parseFiles(out) {
  const s = String(out || "").replace(/\r/g, "");
  const clean = (c) => c.trim().replace(/^```[\w-]*\n?/, "").replace(/\n?```$/, "").trim();
  const marks = [...s.matchAll(/^\s*={3,}\s*([\w.-]+\.(?:html?|css|js|py))\s*={3,}\s*$/gim)];
  if (!marks.length) return [{ n: "index.html", c: clean(s) }];
  return marks.map((m, i) => ({
    n: m[1],
    c: clean(s.slice(m.index + m[0].length, i + 1 < marks.length ? marks[i + 1].index : s.length)),
  }));
}

// النص قبل أول ملف = رد الذكاء للطالب. بدون ملفات = إجابة فقط (لا تعديل)
function parseReply(out) {
  const s = String(out || "").replace(/\r/g, "");
  const first = s.search(/^\s*={3,}\s*[\w.-]+\.(?:html?|css|js|py)\s*={3,}\s*$/im);
  if (first < 0) {
    return /<[a-z][\s\S]*>/i.test(s)
      ? { reply: "", files: parseFiles(s) }
      : { reply: s.trim().slice(0, 1500), files: null };
  }
  return { reply: s.slice(0, first).trim().slice(0, 1500), files: parseFiles(s.slice(first)) };
}

function bundle(files) {
  let html = "", css = "", js = "", py = "";
  const seen = new Set();
  for (const f of files) {
    if (/\.html?$/i.test(f.n)) {
      if (!html) html = f.c.replace(/<!doctype[^>]*>|<\/?(?:html|head|body)\b[^>]*>/gi, "").trim();
      continue;
    }
    const k = f.n.toLowerCase();
    if (!FILE_RE.test(f.n) || seen.has(k) || seen.size >= 5 || !f.c) continue;
    seen.add(k);
    const safe = f.c.replace(/<\/script/gi, "<\\/script");
    if (k.endsWith(".css")) css += `<style data-f="${f.n}">\n${f.c}\n</style>\n`;
    else if (k.endsWith(".py")) py += `\n<script type="text/x-python" data-f="${f.n}">\n${safe}\n</script>`;
    else js += `\n<script data-f="${f.n}">\n${safe}\n</script>`;
  }
  return css + html + js + py;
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

export async function userPhoto(env, uid, fallback) {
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
      try {
        if (!(await env.CASES.get(k))) {
          await env.CASES.put(k, "1", { expirationTtl: 86400 }).catch(() => {});
          const ph = await userPhoto(env, user.id, b.photo).catch(() => "");
          if (ph) {
            await db.prepare("UPDATE plugins SET photo = ? WHERE uid = ? AND (photo IS NULL OR photo = '')")
              .bind(ph, user.id).run().catch(() => {});
          }
        }
      } catch {}
    }
    return json({
      owner,
      list: await all(`SELECT ${COLS} FROM plugins WHERE status = 'approved' ORDER BY updated DESC LIMIT 100`),
      mine: user ? await all(
        `SELECT p.id, p.uid, p.author, p.photo, p.name, p.descr, p.tag, p.icon, p.status, p.note, p.updated,
                r.status AS rstatus, r.note AS rnote
         FROM plugins p LEFT JOIN plugin_revs r ON r.id = p.id
         WHERE p.uid = ? ORDER BY p.updated DESC LIMIT 30`, user.id) : [],
      queue: owner ? [
        ...(await all(`SELECT ${COLS} FROM plugins WHERE status = 'pending' ORDER BY updated LIMIT 50`)),
        ...(await all(
          `SELECT p.id, p.uid, p.author, p.photo, r.name, r.descr, r.tag, r.icon,
                  'pending' AS status, '' AS note, r.updated, 1 AS rev
           FROM plugin_revs r JOIN plugins p ON p.id = r.id
           WHERE r.status = 'pending' ORDER BY r.updated LIMIT 50`)),
      ] : [],
    });
  }

  if (b.act === "profile") {
    const uid = Number(b.uid);
    if (!Number.isSafeInteger(uid)) return json({ err: "bad" }, 400);
    const list = await all(`SELECT ${COLS} FROM plugins WHERE uid = ? AND status = 'approved' ORDER BY updated DESC LIMIT 50`, uid);
    const me = !!user && user.id === uid;
    const prof = await db.prepare("SELECT bio FROM plugin_profiles WHERE uid = ?").bind(uid).first();
    const first = await db.prepare("SELECT MIN(created) AS c FROM plugins WHERE uid = ? AND status = 'approved'").bind(uid).first();
    let posts = [];
    try {
      const pr = await db
        .prepare(
          `SELECT id, title, substr(content, 1, 500) AS preview, faculty_name, subject_name, lesson_name,
                  color, cover, kind, files, updated, author, photo
           FROM ws_notes WHERE uid = ? AND is_public = 1 ORDER BY updated DESC LIMIT 50`
        )
        .bind(uid)
        .all();
      posts = (pr.results || []).map((x) => {
        let fs = [];
        try { fs = JSON.parse(x.files || "[]"); } catch {}
        return { ...x, files: Array.isArray(fs) ? fs : [] };
      });
    } catch {}
    let photo = list.find((p) => p.photo)?.photo || posts.find((p) => p.photo)?.photo || "";
    if (!photo) photo = await userPhoto(env, uid, b.photo);
    return json({
      me,
      list,
      posts,
      author: list[0]?.author || posts[0]?.author || (me ? user.name : ""),
      photo,
      bio: prof?.bio || "",
      since: first?.c || 0,
    });
  }

  const row = b.id ? await db.prepare("SELECT * FROM plugins WHERE id = ?").bind(String(b.id)).first() : null;
  const own = !!row && !!user && Number(row.uid) === user.id;

  if (b.act === "get") {
    if (!row || (row.status !== "approved" && !own && !owner)) return json({ err: "notfound" }, 404);
    let src = row;
    if (b.rev && (own || owner)) {
      src = (await db.prepare("SELECT * FROM plugin_revs WHERE id = ?").bind(row.id).first()) || row;
    }
    return json({ code: src.code, v: src.updated, name: src.name, descr: src.descr, tag: src.tag, icon: src.icon });
  }

  if (!user) return json({ err: "auth" }, 401);

  if (b.act === "setbio") {
    await db.prepare("INSERT INTO plugin_profiles (uid, bio) VALUES (?, ?) ON CONFLICT(uid) DO UPDATE SET bio = excluded.bio")
      .bind(user.id, cut(b.bio, 300)).run();
    return json({ ok: 1 });
  }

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
    if (!name || !bare.trim()) return json({ err: "bad" }, 400);
    if (bare.length > MAX_CODE || code.length > MAX_TOTAL) return json({ err: "toobig" }, 413);
    if (/(postgres(ql)?:\/\/|mysql:\/\/|mongodb(\+srv)?:\/\/|sb_secret_|sk-proj-|sk-live-|gsk_[A-Za-z0-9]{12,})/i.test(bare)) {
      return json({ err: "secret" }, 400);
    }

    const edit = own;
    const live = edit && row.status === "approved";

    const id = edit ? row.id : crypto.randomUUID().replace(/-/g, "").slice(0, 12);
    const now = Date.now();
    const f = [name, cut(b.descr, 140), cut(b.tag, 20), cut(b.icon, 20) || "🧩", code];

    try {
      if (live && !owner) {
        // النسخة المنشورة تبقى كما هي، والتعديل ينتظر المراجعة
        await db.prepare(
          `INSERT INTO plugin_revs (id, name, descr, tag, icon, code, status, note, updated)
           VALUES (?,?,?,?,?,?,'pending','',?)
           ON CONFLICT(id) DO UPDATE SET name = excluded.name, descr = excluded.descr, tag = excluded.tag,
             icon = excluded.icon, code = excluded.code, status = 'pending', note = '', updated = excluded.updated`
        ).bind(id, ...f, now).run();
      } else {
        const photo = await userPhoto(env, user.id, b.photo).catch(() => "");
        if (edit) {
          await db.prepare(
            `UPDATE plugins SET name = ?, descr = ?, tag = ?, icon = ?, code = ?, author = ?,
               photo = COALESCE(NULLIF(?, ''), photo), status = ?, note = '', updated = ? WHERE id = ?`
          ).bind(...f, cut(user.name, 40), photo, live ? "approved" : "pending", now, id).run();
          await db.prepare("DELETE FROM plugin_revs WHERE id = ?").bind(id).run().catch(() => {});
        } else {
          await db.prepare(
            "INSERT INTO plugins (name, descr, tag, icon, code, id, uid, author, photo, status, note, created, updated) VALUES (?,?,?,?,?,?,?,?,?,'pending','',?,?)"
          ).bind(...f, id, user.id, cut(user.name, 40), photo, now, now).run();
        }
      }
    } catch {
      return json({ err: "db" }, 500);
    }
    if (!owner) {
      await notify(env, ownerId, `${live ? "✏️ تعديل على إضافة للمراجعة" : "🧩 إضافة للمراجعة"}: ${name}\n👤 ${user.name}`).catch(() => {});
    }
    return json({ id });
  }

  if (!row) return json({ err: "notfound" }, 404);

  if (b.act === "review") {
    if (!owner) return json({ err: "forbidden" }, 403);
    const ok = !!b.ok, note = cut(b.note, 200);
    let name = row.name;

    if (b.rev) {
      const r = await db.prepare("SELECT * FROM plugin_revs WHERE id = ? AND updated = ? AND status = 'pending'")
        .bind(row.id, Number(b.v)).first();
      if (!r) return json({ err: "changed" }, 409);
      name = r.name;
      if (ok) {
        await db.batch([
          db.prepare("UPDATE plugins SET name = ?, descr = ?, tag = ?, icon = ?, code = ?, status = 'approved', note = '', updated = ? WHERE id = ?")
            .bind(r.name, r.descr, r.tag, r.icon, r.code, Date.now(), row.id),
          db.prepare("DELETE FROM plugin_revs WHERE id = ? AND updated = ?").bind(row.id, r.updated),
        ]);
      } else {
        await db.prepare("UPDATE plugin_revs SET status = 'rejected', note = ? WHERE id = ?").bind(note, row.id).run();
      }
    } else {
      const r = await db.prepare("UPDATE plugins SET status = ?, note = ? WHERE id = ? AND updated = ?")
        .bind(ok ? "approved" : "rejected", note, row.id, Number(b.v)).run();
      if (!r.meta.changes) return json({ err: "changed" }, 409);
    }

    const what = b.rev ? "تعديل إضافتك" : "إضافتك";
    await notify(env, row.uid, ok ? `✅ تم قبول ${what}: ${name}` : `❌ تم رفض ${what}: ${name}${note ? "\n" + note : ""}`);
    return json({ ok: 1 });
  }

  if (b.act === "delete") {
    if (!owner && !own) return json({ err: "forbidden" }, 403);
    await db.batch([
      db.prepare("DELETE FROM plugins WHERE id = ?").bind(row.id),
      db.prepare("DELETE FROM plugin_revs WHERE id = ?").bind(row.id),
    ]);
    return json({ ok: 1 });
  }
  return json({ err: "bad" }, 400);
}