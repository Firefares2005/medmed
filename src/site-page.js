export const SITE_HTML = String.raw`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>MedStudy</title>
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>
:root{--bg:#f3ead7;--card:#faf4e4;--ink:#2b2418;--mut:#7d705a;--line:#dfd2b4;--ac:#0b6fa8;--on:#fff;--ok:#2e7d4f;--no:#b3392f}
@media(prefers-color-scheme:dark){:root{--bg:#161c28;--card:#252d3d;--ink:#e8ecf3;--mut:#93a0b5;--line:#34405a;--ac:#4aa8e0;--on:#10151f;--ok:#6fbf8a;--no:#e07a70}}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{margin:0;height:100%;background:var(--bg);color:var(--ink);font-family:'Cairo','Segoe UI',Tahoma,sans-serif}
#app{position:fixed;inset:0;display:flex;flex-direction:column}
#nav{display:flex;gap:6px;padding:8px 10px;padding-top:calc(8px + env(safe-area-inset-top));background:var(--card);border-bottom:1px solid var(--line);flex:none;align-items:center}
.tab{flex:1;border:1px solid var(--line);background:transparent;color:var(--ink);border-radius:12px;padding:9px 4px;font:700 14px inherit;font-family:inherit;cursor:pointer}
.tab.on{background:var(--ac);color:var(--on);border-color:var(--ac)}
#main{flex:1;min-height:0;position:relative}
.pane{position:absolute;inset:0;display:none;overflow:auto}
.pane.on{display:block}
iframe{width:100%;height:100%;border:0;display:block}
.wrap{max-width:600px;margin:0 auto;padding:16px}
.card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px;margin:12px 0}
.btn{display:block;width:100%;border:0;border-radius:14px;padding:13px;font:700 15px inherit;font-family:inherit;background:var(--ac);color:var(--on);cursor:pointer;margin:6px 0}
.btn.g{background:transparent;color:var(--ink);border:1px solid var(--line)}
.btn:disabled{opacity:.4}
.row{display:flex;gap:8px}.row>*{flex:1}
input.t{width:100%;border:1px solid var(--line);border-radius:12px;background:var(--bg);color:var(--ink);padding:12px;font:inherit}
.mut{color:var(--mut);font-size:13px}
.it{display:block;width:100%;text-align:start;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:14px;padding:13px 14px;margin:7px 0;font:600 15px/1.6 inherit;font-family:inherit;cursor:pointer}
.opt{display:flex;gap:10px;width:100%;text-align:start;background:var(--card);color:var(--ink);border:1.5px solid var(--line);border-radius:14px;padding:11px 13px;margin:8px 0;font:500 15px/1.6 inherit;font-family:inherit;cursor:pointer}
.opt b{flex:none;width:24px;height:24px;border-radius:50%;border:1.5px solid var(--mut);display:flex;align-items:center;justify-content:center;font-size:12px}
.opt.sel{border-color:var(--ac)}.opt.ok{border-color:var(--ok);background:rgba(46,125,79,.14)}.opt.no{border-color:var(--no);background:rgba(179,57,47,.14)}
.q{font-size:17px;line-height:1.8;font-weight:600;margin:10px 0}
.q img{max-width:100%;border-radius:12px;margin-top:8px}
.ex{background:var(--card);border:1px dashed var(--mut);border-radius:12px;padding:10px 12px;margin-top:10px;line-height:1.8}
.center{text-align:center}
</style></head><body>
<div id="login" class="wrap center" style="display:none;margin-top:12vh">
  <div style="font-size:48px">🩺</div><h2>MedStudy</h2>
  <p class="mut">سجّل الدخول بحساب تلجرام (نفس حساب البوت: الحصة والاشتراك والخرائط مشتركة)</p>
  <div id="lw" style="margin:18px 0"><script async src="https://telegram.org/js/telegram-widget.js?22" data-telegram-login="__BOT__" data-size="large" data-radius="12" data-request-access="write" data-onauth="onTg(user)"></script></div>
  <div id="lerr" class="mut"></div>
</div>
<div id="app" style="display:none">
  <div id="nav"><button class="tab on" data-p="mind">🧠 الخرائط</button><button class="tab" data-p="ch">🏆 التحديات</button><button class="tab" data-p="qb">❓ الأسئلة</button></div>
  <div id="main">
    <div class="pane on" id="p-mind"></div>
    <div class="pane" id="p-ch"><div class="wrap" id="chin">
      <div class="card"><b>ادخل تحدياً</b><p class="mut">ألصق رمز التحدي أو الرابط الذي أرسله لك صاحبه (يُنشأ التحدي من البوت بالأمر /challenge).</p>
      <input class="t" id="chc" placeholder="مثال: ab12cd" dir="ltr"><button class="btn" id="chg">دخول</button></div></div></div>
    <div class="pane" id="p-qb"><div class="wrap" id="qb"></div></div>
  </div>
</div>
<script>
var TW=window.Telegram&&Telegram.WebApp;
var TOK='';try{TOK=localStorage.getItem('tok')||'';}catch(e){}
function $(i){return document.getElementById(i);}
function post(url,body){
  return fetch(url,{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+TOK},body:JSON.stringify(body)})
   .then(function(r){return r.json().catch(function(){return {};}).then(function(j){if(!r.ok)throw j;return j;});});
}
function showLogin(m){$('app').style.display='none';$('login').style.display='block';$('lerr').textContent=m||'';}
function login(d){
  return post('/api/auth/tg',d).then(function(j){TOK=j.token;try{localStorage.setItem('tok',TOK);}catch(e){}boot();})
   .catch(function(e){
     if(e&&e.err==='chan')showLogin('🔒 اشترك أولاً في قناة البوت ثم أعد المحاولة.');
     else showLogin('تعذر تسجيل الدخول، أعد المحاولة.');
   });
}
window.onTg=function(u){login(u);};
function start(){
  $('login').style.display='none';$('app').style.display='flex';
  openTab('mind');
}
function boot(){
  if(TOK){post('/api/qb',{act:'items',step:'faculty'}).then(start).catch(function(){TOK='';try{localStorage.removeItem('tok');}catch(e){}boot2();});}
  else boot2();
}
function boot2(){
  if(TW&&TW.initData){try{TW.ready();TW.expand();}catch(e){}login({initData:TW.initData});}
  else showLogin();
}

/* ---------- التبويبات ---------- */
var loaded={};
function frame(id,src){$(id).innerHTML='<iframe src="'+src+'" allow="clipboard-read; clipboard-write"></iframe>';}
function openTab(p){
  document.querySelectorAll('.tab').forEach(function(b){b.classList.toggle('on',b.dataset.p===p);});
  document.querySelectorAll('.pane').forEach(function(x){x.classList.toggle('on',x.id==='p-'+p);});
  if(p==='mind'&&!loaded.mind){loaded.mind=1;frame('p-mind','/mind');}
  if(p==='qb'&&!loaded.qb){loaded.qb=1;Q.step='faculty';loadMenu();}
}
document.querySelectorAll('.tab').forEach(function(b){b.onclick=function(){openTab(b.dataset.p);};});

/* ---------- التحديات ---------- */
$('chg').onclick=function(){
  var v=$('chc').value.trim().split('/').pop().split('=').pop().toLowerCase();
  if(!/^[a-z0-9]{4,10}$/.test(v))return alert('رمز غير صحيح');
  frame('p-ch','/ch/'+v);
};

/* ---------- بنك الأسئلة ---------- */
var Q={step:'faculty',fac:null,dept:null,subj:null,items:[],ids:[],i:0,cache:{}};
var TITLE={faculty:'🏫 اختر الكلية',year:'📅 اختر السنة الدراسية',subject:'📘 اختر المادة',lesson:'📖 اختر الدرس'};
var PREV={year:'faculty',subject:'year',lesson:'subject'};
function qbox(){return $('qb');}
function loadMenu(){
  qbox().innerHTML='<p class="mut center">⏳</p>';
  post('/api/qb',{act:'items',step:Q.step,fac:Q.fac,dept:Q.dept,subj:Q.subj}).then(function(r){Q.items=r.items||[];menu();})
   .catch(function(){qbox().innerHTML='<p class="center">تعذر التحميل</p>';});
}
function menu(){
  var b=qbox();b.innerHTML='<h3>'+TITLE[Q.step]+'</h3>';
  if(PREV[Q.step]){var bk=document.createElement('button');bk.className='btn g';bk.textContent='⬅️ رجوع';bk.onclick=function(){Q.step=PREV[Q.step];loadMenu();};b.appendChild(bk);}
  if(!Q.items.length)b.insertAdjacentHTML('beforeend','<p class="mut center">😕 لا يوجد شيء هنا</p>');
  Q.items.forEach(function(it){
    var x=document.createElement('button');x.className='it';x.textContent=it.label;
    x.onclick=function(){pick(it);};b.appendChild(x);
  });
}
function pick(it){
  if(Q.step==='faculty'){Q.fac=it.val;Q.step='year';return loadMenu();}
  if(Q.step==='year'){Q.dept=it.val;Q.step='subject';return loadMenu();}
  if(Q.step==='subject'){Q.subj=it.val;Q.step='lesson';return loadMenu();}
  qbox().innerHTML='<p class="mut center">⏳</p>';
  post('/api/qb',{act:'ids',lesson:it.all?null:it.val,subj:Q.subj}).then(function(r){
    Q.ids=r.ids||[];if(!Q.ids.length){alert('لا توجد أسئلة');return menu();}
    Q.cache={};showQ(0);
  }).catch(function(){menu();alert('تعذر التحميل');});
}
function showQ(i){
  Q.i=i;var id=Q.ids[i],b=qbox();
  if(Q.cache[id])return drawQ(Q.cache[id]);
  b.innerHTML='<p class="mut center">⏳</p>';
  post('/api/qb',{act:'q',id:id}).then(function(r){Q.cache[id]=r.q;drawQ(r.q);})
   .catch(function(e){
     b.innerHTML='<div class="card center">'+(e&&e.err==='quota'?'🚫 انتهى حدك اليومي في بنك الأسئلة. يتجدد غداً، أو اشترك من البوت بالأمر /subscribe.':'تعذر تحميل السؤال')+'</div>';
     var bk=document.createElement('button');bk.className='btn g';bk.textContent='⬅️ القائمة';bk.onclick=function(){Q.step='lesson';loadMenu();};b.appendChild(bk);
   });
}
function drawQ(q){
  var b=qbox(),sel=[],done=false,L='ABCDEFGHIJ';
  b.innerHTML='<div class="mut">'+esc(q.head)+' • '+(Q.i+1)+' / '+Q.ids.length+'</div><div class="q" dir="auto">'+esc(q.text)+(q.img?'<img src="'+esc(q.img)+'" alt="">':'')+'</div>'+(q.multi?'<div class="mut">يمكن اختيار أكثر من إجابة</div>':'')+'<div id="os"></div><div id="ex"></div>';
  var os=$('os');
  q.opts.forEach(function(o,i){
    var x=document.createElement('button');x.className='opt';x.setAttribute('dir','auto');
    x.innerHTML='<b>'+L[i]+'</b><span>'+esc(o)+'</span>';
    x.onclick=function(){
      if(done)return;
      var k=sel.indexOf(i);
      if(q.multi){if(k>-1)sel.splice(k,1);else sel.push(i);}else sel=[i];
      Array.prototype.forEach.call(os.children,function(c,j){c.classList.toggle('sel',sel.indexOf(j)>-1);});
    };
    os.appendChild(x);
  });
  var ck=document.createElement('button');ck.className='btn';ck.textContent='✔ تحقق';
  ck.onclick=function(){
    if(done||!sel.length)return;done=true;
    Array.prototype.forEach.call(os.children,function(c,j){
      c.classList.remove('sel');
      if(q.ans.indexOf(j)>-1)c.classList.add('ok');else if(sel.indexOf(j)>-1)c.classList.add('no');
    });
    $('ex').innerHTML=q.ex?'<div class="ex">💡 '+esc(q.ex)+'</div>':(q.ans.length?'':'<div class="ex">⚠️ لا توجد إجابة مسجلة</div>');
  };
  b.appendChild(ck);
  var r=document.createElement('div');r.className='row';
  [['⏮',function(){showQ((Q.i-1+Q.ids.length)%Q.ids.length);}],['🔀 عشوائي',function(){showQ(Math.floor(Math.random()*Q.ids.length));}],['⏭',function(){showQ((Q.i+1)%Q.ids.length);}]].forEach(function(a){
    var x=document.createElement('button');x.className='btn g';x.textContent=a[0];x.onclick=a[1];r.appendChild(x);
  });
  b.appendChild(r);
  var bk=document.createElement('button');bk.className='btn g';bk.textContent='📖 قائمة الدروس';bk.onclick=function(){Q.step='lesson';loadMenu();};b.appendChild(bk);
  b.parentNode.scrollTop=0;
}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}

boot();
</script></body></html>`;