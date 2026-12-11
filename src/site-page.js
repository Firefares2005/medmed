import { ICON } from './icon-data.js';
import { TOOLS_CSS, TOOLS_HTML, TOOLS_JS } from './tools-page.js';
import { ACCOUNT_CSS, ACCOUNT_HTML, ACCOUNT_JS } from './account-page.js';
import { ECG_CSS, ECG_HTML, ECG_JS } from './ecg-page.js';
import { PLG_CSS, PLG_HTML, PLG_JS } from './plugins-page.js';
import { QX_CSS, QX_JS } from './quiz-extras.js';
import { LAB_CSS, LAB_HTML, LAB_JS } from './lab-page.js';
import { SUB_CSS, SUB_HTML, SUB_JS } from './subscribe-page.js';
import { MONACO_CSS, MONACO_JS } from './plugins-monaco.js';
import { ICONS_JS } from './plugins-icons.js';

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
/* اختيار نوع الجلسة: بنك الأسئلة | الامتحان التطبيقي (ECOS) */
.grid.modes{grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}
.card.mode{min-height:112px;align-items:center;padding:18px}
.card.mode svg{width:28px;height:28px}
.card.mode b{font-size:18px;margin-bottom:4px}
/* الحالة السريرية داخل الحل */
.box.case{margin-bottom:10px}
.case summary{cursor:pointer;font-weight:700;font-size:15px}
.case p{font-size:15px;font-weight:400;line-height:1.7}
.case img{display:block;margin:10px auto 0;max-width:100%;width:auto;height:auto;max-height:28vh;object-fit:contain;cursor:zoom-in;border-radius:12px}
.case img.big{max-height:none;cursor:zoom-out}
#quiz{position:fixed;inset:0;z-index:20;background:var(--bg);display:flex;flex-direction:column;animation:qin .35s var(--ease) backwards}
#quiz.out{animation:qout .22s ease-in forwards}
#quiz header{justify-content:flex-start}
#qt{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bump{animation:bump .4s var(--spring)}
#pr{height:3px;flex:none;background:var(--line)}
#pr i{display:block;height:100%;width:0;background:var(--ink);transition:width .5s var(--ease)}
#qb{flex:1;overflow-y:auto;overflow-x:hidden;padding:14px 16px}
.col{max-width:860px;margin:0 auto}
.box{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px}
.box .chips{font-size:12px;font-weight:600;border-bottom:1px solid var(--line);padding-bottom:10px}
.box p{font-size:16px;font-weight:600;white-space:pre-wrap;margin:12px 0 0}
.box img{max-width:100%;border-radius:12px;margin-top:10px;animation:fade .5s backwards}
.opt{display:flex;align-items:center;gap:12px;width:100%;text-align:start;border-radius:14px;padding:11px 14px;margin-top:10px;border-width:2px;font-size:15px}
.opt b{flex:none;width:28px;height:28px;display:grid;place-items:center;border-radius:50%;background:var(--soft);font-size:13px;transition:background-color .2s,color .2s,transform .3s var(--spring)}
.opt.sel{border-color:var(--ink)}
.opt.sel b{background:var(--ink);color:var(--bg);transform:scale(1.1)}
.opt.lock{opacity:.45}
.opt.ok{border-color:var(--ok);color:var(--ok);background:color-mix(in srgb,var(--ok) 9%,var(--card))}
.opt.no{border-color:var(--no);color:var(--no);background:color-mix(in srgb,var(--no) 9%,var(--card))}
.opt.ok b{background:var(--ok);color:var(--bg)}
.opt.no b{background:var(--no);color:var(--bg)}
.opt.solid{justify-content:center;font-weight:700}
.opt.jg{justify-content:center;font-weight:700}
.done .opt:not(.ok):not(.no){opacity:.55}
.in .box{animation:slide .4s var(--ease) backwards}
.in .opt{animation:slide .45s var(--ease) backwards;animation-delay:calc(var(--i,0) * 50ms + 60ms)}
.fx .opt.ok{animation:pop .45s var(--spring)}
.fx .opt.no{animation:shake .45s}
.fx .why{animation:up .5s .15s var(--ease) backwards}
.why{margin-top:10px;white-space:pre-wrap;font-size:14px}
.end{text-align:center;animation:rise .5s var(--ease) backwards}
.ring{position:relative;width:150px;height:150px;margin:12px auto}
.ring svg{width:150px;height:150px;transform:rotate(-90deg);stroke-width:9}
.ring circle:first-child{stroke:var(--line)}
.ring circle:last-child{stroke-dasharray:326.73;stroke-dashoffset:326.73;transition:stroke-dashoffset 1.1s var(--ease)}
.ring b{position:absolute;inset:0;display:grid;place-items:center;font-size:34px}
.end .chips{justify-content:center;border:0;margin-top:10px;font-size:14px}
footer{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 14px;padding-bottom:calc(8px + env(safe-area-inset-bottom));border-top:1px solid var(--line)}
#grid{font-size:13px}
#pal{display:flex;gap:6px;flex-wrap:wrap;max-height:30vh;overflow:auto;padding:10px 14px;border-top:1px solid var(--line);animation:up .3s var(--ease) backwards}
#pal button{font-size:12px;padding:4px 10px}
#pal button.ok{border-color:var(--ok);color:var(--ok)}
#pal button.no{border-color:var(--no);color:var(--no)}
#pal button.on{background:var(--ink);border-color:var(--ink);color:var(--bg)}
#toast{position:fixed;z-index:40;left:50%;bottom:90px;background:var(--ink);color:var(--bg);border-radius:999px;padding:8px 18px;font-weight:600;max-width:90vw;text-align:center;opacity:0;pointer-events:none;transform:translate(-50%,20px) scale(.9);transition:opacity .25s,transform .35s var(--spring)}
#toast.on{opacity:1;transform:translate(-50%,0) scale(1)}
.fall{position:fixed;z-index:30;top:-14px;width:8px;height:14px;border-radius:2px;pointer-events:none;animation:fall 2s ease-in forwards}
::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal}
@media(hover:hover){
  .card:hover{border-color:var(--mut);transform:translateY(-3px);box-shadow:0 12px 26px -18px rgba(0,0,0,.35)}
  .card:hover .badge{background:var(--ink);color:var(--bg);transform:scale(1.1)}
  .opt:not(.solid):hover{border-color:var(--mut);transform:translateY(-2px)}
  .opt.ok:hover{border-color:var(--ok)!important}.opt.no:hover{border-color:var(--no)!important}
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
${TOOLS_CSS}
${ACCOUNT_CSS}
${ECG_CSS}
${PLG_CSS}
${MONACO_CSS}
${QX_CSS}
${LAB_CSS}
${SUB_CSS}
/* الهاتف و Mini App: الشريط الجانبي يصبح شريطاً سفلياً ثابتاً */
@media(max-width:700px){
  body{flex-direction:column}
  main{order:1}
  aside,body.wide aside{order:2;width:100%;flex-direction:row;align-items:center;justify-content:space-around;gap:4px;padding:5px 10px calc(5px + env(safe-area-inset-bottom));border-inline-end:0;border-top:1px solid var(--line)}
  #wide{display:none}
  aside button,body.wide aside button{flex:1;max-width:84px;min-width:0;height:40px;padding:0;justify-content:center;border-color:transparent;background:transparent}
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
  .grid.modes{grid-template-columns:1fr}
  .card{padding:12px;min-height:72px}
  .card b{font-size:15px}
  input{font-size:16px;max-width:none}
  #qb{padding:10px 12px}
  .box{padding:14px}
  .box p{font-size:15px}
  .case img{max-height:24vh}
  .case img.big{max-height:none}
  .opt{padding:10px 12px;font-size:14px}
  #toast{bottom:80px}
  .sbox{flex:1 1 100%;max-width:none}
  .yrs{margin-inline-start:0;width:100%}
}
@media(max-width:380px){.grid{grid-template-columns:1fr 1fr}.group button{padding:4px 7px}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
</style></head><body>
<aside>
  <button id="wide" aria-label="menu"></button>
  <button id="new" class="solid"></button>
  <button data-p="tools"></button>
  <button data-p="mind"></button>
  <button data-p="plug"></button>
  <button data-p="lab"></button>
  <button id="me" class="me" aria-haspopup="true"></button>
</aside>
<div class="pm" id="pm" hidden>
  <div class="ph" id="pHead"></div>
  <hr>
  <button class="it" id="pAcc"></button>
  <button class="it" id="pSub"></button>
  <div class="lr"><span id="pLangLb"></span>
    <div class="group" id="langs" dir="ltr"><button data-l="ar">AR</button><button data-l="fr">FR</button><button data-l="en">EN</button></div>
  </div>
  <hr>
  <button class="it" id="pOut"></button>
</div>
<main>
  <header><b id="title"></b><div class="chips">
    <div class="group" dir="ltr"><button data-t="light"></button><button data-t="cream"></button><button data-t="dark"></button></div>
  </div></header>
  <div id="panes">
    <section class="pane on" id="p-qb"><div class="wrap" id="home"></div></section>
    <section class="pane" id="p-tools">${TOOLS_HTML}</section>
    <section class="pane" id="p-mind"></section>
    <section class="pane" id="p-acc">${ACCOUNT_HTML}</section>
    <section class="pane" id="p-plug">${PLG_HTML}</section>
    <section class="pane" id="p-lab">${LAB_HTML}</section> 
  </div>
</main>
<div id="quiz" hidden>
  <header><button id="back" aria-label="back"></button><div id="qt"></div><button id="cok"></button><button id="cno"></button></header>
  <div id="pr"><i></i></div>
  <div id="qb"></div>
  <div id="pal" hidden></div>
  <footer><button id="prev" data-k="prev"></button><button id="grid"></button><button id="next" class="solid"></button></footer>
</div>
<div id="toast" role="status"></div>
${SUB_HTML}
<script>
var BOT='__BOT__',TW=window.Telegram&&Telegram.WebApp;
/* قاعدة بيانات ECOS (قراءة عامة فقط عبر RLS) */
var SB='https://rnuwvxwvmzcvwprpjuxo.supabase.co/rest/v1/',SK='sb_publishable_EsQuILnSF3J_MgTCyQZDQw_p2dzzKrq';
function $(i){return document.getElementById(i);}
function all(s,f){Array.prototype.forEach.call(document.querySelectorAll(s),f);}
function get(k){try{return localStorage.getItem(k)||'';}catch(e){return '';}}
function set(k,v){try{localStorage.setItem(k,v);}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function ic(d){return '<svg viewBox="0 0 24 24"><path d="'+d+'"/></svg>';}
function btn(p,cls,html,fn){var b=document.createElement('button');b.className=cls;b.innerHTML=html;b.onclick=fn;p.appendChild(b);return b;}
function el(p,tag,cls,html){var e=document.createElement(tag);e.className=cls;e.innerHTML=html||'';p.appendChild(e);return e;}
function still(){return window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;}
function rtl(){return document.documentElement.dir==='rtl';}
function hap(type){try{if(TW&&TW.initData){if(type==='tap')TW.HapticFeedback.selectionChanged();else TW.HapticFeedback.notificationOccurred(type);}}catch(e){}}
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
ecos:{ar:'الامتحان التطبيقي (ECOS)',fr:'Examen pratique (ECOS)',en:'Practical exam (ECOS)'},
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
function sb(path){return fetch(SB+path,{headers:{apikey:SK}}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json();});}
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
  $('pHead').innerHTML='<b class="pav">'+avatar()+'</b><div><b dir="auto">'+esc(nm)+'</b><small dir="auto">'+esc(sub)+'</small></div>';
  $('pAcc').innerHTML=ic(I.user)+'<span>'+esc(T.acc)+'</span>';
  $('pLangLb').innerHTML=ic(I.globe)+'<span>'+esc(tr({ar:'اللغة',fr:'Langue',en:'Language'}))+'</span>';
  $('pOut').innerHTML=ic(I.out)+'<span>'+esc(T.out)+'</span>';
  $('pOut').hidden=g;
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
  toolsLang();accLang();ecgLang();plgLang();labLang();;
  try{subLang();}catch(e){console.error(e);}
  $('new').innerHTML=ic(I.plus)+'<span>'+T['new']+'</span>';$('new').title=T['new'];
  [['tools','bolt'],['mind','map']].forEach(function(a){var b=document.querySelector('[data-p='+a[0]+']');b.innerHTML=ic(I[a[1]])+'<span>'+T[a[0]]+'</span>';b.title=T[a[0]];b.setAttribute('aria-label',T[a[0]]);});
  profile();
  all('iframe',function(f){try{f.contentWindow.postMessage({lang:lang,dir:document.documentElement.dir},'*');}catch(e){}});
  draw();
  if(Z&&!$('quiz').hidden){nav();var cr=Z.rows[Z.i];if(Z.end)result(1);else if(cache[cr.id])paint(cache[cr.id],0);}
}

/* التنقل */
var ready,mindOn;
function pane(p){
  all('.pane',function(x){x.classList.toggle('on',x.id==='p-'+p);});
  all('[data-p]',function(b){b.classList.toggle('on',b.dataset.p===p);});
  ready.then(function(){
    if(p==='mind'&&!mindOn){mindOn=1;$('p-mind').innerHTML='<iframe src="/mind?lang='+lang+'"></iframe>';}
    if(p==='acc')account();
    if(p==='plug')plgShow();
    if(p==='lab')labDraw();
  });
}
window.onTg=function(u){if(u&&u.photo_url)set('uphoto',u.photo_url);post('/api/auth/tg',u).then(function(j){set('loggedout','');keep(j);location.reload();}).catch(function(){toast(T.fail);});};

/* القوائم: mode ← بنك الأسئلة (faculty/year/subject/lesson) أو ECOS (eco ← ecosubj ← ecocase) */
var S={step:'mode',items:null,yr:'',q:'',sj:'',wil:'',gr:'',eco:null,ey:'',es:''},ORDER=['faculty','year','subject','lesson'],ECOS=['eco','ecosubj','ecocase'],KEY={faculty:'fac',year:'dept',subject:'subj'},seq=0;
function go(step){
  var id=++seq;
  S.step=step;S.items=null;S.data=null;S.err='';S.yr='';S.wil='';S.sj='';S.q='';
  if(step==='mode'){S.eco=null;S.ey='';S.es='';S.gr='';draw();return;}
  if(step==='eco'){
    S.ey='';S.es='';
    if(S.eco&&S.eco.length){draw();return;}
    S.eco=null;draw();ecoLoad(id);return;
  }
  if(step==='ecosubj'){S.es='';draw();return;}
  if(step==='ecocase'){draw();return;}
  draw();
  var req=step==='lesson'?{act:'overview',subj:S.subj}:{act:'items',step:step,fac:S.fac,dept:S.dept};
  post('/api/qb',req).then(function(r){if(id!==seq)return;if(step==='lesson')S.data=r;else S.items=r.items;draw();})
  .catch(function(){if(id!==seq)return;S.err=T.fail;draw();});
}
function yearName(d){var i=['first','second','third','fourth','fifth','sixth'].indexOf(d.dept);return lang==='ar'?d.name:(lang==='fr'?'Année ':'Year ')+(i+1);}
function wilOf(r){return String(r.state||'').replace(/^ولاية\s+/,'').trim();}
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
function drawMode(){
  var h=$('home');h.innerHTML='';
  h.insertAdjacentHTML('beforeend','<div class="hd"><h1>'+esc(xt('mode'))+'</h1></div><div class="mut sub">'+esc(xt('modeSub'))+'</div>');
  var g=el(h,'div','grid modes');
  [['qbank','qbankD','doc','faculty'],['ecos','ecosD','steth','eco']].forEach(function(m,k){
    var b=btn(g,'card mode','<div><b dir="auto">'+esc(xt(m[0]))+'</b><span class="mut">'+esc(xt(m[1]))+'</span></div>'+ic(I[m[2]]),function(){hap('tap');go(m[3]);});
    b.style.setProperty('--i',k);
  });
}
function ecoLoad(id){
  sb('ecos?select=id,state,grade,year,subject,chapter,title,eco_text,eco_order,image_urls,eco_questions(count)&order=year.desc,subject.asc,eco_order.asc')
  .then(function(r){if(id!==seq)return;S.eco=r;draw();})
  .catch(function(){if(id!==seq)return;S.err=T.fail;S.eco=[];draw();});
}
function eyOf(e){return String(e.year||'—');}
function esOf(e){return String(e.subject||'—');}
function grOf(e){return String(e.grade||'').trim();}
function gradeName(g){
  var n=parseInt(g,10);if(!n)return g;
  var ar=['الأولى','الثانية','الثالثة','الرابعة','الخامسة','السادسة','السابعة'];
  if(lang==='ar')return ar[n-1]||String(n);
  if(lang==='fr')return n+(n===1?'ère':'ème')+' année';
  return 'Year '+n;
}
function gradesOf(){
  var m={};S.eco.forEach(function(e){var g=grOf(e);if(g)m[g]=1;});
  return Object.keys(m).sort(function(a,b){return a-b;});
}
function ecoList(){return S.eco.filter(function(e){return !S.gr||grOf(e)===S.gr;});}
function gradeBar(par,full){fchips(par,xt('grade'),gradesOf(),'gr',full,gradeName,true);}
/* ECOS خطوة بخطوة: سنة الامتحان ← المادة ← الحالة */
function drawEco(){
  var h=$('home'),n=ECOS.indexOf(S.step);h.innerHTML='';
  var c=el(h,'div','chips crumbs');
  btn(c,'',esc(xt('ecos'))+' ✎',function(){go('mode');});
  if(n>0)btn(c,'',esc(S.ey)+' ✎',function(){go('eco');});
  if(n>1)btn(c,'',esc(S.es)+' ✎',function(){go('ecosubj');});
  var ttl=[xt('ecoYear'),T.subject,xt('ecoCase')][n];
  h.insertAdjacentHTML('beforeend','<div class="hd"><h1>'+esc(ttl)+'</h1><b class="mut" dir="ltr">'+(n+1)+' / 3</b></div>');
  if(S.err){h.insertAdjacentHTML('beforeend','<p>'+esc(S.err)+'</p>');btn(h,'',xt('again'),function(){S.eco=null;go('eco');});return;}
  var g=document.createElement('div');g.className='grid';
  if(!S.eco){for(var k=0;k<8;k++)el(g,'div','sk');h.appendChild(g);return;}
  if(!S.eco.length){h.insertAdjacentHTML('beforeend','<p class="mut none">'+esc(xt('noEco'))+'</p>');return;}
  var u=xt('cases'),m={},filter,list=ecoList();
  if(n===0){
    gradeBar(el(h,'div','tools'),true);
    h.appendChild(g);
    list.forEach(function(e){var y=eyOf(e);m[y]=(m[y]||0)+1;});
    Object.keys(m).sort().reverse().forEach(function(y){card(g,y,m[y],'',function(){S.ey=y;go('ecosubj');},u);});
    if(!list.length)el(g,'p','mut none',esc(T.none));
    return;
  }
  if(n===1){
    filter=search(h,g);gradeBar(filter.bar,true);h.appendChild(g);
    list.forEach(function(e){if(eyOf(e)===S.ey){var s=esOf(e);m[s]=(m[s]||0)+1;}});
    Object.keys(m).sort(function(a,b){return a.localeCompare(b);}).forEach(function(s){card(g,s,m[s],'',function(){S.es=s;go('ecocase');},u);});
    filter();
    return;
  }
  filter=search(h,g);gradeBar(filter.bar,true);h.appendChild(g);
  var base=list.filter(function(e){return eyOf(e)===S.ey&&esOf(e)===S.es;}),wls={};
  base.forEach(function(e){var w=wilOf(e);if(w)wls[w]=1;});
  fchips(filter.bar,xt('state'),Object.keys(wls).sort(function(a,b){return a.localeCompare(b,'ar');}),'wil',true);
  var rows=base.filter(function(e){return !S.wil||wilOf(e)===S.wil;});
  rows.forEach(function(e,k){
    var q=(e.eco_questions&&e.eco_questions[0]&&e.eco_questions[0].count)||0;
    var name=e.title||('ECOS '+(e.eco_order||k+1));
    var meta=[e.chapter,wilOf(e)].filter(Boolean).join(' · ');
    var b=btn(g,'card'+(q?'':' zero'),'<div><b dir="auto">'+esc(name)+'</b>'+(meta?'<span class="mut" dir="auto">'+esc(meta)+'</span>':'')+'</div><span class="badge" title="'+esc(xt('qn'))+'">'+q+'</span>',function(){hap('tap');ecoStart(e);});
    b.dataset.s=norm([name,e.chapter,wilOf(e)].join(' '));
    b.style.setProperty('--i',Math.min(k,14));
  });
  if(!rows.length)h.insertAdjacentHTML('beforeend','<p class="mut none">'+esc(T.none)+'</p>');
  filter();
}
function ecoStart(e){
  sb('eco_questions?select=*&eco_id=eq.'+e.id+'&order=question_order.asc')
  .then(function(qs){
    if(!qs.length)return toast(T.empty);
    var rows=qs.map(function(q){
      var opts=Array.isArray(q.options)?q.options:[];
      cache[q.id]={text:q.question_text,img:q.image_url,opts:opts,ans:q.answer_indices||[],multi:(q.max_selections||1)>1,ex:q.explanation||'',open:!opts.length,sol:q.answer_text||''};
      return {id:q.id,year:e.year,state:e.state};
    });
    start(rows,e.title||e.subject||'ECOS',e.subject||'',e);
  })
  .catch(function(){toast(T.fail);});
}
function draw(){
  if(S.step==='mode')return drawMode();
  if(ECOS.indexOf(S.step)>-1)return drawEco();
  var h=$('home'),n=ORDER.indexOf(S.step);h.innerHTML='';
  var c=el(h,'div','chips crumbs');
  btn(c,'',esc(xt('qbank'))+' ✎',function(){go('mode');});
  ORDER.slice(0,n).forEach(function(s){var v=S[KEY[s]];btn(c,'',esc(s==='year'?yearName(v):v.name)+' ✎',function(){go(s);});});
  h.insertAdjacentHTML('beforeend','<div class="hd"><h1>'+T[S.step]+'</h1><b class="mut" dir="ltr">'+(n+1)+' / 4</b></div>');
  if(S.step==='lesson')h.insertAdjacentHTML('beforeend','<div class="mut sub">'+T.sub+'</div>');
  if(S.err){h.insertAdjacentHTML('beforeend','<p>'+S.err+'</p>');btn(h,'',T['new'],function(){ready=boot();ready.then(function(){go('mode');},function(){toast(T.fail);});});return;}
  var g=document.createElement('div'),filter;g.className='grid';
  if(!(S.step==='lesson'?S.data:S.items)){
    for(var k=0;k<8;k++)el(g,'div','sk');
    h.appendChild(g);return;
  }
  if(S.step!=='lesson'){
    if(S.step==='subject')filter=search(h,g);
    h.appendChild(g);
    S.items.forEach(function(it){card(g,S.step==='year'?yearName(it.val):it.label,null,'',function(){S[KEY[S.step]]=it.val;go(ORDER[n+1]);});});
    if(filter)filter();
    return;
  }
  var years={},wils={};
  filter=search(h,g);h.appendChild(g);
  S.data.rows.forEach(function(r){if(r.year)years[r.year]=1;var w=wilOf(r);if(w)wils[w]=1;});
  var f=el(filter.bar,'div','yrs');
  f.insertAdjacentHTML('beforeend','<span class="mut">'+T.years+':</span>');
  [''].concat(Object.keys(years).sort().reverse()).forEach(function(y){btn(f,S.yr===y?'on':'',y?esc(y):'∗',function(){S.yr=y;draw();});});
  var wk=Object.keys(wils).sort(function(a,b){return a.localeCompare(b,'ar');});
  if(wk.length>1){
    var fw=el(filter.bar,'div','yrs');
    fw.style.cssText='margin-inline-start:0;flex-basis:100%';
    fw.insertAdjacentHTML('beforeend','<span class="mut">'+tr({ar:'الولاية',fr:'Wilaya',en:'State'})+':</span>');
    [''].concat(wk).forEach(function(w){btn(fw,S.wil===w?'on':'',w?esc(w):'∗',function(){S.wil=w;draw();});});
  }
  var rows=S.data.rows.filter(function(r){return (!S.yr||String(r.year)===S.yr)&&(!S.wil||wilOf(r)===S.wil);});
  card(g,T.all,rows.length,'all',function(){start(rows,T.all);});
  S.data.lessons.forEach(function(l){var x=rows.filter(function(r){return r.lesson_id===l.id;});card(g,l.name,x.length,'',function(){start(x,l.name);});});
  filter();
}

/* الاختبار */
var Z,cache={},closeT;
function backBtn(on){try{if(TW&&TW.initData)TW.BackButton[on?'show':'hide']();}catch(e){}}
function start(rows,name,sub,eco){
  if(!rows.length)return toast(T.empty);
  clearTimeout(closeT);
  Z={rows:rows,name:name,sub:sub===undefined?((S.subj&&S.subj.name)||''):sub,eco:eco||null,i:0,a:{},streak:0};
  $('quiz').classList.remove('out');$('quiz').hidden=false;$('pal').hidden=true;backBtn(true);show(0);
}
function closeQuiz(){
  $('quiz').classList.add('out');backBtn(false);
  closeT=setTimeout(function(){$('quiz').hidden=true;$('quiz').classList.remove('out');},220);
}
function show(i){
  if(i<0||i>=Z.rows.length)return;
  var z=Z,d=(z.end||i<z.i)?-1:1,r=z.rows[i];z.end=false;z.i=i;nav();$('qb').scrollTop=0;
  if(cache[r.id])return paint(cache[r.id],d);
  $('qb').innerHTML='<div class="col" aria-label="'+T.load+'"><div class="sk"></div><div class="sk line"></div><div class="sk line"></div><div class="sk line"></div></div>';
  function current(){return z===Z&&!z.end&&z.i===i;}
  post('/api/qb',{act:'q',id:r.id}).then(function(x){cache[r.id]=x.q;if(current())paint(x.q,d);})
  .catch(function(e){if(!current())return;$('qb').innerHTML='<p class="col">'+(e.err==='quota'?T.quota:T.fail)+'</p>';if(e.err!=='quota')btn($('qb').firstChild,'',T.redo,function(){show(i);});});
}
function forward(){if(Z.end)return;if(Z.i===Z.rows.length-1)result();else show(Z.i+1);}
function backward(){show(Z.end?Z.i:Z.i-1);}
function score(){var s={ok:0,no:0};Z.rows.forEach(function(r){var a=Z.a[r.id];if(a&&a.done){if(a.ok)s.ok++;else s.no++;}});return s;}
function bump(e,t){if(e.textContent===t)return;e.textContent=t;e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump');}
function nav(){
  var n=Z.rows.length,s=score(),dots='';
  bump($('cok'),'✓ '+s.ok);bump($('cno'),'✗ '+s.no);
  $('qt').innerHTML='<b dir="auto">'+esc(Z.name)+'</b> <span class="mut">'+esc(Z.sub)+'</span>';
  $('pr').firstChild.style.width=(Z.end?100:(Z.i+1)/n*100)+'%';
  $('prev').disabled=!Z.i&&!Z.end;
  $('next').disabled=!!Z.end;
  $('next').textContent=Z.i===n-1?T.finish:T.next;
  if(n<=12)for(var k=0;k<n;k++)dots+=k===Z.i?' ●':' ·';
  $('grid').textContent='▦ '+(Z.i+1)+' / '+n+dots;
  var p=$('pal');p.innerHTML='';
  Z.rows.forEach(function(r,k){var a=Z.a[r.id],done=a&&a.done;btn(p,(done?(a.ok?'ok':'no'):'')+(k===Z.i?' on':''),(k+1)+(done?(a.ok?' ✓':' ✗'):''),function(){p.hidden=true;show(k);});});
}
function paint(q,d,fx){
  var r=Z.rows[Z.i],a=Z.a[r.id]||(Z.a[r.id]={sel:[]}),box=$('qb');
  var lim=q.multi?q.ans.length:0;
  var kind=q.multi?T.multi+(lim?' — '+tr({ar:'اختر ',fr:'choisir ',en:'choose '})+lim:''):T.single;
  var tags=[T.question+' '+(Z.i+1)+' / '+Z.rows.length,r.year,r.state,q.open?'':kind].filter(Boolean);
  var cs='';
  if(Z.eco){
    var op=Z.caseOpen!==undefined?Z.caseOpen:Z.i===0;
    cs='<details class="box case"'+(op?' open':'')+'><summary>🩺 '+esc(xt('case'))+(Z.eco.title?' — '+esc(Z.eco.title):'')+'</summary><p dir="auto">'+esc(Z.eco.eco_text)+'</p>'+(Z.eco.image_urls||[]).map(function(u){return '<img src="'+esc(u)+'" alt="">';}).join('')+'</details>';
  }
  box.innerHTML='<div class="col'+(d?' in':'')+(fx?' fx':'')+(a.done?' done':'')+'">'+cs+'<div class="box"><div class="chips">'+tags.map(function(t){return '<span class="badge">'+esc(t)+'</span>';}).join('')+'</div><p dir="auto">'+esc(q.text)+'</p>'+(q.img?'<img src="'+esc(q.img)+'" alt="">':'')+'</div></div>';
  var col=box.firstChild;
  var dt=col.querySelector('details.case');
  if(dt){
    dt.querySelector('summary').onclick=function(){Z.caseOpen=!dt.open;};
    Array.prototype.forEach.call(dt.querySelectorAll('img'),function(im){im.onclick=function(){im.classList.toggle('big');};});
  }
  if(d)col.style.setProperty('--x',(d*(rtl()?-40:40))+'px');
  function grade(ok){
    a.done=true;a.ok=ok;
    Z.streak=ok?Z.streak+1:0;hap(ok?'success':'error');
    if(Z.streak>=3)toast('🔥 '+Z.streak);
    nav();paint(q,0,true);
    var why=box.querySelector('.why');if(why)why.scrollIntoView({behavior:'smooth',block:'nearest'});
  }
  function check(){grade(q.ans.length===a.sel.length&&a.sel.every(function(x){return q.ans.indexOf(x)>-1;}));}
  q.opts.forEach(function(o,k){
    var on=a.sel.indexOf(k)>-1,cls='opt';
    if(a.done)cls+=q.ans.indexOf(k)>-1?' ok':on?' no':'';
    else if(on)cls+=' sel';
    else if(lim>1&&a.sel.length>=lim)cls+=' lock';
    btn(col,cls,'<b>'+'ABCDEFGHIJ'[k]+'</b><span dir="auto">'+esc(o)+'</span>',function(){
      if(a.done)return;
      if(!q.multi){a.sel=[k];if(q.ans.length)return check();}
      else if(on)a.sel.splice(a.sel.indexOf(k),1);
      else if(lim===1)a.sel=[k];
      else if(lim&&a.sel.length>=lim){
        hap('warning');
        return toast(tr({ar:'الحد الأقصى: '+lim+'. ألغِ اختياراً أولاً',fr:'Maximum : '+lim+'. Décochez d’abord un choix',en:'Maximum: '+lim+'. Unselect one first'}));
      }
      else a.sel.push(k);
      hap('tap');paint(q);
    }).style.setProperty('--i',k);
  });
  if(q.multi&&!a.done&&lim){
    var vb=btn(col,'solid opt',T.check+' <span dir="ltr">'+a.sel.length+' / '+lim+'</span>',function(){if(a.sel.length===lim)check();});
    vb.disabled=a.sel.length!==lim;
    vb.style.setProperty('--i',q.opts.length);
  }
  /* سؤال مفتوح (بدون خيارات): اكشف الإجابة ثم قيّم نفسك */
  if(q.open){
    if(!a.rev&&!a.done){
      btn(col,'solid opt',xt('reveal'),function(){a.rev=true;hap('tap');paint(q);}).style.setProperty('--i',0);
    }else{
      col.insertAdjacentHTML('beforeend','<div class="box why" dir="auto">✅ <b>'+esc(xt('solution'))+'</b>\n'+esc(q.sol||'—')+'</div>');
      if(!a.done){
        btn(col,'opt jg','✓ '+esc(xt('iRight')),function(){grade(true);}).style.setProperty('--i',0);
        btn(col,'opt jg','✗ '+esc(xt('iWrong')),function(){grade(false);}).style.setProperty('--i',1);
      }
    }
  }
  if(a.done&&q.ex)col.insertAdjacentHTML('beforeend','<div class="box why" dir="auto">💡 '+esc(q.ex)+'</div>');
}
function result(quiet){
  var z=Z,s=score(),n=z.rows.length,pct=Math.round(s.ok/n*100),box=$('qb');
  z.end=true;nav();$('pal').hidden=true;box.scrollTop=0;
  box.innerHTML='<div class="col"><div class="box end"><h1>'+T.score+'</h1><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52"/><circle cx="60" cy="60" r="52"/></svg><b dir="ltr">0%</b></div><div class="mut">✓ '+s.ok+' &nbsp; ✗ '+s.no+' &nbsp; — '+(n-s.ok-s.no)+'</div><div class="chips"></div></div></div>';
  var arc=box.querySelectorAll('circle')[1],num=box.querySelector('.ring b'),acts=box.querySelector('.end .chips'),t0=null;
  var wrong=z.rows.filter(function(r){var a=z.a[r.id];return a&&a.done&&!a.ok;});
  if(wrong.length)btn(acts,'solid',T.retry,function(){start(wrong,z.name,z.sub,z.eco);});
  btn(acts,'',T.redo,function(){start(z.rows,z.name,z.sub,z.eco);});
  btn(acts,'',T.close,closeQuiz);
  void box.offsetWidth;
  arc.style.strokeDashoffset=326.73*(1-pct/100);
  function count(t){if(t0===null)t0=t;var p=Math.min((t-t0)/1100,1);num.textContent=Math.round(pct*(1-Math.pow(1-p,3)))+'%';if(p<1)requestAnimationFrame(count);}
  requestAnimationFrame(count);
  if(pct>=80&&!quiet){hap('success');confetti();}
}
function confetti(){
  if(still())return;
  for(var k=0;k<60;k++){
    var c=el(document.body,'span','fall');
    c.style.left=Math.random()*100+'vw';c.style.background=['var(--ink)','var(--ok)','var(--mut)'][k%3];c.style.animationDelay=Math.random()*.6+'s';
    setTimeout(function(x){x.remove();},2800,c);
  }
}

${TOOLS_JS}
${ACCOUNT_JS}
${ECG_JS}
${ICONS_JS}
${PLG_JS}
${MONACO_JS}
${QX_JS}
${LAB_JS}
${SUB_JS}

$('wide').innerHTML=ic(I.panel);$('back').innerHTML='✕';
all('[data-t]',function(b){b.innerHTML=ic(I[{light:'sun',cream:'coffee',dark:'moon'}[b.dataset.t]]);b.setAttribute('aria-label',b.dataset.t);b.onclick=function(e){theme(b.dataset.t,e);};});
all('[data-l]',function(b){b.onclick=function(){setLang(b.dataset.l);};});
all('[data-p]',function(b){b.onclick=function(){pane(b.dataset.p);};});
$('wide').onclick=function(){document.body.classList.toggle('wide');};
$('new').onclick=function(){pane('qb');all('[data-p]',function(b){b.classList.remove('on');});ready.then(function(){go('mode');});};
$('back').onclick=closeQuiz;
$('prev').onclick=backward;
$('next').onclick=forward;
$('grid').onclick=function(){$('pal').hidden=!$('pal').hidden;};
var leaving=false;
function logout(){
  if(leaving)return;
  leaving=true;
  $('pm').hidden=true;
  set('loggedout','1');set('tok','');set('uname','');set('uphoto','');
  TOK='';cache={};Z=null;mindOn=0;
  $('p-mind').innerHTML='';$('lw').innerHTML='';
  ready=asGuest().catch(function(){toast(T.fail);});
  ready.then(function(){leaving=false;profile();go('mode');pane('acc');});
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
$('pAcc').onclick=function(){$('pm').hidden=true;all('[data-p]',function(b){b.classList.remove('on');});pane('acc');};
$('pOut').onclick=logout;


/* تأثير الضغط */
document.addEventListener('pointerdown',function(e){
  var b=e.target.closest&&e.target.closest('button');if(!b||b.disabled)return;
  var r=b.getBoundingClientRect(),s=Math.max(r.width,r.height)*2,w=el(b,'i','rp');
  w.style.width=w.style.height=s+'px';w.style.left=(e.clientX-r.left-s/2)+'px';w.style.top=(e.clientY-r.top-s/2)+'px';
  setTimeout(function(){w.remove();},600);
});

/* السحب ولوحة المفاتيح */
var sx=0,sy=0;
$('qb').addEventListener('touchstart',function(e){sx=e.touches[0].clientX;sy=e.touches[0].clientY;},{passive:true});
$('qb').addEventListener('touchend',function(e){
  var dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;
  if(Math.abs(dx)<70||Math.abs(dx)<Math.abs(dy)*1.5)return;
  if((dx>0)===rtl())forward();else backward();
},{passive:true});
document.addEventListener('keydown',function(e){
  if($('quiz').hidden||$('quiz').classList.contains('out')||e.ctrlKey||e.metaKey||e.altKey)return;
  var key=e.key.toLowerCase(),opts=$('qb').querySelectorAll('.opt:not(.solid):not(.jg)'),k=-1;
  if(key==='escape')return closeQuiz();
  if(key==='arrowright')return rtl()?backward():forward();
  if(key==='arrowleft')return rtl()?forward():backward();
  if(key==='enter'){
    if(e.target.tagName==='BUTTON')return;
    var v=$('qb').querySelector('.opt.solid');e.preventDefault();return v?v.click():forward();
  }
  if(/^[1-9]$/.test(key))k=key-1;else if(/^[a-j]$/.test(key))k=key.charCodeAt(0)-97;
  if(opts[k])opts[k].click();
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
ready.then(function(){go('mode');profile();},function(){S.err=T.fail;draw();});
</script></body></html>`;
