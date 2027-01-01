/* الإعدادات + قائمة الملف الشخصي — ملف مستقل. site-page.js يستورده ويدمجه. */

export const ACCOUNT_CSS = String.raw`
#toast{z-index:60}
html[data-calm] *,html[data-calm] *::before,html[data-calm] *::after{animation:none!important;transition:none!important}

/* ===== قائمة الصورة الشخصية ===== */
.pm .pmh{padding:8px 12px 6px;font-size:13px;color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pm .it .kbd{margin-inline-start:auto;color:var(--mut);font-size:12px}
.pm .chev{margin-inline-start:auto;width:16px;height:16px;color:var(--mut);transition:transform .2s}
[dir=rtl] .pm .chev{transform:scaleX(-1)}
.pm .it.open .chev,[dir=rtl] .pm .it.open .chev{transform:rotate(90deg)}
.pm .lr{justify-content:center}
.pm .phelp{padding:4px 12px 8px;display:flex;flex-direction:column;gap:6px;font-size:12.5px;color:var(--mut)}
.pm .phelp div{display:flex;justify-content:space-between;gap:10px}
.pm .phelp .kb{font-family:ui-monospace,Consolas,monospace;color:var(--ink);direction:ltr}

/* ===== نافذة الإعدادات ===== */
.setov{position:fixed;inset:0;z-index:45;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px;animation:fade .2s backwards}
.setm{width:min(860px,100%);height:min(620px,100%);background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:20px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 30px 70px -20px rgba(0,0,0,.5);animation:rise .3s var(--ease) backwards}
.seth{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 20px;border-bottom:1px solid var(--line);flex:none}
.seth b{font-size:17px}
.seth button{width:34px;height:34px;padding:0;border:0;background:transparent;display:grid;place-items:center}
.seth button:hover{background:var(--soft)}
.setb{flex:1;min-height:0;display:flex}
.setn{width:232px;flex:none;padding:14px 12px;border-inline-end:1px solid var(--line);overflow-y:auto;display:flex;flex-direction:column;gap:8px}
.sset{position:relative}
.sset svg{position:absolute;inset-inline-start:12px;top:50%;transform:translateY(-50%);width:16px;height:16px;color:var(--mut);pointer-events:none}
.sset input{margin:0;max-width:none;height:38px;padding:0 12px;padding-inline-start:36px;border-radius:12px;background:var(--soft);border-color:transparent;-webkit-appearance:none;appearance:none}
.sset input::-webkit-search-cancel-button{display:none}
.setl{display:flex;flex-direction:column;gap:2px}
.setl .nv{display:flex;align-items:center;gap:12px;width:100%;border:0;background:transparent;border-radius:10px;padding:10px 12px;text-align:start;font-size:14px}
.setl .nv:hover{background:var(--soft)}
.setl .nv.on{background:var(--soft);font-weight:600;color:var(--ink)}
.setc{flex:1;min-width:0;overflow-y:auto;padding:20px 26px 28px;-webkit-overflow-scrolling:touch}
.ss h2{margin:0 0 6px;font-size:17px}
.srow{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:14px 0;border-bottom:1px solid var(--line)}
.srow>div:first-child{min-width:0}
.srow b{font-size:14px;font-weight:600}
.srow .mut{font-size:12.5px;margin-top:2px}
.srow input{width:200px;max-width:50vw;margin:0;background:var(--soft);border-color:transparent;text-align:start}
.srow input:disabled{opacity:.7}
.srow button{flex:none}
.setc .group button{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;font-size:13px}
.av{width:60px;height:60px;min-width:60px;flex:none;border-radius:50%;background:var(--ink);color:var(--bg);display:grid;place-items:center;font-size:24px;font-weight:700;overflow:hidden}
.av img{width:100%;height:100%;object-fit:cover;display:block;border-radius:50%}
.tg{width:46px;height:26px;min-width:46px;padding:0;border-radius:999px;background:var(--soft)}
.tg::after{content:"";position:absolute;top:2px;inset-inline-start:2px;width:20px;height:20px;border-radius:50%;background:var(--mut);transition:inset-inline-start .25s var(--ease),background-color .2s}
.tg.on::after{inset-inline-start:calc(100% - 22px);background:var(--bg)}
#out{margin-top:16px}
#lw{margin-top:10px}
#note{margin:10px 0 0;font-size:13px}
.pcard{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px 16px;margin-top:12px;animation:rise .45s var(--ease) backwards;animation-delay:calc(var(--i,0) * 60ms)}
.pcard h3{margin:0 0 8px;font-size:14px}
.pcard .big{font-size:20px;font-weight:700}
.qrow{margin:12px 0 0}
.qh{display:flex;justify-content:space-between;gap:8px;font-size:13px;font-weight:600}
.bar{height:6px;border-radius:999px;background:var(--soft);overflow:hidden;margin-top:6px}
.bar i{display:block;height:100%;width:0;background:var(--ink);transition:width .7s var(--ease)}
.bar i.low{background:var(--no)}
.pcard button.solid{margin-top:12px}
@media(max-width:700px){
  .setov{padding:0}
  .setm{width:100%;height:100%;border-radius:0;border:0}
  .setb{flex-direction:column}
  .setn{width:auto;flex-direction:row;align-items:center;border-inline-end:0;border-bottom:1px solid var(--line);padding:8px 10px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none}
  .setn::-webkit-scrollbar{display:none}
  .sset{display:none}
  .setl{flex-direction:row;gap:4px}
  .setl .nv{width:auto;white-space:nowrap;padding:8px 12px}
  .setc{padding:14px 16px 24px}
  .pm .it .kbd{display:none}
}
`;

export const ACCOUNT_HTML = String.raw`
<div class="setov" id="set" hidden>
  <div class="setm" role="dialog" aria-modal="true" aria-labelledby="setT">
    <div class="seth"><b id="setT"></b><button id="setX" type="button"></button></div>
    <div class="setb">
      <nav class="setn">
        <div class="sset"><svg viewBox="0 0 24 24"><path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M21 21l-4.3-4.3"/></svg><input id="setS" type="search" dir="auto" autocomplete="off"></div>
        <div class="setl" id="setL"></div>
      </nav>
      <div class="setc" id="setC">

        <section class="ss" id="s-acc" hidden>
          <h2 id="sAccH"></h2>
          <div class="srow"><div><b id="lPhoto"></b></div><div class="av" id="pav"></div></div>
          <div class="srow"><div><b id="lName"></b></div><input id="sName" type="text" dir="auto" maxlength="40" autocomplete="off"></div>
          <div class="srow"><div><b id="lId"></b></div><div class="chips"><span class="mut" id="pid" dir="ltr"></span><span class="badge" id="pst" hidden></span></div></div>
          <p class="mut" id="note"></p>
          <div id="lw"></div>
          <button id="out" type="button" data-k="out"></button>
        </section>

        <section class="ss" id="s-plan" hidden>
          <h2 id="sPlanH"></h2>
          <div id="pdata"></div>
        </section>

        <section class="ss" id="s-look" hidden>
          <h2 id="sLookH"></h2>
          <div class="srow"><div><b id="lTheme"></b></div><div class="group" id="sTheme"></div></div>
          <div class="srow"><div><b id="lLang"></b></div><div class="group" id="sLang" dir="ltr"></div></div>
<div class="srow"><div><b id="lSnow"></b><div class="mut" id="dSnow"></div></div><button class="tg" id="tSnow" type="button" role="switch"></button></div>
        </section>

        <section class="ss" id="s-quiz" hidden>
          <h2 id="sQuizH"></h2>
          <div class="srow"><div><b id="lHap"></b><div class="mut" id="dHap"></div></div><button class="tg" id="tHap" type="button" role="switch"></button></div>
          <div class="srow"><div><b id="lConf"></b><div class="mut" id="dConf"></div></div><button class="tg" id="tConf" type="button" role="switch"></button></div>
          <div class="srow"><div><b id="lCalm"></b><div class="mut" id="dCalm"></div></div><button class="tg" id="tCalm" type="button" role="switch"></button></div>
        </section>

        <section class="ss" id="s-priv" hidden>
          <h2 id="sPrivH"></h2>
          <div class="srow"><div><b id="lCache"></b><div class="mut" id="dCache"></div></div><button id="bCache" type="button"></button></div>
          <div class="srow"><div><b id="lDraft"></b><div class="mut" id="dDraft"></div></div><button id="bDraft" type="button"></button></div>
        </section>

      </div>
    </div>
  </div>
</div>
`;

export const ACCOUNT_JS = String.raw`
/* ===== الإعدادات + قائمة الملف الشخصي ===== */
function sl(a,f,e){return tr({ar:a,fr:f,en:e});}
I.cog='M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z';
I.help='M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5M12 17h.01';
I.upg='M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 16V8M8.5 11.5L12 8l3.5 3.5';
I.app='M4 5h10v10H4zM8 19h4M17 9h4v10h-4z';
I.card='M3 6h18v12H3zM3 10h18';
I.palette='M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2s0-2 1.5-2h2a3 3 0 0 0 3-3 9 9 0 0 0-8-11M7.5 11h.01M10 7h.01M14 7h.01';
I.shield='M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z';

var AX={
 guest:{ar:'زائر',fr:'Invité',en:'Guest'},
 owner:{ar:'مالك البوت',fr:'Propriétaire',en:'Owner'},
 sub:{ar:'مشترك',fr:'Abonné',en:'Subscriber'},
 free:{ar:'مجاني',fr:'Gratuit',en:'Free'},
 plan:{ar:'الاشتراك',fr:'Abonnement',en:'Plan'},
 unl:{ar:'كل الأوامر بلا حدود',fr:'Toutes les commandes sans limite',en:'All commands unlimited'},
 until:{ar:'فعّال حتى',fr:'Actif jusqu’au',en:'Active until'},
 nosub:{ar:'لا يوجد اشتراك فعّال',fr:'Aucun abonnement actif',en:'No active plan'},
 subbtn:{ar:'اشترك بلا حدود',fr:'S’abonner',en:'Subscribe'},
 bonus:{ar:'الرصيد الإضافي',fr:'Crédit bonus',en:'Bonus credit'},
 bonusd:{ar:'يصلح لـ ask, quiz, explain, vs, qbank',fr:'Valable pour ask, quiz, explain, vs, qbank',en:'Valid for ask, quiz, explain, vs, qbank'},
 quota:{ar:'حصتك المتبقية اليوم',fr:'Quota restant aujourd’hui',en:'Remaining quota today'},
 left:{ar:'متبقي',fr:'restant',en:'left'}
};
function ax(k){return tr(AX[k]);}
function accDate(ms){return new Date(ms).toISOString().slice(0,10);}

/* ---------- تسجيل الدخول للزائر ---------- */
function accWidget(){
  if($('lw').firstChild)return;
  if(TW&&TW.initData){btn($('lw'),'solid',esc(tr({ar:'الدخول بتلجرام',fr:'Se connecter avec Telegram',en:'Sign in with Telegram'})),tgLogin);return;}
  var s=document.createElement('script');s.src='https://telegram.org/js/telegram-widget.js?22';
  s.setAttribute('data-telegram-login',BOT);s.setAttribute('data-size','large');
  s.setAttribute('data-onauth','onTg(user)');s.setAttribute('data-request-access','write');
  $('lw').appendChild(s);
}
function accCard(box,i,title,html){
  var c=el(box,'div','pcard','<h3>'+esc(title)+'</h3>'+html);
  c.style.setProperty('--i',i);return c;
}
function accRender(r){
  var box=$('pdata');box.innerHTML='';
  var st=r.owner?ax('owner'):(r.until?ax('sub'):ax('free'));
  $('pst').textContent=st;$('pst').hidden=false;
  $('pid').textContent='ID '+r.id;
  var i=0;
  if(r.owner){
    accCard(box,i++,ax('plan'),'<div class="big">👑 '+esc(ax('unl'))+'</div>');
    return;
  }
  if(r.until){
    accCard(box,i++,ax('plan'),'<div class="big">💎 '+esc(ax('until'))+' '+accDate(r.until)+'</div><div class="mut">'+esc(ax('unl'))+'</div>');
  }else{
    var c=accCard(box,i++,ax('plan'),'<div class="mut">'+esc(ax('nosub'))+'</div>');
    btn(c,'solid',esc(ax('subbtn')),function(){closeSettings();pane('tools');run({text:'/subscribe'},'/subscribe');});
  }
  accCard(box,i++,ax('bonus'),'<div class="big" dir="ltr">'+(r.bonus||0)+'</div><div class="mut">'+esc(ax('bonusd'))+'</div>');
  if(r.until)return;
  var rows='';
  (r.limits||[]).forEach(function(q){
    var left=Math.max(q.l-q.u,0),pct=q.l?Math.round(left/q.l*100):0;
    rows+='<div class="qrow"><div class="qh"><span dir="ltr">/'+esc(q.k)+'</span><span class="mut" dir="ltr">'+left+' / '+q.l+'</span></div>'+
      '<div class="bar"><i class="'+(left===0?'low':'')+'" data-w="'+pct+'"></i></div></div>';
  });
  accCard(box,i++,ax('quota'),rows);
  setTimeout(function(){all('#pdata .bar i',function(b){b.style.width=b.dataset.w+'%';});},30);
}
function account(){
  var g=guest(),name=get('uname')||'?',n=$('sName');
  $('pav').innerHTML=avatar();
  n.value=name;n.disabled=!g;
  n.onchange=function(){
    var v=n.value.trim();if(!g||!v)return;
    asGuest(v).then(function(){$('pav').innerHTML=avatar();toast('✅');}).catch(function(){toast(T.fail);});
  };
  $('out').hidden=g;$('note').textContent=g?T.guest:'';
  $('pdata').innerHTML='';$('pid').textContent='';
  if(g){
    $('pst').textContent=ax('guest');$('pst').hidden=false;
    $('pdata').innerHTML='<p class="mut">'+esc(sl('سجّل الدخول بتلجرام لعرض اشتراكك وحصتك','Connectez-vous avec Telegram pour voir votre abonnement','Sign in with Telegram to see your plan and quota'))+'</p>';
    accWidget();return;
  }
  $('pst').hidden=true;
  var sk=el($('pdata'),'div','sk');sk.setAttribute('aria-label',T.load);
  post('/api/me',{}).then(accRender).catch(function(){$('pdata').innerHTML='<p class="mut">'+esc(T.fail)+'</p>';});
}

/* ---------- نافذة الإعدادات ---------- */
var setCur='acc';
function SECS(){return [
  ['acc',I.user,sl('الحساب','Compte','Account'),'name photo login logout telegram id حساب اسم صورة دخول خروج'],
  ['plan',I.card,sl('الاشتراك','Abonnement','Plan'),'plan subscribe quota bonus اشتراك رصيد حصة'],
  ['look',I.palette,sl('المظهر','Apparence','Appearance'),'theme dark light language snow christmas مظهر ثيم لغة ثلج كريسماس'],
  ['quiz',I.doc,sl('الاختبارات','Quiz','Quiz'),'haptic confetti motion اهتزاز حركة'],
  ['priv',I.shield,sl('الخصوصية','Confidentialité','Privacy'),'cache draft clear خصوصية مسح']
];}
function isOn(k,def){var v=get(k);return v===''?def:v==='1';}
function applyCalm(){if(get('pf_calm')==='1')document.documentElement.setAttribute('data-calm','');else document.documentElement.removeAttribute('data-calm');}
function setFilter(){
  var q=norm($('setS').value);
  all('#setL .nv',function(b){b.hidden=!!q&&b.dataset.q.indexOf(q)<0;});
}
function setToggle(id,key,def){
  var b=$(id);
  function paint(){var on=isOn(key,def);b.classList.toggle('on',on);b.setAttribute('aria-checked',on?'true':'false');}
  b.onclick=function(){set(key,isOn(key,def)?'0':'1');if(key==='pf_calm')applyCalm();paint();};
  paint();
}
function setLabels(){
  $('setT').textContent=sl('الإعدادات','Paramètres','Settings');
  $('setX').innerHTML=ic(I.x);$('setX').setAttribute('aria-label',T.close);
  $('setS').placeholder=sl('بحث','Rechercher','Search');
  var L=$('setL');L.innerHTML='';
  SECS().forEach(function(s){
    var b=btn(L,'nv'+(s[0]===setCur?' on':''),ic(s[1])+'<span>'+esc(s[2])+'</span>',function(){setShow(s[0]);});
    b.dataset.sk=s[0];b.dataset.q=norm(s[2]+' '+s[3]);
  });
  setFilter();
  $('sAccH').textContent=sl('الحساب','Compte','Account');
  $('lPhoto').textContent=sl('صورة الملف الشخصي','Photo de profil','Profile photo');
  $('lName').textContent=sl('الاسم','Nom','Name');
  $('lId').textContent=sl('المعرّف والحالة','Identifiant et statut','ID and status');
  $('out').textContent=T.out;
  $('sPlanH').textContent=sl('الاشتراك','Abonnement','Plan');
  $('sLookH').textContent=sl('المظهر','Apparence','Appearance');
  $('lTheme').textContent=sl('السمة','Thème','Theme');
  $('lLang').textContent=sl('اللغة','Langue','Language');
  var cur=document.documentElement.getAttribute('data-theme'),tg=$('sTheme');tg.innerHTML='';
  [['light','sun',sl('فاتح','Clair','Light')],['cream','coffee',sl('كريمي','Crème','Cream')],['dark','moon',sl('داكن','Sombre','Dark')]].forEach(function(t){
    btn(tg,cur===t[0]?'on':'',ic(I[t[1]])+'<span>'+esc(t[2])+'</span>',function(e){
      theme(t[0],e);all('#sTheme button',function(x){x.classList.remove('on');});this.classList.add('on');
    });
  });
  var lg=$('sLang');lg.innerHTML='';
  [['ar','العربية'],['fr','Français'],['en','English']].forEach(function(l){
    btn(lg,lang===l[0]?'on':'',esc(l[1]),function(){setLang(l[0]);});
  });
  $('sQuizH').textContent=sl('الاختبارات','Quiz','Quiz');
  $('lHap').textContent=sl('الاهتزاز','Vibration','Haptics');
  $('dHap').textContent=sl('اهتزاز خفيف عند الإجابة (تلجرام)','Retour haptique (Telegram)','Feedback on answers (Telegram)');
  $('lConf').textContent=sl('احتفال النتيجة','Confettis','Confetti');
  $('dConf').textContent=sl('قصاصات ملونة عند نتيجة 80% فأكثر','Pour un score ≥ 80 %','On a score of 80% or more');
  $('lCalm').textContent=sl('تقليل الحركة','Réduire les animations','Reduce motion');
  $('dCalm').textContent=sl('إيقاف الحركات والانتقالات','Désactive animations et transitions','Turn off animations and transitions');
  $('lSnow').textContent=sl('ثلج الكريسماس','Neige de Noël','Christmas snow');
  $('dSnow').textContent=sl('الثلج والزينة في الجلسات وأثناء حل الأسئلة','Neige et décorations pendant les sessions','Snow and decorations in sessions and quizzes');
  setToggle('tHap','pf_hap',true);setToggle('tConf','pf_conf',true);setToggle('tCalm','pf_calm',false);setToggle('tSnow','pf_snow',true);
  $('sPrivH').textContent=sl('الخصوصية','Confidentialité','Privacy');
  $('lCache').textContent=sl('ذاكرة الأسئلة المؤقتة','Cache des questions','Question cache');
  $('dCache').textContent=sl('الأسئلة المحمّلة في هذه الجلسة','Questions chargées pendant cette session','Questions loaded in this session');
  $('bCache').textContent=T.clear;$('bCache').onclick=function(){cache={};toast('✅');};
  $('lDraft').textContent=sl('مسودة الإضافة','Brouillon du plugin','Plugin draft');
  $('dDraft').textContent=sl('المحفوظة على هذا الجهاز','Enregistré sur cet appareil','Saved on this device');
  $('bDraft').textContent=T.clear;$('bDraft').onclick=function(){set('plgDraft','');toast('✅');};
}
function setShow(k){
  setCur=k;
  all('#setC .ss',function(s){s.hidden=s.id!=='s-'+k;});
  all('#setL .nv',function(b){b.classList.toggle('on',b.dataset.sk===k);});
  $('setC').scrollTop=0;
  if(k==='acc'||k==='plan')account();
}
function openSettings(k){
  $('pm').hidden=true;$('set').hidden=false;
  setLabels();setShow(k||setCur||'acc');
}
function closeSettings(){$('set').hidden=true;}
function accLang(){if(!$('set').hidden){var c=setCur;setLabels();setShow(c);}}

/* ---------- قائمة الصورة الشخصية ---------- */
function chev(){return '<svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>';}
function pmFill(){
  var u=tgUser(),g=guest(),nm=get('uname')||u.first_name||sl('زائر','Invité','Guest');
  $('pHead').textContent=g?sl('زائر','Invité','Guest'):(u.username?'@'+u.username:nm);
  $('pSet').innerHTML=ic(I.cog)+'<span>'+esc(sl('الإعدادات','Paramètres','Settings'))+'</span><span class="kbd" dir="ltr">Ctrl+Shift+,</span>';
  $('pLang').innerHTML=ic(I.globe)+'<span>'+esc(sl('اللغة','Langue','Language'))+'</span>'+chev();
  $('pHelp').innerHTML=ic(I.help)+'<span>'+esc(sl('مساعدة','Aide','Help'))+'</span>'+chev();
  $('pHelpBox').innerHTML=[
    ['← / →',sl('السابق / التالي','Précédent / Suivant','Previous / Next')],
    ['1-9 / A-J',sl('اختيار إجابة','Choisir une réponse','Pick an answer')],
    ['Enter',sl('تحقق / التالي','Valider / Suivant','Check / Next')],
    ['Esc',sl('إغلاق','Fermer','Close')],
    ['Ctrl+Shift+,',sl('الإعدادات','Paramètres','Settings')]
  ].map(function(r){return '<div><span class="kb">'+esc(r[0])+'</span><span>'+esc(r[1])+'</span></div>';}).join('');
  if(!$('pSub').firstChild){
    $('pSub').innerHTML=ic(I.upg)+'<span>'+esc(ax('subbtn'))+'</span>';
    $('pSub').onclick=function(){pane('tools');run({text:'/subscribe'},'/subscribe');};
  }
  $('pApp').innerHTML=ic(I.app)+'<span>'+esc(sl('افتح البوت في تلجرام','Ouvrir le bot Telegram','Get the Telegram bot'))+'</span>';
  $('pApp').hidden=!!(TW&&TW.initData);
  $('pOut').innerHTML=ic(I.out)+'<span>'+esc(T.out)+'</span>';
  $('pOut').hidden=g;
}

/* ---------- ربط الأحداث ---------- */
$('pSet').onclick=function(){openSettings('acc');};
$('pLang').onclick=function(){var o=$('pLangRow').hidden;$('pLangRow').hidden=!o;$('pLang').classList.toggle('open',o);};
$('pHelp').onclick=function(){var o=$('pHelpBox').hidden;$('pHelpBox').hidden=!o;$('pHelp').classList.toggle('open',o);};
$('pApp').onclick=function(){
  var url='https://t.me/'+String(BOT).replace(/^@/,'');
  if(TW&&TW.initData&&TW.openTelegramLink)TW.openTelegramLink(url);else window.open(url,'_blank','noopener');
};
$('pm').addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('button.it');
  if(b&&!b.hasAttribute('data-keep'))$('pm').hidden=true;
});
$('setX').onclick=closeSettings;
$('set').addEventListener('click',function(e){if(e.target===$('set'))closeSettings();});
$('setS').oninput=setFilter;
document.addEventListener('keydown',function(e){
  if((e.ctrlKey||e.metaKey)&&e.shiftKey&&e.code==='Comma'){e.preventDefault();openSettings('acc');return;}
  if(!$('set').hidden&&e.key==='Escape')closeSettings();
});
applyCalm();
`;