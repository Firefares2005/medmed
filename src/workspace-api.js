/* workspace-api.js : مساحة العمل — حفظ الدروس المنظمة في D1 (/api/ws) */
const json = (o, s = 200) =>
  new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json", "cache-control": "no-store" } });
const cut = (s, n) => String(s ?? "").trim().slice(0, n);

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
        updated INTEGER NOT NULL,
        created INTEGER NOT NULL
      )`
    ),
    db.prepare("CREATE INDEX IF NOT EXISTS idx_ws_uid ON ws_notes(uid, updated DESC)"),
  ]);
  wsReady = true;
}

export async function handleWorkspace(req, env, user) {
  if (!user) return json({ err: "auth" }, 401);
  const b = await req.json().catch(() => ({}));
  const db = env.DB;
  await ensureWs(db);

  if (b.act === "list") {
    const r = await db
      .prepare(
        `SELECT id, title, substr(content, 1, 800) AS preview,
                faculty_id, faculty_name, dept, subject_id, subject_name, lesson_id, lesson_name,
                color, updated, created
         FROM ws_notes WHERE uid = ? ORDER BY updated DESC LIMIT 200`
      )
      .bind(user.id)
      .all();
    return json({ notes: r.results || [] });
  }

  if (b.act === "get") {
    const id = Number(b.id);
    if (!Number.isInteger(id) || id <= 0) return json({ err: "bad" }, 400);
    const note = await db.prepare("SELECT * FROM ws_notes WHERE id = ? AND uid = ?").bind(id, user.id).first();
    if (!note) return json({ err: "notfound" }, 404);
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
    const now = Date.now();
    const id = Number(b.id) || 0;

    if (id > 0) {
      const own = await db.prepare("SELECT id FROM ws_notes WHERE id = ? AND uid = ?").bind(id, user.id).first();
      if (!own) return json({ err: "notfound" }, 404);
      await db
        .prepare(
          `UPDATE ws_notes
           SET title = ?, content = ?, faculty_id = ?, faculty_name = ?, dept = ?,
               subject_id = ?, subject_name = ?, lesson_id = ?, lesson_name = ?, color = ?, updated = ?
           WHERE id = ? AND uid = ?`
        )
        .bind(title, content, fid, fname, dept, sid, sname, lid, lname, color, now, id, user.id)
        .run();
      const note = await db.prepare("SELECT * FROM ws_notes WHERE id = ?").bind(id).first();
      return json({ note });
    }

    const res = await db
      .prepare(
        `INSERT INTO ws_notes
         (uid, title, content, faculty_id, faculty_name, dept, subject_id, subject_name, lesson_id, lesson_name, color, updated, created)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .bind(user.id, title, content, fid, fname, dept, sid, sname, lid, lname, color, now, now)
      .run();
    const newId = Number(res.meta?.last_row_id || 0);
    const note = await db.prepare("SELECT * FROM ws_notes WHERE id = ?").bind(newId).first();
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
