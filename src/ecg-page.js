/* ecg-page.js : تبويب «مولّد ECG»
 * يصدّر ثلاث سلاسل نصية بنفس نمط tools-page.js و account-page.js:
 *   ECG_CSS  ← أنماط التبويب
 *   ECG_HTML ← محتوى الـ pane
 *   ECG_JS   ← المنطق (رسم الورقة + الواجهة)
 * ملاحظة: لا تستعمل علامة الاقتباس المائلة ولا ${ داخل السلاسل أدناه
 * لأنها مدمجة داخل String.raw في ملف الموقع.
 */

export const ECG_CSS = String.raw`
#p-ecg .ecgw{height:100%;display:flex}
#p-ecg .ecgimg{flex:1.15 1 0;min-width:0;display:flex;flex-direction:column;gap:8px;padding:12px;border-inline-end:1px solid var(--line);overflow:auto}
#p-ecg .ecgset{flex:1 1 0;min-width:0;overflow-y:auto;padding:12px 16px 24px;-webkit-overflow-scrolling:touch}
#p-ecg .ecgv{flex:none;overflow:auto;border:1px solid var(--line);border-radius:12px;background:#fff;cursor:zoom-in}
#p-ecg .ecgv canvas{display:block;width:100%;height:auto}
#p-ecg .ecgv.zoom{cursor:zoom-out}
#p-ecg .ecgv.zoom canvas{min-width:1100px}
#p-ecg #ecgHint{font-size:12px}
#p-ecg .ecgg{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:6px 16px;margin:10px 0 6px}
#p-ecg .ecgr label{display:flex;justify-content:space-between;gap:8px;font-size:12px}
#p-ecg input[type=range]{padding:0;border:0;margin:2px 0 6px;max-width:none;height:24px;accent-color:var(--ink);box-shadow:none;background:transparent}
#p-ecg input[type=text]{margin:0;max-width:170px}
#p-ecg .ecgl{display:flex;flex-wrap:wrap;gap:4px;align-items:center;margin:6px 0}
#p-ecg .ecgl>b{font-size:12px;min-width:110px}
#p-ecg .ecgl button{font-size:11px;padding:3px 9px}
#p-ecg textarea{width:100%;min-height:90px;margin:8px 0;border:1px solid var(--line);background:var(--card);border-radius:12px;padding:8px;font-size:12px;direction:ltr}
#p-ecg summary{cursor:pointer;font-size:13px}
@media(max-width:700px){
  #p-ecg .ecgw{flex-direction:column}
  #p-ecg .ecgimg{flex:0 0 auto;padding:8px 10px;gap:6px;border-inline-end:0;border-bottom:1px solid var(--line)}
  #p-ecg .ecgset{flex:1 1 0;min-height:0;padding:10px 12px 20px}
  #p-ecg #ecgAct button{font-size:12px;padding:4px 10px}
}
`;

export const ECG_HTML = String.raw`
<div class="ecgw">
  <div class="ecgimg">
    <div class="ecgv" id="ecgV"><canvas id="ecgCv" width="10" height="10"></canvas></div>
    <div class="chips" id="ecgAct"></div>
    <div class="mut" id="ecgHint"></div>
  </div>
  <div class="ecgset">
    <div class="hd"><h1 id="ecgH"></h1></div>
    <div class="mut sub" id="ecgSub"></div>
    <div class="chips" id="ecgPre" style="margin-top:10px"></div>
    <div class="ecgg" id="ecgCtl"></div>
    <div id="ecgLeads"></div>
    <details style="margin-top:12px"><summary id="ecgJs"></summary>
      <textarea id="ecgTa" dir="ltr" spellcheck="false"></textarea>
      <button class="solid" id="ecgApply"></button>
    </details>
  </div>
</div>
`;

export const ECG_JS = String.raw`
/* ========== مولّد ECG ========== */
var ecgLeads=['I','II','III','aVR','aVL','aVF','V1','V2','V3','V4','V5','V6'];
var ecgGrid=[['I','aVR','V1','V4'],['II','aVL','V2','V5'],['III','aVF','V3','V6']];
var ecgSets=['st','sl','sd','q','ti'];
var ecgT0=-1,ecgFs=1000,ecgRaf=0,ecgCur='normal';

function ecgDef(){
  return {rhythm:'sinus',block:'none',rate:75,pr:160,pinc:60,ratio:4,vrate:38,qrs:90,axis:60,stmm:2,noise:2,seed:7,
          id:'ECOS-2026-N1',date:'12/2026',st:[],sl:[],sd:[],q:[],ti:[]};
}
var ecgPresets={
  normal:{},
  stemi:{rate:80,axis:45,stmm:3,st:['V1','V2','V3','V4'],sl:['I','aVL','V5','V6'],sd:['III','aVF'],q:['V1','V2','V3']},
  mob1:{block:'mobitz1',rate:75,ratio:4,pr:180,pinc:60,qrs:80},
  mob2:{block:'mobitz2',rate:80,ratio:3,pr:200,qrs:100},
  bav3:{block:'complete',rate:80,vrate:38,qrs:130},
  afib:{rhythm:'afib',rate:110,noise:3},
  flutter:{rhythm:'flutter',ratio:2,rate:75,noise:1},
  tachy:{rate:135},
  brady:{rate:45}
};
function X(ar,fr,en){return {ar:ar,fr:fr,en:en};}
var ecgL={
  title:X('مولّد ECG','Générateur d’ECG','ECG generator'),
  sub:X('اختر نموذجاً أو غيّر البراميترات فتُرسم ورقة ECG مباشرة. حمّلها PNG ثم ارفعها إلى Supabase Storage وضع رابطها في الحالة.','Choisissez un modèle ou changez les paramètres : le tracé se dessine en direct. Téléchargez le PNG puis ajoutez-le à Supabase Storage.','Pick a preset or tweak the parameters: the ECG strip is drawn live. Download the PNG and upload it to Supabase Storage.'),
  p_normal:X('طبيعي','Normal','Normal'),
  p_stemi:X('STEMI أمامي','STEMI antérieur','Anterior STEMI'),
  p_mob1:X('BAV2 موبيتز 1','BAV2 Mobitz 1','AVB2 Mobitz 1'),
  p_mob2:X('BAV2 موبيتز 2','BAV2 Mobitz 2','AVB2 Mobitz 2'),
  p_bav3:X('BAV3 كامل','BAV3 complet','Complete AVB'),
  p_afib:X('رجفان أذيني','Fibrillation atriale','Atrial fibrillation'),
  p_flutter:X('رفرفة أذينية','Flutter atrial','Atrial flutter'),
  p_tachy:X('تسرع جيبي','Tachycardie sinusale','Sinus tachycardia'),
  p_brady:X('بطء جيبي','Bradycardie sinusale','Sinus bradycardia'),
  rhythm:X('الإيقاع','Rythme','Rhythm'),
  block:X('الحصار','Bloc','Block'),
  rhythm_sinus:X('جيبي','Sinusal','Sinus'),
  rhythm_afib:X('رجفان أذيني','Fibrillation','Fibrillation'),
  rhythm_flutter:X('رفرفة','Flutter','Flutter'),
  block_none:X('بدون','Aucun','None'),
  block_mobitz1:X('موبيتز 1','Mobitz 1','Mobitz 1'),
  block_mobitz2:X('موبيتز 2','Mobitz 2','Mobitz 2'),
  block_complete:X('كامل (BAV3)','Complet (BAV3)','Complete (AVB3)'),
  rate:X('الوتيرة (bpm)','Fréquence (bpm)','Rate (bpm)'),
  pr:X('PR (ms)','PR (ms)','PR (ms)'),
  pinc:X('زيادة PR Wenckebach (ms)','Δ PR Wenckebach (ms)','Wenckebach PR step (ms)'),
  qrs:X('QRS (ms)','QRS (ms)','QRS (ms)'),
  axis:X('محور QRS (°)','Axe QRS (°)','QRS axis (°)'),
  ratio:X('عدد P في الدورة (N:N−1) / نسبة الرفرفة','Nb de P par cycle (N:N−1) / ratio flutter','P per cycle (N:N−1) / flutter ratio'),
  vrate:X('تواتر البطينات في BAV3','Fréquence ventriculaire (BAV3)','Ventricular rate (AVB3)'),
  stmm:X('ارتفاع ST (mm)','Sus-décalage ST (mm)','ST elevation (mm)'),
  noise:X('ضجيج / تموج الخط الأساسي','Bruit / ligne de base','Noise / baseline'),
  id:X('المعرّف','Identifiant','ID'),
  date:X('التاريخ','Date','Date'),
  s_st:X('ST مرتفع','ST sus-décalé','ST elevation'),
  s_sl:X('ST مرتفع خفيف','ST discret','Mild ST elevation'),
  s_sd:X('ST منخفض (مرآة)','ST sous-décalé (miroir)','ST depression (mirror)'),
  s_q:X('Q عميقة (QS)','Onde Q profonde (QS)','Deep Q (QS)'),
  s_ti:X('T سلبية','Onde T négative','Inverted T'),
  dl:X('تحميل PNG','Télécharger PNG','Download PNG'),
  seed:X('توزيع جديد','Autre tirage','Re-roll'),
  copy:X('نسخ البراميترات','Copier les paramètres','Copy parameters'),
  copied:X('تم النسخ','Copié','Copied'),
  json:X('البراميترات JSON (للحفظ أو الاستيراد)','Paramètres JSON (sauvegarde / import)','JSON parameters (save / import)'),
  apply:X('تطبيق','Appliquer','Apply'),
  bad:X('JSON غير صالح','JSON invalide','Invalid JSON'),
  fail:X('تعذر التنفيذ','Échec','Failed'),
  hint:X('اضغط على الصورة لتكبيرها','Touchez l’image pour agrandir','Tap the image to zoom')
};
var EP=ecgDef();

/* ---------- مولّد أرقام عشوائية ثابت ---------- */
function ecgRnd(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}

/* ---------- موجات ---------- */
function ecgAdd(a,tc,amp,sg){
  if(!amp)return;
  var i0=Math.max(0,Math.floor((tc-4*sg-ecgT0)*ecgFs)),i1=Math.min(a.length-1,Math.ceil((tc+4*sg-ecgT0)*ecgFs));
  for(var i=i0;i<=i1;i++){var d=(i/ecgFs+ecgT0-tc)/sg;a[i]+=amp*Math.exp(-0.5*d*d);}
}
function ecgSm(x){return x<=0?0:x>=1?1:x*x*(3-2*x);}
function ecgSt(a,tj,te,amp){
  if(!amp)return;
  var i0=Math.max(0,Math.floor((tj-0.02-ecgT0)*ecgFs)),i1=Math.min(a.length-1,Math.ceil((te+0.06-ecgT0)*ecgFs));
  for(var i=i0;i<=i1;i++){var t=i/ecgFs+ecgT0;a[i]+=amp*ecgSm((t-tj)/0.025)*(1-ecgSm((t-(te-0.05))/0.1));}
}
/* سعات الموجات (mV) لكل اشتقاق */
function ecgMorph(L,P){
  var i=ecgLeads.indexOf(L);
  if(i<6){
    var ang=[0,60,120,-150,-30,90][i],rd=Math.PI/180;
    var fq=Math.cos((P.axis-ang)*rd),fp=Math.cos((55-ang)*rd),ft=Math.cos((45+(P.axis-60)*0.5-ang)*rd);
    return {p:0.15*fp,q:fq>0.35?-0.12*fq:0,r:fq>0?1.1*fq+0.1*(1-fq):0.1*(1+fq),s:fq>=0?-0.18*(1-fq):1.1*fq,t:0.35*ft};
  }
  var j=i-6;
  return {p:[0.06,0.1,0.14,0.15,0.15,0.13][j],q:[0,0,0,0,-0.08,-0.1][j],r:[0.25,0.5,0.9,1.4,1.5,1.2][j],s:[-1.1,-1.3,-0.9,-0.45,-0.2,-0.08][j],t:[-0.05,0.25,0.45,0.55,0.45,0.35][j]};
}
function ecgNorm(o){
  var D=ecgDef(),r={};
  for(var k in D)r[k]=(o&&o[k]!=null)?o[k]:D[k];
  ['rate','pr','pinc','ratio','vrate','qrs','axis','stmm','noise','seed'].forEach(function(k){r[k]=+r[k];if(!isFinite(r[k]))r[k]=D[k];});
  ecgSets.forEach(function(k){if(!Array.isArray(r[k]))r[k]=[];});
  return r;
}

/* ---------- الإشارة: 12 اشتقاقاً × 12000 عينة (1000 Hz من -1 s إلى 11 s) ---------- */
function ecgSignal(P){
  var n=Math.round((11-ecgT0)*ecgFs),rnd=ecgRnd(P.seed*7919+13),Q=P.qrs/1000;
  var rate=Math.max(25,P.rate),RR=60/rate,rh=P.rhythm,bl=P.block,rat=Math.max(2,Math.round(P.ratio));
  var A=[],V=[],t,c,pr,cond;
  if(rh==='afib'){
    t=0.25;while(t<11){V.push(t);t+=Math.max(0.3,RR*(0.5+rnd()));}
  }else if(rh==='flutter'){
    t=0.2;while(t<11){V.push(t);t+=rat*0.2;}
  }else if(bl==='complete'){
    t=0.1;while(t<11){A.push(t);t+=RR;}
    t=0.45;var vr0=60/Math.max(15,P.vrate);while(t<11){V.push(t);t+=vr0;}
  }else{
    t=0.1;c=0;
    while(t<11){
      A.push(t);cond=true;pr=P.pr/1000;
      if(bl==='mobitz1'){cond=c<rat-1;pr+=P.pinc/1000*c;}
      else if(bl==='mobitz2'){cond=c<rat-1;}
      if(cond)V.push(t+pr+0.5*Q);
      c++;if(c>=rat)c=0;
      t+=RR*(1+(bl==='none'?0.02*(rnd()-0.5):0));
    }
  }
  var vavg=rh==='afib'?rate:rh==='flutter'?300/rat:bl==='complete'?P.vrate:(bl==='mobitz1'||bl==='mobitz2')?rate*(rat-1)/rat:rate;
  var QT=Math.min(0.5,Math.max(0.26,0.4*Math.sqrt(60/Math.max(30,vavg))));
  var FF=[0,0.87,0.87,-0.5,-0.5,1,0.45,0.3,0.2,0.1,0.05,0];
  var sig={};
  ecgLeads.forEach(function(L,li){
    var a=new Float32Array(n),m=ecgMorph(L,P),r2=ecgRnd(P.seed*31+li*977+5);
    var qs=P.q.indexOf(L)>-1,inUp=P.st.indexOf(L)>-1,inLo=P.sl.indexOf(L)>-1,inDn=P.sd.indexOf(L)>-1;
    var up=inUp?P.stmm/10:inLo?0.4*P.stmm/10:inDn?-0.5*P.stmm/10:0;
    if(P.ti.indexOf(L)>-1)m.t=-(Math.abs(m.t)+0.12);
    if(up>0)m.t+=0.5*up;
    if(inDn)m.t-=0.1;
    /* P */
    if(rh==='sinus')A.forEach(function(tp){ecgAdd(a,tp+0.05,m.p,0.024);});
    /* QRS + ST + T */
    V.forEach(function(tR){
      if(qs){ecgAdd(a,tR,(li<6?-0.6:-0.95),0.14*Q);}
      else{ecgAdd(a,tR-0.27*Q,m.q,0.09*Q);ecgAdd(a,tR,m.r,0.11*Q);ecgAdd(a,tR+0.28*Q,m.s,0.1*Q);}
      var tj=tR+0.6*Q,te=tR-0.5*Q+QT,tc=tj+(te-tj)*0.58;
      ecgAdd(a,tc,m.t,(te-tj)*0.19);
      ecgSt(a,tj,te,up);
    });
    /* موجات الرجفان / الرفرفة */
    var i,tt,u,ph1,ph2,ph3,amp;
    if(rh==='afib'){
      amp=(L==='V1')?0.08:(L==='II'||L==='III'||L==='aVF')?0.06:0.03;
      ph1=r2()*6.28;ph2=r2()*6.28;ph3=r2()*6.28;
      for(i=0;i<n;i++){tt=i/ecgFs+ecgT0;a[i]+=amp*(0.5*Math.sin(6.283*5.9*tt+ph1)+0.3*Math.sin(6.283*7.7*tt+ph2)+0.2*Math.sin(6.283*9.1*tt+ph3));}
    }else if(rh==='flutter'){
      amp=0.2*FF[li];ph1=r2();
      for(i=0;i<n;i++){tt=i/ecgFs+ecgT0;u=tt*5+ph1;u-=Math.floor(u);a[i]+=amp*(u<0.8?0.5-u/0.8:-0.5+(u-0.8)/0.2);}
    }
    /* ضجيج وتموج */
    var wn=0.012*P.noise,gn=0.006*P.noise,phw=r2()*6.28;
    if(wn>0)for(i=0;i<n;i++){tt=i/ecgFs+ecgT0;a[i]+=wn*Math.sin(6.283*0.28*tt+phw)+gn*(r2()+r2()+r2()-1.5)*1.6;}
    sig[L]=a;
  });
  return sig;
}

/* ---------- الرسم على Canvas (ورقة 25 mm/s و 10 mm/mV) ---------- */
function ecgSeg(g,a,ta,tb,x,yb,S){
  var i0=Math.round((ta-ecgT0)*ecgFs),i1=Math.round((tb-ecgT0)*ecgFs);
  g.beginPath();
  for(var i=i0;i<=i1;i+=3){
    var v=Math.max(-19,Math.min(19,a[i]*10)),xx=x+(i-i0)/ecgFs*25*S,yy=yb-v*S;
    if(i===i0)g.moveTo(xx,yy);else g.lineTo(xx,yy);
  }
  g.stroke();
}
function ecgCal(g,yb,S){
  g.beginPath();g.moveTo(3*S,yb);g.lineTo(5*S,yb);g.lineTo(5*S,yb-10*S);g.lineTo(10*S,yb-10*S);g.lineTo(10*S,yb);g.lineTo(13*S,yb);g.stroke();
}
function ecgPaint(cv,P0){
  var P=ecgNorm(P0),S=8,X0=22,CW=62.5,HH=14,RH=38,W=X0+CW*4+4,H=HH+RH*4+4;
  cv.width=Math.round(W*S);cv.height=Math.round(H*S);
  var g=cv.getContext('2d'),sig=ecgSignal(P),x,y;
  g.fillStyle='#fffaf7';g.fillRect(0,0,cv.width,cv.height);
  /* الشبكة */
  g.lineWidth=1;g.strokeStyle='#f4cdc7';g.beginPath();
  for(x=0;x<=W;x++)if(x%5){g.moveTo(x*S+0.5,0);g.lineTo(x*S+0.5,H*S);}
  for(y=0;y<=H;y++)if(y%5){g.moveTo(0,y*S+0.5);g.lineTo(W*S,y*S+0.5);}
  g.stroke();
  g.lineWidth=1.6;g.strokeStyle='#e8a29b';g.beginPath();
  for(x=0;x<=W;x+=5){g.moveTo(x*S+0.5,0);g.lineTo(x*S+0.5,H*S);}
  for(y=0;y<=H;y+=5){g.moveTo(0,y*S+0.5);g.lineTo(W*S,y*S+0.5);}
  g.stroke();
  /* العنوان */
  g.fillStyle='#111';g.font='22px Inter, Arial, sans-serif';g.textBaseline='alphabetic';
  g.fillText('ECG 12 dérivations | 25 mm/s - 10 mm/mV | ID : '+P.id+' | Date : '+P.date,3*S,8*S);
  /* الاشتقاقات */
  function yb(r){return (HH+RH*r+RH/2+1)*S;}
  g.strokeStyle='#111';g.lineWidth=1.8;g.lineJoin='round';g.lineCap='round';
  g.font='bold 22px Inter, Arial, sans-serif';
  ecgGrid.forEach(function(row,r){
    row.forEach(function(L,c){
      var xx=(X0+c*CW)*S,yy=yb(r);
      ecgSeg(g,sig[L],2.5*c,2.5*(c+1),xx,yy,S);
      g.fillText(L,xx+2*S,yy-14*S);
      if(c>0){g.beginPath();g.moveTo(xx,yy-3*S);g.lineTo(xx,yy+3*S);g.stroke();}
    });
  });
  ecgSeg(g,sig.II,0,10,X0*S,yb(3),S);
  g.fillText('II',(X0+2)*S,yb(3)-14*S);
  ecgCal(g,yb(0),S);ecgCal(g,yb(3),S);
}

/* ---------- الواجهة ---------- */
function ecgRedraw(){
  if(ecgRaf)return;
  ecgRaf=requestAnimationFrame(function(){
    ecgRaf=0;
    try{ecgPaint($('ecgCv'),EP);}catch(e){}
    var ta=$('ecgTa');if(ta&&document.activeElement!==ta)ta.value=JSON.stringify(EP);
  });
}
function ecgApplyObj(o,keepId){
  var id=EP.id,dt=EP.date;
  EP=ecgNorm(o);
  if(keepId){EP.id=id;EP.date=dt;}
  ecgUi();
}
function ecgDownload(){
  $('ecgCv').toBlob(function(b){
    if(!b)return toast(tr(ecgL.fail));
    var u=URL.createObjectURL(b),a=document.createElement('a');
    a.href=u;a.download='ecg-'+String(EP.id||'ecg').replace(/[^\w-]+/g,'_')+'.png';
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(function(){URL.revokeObjectURL(u);},4000);
  },'image/png');
}
function ecgUi(){
  var q=function(k){return tr(ecgL[k]);};
  $('ecgH').textContent=q('title');$('ecgSub').textContent=q('sub');$('ecgHint').textContent=q('hint');
  $('ecgV').onclick=function(){$('ecgV').classList.toggle('zoom');};
  /* النماذج الجاهزة */
  var pre=$('ecgPre');pre.innerHTML='';
  Object.keys(ecgPresets).forEach(function(k){
    btn(pre,ecgCur===k?'on':'',esc(q('p_'+k)),function(){ecgCur=k;ecgApplyObj(ecgPresets[k],true);});
  });
  var ctl=$('ecgCtl');ctl.innerHTML='';
  function row(full){var d=el(ctl,'div','ecgr');if(full)d.style.gridColumn='1/-1';return d;}
  /* الإيقاع والحصار */
  [['rhythm',['sinus','afib','flutter']],['block',['none','mobitz1','mobitz2','complete']]].forEach(function(g){
    var c=el(row(1),'div','chips');
    c.insertAdjacentHTML('beforeend','<span class="mut">'+esc(q(g[0]))+':</span>');
    g[1].forEach(function(v){btn(c,EP[g[0]]===v?'on':'',esc(q(g[0]+'_'+v)),function(){EP[g[0]]=v;ecgUi();});});
  });
  /* المنزلقات */
  [['rate',30,220,1],['pr',80,400,5],['pinc',10,150,5],['qrs',60,200,5],['axis',-90,120,5],['ratio',2,6,1],['vrate',20,80,1],['stmm',0,6,0.5],['noise',0,10,1]].forEach(function(f){
    var d=row(),lb=el(d,'label','','<span>'+esc(q(f[0]))+'</span><b dir="ltr">'+EP[f[0]]+'</b>'),i=document.createElement('input');
    i.type='range';i.min=f[1];i.max=f[2];i.step=f[3];i.value=EP[f[0]];
    i.oninput=function(){EP[f[0]]=+i.value;lb.lastChild.textContent=i.value;ecgRedraw();};
    d.appendChild(i);
  });
  /* المعرّف والتاريخ */
  var bx=el(row(1),'div','chips');
  ['id','date'].forEach(function(k){
    var i=document.createElement('input');i.type='text';i.maxLength=24;i.value=EP[k];i.placeholder=q(k);i.setAttribute('aria-label',q(k));
    i.oninput=function(){EP[k]=i.value;ecgRedraw();};bx.appendChild(i);
  });
  /* اشتقاقات التغيّرات */
  var lg=$('ecgLeads');lg.innerHTML='';
  ecgSets.forEach(function(k){
    var d=el(lg,'div','ecgl','<b>'+esc(q('s_'+k))+'</b>');
    ecgLeads.forEach(function(L){
      var b=btn(d,EP[k].indexOf(L)>-1?'on':'',L,function(){
        var a=EP[k],i=a.indexOf(L);
        if(i>-1)a.splice(i,1);else a.push(L);
        b.classList.toggle('on',i<0);ecgRedraw();
      });
    });
  });
  /* الأزرار */
  var ac=$('ecgAct');ac.innerHTML='';
  btn(ac,'solid',esc(q('dl')),ecgDownload);
  btn(ac,'',esc(q('seed')),function(){EP.seed=(+EP.seed||1)+1;ecgRedraw();});
  btn(ac,'',esc(q('copy')),function(){
    var s=JSON.stringify(EP);
    try{navigator.clipboard.writeText(s).then(function(){toast(q('copied'));},function(){$('ecgTa').value=s;});}
    catch(e){$('ecgTa').value=s;}
  });
  $('ecgJs').textContent=q('json');$('ecgApply').textContent=q('apply');
  $('ecgApply').onclick=function(){
    try{var o=JSON.parse($('ecgTa').value);if(!o||typeof o!=='object')throw 0;ecgCur='';ecgApplyObj(o,false);}
    catch(e){toast(q('bad'));}
  };
  ecgRedraw();
}
function ecgLang(){
  var b=document.querySelector('[data-p=ecg]');
  if(b){b.innerHTML=ic('M3 12h4l2-6 4 12 2-6h6')+'<span>ECG</span>';b.title='ECG';b.setAttribute('aria-label','ECG');}
  ecgUi();
}
`;