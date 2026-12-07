export const SITE_HTML = String.raw`<!doctype html><html lang="ar" dir="rtl" data-theme="light"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Banque QCM Médicale</title>
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=IBM+Plex+Sans+Arabic:wght@400;600;700&display=swap" rel="stylesheet">
<style>
:root{--bg:#fff;--side:#f8f8f8;--card:#fff;--soft:#f3f3f3;--ink:#111;--mut:#737373;--line:#e7e7e7;--ok:#15803d;--no:#c0362c;--ease:cubic-bezier(.2,.8,.2,1);--spring:cubic-bezier(.34,1.56,.64,1)}
[data-theme=cream]{--bg:#f6efdf;--side:#f0e7d2;--card:#fcf7ea;--soft:#ede3cb;--ink:#2b2417;--mut:#7a6e55;--line:#e0d3b5}
[data-theme=dark]{--bg:#0d0d0d;--side:#0d0d0d;--card:#171717;--soft:#202020;--ink:#f5f5f5;--mut:#8f8f8f;--line:#292929;--ok:#4ade80;--no:#f87171}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
body{margin:0;height:100vh;height:100dvh;display:flex;overflow:hidden;background:var(--bg);color:var(--ink);font-family:Inter,'IBM Plex Sans Arabic',sans-serif;line-height:1.5}
button,input{font:inherit;color:inherit}
button{position:relative;overflow:hidden;cursor:pointer;border:1px solid var(--line);background:var(--card);border-radius:999px;padding:8px 14px;transition:transform .25s var(--spring),border-color .2s,background-color .2s,color .2s,box-shadow .25s,opacity .2s}
button:active:not(:disabled){transform:scale(.96)}
button:focus-visible,input:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
button:disabled{opacity:.35;cursor:default}
button.on,button.solid{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.rp{position:absolute;border-radius:50%;background:currentColor;opacity:.14;pointer-events:none;transform:scale(0);animation:ripple .55s ease-out forwards}
[hidden]{display:none!important}
svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;vertical-align:middle;flex:none}
aside{width:76px;flex:none;background:var(--side);border-inline-end:1px solid var(--line);display:flex;flex-direction:column;align-items:center;gap:18px;padding:16px 10px;transition:width .35s var(--ease)}
aside button{display:flex;align-items:center;justify-content:center;gap:10px;min-width:48px;height:48px;padding:0 13px;white-space:nowrap;animation:up .5s var(--ease) backwards}
aside button:nth-child(2){animation-delay:.05s}aside button:nth-child(3){animation-delay:.1s}aside button:nth-child(4){animation-delay:.15s}aside button:nth-child(5){animation-delay:.2s}
aside svg{transition:transform .35s var(--spring)}
aside span{display:none}
body.wide aside{width:210px;align-items:stretch}
body.wide aside span{display:inline;animation:fade .4s .1s backwards}
body.wide aside button{justify-content:flex-start}
main{flex:1;min-width:0;display:flex;flex-direction:column}
header{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:12px 18px;border-bottom:1px solid var(--line)}
.group{display:flex;gap:2px;border:1px solid var(--line);border-radius:999px;padding:4px;flex-wrap:wrap}
.group button{border:0;padding:6px 10px;font-size:13px;font-weight:600}
#panes{flex:1;min-height:0;position:relative}
.pane{position:absolute;inset:0;overflow:auto;display:none}
.pane.on{display:block;animation:up .4s var(--ease) backwards}
iframe{width:100%;height:100%;border:0;display:block;animation:fade .5s backwards}
.wrap{max-width:1180px;margin:0 auto;padding:24px 20px}
h1{font-size:30px;margin:4px 0;animation:up .45s var(--ease) backwards}
.mut{color:var(--mut)}
.chips{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.crumbs{padding-bottom:18px;margin-bottom:18px;border-bottom:1px solid var(--line);font-weight:600}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:20px;margin-top:20px}
.card{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;text-align:start;border-radius:20px;padding:24px;min-height:150px;animation:rise .5s var(--ease) backwards;animation-delay:calc(var(--i,0) * 40ms)}
.card.all{border-inline-start:6px solid var(--ink)}
.card.zero{opacity:.5}
.card b{display:block;font-size:20px}
.badge{background:var(--soft);border:1px solid var(--line);border-radius:999px;padding:3px 12px;font-size:14px;font-weight:700;transition:transform .3s var(--spring),background-color .2s,color .2s}
.sk{min-height:150px;border-radius:20px;border:1px solid var(--line);background:linear-gradient(100deg,var(--card) 30%,var(--soft) 50%,var(--card) 70%);background-size:300% 100%;animation:shine 1.3s linear infinite}
.sk.line{min-height:70px;margin-top:14px}
input{width:100%;max-width:420px;display:block;border:1px solid var(--line);background:var(--card);border-radius:14px;padding:12px;margin:10px 0;transition:border-color .2s,box-shadow .25s}
input:focus{outline:0;border-color:var(--ink);box-shadow:0 0 0 4px var(--soft)}
#quiz{position:fixed;inset:0;z-index:20;background:var(--bg);display:flex;flex-direction:column;animation:qin .35s var(--ease) backwards}
#quiz.out{animation:qout .22s ease-in forwards}
#quiz header{justify-content:flex-start}
#qt{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bump{animation:bump .4s var(--spring)}
#pr{height:4px;flex:none;background:var(--line)}
#pr i{display:block;height:100%;width:0;background:var(--ink);transition:width .5s var(--ease)}
#qb{flex:1;overflow-y:auto;overflow-x:hidden;padding:20px}
.col{max-width:900px;margin:0 auto}
.box{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:22px}
.box .chips{font-size:13px;font-weight:600;border-bottom:1px solid var(--line);padding-bottom:14px}
.box p{font-size:18px;font-weight:600;white-space:pre-wrap;margin:16px 0 0}
.box img{max-width:100%;border-radius:12px;margin-top:12px;animation:fade .5s backwards}
.opt{display:flex;align-items:center;gap:16px;width:100%;text-align:start;border-radius:18px;padding:16px 18px;margin-top:14px;border-width:2px}
.opt b{flex:none;width:32px;height:32px;display:grid;place-items:center;border-radius:50%;background:var(--soft);transition:background-color .2s,color .2s,transform .3s var(--spring)}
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
.why{margin-top:14px;white-space:pre-wrap}
.end{text-align:center;animation:rise .5s var(--ease) backwards}
.ring{position:relative;width:180px;height:180px;margin:18px auto}
.ring svg{width:180px;height:180px;transform:rotate(-90deg);stroke-width:9}
.ring circle:first-child{stroke:var(--line)}
.ring circle:last-child{stroke-dasharray:326.73;stroke-dashoffset:326.73;transition:stroke-dashoffset 1.1s var(--ease)}
.ring b{position:absolute;inset:0;display:grid;place-items:center;font-size:40px}
.end .chips{justify-content:center;border:0;margin-top:14px;font-size:15px}
footer{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:12px 18px;padding-bottom:calc(12px + env(safe-area-inset-bottom));border-top:1px solid var(--line)}
#pal{display:flex;gap:6px;flex-wrap:wrap;max-height:30vh;overflow:auto;padding:12px;border-top:1px solid var(--line);animation:up .3s var(--ease) backwards}
#pal button.ok{border-color:var(--ok);color:var(--ok)}
#pal button.no{border-color:var(--no);color:var(--no)}
#pal button.on{background:var(--ink);border-color:var(--ink);color:var(--bg)}
#toast{position:fixed;z-index:40;left:50%;bottom:90px;background:var(--ink);color:var(--bg);border-radius:999px;padding:10px 20px;font-weight:600;max-width:90vw;text-align:center;opacity:0;pointer-events:none;transform:translate(-50%,20px) scale(.9);transition:opacity .25s,transform .35s var(--spring)}
#toast.on{opacity:1;transform:translate(-50%,0) scale(1)}
.fall{position:fixed;z-index:30;top:-14px;width:8px;height:14px;border-radius:2px;pointer-events:none;animation:fall 2s ease-in forwards}
::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal}
@media(hover:hover){
  .card:hover{border-color:var(--mut);transform:translateY(-4px);box-shadow:0 14px 30px -18px rgba(0,0,0,.35)}
  .card:hover .badge{background:var(--ink);color:var(--bg);transform:scale(1.12)}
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
@media(max-width:600px){aside{width:56px;padding:10px 4px}aside button{min-width:44px;padding:0 11px}header{padding:8px}.wrap{padding:16px 12px}h1{font-size:24px}.grid{gap:10px}#qb{padding:12px}}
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
    <div class="group" id="langs"><button data-l="ar">AR</button><button data-l="fr">FR</button><button data-l="en">EN</button></div>
    <div class="group"><button data-t="light"></button><button data-t="cream"></button><button data-t="dark"></button></div>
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
var K='title,new,mind,ch,acc,faculty,year,subject,lesson,sub,all,years,prev,next,join,out,name,code,question,single,multi,check,load,empty,fail,quota,guest,finish,score,retry,redo,search,close'.split(',');
var L={
ar:'بنك الأسئلة الطبية|جلسة جديدة|الخرائط|التحديات|حسابي|اختر الكلية|اختر السنة|اختر المادة|اختر الدرس|تدرّب على درس واحد أو كل أسئلة المادة|كل الأسئلة|السنوات|السابق|التالي|دخول التحدي|تسجيل الخروج|اسمك في الترتيب|رمز التحدي|سؤال|إجابة واحدة|عدة إجابات|تحقق|جارٍ التحميل…|لا توجد أسئلة هنا|تعذر التحميل|انتهى حدك اليومي، يتجدد غداً|تتصفح كزائر. الدخول بتلجرام اختياري ويضيف اشتراكك وخرائطك السحابية.|إنهاء|نتيجتك|أعد الأخطاء|إعادة الجلسة|ابحث…|إغلاق',
fr:'Banque QCM Médicale|Nouvelle session|Cartes mentales|Défis|Mon compte|Choisir la faculté|Choisir l’année|Choisir le module|Choisir le cours|Un cours précis ou toutes les questions du module|Toutes les questions|Années|Précédent|Suivant|Rejoindre|Déconnexion|Votre nom|Code du défi|Question|Choix unique|Choix multiple|Valider|Chargement…|Aucune question|Échec du chargement|Limite du jour atteinte|Mode invité. La connexion Telegram est facultative.|Terminer|Votre score|Revoir les erreurs|Recommencer|Rechercher…|Fermer',
en:'Medical QCM Bank|New session|Mind maps|Challenges|Account|Select faculty|Select year|Select subject|Select lesson|Practice one lesson or every question in the subject|All questions|Years|Previous|Next|Join|Sign out|Your name|Challenge code|Question|Single choice|Multiple choice|Validate|Loading…|No questions here|Could not load|Daily limit reached|Browsing as guest. Telegram sign-in is optional.|Finish|Your score|Retry mistakes|Restart|Search…|Close'};
var lang=get('lang')||'ar',T={},TOK=get('tok');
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
  all('[data-l]',function(b){b.classList.toggle('on',b.dataset.l===lang);});
  all('[data-k]',function(e){e.textContent=T[e.dataset.k];});
  $('title').textContent=T.title;$('name').placeholder=T.name;$('code').placeholder=T.code;
  $('new').innerHTML=ic(I.plus)+'<span>'+T['new']+'</span>';
  [['mind','map'],['ch','cup'],['acc','user']].forEach(function(a){var b=document.querySelector('[data-p='+a[0]+']');b.innerHTML=ic(I[a[1]])+'<span>'+T[a[0]]+'</span>';b.title=T[a[0]];});
  draw();
}

/* التنقل */
var ready,mindOn;
function pane(p){
  all('.pane',function(x){x.classList.toggle('on',x.id==='p-'+p);});
  all('[data-p]',function(b){b.classList.toggle('on',b.dataset.p===p);});
  ready.then(function(){
    if(p==='mind'&&!mindOn){mindOn=1;$('p-mind').innerHTML='<iframe src="/mind"></iframe>';}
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
  var i=el(h,'input','');i.type='search';i.dir='auto';i.placeholder=T.search;i.value=S.q;
  function filter(){var q=norm(S.q);Array.prototype.forEach.call(g.children,function(c){c.hidden=!c.classList.contains('all')&&norm(c.querySelector('b').textContent).indexOf(q)<0;});}
  i.oninput=function(){S.q=i.value;filter();};
  return filter;
}
function draw(){
  var h=$('home'),n=ORDER.indexOf(S.step);h.innerHTML='';
  if(n){var c=el(h,'div','chips crumbs');
    ORDER.slice(0,n).forEach(function(s){var v=S[KEY[s]];btn(c,'',esc(s==='year'?yearName(v):v.name)+' ✎',function(){go(s);});});}
  h.insertAdjacentHTML('beforeend','<b class="mut">'+(n+1)+' / 4</b><h1>'+T[S.step]+'</h1>');
  if(S.step==='lesson')h.insertAdjacentHTML('beforeend','<div class="mut">'+T.sub+'</div>');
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
  var years={},f=el(h,'div','chips');f.style.marginTop='12px';
  filter=search(h,g);h.appendChild(g);
  S.data.rows.forEach(function(r){if(r.year)years[r.year]=1;});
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
function result(){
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
  if(pct>=80){hap('success');confetti();}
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
all('[data-t]',function(b){b.innerHTML=ic(I[{light:'sun',cream:'coffee',dark:'moon'}[b.dataset.t]]);b.onclick=function(e){theme(b.dataset.t,e);};});
all('[data-l]',function(b){b.onclick=function(){setLang(b.dataset.l);};});
all('[data-p]',function(b){b.onclick=function(){pane(b.dataset.p);};});
$('wide').onclick=function(){document.body.classList.toggle('wide');};
$('new').onclick=function(){pane('qb');ready.then(function(){go('faculty');});};
$('back').onclick=closeQuiz;
$('prev').onclick=backward;
$('next').onclick=forward;
$('grid').onclick=function(){$('pal').hidden=!$('pal').hidden;};
$('out').onclick=function(){set('tok','');location.reload();};
$('join').onclick=function(){
  var v=$('code').value.trim().split('/').pop().split('_').pop().toLowerCase(),n=$('name').value.trim();
  if(!/^[a-z0-9]{4,10}$/.test(v))return toast(T.code+' ؟');
  (guest()&&n?asGuest(n):Promise.resolve()).then(function(){$('p-ch').innerHTML='<iframe src="/ch/'+v+'"></iframe>';}).catch(function(){toast(T.fail);});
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