import {
  SYSTEM_SKILLS,
  listSkillsForUser,
  saveUserSkill,
  deleteUserSkill,
  findSkillInstruction,
} from "../../sql/skills.js";

const json = (d, status = 200) =>
  new Response(JSON.stringify(d), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

export { SYSTEM_SKILLS };

export async function handleSkills(req, env, user) {
  let b;
  try { b = await req.json(); } catch { return json({ err: "bad" }, 400); }

  if (b.act === "list") {
    const items = await listSkillsForUser(env, user ? user.id : -1);
    return json({ items });
  }

  if (!user) return json({ err: "auth" }, 401);

  if (b.act === "save") {
    const res = await saveUserSkill(env, user.id, b);
    return res.err ? json({ err: res.err }, res.status || 400) : json({ ok: 1 });
  }
  if (b.act === "del") {
    await deleteUserSkill(env, user.id, b.id);
    return json({ ok: 1 });
  }
  return json({ err: "bad" }, 400);
}

export async function getAllUserAndSystemSkills(env, uid) {
  return listSkillsForUser(env, uid);
}

export async function applySkill(env, uid, text) {
  return findSkillInstruction(env, uid, text);
}
