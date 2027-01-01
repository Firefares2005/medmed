/* workspace-api.js : مساحة العمل + النشر في Feed + رفع الملفات والوسائط في D1 */
import { userPhoto } from "./plugins-api.js";

const json = (o, s = 200) =>
  new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json", "cache-control": "no-store" } });
const cut = (s, n) => String(s ?? "").trim().slice(0, n);
const MAX_WS_FILE = 50 * 1024 * 1024;

let wsReady = false;
async function ensureWs(db) {
  if (wsReady) return;
  await db.batch([
    db.prepare(
      `CREATE TABLE IF NOT EXISTS ws_notes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        uid INTEGER NOT NULL,
        title TEXT NOT NULL,
        content TEXT DEFAULT '',
        faculty_id TEXT DEFAULT '',
        faculty_name TEXT DEFAULT '',
        dept TEXT DEFAULT '',
        subject_id TEXT DEFAULT '',
        subject_name TEXT DEFAULT '',
        lesson_id TEXT DEFAULT '',
        lesson_name TEXT DEFAULT '',
        color TEXT DEFAULT '',
        cover TEXT DEFAULT '',
        kind TEXT DEFAULT 'note',
        folder_id INTEGER DEFAULT 0,
        is_public INTEGER DEFAULT 0,
        author TEXT DEFAULT '',
        photo TEXT DEFAULT '',
        files TEXT DEFAULT '[]',
        updated INTEGER NOT NULL,
        created INTEGER NOT NULL
      )`
    ),
    db.prepare(
      `CREATE TABLE IF NOT EXISTS ws_files (
        id TEXT PRIMARY KEY,
        uid INTEGER NOT NULL,
        name TEXT NOT NULL,
        mime TEXT NOT NULL,
        size INTEGER NOT NULL,
        data BLOB NOT NULL,
        created INTEGER NOT NULL
      )`
    ),
    db.prepare(
      `CREATE TABLE IF NOT EXISTS ws_folders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        uid INTEGER NOT NULL,
        name TEXT NOT NULL,
        icon TEXT DEFAULT '📁',
        created INTEGER NOT NULL
      )`
    ),
  ]);
  for (const col of [
    "cover TEXT DEFAULT ''",
    "kind TEXT DEFAULT 'note'",
    "folder_id INTEGER DEFAULT 0",
    "is_public INTEGER DEFAULT 0",
    "author TEXT DEFAULT ''",
    "photo TEXT DEFAULT ''",
    "files TEXT DEFAULT '[]'",
  ]) {
    try {
      await db.prepare(`ALTER TABLE ws_notes ADD COLUMN ${col}`).run();
    } catch {}
  }
  await db.batch([
    db.prepare("CREATE INDEX IF NOT EXISTS idx_ws_uid ON ws_notes(uid, updated DESC)"),
    db.prepare("CREATE INDEX IF NOT EXISTS idx_ws_pub ON ws_notes(is_public, updated DESC)"),
    db.prepare("CREATE INDEX IF NOT EXISTS idx_wsf_uid ON ws_folders(uid, created DESC)"),
  ]);
  wsReady = true;
}

async function cachedPhoto(env, uid, fallback) {
  if (uid <= 0) return "";
  const k = `upho:${uid}`;
  const hit = await env.CASES.get(k).catch(() => "");
  if (hit) return hit;
  const ph = await userPhoto(env, uid, fallback);
  if (ph) await env.CASES.put(k, ph, { expirationTtl: 86400 }).catch(() => {});
  return ph || "";
}

function parseFiles(raw) {
  try {
    const a = JSON.parse(raw || "[]");
    return Array.isArray(a) ? a : [];
  } catch {
    return [];
  }
}

export async function handleWsUpload(req, env, user) {
  if (!user) return json({ err: "auth" }, 401);
  const fd = await req.formData().catch(() => null);
  const file = fd?.get("file");
  if (!file || typeof file === "string") return json({ err: "bad" }, 400);
  const limit = env.R2 ? MAX_WS_FILE : 5 * 1024 * 1024;
  if (file.size > limit) return json({ err: "big", msg: `⚠️ الحد الأقصى للملف ${env.R2 ? "50MB" : "5MB"}.` }, 413);

  const id = "f" + crypto.randomUUID().replace(/-/g, "").slice(0, 20);
  const name = cut(file.name || "file", 120) || "file";
  const mime = cut(file.type || "application/octet-stream", 100) || "application/octet-stream";

  if (env.R2) {
    await env.R2.put(id, file.stream(), {
      httpMetadata: { contentType: mime },
      customMetadata: { uid: String(user.id), name, size: String(file.size) },
    });
  } else {
    await ensureWs(env.DB);
    const buf = new Uint8Array(await file.arrayBuffer());
    await env.DB
      .prepare("INSERT INTO ws_files (id, uid, name, mime, size, data, created) VALUES (?, ?, ?, ?, ?, ?, ?)")
      .bind(id, user.id, name, mime, file.size, buf, Date.now())
      .run();
  }

  return json({
    file: { id, name, mime, size: file.size, url: `/api/ws-file/${id}` },
  });
}

export async function handleWsFile(env, id) {
  if (!/^f[a-f0-9]{20}$/.test(String(id || ""))) return new Response("Not found", { status: 404 });
  if (env.R2) {
    const obj = await env.R2.get(id);
    if (obj) {
      const name = obj.customMetadata?.name || "file";
      const headers = new Headers();
      obj.writeHttpMetadata(headers);
      if (!headers.has("content-type")) headers.set("content-type", "application/octet-stream");
      headers.set("content-disposition", `inline; filename*=UTF-8''${encodeURIComponent(name)}`);
      headers.set("cache-control", "public, max-age=31536000, immutable");
      if (obj.httpEtag) headers.set("etag", obj.httpEtag);
      return new Response(obj.body, { headers });
    }
  }
  await ensureWs(env.DB);
  const row = await env.DB.prepare("SELECT name, mime, data FROM ws_files WHERE id = ?").bind(id).first();
  if (!row || !row.data) return new Response("Not found", { status: 404 });
  const bytes = row.data instanceof Uint8Array ? row.data : new Uint8Array(row.data);
  return new Response(bytes, {
    headers: {
      "content-type": row.mime || "application/octet-stream",
      "content-disposition": `inline; filename*=UTF-8''${encodeURIComponent(row.name || "file")}`,
      "cache-control": "public, max-age=31536000, immutable",
    },
  });
}

export async function handleWorkspace(req, env, user, isOwnerId) {
  if (!user) return json({ err: "auth" }, 401);
  const owner = !!(user.id > 0 && isOwnerId && isOwnerId(user.id));
  const b = await req.json().catch(() => ({}));
  const db = env.DB;
  await ensureWs(db);

  if (b.act === "feed") {
    const conds = ["is_public = 1"];
    const args = [];
    if (b.mode === "free") conds.push("(lesson_id = '' AND subject_id = '' AND faculty_id = '')");
    else if (b.mode === "linked") conds.push("(lesson_id != '' OR subject_id != '' OR faculty_id != '')");
    else if (b.mode === "note") conds.push("(kind = 'note' OR kind IS NULL OR kind = '')");
    else if (b.mode === "media") conds.push("kind = 'media'");
    else if (b.mode === "mindmap") conds.push("kind = 'mindmap'");
    if (b.faculty_id) { conds.push("faculty_id = ?"); args.push(cut(b.faculty_id, 64)); }
    if (b.dept) { conds.push("dept = ?"); args.push(cut(b.dept, 30)); }
    if (b.subject_id) { conds.push("subject_id = ?"); args.push(cut(b.subject_id, 64)); }
    if (b.lesson_id) { conds.push("lesson_id = ?"); args.push(cut(b.lesson_id, 64)); }

    const sql = `SELECT id, uid, author, photo, title, substr(content, 1, 700) AS preview,
                        faculty_id, faculty_name, dept, subject_id, subject_name, lesson_id, lesson_name,
                        color, cover, kind, files, updated, created
                 FROM ws_notes WHERE ${conds.join(" AND ")} ORDER BY updated DESC LIMIT 120`;
    const r = await db.prepare(sql).bind(...args).all();
    const notes = (r.results || []).map((n) => ({ ...n, files: parseFiles(n.files) }));
    return json({ notes });
  }

  if (b.act === "feed_get") {
    const id = Number(b.id);
    if (!Number.isInteger(id) || id <= 0) return json({ err: "bad" }, 400);
    const note = await db.prepare("SELECT * FROM ws_notes WHERE id = ? AND (is_public = 1 OR uid = ?)").bind(id, user.id).first();
    if (!note) return json({ err: "notfound" }, 404);
    note.files = parseFiles(note.files);
    return json({ note });
  }

  if (b.act === "list") {
    const [r, fr] = await Promise.all([
      db.prepare(
        `SELECT id, title, substr(content, 1, 700) AS preview,
                faculty_id, faculty_name, dept, subject_id, subject_name, lesson_id, lesson_name,
                color, cover, kind, folder_id, is_public, author, photo, files, updated, created
         FROM ws_notes WHERE uid = ? ORDER BY updated DESC LIMIT 200`
      ).bind(user.id).all(),
      db.prepare("SELECT id, name, icon, created FROM ws_folders WHERE uid = ? ORDER BY created ASC LIMIT 100")
        .bind(user.id).all(),
    ]);
    const notes = (r.results || []).map((n) => ({ ...n, folder_id: Number(n.folder_id) || 0, files: parseFiles(n.files) }));
    return json({ notes, folders: fr.results || [], owner });
  }

  if (b.act === "folder_save") {
    const name = cut(b.name, 80);
    if (!name) return json({ err: "bad" }, 400);
    const icon = cut(b.icon || "📁", 8) || "📁";
    const id = Number(b.id) || 0;
    if (id > 0) {
      await db.prepare("UPDATE ws_folders SET name = ?, icon = ? WHERE id = ? AND uid = ?").bind(name, icon, id, user.id).run();
      const folder = await db.prepare("SELECT id, name, icon, created FROM ws_folders WHERE id = ? AND uid = ?").bind(id, user.id).first();
      return json({ folder });
    }
    const res = await db.prepare("INSERT INTO ws_folders (uid, name, icon, created) VALUES (?, ?, ?, ?)").bind(user.id, name, icon, Date.now()).run();
    const folder = await db.prepare("SELECT id, name, icon, created FROM ws_folders WHERE id = ?").bind(Number(res.meta?.last_row_id || 0)).first();
    return json({ folder });
  }

  if (b.act === "folder_delete") {
    const id = Number(b.id);
    if (!Number.isInteger(id) || id <= 0) return json({ err: "bad" }, 400);
    await db.batch([
      db.prepare("UPDATE ws_notes SET folder_id = 0 WHERE folder_id = ? AND uid = ?").bind(id, user.id),
      db.prepare("DELETE FROM ws_folders WHERE id = ? AND uid = ?").bind(id, user.id),
    ]);
    return json({ ok: 1 });
  }

  if (b.act === "move") {
    const id = Number(b.id), fid = Number(b.folder_id) || 0;
    if (!Number.isInteger(id) || id <= 0) return json({ err: "bad" }, 400);
    await db.prepare("UPDATE ws_notes SET folder_id = ? WHERE id = ? AND uid = ?").bind(fid, id, user.id).run();
    return json({ ok: 1 });
  }

  if (b.act === "get") {
    const id = Number(b.id);
    if (!Number.isInteger(id) || id <= 0) return json({ err: "bad" }, 400);
    const note = await db.prepare("SELECT * FROM ws_notes WHERE id = ? AND uid = ?").bind(id, user.id).first();
    if (!note) return json({ err: "notfound" }, 404);
    note.files = parseFiles(note.files);
    return json({ note });
  }

  if (b.act === "save") {
    const title = cut(b.title, 200);
    if (!title) return json({ err: "bad" }, 400);
    const content = String(b.content ?? "").slice(0, 150000);
    const fid = cut(b.faculty_id, 64);
    const fname = cut(b.faculty_name, 100);
    const dept = cut(b.dept, 30);
    const sid = cut(b.subject_id, 64);
    const sname = cut(b.subject_name, 120);
    const lid = cut(b.lesson_id, 64);
    const lname = cut(b.lesson_name, 140);
    const color = /^#[0-9a-f]{6}$/i.test(String(b.color || "")) ? String(b.color) : "";
    const cover = /^\/api\/ws-file\/f[a-f0-9]{20}$/.test(String(b.cover || "")) ? String(b.cover) : "";
    const kind = ["media", "mindmap"].includes(b.kind) ? b.kind : "note";
    const folderId = Number(b.folder_id) || 0;
    const isPublic = b.is_public ? 1 : 0;
    const files = (Array.isArray(b.files) ? b.files : [])
      .slice(0, 20)
      .filter((f) => f && /^f[a-f0-9]{20}$/.test(String(f.id || "")))
      .map((f) => ({ id: f.id, name: cut(f.name, 120), mime: cut(f.mime, 100), size: Number(f.size) || 0, url: `/api/ws-file/${f.id}` }));
    const filesJson = JSON.stringify(files);
    const asSite = !!(owner && b.as_site);
    const author = asSite ? "sinusale" : (cut(user.name, 60) || "User");
    const photo = asSite ? "/sinusale-icon" : (isPublic ? await cachedPhoto(env, user.id, b.photo) : "");
    const now = Date.now();
    const id = Number(b.id) || 0;

    if (id > 0) {
      const own = await db.prepare("SELECT id FROM ws_notes WHERE id = ? AND uid = ?").bind(id, user.id).first();
      if (!own) return json({ err: "notfound" }, 404);
      await db
        .prepare(
          `UPDATE ws_notes
           SET title = ?, content = ?, faculty_id = ?, faculty_name = ?, dept = ?,
               subject_id = ?, subject_name = ?, lesson_id = ?, lesson_name = ?, color = ?,
               cover = ?, kind = ?, folder_id = ?, is_public = ?, author = ?,
               photo = CASE WHEN ? != '' THEN ? ELSE '' END,
               files = ?, updated = ?
           WHERE id = ? AND uid = ?`
        )
        .bind(title, content, fid, fname, dept, sid, sname, lid, lname, color, cover, kind, folderId, isPublic, author, photo, photo, filesJson, now, id, user.id)
        .run();
      const note = await db.prepare("SELECT * FROM ws_notes WHERE id = ?").bind(id).first();
      note.files = parseFiles(note.files);
      return json({ note });
    }

    const res = await db
      .prepare(
        `INSERT INTO ws_notes
         (uid, title, content, faculty_id, faculty_name, dept, subject_id, subject_name, lesson_id, lesson_name, color, cover, kind, folder_id, is_public, author, photo, files, updated, created)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .bind(user.id, title, content, fid, fname, dept, sid, sname, lid, lname, color, cover, kind, folderId, isPublic, author, photo, filesJson, now, now)
      .run();
    const newId = Number(res.meta?.last_row_id || 0);
    const note = await db.prepare("SELECT * FROM ws_notes WHERE id = ?").bind(newId).first();
    note.files = parseFiles(note.files);
    return json({ note });
  }

  if (b.act === "delete") {
    const id = Number(b.id);
    if (!Number.isInteger(id) || id <= 0) return json({ err: "bad" }, 400);
    await db.prepare("DELETE FROM ws_notes WHERE id = ? AND uid = ?").bind(id, user.id).run();
    return json({ ok: 1 });
  }

  return json({ err: "bad" }, 400);
}
