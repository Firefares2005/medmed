// agent.js — وكيل عام لبوت تلجرام (Cloudflare Worker)
const MAX_TOTAL_STEPS = 30;
const OBS_MAX = 3500;
const HIST_FULL = 6;
const STATE_TTL = 60 * 60 * 6;
const BROWSER_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";

// كلفة كل أداة بعدد الطلبات الخارجية (لعدم تجاوز حد Cloudflare)
const COST = { web_search: 1, fetch_page: 1, browse_js: 2, read_source: 2, calculate: 0, send_message: 1, write_file: 1, write_pdf: 1, remember: 0 };
const ICON = {
  web_search: "🔎", fetch_page: "📄", browse_js: "🌐", read_source: "📚", calculate: "🧮",
  send_message: "💬", write_file: "📝", write_pdf: "📕", remember: "🧠",
};

const AGENT_SYSTEM = `You are an autonomous task-execution agent running inside a Telegram bot. You carry out the user's task exactly and completely.
Work in steps. Each step you output ONE JSON object {"thought":"short reasoning","tool":"name","args":{...}} and nothing else. Then you receive the tool result and continue.
Principles:
- Follow every requirement of the task literally (counts, formats, languages, files, length). The checklist is the definition of done.
- Never invent facts, numbers, URLs or quotes. Anything about the real world that may have changed must come from web_search / fetch_page, and you cite the URLs you used in the final answer.
- If a tool fails, change the query/URL/approach instead of repeating the same call.
- Be efficient: steps are limited. Never repeat an identical call.
- Final answer: plain text, no Markdown (no ** and no #), dashes for lists, in the language of the user's task. Files you created are already delivered to the user; just mention them.
- Medical content: be precise; if unsure about a dose or threshold, say so.`;

const TOOLS_DOC = `TOOLS (exactly one per step):
- web_search {"query":"..."} -> top results (title, url, snippet)
- fetch_page {"url":"https://...","offset":0} -> readable text of a page, 6000 chars per call (use offset to continue)
- browse_js {"url":"https://...","offset":0} -> same but renders JavaScript (slow; only if fetch_page returns too little)
- read_source {"offset":0,"find":"optional keyword"} -> text of the PDF or message the user attached to the task
- calculate {"expression":"2*(3+4)^2/7"} -> exact math (+ - * / % ^, sqrt sin cos tan ln log exp abs round floor ceil min max pow, pi, e)
- send_message {"text":"..."} -> send an intermediate message to the user (plain text)
- write_file {"filename":"name.md|txt|csv|json|html|py|js|sql","content":"..."} -> create a file and send it to the user
- write_pdf {"title":"...","content":"# Title\\n## Section\\n- bullet"} -> build a formatted PDF (Latin script only) and send it
- remember {"note":"..."} -> keep a fact you must not forget
- finish {"answer":"..."} -> final answer, ONLY when every checklist item is done`;

// ---------- أدوات مساعدة ----------
const trunc = (s, n) => {
  s = String(s ?? "").trim();
  return s.length <= n ? s : s.slice(0, n - 1) + "…";
};
const keyOf = (env, chatId) => `ag:${chatId}:${env.THREAD || 0}`;
const plainify = (t) => String(t || "").replace(/\*\*/g, "").replace(/^#{1,6}\s+/gm, "");
const safeName = (n) => String(n || "").replace(/[^\w.\-]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 60) || "file";

function isAllowed(env, uid) {
  const list = String(env.AGENT_USERS || "").split(",").map((x) => x.trim()).filter(Boolean);
  return !list.length || list.includes(String(uid));
}

function htmlToText(h) {
  return String(h)
    .replace(/<(script|style|noscript|svg|nav|footer|header)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<br\s*\/?>|<\/(p|div|li|h[1-6]|tr)>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/[ \t]+/g, " ").replace(/\n\s*\n+/g, "\n\n").trim();
}

// حاسبة آمنة (Workers تمنع eval و new Function، لذلك محلل يدوي)
export function _calc(src) {
  const t = String(src).replace(/\s+/g, "").replace(/\*\*/g, "^").toLowerCase();
  let i = 0;
  const F = {
    sqrt: Math.sqrt, sin: Math.sin, cos: Math.cos, tan: Math.tan, ln: Math.log, log: Math.log10,
    exp: Math.exp, abs: Math.abs, round: Math.round, floor: Math.floor, ceil: Math.ceil,
    min: Math.min, max: Math.max, pow: Math.pow,
  };
  const peek = () => t[i];
  const expect = (c) => { if (t[i] !== c) throw new Error(`expected ${c} at ${i}`); i++; };
  function expr() {
    let v = term();
    while (peek() === "+" || peek() === "-") { const o = t[i++]; const r = term(); v = o === "+" ? v + r : v - r; }
    return v;
  }
  function term() {
    let v = pow();
    while (peek() && "*/%".includes(peek())) {
      const o = t[i++]; const r = pow();
      v = o === "*" ? v * r : o === "/" ? v / r : v % r;
    }
    return v;
  }
  function pow() {
    const b = unary();
    if (peek() === "^") { i++; return Math.pow(b, pow()); }
    return b;
  }
  function unary() {
    if (peek() === "-") { i++; return -unary(); }
    if (peek() === "+") { i++; return unary(); }
    return atom();
  }
  function atom() {
    if (peek() === "(") { i++; const v = expr(); expect(")"); return v; }
    const m = t.slice(i).match(/^(\d+\.?\d*(e[+-]?\d+)?|\.\d+)/);
    if (m) { i += m[0].length; return parseFloat(m[0]); }
    const f = t.slice(i).match(/^[a-z]+/);
    if (f) {
      i += f[0].length;
      const name = f[0];
      if (name === "pi") return Math.PI;
      if (name === "e") return Math.E;
      if (peek() !== "(") throw new Error("unknown symbol " + name);
      i++;
      const args = [expr()];
      while (peek() === ",") { i++; args.push(expr()); }
      expect(")");
      if (!F[name]) throw new Error("unknown function " + name);
      return F[name](...args);
    }
    throw new Error("bad expression at " + i);
  }
  const v = expr();
  if (i < t.length) throw new Error("unexpected " + t[i]);
  return v;
}

// ---------- أدوات الوكيل ----------
function ddgUrl(h) {
  h = h.replace(/&amp;/g, "&");
  const m = h.match(/uddg=([^&]+)/);
  return m ? decodeURIComponent(m[1]) : h.startsWith("//") ? "https:" + h : h;
}

async function webSearch(env, deps, q) {
  if (env.TAVILY_KEY) {
    const r = await deps.fetchT(
      "https://api.tavily.com/search",
      {
        method: "POST",
        headers: { "content-type": "application/json", authorization: `Bearer ${env.TAVILY_KEY}` },
        body: JSON.stringify({ query: q, max_results: 6 }),
      },
      12000
    );
    if (!r.ok) throw new Error("Tavily " + r.status);
    const j = await r.json();
    const out = (j.results || []).map((x, i) => `${i + 1}. ${x.title}\n${x.url}\n${trunc(x.content, 300)}`).join("\n\n");
    return out || "no results";
  }
  const r = await deps.fetchT(
    "https://html.duckduckgo.com/html/?q=" + encodeURIComponent(q),
    { headers: { "user-agent": BROWSER_UA, "accept-language": "en,fr;q=0.8,ar;q=0.6" } },
    12000
  );
  if (!r.ok) throw new Error("DuckDuckGo " + r.status);
  const html = await r.text();
  const out = [];
  const re = /<a[^>]*class="result__a"[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>[\s\S]*?class="result__snippet"[^>]*>([\s\S]*?)<\/(?:a|td)>/g;
  let m;
  while ((m = re.exec(html)) && out.length < 6) {
    out.push(`${out.length + 1}. ${htmlToText(m[2])}\n${ddgUrl(m[1])}\n${trunc(htmlToText(m[3]), 300)}`);
  }
  if (!out.length) return "no results (the search engine may be blocking; set the TAVILY_KEY secret for reliable search)";
  return out.join("\n\n");
}

async function fetchPage(deps, a) {
  const url = String(a.url || "");
  if (!/^https?:\/\//i.test(url)) throw new Error("a valid http(s) url is required");
  const r = await deps.fetchT(
    url,
    { headers: { "user-agent": BROWSER_UA, accept: "text/html,application/json,text/plain,*/*" }, redirect: "follow" },
    12000
  );
  if (!r.ok) throw new Error("HTTP " + r.status);
  const ct = r.headers.get("content-type") || "";
  if (/pdf|image|video|zip|octet/i.test(ct)) throw new Error("unsupported content type: " + ct);
  const body = await r.text();
  const text = /html/i.test(ct) ? htmlToText(body) : body;
  const off = Number(a.offset) || 0;
  return `[chars ${off}-${Math.min(off + 6000, text.length)} of ${text.length}]\n${text.slice(off, off + 6000)}`;
}

async function readSource(env, deps, s, a) {
  let full = s.srcText || "";
  if (s.srcDoc) full = await deps.getPdfFull(env, s.srcDoc);
  if (!full) return "no attached source in this task";
  const find = String(a.find || "").trim().toLowerCase();
  if (find) {
    const low = full.toLowerCase();
    const wins = [];
    let from = 0;
    while (wins.length < 4) {
      const k = low.indexOf(find, from);
      if (k < 0) break;
      wins.push(full.slice(Math.max(0, k - 500), k + 900));
      from = k + 900;
    }
    return wins.length ? wins.map((w, i) => `--- match ${i + 1} ---\n${w}`).join("\n") : `"${find}" not found in the source (length ${full.length})`;
  }
  const off = Number(a.offset) || 0;
  return `[chars ${off}-${Math.min(off + 6000, full.length)} of ${full.length}]\n${full.slice(off, off + 6000)}`;
}

async function sendFile(env, chatId, bytes, filename, mime, caption, replyTo) {
  const fd = new FormData();
  fd.append("chat_id", String(chatId));
  if (env.THREAD) fd.append("message_thread_id", String(env.THREAD));
  if (replyTo) fd.append("reply_parameters", JSON.stringify({ message_id: replyTo }));
  fd.append("document", new Blob([bytes], { type: mime }), filename);
  if (caption) fd.append("caption", caption);
  const res = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendDocument`, { method: "POST", body: fd });
  const j = await res.json();
  if (!j.ok) throw new Error(j.description || "sendDocument failed");
}

async function execTool(env, deps, s, chatId, act) {
  const a = act.args || {};
  switch (act.tool) {
    case "web_search": {
      const q = String(a.query || "").trim();
      if (!q) throw new Error("query required");
      return await webSearch(env, deps, q);
    }
    case "fetch_page":
      return await fetchPage(deps, a);
    case "browse_js": {
      const url = String(a.url || "");
      if (!/^https?:\/\//i.test(url)) throw new Error("a valid http(s) url is required");
      const { text } = await Promise.race([
        deps.readPage(env, url),
        new Promise((_, rej) => setTimeout(() => rej(new Error("browser timeout")), 28000)),
      ]);
      const off = Number(a.offset) || 0;
      return `[chars ${off}-${Math.min(off + 6000, text.length)} of ${text.length}]\n${text.slice(off, off + 6000)}`;
    }
    case "read_source":
      return await readSource(env, deps, s, a);
    case "calculate": {
      const v = _calc(a.expression);
      if (!Number.isFinite(v)) throw new Error("result is not a finite number");
      return String(+v.toPrecision(12));
    }
    case "send_message": {
      const text = plainify(a.text);
      if (!text) throw new Error("text required");
      for (const part of deps.splitMessage(text)) await deps.tg(env, "sendMessage", { chat_id: chatId, text: part });
      return "message sent";
    }
    case "write_file": {
      const content = String(a.content ?? "");
      if (!content) throw new Error("content required");
      let name = safeName(a.filename || "file.txt");
      if (!/\.(md|txt|csv|json|html|xml|py|js|ts|sql|yaml|yml|tex)$/i.test(name)) name += ".txt";
      const bytes = new TextEncoder().encode(content);
      await sendFile(env, chatId, bytes, name, "text/plain", "", s.replyTo);
      s.files.push(`${name} (${content.length} chars) starts: ${trunc(content, 400)}`);
      return `file sent: ${name}`;
    }
    case "write_pdf": {
      const content = String(a.content ?? "");
      if (content.length < 30) throw new Error("content too short");
      const title = String(a.title || "Document");
      if ((content.match(/[\u0600-\u06ff]/g) || []).length > 40) {
        const name = safeName(title) + ".md";
        await sendFile(env, chatId, new TextEncoder().encode(content), name, "text/markdown", "", s.replyTo);
        s.files.push(`${name} (${content.length} chars) starts: ${trunc(content, 400)}`);
        return "Arabic cannot be rendered inside the PDF font, so it was sent as a .md file instead";
      }
      const bytes = await deps.buildExplainPdf(content, title, "Rapport");
      const name = safeName(title) + ".pdf";
      await sendFile(env, chatId, bytes, name, "application/pdf", "", s.replyTo);
      s.files.push(`${name} PDF (${content.length} chars) starts: ${trunc(content, 400)}`);
      return `PDF sent: ${name}`;
    }
    case "remember":
      s.notes = [...s.notes, trunc(a.note, 300)].slice(-15);
      return "noted";
    default:
      throw new Error("unknown tool: " + act.tool);
  }
}

// ---------- التخطيط والتدقيق ----------
async function makeAgentPlan(env, deps, task, srcDesc) {
  const prompt = `Task from the user: ${task}
Attached source: ${srcDesc}

Reply ONLY with JSON:
{"goal":"one sentence","language":"ar or fr or en (language of the user's task)","checklist":["3 to 8 concrete, verifiable requirements taken from the task: exact counts, level, format, language, files to deliver, topics to cover"]}
Do not add requirements the user did not ask for.`;
  try {
    const out = await deps.askGroq(env, "You turn a task into a precise definition of done.", prompt, 900, true, 15000);
    const p = deps.parseJson(out) || {};
    const cl = Array.isArray(p.checklist) ? p.checklist.map((x) => trunc(x, 200)).filter(Boolean).slice(0, 8) : [];
    return { goal: String(p.goal || task), lang: String(p.language || "ar"), checklist: cl.length ? cl : [trunc(task, 200)] };
  } catch {
    return { goal: task, lang: "ar", checklist: [trunc(task, 200)] };
  }
}

async function verify(env, deps, s, answer) {
  const counts = {};
  for (const x of s.steps) counts[x.tool] = (counts[x.tool] || 0) + 1;
  const prompt = `You are a strict QA reviewer.
TASK: ${s.task}
CHECKLIST:
${s.checklist.map((x, i) => `${i + 1}. ${x}`).join("\n")}
TOOLS USED (counts): ${JSON.stringify(counts)}
FILES SENT TO THE USER: ${s.files.length ? "\n" + s.files.join("\n") : "none"}
FINAL ANSWER DRAFT:
${trunc(answer, 3000)}

Decide whether every checklist item is satisfied by the actions and the draft. Count-based items (e.g. "5 questions") must be verifiable in the draft or the files. Only flag items that are clearly missing or wrong.
Reply ONLY with JSON: {"ok":true or false,"missing":["..."]}`;
  try {
    const out = await deps.askGroq(env, "You are a strict but fair reviewer.", prompt, 600, true, 15000);
    return deps.parseJson(out);
  } catch {
    return null;
  }
}

function stepPrompt(s) {
  const hist = s.steps
    .map((x, i) => {
      const full = i >= s.steps.length - HIST_FULL;
      return `#${i + 1} ${x.tool} ${trunc(JSON.stringify(x.args), 200)}\n=> ${trunc(x.obs, full ? OBS_MAX : 250)}`;
    })
    .join("\n\n");
  return `TODAY: ${new Date().toISOString().slice(0, 10)}
USER TASK: ${s.task}
GOAL: ${s.goal}
CHECKLIST (definition of done):
${s.checklist.map((x, i) => `${i + 1}. ${x}`).join("\n")}
ATTACHED SOURCE: ${s.srcDoc ? "a PDF (use read_source)" : s.srcText ? "a text message (use read_source)" : "none"}
NOTES: ${s.notes.join(" | ") || "(none)"}
FILES ALREADY SENT: ${s.files.length ? s.files.map((f) => f.split(" starts:")[0]).join(", ") : "none"}

${TOOLS_DOC}

HISTORY (${s.steps.length} steps so far, step ${s.n + 1} of at most ${MAX_TOTAL_STEPS}):
${hist || "(none yet)"}

Output the next step as ONE JSON object: {"thought":"...","tool":"...","args":{...}}`;
}

// ---------- الحلقة الرئيسية ----------
async function deliver(env, deps, chatId, s, text, waitId, note = "") {
  if (waitId) await deps.tg(env, "deleteMessage", { chat_id: chatId, message_id: waitId }).catch(() => {});
  const body = plainify(text) + (note ? `\n\n${note}` : "");
  const parts = deps.splitMessage(body);
  for (let i = 0; i < parts.length; i++) {
    await deps.tg(env, "sendMessage", {
      chat_id: chatId,
      text: parts[i],
      ...(i === 0 && s.replyTo ? { reply_parameters: { message_id: s.replyTo } } : {}),
    });
  }
}

async function forceFinish(env, deps, s, chatId, waitId, why) {
  let answer = "";
  try {
    const hist = s.steps.slice(-10).map((x) => `${x.tool}: ${trunc(x.obs, 600)}`).join("\n");
    answer = await deps.askGroq(
      env,
      AGENT_SYSTEM,
      `The agent must stop now (${why}). Write the best possible final answer to the task using ONLY what was collected. Be honest about anything not completed. Plain text, no Markdown, same language as the task.\nTASK: ${s.task}\nCHECKLIST:\n${s.checklist.join("\n")}\nCOLLECTED:\n${hist}\nNOTES: ${s.notes.join(" | ")}`,
      2500,
      false,
      25000
    );
  } catch {
    answer = "تعذر إكمال المهمة بالكامل. ما تم إنجازه:\n" + (s.files.length ? s.files.map((f) => "- " + f.split(" starts:")[0]).join("\n") : "لا شيء");
  }
  await deliver(env, deps, chatId, s, answer, waitId, `⚠️ توقف الوكيل قبل التأكد من كل الشروط (${why}). راجع النتيجة.`);
}

async function runLoop(env, deps, key, s, chatId, waitId) {
  const t0 = Date.now();
  const deadline = Number(env.AGENT_DEADLINE_MS) || 45000;
  const B = { left: Number(env.AGENT_BUDGET) || 45 };
  const tgm = (m, b) => {
    B.left--;
    return deps.tg(env, m, b);
  };
  const status = (t) =>
    waitId && B.left > 12
      ? tgm("editMessageText", { chat_id: chatId, message_id: waitId, text: trunc(t, 300) }).catch(() => {})
      : null;
  const save = async () => {
    try {
      await env.CASES.put(key, JSON.stringify(s), { expirationTtl: STATE_TTL });
    } catch {}
  };

  let bad = 0;
  while (true) {
    if (s.n >= MAX_TOTAL_STEPS) {
      await forceFinish(env, deps, s, chatId, waitId, "بلغ الحد الأقصى للخطوات");
      await env.CASES.delete(key).catch(() => {});
      return;
    }
    if (Date.now() - t0 > deadline || B.left < 8) {
      await save();
      if (waitId) await deps.tg(env, "deleteMessage", { chat_id: chatId, message_id: waitId }).catch(() => {});
      await deps.tg(env, "sendMessage", {
        chat_id: chatId,
        text: `⏸ توقفت مؤقتاً بسبب حدود الوقت/الطلبات. أنجزت ${s.steps.length} خطوة. اضغط للمتابعة من حيث توقفت.`,
        reply_markup: { inline_keyboard: [[{ text: "▶️ تابع", callback_data: "agc:go" }]] },
      });
      return;
    }

    s.n++;
    let act = null;
    try {
      B.left--;
      const out = await deps.askGroq(env, AGENT_SYSTEM, stepPrompt(s), 6000, true, 25000, { temperature: 0.3, effort: "medium" });
      act = deps.parseJson(out);
    } catch (e) {
      s.steps.push({ tool: "(llm error)", args: {}, obs: trunc(e.message, 200) });
      if (++bad >= 3) {
        await forceFinish(env, deps, s, chatId, waitId, "أخطاء متكررة من الموديل");
        await env.CASES.delete(key).catch(() => {});
        return;
      }
      continue;
    }
    if (!act?.tool) {
      s.steps.push({ tool: "(invalid)", args: {}, obs: "Your output was not valid JSON with a tool field. Output exactly one JSON object." });
      if (++bad >= 3) {
        await forceFinish(env, deps, s, chatId, waitId, "ردود غير صالحة من الموديل");
        await env.CASES.delete(key).catch(() => {});
        return;
      }
      continue;
    }
    bad = 0;

    if (act.tool === "finish") {
      const answer = String(act.args?.answer ?? act.answer ?? "").trim();
      if (!answer) {
        s.steps.push({ tool: "finish", args: {}, obs: "REJECTED: empty answer." });
        continue;
      }
      if (s.verifies < 2 && B.left > 10) {
        s.verifies++;
        B.left--;
        await status("🧐 أدقّق النتيجة مقابل الشروط...");
        const v = await verify(env, deps, s, answer);
        if (v && v.ok === false && Array.isArray(v.missing) && v.missing.length) {
          s.steps.push({
            tool: "finish",
            args: {},
            obs: "REJECTED by the reviewer. Missing or wrong: " + v.missing.map((x) => trunc(x, 160)).join(" | ") + ". Fix it, then finish again.",
          });
          continue;
        }
      }
      await deliver(env, deps, chatId, s, answer, waitId);
      await env.CASES.delete(key).catch(() => {});
      return;
    }

    await status(`${ICON[act.tool] || "⚙️"} خطوة ${s.n}: ${act.tool}${act.thought ? " — " + trunc(act.thought, 120) : ""}`);
    B.left -= COST[act.tool] ?? 1;
    let obs;
    try {
      obs = await execTool(env, deps, s, chatId, act);
    } catch (e) {
      obs = "ERROR: " + trunc(e.message, 300);
    }
    s.steps.push({ tool: act.tool, args: act.args || {}, obs: trunc(obs, 6000) });
    if (s.n % 3 === 0 && B.left > 10) {
      B.left--;
      await save();
    }
  }
}

// ---------- نقاط الدخول ----------
const USAGE =
  "🤖 الوكيل العام\n\n" +
  "/agent <المهمة> ← أعطه أي مهمة وينفذها بخطوات\n" +
  "رداً على PDF أو رسالة: يستخدمها كمصدر للمهمة\n" +
  "/agent stop ← إلغاء المهمة الجارية\n\n" +
  "أمثلة:\n" +
  "/agent ابحث عن آخر توصيات علاج الربو وأعطني ملخصاً بالفرنسية مع المصادر\n" +
  "/agent (رداً على PDF) اصنع لي ملف مراجعة من 10 نقاط مع جدول csv للمصطلحات\n" +
  "/agent قارن بين Cloudflare Workers و AWS Lambda في ملف md";

export async function agentCommand(env, deps, msg, args, reply) {
  const chatId = msg.chat.id;
  const key = keyOf(env, chatId);
  if (!isAllowed(env, msg.from?.id)) return void (await reply("⛔ هذا الأمر غير متاح لك."));

  const task = args.trim();
  if (/^(stop|end|إنهاء|انهاء)$/i.test(task)) {
    await env.CASES.delete(key).catch(() => {});
    return void (await reply("🛑 أُلغيت المهمة."));
  }
  if (!task) return void (await reply(USAGE));

  const wait = await reply("🤖 أخطط للمهمة...");
  const waitId = wait?.result?.message_id;
  const fail = async (e) => {
    const err = `❌ خطأ: ${trunc(e.message, 300)}`;
    if (waitId) await deps.tg(env, "editMessageText", { chat_id: chatId, message_id: waitId, text: err }).catch(() => {});
    else await reply(err);
  };

  try {
    const s = {
      task: trunc(task, 2000), goal: "", lang: "ar", checklist: [], steps: [], notes: [], files: [],
      n: 0, verifies: 0, srcDoc: null, srcText: "", replyTo: msg.message_id,
    };
    const rt = msg.reply_to_message;
    let srcDesc = "none";
    if (rt?.document) {
      const d = rt.document;
      const ok = d.mime_type === "application/pdf" || d.file_name?.toLowerCase().endsWith(".pdf");
      if (!ok) throw new Error("الملف المرفق ليس PDF");
      await deps.getPdfFull(env, d); // يتحقق من قراءته ويخزنه
      s.srcDoc = { file_id: d.file_id, file_unique_id: d.file_unique_id };
      srcDesc = `PDF "${d.file_name || ""}"`;
    } else if (rt?.text || rt?.caption) {
      s.srcText = (rt.text || rt.caption).slice(0, 20000);
      srcDesc = `text message (${s.srcText.length} chars)`;
    }

    const plan = await makeAgentPlan(env, deps, task, srcDesc);
    s.goal = plan.goal;
    s.lang = plan.lang;
    s.checklist = plan.checklist;

    await deps.tg(env, "editMessageText", {
      chat_id: chatId,
      message_id: waitId,
      text: "📋 الشروط التي سأنفذها:\n" + s.checklist.map((x, i) => `${i + 1}. ${x}`).join("\n"),
    }).catch(() => {});
    const wait2 = await reply("⚙️ أبدأ التنفيذ...");
    await runLoop(env, deps, key, s, chatId, wait2?.result?.message_id);
  } catch (e) {
    await fail(e);
  }
}

export async function agentCallback(env, deps, cb) {
  const chatId = cb.message?.chat?.id;
  if (!chatId) return;
  if (!isAllowed(env, cb.from?.id)) {
    return void (await deps.tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "غير مسموح" }));
  }
  const key = keyOf(env, chatId);
  const raw = await env.CASES.get(key);
  if (!raw) {
    return void (await deps.tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "انتهت صلاحية المهمة" }));
  }
  await deps.tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "▶️ أكمل..." });
  await deps.tg(env, "editMessageReplyMarkup", {
    chat_id: chatId,
    message_id: cb.message.message_id,
    reply_markup: { inline_keyboard: [] },
  }).catch(() => {});

  const s = JSON.parse(raw);
  const wait = await deps.tg(env, "sendMessage", { chat_id: chatId, text: "⚙️ أكمل المهمة..." });
  try {
    await runLoop(env, deps, key, s, chatId, wait?.result?.message_id);
  } catch (e) {
    await deps.tg(env, "sendMessage", { chat_id: chatId, text: `❌ خطأ: ${trunc(e.message, 300)}` }).catch(() => {});
  }
}