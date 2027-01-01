/* thinking.js : وحدة التفكير المنظم وتنسيق المهارات والموصلات واختيار الموديل والجهد */

export const AI_MODELS = {
  shiro: {
    id: "shiro",
    name: "Shiro",
    tag: "Fast",
    provider: "groq",
    model: "llama-3.1-8b-instant",
    desc: { ar: "الأسرع للإجابات السريعة", fr: "Le plus rapide", en: "Fastest for quick answers" },
  },
  nephron: {
    id: "nephron",
    name: "Nephron",
    tag: "GPT-OSS 120B",
    provider: "groq",
    model: "openai/gpt-oss-120b",
    desc: { ar: "متوازن وعالي الكفاءة للمهام اليومية والطبية", fr: "Équilibré (GPT-OSS 120B)", en: "Most efficient for everyday & medical tasks" },
  },
  cortex: {
    id: "cortex",
    name: "Cortex",
    tag: "Ultra 550B",
    provider: "openrouter",
    model: "nvidia/nemotron-3-ultra-550b-a55b:free",
    desc: { ar: "الأقوى للتفكير العميق والمهام المعقدة (OpenRouter)", fr: "Ultra 550B (OpenRouter)", en: "For your toughest challenges (Nemotron Ultra 550B)" },
  },
};

export const EFFORT_LEVELS = new Set(["low", "medium", "high"]);

/**
 * تشغيل التفكير المنظم:
 * 1) تحليل نية المستخدم وتحديد هل يحتاج إلى Connector (مثل بنوك الأسئلة) أو Skill محددة.
 * 2) بناء خطة تفكير منظمة حسب مستوى الجهد (low / medium / high).
 * 3) تنفيذ الطلب على الموديل المختار (Shiro / Nephron / Cortex).
 */
export async function thinkAndRespond({
  env,
  text,
  srcText = "",
  modelId = "nephron",
  effort = "medium",
  connector = null,
  skills = [],
  callGroq,
  callOpenRouter,
  runQBank,
}) {
  const m = AI_MODELS[modelId] || AI_MODELS.nephron;
  const eff = EFFORT_LEVELS.has(effort) ? effort : "medium";
  const thinkingSteps = [];

  // 1) مرحلة التخطيط والتوجيه (Orchestration)
  let route = connector === "qbank" ? "qbank" : "chat";
  let matchedSkill = null;

  const skillSummary = (skills || [])
    .slice(0, 25)
    .map((s) => `- /${s.name}: ${s.descr || ""}`)
    .join("\n");

  if (route !== "qbank") {
    const slashMatch = /^\/([a-z0-9-]{2,30})(?:\s+([\s\S]*))?$/i.exec(text);
    if (slashMatch) {
      const sName = slashMatch[1].toLowerCase();
      matchedSkill = (skills || []).find((s) => s.name.toLowerCase() === sName) || null;
      if (matchedSkill) {
        thinkingSteps.push(`تم اختيار المهارة: /${matchedSkill.name}`);
      }
    } else if (eff !== "low") {
      // تفكير ذكي لاكتشاف الحاجة التلقائية لموصل بنوك الأسئلة أو مهارة معينة
      try {
        const planRaw = await callGroq({
          model: "llama-3.1-8b-instant",
          messages: [
            {
              role: "system",
              content: `You are an orchestration planner for sinusale AI.
Available Connectors:
- qbank: Question bank & QCM exam sessions (use ONLY when the user explicitly asks for QCM/exam questions or a quiz session from the bank).
Available Skills:
${skillSummary}

Analyze the user message and return ONLY JSON:
{"route":"chat"|"qbank","skill":"skill-name-or-empty","plan":["step 1 in user language","step 2 in user language"]}`,
            },
            { role: "user", content: text.slice(0, 1200) },
          ],
          maxTokens: 280,
          json: true,
          timeoutMs: 9000,
        });
        const plan = JSON.parse(String(planRaw || "{}").replace(/^```json\s*|\s*```$/g, ""));
        if (plan.route === "qbank") route = "qbank";
        if (plan.skill) {
          matchedSkill = (skills || []).find((s) => s.name.toLowerCase() === String(plan.skill).toLowerCase()) || null;
        }
        if (Array.isArray(plan.plan)) {
          plan.plan.slice(0, 4).forEach((st) => thinkingSteps.push(String(st)));
        }
      } catch {
        thinkingSteps.push("تحليل الطلب وتحديد مسار التنفيذ المباشر");
      }
    }
  } else {
    thinkingSteps.push("الاتصال بموصل بنوك الأسئلة (sinusale QBank)");
  }

  // 2) تنفيذ موصل بنوك الأسئلة إذا طُلب
  if (route === "qbank" && typeof runQBank === "function") {
    thinkingSteps.push("البحث عن الأسئلة المطابقة وتجهيز جلسة التفاعل مع الشرح");
    const qbRes = await runQBank(text);
    return {
      model: m.name,
      effort: eff,
      thinking: thinkingSteps.join("\n"),
      qbank: qbRes,
    };
  }

  // 3) مرحلة التفكير العميق للأسئلة المعقدة (High Effort أو Cortex)
  if (eff === "high" && !matchedSkill) {
    try {
      const deepPlan = await callGroq({
        model: "openai/gpt-oss-120b",
        messages: [
          {
            role: "system",
            content: "فكّر بعمق وبشكل منظم في خطوات الحل أو البناء قبل كتابة الإجابة النهائية. اكتب 3 إلى 5 نقاط تفكير مركزة ومفيدة فقط بنفس لغة المستخدم.",
          },
          { role: "user", content: text.slice(0, 2000) },
        ],
        maxTokens: 420,
        timeoutMs: 14000,
      });
      if (deepPlan) thinkingSteps.push(String(deepPlan).trim());
    } catch {}
  }

  // 4) بناء موجه النظام النهائي وإرسال الطلب للموديل المختار
  const skillBlock = matchedSkill
    ? `\n\n[المهارة النشطة: /${matchedSkill.name}]\nاتبع هذه التعليمات بدقة:\n${matchedSkill.body}`
    : "";
  const planBlock = thinkingSteps.length
    ? `\n\n[خطة التفكير المعتمدة]:\n${thinkingSteps.map((s) => `- ${s}`).join("\n")}`
    : "";

  const sysPrompt =
    `أنت المساعد الذكي الاحترافي sinusale (الموديل: ${m.name}، مستوى الجهد: ${eff}).\n` +
    `أجب بدقة علمية وتنظيم ممتاز وبنفس لغة المستخدم.\n` +
    `إذا طلب المستخدم أداة تفاعلية أو رسم ECG أو مخططاً أو محاكاة أو صفحة HTML، اكتب مقدمة قصيرة ثم ضع كوداً كاملاً داخل كتلة \`\`\`html ... \`\`\` ليُعرض مباشرة في اللوحة الجانبية.` +
    skillBlock +
    planBlock;

  const userPayload = text + (srcText ? `\n\n[محتوى مرجعي مرفق]:\n${srcText.slice(0, 12000)}` : "");
  const messages = [
    { role: "system", content: sysPrompt },
    { role: "user", content: userPayload },
  ];

  let reply = "";
  if (m.provider === "openrouter") {
    reply = await callOpenRouter({
      model: env.OR_MODEL || m.model,
      messages,
      maxTokens: eff === "high" ? 6000 : 4000,
      timeoutMs: 55000,
    });
  } else {
    reply = await callGroq({
      model: m.model,
      messages,
      maxTokens: eff === "high" ? 5000 : 3500,
      timeoutMs: 35000,
      effort: m.id === "nephron" ? eff : undefined,
    });
  }

  return {
    model: m.name,
    effort: eff,
    thinking: thinkingSteps.join("\n"),
    text: String(reply || "").trim() || "…",
  };
}
