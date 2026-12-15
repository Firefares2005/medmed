/* session-page.js : تبويبة الجلسات (بنك الأسئلة + ECOS + الاختبار). site-page.js يستورده ويدمجه. */

export const SESSION_CSS = String.raw`
/* اختيار نوع الجلسة: بنك الأسئلة | الامتحان التطبيقي (ECOS) */
.grid.modes{grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}
.card.mode{min-height:112px;align-items:center;padding:18px}
.card.mode svg{width:28px;height:28px}
.card.mode b{font-size:18px;margin-bottom:4px}
/* الحالة السريرية داخل الحل */
.box.case{margin-bottom:10px}
.case summary{cursor:pointer;font-weight:700;font-size:15px}
.case p{font-size:15px;font-weight:400;line-height:1.7}
.case img{display:block;margin:10px auto 0;max-width:100%;width:auto;height:auto;max-height:28vh;object-fit:contain;cursor:zoom-in;border-radius:12px}
.case img.big{max-height:none;cursor:zoom-out}
#quiz{position:fixed;inset:0;z-index:20;background:var(--bg);display:flex;flex-direction:column;animation:qin .35s var(--ease) backwards}
#quiz.out{animation:qout .22s ease-in forwards}
#quiz header{justify-content:flex-start}
#qt{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bump{animation:bump .4s var(--spring)}
#pr{height:3px;flex:none;background:var(--line)}
#pr i{display:block;height:100%;width:0;background:var(--ink);transition:width .5s var(--ease)}
#qb{flex:1;overflow-y:auto;overflow-x:hidden;padding:14px 16px}
.col{max-width:860px;margin:0 auto}
.box{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px}
.box .chips{font-size:12px;font-weight:600;border-bottom:1px solid var(--line);padding-bottom:10px}
.box p{font-size:16px;font-weight:600;white-space:pre-wrap;margin:12px 0 0}
.box img{max-width:100%;border-radius:12px;margin-top:10px;animation:fade .5s backwards}
.opt{display:flex;align-items:center;gap:12px;width:100%;text-align:start;border-radius:14px;padding:11px 14px;margin-top:10px;border-width:2px;font-size:15px}
.opt b{flex:none;width:28px;height:28px;display:grid;place-items:center;border-radius:50%;background:var(--soft);font-size:13px;transition:background-color .2s,color .2s,transform .3s var(--spring)}
.opt.sel{border-color:var(--ink)}
.opt.sel b{background:var(--ink);color:var(--bg);transform:scale(1.1)}
.opt.lock{opacity:.45}
.opt.ok{border-color:var(--ok);color:var(--ok);background:color-mix(in srgb,var(--ok) 9%,var(--card))}
.opt.no{border-color:var(--no);color:var(--no);background:color-mix(in srgb,var(--no) 9%,var(--card))}
.opt.ok b{background:var(--ok);color:var(--bg)}
.opt.no b{background:var(--no);color:var(--bg)}
.opt.solid{justify-content:center;font-weight:700}
.opt.jg{justify-content:center;font-weight:700}
.done .opt:not(.ok):not(.no){opacity:.55}
.in .box{animation:slide .4s var(--ease) backwards}
.in .opt{animation:slide .45s var(--ease) backwards;animation-delay:calc(var(--i,0) * 50ms + 60ms)}
.fx .opt.ok{animation:pop .45s var(--spring)}
.fx .opt.no{animation:shake .45s}
.fx .why{animation:up .5s .15s var(--ease) backwards}
.why{margin-top:10px;white-space:pre-wrap;font-size:14px}
.box.dup{margin-top:10px;font-size:13px;padding:10px 14px}
.box.dup.has{border-color:var(--no)}
.box.dup ul{margin:6px 0 0;padding-inline-start:18px}
.box.dup li{margin:2px 0}
.end{text-align:center;animation:rise .5s var(--ease) backwards}
.ring{position:relative;width:150px;height:150px;margin:12px auto}
.ring svg{width:150px;height:150px;transform:rotate(-90deg);stroke-width:9}
.ring circle:first-child{stroke:var(--line)}
.ring circle:last-child{stroke-dasharray:326.73;stroke-dashoffset:326.73;transition:stroke-dashoffset 1.1s var(--ease)}
.ring b{position:absolute;inset:0;display:grid;place-items:center;font-size:34px}
.end .chips{justify-content:center;border:0;margin-top:10px;font-size:14px}
footer{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 14px;padding-bottom:calc(8px + env(safe-area-inset-bottom));border-top:1px solid var(--line)}
#grid{font-size:13px}
#pal{display:flex;gap:6px;flex-wrap:wrap;max-height:30vh;overflow:auto;padding:10px 14px;border-top:1px solid var(--line);animation:up .3s var(--ease) backwards}
#pal button{font-size:12px;padding:4px 10px}
#pal button.ok{border-color:var(--ok);color:var(--ok)}
#pal button.no{border-color:var(--no);color:var(--no)}
#pal button.on{background:var(--ink);border-color:var(--ink);color:var(--bg)}
.fall{position:fixed;z-index:30;top:-14px;width:8px;height:14px;border-radius:2px;pointer-events:none;animation:fall 2s ease-in forwards}
@media(hover:hover){
  .opt:not(.solid):hover{border-color:var(--mut);transform:translateY(-2px)}
  .opt.ok:hover{border-color:var(--ok)!important}.opt.no:hover{border-color:var(--no)!important}
}
@media(max-width:700px){
  .grid.modes{grid-template-columns:1fr}
  #qb{padding:10px 12px}
  .box{padding:14px}
  .box p{font-size:15px}
  .case img{max-height:24vh}
  .case img.big{max-height:none}
  .opt{padding:10px 12px;font-size:14px}
}

/* ===== دروس ودرايفات: شريط علوي مضغوط وتصميم أحادي اللون ===== */
.res-top{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 8px}
.res-back{display:inline-flex;align-items:center;gap:4px;padding:5px 10px;border-radius:9px;font-size:12px;font-weight:700}
.res-top h1{margin:0;font-size:17px;letter-spacing:-.2px;margin-inline-end:auto}
.res-add{display:inline-flex;align-items:center;gap:5px;padding:6px 12px;border-radius:9px;font-weight:700;font-size:12px}
.res-add svg{width:14px;height:14px}

/* تبويبات النوع: مدمجة في نفس الصف العلوي */
.res-tabs{display:inline-flex;gap:2px;padding:2px;background:var(--soft);border:1px solid var(--line);border-radius:10px}
.res-tab{border:0;background:transparent;color:var(--mut);padding:4px 9px;border-radius:7px;font-weight:600;font-size:12px;display:inline-flex;align-items:center;justify-content:center;gap:4px;cursor:pointer;white-space:nowrap;transition:background .16s,color .16s}
.res-tab.on{background:var(--card);color:var(--ink);box-shadow:0 0 0 1px var(--line)}
.res-tab em{font-style:normal;font-size:10.5px;min-width:17px;padding:0 5px;border-radius:99px;background:var(--line);color:var(--mut);text-align:center}
.res-tab.on em{background:var(--ink);color:var(--bg)}

/* البحث والفلاتر: صف واحد مضغوط */
.res-bar{display:flex;align-items:center;gap:5px;flex-wrap:wrap;margin-bottom:10px}
.res-srch{position:relative;display:flex;align-items:center;flex:1 1 170px;min-width:150px}
.res-srch svg{position:absolute;inset-inline-start:9px;width:13px;height:13px;color:var(--mut);pointer-events:none}
.res-srch input{width:100%;height:32px;padding:0 10px;padding-inline-start:28px;border-radius:8px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:inherit;font-size:12px;transition:border-color .16s}
.res-srch input:focus,.res-flts select:focus{outline:0;border-color:var(--ink)}
.res-flts{display:flex;align-items:center;gap:5px;flex-wrap:wrap;flex:3 1 380px}
.res-flts select{flex:1 1 110px;min-width:95px;height:32px;padding:0 7px;border-radius:8px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:inherit;font-size:11.5px;text-overflow:ellipsis;transition:border-color .16s}
.res-clr{height:32px;display:inline-flex;align-items:center;gap:4px;font-size:11.5px;padding:0 10px;border-radius:8px}
.res-clr svg{width:12px;height:12px}
@media(max-width:700px){
  .res-top{gap:6px;margin-bottom:6px}
  .res-top h1{font-size:15.5px}
  .res-tabs{order:3;width:100%}
  .res-tab{flex:1}
  .res-flts{flex:1 1 100%}
  .res-flts select{flex:1 1 calc(50% - 4px)}
}

/* شبكة البطاقات: مضغوطة */
.res-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(228px,1fr));gap:10px}
.res-card{position:relative;display:flex;flex-direction:column;background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:hidden;transition:border-color .18s,box-shadow .18s;animation:up .3s var(--ease) backwards}
.res-card:hover{border-color:var(--ink);box-shadow:0 6px 18px rgba(0,0,0,.06)}
.res-cov{position:relative;width:100%;aspect-ratio:2/1;max-height:112px;background:var(--soft);overflow:hidden;border-bottom:1px solid var(--line)}
.res-cov img{width:100%;height:100%;object-fit:cover;display:block}
.res-cov .res-badges{position:absolute;top:7px;inset-inline-start:7px;inset-inline-end:7px;justify-content:space-between}
.res-cov .res-pill{backdrop-filter:blur(8px);background:color-mix(in srgb,var(--card) 88%,transparent)}
.res-cov .res-pill.solid{background:var(--ink)}
.res-body{display:flex;flex-direction:column;gap:7px;padding:11px;flex:1;min-width:0}
.res-ch{display:flex;align-items:center;justify-content:space-between;gap:8px}
.res-ico{width:30px;height:30px;flex:none;border-radius:9px;display:grid;place-items:center;background:var(--soft);color:var(--ink);border:1px solid var(--line)}
.res-ico svg{width:15px;height:15px}
.res-badges{display:flex;align-items:center;gap:5px;flex-wrap:wrap;justify-content:flex-end}
.res-pill{font-size:10.5px;font-weight:700;padding:2px 8px;border-radius:99px;background:var(--soft);color:var(--ink);border:1px solid var(--line);line-height:1.5}
.res-pill.solid{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.res-ttl{font-size:14px;font-weight:800;line-height:1.4;margin:0;color:var(--ink);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.res-desc{font-size:12px;color:var(--mut);margin:0;line-height:1.5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.res-meta{display:flex;flex-wrap:wrap;gap:4px}
.res-meta span{font-size:10.5px;padding:2px 7px;border-radius:6px;background:var(--soft);color:var(--mut);font-weight:600;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.res-prof{display:flex;align-items:center;gap:6px;font-size:11.5px;font-weight:600;color:var(--ink);min-width:0}
.res-prof svg{width:13px;height:13px;color:var(--mut);flex:none}
.res-prof span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.res-ft{margin-top:auto;display:flex;align-items:center;gap:6px;padding-top:4px}
.res-open,a.res-open:link,a.res-open:visited{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:7px 12px;border-radius:9px;font-size:12.5px;font-weight:700;text-decoration:none;min-height:34px;background:var(--ink);color:var(--bg);border:1px solid var(--ink);transition:opacity .16s}
.res-open:hover{opacity:.88;color:var(--bg)}
.res-open svg{width:14px;height:14px;stroke:currentColor}
.res-adm{display:inline-flex;gap:4px}
.res-ib{width:34px;height:34px;padding:0;display:grid;place-items:center;border-radius:9px}
.res-ib svg{width:14px;height:14px}
.res-ib.del:hover{background:var(--ink);border-color:var(--ink);color:var(--bg)}

/* نافذة الإضافة والتعديل للأدمن */
.res-ov{position:fixed;inset:0;z-index:80;background:rgba(0,0,0,.45);backdrop-filter:blur(3px);display:flex;align-items:center;justify-content:center;padding:14px}
.res-ov[hidden]{display:none!important}
.res-md{width:100%;max-width:520px;max-height:90vh;overflow:auto;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:10px;box-shadow:0 20px 56px rgba(0,0,0,.22)}
.res-mh{display:flex;align-items:center;justify-content:space-between;gap:10px}
.res-mh h2{margin:0;font-size:16px}
.res-kinds{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:3px;background:var(--soft);border:1px solid var(--line);border-radius:12px}
.res-kbtn{display:flex;align-items:center;justify-content:center;gap:6px;padding:8px;border-radius:9px;font-weight:700;font-size:13px;border-color:transparent;background:transparent}
.res-kbtn svg{width:15px;height:15px}
.res-kbtn.on{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.res-f{display:flex;flex-direction:column;gap:4px}
.res-f label{font-size:12px;font-weight:700;color:var(--mut)}
.res-f input,.res-f select,.res-f textarea{width:100%;padding:8px 11px;border-radius:9px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font:inherit;font-size:13px;transition:border-color .18s}
.res-f input:focus,.res-f select:focus,.res-f textarea:focus{outline:0;border-color:var(--ink)}
.res-f textarea{min-height:56px;resize:vertical}
.res-row2{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.res-up{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:8px 10px;border:1.5px dashed var(--line);border-radius:10px;background:var(--soft)}
.res-up .mut{font-size:11.5px}
.res-covprev{position:relative;width:100%;max-height:120px;border-radius:10px;overflow:hidden;border:1px solid var(--line);background:var(--soft)}
.res-covprev img{width:100%;height:110px;object-fit:cover;display:block}
.res-covprev button{position:absolute;top:6px;inset-inline-end:6px;width:28px;height:28px;padding:0;border-radius:50%;display:grid;place-items:center;background:color-mix(in srgb,var(--card) 92%,transparent)}
.res-mf{display:flex;justify-content:flex-end;gap:8px;padding-top:8px;border-top:1px solid var(--line)}

/* الهاتف: بطاقات أفقية صغيرة على شكل قائمة */
@media(max-width:600px){
  .res-top h1{font-size:19px}
  .res-tabs{max-width:none}
  .res-flts{grid-template-columns:1fr 1fr}
  .res-grid{grid-template-columns:1fr;gap:8px}
  .res-card{border-radius:12px}
  .res-card:has(.res-cov){display:grid;grid-template-columns:86px 1fr}
  .res-card:has(.res-cov) .res-cov{aspect-ratio:auto;max-height:none;height:100%;min-height:96px;border-bottom:0;border-inline-end:1px solid var(--line)}
  .res-cov .res-badges{top:5px;inset-inline-start:5px;inset-inline-end:5px}
  .res-cov .res-pill:nth-child(n+2){display:none}
  .res-body{padding:9px 10px;gap:5px}
  .res-ttl{font-size:13.5px}
  .res-open{min-height:32px;padding:6px 10px}
  .res-ib{width:32px;height:32px}
  .res-ov{align-items:flex-end;padding:0}
  .res-md{max-width:none;max-height:92vh;border-radius:18px 18px 0 0;border-bottom:0;padding:14px 14px calc(14px + env(safe-area-inset-bottom))}
  .res-row2{grid-template-columns:1fr 1fr}
}

/* ===== الجلسات الجماعية (متكاملة مع تصميم الموقع والتبويبة الجانبية) ===== */
.gs-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:12px;margin-top:12px}
.gs-box{display:flex;flex-direction:column;gap:10px}
.gs-h{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-bottom:8px;border-bottom:1px solid var(--line)}
.gs-h b{font-size:15px}
.gs-kv{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px}
.gs-stat{background:var(--soft);border:1px solid var(--line);border-radius:12px;padding:10px 12px;text-align:center}
.gs-stat b{display:block;font-size:22px;line-height:1.2}
.gs-stat span{font-size:12px;color:var(--mut)}
.gs-users{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:8px}
.gs-u{display:flex;align-items:center;gap:8px;padding:8px 10px;border:1px solid var(--line);border-radius:12px;background:var(--bg);min-width:0}
.gs-av{flex:none;width:32px;height:32px;border-radius:50%;background:var(--soft);border:1px solid var(--line);display:grid;place-items:center;font-weight:700;font-size:13px;overflow:hidden}
.gs-av img{width:100%;height:100%;object-fit:cover;display:block}
.gs-u-info{flex:1;min-width:0}
.gs-u-name{font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gs-u-role{font-size:11px;color:var(--mut)}
.gs-dot{width:8px;height:8px;border-radius:50%;background:var(--ok);flex:none}
.gs-link{display:flex;gap:8px;align-items:center}
.gs-link input{flex:1;min-width:0;height:36px;padding:0 10px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font:600 12px monospace;direction:ltr}
.gs-lb{display:flex;flex-direction:column;gap:8px}
.gs-lb-row{display:flex;align-items:center;gap:10px;padding:10px 12px;border:1px solid var(--line);border-radius:12px;background:var(--bg)}
.gs-lb-row.me{border-color:var(--ink);border-width:2px;background:var(--soft)}
.gs-rk{width:28px;text-align:center;font-weight:800;font-size:15px;flex:none}
.gs-top{position:sticky;top:0;z-index:5;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px 14px;margin-bottom:12px;display:flex;flex-direction:column;gap:8px}
.gs-top-row{display:flex;align-items:center;justify-content:space-between;gap:10px}
.gs-tm{font-variant-numeric:tabular-nums;font-weight:800;font-size:18px}
.gs-tm.low{color:var(--no)}
.gs-bar{height:4px;background:var(--line);border-radius:99px;overflow:hidden}
.gs-bar i{display:block;height:100%;background:var(--ink);transition:width .3s}
.gs-pal{display:flex;flex-wrap:wrap;gap:6px}
.gs-pal button{min-width:34px;height:32px;padding:0 8px;font-size:12px;border-radius:8px}
.gs-pal button.a{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.gs-pal button.c{outline:2px solid var(--ink);outline-offset:1px}
.gs-rev details{border:1px solid var(--line);border-radius:12px;margin-top:8px;background:var(--bg)}
.gs-rev summary{padding:10px 12px;cursor:pointer;font-weight:600;font-size:14px}
.gs-rev .in{padding:0 12px 12px}
`;

export const SESSION_HTML = String.raw`
<div id="quiz" hidden>
  <header><button id="back" aria-label="back"></button><div id="qt"></div><button id="cok"></button><button id="cno"></button></header>
  <div id="pr"><i></i></div>
  <div id="qb"></div>
  <div id="pal" hidden></div>
  <footer><button id="prev" data-k="prev"></button><button id="grid"></button><button id="next" class="solid"></button></footer>
</div>
`;

export const SESSION_JS = String.raw`
/* ===== تبويبة الجلسات ===== */
/* القوائم: mode ← بنك الأسئلة (faculty/year/subject/lesson) أو ECOS (eco ← ecosubj ← ecocase) */
var S={step:'mode',items:null,yr:'',q:'',sj:'',wil:'',gr:'',eco:null,ey:'',es:''},ORDER=['faculty','year','subject','lesson'],ECOS=['eco','ecosubj','ecocase'],KEY={faculty:'fac',year:'dept',subject:'subj'},seq=0;
function go(step){
  var id=++seq;
  S.step=step;S.items=null;S.data=null;S.err='';S.yr='';S.wil='';S.sj='';S.q='';
  if(step==='mode'){S.eco=null;S.ey='';S.es='';S.gr='';draw();return;}
  if(step==='sim'){draw();return;}
  if(step==='res'){draw();resLoad(id);return;}
  if(GRP_STEPS.indexOf(step)>-1){grpGo(step,id);return;}
  if(RZ_STEPS.indexOf(step)>-1){rzGo(step,id);return;}
  if(step==='eco'){
    S.ey='';S.es='';
    if(S.eco&&S.eco.length){draw();return;}
    S.eco=null;draw();ecoLoad(id);return;
  }
  if(step==='ecosubj'){S.es='';draw();return;}
  if(step==='ecocase'){draw();return;}
  draw();
  var req=step==='lesson'?{act:'overview',subj:S.subj,cc:S.cc}:{act:'items',step:step,fac:S.fac,dept:S.dept};
  post('/api/qb',req).then(function(r){if(id!==seq)return;if(step==='lesson')S.data=r;else S.items=r.items;draw();})
  .catch(function(){if(id!==seq)return;S.err=T.fail;draw();});
}
/* ===== الدولة + ريزيدانا ===== */
var RZ_STEPS=['rz','rzsubj','rzlesson'];
var CC=[{code:'DZ',name_ar:'الجزائر',name_fr:'Algérie',name_en:'Algeria'}];
S.cc='DZ';
XL.country={ar:'الدولة',fr:'Pays',en:'Country'};
XL.grp={ar:'جلسة جماعية',fr:'Session de groupe',en:'Group session'};
XL.grpD={ar:'اختر امتحاناً وشارك الرابط مع أصدقائك وتنافسوا مباشرة',fr:'Choisissez un examen et partagez le lien en direct',en:'Pick an exam, share the link, and compete live'};
var GRP_STEPS=['grp','grpyear','grpsubj','grpexam','gslobby','gsquiz','gswait','gsres'];
var GRP_MINS=[10,15,20,30,45,60,90,120];
var GRP_MAP={grp:'faculty',grpyear:'year',grpsubj:'subject',grpexam:'lesson'};
var GS={id:'',info:null,qs:[],ans:[],cur:0,endsAt:0,off:0,tick:null,poll:null,saveT:null,submitting:false,res:null};
function gsStopTimers(){
  if(GS.tick){clearInterval(GS.tick);GS.tick=null;}
  if(GS.poll){clearInterval(GS.poll);GS.poll=null;}
  if(GS.saveT){clearTimeout(GS.saveT);GS.saveT=null;}
}
function gsAv(name,photo){
  var ch=String(name||'?').trim().charAt(0).toUpperCase()||'?';
  return '<span class="gs-av">'+(photo?'<img src="'+esc(photo)+'" alt="'+esc(ch)+'" referrerpolicy="no-referrer" onerror="this.parentNode.textContent=this.alt">':esc(ch))+'</span>';
}
function gsMmss(ms){var s=Math.max(0,Math.round(ms/1000)),m=Math.floor(s/60),r=s%60;return (m<10?'0':'')+m+':'+(r<10?'0':'')+r;}
function gsMyPhoto(){return (typeof tgUser==='function'&&tgUser().photo_url)||get('uphoto')||'';}
function gsOpenId(id){
  gsStopTimers();
  GS={id:id,info:null,qs:[],ans:[],cur:0,endsAt:0,off:0,tick:null,poll:null,saveT:null,submitting:false,res:null};
  try{history.replaceState(null,'','/?gs='+encodeURIComponent(id));}catch(e){}
  if(!TOK||guest()){
    S.step='gslobby';
    post('/api/gs',{id:id,act:'preview'}).then(function(r){GS.preview=r;draw();}).catch(function(){GS.preview=null;draw();});
    return;
  }
  S.step='gslobby';draw();
  gsSyncLobby();
  GS.poll=setInterval(gsSyncLobby,2500);
}
function gsSyncLobby(){
  if(S.step!=='gslobby'||!GS.id)return;
  post('/api/gs',{id:GS.id,act:'info',photo:gsMyPhoto()}).then(function(r){
    if(S.step!=='gslobby')return;
    GS.off=r.now-Date.now();
    GS.info=r;
    if(r.status==='ended'){gsStopTimers();gsLoadResults();return;}
    if(r.status==='running'){
      gsStopTimers();
      if(r.me&&r.me.finished)gsEnterWait();else gsEnterQuiz();
      return;
    }
    draw();
  }).catch(function(e){
    if(e&&e.err==='tg_auth'){GS.preview=e.preview||null;GS.info=null;gsStopTimers();draw();}
    else if(e&&e.err){gsStopTimers();S.err=e.err;draw();}
  });
}
function gsEnterQuiz(){
  S.step='gsquiz';draw();
  post('/api/gs',{id:GS.id,act:'begin',photo:gsMyPhoto()}).then(function(r){
    if(r.state==='ended'){gsLoadResults();return;}
    if(r.state==='done'){gsEnterWait();return;}
    GS.off=r.now-Date.now();
    GS.endsAt=r.endsAt;
    GS.qs=r.questions||[];
    GS.ans=GS.qs.map(function(_,i){return Array.isArray(r.answers&&r.answers[i])?r.answers[i]:[];});
    GS.cur=0;GS.submitting=false;
    GS.isOwner=!!r.isOwner;
    draw();
    gsStopTimers();
    GS.tick=setInterval(gsTickTimer,500);
    GS.poll=setInterval(function(){
      if(S.step!=='gsquiz')return;
      post('/api/gs',{id:GS.id,act:'info',photo:gsMyPhoto()}).then(function(x){
        if(x.status==='ended'){gsStopTimers();gsLoadResults();}
      }).catch(function(){});
    },4000);
  }).catch(function(){S.err=T.fail;draw();});
}
function gsTickTimer(){
  if(S.step!=='gsquiz')return;
  var rem=GS.endsAt-(Date.now()+GS.off);
  var elTm=$('gs-tm');
  if(elTm){elTm.textContent=gsMmss(rem);elTm.classList.toggle('low',rem<60000);}
  if(rem<=0){gsStopTimers();gsFinishQuiz(true);}
}
function gsFinishQuiz(auto){
  if(GS.submitting)return;
  GS.submitting=true;
  gsStopTimers();
  post('/api/gs',{id:GS.id,act:'finish',answers:GS.ans}).then(function(r){
    if(r&&r.final)gsLoadResults();else gsEnterWait();
  }).catch(function(){GS.submitting=false;if(!auto)toast(T.fail);});
}
function gsEnterWait(){
  S.step='gswait';gsStopTimers();draw();
  var pollW=function(){
    if(S.step!=='gswait')return;
    post('/api/gs',{id:GS.id,act:'result'}).then(function(r){
      if(S.step!=='gswait')return;
      if(r.final){gsStopTimers();GS.res=r;S.step='gsres';draw();return;}
      GS.waitInfo=r;draw();
    }).catch(function(){});
  };
  pollW();
  GS.poll=setInterval(pollW,3000);
}
function gsLoadResults(){
  S.step='gsres';GS.res=null;gsStopTimers();draw();
  post('/api/gs',{id:GS.id,act:'result'}).then(function(r){
    if(!r.final){gsEnterWait();return;}
    GS.res=r;draw();
  }).catch(function(){S.err=T.fail;draw();});
}
function grpGo(step,id){
  gsStopTimers();
  if(GRP_STEPS.indexOf(step)<4){try{if(location.search.indexOf('gs=')>-1)history.replaceState(null,'','/');}catch(e){}}
  if(!TOK||guest()){draw();return;}
  if(step==='grp'){
    post('/api/gs',{act:'my_sessions'}).then(function(r){if(id!==seq)return;S.gsMine=r.sessions||[];draw();}).catch(function(){});
  }
  draw();
  var qstep=GRP_MAP[step];
  if(!qstep)return;
  var req=qstep==='lesson'?{act:'overview',subj:S.gSubj,cc:S.cc}:{act:'items',step:qstep,fac:S.gFac,dept:S.gDept};
  post('/api/qb',req).then(function(r){
    if(id!==seq)return;
    if(qstep==='lesson')S.data=r;else S.items=r.items;
    draw();
  }).catch(function(){if(id!==seq)return;S.err=T.fail;draw();});
}
function grpTgBox(par,pv){
  var box=el(par,'div','box gs-box');
  if(pv){
    box.insertAdjacentHTML('beforeend','<div class="gs-h"><b>'+esc(pv.title)+'</b><span class="chip">❓ '+pv.nq+' • ⏱ '+pv.minutes+' د</span></div>');
  }
  box.insertAdjacentHTML('beforeend','<div style="text-align:center;padding:8px 0"><b>'+esc(tr({ar:'الدخول بحساب تلجرام مطلوب',fr:'Connexion Telegram requise',en:'Telegram login required'}))+'</b><p class="mut" style="margin:6px 0 12px">'+esc(tr({ar:'لإنشاء جلسة جماعية أو الدخول إليها يلزمك تسجيل الدخول بحساب تلجرام',fr:'Connectez-vous avec Telegram pour créer ou rejoindre une session',en:'Sign in with Telegram to create or join a group session'}))+'</p><div id="gs-lg" style="display:flex;justify-content:center"></div></div>');
  var lw=$('gs-lg');
  if(TW&&TW.initData){btn(lw,'solid',esc(tr({ar:'الدخول بتلجرام',fr:'Se connecter avec Telegram',en:'Sign in with Telegram'})),tgLogin);return;}
  var s=document.createElement('script');s.src='https://telegram.org/js/telegram-widget.js?22';
  s.setAttribute('data-telegram-login',BOT);s.setAttribute('data-size','large');
  s.setAttribute('data-onauth','onTg(user)');s.setAttribute('data-request-access','write');
  lw.appendChild(s);
}
function drawGrp(){
  var h=$('home'),n=GRP_STEPS.indexOf(S.step);h.innerHTML='';
  var c=el(h,'div','chips crumbs');
  btn(c,'',esc(xt('grp'))+' ✎',function(){gsStopTimers();S.gsMine=null;go('grp');});
  if(n>=1&&n<=3&&S.gFac)btn(c,'',esc(S.gFac.name)+' ✎',function(){go('grp');});
  if(n>=2&&n<=3&&S.gDept)btn(c,'',esc(yearName(S.gDept))+' ✎',function(){go('grpyear');});
  if(n===3&&S.gSubj)btn(c,'',esc(S.gSubj.name)+' ✎',function(){go('grpsubj');});

  if(!TOK||guest()){
    h.insertAdjacentHTML('beforeend','<div class="hd"><h1>'+esc(xt('grp'))+'</h1></div>');
    grpTgBox(h,S.step==='gslobby'?GS.preview:null);
    return;
  }

  /* ===== وجهة الجلسة (Lobby) ===== */
  if(S.step==='gslobby'){
    var info=GS.info;
    h.insertAdjacentHTML('beforeend','<div class="hd"><h1>'+esc(info?info.title:xt('grp'))+'</h1><span class="chip">'+(info?esc(tr({ar:'في انتظار البدء',fr:'En attente',en:'Waiting'})):esc(T.load))+'</span></div>');
    if(S.err){el(h,'div','box','<p style="margin:0">'+esc(S.err)+'</p>');btn(h,'',xt('again'),function(){S.err='';gsOpenId(GS.id);});return;}
    if(!info){el(h,'div','box','<div class="sk"></div><div class="sk line"></div>');return;}
    var url=location.origin+'/?gs='+encodeURIComponent(GS.id);
    var grid=el(h,'div','gs-grid');

    /* مربع 1: تفاصيل الامتحان + رابط الدعوة */
    var b1=el(grid,'div','box gs-box');
    b1.innerHTML='<div class="gs-h"><b>📋 '+esc(tr({ar:'تفاصيل الامتحان والرابط',fr:'Détails & lien',en:'Exam details & link'}))+'</b><span class="chip">⏱ '+info.minutes+' د</span></div>'+
      '<div class="gs-kv">'+
        '<div class="gs-stat"><b>'+info.nq+'</b><span>'+esc(xt('qn'))+'</span></div>'+
        '<div class="gs-stat"><b>'+info.minutes+'</b><span>'+esc(tr({ar:'دقيقة',fr:'min',en:'min'}))+'</span></div>'+
        '<div class="gs-stat"><b>'+info.connectedCount+'</b><span>'+esc(tr({ar:'متصل الآن',fr:'Connectés',en:'Connected'}))+'</span></div>'+
      '</div>';
    var lrow=el(b1,'div','gs-link');
    var linp=el(lrow,'input','');linp.readOnly=true;linp.value=url;
    btn(lrow,'',esc(tr({ar:'نسخ',fr:'Copier',en:'Copy'})),function(){
      linp.select();try{navigator.clipboard.writeText(url);}catch(e){document.execCommand('copy');}
      toast(tr({ar:'تم نسخ الرابط ✓',fr:'Lien copié ✓',en:'Link copied ✓'}));
    });
    btn(b1,'',esc(tr({ar:'مشاركة في تلجرام',fr:'Partager sur Telegram',en:'Share on Telegram'})),function(){
      var su='https://t.me/share/url?url='+encodeURIComponent(url)+'&text='+encodeURIComponent('انضم معي في جلسة امتحان: '+info.title);
      if(TW&&TW.initData&&TW.openTelegramLink)TW.openTelegramLink(su);else window.open(su,'_blank');
    });

    /* مربع 2: المتصلون بالجلسة مع صورهم الشخصية */
    var b2=el(grid,'div','box gs-box');
    b2.innerHTML='<div class="gs-h"><b>👥 '+esc(tr({ar:'المتصلون بالجلسة',fr:'Participants connectés',en:'Connected participants'}))+'</b><span class="badge">'+info.connectedCount+'</span></div>';
    var ulist=el(b2,'div','gs-users');
    (info.players||[]).forEach(function(p){
      ulist.insertAdjacentHTML('beforeend',
        '<div class="gs-u">'+gsAv(p.name,p.photo)+
        '<div class="gs-u-info"><div class="gs-u-name">'+esc(p.name)+'</div>'+
        '<div class="gs-u-role">'+(p.isOwner?esc(tr({ar:'👑 صاحب الجلسة',fr:'👑 Hôte',en:'👑 Host'})):esc(tr({ar:'مشارك',fr:'Participant',en:'Player'})))+'</div></div>'+
        '<span class="gs-dot"></span></div>');
    });

    /* مربع 3: تحكم صاحب الجلسة أو حالة الانتظار */
    var b3=el(h,'div','box gs-box');b3.style.marginTop='12px';
    if(info.isOwner){
      b3.innerHTML='<div class="gs-h"><b>⚙️ '+esc(tr({ar:'إعدادات صاحب الجلسة',fr:'Contrôles de l’hôte',en:'Host controls'}))+'</b></div>';
      var dbar=el(b3,'div','tools');
      dbar.insertAdjacentHTML('beforeend','<span class="mut">'+esc(tr({ar:'وقت الجلسة:',fr:'Durée:',en:'Duration:'}))+'</span>');
      GRP_MINS.forEach(function(m){
        btn(dbar,info.minutes===m?'on':'',m+' د',function(){
          post('/api/gs',{id:GS.id,act:'set_time',minutes:m}).then(function(res){if(res.ok){info.minutes=m;draw();}});
        });
      });
      var stBtn=btn(b3,'solid',esc(tr({ar:'🚀 ابدأ الجلسة للجميع',fr:'🚀 Démarrer pour tous',en:'🚀 Start session for everyone'})),function(){
        stBtn.disabled=true;
        post('/api/gs',{id:GS.id,act:'start'}).then(function(){gsStopTimers();gsEnterQuiz();}).catch(function(){stBtn.disabled=false;toast(T.fail);});
      });
    }else{
      b3.innerHTML='<div style="display:flex;align-items:center;gap:12px">'+gsAv(info.ownerName,info.ownerPhoto)+
        '<div><b>'+esc(tr({ar:'في انتظار صاحب الجلسة ليضغط «ابدأ»...',fr:'En attente du démarrage par l’hôte...',en:'Waiting for host to start...'}))+'</b>'+
        '<div class="mut">'+esc(info.ownerName)+' • '+esc(tr({ar:'سيبدأ الامتحان تلقائياً للجميع',fr:'L’examen démarrera automatiquement',en:'Exam will start automatically'}))+'</div></div></div>';
    }
    return;
  }

  /* ===== حل الامتحان داخل الموقع مع بقاء التبويبة الجانبية ===== */
  if(S.step==='gsquiz'){
    if(!GS.qs.length){el(h,'div','box','<div class="sk"></div><div class="sk line"></div>');return;}
    var q=GS.qs[GS.cur],sel=GS.ans[GS.cur]||[],L='ABCDEFGHIJ';
    var top=el(h,'div','gs-top');
    top.innerHTML='<div class="gs-top-row"><b>'+esc((GS.info&&GS.info.title)||'')+'</b><span id="gs-tm" class="gs-tm">'+gsMmss(GS.endsAt-(Date.now()+GS.off))+'</span></div>'+
      '<div class="gs-top-row"><span class="mut">'+esc(tr({ar:'سؤال',fr:'Question',en:'Question'}))+' '+(GS.cur+1)+' / '+GS.qs.length+(q.sub?' • '+esc(q.sub):'')+'</span><span class="mut">'+GS.ans.filter(function(a){return a&&a.length;}).length+' / '+GS.qs.length+' '+esc(tr({ar:'مُجاب',fr:'répondu',en:'answered'}))+'</span></div>'+
      '<div class="gs-bar"><i style="width:'+(((GS.cur+1)/GS.qs.length)*100)+'%"></i></div>';
    var qbox=el(h,'div','box');
    qbox.innerHTML=(q.m?'<div class="chips"><span class="chip">'+esc(tr({ar:'متعدد الاختيارات',fr:'Choix multiple',en:'Multiple choice'}))+'</span></div>':'')+
      '<p>'+esc(q.q)+'</p>'+(q.img?'<img src="'+esc(q.img)+'" alt="">':'');
    (q.o||[]).forEach(function(op,i){
      var on=sel.indexOf(i)>-1;
      btn(qbox,'opt'+(on?' sel':''),'<b>'+L[i]+'</b><span>'+esc(op)+'</span>',function(){
        var a=GS.ans[GS.cur]||[];
        if(q.m){var idx=a.indexOf(i);if(idx>-1)a.splice(idx,1);else a.push(i);}
        else a=[i];
        GS.ans[GS.cur]=a;
        draw();
        clearTimeout(GS.saveT);
        GS.saveT=setTimeout(function(){post('/api/gs',{id:GS.id,act:'save',answers:GS.ans}).catch(function(){});},700);
      });
    });
    var nav=el(h,'div','tools');nav.style.marginTop='12px';
    var pb=btn(nav,'',esc(T.prev),function(){if(GS.cur>0){GS.cur--;draw();}});if(GS.cur===0)pb.disabled=true;
    var nb=btn(nav,'solid',esc(GS.cur<GS.qs.length-1?T.next:tr({ar:'إنهاء وتسليم',fr:'Terminer',en:'Finish'})),function(){
      if(GS.cur<GS.qs.length-1){GS.cur++;draw();}else gsFinishQuiz(false);
    });
    btn(nav,'',esc(tr({ar:'تسليم إجاباتي',fr:'Soumettre',en:'Submit'})),function(){gsFinishQuiz(false);});
    if(GS.isOwner){
      btn(nav,'',esc(tr({ar:'🏁 إنهاء الجلسة للجميع',fr:'🏁 Terminer pour tous',en:'🏁 End for everyone'})),function(){
        post('/api/gs',{id:GS.id,act:'end'}).then(function(){gsStopTimers();gsLoadResults();});
      });
    }
    var pbox=el(h,'div','box');pbox.style.marginTop='12px';
    var pal=el(pbox,'div','gs-pal');
    GS.qs.forEach(function(_,i){
      var a=GS.ans[i]&&GS.ans[i].length;
      btn(pal,(a?'a ':'')+(i===GS.cur?'c':''),String(i+1),function(){GS.cur=i;draw();});
    });
    return;
  }

  /* ===== انتظار انتهاء الوقت أو باقي المشاركين ===== */
  if(S.step==='gswait'){
    var w=GS.waitInfo||{done:0,total:0};
    h.insertAdjacentHTML('beforeend','<div class="hd"><h1>'+esc(tr({ar:'تم تسليم إجاباتك',fr:'Réponses envoyées',en:'Answers submitted'}))+'</h1></div>');
    var wb=el(h,'div','box gs-box');
    wb.innerHTML='<div class="gs-kv"><div class="gs-stat"><b>'+(w.done||0)+' / '+(w.total||0)+'</b><span>'+esc(tr({ar:'أنهوا الحل',fr:'Terminé',en:'Finished'}))+'</span></div>'+
      (w.endsAt?'<div class="gs-stat"><b>'+gsMmss(w.endsAt-(Date.now()+GS.off))+'</b><span>'+esc(tr({ar:'الوقت المتبقي',fr:'Temps restant',en:'Time left'}))+'</span></div>':'')+'</div>'+
      '<p class="mut" style="margin:0;text-align:center">'+esc(tr({ar:'تظهر لوحة الترتيب تلقائياً في داشبورد الجميع عند انتهاء الجلسة',fr:'Le classement apparaîtra automatiquement à la fin',en:'Leaderboard will appear automatically when the session ends'}))+'</p>';
    if(w.isOwner){
      btn(wb,'solid',esc(tr({ar:'🏁 إنهاء الجلسة الآن وإظهار الترتيب',fr:'🏁 Terminer et afficher le classement',en:'🏁 End session & show ranking'})),function(){
        post('/api/gs',{id:GS.id,act:'end'}).then(function(){gsStopTimers();gsLoadResults();});
      });
    }
    return;
  }

  /* ===== داشبورد الترتيب والنتائج النهائية ===== */
  if(S.step==='gsres'){
    var r=GS.res;
    h.insertAdjacentHTML('beforeend','<div class="hd"><h1>🏆 '+esc(r?r.title:tr({ar:'النتائج النهائية',fr:'Résultats',en:'Results'}))+'</h1></div>');
    if(!r){el(h,'div','box','<div class="sk"></div><div class="sk line"></div>');return;}
    var medals=['🥇','🥈','🥉'];
    var sumGrid=el(h,'div','gs-grid');
    var sb1=el(sumGrid,'div','box gs-box');
    sb1.innerHTML='<div class="gs-h"><b>🎯 '+esc(tr({ar:'نتيجتك',fr:'Votre résultat',en:'Your result'}))+'</b><span class="badge">'+(r.myRank?(medals[r.myRank-1]||('#'+r.myRank)):'—')+'</span></div>'+
      '<div class="gs-kv">'+
        '<div class="gs-stat"><b>'+(r.my?r.my.score:'0')+' / '+r.nq+'</b><span>'+esc(tr({ar:'الدرجة',fr:'Score',en:'Score'}))+'</span></div>'+
        '<div class="gs-stat"><b>'+(r.my?gsMmss(r.my.ms):'—')+'</b><span>'+esc(tr({ar:'الوقت',fr:'Temps',en:'Time'}))+'</span></div>'+
        '<div class="gs-stat"><b>'+r.total+'</b><span>'+esc(tr({ar:'المشاركون',fr:'Participants',en:'Players'}))+'</span></div>'+
      '</div>';

    var sb2=el(sumGrid,'div','box gs-box');
    sb2.innerHTML='<div class="gs-h"><b>🏆 '+esc(tr({ar:'ترتيب المشاركين',fr:'Classement',en:'Leaderboard'}))+'</b><span class="chip">'+r.total+'</span></div>';
    var lb=el(sb2,'div','gs-lb');
    (r.board||[]).forEach(function(x,i){
      lb.insertAdjacentHTML('beforeend',
        '<div class="gs-lb-row'+(x.me?' me':'')+'">'+
          '<div class="gs-rk">'+(medals[i]||(i+1))+'</div>'+
          gsAv(x.name,x.photo)+
          '<div style="flex:1;min-width:0"><div class="gs-u-name">'+esc(x.name)+(x.me?' <span class="mut">('+esc(tr({ar:'أنت',fr:'Vous',en:'You'}))+')</span>':'')+'</div></div>'+
          '<b>'+x.score+'/'+r.nq+'</b>'+
          '<span class="mut" style="font-variant-numeric:tabular-nums">'+gsMmss(x.ms)+'</span>'+
        '</div>');
    });

    if(r.review&&r.review.length){
      var rbox=el(h,'div','box gs-rev');rbox.style.marginTop='12px';
      rbox.innerHTML='<div class="gs-h"><b>📖 '+esc(tr({ar:'مراجعة إجاباتك',fr:'Révision',en:'Answer review'}))+'</b></div>';
      var L2='ABCDEFGHIJ';
      r.review.forEach(function(q,i){
        var ok=q.mine.length===q.a.length&&q.mine.every(function(v,k){return v===q.a[k];});
        var det=el(rbox,'details','');
        var inner='<summary>'+(ok?'✅ ':'❌ ')+(i+1)+'. '+esc(q.q)+'</summary><div class="in">';
        if(q.img)inner+='<img src="'+esc(q.img)+'" style="max-width:100%;border-radius:10px;margin-bottom:8px">';
        (q.o||[]).forEach(function(op,oi){
          var isA=q.a.indexOf(oi)>-1,isM=q.mine.indexOf(oi)>-1;
          inner+='<div class="opt '+(isA?'ok':(isM?'no':''))+'" style="cursor:default"><b>'+L2[oi]+'</b><span>'+esc(op)+'</span></div>';
        });
        if(q.ex)inner+='<div class="why">'+esc(q.ex)+'</div>';
        det.innerHTML=inner+'</div>';
      });
    }
    return;
  }

  /* ===== إنشاء جلسة جديدة + سجل جلساتي ===== */
  var titles=[T.faculty,T.year,T.subject,tr({ar:'اختر الامتحان (السنة والمدة)',fr:'Choisir l’examen (année et durée)',en:'Select exam (year & duration)'})];
  h.insertAdjacentHTML('beforeend','<div class="hd"><h1>'+esc(titles[n])+'</h1><b class="mut" dir="ltr">'+(n+1)+' / 4</b></div>');
  if(n===0)ccBar(h);
  if(n===0&&S.gsMine&&S.gsMine.length){
    var mbox=el(h,'div','box gs-box');mbox.style.marginBottom='14px';
    mbox.innerHTML='<div class="gs-h"><b>🏆 '+esc(tr({ar:'جلساتي الجماعية والترتيب',fr:'Mes sessions & classements',en:'My group sessions & rankings'}))+'</b><span class="badge">'+S.gsMine.length+'</span></div>';
    var mgrid=el(mbox,'div','grid');
    S.gsMine.slice(0,6).forEach(function(gs){
      var stLbl=gs.status==='waiting'?tr({ar:'في الانتظار',fr:'En attente',en:'Waiting'}):(gs.status==='running'?tr({ar:'جارية الآن',fr:'En cours',en:'Running'}):tr({ar:'انتهت',fr:'Terminée',en:'Ended'}));
      var rankLbl=gs.status==='ended'&&gs.myRank?(' • #'+gs.myRank+' ('+gs.myScore+'/'+gs.nq+')'):'';
      btn(mgrid,'card','<div><b dir="auto">'+esc(gs.title)+'</b><span class="mut">'+esc(stLbl)+' • 👥 '+gs.total+esc(rankLbl)+'</span></div><span class="badge">'+(gs.status==='ended'?'🏆':'↩')+'</span>',function(){gsOpenId(gs.id);});
    });
  }
  if(S.err){h.insertAdjacentHTML('beforeend','<p>'+esc(S.err)+'</p>');btn(h,'',xt('again'),function(){go(S.step);});return;}
  var g=document.createElement('div'),filter;g.className='grid';
  if(!(n===3?S.data:S.items)){for(var k=0;k<8;k++)el(g,'div','sk');h.appendChild(g);return;}
  if(n<3){
    if(n===2)filter=search(h,g);
    h.appendChild(g);
    S.items.forEach(function(it){
      card(g,n===1?yearName(it.val):it.label,null,'',function(){
        if(n===0){S.gFac=it.val;go('grpyear');}
        else if(n===1){S.gDept=it.val;go('grpsubj');}
        else{S.gSubj=it.val;S.gMin=30;go('grpexam');}
      });
    });
    if(filter)filter();
    return;
  }
  var years={},wils={};
  S.data.rows.forEach(function(r){if(r.year)years[r.year]=1;var w=wilOf(r);if(w)wils[w]=1;});
  var yList=Object.keys(years).sort().reverse();
  if(!S.yr&&yList.length)S.yr=yList[0];
  var bar=el(h,'div','tools');
  bar.insertAdjacentHTML('beforeend','<span class="mut">'+esc(T.years)+':</span>');
  [''].concat(yList).forEach(function(y){btn(bar,S.yr===y?'on':'',y?esc(y):'∗',function(){S.yr=y;draw();});});
  var wk=Object.keys(wils).sort(function(a,b){return a.localeCompare(b,'ar');});
  if(wk.length>0){
    var fw=el(h,'div','tools');
    fw.insertAdjacentHTML('beforeend','<span class="mut">'+esc(xt('state'))+':</span>');
    [''].concat(wk).forEach(function(w){btn(fw,S.wil===w?'on':'',w?esc(w):'∗',function(){S.wil=w;draw();});});
  }
  var dbar=el(h,'div','tools');
  dbar.insertAdjacentHTML('beforeend','<span class="mut">'+esc(tr({ar:'مدة الجلسة:',fr:'Durée:',en:'Duration:'}))+'</span>');
  GRP_MINS.forEach(function(m){btn(dbar,(S.gMin||30)===m?'on':'',m+' د',function(){S.gMin=m;draw();});});
  var rows=S.data.rows.filter(function(r){return (!S.yr||String(r.year)===S.yr)&&(!S.wil||wilOf(r)===S.wil);});
  var cbox=el(h,'div','box gs-box');
  var exTitle=[S.gSubj.name,S.yr||tr({ar:'كل السنوات',fr:'Toutes années',en:'All years'}),S.wil].filter(Boolean).join(' • ');
  cbox.innerHTML='<div class="gs-h"><b>'+esc(exTitle)+'</b><span class="chip">❓ '+Math.min(rows.length,150)+' '+esc(xt('qn'))+'</span></div>'+
    '<div class="mut">⏱ '+(S.gMin||30)+' '+esc(tr({ar:'دقيقة',fr:'min',en:'min'}))+(rows.length>150?' • '+esc(tr({ar:'الحد الأقصى 150 سؤالاً للجلسة',fr:'max 150 questions',en:'max 150 questions'})):'')+'</div>';
  var mkBtn=btn(cbox,'solid',esc(tr({ar:'🔗 إنشاء الجلسة والدخول إليها',fr:'🔗 Créer et entrer dans la session',en:'🔗 Create & enter session'})),function(){
    if(!rows.length){toast(T.empty);return;}
    mkBtn.disabled=true;
    var qids=rows.slice(0,150).map(function(r){return r.id;});
    post('/api/gs',{act:'create',qids:qids,title:exTitle,subject:S.gSubj.name,exam_year:S.yr||'',wilaya:S.wil||'',minutes:S.gMin||30,photo:gsMyPhoto()})
    .then(function(r){
      if(r.err){mkBtn.disabled=false;toast(T.fail);return;}
      S.gsMine=null;gsOpenId(r.id);
    }).catch(function(){mkBtn.disabled=false;toast(T.fail);});
  });
  if(!rows.length)mkBtn.disabled=true;
}
XL.rz={ar:'ريزيدانا',fr:'Résidanat',en:'Residency'};
XL.rzD={ar:'أسئلة مسابقة الريزيدانا حسب المادة والدرس',fr:'QCM du résidanat par module et cours',en:'Residency MCQs by subject and lesson'};
sb('countries?select=code,name_ar,name_fr,name_en&order=sort_order.asc').then(function(r){
  if(r.length)CC=r;
  if(S.step==='faculty'||S.step==='eco'||S.step==='rz')draw();
}).catch(function(){});
function inCc(r){return (r.country_code||'DZ')===S.cc;}
function ccBar(par){
  var f=el(par,'div','tools');
  f.insertAdjacentHTML('beforeend','<span class="mut">'+esc(xt('country'))+':</span>');
  CC.forEach(function(c){btn(f,S.cc===c.code?'on':'',esc(c['name_'+lang]||c.name_ar),function(){S.cc=c.code;draw();});});
}
function rzAll(path,out){
  out=out||[];
  return sb(path+'&limit=1000&offset='+out.length).then(function(r){
    out=out.concat(r);
    return r.length<1000?out:rzAll(path,out);
  });
}
function rzGo(step,id){
  draw();
  var req;
  if(step==='rz')req=sb('faculties?select=id,name_ar,name_fr&order=sort_order.asc');
  else if(step==='rzsubj')req=sb('residency_subjects?select=id,name&faculty_id=eq.'+S.rzFac.id+'&order=sort_order.asc,name.asc');
  else req=Promise.all([
    sb('residency_lessons?select=id,name&subject_id=eq.'+S.rzSubj.id+'&order=sort_order.asc,name.asc'),
    rzAll('residency_questions?select=*&subject_id=eq.'+S.rzSubj.id+'&country_code=eq.'+S.cc+'&order=question_order.asc.nullslast,id.asc')
  ]);
  req.then(function(r){
    if(id!==seq)return;
    if(step==='rzlesson')S.data={lessons:r[0],rows:r[1]};else S.items=r;
    draw();
  }).catch(function(){if(id!==seq)return;S.err=T.fail;draw();});
}
function rzStart(rows,name){
  rows.forEach(function(q){
    var opts=Array.isArray(q.options)?q.options:[],ans=q.answer_indices||[];
    cache[q.id]={text:q.question_text,img:q.image_url,opts:opts,ans:ans,multi:ans.length>1||q.max_selections>1,ex:q.explanation||'',open:!opts.length,sol:''};
  });
  start(rows,name,S.rzSubj.name);
}
function drawRz(){
  var h=$('home'),n=RZ_STEPS.indexOf(S.step);h.innerHTML='';
  var fname=function(f){return lang==='ar'?f.name_ar:f.name_fr;};
  var c=el(h,'div','chips crumbs');
  btn(c,'',esc(xt('rz'))+' ✎',function(){go('mode');});
  if(n>0)btn(c,'',esc(fname(S.rzFac))+' ✎',function(){go('rz');});
  if(n>1)btn(c,'',esc(S.rzSubj.name)+' ✎',function(){go('rzsubj');});
  h.insertAdjacentHTML('beforeend','<div class="hd"><h1>'+[T.faculty,T.subject,T.lesson][n]+'</h1><b class="mut" dir="ltr">'+(n+1)+' / 3</b></div>');
  if(n===0)ccBar(h);
  if(S.err){h.insertAdjacentHTML('beforeend','<p>'+esc(S.err)+'</p>');btn(h,'',xt('again'),function(){go(S.step);});return;}
  var g=document.createElement('div');g.className='grid';
  if(!(n===2?S.data:S.items)){
    for(var k=0;k<8;k++)el(g,'div','sk');
    h.appendChild(g);return;
  }
  if(n<2){
    h.appendChild(g);
    S.items.forEach(function(it){
      card(g,n===0?fname(it):it.name,null,'',function(){
        if(n===0){S.rzFac=it;go('rzsubj');}else{S.rzSubj=it;go('rzlesson');}
      });
    });
    if(!S.items.length)el(g,'p','mut none',esc(T.empty));
    return;
  }
  var filter=search(h,g),years={},wils={};h.appendChild(g);
  S.data.rows.forEach(function(r){if(r.year)years[r.year]=1;var w=wilOf(r);if(w)wils[w]=1;});
  fchips(filter.bar,T.years,Object.keys(years).sort().reverse(),'yr',false,null,true);
  fchips(filter.bar,xt('state'),Object.keys(wils).sort(function(a,b){return a.localeCompare(b,'ar');}),'wil',true,null,true);
  var rows=S.data.rows.filter(function(r){return (!S.yr||String(r.year)===S.yr)&&(!S.wil||wilOf(r)===S.wil);});
  card(g,T.all,rows.length,'all',function(){rzStart(rows,T.all);});
  S.data.lessons.forEach(function(l){
    var x=rows.filter(function(r){return r.lesson_id===l.id;});
    card(g,l.name,x.length,'',function(){rzStart(x,l.name);});
  });
  filter();
}
function yearName(d){var i=['first','second','third','fourth','fifth','sixth'].indexOf(d.dept);return lang==='ar'?d.name:(lang==='fr'?'Année ':'Year ')+(i+1);}
function wilOf(r){return String(r.state||'').replace(/^ولاية\s+/,'').trim();}
function drawMode(){
  var h=$('home');h.innerHTML='';
  h.insertAdjacentHTML('beforeend','<div class="hd"><h1>'+esc(xt('mode'))+'</h1></div><div class="mut sub">'+esc(xt('modeSub'))+'</div>');
  var g=el(h,'div','grid modes');
  var modes=[
    ['qbank',xt('qbankD'),I.doc,'faculty'],
    ['res',rt('resD'),'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>','res'],
    ['ecos',xt('ecosD'),I.steth,'eco'],
    ['sim',xt('simD'),I.steth,'sim'],
    ['rz',xt('rzD'),I.cup,'rz'],
    ['grp',xt('grpD'),'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>','grp']
  ];
  modes.forEach(function(m,k){
    var lbl=m[0]==='res'?rt('res'):xt(m[0]);
    var b=btn(g,'card mode','<div><b dir="auto">'+esc(lbl)+'</b><span class="mut">'+esc(m[1])+'</span></div>'+ic(m[2]),function(){hap('tap');go(m[3]);});
    b.style.setProperty('--i',k);
  });
}
function ecoLoad(id){
  sb('ecos?select=id,country_code,state,grade,year,subject,chapter,title,eco_text,eco_order,image_urls,eco_questions(count)&order=year.desc,subject.asc,eco_order.asc')
  .then(function(r){if(id!==seq)return;S.eco=r;draw();})
  .catch(function(){if(id!==seq)return;S.err=T.fail;S.eco=[];draw();});
}
function eyOf(e){return String(e.year||'—');}
function esOf(e){return String(e.subject||'—');}
function grOf(e){return String(e.grade||'').trim();}
function gradeName(g){
  var n=parseInt(g,10);if(!n)return g;
  var ar=['الأولى','الثانية','الثالثة','الرابعة','الخامسة','السادسة','السابعة'];
  if(lang==='ar')return ar[n-1]||String(n);
  if(lang==='fr')return n+(n===1?'ère':'ème')+' année';
  return 'Year '+n;
}
function gradesOf(){
  var m={};S.eco.filter(inCc).forEach(function(e){var g=grOf(e);if(g)m[g]=1;});
  return Object.keys(m).sort(function(a,b){return a-b;});
}
function ecoList(){return S.eco.filter(function(e){return inCc(e)&&(!S.gr||grOf(e)===S.gr);});}
function gradeBar(par,full){fchips(par,xt('grade'),gradesOf(),'gr',full,gradeName,true);}
/* ECOS خطوة بخطوة: سنة الامتحان ← المادة ← الحالة */
function drawEco(){
  var h=$('home'),n=ECOS.indexOf(S.step);h.innerHTML='';
  var c=el(h,'div','chips crumbs');
  btn(c,'',esc(xt('ecos'))+' ✎',function(){go('mode');});
  if(n>0)btn(c,'',esc(S.ey)+' ✎',function(){go('eco');});
  if(n>1)btn(c,'',esc(S.es)+' ✎',function(){go('ecosubj');});
  var ttl=[xt('ecoYear'),T.subject,xt('ecoCase')][n];
  h.insertAdjacentHTML('beforeend','<div class="hd"><h1>'+esc(ttl)+'</h1><b class="mut" dir="ltr">'+(n+1)+' / 3</b></div>');
  if(S.err){h.insertAdjacentHTML('beforeend','<p>'+esc(S.err)+'</p>');btn(h,'',xt('again'),function(){S.eco=null;go('eco');});return;}
  var g=document.createElement('div');g.className='grid';
  if(!S.eco){for(var k=0;k<8;k++)el(g,'div','sk');h.appendChild(g);return;}
  if(!S.eco.length){h.insertAdjacentHTML('beforeend','<p class="mut none">'+esc(xt('noEco'))+'</p>');return;}
  var u=xt('cases'),m={},filter,list=ecoList();
  if(n===0){
    ccBar(h);
    gradeBar(el(h,'div','tools'),true);
    h.appendChild(g);
    list.forEach(function(e){var y=eyOf(e);m[y]=(m[y]||0)+1;});
    Object.keys(m).sort().reverse().forEach(function(y){card(g,y,m[y],'',function(){S.ey=y;go('ecosubj');},u);});
    if(!list.length)el(g,'p','mut none',esc(T.none));
    return;
  }
  if(n===1){
    filter=search(h,g);gradeBar(filter.bar,true);h.appendChild(g);
    list.forEach(function(e){if(eyOf(e)===S.ey){var s=esOf(e);m[s]=(m[s]||0)+1;}});
    Object.keys(m).sort(function(a,b){return a.localeCompare(b);}).forEach(function(s){card(g,s,m[s],'',function(){S.es=s;go('ecocase');},u);});
    filter();
    return;
  }
  filter=search(h,g);gradeBar(filter.bar,true);h.appendChild(g);
  var base=list.filter(function(e){return eyOf(e)===S.ey&&esOf(e)===S.es;}),wls={};
  base.forEach(function(e){var w=wilOf(e);if(w)wls[w]=1;});
  fchips(filter.bar,xt('state'),Object.keys(wls).sort(function(a,b){return a.localeCompare(b,'ar');}),'wil',true,null,true);
  var rows=base.filter(function(e){return !S.wil||wilOf(e)===S.wil;});
  rows.forEach(function(e,k){
    var q=(e.eco_questions&&e.eco_questions[0]&&e.eco_questions[0].count)||0;
    var name=e.title||('ECOS '+(e.eco_order||k+1));
    var meta=[e.chapter,wilOf(e)].filter(Boolean).join(' · ');
    var b=btn(g,'card'+(q?'':' zero'),'<div><b dir="auto">'+esc(name)+'</b>'+(meta?'<span class="mut" dir="auto">'+esc(meta)+'</span>':'')+'</div><span class="badge" title="'+esc(xt('qn'))+'">'+q+'</span>',function(){hap('tap');ecoStart(e);});
    b.dataset.s=norm([name,e.chapter,wilOf(e)].join(' '));
    b.style.setProperty('--i',Math.min(k,14));
  });
  if(!rows.length)h.insertAdjacentHTML('beforeend','<p class="mut none">'+esc(T.none)+'</p>');
  filter();
}
function ecoStart(e){
  sb('eco_questions?select=*&eco_id=eq.'+e.id+'&order=question_order.asc')
  .then(function(qs){
    if(!qs.length)return toast(T.empty);
    var rows=qs.map(function(q){
      var opts=Array.isArray(q.options)?q.options:[];
      cache[q.id]={text:q.question_text,img:q.image_url,opts:opts,ans:q.answer_indices||[],multi:(q.max_selections||1)>1,ex:q.explanation||'',open:!opts.length,sol:q.answer_text||''};
      return {id:q.id,year:e.year,state:e.state};
    });
    start(rows,e.title||e.subject||'ECOS',e.subject||'',e);
  })
  .catch(function(){toast(T.fail);});
}
/* ===== إحصائية الأسئلة المكررة داخل المادة ===== */
var DS={};
function dsNorm(s){return norm(s).replace(/[^\p{L}\p{N}]+/gu,' ').trim();}
function dsLoad(){
  var key=S.cc+':'+S.subj.id;
  if(DS[key])return DS[key];
  var parts=['subject.eq."'+String(S.subj.name).replace(/[,()"'*\\%]/g,' ')+'"'];
  if(S.data.lessons.length)parts.push('lesson_id.in.('+S.data.lessons.map(function(l){return l.id;}).join(',')+')');
  var path='all_questions?select=id,question_text&country_code=eq.'+S.cc+'&or='+encodeURIComponent('('+parts.join(',')+')')+'&order=id.asc';
  return DS[key]=rzAll(path).then(function(rows){
    var m={};
    rows.forEach(function(r){
      var k=dsNorm(r.question_text);
      if(k.length<12)return;
      m[k]=(m[k]||0)+1;
    });
    var extra=0;
    Object.keys(m).forEach(function(k){if(m[k]>1)extra+=m[k]-1;});
    return {extra:extra,total:rows.length};
  }).catch(function(){delete DS[key];return null;});
}
function dupStat(box){
  box.textContent=tr({ar:'جاري حساب الأسئلة المكررة…',fr:'Calcul des doublons…',en:'Counting duplicates…'});
  dsLoad().then(function(r){
    if(!box.isConnected)return;
    if(!r){box.textContent='';return;}
    if(!r.extra){
      box.textContent='✓ '+tr({ar:'لا توجد أسئلة مكررة في هذه المادة',fr:'Aucun doublon dans ce module',en:'No duplicate questions in this subject'});
      return;
    }
    box.innerHTML='⚠️ <b>'+r.extra+'</b> '+esc(tr({ar:'سؤال مكرر في هذه المادة (من أصل',fr:'question(s) en double dans ce module (sur',en:'duplicate question(s) in this subject (out of'}))+' '+r.total+')';
  });
}
function draw(){
  if(S.step==='mode')return drawMode();
  if(S.step==='sim')return drawSim();
  if(S.step==='res')return drawRes();
  if(GRP_STEPS.indexOf(S.step)>-1)return drawGrp();
  if(RZ_STEPS.indexOf(S.step)>-1)return drawRz();
  if(ECOS.indexOf(S.step)>-1)return drawEco();
  var h=$('home'),n=ORDER.indexOf(S.step);h.innerHTML='';
  var c=el(h,'div','chips crumbs');
  btn(c,'',esc(xt('qbank'))+' ✎',function(){go('mode');});
  ORDER.slice(0,n).forEach(function(s){var v=S[KEY[s]];btn(c,'',esc(s==='year'?yearName(v):v.name)+' ✎',function(){go(s);});});
  h.insertAdjacentHTML('beforeend','<div class="hd"><h1>'+T[S.step]+'</h1><b class="mut" dir="ltr">'+(n+1)+' / 4</b></div>');
  if(S.step==='lesson')h.insertAdjacentHTML('beforeend','<div class="mut sub">'+T.sub+'</div>');
  if(n===0)ccBar(h);
  if(S.err){h.insertAdjacentHTML('beforeend','<p>'+S.err+'</p>');btn(h,'',T['new'],function(){ready=boot();ready.then(function(){go('mode');},function(){toast(T.fail);});});return;}
  var g=document.createElement('div'),filter;g.className='grid';
  if(!(S.step==='lesson'?S.data:S.items)){
    for(var k=0;k<8;k++)el(g,'div','sk');
    h.appendChild(g);return;
  }
  if(S.step!=='lesson'){
    if(S.step==='subject')filter=search(h,g);
    h.appendChild(g);
    S.items.forEach(function(it){card(g,S.step==='year'?yearName(it.val):it.label,null,'',function(){S[KEY[S.step]]=it.val;go(ORDER[n+1]);});});
    if(filter)filter();
    return;
  }
  var years={},wils={};
  filter=search(h,g);h.appendChild(g);
  var dsBox=el(filter.bar,'div','mut');
  dsBox.style.cssText='flex-basis:100%;font-size:13px;order:-1';
  dupStat(dsBox);
  S.data.rows.forEach(function(r){if(r.year)years[r.year]=1;var w=wilOf(r);if(w)wils[w]=1;});
  var f=el(filter.bar,'div','yrs');
  f.insertAdjacentHTML('beforeend','<span class="mut">'+T.years+':</span>');
  [''].concat(Object.keys(years).sort().reverse()).forEach(function(y){btn(f,S.yr===y?'on':'',y?esc(y):'∗',function(){S.yr=y;draw();});});
  var wk=Object.keys(wils).sort(function(a,b){return a.localeCompare(b,'ar');});
  if(wk.length>0){
    var fw=el(filter.bar,'div','yrs');
    fw.style.cssText='margin-inline-start:0;flex-basis:100%';
    fw.insertAdjacentHTML('beforeend','<span class="mut">'+tr({ar:'الولاية',fr:'Wilaya',en:'State'})+':</span>');
    [''].concat(wk).forEach(function(w){btn(fw,S.wil===w?'on':'',w?esc(w):'∗',function(){S.wil=w;draw();});});
  }
  var rows=S.data.rows.filter(function(r){return (!S.yr||String(r.year)===S.yr)&&(!S.wil||wilOf(r)===S.wil);});
  card(g,T.all,rows.length,'all',function(){start(rows,T.all);});
  S.data.lessons.forEach(function(l){var x=rows.filter(function(r){return r.lesson_id===l.id;});card(g,l.name,x.length,'',function(){start(x,l.name);});});
  filter();
}

/* ===== الاختبار ===== */
var Z,cache={},closeT;
function backBtn(on){try{if(TW&&TW.initData)TW.BackButton[on?'show':'hide']();}catch(e){}}
function start(rows,name,sub,eco){
  if(!rows.length)return toast(T.empty);
  clearTimeout(closeT);
  Z={rows:rows,name:name,sub:sub===undefined?((S.subj&&S.subj.name)||''):sub,eco:eco||null,i:0,a:{},streak:0};
  $('quiz').classList.remove('out');$('quiz').hidden=false;$('pal').hidden=true;backBtn(true);show(0);
}
function closeQuiz(){
  $('quiz').classList.add('out');backBtn(false);
  closeT=setTimeout(function(){$('quiz').hidden=true;$('quiz').classList.remove('out');},220);
}
function show(i){
  if(i<0||i>=Z.rows.length)return;
  var z=Z,d=(z.end||i<z.i)?-1:1,r=z.rows[i];z.end=false;z.i=i;nav();$('qb').scrollTop=0;
  if(cache[r.id])return paint(cache[r.id],d);
  $('qb').innerHTML='<div class="col" aria-label="'+T.load+'"><div class="sk"></div><div class="sk line"></div><div class="sk line"></div><div class="sk line"></div></div>';
  function current(){return z===Z&&!z.end&&z.i===i;}
  post('/api/qb',{act:'q',id:r.id}).then(function(x){cache[r.id]=x.q;if(current())paint(x.q,d);})
  .catch(function(e){if(!current())return;$('qb').innerHTML='<p class="col">'+(e.err==='quota'?T.quota:T.fail)+'</p>';if(e.err!=='quota')btn($('qb').firstChild,'',T.redo,function(){show(i);});});
}
function forward(){if(Z.end)return;if(Z.i===Z.rows.length-1)result();else show(Z.i+1);}
function backward(){show(Z.end?Z.i:Z.i-1);}
function score(){var s={ok:0,no:0};Z.rows.forEach(function(r){var a=Z.a[r.id];if(a&&a.done){if(a.ok)s.ok++;else s.no++;}});return s;}
function bump(e,t){if(e.textContent===t)return;e.textContent=t;e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump');}
function nav(){
  var n=Z.rows.length,s=score(),dots='';
  bump($('cok'),'✓ '+s.ok);bump($('cno'),'✗ '+s.no);
  $('qt').innerHTML='<b dir="auto">'+esc(Z.name)+'</b> <span class="mut">'+esc(Z.sub)+'</span>';
  $('pr').firstChild.style.width=(Z.end?100:(Z.i+1)/n*100)+'%';
  $('prev').disabled=!Z.i&&!Z.end;
  $('next').disabled=!!Z.end;
  $('next').textContent=Z.i===n-1?T.finish:T.next;
  if(n<=12)for(var k=0;k<n;k++)dots+=k===Z.i?' ●':' ·';
  $('grid').textContent='▦ '+(Z.i+1)+' / '+n+dots;
  var p=$('pal');p.innerHTML='';
  Z.rows.forEach(function(r,k){var a=Z.a[r.id],done=a&&a.done;btn(p,(done?(a.ok?'ok':'no'):'')+(k===Z.i?' on':''),(k+1)+(done?(a.ok?' ✓':' ✗'):''),function(){p.hidden=true;show(k);});});
}

/* ===== كشف تكرار السؤال في كل قاعدة البيانات ===== */
var DUPX={
  chk:{ar:'جاري البحث عن تكرار…',fr:'Recherche de doublons…',en:'Checking duplicates…'},
  none:{ar:'لا يوجد تكرار لهذا السؤال',fr:'Aucun doublon',en:'No duplicates found'},
  yes:{ar:'سؤال مكرر في',fr:'Question en double dans',en:'Duplicate question in'},
  pl:{ar:'موضع',fr:'endroit(s)',en:'place(s)'}
};
var DUPL={
  qb:{ar:'بنك الأسئلة',fr:'Banque',en:'Question bank'},
  rz:{ar:'ريزيدانا',fr:'Résidanat',en:'Residency'},
  eco:{ar:'ECOS',fr:'ECOS',en:'ECOS'}
};
var dupC={};
function dupTbl(){return S.step==='rzlesson'?'rz':(ECOS.indexOf(S.step)>-1?'eco':'qb');}
function dupWords(s){return norm(s).replace(/[^\p{L}\p{N}]+/gu,' ').trim();}
function dupSame(a,b){
  if(a===b)return true;
  var A=a.split(' '),B=b.split(' '),m={},seen={},inter=0;
  A.forEach(function(w){m[w]=1;});
  B.forEach(function(w){if(m[w]&&!seen[w]){inter++;seen[w]=1;}});
  var uni=Object.keys(m).length+B.filter(function(w){return !m[w];}).length;
  return uni>0&&inter/uni>=0.9;
}
function dupSnip(t){
  var best='';
  String(t||'').split(/[%,()*"'\\_\n\r]/).forEach(function(p){
    p=p.trim();if(p.length>best.length)best=p;
  });
  return best.slice(0,60).trim();
}
function dupFind(q,r){
  var t=dupTbl(),k=t+':'+r.id;
  if(dupC[k])return dupC[k];
  var snip=dupSnip(q.text);
  if(snip.length<12)return dupC[k]=Promise.resolve([]);
  var me=dupWords(q.text),enc=encodeURIComponent('*'+snip+'*');
  var jobs=[
    sb('all_questions?select=id,question_text,subject,chapter,year,state&question_text=ilike.'+enc+'&limit=50'),
    sb('residency_questions?select=id,question_text,year,state&question_text=ilike.'+enc+'&limit=50'),
    sb('eco_questions?select=id,question_text&question_text=ilike.'+enc+'&limit=50')
  ].map(function(p,i){
    var tt=['qb','rz','eco'][i];
    return p.then(function(rows){return rows.map(function(x){x._t=tt;return x;});}).catch(function(){return [];});
  });
  return dupC[k]=Promise.all(jobs).then(function(a){
    return [].concat.apply([],a).filter(function(x){
      return !(x._t===t&&String(x.id)===String(r.id))&&dupSame(me,dupWords(x.question_text));
    });
  });
}
function dupMount(col,q,r){
  var anchor=col.querySelector('.box:not(.case)');
  if(!anchor)return;
  var d=document.createElement('div'),id=r.id;
  d.className='box dup';
  d.innerHTML='<span class="mut">'+esc(tr(DUPX.chk))+'</span>';
  anchor.parentNode.insertBefore(d,anchor.nextSibling);
  dupFind(q,r).then(function(list){
    if(!d.isConnected||!Z||!Z.rows[Z.i]||Z.rows[Z.i].id!==id)return;
    window.QDUP={id:id,list:list};
    try{window.dispatchEvent(new CustomEvent('qdup',{detail:{id:id,list:list}}));}catch(e){}
    if(!list.length){d.innerHTML='<span class="mut">✓ '+esc(tr(DUPX.none))+'</span>';return;}
    d.classList.add('has');
    d.innerHTML='⚠️ <b>'+esc(tr(DUPX.yes))+' '+list.length+' '+esc(tr(DUPX.pl))+'</b><ul>'+list.map(function(x){
      var meta=[x.subject,x.chapter,x.year,wilOf(x)].filter(Boolean).join(' · ');
      return '<li dir="auto"><b>'+esc(tr(DUPL[x._t]))+'</b>'+(meta?' — '+esc(meta):'')+'</li>';
    }).join('')+'</ul>';
  });
}

function paint(q,d,fx){
  var r=Z.rows[Z.i],a=Z.a[r.id]||(Z.a[r.id]={sel:[]}),box=$('qb');
  var lim=q.multi?q.ans.length:0;
  var kind=q.multi?T.multi+(lim?' — '+tr({ar:'اختر ',fr:'choisir ',en:'choose '})+lim:''):T.single;
  var tags=[T.question+' '+(Z.i+1)+' / '+Z.rows.length,r.year,r.state,q.open?'':kind].filter(Boolean);
  var cs='';
  if(Z.eco){
    var op=Z.caseOpen!==undefined?Z.caseOpen:Z.i===0;
    cs='<details class="box case"'+(op?' open':'')+'><summary>🩺 '+esc(xt('case'))+(Z.eco.title?' — '+esc(Z.eco.title):'')+'</summary><p dir="auto">'+esc(Z.eco.eco_text)+'</p>'+(Z.eco.image_urls||[]).map(function(u){return '<img src="'+esc(u)+'" alt="">';}).join('')+'</details>';
  }
  box.innerHTML='<div class="col'+(d?' in':'')+(fx?' fx':'')+(a.done?' done':'')+'">'+cs+'<div class="box"><div class="chips">'+tags.map(function(t){return '<span class="badge">'+esc(t)+'</span>';}).join('')+'</div><p dir="auto">'+esc(q.text)+'</p>'+(q.img?'<img src="'+esc(q.img)+'" alt="">':'')+'</div></div>';
  var col=box.firstChild;
  var dt=col.querySelector('details.case');
  if(dt){
    dt.querySelector('summary').onclick=function(){Z.caseOpen=!dt.open;};
    Array.prototype.forEach.call(dt.querySelectorAll('img'),function(im){im.onclick=function(){im.classList.toggle('big');};});
  }
  if(d)col.style.setProperty('--x',(d*(rtl()?-40:40))+'px');
  function grade(ok){
    a.done=true;a.ok=ok;
    Z.streak=ok?Z.streak+1:0;hap(ok?'success':'error');
    if(Z.streak>=3)toast('🔥 '+Z.streak);
    nav();paint(q,0,true);
    var why=box.querySelector('.why');if(why)why.scrollIntoView({behavior:'smooth',block:'nearest'});
  }
  function check(){grade(q.ans.length===a.sel.length&&a.sel.every(function(x){return q.ans.indexOf(x)>-1;}));}
  q.opts.forEach(function(o,k){
    var on=a.sel.indexOf(k)>-1,cls='opt';
    if(a.done)cls+=q.ans.indexOf(k)>-1?' ok':on?' no':'';
    else if(on)cls+=' sel';
    else if(lim>1&&a.sel.length>=lim)cls+=' lock';
    btn(col,cls,'<b>'+'ABCDEFGHIJ'[k]+'</b><span dir="auto">'+esc(o)+'</span>',function(){
      if(a.done)return;
      if(!q.multi){a.sel=[k];if(q.ans.length)return check();}
      else if(on)a.sel.splice(a.sel.indexOf(k),1);
      else if(lim===1)a.sel=[k];
      else if(lim&&a.sel.length>=lim){
        hap('warning');
        return toast(tr({ar:'الحد الأقصى: '+lim+'. ألغِ اختياراً أولاً',fr:'Maximum : '+lim+'. Décochez d’abord un choix',en:'Maximum: '+lim+'. Unselect one first'}));
      }
      else a.sel.push(k);
      hap('tap');paint(q);
    }).style.setProperty('--i',k);
  });
  if(q.multi&&!a.done&&lim){
    var vb=btn(col,'solid opt',T.check+' <span dir="ltr">'+a.sel.length+' / '+lim+'</span>',function(){if(a.sel.length===lim)check();});
    vb.disabled=a.sel.length!==lim;
    vb.style.setProperty('--i',q.opts.length);
  }
  /* سؤال مفتوح (بدون خيارات): اكشف الإجابة ثم قيّم نفسك */
  if(q.open){
    if(!a.rev&&!a.done){
      btn(col,'solid opt',xt('reveal'),function(){a.rev=true;hap('tap');paint(q);}).style.setProperty('--i',0);
    }else{
      col.insertAdjacentHTML('beforeend','<div class="box why" dir="auto">✅ <b>'+esc(xt('solution'))+'</b>\n'+esc(q.sol||'—')+'</div>');
      if(!a.done){
        btn(col,'opt jg','✓ '+esc(xt('iRight')),function(){grade(true);}).style.setProperty('--i',0);
        btn(col,'opt jg','✗ '+esc(xt('iWrong')),function(){grade(false);}).style.setProperty('--i',1);
      }
    }
  }
  if(a.done&&q.ex)col.insertAdjacentHTML('beforeend','<div class="box why" dir="auto">💡 '+esc(q.ex)+'</div>');
}
function result(quiet){
  var z=Z,s=score(),n=z.rows.length,pct=Math.round(s.ok/n*100),box=$('qb');
  z.end=true;nav();$('pal').hidden=true;box.scrollTop=0;
  box.innerHTML='<div class="col"><div class="box end"><h1>'+T.score+'</h1><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52"/><circle cx="60" cy="60" r="52"/></svg><b dir="ltr">0%</b></div><div class="mut">✓ '+s.ok+' &nbsp; ✗ '+s.no+' &nbsp; — '+(n-s.ok-s.no)+'</div><div class="chips"></div></div></div>';
  var arc=box.querySelectorAll('circle')[1],num=box.querySelector('.ring b'),acts=box.querySelector('.end .chips'),t0=null;
  var wrong=z.rows.filter(function(r){var a=z.a[r.id];return a&&a.done&&!a.ok;});
  if(wrong.length)btn(acts,'solid',T.retry,function(){start(wrong,z.name,z.sub,z.eco);});
  btn(acts,'',T.redo,function(){start(z.rows,z.name,z.sub,z.eco);});
  btn(acts,'',T.close,closeQuiz);
  void box.offsetWidth;
  arc.style.strokeDashoffset=326.73*(1-pct/100);
  function count(t){if(t0===null)t0=t;var p=Math.min((t-t0)/1100,1);num.textContent=Math.round(pct*(1-Math.pow(1-p,3)))+'%';if(p<1)requestAnimationFrame(count);}
  requestAnimationFrame(count);
  if(pct>=80&&!quiet){hap('success');confetti();}
}
function confetti(){
  if(still()||get('pf_conf')==='0')return;
  for(var k=0;k<60;k++){
    var c=el(document.body,'span','fall');
    c.style.left=Math.random()*100+'vw';c.style.background=['var(--ink)','var(--ok)','var(--mut)'][k%3];c.style.animationDelay=Math.random()*.6+'s';
    setTimeout(function(x){x.remove();},2800,c);
  }
}

/* ===== أزرار الاختبار + السحب + لوحة المفاتيح ===== */
$('back').onclick=closeQuiz;
$('prev').onclick=backward;
$('next').onclick=forward;
$('grid').onclick=function(){$('pal').hidden=!$('pal').hidden;};
var tsx=0,tsy=0;
$('qb').addEventListener('touchstart',function(e){tsx=e.touches[0].clientX;tsy=e.touches[0].clientY;},{passive:true});
$('qb').addEventListener('touchend',function(e){
  var dx=e.changedTouches[0].clientX-tsx,dy=e.changedTouches[0].clientY-tsy;
  if(Math.abs(dx)<70||Math.abs(dx)<Math.abs(dy)*1.5)return;
  if((dx>0)===rtl())forward();else backward();
},{passive:true});
document.addEventListener('keydown',function(e){
  if($('quiz').hidden||$('quiz').classList.contains('out')||!$('set').hidden||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.target&&(e.target.tagName==='TEXTAREA'||e.target.tagName==='INPUT'||e.target.isContentEditable))return;
  var key=e.key.toLowerCase(),opts=$('qb').querySelectorAll('.opt:not(.solid):not(.jg)'),k=-1;
  if(key==='escape')return closeQuiz();
  if(key==='arrowright')return rtl()?backward():forward();
  if(key==='arrowleft')return rtl()?forward():backward();
  if(key==='enter'){
    if(e.target.tagName==='BUTTON')return;
    var v=$('qb').querySelector('.opt.solid');e.preventDefault();return v?v.click():forward();
  }
  if(/^[1-9]$/.test(key))k=key-1;else if(/^[a-j]$/.test(key))k=key.charCodeAt(0)-97;
  if(opts[k])opts[k].click();
});

/* ===== دروس ودرايفات (بنفس فلترة بنك الأسئلة + صور غلاف، إدارة ورفع للمالك فقط) ===== */
var RES={
  items:null,owner:false,facets:{facs:[],years:[],subjects:[],lessons:[],profs:[]},
  kind:'all',q:'',facObj:null,yearObj:null,subjObj:null,fac:'',year:'',subject:'',lesson:'',prof:'',err:'',
  qbFacs:null,qbYears:{},qbSubjs:{},qbLessons:{}
};
var RTXT={
  res:{ar:'دروس ودرايفات',fr:'Cours & Drives',en:'Lessons & Drives'},
  resD:{ar:'دروس ودرايفات بنفس فلترة بنك الأسئلة',fr:'Cours et drives filtrés comme la banque',en:'Lessons & drives filtered like the question bank'},
  all:{ar:'الكل',fr:'Tout',en:'All'},
  lesson:{ar:'دروس',fr:'Cours',en:'Lessons'},
  drive:{ar:'درايفات',fr:'Drives',en:'Drives'},
  lesson1:{ar:'درس',fr:'Cours',en:'Lesson'},
  drive1:{ar:'درايف',fr:'Drive',en:'Drive'},
  add:{ar:'إضافة درس أو درايف',fr:'Ajouter cours / drive',en:'Add lesson / drive'},
  edit:{ar:'تعديل',fr:'Modifier',en:'Edit'},
  del:{ar:'حذف',fr:'Supprimer',en:'Delete'},
  delOk:{ar:'حذف هذا العنصر نهائياً؟',fr:'Supprimer définitivement ?',en:'Delete permanently?'},
  srch:{ar:'ابحث في العنوان، الأستاذ، الموديل أو الدرس…',fr:'Rechercher titre, prof, module, cours…',en:'Search title, prof, module, lesson…'},
  fac:{ar:'الكلية / الولاية',fr:'Faculté / Wilaya',en:'Faculty / Wilaya'},
  year:{ar:'السنة',fr:'Année',en:'Year'},
  subject:{ar:'الموديل / المادة',fr:'Module / Matière',en:'Module / Subject'},
  lessonF:{ar:'الدرس',fr:'Cours',en:'Lesson'},
  prof:{ar:'الأستاذ / الكاتب',fr:'Prof / Auteur',en:'Professor / Author'},
  profL:{ar:'اسم الأستاذ',fr:'Nom du professeur',en:'Professor name'},
  profD:{ar:'اسم الكاتب / صاحب الدرايف',fr:'Auteur / Propriétaire du drive',en:'Author / Drive owner'},
  clear:{ar:'مسح الفلاتر',fr:'Réinitialiser',en:'Clear filters'},
  empty:{ar:'لا توجد عناصر مطابقة حالياً.',fr:'Aucun élément trouvé.',en:'No matching items yet.'},
  openL:{ar:'فتح / تحميل الدرس',fr:'Ouvrir / Télécharger',en:'Open / Download'},
  openD:{ar:'فتح الدرايف',fr:'Ouvrir le drive',en:'Open drive'},
  title:{ar:'العنوان',fr:'Titre',en:'Title'},
  descr:{ar:'وصف مختصر (اختياري)',fr:'Description courte (optionnel)',en:'Short description (optional)'},
  url:{ar:'الرابط (https://...)',fr:'Lien (https://...)',en:'Link (https://...)'},
  cov:{ar:'صورة الغلاف (اختياري)',fr:'Image de couverture (optionnel)',en:'Cover image (optional)'},
  covUp:{ar:'رفع صورة إلى R2',fr:'Importer une image (R2)',en:'Upload image to R2'},
  covUrl:{ar:'أو الصق رابط صورة (https://...)',fr:'Ou lien image (https://...)',en:'Or image URL (https://...)'},
  upload:{ar:'رفع ملف الدرس (R2 حتى 50MB)',fr:'Importer le fichier (R2, max 50 Mo)',en:'Upload lesson file (R2, up to 50MB)'},
  uploading:{ar:'جاري الرفع إلى R2…',fr:'Téléversement vers R2…',en:'Uploading to R2…'},
  uploaded:{ar:'تم رفع الملف ✅',fr:'Fichier importé ✅',en:'File uploaded ✅'},
  save:{ar:'حفظ',fr:'Enregistrer',en:'Save'},
  cancel:{ar:'إلغاء',fr:'Annuler',en:'Cancel'},
  needT:{ar:'أدخل العنوان',fr:'Titre requis',en:'Title required'},
  needU:{ar:'ارفع ملفاً أو أدخل رابطاً صالحاً',fr:'Importez un fichier ou saisissez un lien valide',en:'Upload a file or enter a valid link'},
  saved:{ar:'تم الحفظ ✅',fr:'Enregistré ✅',en:'Saved ✅'},
  deleted:{ar:'تم الحذف ✅',fr:'Supprimé ✅',en:'Deleted ✅'},
  back:{ar:'الجلسات',fr:'Sessions',en:'Sessions'},
  byProf:{ar:'الأستاذ: ',fr:'Prof : ',en:'Prof: '},
  byAuth:{ar:'الكاتب: ',fr:'Auteur : ',en:'By: '}
};
function rt(k){var o=RTXT[k];return o?(o[lang]||o.fr||o.en||o.ar):k;}
function rSvg(d){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>';}
var RI={
  book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  drive:'<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  ext:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6"/><path d="M10 14 21 3"/>',
  dl:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
  edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  trash:'<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  up:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
  img:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
  x:'<path d="M18 6 6 18M6 6l12 12"/>'
};
function rFmtSize(n){
  n=Number(n)||0;if(!n)return '';
  if(n<1024)return n+' B';
  if(n<1048576)return (n/1024).toFixed(0)+' KB';
  return (n/1048576).toFixed(1)+' MB';
}
function rYearLabel(d){
  if(!d)return '';
  if(typeof d==='string')return d;
  var i=['first','second','third','fourth','fifth','sixth'].indexOf(d.dept||d.id);
  if(i>=0)return lang==='ar'?['الأولى','الثانية','الثالثة','الرابعة','الخامسة','السادسة'][i]:(lang==='fr'?'Année ':'Year ')+(i+1);
  return d.name||d.dept||'';
}
function rFacName(f){
  if(!f)return '';
  return lang==='ar'?(f.name_ar||f.name_fr||f.name_en||f.name||''):(lang==='fr'?(f.name_fr||f.name_ar||f.name_en||f.name||''):(f.name_en||f.name_fr||f.name_ar||f.name||''));
}
function resQbFacs(){
  if(RES.qbFacs&&RES.qbFacs.length)return Promise.resolve(RES.qbFacs);
  return sb('faculties?select=id,name_ar,name_fr,name_en,years_count&order=sort_order.asc').then(function(r){
    RES.qbFacs=(r||[]).map(function(f){return {id:f.id,name:rFacName(f),years_count:Number(f.years_count)||6,name_ar:f.name_ar,name_fr:f.name_fr,name_en:f.name_en};});
    return RES.qbFacs;
  }).catch(function(){RES.qbFacs=[];return [];});
}
function resQbYears(fac){
  if(!fac||!fac.id)return Promise.resolve([]);
  var k=String(fac.id);
  if(RES.qbYears[k])return Promise.resolve(RES.qbYears[k]);
  var yrs=Number(fac.years_count)||6;
  var ar=['الأولى','الثانية','الثالثة','الرابعة','الخامسة','السادسة'];
  var list=['first','second','third','fourth','fifth','sixth'].slice(0,yrs).map(function(d,i){
    return {id:d,dept:d,name:lang==='ar'?ar[i]:(lang==='fr'?'Année ':'Year ')+(i+1)};
  });
  RES.qbYears[k]=list;
  return Promise.resolve(list);
}
function resQbSubjs(fac,dept){
  var dKey=dept&&(dept.dept||dept.id);
  if(!fac||!fac.id||!dKey)return Promise.resolve([]);
  var k=fac.id+':'+dKey;
  if(RES.qbSubjs[k])return Promise.resolve(RES.qbSubjs[k]);
  return sb('subjects?select=id,name&faculty_id=eq.'+encodeURIComponent(fac.id)+'&department=eq.'+encodeURIComponent(dKey)+'&order=name.asc').then(function(r){
    RES.qbSubjs[k]=r||[];return RES.qbSubjs[k];
  }).catch(function(){return [];});
}
function resQbLessons(subj){
  if(!subj||!subj.id)return Promise.resolve([]);
  var k=String(subj.id);
  if(RES.qbLessons[k])return Promise.resolve(RES.qbLessons[k]);
  return sb('lessons?select=id,name&subject_id=eq.'+encodeURIComponent(subj.id)+'&order=sort_order.asc,name.asc').then(function(r){
    RES.qbLessons[k]=r||[];return RES.qbLessons[k];
  }).catch(function(){return [];});
}
function resLoad(id){
  RES.err='';
  Promise.all([
    post('/api/res',{act:'list'}),
    resQbFacs()
  ]).then(function(arr){
    if(id&&id!==seq)return;
    var r=arr[0];
    RES.items=r.items||[];
    RES.owner=!!r.owner;
    RES.facets=r.facets||{facs:[],years:[],subjects:[],lessons:[],profs:[]};
    if(S.step==='res')drawRes();
  }).catch(function(){
    if(id&&id!==seq)return;
    RES.err=T.fail;RES.items=[];
    if(S.step==='res')drawRes();
  });
}
function resUniq(arr){
  var m={};arr.forEach(function(v){v=String(v||'').trim();if(v)m[v]=1;});
  return Object.keys(m).sort(function(a,b){return a.localeCompare(b,'ar');});
}
function resFiltered(){
  var q=RES.q.trim().toLowerCase();
  return (RES.items||[]).filter(function(it){
    if(RES.kind!=='all'&&it.kind!==RES.kind)return false;
    if(RES.fac&&it.fac!==RES.fac)return false;
    if(RES.year&&it.year!==RES.year)return false;
    if(RES.subject&&it.subject!==RES.subject)return false;
    if(RES.lesson&&it.lesson!==RES.lesson)return false;
    if(RES.prof&&it.prof!==RES.prof)return false;
    if(q){
      var hay=[it.title,it.descr,it.fac,it.year,it.subject,it.lesson,it.prof,it.file_name].join(' ').toLowerCase();
      if(hay.indexOf(q)===-1)return false;
    }
    return true;
  });
}
function drawRes(){
  var h=$('home');h.innerHTML='';
  var top=el(h,'div','res-top');
  btn(top,'res-back','‹ '+esc(rt('back')),function(){go('mode');});
  el(top,'h1','',esc(rt('res')));

  if(RES.err){
    if(RES.owner)btn(top,'solid res-add',rSvg(RI.plus)+'<span>'+esc(rt('add'))+'</span>',function(){resOpenModal(null);});
    el(h,'p','',esc(RES.err));
    btn(h,'',xt('again'),function(){RES.items=null;drawRes();resLoad();});
    return;
  }
  if(!RES.items){
    var skg=el(h,'div','res-grid');
    for(var k=0;k<6;k++)el(skg,'div','sk');
    return;
  }

  var all=RES.items;
  var nL=all.filter(function(x){return x.kind==='lesson';}).length;
  var nD=all.filter(function(x){return x.kind==='drive';}).length;

  var tabs=el(top,'div','res-tabs');
  [['all',rt('all'),all.length],['lesson',rt('lesson'),nL],['drive',rt('drive'),nD]].forEach(function(t){
    var tb=btn(tabs,'res-tab'+(RES.kind===t[0]?' on':''),esc(t[1])+'<em>'+t[2]+'</em>',function(){RES.kind=t[0];drawRes();});
    tb.type='button';
  });
  if(RES.owner){
    btn(top,'solid res-add',rSvg(RI.plus)+'<span>'+esc(rt('add'))+'</span>',function(){resOpenModal(null);});
  }

  var bar=el(h,'div','res-bar');
  var sw=el(bar,'div','res-srch');
  sw.insertAdjacentHTML('beforeend',rSvg(RI.search));
  var si=document.createElement('input');
  si.type='search';si.dir='auto';si.placeholder=rt('srch');si.value=RES.q;
  si.oninput=function(){RES.q=si.value;resRenderGrid();};
  sw.appendChild(si);

  var flts=el(bar,'div','res-flts');

  /* 1) الكلية / الولاية من بنك الأسئلة */
  var fSel=document.createElement('select');
  var fo0=document.createElement('option');fo0.value='';fo0.textContent=rt('fac')+' ('+rt('all')+')';fSel.appendChild(fo0);
  var fList=(RES.qbFacs||[]).slice();
  var fSeen={};fList.forEach(function(x){fSeen[x.name]=1;});
  (RES.facets.facs||[]).forEach(function(n){if(!fSeen[n])fList.push({id:'',name:n});});
  fList.forEach(function(x){var o=document.createElement('option');o.value=x.name;o.textContent=x.name;if(RES.fac===x.name)o.selected=true;fSel.appendChild(o);});
  fSel.onchange=function(){
    RES.fac=fSel.value;
    RES.facObj=fList.find(function(x){return x.name===RES.fac;})||null;
    RES.year='';RES.yearObj=null;RES.subject='';RES.subjObj=null;RES.lesson='';
    drawRes();
    if(RES.facObj&&RES.facObj.id)resQbYears(RES.facObj).then(function(){if(S.step==='res')drawRes();});
  };
  flts.appendChild(fSel);

  /* 2) السنة من بنك الأسئلة */
  var ySel=document.createElement('select');
  var yo0=document.createElement('option');yo0.value='';yo0.textContent=rt('year')+' ('+rt('all')+')';ySel.appendChild(yo0);
  var yList=(RES.facObj&&RES.facObj.id&&RES.qbYears[RES.facObj.id])?RES.qbYears[RES.facObj.id].slice():[];
  var ySeen={};yList.forEach(function(x){ySeen[x.name]=1;});
  (RES.facets.years||[]).forEach(function(n){if(!ySeen[n])yList.push({id:'',name:n});});
  yList.forEach(function(x){var o=document.createElement('option');o.value=x.name;o.textContent=x.id?rYearLabel(x):x.name;if(RES.year===x.name)o.selected=true;ySel.appendChild(o);});
  ySel.onchange=function(){
    RES.year=ySel.value;
    RES.yearObj=yList.find(function(x){return x.name===RES.year;})||null;
    RES.subject='';RES.subjObj=null;RES.lesson='';
    drawRes();
    if(RES.facObj&&RES.facObj.id&&RES.yearObj&&RES.yearObj.id)resQbSubjs(RES.facObj,RES.yearObj).then(function(){if(S.step==='res')drawRes();});
  };
  flts.appendChild(ySel);

  /* 3) الموديل / المادة من بنك الأسئلة */
  var sSel=document.createElement('select');
  var so0=document.createElement('option');so0.value='';so0.textContent=rt('subject')+' ('+rt('all')+')';sSel.appendChild(so0);
  var sKey=(RES.facObj&&RES.facObj.id&&RES.yearObj&&RES.yearObj.id)?(RES.facObj.id+':'+RES.yearObj.id):'';
  var sList=(sKey&&RES.qbSubjs[sKey])?RES.qbSubjs[sKey].slice():[];
  var sSeen={};sList.forEach(function(x){sSeen[x.name]=1;});
  (RES.facets.subjects||[]).forEach(function(n){if(!sSeen[n])sList.push({id:'',name:n});});
  sList.forEach(function(x){var o=document.createElement('option');o.value=x.name;o.textContent=x.name;if(RES.subject===x.name)o.selected=true;sSel.appendChild(o);});
  sSel.onchange=function(){
    RES.subject=sSel.value;
    RES.subjObj=sList.find(function(x){return x.name===RES.subject;})||null;
    RES.lesson='';
    drawRes();
    if(RES.subjObj&&RES.subjObj.id)resQbLessons(RES.subjObj).then(function(){if(S.step==='res')drawRes();});
  };
  flts.appendChild(sSel);

  /* 4) الدرس من بنك الأسئلة */
  var lSel=document.createElement('select');
  var lo0=document.createElement('option');lo0.value='';lo0.textContent=rt('lessonF')+' ('+rt('all')+')';lSel.appendChild(lo0);
  var lList=(RES.subjObj&&RES.subjObj.id&&RES.qbLessons[RES.subjObj.id])?RES.qbLessons[RES.subjObj.id].map(function(x){return x.name;}):[];
  lList=resUniq(lList.concat(RES.facets.lessons||[]));
  lList.forEach(function(n){var o=document.createElement('option');o.value=n;o.textContent=n;if(RES.lesson===n)o.selected=true;lSel.appendChild(o);});
  lSel.onchange=function(){RES.lesson=lSel.value;resRenderGrid();};
  flts.appendChild(lSel);

  /* 5) الأستاذ / الكاتب */
  var pSel=document.createElement('select');
  var po0=document.createElement('option');po0.value='';po0.textContent=rt('prof')+' ('+rt('all')+')';pSel.appendChild(po0);
  (RES.facets.profs||[]).forEach(function(n){var o=document.createElement('option');o.value=n;o.textContent=n;if(RES.prof===n)o.selected=true;pSel.appendChild(o);});
  pSel.onchange=function(){RES.prof=pSel.value;resRenderGrid();};
  flts.appendChild(pSel);

  if(RES.fac||RES.year||RES.subject||RES.lesson||RES.prof||RES.q){
    btn(bar,'res-clr',rSvg(RI.x)+' '+esc(rt('clear')),function(){
      RES.fac='';RES.facObj=null;RES.year='';RES.yearObj=null;RES.subject='';RES.subjObj=null;RES.lesson='';RES.prof='';RES.q='';drawRes();
    });
  }

  var gw=el(h,'div','');gw.id='resGridWrap';
  resRenderGrid();
}
function resRenderGrid(){
  var gw=$('resGridWrap');if(!gw)return;gw.innerHTML='';
  var list=resFiltered();
  if(!list.length){
    el(gw,'p','mut none',esc(rt('empty')));
    return;
  }
  var grid=el(gw,'div','res-grid');
  list.forEach(function(it,idx){
    var isD=it.kind==='drive';
    var card=el(grid,'div','res-card');
    card.style.animationDelay=Math.min(idx*30,240)+'ms';

    if(it.cover_url){
      var cov=el(card,'div','res-cov');
      var im=document.createElement('img');
      im.src=it.cover_url;im.alt=it.title;im.loading='lazy';im.referrerPolicy='no-referrer';
      im.onerror=function(){cov.remove();};
      cov.appendChild(im);
      var cb=el(cov,'div','res-badges');
      el(cb,'span','res-pill'+(isD?'':' solid'),esc(isD?rt('drive1'):rt('lesson1')));
      var csz=rFmtSize(it.file_size);
      if(csz)el(cb,'span','res-pill',esc(csz));
    }

    var body=el(card,'div','res-body');
    if(!it.cover_url){
      var ch=el(body,'div','res-ch');
      el(ch,'div','res-ico',rSvg(isD?RI.drive:RI.book));
      var bd=el(ch,'div','res-badges');
      el(bd,'span','res-pill'+(isD?'':' solid'),esc(isD?rt('drive1'):rt('lesson1')));
      var sz=rFmtSize(it.file_size);
      if(sz)el(bd,'span','res-pill',esc(sz));
    }

    el(body,'h3','res-ttl',esc(it.title)).dir='auto';
    if(it.descr)el(body,'p','res-desc',esc(it.descr)).dir='auto';

    var metas=[it.fac,it.year,it.subject,it.lesson].filter(Boolean);
    if(metas.length){
      var mw=el(body,'div','res-meta');
      metas.forEach(function(m){el(mw,'span','',esc(m)).dir='auto';});
    }

    if(it.prof){
      var pw=el(body,'div','res-prof');
      var av=it.prof==='sinusale'?'<img src="/sinusale-icon" alt="" style="width:15px;height:15px;border-radius:50%;object-fit:cover;flex:none">':rSvg(RI.user);
      pw.innerHTML=av+'<span dir="auto">'+esc((isD?rt('byAuth'):rt('byProf'))+it.prof)+'</span>';
    }

    var ft=el(body,'div','res-ft');
    var a=document.createElement('a');
    a.className='btn solid res-open';
    a.href=it.url;
    a.target='_blank';
    a.rel='noopener noreferrer';
    a.innerHTML=rSvg(isD?RI.ext:RI.dl)+'<span>'+esc(isD?rt('openD'):rt('openL'))+'</span>';
    ft.appendChild(a);
    if(typeof libMakeBtn==='function'){
      ft.appendChild(libMakeBtn({kind:'resource',ref_id:String(it.id),title:it.title,sub:metas.join(' › '),cover:it.cover_url||'',url:it.url||''},false));
    }

    if(RES.owner){
      var adm=el(ft,'div','res-adm');
      var eb=btn(adm,'res-ib',rSvg(RI.edit),function(){resOpenModal(it);});
      eb.title=rt('edit');
      var db=btn(adm,'res-ib del',rSvg(RI.trash),function(){
        if(!confirm(rt('delOk')))return;
        post('/api/res',{act:'del',id:it.id}).then(function(){
          toast(rt('deleted'));resLoad();
        }).catch(function(){toast(T.fail);});
      });
      db.title=rt('del');
    }
  });
}
function resFillDatalist(id,arr){
  var dl=document.getElementById(id);
  if(!dl){dl=document.createElement('datalist');dl.id=id;document.body.appendChild(dl);}
  dl.innerHTML='';
  (arr||[]).forEach(function(v){var o=document.createElement('option');o.value=v;dl.appendChild(o);});
}
function resOpenModal(item){
  var ov=$('resOv');if(ov)ov.remove();
  ov=el(document.body,'div','res-ov');ov.id='resOv';
  var md=el(ov,'div','res-md');
  var st={
    id:item?item.id:'',
    kind:item?item.kind:'lesson',
    title:item?item.title:'',
    descr:item?item.descr:'',
    url:item?item.url:'',
    cover_url:item?item.cover_url||'':'',
    file_name:item?item.file_name:'',
    file_mime:item?item.file_mime:'',
    file_size:item?Number(item.file_size)||0:0,
    fac:item?item.fac:'',
    year:item?item.year:'',
    subject:item?item.subject:'',
    lesson:item?item.lesson:'',
    prof:item?item.prof:'',
    facObj:null,yearObj:null,subjObj:null,
    years:[],subjs:[],lessons:[]
  };

  resFillDatalist('dlProf',RES.facets.profs);
  function close(){ov.remove();}
  ov.onclick=function(e){if(e.target===ov)close();};

  function hydrate(){
    resQbFacs().then(function(facs){
      st.facObj=facs.find(function(x){return x.name===st.fac;})||null;
      if(!st.facObj)return render();
      resQbYears(st.facObj).then(function(ys){
        st.years=ys;
        st.yearObj=ys.find(function(x){return x.name===st.year;})||null;
        if(!st.yearObj)return render();
        resQbSubjs(st.facObj,st.yearObj).then(function(ss){
          st.subjs=ss;
          st.subjObj=ss.find(function(x){return x.name===st.subject;})||null;
          if(!st.subjObj)return render();
          resQbLessons(st.subjObj).then(function(ls){st.lessons=ls;render();});
        });
      });
    });
  }

  function render(){
    var isD=st.kind==='drive';
    md.innerHTML='';
    var mh=el(md,'div','res-mh');
    el(mh,'h2','',esc(item?rt('edit'):rt('add')));
    btn(mh,'res-ib',rSvg(RI.x),close);

    var ks=el(md,'div','res-kinds');
    btn(ks,'res-kbtn'+(isD?'':' on'),rSvg(RI.book)+'<span>'+esc(rt('lesson1'))+'</span>',function(){st.kind='lesson';render();});
    btn(ks,'res-kbtn'+(isD?' on':''),rSvg(RI.drive)+'<span>'+esc(rt('drive1'))+'</span>',function(){st.kind='drive';render();});

    function field(lbl,key,ph,dl){
      var fw=el(md,'div','res-f');
      el(fw,'label','',esc(lbl));
      var inp=document.createElement('input');
      inp.type='text';inp.dir='auto';inp.value=st[key]||'';inp.placeholder=ph||'';
      if(dl)inp.setAttribute('list',dl);
      inp.oninput=function(){st[key]=inp.value;};
      fw.appendChild(inp);
      return fw;
    }

    field(rt('title'),'title',isD?'Drive Cardologie 2026':'Insuffisance cardiaque');
    field(isD?rt('profD'):rt('profL'),'prof',isD?'Dr. ... / اسم الكاتب':'Dr. ... / أ. ...','dlProf');
    var idRow=el(md,'div','tools');idRow.style.margin='4px 0 8px';
    btn(idRow,st.prof==='sinusale'?'on':'','<img src="/sinusale-icon" alt="" style="width:14px;height:14px;border-radius:50%;object-fit:cover;vertical-align:middle;margin-inline-end:5px">'+esc(tr({ar:'بحساب sinusale (المنصة)',fr:'Compte sinusale',en:'As sinusale'})),function(){st.prof='sinusale';render();});
    btn(idRow,st.prof!=='sinusale'?'on':'',esc(tr({ar:'بحسابي الشخصي',fr:'Mon compte',en:'My account'})),function(){st.prof=get('uname')||'';render();});

    /* نفس تسلسل بنك الأسئلة: كلية/ولاية ← سنة ← موديل ← درس */
    var r1=el(md,'div','res-row2');
    var fw1=el(r1,'div','res-f');el(fw1,'label','',esc(rt('fac')));
    var mFac=document.createElement('select');
    mFac.innerHTML='<option value="">—</option>';
    (RES.qbFacs||[]).forEach(function(x){var o=document.createElement('option');o.value=x.name;o.textContent=x.name;if(st.fac===x.name)o.selected=true;mFac.appendChild(o);});
    mFac.onchange=function(){
      st.fac=mFac.value;
      st.facObj=(RES.qbFacs||[]).find(function(x){return x.name===st.fac;})||null;
      st.year='';st.yearObj=null;st.years=[];st.subject='';st.subjObj=null;st.subjs=[];st.lesson='';st.lessons=[];
      render();
      if(st.facObj)resQbYears(st.facObj).then(function(ys){st.years=ys;render();});
    };
    fw1.appendChild(mFac);

    var fw2=el(r1,'div','res-f');el(fw2,'label','',esc(rt('year')));
    var mYear=document.createElement('select');
    mYear.innerHTML='<option value="">—</option>';
    (st.years||[]).forEach(function(x){var o=document.createElement('option');o.value=x.name;o.textContent=rYearLabel(x);if(st.year===x.name)o.selected=true;mYear.appendChild(o);});
    mYear.onchange=function(){
      st.year=mYear.value;
      st.yearObj=(st.years||[]).find(function(x){return x.name===st.year;})||null;
      st.subject='';st.subjObj=null;st.subjs=[];st.lesson='';st.lessons=[];
      render();
      if(st.facObj&&st.yearObj)resQbSubjs(st.facObj,st.yearObj).then(function(ss){st.subjs=ss;render();});
    };
    fw2.appendChild(mYear);

    var r2=el(md,'div','res-row2');
    var fw3=el(r2,'div','res-f');el(fw3,'label','',esc(rt('subject')));
    var mSubj=document.createElement('select');
    mSubj.innerHTML='<option value="">—</option>';
    (st.subjs||[]).forEach(function(x){var o=document.createElement('option');o.value=x.name;o.textContent=x.name;if(st.subject===x.name)o.selected=true;mSubj.appendChild(o);});
    mSubj.onchange=function(){
      st.subject=mSubj.value;
      st.subjObj=(st.subjs||[]).find(function(x){return x.name===st.subject;})||null;
      st.lesson='';st.lessons=[];
      render();
      if(st.subjObj)resQbLessons(st.subjObj).then(function(ls){st.lessons=ls;render();});
    };
    fw3.appendChild(mSubj);

    var fw4=el(r2,'div','res-f');el(fw4,'label','',esc(rt('lessonF')));
    var mLess=document.createElement('select');
    mLess.innerHTML='<option value="">—</option>';
    (st.lessons||[]).forEach(function(x){var o=document.createElement('option');o.value=x.name;o.textContent=x.name;if(st.lesson===x.name)o.selected=true;mLess.appendChild(o);});
    mLess.onchange=function(){st.lesson=mLess.value;};
    fw4.appendChild(mLess);

    /* صورة الغلاف للدرايف أو الدرس */
    var cw=el(md,'div','res-f');
    el(cw,'label','',esc(rt('cov')));
    if(st.cover_url){
      var cp=el(cw,'div','res-covprev');
      var cim=document.createElement('img');cim.src=st.cover_url;cim.alt='';cim.referrerPolicy='no-referrer';
      cp.appendChild(cim);
      btn(cp,'',rSvg(RI.x),function(){st.cover_url='';render();});
    }
    var cup=el(cw,'div','res-up');
    var cfi=document.createElement('input');cfi.type='file';cfi.accept='image/*';cfi.hidden=true;
    var cub=btn(cup,'',rSvg(RI.img)+'<span>'+esc(rt('covUp'))+'</span>',function(){cfi.click();});
    var cum=el(cup,'span','mut','');
    cfi.onchange=function(){
      var file=cfi.files&&cfi.files[0];if(!file)return;
      var fd=new FormData();fd.append('file',file);
      cub.disabled=true;cum.textContent=rt('uploading');
      fetch('/api/ws-upload',{method:'POST',headers:{authorization:'Bearer '+TOK},body:fd})
      .then(function(r){return r.json().then(function(j){if(!r.ok)throw j;return j.file;});})
      .then(function(f){cub.disabled=false;st.cover_url=f.url;render();})
      .catch(function(){cub.disabled=false;cum.textContent='⚠️ '+T.fail;});
    };
    cup.appendChild(cfi);
    var cui=document.createElement('input');cui.type='url';cui.dir='ltr';cui.placeholder=rt('covUrl');cui.value=st.cover_url||'';
    cui.oninput=function(){st.cover_url=cui.value;};
    cw.appendChild(cui);

    var dw=el(md,'div','res-f');
    el(dw,'label','',esc(rt('descr')));
    var ta=document.createElement('textarea');ta.dir='auto';ta.value=st.descr||'';
    ta.oninput=function(){st.descr=ta.value;};
    dw.appendChild(ta);

    if(!isD){
      var upw=el(md,'div','res-up');
      var fi=document.createElement('input');fi.type='file';fi.hidden=true;
      var ub=btn(upw,'',rSvg(RI.up)+'<span>'+esc(rt('upload'))+'</span>',function(){fi.click();});
      var um=el(upw,'span','mut',st.file_name?(st.file_name+(st.file_size?' · '+rFmtSize(st.file_size):'')):'');
      fi.onchange=function(){
        var file=fi.files&&fi.files[0];if(!file)return;
        var fd=new FormData();fd.append('file',file);
        ub.disabled=true;um.textContent=rt('uploading');
        fetch('/api/ws-upload',{method:'POST',headers:{authorization:'Bearer '+TOK},body:fd})
        .then(function(r){return r.json().then(function(j){if(!r.ok)throw j;return j.file;});})
        .then(function(f){
          ub.disabled=false;
          st.url=f.url;st.file_name=f.name||file.name;st.file_mime=f.mime||file.type;st.file_size=f.size||file.size;
          if(!st.title.trim())st.title=String(st.file_name).replace(/\.[^.]+$/,'');
          um.textContent=rt('uploaded')+' — '+st.file_name+' ('+rFmtSize(st.file_size)+')';
          render();
        }).catch(function(e){
          ub.disabled=false;
          um.textContent='⚠️ '+(e&&e.err==='size'?'File > 50MB':T.fail);
        });
      };
      upw.appendChild(fi);
    }

    var uw=el(md,'div','res-f');
    el(uw,'label','',esc(rt('url')));
    var ui=document.createElement('input');ui.type='url';ui.dir='ltr';ui.placeholder='https://drive.google.com/...';ui.value=st.url||'';
    ui.oninput=function(){st.url=ui.value;if(!ui.value.startsWith('/api/ws-file/')){st.file_name='';st.file_size=0;st.file_mime='';}};
    uw.appendChild(ui);

    var mf=el(md,'div','res-mf');
    btn(mf,'',esc(rt('cancel')),close);
    var sb=btn(mf,'solid',esc(rt('save')),function(){
      if(!st.title.trim())return toast(rt('needT'));
      if(!st.url.trim())return toast(rt('needU'));
      sb.disabled=true;
      var payload={
        act:st.id?'edit':'add',id:st.id,kind:st.kind,title:st.title,descr:st.descr,
        url:st.url,cover_url:st.cover_url,file_name:st.file_name,file_mime:st.file_mime,file_size:st.file_size,
        fac:st.fac,year:st.year,subject:st.subject,lesson:st.lesson,prof:st.prof
      };
      post('/api/res',payload).then(function(){
        toast(rt('saved'));close();resLoad();
      }).catch(function(){
        sb.disabled=false;toast(T.fail);
      });
    });
  }
  render();
  hydrate();
}
`;