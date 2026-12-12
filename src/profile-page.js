/* profile-page.js : صفحة الملف الشخصي المستقلة (/profile?uid=...) */
import { ICON } from "./icon-data.js";

export const PROFILE_HTML = String.raw`<!doctype html><html lang="ar" dir="rtl" data-theme="light"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>sinusale — Profile</title>
<link rel="icon" type="image/png" href="data:image/png;base64,${ICON}">
<link rel="apple-touch-icon" href="data:image/png;base64,${ICON}">
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=IBM+Plex+Sans+Arabic:wght@400;600;700&display=swap" rel="stylesheet">
<style>
:root{--bg:#fff;--side:#f8f8f8;--card:#fff;--soft:#f3f3f3;--ink:#111;--mut:#737373;--line:#e7e7e7;--ok:#15803d;--no:#c0362c;--ease:cubic-bezier(.2,.8,.2,1);--spring:cubic-bezier(.34,1.56,.64,1)}
[data-theme=cream]{--bg:#f6efdf;--side:#f0e7d2;--card:#fcf7ea;--soft:#ede3cb;--ink:#2b2417;--mut:#7a6e55;--line:#e0d3b5}
[data-theme=dark]{--bg:#0d0d0d;--side:#0d0d0d;--card:#171717;--soft:#202020;--ink:#f5f5f5;--mut:#8f8f8f;--line:#292929;--ok:#4ade80;--no:#f87171}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
body{margin:0;min-height:100vh;min-height:100dvh;display:flex;flex-direction:column;background:var(--bg);color:var(--ink);font-family:Inter,'IBM Plex Sans Arabic',sans-serif;font-size:14px;line-height:1.5}
button,textarea{font:inherit;color:inherit}
button{cursor:pointer;border:1px solid var(--line);background:var(--card);border-radius:8px;padding:7px 13px;display:inline-flex;align-items:center;gap:6px;transition:transform .2s var(--spring),border-color .2s,background-color .2s,opacity .2s}
button:active:not(:disabled){transform:scale(.97)}
button:disabled{opacity:.4;cursor:default}
button.solid{background:var(--ink);color:var(--bg);border-color:var(--ink)}
[hidden]{display:none!important}
svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}
header{position:sticky;top:0;z-index:10;display:flex;align-items:center;gap:10px;padding:10px 16px;padding-top:calc(10px + env(safe-area-inset-top));border-bottom:1px solid var(--line);background:var(--side)}
header b{flex:1;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wrap{width:100%;max-width:960px;margin:0 auto;padding:18px 16px 36px}
.pf-head{display:flex;align-items:center;gap:16px;padding:18px;background:var(--card);border:1px solid var(--line);border-radius:16px;animation:up .35s var(--ease) backwards}
.pva{position:relative;display:grid;place-items:center;width:76px;height:76px;min-width:76px;border-radius:50%;overflow:hidden;background:var(--ink);color:var(--bg);font-size:30px;font-weight:700;flex:none}
.pva img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;background:#fff}
.pf-head h1{margin:0;font-size:22px;line-height:1.25}
.mut{color:var(--mut)}
.sub{font-size:13px;margin-top:4px}
.bio-box{margin-top:16px;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px}
.bio-box textarea{display:block;width:100%;margin:0 0 10px;padding:10px;border:1px solid var(--line);border-radius:8px;background:var(--bg);resize:vertical}
.bio-text{margin:0;white-space:pre-wrap}
.sec{display:flex;align-items:center;gap:8px;margin:24px 0 12px;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--mut)}
.sec::after{content:"";flex:1;height:1px;background:var(--line)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}
.card{display:flex;flex-direction:column;align-items:stretch;justify-content:space-between;gap:12px;min-height:140px;padding:16px;border-radius:12px;text-align:start;background:var(--card);border:1px solid var(--line);transition:transform .2s var(--ease),border-color .2s}
.card:hover{border-color:var(--mut);transform:translateY(-2px)}
.pct{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}
.pic{width:40px;height:40px;border-radius:8px;border:1px solid var(--line);background:var(--soft);display:grid;place-items:center;font-size:20px;flex:none}
.pcd{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:12.5px;margin-top:4px}
.pcg{border:1px solid var(--line);border-radius:4px;padding:1px 8px;font-size:11px;color:var(--mut)}
.sk{height:84px;border-radius:12px;background:linear-gradient(90deg,var(--soft) 25%,var(--line) 50%,var(--soft) 75%);background-size:200% 100%;animation:sh 1.2s infinite}
#runBox{position:fixed;inset:0;z-index:20;display:flex;flex-direction:column;background:var(--bg)}
#runBox iframe{flex:1;width:100%;border:0}
#toast{position:fixed;z-index:40;left:50%;bottom:28px;background:var(--ink);color:var(--bg);border-radius:999px;padding:8px 18px;font-weight:600;max-width:90vw;text-align:center;opacity:0;pointer-events:none;transform:translate(-50%,16px);transition:opacity .2s,transform .25s var(--ease)}
#toast.on{opacity:1;transform:translate(-50%,0)}
@keyframes sh{to{background-position:-200% 0}}
@keyframes up{from{opacity:0;transform:translateY(12px)}}
@media(max-width:600px){
  .pf-head{padding:14px}
  .pva{width:62px;height:62px;min-width:62px;font-size:24px}
  .pf-head h1{font-size:19px}
  .grid{grid-template-columns:1fr 1fr;gap:8px}
}
@media(max-width:400px){.grid{grid-template-columns:1fr}}
</style></head><body>
<header>
  <button id="backBtn"></button>
  <b id="hdTitle"></b>
</header>
<div class="wrap" id="app"></div>
<div id="runBox" hidden>
  <header>
    <button id="runBack"></button>
    <b id="runTitle" dir="auto"></b>
    <button id="runOpen" hidden></button>
  </header>
  <iframe id="runFrame" sandbox="allow-scripts allow-forms" referrerpolicy="no-referrer"></iframe>
</div>
<div id="toast" role="status"></div>
<script>
var TW=window.Telegram&&Telegram.WebApp;
function $(i){return document.getElementById(i);}
function get(k){try{return localStorage.getItem(k)||'';}catch(e){return '';}}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function ic(d){return '<svg viewBox="0 0 24 24"><path d="'+d+'"/></svg>';}
var qs=new URLSearchParams(location.search);
var lang=qs.get('lang')||get('lang')||'ar';
if(!{ar:1,fr:1,en:1}[lang])lang='ar';
document.documentElement.lang=lang;
document.documentElement.dir=lang==='ar'?'rtl':'ltr';
var theme=qs.get('theme')||get('theme')||'light';
if({light:1,cream:1,dark:1}[theme])document.documentElement.dataset.theme=theme;
function pl(a,f,e){return lang==='fr'?f:lang==='en'?e:a;}
var TOK=get('tok');
var toastT;
function toast(m){var t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove('on');},2200);}
function post(body){
  return fetch('/api/plg',{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+TOK},body:JSON.stringify(body)})
    .then(function(r){return r.json().then(function(j){if(!r.ok)throw j;return j;});});
}
function avHtml(name,photo){
  var ch=String(name||'?').trim().charAt(0).toUpperCase()||'?';
  return '<span class="pva">'+esc(ch)+(photo?'<img src="'+esc(photo)+'" alt="" referrerpolicy="no-referrer" onerror="this.remove()">':'')+'</span>';
}
var ICON_BACK='M19 12H5M12 19l-7-7 7-7';
var ICON_GLOBE='M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18';
function goBack(){if(!$('runBox').hidden){closeRun();return;}if(history.length>1)history.back();else location.href='/';}
$('backBtn').innerHTML=ic(ICON_BACK)+'<span>'+esc(pl('رجوع','Retour','Back'))+'</span>';
$('backBtn').onclick=goBack;
$('hdTitle').textContent=pl('الملف الشخصي','Profil','Profile');
$('runBack').innerHTML=ic(ICON_BACK)+'<span>'+esc(pl('رجوع','Retour','Back'))+'</span>';
$('runBack').onclick=closeRun;
try{if(TW&&TW.initData){TW.ready();TW.BackButton.show();TW.BackButton.onClick(goBack);}}catch(e){}

function closeRun(){
  $('runBox').hidden=true;
  $('runFrame').srcdoc='';
}
function openPlugin(p){
  $('runTitle').textContent=p.name||'';
  $('runOpen').hidden=true;
  $('runBox').hidden=false;
  $('runFrame').srcdoc='<p style="padding:20px;font-family:sans-serif;color:#777">'+esc(pl('جارٍ التحميل…','Chargement…','Loading…'))+'</p>';
  post({act:'get',id:p.id}).then(function(r){
    var m=String(r.code||'').match(/^<meta name="x-link" content="([^"]+)">/);
    var link=m?m[1]:'';
    if(link){
      $('runOpen').hidden=false;
      $('runOpen').innerHTML=ic(ICON_GLOBE)+'<span>'+esc(pl('فتح في المتصفح','Ouvrir','Open'))+'</span>';
      $('runOpen').onclick=function(){if(TW&&TW.initData)TW.openLink(link);else window.open(link,'_blank','noopener');};
    }
    var st=getComputedStyle(document.documentElement);
    var vars=':root{--bg:'+st.getPropertyValue('--bg')+';--card:'+st.getPropertyValue('--card')+';--soft:'+st.getPropertyValue('--soft')+';--ink:'+st.getPropertyValue('--ink')+';--mut:'+st.getPropertyValue('--mut')+';--line:'+st.getPropertyValue('--line')+';}';
    $('runFrame').srcdoc='<!doctype html><html dir="'+(lang==='ar'?'rtl':'ltr')+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>'+vars+'body{margin:0;font-family:Inter,sans-serif;background:var(--bg);color:var(--ink)}</style></head><body>'+r.code+'</body></html>';
  }).catch(function(){toast(pl('تعذر التحميل','Échec du chargement','Could not load'));closeRun();});
}

var uid=qs.get('uid');
var app=$('app');
if(!uid){
  app.innerHTML='<p class="mut">'+esc(pl('المستخدم غير موجود','Utilisateur introuvable','User not found'))+'</p>';
}else{
  app.innerHTML='<div class="sk"></div>';
  post({act:'profile',uid:uid,photo:get('uphoto')}).then(function(r){
    app.innerHTML='';
    var who=r.author||'?';
    var meta=r.list.length+' '+pl('إضافة','plugins','plugins');
    if(r.since)meta+=' · '+pl('منذ ','depuis le ','since ')+new Date(r.since).toLocaleDateString(lang==='ar'?'ar-DZ':lang);
    document.title=who+' — sinusale';
    var head=document.createElement('div');head.className='pf-head';
    head.innerHTML=avHtml(who,r.photo)+'<div><h1 dir="auto">'+esc(who)+'</h1><div class="mut sub">'+esc(meta)+'</div></div>';
    app.appendChild(head);

    if(r.me||r.bio){
      var bb=document.createElement('div');bb.className='bio-box';
      if(r.me){
        var ta=document.createElement('textarea');ta.rows=3;ta.maxLength=300;ta.dir='auto';ta.value=r.bio||'';
        ta.placeholder=pl('اكتب نبذة عنك…','Parlez de vous…','Write a short bio…');
        var sv=document.createElement('button');sv.className='solid';sv.textContent=pl('حفظ النبذة','Enregistrer','Save bio');
        sv.onclick=function(){
          sv.disabled=true;
          post({act:'setbio',bio:ta.value}).then(function(){sv.disabled=false;toast('✅');}).catch(function(){sv.disabled=false;toast('❌');});
        };
        bb.appendChild(ta);bb.appendChild(sv);
      }else{
        var p=document.createElement('p');p.className='bio-text';p.dir='auto';p.textContent=r.bio;bb.appendChild(p);
      }
      app.appendChild(bb);
    }

    var sec=document.createElement('div');sec.className='sec';sec.textContent=pl('الإضافات','Plugins','Plugins');
    app.appendChild(sec);
    var grid=document.createElement('div');grid.className='grid';app.appendChild(grid);
    if(!r.list.length){
      var em=document.createElement('p');em.className='mut';em.textContent=pl('لا توجد إضافات منشورة','Aucun plugin publié','No published plugins');
      app.appendChild(em);
    }else{
      r.list.forEach(function(p){
        var c=document.createElement('button');c.className='card';
        var ico=/^[\x20-\x7E]+$/.test(p.icon||'')?'🧩':(p.icon||'🧩');
        c.innerHTML='<div><div class="pct"><span class="pic">'+esc(ico)+'</span>'+(p.tag?'<span class="pcg" dir="auto">'+esc(p.tag)+'</span>':'')+'</div><b dir="auto">'+esc(p.name)+'</b><div class="mut pcd" dir="auto">'+esc(p.descr||'')+'</div></div>';
        c.onclick=function(){openPlugin(p);};
        grid.appendChild(c);
      });
    }
  }).catch(function(){
    app.innerHTML='<p class="mut">'+esc(pl('تعذر تحميل الملف الشخصي','Impossible de charger le profil','Could not load profile'))+'</p>';
  });
}
</script></body></html>`;
