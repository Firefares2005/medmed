/* workspace-page.js : تبويبة Workspace — محرر دروس منظم بتصميم نظيف وشريط أدوات مدمج */
export const WS_CSS = String.raw`
#p-ws{overflow:hidden}
#wsHome,#wsEd{height:100%;overflow:auto;-webkit-overflow-scrolling:touch}
#wsHome button,#wsEd button{border-radius:8px}
.wsh{display:flex;align-items:center;gap:14px;margin:2px 0 6px}
.wsh .hi{width:48px;height:48px;border-radius:12px;border:1px solid var(--line);background:var(--soft);display:grid;place-items:center;flex:none}
.wsh .hi svg{width:22px;height:22px}
.wst{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:14px 0 8px}
.wst .sbox input{border-radius:10px}
#wsNew{display:inline-flex;align-items:center;gap:7px;padding:8px 16px;font-weight:600;border-radius:10px}
.wsf{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0 4px}
.wsf button{font-size:12px;padding:4px 12px;font-weight:600}
.ws-fstrip{display:flex;gap:7px;flex-wrap:wrap;align-items:center;margin:10px 0 4px;padding:8px 10px;border-radius:12px;background:var(--soft);border:1px solid var(--line)}
.ws-fstrip button{font-size:12.5px;padding:5px 12px;font-weight:600;border-radius:8px;display:inline-flex;align-items:center;gap:5px}
.ws-fstrip .ws-fdel-btn{padding:4px 8px;color:var(--mut);border-color:transparent;background:transparent}
.ws-fstrip .ws-fdel-btn:hover{color:var(--no)}
.ws-fsel{padding:4px 9px;border:1px solid var(--line);border-radius:999px;background:var(--soft);color:var(--ink);font:inherit;font-size:12px;font-weight:600;max-width:170px}
.ws-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px;margin-top:14px}
.ws-card{position:relative;display:flex;flex-direction:column;justify-content:space-between;gap:10px;min-height:142px;padding:16px;border-radius:14px;text-align:start;background:var(--card);border:1px solid var(--line);overflow:hidden;animation:rise .4s var(--ease) backwards}
.ws-card:hover{border-color:var(--mut);transform:translateY(-2px);box-shadow:0 12px 26px -16px rgba(0,0,0,.3)}
.ws-card-cov{width:calc(100% + 32px);height:110px;margin:-16px -16px 4px;object-fit:cover;display:block;border-bottom:1px solid var(--line)}
.ws-bar-top{position:absolute;top:0;left:0;right:0;height:3px;background:var(--ink);opacity:.12}
.ws-card.col .ws-bar-top{opacity:1}
.ws-card b{font-size:15.5px;display:block;line-height:1.35}
.ws-prev{font-size:12.5px;color:var(--mut);display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;margin-top:4px;line-height:1.5}
.ws-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:10px;border-top:1px solid var(--line);font-size:11.5px;color:var(--mut)}
.ws-tag{display:inline-flex;align-items:center;gap:4px;max-width:72%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:2px 8px;border-radius:6px;background:var(--soft);color:var(--ink);font-size:11px;font-weight:600}

/* ===== المحرر المدمج ===== */
#wsEd{display:flex;flex-direction:column;overflow:hidden}
.ws-top{display:flex;align-items:center;gap:6px;padding:6px 12px;border-bottom:1px solid var(--line);background:var(--side);flex:none}
.ws-top .sp{flex:1}
.ws-top button{display:inline-flex;align-items:center;gap:5px;height:32px;padding:0 10px;font-size:12.5px;font-weight:600;border-radius:8px}
.ws-top button svg{width:15px;height:15px}
.ws-top .icb{width:32px;padding:0;justify-content:center}
.ws-stat{font-size:11.5px;color:var(--mut);white-space:nowrap}

/* شريط الأدوات: سطر واحد أنيق */
.ws-tb-wrap{position:relative;flex:none;border-bottom:1px solid var(--line);background:var(--bg)}
.ws-tb{display:flex;align-items:center;gap:2px;padding:5px 10px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.ws-tb::-webkit-scrollbar{display:none}
.ws-tb button{flex:none;width:32px;height:30px;padding:0;border:1px solid transparent;background:transparent;border-radius:7px;display:inline-flex;align-items:center;justify-content:center;color:var(--mut);transition:background-color .15s,color .15s}
.ws-tb button:hover{background:var(--soft);color:var(--ink)}
.ws-tb button.on{background:var(--ink);color:var(--bg)}
.ws-tb svg{width:16px;height:16px;stroke-width:1.9}
.ws-tb .sep{flex:none;width:1px;height:16px;background:var(--line);margin:0 4px}
.ws-pop{position:absolute;top:100%;z-index:20;margin-top:4px;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:6px;box-shadow:0 14px 34px -12px rgba(0,0,0,.35);display:flex;gap:5px;flex-wrap:wrap;max-width:260px;animation:up .15s var(--ease) backwards}
.ws-pop.col{flex-direction:column;min-width:165px}
.ws-pop .ws-mi{width:100%;justify-content:flex-start;padding:6px 10px;height:auto;gap:8px;font-size:12.5px;font-weight:600;color:var(--ink);border:0;background:transparent;border-radius:8px;display:flex;align-items:center}
.ws-pop .ws-mi:hover{background:var(--soft)}
.ws-sw{width:24px!important;height:24px!important;padding:0!important;border-radius:50%!important;border:1px solid var(--line)!important}

/* مساحة الورقة (العنوان + الربط + النص كلها تتحرك مع التمرير) */
.ws-scroll{flex:1;min-height:0;overflow:auto;padding:16px 14px 48px;background:var(--side)}
.ws-sheet{max-width:840px;margin:0 auto;min-height:calc(100% - 8px);background:var(--card);border:1px solid var(--line);border-radius:16px;padding:20px 26px 36px;box-shadow:0 4px 20px -14px rgba(0,0,0,.15)}
.ws-meta-bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px}
.ws-pill{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:600;background:var(--soft);border:1px solid var(--line);color:var(--ink)}
.ws-pill svg{width:13px;height:13px;color:var(--mut)}
.ws-cols{display:inline-flex;gap:5px;align-items:center;margin-inline-start:auto}
.ws-cdot{width:14px;height:14px;padding:0!important;border-radius:50%!important;border:1.5px solid var(--line)!important;background:var(--soft)}
.ws-cdot.on{box-shadow:0 0 0 2px var(--ink);border-color:var(--card)!important}
.ws-link-panel{padding:12px;margin-bottom:12px;border-radius:12px;background:var(--soft);border:1px solid var(--line);display:flex;flex-direction:column;gap:8px;animation:up .18s var(--ease) backwards}
.ws-mode{display:inline-flex;align-self:flex-start;border:1px solid var(--line);border-radius:8px;padding:2px;background:var(--card)}
.ws-mode button{border:0;background:transparent;padding:4px 10px;font-size:12px;font-weight:600;border-radius:6px}
.ws-mode button.on{background:var(--ink);color:var(--bg)}
.ws-filters{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.ws-filters select{padding:6px 10px;border:1px solid var(--line);border-radius:8px;background:var(--card);color:var(--ink);font:inherit;font-size:12.5px;max-width:210px}
#wsTheoryBtn{font-size:12px;padding:5px 10px;display:inline-flex;align-items:center;gap:5px}
#wsTitle{width:100%;border:0;background:transparent;font-size:24px;font-weight:700;padding:4px 0 10px;border-bottom:1px solid var(--line);margin-bottom:14px;outline:0;color:var(--ink)}
.ws-page{min-height:360px;outline:0;font-size:15px;line-height:1.78;word-break:break-word}
.ws-page:empty::before{content:attr(data-ph);color:var(--mut);pointer-events:none}
.ws-page h1{font-size:22px;margin:16px 0 8px}
.ws-page h2{font-size:18px;margin:14px 0 6px}
.ws-page h3{font-size:15.5px;margin:12px 0 4px}
.ws-page p{margin:6px 0}
.ws-page ul,.ws-page ol{padding-inline-start:24px;margin:6px 0}
.ws-page blockquote{margin:10px 0;padding:8px 14px;border-inline-start:3px solid var(--ink);background:var(--soft);border-radius:0 8px 8px 0}
.ws-page hr{border:0;border-top:1px solid var(--line);margin:16px 0}
.ws-page code{font-family:ui-monospace,Consolas,monospace;font-size:13px;background:var(--soft);padding:2px 6px;border-radius:5px}
.ws-page table{width:100%;border-collapse:collapse;margin:12px 0;font-size:13.5px}
.ws-page th,.ws-page td{border:1px solid var(--line);padding:7px 10px;min-width:60px;text-align:start}
.ws-page th{background:var(--soft);font-weight:700}
.ws-callout{display:flex;gap:10px;align-items:flex-start;padding:10px 14px;margin:10px 0;border-radius:10px;border:1px solid var(--line);background:var(--soft)}
.ws-callout.info{background:rgba(37,99,235,.08);border-color:rgba(37,99,235,.25)}
.ws-callout.warn{background:rgba(217,119,6,.1);border-color:rgba(217,119,6,.3)}
.ws-callout.ok{background:rgba(22,163,74,.09);border-color:rgba(22,163,74,.28)}
.ws-todo{display:flex;align-items:flex-start;gap:8px;margin:4px 0}
.ws-todo input{margin-top:5px;width:16px;height:16px;cursor:pointer;flex:none}
.ws-todo.done span{text-decoration:line-through;color:var(--mut)}
.ws-pub{display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:600;border:1px solid var(--line);background:var(--soft);color:var(--ink)}
.ws-pub.on{background:var(--ok);color:#fff;border-color:var(--ok)}
.ws-pub svg{width:13px;height:13px}
.ws-cov-box{position:relative;margin-bottom:14px;border-radius:12px;overflow:hidden;border:1px solid var(--line)}
.ws-cov-box img{width:100%;max-height:200px;object-fit:cover;display:block}
.ws-cov-acts{position:absolute;bottom:8px;inset-inline-end:8px;display:flex;gap:6px}
.ws-cov-acts button{font-size:11.5px;padding:4px 10px;background:rgba(0,0,0,.65);color:#fff;border:0;backdrop-filter:blur(6px)}
.ws-drop{border:2px dashed var(--line);border-radius:14px;padding:24px 16px;text-align:center;background:var(--soft);cursor:pointer;transition:border-color .2s,background-color .2s}
.ws-drop:hover{border-color:var(--ink)}
.ws-drop b{display:block;font-size:14px;margin-top:6px}
.ws-drop span{display:block;font-size:12px;color:var(--mut);margin-top:2px}
#wsNewMedia{display:inline-flex;align-items:center;gap:7px;padding:8px 15px;font-weight:600;border-radius:10px}
.ws-files{margin:0 0 14px;display:flex;flex-direction:column;gap:8px}
.ws-files-hd{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12.5px;font-weight:700;color:var(--mut)}
.ws-files-hd button{font-size:12.5px;padding:6px 14px;display:inline-flex;align-items:center;gap:6px;border-radius:8px}
.ws-dl{display:inline-flex;align-items:center;gap:5px;padding:5px 12px;border-radius:8px;background:var(--ink);color:var(--bg)!important;font-size:12px;font-weight:600;text-decoration:none;flex:none}
.ws-fitem{position:relative;border:1px solid var(--line);border-radius:10px;padding:8px 10px;background:var(--soft);display:flex;flex-direction:column;gap:6px}
.ws-fitem img{max-width:100%;max-height:260px;border-radius:8px;object-fit:contain;align-self:flex-start}
.ws-fitem audio,.ws-fitem video{width:100%;max-height:260px;border-radius:8px}
.ws-frow{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12.5px}
.ws-frow a{color:var(--ink);text-decoration:none;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ws-fdel{border:0!important;background:transparent!important;padding:2px 6px!important;color:var(--mut)}
.ws-fdel:hover{color:var(--no)!important}
.ws-foot-bar{display:flex;align-items:center;justify-content:space-between;padding:5px 14px;border-top:1px solid var(--line);background:var(--side);font-size:11px;color:var(--mut);flex:none}
@media(max-width:700px){
  .ws-scroll{padding:8px 8px 36px}
  .ws-sheet{padding:14px 14px 28px;border-radius:12px}
  #wsTitle{font-size:20px}
  .ws-filters select{max-width:none;flex:1 1 135px}
}
`;

export const WS_HTML = String.raw`
<div id="wsHome"><div class="wrap">
  <div class="wsh"><span class="hi" id="wsHi"></span><div><h1 id="wsH">Workspace</h1><div class="mut sub" id="wsSub"></div></div></div>
  <div class="wst"><div class="sbox" id="wsSb"></div><button id="wsNew" class="solid"></button><button id="wsNewMedia"></button></div>
  <div class="ws-fstrip" id="wsFolders"></div>
  <div class="wsf" id="wsFilters"></div>
  <div class="ws-grid" id="wsGrid"></div>
</div></div>
<div id="wsEd" hidden>
  <div class="ws-top">
    <button id="wsBack"></button>
    <span class="ws-stat" id="wsStat"></span>
    <span class="sp"></span>
    <button id="wsPrint" class="icb"></button>
    <button id="wsDel" class="icb"></button>
    <button id="wsSave" class="solid"></button>
  </div>
  <div class="ws-tb-wrap" id="wsTbWrap"><div class="ws-tb" id="wsTb"></div></div>
  <div class="ws-scroll"><div class="ws-sheet">
    <div class="ws-meta-bar">
      <button class="ws-pill" id="wsLinkToggle"></button>
      <select class="ws-fsel" id="wsFolder"></select>
      <button class="ws-pub" id="wsPubBtn"></button>
      <button class="ws-pub" id="wsSiteBtn" hidden></button>
      <button class="ws-pill" id="wsCovBtn"></button>
      <input id="wsCovIn" type="file" accept="image/*" hidden>
      <div class="ws-cols" id="wsCols"></div>
    </div>
    <div class="ws-cov-box" id="wsCovBox" hidden>
      <img id="wsCovImg" src="" alt="">
      <div class="ws-cov-acts"><button id="wsCovChg"></button><button id="wsCovDel"></button></div>
    </div>
    <div class="ws-link-panel" id="wsLinkPanel" hidden>
      <div class="ws-mode" id="wsMode"></div>
      <div class="ws-filters" id="wsLinkBox" hidden>
        <select id="wsFac"></select>
        <select id="wsDept" disabled></select>
        <select id="wsSubj" disabled></select>
        <select id="wsLes" disabled></select>
        <button id="wsTheoryBtn" hidden></button>
      </div>
    </div>
    <input id="wsTitle" type="text" maxlength="200" dir="auto">
    <div class="ws-files" id="wsFilesWrap">
      <div class="ws-drop" id="wsDrop" hidden></div>
      <div class="ws-files-hd" id="wsFilesHd">
        <span id="wsFilesTitle"></span>
        <button id="wsAddFile" class="solid"></button>
        <input id="wsFileIn" type="file" multiple hidden>
      </div>
      <div id="wsFileList" style="display:flex;flex-direction:column;gap:8px"></div>
    </div>
    <div class="ws-page" id="wsPage" contenteditable="true" dir="auto"></div>
  </div></div>
  <div class="ws-foot-bar"><span id="wsCounts"></span><span id="wsLinkLabel"></span></div>
</div>
`;

export const WS_JS = String.raw`
/* ===== مساحة العمل (Workspace) ===== */
var WS={list:[],folders:[],cur:null,dirty:false,timer:0,filter:'all',folder:'all',q:'',facs:null,subjs:{},less:{},owner:false};
var WS_COLORS=['','#2563eb','#16a34a','#d97706','#dc2626','#9333ea'];
var WS_TEXT_COLS=['inherit','#dc2626','#2563eb','#16a34a','#9333ea','#ea580c','#737373'];
var WS_BG_COLS=['transparent','rgba(250,204,21,.45)','rgba(34,197,94,.28)','rgba(59,130,246,.24)','rgba(236,72,153,.24)','rgba(168,85,247,.22)'];
var WI={
  undo:'M3 7v6h6M3 13A9 9 0 1 0 6 6.3L3 9',
  redo:'M21 7v6h-6M21 13a9 9 0 1 1-3-6.7L21 9',
  heading:'M4 12h8M4 6v12M12 6v12M17 12l3-2v8',
  bold:'M6 4h8a4 4 0 0 1 0 8H6zM6 12h9a4 4 0 0 1 0 8H6z',
  italic:'M19 4h-9M14 20H5M15 4L9 20',
  under:'M6 3v7a6 6 0 0 0 12 0V3M4 21h16',
  strike:'M16 4H9a3 3 0 0 0-2.83 4M14 12a4 4 0 0 1 0 8H6M4 12h16',
  code:'M16 18l6-6-6-6M8 6l-6 6 6 6',
  color:'M4 20h16M7 16l5-12 5 12M9 12h6',
  hilite:'M9 11l-6 6v3h9l3-3M22 12l-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4',
  ul:'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
  ol:'M10 6h11M10 12h11M10 18h11M4 6h1v4M4 10h2M6 18H4c0-1 2-2 2-3s-1-1.5-2-1',
  check:'M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11',
  blocks:'M12 5v14M5 12h14',
  table:'M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18',
  link:'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71',
  rtl:'M17 4v16M21 8l-4-4-4 4M13 6H7a4 4 0 0 0 0 8h6',
  ltr:'M7 4v16M3 8l4-4 4 4M11 6h6a4 4 0 0 1 0 8h-6',
  clear:'M4 7V4h16v3M9 20h6M12 4v16M3 21L21 3',
  tag:'M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82zM7 7h.01',
  save:'M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2zM17 21v-8H7v8M7 3v5h8',
  print:'M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z',
  trash:'M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6',
  clip:'M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48',
  globe:'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 0v20M2 12h20',
  lock:'M19 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2zM7 11V7a5 5 0 0 1 10 0v4',
  img:'M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5zm5.5 5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm12.5 5l-5-5L5 21',
  up:'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12'
};

function wt(a,f,e){return tr({ar:a,fr:f,en:e});}
function wsApi(b){return post('/api/ws',b);}

function wsLang(){
  $('wsHi').innerHTML=ic('M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z');
  $('wsSub').textContent=wt('اكتب دروسك ونظّمها بالألوان والأدوات واربطها بالمواد أو احفظها مستقلة','Rédigez et organisez vos cours liés aux modules ou libres','Write and organize structured lessons, linked or standalone');
  $('wsNew').innerHTML=ic(I.plus)+'<span>'+wt('كتابة درس','Écrire un cours','Write lesson')+'</span>';
  $('wsNewMedia').innerHTML=ic(WI.up)+'<span>'+wt('رفع ملف / وسائط','Importer fichier / média','Upload file / media')+'</span>';
  $('wsBack').innerHTML=ic('M19 12H5M12 19l-7-7 7-7')+'<span>'+wt('رجوع','Retour','Back')+'</span>';
  $('wsSave').innerHTML=ic(WI.save)+'<span>'+wt('حفظ','Enregistrer','Save')+'</span>';
  $('wsPrint').innerHTML=ic(WI.print);$('wsPrint').title=wt('طباعة','Imprimer','Print');
  $('wsDel').innerHTML=ic(WI.trash);$('wsDel').title=wt('حذف','Supprimer','Delete');
  $('wsTitle').placeholder=wt('عنوان المشروع أو الدرس…','Titre du projet ou cours…','Project or lesson title…');
  $('wsCovBtn').innerHTML=ic(WI.img)+'<span>'+wt('صورة غلاف','Image de couverture','Cover image')+'</span>';
  $('wsCovChg').textContent=wt('تغيير','Changer','Change');
  $('wsCovDel').textContent=wt('إزالة','Supprimer','Remove');
  $('wsDrop').innerHTML=ic(WI.up)+'<b>'+wt('اضغط لاختيار ملف، صوت، فيديو، صورة أو PDF','Cliquez pour choisir un fichier, audio, vidéo ou PDF','Click to upload file, audio, video, image or PDF')+'</b><span>'+wt('الحد الأقصى 50MB لكل ملف','Max 50 Mo par fichier','Max 50MB per file')+'</span>';
  $('wsFilesTitle').textContent=wt('الملفات المرفقة (اختياري، حتى 50MB)','Pièces jointes (optionnel, max 50 Mo)','Attachments (optional, max 50MB)');
  $('wsAddFile').innerHTML=ic(WI.clip)+'<span>'+wt('إرفاق ملف','Joindre un fichier','Attach file')+'</span>';
  var b=document.querySelector('[data-p=ws]');
  if(b){b.innerHTML=ic('M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z')+'<span>Workspace</span>';b.title='Workspace';b.setAttribute('aria-label','Workspace');}
  wsDrawList();
}

/* شريط البحث */
(function(){
  var sbBox=$('wsSb');
  sbBox.innerHTML=ic('M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M21 21l-4.3-4.3')+'<input type="search" dir="auto" autocomplete="off"><button class="x" type="button" hidden></button>';
  var inp=sbBox.querySelector('input'),clr=sbBox.querySelector('.x');
  clr.innerHTML=ic(I.x);
  inp.oninput=function(){WS.q=inp.value;clr.hidden=!WS.q;wsDrawList();};
  clr.onclick=function(){WS.q='';inp.value='';clr.hidden=true;wsDrawList();inp.focus();};
})();

function wsShow(){
  $('wsHome').hidden=false;$('wsEd').hidden=true;
  wsApi({act:'list'}).then(function(r){WS.list=r.notes||[];WS.folders=r.folders||[];WS.owner=!!r.owner;wsDrawList();}).catch(function(){toast(T.fail);});
}

function wsStrip(html){
  var d=document.createElement('div');d.innerHTML=html||'';
  return (d.textContent||d.innerText||'').replace(/\s+/g,' ').trim();
}

function wsDrawFolders(){
  var box=$('wsFolders');if(!box)return;
  box.innerHTML='';
  var counts={0:0};
  WS.list.forEach(function(n){var f=Number(n.folder_id)||0;counts[f]=(counts[f]||0)+1;});
  btn(box,WS.folder==='all'?'on':'',esc(wt('كل المجلدات','Tous les dossiers','All folders'))+' ('+WS.list.length+')',function(){WS.folder='all';wsDrawList();});
  btn(box,WS.folder===0?'on':'',esc(wt('بدون مجلد','Sans dossier','Unfiled'))+' ('+(counts[0]||0)+')',function(){WS.folder=0;wsDrawList();});
  WS.folders.forEach(function(f){
    var on=WS.folder===f.id;
    btn(box,on?'on':'',esc(f.icon||'📁')+' '+esc(f.name)+' ('+(counts[f.id]||0)+')',function(){WS.folder=f.id;wsDrawList();});
    if(on){
      var ed=btn(box,'ws-fdel-btn','✎',function(){
        var nm=prompt(wt('اسم المجلد أو الدفتر:','Nom du dossier :', 'Folder name:'),f.name);
        if(!nm||!nm.trim())return;
        wsApi({act:'folder_save',id:f.id,name:nm.trim(),icon:f.icon||'📁'}).then(function(){wsShow();toast('✅');}).catch(function(){toast(T.fail);});
      });
      ed.title=wt('تعديل الاسم','Renommer','Rename');
      var dl=btn(box,'ws-fdel-btn','🗑',function(){
        if(!confirm(wt('حذف المجلد «'+f.name+'»؟ (ستبقى الدروس محفوظة بدون مجلد)','Supprimer ce dossier ?','Delete this folder?')))return;
        wsApi({act:'folder_delete',id:f.id}).then(function(){WS.folder='all';wsShow();toast('🗑️');}).catch(function(){toast(T.fail);});
      });
      dl.title=wt('حذف المجلد','Supprimer','Delete');
    }
  });
  btn(box,'','+ '+esc(wt('مجلد / دفتر جديد','Nouveau dossier','New folder')),function(){
    var nm=prompt(wt('اسم المجلد أو الدفتر الجديد (خاص بك فقط):','Nom du nouveau dossier (privé) :','New private folder name:'));
    if(!nm||!nm.trim())return;
    wsApi({act:'folder_save',name:nm.trim(),icon:'📁'}).then(function(r){
      if(r.folder){WS.folders.push(r.folder);WS.folder=r.folder.id;}
      wsDrawList();toast('✅');
    }).catch(function(){toast(T.fail);});
  });
}

function wsDrawList(){
  wsDrawFolders();
  var g=$('wsGrid'),fb=$('wsFilters');if(!g||!fb)return;
  fb.innerHTML='';g.innerHTML='';
  var subjs={};
  WS.list.forEach(function(n){if(n.subject_name)subjs[n.subject_name]=1;});
  var tabs=[['all',wt('الكل','Tout','All')],['note',wt('دروس مكتوبة','Cours écrits','Written lessons')],['media',wt('ملفات ووسائط','Fichiers & médias','Files & media')],['linked',wt('مرتبطة بدروس','Liés aux cours','Linked')],['free',wt('حر','Libre','Free')]];
  Object.keys(subjs).sort().forEach(function(s){tabs.push(['subj:'+s,s]);});
  tabs.forEach(function(t){
    btn(fb,WS.filter===t[0]?'on':'',esc(t[1]),function(){WS.filter=t[0];wsDrawList();});
  });

  var q=norm(WS.q),fmap={};
  WS.folders.forEach(function(f){fmap[f.id]=f;});
  var rows=WS.list.filter(function(n){
    var k=n.kind||'note',fid=Number(n.folder_id)||0;
    if(WS.folder!=='all'&&fid!==WS.folder)return false;
    if(WS.filter==='note'&&k!=='note')return false;
    if(WS.filter==='media'&&k!=='media')return false;
    if(WS.filter==='linked'&&!n.lesson_id&&!n.subject_id)return false;
    if(WS.filter==='free'&&(n.lesson_id||n.subject_id))return false;
    if(WS.filter.indexOf('subj:')===0&&n.subject_name!==WS.filter.slice(5))return false;
    if(q){
      var hay=norm([n.title,n.subject_name,n.lesson_name,wsStrip(n.preview)].join(' '));
      if(hay.indexOf(q)<0)return false;
    }
    return true;
  });

  if(!rows.length){
    el(g,'p','mut none',esc(WS.list.length?T.none:wt('لا توجد مشاريع بعد. اختر «كتابة درس» أو «رفع ملف» للبدء!','Aucun projet pour le moment.','No projects yet. Start by writing a lesson or uploading a file!')));
    return;
  }
  rows.forEach(function(n,i){
    var path=[n.subject_name,n.lesson_name].filter(Boolean).join(' › ');
    var badge=path?esc(path):wt('حر','Libre','Free');
    var fol=fmap[Number(n.folder_id)||0];
    var folTxt=fol?(esc(fol.icon||'📁')+' '+esc(fol.name)+' · '):'';
    var vis=n.is_public?'🌍 ':'🔒 ';
    var kBadge=(n.kind==='media'?'📎 ':n.kind==='mindmap'?'🧠 ':'📝 ');
    var fs=Array.isArray(n.files)?n.files:[];
    var cov=n.cover?'<img class="ws-card-cov" src="'+esc(n.cover)+'" alt="">':'';
    var dt=new Date(Number(n.updated)||Date.now()).toLocaleDateString(lang==='ar'?'ar-DZ':lang);
    var c=btn(g,'ws-card'+(n.color?' col':''),
      '<span class="ws-bar-top"'+(n.color?' style="background:'+esc(n.color)+'"':'')+'></span>'+
      cov+
      '<div><b dir="auto">'+vis+kBadge+esc(n.title)+'</b><div class="ws-prev" dir="auto">'+esc(wsStrip(n.preview)||(fs.length?fs.map(function(f){return f.name;}).join(', '):'—'))+'</div></div>'+
      '<div class="ws-foot"><span class="ws-tag" dir="auto">'+folTxt+badge+(fs.length?' · 📎'+fs.length:'')+'</span><span>'+esc(dt)+'</span></div>',
      function(){hap('tap');wsOpen(n.id);});
    c.style.setProperty('--i',Math.min(i,12));
  });
}

/* ===== فتح / إنشاء درس في المحرر ===== */
$('wsNew').onclick=function(){hap('tap');wsOpen(0,'note');};
$('wsNewMedia').onclick=function(){hap('tap');wsOpen(0,'media');};
$('wsBack').onclick=function(){
  clearTimeout(WS.timer);
  if(WS.dirty&&$('wsTitle').value.trim())wsSaveNow(true);
  $('wsEd').hidden=true;$('wsHome').hidden=false;
  wsShow();
};
$('wsLinkToggle').onclick=function(){$('wsLinkPanel').hidden=!$('wsLinkPanel').hidden;};

function wsOpen(id,kind){
  $('wsHome').hidden=true;$('wsEd').hidden=false;$('wsLinkPanel').hidden=true;
  WS.dirty=false;$('wsStat').textContent='';
  if(!id){
    var defFol=typeof WS.folder==='number'?WS.folder:0;
    WS.cur={id:0,title:'',content:'',faculty_id:'',faculty_name:'',dept:'',subject_id:'',subject_name:'',lesson_id:'',lesson_name:'',color:'',cover:'',kind:kind||'note',folder_id:defFol,is_public:0,files:[]};
    wsBindNote();
    $('wsTitle').focus();
    return;
  }
  $('wsStat').textContent=T.load;
  wsApi({act:'get',id:id}).then(function(r){
    WS.cur=r.note;
    wsBindNote();
    $('wsStat').textContent='';
  }).catch(function(){toast(T.fail);$('wsBack').click();});
}

function wsBindNote(){
  var n=WS.cur,isMedia=n.kind==='media';
  n.files=Array.isArray(n.files)?n.files:[];
  $('wsTitle').value=n.title||'';
  $('wsPage').innerHTML=n.content||'';
  $('wsTbWrap').hidden=isMedia;
  $('wsDrop').hidden=!isMedia;
  $('wsFilesHd').hidden=isMedia;
  $('wsPage').style.minHeight=isMedia?'90px':'360px';
  $('wsPage').dataset.ph=isMedia
    ?wt('وصف قصير للملف أو الوسائط (اختياري)…','Description courte (optionnel)…','Short description (optional)…')
    :wt('ابدأ كتابة درسك هنا…','Commencez à écrire votre cours ici…','Start writing your lesson here…');
  wsDrawColors();
  wsDrawCover();
  wsDrawFolderSel();
  wsDrawPub();
  wsDrawMode();
  wsDrawFiles();
  wsUpdateCounts();
  wsSyncCheckboxes();
  if(n.faculty_id||n.subject_id||n.lesson_id)wsLoadFacs(true);
  wsUpdateLinkLabel();
}

function wsDrawCover(){
  var cov=WS.cur.cover||'';
  $('wsCovBox').hidden=!cov;
  $('wsCovBtn').hidden=!!cov;
  if(cov)$('wsCovImg').src=cov;
}
$('wsCovBtn').onclick=function(){$('wsCovIn').click();};
$('wsCovChg').onclick=function(){$('wsCovIn').click();};
$('wsCovDel').onclick=function(){WS.cur.cover='';wsDrawCover();wsMarkDirty();};
$('wsCovIn').onchange=function(){
  var file=$('wsCovIn').files&&$('wsCovIn').files[0];
  $('wsCovIn').value='';
  if(!file)return;
  var fd=new FormData();fd.append('file',file);
  $('wsCovBtn').disabled=true;
  fetch('/api/ws-upload',{method:'POST',headers:{authorization:'Bearer '+TOK},body:fd})
  .then(function(r){return r.json().then(function(j){if(!r.ok)throw j;return j.file;});})
  .then(function(f){
    $('wsCovBtn').disabled=false;
    WS.cur.cover=f.url;wsDrawCover();wsMarkDirty();toast('✅');
  }).catch(function(e){$('wsCovBtn').disabled=false;toast((e&&e.msg)||T.fail);});
};
$('wsDrop').onclick=function(){$('wsFileIn').click();};

function wsDrawFolderSel(){
  var s=$('wsFolder');if(!s)return;
  s.innerHTML='<option value="0">'+esc(wt('بدون مجلد','Sans dossier','No folder'))+'</option>';
  WS.folders.forEach(function(f){
    var o=document.createElement('option');o.value=String(f.id);o.textContent=(f.icon||'📁')+' '+f.name;
    s.appendChild(o);
  });
  s.value=String(Number(WS.cur.folder_id)||0);
}
$('wsFolder').onchange=function(){WS.cur.folder_id=Number($('wsFolder').value)||0;wsMarkDirty();};

function wsDrawPub(){
  var b=$('wsPubBtn'),pub=!!WS.cur.is_public;
  b.classList.toggle('on',pub);
  b.innerHTML=ic(pub?WI.globe:WI.lock)+'<span>'+esc(pub?wt('عام (منشور في Feed)','Public (Feed)','Public (Feed)'):wt('خاص','Privé','Private'))+'</span>';
  var sb=$('wsSiteBtn');
  if(sb){
    sb.hidden=!WS.owner;
    if(WS.owner){
      var asSite=WS.cur.as_site!==undefined?!!WS.cur.as_site:(WS.cur.author==='sinusale');
      WS.cur.as_site=asSite?1:0;
      sb.classList.toggle('on',asSite);
      sb.innerHTML=(asSite?'<img src="/sinusale-icon" alt="" style="width:16px;height:16px;border-radius:50%;object-fit:cover">':ic(I.user))+'<span>'+esc(asSite?wt('بحساب sinusale','Compte sinusale','As sinusale'):wt('بحسابي الشخصي','Mon compte','My account'))+'</span>';
    }
  }
}
$('wsPubBtn').onclick=function(){
  WS.cur.is_public=WS.cur.is_public?0:1;
  wsDrawPub();hap('tap');wsMarkDirty();
};
if($('wsSiteBtn'))$('wsSiteBtn').onclick=function(){
  WS.cur.as_site=WS.cur.as_site?0:1;
  wsDrawPub();hap('tap');wsMarkDirty();
};

function wsDrawFiles(){
  var box=$('wsFileList');box.innerHTML='';
  (WS.cur.files||[]).forEach(function(f,idx){
    var item=el(box,'div','ws-fitem'),m=String(f.mime||''),url=esc(f.url),nm=esc(f.name||'file');
    if(m.indexOf('image/')===0)item.insertAdjacentHTML('beforeend','<img src="'+url+'" alt="'+nm+'">');
    else if(m.indexOf('audio/')===0)item.insertAdjacentHTML('beforeend','<audio controls src="'+url+'"></audio>');
    else if(m.indexOf('video/')===0)item.insertAdjacentHTML('beforeend','<video controls src="'+url+'"></video>');
    var row=el(item,'div','ws-frow','<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600">📎 '+nm+'</span><div style="display:flex;align-items:center;gap:6px;flex:none"><a class="ws-dl" href="'+url+'" target="_blank" rel="noopener" download="'+nm+'">⬇ '+esc(wt('تحميل','Télécharger','Download'))+'</a></div>');
    var del=btn(row.lastChild,'ws-fdel',ic(I.x),function(){
      WS.cur.files.splice(idx,1);wsDrawFiles();wsMarkDirty();
    });
    del.title=wt('إزالة','Supprimer','Remove');
  });
}

$('wsAddFile').onclick=function(){$('wsFileIn').click();};
$('wsFileIn').onchange=function(){
  var files=Array.prototype.slice.call($('wsFileIn').files||[]);
  $('wsFileIn').value='';
  if(!files.length)return;
  $('wsAddFile').disabled=true;
  Promise.all(files.map(function(file){
    var fd=new FormData();fd.append('file',file);
    return fetch('/api/ws-upload',{method:'POST',headers:{authorization:'Bearer '+TOK},body:fd})
      .then(function(r){return r.json().then(function(j){if(!r.ok)throw j;return j.file;});});
  })).then(function(added){
    $('wsAddFile').disabled=false;
    WS.cur.files=(WS.cur.files||[]).concat(added);
    wsDrawFiles();wsMarkDirty();toast('✅');
  }).catch(function(e){
    $('wsAddFile').disabled=false;
    toast((e&&e.msg)||T.fail);
  });
};

function wsDrawColors(){
  var box=$('wsCols');box.innerHTML='';
  WS_COLORS.forEach(function(col){
    var b=btn(box,'ws-cdot'+(WS.cur.color===col?' on':''),'',function(){
      WS.cur.color=col;wsDrawColors();wsMarkDirty();
    });
    if(col)b.style.background=col;
    b.title=col||wt('افتراضي','Défaut','Default');
  });
}

function wsDrawMode(){
  var m=$('wsMode'),linked=!!(WS.cur.faculty_id||WS.cur.subject_id||WS.cur.lesson_id);
  m.innerHTML='';
  btn(m,!linked?'on':'',esc(wt('حر (بعنوان)','Libre (sans cours)','Free')),function(){
    WS.cur.faculty_id='';WS.cur.faculty_name='';WS.cur.dept='';WS.cur.subject_id='';WS.cur.subject_name='';WS.cur.lesson_id='';WS.cur.lesson_name='';
    $('wsLinkBox').hidden=true;$('wsTheoryBtn').hidden=true;
    wsDrawMode();wsUpdateLinkLabel();wsMarkDirty();
  });
  btn(m,linked?'on':'',esc(wt('ربط بدرس','Lier à un cours','Link to lesson')),function(){
    $('wsLinkBox').hidden=false;
    if(!WS.cur.faculty_id)WS.cur.faculty_id='_pick';
    wsDrawMode();wsLoadFacs(false);
  });
  $('wsLinkBox').hidden=!linked;
}

function wsUpdateLinkLabel(){
  var n=WS.cur,p=[n.faculty_name,n.subject_name,n.lesson_name].filter(Boolean).join(' › ');
  var lbl=p||wt('حر (اضغط للربط بدرس)','Libre (cliquer pour lier)','Free (click to link)');
  $('wsLinkToggle').innerHTML=ic(WI.tag)+'<span dir="auto">'+esc(lbl)+'</span>';
  $('wsLinkLabel').textContent=p||wt('مشروع حر','Projet libre','Free project');
}

/* ===== فلترة الكلية ← السنة ← المادة ← الدرس من Supabase ===== */
function wsLoadFacs(preserve){
  var fSel=$('wsFac');
  function fill(list){
    fSel.innerHTML='<option value="">'+esc(wt('اختر الكلية…','Faculté…','Faculty…'))+'</option>';
    list.forEach(function(f){
      var nm=lang==='ar'?f.name_ar:lang==='fr'?f.name_fr:f.name_en;
      var o=document.createElement('option');o.value=f.id;o.textContent=nm;o.dataset.years=f.years_count||6;
      fSel.appendChild(o);
    });
    if(preserve&&WS.cur.faculty_id&&WS.cur.faculty_id!=='_pick'){
      fSel.value=WS.cur.faculty_id;
      wsFillDepts(true);
    }else{
      $('wsDept').innerHTML='<option value="">'+esc(wt('السنة…','Année…','Year…'))+'</option>';$('wsDept').disabled=true;
      $('wsSubj').innerHTML='<option value="">'+esc(wt('المادة…','Module…','Subject…'))+'</option>';$('wsSubj').disabled=true;
      $('wsLes').innerHTML='<option value="">'+esc(wt('الدرس…','Cours…','Lesson…'))+'</option>';$('wsLes').disabled=true;
    }
  }
  if(WS.facs)return fill(WS.facs);
  sb('faculties?select=id,name_ar,name_fr,name_en,years_count&order=sort_order.asc').then(function(r){
    WS.facs=r||[];fill(WS.facs);
  }).catch(function(){toast(T.fail);});
}

function wsFillDepts(preserve){
  var fSel=$('wsFac'),dSel=$('wsDept'),opt=fSel.options[fSel.selectedIndex];
  var yrs=Number(opt&&opt.dataset.years)||6;
  var depts=['first','second','third','fourth','fifth','sixth'].slice(0,yrs);
  dSel.innerHTML='<option value="">'+esc(wt('اختر السنة…','Année…','Year…'))+'</option>';
  depts.forEach(function(d,i){
    var o=document.createElement('option');o.value=d;
    o.textContent=lang==='ar'?['الأولى','الثانية','الثالثة','الرابعة','الخامسة','السادسة'][i]:(lang==='fr'?'Année ':'Year ')+(i+1);
    dSel.appendChild(o);
  });
  dSel.disabled=!fSel.value;
  if(preserve&&WS.cur.dept){dSel.value=WS.cur.dept;wsFillSubjs(true);}
  else{$('wsSubj').disabled=true;$('wsLes').disabled=true;}
}

function wsFillSubjs(preserve){
  var fid=$('wsFac').value,dept=$('wsDept').value,sSel=$('wsSubj');
  if(!fid||!dept){sSel.disabled=true;return;}
  var key=fid+':'+dept;
  function fill(list){
    sSel.innerHTML='<option value="">'+esc(wt('اختر المادة…','Module…','Subject…'))+'</option>';
    list.forEach(function(s){var o=document.createElement('option');o.value=s.id;o.textContent=s.name;sSel.appendChild(o);});
    sSel.disabled=false;
    if(preserve&&WS.cur.subject_id){sSel.value=WS.cur.subject_id;wsFillLess(true);}
    else $('wsLes').disabled=true;
  }
  if(WS.subjs[key])return fill(WS.subjs[key]);
  sb('subjects?select=id,name&faculty_id=eq.'+encodeURIComponent(fid)+'&department=eq.'+encodeURIComponent(dept)+'&order=name.asc')
  .then(function(r){WS.subjs[key]=r||[];fill(WS.subjs[key]);}).catch(function(){toast(T.fail);});
}

function wsFillLess(preserve){
  var sid=$('wsSubj').value,lSel=$('wsLes');
  if(!sid){lSel.disabled=true;return;}
  function fill(list){
    lSel.innerHTML='<option value="">'+esc(wt('اختر الدرس…','Cours…','Lesson…'))+'</option>';
    list.forEach(function(l){
      var o=document.createElement('option');o.value=l.id;o.textContent=l.name;o.dataset.th=l.has_theory?'1':'';
      lSel.appendChild(o);
    });
    lSel.disabled=false;
    if(preserve&&WS.cur.lesson_id){
      lSel.value=WS.cur.lesson_id;
      var sel=lSel.options[lSel.selectedIndex];
      $('wsTheoryBtn').hidden=!(sel&&sel.dataset.th);
    }
  }
  if(WS.less[sid])return fill(WS.less[sid]);
  sb('lessons?select=id,name,has_theory&subject_id=eq.'+encodeURIComponent(sid)+'&order=sort_order.asc,name.asc')
  .then(function(r){WS.less[sid]=r||[];fill(WS.less[sid]);}).catch(function(){toast(T.fail);});
}

$('wsFac').onchange=function(){
  var o=$('wsFac').options[$('wsFac').selectedIndex];
  WS.cur.faculty_id=$('wsFac').value;WS.cur.faculty_name=$('wsFac').value?o.textContent:'';
  WS.cur.dept='';WS.cur.subject_id='';WS.cur.subject_name='';WS.cur.lesson_id='';WS.cur.lesson_name='';
  $('wsTheoryBtn').hidden=true;wsFillDepts(false);wsUpdateLinkLabel();wsMarkDirty();
};
$('wsDept').onchange=function(){
  WS.cur.dept=$('wsDept').value;WS.cur.subject_id='';WS.cur.subject_name='';WS.cur.lesson_id='';WS.cur.lesson_name='';
  $('wsTheoryBtn').hidden=true;wsFillSubjs(false);wsUpdateLinkLabel();wsMarkDirty();
};
$('wsSubj').onchange=function(){
  var o=$('wsSubj').options[$('wsSubj').selectedIndex];
  WS.cur.subject_id=$('wsSubj').value;WS.cur.subject_name=$('wsSubj').value?o.textContent:'';
  WS.cur.lesson_id='';WS.cur.lesson_name='';
  $('wsTheoryBtn').hidden=true;wsFillLess(false);wsUpdateLinkLabel();wsMarkDirty();
};
$('wsLes').onchange=function(){
  var o=$('wsLes').options[$('wsLes').selectedIndex];
  WS.cur.lesson_id=$('wsLes').value;WS.cur.lesson_name=$('wsLes').value?o.textContent:'';
  $('wsTheoryBtn').hidden=!(o&&o.dataset.th);
  wsUpdateLinkLabel();wsMarkDirty();
};
$('wsTheoryBtn').onclick=function(){
  var lid=WS.cur.lesson_id;if(!lid)return;
  $('wsTheoryBtn').disabled=true;
  sb('lessons?select=theory&id=eq.'+encodeURIComponent(lid)).then(function(r){
    $('wsTheoryBtn').disabled=false;
    var th=r&&r[0]&&r[0].theory;if(!th)return;
    var div=document.createElement('div');div.className='ws-callout info';
    div.innerHTML='<span>📘</span><div dir="auto">'+esc(th).replace(/\n/g,'<br>')+'</div>';
    $('wsPage').appendChild(div);
    wsMarkDirty();toast('✅');
  }).catch(function(){$('wsTheoryBtn').disabled=false;toast(T.fail);});
};

/* ===== شريط أدوات المحرر (أيقونات SVG في سطر واحد) ===== */
(function(){
  var wrap=document.querySelector('.ws-tb-wrap'),tb=$('wsTb'),pop=null;
  function closePop(){if(pop){pop.remove();pop=null;}}
  document.addEventListener('click',function(e){if(pop&&!wrap.contains(e.target))closePop();});
  function exec(cmd,val){$('wsPage').focus();document.execCommand(cmd,false,val===undefined?null:val);wsMarkDirty();}
  function insertHtml(html){
    $('wsPage').focus();
    if(document.queryCommandSupported&&document.queryCommandSupported('insertHTML'))document.execCommand('insertHTML',false,html);
    else $('wsPage').insertAdjacentHTML('beforeend',html);
    wsSyncCheckboxes();wsMarkDirty();
  }
  function add(iconPath,title,fn){var b=btn(tb,'',ic(iconPath),function(e){e.stopPropagation();closePop();fn(b);});b.title=title;b.setAttribute('aria-label',title);return b;}
  function openPop(b,col){
    pop=el(wrap,'div','ws-pop'+(col?' col':''));
    var x=b.offsetLeft-tb.scrollLeft;
    pop.style.left=Math.max(8,Math.min(x,wrap.clientWidth-190))+'px';
    return pop;
  }
  function sep(){el(tb,'span','sep');}

  add(WI.undo,wt('تراجع','Annuler','Undo'),function(){exec('undo');});
  add(WI.redo,wt('إعادة','Rétablir','Redo'),function(){exec('redo');});
  sep();
  add(WI.heading,wt('العناوين','Titres','Headings'),function(b){
    var p=openPop(b,true);
    [['<h1>',wt('عنوان رئيسي H1','Titre 1','Heading 1')],['<h2>',wt('عنوان فرعي H2','Titre 2','Heading 2')],['<h3>',wt('عنوان صغير H3','Titre 3','Heading 3')],['<p>',wt('فقرة عادية','Paragraphe','Paragraph')]].forEach(function(it){
      btn(p,'ws-mi',esc(it[1]),function(e){e.stopPropagation();closePop();exec('formatBlock',it[0]);});
    });
  });
  add(WI.bold,wt('عريض','Gras','Bold'),function(){exec('bold');});
  add(WI.italic,wt('مائل','Italique','Italic'),function(){exec('italic');});
  add(WI.under,wt('تحته خط','Souligné','Underline'),function(){exec('underline');});
  add(WI.strike,wt('يتوسطه خط','Barré','Strikethrough'),function(){exec('strikeThrough');});
  add(WI.code,wt('كود','Code','Code'),function(){var s=getSelection().toString();if(s)insertHtml('<code>'+esc(s)+'</code>&nbsp;');});
  sep();
  add(WI.color,wt('لون النص','Couleur du texte','Text color'),function(b){
    var p=openPop(b,false);
    WS_TEXT_COLS.forEach(function(c){
      var s=btn(p,'ws-sw','',function(e){e.stopPropagation();closePop();exec('foreColor',c==='inherit'?getComputedStyle(document.body).color:c);});
      s.style.background=c==='inherit'?'var(--ink)':c;
    });
  });
  add(WI.hilite,wt('لون التمييز','Surlignage','Highlight'),function(b){
    var p=openPop(b,false);
    WS_BG_COLS.forEach(function(c){
      var s=btn(p,'ws-sw','',function(e){e.stopPropagation();closePop();exec('hiliteColor',c);});
      s.style.background=c==='transparent'?'var(--bg)':c;
    });
  });
  sep();
  add(WI.ul,wt('قائمة نقطية','Liste à puces','Bullet list'),function(){exec('insertUnorderedList');});
  add(WI.ol,wt('قائمة مرقمة','Liste numérotée','Numbered list'),function(){exec('insertOrderedList');});
  add(WI.check,wt('قائمة مهام','Tâche','Checklist'),function(){
    insertHtml('<div class="ws-todo"><input type="checkbox"><span dir="auto">'+wt('عنصر مهمة…','Tâche…','Task item…')+'</span></div>');
  });
  sep();
  add(WI.blocks,wt('إدراج صندوق / اقتباس','Blocs','Insert block'),function(b){
    var p=openPop(b,true);
    btn(p,'ws-mi','💡 '+esc(wt('ملاحظة طبية','Note','Callout note')),function(e){e.stopPropagation();closePop();insertHtml('<div class="ws-callout info"><span>💡</span><div dir="auto">'+wt('ملاحظة مهمة…','Note importante…','Important note…')+'</div></div><p><br></p>');});
    btn(p,'ws-mi','⚠️ '+esc(wt('تحذير سريري','Attention','Warning')),function(e){e.stopPropagation();closePop();insertHtml('<div class="ws-callout warn"><span>⚠️</span><div dir="auto">'+wt('تنبيه سريري…','Attention…','Clinical warning…')+'</div></div><p><br></p>');});
    btn(p,'ws-mi','✅ '+esc(wt('خلاصة ذهبية','Point clé','Clinical pearl')),function(e){e.stopPropagation();closePop();insertHtml('<div class="ws-callout ok"><span>✅</span><div dir="auto">'+wt('نقطة ذهبية…','Point clé…','Key pearl…')+'</div></div><p><br></p>');});
    btn(p,'ws-mi','❝ '+esc(wt('اقتباس','Citation','Quote')),function(e){e.stopPropagation();closePop();exec('formatBlock','<blockquote>');});
    btn(p,'ws-mi','— '+esc(wt('خط فاصل','Séparateur','Divider')),function(e){e.stopPropagation();closePop();insertHtml('<hr><p><br></p>');});
  });
  add(WI.table,wt('إدراج جدول','Tableau','Insert table'),function(){
    insertHtml('<table><thead><tr><th>'+wt('العنصر','Élément','Item')+'</th><th>'+wt('التفاصيل','Détails','Details')+'</th><th>'+wt('ملاحظة','Note','Note')+'</th></tr></thead><tbody><tr><td><br></td><td><br></td><td><br></td></tr><tr><td><br></td><td><br></td><td><br></td></tr></tbody></table><p><br></p>');
  });
  add(WI.link,wt('رابط','Lien','Link'),function(){
    var u=prompt('URL (https://...):','https://');
    if(u&&/^https?:\/\//i.test(u))exec('createLink',u);
  });
  sep();
  add(WI.rtl,wt('يمين لليسار','Droite à gauche','RTL'),function(){$('wsPage').dir='rtl';exec('justifyRight');});
  add(WI.ltr,wt('يسار لليمين','Gauche à droite','LTR'),function(){$('wsPage').dir='ltr';exec('justifyLeft');});
  add(WI.clear,wt('مسح التنسيق','Effacer le format','Clear formatting'),function(){exec('removeFormat');});
})();

function wsSyncCheckboxes(){
  Array.prototype.forEach.call($('wsPage').querySelectorAll('.ws-todo input[type=checkbox]'),function(cb){
    cb.checked=cb.hasAttribute('checked');
    cb.onchange=function(){
      if(cb.checked)cb.setAttribute('checked','');else cb.removeAttribute('checked');
      cb.parentNode.classList.toggle('done',cb.checked);
      wsMarkDirty();
    };
  });
}

function wsUpdateCounts(){
  var t=($('wsPage').textContent||'').trim();
  var words=t?t.split(/\s+/).length:0;
  $('wsCounts').textContent=words+' '+wt('كلمة','mots','words')+' · '+t.length+' '+wt('حرف','car.','chars');
}

function wsMarkDirty(){
  WS.dirty=true;
  $('wsStat').textContent=wt('غير محفوظ…','Non enregistré…','Unsaved…');
  wsUpdateCounts();
  clearTimeout(WS.timer);
  if($('wsTitle').value.trim())WS.timer=setTimeout(function(){wsSaveNow(true);},2000);
}

function wsSaveNow(quiet){
  var title=$('wsTitle').value.trim();
  if(!title){
    if(!quiet){toast(wt('اكتب عنواناً للدرس أولاً','Entrez un titre d’abord','Enter a title first'));$('wsTitle').focus();}
    return;
  }
  clearTimeout(WS.timer);
  $('wsStat').textContent=wt('جارٍ الحفظ…','Enregistrement…','Saving…');
  var n=WS.cur;
  wsApi({
    act:'save',id:n.id||0,title:title,content:$('wsPage').innerHTML,
    faculty_id:n.faculty_id==='_pick'?'':n.faculty_id,faculty_name:n.faculty_name||'',
    dept:n.dept||'',subject_id:n.subject_id||'',subject_name:n.subject_name||'',
    lesson_id:n.lesson_id||'',lesson_name:n.lesson_name||'',color:n.color||'',
    cover:n.cover||'',kind:n.kind||'note',folder_id:Number(n.folder_id)||0,is_public:n.is_public?1:0,as_site:n.as_site?1:0,files:n.files||[],photo:get('uphoto')
  }).then(function(r){
    WS.cur=r.note;WS.dirty=false;
    $('wsStat').textContent=wt('تم الحفظ ✓','Enregistré ✓','Saved ✓');
    if(!quiet){hap('tap');toast('✅');}
  }).catch(function(){$('wsStat').textContent='❌';if(!quiet)toast(T.fail);});
}

$('wsTitle').oninput=wsMarkDirty;
$('wsPage').oninput=wsMarkDirty;
$('wsSave').onclick=function(){wsSaveNow(false);};
$('wsDel').onclick=function(){
  if(!WS.cur||!WS.cur.id){$('wsBack').click();return;}
  if(!confirm(wt('حذف هذا الدرس؟','Supprimer ce cours ?','Delete this lesson?')))return;
  wsApi({act:'delete',id:WS.cur.id}).then(function(){toast('🗑️');WS.dirty=false;$('wsEd').hidden=true;$('wsHome').hidden=false;wsShow();}).catch(function(){toast(T.fail);});
};
$('wsPrint').onclick=function(){
  var w=window.open('','_blank');if(!w)return;
  var n=WS.cur||{},cov=n.cover?'<img style="max-width:100%;max-height:320px;object-fit:contain;border-radius:10px;border:1px solid #e2e8f0;margin-bottom:14px" src="'+esc(n.cover)+'">':'';
  w.document.write('<!doctype html><html dir="'+esc($('wsPage').dir||'auto')+'"><head><meta charset="utf-8"><title>'+esc($('wsTitle').value)+' — sinusale</title><style>body{font-family:Inter,"IBM Plex Sans Arabic",sans-serif;max-width:820px;margin:24px auto;padding:0 18px;line-height:1.7;color:#111;position:relative}table{width:100%;border-collapse:collapse}th,td{border:1px solid #ccc;padding:6px 10px}.ws-callout{padding:10px;border:1px solid #ddd;border-radius:8px;margin:10px 0}.wm{position:fixed;inset:0;display:grid;place-items:center;pointer-events:none;z-index:0;opacity:.06;font-size:96px;font-weight:800;letter-spacing:8px;transform:rotate(-28deg);color:#000}.brand{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #111;padding-bottom:8px;margin-bottom:16px;font-size:12px;color:#555}.brand b{color:#111;font-size:14px}</style></head><body><div class="wm">sinusale</div><div class="brand"><b>sinusale</b><span>'+esc($('wsLinkLabel').textContent||'')+'</span></div>'+cov+'<h1>'+esc($('wsTitle').value)+'</h1>'+$('wsPage').innerHTML+'</body></html>');
  w.document.close();w.print();
};
document.addEventListener('keydown',function(e){
  if(!$('wsEd').hidden&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s'){e.preventDefault();wsSaveNow(false);}
});
`;
