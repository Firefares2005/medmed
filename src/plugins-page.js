/* plugins-page.js : تبويب «الإضافات» (متجر + إنشاء + مراجعة) */
import { ECG_HTML } from './ecg-page.js';

export const PLG_CSS = String.raw`
#p-plug{overflow:hidden}
#plgList{height:100%;overflow:auto;-webkit-overflow-scrolling:touch}
#plgView{height:100%;display:flex;flex-direction:column}
.plgbar{display:flex;align-items:center;gap:8px;padding:8px 14px;border-bottom:1px solid var(--line);flex:none;flex-wrap:wrap}
.plgbar b{flex:1;min-width:80px;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.plgbar input{width:150px;margin:0;padding:5px 10px}
.plgbody{flex:1;min-height:0;position:relative;overflow:auto}
.plgbody iframe{width:100%;height:100%;border:0}
.card.plgc{flex-direction:column;align-items:stretch;justify-content:space-between;min-height:130px}
.plgi{font-size:26px}
.plga{display:flex;align-items:center;gap:8px;margin-top:10px;font-size:12px;color:var(--mut)}
.plga .pav{width:26px;height:26px;min-width:26px;max-width:26px;font-size:12px}
.plgs{margin-top:16px;font-size:15px;font-weight:700}
#plgMake textarea,#plgMake .f input{width:100%;max-width:none;margin:6px 0 0;border:1px solid var(--line);background:var(--card);border-radius:12px;padding:9px 12px;resize:vertical}
#plgMake textarea.code{min-height:320px;direction:ltr;text-align:left;font:12px/1.6 ui-monospace,monospace;white-space:pre}
#plgMake .box{margin-top:10px}
#plgMake .chips{margin-top:10px}
#plgPrev{width:100%;height:420px;margin-top:10px;border:1px solid var(--line);border-radius:16px}
`;

export const PLG_HTML = String.raw`
<div id="plgList"><div class="wrap">
  <div class="hd"><h1 id="plgH"></h1></div>
  <div class="mut sub" id="plgSub"></div>
  <div class="tools"><div class="sbox" id="plgSb"></div><button id="plgAdd" class="solid"></button></div>
  <div id="plgExtra"></div>
  <div class="grid" id="plgGrid"></div>
</div></div>
<div id="plgView" hidden>
  <div class="plgbar"><button id="plgBack"></button><b id="plgName" dir="auto"></b><span id="plgActs" class="chips"></span></div>
  <div class="plgbody" id="plgRun" hidden></div>
  <div class="plgbody" id="plgMake" hidden><div class="wrap" id="plgForm"></div></div>
  <div class="plgbody" id="p-ecg" hidden>${ECG_HTML}</div>
</div>
`;

export const PLG_JS = String.raw`
/* ========== متصفح الإضافات ========== */
var PLUGINS=[
  {id:'ecg',pane:'ecg',icon:'🫀',name:{ar:'مولّد ECG',fr:'Générateur d’ECG',en:'ECG generator'},
   desc:{ar:'ورقة ECG بـ 12 اشتقاقاً لأكثر من 50 حالة',fr:'ECG 12 dérivations, +50 cas',en:'12-lead ECG, 50+ cases'},
   tag:{ar:'قلب',fr:'Cardio',en:'Cardio'}}
];
var plgQ='',plgCur='',plgData={list:[],mine:[],queue:[],owner:false},plgD;
function pl(a,f,e){return tr({ar:a,fr:f,en:e});}
function plgApi(b){return post('/api/plg',b);}
function plgErr(j){
  var m={auth:pl('سجّل الدخول بتلجرام أولاً','Connectez-vous avec Telegram','Sign in with Telegram first'),
    quota:pl('انتهى حد الذكاء اليومي','Limite IA atteinte','Daily AI limit reached'),
    many:pl('لديك 5 إضافات قيد المراجعة','5 plugins déjà en attente','5 plugins already pending'),
    changed:pl('عدّلها صاحبها، أعد فتحها','Modifié, rouvrez-le','It changed, reopen it')};
  toast(m[j&&j.err]||T.fail);
}
/* تشغيل معزول: بلا وصول للتوكن أو الشبكة */
function plgDoc(code){
  var c=getComputedStyle(document.documentElement),v=['bg','card','ink','line'].map(function(k){return '--'+k+':'+c.getPropertyValue('--'+k);}).join(';');
  return '<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\';script-src \'unsafe-inline\' \'unsafe-eval\';style-src \'unsafe-inline\';img-src data: blob:;font-src data:;media-src data: blob:"><meta name="viewport" content="width=device-width,initial-scale=1"><style>:root{'+v+'}body{margin:0;padding:14px;background:var(--bg);color:var(--ink);font-family:system-ui,sans-serif;line-height:1.6}input,select,button,textarea{font:inherit;color:inherit;background:var(--card);border:1px solid var(--line);border-radius:10px;padding:8px 12px}</style>'+String(code).replace(/^\s*<!doctype[^>]*>/i,'');
}
function plgFrame(par,code){
  var f=document.createElement('iframe');f.setAttribute('sandbox','allow-scripts');f.srcdoc=plgDoc(code);par.appendChild(f);return f;
}

/* ---------- القائمة ---------- */
function plgCard(g,p,mine){
  var local=!!p.pane,nm=local?tr(p.name):p.name;
  var st=mine?{pending:'⏳ '+pl('قيد المراجعة','En attente','Pending'),approved:'✅ '+pl('مقبولة','Acceptée','Approved'),rejected:'❌ '+pl('مرفوضة','Refusée','Rejected')}[p.status]+(p.note?' — '+p.note:''):(local?tr(p.tag):p.tag);
  var who=local?'sinusale':p.author,ph=p.photo&&p.photo.indexOf('data:image/')===0?'<img src="'+esc(p.photo)+'" alt="">':esc(String(who||'?').charAt(0).toUpperCase());
  var b=btn(g,'card plgc','<div><span class="plgi">'+esc(p.icon||'🧩')+'</span><b dir="auto">'+esc(nm)+'</b><span class="mut" dir="auto">'+esc(local?tr(p.desc):p.descr)+'</span>'+(st?'<div><span class="badge">'+esc(st)+'</span></div>':'')+'</div><div class="plga"><b class="pav">'+ph+'</b><span dir="auto">'+esc(who)+'</span></div>',function(){hap('tap');plgOpen(p,mine);});
  b.style.setProperty('--i',Math.min(g.children.length-1,14));
}
function plgSection(par,title,items,mine){
  if(!items.length)return;
  el(par,'div','plgs',esc(title));
  var g=el(par,'div','grid');items.forEach(function(p){plgCard(g,p,mine);});
}
function plgDraw(){
  var g=$('plgGrid');if(!g)return;
  var q=norm(plgQ),x=$('plgExtra');g.innerHTML='';x.innerHTML='';
  if(plgData.owner)plgSection(x,pl('للمراجعة','À valider','To review'),plgData.queue,false);
  plgSection(x,pl('إضافاتي','Mes plugins','My plugins'),plgData.mine,true);
  PLUGINS.concat(plgData.list).forEach(function(p){
    var s=p.pane?tr(p.name)+' '+tr(p.desc):p.name+' '+p.descr+' '+p.tag+' '+p.author;
    if(norm(s).indexOf(q)>-1)plgCard(g,p);
  });
  if(!g.children.length)el(g,'p','mut none',esc(pl('لا توجد نتائج','Aucun résultat','No results')));
}
function plgShow(){plgDraw();plgApi({act:'list'}).then(function(r){plgData=r;plgDraw();}).catch(plgErr);}

/* ---------- العرض ---------- */
function plgView(id,title){
  $('plgList').hidden=true;$('plgView').hidden=false;$('plgName').textContent=title;$('plgActs').innerHTML='';
  all('#plgView .plgbody',function(b){b.hidden=b.id!==id;});
}
function plgClose(){plgEdKill();plgCur='';$('plgRun').innerHTML='';$('plgView').hidden=true;$('plgList').hidden=false;plgShow();}
function plgOpen(p,mine){
  if(p.pane){plgCur=p.id;plgView('p-'+p.pane,tr(p.name));return;}
  plgCur=p.id;plgView('plgRun',p.name);
  plgApi({act:'get',id:p.id}).then(function(r){
    if(plgCur!==p.id)return;
    var run=$('plgRun'),a=$('plgActs');run.innerHTML='';plgFrame(run,r.code);
    function done(){toast('✅');plgClose();}
    var review=plgData.owner&&p.status==='pending';
    if(review){
      btn(a,'',esc(pl('الكود','Code','Code')),function(){
        if(run.querySelector('pre')){run.innerHTML='';plgFrame(run,r.code);return;}
        run.innerHTML='';el(run,'pre','').textContent=r.code;
      });
      var note=document.createElement('input');note.placeholder=pl('سبب الرفض','Motif','Reason');a.appendChild(note);
      [[true,'✅ '+pl('قبول','Accepter','Approve')],[false,'❌ '+pl('رفض','Refuser','Reject')]].forEach(function(o){
        btn(a,o[0]?'solid':'',esc(o[1]),function(){plgApi({act:'review',id:p.id,ok:o[0],note:note.value,v:r.v}).then(done).catch(plgErr);});
      });
    }
    if(mine&&p.status!=='approved')btn(a,'','✎',function(){plgMake({id:p.id,mode:'code',name:r.name,descr:r.descr,tag:r.tag,icon:r.icon,code:r.code,blocks:[],prompt:''});});
    if(mine||plgData.owner){
      var sure=0,d=btn(a,'','🗑',function(){
        if(!sure){sure=1;d.textContent=pl('تأكيد الحذف؟','Confirmer ?','Confirm delete?');return;}
        plgApi({act:'delete',id:p.id}).then(done).catch(plgErr);
      });
    }
  }).catch(plgErr);
}

/* ---------- الباني المرئي ---------- */
function plgRuntime(B){
  var vals={},res=[];
  function add(p,tag,text){var e=document.createElement(tag);if(text!=null)e.textContent=text;p.appendChild(e);return e;}
  function lines(s){return String(s||'').split('\n').filter(function(x){return x.trim();});}
  function calc(){
    var keys=Object.keys(vals),sum=0;
    keys.forEach(function(k){if(vals[k].pts)sum+=vals[k].v;});
    res.forEach(function(r){
      var out='—';
      try{
        var f=new Function(keys.concat('sum').join(','),'with(Math){return('+(r.b.b||'sum')+')}');
        var n=f.apply(null,keys.map(function(k){return vals[k].v;}).concat(sum));
        if(isFinite(n)){
          n=Math.round(n*100)/100;out=n;var best=-Infinity,msg='';
          lines(r.b.c).forEach(function(l){var i=l.indexOf(':'),m=parseFloat(l);if(i>0&&n>=m&&m>=best){best=m;msg=l.slice(i+1);}});
          if(msg)out+=' — '+msg;
        }
      }catch(e){}
      r.e.textContent=(r.b.a||'')+' '+out;
    });
  }
  B.forEach(function(b){
    var d=add(document.body,'div');d.style.cssText='margin:0 auto 12px;max-width:640px';d.dir='auto';
    if(b.t==='text'){add(d,'p',b.a).style.whiteSpace='pre-wrap';}
    if(b.t==='num'||b.t==='check'||b.t==='select'){
      var l=add(d,'label',b.a+' '),i;
      if(b.t==='select'){
        i=add(l,'select');
        lines(b.b).forEach(function(x){var s=x.split('='),o=add(i,'option',s[0]);o.value=parseFloat(s[1])||0;});
      }else{i=add(l,'input');i.type=b.t==='num'?'number':'checkbox';}
      var rec=vals[b.k]={v:0,pts:b.t!=='num'};
      i.oninput=i.onchange=function(){rec.v=b.t==='check'?(i.checked?parseFloat(b.p)||0:0):parseFloat(i.value)||0;calc();};
      if(b.t==='select')rec.v=parseFloat(i.value)||0;
    }
    if(b.t==='result'){var e=add(d,'h3');res.push({b:b,e:e});}
    if(b.t==='quiz'){
      add(d,'b',b.a);var why;
      lines(b.b).forEach(function(x){
        var ok=x.trim().charAt(0)==='*',o=add(d,'button',x.trim().replace(/^\*/,''));
        o.style.cssText='display:block;width:100%;margin-top:6px;text-align:start';
        o.onclick=function(){o.style.borderColor=ok?'#15803d':'#c0362c';o.textContent+=ok?' ✓':' ✗';o.disabled=true;why.hidden=false;};
      });
      why=add(d,'p',b.c);why.hidden=true;
    }
    if(b.t==='card'){
      var c=add(d,'button',b.a),front=true;c.style.cssText='width:100%;min-height:90px';
      c.onclick=function(){front=!front;c.textContent=front?b.a:b.b;};
    }
  });
  calc();
}
function plgBuild(){return '<body><script>('+plgRuntime.toString()+')('+JSON.stringify(plgD.blocks).replace(/</g,'\\u003c')+')<\/script></body>';}

/* ---------- صفحة الإنشاء ---------- */
function plgBlocks(){
  return {
    text:[pl('نص','Texte','Text'),[['a',pl('النص','Texte','Text'),1]]],
    num:[pl('رقم','Nombre','Number'),[['a',pl('العنوان','Libellé','Label')],['k',pl('رمز المتغير','Variable','Variable')]]],
    check:[pl('معيار','Critère','Criterion'),[['a',pl('العنوان','Libellé','Label')],['p',pl('النقاط','Points','Points')]]],
    select:[pl('قائمة','Liste','List'),[['a',pl('العنوان','Libellé','Label')],['b',pl('سطر لكل خيار: الاسم=النقاط','Option=points','Option=points'),1]]],
    result:[pl('نتيجة','Résultat','Result'),[['a',pl('العنوان','Libellé','Label')],['b',pl('المعادلة: sum أو x1/(x2*x2)','Formule','Formula')],['c',pl('التفسير، سطر لكل مجال: 3:خطر مرتفع','min:interprétation','min:meaning'),1]]],
    quiz:['QCM',[['a',pl('السؤال','Question','Question')],['b',pl('خيار في كل سطر، وضع * قبل الصحيح','* avant la bonne réponse','* marks the right option'),1],['c',pl('الشرح','Explication','Explanation'),1]]],
    card:[pl('بطاقة حفظ','Flashcard','Flashcard'),[['a',pl('الوجه','Recto','Front'),1],['b',pl('الظهر','Verso','Back'),1]]]
  };
}
function plgSave(){set('plgDraft',JSON.stringify(plgD));}
function plgField(par,key,ph,area,obj){
  var f=el(par,'div','f');
  el(f,'div','mut',esc(ph)).style.cssText='font-size:12px;margin-top:8px';
  var i=el(f,area?'textarea':'input','');
  i.placeholder=ph;i.setAttribute('aria-label',ph);i.dir='auto';i.value=obj[key]||'';
  i.oninput=function(){obj[key]=i.value;plgSave();};
  return i;
}
function plgCode(){return plgD.mode==='nodes'?ndBuild():(plgD.code||'');}
function plgMake(d){
  if(d)plgD=d;
  if(!plgD){try{plgD=JSON.parse(get('plgDraft'));}catch(e){}}
  if(!plgD)plgD={id:'',mode:'ai',name:'',descr:'',tag:'',icon:'🧩',code:'',blocks:[],prompt:''};
  if(plgD.mode==='build')plgD.mode='nodes';
  plgCur='make';plgView('plgMake',pl('إضافة جديدة','Nouveau plugin','New plugin'));
  var h=$('plgForm');h.innerHTML='';
  plgField(h,'name',pl('اسم الإضافة','Nom','Name'),0,plgD).maxLength=50;
  plgField(h,'descr',pl('وصف قصير','Description','Short description'),0,plgD).maxLength=140;
  plgField(h,'tag',pl('التصنيف (قلب، صدر...)','Catégorie','Category'),0,plgD).maxLength=20;
  plgField(h,'icon',pl('أيقونة (إيموجي)','Emoji','Emoji'),0,plgD).maxLength=8;
  var tabs=el(h,'div','chips');
  [['ai','✨ '+pl('صفها وننشئها','Décrire (IA)','Describe (AI)')],['nodes','🔗 '+pl('محرر العُقد','Éditeur de nœuds','Node editor')],['code','💻 '+pl('محرر الكود','Éditeur de code','Code editor')]].forEach(function(m){
    btn(tabs,plgD.mode===m[0]?'on':'',esc(m[1]),function(){plgD.mode=m[0];plgSave();plgMake();});
  });
  if(plgD.mode==='ai'){
    plgField(h,'prompt',pl('مثال: حاسبة CHA₂DS₂-VASc مع التفسير. أو اكتب التعديل المطلوب','Décrivez votre outil ou la modification','Describe your tool or the change'),1,plgD).rows=4;
    var go=btn(el(h,'div','chips'),'solid',esc(pl('✨ أنشئ / عدّل','✨ Générer / modifier','✨ Generate / edit')),function(){
      go.disabled=true;go.textContent=T.load;var d0=plgD;
      plgApi({act:'ai',prompt:d0.prompt,code:d0.code}).then(function(r){d0.code=r.code;plgSave();if(plgCur==='make'&&plgD===d0){plgMake();plgTest();}})
      .catch(function(e){plgErr(e);if(plgCur==='make')plgMake();});
    });
  }
  if(plgD.mode==='code')plgCodeEditor(h,plgD);
  if(plgD.mode==='nodes')ndMount(h);
  if(plgD.mode==='legacy'){
    var K=plgBlocks();
    plgD.blocks.forEach(function(b,n){
      var box=el(h,'div','box'),top=el(box,'div','chips',esc(K[b.t][0]+(b.k?' ('+b.k+')':'')));
      [['↑',-1],['↓',1],['✕',0]].forEach(function(a){btn(top,'',a[0],function(){
        var L=plgD.blocks,m=n+a[1];
        if(!a[1])L.splice(n,1);else if(m>=0&&m<L.length){L[n]=L[m];L[m]=b;}
        plgSave();plgMake();
      });});
      K[b.t][1].forEach(function(f){plgField(box,f[0],f[1],f[2],b);});
    });
    var add=el(h,'div','chips');
    Object.keys(K).forEach(function(t){btn(add,'','+ '+esc(K[t][0]),function(){
      var b={t:t};
      if(t==='num'||t==='check'||t==='select'){var i=1;while(plgD.blocks.some(function(x){return x.k==='x'+i;}))i++;b.k='x'+i;}
      if(t==='check')b.p='1';
      if(t==='result')b.b='sum';
      plgD.blocks.push(b);plgSave();plgMake();
    });});
    btn(add,'',esc(pl('تحويل إلى كود','Convertir en code','Convert to code')),function(){plgD.code=plgCode();plgD.mode='code';plgSave();plgMake();});
  }
  var act=el(h,'div','chips');
  btn(act,'',esc(pl('▶ تجربة','▶ Tester','▶ Preview')),plgTest);
  var send=btn(act,'solid',esc(pl('إرسال للمراجعة','Envoyer pour validation','Submit for review')),function(){
    var code=plgCode();
    if(!plgD.name.trim()||!code.trim())return toast(pl('أدخل الاسم وأنشئ المحتوى','Nom et contenu requis','Name and content required'));
    send.disabled=true;
    plgApi({act:'submit',id:plgD.id,name:plgD.name,descr:plgD.descr,tag:plgD.tag,icon:plgD.icon,code:code}).then(function(){
      toast(pl('أُرسلت للمراجعة ✅','Envoyé ✅','Submitted ✅'));plgD=null;set('plgDraft','');plgClose();
    }).catch(function(e){send.disabled=false;plgErr(e);});
  });
  btn(act,'',esc(pl('مسودة جديدة','Nouveau brouillon','New draft')),function(){plgD=null;set('plgDraft','');plgMake();});
  el(h,'div','').id='plgPv';
}
function plgTest(){
  var p=$('plgPv');if(!p)return;p.innerHTML='';
  plgFrame(p,plgCode()).id='plgPrev';p.scrollIntoView({behavior:'smooth'});
}

function plgLang(){
  var title=pl('الإضافات','Plugins','Plugins'),b=document.querySelector('[data-p=plug]');
  if(b){b.innerHTML=ic('M10 4a2 2 0 1 1 4 0v2h4v4h-2a2 2 0 1 0 0 4h2v4h-4v-2a2 2 0 1 0-4 0v2H6v-4h2a2 2 0 1 0 0-4H6V6h4z')+'<span>'+esc(title)+'</span>';b.title=title;b.setAttribute('aria-label',title);}
  $('plgH').textContent=title;
  $('plgSub').textContent=pl('أدوات صنعها الطلاب. افتح ما تحتاجه أو أضف أداتك.','Des outils créés par les étudiants.','Tools made by students. Open one or add yours.');
  var sb=$('plgSb');sb.innerHTML=ic('M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M21 21l-4.3-4.3')+'<input type="search" dir="auto" autocomplete="off">';
  var i=sb.firstElementChild.nextSibling;i.value=plgQ;i.placeholder=pl('ابحث في الإضافات…','Rechercher…','Search plugins…');
  i.oninput=function(){plgQ=i.value;plgDraw();};
  $('plgAdd').textContent=pl('+ أضف إضافة','+ Ajouter un plugin','+ Add plugin');
  $('plgAdd').onclick=function(){if(guest())return plgErr({err:'auth'});plgMake();};
  $('plgBack').textContent=pl('رجوع','Retour','Back');$('plgBack').onclick=plgClose;
  plgDraw();
}
`;