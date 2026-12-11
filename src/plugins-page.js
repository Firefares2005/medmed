/* plugins-page.js : تبويب «الإضافات» + استوديو الإنشاء بملء الشاشة */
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

/* ===== الاستوديو (ملء الشاشة) ===== */
#plgStudio{position:fixed;inset:0;z-index:28;display:flex;flex-direction:column;background:var(--bg);color:var(--ink);direction:ltr;animation:qin .3s var(--ease) backwards}
#plgStudio button{font-size:12px}
.stt{display:flex;align-items:center;gap:8px;padding:6px 10px;padding-top:calc(6px + env(safe-area-inset-top));border-bottom:1px solid var(--line);background:var(--side);flex:none;overflow-x:auto;scrollbar-width:none}
.stt::-webkit-scrollbar{display:none}
.stt>*{flex:none}
.stt button{padding:5px 12px}
.stn{font-size:14px;max-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.stt .sp,.stf .sp{flex:1;min-width:6px}
.stmodes{display:flex;gap:2px;border:1px solid var(--line);border-radius:999px;padding:3px}
.stmodes button{border:0;padding:4px 12px;font-weight:600}
.stm{flex:1;min-height:0;display:flex;position:relative}
.sta{width:46px;flex:none;display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px 0;background:var(--side);border-right:1px solid var(--line)}
.sta button{width:36px;height:36px;padding:0;display:grid;place-items:center;border-color:transparent;background:transparent;border-radius:10px}
.sta button.on{background:var(--ink);color:var(--bg)}
.sts{display:none;width:270px;flex:none;overflow-y:auto;padding:10px 12px 24px;background:var(--side);border-right:1px solid var(--line);-webkit-overflow-scrolling:touch}
.sdon .sts{display:block}
.sth{font-size:11px;font-weight:700;letter-spacing:.06em;color:var(--mut);margin:16px 0 6px;text-transform:uppercase}
.sth:first-child{margin-top:2px}
.stl{font-size:11px;color:var(--mut);margin-top:10px}
.stlist{display:flex;flex-direction:column;gap:4px}
.stlist.row{flex-direction:row;flex-wrap:wrap}
.stlist button{border-radius:10px;padding:6px 10px;text-align:start;display:flex;align-items:center;gap:8px}
.stlist.row button{padding:4px 9px}
.stkb{display:flex;justify-content:space-between;gap:8px;font-size:11px;color:var(--mut);padding:2px 2px}
.stkb span:first-child{font-family:ui-monospace,Consolas,monospace;color:var(--ink)}
#plgStudio .f input,#plgStudio .f textarea{width:100%;max-width:none;margin:4px 0 0;border:1px solid var(--line);background:var(--card);border-radius:10px;padding:8px 10px;resize:vertical;font-size:13px}
.stc{flex:1;min-width:0;display:flex;flex-direction:column}
.stab{display:flex;align-items:center;gap:8px;height:34px;flex:none;border-bottom:1px solid var(--line);background:var(--side);padding:0 10px;font-size:12px}
.stab b{font-weight:600}
.stab button{padding:1px 9px;font-size:12px;margin-inline-start:auto}
.stbody{flex:1;min-height:0;position:relative;overflow:hidden}
.stai{position:absolute;inset:0;overflow:auto;padding:22px 24px}
.stai>*{max-width:760px;margin-inline:auto}
.stai h2{margin:0 0 6px;font-size:20px}
.stai .chips{margin-top:12px}
.stg{display:none;width:5px;flex:none;cursor:col-resize;background:var(--line)}
.stg:hover{background:var(--mut)}
.pvon .stg{display:block}
.stp{display:none;flex:none;width:var(--pvw,40%);min-width:0;flex-direction:column;background:var(--bg)}
.pvon .stp{display:flex}
.stpb{flex:1;min-height:0;position:relative}
.stpb iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:var(--bg)}
#plgStudio.drag iframe{pointer-events:none}
#plgStudio.drag{cursor:col-resize;user-select:none}
.stempty{display:grid;place-items:center;height:100%;color:var(--mut);padding:20px;text-align:center;font-size:13px}
.stf{display:flex;align-items:center;gap:14px;padding:2px 12px;padding-bottom:calc(2px + env(safe-area-inset-bottom));font:11px ui-monospace,Consolas,monospace;background:#007acc;color:#fff;flex:none}
@media(max-width:700px){
  .sts{position:absolute;left:46px;top:0;bottom:0;z-index:6;width:min(300px,calc(100% - 46px));box-shadow:12px 0 30px -12px rgba(0,0,0,.5)}
  .pvon .stc{display:none}
  .pvon .stp{width:auto;flex:1}
  .stg{display:none!important}
  .stn{max-width:110px}
  .stai{padding:16px 14px}
}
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
var plgQ='',plgCur='',plgData={list:[],mine:[],queue:[],owner:false},plgD,stuSide='info',stuT=0;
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
function plgClose(){stuHide();plgCur='';$('plgRun').innerHTML='';$('plgView').hidden=true;$('plgList').hidden=false;plgShow();}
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
    if(mine&&p.status!=='approved')btn(a,'','✎',function(){
      var g=ndParse(r.code);
      plgMake({id:p.id,mode:g?'nodes':'code',name:r.name,descr:r.descr,tag:r.tag,icon:r.icon,code:r.code,graph:g,prompt:''});
    });
    if(mine||plgData.owner){
      var sure=0,d=btn(a,'','🗑',function(){
        if(!sure){sure=1;d.textContent=pl('تأكيد الحذف؟','Confirmer ?','Confirm delete?');return;}
        plgApi({act:'delete',id:p.id}).then(done).catch(plgErr);
      });
    }
  }).catch(plgErr);
}

/* ========== الاستوديو ========== */
function plgSave(){try{set('plgDraft',JSON.stringify(plgD));}catch(e){}}
function plgField(par,key,label,area,obj){
  var f=el(par,'div','f');
  el(f,'div','stl',esc(label));
  var i=el(f,area?'textarea':'input','');
  i.placeholder=label;i.setAttribute('aria-label',label);i.dir='auto';i.value=obj[key]||'';
  i.oninput=function(){obj[key]=i.value;plgSave();};
  return i;
}
function plgCode(){return plgD.mode==='nodes'?ndBuild():(plgD.code||'');}
function stuStat(i,t){var e=$('stuS'+i);if(e)e.textContent=t;}
function stuAct(){
  var s=$('plgStudio');if(!s)return;
  all('#plgStudio .sta button',function(b){b.classList.toggle('on',s.classList.contains('sdon')&&b.dataset.a===stuSide);});
}
function stuDrawer(){
  if(innerWidth>700)return;
  var s=$('plgStudio');if(s){s.classList.remove('sdon');stuAct();}
}
function stuPreview(now){
  clearTimeout(stuT);
  stuT=setTimeout(function(){
    var s=$('plgStudio'),pv=$('stuPv');
    if(!s||s.hidden||!pv||plgCur!=='make'||!plgD||!s.classList.contains('pvon'))return;
    pv.innerHTML='';
    var c=plgCode();
    if(c)plgFrame(pv,c);else el(pv,'div','stempty',esc(pl('لا يوجد محتوى بعد','Rien à afficher','Nothing to preview yet')));
  },now?0:550);
}
function plgMake(d){
  if(d)plgD=d;
  if(!plgD){try{plgD=JSON.parse(get('plgDraft'));}catch(e){}}
  if(!plgD||typeof plgD!=='object')plgD={id:'',mode:'ai',name:'',descr:'',tag:'',icon:'🧩',code:'',graph:null,prompt:''};
  if(plgD.mode==='build'||plgD.mode==='legacy')plgD.mode='nodes';
  ['id','name','descr','tag','code','prompt'].forEach(function(k){if(typeof plgD[k]!=='string')plgD[k]='';});
  if(!plgD.icon)plgD.icon='🧩';
  plgCur='make';
  var s=$('plgStudio');
  if(!s){s=el(document.body,'div','');s.id='plgStudio';}
  s.hidden=false;
  var w=innerWidth>700;
  s.classList.toggle('sdon',w);s.classList.toggle('pvon',w);
  stuSide='info';
  stuRender();
}
function stuHide(){
  plgEdKill();ndKill();clearTimeout(stuT);
  var s=$('plgStudio');if(s){s.hidden=true;s.innerHTML='';}
}
function stuRender(){
  var s=$('plgStudio');if(!s||!plgD)return;
  plgEdKill();ndKill();
  s.innerHTML='';
  var M=[['ai','✨',pl('صفها وننشئها','Décrire (IA)','Describe (AI)'),'prompt.md'],
         ['nodes','🔗',pl('محرر العُقد','Nœuds','Nodes'),'graph.nodes'],
         ['code','💻',pl('محرر الكود','Code','Code'),'index.html']];
  var cur=M.filter(function(m){return m[0]===plgD.mode;})[0]||M[0];

  /* الشريط العلوي */
  var t=el(s,'div','stt');
  btn(t,'','← '+esc(pl('رجوع','Retour','Back')),function(){plgClose();});
  var nm=el(t,'b','stn');nm.id='stuNm';nm.dir='auto';
  nm.textContent=plgD.name||pl('إضافة جديدة','Nouveau plugin','New plugin');
  var md=el(t,'div','stmodes');
  M.forEach(function(m){
    btn(md,plgD.mode===m[0]?'on':'',m[1]+' '+esc(m[2]),function(){plgD.mode=m[0];plgSave();stuRender();});
  });
  el(t,'span','sp','');
  var pb0=btn(t,s.classList.contains('pvon')?'on':'','▶ '+esc(pl('معاينة','Aperçu','Preview')),function(){
    s.classList.toggle('pvon');pb0.classList.toggle('on',s.classList.contains('pvon'));stuPreview(1);
  });
  var nd=btn(t,'','⟲ '+esc(pl('مسودة جديدة','Nouveau brouillon','New draft')),function(){
    if(!nd.dataset.s){
      nd.dataset.s=1;nd.textContent=pl('تأكيد المسح؟','Confirmer ?','Confirm?');
      setTimeout(function(){if(nd.isConnected){delete nd.dataset.s;nd.textContent='⟲ '+pl('مسودة جديدة','Nouveau brouillon','New draft');}},3000);
      return;
    }
    plgD=null;set('plgDraft','');plgMake();
  });
  var sub=btn(t,'solid',esc(pl('إرسال للمراجعة','Envoyer pour validation','Submit for review')),function(){stuSubmit(sub);});

  /* الجسم */
  var m=el(s,'div','stm'),ac=el(m,'div','sta');
  [['info','M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 11v5M12 8v.01',pl('معلومات','Infos','Info')],
   ['tools','M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',pl('أدوات','Outils','Tools')]].forEach(function(a){
    var b=btn(ac,'',ic(a[1]),function(){
      if(s.classList.contains('sdon')&&stuSide===a[0])s.classList.remove('sdon');
      else{stuSide=a[0];s.classList.add('sdon');}
      stuSideFill();stuAct();
    });
    b.title=a[2];b.setAttribute('aria-label',a[2]);b.dataset.a=a[0];
  });
  var sd=el(m,'div','sts');sd.id='stuSd';
  var c=el(m,'div','stc'),tab=el(c,'div','stab',cur[1]+' <b>'+esc(cur[3])+'</b>');
  var body=el(c,'div','stbody');
  var g=el(m,'div','stg');
  var p=el(m,'div','stp'),ptab=el(p,'div','stab','▶ <b>'+esc(pl('معاينة','Aperçu','Preview'))+'</b>');
  btn(ptab,'','⟳',function(){stuPreview(1);});
  el(p,'div','stpb','').id='stuPv';
  var f=el(s,'div','stf');
  el(f,'span','','').id='stuS1';el(f,'span','','').id='stuS2';el(f,'span','sp','');el(f,'span','','sinusale studio');
  stuStat(1,cur[3]);

  /* فاصل تغيير عرض المعاينة */
  g.onpointerdown=function(ev){
    ev.preventDefault();s.classList.add('drag');
    var r=m.getBoundingClientRect();
    function mv(e){s.style.setProperty('--pvw',Math.min(r.width-320,Math.max(240,r.right-e.clientX))+'px');}
    function up(){
      s.classList.remove('drag');
      window.removeEventListener('pointermove',mv);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up);
    }
    window.addEventListener('pointermove',mv);window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
  };

  if(plgD.mode==='nodes')ndMount(body);
  else if(plgD.mode==='code')plgCodeEditor(body,plgD);
  else stuAI(body);
  stuSideFill();stuAct();stuPreview(1);
}
function stuSideFill(){
  var sd=$('stuSd');if(!sd||!plgD)return;
  sd.innerHTML='';
  if(stuSide==='info')return stuInfo(sd);
  if(plgD.mode==='nodes')return ndPalette(sd);
  if(plgD.mode==='code')return mcPanel(sd);
  stuAiSide(sd);
}
function stuInfo(sd){
  el(sd,'div','sth',esc(pl('معلومات الإضافة','Informations','Plugin info')));
  var n=plgField(sd,'name',pl('اسم الإضافة','Nom','Name'),0,plgD);n.maxLength=50;
  var o=n.oninput;
  n.oninput=function(){o();var t=$('stuNm');if(t)t.textContent=plgD.name||pl('إضافة جديدة','Nouveau plugin','New plugin');};
  plgField(sd,'descr',pl('وصف قصير','Description','Short description'),1,plgD).rows=3;
  sd.querySelectorAll('textarea')[0].maxLength=140;
  plgField(sd,'tag',pl('التصنيف (قلب، صدر...)','Catégorie','Category'),0,plgD).maxLength=20;
  var ic0=plgField(sd,'icon',pl('أيقونة (إيموجي)','Emoji','Emoji'),0,plgD);ic0.maxLength=8;
  var row=el(sd,'div','stlist row');row.style.marginTop='8px';
  ['🧩','🫀','🫁','🧠','🩺','💊','🧪','🧮','📊','🩸'].forEach(function(e){
    btn(row,plgD.icon===e?'on':'',e,function(){plgD.icon=e;ic0.value=e;plgSave();stuSideFill();});
  });
}
function stuAiSide(sd){
  el(sd,'div','sth',esc(pl('أمثلة','Exemples','Examples')));
  var l=el(sd,'div','stlist');
  [pl('حاسبة CHA₂DS₂-VASc مع التفسير','Calculateur de score avec interprétation','Score calculator with interpretation'),
   pl('بطاقات حفظ لأدوية القلب','Flashcards de pharmacologie cardiaque','Cardiac drug flashcards'),
   pl('حاسبة BMI بمقياس ملوّن','Calculateur IMC avec jauge','BMI calculator with gauge'),
   pl('اختبار QCM قصير مع شرح','Mini QCM avec explications','Short MCQ quiz with explanations')].forEach(function(x){
    btn(l,'',esc(x),function(){plgD.prompt=x;plgSave();stuRender();stuDrawer();});
  });
}
function stuAI(body){
  var w=el(body,'div','stai');
  el(w,'h2','',esc(pl('اصنع إضافتك بالذكاء الاصطناعي','Créez avec l’IA','Build with AI')));
  el(w,'div','mut',esc(pl('صف الأداة بالتفصيل، أو اكتب التعديل المطلوب على الكود الحالي.','Décrivez l’outil ou la modification à faire.','Describe the tool, or the change to make to the current code.')));
  var ta=plgField(w,'prompt',pl('الوصف','Description','Prompt'),1,plgD);ta.rows=10;
  var row=el(w,'div','chips'),lbl=pl('✨ أنشئ / عدّل','✨ Générer / modifier','✨ Generate / edit');
  var go=btn(row,'solid',esc(lbl),function(){
    if(!plgD.prompt.trim())return toast(pl('اكتب الوصف أولاً','Écrivez une description','Write a prompt first'));
    go.disabled=true;go.textContent=T.load;var d0=plgD;
    plgApi({act:'ai',prompt:d0.prompt,code:d0.code}).then(function(r){
      d0.code=r.code;plgSave();
      if(plgCur==='make'&&plgD===d0){$('plgStudio').classList.add('pvon');stuRender();}
    }).catch(function(e){plgErr(e);go.disabled=false;go.textContent=lbl;});
  });
  if(plgD.code)btn(row,'',esc(pl('فتح في محرر الكود','Ouvrir dans l’éditeur','Open in code editor')),function(){plgD.mode='code';plgSave();stuRender();});
}
function stuSubmit(b){
  var code=plgCode();
  if(!plgD.name.trim()){
    toast(pl('أدخل اسم الإضافة','Nom requis','Name required'));
    var s=$('plgStudio');stuSide='info';s.classList.add('sdon');stuSideFill();stuAct();
    var i=s.querySelector('#stuSd input');if(i)i.focus();
    return;
  }
  if(!code.trim())return toast(pl('أنشئ المحتوى أولاً','Contenu requis','Content required'));
  b.disabled=true;
  plgApi({act:'submit',id:plgD.id,name:plgD.name,descr:plgD.descr,tag:plgD.tag,icon:plgD.icon,code:code}).then(function(){
    toast(pl('أُرسلت للمراجعة ✅','Envoyé ✅','Submitted ✅'));plgD=null;set('plgDraft','');plgClose();
  }).catch(function(e){b.disabled=false;plgErr(e);});
}
document.addEventListener('keydown',function(e){
  var s=$('plgStudio');
  if(plgCur!=='make'||!s||s.hidden)return;
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s'){e.preventDefault();s.classList.add('pvon');stuPreview(1);}
});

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