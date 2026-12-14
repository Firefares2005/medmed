// library-api.js : مكتبتي (حفظ الإضافات، المنشورات، الخرائط، الملفات، والمصادر)

let libReady = false;
async function libInit(db) {
  if (libReady) return;
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS lib_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      uid INTEGER NOT NULL,
      kind TEXT NOT NULL,
      ref_id TEXT NOT NULL,
      title TEXT NOT NULL,
      sub TEXT DEFAULT '',
      cover TEXT DEFAULT '',
      url TEXT DEFAULT '',
      meta TEXT DEFAULT '{}',
      created INTEGER NOT NULL,
      UNIQUE(uid, kind, ref_id)
    )`),
    db.prepare(`CREATE INDEX IF NOT EXISTS idx_lib_uid ON lib_items(uid, created DESC)`),
  ]);
  libReady = true;
}

const jRes = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

const cut = (s, n) => String(s || "").trim().slice(0, n);
const ALLOWED_KINDS = new Set(["plugin", "feed", "mindmap", "media", "note", "resource", "file"]);

export async function handleLibrary(req, env, user) {
  if (!user) return jRes({ err: "auth" }, 401);
  if (!env.DB) return jRes({ err: "db" }, 500);
  await libInit(env.DB);

  let b;
  try {
    b = await req.json();
  } catch {
    return jRes({ err: "bad" }, 400);
  }
  const act = String(b.act || "");

  if (act === "list") {
    const { results } = await env.DB.prepare(
      "SELECT id, kind, ref_id, title, sub, cover, url, meta, created FROM lib_items WHERE uid = ? ORDER BY created DESC LIMIT 300"
    )
      .bind(user.id)
      .all();
    const items = (results || []).map((r) => {
      let meta = {};
      try { meta = JSON.parse(r.meta || "{}"); } catch {}
      return { ...r, meta };
    });
    return jRes({ items });
  }

  if (act === "toggle") {
    const kind = ALLOWED_KINDS.has(String(b.kind || "")) ? String(b.kind) : "note";
    const refId = cut(b.ref_id, 200);
    const title = cut(b.title, 200);
    if (!refId || !title) return jRes({ err: "bad" }, 400);

    const existing = await env.DB.prepare(
      "SELECT id FROM lib_items WHERE uid = ? AND kind = ? AND ref_id = ?"
    )
      .bind(user.id, kind, refId)
      .first();

    if (existing) {
      await env.DB.prepare("DELETE FROM lib_items WHERE id = ? AND uid = ?")
        .bind(existing.id, user.id)
        .run();
      return jRes({ saved: false, kind, ref_id: refId });
    }

    const sub = cut(b.sub, 200);
    const cover = cut(b.cover, 500);
    const url = cut(b.url, 1000);
    const metaStr = cut(JSON.stringify(b.meta && typeof b.meta === "object" ? b.meta : {}), 4000);
    const now = Date.now();

    const r = await env.DB.prepare(
      "INSERT INTO lib_items (uid, kind, ref_id, title, sub, cover, url, meta, created) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
    )
      .bind(user.id, kind, refId, title, sub, cover, url, metaStr, now)
      .run();

    let meta = {};
    try { meta = JSON.parse(metaStr); } catch {}
    return jRes({
      saved: true,
      item: {
        id: r?.meta?.last_row_id || 0,
        kind,
        ref_id: refId,
        title,
        sub,
        cover,
        url,
        meta,
        created: now,
      },
    });
  }

  if (act === "remove") {
    const id = Number(b.id) || 0;
    if (id) {
      await env.DB.prepare("DELETE FROM lib_items WHERE id = ? AND uid = ?").bind(id, user.id).run();
      return jRes({ ok: true });
    }
    const kind = cut(b.kind, 32);
    const refId = cut(b.ref_id, 200);
    if (kind && refId) {
      await env.DB.prepare("DELETE FROM lib_items WHERE uid = ? AND kind = ? AND ref_id = ?")
        .bind(user.id, kind, refId)
        .run();
      return jRes({ ok: true });
    }
    return jRes({ err: "bad" }, 400);
  }

  return jRes({ err: "bad" }, 400);
}
