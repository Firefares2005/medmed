export const SITE_HTML = String.raw`<!doctype html><html lang="ar" dir="rtl" data-theme="light"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>sinusale</title>
<link rel="icon" href="data:image/png;base64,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">
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=IBM+Plex+Sans+Arabic:wght@400;600;700&display=swap" rel="stylesheet">
<style>
:root{--bg:#fff;--side:#f8f8f8;--card:#fff;--soft:#f3f3f3;--ink:#111;--mut:#737373;--line:#e7e7e7;--ok:#15803d;--no:#c0362c;--ease:cubic-bezier(.2,.8,.2,1);--spring:cubic-bezier(.34,1.56,.64,1)}
[data-theme=cream]{--bg:#f6efdf;--side:#f0e7d2;--card:#fcf7ea;--soft:#ede3cb;--ink:#2b2417;--mut:#7a6e55;--line:#e0d3b5}
[data-theme=dark]{--bg:#0d0d0d;--side:#0d0d0d;--card:#171717;--soft:#202020;--ink:#f5f5f5;--mut:#8f8f8f;--line:#292929;--ok:#4ade80;--no:#f87171}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html{-webkit-text-size-adjust:100%}
body{margin:0;height:100vh;height:100dvh;display:flex;overflow:hidden;background:var(--bg);color:var(--ink);font-family:Inter,'IBM Plex Sans Arabic',sans-serif;font-size:14px;line-height:1.45}
button,input{font:inherit;color:inherit}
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
aside button:nth-child(2){animation-delay:.05s}aside button:nth-child(3){animation-delay:.1s}aside button:nth-child(4){animation-delay:.15s}aside button:nth-child(5){animation-delay:.2s}
aside svg{transition:transform .35s var(--spring)}
aside span{display:none}
body.wide aside{width:190px;align-items:stretch}
body.wide aside span{display:inline;font-size:14px;animation:fade .4s .1s backwards}
body.wide aside button{justify-content:flex-start}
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
.opt.ok{border-color:var(--ok);color:var(--ok);background:color-mix(in srgb,var(--ok) 9%,var(--card))}
.opt.no{border-color:var(--no);color:var(--no);background:color-mix(in srgb,var(--no) 9%,var(--card))}
.opt.ok b{background:var(--ok);color:var(--bg)}
.opt.no b{background:var(--no);color:var(--bg)}
.opt.solid{justify-content:center;font-weight:700}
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
  header{padding:6px 10px}
  #title{font-size:16px}
  .wrap{padding:10px 12px 16px}
  h1{font-size:20px}
  .grid{grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin-top:10px}
  .card{padding:12px;min-height:72px}
  .card b{font-size:15px}
  input{font-size:16px;max-width:none}
  #qb{padding:10px 12px}
  .box{padding:14px}
  .box p{font-size:15px}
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
  <button data-p="mind"></button>
  <button data-p="ch"></button>
  <button data-p="acc"></button>
</aside>
<main>
  <header><b id="title"></b><div class="chips">
    <div class="group" id="langs" dir="ltr"><button data-l="ar">AR</button><button data-l="fr">FR</button><button data-l="en">EN</button></div>
    <div class="group" dir="ltr"><button data-t="light"></button><button data-t="cream"></button><button data-t="dark"></button></div>
  </div></header>
  <div id="panes">
    <section class="pane on" id="p-qb"><div class="wrap" id="home"></div></section>
    <section class="pane" id="p-mind"></section>
    <section class="pane" id="p-ch"><div class="wrap">
      <h1 data-k="ch"></h1><input id="name" maxlength="30"><input id="code" dir="auto">
      <button class="solid" id="join" data-k="join"></button>
    </div></section>
    <section class="pane" id="p-acc"><div class="wrap">
      <h1 data-k="acc"></h1><p id="who"></p><p class="mut" id="note"></p><div id="lw"></div>
      <button id="out" data-k="out"></button>
    </div></section>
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
<script>
var BOT='__BOT__',TW=window.Telegram&&Telegram.WebApp;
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
var I={panel:'M4 4h16v16H4zM9 4v16',plus:'M12 5v14M5 12h14',map:'M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4',cup:'M8 4h8v5a4 4 0 0 1-8 0zM12 13v5M8 20h8',user:'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M4 21a8 8 0 0 1 16 0',sun:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M5 19l1-1M18 6l1-1',coffee:'M5 9h11v6a5 5 0 0 1-11 0zM16 10h2a2.5 2.5 0 0 1 0 5h-2M8 3v3M12 3v3',moon:'M20 13A8 8 0 1 1 11 4a6 6 0 0 0 9 9'};
var K='title,new,mind,ch,acc,faculty,year,subject,lesson,sub,all,years,prev,next,join,out,name,code,question,single,multi,check,load,empty,fail,quota,guest,finish,score,retry,redo,search,close,clear,none'.split(',');
var L={
ar:'sinusale|جلسة جديدة|الخرائط|التحديات|حسابي|اختر الكلية|اختر السنة|اختر المادة|اختر الدرس|تدرّب على درس واحد أو كل أسئلة المادة|كل الأسئلة|السنوات|السابق|التالي|دخول التحدي|تسجيل الخروج|اسمك في الترتيب|رمز التحدي|سؤال|إجابة واحدة|عدة إجابات|تحقق|جارٍ التحميل…|لا توجد أسئلة هنا|تعذر التحميل|انتهى حدك اليومي، يتجدد غداً|تتصفح كزائر. الدخول بتلجرام اختياري ويضيف اشتراكك وخرائطك السحابية.|إنهاء|نتيجتك|أعد الأخطاء|إعادة الجلسة|ابحث…|إغلاق|مسح|لا توجد نتائج',
fr:'sinusale|Nouvelle session|Cartes mentales|Défis|Mon compte|Choisir la faculté|Choisir l’année|Choisir le module|Choisir le cours|Un cours précis ou toutes les questions du module|Toutes les questions|Années|Précédent|Suivant|Rejoindre|Déconnexion|Votre nom|Code du défi|Question|Choix unique|Choix multiple|Valider|Chargement…|Aucune question|Échec du chargement|Limite du jour atteinte|Mode invité. La connexion Telegram est facultative.|Terminer|Votre score|Revoir les erreurs|Recommencer|Rechercher…|Fermer|Effacer|Aucun résultat',
en:'sinusale|New session|Mind maps|Challenges|Account|Select faculty|Select year|Select subject|Select lesson|Practice one lesson or every question in the subject|All questions|Years|Previous|Next|Join|Sign out|Your name|Challenge code|Question|Single choice|Multiple choice|Validate|Loading…|No questions here|Could not load|Daily limit reached|Browsing as guest. Telegram sign-in is optional.|Finish|Your score|Retry mistakes|Restart|Search…|Close|Clear|No results'};
function detect(){var c=((TW&&TW.initDataUnsafe&&TW.initDataUnsafe.user&&TW.initDataUnsafe.user.language_code)||navigator.language||'ar').slice(0,2).toLowerCase();return L[c]?c:'ar';}
var lang=get('lang')||detect(),T={},TOK=get('tok');
function guest(){return TOK.charAt(0)==='-';}
function post(url,body){return fetch(url,{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+TOK},body:JSON.stringify(body)}).then(function(r){return r.json().then(function(j){if(!r.ok){j.status=r.status;throw j;}return j;});});}
function keep(j){TOK=j.token;set('tok',TOK);set('uname',j.user.name);}
function asGuest(n){return post('/api/auth/guest',{name:n||'',token:TOK}).then(keep);}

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
  $('title').textContent=T.title;$('name').placeholder=T.name;$('code').placeholder=T.code;
  $('new').innerHTML=ic(I.plus)+'<span>'+T['new']+'</span>';$('new').title=T['new'];
  [['mind','map'],['ch','cup'],['acc','user']].forEach(function(a){var b=document.querySelector('[data-p='+a[0]+']');b.innerHTML=ic(I[a[1]])+'<span>'+T[a[0]]+'</span>';b.title=T[a[0]];b.setAttribute('aria-label',T[a[0]]);});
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
    if(p==='ch')$('name').hidden=!guest();
    if(p==='acc')account();
  });
}
function account(){
  $('who').textContent=get('uname');$('out').hidden=guest();$('note').textContent=guest()?T.guest:'';
  if(guest()&&!$('lw').firstChild){
    var s=document.createElement('script');s.src='https://telegram.org/js/telegram-widget.js?22';
    s.setAttribute('data-telegram-login',BOT);s.setAttribute('data-size','large');s.setAttribute('data-onauth','onTg(user)');s.setAttribute('data-request-access','write');
    $('lw').appendChild(s);
  }
}
window.onTg=function(u){post('/api/auth/tg',u).then(function(j){keep(j);location.reload();}).catch(function(){toast(T.fail);});};

/* القوائم */
var S={step:'faculty',items:null,yr:'',q:''},ORDER=['faculty','year','subject','lesson'],KEY={faculty:'fac',year:'dept',subject:'subj'},seq=0;
function go(step){
  var id=++seq;
  S.step=step;S.items=null;S.data=null;S.err='';S.yr='';S.q='';draw();
  var req=step==='lesson'?{act:'overview',subj:S.subj}:{act:'items',step:step,fac:S.fac,dept:S.dept};
  post('/api/qb',req).then(function(r){if(id!==seq)return;if(step==='lesson')S.data=r;else S.items=r.items;draw();})
  .catch(function(){if(id!==seq)return;S.err=T.fail;draw();});
}
function yearName(d){var i=['first','second','third','fourth','fifth','sixth'].indexOf(d.dept);return lang==='ar'?d.name:(lang==='fr'?'Année ':'Year ')+(i+1);}
function card(g,name,count,cls,fn){
  var b=btn(g,'card '+cls+(count===0?' zero':''),'<div><b dir="auto">'+esc(name)+'</b>'+(count===null?'':'<span class="mut">'+count+' QCM</span>')+'</div>'+(count===null?'':'<span class="badge">'+count+'</span>'),function(){hap('tap');fn();});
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
      c.hidden=!c.classList.contains('all')&&norm(c.querySelector('b').textContent).indexOf(q)<0;
      if(!c.hidden)v++;
    });
    none.hidden=!!v||!S.q;
  }
  i.oninput=function(){S.q=i.value;filter();};
  x.onclick=function(){S.q='';i.value='';filter();i.focus();};
  filter.bar=bar;
  return filter;
}
function draw(){
  var h=$('home'),n=ORDER.indexOf(S.step);h.innerHTML='';
  if(n){var c=el(h,'div','chips crumbs');
    ORDER.slice(0,n).forEach(function(s){var v=S[KEY[s]];btn(c,'',esc(s==='year'?yearName(v):v.name)+' ✎',function(){go(s);});});}
  h.insertAdjacentHTML('beforeend','<div class="hd"><h1>'+T[S.step]+'</h1><b class="mut" dir="ltr">'+(n+1)+' / 4</b></div>');
  if(S.step==='lesson')h.insertAdjacentHTML('beforeend','<div class="mut sub">'+T.sub+'</div>');
  if(S.err){h.insertAdjacentHTML('beforeend','<p>'+S.err+'</p>');btn(h,'',T['new'],function(){ready=boot();ready.then(function(){go('faculty');},function(){toast(T.fail);});});return;}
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
  var years={};
  filter=search(h,g);h.appendChild(g);
  S.data.rows.forEach(function(r){if(r.year)years[r.year]=1;});
  var f=el(filter.bar,'div','yrs');
  f.insertAdjacentHTML('beforeend','<span class="mut">'+T.years+':</span>');
  [''].concat(Object.keys(years).sort().reverse()).forEach(function(y){btn(f,S.yr===y?'on':'',y?esc(y):'∗',function(){S.yr=y;draw();});});
  var rows=S.data.rows.filter(function(r){return !S.yr||String(r.year)===S.yr;});
  card(g,T.all,rows.length,'all',function(){start(rows,T.all);});
  S.data.lessons.forEach(function(l){var x=rows.filter(function(r){return r.lesson_id===l.id;});card(g,l.name,x.length,'',function(){start(x,l.name);});});
  filter();
}

/* الاختبار */
var Z,cache={},closeT;
function backBtn(on){try{if(TW&&TW.initData)TW.BackButton[on?'show':'hide']();}catch(e){}}
function start(rows,name){
  if(!rows.length)return toast(T.empty);
  clearTimeout(closeT);Z={rows:rows,name:name,i:0,a:{},streak:0};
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
  $('qt').innerHTML='<b dir="auto">'+esc(Z.name)+'</b> <span class="mut">'+esc(S.subj.name)+'</span>';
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
  var tags=[T.question+' '+(Z.i+1)+' / '+Z.rows.length,r.year,r.state,q.multi?T.multi:T.single].filter(Boolean);
  box.innerHTML='<div class="col'+(d?' in':'')+(fx?' fx':'')+(a.done?' done':'')+'"><div class="box"><div class="chips">'+tags.map(function(t){return '<span class="badge">'+esc(t)+'</span>';}).join('')+'</div><p dir="auto">'+esc(q.text)+'</p>'+(q.img?'<img src="'+esc(q.img)+'" alt="">':'')+'</div></div>';
  var col=box.firstChild;
  if(d)col.style.setProperty('--x',(d*(rtl()?-40:40))+'px');
  function check(){
    a.done=true;a.ok=q.ans.length===a.sel.length&&a.sel.every(function(x){return q.ans.indexOf(x)>-1;});
    Z.streak=a.ok?Z.streak+1:0;hap(a.ok?'success':'error');
    if(Z.streak>=3)toast('🔥 '+Z.streak);
    nav();paint(q,0,true);
    var why=box.querySelector('.why');if(why)why.scrollIntoView({behavior:'smooth',block:'nearest'});
  }
  q.opts.forEach(function(o,k){
    var on=a.sel.indexOf(k)>-1,cls='opt';
    if(a.done)cls+=q.ans.indexOf(k)>-1?' ok':on?' no':'';else if(on)cls+=' sel';
    btn(col,cls,'<b>'+'ABCDEFGHIJ'[k]+'</b><span dir="auto">'+esc(o)+'</span>',function(){
      if(a.done)return;
      if(!q.multi){a.sel=[k];if(q.ans.length)return check();}
      else if(on)a.sel.splice(a.sel.indexOf(k),1);else a.sel.push(k);
      hap('tap');paint(q);
    }).style.setProperty('--i',k);
  });
  if(q.multi&&!a.done&&q.ans.length)btn(col,'solid opt',T.check,function(){if(a.sel.length)check();}).style.setProperty('--i',q.opts.length);
  if(a.done&&q.ex)col.insertAdjacentHTML('beforeend','<div class="box why" dir="auto">💡 '+esc(q.ex)+'</div>');
}
function result(quiet){
  var z=Z,s=score(),n=z.rows.length,pct=Math.round(s.ok/n*100),box=$('qb');
  z.end=true;nav();$('pal').hidden=true;box.scrollTop=0;
  box.innerHTML='<div class="col"><div class="box end"><h1>'+T.score+'</h1><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52"/><circle cx="60" cy="60" r="52"/></svg><b dir="ltr">0%</b></div><div class="mut">✓ '+s.ok+' &nbsp; ✗ '+s.no+' &nbsp; — '+(n-s.ok-s.no)+'</div><div class="chips"></div></div></div>';
  var arc=box.querySelectorAll('circle')[1],num=box.querySelector('.ring b'),acts=box.querySelector('.end .chips'),t0=null;
  var wrong=z.rows.filter(function(r){var a=z.a[r.id];return a&&a.done&&!a.ok;});
  if(wrong.length)btn(acts,'solid',T.retry,function(){start(wrong,z.name);});
  btn(acts,'',T.redo,function(){start(z.rows,z.name);});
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

$('wide').innerHTML=ic(I.panel);$('back').innerHTML='✕';
all('[data-t]',function(b){b.innerHTML=ic(I[{light:'sun',cream:'coffee',dark:'moon'}[b.dataset.t]]);b.setAttribute('aria-label',b.dataset.t);b.onclick=function(e){theme(b.dataset.t,e);};});
all('[data-l]',function(b){b.onclick=function(){setLang(b.dataset.l);};});
all('[data-p]',function(b){b.onclick=function(){pane(b.dataset.p);};});
$('wide').onclick=function(){document.body.classList.toggle('wide');};
$('new').onclick=function(){pane('qb');all('[data-p]',function(b){b.classList.remove('on');});ready.then(function(){go('faculty');});};
$('back').onclick=closeQuiz;
$('prev').onclick=backward;
$('next').onclick=forward;
$('grid').onclick=function(){$('pal').hidden=!$('pal').hidden;};
$('out').onclick=function(){set('tok','');location.reload();};
$('join').onclick=function(){
  var v=$('code').value.trim().split('/').pop().split('_').pop().toLowerCase(),n=$('name').value.trim();
  if(!/^[a-z0-9]{4,10}$/.test(v))return toast(T.code+' ?');
  (guest()&&n?asGuest(n):Promise.resolve()).then(function(){$('p-ch').innerHTML='<iframe src="/ch/'+v+'?lang='+lang+'"></iframe>';}).catch(function(){toast(T.fail);});
};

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
  var key=e.key.toLowerCase(),opts=$('qb').querySelectorAll('.opt:not(.solid)'),k=-1;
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
    return post('/api/auth/tg',{initData:TW.initData}).then(keep);
  }
  if(!TOK)return asGuest();
  return post('/api/qb',{act:'items',step:'faculty'}).catch(function(e){if(e.status!==401)throw e;TOK='';return asGuest();});
}
theme(get('site_theme')||'light');
setLang(lang);
ready=boot();
ready.then(function(){go('faculty');},function(){S.err=T.fail;draw();});
</script></body></html>`;