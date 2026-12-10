/* تبويبة الملف الشخصي — ملف مستقل. site-page.js يستورده ويدمجه. */

export const ACCOUNT_CSS = String.raw`
/* ===== الملف الشخصي ===== */
.pf{max-width:640px;margin:0 auto}
.pf-top{display:flex;align-items:center;gap:14px;margin:8px 0 14px;animation:up .4s var(--ease) backwards}
.av{width:60px;height:60px;min-width:60px;flex:none;border-radius:50%;background:var(--ink);color:var(--bg);display:grid;place-items:center;font-size:24px;font-weight:700;overflow:hidden}
.av img{width:100%;height:100%;object-fit:cover;display:block;border-radius:50%}
.pf-top b{display:block;font-size:18px;line-height:1.3}
.pf-top .meta{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:2px;font-size:12.5px}
.pcard{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px 16px;margin-top:12px;animation:rise .45s var(--ease) backwards;animation-delay:calc(var(--i,0) * 60ms)}
.pcard h3{margin:0 0 8px;font-size:14px}
.pcard .big{font-size:20px;font-weight:700}
.qrow{margin:12px 0 0}
.qh{display:flex;justify-content:space-between;gap:8px;font-size:13px;font-weight:600}
.bar{height:6px;border-radius:999px;background:var(--soft);overflow:hidden;margin-top:6px}
.bar i{display:block;height:100%;width:0;background:var(--ink);transition:width .7s var(--ease)}
.bar i.low{background:var(--no)}
.pf .sk{margin-top:12px}
.pf button.solid{margin-top:12px}
#out{margin-top:16px}
`;

export const ACCOUNT_HTML = String.raw`
<div class="wrap"><div class="pf">
  <h1 data-k="acc"></h1>
  <div class="pf-top">
    <div class="av" id="pav"></div>
    <div><b id="who" dir="auto"></b>
      <div class="meta"><span class="mut" id="pid" dir="ltr"></span><span class="badge" id="pst" hidden></span></div>
    </div>
  </div>
  <p class="mut" id="note"></p>
  <div id="lw"></div>
  <div id="pdata"></div>
  <button id="out" data-k="out"></button>
</div></div>
`;

export const ACCOUNT_JS = String.raw`
/* ===== الملف الشخصي ===== */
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
function accLang(){if($('p-acc').classList.contains('on'))account();}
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
    btn(c,'solid',esc(ax('subbtn')),function(){pane('tools');run({text:'/subscribe'},'/subscribe');});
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
  var g=guest(),name=get('uname')||'?';
  $('who').textContent=name;$('pav').innerHTML=avatar();
  $('out').hidden=g;$('note').textContent=g?T.guest:'';
  $('pdata').innerHTML='';$('pid').textContent='';
  if(g){$('pst').textContent=ax('guest');$('pst').hidden=false;accWidget();return;}
  $('pst').hidden=true;
  var sk=el($('pdata'),'div','sk');sk.setAttribute('aria-label',T.load);
  post('/api/me',{}).then(accRender).catch(function(){$('pdata').innerHTML='<p class="mut">'+esc(T.fail)+'</p>';});
}
`;