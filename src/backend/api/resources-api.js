// resources-api.js : تبويب «دروس ودرايفات» داخل الجلسات (قراءة للجميع، رفع وتعديل وحذف للمالك فقط).

const json = (d, s = 200) =>
  new Response(JSON.stringify(d), {
    status: s,
    headers: { "content-type": "application/json; charset=utf-8" },
  });

const cut = (s, n) => String(s || "").trim().slice(0, n);

function cleanUrl(s) {
  s = String(s || "").trim();
  if (!s) return "";
  if (s.startsWith("/api/ws-file/")) return s.slice(0, 120);
  if (!/^[a-z][a-z0-9+.-]*:/i.test(s)) s = "https://" + s;
  try {
    const u = new URL(s);
    if (u.protocol !== "https:" && u.protocol !== "http:") return "";
    return u.href.length <= 1000 ? u.href : "";
  } catch {
    return "";
  }
}

let resReady = false;
async function ensureRes(env) {
  if (resReady || !env.DB) return;
  await env.DB.batch([
    env.DB.prepare(
      `CREATE TABLE IF NOT EXISTS res_items (
        id TEXT PRIMARY KEY,
        kind TEXT NOT NULL DEFAULT 'lesson',
        title TEXT NOT NULL,
        descr TEXT NOT NULL DEFAULT '',
        url TEXT NOT NULL,
        cover_url TEXT NOT NULL DEFAULT '',
        file_name TEXT NOT NULL DEFAULT '',
        file_mime TEXT NOT NULL DEFAULT '',
        file_size INTEGER NOT NULL DEFAULT 0,
        fac TEXT NOT NULL DEFAULT '',
        year TEXT NOT NULL DEFAULT '',
        subject TEXT NOT NULL DEFAULT '',
        lesson TEXT NOT NULL DEFAULT '',
        prof TEXT NOT NULL DEFAULT '',
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL
      )`
    ),
    env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_res_kind ON res_items(kind, created_at DESC)"),
    env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_res_fac ON res_items(fac, year, subject)"),
  ]);
  await env.DB.prepare("ALTER TABLE res_items ADD COLUMN cover_url TEXT NOT NULL DEFAULT ''")
    .run()
    .catch(() => {});
  resReady = true;
}

function uniqSorted(arr) {
  return [...new Set(arr.map((x) => String(x || "").trim()).filter(Boolean))].sort((a, b) =>
    a.localeCompare(b, "ar")
  );
}

async function deleteR2IfLocal(env, url) {
  if (url && url.startsWith("/api/ws-file/") && env.R2) {
    const fid = url.slice(13);
    if (fid) await env.R2.delete(fid).catch(() => {});
  }
}

export async function handleResources(req, env, user, isOwnerId) {
  if (!env.DB) return json({ err: "db" }, 500);
  await ensureRes(env);

  let b = {};
  try {
    b = await req.json();
  } catch {
    return json({ err: "bad" }, 400);
  }

  const owner = !!(user && user.id > 0 && isOwnerId(user.id));
  const act = String(b.act || "list");

  if (act === "list") {
    const res = await env.DB.prepare(
      "SELECT id,kind,title,descr,url,cover_url,file_name,file_mime,file_size,fac,year,subject,lesson,prof,created_at,updated_at FROM res_items ORDER BY created_at DESC LIMIT 500"
    ).all();
    const all = res?.results || [];
    const facets = {
      facs: uniqSorted(all.map((x) => x.fac)),
      years: uniqSorted(all.map((x) => x.year)),
      subjects: uniqSorted(all.map((x) => x.subject)),
      lessons: uniqSorted(all.map((x) => x.lesson)),
      profs: uniqSorted(all.map((x) => x.prof)),
    };
    return json({ items: all, owner, facets });
  }

  if (!owner) return json({ err: "auth" }, 403);

  if (act === "add" || act === "edit") {
    const kind = b.kind === "drive" ? "drive" : "lesson";
    const title = cut(b.title, 180);
    const url = cleanUrl(b.url);
    if (!title) return json({ err: "title" }, 400);
    if (!url) return json({ err: "url" }, 400);

    const descr = cut(b.descr, 600);
    const cover_url = cleanUrl(b.cover_url);
    const file_name = cut(b.file_name, 160);
    const file_mime = cut(b.file_mime, 120);
    const file_size = Math.max(0, Math.min(500 * 1024 * 1024, Number(b.file_size) || 0));
    const fac = cut(b.fac, 100);
    const year = cut(b.year, 60);
    const subject = cut(b.subject, 120);
    const lesson = cut(b.lesson, 160);
    const prof = cut(b.prof, 120);
    const now = Date.now();

    if (act === "add") {
      const id = crypto.randomUUID().replace(/-/g, "").slice(0, 12);
      await env.DB.prepare(
        `INSERT INTO res_items (id,kind,title,descr,url,cover_url,file_name,file_mime,file_size,fac,year,subject,lesson,prof,created_at,updated_at)
         VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`
      )
        .bind(id, kind, title, descr, url, cover_url, file_name, file_mime, file_size, fac, year, subject, lesson, prof, now, now)
        .run();
      return json({ ok: 1, id });
    }

    const id = cut(b.id, 40);
    if (!id) return json({ err: "bad" }, 400);
    await env.DB.prepare(
      `UPDATE res_items
       SET kind=?,title=?,descr=?,url=?,cover_url=?,file_name=?,file_mime=?,file_size=?,fac=?,year=?,subject=?,lesson=?,prof=?,updated_at=?
       WHERE id=?`
    )
      .bind(kind, title, descr, url, cover_url, file_name, file_mime, file_size, fac, year, subject, lesson, prof, now, id)
      .run();
    return json({ ok: 1, id });
  }

  if (act === "del") {
    const id = cut(b.id, 40);
    if (!id) return json({ err: "bad" }, 400);
    const row = await env.DB.prepare("SELECT url,cover_url FROM res_items WHERE id=?").bind(id).first();
    await env.DB.prepare("DELETE FROM res_items WHERE id=?").bind(id).run();
    await deleteR2IfLocal(env, row?.url);
    await deleteR2IfLocal(env, row?.cover_url);
    return json({ ok: 1 });
  }

  return json({ err: "bad" }, 400);
}
