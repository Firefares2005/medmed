export const SITE_HTML = String.raw`<!doctype html><html lang="ar" dir="rtl" data-theme="light"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Banque QCM Médicale</title>
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=IBM+Plex+Sans+Arabic:wght@400;600;700&display=swap" rel="stylesheet">
<style>
:root{--bg:#fff;--side:#f8f8f8;--card:#fff;--soft:#f3f3f3;--ink:#111;--mut:#737373;--line:#e7e7e7;--ok:#15803d;--no:#c0362c}
[data-theme=cream]{--bg:#f6efdf;--side:#f0e7d2;--card:#fcf7ea;--soft:#ede3cb;--ink:#2b2417;--mut:#7a6e55;--line:#e0d3b5}
[data-theme=dark]{--bg:#0d0d0d;--side:#0d0d0d;--card:#171717;--soft:#202020;--ink:#f5f5f5;--mut:#8f8f8f;--line:#292929;--ok:#4ade80;--no:#f87171}
*{box-sizing:border-box}
body{margin:0;height:100vh;height:100dvh;display:flex;overflow:hidden;background:var(--bg);color:var(--ink);font-family:Inter,'IBM Plex Sans Arabic',sans-serif;line-height:1.5}
button,input{font:inherit;color:inherit}
button{cursor:pointer;border:1px solid var(--line);background:var(--card);border-radius:999px;padding:8px 14px}
button:disabled{opacity:.35;cursor:default}
button.on,button.solid{background:var(--ink);color:var(--bg);border-color:var(--ink)}
[hidden]{display:none!important}
svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;vertical-align:middle;flex:none}
aside{width:76px;flex:none;background:var(--side);border-inline-end:1px solid var(--line);display:flex;flex-direction:column;align-items:center;gap:18px;padding:16px 10px}
aside button{display:flex;align-items:center;justify-content:center;gap:10px;min-width:48px;height:48px;padding:0 13px}
aside span{display:none}
body.wide aside{width:210px;align-items:stretch}
body.wide aside span{display:inline}
body.wide aside button{justify-content:flex-start}
main{flex:1;min-width:0;display:flex;flex-direction:column}
header{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:12px 18px;border-bottom:1px solid var(--line)}
.group{display:flex;gap:2px;border:1px solid var(--line);border-radius:999px;padding:4px;flex-wrap:wrap}
.group button{border:0;padding:6px 10px;font-size:13px;font-weight:600}
#panes{flex:1;min-height:0;position:relative}
.pane{position:absolute;inset:0;overflow:auto;display:none}
.pane.on{display:block}
iframe{width:100%;height:100%;border:0;display:block}
.wrap{max-width:1180px;margin:0 auto;padding:24px 20px}
h1{font-size:30px;margin:4px 0}
.mut{color:var(--mut)}
.chips{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.crumbs{padding-bottom:18px;margin-bottom:18px;border-bottom:1px solid var(--line);font-weight:600}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:20px;margin-top:20px}
.card{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;text-align:start;border-radius:20px;padding:24px;min-height:150px}
.card:hover{border-color:var(--mut)}
.card.all{border-inline-start:6px solid var(--ink)}
.card b{display:block;font-size:20px}
.badge{background:var(--soft);border:1px solid var(--line);border-radius:999px;padding:3px 12px;font-size:14px;font-weight:700}
input{width:100%;max-width:420px;display:block;border:1px solid var(--line);background:var(--card);border-radius:14px;padding:12px;margin:10px 0}
#quiz{position:fixed;inset:0;z-index:20;background:var(--bg);display:flex;flex-direction:column}
#quiz header{justify-content:flex-start}
#qt{flex:1;min-width:0}
progress{width:100%;height:4px;appearance:none;border:0;background:var(--line);display:block}
progress::-webkit-progress-bar{background:var(--line)}
progress::-webkit-progress-value{background:var(--ink)}
#qb{flex:1;overflow:auto;padding:20px}
.col{max-width:900px;margin:0 auto}
.box{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:22px}
.box .chips{font-size:13px;font-weight:600;border-bottom:1px solid var(--line);padding-bottom:14px}
.box p{font-size:18px;font-weight:600;white-space:pre-wrap;margin:16px 0 0}
.box img{max-width:100%;border-radius:12px;margin-top:12px}
.opt{display:flex;gap:16px;width:100%;text-align:start;border-radius:18px;padding:18px;margin-top:14px;border-width:2px}
.opt.sel{border-color:var(--ink)}
.opt.ok{border-color:var(--ok);color:var(--ok);opacity:1}
.opt.no{border-color:var(--no);color:var(--no);opacity:1}
footer{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:12px 18px;border-top:1px solid var(--line)}
#pal{display:flex;gap:6px;flex-wrap:wrap;max-height:30vh;overflow:auto;padding:12px;border-top:1px solid var(--line)}
@media(max-width:600px){aside{width:56px;padding:10px 4px}aside button{min-width:44px;padding:0 11px}header{padding:8px}.wrap{padding:16px 12px}h1{font-size:24px}.grid{gap:10px}}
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
  <progress id="pr"></progress>
  <div id="qb"></div>
  <div id="pal" hidden></div>
  <footer><button id="prev" data-k="prev"></button><button id="grid"></button><button id="next" class="solid" data-k="next"></button></footer>
</div>
<script>
var BOT='__BOT__',TW=window.Telegram&&Telegram.WebApp;
function $(i){return document.getElementById(i);}
function all(s,f){Array.prototype.forEach.call(document.querySelectorAll(s),f);}
function get(k){try{return localStorage.getItem(k)||'';}catch(e){return '';}}
function set(k,v){try{localStorage.setItem(k,v);}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function ic(d){return '<svg viewBox="0 0 24 24"><path d="'+d+'"/></svg>';}
function btn(p,cls,html,fn){var b=document.createElement('button');b.className=cls;b.innerHTML=html;b.onclick=fn;p.appendChild(b);return b;}
var I={panel:'M4 4h16v16H4zM9 4v16',plus:'M12 5v14M5 12h14',map:'M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4',cup:'M8 4h8v5a4 4 0 0 1-8 0zM12 13v5M8 20h8',user:'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M4 21a8 8 0 0 1 16 0',sun:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M5 19l1-1M18 6l1-1',coffee:'M5 9h11v6a5 5 0 0 1-11 0zM16 10h2a2.5 2.5 0 0 1 0 5h-2M8 3v3M12 3v3',moon:'M20 13A8 8 0 1 1 11 4a6 6 0 0 0 9 9'};
var K='title,new,mind,ch,acc,faculty,year,subject,lesson,sub,all,years,prev,next,join,out,name,code,question,single,multi,check,load,empty,fail,quota,guest'.split(',');
var L={
ar:'بنك الأسئلة الطبية|جلسة جديدة|الخرائط|التحديات|حسابي|اختر الكلية|اختر السنة|اختر المادة|اختر الدرس|تدرّب على درس واحد أو كل أسئلة المادة|كل الأسئلة|السنوات|السابق|التالي|دخول التحدي|تسجيل الخروج|اسمك في الترتيب|رمز التحدي|سؤال|إجابة واحدة|عدة إجابات|تحقق|جارٍ التحميل…|لا توجد أسئلة هنا|تعذر التحميل|انتهى حدك اليومي، يتجدد غداً|تتصفح كزائر. الدخول بتلجرام اختياري ويضيف اشتراكك وخرائطك السحابية.',
fr:'Banque QCM Médicale|Nouvelle session|Cartes mentales|Défis|Mon compte|Choisir la faculté|Choisir l’année|Choisir le module|Choisir le cours|Un cours précis ou toutes les questions du module|Toutes les questions|Années|Précédent|Suivant|Rejoindre|Déconnexion|Votre nom|Code du défi|Question|Choix unique|Choix multiple|Valider|Chargement…|Aucune question|Échec du chargement|Limite du jour atteinte|Mode invité. La connexion Telegram est facultative.',
en:'Medical QCM Bank|New session|Mind maps|Challenges|Account|Select faculty|Select year|Select subject|Select lesson|Practice one lesson or every question in the subject|All questions|Years|Previous|Next|Join|Sign out|Your name|Challenge code|Question|Single choice|Multiple choice|Validate|Loading…|No questions here|Could not load|Daily limit reached|Browsing as guest. Telegram sign-in is optional.'};
var lang=get('lang')||'ar',T={},TOK=get('tok');
function guest(){return TOK.charAt(0)==='-';}
function post(url,body){return fetch(url,{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+TOK},body:JSON.stringify(body)}).then(function(r){return r.json().then(function(j){if(!r.ok){j.status=r.status;throw j;}return j;});});}
function keep(j){TOK=j.token;set('tok',TOK);set('uname',j.user.name);}
function asGuest(n){return post('/api/auth/guest',{name:n||'',token:TOK}).then(keep);}

function theme(t){
  document.documentElement.setAttribute('data-theme',t);set('site_theme',t);
  set('mmtheme',t==='dark'?'dark':'light');set('mmbg',JSON.stringify({light:t==='light'?'#ffffff':'',dark:''}));
  set('ch_theme',{light:'white',cream:'cream',dark:'black'}[t]);
  all('[data-t]',function(b){b.classList.toggle('on',b.dataset.t===t);});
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
window.onTg=function(u){post('/api/auth/tg',u).then(function(j){keep(j);location.reload();}).catch(function(){alert(T.fail);});};

/* القوائم */
var S={step:'faculty',items:null,yr:''},ORDER=['faculty','year','subject','lesson'],KEY={faculty:'fac',year:'dept',subject:'subj'};
function go(step){
  S.step=step;S.items=null;S.data=null;S.err='';S.yr='';draw();
  var req=step==='lesson'?{act:'overview',subj:S.subj}:{act:'items',step:step,fac:S.fac,dept:S.dept};
  post('/api/qb',req).then(function(r){if(S.step!==step)return;if(step==='lesson')S.data=r;else S.items=r.items;draw();})
  .catch(function(){S.err=T.fail;draw();});
}
function yearName(d){var i=['first','second','third','fourth','fifth','sixth'].indexOf(d.dept);return lang==='ar'?d.name:(lang==='fr'?'Année ':'Year ')+(i+1);}
function card(g,name,count,cls,fn){btn(g,'card '+cls,'<div><b dir="auto">'+esc(name)+'</b>'+(count===null?'':'<span class="mut">'+count+' QCM</span>')+'</div>'+(count===null?'':'<span class="badge">'+count+'</span>'),fn);}
function draw(){
  var h=$('home'),n=ORDER.indexOf(S.step);h.innerHTML='';
  if(n){var c=document.createElement('div');c.className='chips crumbs';h.appendChild(c);
    ORDER.slice(0,n).forEach(function(s){var v=S[KEY[s]];btn(c,'',esc(s==='year'?yearName(v):v.name)+' ✎',function(){go(s);});});}
  h.insertAdjacentHTML('beforeend','<b class="mut">'+(n+1)+' / 4</b><h1>'+T[S.step]+'</h1>');
  if(S.step==='lesson')h.insertAdjacentHTML('beforeend','<div class="mut">'+T.sub+'</div>');
  if(S.err){h.insertAdjacentHTML('beforeend','<p>'+S.err+'</p>');btn(h,'',T['new'],function(){go('faculty');});return;}
  if(!(S.step==='lesson'?S.data:S.items)){h.insertAdjacentHTML('beforeend','<p class="mut">'+T.load+'</p>');return;}
  var g=document.createElement('div');g.className='grid';
  if(S.step!=='lesson'){
    h.appendChild(g);
    S.items.forEach(function(it){card(g,S.step==='year'?yearName(it.val):it.label,null,'',function(){S[KEY[S.step]]=it.val;go(ORDER[n+1]);});});
    return;
  }
  var years={},f=document.createElement('div');f.className='chips';h.appendChild(f);h.appendChild(g);
  S.data.rows.forEach(function(r){if(r.year)years[r.year]=1;});
  f.insertAdjacentHTML('beforeend','<span class="mut">'+T.years+':</span>');
  [''].concat(Object.keys(years).sort().reverse()).forEach(function(y){btn(f,S.yr===y?'on':'',y?esc(y):'∗',function(){S.yr=y;draw();});});
  var rows=S.data.rows.filter(function(r){return !S.yr||String(r.year)===S.yr;});
  card(g,T.all,rows.length,'all',function(){start(rows,T.all);});
  S.data.lessons.forEach(function(l){var x=rows.filter(function(r){return r.lesson_id===l.id;});card(g,l.name,x.length,'',function(){start(x,l.name);});});
}

/* الاختبار */
var Z,cache={};
function start(rows,name){if(!rows.length)return alert(T.empty);Z={rows:rows,name:name,i:0,a:{}};$('quiz').hidden=false;$('pal').hidden=true;show(0);}
function show(i){
  if(i<0||i>=Z.rows.length)return;
  Z.i=i;var r=Z.rows[i];nav();
  if(cache[r.id])return paint(cache[r.id]);
  $('qb').innerHTML='<p class="mut col">'+T.load+'</p>';
  post('/api/qb',{act:'q',id:r.id}).then(function(x){cache[r.id]=x.q;if(Z.rows[Z.i].id===r.id)paint(x.q);})
  .catch(function(e){$('qb').innerHTML='<p class="col">'+(e.err==='quota'?T.quota:T.fail)+'</p>';});
}
function nav(){
  var n=Z.rows.length,ok=0,no=0,dots='';
  Z.rows.forEach(function(r){var a=Z.a[r.id];if(a&&a.done){if(a.ok)ok++;else no++;}});
  $('cok').textContent='✓ '+ok;$('cno').textContent='✗ '+no;
  $('qt').innerHTML='<b dir="auto">'+esc(Z.name)+'</b> <span class="mut">'+esc(S.subj.name)+'</span>';
  $('pr').max=n;$('pr').value=Z.i+1;$('prev').disabled=!Z.i;$('next').disabled=Z.i===n-1;
  if(n<=12)for(var k=0;k<n;k++)dots+=k===Z.i?' ●':' ·';
  $('grid').textContent='▦ '+(Z.i+1)+' / '+n+dots;
  var p=$('pal');p.innerHTML='';
  Z.rows.forEach(function(r,k){var a=Z.a[r.id];btn(p,k===Z.i?'on':'',(k+1)+(a&&a.done?(a.ok?' ✓':' ✗'):''),function(){p.hidden=true;show(k);});});
}
function paint(q){
  var r=Z.rows[Z.i],a=Z.a[r.id]||(Z.a[r.id]={sel:[]}),box=$('qb');
  var tags=[T.question+' '+(Z.i+1)+' / '+Z.rows.length,r.year,r.state,q.multi?T.multi:T.single].filter(Boolean);
  box.innerHTML='<div class="col"><div class="box"><div class="chips">'+tags.map(function(t){return '<span class="badge">'+esc(t)+'</span>';}).join('')+'</div><p dir="auto">'+esc(q.text)+'</p>'+(q.img?'<img src="'+esc(q.img)+'" alt="">':'')+'</div></div>';
  var col=box.firstChild;
  function check(){a.done=true;a.ok=q.ans.length===a.sel.length&&a.sel.every(function(x){return q.ans.indexOf(x)>-1;});nav();paint(q);}
  q.opts.forEach(function(o,k){
    var on=a.sel.indexOf(k)>-1,cls='opt';
    if(a.done)cls+=q.ans.indexOf(k)>-1?' ok':on?' no':'';else if(on)cls+=' sel';
    btn(col,cls,'<b>'+'ABCDEFGHIJ'[k]+'</b><span dir="auto">'+esc(o)+'</span>',function(){
      if(a.done)return;
      if(!q.multi){a.sel=[k];if(q.ans.length)return check();}
      else if(on)a.sel.splice(a.sel.indexOf(k),1);else a.sel.push(k);
      paint(q);
    });
  });
  if(q.multi&&!a.done)btn(col,'solid opt',T.check,function(){if(a.sel.length)check();});
  if(a.done&&q.ex)col.insertAdjacentHTML('beforeend','<div class="box" style="margin-top:14px" dir="auto">💡 '+esc(q.ex)+'</div>');
}

$('wide').innerHTML=ic(I.panel);$('back').innerHTML='✕';
all('[data-t]',function(b){b.innerHTML=ic(I[{light:'sun',cream:'coffee',dark:'moon'}[b.dataset.t]]);b.onclick=function(){theme(b.dataset.t);};});
all('[data-l]',function(b){b.onclick=function(){setLang(b.dataset.l);};});
all('[data-p]',function(b){b.onclick=function(){pane(b.dataset.p);};});
$('wide').onclick=function(){document.body.classList.toggle('wide');};
$('new').onclick=function(){pane('qb');ready.then(function(){go('faculty');});};
$('back').onclick=function(){$('quiz').hidden=true;};
$('prev').onclick=function(){show(Z.i-1);};
$('next').onclick=function(){show(Z.i+1);};
$('grid').onclick=function(){$('pal').hidden=!$('pal').hidden;};
$('out').onclick=function(){set('tok','');location.reload();};
$('join').onclick=function(){
  var v=$('code').value.trim().split('/').pop().split('_').pop().toLowerCase(),n=$('name').value.trim();
  if(!/^[a-z0-9]{4,10}$/.test(v))return alert(T.code+' ؟');
  (guest()&&n?asGuest(n):Promise.resolve()).then(function(){$('p-ch').innerHTML='<iframe src="/ch/'+v+'"></iframe>';}).catch(function(){alert(T.fail);});
};
function boot(){
  if(TW&&TW.initData){TW.ready();TW.expand();return post('/api/auth/tg',{initData:TW.initData}).then(keep);}
  if(!TOK)return asGuest();
  return post('/api/qb',{act:'items',step:'faculty'}).catch(function(e){if(e.status!==401)throw e;TOK='';return asGuest();});
}
theme(get('site_theme')||'light');
setLang(lang);
ready=boot();
ready.then(function(){go('faculty');},function(){S.err=T.fail;draw();});
</script></body></html>`;