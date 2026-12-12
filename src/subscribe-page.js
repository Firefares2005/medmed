/* subscribe-page.js — صفحة الاشتراك الكاملة */
export const SUB_CSS = String.raw`
#subx{position:fixed;inset:0;z-index:25;background:var(--bg);overflow:auto;animation:qin .3s var(--ease) backwards}
.sx-w{max-width:860px;margin:0 auto;padding:14px 16px calc(40px + env(safe-area-inset-bottom))}
.sx-w h1{text-align:center;font-size:30px;margin:14px 0 24px}
.sx-msg{text-align:center;padding:12px 16px;border-radius:14px;background:var(--soft);font-weight:600;margin-bottom:16px}
.sx-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.sx-c{border:1px solid var(--line);border-radius:22px;padding:24px;background:var(--card);display:flex;flex-direction:column}
.sx-c.pro{border:2px solid var(--ink)}
.sx-c>svg{width:38px;height:38px;stroke-width:1.4}
.sx-c h2{margin:14px 0 0;font-size:24px}
.sx-pr{font-size:36px;font-weight:700;margin:14px 0}
.sx-pr small{font-size:13px;font-weight:400;color:var(--mut);margin-inline-start:8px}
.sx-c>button{width:100%;padding:13px;border-radius:12px;font-weight:700;font-size:15px}
.sx-c ul{list-style:none;margin:18px 0 0;padding:16px 0 0;border-top:1px solid var(--line)}
.sx-c li{display:flex;gap:10px;padding:6px 0;line-height:1.6}
.sx-c li::before{content:'✓';color:var(--ok);font-weight:700}
@media(max-width:700px){.sx-grid{grid-template-columns:1fr}.sx-c.pro{order:-1}.sx-w h1{font-size:24px}}
`;

export const SUB_HTML = String.raw`<div id="subx" hidden></div>`;

export const SUB_JS = String.raw`
/* ===== الاشتراك ===== */
var SX={info:null,msg:'',busy:false,timer:0};
function subT(a,f,e){return tr({ar:a,fr:f,en:e});}
var SXN={quiz:['اختبارات','Quiz','Quizzes'],ask:['اسأل الدرس','Questions sur le cours','Ask the lesson'],explain:['شرح الدروس','Explications','Explanations'],ecos:['حالات ECOS','Cas ECOS','ECOS cases'],ecg:['تدريب ECG','Entraînement ECG','ECG practice'],lab:['طلبات Lab','Requêtes Lab','Lab requests'],mind:['خرائط بالذكاء','Cartes par IA','AI mind maps']};
function subLang(){
  $('pSub').innerHTML=ic(I.bolt)+'<span>'+esc(subT('الاشتراك','Abonnement','Subscribe'))+'</span>';
  if(!$('subx').hidden)subDraw();
}
function subLoad(){return post('/api/pay',{act:'info'}).then(function(j){SX.info=j;if(!$('subx').hidden)subDraw();return j;});}
function subOpen(){
  $('pm').hidden=true;$('subx').hidden=false;SX.msg='';subDraw();
  ready.then(subLoad).catch(function(){toast(T.fail);});
}
function subClose(){$('subx').hidden=true;clearTimeout(SX.timer);}
function subDraw(){
  var box=$('subx'),d=SX.info;box.innerHTML='';
  var w=el(box,'div','sx-w');
  btn(w,'','✕',subClose).setAttribute('aria-label',T.close);
  el(w,'h1','',esc(subT('ادرس بلا حدود','Révisez sans limites','Study without limits')));
  if(SX.msg)el(w,'div','sx-msg',esc(SX.msg));
  var g=el(w,'div','sx-grid');
  if(!d){el(g,'div','sk');el(g,'div','sk');return;}
  var on=d.owner||d.until>Date.now();
  var free=el(g,'div','sx-c',ic(I.user)+'<h2>'+esc(subT('مجاني','Gratuit','Free'))+'</h2><div class="sx-pr">0<small>'+esc(subT('دج','DA','DZD'))+'</small></div>');
  btn(free,'',esc(on?subT('الخطة الأساسية','Offre de base','Basic plan'):subT('خطتك الحالية','Votre offre actuelle','Your current plan')),subClose);
  var list=[subT('بنك الأسئلة في الموقع','Banque de QCM sur le site','Question bank on the site')];
  Object.keys(SXN).forEach(function(k){if(d.limits[k])list.push(tr({ar:SXN[k][0],fr:SXN[k][1],en:SXN[k][2]})+': '+d.limits[k]+' '+subT('يومياً','par jour','a day'));});
  el(free,'ul','',list.map(function(x){return '<li>'+esc(x)+'</li>';}).join(''));
  var pro=el(g,'div','sx-c pro',ic(I.bolt)+'<h2>Pro</h2><div class="sx-pr">'+d.price+'<small>'+esc(subT('دج لمدة ','DA pour ','DZD for ')+d.days+subT(' يوماً',' jours',' days'))+'</small></div>');
  var label=d.owner?subT('أنت المالك: بلا حدود','Propriétaire : illimité','Owner: unlimited'):guest()?subT('سجّل الدخول بتلجرام','Se connecter avec Telegram','Sign in with Telegram'):on?subT('تمديد الاشتراك','Prolonger','Extend'):subT('اشترك الآن','S’abonner','Subscribe now');
  var b=btn(pro,'solid',esc(SX.busy?T.load:label),subPay);
  b.disabled=SX.busy||!!d.owner;
  if(!d.owner&&d.until>Date.now())el(pro,'p','mut',esc(subT('فعّال حتى ','Actif jusqu’au ','Active until ')+new Date(d.until).toISOString().slice(0,10)));
  else el(pro,'p','mut',esc(subT('دفع بالبطاقة الذهبية أو CIB، بدون تجديد تلقائي','Carte Edahabia ou CIB, sans renouvellement automatique','Edahabia or CIB card, no auto-renewal')));
  el(pro,'ul','',[
    subT('كل ما في الخطة المجانية','Tout ce qui est gratuit','Everything in Free'),
    subT('كل أوامر البوت بلا حد يومي','Toutes les commandes du bot sans limite','All bot commands with no daily limit'),
    subT('Lab بلا حدود','Lab illimité','Unlimited Lab'),
    subT('ECOS وECG وobservation بلا حدود','ECOS, ECG et observations illimités','Unlimited ECOS, ECG and observations'),
    subT('توليد الخرائط الذهنية بلا حدود، وحتى 30 خريطة محفوظة','Cartes par IA illimitées, jusqu’à 30 enregistrées','Unlimited AI maps, up to 30 saved'),
    subT('تحديات جماعية بلا حدود','Défis de groupe illimités','Unlimited group challenges')
  ].map(function(x){return '<li>'+esc(x)+'</li>';}).join(''));
}
function subPay(){
  if(guest()){subClose();pane('acc');return;}
  SX.busy=true;subDraw();
  set('pay_prev',String(SX.info.until||0));
  post('/api/pay',{act:'go'}).then(function(j){
    SX.busy=false;
    if(TW&&TW.initData)TW.openLink(j.url);
    else{var a=document.createElement('a');a.href=j.url;a.target='_blank';a.rel='noopener noreferrer';document.body.appendChild(a);a.click();a.remove();}
    SX.msg=subT('أكمل الدفع ثم ارجع إلى هنا','Terminez le paiement puis revenez ici','Finish paying, then come back here');
    subDraw();subWait(0,100);
  }).catch(function(){SX.busy=false;SX.msg=subT('تعذر فتح بوابة الدفع، حاول بعد قليل','Paiement indisponible, réessayez','Could not open payment, try again');subDraw();});
}
/* ينتظر تأكيد الخادم: التفعيل يتم فقط من إشعار DzWallet */
function subWait(n,max){
  clearTimeout(SX.timer);
  SX.timer=setTimeout(function(){
    subLoad().then(function(d){
      if(d.until>Number(get('pay_prev')||0)){SX.msg=subT('🎉 تم تفعيل اشتراكك','🎉 Abonnement activé','🎉 Subscription activated');hap('success');subDraw();}
      else if(n<max)subWait(n+1,max);
      else{SX.msg=subT('لم يصل التأكيد بعد. أعد فتح هذه الصفحة بعد قليل','Confirmation non reçue, revenez dans un instant','Not confirmed yet, check back shortly');subDraw();}
    }).catch(function(){if(n<max)subWait(n+1,max);});
  },3000);
}
$('pSub').onclick=subOpen;
(function(){
  var m=location.search.match(/[?&]pay=(success|cancel)/);if(!m)return;
  history.replaceState(null,'',location.pathname);
  setTimeout(function(){
    subOpen();
    if(m[1]==='cancel')SX.msg=subT('أُلغي الدفع ولم يُخصم أي مبلغ','Paiement annulé, rien n’a été débité','Payment cancelled, nothing was charged');
    else if(guest())SX.msg=subT('ارجع إلى المكان الذي بدأت منه الدفع، سيتفعل الاشتراك على حسابك','Revenez là où vous avez lancé le paiement','Return to where you started the payment');
    else{SX.msg=subT('جارٍ التحقق من الدفع…','Vérification du paiement…','Checking your payment…');ready.then(function(){subWait(0,20);});}
    subDraw();
  },0);
})();
`;