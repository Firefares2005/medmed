/* ecos-sim.js : محاكاة ECOS (ECG عشوائي أو ملف) */
export const SIM_CSS = String.raw`
.simset{display:flex;flex-direction:column;gap:14px;max-width:640px;margin-top:12px}
.simset .row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.simset .row>b{font-size:13px;min-width:86px}
.simset .fbox{border:1.5px dashed var(--line);border-radius:14px;padding:12px;background:var(--soft)}
.simset label.chk{display:flex;gap:8px;align-items:center;font-size:13px}
.simset label.chk input{width:auto;margin:0}
#simx{position:fixed;inset:0;z-index:25;background:var(--bg);display:flex;flex-direction:column;animation:qin .3s var(--ease) backwards}
#simx .simh{display:flex;align-items:center;gap:10px;padding:8px 14px;border-bottom:1px solid var(--line)}
#simx .simh b{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#simx .simtm{font-weight:700;font-variant-numeric:tabular-nums;padding:4px 12px;border-radius:999px;border:1px solid var(--line)}
#simx .simtm.low{color:var(--no);border-color:var(--no)}
#simx .simb{flex:1;min-height:0;display:grid;grid-template-columns:1.2fr 1fr}
#simx .simL,#simx .simR{overflow:auto;padding:14px 16px;-webkit-overflow-scrolling:touch}
#simx .simL{border-inline-end:1px solid var(--line)}
#simx .simecg{background:#fff;border:1px solid var(--line);border-radius:12px;overflow:auto}
#simx .simecg canvas{display:block;width:100%;min-width:760px;height:auto}
#simx .simcase{white-space:pre-wrap;font-size:15px;line-height:1.7}
#simx ol{margin:8px 0 0;padding-inline-start:22px}
#simx li{margin:6px 0;font-size:14px}
#simx li small{color:var(--mut);margin-inline-start:6px}
#simx .simd{display:flex;gap:8px;align-items:flex-end;padding:10px 14px calc(10px + env(safe-area-inset-bottom));border-top:1px solid var(--line)}
#simx .simd textarea{flex:1;height:96px;resize:vertical;border:1px solid var(--line);background:var(--card);border-radius:12px;padding:10px;font-size:14px;color:inherit}
#simx .simd button{height:44px;min-width:44px}
#simx .simd button.rec{background:var(--no);border-color:var(--no);color:#fff;animation:pop 1s infinite}
#simx .simres .tot{font-size:34px;font-weight:800;text-align:center;margin:8px 0}
#simx .simres .it{border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin:8px 0;background:var(--card)}
#simx .simres .it .pt{float:inline-end;font-weight:700}
#simx .simres .it.ok{border-color:var(--ok)}#simx .simres .it.no{border-color:var(--no)}
#simx .simres .mdl{font-size:13px;color:var(--mut);margin-top:6px;white-space:pre-wrap}
@media(max-width:800px){
  #simx .simb{grid-template-columns:1fr;grid-template-rows:auto 1fr}
  #simx .simL{border-inline-end:0;border-bottom:1px solid var(--line);max-height:42vh}
  #simx .simd textarea{height:72px}
}
`;

export const SIM_JS = String.raw`
/* ===== محاكاة ECOS ===== */
var SIM={mode:'ecg',min:10,extra:false,fileKey:'',fileName:'',busy:false,rec:null,iv:0,id:'',sub:0};
var SX={
 sub:{ar:'امتحان تطبيقي كامل بمؤقت وتصحيح بالذكاء الاصطناعي',fr:'Examen pratique complet avec minuteur et correction IA',en:'Full practical exam with timer and AI grading'},
 src:{ar:'المصدر',fr:'Source',en:'Source'},
 ecg:{ar:'ECG عشوائي',fr:'ECG aléatoire',en:'Random ECG'},
 file:{ar:'ملف الحالة',fr:'Fichier du cas',en:'Case file'},
 time:{ar:'المدة (دقيقة)',fr:'Durée (min)',en:'Time (min)'},
 extra:{ar:'أضف أسئلة جديدة من الذكاء الاصطناعي',fr:'Ajouter des questions IA',en:'Add AI questions'},
 pick:{ar:'ارفع الملف المرجعي (PDF / Word / صورة / نص)',fr:'Importer le fichier de référence',en:'Upload the reference file'},
 start:{ar:'ابدأ الامتحان',fr:'Commencer',en:'Start exam'},
 prep:{ar:'جاري تجهيز المحطة…',fr:'Préparation…',en:'Preparing…'},
 login:{ar:'سجّل الدخول بتلجرام من «حسابي» لاستعمال المحاكاة',fr:'Connectez-vous avec Telegram',en:'Sign in with Telegram first'},
 needf:{ar:'ارفع ملفاً أولاً',fr:'Importez un fichier',en:'Upload a file first'},
 up:{ar:'جاري الرفع…',fr:'Envoi…',en:'Uploading…'},
 ans:{ar:'اكتب إجابتك هنا أو سجّلها صوتاً…',fr:'Écrivez votre réponse ou dictez-la…',en:'Type your answer or dictate it…'},
 fin:{ar:'إنهاء وتصحيح',fr:'Terminer',en:'Finish & grade'},
 grading:{ar:'جاري التصحيح…',fr:'Correction…',en:'Grading…'},
 nomic:{ar:'المتصفح لا يدعم التسجيل',fr:'Micro non supporté',en:'Recording not supported'},
 stt:{ar:'جاري تفريغ الصوت…',fr:'Transcription…',en:'Transcribing…'},
 qs:{ar:'الأسئلة',fr:'Questions',en:'Questions'},
 case:{ar:'الحالة',fr:'Cas',en:'Case'},
 score:{ar:'العلامة',fr:'Note',en:'Score'},
 exp:{ar:'الإجابة النموذجية',fr:'Réponse modèle',en:'Model answer'},
 quota:{ar:'وصلت حدك اليومي للمحاكاة، يتجدد غداً',fr:'Limite du jour atteinte',en:'Daily limit reached'},
 sure:{ar:'إنهاء الامتحان وتصحيحه الآن؟',fr:'Terminer et corriger ?',en:'Finish and grade now?'},
 leave:{ar:'مغادرة الامتحان؟',fr:'Quitter ?',en:'Leave the exam?'},
 close:{ar:'إغلاق',fr:'Fermer',en:'Close'}
};
Object.assign(XL,{
 sim:{ar:'محاكاة ECOS',fr:'Simulation ECOS',en:'ECOS simulation'},
 simD:{ar:'امتحان كامل بمؤقت، ECG عشوائي أو ملف، وتصحيح بنقطة',fr:'Examen chronométré, ECG aléatoire ou fichier, noté',en:'Timed exam, random ECG or file, graded'}
});
function sx(k){return tr(SX[k]);}

function drawSim(){
  var h=$('home');h.innerHTML='';
  var c=el(h,'div','chips crumbs');
  btn(c,'',esc(xt('sim'))+' ✎',function(){go('mode');});
  h.insertAdjacentHTML('beforeend','<div class="hd"><h1>'+esc(xt('sim'))+'</h1></div><div class="mut sub">'+esc(sx('sub'))+'</div>');
  var g=el(h,'div','simset');
  var r1=el(g,'div','row');r1.innerHTML='<b>'+esc(sx('src'))+'</b>';
  [['ecg',sx('ecg')],['file',sx('file')]].forEach(function(m){
    btn(r1,SIM.mode===m[0]?'on':'',esc(m[1]),function(){SIM.mode=m[0];drawSim();});
  });
  var r2=el(g,'div','row');r2.innerHTML='<b>'+esc(sx('time'))+'</b>';
  [5,10,15,20,30,45].forEach(function(m){btn(r2,SIM.min===m?'on':'',String(m),function(){SIM.min=m;drawSim();});});
  if(SIM.mode==='ecg'){
    var lb=el(g,'label','chk','<input type="checkbox"'+(SIM.extra?' checked':'')+'><span>'+esc(sx('extra'))+'</span>');
    lb.querySelector('input').onchange=function(e){SIM.extra=e.target.checked;};
  }else{
    var fb=el(g,'div','fbox');
    var fi=document.createElement('input');fi.type='file';fi.hidden=true;
    fi.accept='.pdf,.docx,.pptx,.xlsx,.txt,.md,image/*';
    var st=el(fb,'div','mut',SIM.fileName?esc(SIM.fileName):'');
    btn(fb,'',esc(sx('pick')),function(){fi.click();});
    fi.onchange=function(){
      var f=fi.files&&fi.files[0];if(!f)return;
      if(guest())return toast(sx('login'));
      st.textContent=sx('up');
      simUpload(f,f.name).then(function(r){SIM.fileKey=r.key;SIM.fileName=f.name;st.textContent=f.name;})
      .catch(function(e){SIM.fileKey='';st.textContent=(e&&e.msg)||T.fail;});
    };
    fb.appendChild(fi);
  }
  var go1=btn(g,'solid',esc(sx('start')),simStart);go1.style.alignSelf='flex-start';
}
function simUpload(blob,name){
  var fd=new FormData();fd.append('file',blob,name);
  return fetch('/api/upload',{method:'POST',headers:{authorization:'Bearer '+TOK},body:fd})
    .then(function(r){return r.json().then(function(j){if(!r.ok)throw j;return j;});});
}
function simStart(){
  if(guest())return toast(sx('login'));
  if(SIM.busy)return;
  if(SIM.mode==='file'&&!SIM.fileKey)return toast(sx('needf'));
  SIM.busy=true;toast(sx('prep'));
  var req,P=null;
  if(SIM.mode==='ecg'){
    var keys=Object.keys(ecgPresets),k=keys[Math.floor(Math.random()*keys.length)];
    P=ecgNorm(ecgPresets[k].p);
    P.seed=1+Math.floor(Math.random()*9999);
    P.id='ECOS-'+(1000+Math.floor(Math.random()*9000));
    var d=new Date();P.date=('0'+d.getDate()).slice(-2)+'/'+('0'+(d.getMonth()+1)).slice(-2)+'/'+d.getFullYear();
    req={act:'gen',mode:'ecg',dx:ecgPN[k][1],dxEn:ecgPN[k][2],params:JSON.stringify(P).slice(0,2500),extra:SIM.extra,lang:lang};
  }else req={act:'gen',mode:'file',key:SIM.fileKey,lang:lang};
  post('/api/sim',req).then(function(r){SIM.busy=false;r.ecg=P;simExam(r);})
  .catch(function(e){SIM.busy=false;toast(e&&e.err==='quota'?sx('quota'):((e&&e.msg)||T.fail));});
}
function simExam(r){
  var old=$('simx');if(old)old.remove();
  SIM.id=r.id;SIM.sub=0;
  var ov=document.createElement('div');ov.id='simx';document.body.appendChild(ov);
  ov.innerHTML='<div class="simh"><button id="simBk">✕</button><b dir="auto">'+esc(r.title||'ECOS')+'</b><span class="simtm" id="simT">--:--</span><button class="solid" id="simFin">'+esc(sx('fin'))+'</button></div>'
   +'<div class="simb"><div class="simL" id="simL"></div><div class="simR" id="simR"></div></div>'
   +'<div class="simd"><textarea id="simTa" dir="auto" placeholder="'+esc(sx('ans'))+'"></textarea><button id="simMic">🎤</button></div>';
  var L=$('simL'),R=$('simR');
  if(r.ecg){
    var w=el(L,'div','simecg'),cv=document.createElement('canvas');w.appendChild(cv);
    try{ecgPaint(cv,r.ecg);}catch(e){}
  }
  if(r.case)el(L,'div','simcase','<b>'+esc(sx('case'))+'</b><p dir="auto">'+esc(r.case)+'</p>').style.marginTop='10px';
  var ol='';(r.qs||[]).forEach(function(q){ol+='<li dir="auto">'+esc(q.q)+'<small>('+q.pts+')</small></li>';});
  R.innerHTML='<b>'+esc(sx('qs'))+'</b><ol>'+ol+'</ol>';
  var end=Date.now()+SIM.min*60000,tm=$('simT');
  function tick(){
    var s=Math.max(0,Math.round((end-Date.now())/1000));
    tm.textContent=('0'+Math.floor(s/60)).slice(-2)+':'+('0'+s%60).slice(-2);
    tm.classList.toggle('low',s<=60);
    if(s<=0)simSubmit();
  }
  clearInterval(SIM.iv);SIM.iv=setInterval(tick,1000);tick();
  $('simBk').onclick=function(){if(SIM.sub||confirm(sx('leave')))simClose();};
  $('simFin').onclick=function(){if(confirm(sx('sure')))simSubmit();};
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
  if(!navigator.mediaDevices||!window.MediaRecorder)return toast(sx('nomic'));
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(st){
    var ch=[],mr=new MediaRecorder(st);SIM.rec=mr;b.classList.add('rec');b.textContent='⏹';
    mr.ondataavailable=function(e){if(e.data&&e.data.size)ch.push(e.data);};
    mr.onstop=function(){
      st.getTracks().forEach(function(t){t.stop();});
      SIM.rec=null;b.classList.remove('rec');b.textContent='🎤';
      var type=mr.mimeType||'audio/webm',blob=new Blob(ch,{type:type});
      if(!blob.size)return;
      toast(sx('stt'));
      simUpload(blob,'voice.'+(type.indexOf('mp4')>-1?'m4a':'webm'))
      .then(function(u){return post('/api/sim',{act:'stt',key:u.key,lang:lang==='en'?'':lang});})
      .then(function(r){var ta=$('simTa');if(ta)ta.value=(ta.value?ta.value+'\n':'')+r.text;})
      .catch(function(e){toast((e&&e.msg)||T.fail);});
    };
    mr.start();
  }).catch(function(){toast(sx('nomic'));});
}
function simSubmit(){
  if(SIM.sub)return;SIM.sub=1;clearInterval(SIM.iv);
  if(SIM.rec){try{SIM.rec.stop();}catch(e){}}
  var ta=$('simTa'),ans=ta?ta.value:'';
  var R=$('simR');R.innerHTML='<div class="mut">'+esc(sx('grading'))+'</div>';
  $('simFin').disabled=true;if(ta)ta.disabled=true;
  post('/api/sim',{act:'grade',id:SIM.id,answer:ans,lang:lang}).then(function(r){
    var h='<div class="simres"><div class="mut" style="text-align:center">'+esc(sx('score'))+'</div><div class="tot" dir="ltr">'+r.total+' / 10</div>';
    r.items.forEach(function(it){
      var cls=it.got>=it.pts?'ok':(it.got<=0?'no':'');
      h+='<div class="it '+cls+'"><span class="pt" dir="ltr">'+it.got+' / '+it.pts+'</span><div dir="auto"><b>'+esc(it.q)+'</b></div>'
        +(it.comment?'<div dir="auto">'+esc(it.comment)+'</div>':'')
        +'<div class="mdl" dir="auto">'+esc(sx('exp'))+': '+esc(it.answer)+'</div></div>';
    });
    if(r.tip)h+='<div class="it" dir="auto">💡 '+esc(r.tip)+'</div>';
    h+='</div>';
    R.innerHTML=h;
    var d=document.querySelector('#simx .simd');if(d)d.remove();
    var f=$('simFin');f.disabled=false;f.textContent=sx('close');f.onclick=simClose;
    hap('success');
  }).catch(function(e){R.innerHTML='<p>'+esc((e&&e.msg)||T.fail)+'</p>';SIM.sub=0;});
}
`;