/* plugin-share-page.js : صفحة مشاركة الإضافة المباشرة (/p/<name>--<id>) */
import { ICON } from "../modules/icon-data.js";

const esc = (s) =>
  String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export function renderPluginShare(p) {
  if (!p) {
    return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>sinusale</title></head><body style="font-family:sans-serif;display:grid;place-items:center;min-height:100vh;margin:0;text-align:center"><div><h2>الإضافة غير موجودة أو غير منشورة</h2><p><a href="/" style="color:inherit">العودة إلى sinusale</a></p></div></body></html>`;
  }
  const name = esc(p.name || "Plugin");
  const descr = esc(p.descr || "");
  const author = esc(p.author || "sinusale");
  const uid = Number(p.uid) || 0;
  const ch = esc(String(p.author || "?").trim().charAt(0).toUpperCase() || "?");
  const av = `<span class="pva">${ch}${p.photo ? `<img src="${esc(p.photo)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">` : ""}</span>`;
  const safeJson = (v) => JSON.stringify(String(v || "")).replace(/</g, "\\u003c").replace(/>/g, "\\u003e");
  const codeJson = safeJson(p.code);
  const nameJson = safeJson(p.name);
  const idJson = safeJson(p.id);

  return `<!doctype html><html lang="ar" dir="rtl" data-theme="light"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${name} — sinusale</title>
<meta property="og:title" content="${name}">
<meta property="og:description" content="${descr}">
<link rel="icon" type="image/png" href="data:image/png;base64,${ICON}">
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=IBM+Plex+Sans+Arabic:wght@400;600;700&display=swap" rel="stylesheet">
<style>
:root{--bg:#fff;--side:#f8f8f8;--card:#fff;--soft:#f3f3f3;--ink:#111;--mut:#737373;--line:#e7e7e7}
[data-theme=cream]{--bg:#f6efdf;--side:#f0e7d2;--card:#fcf7ea;--soft:#ede3cb;--ink:#2b2417;--mut:#7a6e55;--line:#e0d3b5}
[data-theme=dark]{--bg:#0d0d0d;--side:#0d0d0d;--card:#171717;--soft:#202020;--ink:#f5f5f5;--mut:#8f8f8f;--line:#292929}
*{box-sizing:border-box}
[hidden]{display:none!important}
body{margin:0;height:100vh;height:100dvh;display:flex;flex-direction:column;background:var(--bg);color:var(--ink);font-family:Inter,'IBM Plex Sans Arabic',sans-serif;font-size:14px}
header{display:flex;align-items:center;gap:8px;padding:8px 14px;padding-top:calc(8px + env(safe-area-inset-top));border-bottom:1px solid var(--line);background:var(--side);flex:none;flex-wrap:wrap}
header b{flex:1;min-width:90px;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
button,a.btn{cursor:pointer;border:1px solid var(--line);background:var(--card);color:inherit;border-radius:8px;padding:6px 12px;font:inherit;font-size:12.5px;font-weight:600;display:inline-flex;align-items:center;gap:6px;text-decoration:none}
button.solid{background:var(--ink);color:var(--bg);border-color:var(--ink)}
svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}
.pva{position:relative;display:grid;place-items:center;width:22px;height:22px;border-radius:50%;overflow:hidden;background:var(--ink);color:var(--bg);font-size:10px;font-weight:700;flex:none}
.pva img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;background:#fff}
iframe{flex:1;width:100%;border:0;display:block;background:var(--bg)}
#toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:var(--ink);color:var(--bg);padding:8px 16px;border-radius:999px;font-weight:600;opacity:0;pointer-events:none;transition:opacity .2s}
#toast.on{opacity:1}
.sh-bg{position:fixed;inset:0;z-index:40;background:rgba(0,0,0,.45);display:grid;place-items:center;padding:16px}
.sh-box{width:100%;max-width:440px;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:18px;box-shadow:0 20px 44px -16px rgba(0,0,0,.4)}
.sh-box h3{margin:0 0 10px;font-size:16px}
.sh-row{display:flex;gap:8px;align-items:center}
.sh-row input{flex:1;min-width:0;padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:var(--bg);color:var(--ink);font:inherit;font-size:13px;direction:ltr}
</style></head><body>
<header>
  <a class="btn" href="/"><svg viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg><span>sinusale</span></a>
  <b dir="auto">${name}</b>
  ${uid > 0 ? `<a class="btn" href="/profile?uid=${uid}">${av}<span dir="auto">${author}</span></a>` : ""}
  <button class="solid" id="shareBtn"><svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98"/></svg><span id="shareTxt">مشاركة</span></button>
</header>
<iframe id="fr" sandbox="allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox" referrerpolicy="no-referrer"></iframe>
<div class="sh-bg" id="shPop" hidden><div class="sh-box"><h3 id="shTtl"></h3><div class="sh-row"><input id="shIn" readonly><button class="solid" id="shCp"></button><button id="shCl">✕</button></div></div></div>
<div id="toast"></div>
<script>
var lang='ar';
try{
  lang=localStorage.getItem('lang')||'ar';
  if({ar:1,fr:1,en:1}[lang]){document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';}
  var th=localStorage.getItem('site_theme')||localStorage.getItem('theme')||'light';
  if({light:1,cream:1,dark:1}[th])document.documentElement.dataset.theme=th;
  document.getElementById('shareTxt').textContent=lang==='fr'?'Partager':lang==='en'?'Share':'مشاركة';
}catch(e){}
function toast(m){var t=document.getElementById('toast');t.textContent=m;t.classList.add('on');setTimeout(function(){t.classList.remove('on');},2000);}
var CODE=${codeJson},PNAME=${nameJson},PID=${idJson};
var st=getComputedStyle(document.documentElement);
var vars=':root{--bg:'+st.getPropertyValue('--bg')+';--card:'+st.getPropertyValue('--card')+';--soft:'+st.getPropertyValue('--soft')+';--ink:'+st.getPropertyValue('--ink')+';--mut:'+st.getPropertyValue('--mut')+';--line:'+st.getPropertyValue('--line')+';}';
document.getElementById('fr').srcdoc='<!doctype html><html dir="'+(document.documentElement.dir||'rtl')+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>'+vars+'body{margin:0;font-family:Inter,sans-serif;background:var(--bg);color:var(--ink)}</style></head><body>'+CODE+'</body></html>';
document.getElementById('shareBtn').onclick=function(){
  var p=document.getElementById('shPop'),i=document.getElementById('shIn'),cp=document.getElementById('shCp');
  document.getElementById('shTtl').textContent=PNAME;
  i.value=location.href;
  cp.textContent=lang==='fr'?'Copier':lang==='en'?'Copy':'نسخ الرابط';
  p.hidden=false;i.select();
  cp.onclick=function(){
    i.select();
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(i.value).catch(function(){document.execCommand('copy');});
    else document.execCommand('copy');
    cp.textContent='✅';toast('✅');
  };
  document.getElementById('shCl').onclick=function(){p.hidden=true;};
  p.onclick=function(e){if(e.target===p)p.hidden=true;};
};
</script></body></html>`;
}
