export const PANELS = String.raw`
/* التنقل بين التبويبات */
var ready,mindOn;
function pane(p){
  all('.pane',function(x){x.classList.toggle('on',x.id==='p-'+p);});
  all('[data-p]',function(b){b.classList.toggle('on',b.dataset.p===p);});
  if(p==='stats')stats();
  if(p==='set')settings();
  ready.then(function(){
    if(p==='mind'&&!mindOn){mindOn=1;$('p-mind').innerHTML='<iframe src="/mind?lang='+lang+'"></iframe>';}
    if(p==='ch')$('name').hidden=!guest();
    if(p==='set')account();
  });
}

/* الحساب */
function account(){
  $('who').textContent=get('uname');$('out').hidden=guest();$('note').textContent=guest()?T.guest:'';
  if(guest()&&!$('lw').firstChild){
    var s=document.createElement('script');s.src='https://telegram.org/js/telegram-widget.js?22';
    s.setAttribute('data-telegram-login',BOT);s.setAttribute('data-size','large');s.setAttribute('data-onauth','onTg(user)');s.setAttribute('data-request-access','write');
    $('lw').appendChild(s);
  }
}
window.onTg=function(u){post('/api/auth/tg',u).then(function(j){keep(j);location.reload();}).catch(function(){toast(T.fail);});};

/* تبويب التقدم */
function stats(){
  var w=$('statsb');w.innerHTML='';
  var d=ST.days[today()]||{n:0},p=Math.min(100,Math.round(d.n/CFG.goal*100));
  el(w,'div','box goalc','<div class="chips"><b>'+esc(T.today)+'</b><span class="mut" dir="ltr">'+d.n+' / '+CFG.goal+'</span></div><div class="bar"><i style="width:'+p+'%"></i></div>');
  var acc=ST.total?Math.round(ST.ok/ST.total*100)+'%':'—',g=el(w,'div','stats');
  [[ST.total,T.answered],[acc,T.accuracy],[dayStreak(),T.streak],[ST.best,T.best]].forEach(function(x){
    el(g,'div','box stat','<b dir="ltr">'+x[0]+'</b><span class="mut">'+esc(x[1])+'</span>');
  });
  var days=[],mx=1,i,k,v;
  for(i=6;i>=0;i--){k=new Date();k.setDate(k.getDate()-i);v=(ST.days[ymd(k)]||{}).n||0;days.push([k.getDate(),v]);if(v>mx)mx=v;}
  var wk=el(w,'div','box','<b>'+esc(T.week)+'</b><div class="week" dir="ltr"></div>').querySelector('.week');
  days.forEach(function(x){el(wk,'div','wd','<span>'+x[1]+'</span><i style="height:'+Math.max(4,Math.round(x[1]/mx*70))+'px"></i><span class="mut">'+x[0]+'</span>');});
  var a=el(w,'div','chips');
  var b1=btn(a,'solid','✗ '+esc(T.mistakes)+' ('+MIS.length+')',function(){start(MIS.slice(),T.mistakes);});b1.disabled=!MIS.length;
  var b2=btn(a,'','★ '+esc(T.bookmarks)+' ('+BM.length+')',function(){start(BM.slice(),T.bookmarks);});b2.disabled=!BM.length;
  var h=el(w,'div','','<h2>'+esc(T.history)+'</h2>');
  if(!ST.hist.length)el(h,'p','mut',esc(T.nohist));
  ST.hist.slice(0,10).forEach(function(x){
    el(h,'div','row','<div><b dir="auto">'+esc(x.n)+'</b><div class="mut sub" dir="auto">'+esc(x.s)+' · '+esc(x.d)+'</div></div><span class="badge" dir="ltr">'+x.ok+' / '+x.t+' · '+fmt(x.sec||0)+'</span>');
  });
}

/* تبويب الإعدادات */
function row(p,label,sub){return el(p,'div','row','<div><b>'+esc(label)+'</b>'+(sub?'<div class="mut sub">'+esc(sub)+'</div>':'')+'</div>');}
function seg(p,opts,cur,fn){
  var g=el(p,'div','group big');g.dir='ltr';
  opts.forEach(function(o){btn(g,String(o[0])===String(cur)?'on':'',o[1],function(){fn(o[0]);});});
}
function toggle(w,key,label,sub){
  var r=row(w,label,sub),on=!!CFG[key],b=btn(r,'sw'+(on?' on':''),'',function(){cfgSet(key,on?0:1);settings();});
  b.setAttribute('role','switch');b.setAttribute('aria-checked',on?'true':'false');b.setAttribute('aria-label',label);
}
var armed;
function wipe(){
  ST={days:{},best:0,hist:[],total:0,ok:0};BM=[];MIS=[];CFG=Object.assign({},DEF);
  jset('st',ST);jset('bm',BM);jset('mis',MIS);jset('cfg',CFG);try{localStorage.removeItem('last');}catch(e){}
  applyCfg();settings();toast(T.done);
}
function settings(){
  var w=$('setbody');w.innerHTML='';
  var cur=document.documentElement.getAttribute('data-theme');
  el(w,'h2','',esc(T.appearance));
  seg(row(w,T.theme),[['light','☀'],['cream','☕'],['dark','☾']],cur,function(v){theme(v);});
  seg(row(w,T.language),[['ar','AR'],['fr','FR'],['en','EN']],lang,function(v){setLang(v);});
  seg(row(w,T.fontsize),[[13,'S'],[14,'M'],[16,'L'],[18,'XL']],CFG.fs,function(v){cfgSet('fs',v);settings();});
  toggle(w,'still',T.still,T.stills);
  el(w,'h2','',esc(T.behavior));
  toggle(w,'auto',T.auto,T.autos);
  toggle(w,'shuffle',T.shuffle,T.shuffles);
  toggle(w,'timer',T.timer);
  toggle(w,'haptic',T.haptic);
  toggle(w,'confetti',T.confetti);
  seg(row(w,T.goal),[[10,'10'],[20,'20'],[50,'50'],[100,'100']],CFG.goal,function(v){cfgSet('goal',v);settings();});
  el(w,'h2','',esc(T.data));
  var r=row(w,T.data);
  btn(r,'',T.exp,function(){
    var s=JSON.stringify({cfg:CFG,st:ST,bm:BM,mis:MIS});
    (navigator.clipboard?navigator.clipboard.writeText(s):Promise.reject()).then(function(){toast(T.copied);},function(){toast(T.fail);});
  });
  var rb=btn(r,'',T.reset,function(){
    if(!armed){armed=1;rb.textContent=T.resetq;setTimeout(function(){armed=0;rb.textContent=T.reset;},3000);return;}
    armed=0;wipe();
  });
}

/* الربط */
$('wide').innerHTML=ic(I.panel);$('back').innerHTML='✕';
all('[data-t]',function(b){b.innerHTML=ic(I[{light:'sun',cream:'coffee',dark:'moon'}[b.dataset.t]]);b.setAttribute('aria-label',b.dataset.t);b.onclick=function(e){theme(b.dataset.t,e);};});
all('[data-l]',function(b){b.onclick=function(){setLang(b.dataset.l);};});
all('[data-p]',function(b){b.onclick=function(){pane(b.dataset.p);};});
$('wide').onclick=function(){document.body.classList.toggle('wide');};
$('new').onclick=function(){pane('qb');all('[data-p]',function(b){b.classList.remove('on');});ready.then(function(){go('faculty');});};
$('back').onclick=closeQuiz;
$('prev').onclick=backward;
$('next').onclick=forward;
$('star').onclick=toggleStar;
$('grid').onclick=function(){$('pal').hidden=!$('pal').hidden;};
$('out').onclick=function(){set('tok','');location.reload();};
$('join').onclick=function(){
  var v=$('code').value.trim().split('/').pop().split('_').pop().toLowerCase(),n=$('name').value.trim();
  if(!/^[a-z0-9]{4,10}$/.test(v))return toast(T.code+' ?');
  (guest()&&n?asGuest(n):Promise.resolve()).then(function(){$('p-ch').innerHTML='<iframe src="/ch/'+v+'?lang='+lang+'"></iframe>';}).catch(function(){toast(T.fail);});
};
window.addEventListener('offline',function(){toast(T.off);});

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
  if(key==='s')return toggleStar();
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
applyCfg();
theme(get('site_theme')||'light');
setLang(lang);
ready=boot();
ready.then(function(){go('faculty');},function(){S.err=T.fail;draw();});
`;