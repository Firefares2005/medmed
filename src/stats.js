// stats.js — answer stats, hype messages, and leaderboard (English only)

const TITLES = [
  [0, "Plus 👻"],
  [10, "Academy Student 🎓"],
  [25, "Unseated Shinigami 🗡"],
  [50, "Seated Officer 🔰"],
  [100, "Lieutenant 🎖"],
  [175, "Captain ⚔️"],
  [275, "Bankai Master 🌸"],
  [400, "Visored 🎭"],
  [600, "Espada 💀"],
  [800, "Captain-Commander 🔥"],
  [1000, "Soul King 👑"],
];

export function titleOf(c) {
  let t = TITLES[0];
  for (const x of TITLES) if (c >= x[0]) t = x;
  return t[1];
}

function nextTitle(c) {
  const x = TITLES.find((t) => t[0] > c);
  return x ? `${x[1]} at ${x[0]} correct answers` : null;
}

const esc = (s) => String(s ?? "").replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const nameOf = (u) => u.first_name || u.username || "Unknown";
const mention = (u) => `<a href="tg://user?id=${u.id}">${esc(nameOf(u))}</a>`;

// ---------- Hype messages ----------
// {m} = mention, {s} = streak (use each only once per line)
const LIGHT = [
  "{m} 🔥 two in a row, keep going!",
  "{m} is warming up 👀",
  "{m} two in a row… the reiatsu is rising ⚡",
  "{m} don't stop now 😏",
  "{m} two straight, the Soul Society is watching 👁",
  "{m} getting serious now 😤",
  "{m} double kill! 🗡🗡",
  "{m} the spiritual pressure is building… 🌫",
  "{m} two down, who's next? 😎",
  "{m} not bad, not bad at all 👌",
  "{m} I sense a rising talent 🔍",
  "{m} the zanpakuto is awakening ⚔️",
];

const BIG = [
  "{m} what a genius shinigami 🗡✨",
  "{m} bro is worldwide 🌍🔥",
  "{m} bro is cooking 👨‍🍳💥",
  "{m} that reiatsu is not normal ⚡",
  "{m} even the Captain-Commander fears you 😳",
  "{m} Bankai!!! 🌸💥",
  "{m} certified genius 🧠🔥",
  "{m} somebody stop him 😭",
  "{m} triple threat! 3 in a row 🔱",
  "{m} Getsuga Tenshou!!! 🌙💥",
  "{m} Aizen planned this too perfectly 😏🦋",
  "{m} Kurosaki Ichigo would be proud 🍊",
  "{m} this guy is built different 💪",
  "{m} the exam doesn't stand a chance 📚💀",
  "{m} absolute cinema 🎬🔥",
  "{m} straight from the Seireitei top ranks 🏯",
  "{m} bro woke up and chose domination 😈",
  "{m} Gotei 13 needs you right now 🗡",
  "{m} they will write songs about this streak 🎶",
  "{m} is that even legal? 🤯",
  "{m} your reiatsu just crashed my server ⚡💀",
  "{m} bro really said 'I know this one' 🧠",
  "{m} sensei is calling you a monster 👹",
  "{m} Shunpo to the next question 💨",
  "{m} Hollow level knowledge 👺🔥",
  "{m} too easy for you, huh? 😮‍💨",
  "{m} Soul Reaper of the day 💀🗡",
  "{m} bro is on another planet 🪐",
  "{m} that was clean 🧼✨",
  "{m} Urahara would be impressed 🎩",
  "{m} you don't study, you just remember 🧠💥",
  "{m} unstoppable 🚀",
];

const HUGE = [
  "{m} 🔥🔥 {s} in a row! The Soul Society is at your feet 👑",
  "{m} {s} straight!! Captain-Commander level 💀",
  "{m} {s} in a row, bro is worldwide for real 🌍👑",
  "{m} {s} STREAK?! Yamamoto is shaking 🔥👴",
  "{m} {s} correct in a row, this is Soul King energy 👑⚡",
  "{m} {s} straight, call the Central 46 🚨",
  "{m} {s} in a row! Someone check if he's cheating 🕵️😭",
  "{m} {s} streak!!! Bankai is not enough anymore 🌸💀",
  "{m} {s} in a row, even Aizen didn't plan this 🦋🔥",
  "{m} {s} consecutive wins, the Hogyoku wants your autograph ✍️💎",
  "{m} {s} straight. Legend status unlocked 🏆",
  "{m} {s} in a row!! Absolute monster, no cap 👹🔥",
  "{m} {s} without a single mistake, are you even human? 🤖",
  "{m} {s} streak, the whole Gotei 13 bows down 🙇‍♂️⚔️",
  "{m} {s} in a row!!! Ichigo's final form is jealous 🍊💥",
];

// ---------- Storage ----------
const statKey = (chatId, uid) => `st:${chatId}:${uid}`;

async function getStat(env, chatId, uid) {
  try {
    const r = await env.CASES.get(statKey(chatId, uid));
    if (r) return JSON.parse(r);
  } catch {}
  return { c: 0, w: 0, s: 0, b: 0, n: "" };
}

async function putStat(env, chatId, uid, s) {
  await env.CASES.put(statKey(chatId, uid), JSON.stringify(s), {
    metadata: { n: s.n, c: s.c, w: s.w, b: s.b },
  });
}

// Records an answer and sends a hype message when needed
export async function recordAnswer(env, tg, chatId, user, ok) {
  if (!user?.id || user.is_bot) return;
  const s = await getStat(env, chatId, user.id);
  const oldTitle = titleOf(s.c);
  s.n = nameOf(user);
  if (ok) {
    s.c++;
    s.s++;
    s.b = Math.max(s.b || 0, s.s);
  } else {
    s.w++;
    s.s = 0;
  }
  await putStat(env, chatId, user.id, s);
  if (!ok) return;

  const m = mention(user);
  const parts = [];
  if (s.s >= 9 && s.s % 3 === 0) parts.push(pick(HUGE).replace("{m}", m).replace("{s}", s.s));
  else if (s.s >= 3 && s.s % 3 === 0) parts.push(pick(BIG).replace("{m}", m));
  else if (s.s === 2) parts.push(pick(LIGHT).replace("{m}", m));

  const nt = titleOf(s.c);
  if (nt !== oldTitle) parts.push(`⬆️ ${m} has been promoted to <b>${nt}</b> (${s.c} correct answers)`);

  if (parts.length) {
    await tg(env, "sendMessage", { chat_id: chatId, text: parts.join("\n\n"), parse_mode: "HTML" }).catch(() => {});
  }
}

// ---------- /quiz polls ----------
export async function pollRegister(env, pollId, chatId, correct) {
  await env.CASES.put(`poll:${pollId}`, JSON.stringify({ chatId, correct, thread: env.THREAD || null }), {
    expirationTtl: 60 * 60 * 24 * 7,
  });
}

export async function onPollAnswer(env0, tg, pa) {
  if (!pa?.option_ids?.length) return; // vote retracted
  const raw = await env0.CASES.get(`poll:${pa.poll_id}`);
  if (!raw) return;
  const r = JSON.parse(raw);
  const env = { ...env0, THREAD: r.thread };
  await recordAnswer(env, tg, r.chatId, pa.user, pa.option_ids[0] === r.correct);
}

// ---------- Leaderboard ----------
async function allStats(env, chatId) {
  const out = [];
  let cursor;
  do {
    const r = await env.CASES.list({ prefix: `st:${chatId}:`, cursor });
    for (const k of r.keys) {
      const m = k.metadata || {};
      out.push({ uid: k.name.split(":")[2], n: m.n || "?", c: m.c || 0, w: m.w || 0, b: m.b || 0 });
    }
    cursor = r.list_complete ? undefined : r.cursor;
  } while (cursor);
  return out.sort((a, b) => b.c - a.c || a.w - b.w);
}

const MEDALS = ["🥇", "🥈", "🥉"];
const acc = (c, w) => (c + w ? Math.round((c / (c + w)) * 100) : 0);

export async function doTop(env, tg, msg) {
  const chatId = msg.chat.id;
  const all = await allStats(env, chatId);
  const send = (text) =>
    tg(env, "sendMessage", {
      chat_id: chatId,
      text,
      parse_mode: "HTML",
      reply_parameters: { message_id: msg.message_id },
    });
  if (!all.length) return void (await send("😕 No answers recorded yet. Answer a /quiz or /qbank question first."));

  let t = "🏆 <b>Soul Society Leaderboard</b>\n";
  all.slice(0, 10).forEach((x, i) => {
    t += `\n${MEDALS[i] || `${i + 1}.`} <b>${esc(x.n)}</b> — ${titleOf(x.c)}\n    ✅ ${x.c}  ❌ ${x.w}  🎯 ${acc(x.c, x.w)}%  🔥 best streak ${x.b}`;
  });
  const me = all.findIndex((x) => String(x.uid) === String(msg.from?.id));
  if (me >= 10) {
    const x = all[me];
    t += `\n\n…\n${me + 1}. <b>${esc(x.n)}</b> — ${titleOf(x.c)} (✅ ${x.c})`;
  }
  await send(t);
}

export async function doMe(env, tg, msg) {
  const chatId = msg.chat.id;
  const u = msg.from;
  const s = await getStat(env, chatId, u.id);
  const all = await allStats(env, chatId);
  const rank = all.findIndex((x) => String(x.uid) === String(u.id)) + 1;
  const nt = nextTitle(s.c);
  const t =
    `👤 <b>${esc(nameOf(u))}</b>\n${titleOf(s.c)}\n\n` +
    `✅ Correct: ${s.c}\n❌ Wrong: ${s.w}\n🎯 Accuracy: ${acc(s.c, s.w)}%\n` +
    `🔥 Current streak: ${s.s} (best ${s.b || 0})\n` +
    `🏅 Rank: ${rank ? "#" + rank : "—"}` +
    (nt ? `\n⬆️ Next rank: ${nt}` : "");
  await tg(env, "sendMessage", {
    chat_id: chatId,
    text: t,
    parse_mode: "HTML",
    reply_parameters: { message_id: msg.message_id },
  });
}