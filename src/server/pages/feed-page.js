/* feed-page.js : تبويبة Feed — استعراض الدروس والملفات المنشورة مع فلترة حسب الكلية والسنة والمادة والدرس */
export const FEED_CSS = String.raw`
#p-feed{overflow:hidden}
#fdList,#fdView{height:100%;overflow:auto;-webkit-overflow-scrolling:touch}
#fdList button,#fdView button{border-radius:8px}
.fdh{display:flex;align-items:center;gap:14px;margin:2px 0 6px}
.fdh .hi{width:48px;height:48px;border-radius:12px;border:1px solid var(--line);background:var(--soft);display:grid;place-items:center;flex:none}
.fdh .hi svg{width:22px;height:22px}
.fd-tools{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:14px 0 8px}
.fd-tools .sbox input{border-radius:10px}
.fd-modes{display:flex;gap:6px;flex-wrap:wrap}
.fd-modes button{font-size:12px;padding:5px 12px;font-weight:600}
.fd-fbar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:8px 0 4px}
.fd-fbar select{padding:6px 10px;border:1px solid var(--line);border-radius:8px;background:var(--card);color:var(--ink);font:inherit;font-size:12.5px;max-width:210px}
.fd-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(265px,1fr));gap:12px;margin-top:14px}
.fd-card{position:relative;display:flex;flex-direction:column;justify-content:space-between;gap:12px;min-height:155px;padding:16px;border-radius:14px;text-align:start;background:var(--card);border:1px solid var(--line);overflow:hidden;animation:rise .4s var(--ease) backwards}
.fd-card:hover{border-color:var(--mut);transform:translateY(-2px);box-shadow:0 12px 26px -16px rgba(0,0,0,.3)}
.fd-card-cov{width:calc(100% + 32px);height:120px;margin:-16px -16px 2px;object-fit:cover;display:block;border-bottom:1px solid var(--line)}
.fd-rcov{width:100%;max-height:260px;object-fit:cover;border-radius:12px;margin-bottom:16px;border:1px solid var(--line);display:block;cursor:zoom-in}
.fd-fitem img{max-width:100%;max-height:380px;border-radius:8px;display:block;cursor:zoom-in}
#fdZoom{position:fixed;inset:0;z-index:50;background:rgba(0,0,0,.92);display:flex;flex-direction:column;user-select:none;-webkit-user-select:none;touch-action:none}
.fd-zt{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 14px;padding-top:calc(10px + env(safe-area-inset-top));color:#fff;z-index:2}
.fd-zt .grp{display:flex;gap:6px}
.fd-zt button{background:rgba(255,255,255,.14);color:#fff;border:1px solid rgba(255,255,255,.22);border-radius:8px;padding:6px 12px;font-weight:700}
.fd-zc{flex:1;position:relative;overflow:hidden;display:grid;place-items:center;cursor:grab}
.fd-zc:active{cursor:grabbing}
.fd-zc img{max-width:95vw;max-height:85vh;transform-origin:center center;will-change:transform;pointer-events:none}
.mm-tree,.mm-sub{list-style:none;margin:0;padding:0}
.mm-tree{margin-top:8px}
.mm-sub{padding-inline-start:20px;margin-inline-start:10px;border-inline-start:2px solid var(--line)}
.mm-li{position:relative;margin:6px 0}
.mm-sub>.mm-li::before{content:"";position:absolute;top:14px;inset-inline-start:-20px;width:16px;height:2px;background:var(--line)}
.mm-node{display:flex;align-items:baseline;gap:8px;padding:6px 10px;border-radius:8px;background:var(--soft);border:1px solid var(--line)}
.mm-tree>.mm-li>.mm-node{background:var(--ink);color:var(--bg);font-weight:700;font-size:15px}
.mm-num{font-size:11.5px;font-weight:700;opacity:.7;flex:none;font-variant-numeric:tabular-nums}
.mm-txt{flex:1;min-width:0;line-height:1.5}
.fd-card .ws-bar-top{opacity:.15}
.fd-card.col .ws-bar-top{opacity:1}
.fd-card b{font-size:15.5px;display:block;line-height:1.35}
.fd-prev{font-size:12.5px;color:var(--mut);display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;margin-top:4px;line-height:1.5}
.fd-atts{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
.fd-att-b{font-size:11px;padding:2px 8px;border-radius:999px;background:var(--soft);color:var(--ink);display:inline-flex;align-items:center;gap:4px}
.fd-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:10px;border-top:1px solid var(--line);font-size:12px;color:var(--mut)}
.fd-u{display:flex;align-items:center;gap:7px;min-width:0}
.fd-u span:last-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fd-av{position:relative;width:24px;height:24px;min-width:24px;border-radius:50%;overflow:hidden;background:var(--ink);color:var(--bg);display:grid;place-items:center;font-size:11px;font-weight:700;flex:none}
.fd-av img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;background:#fff}
.fd-read{max-width:860px;margin:0 auto;padding:16px 16px 48px}
.fd-rtop{display:flex;align-items:center;gap:10px;margin-bottom:14px}
.fd-rtop .sp{flex:1}
.fd-sheet{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:22px 26px;box-shadow:0 4px 20px -14px rgba(0,0,0,.15)}
.fd-rhead{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding-bottom:14px;border-bottom:1px solid var(--line);margin-bottom:16px}
.fd-ruser{display:flex;align-items:center;gap:10px;cursor:pointer}
.fd-ruser .fd-av{width:36px;height:36px;min-width:36px;font-size:14px}
.fd-rtitle{font-size:24px;margin:0 0 14px;line-height:1.3}
.fd-files{margin:0 0 18px;padding-bottom:16px;border-bottom:1px solid var(--line);display:flex;flex-direction:column;gap:10px}
.fd-fitem{border:1px solid var(--line);border-radius:12px;padding:10px 12px;background:var(--soft);display:flex;flex-direction:column;gap:8px}
.fd-fitem img{max-width:100%;max-height:380px;border-radius:8px;display:block}
.fd-fitem audio,.fd-fitem video{width:100%;max-height:360px;border-radius:8px;display:block}
.fd-fdoc{display:flex;align-items:center;justify-content:space-between;gap:10px;font-weight:600;font-size:13px}
.fd-dl{display:inline-flex;align-items:center;gap:5px;padding:6px 14px;border-radius:8px;background:var(--ink);color:var(--bg);text-decoration:none;font-size:12.5px;font-weight:600;flex:none}
@media(max-width:700px){
  .fd-fbar select{max-width:none;flex:1 1 135px}
  .fd-sheet{padding:16px 14px}
  .fd-rtitle{font-size:20px}
}
`;

export const FEED_HTML = String.raw`
<div id="fdList"><div class="wrap">
  <div class="fdh"><span class="hi" id="fdHi"></span><div><h1>Feed</h1><div class="mut sub" id="fdSub"></div></div></div>
  <div class="fd-tools">
    <div class="sbox" id="fdSb"></div>
    <div class="fd-modes" id="fdModes"></div>
  </div>
  <div class="fd-fbar" id="fdFbar">
    <select id="fdFac"></select>
    <select id="fdDept" disabled></select>
    <select id="fdSubj" disabled></select>
    <select id="fdLes" disabled></select>
  </div>
  <div class="fd-grid" id="fdGrid"></div>
</div></div>
<div id="fdView" hidden></div>
<div id="fdZoom" hidden>
  <div class="fd-zt">
    <div class="grp"><button id="fzIn">+</button><button id="fzOut">−</button><button id="fzReset">1:1</button></div>
    <button id="fzClose">✕</button>
  </div>
  <div class="fd-zc" id="fzStage"><img id="fzImg" src="" alt=""></div>
</div>
`;

export const FEED_JS = String.raw`
/* ===== تبويبة Feed ===== */
var FD={list:[],mode:'all',q:'',fid:'',dept:'',sid:'',lid:'',facs:null,subjs:{},less:{}};

function fdLang(){
  $('fdHi').innerHTML=ic('M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 0v20M2 12h20');
  $('fdSub').textContent=wt('دروس وملخصات وملفات منشورة للجميع','Cours et fichiers partagés par les étudiants','Public lessons, summaries and files shared by students');
  var b=document.querySelector('[data-p=feed]');
  if(b){b.innerHTML=ic('M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16M5 20a1 1 0 1 1 0-2 1 1 0 0 1 0 2z')+'<span>Feed</span>';b.title='Feed';b.setAttribute('aria-label','Feed');}
  fdDrawModes();
  fdDrawGrid();
}

(function(){
  var sbBox=$('fdSb');
  sbBox.innerHTML=ic('M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M21 21l-4.3-4.3')+'<input type="search" dir="auto" autocomplete="off"><button class="x" type="button" hidden></button>';
  var inp=sbBox.querySelector('input'),clr=sbBox.querySelector('.x');
  clr.innerHTML=ic(I.x);
  inp.oninput=function(){FD.q=inp.value;clr.hidden=!FD.q;fdDrawGrid();};
  clr.onclick=function(){FD.q='';inp.value='';clr.hidden=true;fdDrawGrid();inp.focus();};
})();

function fdDrawModes(){
  var m=$('fdModes');if(!m)return;
  m.innerHTML='';
  [['all',wt('الكل','Tout','All')],['note',wt('دروس','Cours','Lessons')],['media',wt('ملفات ووسائط','Fichiers & médias','Files & media')],['mindmap',wt('خرائط ذهنية','Cartes mentales','Mind maps')],['linked',wt('مرتبطة بدروس','Liés aux cours','Linked')],['free',wt('حر','Libre','Free')]].forEach(function(it){
    btn(m,FD.mode===it[0]?'on':'',esc(it[1]),function(){FD.mode=it[0];fdFetch();});
  });
}

function fdLoadFacs(){
  var fSel=$('fdFac');
  function fill(list){
    fSel.innerHTML='<option value="">'+esc(wt('كل الكليات','Toutes facultés','All faculties'))+'</option>';
    list.forEach(function(f){
      var nm=lang==='ar'?f.name_ar:lang==='fr'?f.name_fr:f.name_en;
      var o=document.createElement('option');o.value=f.id;o.textContent=nm;o.dataset.years=f.years_count||6;
      fSel.appendChild(o);
    });
    fSel.value=FD.fid;
    fdFillDepts();
  }
  if(FD.facs)return fill(FD.facs);
  sb('faculties?select=id,name_ar,name_fr,name_en,years_count&order=sort_order.asc').then(function(r){
    FD.facs=r||[];fill(FD.facs);
  }).catch(function(){});
}
function fdFillDepts(){
  var fSel=$('fdFac'),dSel=$('fdDept'),opt=fSel.options[fSel.selectedIndex];
  var yrs=Number(opt&&opt.dataset.years)||6;
  var depts=['first','second','third','fourth','fifth','sixth'].slice(0,yrs);
  dSel.innerHTML='<option value="">'+esc(wt('كل السنوات','Toutes années','All years'))+'</option>';
  depts.forEach(function(d,i){
    var o=document.createElement('option');o.value=d;
    o.textContent=lang==='ar'?['الأولى','الثانية','الثالثة','الرابعة','الخامسة','السادسة'][i]:(lang==='fr'?'Année ':'Year ')+(i+1);
    dSel.appendChild(o);
  });
  dSel.disabled=!FD.fid;
  dSel.value=FD.dept;
  fdFillSubjs();
}
function fdFillSubjs(){
  var sSel=$('fdSubj');
  if(!FD.fid||!FD.dept){sSel.innerHTML='<option value="">'+esc(wt('كل المواد','Tous modules','All subjects'))+'</option>';sSel.disabled=true;fdFillLess();return;}
  var key=FD.fid+':'+FD.dept;
  function fill(list){
    sSel.innerHTML='<option value="">'+esc(wt('كل المواد','Tous modules','All subjects'))+'</option>';
    list.forEach(function(s){var o=document.createElement('option');o.value=s.id;o.textContent=s.name;sSel.appendChild(o);});
    sSel.disabled=false;sSel.value=FD.sid;fdFillLess();
  }
  if(FD.subjs[key])return fill(FD.subjs[key]);
  sb('subjects?select=id,name&faculty_id=eq.'+encodeURIComponent(FD.fid)+'&department=eq.'+encodeURIComponent(FD.dept)+'&order=name.asc')
  .then(function(r){FD.subjs[key]=r||[];fill(FD.subjs[key]);}).catch(function(){});
}
function fdFillLess(){
  var lSel=$('fdLes');
  if(!FD.sid){lSel.innerHTML='<option value="">'+esc(wt('كل الدروس','Tous cours','All lessons'))+'</option>';lSel.disabled=true;return;}
  function fill(list){
    lSel.innerHTML='<option value="">'+esc(wt('كل الدروس','Tous cours','All lessons'))+'</option>';
    list.forEach(function(l){var o=document.createElement('option');o.value=l.id;o.textContent=l.name;lSel.appendChild(o);});
    lSel.disabled=false;lSel.value=FD.lid;
  }
  if(FD.less[FD.sid])return fill(FD.less[FD.sid]);
  sb('lessons?select=id,name&subject_id=eq.'+encodeURIComponent(FD.sid)+'&order=sort_order.asc,name.asc')
  .then(function(r){FD.less[FD.sid]=r||[];fill(FD.less[FD.sid]);}).catch(function(){});
}

$('fdFac').onchange=function(){FD.fid=$('fdFac').value;FD.dept='';FD.sid='';FD.lid='';fdFillDepts();fdFetch();};
$('fdDept').onchange=function(){FD.dept=$('fdDept').value;FD.sid='';FD.lid='';fdFillSubjs();fdFetch();};
$('fdSubj').onchange=function(){FD.sid=$('fdSubj').value;FD.lid='';fdFillLess();fdFetch();};
$('fdLes').onchange=function(){FD.lid=$('fdLes').value;fdFetch();};

function fdShow(){
  $('fdList').hidden=false;$('fdView').hidden=true;
  fdLoadFacs();
  fdFetch();
}

function fdFetch(){
  fdDrawModes();
  wsApi({act:'feed',mode:FD.mode,faculty_id:FD.fid,dept:FD.dept,subject_id:FD.sid,lesson_id:FD.lid})
  .then(function(r){FD.list=r.notes||[];fdDrawGrid();})
  .catch(function(){toast(T.fail);});
}

function fdAv(name,photo){
  var ch=String(name||'?').trim().charAt(0).toUpperCase()||'?';
  return '<span class="fd-av">'+esc(ch)+(photo?'<img src="'+esc(photo)+'" alt="" referrerpolicy="no-referrer" onerror="this.remove()">':'')+'</span>';
}

function fdDrawGrid(){
  var g=$('fdGrid');if(!g)return;
  g.innerHTML='';
  var q=norm(FD.q);
  var rows=FD.list.filter(function(n){
    if(!q)return true;
    return norm([n.title,n.author,n.faculty_name,n.subject_name,n.lesson_name,wsStrip(n.preview)].join(' ')).indexOf(q)>=0;
  });
  if(!rows.length){
    el(g,'p','mut none',esc(wt('لا توجد منشورات مطابقة','Aucune publication trouvée','No matching posts yet')));
    return;
  }
  rows.forEach(function(n,i){
    var path=[n.subject_name,n.lesson_name].filter(Boolean).join(' › ');
    var tag=path?esc(path):wt('حر','Libre','Free');
    var kBadge=n.kind==='media'?'📎 ':n.kind==='mindmap'?'🧠 ':'📝 ';
    var fs=Array.isArray(n.files)?n.files:[];
    var cov=n.cover?'<img class="fd-card-cov" src="'+esc(n.cover)+'" alt="">':'';
    var attHtml=fs.length?'<div class="fd-atts"><span class="fd-att-b">📎 '+fs.length+' '+esc(wt('ملفات','fichiers','files'))+'</span></div>':'';
    var c=btn(g,'fd-card'+(n.color?' col':''),
      '<span class="ws-bar-top"'+(n.color?' style="background:'+esc(n.color)+'"':'')+'></span>'+
      cov+
      '<div><b dir="auto">'+kBadge+esc(n.title)+'</b><div class="fd-prev" dir="auto">'+esc(wsStrip(n.preview)||(fs.length?fs.map(function(f){return f.name;}).join(', '):''))+'</div>'+attHtml+'</div>'+
      '<div class="fd-foot"><span class="fd-u">'+fdAv(n.author,n.photo)+'<span dir="auto">'+esc(n.author||'?')+'</span></span><span class="ws-tag" dir="auto">'+tag+'</span></div>',
      function(){hap('tap');fdOpen(n.id);});
    c.style.setProperty('--i',Math.min(i,12));
  });
}

function fdFileBlock(f){
  var m=String(f.mime||''),url=esc(f.url),nm=esc(f.name||'file');
  var kb=f.size?Math.max(1,Math.round(f.size/1024))+' KB':'';
  var dl='<a class="fd-dl" href="'+url+'" target="_blank" rel="noopener" download="'+nm+'">⬇ '+esc(wt('تحميل','Télécharger','Download'))+(kb?' ('+esc(kb)+')':'')+'</a>';
  if(m.indexOf('image/')===0)return '<div class="fd-fitem"><img src="'+url+'" alt="'+nm+'"><div class="fd-fdoc"><span>🖼️ '+nm+'</span>'+dl+'</div></div>';
  if(m.indexOf('audio/')===0)return '<div class="fd-fitem"><div class="fd-fdoc"><span>🎵 '+nm+'</span>'+dl+'</div><audio controls src="'+url+'"></audio></div>';
  if(m.indexOf('video/')===0)return '<div class="fd-fitem"><video controls src="'+url+'"></video><div class="fd-fdoc"><span>🎬 '+nm+'</span>'+dl+'</div></div>';
  return '<div class="fd-fitem"><div class="fd-fdoc"><span>📄 '+nm+'</span>'+dl+'</div></div>';
}

function fdOpen(id){
  $('fdList').hidden=true;
  var v=$('fdView');v.hidden=false;v.innerHTML='<div class="fd-read"><div class="sk line"></div></div>';
  wsApi({act:'feed_get',id:id}).then(function(r){
    var n=r.note,path=[n.faculty_name,n.subject_name,n.lesson_name].filter(Boolean).join(' › ');
    var dt=new Date(Number(n.updated)||Date.now()).toLocaleDateString(lang==='ar'?'ar-DZ':lang);
    var fs=(Array.isArray(n.files)?n.files:[]).map(fdFileBlock).join('');
    var cov=n.cover?'<img class="fd-rcov" src="'+esc(n.cover)+'" alt="">':'';
    v.innerHTML='<div class="fd-read"><div class="fd-rtop"><button id="fdBack"></button><span class="sp"></span><button id="fdPrint"></button></div>'+
      '<div class="fd-sheet">'+
      '<div class="fd-rhead"><div class="fd-ruser" id="fdUser">'+fdAv(n.author,n.photo)+'<div><b dir="auto">'+esc(n.author||'?')+'</b><div class="mut" style="font-size:12px">'+esc(dt)+'</div></div></div><span class="ws-tag" dir="auto">'+esc(path||wt('حر','Libre','Free'))+'</span></div>'+
      cov+
      '<h1 class="fd-rtitle" dir="auto">'+esc(n.title)+'</h1>'+
      (fs?'<div class="fd-files"><b>'+esc(wt('الملفات والمرفقات','Fichiers et pièces jointes','Files & attachments'))+'</b>'+fs+'</div>':'')+
      '<div class="ws-page" dir="auto">'+(n.content||'')+'</div>'+
      '</div></div>';
    $('fdBack').innerHTML=ic('M19 12H5M12 19l-7-7 7-7')+'<span>'+esc(wt('رجوع','Retour','Back'))+'</span>';
    $('fdBack').onclick=function(){v.hidden=true;$('fdList').hidden=false;};
    if(typeof libMakeBtn==='function'){
      var fk=n.kind==='mindmap'?'mindmap':n.kind==='media'?'media':'note';
      var fsub=[n.subject_name,n.lesson_name].filter(Boolean).join(' › ')||n.author||'';
      $('fdPrint').parentNode.insertBefore(libMakeBtn({kind:fk,ref_id:String(n.id),title:n.title,sub:fsub,cover:n.cover||''},true),$('fdPrint'));
      var fdocs=v.querySelectorAll('.fd-fdoc');
      (Array.isArray(n.files)?n.files:[]).forEach(function(f,idx){
        if(fdocs[idx]&&f.url)fdocs[idx].appendChild(libMakeBtn({kind:'file',ref_id:f.url,title:f.name||'file',sub:n.title||'',url:f.url,cover:String(f.mime||'').indexOf('image/')===0?f.url:''},false));
      });
    }
    $('fdPrint').innerHTML=ic(WI.print)+'<span>'+esc(wt('طباعة','Imprimer','Print'))+'</span>';
    $('fdPrint').onclick=function(){
      var w=window.open('','_blank');if(!w)return;
      var treeCss='.mm-tree,.mm-sub{list-style:none;margin:0;padding:0}.mm-sub{padding-inline-start:20px;margin-inline-start:10px;border-inline-start:2px solid #cbd5e1}.mm-li{position:relative;margin:6px 0}.mm-sub>.mm-li::before{content:"";position:absolute;top:14px;inset-inline-start:-20px;width:16px;height:2px;background:#cbd5e1}.mm-node{display:flex;align-items:baseline;gap:8px;padding:6px 10px;border-radius:8px;background:#f8fafc;border:1px solid #e2e8f0}.mm-tree>.mm-li>.mm-node{background:#111;color:#fff;font-weight:700}.mm-num{font-size:11.5px;font-weight:700;opacity:.75}.wm{position:fixed;inset:0;display:grid;place-items:center;pointer-events:none;z-index:0;opacity:.06;font-size:96px;font-weight:800;letter-spacing:8px;transform:rotate(-28deg);color:#000}.brand{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #111;padding-bottom:8px;margin-bottom:16px;font-size:12px;color:#555}.brand b{color:#111;font-size:14px}.cov{max-width:100%;max-height:320px;object-fit:contain;border-radius:10px;border:1px solid #e2e8f0;margin-bottom:14px}';
      w.document.write('<!doctype html><html dir="'+(lang==='ar'?'rtl':'ltr')+'"><head><meta charset="utf-8"><title>'+esc(n.title)+' — sinusale</title><style>body{font-family:Inter,"IBM Plex Sans Arabic",sans-serif;max-width:820px;margin:24px auto;padding:0 18px;line-height:1.7;color:#111;position:relative}table{width:100%;border-collapse:collapse}th,td{border:1px solid #ccc;padding:6px 10px}.ws-callout{padding:10px;border:1px solid #ddd;border-radius:8px;margin:10px 0}'+treeCss+'</style></head><body><div class="wm">sinusale</div><div class="brand"><b>sinusale</b><span>'+esc(n.author||'')+' · '+esc(path||'')+'</span></div>'+(n.cover?'<img class="cov" src="'+esc(n.cover)+'">':'')+'<h1>'+esc(n.title)+'</h1>'+(n.content||'')+'</body></html>');
      w.document.close();w.print();
    };
    if(Number(n.uid)>0){
      $('fdUser').onclick=function(){location.href='/profile?uid='+encodeURIComponent(n.uid)+'&lang='+encodeURIComponent(lang)+'&theme='+encodeURIComponent(document.documentElement.dataset.theme||'light');};
    }
    Array.prototype.forEach.call(v.querySelectorAll('.fd-rcov,.fd-fitem img'),function(im){
      im.onclick=function(){fdOpenZoom(im.src);};
    });
  }).catch(function(){toast(T.fail);v.hidden=true;$('fdList').hidden=false;});
}

/* ===== عارض الصور والخرائط التفاعلي (تكبير + تحريك) ===== */
(function(){
  var box=$('fdZoom'),st=$('fzStage'),im=$('fzImg');
  var k=1,tx=0,ty=0,ptrs={},drag=null,pinch=null,lastTap=0;
  function apply(){im.style.transform='translate('+tx+'px,'+ty+'px) scale('+k+')';}
  function reset(){k=1;tx=0;ty=0;apply();}
  window.fdOpenZoom=function(src){im.src=src;reset();box.hidden=false;};
  function close(){box.hidden=true;im.src='';}
  $('fzClose').onclick=close;
  $('fzIn').onclick=function(){k=Math.min(6,k*1.35);apply();};
  $('fzOut').onclick=function(){k=Math.max(0.5,k/1.35);apply();};
  $('fzReset').onclick=reset;
  document.addEventListener('keydown',function(e){if(!box.hidden&&e.key==='Escape')close();});
  st.addEventListener('wheel',function(e){
    e.preventDefault();
    var f=e.deltaY<0?1.15:0.87;
    k=Math.max(0.5,Math.min(6,k*f));
    apply();
  },{passive:false});
  st.addEventListener('dblclick',function(){if(k>1.2)reset();else{k=2.5;apply();}});
  st.addEventListener('pointerdown',function(e){
    st.setPointerCapture(e.pointerId);
    ptrs[e.pointerId]={x:e.clientX,y:e.clientY};
    var ids=Object.keys(ptrs);
    if(ids.length===1){
      var now=Date.now();
      if(now-lastTap<280){if(k>1.2)reset();else{k=2.5;apply();}}
      lastTap=now;
      drag={sx:e.clientX,sy:e.clientY,tx:tx,ty:ty};
    }else if(ids.length===2){
      var a=ptrs[ids[0]],b=ptrs[ids[1]];
      pinch={d:Math.hypot(a.x-b.x,a.y-b.y),k:k};drag=null;
    }
  });
  st.addEventListener('pointermove',function(e){
    if(!ptrs[e.pointerId])return;
    ptrs[e.pointerId]={x:e.clientX,y:e.clientY};
    var ids=Object.keys(ptrs);
    if(ids.length===2&&pinch){
      var a=ptrs[ids[0]],b=ptrs[ids[1]];
      k=Math.max(0.5,Math.min(6,pinch.k*(Math.hypot(a.x-b.x,a.y-b.y)/pinch.d)));
      apply();
    }else if(ids.length===1&&drag){
      tx=drag.tx+(e.clientX-drag.sx);
      ty=drag.ty+(e.clientY-drag.sy);
      apply();
    }
  });
  function up(e){delete ptrs[e.pointerId];if(Object.keys(ptrs).length<2)pinch=null;if(!Object.keys(ptrs).length)drag=null;}
  st.addEventListener('pointerup',up);
  st.addEventListener('pointercancel',up);
})();
`;
