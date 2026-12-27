import { extractText, getDocumentProxy } from "unpdf";
import { PDFDocument, StandardFonts, rgb, degrees } from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";
import puppeteer from "@cloudflare/puppeteer";
import { unzipSync, strFromU8 } from "fflate";
import { agentCommand, agentCallback } from "./agent.js";
import CryptoJS from "crypto-js";
import { recordAnswer, pollRegister, onPollAnswer, doTop, doMe } from "./stats.js";
import { CHALLENGE_HTML } from "./challenge-page.js";
import { ICON } from "./icon-data.js";
import { userPhoto } from "./plugins-api.js";
import { MINDMAP_HTML } from "./mindmap-page.js";
import { SITE_HTML } from "./site-page.js";
import { PROFILE_HTML } from "./profile-page.js";
import { renderPluginShare } from "./plugin-share-page.js";
import { handleLab } from './lab-api.js';
import { handlePlugins } from './plugins-api.js';
import { handleQuizExtra } from './quiz-api.js';
import { handleWorkspace, handleWsUpload, handleWsFile } from './workspace-api.js';
import { handleResources } from './resources-api.js';
import { handleLibrary } from './library-api.js';
import { handleQUpload } from './qupload-api.js';
import { ecgAnswers } from './ecg-answers.js';

const MODEL = "openai/gpt-oss-120b";
const VISION_MODELS = [

  "qwen/qwen3.8-27b",
  "qwen/qwen3.6-27b",
];
// نماذج Gemini للرؤية (تُجرَّب بالترتيب). تحقق من الأسماء في AI Studio، ويمكن فرض اسم واحد بالمتغير GEMINI_MODEL
// نموذج Gemini لأمر /tlt فقط. يمكن تغييره بالمتغير GEMINI_MODEL دون تعديل الكود
const GEMINI_MODEL = "gemini-3.5-flash";
const MAX_CHARS = 12000;
const PDF_STORE_CHARS = 120000; // أقصى نص يُخزَّن من الملف لاختيار أجزاء عشوائية منه
const QUIZ_WINDOW = 7000; // حجم الجزء العشوائي المرسل لصناعة الأسئلة
const MAX_PDF_BYTES = 20 * 1024 * 1024;
const UA = "MedStudyBot/1.0 (telegram study bot)";
const MAX_CANDIDATES_PASS = 6;
const POOL = 3;
const ENOUGH_VALID = 2;
const PASS1_DEADLINE_MS = 14000;
const PASS2_DEADLINE_MS = 27000;
// حد الطلبات الخارجية لكل معالجة: 50 في الخطة المجانية. إن كان حسابك مدفوعاً ارفع الرقم إلى 150
const IMAGE_CALL_BUDGET = 36;
const VISION_MAX_BYTES = 3 * 1024 * 1024;
const OCR_MEDIA_MAX = 3; // أقصى عدد صور تُقرأ من داخل pptx/docx عندما يكون النص قليلاً

// ================== مالك البوت + حدود الاستعمال ==================
const BOT_OWNER_ID = 6360558930;
const isOwnerId = (id) => Number(id) === BOT_OWNER_ID;

// الحد الأقصى لعدد مرات استعمال كل أمر لكل شخص (مدى الحياة). null = بلا حد.
// المالك لا تنطبق عليه هذه الحدود إطلاقاً. عدّل الأرقام كما تشاء.
const LIMITS = {
  cours: 1,
  quiz: 13,
  qf: 3,
  explain: 3,
  session: 3,
  ask: 10,
  sos: 3,
  schema: 3,
  ecos: 3,
  thorax: 3,
  vs: 4,
  patient: 3,
  browse: 2,
  song: 3,
  agent: 2,
  notes: 3,
  stt: 10,
  asum: 5,
  table: 2,
  qbank: 10,      // جديد
  lessons: 10,    // جديد
  addlesson: 5,   // جديد
  observation: 1, // مرة يومياً (يُحتسب عند نجاح التوليد فقط)
  tlt: 1,
  ecg: 3,
  merge: 1,
  bigcase: 2, // حالة ضخمة مرة يومياً
  challenge: 2, // إنشاء تحديات يومياً (يُحتسب عند نجاح الإنشاء)
  mind: 5, // توليد/تفريع بالذكاء في محرر الخرائط يومياً (يُحتسب عند النجاح). فتح المحرر بلا حد
  lab: 18, // طلبات الذكاء في Lab يومياً
  sim: 6, // محاكاة ECOS يومياً
};

// ================== الاشتراك (DzWallet) ==================
const SUB_PRICE = 200; // دينار جزائري
const SUB_DAYS = 30;
const DZ_BASE = "https://dzwallet.app";
// ================== رصيد إضافي (قناة + دعوة) ==================
const CHANNEL = "@Eaglists";
const CHANNEL_URL = "https://t.me/Eaglists";
const CH_BONUS = 10;   // رصيد الاشتراك في القناة (مرة واحدة)
const REF_BONUS = 15;  // رصيد لكل صديق جديد يدخل بالرابط
const REF_MAX = 20;    // أقصى عدد دعوات تُحتسب لكل شخص
// الأوامر التي يصلح لها الرصيد الإضافي (مفاتيح LIMITS)
const BONUS_KEYS = new Set(["ask", "quiz", "explain", "vs", "qbank"]);
// ربط اسم الأمر بمفتاح الحد
const CMD_KEY = {
  "/cours": "cours", "/lecon": "cours",
  "/quiz": "quiz", "/quiz_cc": "quiz", "/quizcc": "quiz", "/quiz-cc": "quiz",
  "/qf": "qf", "/quizf": "qf",
  "/explain": "explain", "/session": "session", "/ask": "ask",
  "/sos": "sos", "/schema": "schema", "/ecos": "ecos",
  "/thorax": "thorax", "/telethorax": "thorax",
  "/vs": "vs", "/patient": "patient", "/browse": "browse", "/song": "song", "/agent": "agent",
  "/notes": "notes", "/note": "notes",
  "/transcribe": "stt", "/tr": "stt", "/stt": "stt",
  "/audiosum": "asum",
  "/table": "table", "/tbl": "table",
  "/lessons": "lessons", "/lesson": "lessons",
  "/addlesson": "addlesson",
  "/tlt": "tlt", "/rxt": "tlt",
  "/ecg": "ecg", "/ekg": "ecg",
  "/mergego": "merge", // داخلي: يُستعمل عند ضغط زر «ابدأ» فقط
  "/bigcase": "bigcase", "/gc": "bigcase",
};

// متى يُحتسب الاستعمال: src = يحتاج ملفاً/نصاً مردوداً عليه، args = يحتاج نصاً بعد الأمر
// (حتى لا تضيع الحصة عندما يخطئ المستخدم في طريقة الاستعمال)
const CMD_NEEDS = {
  quiz: "src", qf: "src", cours: "src", explain: "src", session: "src", sos: "src", schema: "src",
  ask: "src+args", vs: "args", browse: "args", song: "args", agent: "args",
  notes: "src",
  table: "src",
  stt: "src", asum: "src",
  addlesson: "args",   // لا يُحسب إن نسي كتابة اسم الدرس
  tlt: "src",
  bigcase: "src",
  // qbank و lessons غير مذكورين = يُحسبان في كل استعمال
};

const TOPICS = [
  "pneumonie nosocomiale", "embolie pulmonaire", "pneumothorax", "œdème aigu du poumon",
  "tuberculose pulmonaire", "fracture du col du fémur", "occlusion intestinale",
  "pneumopéritoine", "AVC ischémique", "hématome sous-dural", "appendicite",
  "lithiase urinaire", "cancer bronchique", "épanchement pleural", "fracture de Pouteau-Colles",
  "luxation de l'épaule", "ostéosarcome", "fracture du scaphoïde", "spondylodiscite",
  "hernie discale", "cholécystite aiguë", "pancréatite aiguë", "diverticulite",
  "dissection aortique", "sarcoïdose", "BPCO emphysème", "cirrhose hépatique", "SDRA",
];

// ---------- أدوات عامة ----------
function fetchT(url, opts = {}, ms = 8000) {
  return fetch(url, { ...opts, signal: AbortSignal.timeout(ms) });
}

// fetch مع عدّ الطلبات الخارجية (لعدم تجاوز حد Cloudflare)
function fetchB(B, url, opts = {}, ms = 8000) {
  if (B) {
    if (B.left <= 0) return Promise.reject(new Error("budget"));
    B.left--;
  }
  return fetchT(url, opts, ms);
}

// الدوال التي تُرسل رسائل جديدة وتحتاج رقم التوبيك (في المجموعات ذات Topics)
const THREAD_METHODS = new Set(["sendMessage", "sendPoll", "sendPhoto", "sendDocument"]);

// env.THREAD يُضبط لكل طلب على حدة (انظر fetch في آخر الملف)، فلا يختلط بين طلبين متزامنين
// طلبات القراءة تمر إلى تلجرام حتى من الموقع
const SINK_PASS = new Set(["getChatMember", "getMe", "getChat", "getFile"]);

async function tg(env, method, body) {
  if (env.SINK && !SINK_PASS.has(method)) return sinkTg(env, method, body);
  if (env.THREAD && THREAD_METHODS.has(method) && body.message_thread_id == null) {
    body = { ...body, message_thread_id: env.THREAD };
  }
  const res = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(15000),
  });
  return res.json();
}

// نسخة صامتة من tg: تمنع stats.js من إرسال رسائل الترقية والتهنئة
const tgQuiet = async () => ({ ok: true });

function trunc(s, n) {
  s = String(s ?? "").trim();
  return s.length <= n ? s : s.slice(0, n - 1) + "…";
}

function splitMessage(text, size = 4000) {
  const parts = [];
  let rest = text;
  while (rest.length > size) {
    let cut = rest.lastIndexOf("\n", size);
    if (cut < size * 0.5) cut = size;
    parts.push(rest.slice(0, cut));
    rest = rest.slice(cut).trimStart();
  }
  if (rest) parts.push(rest);
  return parts;
}

function parseJson(s) {
  try {
    const a = s.indexOf("{");
    const b = s.lastIndexOf("}");
    return JSON.parse(s.slice(a, b + 1));
  } catch {
    return null;
  }
}

// يحذف أي كتلة تفكير <think>...</think> قد تظهر في ردود Qwen
function stripThink(s) {
  return String(s ?? "").replace(/<think>[\s\S]*?<\/think>/gi, "").trim();
}

const pickOne = (a) => a[Math.floor(Math.random() * a.length)];
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const rndf = (a, b, d = 1) => (a + Math.random() * (b - a)).toFixed(d);

function shuffle(a) {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function hashStr(s) {
  s = String(s || "").slice(0, 500);
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

// ================== قراءة الملفات بكل الصيغ ==================
// المدعوم: PDF, Word (docx), PowerPoint (pptx), Excel (xlsx), نصوص (txt/md/csv/json/html), وصور (قراءة نصها ووصفها بالرؤية)
const IMG_EXT = /\.(jpe?g|png|webp|bmp|gif)$/i;

function detectKind(name, mime) {
  const n = String(name || "").toLowerCase();
  const m = String(mime || "").toLowerCase();
  if (m === "application/pdf" || n.endsWith(".pdf")) return "pdf";
  if (n.endsWith(".docx") || m.includes("wordprocessingml")) return "docx";
  if (n.endsWith(".pptx") || m.includes("presentationml.presentation")) return "pptx";
  if (n.endsWith(".xlsx") || m.includes("spreadsheetml.sheet")) return "xlsx";
  if (m.startsWith("image/") || IMG_EXT.test(n)) return "image";
  if (m.startsWith("text/") || /\.(txt|md|csv|tsv|json|log|html?)$/.test(n)) return "text";
  if (/\.(doc|ppt|xls|odt|odp|ods|rtf)$/.test(n)) return "legacy";
  return "unknown";
}

// يحوّل document أو photo من تلجرام إلى وصف موحّد
function normDoc(d) {
  const name = d.file_name || "";
  const mime = d.mime_type || "";
  return {
    file_id: d.file_id,
    file_unique_id: d.file_unique_id,
    name,
    mime,
    size: d.file_size || 0,
    kind: detectKind(name, mime),
  };
}

// الملف المرفق برسالة (مستند أو صورة عادية)، أو null
function fileOf(m) {
  if (!m) return null;
  if (m.document) return normDoc(m.document);
  if (Array.isArray(m.photo) && m.photo.length) {
    const p = m.photo[m.photo.length - 1]; // أكبر حجم
    return {
      file_id: p.file_id,
      file_unique_id: p.file_unique_id,
      name: "photo.jpg",
      mime: "image/jpeg",
      size: p.file_size || 0,
      kind: "image",
    };
  }
  return null;
}

// رسالة خطأ إن كان الملف غير مدعوم أو كبيراً، وإلا null
function fileProblem(f) {
  if (!f) return null;
  if (f.kind === "legacy") return "⚠️ هذه صيغة قديمة (doc/ppt/xls...). احفظها بصيغة docx أو pptx أو xlsx أو PDF ثم أعد إرسالها.";
  if (f.kind === "unknown") {
    return "⚠️ صيغة غير مدعومة. المدعوم: PDF، Word (docx)، PowerPoint (pptx)، Excel (xlsx)، نص (txt/md/csv)، والصور.";
  }
  if (f.size > MAX_PDF_BYTES) return "⚠️ الملف أكبر من 20MB.";
  return null;
}

function decodeXml(s) {
  return String(s)
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&amp;/g, "&");
}

// يفك الضغط ويُبقي فقط الملفات المطلوبة (وحماية من الملفات المنفوخة)
function unzipSel(buf, re) {
  return unzipSync(buf, { filter: (e) => re.test(e.name) && (e.originalSize || 0) < 40 * 1024 * 1024 });
}

const numOf = (n) => Number(String(n).match(/(\d+)\.xml$/)?.[1] || 0);
const byNum = (a, b) => numOf(a) - numOf(b);

// فقرات PowerPoint
function pptxXml(xml) {
  const out = [];
  for (const p of xml.match(/<a:p[ >][\s\S]*?<\/a:p>/g) || []) {
    const t = [...p.matchAll(/<a:t(?:\s[^>]*)?>([\s\S]*?)<\/a:t>/g)].map((m) => m[1]).join("");
    if (t.trim()) out.push(decodeXml(t).trim());
  }
  return out.join("\n");
}

// فقرات Word
function docxXml(xml) {
  const out = [];
  for (const p of xml.match(/<w:p[ >][\s\S]*?<\/w:p>/g) || []) {
    const t = p
      .replace(/<w:tab\s*\/>/g, "\t")
      .replace(/<w:br[^>]*\/>/g, "\n")
      .replace(/<w:cr\s*\/>/g, "\n");
    const s = [...t.matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>|(\t)|(\n)/g)]
      .map((m) => (m[1] !== undefined ? m[1] : m[2] || m[3] || ""))
      .join("");
    if (s.trim()) out.push(decodeXml(s).trim());
  }
  return out.join("\n");
}

// صور مضمّنة داخل pptx/docx (تُقرأ بالرؤية عندما يكون النص قليلاً، مثل شرائح كلها صور)
async function ocrMedia(env, files, max = OCR_MEDIA_MAX) {
  const imgs = Object.entries(files)
    .filter(([n, u8]) => /\/media\/[^/]+\.(jpe?g|png|webp)$/i.test(n) && u8.length >= 8000 && u8.length <= VISION_MAX_BYTES)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .slice(0, max);
  const outs = await Promise.all(
    imgs.map(async ([n, u8], i) => {
      try {
        return `[Image ${i + 1}]\n${await ocrImage(env, imgBlob(u8, n, ""))}`;
      } catch {
        return "";
      }
    })
  );
  return outs.filter(Boolean).join("\n\n");
}

async function pptxText(env, buf) {
  const files = unzipSel(buf, /^ppt\/(slides\/slide\d+\.xml|notesSlides\/notesSlide\d+\.xml|media\/[^/]+)$/);
  const names = Object.keys(files);
  const slides = names.filter((n) => /^ppt\/slides\/slide\d+\.xml$/.test(n)).sort(byNum);
  const notes = names.filter((n) => /^ppt\/notesSlides\/notesSlide\d+\.xml$/.test(n)).sort(byNum);

  let out = slides.map((n) => `[Slide ${numOf(n)}]\n${pptxXml(strFromU8(files[n]))}`).join("\n\n");
  const nt = notes
    .map((n) => pptxXml(strFromU8(files[n])).replace(/^\d+$/gm, "").replace(/\n{2,}/g, "\n").trim())
    .filter(Boolean);
  if (nt.length) out += `\n\n[Notes]\n${nt.map((x) => "- " + x).join("\n")}`;

  const plain = out.replace(/\[Slide \d+\]/g, "").trim();
  if (plain.length < 300) {
    const ocr = await ocrMedia(env, files);
    if (ocr) out += `\n\n${ocr}`;
  }
  return out;
}

async function docxText(env, buf) {
  const files = unzipSel(buf, /^word\/(document\.xml|media\/[^/]+)$/);
  const doc = files["word/document.xml"];
  let out = doc ? docxXml(strFromU8(doc)) : "";
  if (out.length < 300) {
    const ocr = await ocrMedia(env, files);
    if (ocr) out += `\n\n${ocr}`;
  }
  return out;
}

function xlsxText(buf) {
  const files = unzipSel(buf, /^xl\/(sharedStrings\.xml|worksheets\/sheet\d+\.xml)$/);
  const shared = [];
  const ss = files["xl/sharedStrings.xml"];
  if (ss) {
    for (const si of strFromU8(ss).match(/<si>[\s\S]*?<\/si>|<si\s[^>]*>[\s\S]*?<\/si>/g) || []) {
      shared.push(
        decodeXml([...si.matchAll(/<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/g)].map((m) => m[1]).join(""))
      );
    }
  }
  const sheets = Object.keys(files).filter((n) => /^xl\/worksheets\/sheet\d+\.xml$/.test(n)).sort(byNum);
  const out = [];
  for (const n of sheets) {
    const rows = [];
    for (const row of strFromU8(files[n]).match(/<row[ >][\s\S]*?<\/row>/g) || []) {
      const cells = [];
      for (const c of row.match(/<c\s[^>]*\/>|<c\s[^>]*>[\s\S]*?<\/c>/g) || []) {
        const t = c.match(/\bt="(\w+)"/)?.[1] || "";
        const v = c.match(/<v>([\s\S]*?)<\/v>/)?.[1];
        let val = "";
        if (t === "s" && v !== undefined) val = shared[Number(v)] ?? "";
        else if (t === "inlineStr") {
          val = decodeXml([...c.matchAll(/<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/g)].map((m) => m[1]).join(""));
        } else if (v !== undefined) val = decodeXml(v);
        if (String(val).trim()) cells.push(String(val).trim());
      }
      if (cells.length) rows.push(cells.join(" | "));
    }
    if (rows.length) out.push(`[Feuille ${numOf(n)}]\n${rows.join("\n")}`);
  }
  return out.join("\n\n");
}

// ---------- قراءة الصور (OCR + وصف) بالرؤية ----------
const OCR_PROMPT = `Transcribe ALL the text visible in this image exactly as written, in its original language (French, English or Arabic), keeping its structure: titles, bullet lists, numbered items, and tables (one row per line, cells separated by " | ").
If the image also contains a medical image, schema, graph, ECG or diagram, then after the text add a section starting with "[Image description]" that describes objectively what it shows, including any labels and arrows.
If the image has no text, give only the "[Image description]" section.
Never add anything that is not visible. Reply with plain text only, no commentary.`;

function imgBlob(u8, name, mime) {
  const n = String(name || "").toLowerCase();
  const t = String(mime || "").startsWith("image/")
    ? mime
    : /png$/.test(n)
    ? "image/png"
    : /webp$/.test(n)
    ? "image/webp"
    : /gif$/.test(n)
    ? "image/gif"
    : "image/jpeg";
  return new Blob([u8], { type: t });
}

async function ocrImage(env, blob) {
  if (blob.size > VISION_MAX_BYTES) {
    throw new Error("الصورة كبيرة (أكثر من 3MB). أرسلها كصورة عادية (مضغوطة) وليس كملف");
  }
    const dataUrl = await blobToDataUrl(blob);
  return await visionChat(env, { prompt: OCR_PROMPT, dataUrl, maxTokens: 3000, timeoutMs: 25000 });
}

// يستخرج النص حسب نوع الملف
async function readByKind(env, f, buf) {
  switch (f.kind) {
    case "pdf": {
      const pdf = await getDocumentProxy(buf);
      const { text } = await extractText(pdf, { mergePages: true });
      return String(text);
    }
    case "docx":
      return await docxText(env, buf);
    case "pptx":
      return await pptxText(env, buf);
    case "xlsx":
      return xlsxText(buf);
    case "image":
      return await ocrImage(env, imgBlob(buf, f.name, f.mime));
    case "text": {
      const t = new TextDecoder("utf-8").decode(buf);
      return /\.html?$/i.test(f.name) || /html/i.test(f.mime) ? stripHtml(t) : t;
    }
    default:
      throw new Error("صيغة الملف غير مدعومة");
  }
}

// نص الملف كاملاً (مع تخزينه في KV حتى لا يُقرأ الملف في كل مرة)
// يقبل مستند تلجرام الخام أو الوصف الموحّد من fileOf (مهم لأن agent.js يستدعيه أيضاً)
async function getPdfFull(env, doc) {
  const f = doc.kind ? doc : normDoc(doc);
  const key = `pdf:${f.file_unique_id}`;
  try {
    const cached = await env.CASES.get(key);
    if (cached) return cached;
  } catch {}

  const problem = fileProblem(f);
  if (problem) throw new Error(problem.replace("⚠️ ", ""));

  const buf = await fileBytes(env, f);

  let text;
  try {
    text = await readByKind(env, f, buf);
  } catch (e) {
    if (f.kind === "pdf" || f.kind === "docx" || f.kind === "pptx" || f.kind === "xlsx") {
      if (/Groq|مهلة|الصورة كبيرة|رد فارغ/.test(e.message)) throw e;
      throw new Error("تعذر قراءة الملف، قد يكون تالفاً أو محمياً بكلمة مرور");
    }
    throw e;
  }

  const clean = String(text).replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  const minLen = f.kind === "image" ? 10 : 50;
  if (clean.length < minLen) {
    throw new Error(
      f.kind === "pdf"
        ? "الملف عبارة عن صور ممسوحة ولا يحتوي نصاً (أرسل صفحاته كصور)"
        : f.kind === "image"
        ? "لم أستطع قراءة أي  شيء من الصورة"
        : "لم أجد نصاً في الملف"
    );
  }
  const full = clean.slice(0, PDF_STORE_CHARS);
  try {
    await env.CASES.put(key, full, { expirationTtl: 60 * 60 * 24 * 7 });
  } catch {}
  return full;
}

async function getPdfText(env, doc) {
  return (await getPdfFull(env, doc)).slice(0, MAX_CHARS);
}

// جزء عشوائي من النص (ليختلف السؤال في كل مرة)
function pickWindow(text, size = QUIZ_WINDOW) {
  if (text.length <= size) return text;
  const start = Math.floor(Math.random() * (text.length - size));
  let s = text.indexOf("\n", start);
  if (s < 0 || s > start + 600 || s + size > text.length) s = start;
  return text.slice(s, s + size);
}

// ---------- الصور ----------
async function downloadImage(url, B) {
  const r = await fetchB(B, url, { headers: { "user-agent": UA } }, 9000);
  if (!r.ok) throw new Error("تحميل " + r.status);
  const blob = await r.blob();
  if (blob.size > 9 * 1024 * 1024) throw new Error("كبيرة");
  if (blob.size < 5000) throw new Error("صغيرة");
  return blob;
}

async function blobToDataUrl(blob) {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) {
    bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  }
  return `data:${blob.type || "image/jpeg"};base64,${btoa(bin)}`;
}

async function sendMedia(env, method, field, chatId, blob, caption, extra = {}) {
  if (env.SINK) {
    const name = blob.type?.includes("png") ? "image.png" : "image.jpg";
    return sinkFile(env, blob, name, blob.type || "image/jpeg", caption, extra.reply_markup, method === "sendPhoto" ? "img" : "file");
  }
  const fd = new FormData();
  fd.append("chat_id", String(chatId));
  if (env.THREAD) fd.append("message_thread_id", String(env.THREAD));
  fd.append(field, blob, blob.type?.includes("png") ? "image.png" : "image.jpg");
  if (caption) fd.append("caption", caption);
  for (const [k, v] of Object.entries(extra)) fd.append(k, typeof v === "string" ? v : JSON.stringify(v));
  const res = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, { method: "POST", body: fd });
  const j = await res.json();
  if (!j.ok) throw new Error(j.description || `${method} failed`);
  return j;
}

// يحاول إرسالها كصورة، وإن رفضها تلجرام (أبعاد غريبة) يرسلها كملف
async function sendImage(env, chatId, blob, caption, extra = {}) {
  try {
    return await sendMedia(env, "sendPhoto", "photo", chatId, blob, caption, extra);
  } catch {
    return await sendMedia(env, "sendDocument", "document", chatId, blob, caption, extra);
  }
}

// ---------- Groq مع تدوير المفاتيح ----------
async function groqChat(
  env,
  { model, messages, maxTokens, json = false, temperature = 0.4, timeoutMs = 20000, effort = "low" }
) {
  const keys = env.GROQ_KEYS.split(",").map((k) => k.trim()).filter(Boolean);
  const start = Math.floor(Math.random() * keys.length);
  let lastErr = "";
  for (let i = 0; i < keys.length; i++) {
    const key = keys[(start + i) % keys.length];
    const body = { model, max_tokens: maxTokens, temperature, messages };
    if (model.includes("gpt-oss")) body.reasoning_effort = effort;
    if (model.startsWith("qwen/")) body.reasoning_effort = "none";
    if (json) body.response_format = { type: "json_object" };

    const send = () =>
      fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(timeoutMs),
      });

    let res;
    try {
      res = await send();
      // إن رفض Groq قيمة reasoning_effort لموديل Qwen، أعد المحاولة بدونها
      if (res.status === 400 && body.reasoning_effort && model.startsWith("qwen/")) {
        delete body.reasoning_effort;
        res = await send();
      }
      // فشل التحقق من JSON (رد مقطوع أو علامات اقتباس): أعد المحاولة بدون وضع JSON
      if (res.status === 400 && body.response_format) {
        delete body.response_format;
        body.max_tokens = Math.min(body.max_tokens + 1500, 8000);
        res = await send();
      }
    } catch (e) {
      lastErr = "Groq timeout";
      break;
    }
    if (res.ok) {
      const data = await res.json();
      const content = stripThink(data.choices?.[0]?.message?.content);
      if (!content) throw new Error("رد فارغ من Groq");
      return content;
    }
    const errText = await res.text().catch(() => "");
    lastErr = `Groq ${res.status} ${trunc(errText, 150)}`;
    // طلب خاطئ أو كبير: تغيير المفتاح لا يفيد. غير ذلك (404/403/401/429/5xx): جرّب المفتاح التالي
    if (res.status === 400 || res.status === 413) break;
  }
  throw new Error(lastErr || "فشل الاتصال بـ Groq");
}

// ---------- Hugging Face Inference Providers ----------
async function hfChat(env, { model, messages, maxTokens = 2000, temperature = 0.4, json = false, timeoutMs = 50000 }) {
  if (!env.OR_KEY) throw new Error("OR_KEY غير مضبوط");
  const body = {
    model: model || env.OR_MODEL || "nvidia/nemotron-3-ultra-550b-a55b:free",
    messages,
    max_tokens: maxTokens,
    temperature,
  };
  if (json) body.response_format = { type: "json_object" };
  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: { authorization: `Bearer ${env.OR_KEY}`, "content-type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!res.ok) throw new Error(`OR ${res.status} ${trunc(await res.text().catch(() => ""), 200)}`);
  const c = stripThink((await res.json()).choices?.[0]?.message?.content);
  if (!c) throw new Error("رد فارغ من OpenRouter");
  return c;
}


// ---------- رؤية: Gemini أولاً ثم Groq/Qwen كاحتياط ----------
// Gemini (واجهة OpenAI المتوافقة). يُستعمل لأمر /tlt فقط، وبلا رجوع صامت إلى Qwen
async function geminiChat(env, { prompt, dataUrl, maxTokens = 3000, json = false, timeoutMs = 45000, effort = "" }) {
  const keys = String(env.GEMINI_API_KEY || "").split(",").map((k) => k.trim()).filter(Boolean);
  if (!keys.length) throw new Error("GEMINI_API_KEY غير مضبوط في كلاود فلار");
  const model = env.GEMINI_MODEL || GEMINI_MODEL;
  const content = dataUrl
    ? [{ type: "text", text: prompt }, { type: "image_url", image_url: { url: dataUrl } }]
    : prompt;
  const start = Math.floor(Math.random() * keys.length);
  let lastErr = "";
  for (let i = 0; i < keys.length; i++) {
    const key = keys[(start + i) % keys.length];
    const body = {
      model,
      max_tokens: maxTokens + 2000, // التفكير يُحسب ضمن الحد
      temperature: 0.1,
      messages: [{ role: "user", content }],
    };
    if (json) body.response_format = { type: "json_object" };
    if (effort) body.reasoning_effort = effort; // تفكير أقل = رد أسرع
    const send = () =>
      fetch("https://generativelanguage.googleapis.com/v1beta/openai/chat/completions", {
        method: "POST",
        headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(timeoutMs),
      });
    try {
      let res = await send();
      if (res.status === 400 && body.reasoning_effort) {
        delete body.reasoning_effort; // النموذج لا يقبلها: أعد بدونها
        res = await send();
      }
      if (res.ok) {
        const data = await res.json();
        const c = stripThink(data.choices?.[0]?.message?.content);
        if (!c) throw new Error("رد فارغ من Gemini");
        return c;
      }
      lastErr = `Gemini ${res.status} (${model}) ${trunc(await res.text().catch(() => ""), 150)}`;
      if (res.status === 400 || res.status === 404) break; // اسم النموذج أو الطلب خاطئ
    } catch (e) {
      lastErr = e.message === "رد فارغ من Gemini" ? e.message : "Gemini timeout";
      if (lastErr === "Gemini timeout") break; // لا تنتظر المهلة مرة أخرى مع مفتاح آخر
    }
  }
  throw new Error(lastErr || "فشل الاتصال بـ Gemini");
}

async function visionChat(env, { prompt, dataUrl, maxTokens, json = false, timeoutMs = 25000 }) {
  let lastErr = new Error("لا يوجد موديل رؤية");
  for (const model of VISION_MODELS) {
    try {
      return await groqChat(env, {
        model,
        maxTokens,
        temperature: 0.1,
        json,
        timeoutMs,
        messages: [
          {
            role: "user",
            content: [
              { type: "text", text: prompt },
              { type: "image_url", image_url: { url: dataUrl } },
            ],
          },
        ],
      });
    } catch (e) {
      lastErr = e;
      if (!/Groq (404|403|401)/.test(e.message)) break;
    }
  }
  throw lastErr;
}


function askGroq(env, system, user, maxTokens, json = false, timeoutMs = 20000, extra = {}) {
  const messages = [
    { role: "system", content: system },
    { role: "user", content: user },
  ];
  return groqChat(env, { model: MODEL, maxTokens, json, timeoutMs, ...extra, messages }).catch((e) =>
    env.OR_KEY
      ? hfChat(env, { messages, maxTokens, json, temperature: extra.temperature ?? 0.4 })
      : Promise.reject(e)
  );
}

const SYSTEM = `You are a rigorous medical teaching assistant for medical students.
Use ONLY the information in the provided document text. Never invent facts, doses or values.
If something is not in the document, say so. Medical errors are costly: be precise.`;

const TEXT_SYSTEM = `Tu es un professeur de médecine rigoureux (CHU), auteur de stations ECOS/QROC.
Tu écris en français médical précis. Tu n'inventes jamais de doses, de seuils ou de classifications douteuses: si tu n'es pas certain d'un chiffre, tu restes qualitatif. Les erreurs médicales coûtent cher.`;

// ---------- البرومبتات ----------
function langRule(lang) {
  if (lang === "fr") return "Écris en français.";
  if (lang === "ar") return "اكتب بالعربية البسيطة، وأبقِ المصطلحات الطبية بالفرنسية بين قوسين.";
  return "LANGUAGE RULE: Detect the language of the document and write your ENTIRE answer in that same language (French document → French, English document → English, Arabic document → Arabic). Keep technical terms as they appear in the document.";
}

function explainPrompt(len, lang, text) {
  const lenRule =
    len === "short"
      ? "Give a SHORT summary: 8 to 12 lines maximum, only the essentials (key points, definitions, important numbers)."
      : "Give a DETAILED and structured explanation: headings, mechanisms, classifications, exam points, common pitfalls, and a mini-recap at the end.";
  return `${lenRule}\n${langRule(lang)}\nDo not use Markdown (no ** and no #). Use dashes and simple emojis to structure.\nNUMBERS: copy every number and percentage exactly as in the document, never add or remove digits (50 % stays 50 %).\n\nDOCUMENT:\n${text}`;
}

// ---------- شرح بصيغة PDF ----------
function explainPdfPrompt(len, lang, text) {
  const lenRule =
    len === "short"
      ? "Give a SHORT summary that fits on two or three pages: 3 to 5 sections, only the essentials (key points, definitions, important numbers). Include at least one comparison table if the document has comparable items, and one mnemonic."
      : "Give a DETAILED and well-structured explanation: definitions, mechanisms step by step, classifications, comparison tables, exam points, common pitfalls, and a final section 'Recap' with the key take-aways.";
  return `${lenRule}
${langRule(lang)}

EXPLANATION TOOLKIT (use each tool only where it fits the content; never invent medical facts, doses or values that are not in the document):
- Comparison TABLES whenever two or more entities, types, stages, drugs or signs can be compared.
- Causal chains with arrows written as "->" (e.g. Cause -> Mechanism -> Lesion -> Sign).
- Step-by-step mechanisms as numbered lists ("1. ", "2. ").
- Callout lines starting with "> " followed by a label and a colon. Labels (in the document's language): Analogie (simple everyday analogy), Mnémo (mnemonic or memory trick), Examen (what is often asked), Piège (common confusion or mistake), Retenir (the one sentence to remember). Max 2 callouts per section.
- Define every hard term the first time it appears.
- NUMBERS (critical): copy every number, percentage, threshold and unit EXACTLY as written in the document. Never add or remove digits or zeros (50 % must stay "50 %", never "500 %" or "5 %"). If unsure about a number, leave it out.

FORMAT (strict, it will be rendered into a PDF):
- First line: "# " followed by a short title of the lesson.
- Section headings: lines starting with "## ".
- Bullets: lines starting with "- "; sub-bullets: lines starting with "  - " (two spaces).
- Tables: Markdown, header row then a separator row, e.g.
| Critère | A | B |
|---|---|---|
| ... | ... | ... |
  Max 4 columns, cells under 80 characters.
- Plain sentences for short paragraphs. No bold, no asterisks, no emojis, no other Markdown.

DOCUMENT:
${text}`;
}

const C_MAIN = rgb(0.06, 0.34, 0.45);
const C_TEXT = rgb(0.12, 0.14, 0.17);
const C_GRAY = rgb(0.45, 0.48, 0.52);
const C_SOFT = rgb(0.93, 0.96, 0.98);
const PDF_MAP = {
  "→": "->", "←": "<-", "↑": "(+)", "↓": "(-)", "≥": ">=", "≤": "<=", "≠": "!=", "≈": "~", "−": "-",
  "α": "alpha", "β": "beta", "γ": "gamma", "δ": "delta", "Δ": "Delta", "μ": "µ",
};

// الخط القياسي يدعم اللاتينية (فرنسي/إنجليزي) فقط؛ نحذف ما لا يدعمه
function pdfClean(s) {
  return String(s ?? "")
    .replace(/\*\*|__|`/g, "")
    .replace(/[\u202F\u2009\u2007\u200A\t]/g, " ")
    .replace(/[→←↑↓≥≤≠≈−αβγδΔμ]/g, (c) => PDF_MAP[c])
    .replace(/[^\x20-\x7E\u00A0-\u00FF\u0152\u0153\u2013\u2014\u2018\u2019\u201C\u201D\u2026\u2022\u20AC]/g, "");
}

function wrapText(text, font, size, maxW) {
  const lines = [];
  let cur = "";
  for (const word of text.split(/\s+/).filter(Boolean)) {
    let w = word;
    while (font.widthOfTextAtSize(w, size) > maxW) {
      let k = w.length - 1;
      while (k > 1 && font.widthOfTextAtSize(w.slice(0, k), size) > maxW) k--;
      if (cur) {
        lines.push(cur);
        cur = "";
      }
      lines.push(w.slice(0, k));
      w = w.slice(k);
    }
    const t = cur ? cur + " " + w : w;
    if (font.widthOfTextAtSize(t, size) <= maxW) cur = t;
    else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

// يصلح النسب المئوية الخاطئة (500 % بدل 50 %) بمقارنتها بالنسب الموجودة في الملف
function fixPercents(answer, source) {
  const list = [
    ...new Set([...String(source).matchAll(/(\d+(?:[.,]\d+)?)\s*%/g)].map((m) => m[1].replace(",", "."))),
  ];
  if (!list.length) return answer;
  const ok = new Set(list);
  return String(answer).replace(/(\d+(?:[.,]\d+)?)(\s*%)/g, (full, num, pct) => {
    const n = num.replace(",", ".");
    if (ok.has(n)) return full;
    const c = list.find(
      (x) => (n.startsWith(x) && /^0+$/.test(n.slice(x.length))) || n === x + x
    );
    return c ? `${c}${pct}` : full;
  });
}

async function buildExplainPdf(raw, fallbackTitle, label) {
  const pdf = await PDFDocument.create();
  const reg = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const W = 595, H = 842, M = 52, TW = W - 2 * M;
  const lines = String(raw).replace(/\r/g, "").split("\n");

  let i0 = 0;
  while (i0 < lines.length && !lines[i0].trim()) i0++;
  let title = "";
  const m0 = lines[i0]?.match(/^#\s+(.+)/);
  if (m0) {
    title = pdfClean(m0[1]).trim();
    i0++;
  }
  if (!title) title = pdfClean(fallbackTitle).trim() || "Explication du cours";

  let page, y;
  const newPage = () => {
    page = pdf.addPage([W, H]);
    y = H - M;
  };
  const ensure = (need) => {
    if (y - need < 60) newPage();
  };

  // رأس الصفحة الأولى
  newPage();
  const tl = wrapText(title, bold, 20, TW - 10).slice(0, 3);
  const lastBase = H - 42 - (tl.length - 1) * 26;
  const subBase = lastBase - 22;
  const bandH = H - subBase + 14;
  page.drawRectangle({ x: 0, y: H - bandH, width: W, height: bandH, color: C_MAIN });
  tl.forEach((l, k) => page.drawText(l, { x: M, y: H - 42 - k * 26, size: 20, font: bold, color: rgb(1, 1, 1) }));
  page.drawText(`${label}  •  ${new Date().toISOString().slice(0, 10)}`, {
    x: M, y: subBase, size: 10, font: reg, color: rgb(0.8, 0.92, 0.96),
  });
  y = H - bandH - 26;

  const heading = (t) => {
    const ls = wrapText(pdfClean(t).trim(), bold, 13, TW - 20);
    const bh = ls.length * 17 + 8;
    ensure(bh + 40);
    y -= 8;
    page.drawRectangle({ x: M, y: y - bh, width: TW, height: bh, color: C_SOFT });
    page.drawRectangle({ x: M, y: y - bh, width: 4, height: bh, color: C_MAIN });
    ls.forEach((l, k) => page.drawText(l, { x: M + 12, y: y - 17 - k * 17, size: 13, font: bold, color: C_MAIN }));
    y -= bh + 8;
  };

  const para = (t, indent = 0, label2 = null) => {
    const size = 10.5, lh = 15;
    const x = M + indent + (label2 ? 18 : 0);
    const ls = wrapText(pdfClean(t).trim(), reg, size, W - M - x);
    ls.forEach((l, k) => {
      ensure(lh);
      if (k === 0 && label2) {
        page.drawText(label2, { x: M + indent, y: y - 11, size, font: bold, color: C_MAIN });
      }
      page.drawText(l, { x, y: y - 11, size, font: reg, color: C_TEXT });
      y -= lh;
    });
    y -= 3;
  };

  // صندوق ملاحظة ملوّن (Astuce / Piège / Mnémo ...)
  const callout = (t) => {
    const size = 10.5, lh = 15;
    const ls = wrapText(pdfClean(t).trim(), reg, size, TW - 26);
    if (!ls.length) return;
    const h = ls.length * lh + 10;
    ensure(h + 8);
    page.drawRectangle({ x: M, y: y - h, width: TW, height: h, color: rgb(1, 0.96, 0.87) });
    page.drawRectangle({ x: M, y: y - h, width: 4, height: h, color: rgb(0.88, 0.55, 0.1) });
    ls.forEach((l, k) => page.drawText(l, { x: M + 14, y: y - 15 - k * lh, size, font: reg, color: C_TEXT }));
    y -= h + 8;
  };

  // جدول مقارنة
  const table = (rows) => {
    const n = Math.min(Math.max(...rows.map((r) => r.length)), 5);
    if (n < 1) return;
    const size = 9.5, lh = 13, pad = 5;
    const cw = TW / n;
    const border = rgb(0.78, 0.84, 0.88);
    y -= 4;
    rows.forEach((r, ri) => {
      const cells = Array.from({ length: n }, (_, ci) => {
        const font = ri === 0 || ci === 0 ? bold : reg;
        const ls = wrapText(pdfClean(r[ci] ?? "").trim(), font, size, cw - 2 * pad);
        return { ls: ls.length ? ls : [""], font };
      });
      const h = Math.max(...cells.map((c) => c.ls.length)) * lh + 2 * pad;
      ensure(h + 6);
      cells.forEach((c, ci) => {
        const x = M + ci * cw;
        page.drawRectangle({
          x, y: y - h, width: cw, height: h,
          color: ri === 0 ? C_MAIN : ri % 2 === 0 ? C_SOFT : rgb(1, 1, 1),
          borderColor: border, borderWidth: 0.5,
        });
        c.ls.forEach((l, k) =>
          page.drawText(l, {
            x: x + pad, y: y - pad - 9 - k * lh, size, font: c.font,
            color: ri === 0 ? rgb(1, 1, 1) : ri > 0 && ci === 0 ? C_MAIN : C_TEXT,
          })
        );
      });
      y -= h;
    });
    y -= 10;
  };

  for (let i = i0; i < lines.length; i++) {
    const ln = lines[i].replace(/\s+$/, "");
    if (!ln.trim()) {
      y -= 4;
      continue;
    }
    let m;

    // جدول: أسطر متتالية تبدأ بـ |
    if (ln.trim().startsWith("|")) {
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const cells = lines[i].trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
        if (!cells.every((c) => /^:?-{2,}:?$/.test(c))) rows.push(cells);
        i++;
      }
      i--;
      if (rows.length) table(rows);
      continue;
    }

    if ((m = ln.match(/^>\s*(.+)/))) callout(m[1]);
    else if ((m = ln.match(/^\s*#{1,6}\s+(.+)/))) heading(m[1]);
    else if ((m = ln.match(/^(\s*)[-*•]\s+(.+)/))) {
      const sub = m[1].length >= 2;
      para(m[2], sub ? 18 : 4, sub ? "–" : "•");
    } else if ((m = ln.match(/^(\s*)(\d{1,2})[.)]\s+(.+)/))) para(m[3], 4, m[2] + ".");
    else para(ln.trim());
  }

  // تذييل كل صفحة (رقم الصفحة فقط)
  const pages = pdf.getPages();
  pages.forEach((p, k) => {
    p.drawLine({ start: { x: M, y: 42 }, end: { x: W - M, y: 42 }, thickness: 0.5, color: C_GRAY });
    const t = `${k + 1} / ${pages.length}`;
    p.drawText(t, { x: W - M - reg.widthOfTextAtSize(t, 8), y: 28, size: 8, font: reg, color: C_GRAY });
  });
  return await pdf.save();
}

async function sendPdf(env, chatId, bytes, filename, caption, replyTo) {
  if (env.SINK) return sinkFile(env, bytes, filename, "application/pdf", caption, null, "file");
  const fd = new FormData();
  fd.append("chat_id", String(chatId));
  if (env.THREAD) fd.append("message_thread_id", String(env.THREAD));
  if (replyTo) fd.append("reply_parameters", JSON.stringify({ message_id: replyTo }));
  fd.append("document", new Blob([bytes], { type: "application/pdf" }), filename);
  if (caption) fd.append("caption", caption);
  const res = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendDocument`, { method: "POST", body: fd });
  const j = await res.json();
  if (!j.ok) throw new Error(j.description || "sendDocument failed");
  return j;
}

// ---------- الاختبار v2: توليد ← تصفية آلية ← تحقق بحلّ أعمى ← خلط الخيارات ----------
const QUALITY = {
  overGenerate: 2,   // نولّد أكثر من المطلوب ثم نحتفظ بالأجود
  verify: true,      // مرحلة حلّ أعمى (استدعاء إضافي، تُحسّن الجودة كثيراً)
  maxChars: 14000,   // حجم المقطع المأخوذ من الملف في كل مرة
};

const DIFF = {
  easy: {
    icon: "🟢",
    rule: "EASY: direct recall of one definition, key fact or basic classification stated in the document. Wrong options are clearly different from the correct one but still on topic.",
  },
  medium: {
    icon: "🟡",
    rule: "MEDIUM (real exam level, never plain recall): a mini clinical situation (age, context, 1 or 2 findings) or a question that forces the student to APPLY a rule, mechanism or criterion of the document to a specific situation, or to tell apart two close concepts. Never ask a bare definition. Wrong options belong to the same category as the correct one, each is wrong because of one precise detail, and at least 2 of them must tempt a student who only half-knows the lesson.",
  },
  hard: {
    icon: "🔴",
    rule: "HARD (residency / concours level): a COMPACT clinical vignette (max 230 characters, telegraphic style: age, terrain, history, 3 or more findings with values) that requires TWO-STEP reasoning: first deduce the diagnosis, mechanism or stage WITHOUT it being named, THEN answer about the consequence (next investigation, complication, treatment, contraindication, interpretation of a value). Both steps must be supported by the document. Other allowed forms: exceptions, contraindications, special terrains, subtle differences between close entities, thresholds. Never ask direct recall of one isolated fact. Every wrong option must be highly plausible and be the right answer for a neighbouring disease, stage or situation of the same chapter, so that only precise knowledge of the lesson separates it from the correct one.",
  },
};

const Q_ANGLES = [
  "definition or key concept",
  "mechanism / physiopathology",
  "diagnosis, signs or findings",
  "treatment or management",
  "complication or prognosis",
  "classification or criteria",
  "exception: which statement is FALSE or which item does NOT belong",
  "comparison between two close entities",
  "etiology or risk factors",
  "investigations and their interpretation",
];

function parseDiff(a) {
  if (/hard|difficile|صعب/.test(a)) return "hard";
  if (/easy|facile|سهل/.test(a)) return "easy";
  return "medium";
}

function docLang(t) {
  const raw = String(t).slice(0, 4000);
  const s = " " + norm(raw) + " ";
  const c = (arr) => arr.reduce((n, w) => n + (s.split(` ${w} `).length - 1), 0);
  const fr = c(["le", "la", "les", "des", "du", "est", "une", "un", "et", "dans", "pour", "par", "sur", "que", "qui", "au", "aux"]);
  const en = c(["the", "of", "and", "is", "in", "to", "for", "with", "that", "are", "on", "by", "as", "an"]);
  const ar = (raw.match(/[\u0600-\u06ff]/g) || []).length;
  if (ar > 200 && ar > fr && ar > en) return "Arabic";
  return fr >= en ? "French" : "English";
}


// ---------- البرومبت ----------
function quizPrompt(n, diff, angles, avoid, text, focus = "") {
  const focusTop = focus
    ? `STUDENT'S MAIN INSTRUCTION (ABSOLUTE PRIORITY, it overrides the difficulty style and everything else except GROUNDING): "${focus}"
Every question MUST be directly and exclusively about this instruction.
- If it names a topic, ask ONLY about that topic.
- If it names a type (treatment, diagnosis, mechanism, complications...), EVERY question tests that type.
- If it names a format (exception/FALSE questions, comparison, clinical case...), use that format for EVERY question.
- Never drift to other parts of the document. If the document does not contain enough about this instruction, return FEWER questions instead of off-topic ones.

`
    : "";
  return `${focusTop}You are a senior medical-school examiner writing high-quality MCQs (QCM) from ONE source document.
Generate ${n} DIFFERENT multiple-choice question(s).

LANGUAGE (mandatory): the DOCUMENT is written in ${docLang(text)}. Write EVERY question, option, explanation and the "fact" field in ${docLang(text)} ONLY. Never use English unless the document itself is English. Keep medical terms as they appear in the document. Never translate.

DIFFICULTY: ${DIFF[diff].rule}
${focus ? "(Apply this difficulty INSIDE the instruction's scope only.)\n" : `
Use a different angle for each question, in this order:
${angles.map((a, i) => `${i + 1}. ${a}`).join("\n")}
Use a different part of the document for each question. If the document is a poor source for an angle, switch to another angle instead of inventing.
`}${avoid.length ? `\nALREADY ASKED (never repeat the same fact or concept):\n- ${avoid.join("\n- ")}\n` : ""}
GROUNDING (most important):
- The correct answer must be explicitly stated in the document. Copy a short VERBATIM excerpt (8 to 40 words, exact wording, same language) into "evidence".
- Never ask about something the document does not say. Never ask what is "not mentioned", "absent" or "not described". Never make "no information / none" the answer.

ONE UNAMBIGUOUS ANSWER:
- Exactly 1 option is correct and the 4 others are definitely wrong. A strong student who knows the lesson must not be able to defend a second option.
- LISTS: if the document gives a list (causes, mechanisms, signs, criteria, drugs, risk factors...), NEVER use one item of the list as the correct answer while other items of the same list appear as wrong options: they are all true. Instead either (a) ask which item does NOT belong, with 4 true items from the list and 1 plausible item that is false in this context, or (b) ask about a specific property, threshold or consequence tied to one item.
- Wrong options must be wrong because of a precise detail (opposite, wrong organ, wrong threshold, feature of a neighbouring disease from the same chapter), not because they are vague or absurd.
- Do not use superlatives ("le plus fréquent", "principal", "premier", "most common") unless the document explicitly states that ranking.
- Exception questions (FALSE / NOT / EXCEPT): the 4 true options must each be stated in the document, the false one must contradict it. Write the negation word in CAPITALS in the question.
- Numbers, thresholds, doses: only if present in the document, with identical wording and unit.

STYLE:
- Questions must stand alone: never mention "the text", "the document", "the course", "the passage" (no "selon le texte", "d'après le cours", "according to the document").
- No "all of the above", "none of the above", "both A and B".
- Options: similar length (±30%), same grammatical form. The correct option must NOT systematically be the longest or the most detailed. The question must not leak the answer.
- question: max 260 characters. Each option: max 90 characters. explanation: max 180 characters, states the rule and why the best distractor is wrong.

SELF-CHECK for each question before answering: (1) can I point to the evidence in the document? (2) is any wrong option also true? If so, rewrite the question.

Reply ONLY with a JSON object of this form:
{"questions":[{"fact":"3 to 8 words naming the fact tested","question":"...","options":["...","...","...","...","..."],"correct":0,"evidence":"verbatim excerpt","explanation":"...","focus_ok":true}]}
("correct" is the index 0 to 4 of the right option. "focus_ok" is true only if the question is exactly on the student's main instruction; always true when there is no instruction.)

DOCUMENT:
${text}`;
}

// ---------- أدوات مساعدة ----------
function safeJSON(raw) {
  if (!raw) return null;
  const s = String(raw).replace(/```json|```/g, "");
  const a = s.indexOf("{"), b = s.lastIndexOf("}");
  if (a < 0 || b <= a) return null;
  try { return JSON.parse(s.slice(a, b + 1)); } catch { return null; }
}

function norm(s) {
  return String(s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f\u064B-\u0652]/g, "")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// خلط مواضع الخيارات (النموذج يميل لوضع الصحيح في نفس المكان)
function shuffleOptions(q) {
  const idx = shuffle([0, 1, 2, 3, 4]);
  return { ...q, options: idx.map((i) => q.options[i]), correct: idx.indexOf(q.correct) };
}

// اختيار الزوايا عشوائياً (سؤال "الخاطئ" لا يظهر دائماً)
function pickAngles(n) {
  const exc = Q_ANGLES.find((a) => a.startsWith("exception"));
  const out = shuffle(Q_ANGLES.filter((a) => a !== exc)).slice(0, n);
  if (Math.random() < (n >= 3 ? 0.5 : 0.25)) out[Math.floor(Math.random() * out.length)] = exc;
  return out;
}

// مقطع عشوائي من الملف الطويل → أسئلة مختلفة في كل مرة
function pickChunk(text, max = QUALITY.maxChars) {
  if (text.length <= max) return text;
  const start = Math.floor(Math.random() * (text.length - max));
  const nl = text.indexOf("\n", start);
  const s = nl > -1 && nl - start < 800 ? nl + 1 : start;
  return text.slice(s, s + max);
}

// ---------- التصفية الآلية ----------
const BAD_META =
  /(selon|d['’]apr[eè]s|according to|based on|en se basant sur)\s+(le|la|les|l['’]|the)?\s*(texte|document|cours|passage|extrait|text|lesson)|(dans|in)\s+(le|the)\s+(texte|document|cours|text)|\b(fourni|mentionn[ée]e?s?\s+dans|d[ée]crit[es]?\s+dans)\b|(حسب|وفق|بحسب|في)\s+(النص|الوثيقة|المستند|الدرس)/i;

const BAD_ABSENCE =
  /aucun(e)?\b.{0,60}(mentionn|d[ée]crit|cit[ée]|pr[ée]sent|fourni)|(not|no)\b.{0,40}(mentioned|described|stated)|لا\s+(يوجد|توجد).{0,40}(مذكور|موصوف)/i;

const BAD_COMBO =
  /(toutes les (r[ée]ponses|propositions)|aucune de ces|ni l['’]un ni|les deux|a et b|all of the above|none of the above|both a and b|كل ما سبق|لا شيء مما|كلاهما)/i;

function evidenceOk(ev, ctx) {
  const e = norm(ev);
  if (e.split(" ").length < 4) return false;
  if (ctx.docNorm.includes(e)) return true;
  const toks = e.split(" ").filter((t) => t.length > 2);
  if (!toks.length) return false;
  let hit = 0;
  for (const t of toks) if (ctx.docSet.has(t)) hit++;
  return hit / toks.length >= 0.9;
}

function sanitizeQuestions(raw, text, avoid = []) {
  if (!Array.isArray(raw)) return [];
  const ctx = { docNorm: norm(text) };
  ctx.docSet = new Set(ctx.docNorm.split(" "));
  const seenFacts = new Set(avoid.map(norm));
  const out = [];

  for (const q of raw) {
    try {
      if (!q || typeof q.question !== "string" || !Array.isArray(q.options)) continue;
      const question = q.question.trim();
      const options = q.options.map((o) => String(o).trim());
      const correct = Number.isInteger(q.correct) ? q.correct : -1;
      if (options.length !== 5 || correct < 0 || correct > 4) continue;
      if (question.length < 15 || question.length > 300) continue;
      if (options.some((o) => !o || o.length > 100)) continue;

      // لا تكرار ولا احتواء بين الخيارات (مثل "HTAP" و"HTAP chronique")
      const ns = options.map(norm);
      if (new Set(ns).size !== 5) continue;
      let nested = false;
      for (let i = 0; i < 5 && !nested; i++)
        for (let j = 0; j < 5; j++)
          if (i !== j && ns[i].length >= 4 && ns[j].includes(ns[i])) { nested = true; break; }
      if (nested) continue;

      const all = question + " " + options.join(" ");
      if (BAD_META.test(question) || BAD_ABSENCE.test(all) || BAD_COMBO.test(all)) continue;

      // الجواب يجب أن يستند إلى جملة موجودة فعلاً في الملف
      if (!evidenceOk(q.evidence, ctx)) continue;

      const fact = String(q.fact || question).trim().slice(0, 80);
      const nf = norm(fact);
      if (seenFacts.has(nf)) continue;
      seenFacts.add(nf);

      let explanation = String(q.explanation || "").trim();
      if (explanation.length > 200) explanation = explanation.slice(0, 197) + "...";

      out.push({
        question, options, correct, explanation, fact,
        evidence: String(q.evidence).trim(),
        clue: String(q.clue || "").trim(),
        focus_ok: q.focus_ok !== false && q.focus_ok !== "false",
      });
    } catch { /* تجاهل السؤال المعيب */ }
  }
  return out;
}

// ---------- التحقق بحلّ أعمى ----------
function solverPrompt(questions, text) {
  const L = ["A", "B", "C", "D", "E"];
  const body = questions
    .map((q, i) => `${i}. ${q.question}\n${q.options.map((o, k) => `${L[k]}) ${o}`).join("\n")}`)
    .join("\n\n");
  return `You are a strict medical examiner reviewing MCQs against a source document.
For each question, decide independently which options are correct according to the document (use standard medical knowledge only when the document is silent). Several options may be correct if the question is flawed. Do not assume any option is intended.
Set "flawed": true if the question is ambiguous, has no correct option, or cannot be answered from the document.
Reply ONLY with JSON: {"results":[{"id":0,"correct_options":[2],"flawed":false}]}
(correct_options are indices 0 to 4 for A to E.)

QUESTIONS:
${body}

DOCUMENT:
${text}`;
}

async function verifyQuestions(callLLM, questions, text) {
  if (!questions.length) return [];
  try {
    const raw = await callLLM(solverPrompt(questions, text), { temperature: 0, json: true, effort: "low" });
    const res = safeJSON(raw)?.results;
    if (!Array.isArray(res)) return questions; // إذا فشل التحقق لا نمنع الاختبار
    return questions.filter((q, i) => {
      const r = res.find((x) => x.id === i);
      if (!r || r.flawed) return false;
      const c = r.correct_options;
      return Array.isArray(c) && c.length === 1 && c[0] === q.correct;
    });
  } catch {
    return questions;
  }
}

// ---------- الدالة الرئيسية ----------
// callLLM(prompt, {temperature, json}) → نص الرد
// ترجع مصفوفة {question, options[5], correct, explanation, fact}
async function buildQuiz(callLLM, { n = 1, diff = "medium", avoid = [], text, focus = "" }) {
  const want = Math.max(1, n);
  const pool = [];
  const seen = [...avoid];

  const maxAttempts = focus ? 2 : diff === "hard" ? 1 : 2;
  for (let attempt = 0; attempt < maxAttempts && pool.length < want; attempt++) {
    // مع التوجيه: نستعمل المقاطع المختارة حسب التعليمة كما هي بدون اقتطاع عشوائي
    const chunk = focus ? text.slice(0, QUALITY.maxChars) : pickChunk(text);
    const k = want - pool.length + QUALITY.overGenerate;
    const raw = await callLLM(
      quizPrompt(k, diff, focus ? [] : pickAngles(k), seen.slice(-15), chunk, focus),
      { temperature: focus ? 0.25 : 0.4, json: true }
    );
    let qs = sanitizeQuestions(safeJSON(raw)?.questions, chunk, seen);
    if (focus) qs = qs.filter((q) => q.focus_ok);
    if (QUALITY.verify) qs = await verifyQuestions(callLLM, qs, chunk);
    for (const q of qs) {
      if (pool.length >= want) break;
      pool.push(shuffleOptions(q));
      seen.push(q.fact);
    }
  }
  return pool;
}

// ---------- محطة ECOS ----------
function planPrompt(topic, source) {
  return `You are a medical educator preparing an imaging station (ECOS / QROC).
TOPIC: ${topic}
${source ? `COURSE CONTENT:\n${source.slice(0, 5000)}\n` : ""}
Choose ONE specific condition that is diagnosable on imaging (if the topic is broad or based on a course, pick the most classic imaging-diagnosable condition from it).
Reply ONLY with a JSON object:
{"diagnosis_fr":"...","diagnosis_en":"...","modality":"xray|ct|mri|us|any","age_group":"adult|child|infant","image_queries":["5 SHORT English search queries, 2 to 4 words each, using the common radiology name AND synonyms (e.g. 'empyema chest x-ray' for purulent pleurisy), from most specific to most general"]}
Do not use words like book, illustration, drawing, diagram in the queries.`;
}

const MOD_LABEL = {
  xray: "radiographie",
  ct: "scanner (TDM)",
  mri: "IRM",
  us: "échographie",
};

// ---------- بذور التنويع (لكي تختلف كل حالة عن سابقتها) ----------
const ANGLES = [
  "forme typique de manuel",
  "forme compliquée d'emblée",
  "présentation atypique ou trompeuse",
  "terrain fragile (âge extrême, grossesse, immunodépression, comorbidités lourdes)",
  "piège diagnostique avec un diagnostic différentiel proche",
  "contexte accidentel, sportif ou professionnel particulier",
  "récidive ou complication d'un traitement ou d'un geste",
  "découverte fortuite ou consultation tardive",
];
const SETTINGS = [
  "service des urgences",
  "consultation de médecine générale",
  "réanimation / soins intensifs",
  "garde de nuit",
  "service de médecine interne",
  "service de chirurgie",
  "transfert depuis un autre hôpital",
  "consultation post-opératoire",
  "consultation de pneumologie / spécialité concernée",
];
function makeSeed(ageGroup = "any") {
  let age;
  if (ageGroup === "infant") age = `${rnd(1, 18)} mois`;
  else if (ageGroup === "child") age = `${rnd(2, 14)} ans`;
  else if (ageGroup === "adult") age = `${rnd(19, 86)} ans`;
  else {
    const r = Math.random();
    age = r < 0.1 ? `${rnd(2, 14)} ans` : r < 0.7 ? `${rnd(19, 60)} ans` : `${rnd(61, 90)} ans`;
  }
  return {
    sex: Math.random() < 0.5 ? "homme" : "femme",
    age,
    setting: pickOne(SETTINGS),
    angle: pickOne(ANGLES),
    values:
      `T° ${rndf(36.2, 39.9)} °C; FC ${rnd(58, 142)}/min; FR ${rnd(12, 34)}/min; SpO2 ${rnd(82, 99)} %; ` +
      `TA ${rnd(85, 175)}/${rnd(50, 105)} mmHg; GB ${rndf(4, 22)} G/L; CRP ${rnd(3, 320)} mg/L; Hb ${rndf(7.5, 16.5)} g/dL`,
  };
}

// ---------- برومبت الحالة مع صورة (مبنية على الصورة الفعلية) ----------
function casePrompt(plan, source, v, fit, caption, seed) {
  const exam = MOD_LABEL[normMod(v.modality)] || MOD_LABEL[plan.modality] || "examen d'imagerie";
  return `Tu es enseignant en médecine et tu rédiges une station ECOS / QROC.
DIAGNOSTIC CIBLE: ${plan.diagnosis_fr} (${plan.diagnosis_en})

IMAGE RÉELLE JOINTE (analysée par IA). Modalité: ${exam}.
Constatations visibles sur l'image: ${v.findings}
Âge apparent du patient: ${v.age_group}.
${caption ? `Légende d'origine de l'image (écrite par les auteurs; peut concerner plusieurs panneaux): ${trunc(caption, 300)}\n` : ""}${
    Number(fit) >= 8
      ? "L'image correspond bien au diagnostic cible."
      : "ATTENTION: la correspondance entre l'image et le diagnostic cible est incertaine. N'affirme dans la réponse QUE ce qui est visible ci-dessus et précise que l'imagerie seule ne permet pas toujours d'affirmer le diagnostic (confirmation clinique, biologique ou par geste)."
  }

RÈGLES LIÉES À L'IMAGE (prioritaires):
- La vignette (âge, sexe, contexte, signes cliniques) et l'examen demandé (${exam}) doivent être COHÉRENTS avec cette image.
- Les questions portent sur CETTE image (anomalies visibles, diagnostic, conduite à tenir).
- Dans la réponse, "Signes radiologiques" décrit UNIQUEMENT les signes listés dans les constatations visibles, sans en ajouter d'autres.
- Ne décris pas l'image dans la vignette.

VARIÉTÉ (pour que ce cas diffère des précédents): patient ${seed.sex} d'environ ${seed.age} (ajuste si incompatible avec l'image), cadre: ${seed.setting}. Graines de valeurs si pertinent: ${seed.values}.
${source ? `Base-toi sur ce cours (sans rien inventer qui le contredise):\n${source.slice(0, 5000)}\n` : ""}
Règles générales:
- Vignette clinique réaliste: âge, sexe, antécédents, contexte, signes cliniques, biologie cohérents entre eux; elle se termine par l'examen d'imagerie demandé (${exam}).
- Ne révèle JAMAIS le diagnostic dans la vignette ni dans les questions, ni ses synonymes ou mots-clés (ex: épanchement, pleurésie, empyème, pneumothorax).
- 3 questions courtes (ex: décrivez les anomalies, quel diagnostic, quelle conduite à tenir).
- La réponse contient: signes radiologiques, diagnostic, conduite à tenir de première intention, complications à rechercher. Sans Markdown.
- Langue: celle du sujet ou du cours (français par défaut).
Réponds UNIQUEMENT avec un objet JSON:
{"case":"... (max 550 caractères)","questions":["... (max 100 car.)","...","..."],"answer":"... (max 1800 caractères)"}`;
}

// ---------- برومبت الحالة بدون صورة (جودة عالية + تنويع) ----------
function textCasePrompt(topic, source, seed, avoid) {
  return `Tu es professeur de médecine (CHU) et tu écris une station ECOS / QROC de très haute qualité pour des étudiants en médecine, SANS image jointe.

SUJET: ${topic}
Si le sujet est large, choisis UNE entité précise (une forme, un stade ou un contexte) et reste cohérent avec elle.
${source ? `COURS DE RÉFÉRENCE (ne contredis jamais son contenu):\n${source.slice(0, 5000)}\n` : ""}
VARIÉTÉ IMPOSÉE (pour que ce cas soit différent des précédents):
- Angle du cas: ${seed.angle}
- Patient: ${seed.sex}, ${seed.age} (si l'âge ou le sexe sont incompatibles avec le sujet, adapte au plus proche)
- Cadre de prise en charge: ${seed.setting}
- Graines de valeurs chiffrées (à adapter à la clinique, à ne pas arrondir): ${seed.values}
${avoid.length ? `CAS DÉJÀ PRODUITS, À NE PAS REPRODUIRE (change l'âge, le contexte, la forme clinique, les antécédents, l'angle et les valeurs):\n- ${avoid.join("\n- ")}\n` : ""}
EXIGENCES:
1. Vignette réaliste de 600 à 900 caractères: âge, sexe, profession ou contexte, antécédents, mode de début, signes fonctionnels, examen clinique détaillé, constantes et biologie chiffrées avec unités. Les valeurs doivent être cohérentes entre elles et avec le diagnostic.
2. Ne révèle JAMAIS le diagnostic, ni ses synonymes ou mots-clés, dans la vignette ni dans les questions.
3. 4 questions courtes et progressives (max 130 caractères chacune), par exemple: quel examen d'imagerie demander et quels signes attendre; quel diagnostic retenir et avec quels arguments; quels diagnostics différentiels éliminer; quelle conduite à tenir et quelle surveillance.
4. Réponse détaillée (max 3000 caractères), sans Markdown, avec des intitulés en majuscules et des tirets:
   IMAGERIE ET SIGNES ATTENDUS (signes précis et nommés, selon la modalité la plus pertinente)
   DIAGNOSTIC ET ARGUMENTS (cliniques, biologiques, radiologiques)
   DIAGNOSTICS DIFFÉRENTIELS (2 à 3, avec le critère qui permet de les écarter)
   CRITÈRES DE GRAVITÉ
   CONDUITE À TENIR DE PREMIÈRE INTENTION (étapes ordonnées; ne cite une dose que si elle est standard et certaine)
   COMPLICATIONS ET SURVEILLANCE
   PIÈGES ET POINTS CLÉS POUR L'EXAMEN
5. Langue: français (sauf si le cours fourni est dans une autre langue).

Réponds UNIQUEMENT avec un objet JSON:
{"case":"...","questions":["...","...","...","..."],"answer":"..."}`;
}

const VISION_PROMPT = `You are a senior radiologist reviewing an image proposed for an exam station.
Do NOT assume any diagnosis: judge only what you actually see.
Reply ONLY with a JSON object:
{"is_medical_imaging":true or false,
"is_book_scan_or_drawing":true or false,
"modality":"xray" or "ct" or "mri" or "us" or "photo" or "other",
"age_group":"adult" or "child" or "infant" or "unknown",
"quality":0 to 10,
"text_reveals_diagnosis":true or false,
"findings":"objective description in French, max 450 characters: laterality (right/left), location, main abnormalities, their appearance and extent, visible tubes/devices/drains if any",
"top_diagnoses":["most likely","second","third"]}
Rules: write top_diagnoses in ENGLISH. is_book_scan_or_drawing = scanned book page, old print, illustration, schematic, or photo of a screen. quality = diagnostic quality (contrast, completeness). text_reveals_diagnosis = true ONLY if readable text on the image explicitly names a diagnosis or finding; simple markers like R, L, dates or patient initials do NOT count.`;

// ---------- التخطيط ----------
async function makePlan(env, topic, source) {
  const out = await askGroq(env, "You are a precise medical educator.", planPrompt(topic, source), 1200, true, 12000);
  const p = parseJson(out) || {};
  const arr = (x) => (Array.isArray(x) ? x.map((s) => String(s).trim()).filter(Boolean) : []);
  const dxEn = String(p.diagnosis_en || topic);
  const queries = arr(p.image_queries).slice(0, 5);
  for (const extra of [`${dxEn} x-ray`, `${dxEn} CT`, dxEn]) {
    if (!queries.some((q) => q.toLowerCase() === extra.toLowerCase())) queries.push(extra);
  }
  return {
    diagnosis_fr: String(p.diagnosis_fr || topic),
    diagnosis_en: dxEn,
    modality: ["xray", "ct", "mri", "us", "any"].includes(p.modality) ? p.modality : "any",
    age_group: ["adult", "child", "infant"].includes(p.age_group) ? p.age_group : "adult",
    image_queries: queries.slice(0, 6),
  };
}

// ---------- مصادر الصور ----------
const stripHtml = (s) => String(s ?? "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

const BAD =
  /\b(book|plate|plates|illustration|drawing|diagram|schematic|schema|lithograph|engraving|sketch|painting|poster|cover|cartoon|logo|icon|map|chart|graph|textbook|screenshot|animation)\b/i;

// يستبعد الصور المجهرية والرسوم والمخططات قبل أي استدعاء رؤية (توفير للطلبات)
const CAPTION_BAD =
  /\b(flow ?chart|kaplan|survival curve|forest plot|histolog\w*|micrograph\w*|photomicrograph|h&e|hematoxylin|immunohistochem\w*|stained|staining|schematic|diagram|illustration|drawing|bar graph|scatter plot)\b/i;

const OPENI_TYPE = { xray: "x", ct: "c", mri: "m", us: "u" };
const OPENI_MOD = { x: "xray", c: "ct", m: "mri", u: "us" };
const OPENI_SKIP = new Set(["g", "mc", "ph", "v"]);

function guessMod(h) {
  h = String(h || "").toLowerCase();
  if (/\b(ct|computed tomograph\w*|tomodensitom\w*|tdm|cect)\b/.test(h)) return "ct";
  if (/\b(mri|magnetic resonance|irm|flair)\b/.test(h)) return "mri";
  if (/ultraso|sonograph|echograph|doppler|\bus\b/.test(h)) return "us";
  if (/x-?ray|radiograph|radiogra|\bcxr\b|plain film/.test(h)) return "xray";
  return "";
}

// تحويل صفحات imageinfo (من Commons أو Wikipedia) إلى مرشحين
function mapImageInfoPages(pages, src, label) {
  const out = [];
  for (const p of pages) {
    const ii = p.imageinfo?.[0];
    if (!ii || !["image/jpeg", "image/png"].includes(ii.mime)) continue;
    if ((ii.width || 0) < 400 || (ii.height || 0) < 150) continue;
    const meta = ii.extmetadata || {};
    const title = String(p.title || "").replace("File:", "");
    if (BAD.test(title)) continue;
    const artist = stripHtml(meta.Artist?.value);
    const lic = stripHtml(meta.LicenseShortName?.value);
    const desc = trunc(stripHtml(meta.ImageDescription?.value), 400);
    out.push({
      src,
      url: ii.thumburl || ii.url,
      credit: trunc(`${label} — ${title}${artist ? " — " + artist : ""}${lic ? " — " + lic : ""}`, 300),
      hint: `${title} ${desc}`.toLowerCase(),
      caption: desc,
    });
  }
  return out;
}

const IMAGEINFO = "&prop=imageinfo&iiprop=url|mime|size|extmetadata&iiurlwidth=1000";

// 1) Wikimedia Commons: بحث نصي
async function commonsSearch(query, B) {
  try {
    const url =
      "https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=15" +
      `&gsrsearch=${encodeURIComponent(query + " filetype:bitmap")}` +
      IMAGEINFO;
    const res = await fetchB(B, url, { headers: { "user-agent": UA } });
    if (!res.ok) return [];
    const data = await res.json();
    const pages = Object.values(data.query?.pages || {}).sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
    return mapImageInfoPages(pages, "wiki", "Wikimedia Commons");
  } catch {
    return [];
  }
}

// 1ب) Wikimedia Commons: بحث داخل تصنيف التشخيص
async function commonsCategory(term, B) {
  if (!term) return [];
  const cat = term.charAt(0).toUpperCase() + term.slice(1);
  try {
    const url =
      "https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=15" +
      `&gsrsearch=${encodeURIComponent(`incategory:"${cat}" filetype:bitmap`)}` +
      IMAGEINFO;
    const res = await fetchB(B, url, { headers: { "user-agent": UA } });
    if (!res.ok) return [];
    const data = await res.json();
    const pages = Object.values(data.query?.pages || {}).sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
    return mapImageInfoPages(pages, "wiki", "Wikimedia Commons");
  } catch {
    return [];
  }
}

// 2) صور مقالة Wikipedia للتشخيص (طلبان)
async function wikipediaImages(term, lang, B) {
  if (!term) return [];
  try {
    const base = `https://${lang}.wikipedia.org/w/api.php`;
    const r1 = await fetchB(
      B,
      `${base}?action=query&format=json&generator=search&gsrnamespace=0&gsrlimit=2` +
        `&gsrsearch=${encodeURIComponent(term)}&prop=images&imlimit=40`,
      { headers: { "user-agent": UA } }
    );
    if (!r1.ok) return [];
    const d1 = await r1.json();
    const titles = [];
    for (const p of Object.values(d1.query?.pages || {})) {
      for (const im of p.images || []) {
        const t = im.title || "";
        if (!/\.(jpe?g|png)$/i.test(t)) continue;
        if (BAD.test(t)) continue;
        if (!titles.includes(t)) titles.push(t);
      }
    }
    if (!titles.length) return [];
    const r2 = await fetchB(
      B,
      `${base}?action=query&format=json&titles=${encodeURIComponent(titles.slice(0, 30).join("|"))}${IMAGEINFO}`,
      { headers: { "user-agent": UA } }
    );
    if (!r2.ok) return [];
    const d2 = await r2.json();
    return mapImageInfoPages(Object.values(d2.query?.pages || {}), "wp", `Wikipedia (${lang})`);
  } catch {
    return [];
  }
}

// 3) NIH Open-i: PubMed Central + MedPix (coll=mpx) + أشعة صدر Indiana (coll=iu)
async function openiImages(query, { coll = "", it = "", page = 1, noSkip = false } = {}, stats = null, B = null) {
  if (!query) return [];
  try {
    const m = (page - 1) * 12 + 1;
    const n = page * 12;
    const res = await fetchB(
      B,
      `https://openi.nlm.nih.gov/api/search?query=${encodeURIComponent(query)}&m=${m}&n=${n}` +
        (coll ? `&coll=${coll}` : "") +
        (it ? `&it=${it}` : ""),
      { headers: { "user-agent": UA } },
      10000
    );
    if (!res.ok) {
      if (stats) stats.openiErr ||= `HTTP ${res.status}`;
      return [];
    }
    const data = await res.json();
    const label = coll === "mpx" ? "MedPix" : coll === "iu" ? "Indiana U. Chest X-rays" : "NIH Open-i";
    return (data.list || [])
      .filter((x) => x.imgLarge && (noSkip || !OPENI_SKIP.has(String(x.modalityMajor || ""))))
      .map((x) => {
        const caption = trunc(stripHtml(x.image?.caption), 400);
        return {
          src: "openi",
          url: "https://openi.nlm.nih.gov" + x.imgLarge,
          credit: trunc(`${label} — ${stripHtml(x.title)}`, 300),
          hint: `${stripHtml(x.title)} ${caption}`.toLowerCase(),
          caption,
          mod: x.modalityMajor || "",
        };
      });
  } catch (e) {
    if (stats) stats.openiErr ||= trunc(e.message, 60);
    return [];
  }
}

// ---------- ترتيب المرشحين ----------
const GENERIC = new Set([
  "chest", "x-ray", "xray", "radiograph", "radiography", "scan", "image", "images", "imaging", "with", "from",
  "and", "the", "case", "patient", "axial", "coronal", "sagittal", "view", "showing", "computed", "tomography",
  "magnetic", "resonance", "ultrasound",
]);

function keywordsOf(plan) {
  const text = [plan.diagnosis_en, ...plan.image_queries.slice(0, 3)].join(" ").toLowerCase();
  return [...new Set(text.split(/[^a-z0-9]+/).filter((w) => w.length > 3 && !GENERIC.has(w)))];
}

function scoreCand(c, kws, plan) {
  const h = String(c.hint || c.credit || "").toLowerCase();
  let s = Math.min(kws.filter((w) => h.includes(w)).length, 4);
  const m = c.mod ? OPENI_MOD[c.mod] || "" : guessMod(h);
  if (plan.modality !== "any" && m) s += m === plan.modality ? 1.5 : -1.5;
  return s;
}

async function gatherCandidates(plan, tried, stats, B, pass) {
  const q = plan.image_queries;
  const dx = plan.diagnosis_en;
  const it = OPENI_TYPE[plan.modality] || "";
  const modWord = { xray: "x-ray", ct: "CT", mri: "MRI", us: "ultrasound" }[plan.modality] || "";
  const chest = plan.modality === "xray" || plan.modality === "any";
  const jobs = [];

  if (pass === 1) {
    for (const x of new Set([q[0], `${dx} ${modWord}`.trim()])) if (x) jobs.push(commonsSearch(x, B));
    jobs.push(commonsCategory(dx, B));
    jobs.push(wikipediaImages(dx, "en", B));
    jobs.push(openiImages(dx, { coll: "mpx" }, stats, B));
    if (it) jobs.push(openiImages(dx, { it }, stats, B));
    jobs.push(openiImages(dx, {}, stats, B));
    if (chest) jobs.push(openiImages(dx, { coll: "iu" }, stats, B));
  } else {
    for (const x of new Set([q[1], q[2]])) if (x) jobs.push(commonsSearch(x, B));
    jobs.push(wikipediaImages(plan.diagnosis_fr, "fr", B));
    jobs.push(openiImages(dx, { page: 2 }, stats, B));
    if (it) jobs.push(openiImages(q[1] || dx, { it }, stats, B));
    jobs.push(openiImages(q[2] || q[0], {}, stats, B));
  }

  const lists = await Promise.all(jobs);
  const map = new Map();
  const maxLen = Math.max(...lists.map((l) => l.length), 0);
  for (let i = 0; i < maxLen; i++) {
    for (const l of lists) {
      const it2 = l[i];
      if (!it2 || tried.has(it2.url) || map.has(it2.url)) continue;
      if (CAPTION_BAD.test(it2.hint || "")) continue;
      map.set(it2.url, it2);
    }
  }
  const all = [...map.values()];
  const kws = keywordsOf(plan);
  all
    .map((c, i) => ({ c, i, s: scoreCand(c, kws, plan) }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .forEach((x, k) => (all[k] = x.c));
  for (const c of all) stats.src[c.src] = (stats.src[c.src] || 0) + 1;
  return all.slice(0, MAX_CANDIDATES_PASS);
}

// ---------- التحقق بالرؤية (فحص أعمى) + تحكيم ----------
async function visionDescribe(env, blob) {
  if (blob.size > VISION_MAX_BYTES) throw new Error("كبيرة للفحص");
    const dataUrl = await blobToDataUrl(blob);
  const out = await visionChat(env, { prompt: VISION_PROMPT, dataUrl, maxTokens: 2000, timeoutMs: 15000 });
  const v = parseJson(out);
  if (!v) throw new Error("رد رؤية غير مفهوم");
  return v;
}

function normMod(m) {
  m = String(m || "").toLowerCase();
  if (/x-?ray|radiograph/.test(m)) return "xray";
  if (/ultraso|sonograph|^us$/.test(m)) return "us";
  return m;
}

function rejectReason(v, plan) {
  if (v.is_medical_imaging !== true) return "ليست أشعة";
  if (v.is_book_scan_or_drawing === true) return "كتاب/رسم";
  if (v.text_reveals_diagnosis === true) return "نص يكشف التشخيص";
  if ((Number(v.quality) || 0) < 4) return "جودة ضعيفة";
  const age = String(v.age_group || "unknown");
  if (plan.age_group === "adult" && (age === "child" || age === "infant")) return "عمر لا يناسب";
  if (plan.age_group !== "adult" && age === "adult") return "عمر لا يناسب";
  return null;
}

async function judgeFit(env, plan, items) {
  const list = items
    .map(
      (x, i) =>
        `#${i}: modality=${x.v.modality}; findings=${x.v.findings}; likely=${(Array.isArray(x.v.top_diagnoses) ? x.v.top_diagnoses : []).join(" | ")}` +
        (x.c.caption ? `; source_caption=${trunc(x.c.caption, 260)}` : "")
    )
    .join("\n");
  const prompt = `TARGET DIAGNOSIS: ${plan.diagnosis_en} (${plan.diagnosis_fr})
Preferred modality: ${plan.modality} (lower the rating if a different modality makes the image less useful).
Below are descriptions of candidate medical images. The visual descriptions were written BLIND (the describer did not know the target). Some candidates also include source_caption, written by the image authors: treat it as reliable evidence about what the image shows.
Rate how likely each image really shows the target diagnosis: 9-10 classic clear example, 7-8 consistent, 4-6 uncertain, 0-3 different or unrelated. Be strict.
${list}
Reply ONLY with JSON: {"ratings":[{"i":0,"fit":0}]}`;
  const out = await askGroq(env, "You are a strict radiologist.", prompt, 700, true, 10000);
  const r = parseJson(out);
  const ratings = Array.isArray(r?.ratings) ? r.ratings : [];
  const fits = new Array(items.length).fill(0);
  for (const x of ratings) {
    const i = Number(x.i);
    if (Number.isInteger(i) && i >= 0 && i < items.length) fits[i] = Number(x.fit) || 0;
  }
  return fits;
}

// جولة بحث واحدة: جمع، فحص، تحكيم
async function runPass(env, plan, tried, deadline, stats, B, pass) {
  const cands = await gatherCandidates(plan, tried, stats, B, pass);
  for (const c of cands) tried.add(c.url);
  stats.cands += cands.length;

  const valid = [];
  let stop = false;
  let idx = 0;
  const worker = async () => {
    while (!stop && idx < cands.length) {
      if (valid.length >= ENOUGH_VALID || B.left <= 4) return;
      const c = cands[idx++];
      try {
        c.blob = await downloadImage(c.url, B);
        stats.downloaded++;
      } catch (e) {
        stats.err ||= `تحميل: ${trunc(e.message, 60)}`;
        continue;
      }
      if (B.left <= 3) {
        c.blob = null;
        return;
      }
      B.left--;
      try {
        const v = await visionDescribe(env, c.blob);
        stats.described++;
        const why = rejectReason(v, plan);
        if (why) {
          stats.rejects[why] = (stats.rejects[why] || 0) + 1;
          c.blob = null;
        } else valid.push({ c, v });
      } catch (e) {
        stats.err ||= `رؤية: ${trunc(e.message, 120)}`;
        c.blob = null;
      }
    }
  };
  const work = Promise.all(Array.from({ length: POOL }, worker));
  await Promise.race([work, new Promise((r) => setTimeout(r, Math.max(2500, deadline - Date.now())))]);
  stop = true;

  const snap = [...valid];
  stats.valid += snap.length;
  if (!snap.length) return { pick: null, weak: false };

  B.left--;
  let fits;
  try {
    fits = await judgeFit(env, plan, snap);
  } catch (e) {
    stats.err ||= `تحكيم: ${trunc(e.message, 120)}`;
    return { pick: null, weak: false };
  }
  let bi = 0;
  fits.forEach((f, i) => {
    if (f > fits[bi]) bi = i;
  });
  stats.best = Math.max(stats.best, fits[bi]);
  const best = snap[bi];
  const pick = {
    url: best.c.url,
    blob: best.c.blob,
    credit: best.c.credit,
    caption: best.c.caption || "",
    v: best.v,
    fit: fits[bi],
  };
  if (fits[bi] >= 8) return { pick, weak: false };
  if (fits[bi] >= 5) return { pick, weak: true };
  return { pick: null, weak: false };
}

async function findVerifiedImage(env, plan, exclude, t0) {
  const stats = {
    src: { wiki: 0, wp: 0, openi: 0 },
    cands: 0, downloaded: 0, described: 0, valid: 0, best: 0, rejects: {}, err: "", openiErr: "", passes: 0,
  };
  const B = { left: IMAGE_CALL_BUDGET };
  const tried = new Set(exclude);
  let result = { pick: null, weak: false };

  for (let pass = 1; pass <= 2 && !result.pick; pass++) {
    if (pass === 2 && (Date.now() - t0 > PASS2_DEADLINE_MS - 8000 || B.left < 12)) break;
    stats.passes = pass;
    result = await runPass(env, plan, tried, t0 + (pass === 1 ? PASS1_DEADLINE_MS : PASS2_DEADLINE_MS), stats, B, pass);
  }
  return { pick: result.pick, weak: result.weak, stats };
}

// للسجل فقط (wrangler tail) ولا يُعرض في تلجرام
function diagText(s) {
  const rej = Object.entries(s.rejects)
    .map(([k, n]) => `${k}:${n}`)
    .join("، ");
  const sr = s.src || {};
  return (
    `🔧 جولات ${s.passes} | مرشحون ${s.cands} (Commons ${sr.wiki || 0} / Wikipedia ${sr.wp || 0} / Open-i ${sr.openi || 0})` +
    ` | حُمّلت ${s.downloaded} | فُحصت ${s.described} | صالحة ${s.valid} | أفضل تقييم ${s.best}/10` +
    (rej ? ` | مرفوضة: ${rej}` : "") +
    (s.err ? ` | خطأ: ${s.err}` : "") +
    (s.openiErr ? ` | Open-i: ${s.openiErr}` : "")
  );
}

// ---------- حالة مع صورة ----------
async function publishCase(env, chatId, plan, source, found, opts = {}) {
  const { pick, weak } = found;
  const seed = makeSeed(pick.v?.age_group === "child" || pick.v?.age_group === "infant" ? pick.v.age_group : "adult");

  const out = await askGroq(
    env,
    "Tu es un enseignant en médecine précis et rigoureux.",
    casePrompt(plan, source, pick.v, pick.fit, pick.caption, seed),
    2500,
    true,
    25000
  );
  const c = parseJson(out);
  if (!c?.case || !c?.answer) throw new Error("فشل توليد الحالة، أعد المحاولة");

  const id = Date.now().toString(36) + Math.floor(Math.random() * 1000).toString(36);
  await env.CASES.put(
    `ecos:${id}`,
    JSON.stringify({
      answer: c.answer,
      caseText: c.case,
      qs: asArr(c.questions).slice(0, 5),
      findings: pick.v?.findings || "",
      credit: pick.credit || "",
      weak: !!weak,
      plan,
      source: String(source || "").slice(0, 5000),
      used: [...(opts.used || []), pick.url].slice(-30),
    }),
    { expirationTtl: 60 * 60 * 24 * 7 }
  );

  const nq = asArr(c.questions).length;
  const full = `📋 ECOS / QROC\n\n${c.case}\n\n❓ ${nq} أسئلة، اضغط الزر لتبدأ جلستك الخاصة.`;
  const keyboard = {
    inline_keyboard: [
      [{ text: "🎯 ابدأ الأسئلة", callback_data: `esx:${id}` }],
      [
        { text: "✅ Réponse", callback_data: `ans:${id}` },
        { text: "🖼 صورة أخرى", callback_data: `img:${id}` },
      ],
    ],
  };
  const replyParams = opts.replyTo ? { reply_parameters: { message_id: opts.replyTo } } : {};

  if (opts.beforeSend) await opts.beforeSend();

  if (full.length <= 1024) {
    await sendImage(env, chatId, pick.blob, full, { reply_markup: keyboard, ...replyParams });
  } else {
    await sendImage(env, chatId, pick.blob, "📋 ECOS / QROC", replyParams);
    await tg(env, "sendMessage", { chat_id: chatId, text: trunc(full, 4000), reply_markup: keyboard });
  }
}

// ---------- حالة بدون صورة (جودة عالية + تنويع) ----------
function slugOf(s) {
  return String(s || "x").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").slice(0, 40);
}

async function publishTextCase(env, chatId, topic, source, opts = {}) {
  const t0 = opts.t0 || Date.now();
  const seed = makeSeed("any");
  const slug = slugOf(topic);

  let avoid = [];
  if (opts.useRecent) {
    try {
      const r = await env.CASES.get(`recent:${slug}`);
      if (r) avoid = JSON.parse(r);
    } catch {}
  }

  const prompt = textCasePrompt(topic, source, seed, avoid);
  let c = null;
  let lastErr = null;
  for (let attempt = 0; attempt < 2 && !c; attempt++) {
    if (attempt === 1 && Date.now() - t0 > 38000) break;
    try {
      const out = await askGroq(env, TEXT_SYSTEM, prompt, 5000, true, 30000, {
        temperature: 0.8,
        effort: attempt === 0 ? "medium" : "low",
      });
      const p = parseJson(out);
      if (p?.case && p?.answer) c = p;
    } catch (e) {
      lastErr = e;
    }
  }
  if (!c) throw new Error(lastErr ? lastErr.message : "فشل توليد الحالة، أعد المحاولة");

  if (opts.useRecent) {
    try {
      const entry = trunc(`${seed.angle} | ${seed.sex} ${seed.age} | ${String(c.case).slice(0, 110)}`, 220);
      await env.CASES.put(`recent:${slug}`, JSON.stringify([...avoid, entry].slice(-6)), {
        expirationTtl: 60 * 60 * 24 * 30,
      });
    } catch {}
  }

  const id = Date.now().toString(36) + Math.floor(Math.random() * 1000).toString(36);
  await env.CASES.put(
    `ecos:${id}`,
    JSON.stringify({
      answer: c.answer,
      caseText: c.case,
      qs: asArr(c.questions).slice(0, 5),
      findings: "",
      credit: "",
      weak: false,
      mode: opts.plan ? "fallback" : "text",
      topic,
      plan: opts.plan || null,
      source: String(source || "").slice(0, 5000),
      used: opts.used || [],
    }),
    { expirationTtl: 60 * 60 * 24 * 7 }
  );

  const nq = asArr(c.questions).length;
  const full = `📋 ECOS / QROC${opts.plan ? "" : " — sans image"}\n\n${c.case}\n\n❓ ${nq} أسئلة، اضغط الزر لتبدأ جلستك الخاصة.`;
  const keyboard = {
    inline_keyboard: [
      [{ text: "🎯 ابدأ الأسئلة", callback_data: `esx:${id}` }],
      [
        { text: "✅ Réponse", callback_data: `ans:${id}` },
        opts.plan
          ? { text: "🖼 صورة أخرى", callback_data: `img:${id}` }
          : { text: "🔁 فكرة أخرى", callback_data: `again:${id}` },
      ],
    ],
  };
  const replyParams = opts.replyTo ? { reply_parameters: { message_id: opts.replyTo } } : {};

  if (opts.beforeSend) await opts.beforeSend();
  await tg(env, "sendMessage", { chat_id: chatId, text: trunc(full, 4000), reply_markup: keyboard, ...replyParams });
}

// ---------- /ecos ----------
const NO_IMG_TEST = /(sans[\s-]*(image|photo|imagerie)|no[\s-]*(image|photo)|text[\s-]*only|بدون\s*صور[ةه]?|بلا\s*صور[ةه]?|دون\s*صور[ةه]?)/i;
const NO_IMG_G = /(sans[\s-]*(image|photo|imagerie)|no[\s-]*(image|photo)|text[\s-]*only|بدون\s*صور[ةه]?|بلا\s*صور[ةه]?|دون\s*صور[ةه]?)/gi;

async function sendEcos(env, msg, args, reply) {
  const t0 = Date.now();
  const chatId = msg.chat.id;
  const rt = msg.reply_to_message;
  const noImage = NO_IMG_TEST.test(args);
  let topic = args.replace(NO_IMG_G, " ").replace(/\s+/g, " ").trim();
  let source = "";

  const wait = await reply(
    noImage ? "⏳ جاري كتابة الحالة (بدون صورة)..." : "⏳ جاري إنشاء الحالة والبحث عن صورة مناسبة والتحقق منها..."
  );
  if (!wait?.ok) throw new Error("فشل إرسال رسالة الانتظار: " + trunc(wait?.description, 120));
  const waitId = wait.result?.message_id;

  const secs = () => Math.round((Date.now() - t0) / 1000);
  const step = (t) =>
    waitId
      ? tg(env, "editMessageText", { chat_id: chatId, message_id: waitId, text: `${t} (${secs()}s)` }).catch(() => {})
      : null;
  const beforeSend = async () => {
    if (waitId) await tg(env, "deleteMessage", { chat_id: chatId, message_id: waitId });
  };

  try {
    const f = fileOf(rt);
    if (f) {
      const pr = fileProblem(f);
      if (pr) throw new Error(pr.replace("⚠️ ", ""));
      source = await getPdfText(env, f);
      if (!topic) topic = "cas clinique basé sur ce cours";
    } else if (rt?.text || rt?.caption) {
      source = (rt.text || rt.caption).slice(0, MAX_CHARS);
      if (!topic) topic = "cas clinique basé sur ce texte";
    }
    if (!topic) topic = TOPICS[Math.floor(Math.random() * TOPICS.length)];

    // وضع «sans image»: حالة نصية عالية الجودة ومتنوعة
    if (noImage) {
      await publishTextCase(env, chatId, topic, source, { useRecent: true, t0, beforeSend });
      return;
    }

    await step("⏳ 1/2 تخطيط الحالة...");
    const plan = await makePlan(env, topic, source);

    await step("⏳ 2/2 البحث عن الصور والتحقق منها...");
    const found = await findVerifiedImage(env, plan, [], t0);
    console.log(diagText(found.stats));

    if (found.pick) {
      await publishCase(env, chatId, plan, source, found, { beforeSend });
    } else {
      // لم نجد صورة موثوقة: حالة نصية عالية الجودة، ويبقى زر «صورة أخرى»
      await publishTextCase(env, chatId, `${plan.diagnosis_fr} (${plan.diagnosis_en})`, source, {
        plan,
        t0,
        beforeSend,
      });
    }
  } catch (e) {
    const err = `❌ خطأ (${secs()}s): ${trunc(e.message, 300)}`;
    if (waitId) await tg(env, "editMessageText", { chat_id: chatId, message_id: waitId, text: err });
    else await reply(err);
  }
}


// ================== جلسة ECOS: سؤال بسؤال (نص أو صوت) لكل شخص جلسته ==================
const ES_MARK = "🎯 ECOS";
const ES_TTL = 60 * 60 * 3;
const esKey = (chatId, uid) => `es:${chatId}:${uid}`;
const esSave = (env, chatId, s) =>
  env.CASES.put(esKey(chatId, s.uid), JSON.stringify(s), { expirationTtl: ES_TTL });

const esKb = (uid) => ({
  inline_keyboard: [
    [
      { text: "⏭ تخطي", callback_data: `esk:skip:${uid}` },
      { text: "✅ إنهاء وتقييم", callback_data: `esk:fin:${uid}` },
    ],
    [{ text: "❌ إلغاء", callback_data: `esk:cancel:${uid}` }],
  ],
});

async function esAsk(env, chatId, s) {
  const r = await tg(env, "sendMessage", {
    chat_id: chatId,
    text:
      `${ES_MARK} — ${s.name} (${s.i + 1}/${s.qs.length})\n\n${s.qs[s.i]}\n\n` +
      `✍️ اكتب إجابتك أو 🎤 سجّلها صوتاً (في المجموعات: رد على هذه الرسالة)`,
    reply_markup: esKb(s.uid),
    ...(s.caseMsg ? { reply_parameters: { message_id: s.caseMsg } } : {}),
  });
  s.qmsg = r?.result?.message_id || 0;
}

async function esNext(env, chatId, s) {
  if (s.qmsg) {
    await tg(env, "editMessageReplyMarkup", {
      chat_id: chatId, message_id: s.qmsg, reply_markup: { inline_keyboard: [] },
    }).catch(() => {});
  }
  if (s.i >= s.qs.length) return void (await esFinish(env, chatId, s));
  await esAsk(env, chatId, s);
  await esSave(env, chatId, s);
}

function esEvalPrompt(c, s) {
  const qa = s.qs
    .map((q, i) => `Q${i + 1}: ${q}\nRéponse de l'étudiant: ${s.a[i] || "(pas de réponse)"}`)
    .join("\n\n");
  return `Tu es examinateur d'ECOS. Évalue les réponses d'un étudiant à une station.
CAS: ${c.caseText || ""}
${c.findings ? `CONSTATATIONS D'IMAGERIE: ${c.findings}\n` : ""}
RÉPONSE DE RÉFÉRENCE (la vérité): ${c.answer}

${qa}

Règles: compare chaque réponse à la référence uniquement; une réponse vide vaut 0; sois précis et bienveillant. Les réponses peuvent être en arabe, français ou mélange (transcription vocale possible, tolère les fautes de transcription).
Écris les commentaires en arabe simple, en gardant les termes médicaux en français.
Réponds UNIQUEMENT avec un objet JSON:
{"items":[{"ok":"oui ou partiel ou non","comment":"ce qui est juste/manquant (max 200 car.)"}],"score":0,"tip":"un conseil en une phrase"}
(un item par question, dans l'ordre; score = note sur 10)`;
}

async function esFinish(env, chatId, s) {
  await env.CASES.delete(esKey(chatId, s.uid)).catch(() => {});
  if (!s.a.some(Boolean)) {
    return void (await tg(env, "sendMessage", { chat_id: chatId, text: `${s.name}: لم تجب عن أي سؤال، أُنهيت الجلسة.` }));
  }
  const wait = await tg(env, "sendMessage", { chat_id: chatId, text: `🧪 جاري تقييم ${s.name}...` });
  const waitId = wait?.result?.message_id;
  try {
    const raw = await env.CASES.get(`ecos:${s.id}`);
    if (!raw) throw new Error("انتهت صلاحية الحالة");
    const c = JSON.parse(raw);
    const out = await askGroq(env, TEXT_SYSTEM, esEvalPrompt(c, s), 2500, true, 30000, {
      temperature: 0.2,
      effort: "medium",
    });
    const e = parseJson(out);
    if (!e) throw new Error("فشل التقييم");
    const okMap = { oui: "✅", partiel: "🟡", non: "❌" };
    const items = Array.isArray(e.items) ? e.items : [];

    let txt = `🧪 نتيجة ${s.name}\n⭐ العلامة: ${Number(e.score) || 0}/10\n`;
    s.qs.forEach((q, i) => {
      const it = items[i] || {};
      txt += `\n${okMap[it.ok] || "❔"} ${i + 1}. ${trunc(q, 120)}\n   ✍️ ${trunc(s.a[i] || "(بدون إجابة)", 200)}\n   💬 ${trunc(it.comment || "", 220)}\n`;
    });
    if (e.tip) txt += `\n💡 ${trunc(e.tip, 250)}`;
    txt += `\n\n✅ الحل الصحيح (Réponse)\n\n${c.answer}`;
    if (c.findings) txt += `\n\n📷 تحليل الصورة (آلي): ${c.findings}`;
    if (c.weak) txt += `\n⚠️ تطابق الصورة مع التشخيص غير مؤكد تماماً.`;

    if (waitId) await tg(env, "deleteMessage", { chat_id: chatId, message_id: waitId }).catch(() => {});
    for (const part of splitMessage(txt)) {
      await tg(env, "sendMessage", { chat_id: chatId, text: part, ...(s.caseMsg ? { reply_parameters: { message_id: s.caseMsg } } : {}) });
    }
  } catch (err) {
    const m = `❌ خطأ في التقييم: ${trunc(err.message, 200)}`;
    if (waitId) await tg(env, "editMessageText", { chat_id: chatId, message_id: waitId, text: m }).catch(() => {});
    else await tg(env, "sendMessage", { chat_id: chatId, text: m });
  }
}

// تُستدعى لكل رسالة غير أمر؛ ترجع true إن كانت إجابة لجلسة هذا الشخص
async function esMaybeAnswer(env, msg) {
  const uid = msg.from?.id;
  if (!uid) return false;
  const raw = await env.CASES.get(esKey(msg.chat.id, uid));
  if (!raw) return false;
  const s = JSON.parse(raw);
  // في المجموعات: يجب الرد على رسالة السؤال الخاصة به
  if (msg.chat.type !== "private" && msg.reply_to_message?.message_id !== s.qmsg) return false;

  let text = (msg.text || "").trim();
  const a = audioOf(msg);
  if (!text && a) {
    try {
      text = await getAudioText(env, a, "");
      await tg(env, "sendMessage", {
        chat_id: msg.chat.id,
        text: `🎤 ${trunc(text, 600)}`,
        reply_parameters: { message_id: msg.message_id },
      });
    } catch (e) {
      await tg(env, "sendMessage", {
        chat_id: msg.chat.id,
        text: `❌ تعذر تفريغ الصوت: ${trunc(e.message, 150)}\nأعد التسجيل أو اكتب إجابتك.`,
        reply_parameters: { message_id: msg.message_id },
      });
      return true;
    }
  }
  if (!text) return false;

  s.a[s.i] = trunc(text, 800);
  s.i++;
  await esNext(env, msg.chat.id, s);
  return true;
}

async function esCallback(env, cb) {
  const chatId = cb.message.chat.id;
  const parts = String(cb.data).split(":");
  const ack = (text, alert = false) =>
    tg(env, "answerCallbackQuery", { callback_query_id: cb.id, ...(text ? { text, show_alert: alert } : {}) });

  if (parts[0] === "esx") {
    const id = parts[1];
    const raw = await env.CASES.get(`ecos:${id}`);
    if (!raw) return void (await ack("انتهت صلاحية الحالة", true));
    const c = JSON.parse(raw);
    if (!c.qs?.length) return void (await ack("هذه حالة قديمة، أنشئ حالة جديدة بـ /ecos", true));
    await ack();
    const s = {
      id, uid: cb.from.id, name: cb.from.first_name || "Student",
      i: 0, a: [], qs: c.qs, caseMsg: cb.message.message_id, qmsg: 0,
    };
    await esAsk(env, chatId, s);
    return void (await esSave(env, chatId, s));
  }

  // esk:<act>:<uid>
  const act = parts[1];
  if (String(cb.from.id) !== parts[2]) {
    return void (await ack("🔒 هذه جلسة شخص آخر. اضغط 🎯 ابدأ الأسئلة لتبدأ جلستك", true));
  }
  const raw = await env.CASES.get(esKey(chatId, cb.from.id));
  if (!raw) return void (await ack("انتهت الجلسة", true));
  const s = JSON.parse(raw);

  if (act === "cancel") {
    await env.CASES.delete(esKey(chatId, s.uid)).catch(() => {});
    await ack("أُلغيت");
    return void (await tg(env, "editMessageReplyMarkup", {
      chat_id: chatId, message_id: cb.message.message_id, reply_markup: { inline_keyboard: [] },
    }).catch(() => {}));
  }
  if (act === "fin") {
    await ack("⏳");
    s.i = s.qs.length;
    return void (await esNext(env, chatId, s));
  }
  if (act === "skip") {
    await ack();
    s.a[s.i] = "";
    s.i++;
    return void (await esNext(env, chatId, s));
  }
  await ack();
}


async function handleCallback(env, cb) {
  const data = cb.data || "";
  const chatId = cb.message?.chat?.id;
  if (!chatId) return;

    
  if (data.startsWith("bn:")) return void (await bonusCallback(env, cb));
  if (data === "pay:go") {
    await tg(env, "answerCallbackQuery", { callback_query_id: cb.id });
    return void (await sendPayLink(env, chatId, cb.from.id, cb.message.message_id));
  }
  if (data.startsWith("agc:")) return void (await agentCallback(env, AGENT_DEPS, cb));   if (data.startsWith("fm:")) return void (await fileMenuCallback(env, cb));
  if (data.startsWith("obs:")) return void (await obsCallback(env, cb));
  if (data.startsWith("tl:")) return void (await tltCallback(env, cb));
  if (data.startsWith("ecg:")) return void (await ecgCallback(env, cb));
  if (data.startsWith("mg:")) return void (await mergeCallback(env, cb));
  if (data.startsWith("ch:")) return void (await chCallback(env, cb));
  if (data.startsWith("bc:")) return void (await bcCallback(env, cb));
  if (data.startsWith("cm:")) return void (await chManage(env, cb));
  if (data.startsWith("qb:") || data.startsWith("qq:")) return void (await qbCallback(env, cb));
  if (data.startsWith("esx:") || data.startsWith("esk:")) return void (await esCallback(env, cb));
  if (data.startsWith("lsm:") || data.startsWith("lso:") || data.startsWith("lsn:")) {
    return void (await lessonCallback(env, cb));
  }

  if (data.startsWith("ans:")) {
    await tg(env, "answerCallbackQuery", { callback_query_id: cb.id });
    const raw = await env.CASES.get(`ecos:${data.slice(4)}`);
    if (!raw) {
      return void (await tg(env, "sendMessage", { chat_id: chatId, text: "⌛ انتهت صلاحية هذه الحالة. أنشئ حالة جديدة." }));
    }
    const c = JSON.parse(raw);
    let text = `✅ Réponse\n\n${c.answer}`;
    if (c.findings) text += `\n\n📷 تحليل الصورة المعروضة (آلي): ${c.findings}`;
    if (c.credit) text += `\n🔗 ${c.credit}`;
    if (c.weak) text += `\n⚠️ تطابق الصورة مع التشخيص غير مؤكد تماماً، راجعها مع درسك.`;
    for (const part of splitMessage(text)) {
      await tg(env, "sendMessage", {
        chat_id: chatId,
        text: part,
        reply_parameters: { message_id: cb.message.message_id },
      });
    }
    return;
  }

  if (data.startsWith("again:")) {
    const raw = await env.CASES.get(`ecos:${data.slice(6)}`);
    if (!raw) {
      await tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "انتهت صلاحية الحالة" });
      return;
    }
    await tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "✍️ جاري كتابة فكرة جديدة..." });
    const c = JSON.parse(raw);
    try {
      await publishTextCase(env, chatId, c.topic, c.source || "", {
        useRecent: true,
        t0: Date.now(),
        replyTo: cb.message.message_id,
      });
    } catch (e) {
      await tg(env, "sendMessage", { chat_id: chatId, text: `😕 فشل بناء الحالة: ${trunc(e.message, 200)}` });
    }
    return;
  }

  if (data.startsWith("thx:")) {
    const raw = await env.CASES.get(`thx:${data.slice(4)}`);
    if (!raw) {
      await tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "انتهت صلاحية الحالة" });
      return;
    }
    await tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "🔎 جاري البحث عن صورة أخرى..." });
    const c = JSON.parse(raw);
    const found = await findVerifiedImage(env, c.plan, c.used || [], Date.now());
    console.log(diagText(found.stats));
    if (!found.pick) {
      await tg(env, "sendMessage", { chat_id: chatId, text: "😕 لم أجد صورة أخرى تجتاز التحقق." });
      return;
    }
    try {
      await publishThorax(env, chatId, c.plan, found, {
        lang: c.lang,
        used: c.used || [],
        replyTo: cb.message.message_id,
      });
    } catch (e) {
      await tg(env, "sendMessage", { chat_id: chatId, text: `😕 فشل بناء الشرح: ${trunc(e.message, 200)}` });
    }
    return;
  }

  if (data.startsWith("img:")) {
    const id = data.slice(4);
    const raw = await env.CASES.get(`ecos:${id}`);
    if (!raw) {
      await tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "انتهت صلاحية الحالة" });
      return;
    }
    await tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "🔎 جاري البحث عن صورة أخرى وبناء حالة جديدة لها..." });
    const c = JSON.parse(raw);
    if (!c.plan) return;
    const found = await findVerifiedImage(env, c.plan, c.used || [], Date.now());
    console.log(diagText(found.stats));

    if (!found.pick) {
      await tg(env, "sendMessage", { chat_id: chatId, text: "😕 لم أجد صورة أخرى تجتاز التحقق." });
      return;
    }
    try {
      await publishCase(env, chatId, c.plan, c.source || "", found, {
        used: c.used || [],
        replyTo: cb.message.message_id,
      });
    } catch (e) {
      await tg(env, "sendMessage", { chat_id: chatId, text: `😕 فشل بناء الحالة: ${trunc(e.message, 200)}` });
    }
  }
}

// ---------- /quiz ----------
// f: وصف الملف من fileOf (أو null إن كان المصدر نصاً)
async function doQuiz(env, msg, argsLow, f, msgText, reply, waitId) {
  const chatId = msg.chat.id;
  const diff = parseDiff(argsLow);
  const num = Math.min(Math.max(parseInt(argsLow.match(/\d+/)?.[0] ?? "1", 10), 1), 5);

  // نص المصدر كاملاً (ملف أو رسالة)
  const full = f ? await getPdfFull(env, f) : msgText.slice(0, PDF_STORE_CHARS);

  // الأسئلة السابقة على نفس الملف (لمنع التكرار)
  const key = `qz:${f ? f.file_unique_id : hashStr(msgText)}`;
  let avoid = [];
  try {
    const r = await env.CASES.get(key);
    if (r) avoid = JSON.parse(r);
  } catch {}

  // الدالة التي تنادي Groq
  const effort = diff === "easy" ? "low" : "medium";
  const callLLM = (prompt, o = {}) =>
    askGroq(env, SYSTEM, prompt, 4500, !!o.json, 35000, { temperature: o.temperature ?? 0.4, effort: o.effort ?? effort });

  const quiz = await buildQuiz(callLLM, { n: num, diff, avoid, text: full });
  if (!quiz.length) throw new Error("لم أستطع توليد سؤال جيد من هذا الملف، أعد المحاولة");

  if (waitId) await tg(env, "deleteMessage", { chat_id: chatId, message_id: waitId });

  const asked = [];
  for (const q of quiz) {
    const pr = await tg(env, "sendPoll", {
      chat_id: chatId,
      question: trunc(`${DIFF[diff].icon} ${q.question}`, 300),
      options: q.options.map((o) => trunc(o, 100)),
      type: "quiz",
      correct_option_id: q.correct,
      explanation: trunc(q.explanation || "", 200),
      is_anonymous: false,
      reply_parameters: { message_id: msg.message_id },
    });
    if (pr?.ok) await pollRegister(env, pr.result.poll.id, chatId, q.correct);
    asked.push(trunc(q.fact, 110));
  }

  if (asked.length) {
    try {
      await env.CASES.put(key, JSON.stringify([...avoid, ...asked].slice(-15)), {
        expirationTtl: 60 * 60 * 24 * 30,
      });
    } catch {}
  }
}

// ================== /session : جلسة أسئلة تغطي الملف كله بلا تكرار ==================
function splitSegments(text, count, maxLen = 1800) {
  const t = String(text || "").trim();
  if (!t || count < 1) return [];
  const size = t.length / count;
  const len = Math.min(maxLen, Math.max(Math.ceil(size), 600));
  const out = [];
  for (let i = 0; i < count; i++) {
    let s = Math.floor(i * size + Math.random() * Math.max(0, size - len));
    const nl = t.indexOf("\n", s);
    if (nl > -1 && nl - s < 300) s = nl + 1;
    const seg = t.slice(s, s + len).trim();
    if (seg.length >= 150) out.push(seg);
  }
  return out;
}

function qTokens(q) {
  return new Set(
    norm(`${q.question} ${q.options[q.correct]}`)
      .split(" ")
      .filter((w) => w.length > 3)
  );
}

// تشابه المعنى: تداخل الكلمات المميزة
function isDup(a, b) {
  const A = qTokens(a), B = qTokens(b);
  const m = Math.min(A.size, B.size);
  if (!m) return false;
  let inter = 0;
  for (const w of A) if (B.has(w)) inter++;
  return inter / m >= 0.6;
}

async function sessionBatch(callLLM, segs, diff, avoid) {
  const body = segs.map((s, i) => `[EXCERPT ${i + 1}]\n${s}`).join("\n\n");
  const text =
    `The document is given as ${segs.length} numbered excerpts. Write exactly ONE question per excerpt, in the same order, ` +
    `each question based ONLY on its own excerpt and testing a different fact. If an excerpt has nothing testable, skip it.\n\n${body}`;
  const raw = await callLLM(quizPrompt(segs.length, diff, pickAngles(segs.length), avoid.slice(-15), text), {
    temperature: 0.4,
    json: true,
  });
  return sanitizeQuestions(safeJSON(raw)?.questions, text, avoid);
}

async function doSession(env, msg, args, reply) {
  const chatId = msg.chat.id;
  const rt = msg.reply_to_message;
  const f = fileOf(rt);
  const msgText = rt?.text || rt?.caption || "";

  if (!f && !msgText) {
    return void (await reply("↩️ رد على ملف ثم اكتب:\n/session 10 ← 10 أسئلة تغطي الملف كله\n/session 10 hard ← بمستوى صعب\n(الحد الأقصى 20)"));
  }
  if (f) {
    const pr = fileProblem(f);
    if (pr) return void (await reply(pr));
  }

  const low = args.toLowerCase();
  const diff = parseDiff(low);
  const total = Math.min(Math.max(parseInt(low.match(/\d+/)?.[0] ?? "10", 10), 1), 20);

  const wait = await reply(`⏳ جاري تجهيز ${total} سؤال من كل أجزاء الملف...`);
  const waitId = wait.result?.message_id;
  const t0 = Date.now();

  try {
    const full = f ? await getPdfFull(env, f) : msgText.slice(0, PDF_STORE_CHARS);

    const key = `qz:${f ? f.file_unique_id : hashStr(msgText)}`;
    let avoid = [];
    try {
      const r = await env.CASES.get(key);
      if (r) avoid = JSON.parse(r);
    } catch {}

    const callLLM = (prompt, o = {}) =>
      askGroq(env, SYSTEM, prompt, 4500, !!o.json, 30000, { temperature: o.temperature ?? 0.4 });

    const seen = new Set(avoid.map(norm));
    const pool = [];
    const addUnique = (list) => {
      for (const q of list) {
        const nf = norm(q.fact);
        if (seen.has(nf)) continue;
        if (pool.some((p) => isDup(p, q))) continue;
        seen.add(nf);
        pool.push(q);
      }
    };

    // جولة: تقسيم الملف إلى مقاطع وتوزيعها على دفعات متوازية (بلا تحقق لأجل السرعة)
    const runRound = async (count) => {
      const segs = splitSegments(full, count);
      if (!segs.length) return [];
      const nb = Math.min(6, Math.ceil(segs.length / 5)); // قلّل 6 إلى 4 إن ظهر خطأ 429
      const groups = Array.from({ length: nb }, () => []);
      segs.forEach((s, i) => groups[Math.floor((i * nb) / segs.length)].push(s));
      const res = await Promise.all(
        groups.map((g) => sessionBatch(callLLM, g, diff, [...avoid]).catch(() => []))
      );
      return res.flat();
    };

    // الجولة 1: 30% زيادة للتعويض عما يرفضه الفلتر
    addUnique(await runRound(Math.ceil(total * 1.3)));

    // الجولة 2: تعويض النقص إن بقي وقت
    if (pool.length < total && Date.now() - t0 < 38000) {
      addUnique(await runRound(Math.ceil((total - pool.length) * 2)));
    }

    // اختيار موزع بالتساوي على الملف
    let picked = pool;
    if (pool.length > total) {
      picked = Array.from({ length: total }, (_, i) => pool[Math.floor((i * pool.length) / total)]);
    }

    if (!picked.length) {
      const err = "❌ لم أستطع توليد أسئلة جيدة من هذا الملف، أعد المحاولة";
      if (waitId) await tg(env, "editMessageText", { chat_id: chatId, message_id: waitId, text: err }).catch(() => {});
      else await reply(err);
      return;
    }

    if (waitId) await tg(env, "deleteMessage", { chat_id: chatId, message_id: waitId }).catch(() => {});

    const asked = [];
    let sent = 0;
    for (const q0 of picked) {
      const q = shuffleOptions(q0);
      const pr = await tg(env, "sendPoll", {
        chat_id: chatId,
        question: trunc(`${DIFF[diff].icon} [${sent + 1}/${total}] ${q.question}`, 300),
        options: q.options.map((o) => trunc(o, 100)),
        type: "quiz",
        correct_option_id: q.correct,
        explanation: trunc(q.explanation || "", 200),
        is_anonymous: false,
        reply_parameters: { message_id: msg.message_id },
      });
      if (pr?.ok) {
        await pollRegister(env, pr.result.poll.id, chatId, q.correct);
        sent++;
        asked.push(trunc(q.fact, 110));
      }
      await new Promise((r) => setTimeout(r, 300));
    }

    if (asked.length) {
      try {
        await env.CASES.put(key, JSON.stringify([...avoid, ...asked].slice(-30)), {
          expirationTtl: 60 * 60 * 24 * 30,
        });
      } catch {}
    }

    if (sent < total) {
      await reply(`🏁 أُرسل ${sent} من ${total} سؤال (الباقي لم يجتز فلتر الجودة). اكتب /session ${total - sent} لإكمال الباقي.`);
    } else {
      await reply(`🏁 انتهت الجلسة: ${sent} سؤال تغطي الملف كله. بالتوفيق!`);
    }
  } catch (e) {
    const err = `❌ خطأ: ${trunc(e.message, 300)}`;
    if (waitId) await tg(env, "editMessageText", { chat_id: chatId, message_id: waitId, text: err }).catch(() => {});
    else await reply(err);
  }
}

// ================== /ask : اسأل الدرس ==================
const STOP = new Set([
  "les", "des", "que", "qui", "est", "pour", "dans", "une", "avec", "sur", "par", "pas", "sont", "ces",
  "quel", "quelle", "quels", "quelles", "comment", "pourquoi", "quoi", "donc", "mais", "plus", "cette",
  "the", "and", "for", "that", "this", "what", "how", "why", "with", "are", "does", "which", "from",
  "ماذا", "لماذا", "كيف", "هل", "ماهو", "ماهي", "الذي", "التي", "على", "عن", "هذا", "هذه", "ذلك",
]);

function normTxt(s) {
  return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\u064b-\u065f]/g, "");
}

function tokensOf(s) {
  return [...new Set(normTxt(s).split(/[^a-z0-9\u0600-\u06ff]+/).filter((w) => w.length > 2 && !STOP.has(w)))];
}

function chunkText(t, size = 1400) {
  const out = [];
  let i = 0;
  while (i < t.length) {
    let end = Math.min(i + size, t.length);
    if (end < t.length) {
      const c = Math.max(t.lastIndexOf("\n", end), t.lastIndexOf(". ", end));
      if (c > i + size * 0.5) end = c + 1;
    }
    out.push(t.slice(i, end));
    i = end;
  }
  return out;
}

function pickChunks(chunks, kws, k = 5) {
  const scored = chunks.map((c, i) => {
    const n = normTxt(c);
    let s = 0;
    for (const w of kws) if (n.includes(w)) s += 1 + Math.min(w.length, 10) / 10;
    return { i, s };
  });
  scored.sort((a, b) => b.s - a.s || a.i - b.i);
  const idx = scored.filter((x) => x.s > 0).slice(0, k).map((x) => x.i).sort((a, b) => a - b);
  return { idx, best: scored[0]?.s || 0 };
}

async function keywordsFor(env, question, sample) {
  const out = await askGroq(
    env,
    "You extract search keywords.",
    `Question: ${question}\nDocument excerpt (to detect its language): ${sample}\nGive 8 short search keywords or phrases, written in the SAME language as the document excerpt, including common synonyms, that would help locate the answer inside that document.\nReply ONLY with JSON: {"keywords":["..."]}`,
    300,
    true,
    10000
  );
  const k = parseJson(out)?.keywords;
  return Array.isArray(k) ? k.flatMap((x) => tokensOf(String(x))) : [];
}

function askPrompt(question, excerpts, forced) {
  const lang =
    forced === "ar"
      ? "اكتب الجواب بالعربية البسيطة وأبقِ المصطلحات الطبية كما هي في الدرس."
      : forced === "fr"
      ? "Réponds en français."
      : "LANGUAGE (mandatory): answer in the SAME language as the document excerpts (French excerpts → French, English → English, Arabic → Arabic), even if the question is written in another language.";
  return `Answer the student's question using ONLY the document excerpts below.
${lang}
- If the excerpts do not contain the answer, say so clearly in that language and do not invent anything (no doses, values or facts from outside the excerpts).
- Be concise and well organized. Do not use Markdown (no ** and no #); use dashes and simple emojis.

QUESTION: ${question}

DOCUMENT EXCERPTS:
${excerpts}`;
}

async function doAsk(env, msg, args, reply) {
  const chatId = msg.chat.id;
  const rt = msg.reply_to_message;
  const f = fileOf(rt);
  const msgText = rt?.text || rt?.caption || "";
  const question = trunc(args, 500);

  if (!question) return void (await reply("اكتب سؤالك بعد الأمر، رداً على الملف:\n/ask لماذا يحدث كذا؟"));
  if (!f && !msgText) return void (await reply("↩️ رد على ملف (PDF, Word, PowerPoint, Excel, نص) أو صورة أو رسالة نصية ثم اكتب:\n/ask سؤالك"));
  if (f) {
    const pr = fileProblem(f);
    if (pr) return void (await reply(pr));
  }

  const wait = await reply(f?.kind === "image" ? "🔎 جاري قراءة الصورة والبحث..." : "🔎 جاري البحث في الدرس...");
  const waitId = wait.result?.message_id;

  try {
    const full = f ? await getPdfFull(env, f) : msgText.slice(0, PDF_STORE_CHARS);
    const chunks = chunkText(full);
    let kws = tokensOf(question);
    let { idx } = pickChunks(chunks, kws);

    const arQ = /[\u0600-\u06ff]/.test(question);
    const arDoc = /[\u0600-\u06ff]/.test(full.slice(0, 2000));
    if (!idx.length || (arQ && !arDoc)) {
      try {
        kws = [...new Set([...kws, ...(await keywordsFor(env, question, full.slice(0, 500)))])];
        idx = pickChunks(chunks, kws).idx;
      } catch {}
    }
    if (!idx.length) idx = chunks.slice(0, 4).map((_, i) => i);

    const excerpts = idx.map((i) => chunks[i]).join("\n---\n");
    const forced = /بالعربي|بالعربية/.test(question)
      ? "ar"
      : /بالفرنسي|بالفرنسية|en français/i.test(question)
      ? "fr"
      : "auto";
    const ans = await askGroq(env, SYSTEM, askPrompt(question, excerpts, forced), 1500, false, 25000);

    if (waitId) await tg(env, "deleteMessage", { chat_id: chatId, message_id: waitId });
    for (const part of splitMessage(ans)) await reply(part);
  } catch (e) {
    const err = `❌ خطأ: ${trunc(e.message, 300)}`;
    if (waitId) await tg(env, "editMessageText", { chat_id: chatId, message_id: waitId, text: err });
    else await reply(err);
  }
}

// ================== /patient : مريض افتراضي ==================
const PT_MARK = "🩺";
const PT_TTL = 60 * 60 * 6;
const PT_MAX_TURNS = 40;

const PT_SYSTEM = `Tu es un patient simulé réaliste et cohérent pour l'enseignement de la médecine. Tu ne révèles jamais le diagnostic.`;

const asArr = (x) => (Array.isArray(x) ? x.map((s) => String(s).trim()).filter(Boolean) : []);

function ptPrompt(topic, source, seed) {
  return `Tu es professeur de médecine et tu prépares un patient simulé (standardisé) pour un exercice d'anamnèse.
SUJET: ${topic}
Si le sujet est large, choisis UNE entité précise.
${source ? `COURS DE RÉFÉRENCE (ne le contredis jamais):\n${source.slice(0, 5000)}\n` : ""}
PATIENT: ${seed.sex}, environ ${seed.age}, contexte: ${seed.setting} (ajuste si incompatible avec la pathologie).
Valeurs de départ possibles: ${seed.values}
Langue du patient et de toutes les données: celle du cours fourni; sans cours: français.

Réponds UNIQUEMENT avec un objet JSON:
{
 "diagnosis":"diagnostic exact (en français)",
 "language":"fr ou en ou ar",
 "profile":{
  "name":"prénom","age":"...","sex":"...","job":"...",
  "chief_complaint":"première phrase du patient, avec SES mots (jamais de terme médical ni le diagnostic), 1 à 2 phrases",
  "history_of_illness":"chronologie détaillée: début, mode d'installation, durée, facteurs déclenchants, aggravants, calmants, évolution",
  "symptoms_present":"symptômes présents en détail",
  "symptoms_absent":"symptômes importants ABSENTS (négatifs pertinents)",
  "antecedents":"personnels médicaux et chirurgicaux, allergies",
  "treatments":"médicaments en cours",
  "habits":"tabac, alcool, drogues, voyages, animaux, exposition professionnelle",
  "family":"antécédents familiaux",
  "exam":"constantes chiffrées + examen clinique détaillé",
  "labs":"biologie chiffrée avec unités, cohérente",
  "imaging":"résultats d'imagerie, ECG ou autres examens si demandés",
  "personality":"façon de parler (anxieux, laconique, bavard...)"
 },
 "key_questions":["6 à 8 questions d'anamnèse essentielles"],
 "key_exams":["4 à 6 examens ou gestes essentiels"],
 "management":"conduite à tenir attendue en première intention (une dose seulement si standard et certaine)"
}`;
}

async function startPatient(env, msg, args, reply) {
  const chatId = msg.chat.id;
  const rt = msg.reply_to_message;
  let topic = args.trim();
  let source = "";

  if (/^(stop|end|fin|إنهاء|انهاء)$/i.test(topic)) {
    await env.CASES.delete(`pt:${chatId}`).catch(() => {});
    return void (await reply("🛑 تم إنهاء جلسة المريض."));
  }

  const wait = await reply("🩺 جاري تجهيز المريض...");
  const waitId = wait.result?.message_id;

  try {
    const f = fileOf(rt);
    if (f) {
      const pr = fileProblem(f);
      if (pr) throw new Error(pr.replace("⚠️ ", ""));
      source = await getPdfText(env, f);
      if (!topic) topic = "cas basé sur ce cours";
    } else if (rt?.text || rt?.caption) {
      source = (rt.text || rt.caption).slice(0, MAX_CHARS);
      if (!topic) topic = "cas basé sur ce texte";
    }
    if (!topic) topic = pickOne(TOPICS);

    const out = await askGroq(env, TEXT_SYSTEM, ptPrompt(topic, source, makeSeed("adult")), 3500, true, 30000, {
      temperature: 0.8,
      effort: "medium",
    });
    const p = parseJson(out);
    if (!p?.diagnosis || !p?.profile?.chief_complaint) throw new Error("فشل تجهيز المريض، أعد المحاولة");

    const s = {
      dx: String(p.diagnosis),
      lang: String(p.language || "fr"),
      profile: p.profile,
      key_questions: asArr(p.key_questions),
      key_exams: asArr(p.key_exams),
      management: String(p.management || ""),
      log: [],
      asked: [],
      turns: 0,
    };
    await env.CASES.put(`pt:${chatId}`, JSON.stringify(s), { expirationTtl: PT_TTL });

    if (waitId) await tg(env, "deleteMessage", { chat_id: chatId, message_id: waitId });
    const pr = p.profile;
    const who = [pr.name, pr.sex, pr.age].filter(Boolean).join("، ");
    await tg(env, "sendMessage", {
      chat_id: chatId,
      text:
        `${PT_MARK} مريض جديد: ${who}${pr.job ? " — " + pr.job : ""}\n\n` +
        `🗣 ${pr.chief_complaint}\n\n` +
        `↩️ رُدّوا على رسالتي هذه بأسئلتكم للمريض (anamnèse)، واطلبوا الفحوصات (examen clinique، bilan، radio...).\n` +
        `✅ وعندما تجهزون اكتبوا: /diag تشخيصكم وخطة العلاج`,
    });
  } catch (e) {
    const err = `❌ خطأ: ${trunc(e.message, 300)}`;
    if (waitId) await tg(env, "editMessageText", { chat_id: chatId, message_id: waitId, text: err });
    else await reply(err);
  }
}

function ptTurnPrompt(s, q) {
  const hist = s.log
    .slice(-10)
    .map((x) => `Étudiant: ${x.q}\n${x.k === "result" ? "Résultat" : "Patient"}: ${x.a}`)
    .join("\n");
  return `Tu joues un PATIENT SIMULÉ face à des étudiants en médecine. Langue: ${s.lang} (celle du patient).
DOSSIER SECRET (ne le récite jamais en bloc): ${JSON.stringify(s.profile)}
DIAGNOSTIC SECRET: ${s.dx}. Ne le prononce jamais, ni ses synonymes, et ne dis jamais "je pense que j'ai...".

RÈGLES:
- Question d'anamnèse: réponds comme le patient, à la première personne, avec des mots simples et selon "personality". Donne UNIQUEMENT ce qui est demandé; une question vague donne une réponse vague. Si l'information n'est pas dans le dossier, réponds de façon plausible et compatible avec le diagnostic, sans contredire le dossier. kind = "speech".
- Examen clinique, bilan, imagerie ou geste demandé: kind = "result", avec des résultats objectifs tirés du dossier (valeurs chiffrées avec unités), sans interprétation ni diagnostic. Examen non pertinent: résultat normal.
- Si l'étudiant propose ou demande le diagnostic: le patient ne sait pas ("c'est vous le docteur"), et invite à utiliser /diag. kind = "speech".
- Message non médical: reste dans le rôle, très brièvement.

HISTORIQUE RÉCENT:
${hist || "(aucun)"}

NOUVEAU MESSAGE DE L'ÉTUDIANT: ${q}

Réponds UNIQUEMENT avec un objet JSON de cette forme: {"kind":"speech" ou "result","text":"..."} (text max 700 caractères)`;
}

async function patientTurn(env, msg, text, reply) {
  const chatId = msg.chat.id;
  const raw = await env.CASES.get(`pt:${chatId}`);
  if (!raw) {
    if (String(msg.reply_to_message?.text || "").startsWith(PT_MARK)) {
      await reply("⌛ انتهت جلسة المريض. ابدأ من جديد بـ /patient");
    }
    return;
  }
  const s = JSON.parse(raw);
  if (s.turns >= PT_MAX_TURNS) return void (await reply("وصلتم الحد الأقصى من الأسئلة. اكتبوا /diag مع تشخيصكم."));

  const q = trunc(text, 400);
  const out = await askGroq(env, PT_SYSTEM, ptTurnPrompt(s, q), 900, true, 20000, { temperature: 0.5 });
  let kind = "speech";
  let ans = out;
  const j = parseJson(out);
  if (j?.text) {
    ans = String(j.text);
    kind = j.kind === "result" ? "result" : "speech";
  }

  s.log = [...s.log, { q, a: trunc(ans, 600), k: kind }].slice(-30);
  s.asked = [...(s.asked || []), trunc(q, 150)].slice(-40);
  s.turns++;
  await env.CASES.put(`pt:${chatId}`, JSON.stringify(s), { expirationTtl: PT_TTL });

  await tg(env, "sendMessage", {
    chat_id: chatId,
    text: trunc(`${PT_MARK} ${kind === "result" ? "📋" : "🗣"} ${ans}`, 4000),
    reply_parameters: { message_id: msg.message_id },
  });
}

function evalPrompt(s, prop) {
  return `Tu es examinateur d'ECOS. Évalue la prestation d'étudiants face à un patient simulé.
DIAGNOSTIC RÉEL: ${s.dx}
DOSSIER: ${JSON.stringify(s.profile)}
QUESTIONS ESSENTIELLES ATTENDUES: ${s.key_questions.join(" | ")}
EXAMENS ESSENTIELS ATTENDUS: ${s.key_exams.join(" | ")}
CONDUITE À TENIR ATTENDUE: ${s.management}

CE QUE LES ÉTUDIANTS ONT DEMANDÉ (${(s.asked || []).length}):
${(s.asked || []).map((x) => "- " + x).join("\n") || "(rien)"}

PROPOSITION FINALE DES ÉTUDIANTS: ${prop}

Langue de la réponse: ${s.lang}.
Règles: base-toi uniquement sur le dossier; ne déclare "oubliée" qu'une question ou un examen essentiel réellement absent de la liste ci-dessus; signale toute proposition dangereuse ou inutile; sois précis et bienveillant.
Réponds UNIQUEMENT avec un objet JSON:
{"diag_ok":"oui ou partiel ou non","score":0,"good":["..."],"missed_questions":["..."],"missed_exams":["..."],"mistakes":["..."],"expected_management":"...","tip":"un conseil en une phrase"}
(score = note sur 10)`;
}

async function endPatient(env, msg, args, reply) {
  const chatId = msg.chat.id;
  const raw = await env.CASES.get(`pt:${chatId}`);
  if (!raw) return void (await reply("لا يوجد مريض نشط. ابدأ بـ /patient"));
  const s = JSON.parse(raw);

  const prop = args.trim();
  if (prop.length < 3) {
    return void (await reply("اكتب تشخيصكم وخطتكم بعد الأمر، مثال:\n/diag pneumothorax spontané — drain thoracique"));
  }

  const wait = await reply("🧪 جاري التقييم...");
  const waitId = wait.result?.message_id;

  try {
    const out = await askGroq(env, TEXT_SYSTEM, evalPrompt(s, prop), 2200, true, 30000, {
      temperature: 0.3,
      effort: "medium",
    });
    const e = parseJson(out);
    if (!e) throw new Error("فشل التقييم، أعد المحاولة");

    const okMap = { oui: "✅", partiel: "🟡", non: "❌" };
    const list = (title, a) => (a.length ? `\n\n${title}\n${a.map((x) => "- " + trunc(x, 220)).join("\n")}` : "");

    let txt =
      `🧪 التقييم\n\n🎯 التشخيص الحقيقي: ${s.dx}\n` +
      `${okMap[e.diag_ok] || "❔"} تشخيصكم: ${trunc(prop, 150)}\n` +
      `⭐ العلامة: ${Number(e.score) || 0}/10`;
    txt += list("✅ أحسنتم في:", asArr(e.good));
    txt += list("❓ أسئلة نسيتموها:", asArr(e.missed_questions));
    txt += list("🔬 فحوصات نسيتموها:", asArr(e.missed_exams));
    txt += list("⚠️ أخطاء أو اقتراحات غير مناسبة:", asArr(e.mistakes));
    if (e.expected_management) txt += `\n\n💊 الخطة المتوقعة:\n${trunc(String(e.expected_management), 700)}`;
    if (e.tip) txt += `\n\n💡 ${trunc(String(e.tip), 250)}`;

    if (waitId) await tg(env, "deleteMessage", { chat_id: chatId, message_id: waitId });
    for (const part of splitMessage(txt)) await reply(part);
    await env.CASES.delete(`pt:${chatId}`).catch(() => {});
  } catch (err) {
    const m = `❌ خطأ: ${trunc(err.message, 300)}`;
    if (waitId) await tg(env, "editMessageText", { chat_id: chatId, message_id: waitId, text: m });
    else await reply(m);
  }
}

// ================== /thorax : télé-thorax مع شرح مفصل ==================
const THORAX_TOPICS = [
  "pneumonie lobaire", "pneumothorax", "épanchement pleural", "œdème aigu du poumon",
  "tuberculose pulmonaire", "cancer bronchique", "BPCO emphysème", "atélectasie",
  "cardiomégalie", "sarcoïdose", "SDRA", "pneumopéritoine", "pneumonie nosocomiale",
];

function thoraxPrompt(plan, v, fit, caption, lang) {
  const langLine =
    lang === "ar"
      ? "اكتب بالعربية البسيطة، وأبقِ المصطلحات الطبية بالفرنسية بين قوسين."
      : "Écris en français médical précis.";
  return `Tu es professeur de radiologie et tu commentes un télé-thorax devant des étudiants en médecine.
${langLine}

IMAGE RÉELLE (analysée par IA). Modalité: ${v.modality}. Âge apparent: ${v.age_group}.
Constatations visibles: ${v.findings}
Diagnostics les plus probables (analyse aveugle): ${(Array.isArray(v.top_diagnoses) ? v.top_diagnoses : []).join(" | ")}
${caption ? `Légende d'origine (auteurs): ${trunc(caption, 300)}\n` : ""}DIAGNOSTIC CIBLE: ${plan.diagnosis_fr} (${plan.diagnosis_en})
${
  Number(fit) >= 8
    ? "L'image correspond bien au diagnostic cible."
    : "ATTENTION: correspondance incertaine. N'affirme que ce qui figure dans les constatations et précise que le diagnostic doit être confirmé (clinique, biologie, scanner)."
}

RÈGLES:
- Décris UNIQUEMENT ce qui figure dans les constatations ci-dessus. Pour une structure non mentionnée, écris "non précisé: à vérifier sur l'image". N'invente aucun signe, aucune mesure.
- Ne cite aucune valeur chiffrée qui ne soit pas standard et certaine.
- Pas de Markdown.

Réponds UNIQUEMENT avec un objet JSON:
{
 "technique":"incidence probable, qualité (inspiration, rotation, pénétration) selon l'image (max 300 car.)",
 "description":["lecture méthodique, un élément par ligne: parties molles et squelette | plèvre et culs-de-sac | parenchyme pulmonaire | hiles et médiastin | silhouette cardiaque | coupoles diaphragmatiques | dispositifs éventuels"],
 "interpretation":"synthèse du syndrome radiologique (alvéolaire, interstitiel, pleural, pariétal, médiastinal...) et signes nommés (max 600 car.)",
 "diagnostic":"diagnostic le plus probable avec arguments (max 500 car.)",
 "differentials":["2 à 3 diagnostics différentiels, chacun avec le critère qui le distingue"],
 "next_steps":["examens complémentaires et conduite à tenir de première intention"],
 "pitfalls":["2 à 3 pièges de lecture ou points clés d'examen"]
}`;
}

async function publishThorax(env, chatId, plan, found, opts = {}) {
  const { pick, weak } = found;
  const out = await askGroq(
    env,
    "Tu es un professeur de radiologie rigoureux.",
    thoraxPrompt(plan, pick.v, pick.fit, pick.caption, opts.lang || "fr"),
    3500,
    true,
    30000,
    { temperature: 0.4, effort: "medium" }
  );
  const j = parseJson(out);
  if (!j?.description || !j?.diagnostic) throw new Error("فشل توليد الشرح، أعد المحاولة");

  const id = Date.now().toString(36) + Math.floor(Math.random() * 1000).toString(36);
  await env.CASES.put(
    `thx:${id}`,
    JSON.stringify({
      plan,
      lang: opts.lang || "fr",
      used: [...(opts.used || []), pick.url].slice(-30),
    }),
    { expirationTtl: 60 * 60 * 24 * 7 }
  );

  const list = (a) => asArr(a).map((x) => "- " + trunc(x, 400)).join("\n");
  let txt =
    `⚙️ TECHNIQUE ET QUALITÉ\n${trunc(j.technique, 350)}\n\n` +
    `🔍 DESCRIPTION DÉTAILLÉE\n${list(j.description)}\n\n` +
    `🧠 INTERPRÉTATION\n${trunc(j.interpretation, 700)}\n\n` +
    `🎯 DIAGNOSTIC\n${trunc(j.diagnostic, 600)}\n\n` +
    `🔀 DIAGNOSTICS DIFFÉRENTIELS\n${list(j.differentials)}\n\n` +
    `💊 CONDUITE À TENIR\n${list(j.next_steps)}\n\n` +
    `⚠️ PIÈGES ET POINTS CLÉS\n${list(j.pitfalls)}`;
  if (weak) txt += `\n\n⚠️ تطابق الصورة مع التشخيص غير مؤكد تماماً، راجعها مع درسك.`;

  const keyboard = {
    inline_keyboard: [[{ text: "🩻 صورة أخرى", callback_data: `thx:${id}` }]],
  };
  const replyParams = opts.replyTo ? { reply_parameters: { message_id: opts.replyTo } } : {};

  if (opts.beforeSend) await opts.beforeSend();
  await sendImage(env, chatId, pick.blob, trunc(`🩻 Télé-thorax\n🔗 ${pick.credit || ""}`, 1000), {
    reply_markup: keyboard,
    ...replyParams,
  });
  for (const part of splitMessage(txt)) {
    await tg(env, "sendMessage", { chat_id: chatId, text: part });
  }
}

async function sendThorax(env, msg, args, reply) {
  const t0 = Date.now();
  const chatId = msg.chat.id;
  const lang = /\bar\b|عربي|بالعربية/i.test(args) ? "ar" : "fr";
  let topic = args.replace(/\bar\b|عربي|بالعربية|\bfr\b/gi, " ").replace(/\s+/g, " ").trim();
  if (!topic) topic = pickOne(THORAX_TOPICS);

  const wait = await reply("⏳ جاري البحث عن صورة télé-thorax والتحقق منها...");
  if (!wait?.ok) throw new Error("فشل إرسال رسالة الانتظار");
  const waitId = wait.result?.message_id;
  const secs = () => Math.round((Date.now() - t0) / 1000);
  const beforeSend = async () => {
    if (waitId) await tg(env, "deleteMessage", { chat_id: chatId, message_id: waitId });
  };

  try {
    const plan = await makePlan(env, `${topic} (télé-thorax, radiographie du thorax)`, "");
    plan.modality = "xray";
    plan.image_queries = plan.image_queries.map((q) =>
      /x-?ray|radiograph/i.test(q) ? q : `${q} chest x-ray`
    );

    const found = await findVerifiedImage(env, plan, [], t0);
    console.log(diagText(found.stats));
    if (!found.pick) throw new Error("لم أجد صورة télé-thorax موثوقة لهذا الموضوع، جرّب موضوعاً آخر");

    await publishThorax(env, chatId, plan, found, { lang, beforeSend });
  } catch (e) {
    const err = `❌ خطأ (${secs()}s): ${trunc(e.message, 300)}`;
    if (waitId) await tg(env, "editMessageText", { chat_id: chatId, message_id: waitId, text: err });
    else await reply(err);
  }
}

// ================== أدوات مشتركة لـ /sos /vs /schema ==================
// عينة موزعة على الملف كله (لا أول صفحات فقط)
function spreadSample(full, total = 14000) {
  if (full.length <= total) return full;
  const chunks = chunkText(full, 1200);
  const n = Math.max(1, Math.floor(total / 1200));
  if (chunks.length <= n) return chunks.join("\n");
  const out = [];
  for (let i = 0; i < n; i++) out.push(chunks[Math.floor((i * chunks.length) / n)]);
  return out.join("\n");
}

// نص المصدر من الرسالة المردود عليها: أي ملف مدعوم، أو صورة، أو نص
async function getSource(env, rt) {
  const f = fileOf(rt);
  if (f) {
    const pr = fileProblem(f);
    if (pr) throw new Error(pr.replace("⚠️ ", ""));
    return await getPdfFull(env, f);
  }
  const t = rt?.text || rt?.caption || "";
  return t ? t.slice(0, PDF_STORE_CHARS) : "";
}

const isArabicText = (s) => (String(s).match(/[\u0600-\u06ff]/g) || []).length > 40;
const AR_FLAG = /\bar\b|عربي|بالعربية/i;
const escHtml = (s) =>
  String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// ================== /sos : وضع الطوارئ ==================
function parseMinutes(a) {
  const s = a.toLowerCase();
  if (/ساعتين/.test(s)) return 120;
  let m = s.match(/(\d+(?:[.,]\d+)?)\s*(h|heures?|hours?|ساع\S*)/);
  if (m) return Math.round(parseFloat(m[1].replace(",", ".")) * 60);
  m = s.match(/(\d+)\s*(min\S*|د\S*)/);
  if (m) return parseInt(m[1], 10);
  m = s.match(/\d+/);
  if (m) {
    const n = parseInt(m[0], 10);
    return n <= 12 ? n * 60 : n;
  }
  return 120;
}

function sosPrompt(min, lang, text) {
  const budget = Math.round(min * 0.85);
  return `EMERGENCY REVISION MODE. The student has only ${min} minutes before the exam.
Select ONLY the high-yield content (most likely to be asked, most points per minute) from the DOCUMENT. Drop details and rare exceptions.
Split the work into 4 to 7 sections ordered by priority (most important first). Each section heading must contain its time budget, written in the document's language, e.g. "## 1. Title (20 min)". The budgets must add up to about ${budget} minutes; the rest is for a final quick read.
Under each heading: 3 to 6 short bullets (definitions, classifications, key signs, treatment, numbers that appear in the document), each max 160 characters.
Last section: a heading meaning "Do not revise now" (in the document's language) with 2 to 4 low-yield topics to skip.
${langRule(lang)}
FORMAT (strict, it will be rendered into a PDF):
- First line: "# " followed by a short title.
- Section headings: lines starting with "## ".
- Bullets: lines starting with "- ".
- No bold, no asterisks, no tables, no emojis, no other Markdown.

DOCUMENT:
${text}`;
}

async function doSos(env, msg, args, reply) {
  const chatId = msg.chat.id;
  const rt = msg.reply_to_message;
  const f = fileOf(rt);
  if (!f && !(rt?.text || rt?.caption)) {
    return void (await reply("↩️ رد على ملف أو صورة أو نص بـ:\n/sos ← ساعتان (افتراضي)\n/sos 90 ← 90 دقيقة\n/sos 3h ← 3 ساعات\nأضف fr أو ar لفرض اللغة"));
  }
  const wait = await reply("🆘 جاري استخراج الأهم فقط...");
  const waitId = wait.result?.message_id;
  try {
    const full = await getSource(env, rt);
    if (!full) throw new Error("لا يوجد نص");
    const min = Math.min(Math.max(parseMinutes(args), 20), 600);
    const lang = /\bfr\b|français|فرنسي/i.test(args) ? "fr" : AR_FLAG.test(args) ? "ar" : "auto";
    const answer = await askGroq(env, SYSTEM, sosPrompt(min, lang, spreadSample(full)), 3500, false, 30000, {
      effort: "medium",
    });
    if (waitId) await tg(env, "deleteMessage", { chat_id: chatId, message_id: waitId });

    const note = `🆘 خطة ${min} دقيقة. خذ نفساً، هذا يكفي للنجاح، لا تحتاج كل الدرس.`;
    if (isArabicText(answer)) {
      const plain = answer.replace(/^#{1,6}\s+/gm, "").replace(/\*\*/g, "");
      for (const part of splitMessage(`${note}\n\n${plain}`)) await reply(part);
    } else {
      const base = f?.name?.replace(/\.[a-z0-9]+$/i, "") || "";
      const bytes = await buildExplainPdf(answer, base, `SOS ${min} min`);
      await sendPdf(env, chatId, bytes, `${slugOf(base || "sos")}-sos.pdf`, note, msg.message_id);
    }
  } catch (e) {
    const err = `❌ خطأ: ${trunc(e.message, 300)}`;
    if (waitId) await tg(env, "editMessageText", { chat_id: chatId, message_id: waitId, text: err });
    else await reply(err);
  }
}

// ================== /vs : جدول الفروق ==================
function vsPrompt(a, b, excerpts, ar) {
  const lang = ar
    ? "اكتب كل الخلايا والعناوين بالعربية البسيطة، وأبقِ المصطلحات الطبية بالفرنسية بين قوسين."
    : "Écris en français médical précis.";
  return `Tu es professeur de médecine. Construis un tableau de DIAGNOSTIC DIFFÉRENTIEL entre deux entités pour des étudiants.
ENTITÉ A: ${a}
ENTITÉ B: ${b}
${lang}
${excerpts ? `EXTRAITS DU COURS (prioritaires, ne les contredis jamais):\n${excerpts}\n` : "Pas de cours fourni: base-toi sur des connaissances médicales classiques et sûres; reste qualitatif si tu n'es pas certain d'un chiffre, d'un seuil ou d'une dose."}
Critères (adapte-les, 6 à 8 lignes): définition ou mécanisme; terrain et facteurs de risque; signes cliniques; biologie; imagerie; traitement de première intention; complications.
Chaque cellule: max 140 caractères, concrète, sans Markdown.
Réponds UNIQUEMENT avec un objet JSON:
{"rows":[{"crit":"...","a":"...","b":"..."}],"discriminant":"LE signe ou examen qui tranche entre A et B (max 200 car.)","trap":"piège classique de confusion (max 200 car.)"}`;
}

async function doVs(env, msg, args, reply) {
  const chatId = msg.chat.id;
  const ar = AR_FLAG.test(args);
  const clean = args.replace(AR_FLAG, " ").replace(/\s+/g, " ").trim();
  const parts = clean.split(/\s+(?:vs\.?|ضد|مقابل|contre)\s+|\s*\|\s*/i).map((x) => x.trim()).filter(Boolean);
  if (parts.length < 2) {
    return void (await reply("اكتب المرضين:\n/vs pneumonie vs embolie pulmonaire\n(رداً على الدرس لاستعماله كمرجع، وأضف ar للعربية)"));
  }
  const [a, b] = parts;
  const wait = await reply("⚖️ جاري بناء الجدول...");
  const waitId = wait.result?.message_id;
  try {
    const full = await getSource(env, msg.reply_to_message);
    let excerpts = "";
    if (full) {
      const chunks = chunkText(full);
      const { idx } = pickChunks(chunks, tokensOf(`${a} ${b}`), 6);
      excerpts = idx.map((i) => chunks[i]).join("\n---\n");
    }
    const out = await askGroq(env, TEXT_SYSTEM, vsPrompt(a, b, excerpts, ar), 4000, true, 30000, {
      temperature: 0.3,
      effort: "low",
    });
    const j = parseJson(out);
    const rows = Array.isArray(j?.rows) ? j.rows : [];
    if (!rows.length) throw new Error("فشل بناء الجدول، أعد المحاولة");

    let txt = `⚖️ ${trunc(a, 60)}  VS  ${trunc(b, 60)}\n`;
    for (const r of rows.slice(0, 9)) {
      txt += `\n🔹 ${trunc(r.crit, 80)}\n   🅰️ ${trunc(r.a, 160)}\n   🅱️ ${trunc(r.b, 160)}\n`;
    }
    if (j.discriminant) txt += `\n🎯 ${ar ? "العلامة الفارقة" : "Signe discriminant"}: ${trunc(j.discriminant, 250)}`;
    if (j.trap) txt += `\n\n⚠️ ${ar ? "فخ شائع" : "Piège"}: ${trunc(j.trap, 250)}`;

    if (waitId) await tg(env, "deleteMessage", { chat_id: chatId, message_id: waitId });
    for (const part of splitMessage(txt)) await reply(part);
  } catch (e) {
    const err = `❌ خطأ: ${trunc(e.message, 300)}`;
    if (waitId) await tg(env, "editMessageText", { chat_id: chatId, message_id: waitId, text: err });
    else await reply(err);
  }
}

// ================== /schema : خريطة الدرس كصورة + PDF ==================
const SCHEMA_CHARS = 10000; // إن كان حسابك في Groq مدفوعاً ارفعه إلى 16000

const THEMES = {
  ocean: { bg: "#eaf1f5", card: "#f8fbfd", ink: "#23303b", mut: "#5d6c78", line: "#d3dfe7", hero: "#245c73", heroInk: "#f1f8fb", on: "#ffffff", wb: "#fbe9e7", wi: "#8c2f2f",
    acc: ["#2b6f8a", "#6a58a6", "#b0643a", "#3d8a62", "#a8475a", "#4f67b5", "#8d7420", "#2a8a8a", "#7b5a8c"] },
  sepia: { bg: "#f1e9da", card: "#faf5ea", ink: "#3a3127", mut: "#76695a", line: "#ded1ba", hero: "#6b4f33", heroInk: "#fbf3e4", on: "#ffffff", wb: "#f8e3d8", wi: "#8a3a22",
    acc: ["#8a5a2b", "#5e7a4a", "#9c4a3c", "#4d6f8a", "#8a6d1f", "#7a4f7a", "#3f7a6e", "#a0643a", "#5c5c8a"] },
  mint: { bg: "#e8f2ec", card: "#f7fbf9", ink: "#1f3329", mut: "#587064", line: "#cfe2d7", hero: "#2f6b50", heroInk: "#eefaf3", on: "#ffffff", wb: "#fbeaea", wi: "#8a2f35",
    acc: ["#2f7d5b", "#3c7ea0", "#a8693a", "#7a5aa0", "#b0475a", "#5a8a2f", "#2a8a8a", "#8d7420", "#5f6fb5"] },
  lavender: { bg: "#ece9f5", card: "#faf9ff", ink: "#2b2840", mut: "#665f85", line: "#dcd7ee", hero: "#5a4b8f", heroInk: "#f4f1ff", on: "#ffffff", wb: "#fbe8ee", wi: "#8a2f4f",
    acc: ["#6a58b0", "#3c7ea0", "#b0643a", "#3d8a62", "#a8475a", "#8d7420", "#4f67b5", "#9a52a0", "#2a8a8a"] },
  rose: { bg: "#f5eaea", card: "#fffafa", ink: "#3b2a2d", mut: "#7d6468", line: "#ecd7d9", hero: "#8a3d4f", heroInk: "#fff1f3", on: "#ffffff", wb: "#fbe9e1", wi: "#8c3a1f",
    acc: ["#a8475a", "#4f67b5", "#3d8a62", "#b0803a", "#7a5aa0", "#2a8a8a", "#8d5a2b", "#5a7a2f", "#a0527a"] },
  night: { bg: "#1a2130", card: "#232c3d", ink: "#dfe5ee", mut: "#9aa7ba", line: "#33405a", hero: "#2d4a6b", heroInk: "#eef3fa", on: "#14202e", wb: "#3b2a2f", wi: "#f1a7ae",
    acc: ["#6fb3d2", "#b59cf0", "#f0a373", "#7fd1a3", "#f08a9b", "#8fa6f5", "#e3c56a", "#6fd0cf", "#d3a0e8"] },
  graphite: { bg: "#24272c", card: "#2d3137", ink: "#e6e2da", mut: "#a39e93", line: "#3d424a", hero: "#4a4036", heroInk: "#f6efe3", on: "#1e2024", wb: "#3a2c2c", wi: "#f0b0a8",
    acc: ["#d9a867", "#7fb7a4", "#e08e7a", "#8fa9d9", "#c6a0d9", "#a9c46a", "#e0c15f", "#6fc5cf", "#d98fa6"] },
};
const LAYOUTS = ["grid", "masonry", "flow", "rows", "tri"];
const CARD_STYLES = ["top", "side", "soft"];
const FONTS = [
  { fam: "Cairo", q: "Cairo:wght@400;600;700;800" },
  { fam: "Tajawal", q: "Tajawal:wght@400;500;700;800" },
  { fam: "IBM Plex Sans Arabic", q: "IBM+Plex+Sans+Arabic:wght@400;500;600;700" },
];

function schemaOpts(args) {
  let theme = "", layout = "";
  const rest = [];
  for (const w of args.split(/\s+/).filter(Boolean)) {
    const k = w.toLowerCase();
    if (THEMES[k]) theme = k;
    else if (k === "dark" || k === "داكن") theme = pickOne(["night", "graphite"]);
    else if (LAYOUTS.includes(k)) layout = k;
    else if (/^(ar|عربي|بالعربية)$/i.test(w)) continue;
    else rest.push(w);
  }
  return {
    theme: theme || pickOne(Object.keys(THEMES)),
    layout: layout || pickOne(LAYOUTS),
    style: pickOne(CARD_STYLES),
    radius: pickOne([10, 16, 22]),
    font: pickOne(FONTS),
    focus: rest.join(" "),
  };
}

function schemaPrompt(focus, text, ar) {
  const lang = ar
    ? "اكتب كل شيء بالعربية البسيطة وأبقِ المصطلحات الطبية بالفرنسية بين قوسين."
    : "Écris dans la langue du cours (français par défaut).";
  return `Transforme le cours en CARTE MENTALE COMPLÈTE pour réviser sans relire le cours.
${focus ? `Sujet à cartographier: ${focus}\n` : ""}${lang}
Utilise UNIQUEMENT le contenu du cours. N'invente aucun chiffre, aucune dose, aucun critère.
Contraintes:
- 6 à 9 branches dans un ordre logique (définition, épidémiologie, physiopathologie, clinique, examens, diagnostic, traitement, complications, pronostic...), seulement celles que le cours couvre.
- Chaque branche: "items" = 3 à 7 éléments courts (max 90 caractères); "key" = LA phrase à retenir pour l'examen (max 110 car.); "warning" = piège ou confusion fréquente (max 100 car., chaîne vide si aucun).
- "definition": définition du sujet en une phrase (max 200 car.).
- "numbers": chiffres, seuils, classifications ou critères présents dans le cours (0 à 8 éléments courts); liste vide si aucun.
- "exam_tips": 3 à 5 conseils "ce qui tombe à l'examen" (max 100 car. chacun).
- "mnemonic": moyen mnémotechnique court si pertinent, sinon chaîne vide.
- N'utilise jamais de guillemets doubles à l'intérieur des textes. Pas de Markdown.
Réponds UNIQUEMENT avec un objet JSON:
{"title":"...","definition":"...","summary":"une ligne, max 120 car.","branches":[{"name":"...","items":["..."],"key":"...","warning":""}],"numbers":["..."],"exam_tips":["..."],"mnemonic":""}

COURS:
${text}`;
}

function schemaHtml(j, rtl, o) {
  const T = THEMES[o.theme];
  const L = rtl
    ? { key: "الأهم للامتحان", warn: "تنبيه", nums: "أرقام ومعايير", tips: "نصائح قبل الامتحان", mn: "حيلة حفظ" }
    : { key: "À retenir", warn: "Piège", nums: "Chiffres et critères", tips: "Conseils pour l'examen", mn: "Moyen mnémotechnique" };
  const W = o.layout === "tri" ? 1280 : 1000;
  const R = o.radius;

  const nodes = (Array.isArray(j.branches) ? j.branches : []).slice(0, 9).map((b, i) => {
    const col = T.acc[i % T.acc.length];
    const items = asArr(b.items).slice(0, 7).map((x) => `<li>${escHtml(x)}</li>`).join("");
    const key = b.key ? `<div class="key">★ ${L.key}: ${escHtml(b.key)}</div>` : "";
    const warn = b.warning ? `<div class="warn">▲ ${L.warn}: ${escHtml(b.warning)}</div>` : "";
    return `<div class="card" style="--c:${col}"><div class="head"><span class="n">${i + 1}</span><h2>${escHtml(b.name)}</h2></div><div class="body"><ul>${items}</ul>${key}${warn}</div></div>`;
  });
  const cards = nodes.join(o.layout === "flow" ? `<div class="arrow">▼</div>` : "");

  const nums = asArr(j.numbers).slice(0, 8);
  const tips = asArr(j.exam_tips).slice(0, 5);
  const mn = String(j.mnemonic || "").trim();
  const extra =
    nums.length || tips.length || mn
      ? `<div class="extra">${
          nums.length ? `<div class="box"><h3>📐 ${L.nums}</h3><div class="chips">${nums.map((x) => `<span class="chip">${escHtml(x)}</span>`).join("")}</div></div>` : ""
        }${
          tips.length ? `<div class="box"><h3>🎯 ${L.tips}</h3><ul>${tips.map((x) => `<li>${escHtml(x)}</li>`).join("")}</ul></div>` : ""
        }${mn ? `<div class="box mn"><h3>💡 ${L.mn}</h3><div>${escHtml(mn)}</div></div>` : ""}</div>`
      : "";

  const layoutCss = {
    grid: `.cards{display:grid;grid-template-columns:1fr 1fr;gap:16px}`,
    tri: `.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}`,
    masonry: `.cards{column-count:2;column-gap:16px}.card{break-inside:avoid;margin-bottom:16px}`,
    flow: `.cards{display:flex;flex-direction:column}.card{width:100%}`,
    rows: `.cards{display:flex;flex-direction:column;gap:12px}.card{display:grid;grid-template-columns:240px 1fr;border:none!important}.head{background:var(--c);color:${T.on};align-items:flex-start;padding:16px 18px}.head h2{color:${T.on}}.n{background:${T.on};color:var(--c)}.body{padding:14px 20px}`,
  }[o.layout];
  const styleCss = {
    top: `.card{border-top:6px solid var(--c)}`,
    side: `.card{border-inline-start:7px solid var(--c)}`,
    soft: `.card{border:2px solid var(--c)}`,
  }[o.style];

  return `<!doctype html><html dir="${rtl ? "rtl" : "ltr"}" lang="${rtl ? "ar" : "fr"}"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=${o.font.q}&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box}
body{margin:0;width:${W + 60}px;padding:30px;background:${T.bg};color:${T.ink};font-family:'${o.font.fam}','Noto Sans Arabic','Segoe UI',Arial,sans-serif;font-size:16px;line-height:1.6}
.hero{background:${T.hero};color:${T.heroInk};border-radius:${R}px;padding:28px 34px;margin-bottom:22px}
.hero h1{margin:0;font-size:32px;line-height:1.3}
.hero .def{margin:10px 0 0;font-size:17px;opacity:.92}
.hero .sum{display:inline-block;margin-top:14px;padding:6px 14px;border-radius:999px;background:rgba(255,255,255,.16);font-size:14px}
.card{background:${T.card};border-radius:${R}px;box-shadow:0 2px 10px rgba(0,0,0,.08);overflow:hidden}
.head{display:flex;align-items:center;gap:10px;padding:14px 18px 6px}
.n{flex:none;width:30px;height:30px;border-radius:50%;background:var(--c);color:${T.on};display:flex;align-items:center;justify-content:center;font-weight:800;font-size:15px}
.head h2{margin:0;font-size:20px;color:var(--c);line-height:1.3}
.body{padding:4px 18px 16px}
ul{margin:6px 0 0;padding-inline-start:22px}
li{margin-bottom:5px}
li::marker{color:var(--c)}
.key{margin-top:10px;padding:8px 12px;border-radius:9px;background:${T.bg};border-inline-start:4px solid var(--c);font-size:15px;font-weight:700}
.warn{margin-top:8px;padding:8px 12px;border-radius:9px;background:${T.wb};color:${T.wi};font-size:14.5px}
.arrow{text-align:center;font-size:18px;color:${T.mut};line-height:1;margin:6px 0}
.extra{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:18px}
.box{background:${T.card};border-radius:${R}px;padding:16px 20px;box-shadow:0 2px 10px rgba(0,0,0,.08)}
.box h3{margin:0 0 8px;font-size:18px;color:${T.acc[0]}}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chip{background:${T.bg};border:1px solid ${T.line};border-radius:8px;padding:5px 10px;font-size:14.5px}
.mn{grid-column:1/-1}
${layoutCss}
${styleCss}
${o.layout === "rows" ? ".card{border:none!important}" : ""}
</style></head><body>
<div class="hero"><h1>${escHtml(j.title)}</h1>${j.definition ? `<p class="def">${escHtml(j.definition)}</p>` : ""}${j.summary ? `<span class="sum">${escHtml(j.summary)}</span>` : ""}</div>
<div class="cards">${cards}</div>
${extra}
</body></html>`;
}

// يُنتج صورة PNG وملف PDF (صفحة واحدة بطول المخطط كاملاً) من نفس الصفحة
async function renderHtmlPng(env, html, width = 1060) {
  const browser = await puppeteer.launch(env.BROWSER);
  try {
    const page = await browser.newPage();
    await page.setViewport({ width, height: 800, deviceScaleFactor: 1.5 });
    // ننتظر تحميل الخطوط من Google Fonts، وإن تأخرت نكمل بالخط الاحتياطي
    await page.setContent(html, { waitUntil: "networkidle0", timeout: 9000 }).catch(() => {});
    await page.evaluate(() => document.fonts.ready).catch(() => {});
    await new Promise((r) => setTimeout(r, 300));

    const png = await page.screenshot({ type: "png", fullPage: true });

    let pdf = null;
    try {
      const h = await page.evaluate(() => Math.ceil(document.documentElement.scrollHeight));
      await page.emulateMediaType("screen");
      pdf = await page.pdf({
        width: `${width}px`,
        height: `${h + 2}px`,
        printBackground: true,
        pageRanges: "1",
        margin: { top: "0", right: "0", bottom: "0", left: "0" },
      });
    } catch {}
    return { png, pdf };
  } finally {
    await browser.close();
  }
}

async function doSchema(env, msg, args, reply) {
  const chatId = msg.chat.id;
  const rt = msg.reply_to_message;
  if (!fileOf(rt) && !(rt?.text || rt?.caption)) {
    return void (await reply(
      "↩️ رد على ملف أو صورة أو نص بـ:\n/schema ← خريطة للدرس كله (تصميم عشوائي)\n/schema pneumothorax ← على موضوع محدد\n" +
        "أضف ar للعربية، dark للداكن\nالألوان: " + Object.keys(THEMES).join(" ") + "\nالتخطيطات: " + LAYOUTS.join(" ")
    ));
  }
  const ar = AR_FLAG.test(args);
  const o = schemaOpts(args);
  const focus = o.focus;
  const wait = await reply("🗺 جاري رسم الخريطة...");
  const waitId = wait.result?.message_id;
  try {
    const full = await getSource(env, rt);
    if (!full) throw new Error("لا يوجد نص");
    let text;
    if (focus) {
      const chunks = chunkText(full);
      const { idx } = pickChunks(chunks, tokensOf(focus), 6);
      text = idx.length ? idx.map((i) => chunks[i]).join("\n---\n") : spreadSample(full, SCHEMA_CHARS);
    } else {
      text = spreadSample(full, SCHEMA_CHARS);
    }
    const out = await askGroq(env, SYSTEM, schemaPrompt(focus, text, ar), 4000, true, 30000, {
      temperature: 0.3,
      effort: "low",
    });
    const j = parseJson(out);
    if (!j?.title || !Array.isArray(j.branches) || !j.branches.length) throw new Error("فشل بناء الخريطة، أعد المحاولة");

    const rtl = ar || isArabicText(JSON.stringify(j));
    const width = (o.layout === "tri" ? 1280 : 1000) + 60;
    const { png, pdf } = await Promise.race([
      renderHtmlPng(env, schemaHtml(j, rtl, o), width),
      new Promise((_, rej) => setTimeout(() => rej(new Error("انتهت مهلة الرسم")), 28000)),
    ]);
    const blob = new Blob([png], { type: "image/png" });

    if (waitId) await tg(env, "deleteMessage", { chat_id: chatId, message_id: waitId });
    const rp = { reply_parameters: { message_id: msg.message_id } };

    // 1) الصورة
    try {
      await sendMedia(env, "sendPhoto", "photo", chatId, blob, trunc(`🗺 ${j.title}\n🎨 ${o.theme} • ${o.layout}`, 200), rp);
    } catch {}

    // 2) ملف PDF تحتها (واضح وكامل)
    if (pdf) {
      await sendPdf(env, chatId, pdf, `${slugOf(j.title)}-schema.pdf`, "📄 PDF", msg.message_id);
    } else {
      // احتياط إن فشل توليد الـ PDF
      await sendMedia(env, "sendDocument", "document", chatId, blob, "🔍 نسخة عالية الدقة", rp);
    }
  } catch (e) {
    const err = `❌ خطأ: ${trunc(e.message, 300)}`;
    if (waitId) await tg(env, "editMessageText", { chat_id: chatId, message_id: waitId, text: err });
    else await reply(err);
  }
}

// ================== /browse : تصفح صفحة ويب وشرحها ==================
async function readPage(env, url) {
  const browser = await puppeteer.launch(env.BROWSER);
  try {
    const page = await browser.newPage();

    // تسريع: لا تحمّل الصور والخطوط والفيديو والـ CSS
    await page.setRequestInterception(true);
    page.on("request", (r) => {
      if (["image", "media", "font", "stylesheet"].includes(r.resourceType())) r.abort();
      else r.continue();
    });

    // إن انتهت المهلة نكمل بما وصل من الصفحة بدل الفشل
    try {
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: 20000 });
    } catch (e) {
      if (!/timeout/i.test(e.message)) throw e;
    }
    await new Promise((r) => setTimeout(r, 1000));

    const text = await page.evaluate(() => (document.body ? document.body.innerText : ""));
    let shot = null;
    try {
      shot = await page.screenshot({ type: "jpeg", quality: 60 });
    } catch {}
    return { text: String(text).replace(/\n{3,}/g, "\n\n").trim(), shot };
  } finally {
    await browser.close();
  }
}

async function doBrowse(env, msg, args, reply) {
  const url = args.trim().split(/\s+/)[0];
  if (!/^https?:\/\//i.test(url)) return void (await reply("اكتب رابطاً صحيحاً:\n/browse https://example.com"));
  const wait = await reply("🌐 جاري فتح الصفحة...");
  const waitId = wait.result?.message_id;
  try {
    const { text, shot } = await Promise.race([
      readPage(env, url),
      new Promise((_, rej) => setTimeout(() => rej(new Error("انتهت المهلة: الموقع بطيء أو يحجب البوت")), 32000)),
    ]);
    if (text.length < 50) throw new Error("لم أجد نصاً: الموقع بطيء أو يحجب خوادم كلودفلار");
    const ans = await askGroq(env, SYSTEM, explainPrompt("short", "auto", text.slice(0, MAX_CHARS)), 1800, false, 15000);
    if (waitId) await tg(env, "deleteMessage", { chat_id: msg.chat.id, message_id: waitId });
    if (shot) {
      await sendImage(env, msg.chat.id, new Blob([shot], { type: "image/jpeg" }), trunc(url, 200), {
        reply_parameters: { message_id: msg.message_id },
      }).catch(() => {});
    }
    for (const part of splitMessage(ans)) await reply(part);
  } catch (e) {
    const err = `❌ خطأ: ${trunc(e.message, 300)}`;
    if (waitId) await tg(env, "editMessageText", { chat_id: msg.chat.id, message_id: waitId, text: err });
    else await reply(err);
  }
}

// ================== /qbank : بنك الأسئلة (Supabase) ==================
// يتم ضبط القيم في أسرار Cloudflare: SUPABASE_URL و SUPABASE_KEY
const QB_DEPTS = ["first", "second", "third", "fourth", "fifth", "sixth"];
const QB_YEAR_AR = ["السنة الأولى", "السنة الثانية", "السنة الثالثة", "السنة الرابعة", "السنة الخامسة", "السنة السادسة"];
const QB_LETTERS = "ABCDEFGHIJKLMNOP";
const QB_TTL = 60 * 60 * 24;
const QB_PER = 8;
const QB_MAX_IDS = 1000;

async function sb(env, path) {
  const base = String(env.SUPABASE_URL || "").replace(/\/+$/, "");
  const key = env.SUPABASE_KEY || "";
  if (!base || !key) throw new Error("Missing SUPABASE_URL or SUPABASE_KEY secret");
  const res = await fetchT(`${base}/rest/v1/${path}`, { headers: { apikey: key, authorization: `Bearer ${key}` } }, 10000);
  if (!res.ok) throw new Error(`Supabase ${res.status} ${trunc(await res.text().catch(() => ""), 120)}`);
  return res.json();
}

const qbSave = (env, sid, s) => env.CASES.put(`qb:${sid}`, JSON.stringify(s), { expirationTtl: QB_TTL });
async function qbLoad(env, sid) {
  const r = await env.CASES.get(`qb:${sid}`);
  return r ? JSON.parse(r) : null;
}
const qbNewSid = () => (Math.random().toString(36) + "000000").slice(2, 8);

// ---------- قراءة بيانات السؤال بمرونة ----------
function qbOptText(o) {
  if (o == null) return "";
  if (typeof o === "string") return o;
  if (typeof o === "object") return String(o.text ?? o.label ?? o.option ?? o.value ?? o.name ?? JSON.stringify(o));
  return String(o);
}

function qbOptions(q) {
  let o = q.options;
  if (typeof o === "string") {
    try {
      o = JSON.parse(o);
    } catch {
      o = [o];
    }
  }
  if (!Array.isArray(o) && o && typeof o === "object") o = Object.values(o);
  return (Array.isArray(o) ? o : []).map(qbOptText).filter((x) => x !== "");
}

// answer_indices: نفترض أنها من 0، وإن وُجد رقم أكبر من عدد الخيارات نعتبرها من 1
function qbAnswers(q, n) {
  let a = Array.isArray(q.answer_indices) ? q.answer_indices.map(Number).filter(Number.isInteger) : [];
  if (a.length && a.some((x) => x >= n)) a = a.map((x) => x - 1);
  return [...new Set(a.filter((x) => x >= 0 && x < n))].sort((x, y) => x - y);
}

// ---------- قوائم التصفية ----------
async function qbItems(env, s) {
  if (s.step === "faculty") {
    const r = await sb(env, "faculties?select=id,name_ar,name_fr,years_count&order=sort_order.asc");
    return r.map((f) => {
      const name = f.name_ar || f.name_fr;
      return { label: name, val: { id: f.id, name, years: f.years_count } };
    });
  }
  if (s.step === "year") {
    const n = Math.min(Math.max(s.fac?.years || 6, 1), 6);
    return Array.from({ length: n }, (_, i) => ({ label: QB_YEAR_AR[i], val: { dept: QB_DEPTS[i], name: QB_YEAR_AR[i] } }));
  }
  if (s.step === "subject") {
    const r = await sb(env, `subjects?select=id,name&faculty_id=eq.${s.fac.id}&department=eq.${s.dept.dept}&order=name.asc`);
    return r.map((x) => ({ label: x.name, val: { id: x.id, name: x.name } }));
  }
    if (s.step === "wilaya" || s.step === "yr") {
    const key = s.step === "wilaya" ? "w" : "y";
    const rows = s.step === "yr" && s.wil ? s.rows.filter((r) => r.w === s.wil) : s.rows;
    const m = new Map();
    for (const r of rows) if (r[key]) m.set(r[key], (m.get(r[key]) || 0) + 1);
    const list = [...m].sort((a, b) =>
      key === "y" ? b[0].localeCompare(a[0], undefined, { numeric: true }) : a[0].localeCompare(b[0], "ar")
    );
    return [
      { label: `${s.step === "wilaya" ? "🌍 كل الولايات" : "🗓 كل السنوات"} (${rows.length})`, val: null, all: true },
      ...list.map(([v, n]) => ({ label: `${v} (${n})`, val: v })),
    ];
  }
  const r = await sb(env, `lessons?select=id,name&subject_id=eq.${s.subj.id}&order=sort_order.asc,name.asc`);
  return [{ label: "📚 كل دروس المادة", val: null, all: true }, ...r.map((x) => ({ label: x.name, val: { id: x.id, name: x.name } }))];
}

const QB_TITLES = {
  faculty: "🏫 اختر الكلية",
  year: "📅 اختر السنة الدراسية",
  subject: "📘 اختر المادة",
  lesson: "📖 اختر الدرس",
  wilaya: "🌍 اختر الولاية",
  yr: "🗓 اختر سنة الامتحان",
};

function qbMenuView(sid, s) {
  const pages = Math.max(1, Math.ceil(s.items.length / QB_PER));
  const pg = Math.min(Math.max(s.page || 0, 0), pages - 1);
  const rows = s.items
    .slice(pg * QB_PER, pg * QB_PER + QB_PER)
    .map((it, i) => [{ text: trunc(it.label, 60), callback_data: `qb:${sid}:i${pg * QB_PER + i}` }]);
  if (pages > 1) {
    const nav = [];
    if (pg > 0) nav.push({ text: "◀️", callback_data: `qb:${sid}:g${pg - 1}` });
    nav.push({ text: `${pg + 1}/${pages}`, callback_data: `qb:${sid}:g${pg}` });
    if (pg < pages - 1) nav.push({ text: "▶️", callback_data: `qb:${sid}:g${pg + 1}` });
    rows.push(nav);
  }
  if (s.step !== "faculty") rows.push([{ text: "⬅️ رجوع", callback_data: `qb:${sid}:b` }]);
  const path = [s.fac?.name, s.dept?.name, s.subj?.name, s.wil].filter(Boolean).join(" › ");
  const text = `${QB_TITLES[s.step]}${path ? `\n${path}` : ""}${s.items.length ? "" : "\n\n😕 لا يوجد شيء هنا"}`;
  return { text, reply_markup: { inline_keyboard: rows } };
}

async function qbRender(env, chatId, msgId, sid, s) {
  const v = qbMenuView(sid, s);
  await tg(env, "editMessageText", { chat_id: chatId, message_id: msgId, text: v.text, reply_markup: v.reply_markup });
}

// ---------- جلب أرقام الأسئلة حسب الاختيار ----------
const qbClean = (x) => String(x || "").replace(/[,()"'*\\%]/g, " ").replace(/\s+/g, " ").trim();

async function qbQuestionIds(env, s) {
  const base = `all_questions?select=id&order=question_order.asc.nullslast,created_at.asc&limit=${QB_MAX_IDS}`;
  let path;
  if (s.lesson) {
    path = `${base}&lesson_id=eq.${s.lesson.id}`;
  } else {
    const ls = await sb(env, `lessons?select=id&subject_id=eq.${s.subj.id}`);
    const ids = ls.map((x) => x.id);
    const parts = [];
    if (ids.length) parts.push(`lesson_id.in.(${ids.join(",")})`);
    parts.push(`subject.eq."${qbClean(s.subj.name)}"`);
    path = `${base}&or=${encodeURIComponent(`(${parts.join(",")})`)}`;
  }
  return (await sb(env, path)).map((r) => r.id);
}

// يجلب (id, الولاية, السنة) لكل أسئلة الاختيار؛ إن لم يوجد العمودان يرجع id فقط
async function qbQuestionRows(env, s) {
  const order = `&order=question_order.asc.nullslast,created_at.asc&limit=${QB_MAX_IDS}`;
  let filter;
  if (s.lesson) {
    filter = `&lesson_id=eq.${s.lesson.id}`;
  } else {
    const ls = await sb(env, `lessons?select=id&subject_id=eq.${s.subj.id}`);
    const ids = ls.map((x) => x.id);
    const parts = [];
    if (ids.length) parts.push(`lesson_id.in.(${ids.join(",")})`);
    parts.push(`subject.eq."${qbClean(s.subj.name)}"`);
    filter = `&or=${encodeURIComponent(`(${parts.join(",")})`)}`;
  }
    const rows = await sb(env, `all_questions?select=id,state,year${order}${filter}`);
  return rows.map((r) => ({
    id: r.id,
    w: String(r.state ?? "").replace(/^ولاية\s+/, "").trim(),
    y: String(r.year ?? "").trim(),
  }));
}

// ينتقل بين خطوات الولاية والسنة، ويتخطى الخطوة إن لم يكن فيها خيار حقيقي، ثم يرسل الأسئلة
async function qbNext(env, cb, sid, s) {
  const chatId = cb.message.chat.id;
  const msgId = cb.message.message_id;
  for (;;) {
    s.items = await qbItems(env, s);
    const real = s.items.filter((x) => !x.all).length;
    if (s.step === "wilaya" && real < 1) {
      s.wil = null;
      s.step = "yr";
      continue;
    }
    if (s.step === "yr" && real < 1) {
      s.yr = null;
      const ids = s.rows
        .filter((r) => (!s.wil || r.w === s.wil) && (!s.yr || r.y === s.yr))
        .map((r) => r.id);
      return void (await qbFinish(env, chatId, sid, s, ids));
    }
    break;
  }
  s.page = 0;
  await qbSave(env, sid, s);
  await qbRender(env, chatId, msgId, sid, s);
}

async function qbFinish(env, chatId, sid, s, ids, uid) {
  if (!ids.length) {
    return void (await tg(env, "sendMessage", { chat_id: chatId, text: "😕 لا توجد أسئلة بهذا الاختيار." }));
  }
  s.ids = ids;
  s.pos = 0;
  s.sel = {};
  await qbSave(env, sid, s);
  await qbSendQuestion(env, chatId, sid, s, 0, uid);
}

async function qbSearchIds(env, kw) {
  const f = `or=${encodeURIComponent(`(question_text.ilike.*${kw}*,subject.ilike.*${kw}*,chapter.ilike.*${kw}*)`)}`;
  const r = await sb(env, `all_questions?select=id&${f}&order=created_at.asc&limit=${QB_MAX_IDS}`);
  return r.map((x) => x.id);
}

// ---------- عرض سؤال ----------
function qbQuestionKb(sid, pos, n, multi) {
  const rows = [];
  const letters = Array.from({ length: n }, (_, i) => ({ text: QB_LETTERS[i] || String(i + 1), callback_data: `qq:${sid}:${pos}:a${i}` }));
  for (let i = 0; i < letters.length; i += 5) rows.push(letters.slice(i, i + 5));
  if (multi) rows.push([{ text: "✔ تأكيد الاختيار", callback_data: `qq:${sid}:${pos}:ok` }]);
  rows.push([{ text: "👁 الجواب والشرح", callback_data: `qq:${sid}:${pos}:an` }]);
  rows.push([
    { text: "⏮", callback_data: `qq:${sid}:${pos}:p` },
    { text: "🔀 عشوائي", callback_data: `qq:${sid}:${pos}:r` },
    { text: "⏭", callback_data: `qq:${sid}:${pos}:n` },
  ]);
  return { inline_keyboard: rows };
}

async function qbSendQuestionImage(env, chatId, url, caption) {
  const r = await tg(env, "sendPhoto", { chat_id: chatId, photo: url, caption });
  if (r?.ok) return true;
  try {
    const ir = await fetchT(url, { headers: { "user-agent": UA } }, 10000);
    if (!ir.ok) throw new Error("img");
    await sendImage(env, chatId, await ir.blob(), caption);
    return true;
  } catch {
    return false;
  }
}

// يحسب كل سؤال يُرسل للشخص. يرجع false عند بلوغ الحد
async function qbQuotaOk(env, uid, chatId) {
  const limit = LIMITS.qbank;
  if (!uid || isOwnerId(uid) || limit == null) return true;
  if (await subUntil(env, uid)) return true;
  try {
    const day = new Date().toISOString().slice(0, 10);
    const k = `lim:${uid}:qbank:${day}`;
    const used = parseInt((await env.CASES.get(k)) || "0", 10) || 0;
        if (used >= limit) {
      if (await bonusTake(env, uid, "qbank")) return true;
      const link = await botUrl(env);
      await tg(env, "sendMessage", {
        chat_id: chatId,
        text:
          `🚫 وصلت إلى حدك اليومي في بنك الأسئلة (${limit}/${limit} سؤالاً).\n` +
          `يتجدد غداً، أو اشترك بـ ${SUB_PRICE} دج لمدة ${SUB_DAYS} يوماً بلا حدود.` +
          limitExtra,
        reply_markup: limitKb(uid, link),
      });
      return false;
    }
    await env.CASES.put(k, String(used + 1), { expirationTtl: 60 * 60 * 26 });
  } catch {}
  return true;
}

async function qbSendQuestion(env, chatId, sid, s, pos, uid) {
  if (!(await qbQuotaOk(env, uid, chatId))) return;
  const rows = await sb(env, `all_questions?select=*&id=eq.${s.ids[pos]}`);
  const q = rows[0];
  if (!q) {
    await tg(env, "sendMessage", { chat_id: chatId, text: "😕 تعذر العثور على هذا السؤال." });
    return;
  }
  const all = qbOptions(q);
  const ansAll = qbAnswers(q, all.length);
  const opts = all.slice(0, 10); // حد تلجرام: 10 خيارات
  const ans = ansAll.filter((x) => x < opts.length);
  const multi = ans.length > 1 || Number(q.max_selections) > 1;
  const head = [q.subject, q.chapter, q.year].filter(Boolean).join(" • ");
  const posTxt = `${pos + 1}/${s.ids.length}`;
  const qText = String(q.question_text || "").trim();

  if (opts.length < 2) {
    await tg(env, "sendMessage", { chat_id: chatId, text: trunc(`📚 ${head}\n\n${qText}`, 3800) });
    return;
  }

  // نص السؤال في الـ poll إن كان قصيراً وبلا صورة، وإلا في رسالة قبله
  const inline = !q.image_url && `${posTxt} ${qText}`.length <= 300;
  let pollQuestion = `${posTxt} ${qText}`;
  if (!inline) {
    const ctx = trunc(`📚 ${head}\nسؤال ${posTxt}\n\n${qText}`, 3800);
    let sent = false;
    if (q.image_url) {
      sent = await qbSendQuestionImage(env, chatId, q.image_url, ctx.length <= 1000 ? ctx : trunc(`📚 ${head}\nسؤال ${posTxt}`, 200));
      if (sent && ctx.length > 1000) await tg(env, "sendMessage", { chat_id: chatId, text: ctx });
    }
    if (!sent) await tg(env, "sendMessage", { chat_id: chatId, text: q.image_url ? trunc(`${ctx}\n\n🖼 ${q.image_url}`, 4000) : ctx });
    pollQuestion = `سؤال ${posTxt} 👆`;
  }

  const exp = String(q.explanation || "").trim();
  const kb = {
    inline_keyboard: [[
      { text: "⏮", callback_data: `qq:${sid}:${pos}:p` },
      { text: "🔀 عشوائي", callback_data: `qq:${sid}:${pos}:r` },
      { text: "⏭", callback_data: `qq:${sid}:${pos}:n` },
    ]],
  };
  if (multi || exp.length > 200) {
    kb.inline_keyboard.unshift([{ text: "👁 الجواب والشرح", callback_data: `qq:${sid}:${pos}:an` }]);
  }

  const poll = {
    chat_id: chatId,
    question: trunc(pollQuestion, 300),
    options: opts.map((o) => trunc(o, 100)),
    is_anonymous: false,
    reply_markup: kb,
  };
  if (multi) {
    poll.type = "regular";
    poll.allows_multiple_answers = true;
  } else if (ans.length === 1) {
    poll.type = "quiz";
    poll.correct_option_id = ans[0];
    if (exp) poll.explanation = trunc(exp, 200);
  } else {
    poll.type = "regular"; // لا توجد إجابة مسجلة
  }

  const pr = await tg(env, "sendPoll", poll);
  if (!pr?.ok) {
    await tg(env, "sendMessage", { chat_id: chatId, text: `😕 تعذر إرسال السؤال: ${trunc(pr?.description, 150)}` });
    return;
  }

  const pid = pr.result.poll.id;
  if (poll.type === "quiz") await pollRegister(env, pid, chatId, ans[0]);
  await env.CASES.put(
    `qbp:${pid}`,
    JSON.stringify({
      qid: q.id, chatId, thread: env.THREAD || null, msgId: pr.result.message_id,
      multi, ans, opts, exp, quiz: poll.type === "quiz",
    }),
    { expirationTtl: QB_TTL }
  );
}

// يُستدعى عند كل إجابة على poll. يرجع true إن عالجها بنفسه (متعدد الإجابات)
async function qbPollAnswer(env0, pa) {
  const raw = await env0.CASES.get(`qbp:${pa.poll_id}`);
  if (!raw) return false;
  const m = JSON.parse(raw);
  const env = { ...env0, THREAD: m.thread };
  const chosen = [...(pa.option_ids || [])].sort((a, b) => a - b);
  const user = pa.user;
  if (!user?.id) return m.multi;

  // تذكّر أن هذا المستخدم صوّت (يحق له رؤية الجواب)
  // نسجّل التصويت فقط إذا كان للسؤال زر «الجواب والشرح»
  if (m.multi || String(m.exp || "").length > 200) {
    const vk = `qbv:${pa.poll_id}:${user.id}`;
    if (chosen.length) await env.CASES.put(vk, "1", { expirationTtl: QB_TTL });
    else await env.CASES.delete(vk).catch(() => {});
  }

  if (!m.multi) return false; // quiz عادي: الإحصائيات تتولاها onPollAnswer
  if (!chosen.length) return true;

  // تسجيل صامت (مرة لكل مستخدم) بدون أي رسالة في المجموعة
  const dk = `qd:${m.chatId}:${user.id}:${m.qid}`;
  if (!(await env.CASES.get(dk))) {
    await env.CASES.put(dk, "1", { expirationTtl: 60 * 60 * 24 * 30 });
    const ok = m.ans.length > 0 && chosen.length === m.ans.length && chosen.every((x, i) => x === m.ans[i]);
    await recordAnswer(env, tgQuiet, m.chatId, user, ok);
  }
  return true;
}

// ---------- كشف الجواب والشرح ----------
async function qbReveal(env, chatId, replyTo, q, opts, ans, chosen, who, user) {
  let t = "";
  if (chosen) {
    const ok = ans.length > 0 && chosen.length === ans.length && chosen.every((x, i) => x === ans[i]);
    t += `${who ? `👤 ${who}\n` : ""}${ok ? "✅ إجابة صحيحة" : "❌ إجابة خاطئة"}`;
    t += `\nاخترت: ${chosen.map((i) => QB_LETTERS[i] || i + 1).join(", ")}\n\n`;
  }
  t += ans.length
    ? `🎯 الجواب الصحيح:\n${ans.map((i) => `${QB_LETTERS[i] || i + 1}) ${opts[i]}`).join("\n")}`
    : "⚠️ لا توجد إجابة مسجلة لهذا السؤال";
  t += q.explanation && String(q.explanation).trim() ? `\n\n💡 الشرح:\n${String(q.explanation).trim()}` : "\n\n💡 لا يوجد شرح لهذا السؤال.";
  for (const part of splitMessage(t)) {
    await tg(env, "sendMessage", { chat_id: chatId, text: part, reply_parameters: { message_id: replyTo } });
  }

  // Record stats (once per user per question)
  if (chosen && user?.id) {
    const dk = `qd:${chatId}:${user.id}:${q.id}`;
    if (!(await env.CASES.get(dk))) {
      await env.CASES.put(dk, "1", { expirationTtl: 60 * 60 * 24 * 30 });
      const ok = ans.length > 0 && chosen.length === ans.length && chosen.every((x, i) => x === ans[i]);
      await recordAnswer(env, tgQuiet, chatId, user, ok);
    }
  }
}

// ---------- أزرار السؤال ----------
async function qbQuestionAction(env, cb, sid, s, pos, act) {
  const chatId = cb.message.chat.id;
  const msgId = cb.message.message_id;
  const ack = (text) => tg(env, "answerCallbackQuery", { callback_query_id: cb.id, ...(text ? { text } : {}) });
  const total = s.ids.length;

  if (act === "n" || act === "p" || act === "r") {
    await ack();
    let np = act === "n" ? pos + 1 : act === "p" ? pos - 1 : Math.floor(Math.random() * total);
    if (np >= total) np = 0;
    if (np < 0) np = total - 1;
                return void (await qbSendQuestion(env, chatId, sid, s, np, cb.from?.id));
  }

  const qid = s.ids[pos];
  if (!qid) return void (await ack("خطأ في السؤال"));
  const rows = await sb(env, `all_questions?select=*&id=eq.${qid}`);
  const q = rows[0];
  if (!q) return void (await ack("السؤال غير موجود"));
  const opts = qbOptions(q);
  const ans = qbAnswers(q, opts.length);
  const multi = ans.length > 1 || Number(q.max_selections) > 1;
  const who = cb.from?.first_name || "";

  if (act === "an") {
    const pollId = cb.message?.poll?.id;
    const voted = pollId && cb.from?.id && (await env.CASES.get(`qbv:${pollId}:${cb.from.id}`));
    if (!voted && !isOwnerId(cb.from?.id)) {
      return void (await tg(env, "answerCallbackQuery", {
        callback_query_id: cb.id,
        text: "🗳 صوّت أولاً ثم اضغط لترى الجواب",
        show_alert: true,
      }));
    }
    const right = ans.length
      ? "✅ " + ans.map((i) => `${QB_LETTERS[i] || i + 1}) ${opts[i]}`).join(" ، ")
      : "⚠️ لا توجد إجابة مسجلة";
    const ex = String(q.explanation || "").trim();
    return void (await tg(env, "answerCallbackQuery", {
      callback_query_id: cb.id,
      text: trunc(ex ? `${right}\n💡 ${ex}` : right, 200),
      show_alert: true,
    }));
  }

  const uid = String(cb.from?.id || "0");

  if (/^a\d+$/.test(act)) {
    const idx = Number(act.slice(1));
    if (idx >= opts.length) return void (await ack());
    if (!multi) {
      await ack();
      return void (await qbReveal(env, chatId, msgId, q, opts, ans, [idx], who, cb.from));
    }
    // اختيار متعدد: تبديل الاختيار
    s.sel = s.sel || {};
    let cur = s.sel[uid];
    if (!cur || cur.pos !== pos) cur = { pos, set: [] };
    cur.set = cur.set.includes(idx) ? cur.set.filter((x) => x !== idx) : [...cur.set, idx];
    s.sel[uid] = cur;
    await qbSave(env, sid, s);
    const shown = [...cur.set].sort((a, b) => a - b).map((i) => QB_LETTERS[i] || i + 1).join(", ");
    return void (await ack(shown ? `المختار: ${shown}` : "لا اختيار بعد"));
  }

  if (act === "ok") {
    const cur = s.sel?.[uid];
    if (!cur || cur.pos !== pos || !cur.set.length) return void (await ack("اختر الإجابات أولاً"));
    await ack();
    const chosen = [...cur.set].sort((a, b) => a - b);
    delete s.sel[uid];
    await qbSave(env, sid, s);
    return void (await qbReveal(env, chatId, msgId, q, opts, ans, chosen, who, cb.from));
  }
  await ack();
}

// ---------- أزرار القوائم ----------
async function qbMenuAction(env, cb, sid, s, act) {
  const chatId = cb.message.chat.id;
  const msgId = cb.message.message_id;
  const ack = (text) => tg(env, "answerCallbackQuery", { callback_query_id: cb.id, ...(text ? { text } : {}) });

  if (act[0] === "g") {
    await ack();
    s.page = Number(act.slice(1)) || 0; // رقم الصفحة داخل الزر، لا حاجة للحفظ
    return void (await qbRender(env, chatId, msgId, sid, s));
  }

    if (act === "b") {
    await ack();
    const prev = { yr: "wilaya", wilaya: "lesson", lesson: "subject", subject: "year", year: "faculty" }[s.step];
    if (!prev) return;
    if (s.step === "yr") s.wil = null;
    s.step = prev;
    if (s.step === "wilaya") {
      s.items = await qbItems(env, s);
      if (s.items.filter((x) => !x.all).length < 1) s.step = "lesson"; // الولاية كانت متخطاة
    }
    s.page = 0;
    s.items = await qbItems(env, s);
    await qbSave(env, sid, s);
    return void (await qbRender(env, chatId, msgId, sid, s));
  }

  if (act[0] === "i") {
    const it = s.items[Number(act.slice(1))];
    if (!it) return void (await ack("انتهت القائمة، اكتب /qbank من جديد"));

    if (s.step === "lesson") {
      await ack("⏳ جاري تحميل الأسئلة...");
      s.lesson = it.all ? null : it.val;
      s.rows = await qbQuestionRows(env, s);
      if (!s.rows.length) {
        return void (await tg(env, "sendMessage", { chat_id: chatId, text: "😕 لا توجد أسئلة في هذا الاختيار." }));
      }
      s.wil = null;
      s.yr = null;
      s.step = "wilaya";
      return void (await qbNext(env, cb, sid, s));
    }

    if (s.step === "wilaya") {
      await ack();
      s.wil = it.all ? null : it.val;
      s.step = "yr";
      return void (await qbNext(env, cb, sid, s));
    }

    if (s.step === "yr") {
      await ack("⏳ جاري تحميل الأسئلة...");
      s.yr = it.all ? null : it.val;
      const ids = s.rows
        .filter((r) => (!s.wil || r.w === s.wil) && (!s.yr || r.y === s.yr))
        .map((r) => r.id);
      return void (await qbFinish(env, chatId, sid, s, ids));
    }

    await ack();
    if (s.step === "faculty") {
      s.fac = it.val;
      s.step = "year";
    } else if (s.step === "year") {
      s.dept = it.val;
      s.step = "subject";
    } else if (s.step === "subject") {
      s.subj = it.val;
      s.step = "lesson";
    }
    s.page = 0;
    s.items = await qbItems(env, s);
    await qbSave(env, sid, s);
    return void (await qbRender(env, chatId, msgId, sid, s));
  }
  await ack();
}

// مشرف المجموعة (مالك البوت يُعامَل دائماً كمشرف)
async function isGroupAdmin(env, chat, userId) {
  if (isOwnerId(userId)) return true;
  if (!chat || chat.type === "private") return true;
  if (!userId) return false;
  const r = await tg(env, "getChatMember", { chat_id: chat.id, user_id: userId });
  return ["creator", "administrator"].includes(r?.result?.status);
}

// ================== أوامر المالك: /mute /unmute /nopoll /unpoll ==================
// مالك المجموعة، أو مالك البوت (له صلاحية كاملة في كل مكان)
async function isOwner(env, chat, userId) {
  if (isOwnerId(userId)) return true;
  if (!chat || chat.type === "private" || !userId) return false;
  const r = await tg(env, "getChatMember", { chat_id: chat.id, user_id: userId });
  return r?.result?.status === "creator";
}

// الهدف: صاحب الرسالة المردود عليها، أو رقم (ID) مكتوب بعد الأمر
function targetOf(msg, args) {
  const rt = msg.reply_to_message;
  if (rt?.from && !rt.from.is_bot) {
    return { id: rt.from.id, name: rt.from.first_name || String(rt.from.id) };
  }
  const id = args.match(/\d{6,}/)?.[0];
  return id ? { id: Number(id), name: id } : null;
}

const MUTE_HELP =
  "↩️ رد على رسالة الشخص ثم اكتب:\n/mute ← كتم دائم\n/mute 60 ← كتم 60 دقيقة\n/unmute ← فك الكتم\n/nopoll ← منعه من الإجابة على الاستفتاءات\n/unpoll ← إعادة السماح";

async function ownerGate(env, msg, reply) {
  if (!(await isOwner(env, msg.chat, msg.from?.id))) {
    await reply("🔒 هذا الأمر لمالك المجموعة فقط.");
    return false;
  }
  return true;
}

async function doMute(env, msg, args, reply, on) {
  if (!(await ownerGate(env, msg, reply))) return;
  const t = targetOf(msg, args);
  if (!t) return void (await reply(MUTE_HELP));
  if (t.id === msg.from.id) return void (await reply("😅 لا يمكنك تطبيق هذا على نفسك."));

  const m = await tg(env, "getChatMember", { chat_id: msg.chat.id, user_id: t.id });
  if (["creator", "administrator"].includes(m?.result?.status)) {
    return void (await reply("⚠️ لا أستطيع تطبيق ذلك على مشرف أو مالك."));
  }

  const mins = parseInt(args.replace(/\d{6,}/g, "").match(/\d+/)?.[0] ?? "0", 10);
  const body = { chat_id: msg.chat.id, user_id: t.id, use_independent_chat_permissions: true };
  if (on) {
    body.permissions = { can_send_messages: false, can_send_polls: false, can_send_other_messages: false, can_add_web_page_previews: false };
    // أقل من 30 ثانية أو أكثر من 366 يوماً يعني كتماً دائماً عند تلجرام
    if (mins > 0) body.until_date = Math.floor(Date.now() / 1000) + mins * 60;
  } else {
    body.permissions = {
      can_send_messages: true, can_send_audios: true, can_send_documents: true, can_send_photos: true,
      can_send_videos: true, can_send_video_notes: true, can_send_voice_notes: true, can_send_polls: true,
      can_send_other_messages: true, can_add_web_page_previews: true, can_invite_users: true,
    };
  }
  const r = await tg(env, "restrictChatMember", body);
  if (!r?.ok) {
    return void (await reply(`❌ فشل: ${trunc(r?.description, 150)}\n(تأكد أن البوت مشرف ولديه صلاحية Restrict members، وأن المجموعة Supergroup)`));
  }
  await reply(on ? `🔇 تم كتم ${t.name}${mins > 0 ? ` لمدة ${mins} دقيقة` : " (دائم)"}` : `🔊 تم فك الكتم عن ${t.name}`);
}

const npSet = (env, id) =>
  env.DB.prepare("INSERT OR REPLACE INTO bot_blocks (user_id, no_poll) VALUES (?, 1)").bind(id).run();
const npDel = (env, id) => env.DB.prepare("DELETE FROM bot_blocks WHERE user_id = ?").bind(id).run();
const npHas = async (env, id) =>
  !!(await env.DB.prepare("SELECT 1 FROM bot_blocks WHERE user_id = ?").bind(id).first());

async function doNoPoll(env, msg, args, reply, on) {
  if (!(await ownerGate(env, msg, reply))) return;
  const t = targetOf(msg, args);
  if (!t) return void (await reply(MUTE_HELP));
  if (t.id === msg.from.id) return void (await reply("😅 لا يمكنك تطبيق هذا على نفسك."));
  if (on) await npSet(env, t.id);
  else await npDel(env, t.id);
  await reply(on ? `🚫 ${t.name}: لن تُحتسب إجاباته على الاستفتاءات بعد الآن.` : `✅ ${t.name}: أُعيد له السماح بالاستفتاءات.`);
}


// ================== /ban و /unban (منع كامل: لا استعمال ولا تصويت) ==================
let banReady = false;
async function banInit(env) {
  if (banReady) return;
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS bot_bans (user_id INTEGER PRIMARY KEY, created INTEGER)"
  ).run();
  banReady = true;
}

async function isBanned(env, id) {
  if (!id || isOwnerId(id)) return false;
  try {
    await banInit(env);
    return !!(await env.DB.prepare("SELECT 1 FROM bot_bans WHERE user_id = ?").bind(id).first());
  } catch {
    return false;
  }
}

async function doBan(env, msg, args, reply, on) {
  if (!isOwnerId(msg.from?.id)) return void (await reply("🔒 هذا الأمر لمالك البوت فقط."));
  const t = targetOf(msg, args);
  if (!t) {
    return void (await reply("↩️ رد على رسالة الشخص ثم اكتب:\n/ban ← منعه من البوت والتصويت\n/unban ← رفع المنع\nأو بالرقم: /ban 123456789"));
  }
  if (isOwnerId(t.id)) return void (await reply("😅 لا يمكنك منع مالك البوت."));
  await banInit(env);
  if (on) {
    await env.DB.prepare("INSERT OR REPLACE INTO bot_bans (user_id, created) VALUES (?, ?)").bind(t.id, Date.now()).run();
  } else {
    await env.DB.prepare("DELETE FROM bot_bans WHERE user_id = ?").bind(t.id).run();
  }
  await reply(on ? `🚫 تم منع ${t.name} من البوت والتصويت.` : `✅ رُفع المنع عن ${t.name}.`);
}

async function qbCallback(env, cb) {
  const parts = String(cb.data || "").split(":");
  const kind = parts[0];
  const sid = parts[1];
  const s = await qbLoad(env, sid);
  if (!s) {
    await tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "انتهت الجلسة، اكتب /qbank من جديد", show_alert: true });
    return;
  }
  try {
    const needAdmin = kind === "qb" || ["n", "p", "r"].includes(parts[3]);
    if (needAdmin && !(await isGroupAdmin(env, cb.message.chat, cb.from?.id))) {
      return void (await tg(env, "answerCallbackQuery", {
        callback_query_id: cb.id,
        text: "🔒 هذا الزر للمشرفين فقط",
        show_alert: true,
      }));
    }
    if (kind === "qb") await qbMenuAction(env, cb, sid, s, parts[2] || "");
    else await qbQuestionAction(env, cb, sid, s, Number(parts[2]), parts[3] || "");
  } catch (e) {
    await tg(env, "sendMessage", { chat_id: cb.message.chat.id, text: `❌ خطأ: ${trunc(e.message, 250)}` }).catch(() => {});
  }
}

// ---------- الأمر /qbank ----------
async function doQbank(env, msg, args, reply) {
  const chatId = msg.chat.id;
  if (!(await isGroupAdmin(env, msg.chat, msg.from?.id))) {
    return void (await reply("🔒 هذا الأمر للمشرفين فقط."));
  }
  const kw = qbClean(args);
  const sid = qbNewSid();
  const s = { step: "faculty", items: [], page: 0, ids: [], pos: 0, sel: {} };
  try {
    if (kw) {
      const ids = await qbSearchIds(env, kw);
      if (!ids.length) return void (await reply(`😕 لا توجد أسئلة تحتوي على: ${kw}`));
      s.ids = ids;
      await qbSave(env, sid, s);
      await reply(`🔎 وجدت ${ids.length} سؤال`);
      return void (await qbSendQuestion(env, chatId, sid, s, 0));
    }
    s.items = await qbItems(env, s);
    await qbSave(env, sid, s);
    const v = qbMenuView(sid, s);
    await tg(env, "sendMessage", {
      chat_id: chatId,
      text: v.text,
      reply_markup: v.reply_markup,
      reply_parameters: { message_id: msg.message_id },
    });
  } catch (e) {
    await reply(`❌ خطأ: ${trunc(e.message, 300)}`);
  }
}

const AGENT_DEPS = { tg, askGroq, parseJson, splitMessage, fetchT, getPdfFull, buildExplainPdf, readPage, fileOf, fileProblem };

// ---------- /song: بحث وإرسال أغنية كاملة ----------
const SONG_SETUP = `⚙️ لتشغيل الأغاني من يوتيوب (كتالوج كامل، أصلية 100%):
1. انشر cobalt مجاناً بنقرة واحدة: https://railway.com/deploy/cobalt-self-hosted-fix-youtube-downloads-on-railway--cobalt-youtube-downloader
2. انسخ رابط مشروعك من Railway (مثل https://xxx.up.railway.app)
3. أضفه كبمتغير بيئة للبوت:
   npx wrangler secret put SONG_API_URL
ثم ألصق الرابط. (اختياري: SONG_API_KEY إن فعّلت الحماية)
بعدها /song ستجلب أي أغنية من يوتيوب مباشرة.`;

function htmlUnescape(s) {
  return String(s || "")
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">");
}

function songCover(img) {
  return String(img || "").replace(/150x150/, "500x500");
}

// فك تشفير رابط الصوت من JioSaavn (DES-ECB بمفتاح ثابت معروف)
function saavnUrl(enc, k320) {
  const key = CryptoJS.enc.Utf8.parse("38346591");
  let u = CryptoJS.DES.decrypt(
    { ciphertext: CryptoJS.enc.Base64.parse(enc) },
    key,
    { mode: CryptoJS.mode.ECB, padding: CryptoJS.pad.Pkcs7 }
  ).toString(CryptoJS.enc.Utf8);
  if (k320 === "true") u = u.replace("_96.mp4", "_320.mp4");
  return u.replace(/^http:/, "https:");
}

async function saavnSearch(query) {
  const res = await fetchT(
    "https://www.jiosaavn.com/api.php?__call=search.getResults&q=" + encodeURIComponent(query) +
      "&_format=json&_marker=0&api_version=4&ctx=web6dot0",
    { headers: { "user-agent": UA } },
    15000
  );
  if (!res.ok) throw new Error(`فشل البحث (${res.status})`);
  const data = await res.json();
  return (data.results || []).filter((s) => s?.more_info?.encrypted_media_url);
}

const COVERISH = /karaoke|cover|tribute|instrumental|originally performed|made popular|made famous/i;

function rankSong(s, words) {
  const mi = s.more_info || {};
  const artists = (mi.artistMap?.primary_artists || []).map((a) => a.name).join(" ");
  const hay = `${htmlUnescape(s.title || "")} ${htmlUnescape(s.subtitle || "")} ${htmlUnescape(artists)}`.toLowerCase();
  let score = 0;
  for (const w of words) if (w.length > 1 && hay.includes(w)) score++;
  if (COVERISH.test(hay)) score -= 8;
  if (mi["320kbps"] === "true") score++;
  score += Math.min(Math.log10((Number(s.play_count) || 0) + 1), 3);
  return score;
}

async function findSaavnSong(query) {
  let words = query.trim().split(/\s+/).filter(Boolean).slice(0, 8);
  if (!words.length) return null;
  while (words.length) {
    const songs = await saavnSearch(words.join(" "));
    if (songs.length) {
      const ranked = songs.sort((a, b) => rankSong(b, words) - rankSong(a, words));
      for (const s of ranked.slice(0, 5)) {
        const url = saavnUrl(s.more_info.encrypted_media_url, s.more_info["320kbps"]);
        if (url.startsWith("https://")) return { s, url };
      }
    }
    if (words.length === 1) break;
    words = words.slice(0, -1); // لا نتائج: جرّب بصيغة أقصر
  }
  return null;
}

// تنظيف اسم الفنان من صيغة يوتيوب: "أغنية • Amr Diab" أو "X • 118 مليون مشاهدة • 3:47"
function cleanArtist(s) {
  const segs = String(s || "").split("•").map((x) => x.trim()).filter(Boolean);
  let out = segs[0] || "";
  if (/^(أغنية|فيديو|Song|Video|Music video|Video musical)$/i.test(out) && segs[1]) out = segs[1];
  if (/مشاهدة|views/.test(out) || /^\d+(:\d+)+$/.test(out)) out = "";
  return out;
}

// بحث يوتيوب ميوزك (بدون مفتاح API، عبر واجهة الموقع نفسها)
// يفضّل بطاقة "النتيجة الأولى" (الأغنية الأصلية) ثم أي عنصر يحمل videoId
async function ytSearchSong(query) {
  const res = await fetchT("https://music.youtube.com/youtubei/v1/search?prettyPrint=false", {
    method: "POST",
    headers: { "content-type": "application/json", "user-agent": UA },
    body: JSON.stringify({
      context: { client: { clientName: "WEB_REMIX", clientVersion: "1.20240401.01.00", hl: "ar", gl: "US" } },
      query,
    }),
  }, 15000);
  if (!res.ok) return null;
  const d = await res.json().catch(() => null);
  if (!d) return null;

  let card = null;
  const items = [];
  const walk = (o) => {
    if (!o || typeof o !== "object") return;
    if (Array.isArray(o)) return o.forEach(walk);
    if (o.musicCardShelfRenderer && !card) card = o.musicCardShelfRenderer;
    if (o.musicResponsiveListItemRenderer) items.push(o.musicResponsiveListItemRenderer);
    Object.values(o).forEach(walk);
  };
  walk(d);

  if (card) {
    const vid = card.thumbnailOverlay?.musicItemThumbnailOverlayRenderer?.content?.musicPlayButtonRenderer
      ?.playNavigationEndpoint?.watchEndpoint?.videoId;
    if (vid) {
      return {
        videoId: vid,
        title: htmlUnescape(card.title?.runs?.[0]?.text || ""),
        artist: cleanArtist((card.subtitle?.runs || []).map((r) => r.text).join("")),
      };
    }
  }
  for (const it of items) {
    const vid =
      it.playlistItemData?.videoId ||
      it.flexColumns?.[0]?.musicResponsiveListItemFlexColumnRenderer?.text?.runs?.[0]?.navigationEndpoint
        ?.watchEndpoint?.videoId;
    if (!vid) continue;
    const t = (it.flexColumns || []).map((c) =>
      (c.musicResponsiveListItemFlexColumnRenderer?.text?.runs || []).map((r) => r.text).join("")
    );
    return { videoId: vid, title: htmlUnescape(t[0] || ""), artist: cleanArtist(t[1] || "") };
  }
  return null;
}

// تحويل فيديو يوتيوب إلى صوت عبر سيرفر cobalt/yt-dlp الخاص بك
async function ytResolveAudio(env, videoId) {
  if (!env.SONG_API_URL) throw new Error("مصدر يوتيوب غير مفعّل بعد.\n\n" + SONG_SETUP);
  const headers = { accept: "application/json", "content-type": "application/json" };
  if (env.SONG_API_KEY) headers.authorization = `Api-Key ${env.SONG_API_KEY}`;
  const res = await fetchT(String(env.SONG_API_URL).replace(/\/+$/, "") + "/", {
    method: "POST",
    headers,
    body: JSON.stringify({
      url: `https://www.youtube.com/watch?v=${videoId}`,
      downloadMode: "audio",
      audioFormat: "m4a",
      audioBitrate: "320",
      filenameStyle: "basic",
    }),
  }, 25000);
  const j = await res.json().catch(() => null);
  if (j?.url && ["tunnel", "redirect", "stream"].includes(j.status)) return j.url;
  const code = j?.error?.code || `HTTP ${res.status}`;
  throw new Error(`سيرفر SONG_API_URL رفض الطلب: ${code}`);
}

async function sendAudioFile(env, chatId, url, filename, title, performer, seconds, coverUrl, replyTo) {
  const res = await fetchT(url, { headers: { "user-agent": UA } }, 90000);
  if (!res.ok) throw new Error(`فشل تحميل الصوت (${res.status})`);
  const blob = await res.blob();
  if (blob.size > 49 * 1024 * 1024) throw new Error("الملف أكبر من حد تلجرام (49MB)");
  const fd = new FormData();
  fd.append("chat_id", String(chatId));
  if (env.THREAD) fd.append("message_thread_id", String(env.THREAD));
  if (replyTo) fd.append("reply_parameters", JSON.stringify({ message_id: replyTo }));
  fd.append("audio", blob, filename);
  if (title) fd.append("title", trunc(title, 120));
  if (performer) fd.append("performer", trunc(performer, 120));
  if (seconds > 0) fd.append("duration", String(seconds));
  if (coverUrl) {
    try {
      const c = await fetchT(coverUrl, { headers: { "user-agent": UA } }, 10000);
      if (c.ok) {
        const cb = await c.blob();
        if (cb.size <= 90000) fd.append("thumbnail", cb, "cover.jpg");
      }
    } catch {}
  }
  const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendAudio`, { method: "POST", body: fd });
  const j = await r.json();
  if (!j.ok) throw new Error(j.description || "sendAudio failed");
  return j;
}

async function doSong(env, msg, args, reply) {
  const chatId = msg.chat.id;
  if (!args) {
    return void (await reply(
      "🎵 اكتب اسم الأغنية:\n/song amr diab nour ein\n\nأو ألصق رابط يوتيوب مباشرة:\n/song https://youtu.be/xxxx\n\n" +
        (env.SONG_API_URL ? "" : "ℹ️ المصدر الحالي: JioSaavn (كتالوج محدود).\n" + SONG_SETUP)
    ));
  }
  if (/^setup|شرح/i.test(args)) return void (await reply(SONG_SETUP));

  const wait = await reply("🎧 جاري البحث…");
  const waitId = wait.result?.message_id;
  try {
    let audio = null;

    // 1) يوتيوب (إن كان سيرفر cobalt مضبوطاً أو أُرسل رابط يوتيوب مباشرة)
    const ytm = args.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/|live\/))([\w-]{11})/);
    if (env.SONG_API_URL || ytm) {
      let videoId = ytm ? ytm[1] : null;
      let title = "", artist = "";
      if (!videoId) {
        const yt = await ytSearchSong(args);
        if (yt) ({ videoId, title, artist } = yt);
      }
      if (videoId) {
        const streamUrl = await ytResolveAudio(env, videoId);
        audio = {
          url: streamUrl,
          title: title || "song",
          artist,
          cover: `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`,
          ext: "m4a",
        };
      }
    }

    // 2) بديل: JioSaavn (بدون أي إعداد)
    if (!audio) {
      const f = await findSaavnSong(args);
      if (f) {
        const mi = f.s.more_info || {};
        const artists =
          htmlUnescape(mi.singers || (mi.artistMap?.primary_artists || []).map((a) => a.name).join(", ")) || "";
        audio = {
          url: f.url,
          title: htmlUnescape(f.s.title || args),
          artist: artists,
          album: htmlUnescape(mi.album || ""),
          cover: String(mi.image || ""),
          seconds: Number(mi.duration) || 0,
          ext: f.url.includes(".mp3") ? "mp3" : "m4a",
        };
      }
    }

    if (!audio) throw new Error("لم أجد الأغنية، جرّب اسماً آخر." + (env.SONG_API_URL ? "" : "\n\n" + SONG_SETUP));
    const fname = `${slugOf(audio.title)}-${slugOf(audio.artist) || "song"}.${audio.ext}`;
    await sendAudioFile(
      env, chatId, audio.url, fname,
      audio.title + (audio.album ? ` — ${audio.album}` : ""),
      audio.artist, audio.seconds || 0, audio.cover, msg.message_id
    );
    if (waitId) await tg(env, "deleteMessage", { chat_id: chatId, message_id: waitId }).catch(() => {});
  } catch (e) {
    const err = `❌ ${trunc(e.message, 300)}`;
    if (waitId) await tg(env, "editMessageText", { chat_id: chatId, message_id: waitId, text: err }).catch(() => {});
    else await reply(err);
  }
}

// ================== دروس الصور: /addlesson /done /lessons /dellesson ==================
const LS_PER = 10;
const LS_ADD_TTL = 60 * 60 * 3;
const padMsg = (n) => String(n).padStart(12, "0");
const normTitle = (s) => normTxt(s).replace(/\s+/g, " ").trim();

async function kvListAll(env, prefix) {
  const out = [];
  let cursor;
  do {
    const r = await env.CASES.list({ prefix, cursor });
    out.push(...r.keys);
    cursor = r.list_complete ? undefined : r.cursor;
  } while (cursor);
  return out;
}

async function lessonAll(env) {
  const keys = await kvListAll(env, "ls:");
  return keys
    .map((k) => ({ id: k.name.slice(3), title: k.metadata?.t || "" }))
    .sort((a, b) => a.title.localeCompare(b.title, undefined, { numeric: true }));
}

async function lessonFind(env, title) {
  const n = normTitle(title);
  return (await lessonAll(env)).find((l) => normTitle(l.title) === n) || null;
}

// يجمع صور الدرس (مرتبة بترتيب الرفع) ويخزنها مؤقتاً لسرعة التنقل
async function lessonLoad(env, id) {
  const title = (await env.CASES.get(`ls:${id}`)) || "";
  const keys = await kvListAll(env, `lp:${id}:`);
  const ids = keys.map((k) => k.metadata?.f).filter(Boolean);
  const c = { title, ids };
  if (ids.length) await env.CASES.put(`lsc:${id}`, JSON.stringify(c), { expirationTtl: 86400 });
  return c;
}

function lessonKb(id, i, n, uid) {
  return {
    inline_keyboard: [
      [
        { text: "⏮", callback_data: `lsn:${id}:${uid}:${(i - 1 + n) % n}` },
        { text: `${i + 1}/${n}`, callback_data: `lsn:${id}:${uid}:x` },
        { text: "⏭", callback_data: `lsn:${id}:${uid}:${(i + 1) % n}` },
      ],
      [{ text: "🔀 عشوائي", callback_data: `lsn:${id}:${uid}:r` }],
    ],
  };
}

const lessonCap = (title, i, n) => `📖 ${trunc(title, 200)}\n${i + 1}/${n}`;

async function lessonOpen(env, chatId, id, uid) {
  const c = await lessonLoad(env, id);
  if (!c.ids.length) {
    return void (await tg(env, "sendMessage", { chat_id: chatId, text: `😕 الدرس «${c.title}» لا يحتوي صوراً بعد.` }));
  }
  await tg(env, "sendPhoto", {
    chat_id: chatId,
    photo: c.ids[0],
    caption: lessonCap(c.title, 0, c.ids.length),
    reply_markup: lessonKb(id, 0, c.ids.length, uid),
  });
}

function lessonMenuView(all, pg, filtered, uid) {
  const pages = filtered ? 1 : Math.max(1, Math.ceil(all.length / LS_PER));
  pg = Math.min(Math.max(pg, 0), pages - 1);
  const items = filtered ? all.slice(0, 20) : all.slice(pg * LS_PER, pg * LS_PER + LS_PER);
  const rows = items.map((l) => [{ text: trunc(l.title, 60), callback_data: `lso:${l.id}:${uid}` }]);
  if (pages > 1) {
    const nav = [];
    if (pg > 0) nav.push({ text: "◀️", callback_data: `lsm:${pg - 1}:${uid}` });
    nav.push({ text: `${pg + 1}/${pages}`, callback_data: `lsm:${pg}:${uid}` });
    if (pg < pages - 1) nav.push({ text: "▶️", callback_data: `lsm:${pg + 1}:${uid}` });
    rows.push(nav);
  }
  return { text: "📚 اختر الدرس", reply_markup: { inline_keyboard: rows } };
}

// /addlesson اسم الدرس  ← يبدأ جلسة رفع الصور
async function doAddLesson(env, msg, args, reply) {
  const uid = msg.from?.id;
  const title = trunc(args.trim(), 100);
  if (!uid) return;
  if (!title) return void (await reply("اكتب اسم الدرس:\n/addlesson اسم الدرس\nثم أرسل الصور، وعند الانتهاء اكتب /done"));

  let l = await lessonFind(env, title);
  if (!l) {
    const id = Date.now().toString(36) + rnd(10, 99).toString(36);
    await env.CASES.put(`ls:${id}`, title, { metadata: { t: title } });
    l = { id, title };
  }
  await env.CASES.put(`lsadd:${msg.chat.id}:${uid}`, JSON.stringify({ id: l.id, title: l.title }), {
    expirationTtl: LS_ADD_TTL,
  });
  await reply(`📚 الدرس: ${l.title}\n\n📸 أرسل الصور الآن (كصور عادية وليس كملفات)، وعند الانتهاء اكتب /done\nكل صورة تُحفظ تظهر عليها 👍`);
}

// تُستدعى لكل صورة؛ ترجع true إن حُفظت ضمن جلسة رفع
async function lessonCapture(env, msg) {
  const uid = msg.from?.id;
  if (!uid) return false;
  const sess = await env.CASES.get(`lsadd:${msg.chat.id}:${uid}`);
  if (!sess) return false;
  const { id } = JSON.parse(sess);
  const p = msg.photo[msg.photo.length - 1];
  await env.CASES.put(`lp:${id}:${padMsg(msg.message_id)}`, "1", { metadata: { f: p.file_id } });
  await tg(env, "setMessageReaction", {
    chat_id: msg.chat.id,
    message_id: msg.message_id,
    reaction: [{ type: "emoji", emoji: "👍" }],
  }).catch(() => {});
  return true;
}

async function doDoneLesson(env, msg, reply) {
  const uid = msg.from?.id;
  const key = `lsadd:${msg.chat.id}:${uid}`;
  const sess = await env.CASES.get(key);
  if (!sess) return void (await reply("لا توجد جلسة رفع نشطة. ابدأ بـ /addlesson اسم الدرس"));
  const { id, title } = JSON.parse(sess);
  await env.CASES.delete(key);
  await env.CASES.delete(`lsc:${id}`);
  const c = await lessonLoad(env, id);
  await reply(`✅ تم حفظ الدرس «${title}»\n🖼 عدد الصور الآن: ${c.ids.length}\n\nلاستدعائه في أي محادثة: /lessons`);
}

// /lessons  أو  /lessons كلمة
async function doLessons(env, msg, args, reply) {
  let all = await lessonAll(env);
  if (!all.length) return void (await reply("😕 لا توجد دروس بعد. أضف درساً بـ:\n/addlesson اسم الدرس"));
  const q = normTitle(args);
  const filtered = !!q;
  if (filtered) {
    all = all.filter((l) => normTitle(l.title).includes(q));
    if (!all.length) return void (await reply(`😕 لا يوجد درس يحتوي: ${args}`));
    if (all.length === 1) return void (await lessonOpen(env, msg.chat.id, all[0].id, msg.from.id));
  }
  const v = lessonMenuView(all, 0, filtered, msg.from.id);
  await tg(env, "sendMessage", {
    chat_id: msg.chat.id,
    text: v.text,
    reply_markup: v.reply_markup,
    reply_parameters: { message_id: msg.message_id },
  });
}

async function doDelLesson(env, msg, args, reply) {
  if (!args.trim()) return void (await reply("اكتب اسم الدرس بالضبط:\n/dellesson اسم الدرس"));
  const l = await lessonFind(env, args);
  if (!l) return void (await reply("😕 لم أجد درساً بهذا الاسم."));
  const r = await env.CASES.list({ prefix: `lp:${l.id}:`, limit: 40 });
  await Promise.all(r.keys.map((k) => env.CASES.delete(k.name)));
  if (r.list_complete) {
    await env.CASES.delete(`ls:${l.id}`);
    await env.CASES.delete(`lsc:${l.id}`);
    await reply(`🗑 حُذف الدرس «${l.title}»`);
  } else {
    await reply("🗑 حُذفت 40 صورة والدرس فيه المزيد. كرر الأمر نفسه لإكمال الحذف.");
  }
}

async function lessonCallback(env, cb) {
  const chatId = cb.message?.chat?.id;
  if (!chatId) return;
  const parts = String(cb.data || "").split(":");
  const ack = (text) => tg(env, "answerCallbackQuery", { callback_query_id: cb.id, ...(text ? { text } : {}) });

  // رقم صاحب الجلسة داخل الزر (parts[2] في كل الأزرار). غيره لا يستطيع التحريك
  const owner = parts[2];
  if (String(cb.from?.id) !== String(owner)) {
    return void (await tg(env, "answerCallbackQuery", {
      callback_query_id: cb.id,
      text: "🔒 هذه ليست جلستك. اكتب /lessons لتفتح جلستك الخاصة",
      show_alert: true,
    }));
  }

  if (parts[0] === "lsm") {
    await ack();
    const v = lessonMenuView(await lessonAll(env), Number(parts[1]) || 0, false, owner);
    return void (await tg(env, "editMessageText", {
      chat_id: chatId,
      message_id: cb.message.message_id,
      text: v.text,
      reply_markup: v.reply_markup,
    }));
  }

  if (parts[0] === "lso") {
    await ack("⏳");
    return void (await lessonOpen(env, chatId, parts[1], owner));
  }

  // lsn:<id>:<uid>:<index | r | x>
  const id = parts[1];
  const act = parts[3];
  if (act === "x") return void (await ack());
  let c = null;
  try {
    c = JSON.parse((await env.CASES.get(`lsc:${id}`)) || "null");
  } catch {}
  if (!c) c = await lessonLoad(env, id);
  const n = c.ids.length;
  if (!n) return void (await ack("الدرس فارغ"));
  let i = act === "r" ? Math.floor(Math.random() * n) : Number(act);
  if (!Number.isInteger(i) || i < 0 || i >= n) i = 0;
  await ack();
  await tg(env, "editMessageMedia", {
    chat_id: chatId,
    message_id: cb.message.message_id,
    media: { type: "photo", media: c.ids[i], caption: lessonCap(c.title, i, n) },
    reply_markup: lessonKb(id, i, n, owner),
  });
}

// ================== /quiz cc : حالة سريرية جديدة في كل مرة ==================
const CC_SEG = 6000;

// يختار مقطعاً لم يُستعمل بعد من الدرس؛ وعند استنفاد كل المقاطع تبدأ دورة جديدة
function ccPickSegment(full, used) {
  const count = Math.max(1, Math.ceil(full.length / CC_SEG));
  let free = [];
  for (let i = 0; i < count; i++) if (!used.includes(i)) free.push(i);
  let reset = false;
  if (!free.length) {
    free = Array.from({ length: count }, (_, i) => i);
    reset = true;
  }
  const idx = pickOne(free);
  let chunk = full.slice(idx * CC_SEG, idx * CC_SEG + CC_SEG + 800);
  if (chunk.length < 1500 && full.length > CC_SEG) chunk = full.slice(-CC_SEG);
  return { chunk, idx, reset };
}

const CC_DIFF = {
  easy:
    "EASY: the case points to ONE classic entity. Questions: recognise the diagnosis from the typical signs, or recall one key feature or first-line step of the document. Wrong options are clearly different but still on topic.",
  medium:
    "MEDIUM (real exam level): the case has 1 or 2 findings that must be interpreted. Questions need APPLICATION: what the findings mean, which investigation to request and what to expect, which complication to look for, which treatment fits THIS patient. No bare definitions. At least 2 wrong options must tempt a student who half-knows the lesson.",
  hard:
    "HARD (residency level): the case contains a subtle element (atypical presentation, a special terrain such as age, pregnancy, comorbidity or drug, an exception, a borderline value) and the diagnosis is NEVER named. Questions must be a CHAIN of reasoning on the same case: Q1 deduce the diagnosis, stage or mechanism from the clues; Q2 the most useful next investigation and the finding expected; Q3 a complication, severity criterion or contraindication specific to this patient; Q4 the treatment adapted to the terrain. Every wrong option must be the correct answer for a neighbouring disease, stage or situation of the same chapter. All answers must still be supported by the document.",
};

function ccPrompt(n, diff, avoidFacts, avoidDx, seed, angles, text) {
  return `You are a senior medical-school examiner. From the DOCUMENT below, write ONE realistic clinical case (cas clinique) followed by ${n} multiple-choice questions about that same case.

LANGUAGE (mandatory): the DOCUMENT is written in ${docLang(text)}. Write the case, the questions, the options and the explanations in ${docLang(text)} ONLY. Never use English unless the document itself is English. Never translate.

DIFFICULTY: ${CC_DIFF[diff]}

SCOPE: stay strictly inside the DOCUMENT. Every fact tested must come from it. Never contradict it and never add facts, doses or thresholds that are not in it.

VARIETY (this case must differ from previous ones):
- Suggested patient: ${seed.sex}, ${seed.age}; setting: ${seed.setting}; angle: ${seed.angle}. Adapt if incompatible with the DOCUMENT.
- Choose a condition, form, stage or situation that the DOCUMENT covers and that is NOT in this list of previous main diagnoses: ${avoidDx.length ? avoidDx.join(" | ") : "(none)"}.
${avoidFacts.length ? `- Facts already asked, never test them again:\n  - ${avoidFacts.join("\n  - ")}\n` : ""}
THE CASE ("case"): 500 to 900 characters: age, sex, job or context, history, symptoms, vital signs and exam findings with units, consistent with the DOCUMENT. Do NOT state the diagnosis or its synonyms.
"dx": the main diagnosis or entity of the case (3 to 8 words).

THE QUESTIONS: all about THIS case, each testing a different fact, using these angles in order when the DOCUMENT allows it: ${angles.join(" | ")}. Switch angle if the DOCUMENT does not cover one.

LINK BETWEEN THE CASE AND THE QUESTIONS (most important for this task):
- First decide the questions and the document facts they test, THEN write the case so that it contains every clue needed to answer each question (a finding, value, history item or terrain that points to the answer).
- Every question must depend on THIS patient's data (age, findings, values, terrain, evolution) and mention a specific element of the case. A question that could be answered without reading the case is forbidden.
- No filler: every sentence of history, exam or lab must be used by at least one question or be needed to reach the diagnosis. Never add details that no question uses or that point to a different disease.
- Order the questions as a natural reasoning path on the patient: diagnosis, then investigation, then complication or severity, then treatment.
- The case must never contradict a correct option or an explanation (values, terrain, signs).

RULES:
- Each correct answer must be explicitly stated in the DOCUMENT. Copy a short VERBATIM excerpt (8 to 40 words, same language) into "evidence".
- Exactly 5 options, exactly 1 correct, the 4 others definitely wrong because of one precise detail. Similar length and form; the correct option must not systematically be the longest.
- If the DOCUMENT gives a list, never use one item as correct while other items of that list appear as wrong options.
- No "all of the above", "none of the above", "A and B". Never mention "the text", "the document", "the course".
- No superlatives (most common, main) unless the DOCUMENT states that ranking.
- question: max 260 characters, refers to the case. Each option: max 90 characters. explanation: max 180 characters.

Reply ONLY with JSON:
{"case":"...","dx":"...","questions":[{"fact":"3 to 8 words","question":"...","options":["...","...","...","...","..."],"correct":0,"evidence":"verbatim excerpt","explanation":"..."}]}
("correct" is the index 0 to 4.)

DOCUMENT:
${text}`;
}

async function doQuizCC(env, msg, args, reply) {
  const chatId = msg.chat.id;
  const rt = msg.reply_to_message;
  const f = fileOf(rt);
  const msgText = rt?.text || rt?.caption || "";
  const t0 = Date.now();

  if (!f && !msgText) {
    return void (await reply("↩️ رد على ملف أو نص ثم اكتب:\n/quiz cc ← حالة + 3 أسئلة\n/quiz cc 4 hard ← 4 أسئلة صعبة (الحد 5)"));
  }
  if (f) {
    const pr = fileProblem(f);
    if (pr) return void (await reply(pr));
  }

  const low = args.toLowerCase();
  const diff = parseDiff(low);
  const num = Math.min(Math.max(parseInt(low.match(/\d+/)?.[0] ?? "3", 10), 1), 5);

  const wait = await reply("⏳ جاري كتابة حالة سريرية جديدة...");
  const waitId = wait.result?.message_id;

  try {
    const full = f ? await getPdfFull(env, f) : msgText.slice(0, PDF_STORE_CHARS);

    // الذاكرة: الأسئلة السابقة، التشخيصات السابقة، المقاطع المستعملة
    const key = `qc:${f ? f.file_unique_id : hashStr(msgText)}`;
    let st = { avoid: [], dx: [], seg: [] };
    try {
      const r = await env.CASES.get(key);
      if (r) {
        const p = JSON.parse(r);
        if (Array.isArray(p)) st.avoid = p;
        else st = { avoid: p.avoid || [], dx: p.dx || [], seg: p.seg || [] };
      }
    } catch {}

    const effort = diff === "easy" ? "low" : "medium";
    const callLLM = (prompt, o = {}) =>
      askGroq(env, SYSTEM, prompt, 4500, !!o.json, 35000, { temperature: o.temperature ?? 0.2, effort: o.effort ?? effort });

    let best = null;
    let fallback = null;
    const tried = [];

    for (let attempt = 0; attempt < 3 && !best; attempt++) {
      if (attempt > 0 && Date.now() - t0 > 40000) break;
      const seg = ccPickSegment(full, [...st.seg, ...tried]);
      tried.push(seg.idx);

      let j = null;
      try {
        const raw = await askGroq(
          env,
          SYSTEM,
          ccPrompt(num + 1, diff, st.avoid.slice(-20), st.dx.slice(-10), makeSeed("any"), pickAngles(num + 1), seg.chunk),
          5500,
          true,
          30000,
          { temperature: 0.6, effort }
        );
        j = safeJSON(raw);
      } catch {
        continue;
      }

      const c = String(j?.case || "").trim();
      const dx = String(j?.dx || "").trim();
      const good = sanitizeQuestions(j?.questions, seg.chunk, st.avoid);
      if (c.length < 200 || !good.length) continue;

      // تحقق بحل أعمى مع الحالة السريرية
      const ok = await verifyQuestions(callLLM, good, `CLINICAL CASE:\n${c}\n\nDOCUMENT:\n${seg.chunk}`);
      if (!ok.length) continue;

      const cand = { c, dx, qs: ok.slice(0, num), seg };
      const dupDx = dx && st.dx.some((d) => norm(d) === norm(dx));
      const enough = ok.length >= Math.min(num, 2);

      if (!dupDx && enough) best = cand;
      else if (!fallback || cand.qs.length > fallback.qs.length) fallback = cand;
    }

    best = best || fallback;
    if (!best) throw new Error("لم أستطع توليد حالة جيدة من هذا الملف، أعد المحاولة");

    const qs = best.qs.map(shuffleOptions);

    if (waitId) await tg(env, "deleteMessage", { chat_id: chatId, message_id: waitId }).catch(() => {});

    const cm = await tg(env, "sendMessage", {
      chat_id: chatId,
      text: trunc(`📋 Cas clinique\n\n${best.c}`, 4000),
      reply_parameters: { message_id: msg.message_id },
    });
    const replyId = cm?.result?.message_id || msg.message_id;

    const askedFacts = [];
    let sent = 0;
    for (const q of qs) {
      const pr = await tg(env, "sendPoll", {
        chat_id: chatId,
        question: trunc(`${DIFF[diff].icon} [${sent + 1}/${qs.length}] ${q.question}`, 300),
        options: q.options.map((o) => trunc(o, 100)),
        type: "quiz",
        correct_option_id: q.correct,
        explanation: trunc(q.explanation || "", 200),
        is_anonymous: false,
        reply_parameters: { message_id: replyId },
      });
      if (pr?.ok) {
        await pollRegister(env, pr.result.poll.id, chatId, q.correct);
        sent++;
        askedFacts.push(trunc(q.fact, 110));
      }
      await new Promise((r) => setTimeout(r, 300));
    }

    try {
      await env.CASES.put(
        key,
        JSON.stringify({
          avoid: [...st.avoid, ...askedFacts].slice(-40),
          dx: best.dx ? [...st.dx, trunc(best.dx, 80)].slice(-15) : st.dx,
          seg: best.seg.reset ? [best.seg.idx] : [...st.seg, best.seg.idx],
        }),
        { expirationTtl: 60 * 60 * 24 * 60 }
      );
    } catch {}
  } catch (e) {
    const err = `❌ خطأ: ${trunc(e.message, 300)}`;
    if (waitId) await tg(env, "editMessageText", { chat_id: chatId, message_id: waitId, text: err }).catch(() => {});
    else await reply(err);
  }
}


// ================== /qf : أسئلة بتوجيه خاص منك ==================
async function doQuizFocus(env, msg, args, reply) {
  const chatId = msg.chat.id;
  const rt = msg.reply_to_message;
  const f = fileOf(rt);
  const msgText = rt?.text || rt?.caption || "";

  if (!f && !msgText) {
    return void (await reply(
      "↩️ رد على ملف أو نص ثم اكتب:\n/qf 5 hard ركز على العلاج\n/qf 3 أسئلة عن التشخيص التفريقي فقط\n(الرقم والمستوى اختياريان، والباقي هو توجيهك. الحد 10 أسئلة)"
    ));
  }
  if (f) {
    const pr = fileProblem(f);
    if (pr) return void (await reply(pr));
  }

  // الرقم والمستوى في بداية الأمر، وما بعدهما هو التوجيه
  const toks = args.trim().split(/\s+/).filter(Boolean);
  let num = 1, diffWord = "";
  while (toks.length) {
    const t = toks[0].toLowerCase();
    if (/^\d{1,2}$/.test(t)) num = parseInt(t, 10);
    else if (/^(easy|medium|hard|facile|difficile|سهل|متوسط|صعب)$/.test(t)) diffWord = t;
    else break;
    toks.shift();
  }
  num = Math.min(Math.max(num, 1), 10);
  const diff = parseDiff(diffWord);
  const focus = trunc(toks.join(" "), 400);

  const wait = await reply("⏳ جاري تجهيز الأسئلة حسب توجيهك...");
  const waitId = wait.result?.message_id;

  try {
    const full = f ? await getPdfFull(env, f) : msgText.slice(0, PDF_STORE_CHARS);

    // نختار من الملف المقاطع المتعلقة بتوجيهك
    let src = full;
    if (focus) {
      const chunks = chunkText(full);
      let kws = tokensOf(focus);
      let idx = pickChunks(chunks, kws, 6).idx;
      if (!idx.length) {
        try {
          kws = [...new Set([...kws, ...(await keywordsFor(env, focus, full.slice(0, 500)))])];
          idx = pickChunks(chunks, kws, 6).idx;
        } catch {}
      }
      if (idx.length) src = idx.map((i) => chunks[i]).join("\n---\n");
    }

    const key = `qz:${f ? f.file_unique_id : hashStr(msgText)}`;
    let avoid = [];
    try {
      const r = await env.CASES.get(key);
      if (r) avoid = JSON.parse(r);
    } catch {}

    const effort = diff === "easy" ? "low" : "medium";
    const callLLM = (prompt, o = {}) =>
      askGroq(env, SYSTEM, prompt, 4500, !!o.json, 35000, { temperature: o.temperature ?? 0.4, effort: o.effort ?? effort });

    const quiz = await buildQuiz(callLLM, { n: num, diff, avoid, text: src, focus });
    if (!quiz.length) throw new Error("لم أستطع توليد أسئلة جيدة بهذا التوجيه، جرّب صياغة أخرى");

    if (waitId) await tg(env, "deleteMessage", { chat_id: chatId, message_id: waitId }).catch(() => {});

    const asked = [];
    let sent = 0;
    for (const q of quiz) {
      const pr = await tg(env, "sendPoll", {
        chat_id: chatId,
        question: trunc(`${DIFF[diff].icon} [${sent + 1}/${quiz.length}] ${q.question}`, 300),
        options: q.options.map((o) => trunc(o, 100)),
        type: "quiz",
        correct_option_id: q.correct,
        explanation: trunc(q.explanation || "", 200),
        is_anonymous: false,
        reply_parameters: { message_id: msg.message_id },
      });
      if (pr?.ok) {
        await pollRegister(env, pr.result.poll.id, chatId, q.correct);
        sent++;
        asked.push(trunc(q.fact, 110));
      }
      await new Promise((r) => setTimeout(r, 300));
    }

    if (asked.length) {
      try {
        await env.CASES.put(key, JSON.stringify([...avoid, ...asked].slice(-20)), { expirationTtl: 60 * 60 * 24 * 30 });
      } catch {}
    }
  } catch (e) {
    const err = `❌ خطأ: ${trunc(e.message, 300)}`;
    if (waitId) await tg(env, "editMessageText", { chat_id: chatId, message_id: waitId, text: err }).catch(() => {});
    else await reply(err);
  }
}

// ================== /cours : شرح الدرس بالفرنسية والعربية مثل دروس الأستاذ ==================
const COURS_CHUNK = 5500;   // حجم كل جزء يُشرح في طلب واحد
const COURS_MAX_PARTS = 8;  // أقصى عدد أجزاء (حماية لحدود Groq وCloudflare)

// تقسيم الدرس عند العناوين أولاً، ثم عند الحجم
function coursSplit(text) {
  const paras = String(text).split(/\n(?=\s*(?:#{1,3}\s|\d{1,2}[.)]\s+[A-ZÉÈÀ]|[IVX]+[.)]\s|[A-D][.)]\s))/);
  const parts = [];
  let cur = "";
  for (const p of paras) {
    if (cur && (cur + "\n" + p).length > COURS_CHUNK) {
      parts.push(cur);
      cur = p;
    } else cur = cur ? cur + "\n" + p : p;
  }
  if (cur) parts.push(cur);
  // أي جزء ما زال كبيراً يُقطع بالحجم
  return parts.flatMap((p) => (p.length > COURS_CHUNK * 1.4 ? chunkText(p, COURS_CHUNK) : [p]));
}

function coursPrompt(chunk, idx, total, prevTitles) {
  return `أنت أستاذ طب ذكي تشرح درساً لطلاب السنة الرابعة طب (منهاج فرنكوفوني، جامعة الجزائر). ستشرح الجزء ${idx} من ${total} من الدرس.

الأسلوب المطلوب (مهم جداً، قلّد هذا الأسلوب بدقة):
- اتبع ترتيب الدرس وعناوينه كما هي، ولا تحذف أي معلومة من الأستاذ ولا تضف معلومات طبية من خارج النص (لا جرعات ولا نسب غير موجودة في النص).
- لكل عنوان أصلي: اكتب عنواناً ثنائي اللغة "Français – العربية"، ثم:
  Français : (نص الأستاذ أو صياغته الدقيقة بالفرنسية)
  العربية: (ترجمة وشرح واضح بالعربية، مع إبقاء المصطلحات الطبية بالفرنسية)
- بعد النص الأصلي اشرح بطريقة ذكية: "لنفهم جزءاً بجزء"، تشبيه بسيط من الحياة اليومية (مثل البالونات أو الصمام)، وسلسلة سببية بأسهم (مثال: Déficit AAT → Excès d'élastase → Destruction de l'élastine → Emphysème).
- أضف "طريقة الحفظ" بقاعدة لغوية أو ربط ذكي (مثل: Pan = كامل، Centro = المركز، Shunt = دم بلا هواء، Espace mort = هواء بلا دم).
- حيث يوجد تشابه أو تقابل بين مفهومين (أنواع، أشكال سريرية، أدوية، مراحل) ابنِ جدول مقارنة بصيغة Markdown (| ... |).
- أضف "معلومة امتحانية" أو "فخ شائع" في الأماكن التي يُسأل فيها الطلاب كثيراً.
- فسّر كل مصطلح فرنسي صعب عند أول ظهور (مثل: Effet de clapet, Ventilation collatérale).
- لا تستعمل الرموز LaTeX. اكتب النسب كنص (Tiffeneau = VEMS/CVF).
- ممنوع منعاً باتاً: الروابط (http, www)، الصور، أسماء المواقع، عبارات مثل "انظر الرابط". اكتب نص الشرح فقط.
- اجعل كل سطر قصيراً (لا يتجاوز 220 حرفاً) وقسّم الفقرات الطويلة إلى نقاط.
- لا تبدأ سطراً بجدول ضخم؛ الجدول بحد أقصى 4 أعمدة وخلاياه قصيرة (أقل من 80 حرفاً).

FORMAT صارم (سيُحوَّل إلى PDF):
- العنوان الرئيسي: سطر يبدأ بـ "## "
- العنوان الفرعي: سطر يبدأ بـ "### "
- النقاط: أسطر تبدأ بـ "- "
- الجداول: Markdown عادي بصف الفاصل |---|---|
- التمييز: استعمل **نص** للعريض فقط عند الضرورة.
- لا تكتب مقدمة ولا خاتمة عامة، ابدأ بالشرح مباشرة.
${prevTitles.length ? `\nالعناوين التي شُرحت في الأجزاء السابقة (لا تكررها): ${prevTitles.join(" | ")}\n` : ""}
نص الدرس (الجزء ${idx}/${total}):
${chunk}`;
}

// تحويل Markdown البسيط الناتج إلى HTML (مع جداول وRTL تلقائي لكل سطر)
function coursMd(md) {
  // حذف الروابط والصور من مخرجات النموذج
  md = String(md)
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\((?:https?:\/\/|www\.)[^)]*\)/g, "$1")
    .replace(/(?:https?:\/\/|www\.)\S+/g, "");

  const inline = (s) => {
    let h = escHtml(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
    // عزل المقاطع الفرنسية/اللاتينية داخل النص العربي حتى لا تنقلب الأقواس والترتيب
    if (/[\u0600-\u06ff]/.test(s)) {
      h = h.replace(/([A-Za-zÀ-ÿ0-9][A-Za-zÀ-ÿ0-9'’%.,\-\/ ]*[A-Za-zÀ-ÿ0-9%])/g, '<bdi dir="ltr">$1</bdi>');
    }
    return h;
  };
  const dirOf = (s) => ((s.match(/[\u0600-\u06ff]/g) || []).length > (s.match(/[A-Za-zÀ-ÿ]/g) || []).length ? "rtl" : "ltr");
  const lines = String(md).replace(/\r/g, "").split("\n");
  const out = [];
  let list = false;
  const closeList = () => { if (list) { out.push("</ul>"); list = false; } };

  for (let i = 0; i < lines.length; i++) {
    const ln = lines[i].trimEnd();
    if (!ln.trim()) { closeList(); continue; }

    // جدول
    if (ln.trim().startsWith("|") && /^\s*\|?\s*:?-{2,}/.test(lines[i + 1] || "")) {
      closeList();
      const cells = (l) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
      const head = cells(ln);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) { rows.push(cells(lines[i])); i++; }
      i--;
      out.push(
        `<div class="tw"><table><thead><tr>${head.map((h) => `<th dir="${dirOf(h)}">${inline(h)}</th>`).join("")}</tr></thead><tbody>` +
          rows.map((r) => `<tr>${r.map((c) => `<td dir="${dirOf(c)}">${inline(c)}</td>`).join("")}</tr>`).join("") +
          `</tbody></table></div>`
      );
      continue;
    }

    let m;
    if ((m = ln.match(/^#{1,2}\s+(.+)/))) { closeList(); out.push(`<h2 dir="${dirOf(m[1])}">${inline(m[1])}</h2>`); }
    else if ((m = ln.match(/^#{3,6}\s+(.+)/))) { closeList(); out.push(`<h3 dir="${dirOf(m[1])}">${inline(m[1])}</h3>`); }
    else if ((m = ln.match(/^\s*[-*•]\s+(.+)/))) {
      if (!list) { out.push("<ul>"); list = true; }
      out.push(`<li dir="${dirOf(m[1])}">${inline(m[1])}</li>`);
    } else {
      closeList();
      const t = ln.trim();
      let cls = "";
      if (/^(Français|French)\s*:/i.test(t)) cls = "fr";
      else if (/^العربية\s*:/.test(t)) cls = "ar";
      else if (/^(معلومة امتحانية|فخ شائع|احفظ|طريقة الحفظ|تذكّر|تذكر)/.test(t)) cls = "tip";
      out.push(`<p class="${cls}" dir="${dirOf(t)}">${inline(t)}</p>`);
    }
  }
  closeList();
  return out.join("\n");
}

function coursHtml(title, body, sub = "Cours expliqué – شرح الدرس بالفرنسية والعربية", dir = "ltr") {
  return `<!doctype html><html lang="ar" dir="${dir}"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box}
html,body{width:100%;max-width:100%}
body{margin:0;padding:0;background:#fff;color:#1f2933;font-family:'Cairo','Noto Sans Arabic','Segoe UI',Arial,sans-serif;font-size:14.5px;line-height:1.8;overflow-wrap:anywhere;word-break:break-word;text-align:start}
.page{width:100%;max-width:100%;padding:0}
.hero{background:linear-gradient(135deg,#0f566f,#1c7a99);color:#fff;border-radius:14px;padding:20px 26px;margin:0 0 18px;width:100%}
.hero h1{margin:0 0 4px;font-size:25px;line-height:1.4}
.hero span{opacity:.85;font-size:12.5px}
h2{font-size:18.5px;color:#0f566f;background:#eaf4f8;border-inline-start:6px solid #0f566f;border-radius:8px;padding:8px 14px;margin:22px 0 10px;page-break-after:avoid;width:100%}
h3{font-size:16px;color:#7a3e9d;margin:16px 0 6px;page-break-after:avoid}
p{margin:6px 0;width:100%;max-width:100%}
bdi{unicode-bidi:isolate}
p.fr{background:#f6f8fa;border-inline-start:4px solid #2b6f8a;border-radius:6px;padding:7px 12px}
p.ar{background:#fbf7ee;border-inline-start:4px solid #b0803a;border-radius:6px;padding:7px 12px}
p.tip{background:#fff3e0;border:1px dashed #e08e1a;border-radius:8px;padding:8px 12px;font-weight:600}
ul{margin:6px 0;padding-inline-start:24px;max-width:100%}
li{margin:3px 0}
.tw{margin:12px 0;page-break-inside:avoid;max-width:100%;overflow:hidden}
table{width:100%;max-width:100%;border-collapse:collapse;font-size:13.5px;table-layout:fixed}
th{background:#0f566f;color:#fff;padding:7px 10px;border:1px solid #0f566f}
td{padding:6px 10px;border:1px solid #cfd8dc;vertical-align:top}
tr:nth-child(even) td{background:#f5f9fb}
b{color:#0b3d4f}
</style></head><body>
<div class="page">
<div class="hero"><h1>${escHtml(title)}</h1><span>${escHtml(sub)}</span></div>
${body}
</div>
</body></html>`;
}

async function coursPdf(env, html) {
  const browser = await puppeteer.launch(env.BROWSER);
  try {
    const page = await browser.newPage();
await page.setViewport({ width: 794, height: 1123 }); // عرض A4 بالبكسل
await page.setContent(html, { waitUntil: "networkidle0", timeout: 9000 }).catch(() => {});
await page.evaluate(() => document.fonts.ready).catch(() => {});
await new Promise((r) => setTimeout(r, 300));
return await page.pdf({
  format: "A4",
  printBackground: true,
  preferCSSPageSize: false,
  displayHeaderFooter: true,
  headerTemplate: "<span></span>",
  footerTemplate:
    '<div style="width:100%;text-align:center;font-size:8px;color:#888"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',
  margin: { top: "14mm", right: "14mm", bottom: "16mm", left: "14mm" },
});
  } finally {
    await browser.close();
  }
}

async function doCours(env, msg, args, reply) {
  const chatId = msg.chat.id;
  const rt = msg.reply_to_message;
  const f = fileOf(rt);
  if (!f && !(rt?.text || rt?.caption)) {
    return void (await reply("↩️ رد على ملف الدرس (PDF, Word, PowerPoint, نص أو صورة) ثم اكتب:\n/cours ← شرح كامل بالفرنسية والعربية في PDF\n/cours text ← إرسال الشرح كرسائل نصية بدل PDF"));
  }
  const asText = /\btext\b|\btxt\b|نص/i.test(args);
  const wait = await reply("📖 جاري قراءة الدرس وتجهيز الشرح (قد يستغرق دقيقة أو أكثر)...");
  const waitId = wait.result?.message_id;
  const t0 = Date.now();
  const step = (t) =>
    waitId ? tg(env, "editMessageText", { chat_id: chatId, message_id: waitId, text: t }).catch(() => {}) : null;

  try {
    const full = await getSource(env, rt);
    if (!full) throw new Error("لا يوجد نص");

    let parts = coursSplit(full);
    let note = "";
    if (parts.length > COURS_MAX_PARTS) {
      parts = parts.slice(0, COURS_MAX_PARTS);
      note = `\n⚠️ الدرس طويل جداً، شُرحت أول ${COURS_MAX_PARTS} أجزاء فقط. أرسل الباقي كملف منفصل.`;
    }
    const n = parts.length;

    // نشرح الأجزاء على دفعات متوازية صغيرة (2 في كل مرة) مع إعادة محاولة
    const results = new Array(n).fill("");
    const run = async (i) => {
      for (let a = 0; a < 2 && !results[i]; a++) {
        try {
          results[i] = await askGroq(env, SYSTEM, coursPrompt(parts[i], i + 1, n, []), 6500, false, 55000, {
            temperature: 0.4,
            effort: "low",
          });
        } catch (e) {
          if (a === 1) results[i] = `## ⚠️ الجزء ${i + 1}\n- تعذر شرح هذا الجزء: ${trunc(e.message, 100)}`;
        }
      }
    };
    for (let i = 0; i < n; i += 2) {
      await step(`📖 جاري شرح الأجزاء ${i + 1}–${Math.min(i + 2, n)} من ${n} (${Math.round((Date.now() - t0) / 1000)}s)`);
      await Promise.all([run(i), i + 1 < n ? run(i + 1) : null]);
    }

    const md = results.join("\n\n");
    const base = f?.name?.replace(/\.[a-z0-9]+$/i, "") || (args.replace(/\b(text|txt)\b/gi, "").trim() || "Cours");

    if (waitId) await tg(env, "deleteMessage", { chat_id: chatId, message_id: waitId }).catch(() => {});

    if (asText) {
      const plain = md.replace(/^#{1,6}\s+/gm, "").replace(/\*\*/g, "");
      for (const p of splitMessage(plain)) await reply(p);
    } else {
      const pdf = await Promise.race([
        coursPdf(env, coursHtml(base, coursMd(md))),
        new Promise((_, rej) => setTimeout(() => rej(new Error("انتهت مهلة إنشاء الـ PDF، جرّب /cours text")), 30000)),
      ]);
      await sendPdf(env, chatId, pdf, `${slugOf(base)}-cours.pdf`, `📖 شرح الدرس (${n} أجزاء)${note}`, msg.message_id);
    }
  } catch (e) {
    const err = `❌ خطأ: ${trunc(e.message, 300)}`;
    if (waitId) await tg(env, "editMessageText", { chat_id: chatId, message_id: waitId, text: err }).catch(() => {});
    else await reply(err);
  }
}

// ================== /notes : نقاط الدرس كاملاً سطراً سطراً (PDF أو رسالة) ==================
const NOTES_CHUNK = 6000;
const NOTES_MAX_PARTS = 8;

function notesPrompt(chunk, idx, total, lang) {
  return `You are an expert medical note-taker. Turn part ${idx} of ${total} of the DOCUMENT into exhaustive, perfectly organized revision notes: the whole content as short bullet points, one fact per line.
${langRule(lang)}

RULES:
- Cover EVERYTHING in this part, in the order of the document: every definition, number, classification, sign, drug, criterion, cause, complication. Skip nothing, add nothing that is not in the document.
- One idea per line, telegraphic style, max 150 characters. No long sentences.
- Group the lines under headings that follow the structure of the document.
- If the document compares entities, types or stages, add a Markdown table.
- Put the 1 to 3 most important facts of a section in lines starting with "> Retenir : " (in the document's language).

FORMAT (strict, it will be rendered into a PDF):
${idx === 1 ? '- First line: "# " followed by a short title of the lesson.' : '- This is a continuation: do NOT write any "# " title line.'}
- Main headings: lines starting with "## ".
- Sub-headings: lines starting with "### ".
- Bullets: lines starting with "- "; sub-bullets: lines starting with "  - " (two spaces).
- Tables: Markdown with a separator row (| --- | --- |).
- No bold, no asterisks, no emojis, no other Markdown.

DOCUMENT (part ${idx}/${total}):
${chunk}`;
}

// تحويل صيغة الملاحظات إلى رسالة نصية منسّقة
function notesToText(md) {
  return String(md)
    .replace(/\r/g, "")
    .split("\n")
    .map((l) => {
      let m;
      if ((m = l.match(/^#\s+(.+)/))) return `📘 ${m[1].toUpperCase()}\n`;
      if ((m = l.match(/^##\s+(.+)/))) return `\n📌 ${m[1]}`;
      if ((m = l.match(/^#{3,6}\s+(.+)/))) return `\n🔹 ${m[1]}`;
      if ((m = l.match(/^>\s*(.+)/))) return `⭐ ${m[1]}`;
      if ((m = l.match(/^\s{2,}[-*•]\s+(.+)/))) return `     ◦ ${m[1]}`;
      if ((m = l.match(/^[-*•]\s+(.+)/))) return `• ${m[1]}`;
      if (l.trim().startsWith("|")) {
        const cells = l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
        if (cells.every((c) => /^:?-{2,}:?$/.test(c))) return null;
        return `▫️ ${cells.join("  ◂▸  ")}`;
      }
      return l;
    })
    .filter((x) => x !== null)
    .join("\n")
    .replace(/\*\*/g, "")
    .replace(/\n{3,}/g, "\n\n");
}

async function doNotes(env, msg, args, reply) {
  const chatId = msg.chat.id;
  const rt = msg.reply_to_message;
  const f = fileOf(rt);
  if (!f && !(rt?.text || rt?.caption)) {
    return void (await reply(
      "↩️ رد على ملف أو صورة أو نص ثم اكتب:\n/notes ← نقاط الدرس كاملاً في PDF\n/notes text ← نفس النقاط كرسائل مباشرة\nأضف fr أو ar لفرض اللغة"
    ));
  }
  if (f) {
    const pr = fileProblem(f);
    if (pr) return void (await reply(pr));
  }

  const low = args.toLowerCase();
  const asText = /\btext\b|\btxt\b|\bmsg\b|message|نص|رسالة|رسائل/.test(low);
  const lang = /\bfr\b|français|فرنسي/.test(low) ? "fr" : AR_FLAG.test(args) ? "ar" : "auto";

  const wait = await reply("📝 جاري قراءة الدرس وتجهيز النقاط...");
  const waitId = wait.result?.message_id;
  const t0 = Date.now();
  const step = (t) =>
    waitId ? tg(env, "editMessageText", { chat_id: chatId, message_id: waitId, text: t }).catch(() => {}) : null;

  try {
    const full = await getSource(env, rt);
    if (!full) throw new Error("لا يوجد نص");

    let parts = chunkText(full, NOTES_CHUNK);
    let note = "";
    if (parts.length > NOTES_MAX_PARTS) {
      parts = parts.slice(0, NOTES_MAX_PARTS);
      note = `\n⚠️ الدرس طويل جداً، لُخّصت أول ${NOTES_MAX_PARTS} أجزاء فقط. أرسل الباقي كملف منفصل.`;
    }
    const n = parts.length;

    const results = new Array(n).fill("");
    const run = async (i) => {
      for (let a = 0; a < 2 && !results[i]; a++) {
        try {
          let out = await askGroq(env, SYSTEM, notesPrompt(parts[i], i + 1, n, lang), 5000, false, 55000, {
            temperature: 0.2,
            effort: "low",
          });
          // الأجزاء بعد الأول لا تحمل عنواناً رئيسياً
          if (i > 0) out = out.replace(/^#\s+.*$/gm, "");
          results[i] = out;
        } catch (e) {
          if (a === 1) results[i] = `## ⚠️ Partie ${i + 1}\n- ${trunc(e.message, 100)}`;
        }
      }
    };
    for (let i = 0; i < n; i += 2) {
      await step(`📝 جاري تلخيص الأجزاء ${i + 1}–${Math.min(i + 2, n)} من ${n} (${Math.round((Date.now() - t0) / 1000)}s)`);
      await Promise.all([run(i), i + 1 < n ? run(i + 1) : null]);
    }

    const md = results.join("\n\n");
    const arabic = isArabicText(md);
    if (waitId) await tg(env, "deleteMessage", { chat_id: chatId, message_id: waitId }).catch(() => {});

    if (asText || arabic) {
      for (const p of splitMessage(notesToText(md))) await reply(p);
      if (arabic && !asText) await reply("ℹ️ العربية غير مدعومة داخل الـ PDF، أُرسلت النقاط كنص." + note);
      else if (note) await reply(note.trim());
    } else {
      const base = f?.name?.replace(/\.[a-z0-9]+$/i, "") || "";
      const bytes = await buildExplainPdf(md, base, "Notes de cours");
      await sendPdf(env, chatId, bytes, `${slugOf(base || "notes")}-notes.pdf`, `📝 Notes (${n} parties)${note}`, msg.message_id);
    }
  } catch (e) {
    const err = `❌ خطأ: ${trunc(e.message, 300)}`;
    if (waitId) await tg(env, "editMessageText", { chat_id: chatId, message_id: waitId, text: err }).catch(() => {});
    else await reply(err);
  }
}


// ================== /table : جدول ملخص احترافي للدرس كاملاً (PDF) ==================
const TABLE_CHUNK = 5500;
const TABLE_MAX_PARTS = 8;

const TABLE_AR_SECTIONS =
  "التعريف | الوبائيات وعوامل الخطر | الفيزيولوجيا المرضية | الأعراض السريرية | الفحوصات والتشخيص | العلاج | المضاعفات والإنذار | الوقاية";

function tablePrompt(chunk, idx, total, lang) {
  const langLine =
    lang === "ar"
      ? `OUTPUT LANGUAGE (MANDATORY, overrides everything else): the document may be in French, but you MUST write EVERY text value (title, section names, "topic", "details", "key") in simple Arabic. Translate the content; never copy French sentences. Keep the French medical term in parentheses ONLY the first time a key term appears, e.g. "التهاب الرئة (pneumonie)". Numbers, units and standard abbreviations (CRP, VEMS, TA, ECG...) stay unchanged. Use these Arabic section names whenever they fit (so parts of the lesson can be merged): ${TABLE_AR_SECTIONS}.`
      : langRule(lang);
  return `You are an expert medical teacher building a SUMMARY TABLE of a lesson for revision. This is part ${idx} of ${total} of the DOCUMENT.
${langLine}

GOAL: turn this part into table rows that cover EVERYTHING important, so the student can revise the whole lesson from the table alone.

RULES:
- Follow the order of the document. Cover every definition, classification, sign, number, criterion, drug, cause, complication, and treatment. Add nothing that is not in the document (no invented doses, values or criteria).
- Group the rows into sections that follow the structure of the document (e.g. Définition, Épidémiologie, Physiopathologie, Clinique, Examens, Diagnostic, Traitement, Complications).
- Each row has:
  "topic": the item or sub-topic (max 70 characters).
  "details": the key information, concise, with the exact numbers and terms of the document (max 330 characters). Use " ; " to separate several facts in the same cell.
  "key": the one thing to remember or an exam tip, or "" if none (max 130 characters).
- Do not use double quotes inside texts. No Markdown, no emojis.

Reply ONLY with a JSON object:
{"title":"short lesson title","sections":[{"name":"section name","rows":[{"topic":"...","details":"...","key":"..."}]}]}

DOCUMENT (part ${idx}/${total}):
${chunk}`;
}

// يدمج الأقسام ذات الاسم المتشابه القادمة من أجزاء مختلفة
function tableMerge(list) {
  const out = [];
  const idx = new Map();
  for (const sec of list) {
    const name = String(sec?.name || "").trim();
    const rows = (Array.isArray(sec?.rows) ? sec.rows : [])
      .map((r) => ({
        topic: String(r?.topic || "").trim(),
        details: String(r?.details || "").trim(),
        key: String(r?.key || "").trim(),
      }))
      .filter((r) => r.topic && r.details);
    if (!rows.length) continue;
    const k = norm(name);
    if (k && idx.has(k)) out[idx.get(k)].rows.push(...rows);
    else {
      idx.set(k, out.length);
      out.push({ name: name || "—", rows });
    }
  }
  return out;
}

function tableHtml(title, sections, rtl, o) {
  const T = THEMES[o.theme];
  const L = rtl
    ? { topic: "المحور", details: "أهم المعلومات", key: "للحفظ", sub: "جدول ملخص الدرس" }
    : { topic: "Rubrique", details: "Informations essentielles", key: "À retenir", sub: "Tableau récapitulatif du cours" };
  const total = sections.reduce((n, s) => n + s.rows.length, 0);
  const dirOf = (s) =>
    (String(s).match(/[\u0600-\u06ff]/g) || []).length > (String(s).match(/[A-Za-zÀ-ÿ]/g) || []).length ? "rtl" : "ltr";
  // يلفّ المقاطع اللاتينية بـ bdi حتى لا تقلب الأقواس والترتيب داخل الجمل العربية
  const bidi = (s) =>
    rtl
      ? String(s)
          .split(/([A-Za-zÀ-ÿ0-9][A-Za-zÀ-ÿ0-9'’%.,\-\/ ]*[A-Za-zÀ-ÿ0-9%]|[A-Za-zÀ-ÿ0-9])/)
          .map((p, i) => (i % 2 ? `<bdi dir="ltr">${escHtml(p)}</bdi>` : escHtml(p)))
          .join("")
      : escHtml(s);
  const cell = (s) => {
    const parts = String(s).split(/\s*[;؛]\s*/).filter(Boolean);
    const html = parts.length > 1 ? parts.map((p) => `<div class="b">• ${bidi(p)}</div>`).join("") : bidi(s);
    return `<div dir="${rtl ? "rtl" : "ltr"}">${html}</div>`;
  };

  const body = sections
    .map((sec, si) => {
      const col = T.acc[si % T.acc.length];
      return (
        `<tbody style="--c:${col}"><tr class="sec"><td colspan="3"><span class="num">${si + 1}</span>${escHtml(sec.name)}</td></tr>` +
        sec.rows
          .map(
            (r) =>
              `<tr class="row"><td class="t">${cell(r.topic)}</td><td class="d">${cell(r.details)}</td>` +
              `<td class="k">${r.key ? "★ " + cell(r.key) : ""}</td></tr>`
          )
          .join("") +
        `</tbody>`
      );
    })
    .join("");

  return `<!doctype html><html dir="${rtl ? "rtl" : "ltr"}" lang="${rtl ? "ar" : "fr"}"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=${o.font.q}&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box}
body{margin:0;background:#fff;color:#1f2933;font-family:'${o.font.fam}','Noto Sans Arabic','Segoe UI',Arial,sans-serif;font-size:${rtl ? 13.5 : 12.5}px;line-height:${rtl ? 1.85 : 1.6}}
.b{margin:3px 0}
.hero{background:${T.hero};color:${T.heroInk};border-radius:12px;padding:16px 24px;margin-bottom:14px}
.hero h1{margin:0;font-size:22px;line-height:1.35}
.hero span{font-size:12px;opacity:.88}
table{width:100%;border-collapse:separate;border-spacing:0;table-layout:fixed}
thead{display:table-header-group}
thead th{background:${T.hero};color:${T.heroInk};padding:8px 10px;font-size:13px;text-align:start}
thead th:nth-child(1){width:22%}
thead th:nth-child(2){width:56%}
thead th:nth-child(3){width:22%}
tbody{page-break-inside:auto}
tr{page-break-inside:avoid}
tr.sec td{background:var(--c);color:#fff;font-weight:800;font-size:14px;padding:7px 12px}
tr.sec .num{display:inline-block;min-width:22px;height:22px;line-height:22px;text-align:center;border-radius:50%;background:#fff;color:var(--c);font-size:12px;margin-inline-end:8px}
tr.row td{padding:7px 10px;border-bottom:1px solid #dfe6ea;vertical-align:top;word-wrap:break-word}
tr.row:nth-child(odd) td{background:#f7fafb}
td.t{font-weight:700;color:var(--c);border-inline-end:3px solid var(--c)}
td.k{background:#fff7e6!important;color:#7a4a00;font-weight:600}
</style></head><body>
<div class="hero"><h1>${escHtml(title)}</h1><span>${L.sub} • ${total} ${rtl ? "عنصر" : "rubriques"}</span></div>
<table><thead><tr><th>${L.topic}</th><th>${L.details}</th><th>${L.key}</th></tr></thead>${body}</table>
</body></html>`;
}

async function tablePdf(env, html) {
  const browser = await puppeteer.launch(env.BROWSER);
  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "networkidle0", timeout: 9000 }).catch(() => {});
    await page.evaluate(() => document.fonts.ready).catch(() => {});
    await new Promise((r) => setTimeout(r, 300));
    return await page.pdf({
      format: "A4",
      landscape: true,
      printBackground: true,
      displayHeaderFooter: true,
      headerTemplate: "<span></span>",
      footerTemplate:
        '<div style="width:100%;text-align:center;font-size:8px;color:#888"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',
      margin: { top: "10mm", right: "9mm", bottom: "13mm", left: "9mm" },
    });
  } finally {
    await browser.close();
  }
}

async function doTable(env, msg, args, reply) {
  const chatId = msg.chat.id;
  const rt = msg.reply_to_message;
  const f = fileOf(rt);
  if (!f && !(rt?.text || rt?.caption)) {
    return void (await reply(
      "↩️ رد على ملف أو صورة أو نص ثم اكتب:\n/table ← جدول ملخص احترافي للدرس كاملاً في PDF\nأضف fr أو ar لفرض اللغة، وأحد الألوان: " +
        Object.keys(THEMES).join(" ")
    ));
  }
  if (f) {
    const pr = fileProblem(f);
    if (pr) return void (await reply(pr));
  }

  const lang = /\bfr\b|français|فرنسي/i.test(args) ? "fr" : AR_FLAG.test(args) ? "ar" : "auto";
  const o = schemaOpts(args);
  // الورق أبيض: نتجنب الثيمات الداكنة
  if (o.theme === "night" || o.theme === "graphite") o.theme = "ocean";

  const wait = await reply("📊 جاري قراءة الدرس وبناء الجدول...");
  const waitId = wait.result?.message_id;
  const t0 = Date.now();
  const step = (t) =>
    waitId ? tg(env, "editMessageText", { chat_id: chatId, message_id: waitId, text: t }).catch(() => {}) : null;

  try {
    const full = await getSource(env, rt);
    if (!full) throw new Error("لا يوجد نص");

    let parts = chunkText(full, TABLE_CHUNK);
    let note = "";
    if (parts.length > TABLE_MAX_PARTS) {
      parts = parts.slice(0, TABLE_MAX_PARTS);
      note = `\n⚠️ الدرس طويل جداً، لُخّصت أول ${TABLE_MAX_PARTS} أجزاء فقط. أرسل الباقي كملف منفصل.`;
    }
    const n = parts.length;

    const results = new Array(n).fill(null);
    const run = async (i) => {
      for (let a = 0; a < 2 && !results[i]; a++) {
        try {
          const out = await askGroq(env, SYSTEM, tablePrompt(parts[i], i + 1, n, lang), lang === "ar" ? 7500 : 5000, true, 55000, {
            temperature: 0.2,
            effort: lang === "ar" ? "medium" : "low",
          });
          const j = parseJson(out);
          if (Array.isArray(j?.sections) && j.sections.length) results[i] = j;
        } catch {}
      }
    };
    for (let i = 0; i < n; i += 2) {
      await step(`📊 جاري تلخيص الأجزاء ${i + 1}–${Math.min(i + 2, n)} من ${n} (${Math.round((Date.now() - t0) / 1000)}s)`);
      await Promise.all([run(i), i + 1 < n ? run(i + 1) : null]);
    }

    const ok = results.filter(Boolean);
    if (!ok.length) throw new Error("فشل بناء الجدول، أعد المحاولة");
    const sections = tableMerge(ok.flatMap((j) => j.sections));
    const title = String(ok[0].title || f?.name?.replace(/\.[a-z0-9]+$/i, "") || "Tableau récapitulatif").trim();
    const failed = n - ok.length;

    const rtl = lang === "ar" || isArabicText(JSON.stringify(sections));
    await step("📊 جاري رسم الـ PDF...");
    const pdf = await Promise.race([
      tablePdf(env, tableHtml(title, sections, rtl, o)),
      new Promise((_, rej) => setTimeout(() => rej(new Error("انتهت مهلة إنشاء الـ PDF، أعد المحاولة")), 30000)),
    ]);

    if (waitId) await tg(env, "deleteMessage", { chat_id: chatId, message_id: waitId }).catch(() => {});
    const rows = sections.reduce((s, x) => s + x.rows.length, 0);
    await sendPdf(
      env,
      chatId,
      pdf,
      `${slugOf(title)}-table.pdf`,
      `📊 جدول الملخص: ${sections.length} أقسام، ${rows} عنصراً${failed ? `\n⚠️ تعذر تلخيص ${failed} من ${n} أجزاء، أعد المحاولة لإكمالها` : ""}${note}`,
      msg.message_id
    );
  } catch (e) {
    const err = `❌ خطأ: ${trunc(e.message, 300)}`;
    if (waitId) await tg(env, "editMessageText", { chat_id: chatId, message_id: waitId, text: err }).catch(() => {});
    else await reply(err);
  }
}


// ================== الصوت: /transcribe و /audiosum ==================
const AUDIO_MODEL = "whisper-large-v3";
const AUDIO_EXT = /\.(mp3|m4a|wav|ogg|oga|opus|flac|webm|mp4|mpeg|mpga|aac|amr)$/i;

function audioOf(m) {
  if (!m) return null;
  const x = m.voice || m.audio || m.video_note || m.video;
  if (x) {
    return {
      file_id: x.file_id,
      file_unique_id: x.file_unique_id,
      name: x.file_name || (m.voice ? "voice.ogg" : m.audio ? "audio.mp3" : "video.mp4"),
      size: x.file_size || 0,
    };
  }
  const d = m.document;
  const mime = String(d?.mime_type || "");
  if (d && (mime.startsWith("audio/") || mime.startsWith("video/") || AUDIO_EXT.test(d.file_name || ""))) {
    return { file_id: d.file_id, file_unique_id: d.file_unique_id, name: d.file_name || "audio.mp3", size: d.file_size || 0 };
  }
  return null;
}

const STT_HINT =
  "امتحان طبي ECOS. المصطلحات الفرنسية تُكتب بحروف لاتينية: rythme sinusal, fréquence cardiaque, axe du QRS, onde P, onde Q, segment ST, onde T, intervalle PR, bloc de branche, tachycardie, bradycardie, fibrillation auriculaire, flutter, infarctus, sus-décalage, sous-décalage, miroir, étalonnage, conclusion, bpm, mm/s, mV.";

async function groqTranscribe(env, bytes, filename, lang, hint = "") {
  const keys = env.GROQ_KEYS.split(",").map((k) => k.trim()).filter(Boolean);
  const start = Math.floor(Math.random() * keys.length);
  let lastErr = "";
  for (let i = 0; i < keys.length; i++) {
    const key = keys[(start + i) % keys.length];
    const fd = new FormData();
    fd.append("file", new Blob([bytes]), filename);
    fd.append("model", AUDIO_MODEL);
    fd.append("response_format", "json");
    fd.append("temperature", "0");
    if (lang) fd.append("language", lang);
    fd.append("prompt", trunc(`${hint ? hint.slice(0, 250) + " . " : ""}${STT_HINT}`, 600));
    try {
      const res = await fetch("https://api.groq.com/openai/v1/audio/transcriptions", {
        method: "POST",
        headers: { authorization: `Bearer ${key}` },
        body: fd,
        signal: AbortSignal.timeout(120000),
      });
      if (res.ok) return String((await res.json()).text || "").trim();
      lastErr = `Groq ${res.status} ${trunc(await res.text().catch(() => ""), 150)}`;
      if (res.status === 400 || res.status === 413) break;
    } catch {
      lastErr = "Groq timeout";
      break;
    }
  }
  throw new Error(lastErr || "فشل التفريغ");
}

async function getAudioText(env, a, lang, hint = "") {
  const key = `stt:${a.file_unique_id}:${lang || "auto"}`;
  try {
    const c = await env.CASES.get(key);
    if (c) return c;
  } catch {}

  if (a.size > MAX_PDF_BYTES) throw new Error("الملف أكبر من 20MB (حد تلجرام للبوتات)");
  let buf, path = "";
  if (String(a.file_id).startsWith("web:")) {
    buf = await fileBytes(env, a);
  } else {
    const info = await tg(env, "getFile", { file_id: a.file_id });
    if (!info.ok) throw new Error("تعذر الحصول على الملف (ربما أكبر من 20MB)");
    path = info.result.file_path;
    const res = await fetch(`https://api.telegram.org/file/bot${env.BOT_TOKEN}/${path}`);
    if (!res.ok) throw new Error("فشل تحميل الملف");
    buf = new Uint8Array(await res.arrayBuffer());
  }

  let ext = (a.name.match(/\.(\w+)$/) || path.match(/\.(\w+)$/) || [])[1]?.toLowerCase() || "ogg";
  if (ext === "oga" || ext === "opus") ext = "ogg";
  const text = await groqTranscribe(env, buf, `audio.${ext}`, lang, hint);
  if (!text) throw new Error("لم أسمع كلاماً واضحاً في هذا الملف");

  try {
    await env.CASES.put(key, text, { expirationTtl: 60 * 60 * 24 * 7 });
  } catch {}
  return text;
}

async function sendTextFile(env, chatId, text, filename, caption, replyTo) {
  if (env.SINK) return sinkFile(env, new TextEncoder().encode(text), filename, "text/plain; charset=utf-8", caption, null, "file");
  const fd = new FormData();
  fd.append("chat_id", String(chatId));
  if (env.THREAD) fd.append("message_thread_id", String(env.THREAD));
  if (replyTo) fd.append("reply_parameters", JSON.stringify({ message_id: replyTo }));
  fd.append("document", new Blob([text], { type: "text/plain" }), filename);
  if (caption) fd.append("caption", caption);
  const res = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendDocument`, { method: "POST", body: fd });
  const j = await res.json();
  if (!j.ok) throw new Error(j.description || "sendDocument failed");
}

async function doAudio(env, msg, args, reply, summarize) {
  const chatId = msg.chat.id;
  const a = audioOf(msg.reply_to_message);
  if (!a) {
    return void (await reply(
      "↩️ رد على رسالة صوتية أو ملف صوتي أو فيديو بـ:\n/transcribe ← كتابة الكلام حرفياً\n/audiosum ← تلخيص الصوت\nأضف ar أو fr أو en لتحديد لغة الكلام (اختياري)"
    ));
  }
  const lang = /\bar\b|عربي|بالعربية/i.test(args) ? "ar" : /\bfr\b|français|فرنسي/i.test(args) ? "fr" : /\ben\b|english|انجليزي/i.test(args) ? "en" : "";

  const wait = await reply(summarize ? "🎧 جاري الاستماع والتلخيص..." : "🎧 جاري تفريغ الصوت...");
  const waitId = wait.result?.message_id;
  try {
    const text = await getAudioText(env, a, lang);

    let out;
    if (summarize) {
      const prompt = `Summarize the following audio transcript (a lecture or voice message).
LANGUAGE: write in the same language as the transcript.
- First line: a short title.
- Then 8 to 20 key points, one per line, starting with "- ", in order of appearance, keeping every important number, name and definition. Never add anything not said.
- Last line: "Retenir:" (in the transcript's language) followed by the one sentence to remember.
- No Markdown (no ** and no #).

TRANSCRIPT:
${spreadSample(text, 20000)}`;
      out = "📝 " + (await askGroq(env, SYSTEM, prompt, 2500, false, 40000, { effort: "low" }));
    } else {
      out = text;
    }

    if (waitId) await tg(env, "deleteMessage", { chat_id: chatId, message_id: waitId }).catch(() => {});

    if (!summarize && out.length > 12000) {
      await sendTextFile(env, chatId, out, `${slugOf(a.name.replace(/\.\w+$/, "")) || "audio"}-transcript.txt`, "📄 التفريغ الكامل", msg.message_id);
    } else {
      for (const part of splitMessage(out)) await reply(part);
    }
  } catch (e) {
    const err = `❌ خطأ: ${trunc(e.message, 300)}`;
    if (waitId) await tg(env, "editMessageText", { chat_id: chatId, message_id: waitId, text: err }).catch(() => {});
    else await reply(err);
  }
}

// ================== نظام الحصص (المالك بلا حدود) ==================

// ================== نظام الحصص (المالك بلا حدود) ==================
// يُستدعى قبل تنفيذ كل أمر. يرجع true إن كان مسموحاً.
const bonusKey = (uid) => `bonus:${uid}`;
const bonusGet = async (env, uid) =>
  parseInt((await env.CASES.get(bonusKey(uid)).catch(() => null)) || "0", 10) || 0;
const bonusAdd = async (env, uid, n) => {
  const v = (await bonusGet(env, uid)) + n;
  await env.CASES.put(bonusKey(uid), String(v));
  return v;
};
async function bonusTake(env, uid, key) {
  if (!BONUS_KEYS.has(key)) return false;
  const v = await bonusGet(env, uid);
  if (v <= 0) return false;
  // إن كان قد أخذ رصيد القناة، يجب أن يبقى مشتركاً لاستعمال الرصيد
  if (await env.CASES.get(`chbonus:${uid}`)) {
    const r = await tg(env, "getChatMember", { chat_id: CHANNEL, user_id: uid });
    const st = r?.result?.status;
    if (r?.ok && !["member", "administrator", "creator"].includes(st)) return false;
  }
  await env.CASES.put(bonusKey(uid), String(v - 1));
  return true;
}

function limitKb(uid, botLink) {
  const inv = `${botLink}?start=ref_${uid}`;
  return {
    inline_keyboard: [
      [{ text: `💳 اشترك بلا حدود (${SUB_PRICE} دج / شهر)`, callback_data: "pay:go" }],
      [
        { text: "📢 افتح القناة", url: CHANNEL_URL },
        { text: `✅ تحققت (+${CH_BONUS})`, callback_data: "bn:ch" },
      ],
      [
        {
          text: `👥 ادعُ صديقاً (+${REF_BONUS})`,
          url: `https://t.me/share/url?url=${encodeURIComponent(inv)}&text=${encodeURIComponent("بوت مساعد لدراسة الطب 🩺")}`,
        },
      ],
    ],
  };
}

const limitExtra =
  `\n\n🎁 أو احصل على رصيد إضافي مجاناً (يصلح لـ ask, quiz, explain, vs, qbank):\n` +
  `📢 اشترك في القناة ← +${CH_BONUS}\n` +
  `👥 ادعُ صديقاً ← +${REF_BONUS} لكل صديق`;

async function bonusCallback(env, cb) {
  const uid = cb.from.id;
  const chatId = cb.message.chat.id;
  const act = String(cb.data).split(":")[1];
  const ack = (text, alert = false) =>
    tg(env, "answerCallbackQuery", { callback_query_id: cb.id, ...(text ? { text, show_alert: alert } : {}) });

  if (act === "ch") {
    if (await env.CASES.get(`chbonus:${uid}`)) return void (await ack("✅ استلمت رصيد القناة من قبل", true));
    const r = await tg(env, "getChatMember", { chat_id: CHANNEL, user_id: uid });
    if (!["member", "administrator", "creator"].includes(r?.result?.status)) {
      return void (await ack("📢 اشترك في القناة أولاً ثم اضغط تحققت", true));
    }
    await env.CASES.put(`chbonus:${uid}`, "1");
    const total = await bonusAdd(env, uid, CH_BONUS);
    await ack(`🎉 +${CH_BONUS} رصيد`);
    return void (await tg(env, "sendMessage", {
      chat_id: chatId,
      text: `🎉 شكراً لاشتراكك! أُضيف لك ${CH_BONUS} رصيد.\n💰 رصيدك الإضافي: ${total}\nأعد إرسال الأمر الآن.`,
    }));
  }
  await ack();
}

// دعوة صديق: /start ref_<uid>
async function refHandle(env, msg, args) {
  const uid = msg.from?.id;
  const m = String(args).match(/^ref_(\d+)$/);
  if (!uid || !m || msg.chat.type !== "private") return;
  const inviter = Number(m[1]);
  if (inviter === uid) return;
  if (await env.CASES.get(`refd:${uid}`)) return; // دُعي سابقاً
  if (await env.CASES.get(`seen:${uid}`)) return; // ليس مستخدماً جديداً
  await env.CASES.put(`refd:${uid}`, String(inviter));
  const cKey = `refcnt:${inviter}`;
  const cnt = parseInt((await env.CASES.get(cKey)) || "0", 10) || 0;
  if (cnt >= REF_MAX) return;
  await env.CASES.put(cKey, String(cnt + 1));
  const total = await bonusAdd(env, inviter, REF_BONUS);
  await tg(env, "sendMessage", {
    chat_id: inviter,
    text: `🎉 صديقك ${msg.from.first_name || ""} انضم عبر رابطك!\n+${REF_BONUS} رصيد 💰 رصيدك الإضافي: ${total}`,
  }).catch(() => {});
}

// يُستدعى قبل تنفيذ كل أمر. يرجع true إن كان مسموحاً.
async function quotaGate(env, msg, cmd, args, reply) {
  const key = CMD_KEY[cmd];
  if (!key) return true;
  const uid = msg.from?.id;
  if (!uid || isOwnerId(uid)) return true;
  const limit = LIMITS[key];
  if (limit == null) return true;
  if (await subUntil(env, uid)) return true; // مشترك: بلا حدود

  const need = CMD_NEEDS[key] || "";
  const rt = msg.reply_to_message;
  const hasSrc = !!(fileOf(rt) || audioOf(rt) || rt?.text || rt?.caption);
  // لا نحسب
  // لا نحسب الاستعمال إذا أخطأ المستخدم في الطريقة (سيظهر له شرح الاستعمال فقط)
  if (need.includes("src") && !hasSrc) return true;

  if (need.includes("args") && !String(args).trim()) return true;
  if (key === "patient" && /^(stop|end|fin|إنهاء|انهاء)$/i.test(String(args).trim())) return true;

  try {
        const day = new Date().toISOString().slice(0, 10);
    const k = `lim:${uid}:${key}:${day}`;
    const used = parseInt((await env.CASES.get(k)) || "0", 10) || 0;
        if (used >= limit) {
      if (await bonusTake(env, uid, key)) return true;
      const link = await botUrl(env);
      await tg(env, "sendMessage", {
        chat_id: msg.chat.id,
        text:
          `🚫 استنفدت حصتك من الأمر ${cmd} (${limit}/${limit}).\n\n` +
          `💳 اشترك بـ ${SUB_PRICE} دج لمدة ${SUB_DAYS} يوماً وتخلّص من كل الحدود.` +
          limitExtra,
        reply_markup: limitKb(uid, link),
        reply_parameters: { message_id: msg.message_id },
      });
      return false;
    }
        await env.CASES.put(k, String(used + 1), { expirationTtl: 60 * 60 * 26 });
  } catch {
    // إن تعطل التخزين لا نمنع المستخدم
  }
  return true;
}

// /quota : حصتي المتبقية
async function doQuota(env, msg, reply) {
  const uid = msg.from?.id;
  if (isOwnerId(uid)) return void (await reply("👑 أنت مالك البوت: كل الأوامر بلا حدود."));
  const until = await subUntil(env, uid);
  if (until) return void (await reply(`💎 اشتراكك فعّال حتى ${fmtDate(until)}: كل الأوامر بلا حدود.`));
  const entries = Object.entries(LIMITS).filter(([, v]) => v != null);
   const day = new Date().toISOString().slice(0, 10);
  const used = await Promise.all(
    entries.map(async ([k]) => parseInt((await env.CASES.get(`lim:${uid}:${k}:${day}`).catch(() => null)) || "0", 10) || 0)
  );
    const lines = entries.map(([k, limit], i) => `/${k} ← ${Math.max(limit - used[i], 0)} من ${limit}`);
  const bonus = await bonusGet(env, uid);
  await tg(env, "sendMessage", {
    chat_id: msg.chat.id,
    text: "📊 حصتك المتبقية:\n\n" + lines.join("\n") + `\n\n💰 رصيدك الإضافي: ${bonus}` + "\n\nالأوامر الأخرى (qbank, lessons, top, me...) بلا حد.",
    reply_markup: { inline_keyboard: [[{ text: `💳 اشترك بلا حدود (${SUB_PRICE} دج)`, callback_data: "pay:go" }]] },
    reply_parameters: { message_id: msg.message_id },
  });
}

// /users (للمالك): إحصائيات البوت
async function trackActive(env, uid) {

  const day = new Date().toISOString().slice(0, 10);

  const k = `act:${day}:${uid}`;

  if (await env.CASES.get(k))

    return;

  await env.CASES.put(k, "1", { expirationTtl: 60 * 60 * 24 * 8 });

}

async function doUsers(env, msg, reply) {

  if (!isOwnerId(msg.from?.id))

    return void await reply("🔒 هذا الأمر لمالك البوت فقط.");

  const ls = async (prefix) => (await env.CASES.list({ prefix, limit: 1e9 })).keys;

  const one = async (sql, ...b) => {

    try {

      return (await env.DB.prepare(sql).bind(...b).first())?.n || 0;

    } catch {

      return 0;

    }

  };

  const day = new Date().toISOString().slice(0, 10);

  const weekAgo = new Date(Date.now() - 6 * 864e5).toISOString().slice(0, 10);

  const [seen, refd, chb, st, lim, act] = await Promise.all([

    ls("seen:"), ls("refd:"), ls("chbonus:"), ls("st:"), ls("lim:"), ls("act:")

  ]);

  const todaySet = new Set(), weekSet = new Set();

  for (const k of act) {

    const [, d, u] = k.name.split(":");

    if (d === day)

      todaySet.add(u);

    if (d >= weekAgo)

      weekSet.add(u);

  }

  const limToday = new Set(

    lim.filter((k) => k.name.endsWith(":" + day)).map((k) => k.name.split(":")[1])

  );

  const chats = new Set(), players = new Set();

  let C = 0, W = 0;

  for (const k of st) {

    const [, chat, uid] = k.name.split(":");

    chats.add(chat);

    players.add(uid);

    C += k.metadata?.c || 0;

    W += k.metadata?.w || 0;

  }

  const top = st.map((k) => ({ n: k.metadata?.n || "?", c: k.metadata?.c || 0 })).sort((a, b) => b.c - a.c).slice(0, 3);

  const now = Date.now();

  const [subAct, subAll, bans, nopoll, chs, chp] = await Promise.all([

    one("SELECT COUNT(*) AS n FROM subscriptions WHERE until > ?", now),

    one("SELECT COUNT(*) AS n FROM subscriptions"),

    one("SELECT COUNT(*) AS n FROM bot_bans"),

    one("SELECT COUNT(*) AS n FROM bot_blocks"),

    one("SELECT COUNT(*) AS n FROM challenges"),

    one("SELECT COUNT(*) AS n FROM ch_players")

  ]);

  const accPct = C + W ? Math.round(C / (C + W) * 100) : 0;

  await reply(

    `📊 إحصائيات البوت



👥 المستخدمون (ضغطوا /start): ${seen.length}

🟢 نشطون اليوم: ${todaySet.size}  |  آخر 7 أيام: ${weekSet.size}

⚡ استخدموا أوامر محدودة اليوم: ${limToday.size}

🔗 دخلوا عبر دعوة: ${refd.length}

📢 استلموا مكافأة القناة: ${chb.length}



💳 اشتراكات فعّالة: ${subAct} (الإجمالي: ${subAll})

🚫 محظورون: ${bans}  |  ممنوعون من التصويت: ${nopoll}



🎯 الاختبارات

مجموعات/محادثات: ${chats.size}

لاعبون: ${players.size}

✅ ${C}  ❌ ${W}  دقة ${accPct}%

🏆 ${top.map((t, i) => `${i + 1}. ${t.n} (${t.c})`).join("  ") || "—"}



⚔️ تحديات: ${chs}  |  مشاركات: ${chp}`

  );

}

// /resetquota (للمالك): رد على رسالة شخص أو اكتب رقمه، لإعادة حصته
async function doResetQuota(env, msg, args, reply) {
  if (!isOwnerId(msg.from?.id)) return void (await reply("🔒 هذا الأمر لمالك البوت فقط."));
  const t = targetOf(msg, args);
  if (!t) return void (await reply("↩️ رد على رسالة الشخص ثم اكتب /resetquota\nأو اكتب رقمه: /resetquota 123456789"));
  const day = new Date().toISOString().slice(0, 10);
  await Promise.all(Object.keys(LIMITS).map((k) => env.CASES.delete(`lim:${t.id}:${k}:${day}`).catch(() => {})));
  await reply(`✅ أُعيدت حصة ${t.name} كاملة.`);
}

// ================== الاشتراك والدفع (DzWallet) ==================
const fmtDate = (ms) => new Date(ms).toISOString().slice(0, 10);

async function subUntil(env, uid) {
  try {
    const r = await env.DB.prepare("SELECT until FROM subscriptions WHERE user_id = ?").bind(uid).first();
    const v = Number(r?.until) || 0;
    return v > Date.now() ? v : 0;
  } catch {
    return 0;
  }
}

const subSet = (env, uid, until) =>
  env.DB.prepare("INSERT OR REPLACE INTO subscriptions (user_id, until) VALUES (?, ?)").bind(uid, until).run();

// أمر للمالك: ينقل الاشتراكات القديمة من KV إلى D1 (مرة واحدة)
async function doMigrateSubs(env, msg, reply) {
  if (!isOwnerId(msg.from?.id)) return;
  const keys = await kvListAll(env, "sub:");
  let n = 0;
  for (const k of keys) {
    const uid = Number(k.name.slice(4));
    const until = parseInt((await env.CASES.get(k.name)) || "0", 10) || 0;
    if (!uid || until <= Date.now()) continue;
    await subSet(env, uid, until);
    n++;
  }
  await reply(`✅ نُقل ${n} اشتراك إلى D1`);
}

let _botName = "";
async function botUrl(env) {
  if (_botName) return `https://t.me/${_botName}`;
  let u = await env.CASES.get("bot:username").catch(() => null);
  if (!u) {
    try {
      u = env.BOT_USERNAME || "";
      if (!u) {
        const r = await tg(env, "getMe", {});
        u = r?.result?.username || "";
      }
      if (u) await env.CASES.put("bot:username", u).catch(() => {});
    } catch {}
  }
  if (u) _botName = u;
  return u ? `https://t.me/${u}` : "https://t.me";
}

async function createCheckout(env, uid, chatId, web = false) {
  if (!env.DZ_PUBLIC_KEY) throw new Error("الدفع غير مفعّل بعد");
  const test = env.DZ_MODE !== "live";
  // معرّف فريد (حد أقصى 20 حرفاً)
  const identifier = ("SUB" + crypto.randomUUID().replace(/-/g, "").slice(0, 12)).toUpperCase();
  const form = new URLSearchParams({
    public_key: env.DZ_PUBLIC_KEY,
    amount: String(SUB_PRICE),
    currency: "DZD",
    identifier,
    details: `Abonnement ${SUB_DAYS} jours - MedStudyBot`,
    site_name: "MedStudyBot",
    ipn_url: `${env.ORIGIN}/dzwallet`,
    success_url: `${env.ORIGIN}/dz-success/${identifier}${web ? "/web" : ""}`,
    cancel_url: `${env.ORIGIN}/dz-cancel/${identifier}${web ? "/web" : ""}`,
    "customer[first_name]": "Telegram",
    "customer[last_name]": String(uid),
    "customer[email]": `${uid}@example.com`,
    "customer[mobile]": "0555000000",
    "gateway_methods[]": "Satim",
  });
  const res = await fetchT(`${DZ_BASE}${test ? "/test" : ""}/payment/initiate`, {
    method: "POST",
    headers: { accept: "application/json", "content-type": "application/x-www-form-urlencoded" },
    body: form.toString(),
  }, 15000);
  const j = await res.json().catch(() => null);
  if (!res.ok || j?.status !== "success" || !j?.redirect_url) {
    throw new Error(`DzWallet ${res.status} ${trunc(JSON.stringify(j), 150)}`);
  }
  await env.CASES.put(`pay:${identifier}`, JSON.stringify({ uid, chatId, thread: env.THREAD || null }), {
    expirationTtl: 60 * 60 * 24 * 3,
  });
  return j.redirect_url;
}

async function sendPayLink(env, chatId, uid, replyTo) {
  try {
    const url = await createCheckout(env, uid, chatId);
    await tg(env, "sendMessage", {
      chat_id: chatId,
      text:
        `💳 اشتراك ${SUB_DAYS} يوماً بـ ${SUB_PRICE} دج\n` +
        `✅ كل الأوامر بلا حدود\n` +
        `⚡ يُفعَّل تلقائياً خلال ثوانٍ من الدفع (بطاقة CIB أو الذهبية).`,
      reply_markup: { inline_keyboard: [[{ text: `💳 ادفع ${SUB_PRICE} دج`, url }]] },
      ...(replyTo ? { reply_parameters: { message_id: replyTo } } : {}),
    });
  } catch (e) {
    await tg(env, "sendMessage", { chat_id: chatId, text: `❌ تعذر إنشاء رابط الدفع: ${trunc(e.message, 200)}` });
  }
}

async function doSubscribe(env, msg, reply) {
  const uid = msg.from?.id;
  if (!uid) return;
  if (isOwnerId(uid)) return void (await reply("👑 أنت مالك البوت: كل شيء بلا حدود."));
  const until = await subUntil(env, uid);
  if (until) await reply(`✅ اشتراكك فعّال حتى ${fmtDate(until)}.\nالدفع الآن يمدّده ${SUB_DAYS} يوماً إضافياً.`);
  await sendPayLink(env, msg.chat.id, uid, msg.message_id);
}

async function hmacHex(secret, text) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(text));
  return [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function safeEq(a, b) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
function parseForm(raw) {
  const out = {};
  for (const [k, v] of new URLSearchParams(raw)) {
    const m = k.match(/^([^\[\]]+)\[([^\[\]]*)\]$/);
    if (m) (out[m[1]] ||= {})[m[2]] = v;
    else out[k] = v;
  }
  return out;
}

// عودة العميل من صفحة الدفع: رسالة قصيرة له ثم تحويل إلى البوت
async function dzReturn(req, env0, path) {
  const kind = path.startsWith("/dz-cancel/") ? "cancel" : path.startsWith("/dz-success/") ? "success" : "";
  const id = path.split("/")[2] || "";
  if (kind && /^SUB[A-Z0-9]{12}$/.test(id)) {
    try {
      const raw = await env0.CASES.get(`pay:${id}`); // يُحذف عند التفعيل، فلا نرسل بعد نجاحه
      const seen = raw && (await env0.CASES.get(`payn:${id}:${kind}`));
      if (raw && !seen) {
        await env0.CASES.put(`payn:${id}:${kind}`, "1", { expirationTtl: 3600 }); // مرة واحدة فقط
        const { chatId, thread } = JSON.parse(raw);
        const text =
          kind === "cancel"
            ? "❌ لم تتم عملية الدفع ولم يُخصم أي مبلغ.\nيمكنك المحاولة من جديد بـ /subscribe (جرّب بطاقة أخرى إن كان الرصيد غير كافٍ)."
            : "⏳ جارٍ التحقق من دفعتك…\nسيصلك تأكيد التفعيل خلال ثوانٍ.";
        await tg({ ...env0, THREAD: thread }, "sendMessage", { chat_id: chatId, text }).catch(() => {});
      }
    } catch {}
  }
  if (path.split("/")[3] === "web") return Response.redirect(`${new URL(req.url).origin}/?pay=${kind}`, 302);
  return Response.redirect(await botUrl(env0), 302);
}

// يستقبل إشعار DzWallet (IPN) ويفعّل الاشتراك
async function dzWebhook(req, env0) {
  const body = await req.text();
  const secret = env0.DZ_SECRET_KEY;
  if (!secret || !env0.DZ_PUBLIC_KEY) return new Response("forbidden", { status: 403 });

  const p = parseForm(body);
  const identifier = String(p.identifier || "");
  const header = req.headers.get("x-dzwallet-signature") || "";
  let ok = false;
  if (header) {
    // التوقيع الجديد: t=<unix>,v1=<hex> على النص "<t>.<raw body>"
    let t = 0;
    const sigs = [];
    for (const part of header.split(",")) {
      const [k, ...r] = part.split("=");
      const v = r.join("=").trim();
      if (k.trim() === "t") t = parseInt(v, 10) || 0;
      else if (k.trim() === "v1") sigs.push(v.toLowerCase());
    }
    if (t && Math.abs(Date.now() / 1000 - t) <= 300) {
      const exp = await hmacHex(secret, `${t}.${body}`);
      ok = sigs.some((s) => safeEq(exp, s));
    }
  } else {
    // التوقيع القديم: UPPER(HMAC(data.amount + identifier))
    const exp = (await hmacHex(secret, `${p.data?.amount ?? ""}${identifier}`)).toUpperCase();
    ok = safeEq(exp, String(p.signature || "").toUpperCase());
  }
  if (!ok) return new Response("bad signature", { status: 403 });
  if (p.status !== "success" || !identifier) return new Response("OK");
  if (Math.abs(parseFloat(p.data?.amount) - SUB_PRICE) > 0.005) return new Response("OK");

  const raw = await env0.CASES.get(`pay:${identifier}`);
  if (!raw) return new Response("OK");

  // تأكيد من خادم DzWallet أن الدفع نجح فعلاً
  let st;
  try {
    const sres = await fetchT(`${DZ_BASE}/api/payment/status`, {
      method: "POST",
      headers: { accept: "application/json", "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ public_key: env0.DZ_PUBLIC_KEY, identifier }).toString(),
    }, 15000);
    const sj = await sres.json().catch(() => null);
    st = { ...sj, ...(sj?.data || {}) }.payment_status;
  } catch {
    return new Response("retry", { status: 500 });
  }
  if (st !== "success") return new Response("OK");

  const { uid, chatId, thread } = JSON.parse(raw);
  await env0.CASES.delete(`pay:${identifier}`); // يمنع التفعيل مرتين

  const until = Math.max(await subUntil(env0, uid), Date.now()) + SUB_DAYS * 86400000;
  await subSet(env0, uid, until);
  await tg({ ...env0, THREAD: thread }, "sendMessage", {
    chat_id: chatId,
    text: `🎉 تم الدفع بنجاح!\n💎 اشتراكك فعّال حتى ${fmtDate(until)}\nكل الأوامر بلا حدود. بالتوفيق!`,
  }).catch(() => {});
  return new Response("OK");
}

// ================== قائمة الأزرار في الخاص: ارفع ملفاً ثم اختر ==================
// callback_data = fm:<key> (والملف نفسه نأخذه من الرسالة التي رُدّ عليها)
const FM_ACTIONS = {
  es: "/explain short",
  el: "/explain long",
  et: "/explain short text",
  co: "/cours",
  nt: "/notes",
  nx: "/notes text",
  tb: "/table",
  sc: "/schema",
  mm: "/mind",
  sos: "/sos",
  qe: "/quiz easy",
  qm: "/quiz medium",
  qh: "/quiz hard",
  qc: "/quiz_cc",
  ss: "/session 10",
  pt: "/patient",
  ec: "/ecos",
  en: "/ecos sans image",
  tr: "/transcribe",
  tra: "/transcribe ar",
  trf: "/transcribe fr",
  as: "/audiosum",
  tlt: "/tlt",
  pf: "/pdf",
};

const FM_ROWS = [
  [["━━ 📚 شرح وتلخيص ━━", "noop"]],
  [["📄 ملخص PDF", "es"], ["📘 شرح مفصل PDF", "el"]],
  [["📝 ملخص نصي", "et"], ["📖 شرح الدرس فر/عر", "co"]],
  [["📋 نقاط الدرس PDF", "nt"], ["📋 نقاط الدرس رسائل", "nx"]],
  [["🗺 خريطة ذهنية", "sc"], ["🆘 مراجعة طوارئ", "sos"]],
  [["🧠 محرر خريطة ذهنية (تفاعلي)", "mm"]],
  [["📊 جدول ملخص PDF", "tb"], ["📄 PDF بدون AI", "pf"]],
  [["━━ ❓ اختبارات ━━", "noop"]],
  [["🟢 سهل سؤال", "qe"], ["🟡 سؤال متوسط", "qm"], ["🔴 سؤال صعب", "qh"]],
  [["🩺 حالة سريرية + QCM", "qc"], ["📚 جلسة 10 أسئلة", "ss"]],
  [["━━ 🧑‍⚕️ تطبيق ━━", "noop"]],
  [["💬 اسأل الدرس", "ask"], ["🧑‍⚕️ مريض افتراضي", "pt"]],
  [["📋 ECOS", "ec"], ["📋 ECOS بدون صورة", "en"]],
  [["🩻 تفسير TLT (جرّب ثم صحّح)", "tlt"]],
];

const FM_AUDIO_ROWS = [
  [["📝 تفريغ (كتابة الكلام)", "tr"]],
  [["🇸🇦 تفريغ عربي", "tra"], ["🇫🇷 تفريغ فرنسي", "trf"]],
  [["📋 تلخيص الصوت", "as"]],
];

function fileMenuKb(rows = FM_ROWS) {
  return {
    inline_keyboard: rows.map((row) => row.map(([text, key]) => ({ text, callback_data: `fm:${key}` }))),
  };
}

// تُرسل قائمة الأزرار رداً على الملف/الصورة/النص الطويل
async function sendFileMenu(env, msg) {
  const f = fileOf(msg);
  const pr = fileProblem(f);
  if (pr) {
    return void (await tg(env, "sendMessage", {
      chat_id: msg.chat.id,
      text: pr,
      reply_parameters: { message_id: msg.message_id },
    }));
  }
  const what = f ? (f.kind === "image" ? "🖼 الصورة" : `📎 ${trunc(f.name, 60)}`) : "📝 النص";
  const foot = isOwnerId(msg.from?.id) ? "" : "\n\nℹ️ لكل أمر حصة محدودة، اكتب /quota لمعرفتها.";
  await tg(env, "sendMessage", {
    chat_id: msg.chat.id,
    text: `${what} وصلني ✅\nاختر ما تريد أن أفعله به:${foot}`,
    reply_markup: fileMenuKb(),
    reply_parameters: { message_id: msg.message_id },
  });
}

async function sendAudioMenu(env, msg) {
  const a = audioOf(msg);
  const foot = isOwnerId(msg.from?.id) ? "" : "\n\nℹ️ لكل أمر حصة محدودة، اكتب /quota لمعرفتها.";
  await tg(env, "sendMessage", {
    chat_id: msg.chat.id,
    text: `🎧 ${trunc(a?.name || "الصوت", 60)} وصلني ✅\nاختر ما تريد:${foot}`,
    reply_markup: fileMenuKb(FM_AUDIO_ROWS),
    reply_parameters: { message_id: msg.message_id },
  });
}


async function fileMenuCallback(env, cb) {
  const key = String(cb.data || "").slice(3);
  const ack = (text, alert = false) =>
    tg(env, "answerCallbackQuery", { callback_query_id: cb.id, ...(text ? { text, show_alert: alert } : {}) });

  if (key === "noop") return void (await ack());

  const src = cb.message?.reply_to_message;
  if (!src || !cb.from?.id) return void (await ack("أعد إرسال الملف من جديد", true));
  const chat = cb.message.chat;

  // «اسأل الدرس»: ننتظر سؤالك في الرسالة التالية
  if (key === "ask") {
    await ack();
    await env.CASES.put(`pend:${chat.id}:${cb.from.id}`, JSON.stringify(src), { expirationTtl: 900 });
    return void (await tg(env, "sendMessage", {
      chat_id: chat.id,
      text: "💬 اكتب سؤالك الآن كرسالة عادية (لديك 15 دقيقة).",
      reply_parameters: { message_id: cb.message.message_id },
    }));
  }

  const line = FM_ACTIONS[key];
  if (!line) return void (await ack());
  await ack("⏳ جاري التنفيذ...");

  // نحاكي رسالة أمر مردودة على الملف الأصلي
  await handle(env, {
    message_id: src.message_id,
    chat,
    from: cb.from,
    text: line,
    reply_to_message: src,
  });
}

// ================== /observation : مقابلة سؤال بسؤال ثم observation كاملة ==================
const OBS_MARK = "📝 Observation";
const OBS_TTL = 60 * 60 * 3;
const OBS_EX =
  "\n\n↳ Écrivez « normal » si l'examen est normal, ou précisez les signes (+/-)" +
  "\n↳ اكتب normal إن كان الفحص طبيعياً، أو اذكر الموجودات (+/-)";

const isFemaleObs = (a) =>
  /\b(mme|madame|femme|female|f[ée]minin)\b|امرأة|امراة|أنثى|انثى|سيدة|فتاة|بنت/i.test(`${a.id || ""} ${a.civil || ""}`);

// ex: سؤال فحص سريري (يظهر له زر «الباقي normal»)
// fr: الفرنسية (فوق) | ar: العربية (تحت) | ex: سؤال فحص سريري (يظهر له زر «الباقي normal»)
const OBS_Q = [
  { k: "id", l: "Identité", fr: "👤 Identité : nom et prénom, âge, sexe, date et lieu de naissance", ar: "الاسم واللقب، السن، الجنس، تاريخ ومكان الازدياد" },
  { k: "civil", l: "État civil / profession / origine", fr: "🏠 État civil (célibataire/marié(e)/divorcé(e)/veuf(ve), nombre d'enfants vivants), profession, wilaya d'origine et adresse de résidence", ar: "الحالة المدنية وعدد الأولاد الأحياء، المهنة، الولاية الأصلية وعنوان الإقامة" },
  { k: "adm", l: "Admission", fr: "🏥 Admission : service du Dr, salle et lit, date d'entrée, diagnostic ou symptômes motivant l'admission", ar: "المصلحة، القاعة والسرير، تاريخ الدخول، التشخيص أو الأعراض سبب الدخول" },
  { k: "vacc", l: "Vaccination", fr: "💉 Vaccination : BCG, DT, coqueluche, polio, HBS, rougeole... complète ? Rappels faits ou pas ?", ar: "هل التطعيمات تامة؟ وهل أُنجزت التذكيرات؟" },
  { k: "femme", l: "Chez la femme", when: isFemaleObs, fr: "🚺 Chez la femme : ménarche, régularité du cycle, contraception, nombre de grossesses (voie basse/césarienne), ménopause (âge, manifestations)", ar: "عند المرأة: أول حيض، انتظام الدورة، منع الحمل، عدد الحمول (ولادة طبيعية/قيصرية)، سن اليأس وأعراضه" },
  { k: "med", l: "Prise médicamenteuse", fr: "💊 Prise médicamenteuse chronique : DCI et posologie (circoncision chez l'enfant si besoin)", ar: "الأدوية المزمنة (الاسم العلمي) والجرعة، والختان عند الطفل إن لزم" },
  { k: "epi", l: "Épidémiologie / habitat", fr: "🌍 Épidémiologie : notion de contage, séjour en zone endémique, habitat rural/urbain, présence de chat ou de chien", ar: "مخالطة مصاب، إقامة أو سفر لمنطقة موبوءة، السكن ريفي/حضري، وجود قط أو كلب" },
  { k: "atcd_med", l: "Antécédents médicaux", fr: "🩺 Antécédents médicaux : HTA, diabète, asthme, allergies, IDM... avec traitement et suivi (ou : rien à signaler)", ar: "السوابق الطبية مع العلاج والمتابعة (أو: لا شيء)" },
  { k: "atcd_chir", l: "Antécédents chirurgicaux", fr: "🔪 Antécédents chirurgicaux : interventions, fractures, traumatismes, hospitalisations antérieures (ou : rien à signaler)", ar: "السوابق الجراحية: عمليات، كسور، رضوح، دخول سابق للمستشفى (أو: لا شيء)" },
  { k: "atcd_fam", l: "Antécédents familiaux", fr: "👨‍👩‍👧 Antécédents familiaux : parents vivants/décédés et leurs maladies, maladies héréditaires (drépanocytose, diabète, HTA, cancer, épilepsie...), mariage consanguin, atopie", ar: "السوابق العائلية: الوالدان أحياء/متوفون وأمراضهم، أمراض وراثية، زواج الأقارب، الحساسية العائلية" },
  { k: "vie", l: "Conditions de vie", fr: "🏘 Conditions de vie : type d'habitation (bien/mal équipée), eau et électricité, revenu mensuel, nombre de personnes et de chambres, niveau intellectuel, sportif ou non", ar: "ظروف المعيشة: نوع السكن وتجهيزه، الماء والكهرباء، الدخل الشهري، عدد الأشخاص والغرف، المستوى الدراسي، ممارسة الرياضة" },
  { k: "tox", l: "Habitudes toxiques / alimentation", fr: "🚬 Habitudes toxiques : tabac (paquets-années), alcool, drogues, café/thé, médicaments (laxatifs, sédatifs), régime alimentaire", ar: "العادات السمّية: تدخين (علب/سنة)، كحول، مخدرات، قهوة/شاي، أدوية (ملينات، مهدئات)، النظام الغذائي" },
  { k: "rel", l: "Relations avec l'entourage", fr: "🤝 Relations avec l'entourage : famille, conjoint(e), enfants, collègues, profession stressante ? (peut être sauté)", ar: "العلاقات: العائلة، الزوج/ة، الأولاد، العمل، هل المهنة مجهدة؟ (يمكن تخطيه)" },
  { k: "hdm1", l: "Histoire de la maladie (début)", fr: "📅 Histoire de la maladie (1/2) : date d'apparition des symptômes, mode de début (brutal/progressif), signes fonctionnels (siège, type, intensité, facteurs déclenchants/calmants/aggravants)", ar: "تاريخ ظهور الأعراض، طريقة البداية (مفاجئة/تدريجية)، الأعراض الوظيفية (الموضع، النوع، الشدة، العوامل المحرّضة/المهدئة/المزيدة)" },
  { k: "hdm2", l: "Histoire de la maladie (évolution)", fr: "📅 Histoire de la maladie (2/2) : première consultation, examens demandés, traitement prescrit, évolution, orientation vers votre service, état à l'entrée", ar: "أول استشارة (عند من؟)، الفحوصات المطلوبة، العلاج الموصوف، التطور، التوجيه إلى مصلحتكم، حالة المريض عند الدخول" },
  { k: "eg", ex: 1, l: "Examen général", fr: "🔎 Examen général : état général (bon/mauvais), conscient/coopérant, orientation temps/espace, TA, FR, FC, T°, taille, poids, BMI", ar: "الفحص العام: الحالة العامة، الوعي والتعاون، التوجه في الزمان والمكان، العلامات الحيوية، الطول والوزن" },
  { k: "resp", ex: 1, l: "Appareil respiratoire", fr: "🫁 Appareil respiratoire : signes fonctionnels (dyspnée, douleur thoracique, toux, expectoration, hémoptysie), inspection, palpation (vibrations vocales), percussion, auscultation", ar: "الجهاز التنفسي: الأعراض الوظيفية، المعاينة، الجس، القرع، الإصغاء" },
  { k: "cv", ex: 1, l: "Appareil cardio-vasculaire", fr: "❤️ Cardio-vasculaire : signes fonctionnels (dyspnée, douleurs précordiales, palpitations, syncopes), inspection, palpation (choc de pointe, pouls), auscultation (B1/B2, souffle), TA aux 2 membres", ar: "القلب والأوعية: الأعراض الوظيفية، المعاينة، الجس (الصدمة القمية، النبض)، الإصغاء، الضغط في الطرفين" },
  { k: "dig", ex: 1, l: "Appareil digestif", fr: "🍽 Appareil digestif : signes fonctionnels (anorexie, dysphagie, vomissements, diarrhée, constipation, douleurs, hémorragies digestives), inspection, palpation, percussion, auscultation, toucher rectal", ar: "الجهاز الهضمي: الأعراض الوظيفية، المعاينة، الجس، القرع، الإصغاء، التحسس الشرجي" },
  { k: "cut", ex: 1, l: "Cutanéo-muqueux", fr: "🧴 Cutanéo-muqueux : coloration (pâleur, cyanose, ictère), éruption, prurit, hémorragies, état d'hydratation", ar: "الجلد والمخاطيات: اللون (شحوب، زرقة، يرقان)، طفح، حكة، نزف، حالة الإماهة" },
  { k: "orl", ex: 1, l: "ORL / bouche", fr: "👄 ORL : gorge (amygdales), dents, langue, muqueuse buccale, épistaxis, otorrhée, rhinorrhée", ar: "الأنف والأذن والحنجرة والفم: اللوزتان، الأسنان، اللسان، مخاطية الفم، رعاف، سيلان الأذن والأنف" },
  { k: "neuro", ex: 1, l: "Neurologique", fr: "🧠 Neurologique : conscience + Glasgow, orientation, langage, mémoire, syndrome méningé, nerfs crâniens, motricité, tonus, ROT, sensibilité, coordination, marche", ar: "الفحص العصبي: الوعي وGlasgow، التوجه، اللغة، الذاكرة، المتلازمة السحائية، الأعصاب القحفية، الحركة، التوتر العضلي، المنعكسات، الحس، التناسق، المشية" },
  { k: "uro", ex: 1, l: "Appareil urinaire", fr: "🚽 Appareil urinaire : douleurs, troubles mictionnels, distension hypogastrique, contact lombaire (gros rein), globe vésical, diurèse", ar: "الجهاز البولي: الألم، اضطرابات التبول، انتفاخ أسفل البطن، الكلية الكبيرة، كرة المثانة، كمية البول" },
  { k: "lymph", ex: 1, l: "Lympho-ganglionnaire / endocrinien", fr: "🧬 Lympho-ganglionnaire (ADP cervicales/axillaires/inguinales, splénomégalie) + Endocrinien (nodules thyroïdiens, goitre)", ar: "العقد اللمفاوية (عنقية، إبطية، إربية)، تضخم الطحال، العقيدات الدرقية، الدراق" },
  { k: "loco", ex: 1, l: "Appareil locomoteur", fr: "🦴 Locomoteur : arthralgies, douleurs osseuses, névralgies, lombalgies, signe de Lasègue", ar: "الجهاز الحركي: آلام المفاصل والعظام، ألم عصبي، آلام الظهر، علامة Lasègue" },
  { k: "gen", ex: 1, l: "Appareil génital", fr: "⚧ Appareil génital : constatations de l'examen (ou : normal / sauter)", ar: "الجهاز التناسلي: ما وُجد في الفحص (أو normal / تخطَّ)" },
  { k: "para", l: "Examens paracliniques", fr: "🧪 Examens paracliniques : résultats (bilan biologique, radio, scanner, écho, ECG...) avec les valeurs si disponibles", ar: "الفحوصات التكميلية: النتائج (تحاليل، أشعة، سكانير، إيكو، ECG) مع القيم إن وُجدت" },
  { k: "dx", l: "Diagnostic évoqué", fr: "🎯 Diagnostic évoqué (si vous en avez un, peut être sauté)", ar: "التشخيص الذي تفكر فيه (إن وُجد، يمكن تخطيه)" },
];

const obsKey = (chatId, uid) => `obs:${chatId}:${uid}`;
const obsList = (ans) => OBS_Q.filter((q) => !q.when || q.when(ans));

function obsNextIdx(ans, from, skipEx = false) {
  for (let i = from; i < OBS_Q.length; i++) {
    const q = OBS_Q[i];
    if (q.when && !q.when(ans)) continue;
    if (skipEx && q.ex) continue;
    return i;
  }
  return -1;
}

function obsKb(s) {
  const q = OBS_Q[s.i];
  const row1 = [{ text: "⏭ Passer | تخطي", callback_data: `obs:skip:${s.i}` }];
  if (q.ex) row1.push({ text: "⏩ Reste normal | الباقي normal", callback_data: `obs:norm:${s.i}` });
  return {
    inline_keyboard: [
      row1,
      [
        { text: "✅ Générer | إنهاء وتوليد", callback_data: "obs:fin" },
        { text: "❌ Annuler | إلغاء", callback_data: "obs:cancel" },
      ],
    ],
  };
}

async function obsAsk(env, chatId, s) {
  const q = OBS_Q[s.i];
  const list = obsList(s.ans);
  await tg(env, "sendMessage", {
    chat_id: chatId,
    text: `${OBS_MARK} ${list.indexOf(q) + 1}/${list.length}\n\n${q.fr}\n\n${q.ar}${q.ex ? OBS_EX : ""}`,
    reply_markup: obsKb(s),
  });
}

// حد يومي: مرة واحدة (المالك والمشترك بلا حدود). consume=true يحتسب المحاولة
async function obsQuota(env, uid, consume) {
  const limit = LIMITS.observation;
  if (!uid || isOwnerId(uid) || limit == null) return true;
  if (await subUntil(env, uid)) return true;
  const day = new Date().toISOString().slice(0, 10);
  const k = `lim:${uid}:observation:${day}`;
  const used = parseInt((await env.CASES.get(k).catch(() => null)) || "0", 10) || 0;
    if (used >= limit) return BONUS_KEYS.has("observation") && (consume ? await bonusTake(env, uid, "observation") : (await bonusGet(env, uid)) > 0);
  if (consume) await env.CASES.put(k, String(used + 1), { expirationTtl: 60 * 60 * 26 });
  return true;
}

const obsPaywall = async (env, chatId, uid) =>
  tg(env, "sendMessage", {
    chat_id: chatId,
    text:
      `🚫 استعملت الـ observation اليوم (${LIMITS.observation}/${LIMITS.observation}). يتجدد غداً.\n\n` +
      `💳 أو اشترك بـ ${SUB_PRICE} دج لمدة ${SUB_DAYS} يوماً بلا حدود.` +
      limitExtra,
    reply_markup: limitKb(uid, await botUrl(env)),
  });

async function doObservation(env, msg, args, reply) {
  const uid = msg.from?.id;
  if (!uid) return;
  const key = obsKey(msg.chat.id, uid);
  if (/^(stop|cancel|end|إلغاء|الغاء)$/i.test(args.trim())) {
    await env.CASES.delete(key).catch(() => {});
    return void (await reply("🛑 أُلغيت جلسة الـ observation."));
  }
  if (!(await obsQuota(env, uid, false))) return void (await obsPaywall(env, msg.chat.id, uid));
  const s = { i: 0, ans: {} };
  await env.CASES.put(key, JSON.stringify(s), { expirationTtl: OBS_TTL });
  await reply(
    "📝 سنبني observation كاملة معاً.\n" +
      "أجب عن كل سؤال برسالة (في المجموعات: رد على رسالة السؤال).\n" +
      "يمكنك الكتابة بالعربية أو الفرنسية، وتخطي ما لا تعرفه. لن أخترع أي معلومة عن المريض."
  );
  await obsAsk(env, msg.chat.id, s);
}

// تُستدعى لكل نص عادي؛ ترجع true إن كان إجابة لجلسة نشطة
async function obsMaybeAnswer(env, msg, text) {
  const key = obsKey(msg.chat.id, msg.from.id);
  const raw = await env.CASES.get(key);
  if (!raw) return false;
  const s = JSON.parse(raw);
  s.ans[OBS_Q[s.i].k] = trunc(text, 700);
  await obsAdvance(env, msg.chat.id, msg.from.id, s, s.i + 1);
  return true;
}

async function obsAdvance(env, chatId, uid, s, from, skipEx = false) {
  const n = obsNextIdx(s.ans, from, skipEx);
  if (n < 0) {
    await env.CASES.put(obsKey(chatId, uid), JSON.stringify(s), { expirationTtl: OBS_TTL });
    await tg(env, "sendMessage", { chat_id: chatId, text: "✅ انتهت الأسئلة، جاري كتابة الـ observation..." });
    return void (await obsGenerate(env, chatId, uid, s));
  }
  s.i = n;
  await env.CASES.put(obsKey(chatId, uid), JSON.stringify(s), { expirationTtl: OBS_TTL });
  await obsAsk(env, chatId, s);
}

function obsPrompt(data, missing) {
  return `Tu es professeur de sémiologie médicale (faculté de médecine, Algérie). Rédige l'OBSERVATION MÉDICALE complète d'un patient, pour un étudiant externe, à partir UNIQUEMENT des réponses ci-dessous (saisies par l'étudiant, en arabe, français ou mélange).

RÈGLES STRICTES:
- Écris en français médical correct, au style des observations hospitalières algériennes. Traduis les réponses en termes médicaux précis.
- N'invente AUCUNE donnée du patient (âge, valeur, antécédent, résultat, traitement, date). Une donnée absente est omise ou notée "non précisé". Les rubriques non renseignées sont regroupées en une seule ligne "Non exploré: ..." à la fin de l'examen clinique.
- Si la réponse d'un appareil est "normal": rédige l'examen normal classique de cet appareil (sémiologie standard), en séparant signes fonctionnels et signes physiques (inspection, palpation, percussion, auscultation) quand c'est pertinent. Exemples: thorax normal, vibrations vocales présentes, murmure vésiculaire bien audible, pas de râles; B1 B2 bien perçus, pas de souffle; abdomen souple, indolore, foie non palpable.
- Pour les signes positifs donnés par l'étudiant: les décrire avec la sémiologie exacte (siège, type, caractères), sans rien ajouter.
- Aucune dose ni valeur biologique qui ne soit pas dans les réponses.

STRUCTURE À SUIVRE (dans cet ordre; n'écris que les parties pour lesquelles il y a des données):
# Observation médicale
## En-tête  (liste: Service, Nom et prénom, âge, état civil, profession, adresse, date d'entrée, diagnostic)
## Sommaire de l'observation  (un paragraphe: "Il s'agit de Mr/Mme ..., âgé(e) de ... ans, état civil ..., originaire de ... et demeurant à ..., exerçant la profession de ..., admis(e) dans notre service de ... le ... pour ...")
## Enquête sociale  (vaccination, chez la femme, prise médicamenteuse, épidémiologie, habitat)
## Antécédents personnels  (### Médicaux, ### Chirurgicaux)
## Antécédents familiaux
## Conditions de vie
## Habitudes toxiques de vie
## Relations avec l'entourage
## Histoire de la maladie  (paragraphe narratif chronologique: début, signes fonctionnels, première consultation, examens, traitement, évolution, orientation, état à l'entrée)
## Examen clinique
### I. Examen de l'état général
### II. Examen de l'appareil respiratoire
### III. Examen cardio-vasculaire
### IV. Examen cutanéo-muqueux
### V. Examen ORL
### VI. Examen de l'appareil digestif
### VII. Examen neurologique
### VIII. Appareil locomoteur
### IX. Appareil génital
### X. Examen de l'appareil urinaire
### XI. Examen lympho-ganglionnaire
### XII. Examen endocrinien
## Examens paracliniques
## Conclusion  (un paragraphe: "Il s'agit de ... âgé(e) de ..., admis(e) dans notre service pour ... (uniquement les signes positifs recueillis), d'où des examens paracliniques ont été demandés et ont révélé ... L'ensemble de cette symptomatologie, l'examen clinique et paracliniques nous amènent à évoquer le diagnostic de ...")
## Hypothèses diagnostiques  (diagnostic le plus probable avec 2 à 4 arguments tirés des données, puis 2 diagnostics différentiels avec le critère qui les distingue; puis une ligne "Examens complémentaires suggérés:" avec 3 à 5 examens utiles. Ces hypothèses sont des propositions pédagogiques à valider par l'enseignant)

FORMAT (sera converti en PDF): lignes "# ", "## ", "### " pour les titres; "- " pour les listes; phrases simples. Pas de gras, pas d'astérisques, pas d'émojis, pas de tableaux.

RÉPONSES DE L'ÉTUDIANT:
${data}
${missing ? `\nRUBRIQUES NON RENSEIGNÉES: ${missing}\n` : ""}`;
}

async function obsGenerate(env, chatId, uid, s) {
  const answered = OBS_Q.filter((q) => s.ans[q.k]);
  if (answered.length < 3) {
    return void (await tg(env, "sendMessage", { chat_id: chatId, text: "⚠️ أجب عن 3 أسئلة على الأقل قبل التوليد." }));
  }
  if (!(await obsQuota(env, uid, false))) return void (await obsPaywall(env, chatId, uid));

  const wait = await tg(env, "sendMessage", { chat_id: chatId, text: "🩺 جاري كتابة الـ observation (قد تستغرق نصف دقيقة)..." });
  const waitId = wait?.result?.message_id;
  try {
    const data = answered.map((q) => `[${q.l}] ${s.ans[q.k]}`).join("\n");
    const missing = obsList(s.ans).filter((q) => !s.ans[q.k]).map((q) => q.l).join(", ");
    const md = await askGroq(env, TEXT_SYSTEM, obsPrompt(data, missing), 6000, false, 50000, {
      temperature: 0.3,
      effort: "low",
    });

    const id = Date.now().toString(36) + Math.floor(Math.random() * 1000).toString(36);
    await env.CASES.put(`obsr:${id}`, md, { expirationTtl: 60 * 60 * 24 * 7 });
    await obsQuota(env, uid, true); // نحتسب المحاولة بعد النجاح فقط
    await env.CASES.delete(obsKey(chatId, uid)).catch(() => {});
    if (waitId) await tg(env, "deleteMessage", { chat_id: chatId, message_id: waitId }).catch(() => {});

    const parts = splitMessage(notesToText(md));
    for (let i = 0; i < parts.length; i++) {
      await tg(env, "sendMessage", {
        chat_id: chatId,
        text: parts[i],
        ...(i === parts.length - 1 ? { reply_markup: obsPdfKb(id) } : {}),
      });
    }
  } catch (e) {
    const err = `❌ خطأ: ${trunc(e.message, 300)}\nأجوبتك محفوظة، اضغط ✅ إنهاء وتوليد على آخر سؤال للمحاولة من جديد.`;
    if (waitId) await tg(env, "editMessageText", { chat_id: chatId, message_id: waitId, text: err }).catch(() => {});
    else await tg(env, "sendMessage", { chat_id: chatId, text: err });
  }
}

async function obsCallback(env, cb) {
  const chatId = cb.message.chat.id;
  const uid = cb.from.id;
  const parts = String(cb.data).split(":");
  const act = parts[1];
  const ack = (text, alert = false) =>
    tg(env, "answerCallbackQuery", { callback_query_id: cb.id, ...(text ? { text, show_alert: alert } : {}) });

  if (act === "pdf") {
    const md = await env.CASES.get(`obsr:${parts[2]}`);
    if (!md) return void (await ack("انتهت صلاحية الـ observation، أنشئ واحدة جديدة", true));
    await ack("⏳ جاري إنشاء الـ PDF...");
    try {
      const bytes = await buildExplainPdf(md, "Observation médicale", "Observation");
      await sendPdf(env, chatId, bytes, "observation.pdf", "📄 Observation médicale", cb.message.message_id);
    } catch (e) {
      await tg(env, "sendMessage", { chat_id: chatId, text: `❌ تعذر إنشاء الـ PDF: ${trunc(e.message, 200)}` });
    }
    return;
  }

  if (act === "hw") {
    const f = OBS_HAND[Number(parts[3])];
    const md = await env.CASES.get(`obsr:${parts[2]}`);
    if (!md || !f) return void (await ack("انتهت صلاحية الـ observation، أنشئ واحدة جديدة", true));
    await ack(`⏳ جاري الكتابة بخط ${f.n}...`);
    try {
      const pdf = await Promise.race([
        (async () => obsHandPdf(md, await obsFont(env, f), f.s))(),
        new Promise((_, rej) => setTimeout(() => rej(new Error("انتهت مهلة إنشاء الـ PDF، أعد المحاولة")), 30000)),
      ]);
      await sendPdf(env, chatId, pdf, `observation-${slugOf(f.n)}.pdf`, `✍️ Observation (${f.n})`, cb.message.message_id);
    } catch (e) {
      await tg(env, "sendMessage", { chat_id: chatId, text: `❌ تعذر إنشاء الـ PDF: ${trunc(e.message, 200)}` });
    }
    return;
  }


  const raw = await env.CASES.get(obsKey(chatId, uid));
  if (!raw) return void (await ack("لا توجد جلسة نشطة لك. اكتب /observation", true));
  const s = JSON.parse(raw);

  if (act === "cancel") {
    await env.CASES.delete(obsKey(chatId, uid)).catch(() => {});
    await ack("أُلغيت");
    return void (await tg(env, "sendMessage", { chat_id: chatId, text: "🛑 أُلغيت جلسة الـ observation." }));
  }
  if (act === "fin") {
    await ack("⏳");
    return void (await obsGenerate(env, chatId, uid, s));
  }

  // skip / norm: تأكد أن الزر يخص السؤال الحالي (لا أزرار قديمة)
  if (Number(parts[2]) !== s.i) return void (await ack("هذا سؤال قديم، أجب عن السؤال الأخير", true));
  await ack();
  if (act === "skip") return void (await obsAdvance(env, chatId, uid, s, s.i + 1));
  if (act === "norm") {
    OBS_Q.forEach((q, idx) => {
      if (q.ex && idx >= s.i && (!q.when || q.when(s.ans)) && !s.ans[q.k]) s.ans[q.k] = "normal";
    });
    return void (await obsAdvance(env, chatId, uid, s, s.i, true));
  }
}
// ---------- PDF بخط اليد (ورقة بيضاء) ----------
// يجرّب المجلدين ofl و apache وعدة أسماء للملف
const gfu = (folder, ...files) =>
  ["ofl", "apache"].flatMap((lic) =>
    files.map((f) => `https://raw.githubusercontent.com/google/fonts/main/${lic}/${folder}/${f}`)
  );
// h(اسم، حجم، مجلد، اسم الملف) ← الحجم s يتحكم في حجم الخط على الورقة
const h = (n, s, folder, file) => ({
  n, s,
  u: gfu(folder, `${file}-Regular.ttf`, `${file}.ttf`),
});

const OBS_HAND = [
  { n: "Caveat", s: 17, u: gfu("caveat", "Caveat%5Bwght%5D.ttf", "Caveat-Regular.ttf") },
  h("Reenie Beanie", 20, "reeniebeanie", "ReenieBeanie"),
  h("Nothing You Could Do", 13, "nothingyoucoulddo", "NothingYouCouldDo"),
  h("Covered By Your Grace", 15, "coveredbyyourgrace", "CoveredByYourGrace"),
  h("La Belle Aurore", 15, "labelleaurore", "LaBelleAurore"),
  h("Homemade Apple", 11, "homemadeapple", "HomemadeApple"),
  h("Shadows Into Light", 15, "shadowsintolight", "ShadowsIntoLight"),
  h("Indie Flower", 14, "indieflower", "IndieFlower"),
  h("Patrick Hand", 15, "patrickhand", "PatrickHand"),
  h("Gloria Hallelujah", 12, "gloriahallelujah", "GloriaHallelujah"),
  h("Kalam", 14, "kalam", "Kalam"),
  h("Just Another Hand", 20, "justanotherhand", "JustAnotherHand"),
  h("Schoolbell", 14, "schoolbell", "Schoolbell"),
  h("Handlee", 14, "handlee", "Handlee"),
  h("Waiting for the Sunrise", 16, "waitingforthesunrise", "WaitingfortheSunrise"),
  h("Zeyada", 18, "zeyada", "Zeyada"),
  h("Walter Turncoat", 13, "walterturncoat", "WalterTurncoat"),
  h("Gochi Hand", 14, "gochihand", "GochiHand"),
  h("Architects Daughter", 13, "architectsdaughter", "ArchitectsDaughter"),
  h("Coming Soon", 12, "comingsoon", "ComingSoon"),
  h("Over the Rainbow", 16, "overtherainbow", "OvertheRainbow"),
  h("Sue Ellen Francisco", 18, "sueellenfrancisco", "SueEllenFrancisco"),
];

const obsPdfKb = (id) => {
  const rows = [[{ text: "📄 تحويل إلى PDF", callback_data: `obs:pdf:${id}` }]];
  for (let i = 0; i < OBS_HAND.length; i += 2) {
    rows.push(
      OBS_HAND.slice(i, i + 2).map((f, k) => ({
        text: `✍️ ${f.n}`,
        callback_data: `obs:hw:${id}:${i + k}`,
      }))
    );
  }
  return { inline_keyboard: rows };
};

// تحميل ملف الخط مرة واحدة ثم تخزينه في KV
async function obsFont(env, f) {
  const key = `font2:${slugOf(f.n)}`; // مفتاح جديد حتى لا يُستعمل الخط التالف المخزّن سابقاً
  try {
    const c = await env.CASES.get(key, "arrayBuffer");
    if (c) return new Uint8Array(c);
  } catch {}
  let last = 0;
  for (const u of f.u) {
    const r = await fetchT(u, {}, 15000).catch(() => null);
    if (!r?.ok) {
      last = r?.status || last;
      continue;
    }
    const buf = new Uint8Array(await r.arrayBuffer());
    // تأكد أنه ملف خط حقيقي (TrueType) وليس صفحة خطأ
    const okFont =
      buf.length > 5000 &&
      ((buf[0] === 0 && buf[1] === 1 && buf[2] === 0 && buf[3] === 0) ||
        (buf[0] === 0x74 && buf[1] === 0x72 && buf[2] === 0x75 && buf[3] === 0x65));
    if (!okFont) continue;
    try {
      await env.CASES.put(key, buf, { expirationTtl: 60 * 60 * 24 * 30 });
    } catch {}
    return buf;
  }
  throw new Error(`تعذر تحميل الخط ${f.n} (${last || "غير موجود"})`);
}

// رسم الـ observation بخط اليد على ورقة بيضاء، بدون متصفح
async function obsHandPdf(md, fontBytes, size) {
  const pdf = await PDFDocument.create();
  pdf.registerFontkit(fontkit);
  const font = await pdf.embedFont(fontBytes, { subset: false });
  const W = 595, H = 842, M = 44, TW = W - 2 * M;
  const rr = (a) => Math.random() * 2 * a - a;
  const clean = (s) =>
    pdfClean(s)
      .replace(/[’‘]/g, "'")
      .replace(/[–—]/g, "-")
      .replace(/œ/g, "oe")
      .replace(/Œ/g, "Oe");

  let page, y;
  const newPage = () => {
    page = pdf.addPage([W, H]);
    y = H - M - size;
  };
  const ensure = (n) => {
    if (y - n < M) newPage();
  };
  newPage();

  // لون الحبر نفسه مع تفاوت بسيط جداً في كل حرف
  const inkAt = (k) =>
    rgb(
      Math.min(1, Math.max(0, 0.1 + k)),
      Math.min(1, Math.max(0, 0.18 + k)),
      Math.min(1, Math.max(0, 0.54 + k * 0.6))
    );
  const INK = inkAt(0);

  // يرسم كلمة حرفاً حرفاً بتفاوت صغير في الحجم والميلان وخط الأساس
  const drawWord = (t, x, base, sz, slant) => {
    let cx = x;
    for (const ch of t) {
      const cw = font.widthOfTextAtSize(ch, sz);
      page.drawText(ch, {
        x: cx + rr(0.35),
        y: base + rr(0.7),
        size: sz * (1 + rr(0.05)),
        font,
        color: inkAt(rr(0.035)),
        rotate: degrees(slant + rr(2.2)),
        opacity: 0.84 + Math.random() * 0.16,
      });
      cx += cw * (1 + rr(0.02));
    }
    return cx - x;
  };

  const para = (text, { indent = 0, sz = size, center = false, under = false, before = 0 } = {}) => {
    y -= before;
    const words = clean(text).split(/\s+/).filter(Boolean);
    const sp = font.widthOfTextAtSize(" ", sz);
    const lines = [];
    let cur = [], w = 0;
    for (const wd of words) {
      const ww = font.widthOfTextAtSize(wd, sz);
      if (cur.length && w + sp + ww > TW - indent - 6) {
        lines.push({ a: cur, w });
        cur = [];
        w = 0;
      }
      w += (cur.length ? sp : 0) + ww;
      cur.push({ t: wd, w: ww });
    }
    if (cur.length) lines.push({ a: cur, w });

    for (const ln of lines) {
      ensure(sz * 1.55);
      let x = M + indent + (center ? (TW - indent - ln.w) / 2 : 0) + rr(1.5);
      const lineSlope = rr(0.012);       // ميلان خفيف للسطر كله
      const lineSlant = rr(1.2);         // ميلان عام للحروف في هذا السطر
      let drift = 0;
      for (const k of ln.a) {
        drift += rr(0.25);               // انجراف بطيء لخط الأساس
        drift = Math.max(-1.6, Math.min(1.6, drift));
        const base = y + drift + (x - M) * lineSlope;
        const adv = drawWord(k.t, x, base, sz * (1 + rr(0.03)), lineSlant);
        x += adv + sp * (1 + rr(0.2));
      }
      if (under) {
        page.drawLine({
          start: { x: M + indent, y: y - 3 },
          end: { x: M + indent + ln.w, y: y - 3 + rr(1) },
          thickness: 0.8,
          color: INK,
          opacity: 0.8,
        });
      }
      y -= sz * 1.55;
    }
  };

  for (const ln of String(md).replace(/\r/g, "").split("\n")) {
    const t = ln.trim();
    if (!t) {
      y -= size * 0.4;
      continue;
    }
    let m;
    if ((m = t.match(/^#\s+(.+)/))) para(m[1], { sz: size * 1.4, center: true, under: true, before: size * 0.2 });
    else if ((m = t.match(/^##\s+(.+)/))) para(m[1], { sz: size * 1.2, under: true, before: size * 0.7 });
    else if ((m = t.match(/^#{3,6}\s+(.+)/))) para(m[1], { sz: size * 1.1, before: size * 0.3 });
    else if ((m = t.match(/^[-*•]\s+(.+)/))) para("- " + m[1], { indent: 12 });
    else para(t);
  }
  return await pdf.save();
}


// ================== /tlt : تفسير télé-thorax حسب القالب (جرّب أولاً أو النموذجية مباشرة) ==================
const TLT_TTL = 60 * 60 * 3;
const tltKey = (chatId, uid) => `tlt:${chatId}:${uid}`;

const TLT_TEMPLATE = `INTERPRÉTATION D'UNE RADIOGRAPHIE THORACIQUE (TLT)

1. Identification et qualité du cliché :

Il s'agit d'une radiographie thoracique de face (incidence postéro-antérieure ou antéro-postérieure), éventuellement complétée par un profil. Le cliché est de [bonne / moyenne / mauvaise] qualité technique selon les critères suivants. Centrage : le cliché [comprend / ne comprend pas] le tiers de l'abdomen, le cou est [visible / non visible] et les deux articulations sont [visibles / non visibles], le cliché est donc [bien / mal] centré. Symétrie : la ligne dessinée par les épiphyses épineuses vertébrales et la ligne constituée entre les extrémités internes des clavicules [forment / ne forment pas] un angle droit, le cliché est donc [symétrique / avec rotation du patient]. Pénétration : les quatre premières vertèbres dorsales sont [visibles / non visibles], la pénétration est donc [correcte / insuffisante / excessive]. Les omoplates sont [dégagées des / projetées sur] les champs pulmonaires. Inspiration forcée : [six arcs costaux antérieurs ou plus / moins de six arcs costaux antérieurs] sont visibles, l'inspiration est donc [suffisante / insuffisante]..
2. Analyse radiologique :

La trachée est [centrée / déviée vers la droite / déviée vers la gauche], et la silhouette cardiaque est de taille [normale / augmentée], avec un index cardio-thoracique [inférieur / supérieur] à 0,5 (si incidence postéro-antérieure). Les hiles pulmonaires sont d'aspect [normal / augmenté de volume / anormal]. Les champs pulmonaires montrent la présence d'une opacité [unique / multiple / diffuse], de siège [droit / gauche / bilatéral], localisée au niveau de [l'apex / la région sus-claviculaire / rétro-claviculaire / sous-claviculaire / axillaire / péri-hilaire / hilaire / sus-hilaire / para-cardiaque / l'angle cardio-phrénique]. Cette opacité est de forme [arrondie / ovalaire], de dimensions approximatives de [...] cm, de densité [faible / moyenne / élevée], de structure [homogène / hétérogène], avec ou sans composante cavitaire, calcifications ou niveau hydro-aérique. Ses limites sont étudiées dans les quatre directions : la limite supérieure est [nette / floue / non individualisable], la limite inférieure est [nette / floue / non individualisable], la limite interne (médiale) est [nette / floue / non individualisable], [en contact avec / à distance du] médiastin, de la silhouette cardiaque ou du hile pulmonaire, tandis que la limite externe (latérale) est [nette / floue / non individualisable], [en contact avec / à distance de] la paroi thoracique ou de la plèvre. Les limites sont donc globalement [bien / mal] définies. Les contours sont [réguliers / irréguliers / lobulés / spiculés]. L'opacité est de localisation [centrale / périphérique], [juxta-médiastinale / juxta-pleurale / para-cardiaque / péri-hilaire], avec ou sans signe de la silhouette, sans ou avec rétraction pulmonaire, déplacement des structures médiastinales ou autres anomalies pulmonaires associées. Les culs-de-sac costo-diaphragmatiques sont [libres / comblés], les coupoles diaphragmatiques sont [normales / surélevées / abaissées], sans ou avec épanchement pleural ou pneumothorax. Enfin, les structures osseuses visibles et les parties molles pariétales sont d'aspect [normal / anormal].

3. Conclusion :

Au total, il s'agit d'une radiographie thoracique de face montrant une opacité [unique / multiple], située au niveau [localisation et côté], de forme [arrondie / ovalaire], de densité [...], de structure [homogène / hétérogène], à limites [nettes / floues] et à contours [réguliers / irréguliers / spiculés]. Cet aspect radiologique évoque principalement [diagnostic à discuter], à confronter aux données cliniques et biologiques et à compléter, si nécessaire, par une TDM thoracique.`;
async function tgDownload(env, f) {
  return fileBytes(env, f);
}

// يقرأ الملف من تلجرام، أو من التخزين إن كان مرفوعاً من الموقع
async function fileBytes(env, f) {
  const fid = String(f.file_id || "");
  if (fid.startsWith("web:")) {
    const b = await env.CASES.get(`wup:${fid.slice(4)}`, "arrayBuffer");
    if (!b) throw new Error("انتهت صلاحية الملف المرفوع، ارفعه من جديد");
    return new Uint8Array(b);
  }
  const info = await tg(env, "getFile", { file_id: fid });
  if (!info.ok) throw new Error("تعذر الحصول على الملف");
  const res = await fetch(`https://api.telegram.org/file/bot${env.BOT_TOKEN}/${info.result.file_path}`);
  if (!res.ok) throw new Error("فشل تحميل الملف");
  return new Uint8Array(await res.arrayBuffer());
}

const TLT_OBS_PROMPT = `Tu es radiologue expert. Analyse cette radiographie thoracique de face. Observe séparément le poumon DROIT du patient (à gauche de l'image) et le poumon GAUCHE du patient (à droite de l'image), du sommet aux bases, puis hiles, médiastin, cœur, plèvre, diaphragme, os.
RÈGLES:
- Décris ce que tu VOIS, sans te presser vers un diagnostic. Ne dis "normal" que si c'est clairement normal. En cas de doute écris "incertain".
- Liste CHAQUE groupe d'opacités distinct dans "opacites" (ex: une opacité arrondie sous-claviculaire gauche, plusieurs opacités nodulaires péri-hilaires bilatérales, opacités basales...). Ne fusionne pas des lésions différentes.
- Ne dis pas "homogène", "limites nettes" ou "contours réguliers" par défaut: juge chaque opacité.
- Vérifie la taille des hiles et la netteté des contours hilaires.
- Estime la taille de chaque opacité par rapport à la largeur de l'hémithorax. Pour les limites, juge chaque côté séparément (une limite peut être nette et les autres floues). Cherche toujours des signes de rétraction (trachée, scissure, coupole).
Réponds UNIQUEMENT en JSON:{"qualite":{"support":"film/numerique/photo d'un film sur negatoscope","incidence":"face; PA ou AP seulement si certain, sinon non precisee","centrage":{"tiers_abdomen_inclus":"oui/non: le cliche comprend le tiers de l'abdomen","cou_visible":"oui/non","deux_articulations_visibles":"oui/non"},"symetrie":"oui/non: la ligne dessinee par les epiphyses epineuses vertebrales et la ligne constituee entre les extremites internes des clavicules forment un angle droit","penetration":"oui/non: au moins les quatre premieres vertebres dorsales sont visibles","omoplates":"degagees/projetees sur les champs pulmonaires","inspiration":"inspiration forcee: nombre d'arcs costaux anterieurs visibles (ecrire le nombre, ou non evaluable); suffisante si six ou plus, insuffisante sinon"},
"perte_de_volume":"oui/non: déviation trachéale, ascension de la coupole, hémithorax plus petit, côtes rapprochées",
"trachee":"centree/deviee droite/deviee gauche",
"coeur":{"taille":"normale/augmentee","ict":"<0.5 / >0.5 / incertain"},
"hiles":{"droit":"taille et aspect","gauche":"taille et aspect"},
"distribution":"unilaterale/bilaterale, predominance, resume en une phrase",
"opacites":[{"cote":"droit/gauche/bilateral","siege":"apex/sus-claviculaire/retro-claviculaire/sous-claviculaire/axillaire/peri-hilaire/hilaire/sus-hilaire/para-cardiaque/angle cardio-phrenique/bases","nombre":"unique/multiples/diffuses","forme":"arrondie/ovalaire/irreguliere","taille":"ex: 2 cm / 5 mm a 1 cm","densite":"faible/moyenne/elevee","structure":"homogene/heterogene; cavitaire oui/non; calcifications oui/non; niveau hydro-aerique oui/non","limite_sup":"nette/floue","limite_inf":"nette/floue","limite_interne":"nette/floue; contact avec","limite_externe":"nette/floue; contact avec","contours":"reguliers/irreguliers/lobules/spicules","rapports":"centrale/peripherique; juxta-mediastinale/juxta-pleurale/para-cardiaque/peri-hilaire; signe de la silhouette oui/non; retraction ou deplacement mediastinal oui/non"}],
"autres_anomalies":"autres anomalies pulmonaires ou aucune",
"plevre":{"culs_de_sac":"libres/combles","coupoles":"normales/surelevees/abaissees","epanchement":"oui/non","pneumothorax":"oui/non"},
"os_parties_molles":"normaux/anomalies",
"diagnostics":["le plus probable","2e","3e"]}`;

function tltFillPrompt(obs) {
  return `Tu es professeur de radiologie. Rédige la réponse modèle d'un étudiant en remplissant le GABARIT, à partir UNIQUEMENT de l'OBSERVATION JSON ci-dessous (tirée de l'image).

RÈGLES:
- Reproduis EXACTEMENT la forme du gabarit: titre, puis "1. Identification et qualité du cliché :", "2. Analyse radiologique :", "3. Conclusion :", chacune suivie d'une ligne vide et de paragraphes en phrases continues. Aucune liste à puces, aucun sous-titre, aucune numérotation interne.
- Remplace chaque crochet [ ... / ... ] par UNE seule option tirée de l'observation. Supprime les crochets. Si une info manque: "non évaluable sur ce cliché".
- Si "incidence" est PA, écris "postéro-antérieure" seulement; si AP, "antéro-postérieure"; sinon garde les deux. Supprime "éventuellement complétée par un profil" et "(si incidence postéro-antérieure)" quand l'incidence est connue.- ACCORD GRAMMATICAL: s'il y a plusieurs opacités, écris tout au pluriel ("des opacités multiples", "ces opacités sont de forme...", "leurs limites", "leurs contours").
- COHÉRENCE: si rotation, n'écris jamais "correctement centré" ni "symétrique". Écris la partie 1 en phrases fluides sans contradiction. Reprends "perte_de_volume" dans l'analyse: si "oui", écris que la trachée est déviée et qu'il y a une rétraction, et ne dis jamais "sans rétraction".
- S'il y a plusieurs groupes d'opacités, décris-les un par un dans la partie 2 (siège, forme, taille, densité, structure, limites, contours, rapports pour chacun), en phrases continues. Ne dis jamais "homogène", "nettes" ou "réguliers" pour un groupe sauf si l'observation le dit.
- Cohérence: la conclusion doit reprendre exactement le siège, le côté et le nombre décrits en partie 2. Aucune contradiction (pas "apex" si l'observation dit bases, etc.).
- Hiles: reprends fidèlement leur taille/aspect observés.- PARTIE 1: suis les cinq critères du gabarit dans cet ordre exact (centrage, symétrie, pénétration, omoplates, inspiration forcée), sans en omettre un seul et sans changer leur formulation. Utilise l'observation JSON: centrage = tiers_abdomen_inclus, cou_visible, deux_articulations_visibles (écris "bien centré" seulement si les trois valent oui); symétrie = symetrie; pénétration = penetration; omoplates = omoplates; inspiration = inspiration (écris le nombre d'arcs costaux antérieurs comptés s'il est connu). Si une donnée est absente ou incertaine, écris "non évaluable sur ce cliché" pour ce critère et n'invente jamais. Écris "bonne qualité technique" UNIQUEMENT si les cinq critères sont satisfaits, sinon "qualité technique moyenne" ou "insuffisante". Si "support" est une photo d'un film, ajoute une phrase qui le signale. Si l'incidence est "non precisee", écris seulement "de face".
- Corrige les contractions: "dégagées des champs pulmonaires", "projetées sur les champs pulmonaires".
- Si aucune opacité: décris des champs pulmonaires normaux et conclus "radiographie thoracique sans anomalie décelable".
- Diagnostic en conclusion: le plus probable parmi "diagnostics" avec 1 ou 2 diagnostics à discuter, formulé au conditionnel prudent ("évoque principalement ... à discuter ..."). Ne pas affirmer.
- Français médical, pas de Markdown, ne cite aucune valeur non présente dans l'observation.

GABARIT:
${TLT_TEMPLATE}

OBSERVATION:
${JSON.stringify(obs)}`;
}

async function tltModel(env, f) {
  const key = `tltm7g:${f.file_unique_id}`;
  try {
    const c = await env.CASES.get(key);
    if (c) return c;
  } catch {}
  const blob = imgBlob(await tgDownload(env, f), f.name, f.mime);
  if (blob.size > VISION_MAX_BYTES) throw new Error("الصورة كبيرة (أكثر من 3MB)، أرسلها كصورة عادية مضغوطة");
  const dataUrl = await blobToDataUrl(blob);

  // المرحلة 1: Gemini يقرأ الصورة ويكتب وصفاً منظماً
  const out1 = await geminiChat(env, { prompt: TLT_OBS_PROMPT, dataUrl, maxTokens: 3000, json: true, timeoutMs: 40000 });
  const obs = parseJson(out1);
  if (!obs || !Array.isArray(obs.opacites)) throw new Error("وصف الصورة غير مفهوم");

  // المرحلة 2: Groq يكتب الإجابة بالقالب (حد أكبر + إعادة محاولة إن جاء الرد ناقصاً)
  let out = "";
  for (let attempt = 0; attempt < 2; attempt++) {
    out = await askGroq(env, TEXT_SYSTEM, tltFillPrompt(obs), 7000, false, 55000, {
      temperature: 0.2,
      effort: "low",
    });
    if (/3\.\s*Conclusion/i.test(out)) break;
  }
  if (!/3\.\s*Conclusion/i.test(out)) throw new Error("الرد ناقص، أعد المحاولة");
  try { await env.CASES.put(key, out, { expirationTtl: 60 * 60 * 24 * 7 }); } catch {}
  return out;
}

function tltEvalPrompt(model, student) {
  return `Tu es examinateur de radiologie. Compare la réponse d'un étudiant à la RÉPONSE MODÈLE (la vérité, établie à partir de l'image) pour une interprétation de télé-thorax.
Règles: juge le fond (structures, siège, forme, densité, structure, limites, contours, plèvre, conclusion), tolère le style, l'ordre, les fautes d'orthographe et le mélange arabe/français (transcription vocale possible). Ce qui n'est pas dit = manquant. Sois précis et bienveillant. Commentaires en arabe simple, termes médicaux en français.

RÉPONSE MODÈLE:
${model}

RÉPONSE DE L'ÉTUDIANT:
${student}

Réponds UNIQUEMENT avec un objet JSON:
{"items":[{"part":"Qualité | Structures | Opacité: siège | Opacité: forme/densité/structure | Opacité: limites/contours | Plèvre/diaphragme | Os/parties molles | Conclusion","ok":"oui ou partiel ou non","comment":"max 200 car."}],"missed":["éléments importants oubliés"],"errors":["affirmations fausses de l'étudiant"],"score":0,"tip":"un conseil en une phrase"}
(score sur 10)`;
}

async function tltSendModel(env, chatId, f, replyTo, intro = "📋 الإجابة النموذجية") {
  const m = await tltModel(env, f);
  const txt = `${intro}\n\n${m}\n\n⚠️ تحليل آلي للصورة، راجعه مع أستاذك.`;
  for (const part of splitMessage(txt)) {
    await tg(env, "sendMessage", { chat_id: chatId, text: part, ...(replyTo ? { reply_parameters: { message_id: replyTo } } : {}) });
  }
}

async function doTlt(env, msg, args, reply) {
  const rt = msg.reply_to_message;
  const f = fileOf(rt);
  if (!f || f.kind !== "image") {
    return void (await reply("↩️ رد على صورة télé-thorax بالأمر /tlt\nستختار: تجرّب بنفسك ثم أقيّمك، أو أعطيك النموذجية مباشرة."));
  }
  await env.CASES.put(`tltf:${f.file_unique_id}`, JSON.stringify(f), { expirationTtl: 60 * 60 * 24 * 3 });
  await tg(env, "sendMessage", {
    chat_id: msg.chat.id,
    text: "🩻 TLT: كيف تريد؟",
    reply_markup: {
      inline_keyboard: [
        [{ text: "✍️ سأجرّب أولاً", callback_data: `tl:t:${f.file_unique_id}` }],
        [{ text: "📋 النموذجية مباشرة", callback_data: `tl:m:${f.file_unique_id}` }],
      ],
    },
    reply_parameters: { message_id: rt.message_id },
  });
}

async function tltCallback(env, cb) {
  const chatId = cb.message.chat.id;
  const [, act, id] = String(cb.data).split(":");
  const ack = (text, alert = false) =>
    tg(env, "answerCallbackQuery", { callback_query_id: cb.id, ...(text ? { text, show_alert: alert } : {}) });

  if (act === "x") {
    await env.CASES.delete(tltKey(chatId, cb.from.id)).catch(() => {});
    await ack("أُلغيت");
    return void (await tg(env, "editMessageReplyMarkup", {
      chat_id: chatId, message_id: cb.message.message_id, reply_markup: { inline_keyboard: [] },
    }).catch(() => {}));
  }

  const raw = await env.CASES.get(`tltf:${id}`);
  if (!raw) return void (await ack("انتهت الصلاحية، أعد إرسال /tlt", true));
  const f = JSON.parse(raw);

  if (act === "m") {
    await ack("⏳ جاري تحليل الصورة...");
    await env.CASES.delete(tltKey(chatId, cb.from.id)).catch(() => {});
    try {
      await tltSendModel(env, chatId, f, cb.message.message_id);
    } catch (e) {
      await tg(env, "sendMessage", { chat_id: chatId, text: `❌ خطأ: ${trunc(e.message, 250)}` });
    }
    return;
  }

  if (act === "t") {
    await ack();
    const r = await tg(env, "sendMessage", {
      chat_id: chatId,
      text:
        "✍️ اكتب تفسيرك للصورة حسب القالب (الجودة ← البنيات ← الظلة: الموضع/الشكل/الكثافة/البنية/الحدود/الحواف ← الجنبة والحجاب ← العظام ← الخلاصة)\n" +
        "🎤 أو سجّله صوتاً. في المجموعات: رد على هذه الرسالة.",
      reply_markup: {
        inline_keyboard: [
          [{ text: "📋 أظهر النموذجية", callback_data: `tl:m:${id}` }, { text: "❌ إلغاء", callback_data: `tl:x:${id}` }],
        ],
      },
    });
    await env.CASES.put(
      tltKey(chatId, cb.from.id),
      JSON.stringify({ f, name: cb.from.first_name || "Student", qmsg: r?.result?.message_id || 0 }),
      { expirationTtl: TLT_TTL }
    );
  }
}

// تُستدعى لكل رسالة غير أمر؛ ترجع true إن كانت محاولة طالب في جلسة TLT
async function tltMaybeAnswer(env, msg) {
  const uid = msg.from?.id;
  if (!uid) return false;
  const raw = await env.CASES.get(tltKey(msg.chat.id, uid));
  if (!raw) return false;
  const s = JSON.parse(raw);
  if (msg.chat.type !== "private" && msg.reply_to_message?.message_id !== s.qmsg) return false;

  let text = (msg.text || "").trim();
  const a = audioOf(msg);
  if (!text && a) {
    try {
      text = await getAudioText(env, a, "");
      await tg(env, "sendMessage", {
        chat_id: msg.chat.id, text: `🎤 ${trunc(text, 600)}`, reply_parameters: { message_id: msg.message_id },
      });
    } catch (e) {
      await tg(env, "sendMessage", {
        chat_id: msg.chat.id, text: `❌ تعذر تفريغ الصوت: ${trunc(e.message, 150)}\nأعد التسجيل أو اكتب إجابتك.`,
        reply_parameters: { message_id: msg.message_id },
      });
      return true;
    }
  }
  if (!text) return false;
  if (text.length < 20) {
    await tg(env, "sendMessage", { chat_id: msg.chat.id, text: "✍️ أجبتك قصيرة جداً، اكتب تفسيراً أكمل.", reply_parameters: { message_id: msg.message_id } });
    return true;
  }

  await env.CASES.delete(tltKey(msg.chat.id, uid)).catch(() => {});
  const wait = await tg(env, "sendMessage", { chat_id: msg.chat.id, text: `🧪 جاري تقييم ${s.name}...`, reply_parameters: { message_id: msg.message_id } });
  const waitId = wait?.result?.message_id;
  try {
    const model = await tltModel(env, s.f);
    const out = await askGroq(env, TEXT_SYSTEM, tltEvalPrompt(model, trunc(text, 3000)), 2500, true, 30000, {
      temperature: 0.2, effort: "medium",
    });
    const e = parseJson(out);
    if (!e) throw new Error("فشل التقييم");
    const okMap = { oui: "✅", partiel: "🟡", non: "❌" };
    const items = Array.isArray(e.items) ? e.items : [];
    let txt = `🧪 نتيجة ${s.name}\n⭐ العلامة: ${Number(e.score) || 0}/10\n`;
    for (const it of items) txt += `\n${okMap[it.ok] || "❔"} ${trunc(it.part, 60)}: ${trunc(it.comment, 220)}`;
    const missed = asArr(e.missed), errs = asArr(e.errors);
    if (missed.length) txt += `\n\n❓ نسيته:\n${missed.map((x) => "- " + trunc(x, 160)).join("\n")}`;
    if (errs.length) txt += `\n\n⚠️ أخطاء:\n${errs.map((x) => "- " + trunc(x, 160)).join("\n")}`;
    if (e.tip) txt += `\n\n💡 ${trunc(e.tip, 250)}`;
    txt += `\n\n✅ الإجابة النموذجية\n\n${model}\n\n⚠️ تحليل آلي للصورة، راجعه مع أستاذك.`;

    if (waitId) await tg(env, "deleteMessage", { chat_id: msg.chat.id, message_id: waitId }).catch(() => {});
    for (const part of splitMessage(txt)) {
      await tg(env, "sendMessage", { chat_id: msg.chat.id, text: part, reply_parameters: { message_id: msg.message_id } });
    }
  } catch (err) {
    const m = `❌ خطأ في التقييم: ${trunc(err.message, 200)}`;
    if (waitId) await tg(env, "editMessageText", { chat_id: msg.chat.id, message_id: waitId, text: m }).catch(() => {});
    else await tg(env, "sendMessage", { chat_id: msg.chat.id, text: m });
  }
  return true;
}


// ================== /ecg : ECG حقيقي ← وصفك (كتابة/صوت) ← تقييم + نموذجية ==================
const ECG_TTL = 60 * 60 * 3;
const ecgsKey = (chatId, uid) => `ecgs:${chatId}:${uid}`;
const d = (fr, en, re) => ({ fr, en, re: new RegExp(re) });

// الترتيب مهم: الأخص قبل الأعم (inferior قبل anterior)
const ECG_DX = [
  d("Fibrillation atriale", "atrial fibrillation", "fibrillation auriculaire|fibrillation atriale|atrial fib|afib|acfa|\\bfa\\b"),
  d("Flutter auriculaire", "atrial flutter", "flutter"),
  d("Torsades de pointes", "torsades de pointes", "torsade"),
  d("Tachycardie ventriculaire", "ventricular tachycardia", "tachycardie ventriculaire|ventricular tachy|\\btv\\b"),
  d("Tachycardie supraventriculaire (jonctionnelle)", "supraventricular tachycardia", "tsv|jonctionnelle|supraventric|svt|bouveret"),
  d("Extrasystoles ventriculaires", "premature ventricular contractions", "extrasystole|\\bpvc\\b|\\besv\\b"),
  d("BAV du 1er degré", "first-degree atrioventricular block", "bav 1|bav i\\b|premier degre|1er degre|first degree|pr long"),
  d("BAV 2e degré Mobitz I (Wenckebach)", "Wenckebach Mobitz type I second degree AV block", "wenckebach|mobitz 1|mobitz i\\b"),
  d("BAV 2e degré Mobitz II", "Mobitz type II second degree AV block", "mobitz 2|mobitz ii"),
  d("BAV complet", "complete heart block third degree AV block", "bav complet|bav 3|troisieme degre|third degree|complete heart"),
  d("Bloc de branche gauche", "left bundle branch block", "bbg|bloc de branche gauche|left bundle|lbbb"),
  d("Bloc de branche droit", "right bundle branch block", "bbd|bloc de branche droit|right bundle|rbbb"),
  d("Hémibloc antérieur gauche", "left anterior fascicular block", "hemibloc|fascicular|\\bhba\\b"),
  d("Syndrome de Wolff-Parkinson-White", "Wolff-Parkinson-White syndrome", "wpw|wolff"),
  d("SCA ST+ inférieur", "inferior wall myocardial infarction STEMI", "inferieur|inferior"),
  d("SCA ST+ antérieur", "anterior wall myocardial infarction STEMI", "anterieur|anterior|stemi|sca st|\\bidm\\b|infarctus|myocardial infarction|st elevation"),
  d("Péricardite aiguë", "acute pericarditis", "pericardite|pericarditis"),
  d("Hyperkaliémie", "hyperkalemia", "hyperkal"),
  d("Hypokaliémie", "hypokalemia", "hypokal"),
  d("Embolie pulmonaire", "pulmonary embolism", "embolie|pulmonary embolism|\\bep\\b|s1q3t3"),
  d("Hypertrophie ventriculaire gauche", "left ventricular hypertrophy", "hvg|hypertrophie ventriculaire|left ventricular hypertrophy|lvh"),
  d("Bradycardie sinusale", "sinus bradycardia", "bradycardie"),
  d("Syndrome de Brugada", "Brugada syndrome", "brugada"),
  d("QT long", "long QT syndrome", "qt long|long qt"),
  d("ECG normal (rythme sinusal)", "normal sinus rhythm", "normal"),
];

const ECG_TEMPLATE = `INTERPRÉTATION D'UN ECG

Sur cet ECG à 12 dérivations [non nommé / nommé: préciser le nom], [non daté / daté: préciser la date], réalisé à l'étalonnage [standard (25 mm/s, 10 mm/mV) / non standard: préciser / non précisé], de [bonne / moyenne / mauvaise] qualité, on retrouve les éléments suivants :

1. Rythme : [sinusal / non sinusal: préciser lequel].
2. Régularité : [régulier / irrégulier].
3. Fréquence cardiaque : [...] bpm.
4. Ondes P : [normales / anomalie à décrire]. [Hypertrophie auriculaire gauche / droite / auriculogramme normal].
5. Conduction auriculo-ventriculaire : [conduction auriculo-ventriculaire normale / PR allongé / PR raccourci / autre anomalie].
6. QRS (ADAM) : Axe [normal / dévié à gauche / dévié à droite / extrême droit]. Durée [fin / large]. Amplitude [normale / ample: indices de Sokolow et de Cornell]. Morphologie en V1-V2 et V5-V6 [...], zone de transition en [...].
7. Repolarisation : segment ST [...], onde T [...].

Conclusion : il s'agit d'un [rythme] [régulier / irrégulier] à [...] bpm, avec [principales anomalies retrouvées].`;

const ECG_OBS_PROMPT = `Tu es cardiologue expert en lecture d'ECG. Analyse cette image avec la méthode: identité, étalonnage, qualité, rythme, régularité, fréquence, ondes P, PR, QRS (axe, durée, amplitude, morphologie), repolarisation.
RÈGLES: décris ce que tu VOIS. Ne dis "normal" que si c'est clairement normal, sinon "incertain". Axe via D1 et D2 (positifs dans les deux = normal; positif D1 et négatif D2 = gauche; négatif D1 et positif D2 = droit; négatifs dans les deux = extrême droit). Fréquence: calcule avec la grille si visible (300 / nombre de grands carreaux entre deux R), sinon "non évaluable". Cherche les ondes P en D2 et V1.
Réponds UNIQUEMENT en JSON:
{"is_real_ecg":true ou false (vrai tracé ECG enregistré; false pour schéma, dessin, page de livre, image sans tracé),
"leads_visible":nombre de dérivations distinctes lisibles (12 si complet),
"text_reveals_diagnosis":true ou false (vrai SEULEMENT si un texte lisible nomme explicitement le diagnostic ou l'interprétation; nom, date et étiquettes de dérivations ne comptent pas),
"quality":0 à 10,
"identite":"nom ou date visibles sur le tracé (oui: précise / non)",
"etalonnage":"standard 25 mm/s et 10 mm/mV / non standard (précise) / non visible",
"qualite_detail":"bonne/moyenne/mauvaise + raison (artefacts, ligne de base...)",
"rythme":"sinusal / non sinusal (précise: fibrillation atriale, flutter, jonctionnel, ventriculaire...)",
"regularite":"régulier / irrégulier (précise si irrégulièrement irrégulier)",
"frequence":"nombre approximatif en bpm / non évaluable",
"ondes_P":"présentes devant chaque QRS ou absentes; morphologie; hypertrophie auriculaire gauche/droite ou auriculogramme normal",
"PR":"normal / allongé / raccourci / variable / non évaluable",
"QRS":{"axe":"...","duree":"fin / large","amplitude":"normale / ample (précise)","morphologie":"V1-V2, V5-V6, zone de transition"},
"repolarisation":{"ST":"sus-décalage / sous-décalage / isoélectrique (dérivations concernées)","T":"normales / négatives / amples / aplaties (dérivations)"},
"diagnostics":["le plus probable","2e","3e"]}`;

function ecgFillPrompt(c) {
  const strong = Number(c.fit) >= 7;
  return `Tu es professeur de cardiologie. Rédige la réponse modèle d'un étudiant pour l'interprétation d'un ECG, en suivant le GABARIT, à partir de l'OBSERVATION JSON (tirée de l'image)${strong ? " et du DIAGNOSTIC CIBLE (fiable)" : ""}.

RÈGLES:
- Commence EXACTEMENT par la phrase d'ouverture du gabarit ("Sur cet ECG à 12 dérivations ... on retrouve les éléments suivants :"), puis suis les points 1 à 7 dans l'ordre, puis la conclusion. Phrases simples, sans sous-titres supplémentaires.
- Remplace chaque crochet par UNE seule option tirée de l'observation et supprime les crochets. Donnée absente: "non évaluable sur ce tracé". N'invente aucune valeur.
- Nommé/daté: si l'observation signale un nom ou une date, dis qu'il est nommé/daté et que c'est à mentionner; sinon "non nommé, non daté".
- Étalonnage: reprends l'observation (standard ou non); si non visible, écris "étalonnage non précisé".
- Rythme sinusal seulement si l'observation confirme des ondes P avant chaque QRS.
- Si les ondes P sont normales écris "auriculogramme normal"; si le PR est normal écris "conduction auriculo-ventriculaire normale".
- Sokolow et Cornell UNIQUEMENT si l'amplitude est ample (Sokolow = SV1 + RV5 ou RV6, pathologique > 35 mm; Cornell = RaVL + SV3, pathologique > 28 mm chez l'homme et > 20 mm chez la femme), sans inventer de valeurs mesurées: écris "à calculer" si absentes.
- Ne calcule pas le QT corrigé.
- La conclusion mentionne le rythme, s'il est régulier ou non, la fréquence, puis les principales anomalies, de façon cohérente avec ce qui a été décrit${strong ? "; elle retient le diagnostic cible" : "; formule le diagnostic au conditionnel prudent"}.
- Le DIAGNOSTIC CIBLE est confirmé par la source. Si l'observation contredit un signe classique de ce diagnostic, n'affirme pas ce signe: écris "à vérifier sur le tracé".
- N'affirme jamais une valeur (fréquence, axe, durée, PR) absente de l'observation.
- Français médical, pas de Markdown, pas de liste à puces.

GABARIT:
${ECG_TEMPLATE}

${strong ? `DIAGNOSTIC CIBLE: ${c.plan.diagnosis_fr} (${c.plan.diagnosis_en})\n` : ""}${c.caption ? `LÉGENDE DES AUTEURS: ${trunc(c.caption, 300)}\n` : ""}
OBSERVATION:
${JSON.stringify(c.obs)}`;
}

function ecgEvalPrompt(model, student) {
  return `Tu es examinateur de cardiologie. Compare la réponse d'un étudiant à la RÉPONSE MODÈLE (la vérité, établie à partir de l'ECG) pour une interprétation d'ECG selon la méthode: étalonnage et qualité, rythme, régularité, fréquence, ondes P, conduction AV (PR), QRS (axe, durée, amplitude, morphologie), repolarisation, conclusion.
Règles: juge le fond, tolère le style, l'ordre, les fautes d'orthographe et le mélange arabe/français (transcription vocale possible). Ce qui n'est pas dit = manquant. Sois précis et bienveillant. Commentaires en arabe simple, termes médicaux en français.

RÉPONSE MODÈLE:
${model}

RÉPONSE DE L'ÉTUDIANT:
${student}

Réponds UNIQUEMENT avec un objet JSON:
{"items":[{"part":"Qualité | Rythme | Régularité | Fréquence | Ondes P | PR | QRS: axe | QRS: durée | QRS: amplitude | QRS: morphologie | Repolarisation | Conclusion","ok":"oui ou partiel ou non","comment":"max 200 car."}],"missed":["éléments importants oubliés"],"errors":["affirmations fausses de l'étudiant"],"score":0,"tip":"un conseil en une phrase"}
(score sur 10)`;
}

// ---------- اختيار التشخيص ----------
async function ecgPlan(env, args) {
  const a = norm(args);
  let dx = a ? ECG_DX.find((x) => x.re.test(a)) : pickOne(ECG_DX);
  let plan;
  if (dx) plan = { diagnosis_fr: dx.fr, diagnosis_en: dx.en };
  else {
    const p = await makePlan(env, `${args} (ECG)`, "");
    plan = { diagnosis_fr: p.diagnosis_fr, diagnosis_en: p.diagnosis_en };
  }
  const en = plan.diagnosis_en;
  plan.image_queries = [`${en} ECG`, `${en} electrocardiogram 12 lead`, `${en} EKG`];
  return plan;
}

// ---------- البحث والتحقق ----------
async function ecgObserve(env, blob) {
  if (blob.size > VISION_MAX_BYTES) throw new Error("كبيرة للفحص");
  const dataUrl = await blobToDataUrl(blob);
  let out;
  try {
    out = await geminiChat(env, { prompt: ECG_OBS_PROMPT, dataUrl, maxTokens: 2500, json: true, timeoutMs: 22000, effort: "low" });
  } catch (e1) {
    // احتياط: Qwen عبر Groq
    try {
      out = await visionChat(env, { prompt: ECG_OBS_PROMPT, dataUrl, maxTokens: 2500, json: true, timeoutMs: 20000 });
    } catch (e2) {
      throw new Error(`${trunc(e1.message, 80)} | ${trunc(e2.message, 80)}`);
    }
  }
  const o = parseJson(out);
  if (!o || typeof o.is_real_ecg === "undefined") throw new Error("وصف غير مفهوم");
  return o;
}

function ecgReject(o) {
  if (o.is_real_ecg !== true) return "ليس ECG حقيقياً";
  if (!(Number(o.leads_visible) >= 1)) return "اشتقاقات ناقصة";
  if (o.text_reveals_diagnosis === true) return "نص يكشف التشخيص";
  if ((Number(o.quality) || 0) < 4) return "جودة ضعيفة";
  return null;
}

const ECG_HINT = /\b(ecg|ekg|electrocardiogra\w*)\b/;

async function ecgCandidates(plan, tried, stats, B, pass) {
  const q = plan.image_queries;
  const en = plan.diagnosis_en;
  const jobs =
    pass === 1
      ? [
          commonsSearch(q[0], B),
          commonsSearch(q[1], B),
          commonsCategory(en, B),
          wikipediaImages(en, "en", B),
          openiImages(q[0], { noSkip: true }, stats, B),
          openiImages(q[1], { noSkip: true }, stats, B),
        ]
      : [
          commonsSearch(q[2], B),
          wikipediaImages(plan.diagnosis_fr, "fr", B),
          openiImages(q[0], { noSkip: true, page: 2 }, stats, B),
          openiImages(q[2], { noSkip: true }, stats, B),
        ];
  const lists = await Promise.all(jobs);
  const map = new Map();
  const maxLen = Math.max(...lists.map((l) => l.length), 0);
  for (let i = 0; i < maxLen; i++) {
    for (const l of lists) {
      const x = l[i];
      if (!x || tried.has(x.url) || map.has(x.url)) continue;
      if (CAPTION_BAD.test(x.hint || "")) continue;
      map.set(x.url, x);
    }
  }
  const kws = [...new Set(en.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 3 && !GENERIC.has(w)))];
  const all = [...map.values()]
    .map((c, i) => {
      const h = String(c.hint || c.credit || "").toLowerCase();
      return { c, i, s: Math.min(kws.filter((w) => h.includes(w)).length, 4) + (ECG_HINT.test(h) ? 3 : 0) };
    })
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .map((x) => x.c);
  for (const c of all) stats.src[c.src] = (stats.src[c.src] || 0) + 1;
  return all.slice(0, 6);
}

async function ecgJudge(env, plan, items) {
  const list = items
    .map(
      (x, i) =>
        `#${i}: rhythm=${x.o.rythme}; regularity=${x.o.regularite}; rate=${x.o.frequence}; QRS=${JSON.stringify(x.o.QRS)}; repolarisation=${JSON.stringify(x.o.repolarisation)}; likely=${(Array.isArray(x.o.diagnostics) ? x.o.diagnostics : []).join(" | ")}` +
        (x.c.caption ? `; source_caption=${trunc(x.c.caption, 260)}` : "")
    )
    .join("\n");
  const prompt = `TARGET DIAGNOSIS: ${plan.diagnosis_en} (${plan.diagnosis_fr})
Below are descriptions of candidate ECGs. The descriptions were written BLIND (the describer did not know the target). Some include source_caption written by the authors: treat it as reliable evidence.
Rate how likely each ECG really shows the target diagnosis: 9-10 classic clear example, 7-8 consistent, 4-6 uncertain, 0-3 different or unrelated. Be strict.
${list}
Reply ONLY with JSON: {"ratings":[{"i":0,"fit":0}]}`;
  const out = await askGroq(env, "You are a strict cardiologist.", prompt, 700, true, 10000);
  const fits = new Array(items.length).fill(0);
  for (const x of Array.isArray(parseJson(out)?.ratings) ? parseJson(out).ratings : []) {
    const i = Number(x.i);
    if (Number.isInteger(i) && i >= 0 && i < items.length) fits[i] = Number(x.fit) || 0;
  }
  return fits;
}

async function ecgPass(env, plan, tried, deadline, stats, B, pass, pool) {
  const cands = await ecgCandidates(plan, tried, stats, B, pass);
  for (const c of cands) tried.add(c.url);
  stats.cands += cands.length;

  let stop = false, idx = 0, got = 0;
  const worker = async () => {
    while (!stop && idx < cands.length && got < 2 && B.left > 4 && Date.now() < deadline - 3000) {
      const c = cands[idx++];
      try {
        c.blob = await downloadImage(c.url, B);
        stats.downloaded++;
      } catch (e) {
        stats.err ||= `تحميل: ${trunc(e.message, 60)}`;
        continue;
      }
      if (stop) return;
      B.left--;
      try {
        const o = await ecgObserve(env, c.blob);
        stats.described++;
        const why = ecgReject(o);
        if (why) {
          stats.rejects[why] = (stats.rejects[why] || 0) + 1;
          c.blob = null;
        } else {
          pool.push({ c, o }); // مشتركة بين الجولتين: لا تضيع النتائج المتأخرة
          got++;
        }
      } catch (e) {
        stats.err ||= `رؤية: ${trunc(e.message, 160)}`;
        c.blob = null;
      }
    }
  };
  const work = Promise.all([worker(), worker(), worker()]);
  await Promise.race([work, new Promise((r) => setTimeout(r, Math.max(3000, deadline - Date.now())))]);
  stop = true;

  const snap = [...pool];
  stats.valid = snap.length;
  if (!snap.length) return { pick: null, weak: false };

  B.left--;
  let fits;
  try {
    fits = await ecgJudge(env, plan, snap);
  } catch (e) {
    stats.err ||= `تحكيم: ${trunc(e.message, 120)}`;
    return { pick: null, weak: false };
  }
  let bi = 0;
  fits.forEach((f, i) => { if (f > fits[bi]) bi = i; });
  stats.best = Math.max(stats.best, fits[bi]);
  const best = snap[bi];
  const pick = { url: best.c.url, blob: best.c.blob, credit: best.c.credit, caption: best.c.caption || "", o: best.o, fit: fits[bi] };
  if (fits[bi] >= 7) return { pick, weak: false };
  return { pick: null, weak: false };
}

async function ecgFind(env, plan, exclude, t0) {
  const stats = { src: {}, cands: 0, downloaded: 0, described: 0, valid: 0, best: 0, rejects: {}, err: "", openiErr: "" };
  const B = { left: 36 };
  const tried = new Set(exclude);
  const pool = [];
  let result = { pick: null, weak: false };
  for (let pass = 1; pass <= 2 && !result.pick; pass++) {
    if (pass === 2 && (Date.now() - t0 > 34000 || B.left < 10)) break;
    result = await ecgPass(env, plan, tried, t0 + (pass === 1 ? 30000 : 46000), stats, B, pass, pool);
  }
  return { pick: result.pick, weak: result.weak, stats };
}

// سبب الفشل بالتفصيل (يظهر لمالك البوت فقط)
function ecgDiag(s) {
  const rej = Object.entries(s.rejects).map(([k, n]) => `${k}:${n}`).join("، ");
  return (
    `مرشحون ${s.cands} | حُمّلت ${s.downloaded} | فُحصت ${s.described} | صالحة ${s.valid} | أفضل تقييم ${s.best}/10` +
    (rej ? `\nمرفوضة: ${rej}` : "") +
    (s.err ? `\nخطأ: ${s.err}` : "") +
    (s.openiErr ? `\nOpen-i: ${s.openiErr}` : "")
  );
}

// ---------- النشر ----------
async function ecgPublish(env, chatId, plan, found, opts = {}) {
  const { pick, weak } = found;
  const id = Date.now().toString(36) + Math.floor(Math.random() * 1000).toString(36);
  await env.CASES.put(
    `ecgc:${id}`,
    JSON.stringify({
      plan, obs: pick.o, caption: pick.caption, credit: pick.credit, fit: pick.fit, weak: !!weak,
      url: pick.url,
      used: [...(opts.used || []), pick.url].slice(-30),
    }),
    { expirationTtl: 60 * 60 * 24 * 7 }
  );
  const kb = {
    inline_keyboard: [
      [{ text: "✍️ سأجرّب أولاً", callback_data: `ecg:t:${id}` }, { text: "📋 النموذجية", callback_data: `ecg:m:${id}` }],
      [{ text: "🔁 ECG آخر", callback_data: `ecg:n:${id}` }],
    ],
  };
  if (opts.beforeSend) await opts.beforeSend();
  await sendImage(env, chatId, pick.blob, "🫀 ECG\n\nصِف هذا التخطيط حسب الطريقة (الإيقاع ← المنتظم؟ ← التردد ← P ← PR ← QRS (ADAM) ← الارتشاف ← الخلاصة)", {
    reply_markup: kb,
    ...(opts.replyTo ? { reply_parameters: { message_id: opts.replyTo } } : {}),
  });
}

// قراءة ثانية متأنية، والقارئ يعرف التشخيص المؤكَّد من المصدر
function ecgGuidedPrompt(c) {
  return `CONTEXTE CONFIRMÉ PAR LA SOURCE: cet ECG montre ${c.plan.diagnosis_fr} (${c.plan.diagnosis_en}).
${c.caption ? `Légende des auteurs: ${trunc(c.caption, 300)}\n` : ""}Relis ce tracé lentement, dérivation par dérivation. Vérifie un par un les signes classiques de ce diagnostic et ne note que ceux que tu vois réellement. Compte la fréquence sur la grille. Si un élément n'est pas lisible, écris "non évaluable" au lieu de deviner.

${ECG_OBS_PROMPT}`;
}

async function ecgReread(env, c) {
  const url = c.url || (c.used || []).at(-1);
  if (!url) return null;
  try {
    const blob = await downloadImage(url, null); // الصورة الأصلية بدقة كاملة
    if (blob.size > VISION_MAX_BYTES) return null;
    const out = await geminiChat(env, {
      prompt: ecgGuidedPrompt(c),
      dataUrl: await blobToDataUrl(blob),
      maxTokens: 6000,
      json: true,
      timeoutMs: 50000,
      effort: "high",
    });
    const o = parseJson(out);
    return o && o.rythme ? o : null;
  } catch {
    return null;
  }
}

async function ecgModel(env, id, c) {
  const key = `ecgm2:${id}`; // مفتاح جديد حتى لا تُعاد النموذجيات الخاطئة القديمة
  try {
    const cached = await env.CASES.get(key);
    if (cached) return cached;
  } catch {}

  if (!c.obs2) {
    c.obs2 = await ecgReread(env, c);
    if (c.obs2) {
      await env.CASES.put(`ecgc:${id}`, JSON.stringify(c), { expirationTtl: 60 * 60 * 24 * 7 }).catch(() => {});
    }
  }
  const cc = c.obs2 ? { ...c, obs: c.obs2, fit: 10 } : c;

  let out = "";
  for (let a = 0; a < 2; a++) {
    out = await askGroq(env, TEXT_SYSTEM, ecgFillPrompt(cc), 5000, false, 55000, { temperature: 0.2, effort: "low" });
    if (/Conclusion/i.test(out) && out.length > 500) break;
  }
  if (!/Conclusion/i.test(out)) throw new Error("الرد ناقص، أعد المحاولة");
  try { await env.CASES.put(key, out, { expirationTtl: 60 * 60 * 24 * 7 }); } catch {}
  return out;
}

function ecgModelText(c, model, intro) {
  return (
    `${intro}\n🎯 التشخيص: ${c.plan.diagnosis_fr}\n\n${model}\n\n🔗 ${c.credit || ""}` +
    `\n⚠️ تحليل آلي للصورة، راجعه مع أستاذك.` +
    (c.weak ? `\n⚠️ تطابق التخطيط مع التشخيص غير مؤكد تماماً.` : "")
  );
}

async function doEcg(env, msg, args, reply) {
  const t0 = Date.now();
  const chatId = msg.chat.id;
  const wait = await reply("🫀 جاري اختيار ECG والتحقق منه...");
  const waitId = wait?.result?.message_id;
  const secs = () => Math.round((Date.now() - t0) / 1000);
  try {
    const plan = await ecgPlan(env, args.trim());
    const found = await ecgFind(env, plan, [], t0);
    console.log("ECG:", JSON.stringify(found.stats));
    if (!found.pick) {
      throw new Error(
        "لم أجد ECG موثوقاً لهذا التشخيص، أعد المحاولة أو جرّب تشخيصاً آخر" +
          (isOwnerId(msg.from?.id) ? `\n\n🔧 ${ecgDiag(found.stats)}` : "")
      );
    }
    await ecgPublish(env, chatId, plan, found, {
      replyTo: msg.message_id,
      beforeSend: async () => { if (waitId) await tg(env, "deleteMessage", { chat_id: chatId, message_id: waitId }).catch(() => {}); },
    });
  } catch (e) {
    const err = `❌ خطأ (${secs()}s): ${trunc(e.message, 300)}`;
    if (waitId) await tg(env, "editMessageText", { chat_id: chatId, message_id: waitId, text: err }).catch(() => {});
    else await reply(err);
  }
}

async function ecgCallback(env, cb) {
  const chatId = cb.message.chat.id;
  const [, act, id] = String(cb.data).split(":");
  const ack = (text, alert = false) =>
    tg(env, "answerCallbackQuery", { callback_query_id: cb.id, ...(text ? { text, show_alert: alert } : {}) });

  if (act === "x") {
    await env.CASES.delete(ecgsKey(chatId, cb.from.id)).catch(() => {});
    await ack("أُلغيت");
    return void (await tg(env, "editMessageReplyMarkup", {
      chat_id: chatId, message_id: cb.message.message_id, reply_markup: { inline_keyboard: [] },
    }).catch(() => {}));
  }

  const raw = await env.CASES.get(`ecgc:${id}`);
  if (!raw) return void (await ack("انتهت الصلاحية، اكتب /ecg من جديد", true));
  const c = JSON.parse(raw);

  if (act === "m") {
    await ack("⏳ جاري كتابة النموذجية...");
    await env.CASES.delete(ecgsKey(chatId, cb.from.id)).catch(() => {});
    try {
      const model = await ecgModel(env, id, c);
      for (const part of splitMessage(ecgModelText(c, model, "📋 الإجابة النموذجية"))) {
        await tg(env, "sendMessage", { chat_id: chatId, text: part, reply_parameters: { message_id: cb.message.message_id } });
      }
    } catch (e) {
      await tg(env, "sendMessage", { chat_id: chatId, text: `❌ خطأ: ${trunc(e.message, 250)}` });
    }
    return;
  }

  if (act === "t") {
    await ack();
    const r = await tg(env, "sendMessage", {
      chat_id: chatId,
      text:
        "✍️ اكتب تفسيرك للتخطيط حسب الطريقة:\n" +
        "الجودة/المعايرة ← الإيقاع ← منتظم؟ ← التردد ← الموجات P ← PR ← QRS (ADAM) ← ST وT ← الخلاصة\n" +
        "🎤 أو سجّله صوتاً. في المجموعات: رد على هذه الرسالة.",
      reply_markup: {
        inline_keyboard: [[{ text: "📋 أظهر النموذجية", callback_data: `ecg:m:${id}` }, { text: "❌ إلغاء", callback_data: `ecg:x:${id}` }]],
      },
    });
    await env.CASES.put(
      ecgsKey(chatId, cb.from.id),
      JSON.stringify({ id, name: cb.from.first_name || "Student", qmsg: r?.result?.message_id || 0 }),
      { expirationTtl: ECG_TTL }
    );
    return;
  }

  if (act === "n") {
    await ack("🔎 جاري البحث عن ECG آخر...");
    try {
      const found = await ecgFind(env, c.plan, c.used || [], Date.now());
      console.log("ECG:", JSON.stringify(found.stats));
      if (!found.pick) return void (await tg(env, "sendMessage", { chat_id: chatId, text: "😕 لم أجد ECG آخر يجتاز التحقق." }));
      await ecgPublish(env, chatId, c.plan, found, { used: c.used || [], replyTo: cb.message.message_id });
    } catch (e) {
      await tg(env, "sendMessage", { chat_id: chatId, text: `❌ خطأ: ${trunc(e.message, 250)}` });
    }
  }
}

// تُستدعى لكل رسالة غير أمر؛ ترجع true إن كانت محاولة طالب في جلسة ECG
async function ecgMaybeAnswer(env, msg) {
  const uid = msg.from?.id;
  if (!uid) return false;
  const raw = await env.CASES.get(ecgsKey(msg.chat.id, uid));
  if (!raw) return false;
  const s = JSON.parse(raw);
  if (msg.chat.type !== "private" && msg.reply_to_message?.message_id !== s.qmsg) return false;

  let text = (msg.text || "").trim();
  const a = audioOf(msg);
  if (!text && a) {
    try {
      text = await getAudioText(env, a, "");
      await tg(env, "sendMessage", {
        chat_id: msg.chat.id, text: `🎤 ${trunc(text, 600)}`, reply_parameters: { message_id: msg.message_id },
      });
    } catch (e) {
      await tg(env, "sendMessage", {
        chat_id: msg.chat.id, text: `❌ تعذر تفريغ الصوت: ${trunc(e.message, 150)}\nأعد التسجيل أو اكتب إجابتك.`,
        reply_parameters: { message_id: msg.message_id },
      });
      return true;
    }
  }
  if (!text) return false;
  if (text.length < 20) {
    await tg(env, "sendMessage", { chat_id: msg.chat.id, text: "✍️ أجبتك قصيرة جداً، اكتب تفسيراً أكمل.", reply_parameters: { message_id: msg.message_id } });
    return true;
  }

  await env.CASES.delete(ecgsKey(msg.chat.id, uid)).catch(() => {});
  const wait = await tg(env, "sendMessage", { chat_id: msg.chat.id, text: `🧪 جاري تقييم ${s.name}...`, reply_parameters: { message_id: msg.message_id } });
  const waitId = wait?.result?.message_id;
  try {
    const rawc = await env.CASES.get(`ecgc:${s.id}`);
    if (!rawc) throw new Error("انتهت صلاحية التخطيط");
    const c = JSON.parse(rawc);
    const model = await ecgModel(env, s.id, c);
    const out = await askGroq(env, TEXT_SYSTEM, ecgEvalPrompt(model, trunc(text, 3000)), 2500, true, 30000, {
      temperature: 0.2, effort: "medium",
    });
    const e = parseJson(out);
    if (!e) throw new Error("فشل التقييم");
    const okMap = { oui: "✅", partiel: "🟡", non: "❌" };
    const items = Array.isArray(e.items) ? e.items : [];
    let txt = `🧪 نتيجة ${s.name}\n⭐ العلامة: ${Number(e.score) || 0}/10\n`;
    for (const it of items) txt += `\n${okMap[it.ok] || "❔"} ${trunc(it.part, 60)}: ${trunc(it.comment, 220)}`;
    const missed = asArr(e.missed), errs = asArr(e.errors);
    if (missed.length) txt += `\n\n❓ نسيته:\n${missed.map((x) => "- " + trunc(x, 160)).join("\n")}`;
    if (errs.length) txt += `\n\n⚠️ أخطاء:\n${errs.map((x) => "- " + trunc(x, 160)).join("\n")}`;
    if (e.tip) txt += `\n\n💡 ${trunc(e.tip, 250)}`;
    txt += `\n\n${ecgModelText(c, model, "✅ الإجابة النموذجية")}`;

    if (waitId) await tg(env, "deleteMessage", { chat_id: msg.chat.id, message_id: waitId }).catch(() => {});
    for (const part of splitMessage(txt)) {
      await tg(env, "sendMessage", { chat_id: msg.chat.id, text: part, reply_parameters: { message_id: msg.message_id } });
    }
  } catch (err) {
    const m = `❌ خطأ في التقييم: ${trunc(err.message, 200)}`;
    if (waitId) await tg(env, "editMessageText", { chat_id: msg.chat.id, message_id: waitId, text: m }).catch(() => {});
    else await tg(env, "sendMessage", { chat_id: msg.chat.id, text: m });
  }
  return true;
}


// ================== /challenge : تحدي امتحان جماعي (Mini App) ==================
const CH_MINS = [15, 30, 45, 60, 90, 120];
const CH_GRACE = 5000; // سماح بالمللي ثانية لتأخر الشبكة
const CH_TTL = 60 * 60 * 3;
let chReady = false;

async function chInit(env) {
  if (chReady) return;
  await env.DB.batch([
    env.DB.prepare(
      "CREATE TABLE IF NOT EXISTS challenges (id TEXT PRIMARY KEY, owner INTEGER, title TEXT, minutes INTEGER, nq INTEGER, join_open INTEGER DEFAULT 1, ended INTEGER DEFAULT 0, created INTEGER)"
    ),
    env.DB.prepare(
      "CREATE TABLE IF NOT EXISTS ch_players (ch_id TEXT, uid INTEGER, name TEXT, started INTEGER, finished INTEGER DEFAULT 0, answers TEXT DEFAULT '[]', PRIMARY KEY (ch_id, uid))"
    ),
  ]);
  chReady = true;
}

const chGet = (env, id) => env.DB.prepare("SELECT * FROM challenges WHERE id = ?").bind(id).first();
async function chPlayers(env, id) {
  const r = await env.DB.prepare("SELECT uid, name, started, finished, answers FROM ch_players WHERE ch_id = ?").bind(id).all();
  return r.results || [];
}
async function chQs(env, id) {
  const r = await env.CASES.get(`chq:${id}`);
  return r ? JSON.parse(r) : null;
}

const chDone = (ch, p, now) => !!ch.ended || !!p.finished || now > p.started + ch.minutes * 60000 + CH_GRACE;

async function chStatus(env, ch, players) {
  players = players || (await chPlayers(env, ch.id));
  const now = Date.now();
  const done = players.filter((p) => chDone(ch, p, now)).length;
  const final = !!ch.ended || (!ch.join_open && done === players.length);
  return { total: players.length, done, final };
}

function chScore(qs, ans) {
  let n = 0;
  qs.forEach((q, i) => {
    const a = Array.isArray(ans?.[i]) ? [...ans[i]].sort((x, y) => x - y) : [];
    if (a.length === q.a.length && a.every((x, k) => x === q.a[k])) n++;
  });
  return n;
}

function chBoard(ch, qs, players) {
  const now = Date.now();
  return players
    .map((p) => {
      let ans = [];
      try { ans = JSON.parse(p.answers || "[]"); } catch {}
      const end = p.finished || Math.min(now, p.started + ch.minutes * 60000);
      return { uid: p.uid, name: p.name, score: chScore(qs, ans), ms: Math.max(end - p.started, 0), ans };
    })
    .sort((a, b) => b.score - a.score || a.ms - b.ms);
}

const chMs = (ms) => {
  const s = Math.round(ms / 1000);
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
};

// ---------- التحقق من توقيع Telegram Mini App ----------
async function hmacRaw(key, data) {
  const k = await crypto.subtle.importKey(
    "raw", typeof key === "string" ? new TextEncoder().encode(key) : key,
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]
  );
  return new Uint8Array(await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(data)));
}

async function chVerify(env, initData) {
  try {
    if (!initData) return null;
    const p = new URLSearchParams(initData);
    const hash = p.get("hash");
    if (!hash) return null;
    p.delete("hash");
    const check = [...p.entries()].map(([k, v]) => `${k}=${v}`).sort().join("\n");
    const secret = await hmacRaw("WebAppData", env.BOT_TOKEN);
    const sig = [...(await hmacRaw(secret, check))].map((b) => b.toString(16).padStart(2, "0")).join("");
    if (!safeEq(sig, hash)) return null;
    if (Date.now() / 1000 - Number(p.get("auth_date") || 0) > 86400) return null;
    const u = JSON.parse(p.get("user") || "null");
    return u?.id ? { id: u.id, name: u.first_name || "Student" } : null;
  } catch {
    return null;
  }
}


// ---------- دخول الموقع: توكن + Telegram Login Widget ----------
async function signToken(env, uid, name) {
  const exp = Date.now() + 30 * 86400000;
  const nm = btoa(encodeURIComponent(name || "Student"));
  const payload = `${uid}.${exp}.${nm}`;
  return `${payload}.${await hmacHex(env.BOT_TOKEN + ":web", payload)}`;
}
async function verifyToken(env, tok) {
  const p = String(tok || "").split(".");
  if (p.length !== 4) return null;
  const [uid, exp, nm, sig] = p;
  if (Number(exp) < Date.now()) return null;
  if (!safeEq(await hmacHex(env.BOT_TOKEN + ":web", `${uid}.${exp}.${nm}`), sig)) return null;
  let name = "Student";
  try { name = decodeURIComponent(atob(nm)); } catch {}
  return { id: Number(uid), name };
}
async function verifyLoginWidget(env, d) {
  if (!d?.hash || !d?.id) return null;
  const check = Object.keys(d).filter((k) => k !== "hash").sort().map((k) => `${k}=${d[k]}`).join("\n");
  const secret = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(env.BOT_TOKEN)));
  const sig = [...(await hmacRaw(secret, check))].map((b) => b.toString(16).padStart(2, "0")).join("");
  if (!safeEq(sig, String(d.hash))) return null;
  if (Date.now() / 1000 - Number(d.auth_date || 0) > 86400) return null;
  return { id: Number(d.id), name: d.first_name || "Student" };
}
// موحّد: initData (داخل تلجرام) أو Bearer (المتصفح)
async function authUser(env, req, b, guestOk = false) {
  let u = null;
  if (b?.initData) u = await chVerify(env, b.initData);
  else {
    const h = req.headers.get("authorization") || "";
    if (h.startsWith("Bearer ")) u = await verifyToken(env, h.slice(7));
  }
  if (!u) return null;
  if (u.id < 0) return guestOk ? u : null; // الزائر
  if (await isBanned(env, u.id)) return null;
  return u;
}

// ---------- بنك الأسئلة للموقع ----------
// بنك الأسئلة في الموقع بلا حدود (الحد ينطبق على البوت فقط عبر qbQuotaOk)
async function qbWebQuota(env, uid) {
  return true;
}

async function qbApi(req, env) {
  let b;
  try { b = await req.json(); } catch { return mmJson({ err: "bad" }, 400); }
  const user = await authUser(env, req, b, true);
  if (!user) return mmJson({ err: "auth" }, 401);
  const extra = await handleQuizExtra(b, env, {
    user,
    owner: user.id > 0 && isOwnerId(user.id),
    ai: (system, text) => askGroq(env, system, text, 2500, true, 25000, { effort: "low" }),
  });
  if (extra) return extra;
  const okId = (x) => /^[\w-]{1,64}$/.test(String(x ?? ""));
  try {
    if (b.act === "items" || b.act === "ids") {
      const s = { step: b.step };
      if (b.fac) { if (!okId(b.fac.id)) throw 0; s.fac = { id: b.fac.id, years: Number(b.fac.years) || 6 }; }
      if (b.dept) { if (!QB_DEPTS.includes(b.dept.dept)) throw 0; s.dept = { dept: b.dept.dept, name: trunc(b.dept.name, 40) }; }
      if (b.subj) { if (!okId(b.subj.id)) throw 0; s.subj = { id: b.subj.id, name: trunc(b.subj.name, 80) }; }
      if (b.act === "items") {
        if (!["faculty", "year", "subject", "lesson"].includes(s.step)) throw 0;
        return mmJson({ items: await qbItems(env, s) });
      }
      if (b.lesson) { if (!okId(b.lesson.id)) throw 0; s.lesson = { id: b.lesson.id }; }
      if (!s.lesson && !s.subj) throw 0;
      return mmJson({ ids: await qbQuestionIds(env, s) });
    }
    if (b.act === "overview") {
      if (!okId(b.subj?.id)) throw 0;
      const lessons = await sb(env, `lessons?select=id,name&subject_id=eq.${b.subj.id}&order=sort_order.asc,name.asc`);
      const parts = [`subject.eq."${qbClean(b.subj.name)}"`];
      if (lessons.length) parts.push(`lesson_id.in.(${lessons.map((x) => x.id).join(",")})`);
      const cc = /^[A-Z]{2}$/.test(b.cc) ? b.cc : "DZ";
      const rows = await sbAll(env, `all_questions?select=id,lesson_id,state,year&country_code=eq.${cc}&or=${encodeURIComponent(`(${parts.join(",")})`)}&order=question_order.asc.nullslast,id.asc`);
      return mmJson({ lessons, rows });
    }
    if (b.act === "q") {
      if (!okId(b.id)) throw 0;
      const qid = user.id < 0 ? "ip" + (req.headers.get("cf-connecting-ip") || "") : user.id;
      if (!(await qbWebQuota(env, qid))) return mmJson({ err: "quota" }, 429);
      const q = (await sb(env, `all_questions?select=*&id=eq.${b.id}`))[0];
      if (!q) return mmJson({ err: "notfound" }, 404);
      const all = qbOptions(q);
      const opts = all.slice(0, 10);
      const ans = qbAnswers(q, all.length).filter((x) => x < opts.length);
      return mmJson({
        q: {
          id: q.id, head: [q.subject, q.chapter, q.year].filter(Boolean).join(" • "),
          text: String(q.question_text || "").trim(), img: q.image_url || "",
          opts, ans, multi: ans.length > 1 || Number(q.max_selections) > 1,
          ex: String(q.explanation || "").trim(),
        },
      });
    }
  } catch {}
  return mmJson({ err: "bad" }, 400);
}

// ---------- API الخاص بالصفحة ----------
async function chApi(req, env) {
  const j = (o, s = 200) =>
    new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json", "cache-control": "no-store" } });
  let b;
  try { b = await req.json(); } catch { return j({ err: "bad" }, 400); }
  const user = await authUser(env, req, b, true);
  if (!user) return j({ err: "auth" }, 401);
  await chInit(env);
  const id = String(b.id || "").toLowerCase();
  const ch = await chGet(env, id);
  if (!ch) return j({ err: "notfound" }, 404);
  const qs = await chQs(env, id);
  if (!qs) return j({ err: "expired" }, 410);

  const now = Date.now();
  const players = await chPlayers(env, id);
  const me = players.find((p) => Number(p.uid) === user.id) || null;
  const st = await chStatus(env, ch, players);
  const joinOpen = !!ch.join_open && !ch.ended;
  const cleanAns = (a) =>
    (Array.isArray(a) ? a.slice(0, qs.length) : []).map((x) =>
      Array.isArray(x) ? [...new Set(x.map(Number).filter((n) => Number.isInteger(n) && n >= 0 && n < 10))].slice(0, 10) : []
    );

  if (b.act === "info") {
    return j({
      title: ch.title, minutes: ch.minutes, n: qs.length, joinOpen, total: st.total, done: st.done, now,
      me: me ? { endsAt: me.started + ch.minutes * 60000, done: chDone(ch, me, now) } : null,
    });
  }

  if (b.act === "begin") {
    let row = me;
    if (!row) {
      if (!joinOpen) return j({ err: "closed" }, 403);
      await env.DB.prepare("INSERT OR IGNORE INTO ch_players (ch_id, uid, name, started, finished, answers) VALUES (?, ?, ?, ?, 0, '[]')")
        .bind(id, user.id, trunc(user.name, 40), now).run();
      row = { started: now, finished: 0, answers: "[]" };
    }
    if (chDone(ch, row, now)) return j({ state: "done", now });
    let ans = [];
    try { ans = JSON.parse(row.answers || "[]"); } catch {}
    return j({
      now, endsAt: row.started + ch.minutes * 60000, answers: ans,
      questions: qs.map((q) => ({ q: q.q, o: q.o, m: q.m, img: q.img, sub: q.sub })),
    });
  }

  if (b.act === "save" || b.act === "finish") {
    if (!me) return j({ err: "bad" }, 400);
    if (chDone(ch, me, now)) return j({ state: "done" });
    const ans = JSON.stringify(cleanAns(b.answers));
    if (b.act === "finish") {
      await env.DB.prepare("UPDATE ch_players SET answers = ?, finished = ? WHERE ch_id = ? AND uid = ?").bind(ans, now, id, user.id).run();
    } else {
      await env.DB.prepare("UPDATE ch_players SET answers = ? WHERE ch_id = ? AND uid = ?").bind(ans, id, user.id).run();
    }
    return j({ ok: 1 });
  }

  if (b.act === "result") {
    const myDone = !!me && chDone(ch, me, now);
    if (!myDone && !st.final) return j({ final: false, total: st.total, done: st.done });
    const board = chBoard(ch, qs, players);
    const idx = board.findIndex((x) => Number(x.uid) === user.id);
    const mine = idx >= 0 ? board[idx] : null;
    return j({
      final: st.final, done: st.done, nq: qs.length, total: st.total,
      board: st.final ? board.slice(0, 50).map((x) => ({ name: x.name, score: x.score, ms: x.ms, me: Number(x.uid) === user.id })) : [],
      myRank: st.final ? idx + 1 : 0,
      my: mine ? { score: mine.score, ms: mine.ms } : null,
      review: mine ? qs.map((q, i) => ({ q: q.q, o: q.o, a: q.a, mine: mine.ans[i] || [], ex: q.ex, img: q.img })) : null,
    });
  }
  return j({ err: "bad" }, 400);
}

// ================== /gs : جلسة امتحان جماعية متزامنة ==================
let gsReady = false;
async function gsInit(env) {
  if (gsReady) return;
  await env.DB.batch([
    env.DB.prepare(
      `CREATE TABLE IF NOT EXISTS group_sessions (
        id TEXT PRIMARY KEY,
        owner INTEGER NOT NULL,
        owner_name TEXT NOT NULL,
        title TEXT NOT NULL,
        subject TEXT DEFAULT '',
        exam_year TEXT DEFAULT '',
        wilaya TEXT DEFAULT '',
        minutes INTEGER DEFAULT 30,
        nq INTEGER NOT NULL,
        status TEXT DEFAULT 'waiting',
        started_at INTEGER DEFAULT 0,
        ended_at INTEGER DEFAULT 0,
        created INTEGER NOT NULL
      )`
    ),
    env.DB.prepare(
      `CREATE TABLE IF NOT EXISTS gs_players (
        gs_id TEXT NOT NULL,
        uid INTEGER NOT NULL,
        name TEXT NOT NULL,
        photo TEXT DEFAULT '',
        joined_at INTEGER NOT NULL,
        last_seen INTEGER NOT NULL,
        finished INTEGER DEFAULT 0,
        answers TEXT DEFAULT '[]',
        PRIMARY KEY (gs_id, uid)
      )`
    ),
  ]);
  await env.DB.prepare("ALTER TABLE gs_players ADD COLUMN photo TEXT DEFAULT ''").run().catch(() => {});
  gsReady = true;
}

async function gsPhoto(env, uid, fallback) {
  const k = `upho:${uid}`;
  const hit = await env.CASES.get(k).catch(() => "");
  if (hit) return hit;
  const ph = await userPhoto(env, uid, fallback);
  if (ph) await env.CASES.put(k, ph, { expirationTtl: 86400 }).catch(() => {});
  return ph || "";
}

const gsGet = (env, id) => env.DB.prepare("SELECT * FROM group_sessions WHERE id = ?").bind(id).first();
async function gsPlayers(env, id) {
  const r = await env.DB.prepare("SELECT uid, name, photo, joined_at, last_seen, finished, answers FROM gs_players WHERE gs_id = ? ORDER BY joined_at ASC").bind(id).all();
  return r.results || [];
}
async function gsQs(env, id) {
  const r = await env.CASES.get(`gsq:${id}`);
  return r ? JSON.parse(r) : null;
}

async function gsMaybeEnd(env, gs, players, now) {
  if (gs.status !== "running") return gs;
  const endLimit = gs.started_at + gs.minutes * 60000;
  const allDone = players.length > 0 && players.every((p) => !!p.finished);
  if (now > endLimit + CH_GRACE || allDone) {
    const endedAt = allDone ? now : endLimit;
    await env.DB.prepare("UPDATE group_sessions SET status = 'ended', ended_at = ? WHERE id = ? AND status = 'running'")
      .bind(endedAt, gs.id).run();
    return { ...gs, status: "ended", ended_at: endedAt };
  }
  return gs;
}

function gsBoard(gs, qs, players) {
  const fallbackEnd = gs.ended_at || (gs.started_at + gs.minutes * 60000);
  return players
    .map((p) => {
      let ans = [];
      try { ans = JSON.parse(p.answers || "[]"); } catch {}
      const end = p.finished || fallbackEnd;
      return {
        uid: Number(p.uid),
        name: p.name,
        photo: p.photo || "",
        score: chScore(qs, ans),
        ms: Math.max(end - gs.started_at, 0),
        ans,
      };
    })
    .sort((a, b) => b.score - a.score || a.ms - b.ms);
}

async function gsApi(req, env) {
  const j = (o, s = 200) =>
    new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json", "cache-control": "no-store" } });
  let b;
  try { b = await req.json(); } catch { return j({ err: "bad" }, 400); }
  await gsInit(env);
  const now = Date.now();
  const id = String(b.id || "").toLowerCase().replace(/[^a-z0-9_-]/g, "");

  if (b.act === "preview") {
    const gs = await gsGet(env, id);
    if (!gs) return j({ err: "notfound" }, 404);
    return j({ title: gs.title, owner_name: gs.owner_name, nq: gs.nq, minutes: gs.minutes, status: gs.status });
  }

  const user = await authUser(env, req, b, true);
  if (!user || user.id < 0) {
    if (id && b.act === "info") {
      const gs = await gsGet(env, id);
      if (!gs) return j({ err: "notfound" }, 404);
      return j({ err: "tg_auth", preview: { title: gs.title, owner_name: gs.owner_name, nq: gs.nq, minutes: gs.minutes, status: gs.status } }, 401);
    }
    return j({ err: "tg_auth" }, 401);
  }

  if (b.act === "create") {
    const rawIds = Array.isArray(b.qids) ? b.qids.map((x) => String(x || "").trim()).filter((x) => /^[\w-]{1,64}$/.test(x)) : [];
    const qids = [...new Set(rawIds)].slice(0, 150);
    if (!qids.length) return j({ err: "bad" }, 400);
    const mins = Math.min(Math.max(parseInt(b.minutes, 10) || 30, 5), 180);
    const title = trunc(String(b.title || "").trim() || "جلسة امتحان", 100);
    const subject = trunc(String(b.subject || "").trim(), 60);
    const examYear = trunc(String(b.exam_year || "").trim(), 20);
    const wilaya = trunc(String(b.wilaya || "").trim(), 40);

    const rows = [];
    for (let i = 0; i < qids.length; i += 50) {
      const chunk = qids.slice(i, i + 50);
      const r = await sb(env, `all_questions?select=*&id=in.(${chunk.join(",")})`);
      if (Array.isArray(r)) rows.push(...r);
    }
    const byId = new Map(rows.map((r) => [String(r.id), r]));
    const qs = qids
      .map((qid) => byId.get(qid))
      .filter(Boolean)
      .map((q) => {
        const all = qbOptions(q);
        const opts = all.slice(0, 10);
        const ans = qbAnswers(q, all.length).filter((x) => x < opts.length);
        return {
          id: q.id,
          q: String(q.question_text || "").trim(),
          o: opts,
          a: ans,
          m: ans.length > 1 || Number(q.max_selections) > 1,
          img: q.image_url || "",
          ex: String(q.explanation || "").trim(),
          sub: [q.subject, q.chapter, q.year].filter(Boolean).join(" • "),
        };
      })
      .filter((q) => q.q && q.o.length > 0);
    if (!qs.length) return j({ err: "bad" }, 400);

    const gid = crypto.randomUUID().replace(/-/g, "").slice(0, 10);
    const photo = await gsPhoto(env, user.id, b.photo);
    await env.CASES.put(`gsq:${gid}`, JSON.stringify(qs), { expirationTtl: 60 * 60 * 24 * 7 });
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO group_sessions (id, owner, owner_name, title, subject, exam_year, wilaya, minutes, nq, status, started_at, ended_at, created) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'waiting', 0, 0, ?)"
      ).bind(gid, user.id, trunc(user.name, 40), title, subject, examYear, wilaya, mins, qs.length, now),
      env.DB.prepare(
        "INSERT INTO gs_players (gs_id, uid, name, photo, joined_at, last_seen, finished, answers) VALUES (?, ?, ?, ?, ?, ?, 0, '[]')"
      ).bind(gid, user.id, trunc(user.name, 40), photo, now, now),
    ]);
    return j({ id: gid, url: `/?gs=${gid}`, nq: qs.length });
  }

  if (b.act === "my_sessions") {
    const r = await env.DB.prepare(
      `SELECT DISTINCT g.* FROM group_sessions g
       LEFT JOIN gs_players p ON p.gs_id = g.id AND p.uid = ?
       WHERE g.owner = ? OR p.uid = ?
       ORDER BY g.created DESC LIMIT 20`
    ).bind(user.id, user.id, user.id).all();
    const list = [];
    for (let gs of (r.results || [])) {
      const players = await gsPlayers(env, gs.id);
      gs = await gsMaybeEnd(env, gs, players, now);
      let myRank = 0, myScore = null;
      if (gs.status === "ended") {
        const qs = await gsQs(env, gs.id);
        if (qs) {
          const board = gsBoard(gs, qs, players);
          const idx = board.findIndex((x) => x.uid === user.id);
          if (idx >= 0) { myRank = idx + 1; myScore = board[idx].score; }
        }
      }
      list.push({
        id: gs.id,
        title: gs.title,
        subject: gs.subject,
        exam_year: gs.exam_year,
        minutes: gs.minutes,
        nq: gs.nq,
        status: gs.status,
        total: players.length,
        isOwner: Number(gs.owner) === user.id,
        myRank,
        myScore,
        created: gs.created,
      });
    }
    return j({ sessions: list });
  }

  let gs = await gsGet(env, id);
  if (!gs) return j({ err: "notfound" }, 404);
  const qs = await gsQs(env, id);
  if (!qs) return j({ err: "expired" }, 410);

  let players = await gsPlayers(env, id);
  gs = await gsMaybeEnd(env, gs, players, now);
  const isOwner = Number(gs.owner) === user.id;
  const me = players.find((p) => Number(p.uid) === user.id) || null;

  if (b.act === "info") {
    const photo = await gsPhoto(env, user.id, b.photo);
    if (gs.status === "waiting" || (gs.status === "running" && !me)) {
      await env.DB.prepare(
        `INSERT INTO gs_players (gs_id, uid, name, photo, joined_at, last_seen, finished, answers)
         VALUES (?, ?, ?, ?, ?, ?, 0, '[]')
         ON CONFLICT(gs_id, uid) DO UPDATE SET last_seen = excluded.last_seen, name = excluded.name, photo = CASE WHEN excluded.photo != '' THEN excluded.photo ELSE gs_players.photo END`
      ).bind(id, user.id, trunc(user.name, 40), photo, now, now).run();
      players = await gsPlayers(env, id);
    } else if (me) {
      await env.DB.prepare("UPDATE gs_players SET last_seen = ?, photo = CASE WHEN ? != '' THEN ? ELSE photo END WHERE gs_id = ? AND uid = ?")
        .bind(now, photo, photo, id, user.id).run();
    }
    const activePlayers = gs.status === "waiting"
      ? players.filter((p) => now - Number(p.last_seen) < 20000 || Number(p.uid) === user.id)
      : players;
    const meFresh = players.find((p) => Number(p.uid) === user.id) || null;
    const ownerP = players.find((p) => Number(p.uid) === Number(gs.owner));
    return j({
      id: gs.id,
      title: gs.title,
      subject: gs.subject,
      examYear: gs.exam_year,
      wilaya: gs.wilaya,
      ownerName: gs.owner_name,
      ownerPhoto: ownerP ? ownerP.photo || "" : "",
      isOwner,
      minutes: gs.minutes,
      nq: qs.length,
      status: gs.status,
      startedAt: gs.started_at,
      now,
      connectedCount: activePlayers.length,
      players: activePlayers.map((p) => ({ name: p.name, photo: p.photo || "", isOwner: Number(p.uid) === Number(gs.owner) })),
      me: meFresh ? { finished: !!meFresh.finished } : null,
    });
  }

  if (b.act === "set_time") {
    if (!isOwner) return j({ err: "forbidden" }, 403);
    if (gs.status !== "waiting") return j({ err: "started" }, 400);
    const mins = Math.min(Math.max(parseInt(b.minutes, 10) || 30, 5), 180);
    await env.DB.prepare("UPDATE group_sessions SET minutes = ? WHERE id = ?").bind(mins, id).run();
    return j({ ok: 1, minutes: mins });
  }

  if (b.act === "start") {
    if (!isOwner) return j({ err: "forbidden" }, 403);
    if (gs.status !== "waiting") return j({ ok: 1, startedAt: gs.started_at });
    await env.DB.prepare("UPDATE group_sessions SET status = 'running', started_at = ? WHERE id = ?").bind(now, id).run();
    return j({ ok: 1, startedAt: now });
  }

  if (b.act === "begin") {
    if (gs.status === "ended") return j({ state: "ended" });
    if (gs.status !== "running") return j({ err: "waiting" }, 400);
    let row = me;
    if (!row) {
      await env.DB.prepare(
        "INSERT OR IGNORE INTO gs_players (gs_id, uid, name, joined_at, last_seen, finished, answers) VALUES (?, ?, ?, ?, ?, 0, '[]')"
      ).bind(id, user.id, trunc(user.name, 40), now, now).run();
      row = { finished: 0, answers: "[]" };
    }
    if (row.finished) return j({ state: "done", now });
    let ans = [];
    try { ans = JSON.parse(row.answers || "[]"); } catch {}
    return j({
      now,
      endsAt: gs.started_at + gs.minutes * 60000,
      answers: ans,
      isOwner,
      questions: qs.map((q) => ({ q: q.q, o: q.o, m: q.m, img: q.img, sub: q.sub })),
    });
  }

  const cleanAns = (a) =>
    (Array.isArray(a) ? a.slice(0, qs.length) : []).map((x) =>
      Array.isArray(x) ? [...new Set(x.map(Number).filter((n) => Number.isInteger(n) && n >= 0 && n < 10))].slice(0, 10) : []
    );

  if (b.act === "save" || b.act === "finish") {
    if (!me) return j({ err: "bad" }, 400);
    if (gs.status === "ended" || me.finished) return j({ ok: 1, final: gs.status === "ended" });
    const ans = JSON.stringify(cleanAns(b.answers));
    if (b.act === "finish") {
      await env.DB.prepare("UPDATE gs_players SET answers = ?, finished = ?, last_seen = ? WHERE gs_id = ? AND uid = ?")
        .bind(ans, now, now, id, user.id).run();
      players = await gsPlayers(env, id);
      gs = await gsMaybeEnd(env, gs, players, now);
      return j({ ok: 1, final: gs.status === "ended" });
    }
    await env.DB.prepare("UPDATE gs_players SET answers = ?, last_seen = ? WHERE gs_id = ? AND uid = ?")
      .bind(ans, now, id, user.id).run();
    return j({ ok: 1 });
  }

  if (b.act === "end") {
    if (!isOwner) return j({ err: "forbidden" }, 403);
    if (gs.status !== "ended") {
      await env.DB.prepare("UPDATE group_sessions SET status = 'ended', ended_at = ? WHERE id = ?").bind(now, id).run();
    }
    return j({ ok: 1 });
  }

  if (b.act === "result") {
    if (gs.status !== "ended") {
      const done = players.filter((p) => !!p.finished).length;
      return j({
        final: false,
        done,
        total: players.length,
        endsAt: gs.started_at + gs.minutes * 60000,
        isOwner,
      });
    }
    const board = gsBoard(gs, qs, players);
    const idx = board.findIndex((x) => x.uid === user.id);
    const mine = idx >= 0 ? board[idx] : null;
    return j({
      final: true,
      title: gs.title,
      subject: gs.subject,
      examYear: gs.exam_year,
      wilaya: gs.wilaya,
      minutes: gs.minutes,
      nq: qs.length,
      total: players.length,
      board: board.slice(0, 100).map((x) => ({ name: x.name, photo: x.photo || "", score: x.score, ms: x.ms, me: x.uid === user.id })),
      myRank: idx >= 0 ? idx + 1 : 0,
      my: mine ? { score: mine.score, ms: mine.ms } : null,
      review: mine ? qs.map((q, i) => ({ q: q.q, o: q.o, a: q.a, mine: mine.ans[i] || [], ex: q.ex, img: q.img })) : null,
    });
  }

  return j({ err: "bad" }, 400);
}

// ---------- الدخول من البوت ----------
async function chEntry(env, msg, id) {
  const chatId = msg.chat.id;
  const uid = msg.from?.id;
  await chInit(env);
  const ch = await chGet(env, id);
  if (!ch) return void (await tg(env, "sendMessage", { chat_id: chatId, text: "❌ هذا التحدي غير موجود أو انتهت صلاحيته." }));
  const joined = await env.DB.prepare("SELECT 1 FROM ch_players WHERE ch_id = ? AND uid = ?").bind(id, uid).first();
  if ((!ch.join_open || ch.ended) && !joined) {
    return void (await tg(env, "sendMessage", { chat_id: chatId, text: "🔒 توقف استقبال المشاركين في هذا التحدي." }));
  }
  if (msg.chat.type !== "private") {
    return void (await tg(env, "sendMessage", {
      chat_id: chatId,
      text: `🏆 ${ch.title}\nافتح البوت في المحادثة الخاصة للمشاركة:\n${await botUrl(env)}?start=ch_${id}`,
    }));
  }
  const st = await chStatus(env, ch);
  await tg(env, "sendMessage", {
    chat_id: chatId,
    text:
      `🏆 تحدي: ${ch.title}\n\n⏱ المدة: ${ch.minutes} دقيقة\n❓ الأسئلة: ${ch.nq}\n👥 المشاركون: ${st.total}\n\n` +
      (joined ? "اضغط للمتابعة أو لعرض النتائج 👇" : "عدّادك يبدأ عندما تضغط «ابدأ» داخل الصفحة 👇"),
    reply_markup: { inline_keyboard: [[{ text: "🚀 ادخل التحدي", web_app: { url: `${env.ORIGIN}/ch/${id}` } }]] },
  });
}

// ---------- لوحة تحكم صاحب التحدي ----------
async function chPanel(env, id) {
  const ch = await chGet(env, id);
  if (!ch) return null;
  const st = await chStatus(env, ch);
  const link = `${await botUrl(env)}?start=ch_${id}`;
  const open = !!ch.join_open && !ch.ended;
  const text =
    `🏆 تحدي: ${ch.title}\n⏱ ${ch.minutes} دقيقة | ❓ ${ch.nq} سؤال\n\n` +
    `👥 المشاركون: ${st.total}\n✅ أنهوا: ${st.done}\n` +
    `📡 الاستقبال: ${open ? "مفتوح 🟢" : "متوقف 🔴"}\n` +
    `🏁 الحالة: ${st.final ? "انتهى، النتائج معلنة" : "جارٍ"}\n\n` +
    `🔗 ${link}\n\nأرسل الرابط لمن تريد ليدخلوا التحدي من البوت.\n🕒 ${new Date().toISOString().slice(11, 19)} UTC`;
  const kb = {
    inline_keyboard: [
      [{ text: "🔄 تحديث", callback_data: `cm:${id}:st` }],
      ...(ch.ended ? [] : [[{ text: open ? "🛑 إيقاف استقبال المشاركين" : "▶️ إعادة فتح الاستقبال", callback_data: `cm:${id}:jn` }]]),
      ...(ch.ended ? [] : [[{ text: "🏁 إنهاء الآن وإعلان النتائج", callback_data: `cm:${id}:en` }]]),
      ...(st.final ? [[{ text: "📊 أرسل لوحة المتصدرين هنا", callback_data: `cm:${id}:rs` }]] : []),
      [{ text: "📤 مشاركة الرابط", url: `https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent("تحدّني في هذا الامتحان 🏆")}` }],
    ],
  };
  return { text, kb };
}

async function chManage(env, cb) {
  const [, id, act = ""] = String(cb.data).split(":");
  const ack = (text, alert = false) =>
    tg(env, "answerCallbackQuery", { callback_query_id: cb.id, ...(text ? { text, show_alert: alert } : {}) });
  await chInit(env);
  const ch = await chGet(env, id);
  if (!ch) return void (await ack("التحدي غير موجود", true));
  if (!isOwnerId(cb.from.id) && cb.from.id !== Number(ch.owner)) return void (await ack("🔒 لصاحب التحدي فقط", true));

  if (act === "jn" && !ch.ended) await env.DB.prepare("UPDATE challenges SET join_open = 1 - join_open WHERE id = ?").bind(id).run();
  if (act === "en") await env.DB.prepare("UPDATE challenges SET ended = 1, join_open = 0 WHERE id = ?").bind(id).run();

  if (act === "rs") {
    const fresh = await chGet(env, id);
    const st = await chStatus(env, fresh);
    if (!st.final) return void (await ack("النتائج لم تُعلن بعد", true));
    await ack();
    const qs = await chQs(env, id);
    const board = chBoard(fresh, qs || [], await chPlayers(env, id));
    const medals = ["🥇", "🥈", "🥉"];
    const lines = board.slice(0, 30).map((x, i) => `${medals[i] || `${i + 1}.`} ${x.name} — ${x.score}/${fresh.nq} — ${chMs(x.ms)}`);
    return void (await tg(env, "sendMessage", {
      chat_id: cb.message.chat.id,
      text: `🏆 نتائج التحدي: ${fresh.title}\n\n${lines.join("\n") || "لا يوجد مشاركون"}`,
    }));
  }

  await ack(act === "st" ? "🔄" : "✅");
  const p = await chPanel(env, id);
  if (p) {
    await tg(env, "editMessageText", {
      chat_id: cb.message.chat.id, message_id: cb.message.message_id,
      text: p.text, reply_markup: p.kb, disable_web_page_preview: true,
    });
  }
}

// ---------- معالج إنشاء التحدي (قوائم) ----------
const CH_TITLES = {
  faculty: "🏫 اختر الكلية",
  year: "📅 اختر السنة الدراسية",
  subject: "📘 اختر المادة",
  lesson: "📖 اختر الدروس (اضغط للتحديد / الإلغاء)",
  wilaya: "🌍 اختر الولاية",
  time: "⏱ اختر مدة الحل",
};

const chSave = (env, sid, s) => env.CASES.put(`chs:${sid}`, JSON.stringify(s), { expirationTtl: CH_TTL });
async function chLoadS(env, sid) {
  const r = await env.CASES.get(`chs:${sid}`);
  return r ? JSON.parse(r) : null;
}

// يجلب كل الصفوف بالتقسيم إلى صفحات (حد Supabase 1000 صف للطلب)
async function sbAll(env, path, max = 5000) {
  const out = [];
  for (let o = 0; o < max; o += 1000) {
    const r = await sb(env, `${path}&limit=1000&offset=${o}`);
    out.push(...r);
    if (r.length < 1000) break;
  }
  return out;
}
const chIn = (arr) => encodeURIComponent(`(${arr.map((x) => `"${x}"`).join(",")})`);
const wilOf = (x) => String(x ?? "").replace(/^ولاية\s+/, "").trim();

async function chItems(env, s) {
  if (s.step === "time") return CH_MINS.map((m) => ({ label: `⏱ ${m} دقيقة`, val: m }));

  if (s.step === "wilaya") {
    const rows = await sbAll(env, `all_questions?select=state&lesson_id=in.${chIn(Object.keys(s.sel))}&order=id.asc`);
    const m = new Map();
    for (const r of rows) {
      const w = wilOf(r.state);
      if (w) m.set(w, (m.get(w) || 0) + 1);
    }
    const list = [...m].sort((a, b) => a[0].localeCompare(b[0], "ar"));
    return [
      { label: `🌍 كل الولايات (${rows.length})`, val: null, all: true },
      ...list.map(([v, n]) => ({ label: `${v} (${n})`, val: v })),
    ];
  }

  const it = await qbItems(env, s);
  if (s.step !== "lesson") return it;
  const ls = it.filter((x) => !x.all);
  if (!ls.length) return [];
  const rows = await sbAll(env, `all_questions?select=lesson_id&lesson_id=in.${chIn(ls.map((x) => x.val.id))}&order=id.asc`);
  const cnt = {};
  for (const r of rows) cnt[r.lesson_id] = (cnt[r.lesson_id] || 0) + 1;
  return ls
    .filter((x) => cnt[x.val.id])
    .map((x) => ({ label: `${x.label} (${cnt[x.val.id]})`, val: { ...x.val, n: cnt[x.val.id] } }));
}

function chView(sid, s) {
  const pages = Math.max(1, Math.ceil(s.items.length / QB_PER));
  const pg = Math.min(Math.max(s.page || 0, 0), pages - 1);
  const rows = s.items.slice(pg * QB_PER, pg * QB_PER + QB_PER).map((it, i) => {
    const on = s.step === "lesson" && s.sel[it.val?.id];
    return [{ text: trunc((on ? "✅ " : "") + it.label, 60), callback_data: `ch:${sid}:i${pg * QB_PER + i}` }];
  });
  if (pages > 1) {
    const nav = [];
    if (pg > 0) nav.push({ text: "◀️", callback_data: `ch:${sid}:g${pg - 1}` });
    nav.push({ text: `${pg + 1}/${pages}`, callback_data: `ch:${sid}:g${pg}` });
    if (pg < pages - 1) nav.push({ text: "▶️", callback_data: `ch:${sid}:g${pg + 1}` });
    rows.push(nav);
  }
  const n = Object.keys(s.sel).length;
  const total = Object.keys(s.sel).reduce((a, id) => a + (s.cnt?.[id] || 0), 0);
  if (s.step === "lesson") {
    rows.push([
      { text: "☑️ كل دروس المادة", callback_data: `ch:${sid}:all` },
      { text: "➕ مادة أخرى", callback_data: `ch:${sid}:more` },
    ]);
    rows.push([{ text: `✔️ متابعة (${n} درس • ${total} سؤال)`, callback_data: `ch:${sid}:go` }]);
  }
  if (s.step !== "faculty") rows.push([{ text: "⬅️ رجوع", callback_data: `ch:${sid}:b` }]);
  const path = [s.fac?.name, s.dept?.name, s.subj?.name, s.wil].filter(Boolean).join(" › ");
  const picked = n ? `\n\n✅ المحدد (${n} درس • ${total} سؤال): ${trunc(Object.values(s.sel).join(" • "), 400)}` : "";
  return {
    text: `🏆 تحدي جديد\n${CH_TITLES[s.step]}${path ? `\n${path}` : ""}${s.items.length ? "" : "\n\n😕 لا يوجد شيء هنا"}${picked}`,
    reply_markup: { inline_keyboard: rows },
  };
}

async function doChallenge(env, msg, args, reply) {
  if (!msg.from?.id) return;
  if (!(await isGroupAdmin(env, msg.chat, msg.from.id))) return void (await reply("🔒 إنشاء التحدي للمشرفين فقط في المجموعات."));
  try {
    const sid = qbNewSid();
    const s = { uid: msg.from.id, step: "faculty", items: [], page: 0, sel: {}, cnt: {}, wil: null };
    s.items = await chItems(env, s);
    await chSave(env, sid, s);
    const v = chView(sid, s);
    await tg(env, "sendMessage", {
      chat_id: msg.chat.id, text: v.text, reply_markup: v.reply_markup,
      reply_parameters: { message_id: msg.message_id },
    });
  } catch (e) {
    await reply(`❌ خطأ: ${trunc(e.message, 250)}`);
  }
}

async function chCallback(env, cb) {
  const [, sid, act = ""] = String(cb.data).split(":");
  const chatId = cb.message.chat.id;
  const msgId = cb.message.message_id;
  const ack = (text, alert = false) =>
    tg(env, "answerCallbackQuery", { callback_query_id: cb.id, ...(text ? { text, show_alert: alert } : {}) });
  const s = await chLoadS(env, sid);
  if (!s) return void (await ack("انتهت الجلسة، اكتب /challenge من جديد", true));
  if (cb.from.id !== s.uid) return void (await ack("🔒 هذه جلسة صاحب التحدي", true));
  s.cnt ||= {};

  const render = async () => {
    const v = chView(sid, s);
    await tg(env, "editMessageText", { chat_id: chatId, message_id: msgId, text: v.text, reply_markup: v.reply_markup });
  };
  const move = async (step) => {
    s.step = step; s.page = 0; s.items = await chItems(env, s);
    if (step === "wilaya") {
      s.skipWil = s.items.filter((x) => !x.all).length < 1;
      if (s.skipWil) {
        s.wil = null; s.step = "time"; s.items = await chItems(env, s);
      }
    }
    await chSave(env, sid, s); await render();
  };

  try {
    if (/^g\d+$/.test(act)) {
      await ack(); s.page = Number(act.slice(1)) || 0;
      return void (await render()); // رقم الصفحة داخل الزر، لا حاجة للحفظ
    }
    if (act === "b") {
      if (s.step === "wilaya" || s.step === "time") s.wil = null;
      const prev = { lesson: "subject", subject: "year", year: "faculty", wilaya: "lesson", time: s.skipWil ? "lesson" : "wilaya" }[s.step];
      await ack(); return prev ? void (await move(prev)) : undefined;
    }
    if (act === "more") { await ack(); return void (await move("subject")); }
    if (act === "all") {
      await ack("☑️");
      for (const it of s.items) { s.sel[it.val.id] = it.val.name; s.cnt[it.val.id] = it.val.n; }
      await chSave(env, sid, s); return void (await render());
    }
    if (act === "go") {
      if (!Object.keys(s.sel).length) return void (await ack("اختر درساً واحداً على الأقل", true));
      await ack(); return void (await move("wilaya"));
    }
    if (act[0] === "i") {
      const it = s.items[Number(act.slice(1))];
      if (!it) return void (await ack("انتهت القائمة، اكتب /challenge من جديد", true));
      if (s.step === "lesson") {
        await ack();
        if (s.sel[it.val.id]) { delete s.sel[it.val.id]; delete s.cnt[it.val.id]; }
        else { s.sel[it.val.id] = it.val.name; s.cnt[it.val.id] = it.val.n; }
        await chSave(env, sid, s); return void (await render());
      }
      if (s.step === "faculty") { await ack(); s.fac = it.val; return void (await move("year")); }
      if (s.step === "year") { await ack(); s.dept = it.val; return void (await move("subject")); }
      if (s.step === "subject") { await ack(); s.subj = it.val; return void (await move("lesson")); }
      if (s.step === "wilaya") { await ack(); s.wil = it.all ? null : it.val; return void (await move("time")); }
      if (s.step === "time") {
        await ack("⏳ جاري إنشاء التحدي...");
        s.mins = it.val;
        const ok = await chCreate(env, chatId, s);
        if (ok) {
          await env.CASES.delete(`chs:${sid}`).catch(() => {});
          await tg(env, "editMessageText", { chat_id: chatId, message_id: msgId, text: "✅ تم إنشاء التحدي، لوحة التحكم في الرسالة التالية 👇" });
        }
        return;
      }
    }
    await ack();
  } catch (e) {
    await tg(env, "sendMessage", { chat_id: chatId, text: `❌ خطأ: ${trunc(e.message, 250)}` }).catch(() => {});
  }
}

async function chCreate(env, chatId, s) {
  await chInit(env);
  const limit = LIMITS.challenge;
  const day = new Date().toISOString().slice(0, 10);
  const qk = `lim:${s.uid}:challenge:${day}`;
  const free = isOwnerId(s.uid) || limit == null || (await subUntil(env, s.uid));
  const used = free ? 0 : parseInt((await env.CASES.get(qk).catch(() => null)) || "0", 10) || 0;
  if (!free && used >= limit) {
    await tg(env, "sendMessage", {
      chat_id: chatId,
      text: `🚫 وصلت حدك اليومي في إنشاء التحديات (${limit}/${limit}). يتجدد غداً، أو اشترك بـ ${SUB_PRICE} دج بلا حدود.`,
      reply_markup: { inline_keyboard: [[{ text: `💳 اشترك (${SUB_PRICE} دج)`, callback_data: "pay:go" }]] },
    });
    return false;
  }

  const lids = Object.keys(s.sel);
  const rows = await sbAll(
    env,
    `all_questions?select=id,question_text,options,answer_indices,max_selections,image_url,explanation,subject,chapter,state&lesson_id=in.${chIn(lids)}&order=id.asc`,
    2000
  );
  const qs = [];
  for (const q of shuffle(rows)) {
    if (s.wil && wilOf(q.state) !== s.wil) continue;
    const all = qbOptions(q);
    const opts = all.slice(0, 10);
    const ans = qbAnswers(q, all.length).filter((x) => x < opts.length);
    const text = String(q.question_text || "").trim();
    if (opts.length < 2 || !ans.length || (!text && !q.image_url)) continue;
    qs.push({
      id: String(q.id), q: text, o: opts, a: ans,
      m: ans.length > 1 || Number(q.max_selections) > 1 ? 1 : 0,
      img: q.image_url || "", ex: String(q.explanation || "").trim(),
      sub: [q.subject, q.chapter].filter(Boolean).join(" • "),
    });
  }
  if (!qs.length) {
    await tg(env, "sendMessage", { chat_id: chatId, text: "😕 لم أجد أسئلة صالحة (بخيارات وإجابات) في هذه الدروس." });
    return false;
  }

  const id = (Math.random().toString(36) + "000000").slice(2, 8);
  const title = trunc(
    Object.values(s.sel).slice(0, 3).join(" + ") + (lids.length > 3 ? ` +${lids.length - 3}` : "") + (s.wil ? ` • ${s.wil}` : ""),
    80
  );
  await env.CASES.put(`chq:${id}`, JSON.stringify(qs), { expirationTtl: 60 * 60 * 24 * 30 });
  await env.DB.prepare("INSERT INTO challenges (id, owner, title, minutes, nq, join_open, ended, created) VALUES (?, ?, ?, ?, ?, 1, 0, ?)")
    .bind(id, s.uid, title, s.mins, qs.length, Date.now()).run();
  if (!free) await env.CASES.put(qk, String(used + 1), { expirationTtl: 60 * 60 * 26 }).catch(() => {});

  const p = await chPanel(env, id);
  await tg(env, "sendMessage", { chat_id: chatId, text: p.text, reply_markup: p.kb, disable_web_page_preview: true });
  return true;
}


// ================== /merge : اكتب الأمر ← أرسل الملفات ← اضغط ابدأ ==================
const MERGE_MAX_FILES = 6;
const MERGE_CHARS = 24000;
const mgKey = (chatId, uid) => `mg:${chatId}:${uid}`;
const mgFilePrefix = (chatId, uid, sid) => `mgf:${chatId}:${uid}:${sid}:`;
const MG_KB = {
  inline_keyboard: [
    [{ text: "✅ ابدأ المقارنة", callback_data: "mg:go" }],
    [{ text: "❌ إلغاء", callback_data: "mg:x" }],
  ],
};

let mgReady = false;
async function mgInit(env) {
  if (mgReady) return;
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS mg_files (chat_id INTEGER, uid INTEGER, msg_id INTEGER, file TEXT, created INTEGER, PRIMARY KEY (chat_id, uid, msg_id))"
  ).run();
  mgReady = true;
}

async function mergeClear(env, chatId, uid) {
  try {
    await mgInit(env);
    await env.DB.prepare("DELETE FROM mg_files WHERE chat_id = ? AND uid = ?").bind(chatId, uid).run();
  } catch {}
  await env.CASES.delete(mgKey(chatId, uid)).catch(() => {});
}

// /merge : يبدأ جلسة جمع الملفات
async function doMerge(env, msg, args, reply) {
  const uid = msg.from?.id;
  if (!uid) return;
  if (/^(clear|cancel|reset|مسح|إلغاء|الغاء)$/i.test(args.trim())) {
    await mergeClear(env, msg.chat.id, uid);
    return void (await reply("🧹 أُلغيت جلسة المقارنة."));
  }
  await mergeClear(env, msg.chat.id, uid); // جلسة جديدة نظيفة
  const r = await tg(env, "sendMessage", {
    chat_id: msg.chat.id,
    text:
      `🧩 وضع المقارنة جاهز.\n\n` +
      `📎 أرسل الآن الملفات (من 2 إلى ${MERGE_MAX_FILES})، وسأضع 👍 على كل ملف أستلمه.\n` +
      `ثم اضغط «ابدأ المقارنة».\n\n` +
      `ℹ️ كل ملف = مرض أو درس أو دواء تريد التفريق بينها.`,
    reply_markup: MG_KB,
    reply_parameters: { message_id: msg.message_id },
  });
  await env.CASES.put(
    mgKey(msg.chat.id, uid),
    JSON.stringify({ args, panel: r?.result?.message_id || 0, sid: qbNewSid() }),
    { expirationTtl: 3600 }
  );
}

// تُستدعى لكل ملف/صورة؛ ترجع true إن حُفظ ضمن جلسة /merge
async function mergeCapture(env, msg) {
  const uid = msg.from?.id;
  if (!uid) return false;
  const sraw = await env.CASES.get(mgKey(msg.chat.id, uid));
  if (!sraw) return false;
  let sess;
  try { sess = JSON.parse(sraw); } catch { return false; }
  const f = fileOf(msg);
  if (!f) return false;
  const reply = (text) =>
    tg(env, "sendMessage", { chat_id: msg.chat.id, text, reply_parameters: { message_id: msg.message_id } });

  const pr = fileProblem(f);
  if (pr) {
    await reply(pr);
    return true;
  }
  await mgInit(env);
  const cnt = await env.DB.prepare("SELECT COUNT(*) AS n FROM mg_files WHERE chat_id = ? AND uid = ?")
    .bind(msg.chat.id, uid).first();
  if ((cnt?.n || 0) >= MERGE_MAX_FILES) {
    await reply(`⚠️ الحد الأقصى ${MERGE_MAX_FILES} ملفات. اضغط «ابدأ المقارنة».`);
    return true;
  }
  // كل ملف في مفتاح مستقل حتى لا تضيع ملفات أُرسلت دفعة واحدة
  const slim = {
    file_id: f.file_id,
    file_unique_id: f.file_unique_id,
    name: trunc(f.name, 60),
    mime: f.mime,
    size: f.size,
    kind: f.kind,
  };
  await env.DB.prepare("INSERT OR REPLACE INTO mg_files (chat_id, uid, msg_id, file, created) VALUES (?, ?, ?, ?, ?)")
    .bind(msg.chat.id, uid, msg.message_id, JSON.stringify(slim), Date.now()).run();
  await tg(env, "setMessageReaction", {
    chat_id: msg.chat.id,
    message_id: msg.message_id,
    reaction: [{ type: "emoji", emoji: "👍" }],
  }).catch(() => {});
  return true;
}

function mergePrompt(docs, lang) {
  const body = docs.map((d, i) => `[DOC ${i + 1}: ${d.name}]\n${d.text}`).join("\n\n=====\n\n");
  return `You are an expert medical teacher. A student sends ${docs.length} documents (each one is a different disease, lesson, drug or topic) that he mixes up. Build ONE comparison that lets him memorize them WITHOUT confusing them.
${langRule(lang)}

RULES:
- Discover YOURSELF the 6 to 12 axes that best compare these documents (e.g. definition, cause, mechanism, signs, diagnosis, treatment, complications for diseases; mechanism, indication, side effects, contraindications for drugs; anatomy, physiology, or any other axes that fit the content). Axes must be useful for telling the documents apart.
- "cells": exactly ${docs.length} strings in the order of the documents, max 180 characters each, using only facts from that document. If an axis is absent from a document, write "-". Never invent doses, numbers or facts.
- "key": the ONE short sentence that tells the documents apart on this axis (max 140 chars). Always fill it, it is the memory anchor of the row.
- "mnemonic": a short memorable trick (story, acronym or rhyme) that links the main differences (max 400 chars).
- "traps": 4 to 6 multiple-choice questions that deliberately exploit the confusion: the correct answer belongs to one document, and the wrong options are the answers of the OTHER documents or close variants. Exactly 4 options, "correct" = index 0 to 3, question max 250 chars, option max 90 chars, explanation max 180 chars. Standalone questions (never mention "the document").
- No Markdown, no double quotes inside texts.

Reply ONLY with JSON:
{"title":"...","axes":[{"name":"...","cells":["..."],"key":"..."}],"mnemonic":"...","traps":[{"question":"...","options":["...","...","...","..."],"correct":0,"explanation":"..."}]}

DOCUMENTS:
${body}`;
}

function mergeHtml(title, names, axes, mnemonic, rtl, o) {
  const T = THEMES[o.theme];
  const L = rtl
    ? { axis: "المحور", key: "🔑 الفاصل", mn: "🧠 حيلة الحفظ", sub: "جدول المقارنة والحفظ", docs: "ملفات" }
    : { axis: "Axe", key: "🔑 Différence clé", mn: "🧠 Astuce de mémorisation", sub: "Tableau comparatif", docs: "documents" };
  const n = names.length;
  const dirOf = (s) =>
    (String(s).match(/[\u0600-\u06ff]/g) || []).length > (String(s).match(/[A-Za-zÀ-ÿ]/g) || []).length ? "rtl" : "ltr";
  const cell = (s) => `<span dir="${dirOf(s)}">${escHtml(s)}</span>`;
  const col = (i) => T.acc[i % T.acc.length];

  const axisW = 11, keyW = 19;
  const docW = ((100 - axisW - keyW) / n).toFixed(2);
  const colgroup =
    `<colgroup><col style="width:${axisW}%">` +
    names.map(() => `<col style="width:${docW}%">`).join("") +
    `<col style="width:${keyW}%"></colgroup>`;

  const head =
    `<th class="h0">${L.axis}</th>` +
    names.map((nm, i) => `<th style="background:${col(i)}">${escHtml(nm)}</th>`).join("") +
    `<th class="hk">${L.key}</th>`;

  const body = axes
    .map(
      (a) =>
        `<tr><td class="t">${cell(a.name)}</td>` +
        a.cells.map((c, i) => `<td style="background:${col(i)}14">${cell(c)}</td>`).join("") +
        `<td class="k">${a.key ? cell(a.key) : "—"}</td></tr>`
    )
    .join("");

  const mn = mnemonic
    ? `<tr class="mn"><td colspan="${n + 2}"><div class="mnh">${L.mn}</div><div class="mnb">${cell(mnemonic)}</div></td></tr>`
    : "";

  return `<!doctype html><html dir="${rtl ? "rtl" : "ltr"}" lang="${rtl ? "ar" : "fr"}"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box}
body{margin:0;background:#fff;color:#111827;font-family:'Cairo','Inter','Noto Sans Arabic','Segoe UI',Arial,sans-serif;font-size:14.5px;line-height:1.7;font-weight:600}
.hero{background:${T.hero};color:${T.heroInk};border-radius:14px;padding:18px 26px;margin-bottom:14px}
.hero h1{margin:0;font-size:26px;font-weight:800;line-height:1.35}
.hero span{font-size:13px;opacity:.9}
table{width:100%;border-collapse:separate;border-spacing:0;table-layout:fixed;border:1px solid #cfd8dc;border-radius:10px;overflow:hidden}
thead{display:table-header-group}
thead th{color:#fff;padding:12px;font-size:16.5px;font-weight:800;text-align:start}
thead th.h0{background:${T.hero}}
thead th.hk{background:#b45309}
tr{page-break-inside:avoid}
tbody td{padding:10px 12px;border-bottom:1px solid #d5dde3;border-inline-end:1px solid #e3e9ed;vertical-align:top;word-wrap:break-word}
td.t{font-weight:800;font-size:15.5px;color:${T.hero};background:#f1f5f7;border-inline-end:3px solid ${T.hero}}
td.k{background:#fff4dc;color:#7a3e00;font-weight:800;border-inline-start:3px solid #f0a63a}
tr.mn td{background:${T.hero};color:${T.heroInk};padding:16px 20px;border:none}
.mnh{font-size:16px;font-weight:800;margin-bottom:6px}
.mnb{font-size:15.5px;font-weight:600;line-height:1.8}
</style></head><body>
<div class="hero"><h1>${escHtml(title)}</h1><span>${L.sub} • ${n} ${L.docs}</span></div>
<table>${colgroup}<thead><tr>${head}</tr></thead><tbody>${body}${mn}</tbody></table>
</body></html>`;
}

// أزرار الجلسة: mg:go (ابدأ) و mg:x (إلغاء)
async function mergeCallback(env, cb) {
  const chatId = cb.message.chat.id;
  const uid = cb.from.id;
  const act = String(cb.data).split(":")[1];
  const ack = (text, alert = false) =>
    tg(env, "answerCallbackQuery", { callback_query_id: cb.id, ...(text ? { text, show_alert: alert } : {}) });

  const raw = await env.CASES.get(mgKey(chatId, uid));
  if (!raw) return void (await ack("لا توجد جلسة مقارنة لك. اكتب /merge", true));
  const s = JSON.parse(raw);

  if (act === "x") {
    await mergeClear(env, chatId, uid);
    await ack("أُلغيت");
    return void (await tg(env, "editMessageText", {
      chat_id: chatId, message_id: cb.message.message_id, text: "🛑 أُلغيت جلسة المقارنة.",
    }).catch(() => {}));
  }
  if (act !== "go") return void (await ack());

  await mgInit(env);
  const rows = await env.DB.prepare("SELECT file FROM mg_files WHERE chat_id = ? AND uid = ? ORDER BY msg_id")
    .bind(chatId, uid).all();
  const files = (rows.results || [])
    .map((x) => { try { return JSON.parse(x.file); } catch { return null; } })
    .filter((f) => f?.file_id);
  if (files.length < 2) return void (await ack(`📎 أرسل ملفين على الأقل أولاً (وصلني ${files.length})`, true));

  // الحصة تُخصم هنا فقط
  const fake = { chat: cb.message.chat, from: cb.from, message_id: cb.message.message_id };
  const reply0 = (text) => tg(env, "sendMessage", { chat_id: chatId, text });
  if (!(await quotaGate(env, fake, "/mergego", "", reply0))) return void (await ack());

  await ack("⏳ جاري المقارنة...");
  await tg(env, "editMessageReplyMarkup", {
    chat_id: chatId, message_id: cb.message.message_id, reply_markup: { inline_keyboard: [] },
  }).catch(() => {});

  await mergeRun(env, chatId, uid, files, s.args || "", cb.message.message_id);
}

async function mergeRun(env, chatId, uid, files, args, replyTo) {
  const reply = (text) =>
    tg(env, "sendMessage", { chat_id: chatId, text, reply_parameters: { message_id: replyTo } });
  const lang = /\bfr\b|français|فرنسي/i.test(args) ? "fr" : AR_FLAG.test(args) ? "ar" : "auto";
  const o = schemaOpts(args);
  if (o.theme === "night" || o.theme === "graphite") o.theme = "ocean";

  const wait = await reply(`🧩 جاري قراءة ${files.length} ملفات ومقارنتها (قد يستغرق دقيقة)...`);
  const waitId = wait?.result?.message_id;
  try {
    const per = Math.floor(MERGE_CHARS / files.length);
    const docs = [];
    for (const f of files.filter(Boolean)) {
      const t = await getPdfFull(env, f);
      docs.push({
        name: trunc(f.name?.replace(/\.[a-z0-9]+$/i, "") || `Doc ${docs.length + 1}`, 40),
        text: spreadSample(t, per),
      });
    }

    let j = null;
    for (let a = 0; a < 2 && !j; a++) {
      const out = await askGroq(env, SYSTEM, mergePrompt(docs, lang), 6500, true, 55000, {
        temperature: 0.3,
        effort: "low",
      });
      const p = parseJson(out);
      if (Array.isArray(p?.axes) && p.axes.length) j = p;
    }
    if (!j) throw new Error("فشل بناء المقارنة، أعد المحاولة");

    const n = docs.length;
    const axes = j.axes
      .map((a) => ({
        name: String(a.name || "").trim(),
        cells: Array.from({ length: n }, (_, i) => String(a.cells?.[i] ?? "-").trim() || "-"),
        key: String(a.key || "").trim(),
      }))
      .filter((a) => a.name)
      .slice(0, 14);
    const title = String(j.title || docs.map((d) => d.name).join(" vs ")).trim();
    const rtl = lang === "ar" || isArabicText(JSON.stringify(axes));

    const pdf = await Promise.race([
      tablePdf(env, mergeHtml(title, docs.map((d) => d.name), axes, String(j.mnemonic || "").trim(), rtl, o)),
      new Promise((_, rej) => setTimeout(() => rej(new Error("انتهت مهلة إنشاء الـ PDF، أعد المحاولة")), 30000)),
    ]);

    if (waitId) await tg(env, "deleteMessage", { chat_id: chatId, message_id: waitId }).catch(() => {});
    await sendPdf(env, chatId, pdf, `${slugOf(title)}-merge.pdf`, `🧩 مقارنة ${n} ملفات: ${axes.length} محاور`, replyTo);



    const traps = Array.isArray(j.traps) ? j.traps : [];
    let sent = 0;
    for (const q of traps.slice(0, 6)) {
      const opts = asArr(q?.options);
      const c = Number(q?.correct);
      if (opts.length !== 4 || !Number.isInteger(c) || c < 0 || c > 3 || !q.question) continue;
      const idx = shuffle([0, 1, 2, 3]);
      const pr = await tg(env, "sendPoll", {
        chat_id: chatId,
        question: trunc(`🪤 [${sent + 1}] ${q.question}`, 300),
        options: idx.map((i) => trunc(opts[i], 100)),
        type: "quiz",
        correct_option_id: idx.indexOf(c),
        explanation: trunc(q.explanation || "", 200),
        is_anonymous: false,
        reply_parameters: { message_id: replyTo },
      });
      if (pr?.ok) {
        await pollRegister(env, pr.result.poll.id, chatId, idx.indexOf(c));
        sent++;
      }
      await new Promise((r) => setTimeout(r, 300));
    }
    await mergeClear(env, chatId, uid); // نجاح: تنتهي الجلسة
  } catch (e) {
    const err = `❌ خطأ: ${trunc(e.message, 300)}\nالجلسة ما زالت مفتوحة، أعد كتابة /merge وأرسل الملفات من جديد.`;
    if (waitId) await tg(env, "editMessageText", { chat_id: chatId, message_id: waitId, text: err }).catch(() => {});
    else await reply(err);
  }
}


// ================== /bigcase : حالة سريرية ضخمة + أسئلة متتابعة عليها ==================
const BC_TTL = 60 * 60 * 24 * 3;

function bcPrompt(n, diff, text) {
  const L = docLang(text);
  return `You are a senior medical-school examiner. From the DOCUMENT below, write ONE HUGE, well-organized clinical case (cas clinique), then ${n} multiple-choice questions on this SAME case, in the order of the case.

LANGUAGE (mandatory): the DOCUMENT is written in ${L}. Write the case, section headings, questions, options and explanations in ${L} ONLY. Never translate.

DIFFICULTY: ${CC_DIFF[diff]}

SCOPE: stay strictly inside the DOCUMENT. Every fact tested must come from it, and the order of the questions must follow the order of the lesson (definition/diagnosis, mechanism, investigations, treatment, complications, special terrain, prognosis/prevention, as the DOCUMENT covers them). Never add facts, doses or thresholds that are not in it.

PLAN (do it in this order):
1. Choose the ${n} facts to test, each from a DIFFERENT part of the DOCUMENT.
2. For each fact, decide the raw clinical DATA a student needs to reach the answer using the lesson (a symptom, an exam finding, a lab value with unit, an imaging description, a history item, a terrain, an evolution detail).
3. Write the case so that it CONTAINS all those data, then write the questions.

THE CASE ("case"): 1800 to 3200 characters, plain text, organized in sections. Each section heading is on its own line, in CAPITALS, in ${L}, followed by a short paragraph (no bullets, no Markdown). Use these sections when relevant:
MOTIF ET CONTEXTE / HISTOIRE DE LA MALADIE / ANTÉCÉDENTS ET TERRAIN / EXAMEN CLINIQUE / BILAN BIOLOGIQUE / IMAGERIE ET EXAMENS / PRISE EN CHARGE INITIALE / ÉVOLUTION / ÉVÉNEMENT NOUVEAU
(translate the headings into ${L} if the DOCUMENT is not French). Values must be realistic, coherent and with units everywhere.
"dx": the main diagnosis (3 to 8 words).

NO LEAKAGE (critical):
- The case gives RAW DATA ONLY, never conclusions. Write "SpO2 86 % en air ambiant", never "hypoxémie sévère"; write the description of an image, never its name or interpretation.
- NEVER write in the case the diagnosis, its synonyms, the name of a mechanism, a classification/stage, or the exam/treatment/complication that is the correct answer of any question.
- A student must NOT be able to find any correct option written in the case. It must be deduced by applying the lesson to the patient's data.
- A question must never contain, nor hint at, the answer of another question.

LINK BETWEEN CASE AND QUESTIONS:
- Every question refers to a specific element of THIS patient (age, finding, value, terrain, evolution) and is impossible to answer without reading the case.
- "clue": copy VERBATIM from the case ONE sentence (6 to 30 words) that contains the key data needed to answer this question. Exact wording, same language.
- Every sentence of the case must be useful: used by a question or needed to reach the diagnosis. No filler.
- The case must never contradict a correct option or an explanation.

QUESTION RULES:
- Each correct answer must be explicitly stated in the DOCUMENT. Copy a short VERBATIM excerpt (8 to 40 words, same language) into "evidence".
- Exactly 5 options, exactly 1 correct, the 4 others definitely wrong because of one precise detail; each wrong option is the right answer for a neighbouring disease, stage or situation of the same chapter. Similar length; the correct option must not systematically be the longest.
- If the DOCUMENT gives a list, never use one item as correct while other items of that list appear as wrong options.
- No "all of the above", "none of the above", "A and B". Never mention "the text", "the document", "the course".
- No superlatives (most common, main) unless the DOCUMENT states that ranking.
- question: max 260 characters. Each option: max 90 characters. explanation: max 180 characters, states the rule from the lesson.

SELF-CHECK before answering: (1) is each clue a sentence copied from the case? (2) does any sentence of the case state a correct option or the diagnosis? If so, rewrite the case. (3) is each answer in the DOCUMENT?

Reply ONLY with JSON:
{"case":"...","dx":"...","questions":[{"fact":"3 to 8 words","question":"...","options":["...","...","...","...","..."],"correct":0,"clue":"verbatim sentence from the case","evidence":"verbatim excerpt from the document","explanation":"..."}]}
("correct" is the index 0 to 4.)

DOCUMENT:
${text}`;
}


// يتأكد أن لكل سؤال دليلاً حقيقياً في الحالة، وأن الجواب غير مكشوف فيها
function bcCheck(caseText, q) {
  const cn = norm(caseText);
  const set = new Set(cn.split(" "));
  const clue = norm(q.clue);
  const toks = clue.split(" ").filter((t) => t.length > 2);
  if (toks.length < 3) return false;
  const hit = toks.filter((t) => set.has(t)).length;
  if (hit / toks.length < 0.85) return false;              // الدليل ليس من الحالة

  const ans = norm(q.options[q.correct]);
  if (ans.length >= 10 && cn.includes(ans)) return false;  // الجواب مكتوب في الحالة
  if (ans.length >= 6 && norm(q.question).includes(ans)) return false; // السؤال يكشف جوابه
  return true;
}

async function bcSend(env, chatId, id, s, i) {
  const q = s.qs[i];
  const last = i >= s.qs.length - 1;
  const pr = await tg(env, "sendPoll", {
    chat_id: chatId,
    question: trunc(`🧩 [${i + 1}/${s.qs.length}] ${q.question}`, 300),
    options: q.options.map((o) => trunc(o, 100)),
    type: "quiz",
    correct_option_id: q.correct,
    explanation: trunc(q.explanation || "", 200),
    is_anonymous: false,
    ...(s.caseMsg ? { reply_parameters: { message_id: s.caseMsg } } : {}),
    ...(last ? {} : { reply_markup: { inline_keyboard: [[{ text: "➡️ السؤال التالي", callback_data: `bc:${id}:${i + 1}` }]] } }),
  });
  if (pr?.ok) await pollRegister(env, pr.result.poll.id, chatId, q.correct);
  if (last) {
    await tg(env, "sendMessage", { chat_id: chatId, text: `🏁 انتهت الحالة (${s.qs.length} سؤال). اكتب /bigcase على درس آخر غداً.` });
  }
  return !!pr?.ok;
}

async function doBigCase(env, msg, args, reply) {
  const chatId = msg.chat.id;
  const rt = msg.reply_to_message;
  const f = fileOf(rt);
  if (!f && !(rt?.text || rt?.caption)) {
    return void (await reply("↩️ رد على ملف الدرس (أو نصه) ثم اكتب:\n/bigcase ← حالة سريرية ضخمة + أسئلة متتابعة عليها\n/bigcase hard ← بمستوى صعب"));
  }
  if (f) {
    const pr = fileProblem(f);
    if (pr) return void (await reply(pr));
  }

  const diff = parseDiff(args.toLowerCase());
  const wait = await reply("🏥 جاري كتابة الحالة الضخمة (قد يستغرق دقيقة)...");
  const waitId = wait.result?.message_id;

  try {
    const full = await getSource(env, rt);
    if (!full) throw new Error("لا يوجد نص");
    const text = spreadSample(full, 12000);
    const effort = diff === "easy" ? "low" : "medium";
    const callLLM = (prompt, o = {}) =>
      askGroq(env, SYSTEM, prompt, 4500, !!o.json, 35000, { temperature: o.temperature ?? 0.2, effort: o.effort ?? effort });

    let caseText = "";
    let qs = [];
    for (let a = 0; a < 2 && qs.length < 4; a++) {
      let j = null;
      try {
        const raw = await askGroq(env, SYSTEM, bcPrompt(12, diff, text), 9000, true, 55000, { temperature: 0.5, effort });
        j = safeJSON(raw);
      } catch {
        continue;
      }
      const c = String(j?.case || "").trim();
      if (c.length < 800) continue;
      const dxName = String(j?.dx || "").trim();
      if (dxName.length > 3 && norm(c).includes(norm(dxName))) continue; // التشخيص مكشوف: أعد التوليد
      const good = sanitizeQuestions(j?.questions, text, []).filter((q) => bcCheck(c, q));
      const ok = await verifyQuestions(callLLM, good, `CLINICAL CASE:\n${c}\n\nDOCUMENT:\n${text}`);
      if (ok.length > qs.length) {
        qs = ok;
        caseText = c;
      }
    }
    if (qs.length < 3 || !caseText) throw new Error("لم أستطع توليد حالة جيدة من هذا الملف، أعد المحاولة");
    qs = qs.slice(0, 10).map(shuffleOptions);

    if (waitId) await tg(env, "deleteMessage", { chat_id: chatId, message_id: waitId }).catch(() => {});

    const parts = splitMessage(`🏥 Cas clinique complexe\n\n${caseText}\n\n🔎 اقرأ المعطيات جيداً: كل سؤال مبني على بيانات هذه الحالة وعلى الدرس.`);
    let caseMsg = 0;
    for (let i = 0; i < parts.length; i++) {
      const r = await tg(env, "sendMessage", {
        chat_id: chatId,
        text: parts[i],
        ...(i === 0 ? { reply_parameters: { message_id: msg.message_id } } : {}),
      });
      if (i === 0) caseMsg = r?.result?.message_id || 0;
    }

    const id = Date.now().toString(36) + Math.floor(Math.random() * 1000).toString(36);
    const s = { qs, next: 1, caseMsg };
    await env.CASES.put(`bc:${id}`, JSON.stringify(s), { expirationTtl: BC_TTL });
    await bcSend(env, chatId, id, s, 0);
  } catch (e) {
    const err = `❌ خطأ: ${trunc(e.message, 300)}`;
    if (waitId) await tg(env, "editMessageText", { chat_id: chatId, message_id: waitId, text: err }).catch(() => {});
    else await reply(err);
  }
}

async function bcCallback(env, cb) {
  const [, id, n] = String(cb.data).split(":");
  const chatId = cb.message.chat.id;
  const ack = (text, alert = false) =>
    tg(env, "answerCallbackQuery", { callback_query_id: cb.id, ...(text ? { text, show_alert: alert } : {}) });

  const raw = await env.CASES.get(`bc:${id}`);
  if (!raw) return void (await ack("انتهت صلاحية الحالة", true));
  const s = JSON.parse(raw);
  const i = Number(n);
  if (!Number.isInteger(i) || i !== s.next || i >= s.qs.length) {
    return void (await ack("هذا السؤال أُرسل بالفعل"));
  }
  await ack();
  s.next = i + 1;
  await env.CASES.put(`bc:${id}`, JSON.stringify(s), { expirationTtl: BC_TTL });
  await tg(env, "editMessageReplyMarkup", {
    chat_id: chatId, message_id: cb.message.message_id, reply_markup: { inline_keyboard: [] },
  }).catch(() => {});
  await bcSend(env, chatId, id, s, i);
}


// ================== /pdf : تحويل النص إلى PDF بدون AI ==================
const PDF_TTL = 60 * 60;
const pdfKey = (chatId, uid) => `pdfs:${chatId}:${uid}`;
let pdfReady = false;

async function pdfInit(env) {
  if (pdfReady) return;
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS pdf_parts (chat_id INTEGER, uid INTEGER, msg_id INTEGER, text TEXT, PRIMARY KEY (chat_id, uid, msg_id))"
  ).run();
  pdfReady = true;
}

async function pdfClear(env, chatId, uid) {
  await pdfInit(env);
  await env.DB.prepare("DELETE FROM pdf_parts WHERE chat_id = ? AND uid = ?").bind(chatId, uid).run();
  await env.CASES.delete(pdfKey(chatId, uid)).catch(() => {});
}

// يقرأ النص من txt/md/docx فقط (بدون أي رؤية أو AI)
async function pdfFileText(env, f) {
  if (f.kind !== "text" && f.kind !== "docx") throw new Error("المدعوم: نص عادي أو ملف txt / md / docx");
  if (f.size > MAX_PDF_BYTES) throw new Error("الملف أكبر من 20MB");
  const buf = await tgDownload(env, f);
  if (f.kind === "text") return new TextDecoder("utf-8").decode(buf);
  const doc = unzipSel(buf, /^word\/document\.xml$/)["word/document.xml"];
  return doc ? docxXml(strFromU8(doc)) : "";
}

// تنظيم الشكل فقط دون تغيير الكلام
function pdfFormat(text) {
  return String(text)
    .replace(/\r/g, "")
    .split("\n")
    .map((line) => {
      const t = line.trim();
      if (!t || t.startsWith("#") || t.startsWith("|")) return t;
      if (/^[•▪◦●■➢➤✓]\s*/.test(t)) return t.replace(/^[•▪◦●■➢➤✓]\s*/, "- ");
      if (/^[-*]\s+/.test(t)) return t;
      if (/^[IVX]+\s*[.\-)–]\s*\S/.test(t) && t.length <= 90) return `## ${t}`;
      if (/[:：]$/.test(t) && t.length <= 70) return `### ${t}`;
      return t;
    })
    .join("\n");
}

async function pdfBuildSend(env, chatId, text, title, replyTo) {
  let body = String(text).trim();
  if (!body) throw new Error("لا يوجد نص");
  if (body.length > PDF_STORE_CHARS) throw new Error(`النص طويل جداً (الحد ${PDF_STORE_CHARS} حرف)`);

  const m = body.match(/^#\s+(.+)\n?/);
  if (!title && m) {
    title = m[1].trim();
    body = body.slice(m[0].length);
  }
if (!title) {
  const first = body.split("\n").find((l) => l.trim());
  title = first ? trunc(first.replace(/^#+\s*/, "").trim(), 80) : (isArabicText(body) ? "مستند" : "Document");
}
const rtlDoc = isArabicText(body);
const html = coursHtml(title, coursMd(pdfFormat(body)), new Date().toISOString().slice(0, 10), rtlDoc ? "rtl" : "ltr");
  const pdf = await Promise.race([
    coursPdf(env, html),
    new Promise((_, rej) => setTimeout(() => rej(new Error("انتهت مهلة إنشاء الـ PDF")), 30000)),
  ]);
  const name = slugOf(title).replace(/^-+|-+$/g, "") || "document";
  await sendPdf(env, chatId, pdf, `${name}.pdf`, `📄 ${trunc(title, 200)}`, replyTo);
}

// /pdf : رداً على نص/ملف = تحويل مباشر، وإلا يبدأ وضع الجمع
async function doPdf(env, msg, args, reply) {
  const chatId = msg.chat.id;
  const uid = msg.from?.id;
  if (!uid) return;

  if (/^(cancel|stop|إلغاء|الغاء)$/i.test(args.trim())) {
    await pdfClear(env, chatId, uid);
    return void (await reply("🛑 أُلغي وضع الجمع."));
  }

  const title = trunc(args.trim(), 100);
  const rt = msg.reply_to_message;
  const f = fileOf(rt);
  const rtText = rt?.text || rt?.caption || "";

  if (f || rtText) {
    try {
      const text = f ? await pdfFileText(env, f) : rtText;
      const base = f?.name?.replace(/\.[a-z0-9]+$/i, "") || "";
      await pdfBuildSend(env, chatId, text, title || base, msg.message_id);
    } catch (e) {
      await reply(`❌ خطأ: ${trunc(e.message, 300)}`);
    }
    return;
  }

  await pdfClear(env, chatId, uid);
  await env.CASES.put(pdfKey(chatId, uid), JSON.stringify({ title }), { expirationTtl: PDF_TTL });
  await reply(
    "📄 وضع الجمع مفعّل.\nأرسل النصوص (أو ملفات txt / docx)، وسأضع 👍 على كل رسالة أستلمها.\n" +
      "عند الانتهاء اكتب /done\nللإلغاء: /pdf cancel\n\n" +
      "💡 التنسيق: # للعنوان، ## لعنوان فرعي، - للنقاط، **نص** للعريض."
  );
}

// ترجع true إن حُفظت الرسالة ضمن جلسة /pdf
async function pdfCapture(env, msg) {
  const uid = msg.from?.id;
  if (!uid || !(await env.CASES.get(pdfKey(msg.chat.id, uid)))) return false;

  let text = msg.text || "";
  if (msg.document) {
    try {
      text = await pdfFileText(env, fileOf(msg));
    } catch (e) {
      await tg(env, "sendMessage", {
        chat_id: msg.chat.id,
        text: `⚠️ ${trunc(e.message, 200)}`,
        reply_parameters: { message_id: msg.message_id },
      });
      return true;
    }
  }
  if (!text.trim()) return false;

  await pdfInit(env);
  await env.DB.prepare("INSERT OR REPLACE INTO pdf_parts (chat_id, uid, msg_id, text) VALUES (?, ?, ?, ?)")
    .bind(msg.chat.id, uid, msg.message_id, text.slice(0, PDF_STORE_CHARS))
    .run();
  await tg(env, "setMessageReaction", {
    chat_id: msg.chat.id,
    message_id: msg.message_id,
    reaction: [{ type: "emoji", emoji: "👍" }],
  }).catch(() => {});
  return true;
}

async function doPdfDone(env, msg, reply) {
  const chatId = msg.chat.id;
  const uid = msg.from.id;
  const sess = JSON.parse((await env.CASES.get(pdfKey(chatId, uid))) || "{}");
  await pdfInit(env);
  const r = await env.DB.prepare("SELECT text FROM pdf_parts WHERE chat_id = ? AND uid = ? ORDER BY msg_id")
    .bind(chatId, uid)
    .all();
  const parts = (r.results || []).map((x) => x.text);
  if (!parts.length) return void (await reply("⚠️ لم يصلني أي نص بعد. أرسل النص ثم /done"));

  const wait = await reply("📄 جاري إنشاء الـ PDF...");
  const waitId = wait.result?.message_id;
  try {
    await pdfBuildSend(env, chatId, parts.join("\n"), sess.title, msg.message_id);
    await pdfClear(env, chatId, uid);
    if (waitId) await tg(env, "deleteMessage", { chat_id: chatId, message_id: waitId }).catch(() => {});
  } catch (e) {
    const err = `❌ خطأ: ${trunc(e.message, 300)}\nنصوصك محفوظة، اكتب /done للمحاولة من جديد.`;
    if (waitId) await tg(env, "editMessageText", { chat_id: chatId, message_id: waitId, text: err }).catch(() => {});
    else await reply(err);
  }
}


// ================== /mind : محرر خرائط ذهنية (Mini App) ==================
const MM_MAX_MAPS = 30;
const MM_MAX_NODES = 400;
const mmJson = (o, s = 200) =>
  new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json", "cache-control": "no-store" } });

// يتحقق من الحصة اليومية للذكاء الاصطناعي. consume=true يحتسب الاستعمال بعد النجاح
async function mmQuota(env, uid, consume) {
  const limit = LIMITS.mind;
  if (isOwnerId(uid) || limit == null || (await subUntil(env, uid))) return true;
  const k = `lim:${uid}:mind:${new Date().toISOString().slice(0, 10)}`;
  const used = parseInt((await env.CASES.get(k).catch(() => null)) || "0", 10) || 0;
  if (used >= limit) return false;
  if (consume) await env.CASES.put(k, String(used + 1), { expirationTtl: 60 * 60 * 26 }).catch(() => {});
  return true;
}

// ================== حفظ الخرائط في D1 (بدل KV) ==================
const MM_CHUNK = 400000; // حد الصف في D1 هو 2MB، لذلك نقسّم البيانات
let mmReady = false;
async function mmInit(env) {
  if (mmReady) return;
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS mm_maps (uid INTEGER, part INTEGER, data TEXT, PRIMARY KEY (uid, part))"
  ).run();
  mmReady = true;
}

async function mmRead(env, uid) {
  await mmInit(env);
  const r = await env.DB.prepare("SELECT data FROM mm_maps WHERE uid = ? ORDER BY part").bind(uid).all();
  if (r.results?.length) return r.results.map((x) => x.data).join("");
  return await env.CASES.get(`mm:${uid}`); // الخرائط القديمة المحفوظة في KV
}

async function mmWrite(env, uid, text) {
  await mmInit(env);
  const q = [env.DB.prepare("DELETE FROM mm_maps WHERE uid = ?").bind(uid)];
  for (let i = 0, part = 0; i < text.length; i += MM_CHUNK, part++) {
    q.push(
      env.DB.prepare("INSERT INTO mm_maps (uid, part, data) VALUES (?, ?, ?)")
        .bind(uid, part, text.slice(i, i + MM_CHUNK))
    );
  }
  await env.DB.batch(q); // عملية واحدة: إما تنجح كلها أو لا شيء
}

function mmClean(maps, max = MM_MAX_MAPS) {
  if (!Array.isArray(maps)) return [];
  const id = (v) => String(v ?? "").replace(/[^a-z0-9]/gi, "").slice(0, 12);
  const num = (v) => Math.max(-3000, Math.min(3000, Math.round(Number(v) || 0)));
  const scale = (v) => {
    const z = Number(v);
    if (!Number.isFinite(z) || z <= 0 || Math.abs(z - 1) < 0.01) return 0; // 0 = الافتراضي (لا يُحفظ)
    return Math.max(0.5, Math.min(3, Math.round(z * 100) / 100));
  };
  let imgs = 0; // حد إجمالي للصور في كل الخرائط (حماية حد التخزين)
  return maps.slice(0, max).map((m) => {
    const nodes = (Array.isArray(m?.nodes) ? m.nodes : [])
      .slice(0, MM_MAX_NODES)
      .map((n) => {
        const o = {
          id: id(n?.id), x: num(n?.x), y: num(n?.y),
          t: trunc(n?.t, 2000) || "عقدة",
          c: Math.max(0, Math.min(9, Math.round(Number(n?.c) || 0))),
          s: Math.max(0, Math.min(5, Math.round(Number(n?.s) || 0))),
          f: Math.max(0, Math.min(2, Math.round(Number(n?.f) || 0))),
        };
        const z = scale(n?.z);
        if (z) o.z = z; // حجم العقدة
        const ls = Math.round(Number(n?.ls)); // نمط القائمة: 1 نقاط، 2 أرقام، 3 شرطات
        if (ls >= 1 && ls <= 3) o.ls = ls;
        const al = Math.round(Number(n?.al)); // محاذاة النص: 1 بداية، 2 نهاية
        if (al >= 1 && al <= 2) o.al = al;
        const mw = Math.round(Number(n?.mw)); // عرض العقدة: 1 متوسط، 2 عريض
        if (mw >= 1 && mw <= 2) o.mw = mw;
        const im = typeof n?.im === "string" ? n.im : "";
        if (im && imgs < 60 && im.length <= 110000 && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(im)) {
          imgs++;
          o.im = im;
          o.iw = Math.max(20, Math.min(600, Math.round(Number(n?.iw) || 190)));
          o.ih = Math.max(20, Math.min(600, Math.round(Number(n?.ih) || 120)));
          const iz = scale(n?.iz);
          if (iz) o.iz = iz; // حجم الصورة
        }
        return o;
      })
      .filter((n) => n.id);
    const ok = new Set(nodes.map((n) => n.id));
    const edges = (Array.isArray(m?.edges) ? m.edges : [])
      .slice(0, MM_MAX_NODES * 3)
      .map((e) => {
        const o = { id: id(e?.id), a: id(e?.a), b: id(e?.b) };
        const st = Math.round(Number(e?.st));   // نمط الخط 1..3
        if (st >= 1 && st <= 3) o.st = st;
        const sh = Math.round(Number(e?.sh));   // شكل الرابط 1..2
        if (sh >= 1 && sh <= 2) o.sh = sh;
        const w = Math.round(Number(e?.w));     // السماكة 0..3 (1 هو الافتراضي)
        if (Number.isFinite(w) && w !== 1 && w >= 0 && w <= 3) o.w = w;
        if (e?.ar === 0 || e?.ar === false) o.ar = 0; // بدون سهم
        return o;
      })
      .filter((e) => e.id && ok.has(e.a) && ok.has(e.b) && e.a !== e.b);
    return { id: id(m?.id) || Math.random().toString(36).slice(2, 9), name: trunc(m?.name, 60) || "خريطة", nodes, edges };
  });
}

function mmTree(x, d = 0, cnt = { n: 0 }) {
  const t = trunc(String(x?.t ?? x?.title ?? "").replace(/\s+/g, " "), 80);
  if (!t) return null;
  cnt.n++;
  const kids = [];
  if (d < 3 && Array.isArray(x.children)) {
    for (const c of x.children.slice(0, 10)) {
      if (cnt.n >= 150) break;
      const k = mmTree(c, d + 1, cnt);
      if (k) kids.push(k);
    }
  }
  return { t, children: kids };
}

function mmPrompt(focus, text, lang) {
  return `Turn the DOCUMENT into a complete, well-organized MIND MAP (a tree) for revision.
${focus ? `STUDENT'S FOCUS (top priority: cover it in depth and drop unrelated parts): "${focus}"\n` : ""}${langRule(lang)}
Use ONLY the content of the document. Never invent numbers, doses, criteria or facts.
STRUCTURE:
- Root = the lesson/topic title (max 6 words).
- 5 to 9 main branches in a logical order following the lesson (definition, causes, mechanism, signs, investigations, diagnosis, treatment, complications...), only what the document covers.
- Each branch has 2 to 6 children; a child may have 1 to 4 leaves (max depth: root > branch > child > leaf).
- Every node is a SHORT telegraphic phrase (max 60 characters), never a full sentence. Keep the exact numbers and terms of the document.
- No Markdown, no double quotes inside texts.
Reply ONLY with JSON: {"title":"...","children":[{"t":"...","children":[{"t":"...","children":[{"t":"..."}]}]}]}

DOCUMENT:
${text}`;
}

function mmExpandPrompt(node, path, focus, text, lang) {
  return `Using ONLY the DOCUMENT, propose 3 to 6 sub-nodes to expand ONE node of a mind map.
MAP PATH (root to parent): ${path.join(" > ") || "(root)"}
NODE TO EXPAND: "${node}"
${focus ? `STUDENT'S REQUEST: "${focus}"\n` : ""}${langRule(lang)}
Each sub-node: a SHORT telegraphic phrase (max 60 characters), exact terms and numbers from the document, no overlap between them, never invent anything. If the document says nothing about this node, return an empty list.
Reply ONLY with JSON: {"items":["...","..."]}

DOCUMENT:
${text}`;
}

// مصدر الذكاء: النص الملصوق، وإلا الملف المخزّن من /mind
async function mmSource(env, uid, b, query) {
  let text = String(b.text || "").trim().slice(0, 60000);
  if (!text) {
    try {
      text = JSON.parse((await env.CASES.get(`mmsrc:${uid}`)) || "null")?.text || "";
    } catch {}
  }
  if (text.length < 50) return "";
  if (query) {
    const chunks = chunkText(text);
    const { idx } = pickChunks(chunks, tokensOf(query), 5);
    if (idx.length) return idx.map((i) => chunks[i]).join("\n---\n").slice(0, 10000);
  }
  return spreadSample(text, 12000);
}

async function mmApi(req, env) {
  let b;
  try {
    b = await req.json();
  } catch {
    return mmJson({ err: "bad" }, 400);
  }
  const user = await authUser(env, req, b);
  if (!user) return mmJson({ err: "auth" }, 401);
  const lang = b.lang === "ar" || b.lang === "fr" ? b.lang : "auto";

  if (b.act === "load") {
    let maps = [], src = null;
    // فشل القراءة يجب أن يوقف التحميل، حتى لا تُحفظ خريطة فارغة فوق القديمة
    try {
      maps = JSON.parse((await mmRead(env, user.id)) || "[]");
    } catch {
      return mmJson({ err: "load" }, 500);
    }
    try {
      const s = JSON.parse((await env.CASES.get(`mmsrc:${user.id}`)) || "null");
      if (s?.text) src = { name: s.name, len: s.text.length };
    } catch {}
    const sub = isOwnerId(user.id) || !!(await subUntil(env, user.id));
    return mmJson({ maps, src, sub });
  }

  if (b.act === "save") {
    const sub = isOwnerId(user.id) || !!(await subUntil(env, user.id));
    let old = 0;
    try { old = JSON.parse((await mmRead(env, user.id)) || "[]").length; } catch {}
    await mmWrite(env, user.id, JSON.stringify(mmClean(b.maps, sub ? MM_MAX_MAPS : Math.max(10, old))));
    return mmJson({ ok: 1 });
  }

  if (b.act === "gen") {
    const focus = trunc(b.focus, 300);
    const src = await mmSource(env, user.id, b, focus);
    if (!src) return mmJson({ err: "nosrc" }, 400);
    if (!(await mmQuota(env, user.id, false))) return mmJson({ err: "quota" }, 429);
    try {
      const out = await askGroq(env, SYSTEM, mmPrompt(focus, src, lang), 4500, true, 45000, { temperature: 0.3, effort: "low" });
      const tree = mmTree(parseJson(out));
      if (!tree || !tree.children.length) return mmJson({ err: "ai" }, 500);
      await mmQuota(env, user.id, true);
      return mmJson({ tree });
    } catch {
      return mmJson({ err: "ai" }, 500);
    }
  }

  if (b.act === "expand") {
    const node = trunc(b.node, 120);
    if (!node) return mmJson({ err: "bad" }, 400);
    const src = await mmSource(env, user.id, b, `${node} ${b.focus || ""}`);
    if (!src) return mmJson({ err: "nosrc" }, 400);
    if (!(await mmQuota(env, user.id, false))) return mmJson({ err: "quota" }, 429);
    try {
      const path = asArr(b.path).slice(-4).map((x) => trunc(x, 80));
      const out = await askGroq(env, SYSTEM, mmExpandPrompt(node, path, trunc(b.focus, 300), src, lang), 1200, true, 25000, { temperature: 0.3, effort: "low" });
      const items = asArr(parseJson(out)?.items).map((x) => trunc(x, 80)).slice(0, 8);
      if (!items.length) return mmJson({ err: "empty" }, 422);
      await mmQuota(env, user.id, true);
      return mmJson({ items });
    } catch {
      return mmJson({ err: "ai" }, 500);
    }
  }

  if (b.act === "export") {
    const title = trunc(b.name, 60) || "mindmap";
    const name = slugOf(title).replace(/^-+|-+$/g, "") || "mindmap";
    try {
      if (b.fmt === "json") {
        const m = mmClean([b.map])[0];
        await sendTextFile(env, user.id, JSON.stringify(m, null, 1), `${name}.json`, `🧠 ${title}`);
      } else {
        const m = String(b.png || "").match(/^data:image\/png;base64,([A-Za-z0-9+/=]+)$/);
        if (!m || m[1].length > 12000000) return mmJson({ err: "bad" }, 400);
        const bin = Uint8Array.from(atob(m[1]), (c) => c.charCodeAt(0));
        if (b.fmt === "pdf") {
          const pdf = await PDFDocument.create();
          const img = await pdf.embedPng(bin);
          const page = pdf.addPage([img.width, img.height]);
          page.drawImage(img, { x: 0, y: 0, width: img.width, height: img.height });
          await sendPdf(env, user.id, await pdf.save(), `${name}.pdf`, `🧠 ${title}`);
        } else {
          await sendMedia(env, "sendDocument", "document", user.id, new Blob([bin], { type: "image/png" }), `🧠 ${title}`);
        }
      }
      return mmJson({ ok: 1 });
    } catch {
      return mmJson({ err: "send" }, 500);
    }
  }
  return mmJson({ err: "bad" }, 400);
}

// استقبال ملف التصدير الجاهز من المحرر وتمريره إلى تلجرام دون أي معالجة
async function mmFile(req, env) {
  try {
    const user = await authUser(env, req, { initData: decodeURIComponent(req.headers.get("x-init-data") || "") });
    if (!user) return mmJson({ err: "auth" }, 401);
    const q = new URL(req.url).searchParams;
    const fmt = q.get("fmt");
    const type = { png: "image/png", pdf: "application/pdf", json: "application/json" }[fmt];
    if (!type) return mmJson({ err: "bad" }, 400);
    const bytes = await req.arrayBuffer();
    if (!bytes.byteLength || bytes.byteLength > 45e6) return mmJson({ err: "bad" }, 400);
    const title = trunc(q.get("name"), 60) || "mindmap";
    const name = slugOf(title).replace(/^-+|-+$/g, "") || "mindmap";
    const blob = new Blob([bytes], { type });
    for (let i = 0; ; i++) {
      const fd = new FormData();
      fd.append("chat_id", String(user.id));
      fd.append("document", blob, `${name}.${fmt}`);
      fd.append("caption", `🧠 ${title}`);
      const res = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendDocument`, { method: "POST", body: fd });
      const j = await res.json();
      if (j.ok) return mmJson({ ok: 1 });
      const wait = j.parameters?.retry_after;
      if (i < 2 && wait && wait <= 10) {
        await new Promise((r) => setTimeout(r, wait * 1000));
        continue;
      }
      return mmJson({ err: "send", msg: j.description }, 502);
    }
  } catch (e) {
    return mmJson({ err: "send", msg: trunc(e?.message || e, 150) }, 500);
  }
}

async function doMind(env, msg, args, reply) {
  if (msg.chat.type !== "private") {
    return void (await reply(`🧠 محرر الخرائط يعمل في المحادثة الخاصة:\n${await botUrl(env)}?start=mm`));
  }
  const rt = msg.reply_to_message;
  let note = "";
  if (rt && (fileOf(rt) || rt.text || rt.caption)) {
    try {
      const full = await getSource(env, rt);
      if (full) {
        const f = fileOf(rt);
        await env.CASES.put(
          `mmsrc:${msg.from.id}`,
          JSON.stringify({ name: trunc(f?.name || "نص", 60), text: full.slice(0, 60000) }),
          { expirationTtl: 60 * 60 * 24 * 3 }
        );
        note = `\n\n📎 المصدر جاهز للذكاء الاصطناعي: ${trunc(f?.name || "النص", 50)}`;
      }
    } catch (e) {
      note = `\n\n⚠️ تعذر قراءة الملف: ${trunc(e.message, 120)}`;
    }
  }
  await tg(env, "sendMessage", {
    chat_id: msg.chat.id,
    text:
      "🧠 محرر الخرائط الذهنية\n\n" +
      "• ارسم خريطتك بنفسك: عقد، روابط، ألوان، تفرع\n" +
      "• أو ولّدها بالذكاء من ملف وحدد ما يركز عليه\n" +
      "• صدّرها PNG أو PDF إلى المحادثة" +
      (note || "\n\n💡 للتوليد من ملف: رد على الملف بالأمر /mind"),
    reply_markup: { inline_keyboard: [[{ text: "🧠 افتح المحرر", web_app: { url: `${env.ORIGIN}/mind` } }]] },
    reply_parameters: { message_id: msg.message_id },
  });
}


// ================== /start و /help ==================
const START_TEXT =
  "👋 أهلاً! أنا بوت مساعد دراسة الطب.\n\n" +
  "📲 الأسهل: في المحادثة الخاصة معي أرسل أي ملف (PDF، Word، PowerPoint، Excel، نص) أو صورة، وستظهر لك أزرار تختار منها ما تريد مباشرة.\n" +
  "وفي المجموعات: رد على الملف بالأمر المطلوب.\n\n" +
  "📚 شرح وتلخيص (رداً على ملف/صورة/نص)\n" +
  "/explain short ← ملخص PDF\n" +
  "/explain long ← شرح مفصل PDF\n" +
  "أضف text ليصلك نصاً، وfr أو ar لفرض اللغة\n" +
  "/cours ← شرح كامل بالفرنسية والعربية في PDF (/cours text للنص)\n" +
  "/notes ← نقاط الدرس كاملاً سطراً سطراً في PDF (/notes text ← رسائل مباشرة)\n" +
  "/schema ← خريطة ذهنية (صورة + PDF)، أضف dark أو ar\n" +
  "/mind ← محرر خرائط ذهنية تفاعلي (Mini App): ارسم بيدك أو ولّدها بالذكاء من ملف\n" +
  "/table ← جدول ملخص احترافي للدرس كاملاً في PDF\n" +
  "/merge ← اكتبه ثم أرسل ملفين أو أكثر ثم اضغط «ابدأ»: جدول مقارنة + الفاصل + حيلة حفظ + أسئلة فخ\n" +
  "/sos ← خطة مراجعة طوارئ (/sos 90 ← 90 دقيقة)\n" +
  "/vs مرض1 vs مرض2 ← جدول فروق\n" +
  "/ask سؤالك ← اسأل الدرس\n\n" +
  "❓ اختبارات\n" +
  "/quiz ← سؤال متوسط، وكذلك easy أو hard، و/quiz hard 3 ← 3 أسئلة (الحد 5)\n" +
  "/quiz_cc ← حالة سريرية + أسئلة عنها (مثال: /quiz_cc 4 hard)\n" +
  "/qf 5 hard ركز على العلاج ← أسئلة بتوجيهك الخاص (الحد 10)\n" +
  "/session 10 ← 10 أسئلة تغطي الملف كله (الحد 20)\n" +
  "/qbank ← بنك الأسئلة (كلية ← سنة ← مادة ← درس)، و/qbank كلمة للبحث\n" +
  "/challenge ← تحدي امتحان جماعي برابط (Mini App) بوقت محدد وترتيب للمشاركين\n\n" +
  "🧑‍⚕️ تطبيق سريري\n" +
  "/patient ← مريض افتراضي تسأله، ثم /diag تشخيصك وخطتك للتقييم\n" +
  "/observation ← أسئلة سؤالاً سؤالاً ثم observation كاملة + PDF (مرة يومياً)\n" +
  "/ecos موضوع ← حالة ECOS بصورة محقَّق منها (أضف sans image لبدون صورة)\n" +
  "/thorax موضوع ← télé-thorax مع شرح (أضف ar للعربية)\n" +
  "/tlt ← رد على صورة télé-thorax: تجرّب تفسيرها حسب القالب ثم أقيّمك، أو النموذجية مباشرة\n" +
  "/ecg ← يجلب لك ECG حقيقياً (أو /ecg bbg لتشخيص محدد): تصفه كتابة أو صوتاً ثم أقيّمك وأعطيك النموذجية\n\n" +
  "🖼 دروس الصور\n" +
  "/addlesson اسم ← ابدأ رفع صور درس، ثم /done عند الانتهاء\n" +
  "/lessons ← استعراض الدروس، و/dellesson اسم ← حذف درس\n\n" +
  "🧰 أدوات أخرى\n" +
  "/pdf عنوان ← أرسل نصوصك ثم /done لتحويلها إلى PDF بدون AI (أو رد على نص/ملف)\n" +
  "/browse رابط ← فتح صفحة ويب وتلخيصها\n" +
  "/song اسم الأغنية ← إرسال أغنية\n" +
  "/agent مهمة ← وكيل عام يبحث ويحسب ويصنع ملفات\n\n" +
  "🏆 الترتيب والحصة\n" +
  "/top ← لوحة المتصدرين، /me ← ترتيبي\n" +
  "/quota ← حصتي المتبقية من كل أمر\n" +
  "/subscribe ← اشتراك 200 دج لمدة 30 يوماً بلا حدود\n\n" +
  "📎 الصيغ المدعومة: PDF، docx، pptx، xlsx، txt/md/csv، والصور. الصيغ القديمة (doc/ppt/xls) احفظها بصيغة حديثة أولاً.";

const START_ADMIN_TEXT =
  "\n\n🛡 أوامر الإدارة (مالك المجموعة أو مالك البوت)\n" +
  "/mute (أو /mute 60) ← كتم، و/unmute ← فك الكتم\n" +
  "/nopoll ← منع شخص من احتساب إجاباته، و/unpoll ← إعادة السماح\n" +
  "/resetquota ← إعادة حصة شخص (مالك البوت فقط)\n" +
  "/users ← إحصائيات البوت (مالك البوت فقط)";

async function sendStart(env, msg) {
  const owner = isOwnerId(msg.from?.id);
  let text = START_TEXT + (owner ? START_ADMIN_TEXT + "\n\n👑 أنت مالك البوت: كل الأوامر بلا حدود." : "");
  const parts = splitMessage(text);
  for (let i = 0; i < parts.length; i++) {
    await tg(env, "sendMessage", { chat_id: msg.chat.id, text: parts[i] });
  }
}

// ---------- معالجة الرسائل ----------
async function handle(env, msg) {
  const chatId = msg.chat.id;
  const raw = (msg.text || "").trim();
  const isPrivate = msg.chat.type === "private";

  if (!raw.startsWith("/")) {
    // استقبال نصوص جلسة /pdf
    if (msg.from?.id && (raw || msg.document)) {
      try { if (await pdfCapture(env, msg)) return; } catch (e) { console.log("pdfCapture:", e.message); }
    }

    // استقبال ملفات جلسة /merge
    if (msg.from?.id && (msg.document || (Array.isArray(msg.photo) && msg.photo.length))) {
      try { if (await mergeCapture(env, msg)) return; } catch {}
    }
    // 0) إجابة سؤال من جلسة ECOS (نص أو صوت)
    if (msg.from?.id && (raw || audioOf(msg))) {
      try {
        if (await esMaybeAnswer(env, msg)) return;
      } catch {}
    }

        // 0.5) محاولة طالب في جلسة /tlt (نص أو صوت)
    if (msg.from?.id && (raw || audioOf(msg))) {
      try {
        if (await tltMaybeAnswer(env, msg)) return;
      } catch {}
    }

    // 0.6) محاولة طالب في جلسة /ecg (نص أو صوت)
    if (msg.from?.id && (raw || audioOf(msg))) {
      try {
        if (await ecgMaybeAnswer(env, msg)) return;
      } catch {}
    }

    // 1) صور جلسة /addlesson
    if (Array.isArray(msg.photo) && msg.photo.length) {
      try {
        if (await lessonCapture(env, msg)) return;
      } catch {}
    }

        // 1.5) إجابة سؤال من جلسة /observation
    if (raw && msg.from?.id) {
      const rtx = msg.reply_to_message;
      const toPt = String(rtx?.text || "").startsWith(PT_MARK);
      const toObs = String(rtx?.text || "").startsWith(OBS_MARK);
      if (!toPt && (isPrivate || toObs)) {
        try {
          if (await obsMaybeAnswer(env, msg, raw)) return;
        } catch {}
      }
    }

    // 2) الرد على المريض الافتراضي
    const rtt = msg.reply_to_message;
    if (raw && rtt?.from?.is_bot && String(rtt.text || "").startsWith(PT_MARK)) {
      const reply0 = (text) =>
        tg(env, "sendMessage", {
          chat_id: chatId,
          text,
          reply_parameters: { message_id: msg.message_id },
        });
      try {
        await patientTurn(env, msg, raw, reply0);
      } catch (e) {
        await reply0(`❌ خطأ: ${trunc(e.message, 200)}`);
      }
      return;
    }

    // 3) المحادثة الخاصة: سؤال معلّق من زر «اسأل الدرس»، أو ملف جديد ← قائمة الأزرار
    if (isPrivate) {
      if (raw && msg.from?.id) {
        const pk = `pend:${chatId}:${msg.from.id}`;
        let pend = null;
        try {
          pend = await env.CASES.get(pk);
        } catch {}
        if (pend) {
          await env.CASES.delete(pk).catch(() => {});
          return void (await handle(env, { ...msg, text: `/ask ${raw}`, reply_to_message: JSON.parse(pend) }));
        }
      }
            if (audioOf(msg)) {
        try {
          await sendAudioMenu(env, msg);
        } catch {}
        return;
      }
      const hasFile = !!msg.document || (Array.isArray(msg.photo) && msg.photo.length && !msg.media_group_id);
      if (hasFile || raw.length >= 300) {
        try {
          await sendFileMenu(env, msg);
        } catch {}
      }
    }
    return;
  }

  const [cmdFull, ...rest] = raw.split(/\s+/);
  const cmd = cmdFull.split("@")[0].toLowerCase();
  const args = rest.join(" ");
  const argsLow = args.toLowerCase();

  const reply = (text) =>
    tg(env, "sendMessage", {
      chat_id: chatId,
      text,
      reply_parameters: { message_id: msg.message_id },
    });

    if (cmd === "/start" || cmd === "/help") {
    if (cmd === "/start" && /^ch_[a-z0-9]{4,10}$/i.test(args.trim())) {
      return void (await chEntry(env, msg, args.trim().slice(3).toLowerCase()));
    }
    if (cmd === "/start" && args.trim() === "mm") return void (await doMind(env, msg, "", reply));
    if (cmd === "/start" && msg.from?.id) {
      try {
        await refHandle(env, msg, args);
        await env.CASES.put(`seen:${msg.from.id}`, "1");
      } catch {}
    }
    return void (await sendStart(env, msg));
  }  if (cmd === "/gate") {
    if (!isOwnerId(msg.from?.id)) return;
    const me = await tg(env, "getMe", {});
    const b = await tg(env, "getChatMember", { chat_id: CHANNEL, user_id: me.result.id });
    const u = await tg(env, "getChatMember", { chat_id: CHANNEL, user_id: msg.from.id });
    return void (await reply(
      `القناة: ${CHANNEL}\n` +
      `البوت في القناة: ${b.ok ? b.result.status : "❌ " + b.description}\n` +
      `حسابك: ${u.ok ? u.result.status : "❌ " + u.description}\n` +
      (b.ok && b.result.status === "administrator" ? "✅ الإعداد سليم" : "⚠️ اجعل البوت مشرفاً في القناة")
    ));
  }
    if (cmd === "/whois") {
    if (!isOwnerId(msg.from?.id)) return;
    const id = args.match(/\d{6,}/)?.[0];
    if (!id) return void (await reply("اكتب: /whois 123456789"));
    const r = await tg(env, "getChat", { chat_id: Number(id) });
    if (!r?.ok) return void (await reply(`❌ ${r?.description}`));
    const c = r.result;
    return void (await reply(
      `👤 ${[c.first_name, c.last_name].filter(Boolean).join(" ") || "-"}\n` +
      `🔗 ${c.username ? "@" + c.username : "بلا username"}\n` +
      `🆔 ${c.id}\n` +
      `رابط: tg://user?id=${c.id}`
    ));
  }
  if (cmd === "/hftest") {
    if (!isOwnerId(msg.from?.id)) return;
    const t0 = Date.now();
    try {
      const out = await hfChat(env, {
        messages: [{ role: "user", content: args || "Réponds en deux phrases: qu'est-ce qu'une pneumonie ?" }],
        maxTokens: 300,
      });
      return void (await reply(`✅ HF يعمل (${Date.now() - t0}ms)\n\n${trunc(out, 3500)}`));
    } catch (e) {
      return void (await reply(`❌ ${trunc(e.message, 400)}`));
    }
  }
  if (cmd === "/upload" || cmd === "/up" || (cmd === "/start" && args.trim() === "up")) {
    const private_ = msg.chat.type === "private";
    const button = private_
      ? { text: "📤 ارفع امتحاناً", web_app: { url: `${env.ORIGIN}/app?tab=up` } }
      : { text: "📤 ارفع من الخاص", url: `https://t.me/${env.BOT_USERNAME}?start=up` };
    return void (await tg(env, "sendMessage", {
      chat_id: chatId,
      text: "📤 رفع امتحان: اختر الكلية والسنة والمادة والولاية، ثم أرسل الصور أو ملف PDF.",
      reply_markup: { inline_keyboard: [[button]] },
    }));
  }
  if (cmd === "/users" || cmd === "/stats") return void (await doUsers(env, msg, reply));
  if (cmd === "/resetquota") return void (await doResetQuota(env, msg, args, reply));
  if (cmd === "/migratesubs") return void (await doMigrateSubs(env, msg, reply));

  // الحصص: المالك بلا حدود، والباقي حسب جدول LIMITS
  if (!(await quotaGate(env, msg, cmd, args, reply))) return;

  if (cmd === "/quiz" && /^cc\b/i.test(args)) {
    return void (await doQuizCC(env, msg, args.replace(/^cc\s*/i, ""), reply));
  }
  if (cmd === "/quiz_cc" || cmd === "/quizcc" || cmd === "/quiz-cc") {
    return void (await doQuizCC(env, msg, args, reply));
  }
  if (cmd === "/qf" || cmd === "/quizf") return void (await doQuizFocus(env, msg, args, reply));
  if (cmd === "/agent") return void (await agentCommand(env, AGENT_DEPS, msg, args, reply));
  if (cmd === "/challenge" || cmd === "/tahadi" || cmd === "/defi") return void (await doChallenge(env, msg, args, reply));
  if (cmd === "/qbank" || cmd === "/qb") return void (await doQbank(env, msg, args, reply));
  if (cmd === "/mind" || cmd === "/mindmap") return void (await doMind(env, msg, args, reply));
  if (cmd === "/sos") return void (await doSos(env, msg, args, reply));
  if (cmd === "/vs") return void (await doVs(env, msg, args, reply));
  if (cmd === "/schema") return void (await doSchema(env, msg, args, reply));
  if (cmd === "/ecos") return void (await sendEcos(env, msg, args, reply));
  if (cmd === "/thorax" || cmd === "/telethorax") return void (await sendThorax(env, msg, args, reply));
  if (cmd === "/tlt" || cmd === "/rxt") return void (await doTlt(env, msg, args, reply));
  if (cmd === "/ecg" || cmd === "/ekg") return void (await doEcg(env, msg, args, reply));
  if (cmd === "/merge" || cmd === "/compare") return void (await doMerge(env, msg, args, reply));
  if (cmd === "/bigcase" || cmd === "/gc") return void (await doBigCase(env, msg, args, reply));
  if (cmd === "/session") return void (await doSession(env, msg, args, reply));
  if (cmd === "/ask") return void (await doAsk(env, msg, args, reply));
  if (cmd === "/browse") return void (await doBrowse(env, msg, args, reply));
  if (cmd === "/patient") return void (await startPatient(env, msg, args, reply));
  if (cmd === "/observation" || cmd === "/obs") return void (await doObservation(env, msg, args, reply));
  if (cmd === "/diag") return void (await endPatient(env, msg, args, reply));
  if (cmd === "/song") return void (await doSong(env, msg, args, reply));
  if (cmd === "/addlesson") return void (await doAddLesson(env, msg, args, reply));
  if (cmd === "/pdf") return void (await doPdf(env, msg, args, reply));
  if (cmd === "/done") {
    if (msg.from?.id && (await env.CASES.get(pdfKey(chatId, msg.from.id)))) {
      return void (await doPdfDone(env, msg, reply));
    }
    return void (await doDoneLesson(env, msg, reply));
  }
  if (cmd === "/lessons" || cmd === "/lesson") return void (await doLessons(env, msg, args, reply));
  if (cmd === "/dellesson") return void (await doDelLesson(env, msg, args, reply));
  if (cmd === "/cours" || cmd === "/lecon") return void (await doCours(env, msg, args, reply));
  if (cmd === "/notes" || cmd === "/note") return void (await doNotes(env, msg, args, reply));
  if (cmd === "/table" || cmd === "/tbl") return void (await doTable(env, msg, args, reply));
  if (cmd === "/transcribe" || cmd === "/tr" || cmd === "/stt") return void (await doAudio(env, msg, args, reply, false));
  if (cmd === "/audiosum") return void (await doAudio(env, msg, args, reply, true));
  if (cmd === "/mute") return void (await doMute(env, msg, args, reply, true));
  if (cmd === "/unmute") return void (await doMute(env, msg, args, reply, false));
  if (cmd === "/nopoll") return void (await doNoPoll(env, msg, args, reply, true));
  if (cmd === "/unpoll") return void (await doNoPoll(env, msg, args, reply, false));
  if (cmd === "/ban") return void (await doBan(env, msg, args, reply, true));
  if (cmd === "/unban") return void (await doBan(env, msg, args, reply, false));
  if (cmd === "/top" || cmd === "/leaderboard" || cmd === "/lb") return void (await doTop(env, tg, msg));
  if (cmd === "/me" || cmd === "/rank") return void (await doMe(env, tg, msg));
  if (cmd === "/subscribe" || cmd === "/sub" || cmd === "/pay") return void (await doSubscribe(env, msg, reply));
  if (cmd === "/quota" || cmd === "/limits") return void (await doQuota(env, msg, reply));

  if (cmd !== "/explain" && cmd !== "/quiz") return;

  const rt = msg.reply_to_message;
  const f = fileOf(rt);
  const msgText = rt?.text || rt?.caption || "";

  if (!f && !msgText) {
    return void (await reply("↩️ رد على ملف (PDF, Word, PowerPoint, Excel, نص) أو صورة أو رسالة نصية بهذا الأمر."));
  }

  if (f) {
    const pr = fileProblem(f);
    if (pr) return void (await reply(pr));
  }

  const wait = await reply(f ? (f.kind === "image" ? "⏳ جاري قراءة الصورة..." : "⏳ جاري قراءة الملف...") : "⏳ جاري التحضير...");
  const waitId = wait.result?.message_id;

  try {
    if (cmd === "/explain") {
      const lang = /\bfr\b|français|فرنسي/.test(argsLow)
        ? "fr"
        : /\bar\b|عربي|بالعربية/.test(argsLow)
        ? "ar"
        : "auto";
      const text = f ? await getPdfText(env, f) : msgText.slice(0, MAX_CHARS);
      const len = /short|قصير|موجز/.test(argsLow)
        ? "short"
        : /long|pdf|طويل|مفصل/.test(argsLow)
        ? "long"
        : "short";
      const asText = /\btxt\b|\btext\b|نص/.test(argsLow);
      const answer = await askGroq(
        env,
        SYSTEM,
        (asText ? explainPrompt : explainPdfPrompt)(len, lang, text),
        len === "short" ? 2600 : 6000
      );
      const arabic = (answer.match(/[\u0600-\u06ff]/g) || []).length > 40;

      if (waitId) await tg(env, "deleteMessage", { chat_id: chatId, message_id: waitId });

      if (asText || arabic) {
        // العربية لا يدعمها خط الـ PDF القياسي، فتُرسل نصاً
        const plain = answer.replace(/^#{1,6}\s+/gm, "").replace(/\*\*/g, "");
        for (const part of splitMessage(plain)) await reply(part);
        if (arabic && !asText) await reply("ℹ️ العربية غير مدعومة داخل الـ PDF، أُرسل الشرح كنص.");
      } else {
        const base = f?.name?.replace(/\.[a-z0-9]+$/i, "") || "";
        const bytes = await buildExplainPdf(answer, base, len === "short" ? "Résumé" : "Explication détaillée");
        await sendPdf(
          env,
          chatId,
          bytes,
          `${slugOf(base || "explication")}-${len}.pdf`,
          len === "short" ? "📄 Résumé" : "📄 Explication détaillée",
          msg.message_id
        );
      }
    } else {
      await doQuiz(env, msg, argsLow, f, msgText, reply, waitId);
    }
  } catch (e) {
    const err = `❌ خطأ: ${trunc(e.message, 300)}`;
    if (waitId) await tg(env, "editMessageText", { chat_id: chatId, message_id: waitId, text: err });
    else await reply(err);
  }
}

// ---------- الاشتراك الإجباري في القناة ----------
async function channelMember(env, uid) {
  if (!uid || isOwnerId(uid)) return true;
  try {
    if (await env.CASES.get(`chm:${uid}`)) return true;
  } catch {}
    const r = await tg(env, "getChatMember", { chat_id: CHANNEL, user_id: uid });
  if (!r?.ok) {
    console.log("channelMember error:", r?.description);
    return false; // الفشل = منع (حتى تكتشف المشكلة بنفسك)
  }
  const st = r.result?.status;
  const ok = ["member", "administrator", "creator"].includes(st) || (st === "restricted" && r.result?.is_member);
    if (ok) await env.CASES.put(`chm:${uid}`, "1", { expirationTtl: 60 }).catch(() => {});
  return !!ok;
}

async function channelGate(env, chatId, replyTo) {
  await tg(env, "sendMessage", {
    chat_id: chatId,
    text:
      "🔒 للاستفادة من البوت يجب الاشتراك في قناتنا أولاً.\n\n" +
      "1️⃣ اضغط «افتح القناة» واشترك\n2️⃣ ثم اضغط «تحققت» وأعد إرسال طلبك",
    reply_markup: {
      inline_keyboard: [
        [{ text: "📢 افتح القناة", url: CHANNEL_URL }],
        [{ text: "✅ تحققت", callback_data: "bn:ch" }],
      ],
    },
    ...(replyTo ? { reply_parameters: { message_id: replyTo } } : {}),
  }).catch(() => {});
}

// ================== تخزين على D1 بنفس واجهة KV ==================
// كل كتابة تذهب إلى D1. نقرأ من KV القديم فقط إذا لم يوجد المفتاح في D1.
const D1KV_MAX = 1800000; // حد الصف في D1 هو 2MB، والأكبر منه يبقى في KV
let d1kvTable = null;

function d1kv(db, old) {
  const ready = () =>
    (d1kvTable ||= db
      .prepare("CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v BLOB, m TEXT, exp INTEGER) WITHOUT ROWID")
      .run()
      .catch((e) => {
        d1kvTable = null;
        throw e;
      }));
  const now = () => Math.floor(Date.now() / 1000);
  const row = async (k) => {
    await ready();
    return await db.prepare("SELECT v, m, exp FROM kv WHERE k = ?").bind(k).first();
  };
  // v = NULL تعني: محذوف (حتى لا تعود النسخة القديمة من KV)
  const alive = (r) => r.v !== null && (!r.exp || r.exp > now());
  const typeOf = (o) => (typeof o === "string" ? o : o?.type) || "text";
  const decode = (v, type) => {
    const bytes = typeof v === "string" ? new TextEncoder().encode(v) : new Uint8Array(v);
    if (type === "arrayBuffer") return bytes.buffer;
    const text = typeof v === "string" ? v : new TextDecoder().decode(bytes);
    return type === "json" ? JSON.parse(text) : text;
  };
  const upsert = (k, v, m, exp) =>
    db
      .prepare(
        "INSERT INTO kv (k, v, m, exp) VALUES (?, ?, ?, ?) " +
          "ON CONFLICT(k) DO UPDATE SET v = excluded.v, m = excluded.m, exp = excluded.exp " +
          "WHERE v IS NOT excluded.v OR m IS NOT excluded.m OR exp IS NOT excluded.exp" // لا كتابة إذا لم يتغير شيء
      )
      .bind(k, v, m, exp)
      .run();

  return {
    async get(k, opt) {
      const r = await row(k);
      if (!r) return await old.get(k, opt);
      return alive(r) ? decode(r.v, typeOf(opt)) : null;
    },

    async getWithMetadata(k, opt) {
      const r = await row(k);
      if (!r) return await old.getWithMetadata(k, opt);
      if (!alive(r)) return { value: null, metadata: null };
      return { value: decode(r.v, typeOf(opt)), metadata: r.m ? JSON.parse(r.m) : null };
    },

    async put(k, value, opt = {}) {
      await ready();
      const v = typeof value === "string" ? value : new Uint8Array(ArrayBuffer.isView(value) ? value.buffer.slice(value.byteOffset, value.byteOffset + value.byteLength) : value);
      const size = typeof v === "string" ? (v.length * 3 < D1KV_MAX ? v.length : new TextEncoder().encode(v).length) : v.length;
      if (size > D1KV_MAX) {
        await db.prepare("DELETE FROM kv WHERE k = ?").bind(k).run();
        return await old.put(k, value, opt);
      }
      const exp = opt.expiration || (opt.expirationTtl ? now() + opt.expirationTtl : null);
      await upsert(k, v, opt.metadata ? JSON.stringify(opt.metadata) : null, exp);
      // تنظيف المنتهية منذ أكثر من 31 يوماً (نادراً)
      if (Math.random() < 0.002) {
        await db.prepare("DELETE FROM kv WHERE exp < ?").bind(now() - 31 * 86400).run().catch(() => {});
      }
    },

    async delete(k) {
      await ready();
      if ((await old.get(k, "stream")) !== null) await upsert(k, null, null, null);
      else await db.prepare("DELETE FROM kv WHERE k = ?").bind(k).run();
    },

    async list({ prefix = "", limit = 1000, cursor } = {}) {
      await ready();
      const all = new Map();
      let c;
      do {
        const r = await old.list({ prefix, cursor: c });
        for (const x of r.keys) all.set(x.name, x);
        c = r.list_complete ? undefined : r.cursor;
      } while (c);
      const r = await db
        .prepare("SELECT k, m, exp, v IS NULL AS gone FROM kv WHERE k >= ? AND k < ?")
        .bind(prefix, prefix + "\u{10FFFF}")
        .all();
      for (const x of r.results || []) {
        if (x.gone || (x.exp && x.exp <= now())) all.delete(x.k);
        else all.set(x.k, { name: x.k, ...(x.exp ? { expiration: x.exp } : {}), ...(x.m ? { metadata: JSON.parse(x.m) } : {}) });
      }
      const sorted = [...all.values()]
        .filter((x) => !cursor || x.name > cursor)
        .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
      const keys = sorted.slice(0, limit);
      const done = sorted.length <= limit;
      return { keys, list_complete: done, ...(done ? {} : { cursor: keys[keys.length - 1].name }) };
    },
  };
}


// ================== الموقع: تشغيل أوامر البوت عبر /api/run ==================
// بدل الإرسال إلى تلجرام، تُجمع النتائج وتُعاد إلى الموقع
function sinkTg(env, method, body) {
  const S = env.SINK;
  const kb = body.reply_markup?.inline_keyboard;
  const okId = (id) => ({ ok: true, result: { message_id: id, chat: { id: body.chat_id } } });
  switch (method) {
    case "sendMessage": {
      const id = ++S.n;
      S.out.push({ t: "msg", id, text: body.text, kb });
      return okId(id);
    }
    case "sendPhoto": {
      const id = ++S.n;
      const ph = String(body.photo || "");
      S.out.push({ t: /^https?:/.test(ph) ? "img" : "msg", id, url: ph, text: body.caption || "", kb });
      return okId(id);
    }
    case "sendPoll": {
      const id = ++S.n;
      S.out.push({
        t: "poll", id, q: body.question, opts: body.options,
        ok: body.type === "quiz" ? body.correct_option_id : -1, ex: body.explanation || "", kb,
      });
      return { ok: true, result: { message_id: id, poll: { id: `web${id}` } } };
    }
    case "editMessageText":
      S.out.push({ t: "edit", id: body.message_id, text: body.text, kb });
      return okId(body.message_id);
    case "editMessageMedia":
      S.out.push({ t: "edit", id: body.message_id, text: body.media?.caption || "", kb });
      return okId(body.message_id);
    case "editMessageReplyMarkup":
      S.out.push({ t: "kb", id: body.message_id, kb: kb || [] });
      return okId(body.message_id);
    case "deleteMessage":
      S.out.push({ t: "del", id: body.message_id });
      return { ok: true, result: true };
    case "answerCallbackQuery":
      if (body.text) S.out.push({ t: "toast", text: body.text });
      return { ok: true, result: true };
    default:
      return { ok: true, result: true };
  }
}

// يحفظ الملف الناتج (PDF أو صورة) ويعطي الموقع رابطاً له
async function sinkFile(env, data, name, mime, caption, markup, kind) {
  const key = crypto.randomUUID().replace(/-/g, "").slice(0, 20);
  const u8 = data instanceof Blob ? new Uint8Array(await data.arrayBuffer()) : new Uint8Array(data);
  await env.CASES.put(`wf:${key}`, u8, {
    expirationTtl: 60 * 60 * 24 * 3,
    metadata: { n: String(name || "file").slice(0, 80), t: mime || "application/octet-stream" },
  });
  const id = ++env.SINK.n;
  env.SINK.out.push({ t: kind, id, url: `/api/file/${key}`, name: name || "file", text: caption || "", kb: markup?.inline_keyboard });
  return { ok: true, result: { message_id: id, chat: { id: 0 } } };
}

async function webFile(env, key) {
  if (!/^[a-f0-9]{20}$/.test(key)) return new Response("not found", { status: 404 });
  const r = await env.CASES.getWithMetadata(`wf:${key}`, "arrayBuffer");
  if (!r?.value) return new Response("expired", { status: 404 });
  const m = r.metadata || {};
  return new Response(r.value, {
    headers: {
      "content-type": m.t || "application/octet-stream",
      "content-disposition": `inline; filename*=UTF-8''${encodeURIComponent(m.n || "file")}`,
      "cache-control": "private, max-age=86400",
    },
  });
}

// رفع ملف من الموقع (PDF، Word، صور، صوت...)
async function webUpload(req, env) {
  const user = await authUser(env, req, {});
  if (!user) return mmJson({ err: "auth" }, 401);
  const fd = await req.formData().catch(() => null);
  const file = fd?.get("file");
  if (!file || typeof file === "string") return mmJson({ err: "bad" }, 400);
  if (file.size > MAX_PDF_BYTES) return mmJson({ err: "big", msg: "⚠️ الملف أكبر من 20MB." }, 413);
  const full = String(file.name || "file");
  const name = full.length > 80 ? full.slice(-80) : full;
  const mime = String(file.type || "");
  let kind = detectKind(full, mime);
  if (kind === "unknown" && (mime.startsWith("audio/") || mime.startsWith("video/") || AUDIO_EXT.test(full))) kind = "audio";
  const pr = kind === "audio" ? null : fileProblem({ kind, size: file.size });
  if (pr) return mmJson({ err: "type", msg: pr }, 415);
  const key = "w" + crypto.randomUUID().replace(/-/g, "").slice(0, 20);
  const ttl = { expirationTtl: 60 * 60 * 24 * 3 };
  await env.CASES.put(`wup:${key}`, new Uint8Array(await file.arrayBuffer()), ttl);
  await env.CASES.put(`wupm:${key}`, JSON.stringify({ uid: user.id, name, mime, size: file.size, kind }), ttl);
  return mmJson({ key, name, kind, size: file.size });
}

const WEB_CMDS = new Set([
  "/explain", "/quiz", "/quiz_cc", "/qf", "/session", "/ask", "/sos", "/vs", "/schema", "/cours", "/notes",
  "/table", "/bigcase", "/patient", "/diag", "/observation", "/ecos", "/thorax", "/tlt", "/ecg",
  "/transcribe", "/audiosum", "/pdf", "/done", "/browse", "/quota", "/subscribe", "/top", "/me",
]);

async function webMeta(env, uid, key) {
  if (!/^w[a-f0-9]{20}$/.test(String(key || ""))) return null;
  try {
    const m = JSON.parse((await env.CASES.get(`wupm:${key}`)) || "null");
    return m && m.uid === uid ? m : null; // كل مستخدم يصل إلى ملفاته فقط
  } catch {
    return null;
  }
}

// يحوّل المصدر المختار في الموقع إلى «رسالة مردود عليها» كما في تلجرام
async function webSrc(env, uid, s) {
  if (!s) return null;
  if (s.text) return { message_id: 1, text: String(s.text).slice(0, PDF_STORE_CHARS) };
  const m = await webMeta(env, uid, s.key);
  if (!m) return null;
  const base = { file_id: `web:${s.key}`, file_unique_id: s.key, file_size: m.size };
  if (m.kind === "audio") return { message_id: 1, audio: { ...base, file_name: m.name } };
  return { message_id: 1, document: { ...base, file_name: m.name, mime_type: m.mime } };
}


async function webMe(req, env) {
  const user = await authUser(env, req, {}, true);
  if (!user) return mmJson({ err: "auth" }, 401);
  if (user.id < 0) return mmJson({ guest: true, name: user.name });
  const day = new Date().toISOString().slice(0, 10);
  const entries = Object.entries(LIMITS).filter(([, v]) => v != null);
  const used = await Promise.all(
    entries.map(async ([k]) => parseInt((await env.CASES.get(`lim:${user.id}:${k}:${day}`).catch(() => null)) || "0", 10) || 0)
  );
  return mmJson({
    id: user.id,
    name: user.name,
    owner: isOwnerId(user.id),
    until: await subUntil(env, user.id),
    bonus: await bonusGet(env, user.id),
    limits: entries.map(([k, l], i) => ({ k, l, u: used[i] })),
  });
}

async function webRun(req, env0) {
  let b;
  try {
    b = await req.json();
  } catch {
    return mmJson({ err: "bad" }, 400);
  }
  const user = await authUser(env0, req, b); // الزوار مرفوضون: الأدوات للمسجلين فقط
  if (!user) return mmJson({ err: "auth" }, 401);

  const env = { ...env0, SINK: { n: Date.now() % 1e9, out: [] }, ORIGIN: new URL(req.url).origin };
  const chat = { id: user.id, type: "private" };
  const from = { id: user.id, first_name: user.name, is_bot: false };

  try {
    if (b.cb) {
      const data = String(b.cb).slice(0, 64);
      if (/^(fm|agc|ch|cm|qb|qq|lsm|lso|lsn):/.test(data)) return mmJson({ out: [{ t: "toast", text: "🚫" }] });
      await handleCallback(env, { id: "web", data, from, message: { message_id: Number(b.mid) || 1, chat } });
    } else {
      const text = String(b.text || "").trim().slice(0, 4000);
      const msg = { message_id: ++env.SINK.n, chat, from, text };
      if (text.startsWith("/")) {
        if (!WEB_CMDS.has(text.split(/\s+/)[0].toLowerCase())) return mmJson({ err: "cmd" }, 400);
        const rt = await webSrc(env, user.id, b.src);
        if (rt) msg.reply_to_message = rt;
      } else {
        if (b.audio) {
          const m = await webMeta(env, user.id, b.audio);
          if (!m || m.kind !== "audio") return mmJson({ err: "bad" }, 400);
          msg.audio = { file_id: `web:${b.audio}`, file_unique_id: b.audio, file_name: m.name, file_size: m.size };
        } else if (!text) return mmJson({ err: "bad" }, 400);
        if (b.replyText) {
          msg.reply_to_message = { message_id: 1, from: { is_bot: true }, text: String(b.replyText).slice(0, 4000) };
        }
      }
      await handle(env, msg);
    }
  } catch (e) {
    env.SINK.out.push({ t: "msg", id: ++env.SINK.n, text: `❌ خطأ داخلي: ${trunc(e?.message || e, 300)}` });
  }
  return mmJson({ out: env.SINK.out });
}


// ================== Lab ==================
async function labApi(req, env) {
  const user = await authUser(env, req, {});
  if (!user) return mmJson({ err: "auth" }, 401);

  const key = `lim:${user.id}:lab:${new Date().toISOString().slice(0, 10)}`;
  const free = isOwnerId(user.id) || !!(await subUntil(env, user.id));
  const used = free ? 0 : parseInt((await env.CASES.get(key)) || "0", 10) || 0;
  if (!free && used >= LIMITS.lab) return mmJson({ err: "quota" }, 429);

  const ai = (system, messages) => {
    const full = [{ role: "system", content: system }, ...messages];
    return groqChat(env, { model: MODEL, messages: full, maxTokens: 4000, timeoutMs: 30000 })
      .catch((e) => (env.OR_KEY ? hfChat(env, { messages: full, maxTokens: 4000 }) : Promise.reject(e)));
  };

  const res = await handleLab(req, env, ai);
  if (res.ok && !free) await env.CASES.put(key, String(used + 1), { expirationTtl: 60 * 60 * 26 });
  return res;
}

async function plgApi(req, env) {
  const u = await authUser(env, req, {}, true);
  const user = u && u.id > 0 ? u : null;
  const ai = (system, text) => askGroq(env, system, text, 8000, false, 50000, { effort: "low" });
  return handlePlugins(req, env, {
    user,
    owner: !!user && isOwnerId(user.id),
    sub: !!user && !!(await subUntil(env, user.id)),
    ownerId: BOT_OWNER_ID,
    ai,
  });
}

async function payApi(req, env0) {
  const env = { ...env0, ORIGIN: new URL(req.url).origin };
  const b = await req.json().catch(() => ({}));
  const user = await authUser(env, req, {});

  if (b.act === "go") {
    if (!user) return mmJson({ err: "auth" }, 401);
    try {
      return mmJson({ url: await createCheckout(env, user.id, user.id, true) });
    } catch (e) {
      console.log("pay:", e.message);
      return mmJson({ err: "pay" }, 502);
    }
  }
  return mmJson({
    price: SUB_PRICE,
    days: SUB_DAYS,
    limits: LIMITS,
    owner: !!user && isOwnerId(user.id),
    until: user ? await subUntil(env, user.id) : 0,
  });
}

// ================== /api/sim : محاكاة ECOS ==================
const SIM_ECG_ITEMS = [
  { q: "ECG daté et identifié", qa: "ECG مؤرَّخ ومعرَّف", pts: 0.5 },
  { q: "Étalonnage (voltage, vitesse)", qa: "المعايرة (الفولطية والسرعة)", pts: 0.5 },
  { q: "Rythme sinusal ? Explication", qa: "هل الإيقاع جيبي؟ مع التفسير", pts: 1 },
  { q: "Régulier ou RR constant", qa: "منتظم أم RR ثابت", pts: 0.5 },
  { q: "FC : méthode de calcul + valeur", qa: "التردد: طريقة الحساب والقيمة", pts: 1 },
  { q: "PR (durée / normal)", qa: "PR (المدة / طبيعي)", pts: 0.5 },
  { q: "Axe du QRS", qa: "محور QRS", pts: 0.5 },
  { q: "Durée du QRS", qa: "مدة QRS", pts: 0.5 },
  { q: "Onde Q / morphologie du QRS", qa: "موجة Q / شكل QRS", pts: 1 },
  { q: "Segment ST et onde T (dérivations)", qa: "المقطع ST وموجة T (الاشتقاقات)", pts: 1 },
  { q: "Images en miroir / autres dérivations", qa: "الصور المرآتية / اشتقاقات أخرى", pts: 1 },
  { q: "Conclusion", qa: "الخلاصة", pts: 2 },
];

async function simQuota(env, uid, consume) {
  const limit = LIMITS.sim;
  if (isOwnerId(uid) || limit == null || (await subUntil(env, uid))) return true;
  const k = `lim:${uid}:sim:${new Date().toISOString().slice(0, 10)}`;
  const used = parseInt((await env.CASES.get(k).catch(() => null)) || "0", 10) || 0;
  if (used >= limit) return false;
  if (consume) await env.CASES.put(k, String(used + 1), { expirationTtl: 60 * 60 * 26 }).catch(() => {});
  return true;
}

// يعيد توزيع النقاط ليصبح المجموع 10
const simScale = (items) => {
  const s = items.reduce((a, x) => a + x.pts, 0) || 1;
  return items.map((x) => ({ ...x, pts: Math.max(0.25, Math.round(((x.pts * 10) / s) * 4) / 4) }));
};

async function simApi(req, env) {
  let b;
  try { b = await req.json(); } catch { return mmJson({ err: "bad" }, 400); }
  const user = await authUser(env, req, b);
  if (!user) return mmJson({ err: "auth" }, 401);
  const ar = b.lang !== "fr" && b.lang !== "en";
  const L = b.lang === "fr" ? "French" : b.lang === "en" ? "English" : "simple Arabic (keep medical terms in French)";

  try {
    // ---------- تفريغ الصوت ----------
    if (b.act === "stt") {
      const m = await webMeta(env, user.id, b.key);
      if (!m || m.kind !== "audio") return mmJson({ err: "bad" }, 400);
      // نفس استدعاء /transcribe في البوت: لغة تلقائية وبدون hint
      const text = await getAudioText(
        env,
        { file_id: "web:" + b.key, file_unique_id: b.key, name: m.name, size: m.size },
        ""
      );
      return mmJson({ text });
    }

    // ---------- توليد المحطة ----------
    if (b.act === "gen") {
      if (!(await simQuota(env, user.id, false))) return mmJson({ err: "quota" }, 429);
      let title, caseText = "", items;

      if (b.mode === "ecg") {
        const extra = !!b.extra;
        let P;
        try { P = JSON.parse(String(b.params || "")); } catch {}
        if (!P || typeof P !== "object") throw new Error("معاملات التخطيط غير صالحة، أعد المحاولة");
        let answers;
        try { answers = ecgAnswers(P, trunc(b.dx, 80)); } catch { answers = null; }
        if (!Array.isArray(answers) || answers.length < SIM_ECG_ITEMS.length) {
          throw new Error("فشل توليد المحطة، أعد المحاولة");
        }
        items = SIM_ECG_ITEMS.map((x, i) => ({ q: ar ? x.qa : x.q, pts: x.pts, answer: trunc(answers[i], 300) }));
        if (extra) {
          // الأسئلة الإضافية تبقى بالذكاء الاصطناعي (اختيارية)
          try {
            const prompt = `You are an ECOS cardiology examiner. Diagnosis of the ECG: ${trunc(b.dx, 80)} (${trunc(b.dxEn, 80)}).
Add exactly 2 extra questions that follow from this diagnosis (complication to look for, first-line management or differential), each with "q", "answer" (French, max 250 chars) and "pts": 1. Never invent doses.
Reply ONLY JSON: {"extra":[{"q":"...","answer":"...","pts":1}]}`;
            const o2 = parseJson(await askGroq(env, TEXT_SYSTEM, prompt, 1200, true, 25000, { temperature: 0.2, effort: "low" }));
            for (const x of (Array.isArray(o2?.extra) ? o2.extra : []).slice(0, 2)) {
              if (x?.q && x?.answer) items.push({ q: trunc(x.q, 200), pts: 1, answer: trunc(x.answer, 300) });
            }
          } catch {}
        }
        items = simScale(items);
        title = "ECOS — ECG";
      } else {
        const m = await webMeta(env, user.id, b.key);
        if (!m || m.kind === "audio") return mmJson({ err: "bad", msg: "ملف غير صالح" }, 400);
        const full = await getPdfFull(env, {
          file_id: "web:" + b.key, file_unique_id: b.key, name: m.name, mime: m.mime, size: m.size, kind: m.kind,
        });
        const focus = trunc(String(b.focus || "").trim(), 500);
        const focusLine = focus
          ? `\nUSER FOCUS INSTRUCTION (prioritize this when choosing the clinical angle and questions, still strictly from the document):\n${focus}\n`
          : "";
        const prompt = `You are a senior medical examiner writing ONE ECOS station (clinical case + open questions) strictly from the DOCUMENT.
Language of everything you write: the language of the document; if mixed, use ${L}.
- "case": realistic clinical vignette, 400 to 800 characters, raw data only, never naming the diagnosis.
- 4 to 7 open questions in a logical order (interpretation, diagnosis with arguments, investigations, treatment, complications). Each: "q" (max 180 chars), "answer" = the expected answer drawn ONLY from the document (max 300 chars), "pts" (multiples of 0.25). Points must sum to 10.
- Never invent doses, values or facts absent from the document.
Reply ONLY JSON: {"title":"...","case":"...","items":[{"q":"...","answer":"...","pts":1}]}
${focusLine}
DOCUMENT:
${spreadSample(full, 10000)}`;
        const out = parseJson(await askGroq(env, SYSTEM, prompt, 4500, true, 45000, { temperature: 0.4, effort: "medium" }));
        const raw = (Array.isArray(out?.items) ? out.items : [])
          .map((x) => ({ q: trunc(x?.q, 200), answer: trunc(x?.answer, 320), pts: Math.max(0.25, Number(x?.pts) || 1) }))
          .filter((x) => x.q && x.answer)
          .slice(0, 8);
        if (raw.length < 3 || !out?.case) throw new Error("فشل توليد المحطة من هذا الملف، أعد المحاولة");
        items = simScale(raw);
        title = trunc(out.title || m.name, 80);
        caseText = trunc(out.case, 1200);
      }

      await simQuota(env, user.id, true);
      const id = crypto.randomUUID().replace(/-/g, "").slice(0, 16);
      // الإجابات النموذجية تبقى في الخادم ولا تُرسل للمتصفح قبل التصحيح
      await env.CASES.put(`sim:${id}`, JSON.stringify({ uid: user.id, items, caseText }), { expirationTtl: 60 * 60 * 4 });
      return mmJson({ id, title, case: caseText, qs: items.map((x) => ({ q: x.q, pts: x.pts })) });
    }

    // ---------- التصحيح ----------
    if (b.act === "grade") {
      const raw = await env.CASES.get(`sim:${String(b.id || "")}`);
      if (!raw) return mmJson({ err: "expired", msg: "انتهت صلاحية الامتحان" }, 410);
      const s = JSON.parse(raw);
      if (s.uid !== user.id) return mmJson({ err: "auth" }, 403);
      const answer = String(b.answer || "").trim().slice(0, 5000);
      await env.CASES.delete(`sim:${b.id}`).catch(() => {});

      let res = [];
      let tip = "";
      if (answer.length >= 3) {
        const prompt = `You are a strict but fair ECOS examiner. Grade a student's free-text (or dictated) answer against the grading grid. The student wrote ONE block answering all questions; find each answer inside it. Tolerate style, order, spelling and mixed Arabic/French (voice transcription). Missing = 0 points. Give partial points (multiples of 0.25, never above the maximum) when partly correct. Comments in ${L}, max 160 chars, precise and kind: say what is right and what is missing.
${s.caseText ? `CASE: ${s.caseText}\n` : ""}GRID:
${s.items.map((x, i) => `${i + 1}. ${x.q} [max ${x.pts}] — EXPECTED: ${x.answer}`).join("\n")}

STUDENT ANSWER:
${answer}

Reply ONLY JSON: {"items":[{"got":0,"comment":"..."}],"tip":"one sentence of advice"} (one item per question, same order)`;
        const out = parseJson(await askGroq(env, TEXT_SYSTEM, prompt, 3000, true, 45000, { temperature: 0.2, effort: "medium" }));
        res = Array.isArray(out?.items) ? out.items : [];
        tip = trunc(out?.tip, 250);
      }

      let total = 0;
      const items = s.items.map((x, i) => {
        const r = res[i] || {};
        const got = Math.min(x.pts, Math.max(0, Math.round((Number(r.got) || 0) * 4) / 4));
        total += got;
        return { q: x.q, pts: x.pts, got, comment: trunc(r.comment || (answer.length < 3 ? "بدون إجابة" : ""), 200), answer: x.answer };
      });
      return mmJson({ total: Math.round(total * 4) / 4, items, tip });
    }
  } catch (e) {
    return mmJson({ err: "ai", msg: trunc(e?.message || "خطأ", 200) }, 500);
  }
  return mmJson({ err: "bad" }, 400);
}

async function proxySupabase(req, prefix, baseUrl, apiKey) {
  const base = String(baseUrl || "").replace(/\/+$/, "");
  if (!base || !apiKey) return mmJson({ err: "config" }, 500);
  const url = new URL(req.url);
  const restPath = url.pathname.slice(prefix.length).replace(/^\/+/, "");
  if (!restPath || restPath.includes("..")) return mmJson({ err: "bad" }, 400);
  const target = `${base}/rest/v1/${restPath}${url.search}`;
  const headers = { apikey: apiKey, authorization: `Bearer ${apiKey}` };
  const ct = req.headers.get("content-type");
  if (ct) headers["content-type"] = ct;
  const prefer = req.headers.get("prefer");
  if (prefer) headers["prefer"] = prefer;
  const init = { method: req.method, headers };
  if (req.method !== "GET" && req.method !== "HEAD") init.body = req.body;
  const res = await fetch(target, init);
  const outHeaders = new Headers();
  const resCt = res.headers.get("content-type");
  if (resCt) outHeaders.set("content-type", resCt);
  const resCr = res.headers.get("content-range");
  if (resCr) outHeaders.set("content-range", resCr);
  return new Response(res.body, { status: res.status, headers: outHeaders });
}

export default {
  async fetch(req, rawEnv, ctx) {
    // كل env.CASES أصبح يكتب في D1
    const env0 = { ...rawEnv, CASES: d1kv(rawEnv.DB, rawEnv.CASES) };
    const path = new URL(req.url).pathname;
    if (path === "/dz-return" || path.startsWith("/dz-success/") || path.startsWith("/dz-cancel/")) return dzReturn(req, env0, path);
    if (req.method === "GET" && path === "/sinusale-icon") {
      const bin = Uint8Array.from(atob(ICON), (c) => c.charCodeAt(0));
      return new Response(bin, { headers: { "content-type": "image/jpeg", "cache-control": "public, max-age=31536000, immutable" } });
    }
    if (req.method === "GET" && path.startsWith("/ch/")) {
      return new Response(CHALLENGE_HTML, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
    }
    if (req.method === "POST" && path === "/api/ch") return chApi(req, env0);
    if (req.method === "GET" && path.startsWith("/gs/")) {
      const gid = path.slice(4).replace(/[^a-z0-9_-]/gi, "");
      return Response.redirect(new URL(gid ? `/?gs=${gid}` : "/", req.url).toString(), 302);
    }
    if (req.method === "POST" && path === "/api/gs") return gsApi(req, env0);
    if (req.method === "GET" && (path === "/" || path === "/app")) {
  const bot = env0.BOT_USERNAME || "";
  return new Response(SITE_HTML.replace("__BOT__", bot), {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=300",
    },
  });
}
    if (req.method === "GET" && path === "/mind") {
      return new Response(MINDMAP_HTML, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
    }
    if (path.startsWith("/api/sb/")) {
      return proxySupabase(req, "/api/sb/", env0.SUPABASE_URL, env0.SUPABASE_PUBLISHABLE_KEY || env0.SUPABASE_KEY);
    }
    if (path.startsWith("/api/drg/")) {
      return proxySupabase(req, "/api/drg/", env0.DRUGS_SUPABASE_URL, env0.DRUGS_SUPABASE_KEY);
    }
    if (req.method === "GET" && (path === "/profile" || path === "/profile/")) {
      return new Response(PROFILE_HTML, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
    }
    if (req.method === "GET" && path.startsWith("/p/")) {
      const raw = decodeURIComponent(path.slice(3));
      const idx = raw.lastIndexOf("--");
      const pid = (idx > -1 ? raw.slice(idx + 2) : raw).trim();
      if (pid === "ecg") return Response.redirect(new URL("/?p=ecg", req.url).toString(), 302);
      const row = pid ? await env0.DB.prepare("SELECT id, uid, author, photo, name, descr, tag, icon, code FROM plugins WHERE id = ? AND status = 'approved'").bind(pid).first().catch(() => null) : null;
      return new Response(renderPluginShare(row), { status: row ? 200 : 404, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
    }
    if (req.method === "POST" && path === "/api/mm") return mmApi(req, env0);
    if (req.method === "POST" && path === "/api/qb") return qbApi(req, env0);
    if (req.method === "POST" && path === "/api/lab") return labApi(req, env0);
    if (req.method === "POST" && path === "/api/plg") return plgApi(req, env0);
    if (req.method === "POST" && path === "/api/ws") return handleWorkspace(req, env0, await authUser(env0, req, {}, true), isOwnerId);
    if (req.method === "POST" && path === "/api/ws-upload") return handleWsUpload(req, env0, await authUser(env0, req, {}, true));
    if (req.method === "GET" && path.startsWith("/api/ws-file/")) return handleWsFile(env0, path.slice(13));
    if (req.method === "POST" && path === "/api/res") return handleResources(req, env0, await authUser(env0, req, {}, true), isOwnerId);
    if (req.method === "POST" && path === "/api/lib") return handleLibrary(req, env0, await authUser(env0, req, {}, true));
    if (req.method === "POST" && path === "/api/qup") {
      const notify = (text) => tg(env0, "sendMessage", {
        chat_id: BOT_OWNER_ID,
        text,
        reply_markup: { inline_keyboard: [[{ text: "🔎 مراجعة الملف", web_app: { url: `${new URL(req.url).origin}/app?tab=up` } }]] },
      });
      return handleQUpload(req, env0, await authUser(env0, req, {}), isOwnerId, { vision: visionChat, chat: askGroq, gemini: geminiChat, notify });
    }
    if (req.method === "POST" && path === "/api/pay") return payApi(req, env0);
    if (req.method === "POST" && path === "/api/sim") return simApi(req, env0);
    if (req.method === "POST" && path === "/api/auth/guest") {
      const d = await req.json().catch(() => null);
      const old = await verifyToken(env0, d?.token);
      const r = crypto.getRandomValues(new Uint32Array(2));
      const id = old?.id < 0 ? old.id : -((r[0] % 1000000) * 4294967296 + r[1] + 1);
      const typed = String(d?.name || "").trim().slice(0, 30);
      const name = typed ? `${typed} (زائر)` : old?.id < 0 ? old.name : "زائر";
      return mmJson({ token: await signToken(env0, id, name), user: { id, name } });
    }
    if (req.method === "POST" && path === "/api/auth/tg") {
      const d = await req.json().catch(() => null);
      const u = d?.initData ? await chVerify(env0, d.initData) : await verifyLoginWidget(env0, d);
      if (!u) return mmJson({ err: "auth" }, 401);
      if (await isBanned(env0, u.id)) return mmJson({ err: "auth" }, 401);
      return mmJson({ token: await signToken(env0, u.id, u.name), user: u });
    }
    if (req.method === "POST" && path === "/api/mm-file") return mmFile(req, env0);
    if (req.method === "GET" && path.startsWith("/api/file/")) return webFile(env0, path.slice(10));
    if (req.method === "POST" && path === "/api/run") return webRun(req, env0);
    if (req.method === "POST" && path === "/api/upload") return webUpload(req, env0);
    if (req.method === "POST" && path === "/api/me") return webMe(req, env0);
    if (req.method !== "POST") return new Response("OK");
    if (path === "/dzwallet") return dzWebhook(req, env0);

    let update;
    try {
      update = await req.json();
    } catch {
      return new Response("OK");
    }

    const chatId = update.message?.chat?.id || update.callback_query?.message?.chat?.id;

    const srcMsg = update.message || update.callback_query?.message;
    const threadId = srcMsg?.is_topic_message ? srcMsg.message_thread_id : null;
    const env = { ...env0, THREAD: threadId, ORIGIN: new URL(req.url).origin };

    const job = (async () => {
      try {
        // ===== المحظورون =====
        const bu = update.message?.from?.id || update.callback_query?.from?.id || update.poll_answer?.user?.id;
        if (bu && (await isBanned(env, bu))) {
          if (update.callback_query) {
            await tg(env, "answerCallbackQuery", {
              callback_query_id: update.callback_query.id,
              text: "🚫 تم منعك من استعمال البوت",
              show_alert: true,
            }).catch(() => {});
          }
          return;
        }
        if (bu) await trackActive(env, bu).catch(() => {});
        // ===== بوابة القناة =====
        if (update.message) {
          const m = update.message;
          const uid = m.from?.id;
          const t = (m.text || "").trim();
          const isCmd = t.startsWith("/");
          if (uid && (isCmd || m.chat.type === "private") && !(await channelMember(env, uid))) {
            // لا نضيّع رابط الدعوة: نسجّله قبل الحجب
            if (/^\/start(@\w+)?(\s|$)/i.test(t)) {
              const sa = t.split(/\s+/)[1] || "";
              if (/^ch_/i.test(sa)) await env.CASES.put(`chpend:${uid}`, sa, { expirationTtl: 3600 }).catch(() => {});
              try {
                await refHandle(env, m, t.split(/\s+/).slice(1).join(" "));
                await env.CASES.put(`seen:${uid}`, "1");
              } catch {}
            }
            await channelGate(env, m.chat.id, m.message_id);
            return;
          }
        }
        if (update.callback_query) {
          const cb = update.callback_query;
          const uid = cb.from?.id;
                    if (cb.data === "bn:ch") {
            // زر «تحققت»: تحقق فقط بلا أي رصيد
            const ok = await channelMember(env, uid);
            await tg(env, "answerCallbackQuery", {
              callback_query_id: cb.id,
              text: ok ? "✅ تم التحقق" : "📢 لم تشترك بعد! اشترك ثم اضغط تحققت",
              show_alert: !ok,
            });
            if (ok && cb.message?.chat?.id) {
              // نحذف رسالة البوابة (إن أمكن) ثم نرسل رسالة التأكيد
              await tg(env, "deleteMessage", {
                chat_id: cb.message.chat.id,
                message_id: cb.message.message_id,
              }).catch(() => {});
              await tg(env, "sendMessage", {
  chat_id: cb.message.chat.id,
  text: `✅ تم التحقق من اشتراكك في القناة ${CHANNEL}\n🎉 أهلاً بك! هذه قائمة كل ما يستطيعه البوت:`,
});
// نفس قائمة /start مباشرة
await sendStart(env, { chat: cb.message.chat, from: cb.from });
try { await env.CASES.put(`seen:${uid}`, "1"); } catch {}
const pend = await env.CASES.get(`chpend:${uid}`).catch(() => null);
if (pend) {
  await env.CASES.delete(`chpend:${uid}`).catch(() => {});
  await chEntry(env, { chat: cb.message.chat, from: cb.from }, pend.slice(3).toLowerCase());
}
            }
            return;
          }
          if (uid && !(await channelMember(env, uid))) {
            await tg(env, "answerCallbackQuery", { callback_query_id: cb.id, text: "🔒 اشترك في القناة أولاً", show_alert: true });
            if (cb.message?.chat?.id) await channelGate(env, cb.message.chat.id, cb.message.message_id);
            return;
          }
        }
        // ===== نهاية البوابة =====

        if (update.poll_answer) {
          const pu = update.poll_answer.user?.id;
          if (pu && !isOwnerId(pu) && (await npHas(env, pu).catch(() => false))) return;
          const done = await qbPollAnswer(env, update.poll_answer);
          if (!done) await onPollAnswer(env, tgQuiet, update.poll_answer);
        } else if (update.message) await handle(env, update.message);
        else if (update.callback_query) await handleCallback(env, update.callback_query);
      } catch (e) {
        if (chatId) {
          await tg(env, "sendMessage", {
            chat_id: chatId,
            text: `❌ خطأ داخلي: ${trunc(e?.message || e, 300)}`,
          }).catch(() => {});
        }
      }
    })();

    ctx.waitUntil(job);
    await Promise.race([job, new Promise((r) => setTimeout(r, 50000))]);
    return new Response("OK");
  },
};