/* workspace-page.js : تبويبة Workspace — محرر دروس منظم مع ربط بقاعدة الدروس أو بدون فلترة */
export const WS_CSS = String.raw`
#p-ws{overflow:hidden}
#wsHome,#wsEd{height:100%;overflow:auto;-webkit-overflow-scrolling:touch}
#wsHome button,#wsEd button{border-radius:8px}
.wsh{display:flex;align-items:center;gap:14px;margin:2px 0 6px}
.wsh .hi{width:48px;height:48px;border-radius:10px;border:1px solid var(--line);background:var(--soft);display:grid;place-items:center;flex:none}
.wsh .hi svg{width:22px;height:22px}
.wst{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:14px 0 8px}
.wst .sbox input{border-radius:8px}
#wsNew{display:inline-flex;align-items:center;gap:7px;padding:8px 15px;font-weight:600}
.wsf{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0 4px}
.wsf button{font-size:12px;padding:4px 12px;font-weight:600}
.ws-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px;margin-top:14px}
.ws-card{position:relative;display:flex;flex-direction:column;justify-content:space-between;gap:10px;min-height:142px;padding:16px;border-radius:12px;text-align:start;background:var(--card);border:1px solid var(--line);overflow:hidden;animation:rise .4s var(--ease) backwards}
.ws-card:hover{border-color:var(--mut);transform:translateY(-2px);box-shadow:0 10px 24px -16px rgba(0,0,0,.3)}
.ws-bar-top{position:absolute;top:0;left:0;right:0;height:3px;background:var(--ink);opacity:.15}
.ws-card.col .ws-bar-top{opacity:1}
.ws-card b{font-size:15.5px;display:block;line-height:1.35}
.ws-prev{font-size:12.5px;color:var(--mut);display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;margin-top:4px;line-height:1.5}
.ws-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:10px;border-top:1px solid var(--line);font-size:11.5px;color:var(--mut)}
.ws-tag{display:inline-flex;align-items:center;gap:4px;max-width:72%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:2px 8px;border-radius:6px;background:var(--soft);color:var(--ink);font-size:11px;font-weight:600}

/* ===== المحرر ===== */
#wsEd{display:flex;flex-direction:column;overflow:hidden}
.ws-top{display:flex;align-items:center;gap:8px;padding:8px 14px;border-bottom:1px solid var(--line);background:var(--side);flex:none;flex-wrap:wrap}
.ws-top .sp{flex:1}
.ws-top button{display:inline-flex;align-items:center;gap:5px;padding:5px 11px;font-size:12.5px;font-weight:600}
.ws-stat{font-size:12px;color:var(--mut)}
.ws-meta{padding:12px 16px;border-bottom:1px solid var(--line);background:var(--card);flex:none}
.ws-meta-in{max-width:900px;margin:0 auto;display:flex;flex-direction:column;gap:10px}
.ws-title-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
#wsTitle{flex:1;min-width:200px;border:0;background:transparent;font-size:21px;font-weight:700;padding:4px 0;outline:0;color:var(--ink)}
.ws-cols{display:flex;gap:5px;align-items:center}
.ws-cdot{width:18px;height:18px;padding:0!important;border-radius:50%!important;border:2px solid var(--line)!important;background:var(--soft)}
.ws-cdot.on{box-shadow:0 0 0 2px var(--ink);border-color:var(--bg)!important}
.ws-link-bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:12.5px}
.ws-mode{display:inline-flex;border:1px solid var(--line);border-radius:8px;padding:2px;background:var(--soft)}
.ws-mode button{border:0;background:transparent;padding:4px 10px;font-size:12px;font-weight:600;border-radius:6px}
.ws-mode button.on{background:var(--ink);color:var(--bg)}
.ws-filters{display:flex;gap:8px;flex-wrap:wrap;align-items:center;width:100%}
.ws-filters select{padding:6px 10px;border:1px solid var(--line);border-radius:8px;background:var(--bg);color:var(--ink);font:inherit;font-size:12.5px;max-width:220px}
#wsTheoryBtn{font-size:12px;padding:5px 10px}

/* شريط الأدوات */
.ws-tb{display:flex;align-items:center;gap:3px;flex-wrap:wrap;padding:6px 14px;border-bottom:1px solid var(--line);background:var(--side);flex:none;position:relative}
.ws-tb button{position:relative;min-width:30px;height:30px;padding:0 7px;border:1px solid transparent;background:transparent;border-radius:6px;font-size:12.5px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;gap:4px;color:var(--ink)}
.ws-tb button:hover{background:var(--soft);border-color:var(--line)}
.ws-tb button.on{background:var(--ink);color:var(--bg)}
.ws-tb svg{width:15px;height:15px}
.ws-tb .sep{width:1px;height:18px;background:var(--line);margin:0 4px}
.ws-pop{position:absolute;top:100%;z-index:15;margin-top:4px;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:8px;box-shadow:0 12px 30px -10px rgba(0,0,0,.3);display:flex;gap:6px;flex-wrap:wrap;max-width:240px}
.ws-sw{width:24px!important;height:24px!important;min-width:24px!important;padding:0!important;border-radius:50%!important;border:1px solid var(--line)!important}

/* مساحة الكتابة */
.ws-scroll{flex:1;min-height:0;overflow:auto;padding:18px 16px 60px;background:var(--bg)}
.ws-page{max-width:860px;margin:0 auto;min-height:420px;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:24px 28px;outline:0;font-size:15px;line-height:1.75;word-break:break-word}
.ws-page:empty::before{content:attr(data-ph);color:var(--mut);pointer-events:none}
.ws-page h1{font-size:24px;margin:16px 0 8px}
.ws-page h2{font-size:19px;margin:14px 0 6px}
.ws-page h3{font-size:16px;margin:12px 0 4px}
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
.ws-foot-bar{display:flex;align-items:center;justify-content:space-between;padding:6px 16px;border-top:1px solid var(--line);background:var(--side);font-size:11.5px;color:var(--mut);flex:none}
@media(max-width:700px){
  .ws-page{padding:16px 14px;border-radius:12px}
  .ws-meta{padding:10px 12px}
  .ws-tb{padding:5px 8px}
  .ws-filters select{max-width:none;flex:1 1 140px}
}
`;

export const WS_HTML = String.raw`
<div id="wsHome"><div class="wrap">
  <div class="wsh"><span class="hi" id="wsHi"></span><div><h1 id="wsH">Workspace</h1><div class="mut sub" id="wsSub"></div></div></div>
  <div class="wst"><div class="sbox" id="wsSb"></div><button id="wsNew" class="solid"></button></div>
  <div class="wsf" id="wsFilters"></div>
  <div class="ws-grid" id="wsGrid"></div>
</div></div>
<div id="wsEd" hidden>
  <div class="ws-top">
    <button id="wsBack"></button>
    <span class="ws-stat" id="wsStat"></span>
    <span class="sp"></span>
    <button id="wsPrint"></button>
    <button id="wsDel"></button>
    <button id="wsSave" class="solid"></button>
  </div>
  <div class="ws-meta"><div class="ws-meta-in">
    <div class="ws-title-row">
      <input id="wsTitle" type="text" maxlength="200" dir="auto">
      <div class="ws-cols" id="wsCols"></div>
    </div>
    <div class="ws-link-bar">
      <div class="ws-mode" id="wsMode"></div>
      <div class="ws-filters" id="wsLinkBox" hidden>
        <select id="wsFac"></select>
        <select id="wsDept" disabled></select>
        <select id="wsSubj" disabled></select>
        <select id="wsLes" disabled></select>
        <button id="wsTheoryBtn" hidden></button>
      </div>
    </div>
  </div></div>
  <div class="ws-tb" id="wsTb"></div>
  <div class="ws-scroll"><div class="ws-page" id="wsPage" contenteditable="true" dir="auto"></div></div>
  <div class="ws-foot-bar"><span id="wsCounts"></span><span id="wsLinkLabel"></span></div>
</div>
`;

export const WS_JS = String.raw`
/* ===== مساحة العمل (Workspace) ===== */
var WS={list:[],cur:null,dirty:false,timer:0,filter:'all',q:'',facs:null,subjs:{},less:{}};
var WS_COLORS=['','#2563eb','#16a34a','#d97706','#dc2626','#9333ea'];
var WS_TEXT_COLS=['inherit','#dc2626','#2563eb','#16a34a','#9333ea','#ea580c','#737373'];
var WS_BG_COLS=['transparent','rgba(250,204,21,.45)','rgba(34,197,94,.28)','rgba(59,130,246,.24)','rgba(236,72,153,.24)','rgba(168,85,247,.22)'];

function wt(a,f,e){return tr({ar:a,fr:f,en:e});}
function wsApi(b){return post('/api/ws',b);}

function wsLang(){
  $('wsHi').innerHTML=ic('M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z');
  $('wsSub').textContent=wt('اكتب دروسك ونظّمها بالألوان والأدوات واربطها بالمواد أو احفظها مستقلة','Rédigez et organisez vos cours liés aux modules ou libres','Write and organize structured lessons, linked or standalone');
  $('wsNew').innerHTML=ic(I.plus)+'<span>'+wt('درس جديد','Nouveau cours','New lesson')+'</span>';
  $('wsBack').innerHTML=ic('M19 12H5M12 19l-7-7 7-7')+'<span>'+wt('رجوع','Retour','Back')+'</span>';
  $('wsSave').textContent=wt('حفظ','Enregistrer','Save');
  $('wsPrint').innerHTML=ic('M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z')+'<span>'+wt('طباعة','Imprimer','Print')+'</span>';
  $('wsDel').innerHTML=ic('M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6');
  $('wsDel').title=wt('حذف','Supprimer','Delete');
  $('wsTitle').placeholder=wt('عنوان الدرس…','Titre du cours…','Lesson title…');
  $('wsPage').dataset.ph=wt('ابدأ كتابة درسك هنا… استخدم شريط الأدوات للتنسيق والألوان والجداول…','Commencez à écrire votre cours ici…','Start writing your lesson here…');
  $('wsTheoryBtn').textContent=wt('استيراد ملخص الدرس','Importer le résumé','Import lesson summary');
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
  wsApi({act:'list'}).then(function(r){WS.list=r.notes||[];wsDrawList();}).catch(function(){toast(T.fail);});
}

function wsStrip(html){
  var d=document.createElement('div');d.innerHTML=html||'';
  return (d.textContent||d.innerText||'').replace(/\s+/g,' ').trim();
}

function wsDrawList(){
  var g=$('wsGrid'),fb=$('wsFilters');if(!g||!fb)return;
  fb.innerHTML='';g.innerHTML='';
  var subjs={};
  WS.list.forEach(function(n){if(n.subject_name)subjs[n.subject_name]=1;});
  var tabs=[['all',wt('الكل','Tout','All')],['linked',wt('مرتبطة بدروس','Liés aux cours','Linked')],['free',wt('مستقلة','Libres','Standalone')]];
  Object.keys(subjs).sort().forEach(function(s){tabs.push(['subj:'+s,s]);});
  tabs.forEach(function(t){
    btn(fb,WS.filter===t[0]?'on':'',esc(t[1]),function(){WS.filter=t[0];wsDrawList();});
  });

  var q=norm(WS.q);
  var rows=WS.list.filter(function(n){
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
    el(g,'p','mut none',esc(WS.list.length?T.none:wt('لا توجد دروس بعد. اضغط «درس جديد» للبدء!','Aucun cours pour le moment.','No lessons yet. Click New lesson to start!')));
    return;
  }
  rows.forEach(function(n,i){
    var path=[n.subject_name,n.lesson_name].filter(Boolean).join(' › ');
    var badge=path?esc(path):wt('مستقل','Libre','Standalone');
    var dt=new Date(Number(n.updated)||Date.now()).toLocaleDateString(lang==='ar'?'ar-DZ':lang);
    var c=btn(g,'ws-card'+(n.color?' col':''),
      '<span class="ws-bar-top"'+(n.color?' style="background:'+esc(n.color)+'"':'')+'></span>'+
      '<div><b dir="auto">'+esc(n.title)+'</b><div class="ws-prev" dir="auto">'+esc(wsStrip(n.preview)||'—')+'</div></div>'+
      '<div class="ws-foot"><span class="ws-tag" dir="auto">'+badge+'</span><span>'+esc(dt)+'</span></div>',
      function(){hap('tap');wsOpen(n.id);});
    c.style.setProperty('--i',Math.min(i,12));
  });
}

/* ===== فتح / إنشاء درس في المحرر ===== */
$('wsNew').onclick=function(){hap('tap');wsOpen(0);};
$('wsBack').onclick=function(){
  clearTimeout(WS.timer);
  if(WS.dirty&&$('wsTitle').value.trim())wsSaveNow(true);
  $('wsEd').hidden=true;$('wsHome').hidden=false;
  wsShow();
};

function wsOpen(id){
  $('wsHome').hidden=true;$('wsEd').hidden=false;
  WS.dirty=false;$('wsStat').textContent='';
  if(!id){
    WS.cur={id:0,title:'',content:'',faculty_id:'',faculty_name:'',dept:'',subject_id:'',subject_name:'',lesson_id:'',lesson_name:'',color:''};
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
  var n=WS.cur;
  $('wsTitle').value=n.title||'';
  $('wsPage').innerHTML=n.content||'';
  wsDrawColors();
  wsDrawMode();
  wsUpdateCounts();
  wsSyncCheckboxes();
  if(n.faculty_id||n.subject_id||n.lesson_id)wsLoadFacs(true);
  wsUpdateLinkLabel();
}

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
  btn(m,!linked?'on':'',esc(wt('بدون فلترة (بعنوان)','Sans filtre (libre)','Standalone')),function(){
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
  $('wsLinkLabel').textContent=p||wt('درس مستقل','Cours indépendant','Standalone lesson');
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

/* ===== شريط أدوات المحرر الغني ===== */
(function(){
  var tb=$('wsTb'),pop=null;
  function closePop(){if(pop){pop.remove();pop=null;}}
  document.addEventListener('click',function(e){if(pop&&!tb.contains(e.target))closePop();});
  function exec(cmd,val){$('wsPage').focus();document.execCommand(cmd,false,val===undefined?null:val);wsMarkDirty();}
  function insertHtml(html){
    $('wsPage').focus();
    if(document.queryCommandSupported&&document.queryCommandSupported('insertHTML'))document.execCommand('insertHTML',false,html);
    else $('wsPage').insertAdjacentHTML('beforeend',html);
    wsSyncCheckboxes();wsMarkDirty();
  }
  function add(label,title,fn){var b=btn(tb,'',label,function(e){e.stopPropagation();closePop();fn(b);});b.title=title;return b;}
  function sep(){el(tb,'span','sep');}

  add('↶',wt('تراجع','Annuler','Undo'),function(){exec('undo');});
  add('↷',wt('إعادة','Rétablir','Redo'),function(){exec('redo');});
  sep();
  add('H1',wt('عنوان رئيسي','Titre 1','Heading 1'),function(){exec('formatBlock','<h1>');});
  add('H2',wt('عنوان فرعي','Titre 2','Heading 2'),function(){exec('formatBlock','<h2>');});
  add('H3',wt('عنوان صغير','Titre 3','Heading 3'),function(){exec('formatBlock','<h3>');});
  add('¶',wt('فقرة عادية','Paragraphe','Paragraph'),function(){exec('formatBlock','<p>');});
  sep();
  add('<b>B</b>',wt('عريض','Gras','Bold'),function(){exec('bold');});
  add('<i>I</i>',wt('مائل','Italique','Italic'),function(){exec('italic');});
  add('<u>U</u>',wt('تحته خط','Souligné','Underline'),function(){exec('underline');});
  add('<s>S</s>',wt('يتوسطه خط','Barré','Strikethrough'),function(){exec('strikeThrough');});
  add('&lt;/&gt;',wt('كود','Code','Code'),function(){
    var s=getSelection().toString();
    if(s)insertHtml('<code>'+esc(s)+'</code>&nbsp;');
  });
  sep();

  add('<span style="border-bottom:3px solid #dc2626">A</span>',wt('لون النص','Couleur du texte','Text color'),function(b){
    pop=el(tb,'div','ws-pop');pop.style.left=Math.max(8,b.offsetLeft-40)+'px';
    WS_TEXT_COLS.forEach(function(c){
      var s=btn(pop,'ws-sw','',function(e){e.stopPropagation();closePop();exec('foreColor',c==='#000'?'#111':c==='inherit'?getComputedStyle(document.body).color:c);});
      s.style.background=c==='inherit'?'var(--ink)':c;
    });
  });
  add('<span style="background:rgba(250,204,21,.55);padding:0 4px;border-radius:3px">ab</span>',wt('لون التمييز','Surlignage','Highlight'),function(b){
    pop=el(tb,'div','ws-pop');pop.style.left=Math.max(8,b.offsetLeft-40)+'px';
    WS_BG_COLS.forEach(function(c){
      var s=btn(pop,'ws-sw','',function(e){e.stopPropagation();closePop();exec('hiliteColor',c);});
      s.style.background=c==='transparent'?'var(--bg)':c;
    });
  });
  sep();

  add('•',wt('قائمة نقطية','Liste à puces','Bullet list'),function(){exec('insertUnorderedList');});
  add('1.',wt('قائمة مرقمة','Liste numérotée','Numbered list'),function(){exec('insertOrderedList');});
  add('☑',wt('قائمة مهام','Tâche','Checklist'),function(){
    insertHtml('<div class="ws-todo"><input type="checkbox"><span dir="auto">'+wt('عنصر مهمة…','Tâche…','Task item…')+'</span></div>');
  });
  sep();

  add('💡',wt('ملاحظة طبية','Note','Callout note'),function(){
    insertHtml('<div class="ws-callout info"><span>💡</span><div dir="auto">'+wt('ملاحظة مهمة…','Note importante…','Important note…')+'</div></div><p><br></p>');
  });
  add('⚠️',wt('تحذير','Attention','Warning'),function(){
    insertHtml('<div class="ws-callout warn"><span>⚠️</span><div dir="auto">'+wt('تنبيه سريري…','Attention…','Clinical warning…')+'</div></div><p><br></p>');
  });
  add('✅',wt('خلاصة','Résumé','Clinical pearl'),function(){
    insertHtml('<div class="ws-callout ok"><span>✅</span><div dir="auto">'+wt('نقطة ذهبية…','Point clé…','Key pearl…')+'</div></div><p><br></p>');
  });
  add('❝',wt('اقتباس','Citation','Quote'),function(){exec('formatBlock','<blockquote>');});
  add('—',wt('فاصل','Séparateur','Divider'),function(){insertHtml('<hr><p><br></p>');});
  add('⊞',wt('إدراج جدول','Tableau','Insert table'),function(){
    insertHtml('<table><thead><tr><th>'+wt('العنصر','Élément','Item')+'</th><th>'+wt('التفاصيل','Détails','Details')+'</th><th>'+wt('ملاحظة','Note','Note')+'</th></tr></thead><tbody><tr><td><br></td><td><br></td><td><br></td></tr><tr><td><br></td><td><br></td><td><br></td></tr></tbody></table><p><br></p>');
  });
  add('🔗',wt('رابط','Lien','Link'),function(){
    var u=prompt('URL (https://...):','https://');
    if(u&&/^https?:\/\//i.test(u))exec('createLink',u);
  });
  sep();

  add('RTL',wt('يمين لليسار','Droite à gauche','RTL'),function(){$('wsPage').dir='rtl';exec('justifyRight');});
  add('LTR',wt('يسار لليمين','Gauche à droite','LTR'),function(){$('wsPage').dir='ltr';exec('justifyLeft');});
  add('Tx',wt('مسح التنسيق','Effacer le format','Clear formatting'),function(){exec('removeFormat');});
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
    lesson_id:n.lesson_id||'',lesson_name:n.lesson_name||'',color:n.color||''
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
  w.document.write('<!doctype html><html dir="'+esc($('wsPage').dir||'auto')+'"><head><meta charset="utf-8"><title>'+esc($('wsTitle').value)+'</title><style>body{font-family:Inter,sans-serif;max-width:800px;margin:30px auto;padding:0 16px;line-height:1.7}table{width:100%;border-collapse:collapse}th,td{border:1px solid #ccc;padding:6px 10px}.ws-callout{padding:10px;border:1px solid #ddd;border-radius:8px;margin:10px 0}</style></head><body><h1>'+esc($('wsTitle').value)+'</h1>'+$('wsPage').innerHTML+'</body></html>');
  w.document.close();w.print();
};
document.addEventListener('keydown',function(e){
  if(!$('wsEd').hidden&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s'){e.preventDefault();wsSaveNow(false);}
});
`;
