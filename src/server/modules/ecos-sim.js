/* ecos-sim.js : محاكاة ECOS (ECG عشوائي أو ملف) - تصميم لوحات */
export const SIM_CSS = String.raw`
/* ===== صفحة الإعداد: ثلاث لوحات ===== */
.wrap:has(.smw){max-width:1360px}
.smtop{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 12px}
.smtop h1{margin:0;font-size:20px;margin-inline-end:auto}
.smw{display:grid;grid-template-columns:290px minmax(0,1fr) 310px;gap:12px;align-items:start}
.smp{background:var(--card);border:1px solid var(--line);border-radius:18px;overflow:hidden;display:flex;flex-direction:column;min-width:0}
.smh{display:flex;align-items:center;gap:10px;padding:13px 16px;border-bottom:1px solid var(--line);font-weight:700;font-size:15px}
.smh svg{width:18px;height:18px;color:var(--mut)}
.smh .cnt{margin-inline-start:auto;font-size:12px;font-weight:600;color:var(--mut)}
.smbody{padding:14px 16px;display:flex;flex-direction:column;gap:12px;min-width:0}
.smseg{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:4px;background:var(--soft);border:1px solid var(--line);border-radius:14px}
.smsb{display:flex;align-items:center;justify-content:center;gap:7px;border:0;background:transparent;border-radius:10px;padding:9px 6px;font-weight:600;font-size:13px}
.smsb svg{width:16px;height:16px}
.smsb.on{background:var(--ink);color:var(--bg)}
.smnote{font-size:13px;color:var(--mut);line-height:1.6}
.smdz{border:1.5px dashed var(--line);border-radius:14px;padding:18px 12px;text-align:center;background:var(--soft);cursor:pointer;transition:border-color .2s,background-color .2s}
.smdz:hover,.smdz.drag{border-color:var(--ink)}
.smdz svg{width:26px;height:26px;margin-bottom:6px;color:var(--mut)}
.smdz b{display:block;font-size:14px}
.smdz span{font-size:12px;color:var(--mut)}
.smprompt{width:100%;box-sizing:border-box;min-height:74px;resize:vertical;border:1px solid var(--line);border-radius:12px;padding:10px 12px;background:var(--bg);color:inherit;font:inherit;font-size:13px;line-height:1.5;margin:0;max-width:none}
.smfile{display:flex;align-items:center;gap:10px;border:1px solid var(--line);border-radius:12px;padding:10px 12px;background:var(--bg)}
.smfile svg{width:20px;height:20px;flex:none}
.smfile div{min-width:0;flex:1}
.smfile b{display:block;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.smfile small{color:var(--mut);font-size:11.5px}
.smfile .ok{color:var(--ok)}
.smprev{border:1px solid var(--line);border-radius:14px;background:#fff;overflow:hidden;position:relative}
.smprev img{display:block;width:100%;height:auto}
.smprev i{position:absolute;top:8px;inset-inline-start:8px;font-style:normal;font-size:11px;font-weight:700;background:var(--ink);color:var(--bg);border-radius:99px;padding:2px 10px}
.smempty{border:1px solid var(--line);border-radius:14px;padding:34px 16px;text-align:center;background:var(--soft)}
.smempty svg{width:34px;height:34px;color:var(--mut)}
.smchips{display:flex;gap:8px;flex-wrap:wrap}
.smchips .badge{font-size:12.5px;padding:4px 12px}
.smstart{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;padding:12px;border-radius:14px;font-size:15px;font-weight:700}
.smstart svg{width:18px;height:18px}
.smlab{font-size:12px;font-weight:700;color:var(--mut);margin-bottom:6px}
.smtimes{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.smtimes button{padding:9px 4px;border-radius:12px;font-weight:700}
.smcus{display:flex;align-items:center;gap:8px;margin-top:8px;border:1px solid var(--line);border-radius:12px;padding:6px 12px}
.smcus span{font-size:13px;color:var(--mut);white-space:nowrap}
.smcus input{margin:0;max-width:none;border:0;background:transparent;padding:6px 0;font-weight:700;font-size:15px;box-shadow:none;text-align:center}
.smcus input:focus{box-shadow:none}
.smtgl{display:flex;align-items:center;gap:10px;border:1px solid var(--line);border-radius:12px;padding:10px 12px;font-size:13px;cursor:pointer}
.smtgl input{width:auto;margin:0;max-width:none}
.smgrid{display:flex;flex-direction:column;gap:4px;max-height:300px;overflow:auto}
.smgrid div{display:flex;justify-content:space-between;gap:8px;font-size:12.5px;padding:6px 10px;border-radius:9px;background:var(--soft)}
.smgrid b{flex:none}

/* ===== شاشة الامتحان ===== */
#simx{position:fixed;inset:0;z-index:25;background:var(--bg);display:flex;flex-direction:column;animation:qin .3s var(--ease) backwards}
#simx .simh{display:flex;align-items:center;gap:10px;padding:8px 14px;border-bottom:1px solid var(--line)}
#simx .simh b{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:15px}
#simx .simtm{font-weight:800;font-variant-numeric:tabular-nums;padding:5px 14px;border-radius:999px;border:1px solid var(--line);font-size:15px}
#simx .simtm.low{color:var(--no);border-color:var(--no);animation:pop 1s infinite}
#simx .simbar{height:3px;background:var(--line);flex:none}
#simx .simbar i{display:block;height:100%;width:100%;background:var(--ink);transition:width 1s linear}
#simx .simb{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:12px;padding:12px}
#simx .smp{min-height:0}
#simx .smbody{overflow:auto;min-height:0;flex:1;-webkit-overflow-scrolling:touch}
#simx .simecg{background:#fff;border:1px solid var(--line);border-radius:12px;overflow:auto;cursor:zoom-in}
#simx .simecg canvas{display:block;width:100%;height:auto}
#simx .simecg.zoom{cursor:zoom-out}
#simx .simecg.zoom canvas{min-width:1200px}
#simx .simcase{white-space:pre-wrap;font-size:15px;line-height:1.75}
#simx .smq{display:flex;gap:10px;align-items:flex-start;border:1px solid var(--line);border-radius:12px;padding:10px 12px;background:var(--bg);font-size:14px}
#simx .smq .n{flex:none;width:26px;height:26px;border-radius:50%;background:var(--soft);display:grid;place-items:center;font-size:12px;font-weight:700}
#simx .smq .t{flex:1;min-width:0}
#simx .smq .p{flex:none;font-size:12px;font-weight:700;color:var(--mut)}
#simx .simd{display:flex;gap:8px;align-items:flex-end;padding:10px 14px calc(10px + env(safe-area-inset-bottom));border-top:1px solid var(--line);background:var(--card)}
#simx .simd .tw{flex:1;position:relative;display:flex}
#simx .simd textarea{flex:1;height:100px;resize:vertical;border:1px solid var(--line);background:var(--bg);border-radius:14px;padding:10px 12px;font-size:14px;color:inherit;width:100%;max-width:none;margin:0}
#simx .simd .wc{position:absolute;bottom:6px;inset-inline-end:12px;font-size:11px;color:var(--mut);pointer-events:none}
#simx .simd button{height:46px;min-width:46px;border-radius:14px}
#simx .simd button svg{width:19px;height:19px}
#simx .simd button.rec{background:var(--no);border-color:var(--no);color:#fff;animation:pop 1s infinite}
#simx .simres .tot{text-align:center;padding:10px 0 4px}
#simx .simres .tot b{font-size:44px;font-weight:800}
#simx .simres .tot span{font-size:20px;color:var(--mut)}
#simx .simres .tb{height:8px;border-radius:99px;background:var(--line);overflow:hidden;margin:6px 0 10px}
#simx .simres .tb i{display:block;height:100%;background:var(--ok);transition:width 1s var(--ease)}
#simx .simres .it{border:1px solid var(--line);border-radius:12px;padding:10px 12px;background:var(--bg)}
#simx .simres .it.ok{border-color:var(--ok)}
#simx .simres .it.no{border-color:var(--no)}
#simx .simres .it.mid{border-color:var(--mut)}
#simx .simres .it .pt{float:inline-end;font-weight:700;margin-inline-start:8px}
#simx .simres .cm{font-size:13.5px;margin-top:4px}
#simx .simres .mdl{font-size:12.5px;color:var(--mut);margin-top:6px;white-space:pre-wrap;border-top:1px dashed var(--line);padding-top:6px}

@media(max-width:1050px){
  .smw{grid-template-columns:1fr}
}
@media(max-width:800px){
  #simx .simb{grid-template-columns:1fr;grid-template-rows:minmax(0,40%) minmax(0,60%);padding:8px;gap:8px}
  #simx .simd textarea{height:70px}
  .smtimes{grid-template-columns:repeat(6,1fr)}
}
`;

export const SIM_JS = String.raw`
/* ===== محاكاة ECOS ===== */
var SIM={mode:'ecg',min:10,extra:false,fileKey:'',fileName:'',fileSize:0,focus:'',up:0,busy:false,rec:null,iv:0,id:'',sub:0,prev:'',total:0};
var SX={
 back:{ar:'الجلسات',fr:'Sessions',en:'Sessions'},
 src:{ar:'المصدر',fr:'Source',en:'Source'},
 station:{ar:'المحطة',fr:'Station',en:'Station'},
 params:{ar:'الإعدادات',fr:'Paramètres',en:'Settings'},
 ecg:{ar:'ECG عشوائي',fr:'ECG aléatoire',en:'Random ECG'},
 file:{ar:'ملف الحالة',fr:'Fichier du cas',en:'Case file'},
 ecgD:{ar:'يرسم الموقع تخطيطاً جديداً في كل مرة، والأسئلة حسب شبكة الامتحان.',fr:'Un nouvel ECG est généré à chaque fois, avec la grille d’examen.',en:'A new ECG is generated every time, with the exam grid.'},
 fileD:{ar:'ارفع الدرس أو الملف المرجعي، وسيكتب الذكاء الاصطناعي حالة وأسئلة منه.',fr:'Importez le cours : l’IA rédige un cas et des questions.',en:'Upload the lesson: AI writes a case and questions from it.'},
 drop:{ar:'اسحب الملف هنا أو اضغط للاختيار',fr:'Glissez le fichier ou cliquez',en:'Drop the file or click'},
 dropS:{ar:'PDF · Word · PowerPoint · صورة · نص',fr:'PDF · Word · PowerPoint · image · texte',en:'PDF · Word · PowerPoint · image · text'},
 focusL:{ar:'توجيه الذكاء الاصطناعي (اختياري)',fr:'Focus IA (optionnel)',en:'AI focus (optional)'},
 focusP:{ar:'مثال: ركّز على العلاج والمضاعفات، أو التشخيص التفريقي…',fr:'Ex : traitement et complications, diagnostic différentiel…',en:'e.g. focus on treatment and complications, differential…'},
 time:{ar:'مدة الامتحان (دقيقة)',fr:'Durée (minutes)',en:'Duration (minutes)'},
 extra:{ar:'أضف أسئلة جديدة من الذكاء الاصطناعي',fr:'Ajouter des questions IA',en:'Add AI questions'},
 grid:{ar:'شبكة التنقيط',fr:'Grille de notation',en:'Scoring grid'},
 prev:{ar:'معاينة',fr:'Aperçu',en:'Preview'},
 noFile:{ar:'لم يُرفع ملف بعد',fr:'Aucun fichier',en:'No file yet'},
 start:{ar:'ابدأ الامتحان',fr:'Commencer l’examen',en:'Start exam'},
 prep:{ar:'جاري تجهيز المحطة…',fr:'Préparation…',en:'Preparing…'},
 login:{ar:'سجّل الدخول بتلجرام من «حسابي» لاستعمال المحاكاة',fr:'Connectez-vous avec Telegram',en:'Sign in with Telegram first'},
 needf:{ar:'ارفع ملفاً أولاً',fr:'Importez un fichier',en:'Upload a file first'},
 up:{ar:'جاري الرفع…',fr:'Envoi…',en:'Uploading…'},
 ready:{ar:'جاهز ✓',fr:'Prêt ✓',en:'Ready ✓'},
 big:{ar:'الملف أكبر من 20MB',fr:'Fichier > 20 Mo',en:'File > 20MB'},
 ans:{ar:'اكتب إجابتك هنا أو سجّلها صوتاً…',fr:'Écrivez votre réponse ou dictez-la…',en:'Type your answer or dictate it…'},
 fin:{ar:'إنهاء وتصحيح',fr:'Terminer',en:'Finish & grade'},
 grading:{ar:'جاري التصحيح…',fr:'Correction en cours…',en:'Grading…'},
 nomic:{ar:'المتصفح لا يدعم التسجيل',fr:'Micro non supporté',en:'Recording not supported'},
 stt:{ar:'جاري تفريغ الصوت…',fr:'Transcription…',en:'Transcribing…'},
 qs:{ar:'الأسئلة',fr:'Questions',en:'Questions'},
 case:{ar:'الحالة',fr:'Cas',en:'Case'},
 score:{ar:'العلامة',fr:'Note',en:'Score'},
 exp:{ar:'الإجابة النموذجية',fr:'Réponse modèle',en:'Model answer'},
 quota:{ar:'وصلت حدك اليومي للمحاكاة، يتجدد غداً',fr:'Limite du jour atteinte',en:'Daily limit reached'},
 sure:{ar:'إنهاء الامتحان وتصحيحه الآن؟',fr:'Terminer et corriger ?',en:'Finish and grade now?'},
 leave:{ar:'مغادرة الامتحان؟',fr:'Quitter ?',en:'Leave the exam?'},
 close:{ar:'إغلاق',fr:'Fermer',en:'Close'},
 min:{ar:'دقيقة',fr:'min',en:'min'},
 pts:{ar:'نقطة',fr:'pts',en:'pts'},
 words:{ar:'كلمة',fr:'mots',en:'words'},
 mic:{ar:'تسجيل صوتي',fr:'Dicter',en:'Dictate'},
 zoom:{ar:'اضغط على التخطيط للتكبير',fr:'Touchez l’ECG pour agrandir',en:'Tap the ECG to zoom'}
};
Object.assign(XL,{
 sim:{ar:'محاكاة ECOS',fr:'Simulation ECOS',en:'ECOS simulation'},
 simD:{ar:'امتحان كامل بمؤقت، ECG عشوائي أو ملف، وتصحيح بنقطة',fr:'Examen chronométré, ECG aléatoire ou fichier, noté',en:'Timed exam, random ECG or file, graded'}
});
function smx(k){return tr(SX[k]);}
var SG=[
 ['ECG daté et identifié','ECG مؤرَّخ ومعرَّف',0.5],['Étalonnage','المعايرة',0.5],['Rythme sinusal','الإيقاع الجيبي',1],
 ['Régularité (RR)','الانتظام',0.5],['Fréquence cardiaque','التردد',1],['PR','PR',0.5],['Axe du QRS','محور QRS',0.5],
 ['Durée du QRS','مدة QRS',0.5],['Onde Q / QRS','موجة Q / QRS',1],['ST et onde T','ST وموجة T',1],
 ['Images en miroir','الصور المرآتية',1],['Conclusion','الخلاصة',2]
];
var SI={
 src:'<path d="M21.4 11.1l-9.2 9.2a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5"/>',
 st:'<path d="M3 12h4l2-6 4 12 2-6h6"/>',
 cfg:'<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
 file:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/>',
 up:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
 play:'<path d="M6 4l14 8-14 8z"/>',
 mic:'<path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4"/>',
 stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>',
 list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
 x:'<path d="M18 6 6 18M6 6l12 12"/>',
 chk:'<path d="M20 6 9 17l-5-5"/>'
};
function sIc(k){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+SI[k]+'</svg>';}
function smPanel(par,icon,title,cnt){
  var p=el(par,'div','smp');
  el(p,'div','smh',sIc(icon)+'<span>'+esc(title)+'</span>'+(cnt?'<span class="cnt">'+esc(cnt)+'</span>':''));
  return el(p,'div','smbody');
}
function smRedraw(){if(S.step==='sim')drawSim();}
function smSize(n){n=Number(n)||0;return n<1048576?Math.round(n/1024)+' KB':(n/1048576).toFixed(1)+' MB';}

function drawSim(){
  var h=$('home');h.innerHTML='';
  var top=el(h,'div','smtop');
  btn(top,'res-back','‹ '+esc(smx('back')),function(){go('mode');});
  el(top,'h1','',esc(xt('sim')));
  var w=el(h,'div','smw'),isE=SIM.mode==='ecg';

  /* لوحة المصدر */
  var a=smPanel(w,'src',smx('src'));
  var seg=el(a,'div','smseg');
  [['ecg',smx('ecg'),'st'],['file',smx('file'),'file']].forEach(function(m){
    btn(seg,'smsb'+(SIM.mode===m[0]?' on':''),sIc(m[2])+'<span>'+esc(m[1])+'</span>',function(){SIM.mode=m[0];smRedraw();});
  });
  el(a,'div','smnote',esc(smx(isE?'ecgD':'fileD')));
  if(!isE){
    var dz=el(a,'div','smdz',sIc('up')+'<b>'+esc(smx('drop'))+'</b><span>'+esc(smx('dropS'))+'</span>');
    var fi=document.createElement('input');fi.type='file';fi.hidden=true;
    fi.accept='.pdf,.docx,.pptx,.xlsx,.txt,.md,image/*';
    fi.onchange=function(){if(fi.files&&fi.files[0])smFile(fi.files[0]);};
    dz.appendChild(fi);
    dz.onclick=function(){fi.click();};
    dz.ondragover=function(e){e.preventDefault();dz.classList.add('drag');};
    dz.ondragleave=function(){dz.classList.remove('drag');};
    dz.ondrop=function(e){e.preventDefault();dz.classList.remove('drag');var f=e.dataTransfer&&e.dataTransfer.files&&e.dataTransfer.files[0];if(f)smFile(f);};
    var fw=el(a,'div','');
    el(fw,'div','smlab',esc(smx('focusL')));
    var fp=document.createElement('textarea');
    fp.className='smprompt';fp.dir='auto';fp.maxLength=500;
    fp.placeholder=smx('focusP');fp.value=SIM.focus||'';
    fp.oninput=function(){SIM.focus=fp.value;};
    fw.appendChild(fp);
  }

  /* لوحة المحطة */
  var b=smPanel(w,'st',smx('station'));
  if(isE){
    var pv=el(b,'div','smprev');
    pv.insertAdjacentHTML('beforeend','<i>'+esc(smx('prev'))+'</i>');
    var im=document.createElement('img');im.alt='ECG';pv.appendChild(im);
    if(SIM.prev)im.src=SIM.prev;
    else setTimeout(function(){
      try{
        var cv=document.createElement('canvas'),P=ecgNorm(ecgPresets.normal.p);
        P.id='ECOS-0000';P.date='--/--/----';ecgPaint(cv,P);
        SIM.prev=cv.toDataURL('image/jpeg',0.8);im.src=SIM.prev;
      }catch(e){}
    },30);
  }else if(SIM.fileName){
    el(b,'div','smfile',sIc('file')+'<div><b dir="auto">'+esc(SIM.fileName)+'</b><small>'+esc(smSize(SIM.fileSize))+' · <span class="'+(SIM.up?'':'ok')+'">'+esc(smx(SIM.up?'up':'ready'))+'</span></small></div>');
  }else{
    el(b,'div','smempty',sIc('file')+'<div class="mut" style="margin-top:8px">'+esc(smx('noFile'))+'</div>');
  }
  var ch=el(b,'div','smchips');
  [SIM.min+' '+smx('min'),'10 '+smx('pts'),smx(isE?'ecg':'file')].forEach(function(t){el(ch,'span','badge',esc(t));});
  var go1=btn(b,'solid smstart',sIc('play')+'<span>'+esc(smx('start'))+'</span>',simStart);
  go1.disabled=SIM.busy||SIM.up||(!isE&&!SIM.fileKey);

  /* لوحة الإعدادات */
  var c=smPanel(w,'cfg',smx('params'));
  var tw=el(c,'div','');
  el(tw,'div','smlab',esc(smx('time')));
  var tg=el(tw,'div','smtimes');
  [5,10,15,20,30,45].forEach(function(m){btn(tg,SIM.min===m?'on':'',String(m),function(){SIM.min=m;smRedraw();});});
  var cu=el(tw,'div','smcus','<span>'+esc(tr({ar:'أو اكتب مدة خاصة',fr:'Ou durée libre',en:'Or custom time'}))+'</span><input type="number" min="1" max="180" inputmode="numeric" dir="ltr" value="'+SIM.min+'"><span>'+esc(smx('min'))+'</span>');
  var ci=cu.querySelector('input');
  ci.onchange=function(){
    var v=Math.round(Number(ci.value));
    if(!(v>=1))v=SIM.min;
    SIM.min=Math.min(180,v);
    smRedraw();
  };
  if(isE){
    var lb=el(c,'label','smtgl','<input type="checkbox"'+(SIM.extra?' checked':'')+'><span>'+esc(smx('extra'))+'</span>');
    lb.querySelector('input').onchange=function(e){SIM.extra=e.target.checked;};
    var gw=el(c,'div','');
    el(gw,'div','smlab',esc(smx('grid')));
    var gr=el(gw,'div','smgrid');
    SG.forEach(function(r){el(gr,'div','','<span dir="auto">'+esc(lang==='ar'?r[1]:r[0])+'</span><b dir="ltr">'+r[2]+'</b>');});
  }
}
function simTgModal(){
  var old=$('sim-tg-ov');if(old)old.remove();
  var ov=document.createElement('div');ov.id='sim-tg-ov';
  ov.style.cssText='position:fixed;inset:0;z-index:40;background:rgba(0,0,0,.45);display:grid;place-items:center;padding:16px';
  var card=el(ov,'div','box','<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding-bottom:8px;border-bottom:1px solid var(--line)"><b>'+esc(tr({ar:'الدخول بحساب تلجرام مطلوب',fr:'Connexion Telegram requise',en:'Telegram login required'}))+'</b><button type="button" id="sim-tg-x" aria-label="close" style="padding:4px 8px">✕</button></div><p class="mut" style="margin:10px 0 14px;line-height:1.7">'+esc(tr({ar:'سجّل الدخول بحساب تلجرام لإنشاء محاكي ECOS أو رفع ملف الحالة.',fr:'Connectez-vous avec Telegram pour lancer le simulateur ECOS.',en:'Sign in with Telegram to start the ECOS simulator.'}))+'</p><div id="sim-tg-w" style="display:flex;justify-content:center;min-height:44px"></div>');
  card.style.cssText='width:100%;max-width:380px';
  document.body.appendChild(ov);
  $('sim-tg-x').onclick=function(){ov.remove();};
  ov.onclick=function(e){if(e.target===ov)ov.remove();};
  var lw=$('sim-tg-w');
  if(TW&&TW.initData){btn(lw,'solid',esc(tr({ar:'الدخول بتلجرام',fr:'Se connecter avec Telegram',en:'Sign in with Telegram'})),function(){ov.remove();tgLogin();});return;}
  var s=document.createElement('script');s.src='https://telegram.org/js/telegram-widget.js?22';
  s.setAttribute('data-telegram-login',BOT);s.setAttribute('data-size','large');
  s.setAttribute('data-onauth','onTg(user)');s.setAttribute('data-request-access','write');
  lw.appendChild(s);
}
function smFile(f){
  if(!TOK||guest())return simTgModal();
  if(f.size>20*1024*1024)return toast(smx('big'));
  SIM.up=1;SIM.fileKey='';SIM.fileName=f.name;SIM.fileSize=f.size;smRedraw();
  simUpload(f,f.name).then(function(r){SIM.up=0;SIM.fileKey=r.key;smRedraw();})
  .catch(function(e){SIM.up=0;SIM.fileName='';SIM.fileSize=0;toast((e&&e.msg)||T.fail);smRedraw();});
}
function simUpload(blob,name){
  var fd=new FormData();fd.append('file',blob,name);
  return fetch('/api/upload',{method:'POST',headers:{authorization:'Bearer '+TOK},body:fd})
    .then(function(r){return r.json().then(function(j){if(!r.ok)throw j;return j;});});
}
function simStart(){
  if(!TOK||guest())return simTgModal();
  if(SIM.busy)return;
  if(SIM.mode==='file'&&!SIM.fileKey)return toast(smx('needf'));
  SIM.busy=true;toast(smx('prep'));smRedraw();
  var req,P=null;
  if(SIM.mode==='ecg'){
    var keys=Object.keys(ecgPresets),k=keys[Math.floor(Math.random()*keys.length)];
    P=ecgNorm(ecgPresets[k].p);
    P.seed=1+Math.floor(Math.random()*9999);
    P.id='ECOS-'+(1000+Math.floor(Math.random()*9000));
    var d=new Date();P.date=('0'+d.getDate()).slice(-2)+'/'+('0'+(d.getMonth()+1)).slice(-2)+'/'+d.getFullYear();
    req={act:'gen',mode:'ecg',dx:ecgPN[k][1],dxEn:ecgPN[k][2],params:JSON.stringify(P),extra:SIM.extra,lang:lang};
  }else req={act:'gen',mode:'file',key:SIM.fileKey,focus:(SIM.focus||'').trim(),lang:lang};
  post('/api/sim',req).then(function(r){SIM.busy=false;smRedraw();r.ecg=P;simExam(r);})
  .catch(function(e){SIM.busy=false;smRedraw();toast(e&&e.err==='quota'?smx('quota'):((e&&e.msg)||T.fail));});
}
function simExam(r){
  var old=$('simx');if(old)old.remove();
  SIM.id=r.id;SIM.sub=0;SIM.total=SIM.min*60000;
  var ov=document.createElement('div');ov.id='simx';document.body.appendChild(ov);
  ov.innerHTML='<div class="simh"><button id="simBk" aria-label="close">'+sIc('x')+'</button><b dir="auto">'+esc(r.title||'ECOS')+'</b><span class="simtm" id="simT" dir="ltr">--:--</span><button class="solid" id="simFin">'+esc(smx('fin'))+'</button></div>'
   +'<div class="simbar"><i id="simBar"></i></div>'
   +'<div class="simb" id="simB"></div>'
   +'<div class="simd"><div class="tw"><textarea id="simTa" dir="auto" placeholder="'+esc(smx('ans'))+'"></textarea><span class="wc" id="simWc" dir="ltr">0</span></div><button id="simMic" title="'+esc(smx('mic'))+'">'+sIc('mic')+'</button></div>';
  var B=$('simB');
  var L=smPanel(B,'st',smx('station'));
  if(r.ecg){
    var w=el(L,'div','simecg'),cv=document.createElement('canvas');w.appendChild(cv);
    try{ecgPaint(cv,r.ecg);}catch(e){}
    w.onclick=function(){w.classList.toggle('zoom');};
    el(L,'div','smnote',esc(smx('zoom')));
  }
  if(r.case)el(L,'div','simcase','<b>'+esc(smx('case'))+'</b><p dir="auto">'+esc(r.case)+'</p>');
  var R=smPanel(B,'list',smx('qs'),'10 '+smx('pts'));
  R.id='simR';
  (r.qs||[]).forEach(function(q,i){
    el(R,'div','smq','<span class="n">'+(i+1)+'</span><span class="t" dir="auto">'+esc(q.q)+'</span><span class="p" dir="ltr">'+q.pts+'</span>');
  });
  var end=Date.now()+SIM.total,tm=$('simT'),bar=$('simBar');
  function tick(){
    var ms=Math.max(0,end-Date.now()),s=Math.round(ms/1000);
    tm.textContent=('0'+Math.floor(s/60)).slice(-2)+':'+('0'+s%60).slice(-2);
    tm.classList.toggle('low',s<=60);
    bar.style.width=(ms/SIM.total*100)+'%';
    if(ms<=0)simSubmit();
  }
  clearInterval(SIM.iv);SIM.iv=setInterval(tick,1000);tick();
  var ta=$('simTa');
  ta.oninput=function(){var n=ta.value.trim()?ta.value.trim().split(/\s+/).length:0;$('simWc').textContent=n+' '+smx('words');};
  $('simBk').onclick=function(){if(SIM.sub||confirm(smx('leave')))simClose();};
  $('simFin').onclick=function(){if(confirm(smx('sure')))simSubmit();};
  $('simMic').onclick=simMic;
}
function simClose(){
  clearInterval(SIM.iv);
  if(SIM.rec){try{SIM.rec.stop();}catch(e){}}
  var o=$('simx');if(o)o.remove();
}
function simMic(){
  var b=$('simMic');
  if(SIM.rec){SIM.rec.stop();return;}
  if(!navigator.mediaDevices||!window.MediaRecorder)return toast(smx('nomic'));
  navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:true,channelCount:1}}).then(function(st){
    var mt=['audio/webm;codecs=opus','audio/mp4'].filter(function(t){return MediaRecorder.isTypeSupported(t);})[0];
    var ch=[],mr=new MediaRecorder(st,mt?{mimeType:mt,audioBitsPerSecond:128000}:{});SIM.rec=mr;b.classList.add('rec');b.innerHTML=sIc('stop');
    mr.ondataavailable=function(e){if(e.data&&e.data.size)ch.push(e.data);};
    mr.onstop=function(){
      st.getTracks().forEach(function(t){t.stop();});
      SIM.rec=null;
      var bb=$('simMic');if(bb){bb.classList.remove('rec');bb.innerHTML=sIc('mic');}
      var type=mr.mimeType||'audio/webm',blob=new Blob(ch,{type:type});
      if(!blob.size)return;
      toast(smx('stt'));
      simUpload(blob,'voice.'+(type.indexOf('mp4')>-1?'m4a':'webm'))
      .then(function(u){return post('/api/sim',{act:'stt',key:u.key,id:SIM.id,lang:lang==='en'?'':lang});})
      .then(function(r){
        var ta=$('simTa');
        if(ta){ta.value=(ta.value?ta.value+'\n':'')+r.text;ta.oninput&&ta.oninput();}
      })
      .catch(function(e){toast((e&&e.msg)||T.fail);});
    };
    mr.start();
  }).catch(function(){toast(smx('nomic'));});
}
function simSubmit(){
  if(SIM.sub)return;SIM.sub=1;clearInterval(SIM.iv);
  if(SIM.rec){try{SIM.rec.stop();}catch(e){}}
  var ta=$('simTa'),ans=ta?ta.value:'';
  var R=$('simR');
  R.innerHTML='<div class="mut">'+esc(smx('grading'))+'</div>';
  $('simFin').disabled=true;if(ta)ta.disabled=true;
  post('/api/sim',{act:'grade',id:SIM.id,answer:ans,lang:lang}).then(function(r){
    var pct=Math.round(r.total/10*100);
    var h='<div class="simres"><div class="smlab" style="text-align:center">'+esc(smx('score'))+'</div>'
      +'<div class="tot" dir="ltr"><b>'+r.total+'</b><span> / 10</span></div><div class="tb"><i style="width:0" id="simTb"></i></div>';
    r.items.forEach(function(it){
      var cls=it.got>=it.pts?'ok':(it.got<=0?'no':'mid');
      h+='<div class="it '+cls+'" style="margin-bottom:8px"><span class="pt" dir="ltr">'+it.got+' / '+it.pts+'</span><div dir="auto"><b>'+esc(it.q)+'</b></div>'
        +(it.comment?'<div class="cm" dir="auto">'+esc(it.comment)+'</div>':'')
        +'<div class="mdl" dir="auto"><b>'+esc(smx('exp'))+':</b> '+esc(it.answer)+'</div></div>';
    });
    if(r.tip)h+='<div class="it" dir="auto">💡 '+esc(r.tip)+'</div>';
    h+='</div>';
    R.innerHTML=h;
    setTimeout(function(){var t=$('simTb');if(t)t.style.width=pct+'%';},60);
    var d=document.querySelector('#simx .simd');if(d)d.remove();
    var f=$('simFin');f.disabled=false;f.textContent=smx('close');f.onclick=simClose;
    hap('success');
  }).catch(function(e){R.innerHTML='<p>'+esc((e&&e.msg)||T.fail)+'</p>';SIM.sub=0;$('simFin').disabled=false;if(ta)ta.disabled=false;});
}
`;