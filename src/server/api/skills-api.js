const json = (d, status = 200) => new Response(JSON.stringify(d), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });

export async function handleSkills(req, env, user) {
  if (!user) return json({ err: "auth" }, 401);
  let b;
  try { b = await req.json(); } catch { return json({ err: "bad" }, 400); }

  if (b.act === "list") {
    const r = await env.DB.prepare("SELECT id,name,descr,body FROM skills WHERE uid=? ORDER BY name").bind(user.id).all();
    return json({ items: r.results });
  }
  if (b.act === "save") {
    const name = String(b.name || "").trim().toLowerCase();
    const body = String(b.body || "").trim().slice(0, 3000);
    if (!/^[a-z0-9-]{2,30}$/.test(name) || !body) return json({ err: "bad" }, 400);
    const c = await env.DB.prepare("SELECT COUNT(*) n FROM skills WHERE uid=? AND name<>?").bind(user.id, name).first();
    if (c.n >= 30) return json({ err: "limit" }, 400);
    await env.DB.prepare("INSERT INTO skills (uid,name,descr,body,created) VALUES (?,?,?,?,?) ON CONFLICT(uid,name) DO UPDATE SET descr=excluded.descr, body=excluded.body")
      .bind(user.id, name, String(b.descr || "").slice(0, 200), body, Date.now()).run();
    return json({ ok: 1 });
  }
  if (b.act === "del") {
    await env.DB.prepare("DELETE FROM skills WHERE id=? AND uid=?").bind(Number(b.id) || 0, user.id).run();
    return json({ ok: 1 });
  }
  return json({ err: "bad" }, 400);
}

// "/name طلب" => تعليمات المهارة + الطلب
export async function applySkill(env, uid, text) {
  const m = /^\/([a-z0-9-]{2,30})(?:\s+([\s\S]*))?$/i.exec(text);
  if (!m) return null;
  const s = await env.DB.prepare("SELECT body FROM skills WHERE uid=? AND name=?").bind(uid, m[1].toLowerCase()).first();
  return s ? `اتبع هذه التعليمات:\n${s.body}\n\nطلب المستخدم: ${m[2] || "ابدأ"}` : null;
}
