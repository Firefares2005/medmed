/* صفحة أدوات الـ AI — ملف مستقل. site-page.js يستورده ويدمجه في الصفحة. */

export const TOOLS_CSS = String.raw`
/* ===== أدوات AI ===== */
textarea{font:inherit;color:inherit}
#p-tools.on{display:block;overflow:hidden}
.tl{height:100%;display:flex;flex-direction:column}
.tl.empty{justify-content:center}
.tbody{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:18px 16px 8px}
.tl.empty .tbody{flex:none;overflow:visible;padding-bottom:0}
.hero{text-align:center;max-width:760px;margin:0 auto 22px;animation:up .5s var(--ease) backwards}
.tl:not(.empty) .hero{display:none}
.hero .lg{width:52px;height:52px;margin:0 auto 14px;border-radius:50%;background:var(--soft);border:1px solid var(--line);display:grid;place-items:center}
.hero .lg svg{width:22px;height:22px}
.hero h1{font-size:30px;letter-spacing:-.5px;line-height:1.25}
.hero p{margin:8px 0 0;font-size:14px}
.tl-dock{width:100%;max-width:792px;margin:0 auto;padding:0 16px 14px;display:flex;flex-direction:column}
.comp{order:1;position:relative;background:var(--card);border:1px solid var(--line);border-radius:24px;padding:12px 12px 10px;box-shadow:0 10px 30px -22px rgba(0,0,0,.35);transition:border-color .25s,box-shadow .3s;animation:rise .5s .08s var(--ease) backwards}
.comp:focus-within{border-color:var(--mut);box-shadow:0 14px 34px -22px rgba(0,0,0,.45)}
.atts{display:flex;gap:6px;flex-wrap:wrap;padding:0 4px 8px}
.att{display:inline-flex;align-items:center;gap:6px;max-width:100%;background:var(--soft);border:1px solid var(--line);border-radius:999px;padding:3px;padding-inline-start:10px;font-size:12.5px;font-weight:600;animation:rise .35s var(--ease) backwards}
.att .ci{display:grid}
.att .ci svg{width:14px;height:14px}
.att .cn{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:220px}
.att .cx{width:20px;height:20px;min-width:20px;padding:0;border:0;background:var(--line);display:grid;place-items:center}
.att .cx svg{width:11px;height:11px}
#txt{display:block;width:100%;min-height:96px;max-height:220px;border:1px solid var(--line);background:var(--soft);color:var(--ink);border-radius:14px;padding:10px 12px;font:inherit;font-size:14px;margin:0 0 8px;resize:vertical}
#txt:focus{outline:0;border-color:var(--ink)}
#say{display:block;width:100%;border:0;background:transparent;color:var(--ink);font:inherit;font-size:15px;line-height:1.5;resize:none;padding:6px 8px;min-height:32px;max-height:160px;overflow-y:auto}
#say:focus{outline:0}
#say::placeholder{color:var(--mut)}
.crow{display:flex;align-items:center;gap:6px;margin-top:4px}
.crow .sp{flex:1}
.crow button{height:36px;min-width:36px;padding:0;display:grid;place-items:center;border-radius:50%}
.crow button#tpick{display:inline-flex;align-items:center;gap:6px;padding:0 12px;border-radius:999px;font-size:13px;font-weight:600}
.tl.empty #tpick{display:none}
#mic.on{background:var(--no);border-color:var(--no);color:#fff;animation:pulse 1.2s infinite}
[dir=rtl] #send svg{transform:scaleX(-1)}
.menu{position:absolute;bottom:calc(100% + 8px);inset-inline-start:0;min-width:200px;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:6px;box-shadow:0 18px 40px -18px rgba(0,0,0,.4);z-index:6;animation:rise .25s var(--ease) backwards}
.menu button{display:flex;align-items:center;gap:10px;width:100%;border:0;background:transparent;border-radius:10px;padding:10px 12px;font-size:14px;text-align:start}
.menu button:hover{background:var(--soft)}
.picker{order:2;margin-top:14px;animation:up .4s .15s var(--ease) backwards}
.tl:not(.empty) .picker{order:0;margin:0 0 10px;animation:up .3s var(--ease) backwards}
.tl:not(.empty):not(.pick) .picker{display:none}
.cats{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
.tl:not(.empty) .cats{justify-content:flex-start}
.cat{font-size:13px;font-weight:600;padding:7px 14px}
.plist{margin-top:10px;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:6px;display:grid;grid-template-columns:1fr 1fr;gap:2px;animation:up .3s var(--ease) backwards}
.row{display:flex;align-items:center;gap:12px;border:0;background:transparent;border-radius:12px;padding:9px 10px;text-align:start;font-size:14px;font-weight:600;animation:fade .35s backwards;animation-delay:calc(var(--i,0) * 25ms)}
.row:hover{background:var(--soft)}
.ri{width:34px;height:34px;flex:none;border-radius:10px;background:var(--soft);border:1px solid var(--line);display:grid;place-items:center;transition:transform .3s var(--spring),background-color .2s}
.row:hover .ri{background:var(--card)}
.rn{flex:1;min-width:0;line-height:1.3}
.rq{color:var(--mut);display:grid}
.rq svg{width:14px;height:14px}
.rq.s{display:none}
.nosrc .rq.s{display:grid}
#feed{max-width:760px;margin:0 auto;display:flex;flex-direction:column;gap:18px;padding-bottom:10px}
#feed:empty{display:none}
.msg{white-space:pre-wrap;word-wrap:break-word;line-height:1.7;font-size:15px;animation:up .35s var(--ease) backwards}
.msg.me{align-self:flex-end;max-width:85%;background:var(--soft);border:1px solid var(--line);border-radius:18px;padding:10px 14px;font-weight:600;font-size:14px;line-height:1.5}
.msg.spin{color:var(--mut);font-size:14px}
.msg img{max-width:100%;border-radius:12px;display:block;margin-bottom:8px}
.msg .kbd{margin-top:12px}
.msg .opt{font-size:14px;background:var(--card)}
a.file{display:inline-flex;gap:6px;padding:8px 14px;border:1px solid var(--line);border-radius:999px;color:inherit;text-decoration:none;font-weight:600;margin-bottom:6px;transition:border-color .2s}
a.file:hover{border-color:var(--mut)}
.dots{display:inline-flex;gap:4px;margin-inline-end:10px;vertical-align:middle}
.dots i{width:6px;height:6px;border-radius:50%;background:var(--mut);animation:dot 1s infinite ease-in-out}
.dots i:nth-child(2){animation-delay:.15s}.dots i:nth-child(3){animation-delay:.3s}
@keyframes dot{0%,80%,100%{transform:scale(.6);opacity:.4}40%{transform:scale(1);opacity:1}}
@keyframes pulse{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--no) 45%,transparent)}100%{box-shadow:0 0 0 12px transparent}}
@media(hover:hover){.row:hover .ri{transform:scale(1.08) rotate(-4deg)}}
@media(max-width:700px){
  .tbody{padding:12px 12px 6px}
  .hero h1{font-size:24px}
  .tl-dock{padding:0 10px 10px}
  .comp{border-radius:22px;padding:10px 10px 8px}
  #say{font-size:16px}
  .plist{grid-template-columns:1fr}
}
`;

export const TOOLS_HTML = String.raw`
<div class="tl empty nosrc" id="tl">
  <div class="tbody" id="tbody">
    <div class="hero"><div class="lg" id="hlogo"></div><h1 id="thero"></h1><p class="mut" id="tsub"></p></div>
    <div id="feed"></div>
  </div>
  <div class="tl-dock">
    <div class="comp">
      <div class="menu" id="menu" hidden>
        <button id="mUp"></button>
        <button id="mPst"></button>
      </div>
      <div class="atts" id="atts" hidden></div>
      <textarea id="txt" dir="auto" hidden></textarea>
      <textarea id="say" rows="1" dir="auto" enterkeyhint="send"></textarea>
      <div class="crow">
        <button id="plus"></button>
        <button id="tpick"></button>
        <span class="sp"></span>
        <button id="mic" aria-label="mic"></button>
        <button id="send" class="solid"></button>
      </div>
    </div>
    <div class="picker">
      <div class="cats" id="cats"></div>
      <div class="plist" id="plist" hidden></div>
    </div>
  </div>
  <input type="file" id="fi" hidden accept=".pdf,.docx,.pptx,.xlsx,.txt,.md,.csv,image/*,audio/*,video/*">
</div>
`;

export const TOOLS_JS = String.raw`
/* ===== أدوات AI: كل أوامر البوت داخل الموقع ===== */
var TI={
 sum:'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h6',
 book:'M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z',
 lang:'M5 8h8M9 5v3M7 8c0 3 3 6 6 7M11 8c0 3-3 6-6 7M14 20l4-9 4 9M15.5 17h5',
 list:'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
 table:'M3 5h18v14H3zM3 10h18M3 15h18M9 5v14',
 map:'M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4',
 sos:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M5.6 5.6l3.2 3.2M15.2 15.2l3.2 3.2M18.4 5.6l-3.2 3.2M8.8 15.2l-3.2 3.2',
 chat:'M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.5A8 8 0 1 1 21 12',
 help:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01',
 target:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 11.5v1',
 check:'M9 4h6v3H9zM7 6H5v14h14V6h-2M9 14l2 2 4-4',
 layers:'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5',
 hosp:'M4 21V6l8-3 8 3v15M9 21v-5h6v5M12 8v4M10 10h4',
 scale:'M12 4v16M6 20h12M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z',
 user:'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M4 21a8 8 0 0 1 16 0M19 3v4M17 5h4',
 clip:'M9 4h6v3H9zM7 6H5v15h14V6h-2M9 12h6M9 16h4',
 ecg:'M3 12h4l3-8 4 16 3-8h4',
 scan:'M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M12 7v10M9 9c-1 1-1 5 0 6M15 9c1 1 1 5 0 6',
 pen:'M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4',
 head:'M4 15v-3a8 8 0 0 1 16 0v3M4 15h3v5H5a1 1 0 0 1-1-1zM20 15h-3v5h2a1 1 0 0 0 1-1z',
 wave:'M3 10v4M7 7v10M11 4v16M15 8v8M19 11v2',
 img:'M3 5h18v14H3zM8 10h.01M21 16l-5-5-8 8',
 pdf:'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M12 11v6M9.5 14.5L12 17l2.5-2.5',
 gauge:'M4 17a8 8 0 1 1 16 0M12 17l4-5',
 attach:'M21 11l-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7'
};
var TX={
 hero:{ar:'ماذا نفعل بدرسك اليوم؟',fr:'Que faire de votre cours ?',en:'What shall we do with your lesson?'},
 sub:{ar:'أضف ملفاً أو نصاً من زر +، ثم اختر أداة أو اكتب طلبك',fr:'Ajoutez un fichier ou un texte avec +, puis choisissez un outil ou écrivez',en:'Add a file or text with +, then pick a tool or just type'},
 ph:{ar:'اكتب تفاصيل أو سؤالاً، أو أمراً يبدأ بـ /',fr:'Détails, question ou commande commençant par /',en:'Add details, ask something, or type a / command'},
 askph:{ar:'اكتب سؤالك أولاً…',fr:'Écrivez d’abord votre question…',en:'Type your question first…'}
};
var GR=[
 {k:'study',n:{ar:'دراسة وتلخيص',fr:'Étude et résumés',en:'Study & summaries'}},
 {k:'practice',n:{ar:'أسئلة وتدريب',fr:'Questions et entraînement',en:'Questions & practice'}},
 {k:'sim',n:{ar:'محاكاة سريرية',fr:'Simulation clinique',en:'Clinical simulation'}},
 {k:'media',n:{ar:'صوت وملفات',fr:'Audio et fichiers',en:'Audio & files'}}
];
/* [أيقونة, الأمر, الأسماء, 1=يحتاج مصدراً 2=يحتاج نصاً, المجموعة] */
var ACTS=[
 ['sum','/explain short',{ar:'ملخص PDF',fr:'Résumé PDF',en:'Summary PDF'},1,'study'],
 ['book','/explain long',{ar:'شرح مفصل',fr:'Explication détaillée',en:'Detailed explanation'},1,'study'],
 ['lang','/cours',{ar:'شرح فر/عر',fr:'Cours FR/AR',en:'Course FR/AR'},1,'study'],
 ['list','/notes',{ar:'نقاط الدرس',fr:'Notes',en:'Notes'},1,'study'],
 ['table','/table',{ar:'جدول ملخص',fr:'Tableau',en:'Summary table'},1,'study'],
 ['map','/schema',{ar:'خريطة ذهنية',fr:'Schéma',en:'Mind map'},1,'study'],
 ['sos','/sos',{ar:'مراجعة طوارئ',fr:'Révision SOS',en:'SOS review'},1,'study'],
 ['chat','/ask',{ar:'اسأل الدرس',fr:'Question au cours',en:'Ask the lesson'},3,'study'],
 ['help','/quiz',{ar:'سؤال QCM',fr:'QCM',en:'MCQ'},1,'practice'],
 ['target','/qf',{ar:'أسئلة بتوجيهك',fr:'QCM ciblés',en:'Focused MCQ'},1,'practice'],
 ['check','/quiz_cc',{ar:'حالة + QCM',fr:'Cas + QCM',en:'Case + MCQ'},1,'practice'],
 ['layers','/session',{ar:'جلسة أسئلة',fr:'Session',en:'Session'},1,'practice'],
 ['hosp','/bigcase',{ar:'حالة ضخمة',fr:'Grand cas',en:'Big case'},1,'practice'],
 ['scale','/vs',{ar:'جدول فروق',fr:'Diagnostic différentiel',en:'Differential'},2,'practice'],
 ['user','/patient',{ar:'مريض افتراضي',fr:'Patient simulé',en:'Simulated patient'},0,'sim'],
 ['clip','/ecos',{ar:'ECOS',fr:'ECOS',en:'OSCE'},0,'sim'],
 ['ecg','/ecg',{ar:'ECG',fr:'ECG',en:'ECG'},0,'sim'],
 ['scan','/thorax',{ar:'Télé-thorax',fr:'Télé-thorax',en:'Chest X-ray case'},0,'sim'],
 ['pen','/observation',{ar:'Observation',fr:'Observation',en:'Observation'},0,'sim'],
 ['head','/transcribe',{ar:'تفريغ صوت',fr:'Transcrire',en:'Transcribe'},1,'media'],
 ['wave','/audiosum',{ar:'تلخيص صوت',fr:'Résumé audio',en:'Audio summary'},1,'media'],
 ['img','/tlt',{ar:'تفسير TLT',fr:'Lecture TLT',en:'Chest X-ray reading'},1,'media'],
 ['pdf','/pdf',{ar:'نص إلى PDF',fr:'Texte → PDF',en:'Text → PDF'},1,'media'],
 ['gauge','/quota',{ar:'حصتي',fr:'Mon quota',en:'My quota'},0,'media']
];
var SRC=null,ITEMS={},busy=0,rec=null,PEND=null,CAT='';
function icn(k){return ic(TI[k]);}
function tl(){return $('tl');}
function needLogin(){if(!guest())return false;toast(T.login);pane('acc');return true;}
function srcBody(){return SRC?(SRC.key?{key:SRC.key}:{text:SRC.text}):null;}
function grow(){var s=$('say');s.style.height='auto';s.style.height=Math.min(s.scrollHeight,160)+'px';}

function toolsLang(){
  $('thero').textContent=tr(TX.hero);$('tsub').textContent=tr(TX.sub);
  $('hlogo').innerHTML=ic(I.bolt);
  $('plus').innerHTML=ic(I.plus);$('plus').setAttribute('aria-label',T.upload);
  $('send').innerHTML=ic(I.send);$('send').setAttribute('aria-label',T.send);
  $('mic').innerHTML=ic(I.mic);
  $('tpick').innerHTML=ic(I.bolt)+'<span>'+esc(T.tools)+'</span>';
  $('mUp').innerHTML=ic(I.up)+'<span>'+esc(T.upload)+'</span>';
  $('mPst').innerHTML=ic(I.doc)+'<span>'+esc(T.paste)+'</span>';
  $('txt').placeholder=T.paste;
  drawCats();drawPick();drawAtts();
}
function drawCats(){
  var c=$('cats');c.innerHTML='';
  GR.forEach(function(g){
    btn(c,'cat'+(CAT===g.k?' on':''),esc(tr(g.n)),function(){CAT=CAT===g.k?'':g.k;drawCats();drawPick();});
  });
}
function drawPick(){
  var p=$('plist'),n=0;p.innerHTML='';p.hidden=!CAT;
  if(!CAT)return;
  ACTS.forEach(function(a){
    if(a[4]!==CAT)return;
    var q=(a[3]&2)?'<span class="rq">'+icn('pen')+'</span>':((a[3]&1)?'<span class="rq s">'+icn('attach')+'</span>':'');
    btn(p,'row','<span class="ri">'+icn(a[0])+'</span><span class="rn" dir="auto">'+esc(tr(a[2]))+'</span>'+q,function(){pick(a);}).style.setProperty('--i',n++);
  });
}
function chip(p,icon,label,fn){
  var c=el(p,'span','att','<span class="ci">'+icn(icon)+'</span><span class="cn" dir="auto">'+esc(label)+'</span>');
  btn(c,'cx',ic(I.x),fn).setAttribute('aria-label',T.clear);
}
function drawAtts(){
  var a=$('atts');a.innerHTML='';
  tl().classList.toggle('nosrc',!SRC);
  if(SRC)chip(a,SRC.key?'attach':'pen',SRC.key?SRC.name:SRC.text.slice(0,40)+(SRC.text.length>40?'…':''),clearSrc);
  if(PEND)chip(a,PEND[0],tr(PEND[2]),function(){PEND=null;drawAtts();});
  a.hidden=!a.firstChild;
  $('say').placeholder=(PEND&&(PEND[3]&2))?tr(TX.askph):tr(TX.ph);
}
function clearSrc(){SRC=null;$('txt').value='';$('txt').hidden=true;drawAtts();}
function pick(a){
  if(needLogin())return;
  var t=$('say').value.trim();
  if((a[3]&1)&&!SRC)return toast(T.noSrc);
  if((a[3]&2)&&!t){PEND=a;drawAtts();$('say').focus();return;}
  fire(a,t);
}
function fire(a,t){
  PEND=null;$('say').value='';grow();drawAtts();
  run({text:(a[1]+' '+t).trim(),src:srcBody()},tr(a[2])+(t?' — '+t:''));
}
function sendNow(){
  var v=$('say').value.trim();
  if(needLogin())return;
  if(PEND){if(!v)return toast(tr(TX.askph));return fire(PEND,v);}
  if(!v)return;
  $('say').value='';grow();
  run(v.charAt(0)==='/'?{text:v,src:srcBody()}:{text:v,replyText:lastBot()},v);
}
function lastBot(){var m=document.querySelectorAll('#feed .msg:not(.me) [dir=auto]');return m.length?m[m.length-1].textContent:'';}
function run(body,label){
  if(busy)return toast(T.running);
  busy=1;
  tl().classList.remove('empty','pick');
  if(label)el($('feed'),'div','msg me').textContent=label;
  var w=el($('feed'),'div','msg spin','<span class="dots"><i></i><i></i><i></i></span>'+esc(T.running));
  w.scrollIntoView({behavior:'smooth',block:'end'});
  post('/api/run',body).then(function(r){w.remove();apply(r.out||[]);})
  .catch(function(e){w.remove();if(e.status===401){toast(T.login);pane('acc');}else toast(T.fail);})
  .then(function(){busy=0;});
}
function apply(out){
  var first=null;
  out.forEach(function(o){
    var e=ITEMS[o.id];
    if(o.t==='toast')return toast(o.text);
    if(o.t==='del'){if(e){e.remove();delete ITEMS[o.id];}return;}
    if(o.t==='kb'){if(e)keys(e,o.kb);return;}
    if(!e){e=ITEMS[o.id]=el($('feed'),'div','msg');e.dataset.id=o.id;first=first||e;}
    if(o.t==='poll')poll(e,o);else fill(e,o);
  });
  if(first)first.scrollIntoView({behavior:'smooth',block:'start'});
}
function fill(e,o){
  e.innerHTML='';
  if(o.t==='img'){var im=el(e,'img','');im.src=o.url;im.alt='';}
  if(o.t==='file'){
    var a=el(e,'a','file');a.href=o.url;a.target='_blank';a.rel='noopener';a.textContent='📄 '+(o.name||'file');
    a.onclick=function(){try{if(TW&&TW.initData){TW.openLink(location.origin+o.url);return false;}}catch(x){}};
  }
  if(o.text){var p=el(e,'div','');p.setAttribute('dir','auto');p.textContent=o.text;}
  keys(e,o.kb);
}
function keys(e,kb){
  var old=e.querySelector('.kbd');if(old)old.remove();
  if(!kb||!kb.length)return;
  var c=el(e,'div','chips kbd');
  kb.forEach(function(row){row.forEach(function(b){
    btn(c,'',esc(b.text),function(){
      var u=b.url||(b.web_app&&b.web_app.url);
      if(u){try{if(TW&&TW.initData){/^https:\/\/t\.me\//.test(u)?TW.openTelegramLink(u):TW.openLink(u);return;}}catch(x){}return window.open(u,'_blank');}
      if(b.callback_data)run({cb:b.callback_data,mid:+e.dataset.id});
    });
  });});
}
function poll(e,o){
  e.innerHTML='';
  var q=el(e,'div','');q.setAttribute('dir','auto');q.style.fontWeight='600';q.textContent=o.q;
  var done=false;
  o.opts.forEach(function(t,k){
    btn(e,'opt','<b>'+'ABCDEFGHIJ'[k]+'</b><span dir="auto">'+esc(t)+'</span>',function(){
      if(done)return;done=true;
      var opts=e.querySelectorAll('.opt');
      if(o.ok<0){opts[k].classList.add('sel');return;}
      hap(k===o.ok?'success':'error');
      opts[o.ok].classList.add('ok');if(k!==o.ok)opts[k].classList.add('no');
      e.classList.add('done');
      if(o.ex)el(e,'div','why mut').textContent='💡 '+o.ex;
      keys(e,o.kb);
    }).style.setProperty('--i',k);
  });
  keys(e,o.kb);
}
function upload(f,name){
  var fd=new FormData();fd.append('file',f,name||f.name||'file');
  toast(T.running);
  return fetch('/api/upload',{method:'POST',headers:{authorization:'Bearer '+TOK},body:fd})
    .then(function(r){return r.json().then(function(j){if(!r.ok)throw j;return j;});});
}

$('plus').onclick=function(e){e.stopPropagation();$('menu').hidden=!$('menu').hidden;};
document.addEventListener('click',function(e){if(!e.target.closest('#menu'))$('menu').hidden=true;});
$('tpick').onclick=function(){tl().classList.toggle('pick');};
$('mUp').onclick=function(){$('menu').hidden=true;if(!needLogin())$('fi').click();};
$('mPst').onclick=function(){$('menu').hidden=true;$('txt').hidden=!$('txt').hidden;if(!$('txt').hidden)$('txt').focus();};
$('fi').onchange=function(){
  var f=$('fi').files[0];$('fi').value='';if(!f)return;
  upload(f).then(function(j){SRC={key:j.key,name:j.name};$('txt').hidden=true;$('txt').value='';drawAtts();toast('✓ '+j.name);})
  .catch(function(e){toast((e&&e.msg)||T.fail);});
};
$('txt').oninput=function(){var v=$('txt').value.trim();SRC=v?{text:v}:null;drawAtts();};
$('say').oninput=grow;
$('say').onkeydown=function(e){if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();sendNow();}};
$('send').onclick=sendNow;
$('mic').onclick=function(){
  if(needLogin())return;
  if(rec){rec.stop();return;}
  if(!navigator.mediaDevices||!window.MediaRecorder)return toast('🎤 ✗');
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(st){
    var parts=[];rec=new MediaRecorder(st);
    rec.ondataavailable=function(e){if(e.data&&e.data.size)parts.push(e.data);};
    rec.onstop=function(){
      st.getTracks().forEach(function(t){t.stop();});rec=null;$('mic').classList.remove('on');
      var type=(parts[0]&&parts[0].type)||'audio/webm',ext=/mp4|aac/.test(type)?'m4a':/ogg/.test(type)?'ogg':'webm';
      upload(new Blob(parts,{type:type}),'voice.'+ext).then(function(j){run({audio:j.key,replyText:lastBot()},'🎤');}).catch(function(){toast(T.fail);});
    };
    rec.start();$('mic').classList.add('on');
  }).catch(function(){toast('🎤 ✗');});
};
`;