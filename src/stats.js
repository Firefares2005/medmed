// stats.js — answer stats, hype messages, and leaderboard (English only)

const TITLES = [
  [0, "Plus 👻"],
  [10, "Academy Student 🎓"],
  [25, "Unseated Shinigami 🗡"],
  [40, "Seated Officer 🔰"],
  [60, "Lieutenant 🎖"],
  [130, "Captain ⚔️"],
  [200, "Bankai Master 🌸"],
  [300, "Visored 🎭"],
  [400, "Espada 💀"],
  [500, "Captain-Commander 🔥"],
  [600, "Soul King 👑"],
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
  // عامة
  "{m} 2 in a row, the brain is booting up 🧠⏳",
  "{m} two correct, the caffeine is working ☕✅",
  "{m} 2/2, the examiner just looked up 👀",
  "{m} nice start, don't choke now 😏",
  "{m} the neurons are finally talking to each other 🧠💬",
  "{m} double tap! 🎯🎯",
  "{m} two clean answers, the exam felt that 😬",
  "{m} you studied last night, I can tell 📚😌",
  "{m} first checkpoint reached 🚩 keep running",
  "{m} an intern with potential detected 🩻✨",
  "{m} combo x2, keep the chain going ⛓️",
  "{m} two in a row, my cat couldn't do this 🐱🙄",
  "{m} stethoscope on, confidence loading 🩺",
  "{m} the crowd is starting to murmur 👥",
  // Bleach
  "{m} 2 in a row, Rukia drew a bunny about it 🐰✏️",
  "{m} two correct, Urahara is smiling behind his fan 🪭🎩",
  "{m} a small reiatsu spike was detected 📡⚡",
  "{m} first Hollow down, keep patrolling Karakura 🏙👺",
];

const BIG = [
  // عامة
  "{m} bro is cooking and the kitchen is on fire 👨‍🍳🔥",
  "{m} that was surgical precision 🔪✨",
  "{m} you studied or you cheated? Both are legendary 🕵️📚",
  "{m} GG EZ 😎🎧",
  "{m} headshot! The question never saw it coming 🎯💀",
  "{m} your brain has no lag 📶🧠",
  "{m} certified Wikipedia with legs 📖🚶",
  "{m} the answer key is scared of you 🔑😨",
  "{m} even the cadaver in anatomy class applauded 💀👏",
  "{m} this is not luck, this is lore 📜🔥",
  "{m} chef's kiss 🤌✨",
  "{m} you didn't read the question, you read minds 🔮",
  "{m} Dr. House would respect this diagnosis 🏥🧠",
  "{m} the exam is shaking in its boots 🥾📚",
  "{m} critical hit! 💥 x3",
  "{m} bro woke up and chose domination 😈",
  "{m} Dr. {m} is in the building 🩺🔥",
  "{m} straight from the exam hall to the hall of fame 🏛",
  "{m} somebody stop him 😭",
  "{m} absolute cinema 🎬🔥",
  // Bleach
  "{m} Getsuga Tenshou on that question 🌙💥",
  "{m} Shunpo to the next one 💨",
  "{m} Aizen planned this too perfectly 😏🦋",
  "{m} Zaraki is grinning, and that's never a good sign for the exam 😁🩸",
  "{m} Bankai!!! 🌸💥",
  "{m} Mayuri wants to study your brain for science 🧪🧠",
];

const HUGE = [
  // عامة
  "{m} {s} in a row!! The question bank is on its knees 🙇📚",
  "{m} {s} straight, call the dean, we need a statue 🗿🏛",
  "{m} {s} STREAK, the exam committee is panicking 🚨😰",
  "{m} {s} without mistakes, even the AI is nervous 🤖😳",
  "{m} {s} in a row, the skeleton in the lab is impressed 🦴👏",
  "{m} {s} correct, the leaderboard is begging you to slow down 📊🥺",
  "{m} {s} in a row, bro unlocked the secret ending 🔓🎬",
  "{m} {s} straight, the final boss is asking for mercy 🐉🏳️",
  "{m} {s} in a row! Time to touch some grass, genius 🌱😂",
  "{m} {s} correct, someone put this man on a poster 🖼🔥",
  "{m} {s} STREAK, the Ministry of Health wants to hire you 🏥💼",
  "{m} {s} in a row, the whole group is watching in silence 🤫👀",
  // Bleach
  "{m} {s} STREAK?! Yamamoto is shaking 🔥👴",
  "{m} {s} straight, call the Central 46 🚨",
  "{m} {s} in a row, even Aizen didn't plan this 🦋🔥",
  "{m} {s} correct, this is Soul King energy 👑⚡",
  "{m} {s} straight, Zaraki removed his eyepatch just to see this 👁🩸",
];

const MEGA = [
  "{m} {s} IN A ROW?!?! Someone check if he's human or a medical encyclopedia 📖🤖",
  "{m} {s} STRAIGHT!!! Legend of the Leaderboard, written in gold 🏆✨",
  "{m} {s} in a row, the question bank has officially surrendered 🏳️📚",
  "{m} {s} STRAIGHT. Not a streak, a natural disaster 🌪🌋",
  "{m} {s} without a miss!!! They will name a syndrome after you 🩺🧬",
  "{m} {s} correct, game over: you win the exam, the semester and the year 🎮👑",
  // Bleach
  "{m} {s} IN A ROW?!?! A new Royal Guard has appeared 👑🌌",
  "{m} {s} straight!!! Hogyoku, Bankai, Vollständig, nothing can stop you 💎🌸🏹",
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