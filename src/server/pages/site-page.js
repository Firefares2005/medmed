import { ICON } from '../modules/icon-data.js';
import { TOOLS_CSS, TOOLS_HTML, TOOLS_JS } from './tools-page.js';
import { TOOLS_CLEAN_CSS } from '../modules/tools-clean.js';
import { ACCOUNT_CSS, ACCOUNT_HTML, ACCOUNT_JS } from './account-page.js';
import { ECG_CSS, ECG_HTML, ECG_JS } from './ecg-page.js';
import { DRUGS_CSS, DRUGS_JS } from './drugs-page.js';
import { PLG_CSS, PLG_HTML, PLG_JS } from './plugins-page.js';
import { QX_CSS, QX_JS } from '../modules/quiz-extras.js';
import { LAB_CSS, LAB_HTML, LAB_JS } from './lab-page.js';
import { SUB_CSS, SUB_HTML, SUB_JS } from './subscribe-page.js';
import { SESSION_CSS, SESSION_HTML, SESSION_JS } from './session-page.js';
import { MONACO_CSS, MONACO_JS } from '../modules/plugins-monaco.js';
import { ICONS_JS } from '../modules/plugins-icons.js';
import { SANDBOX_JS } from '../modules/plugins-sandbox.js';
import { WS_CSS, WS_HTML, WS_JS } from './workspace-page.js';
import { FEED_CSS, FEED_HTML, FEED_JS } from './feed-page.js';
import { UI_CSS, UI_JS } from '../modules/ui-clean.js';
import { RT_CSS, RT_JS } from '../modules/reader-tools.js';
import { SNOW_CSS, SNOW_JS } from './snow-page.js';
import { SIM_CSS, SIM_JS } from '../modules/ecos-sim.js';
import { LIB_CSS, LIB_HTML, LIB_JS } from './library-page.js';
import { QU_CSS, QU_HTML, QU_JS } from './qupload-page.js';
import { CLAUDE_CSS, CLAUDE_JS } from '../modules/claude-ui.js';

export const SITE_HTML = String.raw`<!doctype html><html lang="ar" dir="rtl" data-theme="light"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>sinusale</title>
<link rel="icon" type="image/png" href="data:image/png;base64,${ICON}">
<link rel="apple-touch-icon" href="data:image/png;base64,${ICON}">
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=IBM+Plex+Sans+Arabic:wght@400;600;700&display=swap" rel="stylesheet">
<style>
:root{--bg:#fff;--side:#f8f8f8;--card:#fff;--soft:#f3f3f3;--ink:#111;--mut:#737373;--line:#e7e7e7;--ok:#15803d;--no:#c0362c;--ease:cubic-bezier(.2,.8,.2,1);--spring:cubic-bezier(.34,1.56,.64,1)}
[data-theme=cream]{--bg:#f6efdf;--side:#f0e7d2;--card:#fcf7ea;--soft:#ede3cb;--ink:#2b2417;--mut:#7a6e55;--line:#e0d3b5}
[data-theme=dark]{--bg:#0d0d0d;--side:#0d0d0d;--card:#171717;--soft:#202020;--ink:#f5f5f5;--mut:#8f8f8f;--line:#292929;--ok:#4ade80;--no:#f87171}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html{-webkit-text-size-adjust:100%}
body{margin:0;height:100vh;height:100dvh;display:flex;overflow:hidden;background:var(--bg);color:var(--ink);font-family:Inter,'IBM Plex Sans Arabic',sans-serif;font-size:14px;line-height:1.45}
button,input,textarea{font:inherit;color:inherit}
button{position:relative;overflow:hidden;cursor:pointer;border:1px solid var(--line);background:var(--card);border-radius:999px;padding:6px 12px;transition:transform .25s var(--spring),border-color .2s,background-color .2s,color .2s,box-shadow .25s,opacity .2s}
button:active:not(:disabled){transform:scale(.96)}
button:focus-visible,input:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
button:disabled{opacity:.35;cursor:default}
button.on,button.solid{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.rp{position:absolute;border-radius:50%;background:currentColor;opacity:.14;pointer-events:none;transform:scale(0);animation:ripple .55s ease-out forwards}
[hidden]{display:none!important}
svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;vertical-align:middle;flex:none}
aside{width:64px;flex:none;background:var(--side);border-inline-end:1px solid var(--line);display:flex;flex-direction:column;align-items:center;gap:12px;padding:12px 8px;transition:width .35s var(--ease)}
aside button{display:flex;align-items:center;justify-content:center;gap:10px;min-width:44px;height:44px;padding:0 12px;white-space:nowrap;animation:up .5s var(--ease) backwards}
aside button:nth-child(2){animation-delay:.05s}aside button:nth-child(3){animation-delay:.1s}aside button:nth-child(4){animation-delay:.15s}aside button:nth-child(5){animation-delay:.2s}aside button:nth-child(6){animation-delay:.25s}
aside svg{transition:transform .35s var(--spring)}
aside span{display:none}
body.wide aside{width:230px;align-items:stretch}
body.wide aside span{display:inline;font-size:14px;animation:fade .4s .1s backwards}
body.wide aside button{justify-content:flex-start}
/* زر الملف الشخصي أسفل الشريط */
aside .me{margin-top:auto;border-color:transparent;background:transparent;padding:0 8px;justify-content:flex-start}
aside .me span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;text-align:start;font-size:13px}
.pav{width:32px;height:32px;min-width:32px;max-width:32px;border-radius:50%;background:var(--ink);color:var(--bg);display:grid;place-items:center;font-weight:700;font-size:14px;line-height:1;overflow:hidden;flex:none;font-style:normal}
.pav img{width:100%;height:100%;object-fit:cover;display:block;border-radius:50%}
.pm{position:fixed;z-index:35;bottom:68px;inset-inline-start:8px;width:260px;max-width:calc(100vw - 16px);background:var(--card);border:1px solid var(--line);border-radius:16px;padding:6px;box-shadow:0 18px 40px -18px rgba(0,0,0,.4);animation:rise .25s var(--ease) backwards}
.pm .ph{display:flex;align-items:center;gap:10px;padding:8px 10px}
.pm .ph .pav{width:38px;height:38px;min-width:38px;max-width:38px;font-size:16px}
.pm .ph div{min-width:0}
.pm .ph b{display:block;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pm .ph small{display:block;color:var(--mut);font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pm hr{border:0;border-top:1px solid var(--line);margin:6px 2px}
.pm .it{display:flex;align-items:center;gap:10px;width:100%;border:0;background:transparent;border-radius:10px;padding:10px 12px;font-size:14px;text-align:start}
.pm .it:hover{background:var(--soft)}
.pm .lr{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:6px 12px}
.pm .lr>span{display:flex;align-items:center;gap:10px;font-size:14px}
main{flex:1;min-width:0;display:flex;flex-direction:column}
header{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 14px;border-bottom:1px solid var(--line)}
#title{font-size:17px;letter-spacing:-.2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
header .chips{gap:6px;flex-wrap:nowrap;flex:none}
.group{display:flex;gap:2px;border:1px solid var(--line);border-radius:999px;padding:3px}
.group button{border:0;padding:4px 9px;font-size:12px;font-weight:600;display:grid;place-items:center}
#panes{flex:1;min-height:0;position:relative}
.pane{position:absolute;inset:0;overflow:auto;display:none;-webkit-overflow-scrolling:touch}
.pane.on{display:block;animation:up .4s var(--ease) backwards}
iframe{width:100%;height:100%;border:0;display:block;animation:fade .5s backwards}
.wrap{max-width:1100px;margin:0 auto;padding:14px 16px 24px}
h1{font-size:22px;line-height:1.2;margin:0;letter-spacing:-.3px;animation:up .45s var(--ease) backwards}
.hd{display:flex;align-items:baseline;gap:10px;margin:2px 0 2px}
.hd b{font-size:13px}
.sub{font-size:13px;margin-bottom:2px}
.mut{color:var(--mut)}
.chips{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.chips button{font-size:13px;padding:5px 12px}
.crumbs{padding-bottom:10px;margin-bottom:10px;border-bottom:1px solid var(--line);font-weight:600}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px;margin-top:12px}
.card{display:flex;justify-content:space-between;align-items:flex-start;gap:8px;text-align:start;border-radius:16px;padding:14px 16px;min-height:84px;font-size:13px;animation:rise .5s var(--ease) backwards;animation-delay:calc(var(--i,0) * 40ms)}
.card.all{border-inline-start:5px solid var(--ink)}
.card.zero{opacity:.5}
.card b{display:block;font-size:16px;line-height:1.3;margin-bottom:2px}
.badge{background:var(--soft);border:1px solid var(--line);border-radius:999px;padding:2px 10px;font-size:12px;font-weight:700;transition:transform .3s var(--spring),background-color .2s,color .2s}
.sk{min-height:84px;border-radius:16px;border:1px solid var(--line);background:linear-gradient(100deg,var(--card) 30%,var(--soft) 50%,var(--card) 70%);background-size:300% 100%;animation:shine 1.3s linear infinite}
.sk.line{min-height:56px;margin-top:12px}
input{width:100%;max-width:360px;display:block;border:1px solid var(--line);background:var(--card);border-radius:12px;padding:9px 12px;margin:8px 0;font-size:14px;transition:border-color .2s,box-shadow .25s}
input:focus{outline:0;border-color:var(--ink);box-shadow:0 0 0 4px var(--soft)}
.tools{display:flex;gap:10px 14px;align-items:center;flex-wrap:wrap;margin:10px 0 2px}
.sbox{position:relative;flex:1 1 260px;max-width:420px}
.sbox>svg{position:absolute;inset-inline-start:13px;top:50%;transform:translateY(-50%);width:16px;height:16px;color:var(--mut);pointer-events:none}
.sbox input{margin:0;max-width:none;height:38px;padding:0 38px;border-radius:999px;-webkit-appearance:none;appearance:none}
.sbox input::-webkit-search-cancel-button{display:none}
.sbox .x{position:absolute;inset-inline-end:5px;top:50%;transform:translateY(-50%);width:28px;height:28px;padding:0;border:0;background:var(--soft);display:grid;place-items:center}
.sbox .x svg{width:13px;height:13px}
.sbox .x:active:not(:disabled){transform:translateY(-50%) scale(.9)}
.yrs{display:flex;align-items:center;gap:6px;margin-inline-start:auto;max-width:100%;overflow-x:auto;scrollbar-width:none}
.yrs::-webkit-scrollbar{display:none}
.yrs>*{flex:none}
.yrs button{font-size:13px;padding:5px 12px}
.none{grid-column:1/-1;padding:18px 0;text-align:center}
#toast{position:fixed;z-index:40;left:50%;bottom:90px;background:var(--ink);color:var(--bg);border-radius:999px;padding:8px 18px;font-weight:600;max-width:90vw;text-align:center;opacity:0;pointer-events:none;transform:translate(-50%,20px) scale(.9);transition:opacity .25s,transform .35s var(--spring)}
#toast.on{opacity:1;transform:translate(-50%,0) scale(1)}
::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal}
@media(hover:hover){
  .card:hover{border-color:var(--mut);transform:translateY(-3px);box-shadow:0 12px 26px -18px rgba(0,0,0,.35)}
  .card:hover .badge{background:var(--ink);color:var(--bg);transform:scale(1.1)}
  aside button:hover svg{transform:scale(1.2) rotate(-6deg)}
}
@keyframes ripple{to{transform:scale(1);opacity:0}}
@keyframes fade{from{opacity:0}}
@keyframes up{from{opacity:0;transform:translateY(14px)}}
@keyframes rise{from{opacity:0;transform:translateY(22px) scale(.96)}}
@keyframes slide{from{opacity:0;transform:translateX(var(--x,0))}}
@keyframes shine{from{background-position:100% 0}to{background-position:0 0}}
@keyframes qin{from{opacity:0;transform:translateY(30px)}}
@keyframes qout{to{opacity:0;transform:translateY(30px)}}
@keyframes bump{50%{transform:scale(1.2)}}
@keyframes pop{50%{transform:scale(1.025)}}
@keyframes shake{20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}
@keyframes fall{to{transform:translateY(105vh) rotate(720deg);opacity:.2}}
${SESSION_CSS}
${TOOLS_CSS}
${TOOLS_CLEAN_CSS}
${ACCOUNT_CSS}
${ECG_CSS}
${DRUGS_CSS}
${PLG_CSS}
${MONACO_CSS}
${QX_CSS}
${LAB_CSS}
${SUB_CSS}
${WS_CSS}
${FEED_CSS}
${UI_CSS}
${RT_CSS}
${SNOW_CSS}
${SIM_CSS}
${LIB_CSS}
${QU_CSS}
${CLAUDE_CSS}
/* الهاتف و Mini App: الشريط الجانبي يصبح شريطاً سفلياً ثابتاً */
@media(max-width:700px){
  body{flex-direction:column}
  main{order:1}
  aside,body.wide aside{order:2;width:100%;flex-direction:row;align-items:center;justify-content:space-around;gap:2px;overflow-x:auto;scrollbar-width:none;padding:5px 8px calc(5px + env(safe-area-inset-bottom));border-inline-end:0;border-top:1px solid var(--line)}
  aside::-webkit-scrollbar{display:none}
  #wide{display:none}
  aside button,body.wide aside button{flex:1 0 40px;max-width:72px;min-width:40px;height:40px;padding:0;justify-content:center;border-color:transparent;background:transparent}
  aside button.on:not(.solid){background:var(--soft);color:var(--ink);border-color:transparent}
  aside button.solid{background:var(--ink);color:var(--bg)}
  aside span,body.wide aside span{display:none}
  aside .me,body.wide aside .me{margin-top:0;padding:0;justify-content:center}
  .pm{bottom:calc(58px + env(safe-area-inset-bottom));inset-inline-start:10px;width:min(290px,calc(100vw - 20px))}
  header{padding:6px 10px}
  #title{font-size:16px}
  .wrap{padding:10px 12px 16px}
  h1{font-size:20px}
  .grid{grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin-top:10px}
  .card{padding:12px;min-height:72px}
  .card b{font-size:15px}
  input{font-size:16px;max-width:none}
  #toast{bottom:80px}
  .sbox{flex:1 1 100%;max-width:none}
  .yrs{margin-inline-start:0;width:100%}
}
@media(max-width:380px){.grid{grid-template-columns:1fr 1fr}.group button{padding:4px 7px}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
aside button[hidden],body.wide aside button[hidden]{display:none}
.hm{max-width:680px;margin:0 auto;padding:14vh 16px 24px;text-align:center}
.hm h1{font-weight:500;margin-bottom:24px}
.cmp{display:flex;gap:8px;align-items:flex-end;border:1px solid var(--line);border-radius:20px;padding:12px;background:var(--card)}
.cmp textarea{flex:1;border:0;outline:0;background:transparent;color:var(--ink);font:inherit;resize:none;min-width:0}
.cmp button{width:40px;height:40px;border-radius:12px;background:var(--ink);color:var(--bg)}
.hch{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:16px}
.hch button{border:1px solid var(--line);border-radius:999px;padding:8px 14px}
.sk-f{display:flex;flex-direction:column;gap:10px}.sk-f input,.sk-f textarea{border:1px solid var(--line);border-radius:12px;padding:10px;background:var(--card);color:var(--ink);font:inherit}.sk-f button{border:1px solid var(--line);border-radius:12px;padding:8px 14px}#skList div{display:flex;gap:8px;margin-top:8px;align-items:center}#skList span{flex:1}
</style></head><body>
<aside>
  <button id="wide" aria-label="menu"></button>
  <button id="new" class="solid"></button>
  <button data-p="feed"></button>
  <button data-p="lib"></button>
  <button data-p="con"></button>
  <button data-p="skill"></button>
  <button data-p="flow"></button>
  <button data-p="plug"></button>
  <button data-p="tools" hidden></button>
  <button data-p="mind" hidden></button>
  <button data-p="lab" hidden></button>
  <button data-p="ws" hidden></button>
  <button data-p="up" hidden></button>
  <button id="me" class="me" aria-haspopup="true"></button>
</aside>
<div class="pm" id="pm" hidden>
  <div class="pmh" id="pHead" dir="auto"></div>
  <button class="it" id="pSet"></button>
  <button class="it" id="pLang" data-keep="1"></button>
  <div class="lr" id="pLangRow" hidden>
    <div class="group" id="langs" dir="ltr"><button data-l="ar">AR</button><button data-l="fr">FR</button><button data-l="en">EN</button></div>
  </div>
  <button class="it" id="pHelp" data-keep="1"></button>
  <div class="phelp" id="pHelpBox" hidden></div>
  <hr>
  <button class="it" id="pSub"></button>
  <button class="it" id="pApp"></button>
  <hr>
  <button class="it" id="pOut"></button>
</div>
<main>
  <header><b id="title"></b><div class="chips">
    <div class="group" dir="ltr"><button data-t="light"></button><button data-t="cream"></button><button data-t="dark"></button></div>
  </div></header>
  <div id="panes">
    <section class="pane" id="p-home"><div class="hm"><h1>ماذا نفعل اليوم؟</h1><div class="cmp"><textarea id="hsay" rows="2" dir="auto" aria-label="رسالتك" placeholder="اكتب ما تريد..."></textarea><button id="hsend" aria-label="إرسال">↑</button></div><div class="hch"><button data-go="qb">بنك الأسئلة</button><button data-go="tools">الاستوديو</button><button data-go="mind">الخرائط الذهنية</button></div></div></section>
    <section class="pane" id="p-con"><div class="wrap"><h2>Connectors</h2><p class="hsub">ربط المنصة بخدماتك وبياناتك</p><p class="hsub">قريباً</p></div></section>
    <section class="pane" id="p-skill"><div class="wrap sk-f"><h2>Skills</h2><input id="skName" dir="ltr" placeholder="name (a-z, 0-9, -)" aria-label="اسم المهارة"><input id="skDesc" placeholder="الوصف" aria-label="الوصف"><textarea id="skBody" rows="6" dir="auto" placeholder="التعليمات" aria-label="التعليمات"></textarea><button id="skSave">حفظ</button><div id="skList"></div></div></section>
    <section class="pane" id="p-flow"><div class="wrap"><h2>Workflows</h2><p class="hsub">خطوات مترابطة في محرر بصري</p><p class="hsub">قريباً</p></div></section>
    <section class="pane" id="p-qb"><div class="wrap" id="home"></div></section>
    <section class="pane on" id="p-tools">${TOOLS_HTML}</section>
    <section class="pane" id="p-mind"></section>
    <section class="pane" id="p-plug">${PLG_HTML}</section>
    <section class="pane" id="p-lab">${LAB_HTML}</section>
    <section class="pane" id="p-ws">${WS_HTML}</section>
    <section class="pane" id="p-feed">${FEED_HTML}</section>
    <section class="pane" id="p-lib">${LIB_HTML}</section>
    <section class="pane" id="p-up">${QU_HTML}</section>
  </div>
</main>
${SESSION_HTML}
<div id="toast" role="status"></div>
${SUB_HTML}
${ACCOUNT_HTML}
<script>
var BOT='__BOT__',TW=window.Telegram&&Telegram.WebApp;
/* قاعدة بيانات ECOS (قراءة عامة عبر Proxy الخادم) */
var SB='/api/sb/';
function $(i){return document.getElementById(i);}
function all(s,f){Array.prototype.forEach.call(document.querySelectorAll(s),f);}
function get(k){try{return localStorage.getItem(k)||'';}catch(e){return '';}}
function set(k,v){try{localStorage.setItem(k,v);}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function ic(d){return '<svg viewBox="0 0 24 24"><path d="'+d+'"/></svg>';}
function btn(p,cls,html,fn){var b=document.createElement('button');b.className=cls;b.innerHTML=html;b.onclick=fn;p.appendChild(b);return b;}
function el(p,tag,cls,html){var e=document.createElement(tag);e.className=cls;e.innerHTML=html||'';p.appendChild(e);return e;}
function still(){return get('pf_calm')==='1'||(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches);}
function rtl(){return document.documentElement.dir==='rtl';}
function hap(type){if(get('pf_hap')==='0')return;try{if(TW&&TW.initData){if(type==='tap')TW.HapticFeedback.selectionChanged();else TW.HapticFeedback.notificationOccurred(type);}}catch(e){}}
var toastT;
function toast(m){var t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove('on');},2200);}
var I={panel:'M4 4h16v16H4zM9 4v16',plus:'M12 5v14M5 12h14',map:'M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4',cup:'M8 4h8v5a4 4 0 0 1-8 0zM12 13v5M8 20h8',user:'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M4 21a8 8 0 0 1 16 0',sun:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M5 19l1-1M18 6l1-1',coffee:'M5 9h11v6a5 5 0 0 1-11 0zM16 10h2a2.5 2.5 0 0 1 0 5h-2M8 3v3M12 3v3',moon:'M20 13A8 8 0 1 1 11 4a6 6 0 0 0 9 9',bolt:'M13 2L4 14h7l-1 8 9-12h-7z',up:'M12 16V4M7 9l5-5 5 5M4 20h16',doc:'M9 4h6v3H9zM7 6H5v14h14V6h-2M8 12h8M8 16h5',send:'M5 12h14M13 6l6 6-6 6',mic:'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 11a6 6 0 0 0 12 0M12 17v4',x:'M6 6l12 12M18 6L6 18',globe:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',out:'M9 4H5v16h4M16 8l4 4-4 4M20 12H9',heart:'M12 21s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z',steth:'M6 3v6a4 4 0 0 0 8 0V3M10 13v2a5 5 0 0 0 10 0v-2M20 11a2 2 0 1 0 0 4 2 2 0 0 0 0-4'};
var K='title,new,mind,ch,acc,faculty,year,subject,lesson,sub,all,years,prev,next,join,out,name,code,question,single,multi,check,load,empty,fail,quota,guest,finish,score,retry,redo,search,close,clear,none,tools,upload,paste,extra,answer,send,login,running,noSrc'.split(',');
var L={
ar:'sinusale|جلسة جديدة|الخرائط|التحديات|حسابي|اختر الكلية|اختر السنة|اختر المادة|اختر الدرس|تدرّب على درس واحد أو كل أسئلة المادة|كل الأسئلة|السنوات|السابق|التالي|دخول التحدي|تسجيل الخروج|اسمك في الترتيب|رمز التحدي|سؤال|إجابة واحدة|عدة إجابات|تحقق|جارٍ التحميل…|لا توجد أسئلة هنا|تعذر التحميل|انتهى حدك اليومي، يتجدد غداً|تتصفح كزائر. الدخول بتلجرام اختياري ويضيف اشتراكك وخرائطك السحابية.|إنهاء|نتيجتك|أعد الأخطاء|إعادة الجلسة|ابحث…|إغلاق|مسح|لا توجد نتائج|الأدوات|رفع ملف|لصق نص|تفاصيل إضافية (اختياري)|اكتب إجابتك أو أمراً…|إرسال|سجّل الدخول بتلجرام من «حسابي» لاستعمال الأدوات|جارٍ التنفيذ…|ارفع ملفاً أو الصق نصاً أولاً',
fr:'sinusale|Nouvelle session|Cartes mentales|Défis|Mon compte|Choisir la faculté|Choisir l’année|Choisir le module|Choisir le cours|Un cours précis ou toutes les questions du module|Toutes les questions|Années|Précédent|Suivant|Rejoindre|Déconnexion|Votre nom|Code du défi|Question|Choix unique|Choix multiple|Valider|Chargement…|Aucune question|Échec du chargement|Limite du jour atteinte|Mode invité. La connexion Telegram est facultative.|Terminer|Votre score|Revoir les erreurs|Recommencer|Rechercher…|Fermer|Effacer|Aucun résultat|Outils|Importer|Coller un texte|Détails (optionnel)|Votre réponse ou une commande…|Envoyer|Connectez-vous avec Telegram dans « Compte »|En cours…|Importez un fichier ou collez un texte',
en:'sinusale|New session|Mind maps|Challenges|Account|Select faculty|Select year|Select subject|Select lesson|Practice one lesson or every question in the subject|All questions|Years|Previous|Next|Join|Sign out|Your name|Challenge code|Question|Single choice|Multiple choice|Validate|Loading…|No questions here|Could not load|Daily limit reached|Browsing as guest. Telegram sign-in is optional.|Finish|Your score|Retry mistakes|Restart|Search…|Close|Clear|No results|Tools|Upload|Paste text|Extra details (optional)|Your answer or a command…|Send|Sign in with Telegram in Account|Working…|Upload a file or paste text first'};
/* نصوص إضافية (الجلسات + ECOS) */
var XL={
mode:{ar:'اختر نوع الجلسة',fr:'Choisir le type de session',en:'Choose a session type'},
modeSub:{ar:'ابدأ ببنك الأسئلة أو بالامتحان التطبيقي',fr:'Banque de questions ou examen pratique',en:'Question bank or practical exam'},
qbank:{ar:'بنك الأسئلة',fr:'Banque de questions',en:'Question bank'},
qbankD:{ar:'أسئلة QCM حسب الكلية والسنة والمادة والدرس',fr:'QCM par faculté, année, module et cours',en:'MCQs by faculty, year, subject and lesson'},
ecos:{ar:'بنك الامتحان التطبيقي(ECOS)',fr:'banque d’examen pratique (ECOS)',en:'bank of Practical exam (ECOS)'},
ecosD:{ar:'حالات سريرية بأسئلة متعددة وإجاباتها',fr:'Cas cliniques avec questions et réponses',en:'Clinical cases with questions and answers'},
ecoYear:{ar:'اختر سنة الامتحان',fr:'Choisir l’année de l’examen',en:'Select exam year'},
ecoCase:{ar:'اختر الحالة',fr:'Choisir le cas',en:'Select a case'},
cases:{ar:'حالة',fr:'cas',en:'cases'},
case:{ar:'الحالة السريرية',fr:'Cas clinique',en:'Clinical case'},
reveal:{ar:'اكشف الإجابة',fr:'Afficher la réponse',en:'Show answer'},
solution:{ar:'الإجابة',fr:'Réponse',en:'Answer'},
iRight:{ar:'أجبت صح',fr:'J’avais juste',en:'I was right'},
iWrong:{ar:'أخطأت',fr:'Je me suis trompé',en:'I was wrong'},
subj:{ar:'المادة',fr:'Module',en:'Subject'},
state:{ar:'الولاية',fr:'Wilaya',en:'State'},
noEco:{ar:'لا توجد حالات ECOS بعد',fr:'Aucun cas ECOS pour le moment',en:'No ECOS cases yet'},
qn:{ar:'سؤال',fr:'questions',en:'questions'},
again:{ar:'إعادة المحاولة',fr:'Réessayer',en:'Try again'},
grade:{ar:'السنة الدراسية',fr:'Année d’étude',en:'Study year'}
};
function xt(k){return tr(XL[k]);}
function detect(){var c=((TW&&TW.initDataUnsafe&&TW.initDataUnsafe.user&&TW.initDataUnsafe.user.language_code)||navigator.language||'ar').slice(0,2).toLowerCase();return L[c]?c:'ar';}
var lang=get('lang')||detect(),T={},TOK=get('tok');
function tr(o){return o[lang]||o.ar;}
function guest(){return TOK.charAt(0)==='-';}
function post(url,body){return fetch(url,{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+TOK},body:JSON.stringify(body)}).then(function(r){return r.json().then(function(j){if(!r.ok){j.status=r.status;throw j;}return j;});});}
function sb(path){return fetch(SB+path).then(function(r){if(!r.ok)throw new Error(r.status);return r.json();});}
function keep(j){TOK=j.token;set('tok',TOK);set('uname',j.user.name);var pu=tgUser().photo_url||(j.user&&j.user.photo_url);if(pu)set('uphoto',pu);try{profile();}catch(e){}}
function asGuest(n){return post('/api/auth/guest',{name:n||'',token:TOK}).then(keep);}

/* الملف الشخصي (أسفل الشريط الجانبي) */
function tgUser(){return (TW&&TW.initDataUnsafe&&TW.initDataUnsafe.user)||{};}
function avatar(){
  var u=tgUser(),nm=get('uname')||u.first_name||'?',ch=String(nm).trim().charAt(0).toUpperCase()||'?',ph=guest()?'':(u.photo_url||get('uphoto'));
  return ph?'<img src="'+esc(ph)+'" alt="'+esc(ch)+'" referrerpolicy="no-referrer" onerror="this.parentNode.textContent=this.alt">':esc(ch);
}
function profile(){
  var u=tgUser(),nm=get('uname')||u.first_name||tr({ar:'زائر',fr:'Invité',en:'Guest'}),g=guest();
  var sub=g?tr({ar:'زائر',fr:'Invité',en:'Guest'}):(u.username?'@'+u.username:'Telegram');
  $('me').innerHTML='<b class="pav">'+avatar()+'</b><span dir="auto">'+esc(nm)+'</span>';
  $('me').title=nm;$('me').setAttribute('aria-label',nm);
  try{pmFill();}catch(e){console.error(e);}
}

function theme(t,e){
  function apply(){
    document.documentElement.setAttribute('data-theme',t);set('site_theme',t);
    set('mmtheme',t==='dark'?'dark':'light');set('mmbg',JSON.stringify({light:t==='light'?'#ffffff':'',dark:''}));
    set('ch_theme',{light:'white',cream:'cream',dark:'black'}[t]);
    all('[data-t]',function(b){b.classList.toggle('on',b.dataset.t===t);});
    try{if(TW&&TW.initData){var c=getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();TW.setHeaderColor(c);TW.setBackgroundColor(c);}}catch(x){}
  }
  if(!e||!document.startViewTransition||still())return apply();
  var x=e.clientX,y=e.clientY,R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
  document.startViewTransition(apply).ready.then(function(){
    document.documentElement.animate({clipPath:['circle(0px at '+x+'px '+y+'px)','circle('+R+'px at '+x+'px '+y+'px)']},{duration:550,easing:'ease-in-out',pseudoElement:'::view-transition-new(root)'});
  });
}
function setLang(l){
  lang=L[l]?l:'ar';set('lang',lang);L[lang].split('|').forEach(function(v,i){T[K[i]]=v;});
  document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  document.title='sinusale';
  all('[data-l]',function(b){b.classList.toggle('on',b.dataset.l===lang);});
  all('[data-k]',function(e){e.textContent=T[e.dataset.k];});
  $('title').textContent=T.title;
  toolsLang();accLang();ecgLang();drgLang();plgLang();labLang();wsLang();fdLang();libLang();quLang();
  try{subLang();}catch(e){console.error(e);}
  $('new').innerHTML=ic(I.plus)+'<span>'+T['new']+'</span>';$('new').title=T['new'];
  [['tools','bolt'],['mind','map']].forEach(function(a){var b=document.querySelector('[data-p='+a[0]+']');b.innerHTML=ic(I[a[1]])+'<span>'+T[a[0]]+'</span>';b.title=T[a[0]];b.setAttribute('aria-label',T[a[0]]);});
  var lb=document.querySelector('[data-p=lib]');if(lb){var lt0=tr({ar:'مكتبتي',fr:'Bibliothèque',en:'Library'});lb.innerHTML=ic('M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z')+'<span>'+esc(lt0)+'</span>';lb.title=lt0;lb.setAttribute('aria-label',lt0);}
  navLang();
  profile();
  all('iframe',function(f){try{f.contentWindow.postMessage({lang:lang,dir:document.documentElement.dir},'*');}catch(e){}});
  draw();
  if(Z&&!$('quiz').hidden){nav();var cr=Z.rows[Z.i];if(Z.end)result(1);else if(cache[cr.id])paint(cache[cr.id],0);}
}

function navLang(){
  [['feed','M11 4a7 7 0 1 0 0 14a7 7 0 0 0 0-14zM20 20l-4-4','Search'],['lib','M4 4h4v16H4zM10 4h4v16h-4zM16 5l4 1-3 14-4-1','Your library'],['con','M9 3v6M15 3v6M6 9h12v3a6 6 0 0 1-12 0zM12 18v3','Connectors'],['skill','M7 3h10v18H7zM10 8h4M10 12h4','Skills'],['flow','M4 4h6v6H4zM14 14h6v6h-6zM10 7h7v7','Workflows'],['plug','M8 6l-6 6 6 6M16 6l6 6-6 6','Artifacts']].forEach(function(a){var b=document.querySelector('[data-p='+a[0]+']');b.innerHTML=ic(a[1])+'<span>'+a[2]+'</span>';b.title=a[2];b.setAttribute('aria-label',a[2]);});
}

function skApi(d){return post('/api/skills',d);}
function skErr(){toast('تعذر: سجّل الدخول وتأكد من الاسم والتعليمات');}
function skLoad(){skApi({act:'list'}).then(function(r){var L=$('skList');L.textContent='';(r.items||[]).forEach(function(x){
  var d=el(L,'div','');el(d,'span','').textContent='/'+x.name+'  '+x.descr;
  btn(d,'','استعمال',function(){pane('home');$('hsay').value='/'+x.name+' ';$('hsay').focus();});
  btn(d,'','تعديل',function(){$('skName').value=x.name;$('skDesc').value=x.descr;$('skBody').value=x.body;});
  btn(d,'','حذف',function(){skApi({act:'del',id:x.id}).then(skLoad,skErr);});
});},skErr);}

/* التنقل */
var ready,mindOn;
function pane(p){
  if(p==='acc'){openSettings('acc');return;}
  var same=($('p-'+p)&&$('p-'+p).classList.contains('on'));
  if($('quiz')&&!$('quiz').hidden)try{closeQuiz();}catch(e){}
  if($('subx')&&!$('subx').hidden)$('subx').hidden=true;
  all('.pane',function(x){
    if(x.id==='p-'+p){
      if(same&&!still()){x.classList.remove('on');void x.offsetWidth;}
      x.classList.add('on');
      x.scrollTop=0;
    }else x.classList.remove('on');
  });
  all('[data-p]',function(b){b.classList.toggle('on',b.dataset.p===p);});
  ready.then(function(){
    if(p==='tools'){
      if($('tmodal'))$('tmodal').hidden=true;
      if(typeof tgo==='function')tgo('out');
      if($('tbody'))$('tbody').scrollTop=0;
    }
    if(p==='mind'){
      if(!mindOn||same){mindOn=1;$('p-mind').innerHTML='<iframe src="/mind?lang='+lang+'"></iframe>';}
    }
    if(p==='plug'){
      if(typeof plgPU!=='undefined')plgPU=null;
      if(typeof plgClose==='function')plgClose();
      else plgShow();
      if($('plgList'))$('plgList').scrollTop=0;
    }
    if(p==='lab'){
      if(same&&typeof LB!=='undefined')LB.sig='';
      labDraw();
    }
    if(p==='ws'){
      wsShow();
      if($('wsHome'))$('wsHome').scrollTop=0;
    }
    if(p==='feed'){
      var fov=document.getElementById('fdOv')||document.querySelector('.fd-ov:not([hidden])');
      if(fov)fov.hidden=true;
      if($('fdZoom'))$('fdZoom').hidden=true;
      fdShow();
      if($('fdList'))$('fdList').scrollTop=0;
    }
    if(p==='up')quShow();
    if(p==='lib'){
      libShow();
      if($('p-lib'))$('p-lib').scrollTop=0;
    }
  });
}
window.onTg=function(u){if(u&&u.photo_url)set('uphoto',u.photo_url);post('/api/auth/tg',u).then(function(j){set('loggedout','');keep(j);location.reload();}).catch(function(){toast(T.fail);});};

/* دوال واجهة مشتركة */
function card(g,name,count,cls,fn,unit){
  var b=btn(g,'card '+cls+(count===0?' zero':''),'<div><b dir="auto">'+esc(name)+'</b>'+(count===null?'':'<span class="mut">'+count+' '+(unit||'QCM')+'</span>')+'</div>'+(count===null?'':'<span class="badge">'+count+'</span>'),function(){hap('tap');fn();});
  b.style.setProperty('--i',Math.min(g.children.length-1,14));
}
function norm(s){return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064B-\u065F]/g,'');}
function search(h,g){
  var bar=el(h,'div','tools'),box=el(bar,'div','sbox',ic('M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M21 21l-4.3-4.3')+'<input type="search" dir="auto" enterkeyhint="search" autocomplete="off"><button class="x" type="button"></button>');
  var i=box.querySelector('input'),x=box.querySelector('.x'),none=el(g,'p','mut none');
  i.placeholder=T.search;i.setAttribute('aria-label',T.search);i.value=S.q;none.textContent=T.none;none.hidden=true;
  x.innerHTML=ic('M6 6l12 12M18 6L6 18');x.setAttribute('aria-label',T.clear);
  function filter(){
    var q=norm(S.q),v=0;x.hidden=!S.q;
    Array.prototype.forEach.call(g.children,function(c){
      if(c===none)return;
      c.hidden=!c.classList.contains('all')&&norm(c.dataset.s||c.querySelector('b').textContent).indexOf(q)<0;
      if(!c.hidden)v++;
    });
    none.hidden=!!v||!S.q;
  }
  i.oninput=function(){S.q=i.value;filter();};
  x.onclick=function(){S.q='';i.value='';filter();i.focus();};
  filter.bar=bar;
  return filter;
}
/* صف أزرار تصفية (ولاية ...) */
function fchips(par,label,vals,key,full,lab,force){
  if(!force&&vals.length<2&&!S[key])return;
  var f=el(par,'div','yrs');
  if(full)f.style.cssText='margin-inline-start:0;flex-basis:100%';
  f.insertAdjacentHTML('beforeend','<span class="mut">'+esc(label)+':</span>');
  [''].concat(vals).forEach(function(v){btn(f,S[key]===v?'on':'',v?esc(lab?lab(v):v):'∗',function(){S[key]=v;draw();});});
}

${SESSION_JS}

${TOOLS_JS}
${ACCOUNT_JS}
${ECG_JS}
${DRUGS_JS}
${ICONS_JS}
${PLG_JS}
${SANDBOX_JS}
${MONACO_JS}
${QX_JS}
${LAB_JS}
${SUB_JS}
${WS_JS}
${FEED_JS}
${UI_JS}
${RT_JS}
${SNOW_JS}
${SIM_JS}
${LIB_JS}
${QU_JS}

$('wide').innerHTML=ic(I.panel);$('back').innerHTML='✕';
all('[data-t]',function(b){b.innerHTML=ic(I[{light:'sun',cream:'coffee',dark:'moon'}[b.dataset.t]]);b.setAttribute('aria-label',b.dataset.t);b.onclick=function(e){theme(b.dataset.t,e);};});
all('[data-l]',function(b){b.onclick=function(){setLang(b.dataset.l);};});
all('[data-p]',function(b){b.onclick=function(){pane(b.dataset.p);};});
$('wide').onclick=function(){document.body.classList.toggle('wide');};
document.querySelector('[data-p=skill]').addEventListener('click',function(){ready.then(skLoad);});
$('skSave').onclick=function(){skApi({act:'save',name:$('skName').value,descr:$('skDesc').value,body:$('skBody').value}).then(function(){toast('تم الحفظ');skLoad();},skErr);};
$('new').onclick=function(){$('hsay').value='';pane('home');};
all('[data-go]',function(b){b.onclick=function(){pane(b.dataset.go);if(b.dataset.go==='qb')ready.then(function(){go('mode');});};});
$('hsend').onclick=function(){var v=$('hsay').value.trim();if(!v)return;pane('tools');var t=$('say');if(t){t.value=v;t.dispatchEvent(new Event('input'));t.focus();}};
var leaving=false;
function logout(){
  if(leaving)return;
  leaving=true;
  $('pm').hidden=true;
  set('loggedout','1');set('tok','');set('uname','');set('uphoto','');
  TOK='';cache={};Z=null;mindOn=0;
  $('p-mind').innerHTML='';$('lw').innerHTML='';
  ready=asGuest().catch(function(){toast(T.fail);});
  ready.then(function(){leaving=false;profile();go('mode');pane('qb');openSettings('acc');});
}
function tgLogin(){
  post('/api/auth/tg',{initData:TW.initData}).then(function(j){
    set('loggedout','');keep(j);cache={};$('lw').innerHTML='';go('mode');account();
  }).catch(function(){toast(T.fail);});
}
$('out').onclick=logout;
/* قائمة الملف الشخصي */
$('me').onclick=function(e){e.stopPropagation();$('pm').hidden=!$('pm').hidden;};
document.addEventListener('click',function(e){if(!e.target.closest('#pm'))$('pm').hidden=true;});
$('pOut').onclick=logout;


/* تأثير الضغط */
document.addEventListener('pointerdown',function(e){
  var b=e.target.closest&&e.target.closest('button');if(!b||b.disabled)return;
  var r=b.getBoundingClientRect(),s=Math.max(r.width,r.height)*2,w=el(b,'i','rp');
  w.style.width=w.style.height=s+'px';w.style.left=(e.clientX-r.left-s/2)+'px';w.style.top=(e.clientY-r.top-s/2)+'px';
  setTimeout(function(){w.remove();},600);
});

function boot(){
  if(TW&&TW.initData){
    TW.ready();TW.expand();
    try{TW.disableVerticalSwipes&&TW.disableVerticalSwipes();}catch(e){}
    try{TW.BackButton.offClick(closeQuiz);TW.BackButton.onClick(closeQuiz);}catch(e){}
    if(!get('loggedout'))return post('/api/auth/tg',{initData:TW.initData}).then(keep);
  }
  if(!TOK)return asGuest();
  return post('/api/qb',{act:'items',step:'faculty'}).catch(function(e){if(e.status!==401)throw e;TOK='';return asGuest();});
}
theme(get('site_theme')||'light');
setLang(lang);
ready=boot();
ready.then(function(){
  go('mode');profile();libLoad();
  var qp=new URLSearchParams(location.search).get('p');
  if(qp==='ecg'){pane('plug');ready.then(function(){plgOpen(PLUGINS[0]);});}
  if(qp==='drugs'){pane('plug');ready.then(function(){plgOpen(PLUGINS[1]);});}
  var qgs=new URLSearchParams(location.search).get('gs');
  if(qgs&&/^[a-z0-9_-]{4,32}$/i.test(qgs)){gsOpenId(qgs);}
},function(){S.err=T.fail;draw();});
${CLAUDE_JS}
</script></body></html>`;