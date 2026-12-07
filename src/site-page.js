export const SITE_HTML = String.raw`<!doctype html><html lang="ar" dir="rtl" data-theme="cream"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>MedStudy</title>
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;700&display=swap" rel="stylesheet">
<style>
:root{--bg:#f3f6f7;--card:#fff;--ink:#12252d;--mut:#5d727b;--line:#dbe4e7;--ac:#0c6e7a;--on:#fff;--ok:#237a4b;--no:#b23b32}
[data-theme=cream]{--bg:#f3ead8;--card:#fbf6e9;--ink:#2d2619;--mut:#75684f;--line:#dfd1b1;--ac:#1d6660}
[data-theme=dark]{--bg:#101920;--card:#18242d;--ink:#e5edf0;--mut:#93a7b1;--line:#2a3a45;--ac:#52c2c9;--on:#08151a;--ok:#6cc592;--no:#e8837a}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font-family:'IBM Plex Sans Arabic','Segoe UI',Tahoma,sans-serif;line-height:1.7;display:flex;height:100vh;height:100dvh;overflow:hidden}
button,input{font:inherit;color:inherit}
button{cursor:pointer}
:focus-visible{outline:2px solid var(--ac);outline-offset:2px}
aside{width:240px;flex:none;background:var(--card);border-inline-end:1px solid var(--line);display:flex;flex-direction:column;gap:4px;padding:18px 12px;overflow:auto}
.logo{font-size:21px;font-weight:700;padding:0 10px 14px}
.nav{border:0;background:none;text-align:start;padding:10px 12px;border-radius:10px;font-weight:500}
.nav:hover{background:var(--bg)}
.nav.on{background:var(--ac);color:var(--on)}
.themes{margin-top:auto;display:flex;gap:4px;background:var(--bg);border-radius:12px;padding:4px}
.themes button{flex:1;border:0;background:none;border-radius:9px;padding:6px 0;font-size:13px}
.themes button.on{background:var(--card);font-weight:700}
main{flex:1;min-width:0;display:flex;flex-direction:column}
header{display:none;align-items:center;gap:12px;padding:8px 12px;background:var(--card);border-bottom:1px solid var(--line)}
#menu{border:1px solid var(--line);background:none;border-radius:8px;padding:2px 12px}
#panes{flex:1;min-height:0;position:relative}
.pane{position:absolute;inset:0;overflow:auto;display:none}
.pane.on{display:block}
iframe{width:100%;height:100%;border:0;display:block}
.wrap{max-width:760px;margin:0 auto;padding:28px 18px}
h1{font-size:30px;line-height:1.4;margin:0 0 6px}
h2{font-size:21px;margin:0 0 10px}
.mut{color:var(--mut);font-size:14px}
.ecg{width:100%;height:70px;margin:14px 0;fill:none;stroke:var(--ac);stroke-width:2.5;stroke-linejoin:round}
.list{border:1px solid var(--line);border-radius:14px;background:var(--card);overflow:hidden;margin:14px 0}
.row{display:block;width:100%;text-align:start;border:0;border-bottom:1px solid var(--line);background:none;padding:14px 16px}
.row:last-child{border:0}
.row:hover{background:var(--bg)}
.row b{display:block}
.btn{border:1px solid var(--ac);background:var(--ac);color:var(--on);border-radius:10px;padding:10px 18px;font-weight:700;text-decoration:none;display:inline-block}
.btn.g{background:none;color:var(--ink);border-color:var(--line)}
.bar{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}
input{width:100%;border:1px solid var(--line);border-radius:10px;background:var(--card);padding:11px;margin:6px 0}
.q{font-size:18px;font-weight:500;margin:14px 0}
.q img{max-width:100%;display:block;border-radius:10px;margin-top:10px}
.opt{display:flex;gap:12px;width:100%;text-align:start;border:1.5px solid var(--line);background:var(--card);border-radius:12px;padding:12px 14px;margin:8px 0}
.opt.sel{border-color:var(--ac)}
.opt.ok{border-color:var(--ok);box-shadow:inset 0 0 0 1px var(--ok)}
.opt.no{border-color:var(--no);box-shadow:inset 0 0 0 1px var(--no)}
progress{width:100%;height:6px;accent-color:var(--ac)}
#shade{display:none}
@media(max-width:760px){
header{display:flex}
aside{position:fixed;top:0;bottom:0;right:0;z-index:20;transform:translateX(105%);transition:transform .2s}
body.open aside{transform:none}
body.open #shade{display:block;position:fixed;inset:0;background:#0007;z-index:10}
}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
</style></head><body>
<aside>
  <div class="logo">MedStudy 🩺</div>
  <button class="nav" data-p="home">الرئيسية</button>
  <button class="nav" data-p="qb">بنك الأسئلة</button>
  <button class="nav" data-p="mind">الخرائط الذهنية</button>
  <button class="nav" data-p="ch">التحديات</button>
  <button class="nav" data-p="acc">حسابي</button>
  <div class="themes"><button data-t="light">فاتح</button><button data-t="cream">كريمي</button><button data-t="dark">داكن</button></div>
</aside>
<div id="shade"></div>
<main>
  <header><button id="menu" aria-label="القائمة">☰</button><b id="title"></b></header>
  <div id="panes">
    <section class="pane" id="p-home"><div class="wrap">
      <h1>راجع الطب بالأسئلة والخرائط</h1>
      <div class="mut">ابدأ مباشرة، دون تسجيل.</div>
      <svg class="ecg" viewBox="0 0 600 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 45H150l15-8 15 8h30l10 10 14-50 16 62 10-22h50q20-26 40 0H600"/></svg>
      <div class="list">
        <button class="row" data-p="qb"><b>بنك الأسئلة</b><span class="mut">اختر الكلية والسنة والمادة ثم الدرس</span></button>
        <button class="row" data-p="mind"><b>الخرائط الذهنية</b><span class="mut">ارسم خريطة الدرس ونزّلها</span></button>
        <button class="row" data-p="ch"><b>التحديات</b><span class="mut">امتحان جماعي بوقت محدد وترتيب</span></button>
      </div>
      <a class="btn g" id="botlink" target="_blank" rel="noopener">افتح البوت في تلجرام</a>
    </div></section>
    <section class="pane" id="p-qb"><div class="wrap" id="qb"></div></section>
    <section class="pane" id="p-mind"></section>
    <section class="pane" id="p-ch"><div class="wrap">
      <h2>ادخل تحدياً</h2>
      <div id="gn"><input id="name" maxlength="30" placeholder="اسمك في لوحة الترتيب"></div>
      <input id="code" placeholder="رمز التحدي أو رابطه" dir="auto">
      <button class="btn" id="join">دخول التحدي</button>
    </div></section>
    <section class="pane" id="p-acc"><div class="wrap">
      <h2>حسابي</h2><p id="who"></p>
      <div class="mut" id="accnote"></div><div id="lw"></div>
      <button class="btn g" id="out">تسجيل الخروج</button>
    </div></section>
  </div>
</main>
<script>
var BOT='__BOT__',TW=window.Telegram&&Telegram.WebApp;
function $(i){return document.getElementById(i);}
function all(s,f){Array.prototype.forEach.call(document.querySelectorAll(s),f);}
function get(k){try{return localStorage.getItem(k)||'';}catch(e){return '';}}
function set(k,v){try{localStorage.setItem(k,v);}catch(e){}}
var TOK=get('tok');
function guest(){return TOK.charAt(0)==='-';}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function post(url,body){
  return fetch(url,{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+TOK},body:JSON.stringify(body)})
  .then(function(r){return r.json().then(function(j){if(!r.ok){j.status=r.status;throw j;}return j;});});
}
function keep(j){TOK=j.token;set('tok',TOK);set('uname',j.user.name);}
function asGuest(name){return post('/api/auth/guest',{name:name||'',token:TOK}).then(keep);}

function theme(t){
  document.documentElement.setAttribute('data-theme',t);set('site_theme',t);
  set('mmtheme',t==='dark'?'dark':'light');
  set('mmbg',JSON.stringify({light:t==='light'?'#ffffff':'',dark:''}));
  set('ch_theme',{light:'white',cream:'cream',dark:'black'}[t]);
  all('[data-t]',function(b){b.classList.toggle('on',b.dataset.t===t);});
}
all('[data-t]',function(b){b.onclick=function(){theme(b.dataset.t);};});
theme(get('site_theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'cream'));

var NAMES={home:'الرئيسية',qb:'بنك الأسئلة',mind:'الخرائط الذهنية',ch:'التحديات',acc:'حسابي'},loaded={},ready;
function open_(p){
  all('.nav',function(b){b.classList.toggle('on',b.dataset.p===p);});
  all('.pane',function(x){x.classList.toggle('on',x.id==='p-'+p);});
  $('title').textContent=NAMES[p];document.body.classList.remove('open');
  ready.then(function(){
    if(p==='mind'&&!loaded.mind){loaded.mind=1;$('p-mind').innerHTML='<iframe src="/mind" title="الخرائط"></iframe>';}
    if(p==='qb'&&!loaded.qb){loaded.qb=1;menu('faculty');}
    if(p==='ch')$('gn').hidden=!guest();
    if(p==='acc')account();
  });
}
all('[data-p]',function(b){b.onclick=function(){open_(b.dataset.p);};});
$('menu').onclick=function(){document.body.classList.add('open');};
$('shade').onclick=function(){document.body.classList.remove('open');};
$('botlink').href='https://t.me/'+BOT;

function account(){
  $('who').textContent=get('uname');
  $('out').hidden=guest();
  $('accnote').textContent=guest()?'تتصفح كزائر، وخرائطك محفوظة في هذا المتصفح فقط. الدخول بتلجرام اختياري: يضيف اشتراكك وخرائطك السحابية والتوليد بالذكاء.':'';
  if(guest()&&!$('lw').firstChild){
    var s=document.createElement('script');s.src='https://telegram.org/js/telegram-widget.js?22';
    s.setAttribute('data-telegram-login',BOT);s.setAttribute('data-size','large');
    s.setAttribute('data-onauth','onTg(user)');s.setAttribute('data-request-access','write');
    $('lw').appendChild(s);
  }
}
window.onTg=function(u){
  post('/api/auth/tg',u).then(function(j){keep(j);location.reload();})
  .catch(function(e){alert(e.err==='chan'?'اشترك في قناة البوت ثم أعد المحاولة':'تعذر تسجيل الدخول');});
};
$('out').onclick=function(){TOK='';set('tok','');location.reload();};

$('join').onclick=function(){
  var v=$('code').value.trim().split('/').pop().split('_').pop().toLowerCase();
  if(!/^[a-z0-9]{4,10}$/.test(v))return alert('رمز التحدي غير صحيح');
  var n=$('name').value.trim();
  (guest()&&n?asGuest(n):Promise.resolve()).then(function(){
    $('p-ch').innerHTML='<iframe src="/ch/'+v+'" title="التحدي"></iframe>';
  }).catch(function(){alert('تعذر الدخول، أعد المحاولة');});
};

var Q={},TITLE={faculty:'اختر الكلية',year:'اختر السنة',subject:'اختر المادة',lesson:'اختر الدرس'},
    PREV={year:'faculty',subject:'year',lesson:'subject'},NEXT={faculty:['fac','year'],year:['dept','subject'],subject:['subj','lesson']};
function btn(parent,cls,html,fn){var b=document.createElement('button');b.className=cls;b.innerHTML=html;b.onclick=fn;parent.appendChild(b);return b;}
function fail(msg){$('qb').innerHTML='<p>'+msg+'</p>';btn($('qb'),'btn g','العودة للقائمة',function(){menu('faculty');});}
function menu(step){
  var box=$('qb');box.innerHTML='<p class="mut">جارٍ التحميل…</p>';
  post('/api/qb',{act:'items',step:step,fac:Q.fac,dept:Q.dept,subj:Q.subj}).then(function(r){
    box.innerHTML='<h2>'+TITLE[step]+'</h2>';
    if(PREV[step])btn(box,'btn g','رجوع',function(){menu(PREV[step]);});
    var list=document.createElement('div');list.className='list';box.appendChild(list);
    if(!r.items.length)list.innerHTML='<p class="row">لا يوجد محتوى هنا بعد</p>';
    r.items.forEach(function(it){
      btn(list,'row',esc(it.label),function(){
        if(NEXT[step]){Q[NEXT[step][0]]=it.val;return menu(NEXT[step][1]);}
        post('/api/qb',{act:'ids',lesson:it.all?null:it.val,subj:Q.subj}).then(function(x){
          if(!x.ids.length)return fail('لا توجد أسئلة في هذا الدرس');
          Q.ids=x.ids;Q.done={};Q.score=0;show(0);
        }).catch(function(){fail('تعذر التحميل');});
      });
    });
  }).catch(function(){fail('تعذر التحميل');});
}
function show(i){
  var n=Q.ids.length;i=(i+n)%n;
  post('/api/qb',{act:'q',id:Q.ids[i]}).then(function(r){
    var q=r.q,box=$('qb'),sel=[],done=false,opts=[];
    box.innerHTML='<progress max="'+n+'" value="'+(i+1)+'"></progress><div class="mut">سؤال '+(i+1)+' من '+n+'، الصحيحة: '+Q.score+'</div><div class="mut">'+esc(q.head)+'</div><div class="q" dir="auto">'+esc(q.text)+(q.img?'<img src="'+esc(q.img)+'" alt="صورة السؤال">':'')+'</div>'+(q.multi?'<div class="mut">أكثر من إجابة ممكنة</div>':'');
    q.opts.forEach(function(o,k){
      var b=btn(box,'opt','<b>'+'ABCDEFGHIJ'[k]+'</b><span dir="auto">'+esc(o)+'</span>',function(){
        if(done)return;
        if(!q.multi)sel=[k];else if(sel.indexOf(k)<0)sel.push(k);else sel.splice(sel.indexOf(k),1);
        opts.forEach(function(x,j){x.classList.toggle('sel',sel.indexOf(j)>-1);});
      });opts.push(b);
    });
    var bar=document.createElement('div');bar.className='bar';box.appendChild(bar);
    var ex=document.createElement('p');ex.dir='auto';box.appendChild(ex);
    btn(bar,'btn','تحقق',function(){
      if(done||!sel.length)return;done=true;
      var right=sel.length===q.ans.length&&sel.every(function(x){return q.ans.indexOf(x)>-1;});
      if(right&&!Q.done[i]){Q.score++;Q.done[i]=1;}
      opts.forEach(function(x,j){x.classList.remove('sel');if(q.ans.indexOf(j)>-1)x.classList.add('ok');else if(sel.indexOf(j)>-1)x.classList.add('no');});
      ex.textContent=!q.ans.length?'لا توجد إجابة مسجلة':(right?'إجابة صحيحة. ':'إجابة خاطئة. ')+(q.ex||'');
    });
    btn(bar,'btn g','السابق',function(){show(i-1);});
    btn(bar,'btn g','التالي',function(){show(i+1);});
    btn(bar,'btn g','عشوائي',function(){show(Math.floor(Math.random()*n));});
    btn(bar,'btn g','الدروس',function(){menu('lesson');});
    box.parentNode.scrollTop=0;
  }).catch(function(e){fail(e.err==='quota'?'انتهى حدك اليومي من الأسئلة، ويتجدد غداً.':'تعذر تحميل السؤال');});
}

function boot(){
  if(TW&&TW.initData){TW.ready();TW.expand();return post('/api/auth/tg',{initData:TW.initData}).then(keep);}
  if(!TOK)return asGuest();
  return post('/api/qb',{act:'items',step:'faculty'}).catch(function(e){if(e.status!==401)throw e;TOK='';return asGuest();});
}
ready=boot().catch(function(){alert('تعذر الاتصال بالموقع، حدّث الصفحة');return Promise.reject();});
open_('home');
</script></body></html>`;